import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function DualEcBackdoorSvg() {
  return (
    <svg
      viewBox="0 0 840 330"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of normal Dual_EC_DRBG execution using curve points P and Q versus the Shumow-Ferguson trapdoor recovery using secret scalar e where P = eQ"
    >
      <defs>
        <marker id="dec-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dec-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left Panel: Victim DRBG */}
      <rect x="20" y="18" width="380" height="294" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="210" y="44" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Victim System: Dual_EC_DRBG (P-256)
      </text>
      <text x="210" y="61" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Public fixed curve points P, Q in NIST SP 800-90A (2006)
      </text>

      <rect x="44" y="80" width="332" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="210" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Internal State: s_i  (256-bit secret)
      </text>
      <text x="210" y="121" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Seeded from OS entropy; never leaves process RAM
      </text>

      <rect x="44" y="150" width="156" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="122" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        State Advance
      </text>
      <text x="122" y="192" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        s_&#123;i+1&#125; = x(s_i * P)
      </text>
      <text x="122" y="210" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Forward ECDLP hard
      </text>

      <rect x="220" y="150" width="156" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="298" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Output Block
      </text>
      <text x="298" y="192" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        t_i = x(s_i * Q)
      </text>
      <text x="298" y="210" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Emits r_i = LSB_240(t_i)
      </text>

      <rect x="44" y="238" width="332" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="210" y="261" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Public TLS Nonce / Keygen Output: 30 bytes r_i
      </text>
      <text x="210" y="280" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        16 top bits of x(s_i * Q) truncated (only 2^16 missing!)
      </text>

      {/* Center Leak Arrow */}
      <line x1="402" y1="186" x2="436" y2="186" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#dec-arr-danger)" />

      {/* Right Panel: Trapdoor Holder */}
      <rect x="440" y="18" width="380" height="294" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="630" y="44" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Trapdoor Holder (Knows e where P = e * Q)
      </text>
      <text x="630" y="61" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Shumow &amp; Ferguson (2007) kleptographic recovery
      </text>

      <rect x="464" y="80" width="332" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="630" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        1. Guess Missing 16 Top Bits (2^16 = 65,536 tries)
      </text>
      <text x="630" y="122" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Solve y^2 = x^3 - 3x + b  =&gt;  candidate R = s_i * Q
      </text>

      <rect x="464" y="152" width="332" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="630" y="174" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        2. Apply Secret Trapdoor Scalar e
      </text>
      <text x="630" y="194" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        e * R = e * (s_i * Q) = s_i * (e * Q) = s_i * P
      </text>
      <text x="630" y="212" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        x(e * R) == s_&#123;i+1&#125; (exact internal state!)
      </text>

      <rect x="464" y="238" width="332" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="630" y="261" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        3. Predict All Future Outputs Forever
      </text>
      <text x="630" y="280" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Filter 2^16 candidates against next 2 bytes of r_&#123;i+1&#125;
      </text>
    </svg>
  );
}

