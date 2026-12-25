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
  number: '2.2',
  title: 'Key Derivation (HKDF) & Memory-Hard Password Hashing (Argon2id)',
  summary:
    'Separate high-entropy key derivation (HKDF Extract-and-Expand, RFC 5869) from low-entropy human password stretching (Argon2id, RFC 9106), analyze time–memory trade-offs, and inspect production primitives via OpenSSL and age.',
  status: 'ready',
  sections: [
    {
      id: 'hkdf-and-password-kdfs',
      number: '2.3',
      title: 'Key Derivation (HKDF) & Password Hashing (Argon2id)',
      depth: 'sota',
      summary:
        'Derive domain-separated symmetric keys with HKDF (RFC 5869), defeat GPU/ASIC cracking and Time–Memory Trade-Offs (TMTO) with Argon2id (RFC 9106), and verify real workflows with openssl and age.',
      prerequisites: ['Section 2.1 (SHA-256)', 'Section 2.2 (HMAC, AEAD)'],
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
          takeaway:
            'HKDF splits key derivation into Extract (concentrate imperfect entropy into uniform PRK) and Expand (stretch PRK into independent, domain-separated subkeys via info).',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Raw SHA-256(IKM) Fails as a KDF
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Non-Uniform Inputs:</strong> Key-exchange shared secrets (such as Diffie–Hellman or X25519
                      outputs, covered in Ch 3) have structural bias (e.g., constrained high bits or subgroup
                      patterns)—not uniform random bits.
                    </div>
                    <div>
                      <strong>Missing Domain Separation:</strong> Using the same raw secret for encryption, MACs, and
                      handshake resumption risks cross-protocol key collisions.
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Two-Stage RFC 5869 Construction
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Stage 1 — Extract:</strong>{' '}
                      <MathFormula tex="\text{PRK} = \text{HMAC}(\text{salt}, \text{IKM})" />
                      <div style={{ color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        Acts as a randomness extractor: concentrates min-entropy from <code>IKM</code> into a uniform
                        fixed-length pseudorandom key <code>PRK</code>.
                      </div>
                    </div>
                    <div>
                      <strong>Stage 2 — Expand:</strong>{' '}
                      <MathFormula tex="T(i) = \text{HMAC}(\text{PRK},\; T(i-1) \;\|\; \text{info} \;\|\; i)" />
                      <div style={{ color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        Iterates up to 255 blocks (<code>8,160</code> B for SHA-256). Changing the context string{' '}
                        <code>info</code> yields computationally independent subkeys!
                      </div>
                    </div>
                  </div>
                </div>
              </div>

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
                    detail: 'Salt (random or 0^HashLen) keys the outer HMAC pass so IKM min-entropy is compressed uniformly.',
                    cost: '1 HMAC',
                  },
                  {
                    from: 'extract',
                    to: 'expand',
                    label: 'Uniform 256-bit PRK',
                    detail: 'PRK is now indistinguishable from a uniform random 256-bit key, ready for PRF expansion.',
                    kind: 'return',
                  },
                  {
                    from: 'expand',
                    to: 'expand',
                    label: 'info="c2s-key" || 0x01 → K_c2s',
                    detail: 'Derives 256-bit client-to-server AEAD key bound specifically to direction "c2s-key".',
                    cost: '1 HMAC',
                  },
                  {
                    from: 'expand',
                    to: 'expand',
                    label: 'info="s2c-key" || 0x01 → K_s2c',
                    detail: 'Distinct info label guarantees K_s2c is cryptographically independent of K_c2s, blocking reflection attacks.',
                    cost: '1 HMAC',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Krawczyk (CRYPTO 2010) designed HKDF around a clean separation of concerns: <strong>Extract</strong>{' '}
                requires a randomness extractor (which HMAC satisfies under mild assumptions even with a fixed/public{' '}
                <code>salt</code>), while <strong>Expand</strong> requires only a standard PRF.
              </p>
              <Callout kind="production" title="Domain Separation in TLS 1.3 & Signal">
                TLS 1.3 (RFC 8446) uses <code>HKDF-Expand-Label</code> with explicit labels (<code>"c hs traffic"</code>,{' '}
                <code>"s hs traffic"</code>, <code>"key"</code>, <code>"iv"</code>) plus the running{' '}
                <code>Transcript-Hash</code>. Binding context into <code>info</code> ensures a key derived for AES-GCM
                encryption can never collide with an HMAC key or an IV.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why HKDF / SHA-256 / PBKDF2 Collapse on GPUs
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Low-Entropy Human Secrets:</strong> Typical passwords hold ~30–50 bits of entropy, so
                      security relies entirely on slowing down offline brute-force guesses per dollar.
                    </div>
                    <div>
                      <strong>ALU Parallelism Gap:</strong> A modern GPU packs &gt;16,000 ALUs with tiny per-core
                      registers. Because <code>SHA-256</code> and <code>PBKDF2</code> fit in ~1 KiB of SRAM, GPUs/ASICs
                      evaluate millions to billions of guesses/second at negligible memory cost!
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Argon2id (RFC 9106) — Hybrid Memory-Hard Defense
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Parameters:</strong> Memory <MathFormula tex="m" /> (KiB), passes{' '}
                      <MathFormula tex="t" />, parallelism <MathFormula tex="p" /> lanes, plus 128-bit random salt.
                    </div>
                    <div>
                      <strong>First Half of Pass 0 (Argon2i):</strong> Data-independent memory indexing prevents
                      cache-timing side channels from leaking the password on shared servers.
                    </div>
                    <div>
                      <strong>Remaining Passes (Argon2d):</strong> Next block index derives from previous block content{' '}
                      <code>J = f(B[i-1])</code>, defeating <strong>TMTO</strong> (halving attacker RAM forces{' '}
                      <MathFormula tex="O(k^2)" /> extra recomputation!).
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
                <strong>Why Argon2id over Argon2i or Argon2d alone?</strong> Pure Argon2i uses deterministic memory
                addresses, which allows slightly better Time–Memory Trade-Off (TMTO) attacks by recomputing discarded
                blocks on the fly. Pure Argon2d maximizes TMTO resistance via data-dependent reads, but cache-timing
                attacks on multi-tenant CPUs could observe which cache lines were touched during pass 0.{' '}
                <strong>Argon2id</strong> gets the best of both worlds (RFC 9106 §4).
              </p>
              <Callout kind="production" title="Production Parameter Baseline (RFC 9106 / OWASP)">
                Use <strong>Argon2id</strong> with unique 16-byte random salts, 64 MiB RAM (<code>m=65536</code>),{' '}
                <code>t=3</code> passes, <code>p=1..4</code> tuned to ~200–500 ms on your auth server—and always
                rate-limit login attempts + enforce MFA, because memory-hardness increases cost per guess rather than
                preventing online credential stuffing.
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
            <CodeWalkthrough
              title="Production Symmetric Crypto & KDF Verification (Shell)"
              filename="crypto-ch2-inspect.sh"
              language="bash"
              code={CLI_INSPECT_CODE}
              steps={[
                {
                  title: 'Compute HMAC-SHA256 via openssl dgst',
                  lines: [1, 2, 3],
                  tag: 'RFC 2104',
                  explanation:
                    'Passes a raw hex key via -macopt hexkey:... to OpenSSL EVP_MAC, producing a deterministic 256-bit HMAC tag free from length-extension.',
                },
                {
                  title: 'Derive Domain-Separated Keys via openssl kdf',
                  lines: [5, 6, 7, 8],
                  tag: 'RFC 5869',
                  explanation:
                    'OpenSSL 3.x exposes HKDF directly: supply hexkey (IKM), hexsalt, and context label info:tls13-app-key to extract and expand a 32-byte key.',
                },
                {
                  title: 'Avoid openssl enc; Prefer age AEAD Streaming',
                  lines: [10, 11, 12, 13],
                  tag: 'Production AEAD',
                  explanation:
                    'The openssl enc CLI historically defaulted to weak EVP_BytesToKey MD5 and lacks AEAD authentication framing. Modern `age` combines scrypt/X25519 + HKDF-SHA256 + 64 KiB chunked ChaCha20-Poly1305.',
                },
                {
                  title: 'Audit Argon2id PHC String Parameters',
                  lines: [15, 16],
                  tag: 'RFC 9106',
                  explanation:
                    'Standard PHC encoding stores algorithm (argon2id), version (v=19 = 0x13), memory in KiB (m=65536 = 64 MiB), passes (t=3), lanes (p=1), salt, and tag for seamless future upgrades.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why does <code>age</code> chunk files into 64 KiB AEAD frames?</strong> If you encrypt a 10 GB
                backup as one giant AEAD stream, a receiver decrypting sequentially would have to emit unauthenticated
                plaintext before seeing the final tag at byte 10 GB! Chunking into 64 KiB payloads with incremented
                counters and a final-chunk flag prevents truncation, reordering, and unauthenticated streaming.
              </p>
            </>
          ),
        },
        {
          id: 'check-hkdf-argon2id',
          title: 'Diagnostic Check: HKDF Domain Separation vs. Memory-Hard KDFs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.3',
          takeaway:
            'HKDF provides domain separation and extraction for high-entropy secrets, whereas passwords require memory-hard stretching like Argon2id to throttle GPUs.',
          visual: (
            <CheckQuestion
              scenario="A backend engineer derives an AES-256-GCM key via raw SHA256(ecdh_shared_secret) and hashes user login passwords using HKDF-SHA256(salt, password, info='auth')."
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
                Match the tool to the entropy source: <strong>High-entropy inputs</strong> (ECDH secrets, CSPRNG master
                keys) → fast PRF-based <strong>HKDF</strong>. <strong>Low-entropy human inputs</strong> (passwords,
                passphrases) → slow, DRAM-bound <strong>Argon2id</strong> (or scrypt).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
