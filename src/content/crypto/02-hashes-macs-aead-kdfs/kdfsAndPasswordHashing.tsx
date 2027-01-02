import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

const CLI_INSPECT_CODE = `# 1. Compute and verify HMAC-SHA256 using OpenSSL 3.x
printf 'payload-v1' > msg.bin
openssl dgst -sha256 -mac HMAC -macopt hexkey:00112233445566778899aabbccddeeff msg.bin

# 2. Derive domain-separated subkeys via HKDF-SHA256 (RFC 5869)
openssl kdf -keylen 32 -kdfopt digest:SHA256 \\
  -kdfopt hexkey:9f86d081884c7d659a2feaa0c55ad015 \\
  -kdfopt hexsalt:aabbccdd -kdfopt info:tls13-app-key HKDF

# 3. NEVER use \`openssl enc -aes-256-gcm\` in scripts (no AEAD tag check in enc CLI!)
#    Use \`age\` (scrypt/X25519 + HKDF-SHA256 + ChaCha20-Poly1305) for file encryption:
age -p -o backup.tar.age backup.tar
age -d -o backup.tar backup.tar.age

# 4. Inspect Argon2id hash parameters (RFC 9106 PHC string format)
#    $argon2id$v=19$m=65536,t=3,p=1$<base64_salt>$<base64_tag>`;