export const entropyAndRandomnessTopic: Topic = {
  id: 'entropy-and-randomness-failures',
  number: '2',
  title: 'Entropy, CSPRNGs & Randomness Catastrophes',
  summary:
    'Understand why cryptographic keys require unguessable seeds: hardware TRNGs (RDSEED) vs DRBGs (RDRAND), Linux getrandom(2) ChaCha20 DRNG, the Dual_EC_DRBG kleptographic backdoor, and Debian OpenSSL CVE-2008-0166.',
  status: 'ready',
  sections: [
    {
      id: 'entropy-csprng-failures',
      number: '1.3',
      title: 'Entropy, CSPRNGs & Real-World Randomness Catastrophes',
      depth: 'internals',
      summary:
        'Trace cryptographic randomness from CPU entropy instructions and Linux getrandom(2) through two historic RNG collapses—Dual_EC_DRBG and Debian OpenSSL—plus openssl CLI verification.',
      prerequisites: ['Section 1.2 (PRGs, PRFs)', 'Basic POSIX syscalls and shell familiarity'],
      terms: [
        'CSPRNG',
        'RDSEED vs RDRAND',
        'getrandom(2)',
        'Dual_EC_DRBG',
        'Kleptography',
        'CVE-2008-0166',
      ],
      slides: [
        {
          id: 'hardware-entropy-and-getrandom',
          title: 'Hardware Entropy & OS CSPRNGs: RDSEED, RDRAND & getrandom(2)',
          subtitle: 'Why applications must draw cryptographic keys from kernel CSPRNGs, never libc rand()',
          tag: 'Internals · OS & CPU',
          fragments: 2,
          takeaway:
            'Use getrandom(2) (backed by Linux ChaCha20 stream-cipher DRNG + BLAKE2s hash mixer); RDSEED exposes raw conditioned entropy while RDRAND outputs an AES-CTR_DRBG stream.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Fetching Cryptographic Key Material Safely in C on Linux / BSD"
                filename="keygen_random.c"
                language="c"
                code={`#include <errno.h>
#include <stdint.h>
#include <sys/random.h>

int fill_key_bytes(uint8_t *out, size_t len) {
    size_t offset = 0;
    while (offset < len) {
        ssize_t n = getrandom(out + offset, len - offset, 0);
        if (n < 0) {
            if (errno == EINTR) continue;   /* signal interrupted before ready */
            return -1;                      /* fatal OS error */
        }
        offset += (size_t)n;
    }
    return 0;
}`}
                steps={[
                  {
                    title: 'Block Until Seeded (flags = 0)',
                    lines: [8],
                    tag: 'Boot Safety',
                    explanation:
                      'With flags = 0, getrandom(2) blocks once during early boot until the kernel ChaCha20 DRNG collects 256 bits of entropy, then never blocks again—avoiding early-boot predictable SSH host keys.',
                  },
                  {
                    title: 'Loop Over Partial Reads & EINTR',
                    lines: [7, 9, 10, 14],
                    tag: 'POSIX Hygiene',
                    explanation:
                      'Signals can interrupt blocking syscalls (EINTR), and large requests may return partial chunks. Always loop until all len bytes arrive.',
                  },
                  {
                    title: 'Never Ignore Return Codes',
                    lines: [11],
                    tag: 'Fail Closed',
                    explanation:
                      'Silently continuing with stack garbage or zeroed buffers on failure produces deterministic keys. Fail closed if getrandom(2) errors.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Intel RDSEED vs. RDRAND</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <code>RDSEED</code> (NIST SP 800-90B) reads conditioned thermal silicon noise directly to seed{' '}
                      <strong>DRBGs</strong> (Deterministic Random Bit Generators); <code>RDRAND</code> (NIST SP
                      800-90A) stretches seeds via hardware <code>AES-CTR_DRBG</code>. Linux mixes{' '}
                      <code>RDRAND</code>/<code>RDSEED</code> into its pool via XOR and <strong>BLAKE2s</strong> (a
                      fast cryptographic hash function) — never trusting CPU silicon alone.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Non-Crypto PRNGs Fail</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <code>rand()</code> (a Linear Congruential Generator, <strong>LCG</strong>) and Mersenne Twister (
                      <code>MT19937</code>) lack forward/backward secrecy: observing 624 consecutive 32-bit outputs of{' '}
                      <code>MT19937</code> recovers its entire 19,937-bit state via linear algebra over{' '}
                      <MathFormula tex="\mathbb{F}_2" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>CSPRNG</strong> (Cryptographically Secure Pseudorandom Number Generator) must satisfy two
                requirements beyond passing statistical randomness tests (like Dieharder):
              </p>
              <ul>
                <li>
                  <strong>Next-bit unpredictability (PRG security):</strong> Given the first <MathFormula tex="k" />{' '}
                  output bits, no PPT adversary can predict bit <MathFormula tex="k+1" /> with non-negligible
                  advantage.
                </li>
                <li>
                  <strong>Forward secrecy (backtracking resistance):</strong> Even if an attacker compromises the DRNG
                  internal state at time <MathFormula tex="t" />, re-keying/fast-key-erasure prevents recovering outputs
                  emitted before <MathFormula tex="t" />.
                </li>
              </ul>
              <Callout kind="production" title="Linux 5.17+ Unified ChaCha20 + BLAKE2s DRNG">
                Modern Linux kernels replaced the legacy SHA-1 pool with BLAKE2s entropy extraction feeding a
                ChaCha20-based DRNG with fast-key-erasure on every read, unifying <code>/dev/urandom</code> and{' '}
                <code>getrandom(2)</code> after boot seeding completes.
              </Callout>
            </>
          ),
          terms: ['CSPRNG', 'RDSEED vs RDRAND', 'getrandom(2)'],
        },
        {
          id: 'dual-ec-drbg-kleptography',
          title: 'Kleptography in Standards: The Dual_EC_DRBG Backdoor',
          subtitle: 'How a hidden scalar relation P = eQ turns 30 bytes of public output into full state compromise',
          tag: 'SOTA Failure · Kleptography',
          takeaway:
            'In NIST SP 800-90A Dual_EC_DRBG, knowing e such that P = eQ lets an observer reconstruct the exact next state s_{i+1} = x(eR) from a single 30-byte output.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.6rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                  Black-Box Intuition: One-Way Scalar Multiplication <MathFormula tex="s \cdot P" /> &amp; ECDLP
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Treat scalar multiplication <MathFormula tex="s \cdot P" /> in a cyclic curve group (whose geometry we
                  build in Chapter 4) as a one-way step: multiplying a public point <MathFormula tex="P" /> by a secret
                  integer <MathFormula tex="s" /> is fast, whereas recovering <MathFormula tex="s" /> from{' '}
                  <MathFormula tex="(P, s \cdot P)" /> — the <strong>ECDLP</strong> (<em>Elliptic Curve Discrete
                  Logarithm Problem</em>) — is infeasible. If a standard author secretly sets{' '}
                  <MathFormula tex="P = e \cdot Q" />, that hidden relation <MathFormula tex="e" /> acts as a trapdoor
                  linking output <MathFormula tex="s_i \cdot Q" /> directly to the next secret state{' '}
                  <MathFormula tex="s_{i+1} = x(e \cdot (s_i \cdot Q))" />.
                </p>
              </div>
              <DualEcBackdoorSvg />
              <Derivation
                title="Shumow–Ferguson Trapdoor Equation (CRYPTO 2007)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Normal State Update & Output',
                    tex: 's_{i+1} = x(s_i \\cdot P), \\qquad r_i = \\text{LSB}_{240}(x(s_i \\cdot Q))',
                    note: 'Each step leaks 240 bits (30 bytes) of x(s_i * Q), leaving only 256 - 240 = 16 top bits missing on P-256.',
                  },
                  {
                    label: 'Kleptographic Setup by Standard Author',
                    tex: '\\text{Choose } e \\xleftarrow{\\$} \\mathbb{Z}_n^*, \\quad \\text{publish } P = e \\cdot Q \\text{ (or } Q = e^{-1} P\\text{)}',
                    note: 'Because ECDLP is hard, nobody inspecting (P, Q) can tell whether P was chosen independently or derived from secret scalar e.',
                  },
                  {
                    label: 'Point Recovery & Trapdoor State Jump',
                    tex: 'R = s_i \\cdot Q \\implies e \\cdot R = e(s_i \\cdot Q) = s_i(e \\cdot Q) = s_i \\cdot P \\implies x(e \\cdot R) = s_{i+1}',
                    note: 'Testing <= 2^16 candidate x-coordinates recovers R and predicts every subsequent RNG output—even after TLS session keys are generated!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two halves of the diagram left to right:</strong> On the left is the honest
                victim running <code>Dual_EC_DRBG</code> with secret 256-bit state <code>s_i</code>. Each output step
                computes two curve operations: <code>s_{'{i+1}'} = x(s_i * P)</code> to advance the state, and{' '}
                <code>t_i = x(s_i * Q)</code> to produce the public output — truncating only the top 16 bits and
                emitting the bottom 240 bits (30 bytes) as <code>r_i</code>.
              </p>
              <p>
                Now follow the red arrow to the right panel. Standardized in NIST SP 800-90 (2006) and shipped as the
                default DRBG in commercial libraries (notably RSA BSAFE before 2013 disclosures),{' '}
                <strong>Dual_EC_DRBG</strong> lacked a &ldquo;nothing-up-my-sleeve&rdquo; provenance proof for points{' '}
                <code>P</code> and <code>Q</code>. Anyone who chose a secret scalar <code>e</code> such that{' '}
                <code>P = e * Q</code> simply guesses the 16 missing bits (<MathFormula tex="2^{16} = 65{,}536" />{' '}
                tries, taking milliseconds), reconstructs candidate point <code>R = s_i * Q</code>, multiplies by{' '}
                <code>e</code> to jump straight to <code>s_{'{i+1}'} = x(e * R)</code>, and checks against the next 2
                bytes of output to lock onto every future random number forever!
              </p>
              <Callout kind="research" title="Nothing-Up-My-Sleeve Constants &amp; Formal Withdrawal">
                After Dan Shumow and Niels Ferguson demonstrated the <code>P = eQ</code> backdoor in 2007 and leaked
                documents in 2013 corroborated it, NIST formally removed Dual_EC_DRBG from SP 800-90A Revision 1 (2015).
                Modern curve specs (e.g., Curve25519, Ed25519) mandate verifiable constant derivation from hashes or
                minimal algebraic coefficients.
              </Callout>
            </>
          ),
          terms: ['Dual_EC_DRBG', 'Kleptography'],
          references: [
            {
              label: 'On the Possibility of a Back Door in the NIST SP800-90 Dual Ec Prng',
              authors: 'Dan Shumow, Niels Ferguson',
              venue: 'CRYPTO Rump Session',
              year: 2007,
            },
          ],
        },
        {
          id: 'debian-openssl-and-cli',
          title: 'Debian OpenSSL (CVE-2008-0166) & CLI Key Inspection',
          subtitle: 'How silencing a Valgrind warning collapsed OpenSSL entropy to 32,768 PIDs—plus openssl rand usage',
          tag: 'Production Failure · CLI',
          takeaway:
            'Deleting MD_Update(&m, buf, j) inside ssleay_rand_add() starved OpenSSL of all OS entropy, leaving only getpid() (15 bits = 32,768 possible keys).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Inspecting Kernel Entropy & Generating CSPRNG Keys via OpenSSL CLI"
                filename="inspect_rng.sh"
                language="bash"
                code={`# 1. Generate a 256-bit symmetric key (32 bytes) using OS CSPRNG
openssl rand -hex 32

# 2. Generate URL/config-friendly 256-bit key in Base64
openssl rand -base64 32

# 3. Inspect Linux kernel CSPRNG state (256-bit ChaCha20 pool since 5.17+)
cat /proc/sys/kernel/random/entropy_avail
cat /proc/sys/kernel/random/poolsize`}
                steps={[
                  {
                    title: 'Generate 256-Bit Hex Key',
                    lines: [2],
                    tag: 'Symmetric Keygen',
                    explanation:
                      'openssl rand -hex 32 pulls 32 cryptographically strong bytes from the OS CSPRNG (getrandom / /dev/urandom) and formats 64 hex chars.',
                  },
                  {
                    title: 'Generate Base64 Key / Nonce',
                    lines: [5],
                    tag: 'Token / Secret',
                    explanation:
                      'Produces 44 Base64 characters encoding 256 bits of CSPRNG output—ideal for API secrets or KMS wrapping tests.',
                  },
                  {
                    title: 'Check Linux Entropy Pool Status',
                    lines: [8, 9],
                    tag: 'Kernel View',
                    explanation:
                      'On modern Linux (5.17+), entropy_avail stays pinned at 256 once the ChaCha20 DRNG is initialized; poolsize reports 256.',
                  },
                ]}
              />

              <Callout kind="pitfall" title="CVE-2008-0166: Two Deleted Lines, Two Years of Compromised Keys (2006–2008)">
                In 2006, a Debian patch silenced Valgrind &ldquo;uninitialized memory&rdquo; warnings in{' '}
                <code>crypto/rand/md_rand.c</code> by commenting out <code>MD_Update(&amp;m, buf, j)</code> inside{' '}
                <code>ssleay_rand_add()</code>. That silenced ALL OS entropy mixing—leaving only the process ID (
                <code>PID_MAX_LIMIT = 32,768</code>) to seed every SSH and TLS key across Debian and Ubuntu until May
                2008.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the three CLI commands above:</strong> Command 1 (
                <code>openssl rand -hex 32</code>) requests 32 cryptographically strong bytes directly from the OS
                CSPRNG and formats them as 64 hex characters — ready for a 256-bit symmetric key. Command 2 outputs the
                same 256 bits in URL/config-friendly Base64 (44 characters). Command 3 reads Linux kernel counters: on
                kernels 5.17+, <code>entropy_avail</code> stays pinned at <code>256</code> once the ChaCha20 DRNG is
                seeded (unlike older kernels that fluctuated when reading <code>/dev/random</code>).
              </p>
              <p>
                Why did Valgrind complain in Debian OpenSSL (CVE-2008-0166)? Legacy OpenSSL intentionally hashed
                uninitialized stack bytes alongside real entropy inside <code>ssleay_rand_bytes()</code> (harmless extra
                mixing) AND hashed incoming OS entropy inside <code>ssleay_rand_add()</code>. Removing{' '}
                <code>MD_Update</code> from <code>ssleay_rand_add()</code> broke the sole input funnel for kernel
                randomness! Because attackers could precompute all 32,767 RSA/DSA keys per architecture and key size in
                hours, every SSH key, TLS certificate, and OpenVPN secret generated on affected hosts between September
                2006 and May 2008 had to be revoked and blacklisted.
              </p>
            </>
          ),
          terms: ['CVE-2008-0166'],
        },
        {
          id: 'check-entropy-and-csprng',
          title: 'Retrieval Check: CSPRNGs, Dual_EC_DRBG & Entropy Collapse',
          subtitle: 'Verify how real-world RNG failures bypass mathematical cipher strength',
          tag: 'Check · Section 1.3',
          visual: (
            <CheckQuestion
              scenario="A TLS server runs AES-256-GCM using a PRNG whose seed comes solely from the process ID (1..32,768) concatenated with a 1-second timestamp rounded to the current minute."
              prompt="Why does upgrading from AES-128 to AES-256 fail to restore security here?"
              options={[
                {
                  id: 'a',
                  label: 'AES-256 uses 14 rounds, creating extra linear leakage per block',
                  detail: 'Fourteen rounds widen timing variance across S-box table lookups in RAM.',
                },
                {
                  id: 'b',
                  label: 'GCM relies on 96-bit nonces that truncate 256-bit keys down to 96 bits',
                  detail: 'Every GHASH polynomial multiply loses half the AES-256 key entropy.',
                },
                {
                  id: 'c',
                  label: 'Security depends on seed min-entropy; ~15–20 bits allows key brute force',
                  detail: 'An attacker searches the tiny seed space directly instead of 2^256 keys.',
                },
                {
                  id: 'd',
                  label: 'Dual_EC_DRBG backdoor scalar e works identically on 256-bit AES keys',
                  detail: 'Elliptic-curve point multiplication inverts AES-256 key expansion directly.',
                },
              ]}
              correctId="c"
              explanation="A cipher's 256-bit key space only helps if keys are drawn uniformly from all 2^256 values. When the CSPRNG seed has only ~15 bits (PID) plus a minute timestamp, an attacker simply enumerates the ~2^15-2^20 candidate seeds, runs the same PRNG, and tests each derived AES-256 key."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Trace the attack cost of the weakest link, not the
                strongest link. Even though AES-256 itself resists brute force up to <MathFormula tex="2^{256}" />{' '}
                guesses, every key derived from a seed of only <code>~15–20 bits</code> (32,768 PIDs times ~60
                possible minute boundaries) falls instantly to exhaustive search over the <em>seed space</em>.
              </p>
              <p>
                Cryptographic strength is always bounded by the minimum across the entire chain:{' '}
                <MathFormula tex="\min(\text{seed min-entropy},\; \text{CSPRNG security},\; \text{cipher security})" />.
                Always source keys and nonces from the OS CSPRNG (<code>getrandom(2)</code>, Go&apos;s{' '}
                <code>crypto/rand</code>, or <code>openssl rand</code>).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