export const kdfsAndPasswordHashingTopic: Topic = {
  id: 'kdfs-password-hashing',
  number: '3.2',
  title: 'Key Derivation (HKDF) & Memory-Hard Password Hashing (Argon2id)',
  summary:
    'Separate high-entropy key derivation (HKDF Extract-and-Expand, RFC 5869) from low-entropy human password stretching (Argon2id, RFC 9106), analyze time–memory trade-offs, and inspect production primitives via OpenSSL and age.',
  status: 'ready',
  sections: [
    {
      id: 'hkdf-and-password-kdfs',
      number: '3.3',
      title: 'Key Derivation (HKDF) & Password Hashing (Argon2id)',
      depth: 'sota',
      summary:
        'Derive domain-separated symmetric keys with HKDF (RFC 5869), defeat GPU/ASIC cracking and Time–Memory Trade-Offs (TMTO) with Argon2id (RFC 9106), and verify real workflows with openssl and age.',
      prerequisites: ['Section 3.1 (SHA-256)', 'Section 3.2 (HMAC, AEAD)'],
      terms: [
        'HKDF (RFC 5869)',
        'Domain Separation',
        'Argon2id (RFC 9106)',
        'Memory-Hardness',
        'TMTO Defense',
        'scrypt',
      ],
      slides: [
        {
          id: 'hkdf-extract-and-expand',
          title: 'HKDF (RFC 5869): Extract-and-Expand Key Derivation',
          subtitle: 'Turning non-uniform shared secrets into independent, context-bound cryptographic keys',
          tag: 'Mechanism & Internals · RFC 5869',
          fragments: 1,
          takeaway:
            'HKDF splits key derivation into Extract (concentrate imperfect entropy into uniform PRK) and Expand (stretch PRK into independent, domain-separated subkeys via info).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--teal-border)', padding: '0.68rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Plain-English Motivation &amp; Tiny Worked Example
                </div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  A <strong>KDF</strong> (Key Derivation Function) converts one starting secret—called{' '}
                  <strong>IKM</strong> (Input Keying Material)—into multiple clean, independent keys.{' '}
                  <strong>HKDF</strong> (HMAC-based KDF, RFC 5869) solves two real problems using a{' '}
                  <strong>DH / X25519</strong> shared secret (where two parties combine their private key with each
                  other’s public key to agree on the same mathematical value, whose raw bytes carry structure instead of
                  pure coin flips). <strong>Tiny example:</strong> Alice &amp; Bob share one secret{' '}
                  <code>IKM = 0x0a…ff</code>. If they reuse raw <code>IKM</code> for both directions, an attacker can
                  echo Alice’s own packet back to her (a <strong>reflection attack</strong>). Instead, HKDF runs{' '}
                  <em>Extract</em> to produce one uniform <strong>PRK</strong> (Pseudorandom Key), then runs{' '}
                  <em>Expand</em> with context labels <code>info="c2s-key"</code>, <code>info="s2c-key"</code>, and{' '}
                  <code>info="iv"</code>—giving three totally unrelated outputs from one secret!
                </div>
              </div>

              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Raw SHA-256(IKM) Fails as a KDF
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>Non-Uniform Inputs:</strong> Key-exchange outputs (e.g., DH or X25519 coordinates) have
                        structural bias rather than uniform random bits. Raw hashing also skips a keyed randomness
                        extraction step.
                      </div>
                      <div>
                        <strong>Missing Domain Separation:</strong> Without binding an explicit context label (
                        <strong>domain separation</strong>), reusing the same derived bytes for encryption, MACs, and
                        resumption risks cross-protocol key collisions.
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Two-Stage RFC 5869 Construction
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>Stage 1 — Extract:</strong>{' '}
                        <MathFormula tex="\text{PRK} = \text{HMAC}(\text{salt}, \text{IKM})" />
                        <div style={{ color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                          A <strong>randomness extractor</strong> that concentrates <strong>min-entropy</strong>{' '}
                          (worst-case unpredictability of the most likely outcome) from <code>IKM</code> into a uniform
                          fixed-length <code>PRK</code>.
                        </div>
                      </div>
                      <div>
                        <strong>Stage 2 — Expand:</strong>{' '}
                        <MathFormula tex="T(i) = \text{HMAC}(\text{PRK},\; T(i-1) \;\|\; \text{info} \;\|\; i)" />
                        <div style={{ color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                          Starts with <MathFormula tex="T(0) = \text{empty}" /> and 1-byte counter{' '}
                          <code>i = 0x01…0xff</code> (max 255 blocks = <code>8,160</code> B for SHA-256). Distinct{' '}
                          <code>info</code> strings yield independent subkeys!
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ minWidth: 0 }}>
                  <Fragment index={1}>
                    <SequenceDiagram
                      title="HKDF Key Schedule Trace (DH Secret → Independent Traffic Keys)"
                      actors={[
                        { id: 'ikm', label: 'DH / IKM', sublabel: 'raw entropy' },
                        { id: 'extract', label: 'HKDF-Extract', sublabel: 'HMAC(salt, IKM)' },
                        { id: 'expand', label: 'HKDF-Expand', sublabel: 'HMAC(PRK, info)' },
                      ]}
                      steps={[
                        {
                          from: 'ikm',
                          to: 'extract',
                          label: 'IKM (key-exchange secret) + salt',
                          detail:
                            'Salt (random or all-zero bytes) keys HMAC so IKM min-entropy is compressed uniformly.',
                          cost: '1 HMAC',
                        },
                        {
                          from: 'extract',
                          to: 'expand',
                          label: 'Uniform 256-bit PRK',
                          detail: 'PRK is now indistinguishable from a uniform random 256-bit key for PRF expansion.',
                          kind: 'return',
                        },
                        {
                          from: 'expand',
                          to: 'expand',
                          label: 'info="c2s-key" || 0x01 → K_c2s',
                          detail: 'Derives 256-bit client-to-server AEAD key bound specifically to "c2s-key".',
                          cost: '1 HMAC',
                        },
                        {
                          from: 'expand',
                          to: 'expand',
                          label: 'info="s2c-key" || 0x01 → K_s2c',
                          detail:
                            'Distinct info label guarantees K_s2c is independent of K_c2s, blocking reflection attacks.',
                          cost: '1 HMAC',
                        },
                      ]}
                    />
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the top motivation box first:</strong> Think of HKDF as a two-step factory that
                takes one imperfect raw ingot (<code>IKM</code>, such as a Diffie–Hellman shared secret) and stamps out
                as many crisp, unrelated keys as your protocol needs. Without separating client-to-server (
                <code>c2s-key</code>) from server-to-client (<code>s2c-key</code>), an active attacker can simply bounce
                Alice’s encrypted packet straight back to Alice and trick her into accepting it as if Bob sent it—a
                classic <strong>reflection attack</strong>.
              </p>
              <p>
                <strong>Walk through the two left cards:</strong> Krawczyk (CRYPTO 2010) intentionally split HKDF into
                two separate security roles. <strong>Stage 1 (Extract)</strong> treats HMAC as a randomness extractor:
                it uses a public or random <code>salt</code> (defaulting to <code>HashLen</code> zero bytes if omitted)
                to squeeze biased min-entropy into one uniform <code>PRK</code>. <strong>Stage 2 (Expand)</strong>{' '}
                needs only a standard PRF: feeding <code>T(i-1) ‖ info ‖ i</code> chains as many 32-byte output blocks
                as requested (up to 255 × 32 = 8,160 bytes for SHA-256).
              </p>
              <p>
                <strong>Walk through the SequenceDiagram (Fragment 1):</strong> Step 1 feeds raw <code>IKM</code> plus{' '}
                <code>salt</code> into Extract (cost: 1 HMAC call). Step 2 hands the uniform 256-bit <code>PRK</code> to
                Expand. Step 3 appends <code>info="c2s-key"</code> and counter byte <code>0x01</code> to generate the
                client-to-server key. Step 4 calls Expand again with <code>info="s2c-key"</code> and <code>0x01</code>,
                producing a completely independent server-to-client key in just 1 more HMAC call.
              </p>
              <Callout kind="production" title="Domain Separation in TLS 1.3 & Signal">
                <strong>TLS 1.3</strong> (RFC 8446) and the <strong>Signal</strong> messaging protocol use{' '}
                <code>HKDF-Expand-Label</code> with explicit purpose strings (<code>"c hs traffic"</code>,{' '}
                <code>"s hs traffic"</code>, <code>"key"</code>, <code>"iv"</code>) plus the running{' '}
                <strong>Transcript-Hash</strong> (a hash of every handshake message exchanged so far). Binding context
                into <code>info</code> guarantees an AES-GCM key can never collide with an HMAC key or an IV—and ties
                every key to the exact conversation parameters negotiated.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 5869: HMAC-based Extract-and-Expand Key Derivation Function (HKDF)',
              authors: 'Krawczyk, H. & Eronen, P.',
              venue: 'IETF',
              year: 2010,
            },
          ],
        },
        {
          id: 'password-hashing-argon2id-tmto',
          title: 'Password Hashing: Memory-Hardness & Argon2id (RFC 9106)',
          subtitle: 'Why fast hashes and PBKDF2 fail against GPUs—and how Argon2id defeats Time–Memory Trade-Offs',
          tag: 'SOTA · RFC 9106',
          fragments: 1,
          takeaway:
            'Passwords lack high entropy; Argon2id binds each guess to tens of megabytes of DRAM using hybrid data-independent (side-channel safe) and data-dependent (TMTO-hard) passes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why HKDF / SHA-256 / PBKDF2 Collapse on Hardware
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>Low-Entropy Human Secrets:</strong> Typical passwords hold only ~30–50 bits of entropy, so
                      offline defense depends entirely on making <em>each guess expensive</em> in silicon and power.
                    </div>
                    <div>
                      <strong>ALU vs. Memory Gap:</strong> A <strong>GPU</strong> (Graphics Processing Unit) packs
                      &gt;16,000 tiny <strong>ALUs</strong> (Arithmetic Logic Units) with minuscule fast on-chip{' '}
                      <strong>SRAM</strong> (Static RAM). Because <code>SHA-256</code> and <strong>PBKDF2</strong>{' '}
                      (Password-Based KDF 2—repeating HMAC thousands of times) fit inside ~1 KiB of SRAM, GPUs,{' '}
                      <strong>FPGAs</strong> (reconfigurable chips), and <strong>ASICs</strong> (custom single-purpose
                      chips) test millions to billions of guesses/sec for pennies!
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Argon2id (RFC 9106) — Hybrid DRAM-Bound Defense
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>Parameters:</strong> Memory <MathFormula tex="m" /> (KiB of <strong>DRAM</strong>, main
                      system Dynamic RAM), passes <MathFormula tex="t" />, parallelism <MathFormula tex="p" /> lanes,
                      and a unique 128-bit random salt. (Older rivals: <strong>bcrypt</strong> uses a 4 KiB{' '}
                      <strong>S-box</strong> lookup table capped at 72 bytes; <strong>scrypt</strong> uses DRAM.)
                    </div>
                    <div>
                      <strong>Pass 0, First Half (Argon2i):</strong> Data-independent memory indexing blocks{' '}
                      <strong>cache-timing side channels</strong> (measuring which CPU cache lines load slowly to infer
                      password bytes on shared servers).
                    </div>
                    <div>
                      <strong>Remaining Passes (Argon2d):</strong> Next block index depends on prior block bytes{' '}
                      <code>J = f(B[i-1])</code>, stopping <strong>TMTO</strong> (Time–Memory Trade-Offs—skipping RAM
                      storage forces <MathFormula tex="O(k^2)" /> extra recomputation when memory is cut by{' '}
                      <MathFormula tex="k" />!).
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <MetricChart
                  title="Offline Cracking Throughput on a Single Workstation GPU (Order-of-Magnitude)"
                  defaultScale="log"
                  footnote="Illustrative order-of-magnitude Hashcat-class throughput on a modern multi-thousand-ALU GPU (e.g., RTX 4090 class). Lower guesses/sec = stronger protection against brute-force cracking."
                  items={[
                    {
                      label: 'SHA-256 (salted or unsalted)',
                      sublabel: 'Pure ALU, 0 KiB RAM',
                      value: 10000000000,
                      displayValue: '~10¹⁰ / sec',
                      tone: 'danger',
                    },
                    {
                      label: 'PBKDF2-HMAC-SHA256 (600k iters)',
                      sublabel: 'OWASP 2023 min iter, ~1 KiB state',
                      value: 1500000,
                      displayValue: '~1.5×10⁶ / sec',
                      tone: 'warn',
                    },
                    {
                      label: 'bcrypt (cost = 12)',
                      sublabel: '4 KiB S-box (72-byte pw cap)',
                      value: 20000,
                      displayValue: '~2.0×10⁴ / sec',
                      tone: 'warn',
                    },
                    {
                      label: 'scrypt (N=2¹⁷, r=8, p=1 · 128 MiB)',
                      sublabel: 'RFC 7914 DRAM-bound',
                      value: 120,
                      displayValue: '~120 / sec',
                      tone: 'teal',
                    },
                    {
                      label: 'Argon2id (m=64 MiB, t=3, p=1)',
                      sublabel: 'RFC 9106 hybrid TMTO-hard',
                      value: 80,
                      displayValue: '~80 / sec',
                      tone: 'ok',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through every bar on the log-scale MetricChart (Fragment 1):</strong> Notice the axis is{' '}
                <em>logarithmic</em>—each step down represents a massive factor-of-10 slowdown for an attacker cracking
                a leaked password database!
              </p>
              <ul>
                <li>
                  <strong>SHA-256 (~10¹⁰ / sec):</strong> Even with a random salt (which blocks precomputed rainbow
                  tables), a fast hash finishes ~10 billion guesses per second on one GPU because every ALU computes
                  independently with zero DRAM waits.
                </li>
                <li>
                  <strong>PBKDF2-HMAC-SHA256 (~1.5×10⁶ / sec):</strong> Repeating HMAC 600,000 times slows the GPU down
                  ~6,700×, yet its state fits in ~1 KiB of on-chip SRAM. Thousands of GPU/ASIC cores still test over a
                  million guesses every second.
                </li>
                <li>
                  <strong>bcrypt (~2×10⁴ / sec):</strong> Its 4 KiB mutable S-box resists simple GPUs somewhat, cutting
                  throughput to ~20,000/sec, but it still fits inside fast on-chip SRAM on FPGAs and truncates passwords
                  longer than 72 bytes.
                </li>
                <li>
                  <strong>scrypt (~120 / sec) &amp; Argon2id (~80 / sec):</strong> Requiring 64–128 MiB of main DRAM per
                  guess starves GPU/ASIC memory bandwidth! Compared to raw SHA-256, Argon2id delivers roughly a{' '}
                  <strong>125-million-fold slowdown</strong> (~10¹⁰ ÷ 80 ≈ 1.25×10⁸) on the exact same GPU.
                </li>
              </ul>
              <p>
                <strong>Why Argon2id instead of Argon2i or Argon2d alone?</strong> Pure Argon2i uses deterministic memory
                indices, slightly weakening resistance to Time–Memory Trade-Offs (recomputing discarded blocks to save
                RAM). Pure Argon2d maximizes TMTO resistance using data-dependent reads, but cache-timing attacks on
                shared CPUs could spy on pass 0. <strong>Argon2id</strong> runs Argon2i for the first half of pass 0 and
                Argon2d thereafter (RFC 9106 §4), capturing both defenses.
              </p>
              <Callout kind="production" title="Production Parameter Baseline (RFC 9106 / OWASP)">
                The <strong>OWASP</strong> (Open Worldwide Application Security Project) baseline recommends{' '}
                <strong>Argon2id</strong> with unique 16-byte random salts, 64 MiB RAM (<code>m=65536</code>),{' '}
                <code>t=3</code> passes, and <code>p=1..4</code> tuned to ~200–500 ms per login on your server. Pair it
                with rate-limiting and <strong>MFA</strong> (Multi-Factor Authentication), because memory-hardness slows
                offline cracking rather than stopping online <strong>credential stuffing</strong> (automated bots
                replaying leaked username/password pairs).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 9106: Argon2 Memory-Hard Function for Password Hashing and Proof-of-Work Applications',
              authors: 'Biryukov, A., Dinu, D., Khovratovich, D., & Josefsson, S.',
              venue: 'IETF',
              year: 2021,
            },
            {
              label: 'RFC 7914: The scrypt Password-Based Key Derivation Function',
              authors: 'Percival, C. & Josefsson, S.',
              venue: 'IETF',
              year: 2016,
            },
          ],
        },
        {
          id: 'cli-inspection-openssl-age',
          title: 'Production Tooling: Inspecting Hashes, HKDF & AEAD with OpenSSL and age',
          subtitle: 'Verifying real CLI primitives—and avoiding the classic openssl enc pitfall',
          tag: 'Internals · CLI Tooling',
          takeaway:
            'Inspect HMAC and HKDF directly with openssl dgst / openssl kdf, but avoid openssl enc for AEAD; use modern chunked tools like age (scrypt + HKDF + ChaCha20-Poly1305).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.55rem 0.85rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}
              >
                <strong>Tooling Terms:</strong> <strong>CLI</strong> = Command-Line Interface.{' '}
                <strong>OpenSSL 3.x</strong> exposes modern APIs via <code>dgst</code> (hashing/MACs via{' '}
                <code>EVP_MAC</code>) and <code>kdf</code> (key derivation), whereas its legacy <code>enc</code>{' '}
                subcommand uses weak MD5-based <code>EVP_BytesToKey</code> defaults and skips AEAD tag checks.{' '}
                <strong>age</strong> is a modern file-encryption tool combining <code>scrypt</code> or{' '}
                <strong>X25519</strong> (Curve25519 key agreement) with HKDF-SHA256 and chunked ChaCha20-Poly1305.{' '}
                <strong>PHC</strong> = Password Hashing Competition standard encoded string format.
              </div>

              <CodeWalkthrough
                title="Production Symmetric Crypto & KDF Verification (Shell)"
                filename="crypto-ch3-inspect.sh"
                language="bash"
                code={CLI_INSPECT_CODE}
                steps={[
                  {
                    title: 'Compute HMAC-SHA256 via openssl dgst',
                    lines: [1, 2, 3],
                    tag: 'RFC 2104',
                    explanation:
                      'Passes a raw hex key via -macopt hexkey:... to OpenSSL EVP_MAC, producing a deterministic 256-bit HMAC tag immune to Merkle–Damgård length-extension.',
                  },
                  {
                    title: 'Derive Domain-Separated Keys via openssl kdf',
                    lines: [5, 6, 7, 8],
                    tag: 'RFC 5869',
                    explanation:
                      'OpenSSL 3.x exposes HKDF directly: pass hexkey (IKM), hexsalt, and context label info:tls13-app-key to extract and expand a 32-byte key.',
                  },
                  {
                    title: 'Avoid openssl enc; Prefer age AEAD Streaming',
                    lines: [10, 11, 12, 13],
                    tag: 'Production AEAD',
                    explanation:
                      'The openssl enc CLI historically defaulted to weak EVP_BytesToKey MD5 and lacks AEAD authentication framing. Modern age combines scrypt/X25519 + HKDF-SHA256 + 64 KiB chunked ChaCha20-Poly1305.',
                  },
                  {
                    title: 'Audit Argon2id PHC String Parameters',
                    lines: [15, 16],
                    tag: 'RFC 9106',
                    explanation:
                      'Standard PHC encoding stores algorithm (argon2id), version (v=19 = 0x13), memory in KiB (m=65536 = 64 MiB), passes (t=3), lanes (p=1), salt, and tag so parameters can upgrade smoothly over time.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through each of the 4 shell commands:</strong> Command 1 writes <code>payload-v1</code>{' '}
                (with no trailing newline via <code>printf</code>) and computes <code>HMAC-SHA256</code> using the new{' '}
                <code>EVP_MAC</code> interface in OpenSSL 3.x. Command 2 derives a 32-byte key using{' '}
                <code>HKDF-SHA256</code>: change <code>info:tls13-app-key</code> to any other label and you immediately
                get a completely unrelated 32-byte key from the exact same <code>hexkey</code> and <code>hexsalt</code>!
              </p>
              <p>
                Command 3 highlights one of the most common production shell bugs: calling{' '}
                <code>openssl enc -aes-256-gcm</code>. The <code>enc</code> CLI does not implement proper AEAD tag
                authentication framing and silently ignores integrity failures—so never script encrypted backups with
                it. Using <code>age -p</code> (passphrase mode with <code>scrypt</code>) gives authenticated, modern
                file encryption in one line.
              </p>
              <p>
                <strong>Why does <code>age</code> chunk files into 64 KiB AEAD frames?</strong> Imagine decrypting a 10
                GB backup encrypted as one giant AEAD stream: you would either have to buffer all 10 GB in RAM until
                reaching the final tag, or emit unauthenticated plaintext to disk before verifying! Chunking into 64 KiB
                payloads—each with an incrementing chunk counter nonce and a 1-byte final-chunk flag in the nonce—lets{' '}
                <code>age</code> verify every 64 KiB piece immediately while preventing truncation, reordering, and
                unauthenticated streaming. Finally, line 16 shows the self-describing PHC string stored in your database
                so older user hashes keep verifying while new logins migrate transparently to higher{' '}
                <code>m</code> / <code>t</code> values.
              </p>
            </>
          ),
        },
        {
          id: 'check-hkdf-argon2id',
          title: 'Diagnostic Check: HKDF Domain Separation vs. Memory-Hard KDFs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.3',
          takeaway:
            'HKDF provides domain separation and extraction for high-entropy secrets, whereas passwords require memory-hard stretching like Argon2id to throttle GPUs.',
          visual: (
            <CheckQuestion
              scenario="A backend engineer derives an AES-256-GCM key via raw SHA256(ecdh_shared_secret) (an ECDH, or Elliptic-Curve Diffie–Hellman, key-exchange secret) and hashes user login passwords using HKDF-SHA256(salt, password, info='auth')."
              prompt="Why are BOTH choices flawed under modern cryptographic engineering standards?"
              options={[
                {
                  id: 'a',
                  label: 'Raw SHA256 leaks dh_secret via extension, while HKDF fails on high-entropy inputs',
                  detail: 'Preimage fails on 32-byte inputs; HKDF assumes <128-bit secrets.',
                },
                {
                  id: 'b',
                  label: 'Raw SHA256 biases uniform DH keys, while HKDF omits salt parameters for passwords',
                  detail: 'SHA-256 adds bias; RFC 5869 Expand cannot take a salt argument.',
                },
                {
                  id: 'c',
                  label: 'HKDF-Expand caps keys at 128 bits, while SHA256 rejects variable-length DH bytes',
                  detail: 'RFC 5869 outputs at most 16 bytes; SHA-256 needs fixed 32-byte input.',
                },
                {
                  id: 'd',
                  label: 'Raw SHA256 lacks domain separation, while HKDF runs fast on GPUs unlike Argon2id',
                  detail: 'Without salt/info, keys lack context; HKDF uses 1 KiB and cracks fast.',
                },
              ]}
              correctId="d"
              explanation="Raw SHA256(dh_secret) lacks both randomness extraction (salt) and context binding (info) for deriving independent subkeys—use HKDF (RFC 5869) there. Conversely, HKDF executes just two fast HMAC-SHA256 calls in <1 KiB of SRAM, allowing GPUs to test billions of passwords/sec; passwords require a memory-hard KDF like Argon2id (RFC 9106)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through every option carefully:</strong>
              </p>
              <ul>
                <li>
                  <strong>Option A (Backwards on both claims):</strong> Length-extension does <em>not</em> reveal the
                  secret input <code>ecdh_shared_secret</code> (it only lets an attacker append bytes to a hash output),
                  and HKDF is specifically designed <em>for</em> high-entropy inputs—not low-entropy passwords!
                </li>
                <li>
                  <strong>Option B (Factual errors on both primitives):</strong> SHA-256 does not add bias to uniform
                  keys (it is the raw DH secret that has structure), and RFC 5869 explicitly includes a{' '}
                  <code>salt</code> argument in <code>HKDF-Extract</code> (just not enough to slow down GPU cracking!).
                </li>
                <li>
                  <strong>Option C (Wrong parameter limits):</strong> <code>HKDF-Expand</code> outputs up to{' '}
                  <code>255 × HashLen</code> bytes (8,160 bytes for SHA-256, not 16 bytes), and SHA-256 accepts
                  arbitrary-length byte strings up to <MathFormula tex="2^{64} - 1" /> bits.
                </li>
                <li>
                  <strong>Option D (Correct):</strong> Raw <code>SHA256(ecdh_shared_secret)</code> misses salt-based
                  extraction and <code>info</code> domain separation. Meanwhile, HKDF executes only two fast HMAC calls
                  in &lt;1 KiB of SRAM, letting GPUs test billions of passwords per second.
                </li>
              </ul>
              <p>
                <strong>One-line rule to keep forever:</strong> Match the KDF to the entropy source.{' '}
                <strong>High-entropy inputs</strong> (ECDH secrets, <strong>CSPRNG</strong>—Cryptographically Secure
                Pseudorandom Number Generator—master keys) → fast PRF-based <strong>HKDF</strong>.{' '}
                <strong>Low-entropy human inputs</strong> (passwords, passphrases) → slow, DRAM-bound{' '}
                <strong>Argon2id</strong> (or scrypt).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
