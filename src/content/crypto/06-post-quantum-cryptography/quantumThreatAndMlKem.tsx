import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

const KYBERSLASH_CODE = `// NIST FIPS 203 ML-KEM (q = 3329) message encoding/decoding: KyberSlash vs Constant-Time
// VULNERABLE (KyberSlash 2023): compiler emits variable-latency hardware DIV instruction
void poly_tomsg_vulnerable(uint8_t msg[32], const int16_t a[256]) {
    for (int i = 0; i < 32; i++) {
        msg[i] = 0;
        for (int j = 0; j < 8; j++) {
            uint16_t t = (uint16_t)a[8 * i + j];
            // Secret-dependent operand in hardware division leaks cycle count!
            t = (((t << 1) + 1665) / 3329) & 1;
            msg[i] |= t << j;
        }
    }
}

// CONSTANT-TIME FIX: replace division with fixed-cycle Barrett multiply + shift
void poly_tomsg_ct(uint8_t msg[32], const int16_t a[256]) {
    for (int i = 0; i < 32; i++) {
        msg[i] = 0;
        for (int j = 0; j < 8; j++) {
            uint32_t t = (uint32_t)(uint16_t)a[8 * i + j];
            // round((2 * t) / 3329) mod 2 via ceil(2^28 / 3329) = 80636 (0 mismatches; 80635 fails at t = 832)
            t <<= 1;
            t += 1665;
            t *= 80636;
            t >>= 28;
            msg[i] |= (uint8_t)((t & 1) << j);
        }
    }
}`;

function LweNoiseLatticeSvg() {
  return (
    <svg
      viewBox="0 0 840 350"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Two-panel diagram: Panel A shows a 2D skewed lattice with basis vectors b1 and b2, lattice point As surrounded by a bounded error disk containing noisy sample b = As + e; Panel B shows NIST FIPS 203 ML-KEM-768 Module-LWE structure over Z_3329[X]/(X^256 + 1)"
    >
      <defs>
        <marker id="lwe-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="lwe-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="lwe-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left Panel: 2D Lattice + Bounded LWE Error */}
      <rect x="14" y="12" width="392" height="326" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Bounded Noise on a Lattice (CVP / LWE)
      </text>

      {/* Inner Coordinate Canvas */}
      <rect x="30" y="48" width="360" height="230" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Skewed lattice grid lines */}
      <g stroke="var(--border-strong)" strokeWidth="1" opacity="0.5">
        <line x1="55" y1="255" x2="365" y2="195" />
        <line x1="75" y1="190" x2="365" y2="134" />
        <line x1="95" y1="125" x2="365" y2="73" />
        <line x1="85" y1="265" x2="145" y2="70" />
        <line x1="175" y1="265" x2="235" y2="70" />
        <line x1="265" y1="265" x2="325" y2="70" />
      </g>

      {/* Lattice points */}
      <g fill="var(--text-muted)">
        <circle cx="98" cy="247" r="4" />
        <circle cx="188" cy="229" r="4" />
        <circle cx="278" cy="212" r="4" />
        <circle cx="118" cy="182" r="4" />
        <circle cx="208" cy="164" r="4" />
        <circle cx="298" cy="147" r="4" />
        <circle cx="138" cy="117" r="4" />
        <circle cx="228" cy="99" r="4" />
        <circle cx="318" cy="82" r="4" />
      </g>

      {/* Origin & Basis vectors b1, b2 */}
      <circle cx="98" cy="247" r="5" fill="var(--text)" />
      <text x="86" y="264" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        0
      </text>
      <line x1="98" y1="247" x2="182" y2="230" stroke="var(--teal)" strokeWidth="2.2" markerEnd="url(#lwe-arr-teal)" />
      <text x="144" y="253" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        b₁
      </text>
      <line x1="98" y1="247" x2="116" y2="188" stroke="var(--teal)" strokeWidth="2.2" markerEnd="url(#lwe-arr-teal)" />
      <text x="90" y="214" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        b₂
      </text>

      {/* True lattice point A*s and Error ball */}
      <circle cx="228" cy="99" r="34" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" strokeDasharray="4 3" />
      <circle cx="228" cy="99" r="5.5" fill="var(--accent)" />
      <text x="220" y="88" textAnchor="end" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A·s
      </text>

      {/* Small error vector e leading to b = As + e */}
      <line x1="228" y1="99" x2="251" y2="115" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#lwe-arr-warn)" />
      <circle cx="255" cy="118" r="5.5" fill="var(--danger)" />
      <text x="266" y="122" textAnchor="start" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        b = A·s + e
      </text>
      <text x="247" y="96" textAnchor="start" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ‖e‖ &lt; q/4
      </text>

      {/* Bottom explanatory legend inside Panel A */}
      <text x="30" y="299" fontSize="10" fill="var(--text-secondary)">
        Without noise (e = 0), Gaussian elimination solves A·s = b mod q instantly.
      </text>
      <text x="30" y="317" fontSize="10" fill="var(--text-secondary)">
        Adding small bounded e turns linear algebra into hard Closest Vector search!
      </text>

      {/* Right Panel: Module-LWE in ML-KEM-768 */}
      <rect x="424" y="12" width="402" height="326" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="440" y="34" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. Module-LWE in FIPS 203 ML-KEM-768 (k = 3)
      </text>

      {/* Box 1: Ring */}
      <rect x="440" y="48" width="370" height="76" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="454" y="69" fontSize="10.8" fontWeight="700" fill="var(--text)">
        1. Cyclotomic Polynomial Ring R_q
      </text>
      <text x="454" y="88" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        R_q = Z₃₃₂₉[X] / (X²⁵⁶ + 1)   (q = 3329 = 13·256 + 1)
      </text>
      <text x="454" y="108" fontSize="9.6" fill="var(--text-secondary)">
        Structured polynomial ring cuts keys from megabytes to ~1.2 KB
      </text>

      {/* Box 2: Matrix-Vector Public Key */}
      <rect x="440" y="138" width="370" height="84" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.3" />
      <text x="454" y="159" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        2. Compact Structured Public Key t = A·s + e
      </text>
      <text x="454" y="179" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        A ∈ R_q^(3×3) from seed ρ (32 B) · s, e ∈ R_q³
      </text>
      <text x="454" y="199" fontSize="9.6" fill="var(--text-secondary)">
        Total dimension n·k = 768; scaling k ∈ {'{2, 3, 4}'} tunes security cleanly
      </text>

      {/* Box 3: Error Distribution & Decoding Margin */}
      <rect x="440" y="236" width="370" height="84" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.3" />
      <text x="454" y="257" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. Centered Binomial Noise vs Decoding Margin
      </text>
      <text x="454" y="277" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        s, e ← CBD_η=2 ∈ {'{−2, −1, 0, +1, +2}'}   |   ⌊q/4⌋ = 832
      </text>
      <text x="454" y="297" fontSize="9.6" fill="var(--text-secondary)">
        Decryption failure prob ≈ 2⁻¹⁶⁴ keeps honest decapsulation reliable
      </text>
    </svg>
  );
}

export const quantumThreatAndMlKemTopic: Topic = {
  id: 'quantum-threat-and-ml-kem',
  number: '8.1',
  title: 'Quantum Threats, Lattice Foundations & NIST FIPS 203 ML-KEM',
  summary:
    'Understand Shor vs. Grover quantum speedups, Harvest Now Decrypt Later (HNDL), worst-case SVP/CVP to LWE/Module-LWE reductions, NTT arithmetic in Z_3329[X]/(X^256+1), the Fujisaki–Okamoto CCA2 transform, and the KyberSlash timing side-channel.',
  status: 'ready',
  sections: [
    {
      id: 'quantum-threats-hndl',
      number: '8.1',
      title: 'Quantum Threats & Harvest-Now-Decrypt-Later',
      depth: 'concept',
      summary:
        'Contrast Shor’s polynomial period-finding against Grover’s quadratic search, trace why Harvest Now Decrypt Later makes key-exchange migration urgent today, and motivate the pivot from abelian hidden subgroups to worst-case lattices.',
      prerequisites: ['Chapter 4 (RSA, DH, ECC)', 'Chapter 6 (TLS 1.3 Key Schedule)'],
      terms: [
        'Shor’s Algorithm',
        'Grover’s Algorithm',
        'Harvest Now, Decrypt Later (HNDL)',
        'Abelian Hidden Subgroup Problem',
        'SVP / CVP',
      ],
      slides: [
        {
          id: 'shor-vs-grover-asymmetry',
          title: 'Shor vs. Grover: Why Public-Key Collapses While AES-256 Survives',
          subtitle: 'Algebraic period-finding breaks abelian groups in O((log N)³), whereas unstructured search only halves key bits',
          tag: 'Concept · Quantum Threat Model',
          fragments: 1,
          takeaway:
            'Shor’s quantum period-finding destroys RSA, DH, ECDH, ECDSA, and Ed25519 in O((log N)³) gates, while Grover’s O(√N) unstructured search leaves AES-256 and SHA-256/SHA-384 quantum-safe.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Shor’s Algorithm (1994): Total Algebraic Collapse
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Target Structure:</strong> Integer factoring (<MathFormula tex="N = pq" />), finite-field
                      DLP, and ECDLP all reduce to the <strong>Abelian Hidden Subgroup Problem</strong>—finding the
                      period <MathFormula tex="r" /> of a periodic function such as{' '}
                      <MathFormula tex="f(x) = a^x \bmod N" />.
                    </div>
                    <div>
                      <strong>Quantum Fourier Transform (QFT):</strong> Evaluating <MathFormula tex="f" /> in
                      superposition and applying QFT extracts <MathFormula tex="r" /> in{' '}
                      <MathFormula tex="O((\log N)^3)" /> quantum gates. Both 3072-bit RSA and 256-bit Curve25519 fall
                      to a Cryptographically Relevant Quantum Computer (CRQC).
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--border-strong)' }}>
                  <div className="panel-box-title">Affected Classical Primitives</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div>
                      <strong>Broken by Shor:</strong> RSA-OAEP, RSA-PSS, <strong>FFDHE</strong> (finite-field DH),
                      ECDH / X25519, ECDSA, Ed25519, <strong>BLS</strong> (pairing-based signatures).
                    </div>
                    <div>
                      <strong>Immune to Shor:</strong> Symmetric ciphers, MACs, and cryptographic hashes lack hidden
                      abelian period structure.
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Grover’s Algorithm (1996): Quadratic Speedup Only
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>Unstructured Search:</strong> Finding a preimage or key in a{' '}
                        <MathFormula tex="2^k" />-element space takes{' '}
                        <MathFormula tex="O(\sqrt{2^k}) = O(2^{k/2})" /> sequential quantum oracle calls—and does{' '}
                        <em>not</em> parallelize linearly across quantum cores.
                      </div>
                      <div>
                        <strong>Symmetric Parameter Guidance:</strong> AES-128 drops toward{' '}
                        <MathFormula tex="\sim 2^{64}" /> oracle queries (tighter with NIST depth limits), whereas{' '}
                        <strong>AES-256</strong> retains <MathFormula tex="\ge 2^{128}" /> security and{' '}
                        <strong>SHA-256 / SHA-384</strong> remain quantum-safe.
                      </div>
                    </div>
                  </div>

                  <Callout kind="invariant" title="Asymmetric Risk Profile">
                    You do <strong>not</strong> need post-quantum AES or post-quantum HMAC-SHA-256. Quantum computing is
                    an asymmetric emergency: key encapsulation (KEMs) and digital signatures must replace RSA and ECC,
                    while AES-256-GCM, ChaCha20-Poly1305, and SHA-384 stay intact.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the left (red) vs. right (green) panels:</strong> Left shows <strong>Shor&apos;s
                algorithm</strong>—it destroys every public-key cipher built on factoring or discrete logarithms in
                polynomial time because all of them share hidden periodic structure that the Quantum Fourier Transform
                amplifies. Right shows <strong>Grover&apos;s algorithm</strong>—it speeds up brute-force search over
                unstructured symmetric keys only by a square root (<MathFormula tex="2^k \to 2^{k/2}" />), leaving
                256-bit AES and SHA-256/384 safely out of reach.
              </p>
              <p>
                Notice how NIST&apos;s post-quantum security categories explicitly calibrate against Grover and quantum
                collision bounds: <strong>Category 1</strong> matches AES-128 key-search effort,{' '}
                <strong>Category 3</strong> matches AES-192 (targeted by ML-KEM-768 and ML-DSA-65), and{' '}
                <strong>Category 5</strong> matches AES-256.
              </p>
            </>
          ),
          references: [
            {
              label: 'Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer',
              authors: 'Shor, P. W.',
              venue: 'SIAM Journal on Computing',
              year: 1997,
            },
            {
              label: 'A Fast Quantum Mechanical Algorithm for Database Search',
              authors: 'Grover, L. K.',
              venue: 'STOC 1996',
              year: 1996,
            },
          ],
        },
        {
          id: 'harvest-now-decrypt-later',
          title: 'Harvest Now, Decrypt Later (HNDL) & The Lattice Pivot',
          subtitle: 'Why confidentiality migrates before authentication—and why lattices resist QFT',
          tag: 'Concept · Threat Timing & Geometry',
          fragments: 1,
          takeaway:
            'Recorded TLS key exchanges can be decrypted retroactively (HNDL), making KEM migration urgent today, while lattice SVP/CVP problems avoid abelian period structure.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Confidentiality vs. Authentication Asymmetry
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>HNDL (Confidentiality):</strong> An eavesdropper capturing today’s TLS 1.3{' '}
                      <code>X25519</code> handshake + encrypted records can store them on disk and break the ECDHE
                      transcript in 10–15 years. If your data secrecy lifetime exceeds CRQC arrival, it is{' '}
                      <em>already exposed today</em>.
                    </div>
                    <div>
                      <strong>Signatures (Authentication):</strong> A quantum computer built in 2038 cannot retroactively
                      spoof a TLS 1.3 <code>CertificateVerify</code> that you verified live in 2026. Signatures only
                      become urgent before CRQCs arrive—except for long-lived root CAs and firmware roots of trust.
                    </div>
                  </div>
                </div>

                <Callout kind="production" title="Migration Priority Order">
                  Industry deploys <strong>hybrid KEMs</strong> (<code>X25519MLKEM768</code>) immediately to kill HNDL,
                  while rolling out PQ signatures carefully where certificate bloat matters less (root CAs, code
                  signing, SSH keys).
                </Callout>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Mathematical Shift: Abelian Groups → High-Dimensional Lattices
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>What is a Lattice?</strong> Given linearly independent basis vectors{' '}
                        <MathFormula tex="B = [b_1, \dots, b_n] \in \mathbb{R}^{m \times n}" />, the lattice{' '}
                        <MathFormula tex="\mathcal{L}(B) = \{ B z : z \in \mathbb{Z}^n \}" /> is a discrete additive
                        grid in high-dimensional space.
                      </div>
                      <div>
                        <strong>SVP &amp; CVP:</strong> Finding the shortest non-zero lattice vector (
                        <strong>SVP</strong>, <em>Shortest Vector Problem</em>) or nearest lattice point to a noisy
                        target (<strong>CVP</strong>, <em>Closest Vector Problem</em>) in{' '}
                        <MathFormula tex="n \ge 500" /> dimensions requires exponential time even for known quantum
                        algorithms—and enjoys <strong>worst-case to average-case</strong> hardness reductions (Ajtai 1996,
                        Regev 2005).
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Why QFT Doesn’t Break Lattices
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      LWE adds bounded random noise <MathFormula tex="e" /> to modular linear equations{' '}
                      <MathFormula tex="b = A s + e \bmod q" />. That noise destroys exact periodic group structure,
                      preventing Shor’s QFT interference from isolating <MathFormula tex="s" />.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A helpful mental model: RSA/ECC security rests on the <em>average-case</em> hardness of specific moduli or
                curves—if a single curve has an algebraic weakness, random instances can fail. By contrast, Regev’s{' '}
                <strong>Learning With Errors (LWE)</strong> reduction proves that breaking random LWE instances on average
                is at least as hard as solving approximate <strong>GapSVP</strong> / <strong>SIVP</strong> in the{' '}
                <em>worst case</em> over all lattices of that dimension.
              </p>
            </>
          ),
          references: [
            {
              label: 'On Lattices, Learning with Errors, Random Linear Codes, and Cryptography',
              authors: 'Regev, O.',
              venue: 'STOC 2005 / JACM 2009',
              year: 2009,
            },
          ],
        },
        {
          id: 'check-quantum-threat-hndl',
          title: 'Diagnostic Check: Quantum Threat & HNDL Prioritization',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1',
          takeaway:
            'HNDL threatens stored ECDHE/RSA ciphertexts retroactively, so hybrid KEMs deploy first while AES-256 and SHA-384 remain quantum-safe.',
          visual: (
            <CheckQuestion
              scenario="A healthcare platform handles patient records requiring 25-year confidentiality over TLS 1.3 (X25519 + ECDSA P-256 + AES-256-GCM + SHA-384). Engineering must prioritize its post-quantum migration roadmap."
              prompt="Which threat assessment and first migration step is cryptographically accurate?"
              options={[
                {
                  id: 'a',
                  label: 'Upgrade AES-256-GCM to a 512-bit block cipher first because Shor breaks symmetric S-boxes in polynomial time.',
                },
                {
                  id: 'b',
                  label: 'Deploy hybrid X25519MLKEM768 key exchange first because recorded X25519 traffic is vulnerable to HNDL decryption.',
                },
                {
                  id: 'c',
                  label: 'Replace ECDSA certificates before key exchange because past TLS signatures can be forged retroactively offline.',
                },
                {
                  id: 'd',
                  label: 'Upgrade SHA-384 hashes to SHA3-1024 because Grover’s algorithm collapses hash collision bounds to constant time.',
                },
              ]}
              correctId="b"
              explanation="Shor’s O((log N)³) period-finding breaks X25519 and ECDSA, whereas Grover only halves symmetric search (leaving AES-256 and SHA-384 quantum-safe). Because passive attackers can record today’s X25519 TLS ciphertexts and decrypt them later (Harvest Now, Decrypt Later), deploying hybrid KEMs (X25519MLKEM768) is the urgent confidentiality priority."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Walk backward from the attacker&apos;s timeline. A
                passive eavesdropper recording today&apos;s encrypted traffic can save it for 15 years and apply
                Shor&apos;s algorithm to break the recorded <code>X25519</code> key exchange retroactively—that is{' '}
                <strong>HNDL</strong> (<em>Harvest Now, Decrypt Later</em>). By contrast, Option C reverses causality: a
                quantum computer built in 2038 cannot retroactively spoof an authentication check that your browser
                already verified live in 2026. And AES-256/SHA-384 remain quantum-safe against Grover, making hybrid{' '}
                <code>X25519MLKEM768</code> the undisputed first priority.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lattice-ml-kem-fips203',
      number: '8.2',
      title: 'Lattice Foundations & NIST FIPS 203 ML-KEM',
      depth: 'mechanism',
      summary:
        'Derive LWE and Module-LWE over Z_3329[X]/(X^256+1), speed up polynomial products with the Number Theoretic Transform (NTT), enforce IND-CCA2 via the Fujisaki–Okamoto transform, and eliminate the KyberSlash division timing leak.',
      prerequisites: ['Section 8.1 (SVP/CVP intuition)', 'Chapter 4 (IND-CCA2 KEMs)'],
      terms: [
        'Learning With Errors (LWE)',
        'Module-LWE',
        'Number Theoretic Transform (NTT)',
        'Fujisaki–Okamoto (FO) Transform',
        'ML-KEM-768 (FIPS 203)',
        'KyberSlash',
      ],
      slides: [
        {
          id: 'lwe-and-module-lwe',
          title: 'Learning With Errors (LWE) & Module-LWE (FIPS 203)',
          subtitle: 'Turning trivial modular linear algebra into hard noisy geometry—then shrinking keys via polynomial rings',
          tag: 'Mechanism · LWE & Ring Structure',
          fragments: 1,
          takeaway:
            'Adding small centered-binomial noise e to b = A·s + e mod q defeats Gaussian elimination, while Module-LWE over Z₃₃₂₉[X]/(X²⁵⁶+1) cuts key sizes from megabytes to ~1.2 KB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LweNoiseLatticeSvg />
              <Fragment index={1}>
                <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Plain LWE Needs Megabyte Keys—and How Module-LWE Fixes It
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Standard unstructured LWE uses a dense <MathFormula tex="n \times n" /> matrix{' '}
                      <MathFormula tex="A" /> (hundreds of KB). <strong>Module-LWE</strong> replaces scalar entries with
                      degree-255 polynomials in <MathFormula tex="R_q = \mathbb{Z}_{3329}[X]/(X^{256}+1)" /> and expands{' '}
                      <MathFormula tex="A \in R_q^{k \times k}" /> deterministically from a 32-byte seed{' '}
                      <MathFormula tex="\rho" />—shrinking ML-KEM-768 (<MathFormula tex="k=3" />) public keys to{' '}
                      <strong>1,184 bytes</strong>!
                    </div>
                  </div>
                  <Callout kind="invariant" title="Module Rank Tuning Without Redesign">
                    Changing only <MathFormula tex="k \in \{2, 3, 4\}" /> scales security across{' '}
                    <strong>ML-KEM-512</strong> (Cat 1, 800 B pk), <strong>ML-KEM-768</strong> (Cat 3, 1,184 B pk), and{' '}
                    <strong>ML-KEM-1024</strong> (Cat 5, 1,568 B pk) while reusing the exact same degree-256 polynomial
                    ring <MathFormula tex="R_q" /> and C/Rust kernels.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through both panels of the LWE lattice diagram:</strong> In <strong>Panel A</strong> (left),
                follow the teal basis vectors <code>b₁, b₂</code> to an exact lattice point <code>A·s</code>. Without
                noise (<code>e = 0</code>), Gaussian elimination recovers <code>s</code> in milliseconds. Adding a small
                orange error vector <code>e</code> inside the dashed radius pushes the public sample to the red dot{' '}
                <code>b = A·s + e</code>—turning linear algebra into a hard Closest Vector Problem!
              </p>
              <p>
                In <strong>Panel B</strong> (right), see how <strong>FIPS 203 ML-KEM-768</strong> shrinks keys from
                megabytes down to ~1.2 KB: instead of scalar entries, each matrix slot holds a degree-255 polynomial in{' '}
                <MathFormula tex="\mathbb{Z}_{3329}[X]/(X^{256}+1)" />. Using rank <MathFormula tex="k = 3" /> (
                <strong>Module-LWE</strong>) instead of <MathFormula tex="k = 1" /> (Ring-LWE) interpolates cleanly
                between unstructured LWE safety and Ring-LWE compactness.
              </p>
            </>
          ),
          references: [
            {
              label: 'FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard',
              authors: 'NIST',
              venue: 'Federal Information Processing Standards Publication',
              year: 2024,
            },
          ],
        },
        {
          id: 'ntt-and-ml-kem-fo',
          title: 'Number Theoretic Transform (NTT) & Fujisaki–Okamoto (FO) Transform',
          subtitle: 'FFT over Z_q speeds A·s to O(n log n), while FO re-encryption seals Kyber Public-Key Encryption (K-PKE) against CCA2 attacks',
          tag: 'Mechanism · NTT & FO Derivation',
          fragments: 1,
          takeaway:
            'ML-KEM uses a 7-layer Number Theoretic Transform (NTT) over Z₃₃₂₉[X]/(X²⁵⁶+1) for O(n log n) polynomial multiplication, and applies the Fujisaki–Okamoto (FO) transform to turn IND-CPA K-PKE into IND-CCA2.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong>Intuition:</strong> The <strong>Number Theoretic Transform (NTT)</strong> is the Fast Fourier
                Transform (FFT) over finite field <MathFormula tex="\mathbb{Z}_q" /> instead of complex numbers, cutting{' '}
                <MathFormula tex="O(n^2)" /> schoolbook polynomial multiplication to <MathFormula tex="O(n \log n)" />{' '}
                pointwise products. Meanwhile, raw <strong>Kyber Public-Key Encryption (K-PKE)</strong> only hides
                plaintexts against passive attackers (IND-CPA); the <strong>Fujisaki–Okamoto (FO)</strong> transform forces
                deterministic re-encryption during decapsulation so any forged ciphertext fails silently, stopping
                chosen-ciphertext reaction attacks.
              </div>

              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <Derivation
                  title="FO Transform: IND-CPA K-PKE → IND-CCA2 ML-KEM"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Underlying IND-CPA K-PKE (Noisy Regev)',
                      tex: 'u = A^T r + e_1,\\quad v = t^T r + e_2 + \\lfloor q/2 \\rceil m \\pmod{3329}',
                      note: 'By itself, K-PKE is only IND-CPA: an attacker who tweaks (u, v) to probe decryption failures recovers secret s!',
                    },
                    {
                      label: '2. Deterministic Coin Generation (Encaps)',
                      tex: '(K, r) = G(m \\parallel H(ek)),\\quad c = \\text{K-PKE.Enc}(ek, m; r)',
                      note: 'Encaps hashes fresh 32-byte seed m with H(ek) so coins r are bound deterministically to m and the public key.',
                    },
                    {
                      label: '3. Decrypt & Re-Encrypt Verification (Decaps)',
                      tex: 'm\' = \\text{K-PKE.Dec}(dk_{\\text{PKE}}, c),\\quad (K\', r\') = G(m\' \\parallel H(ek)),\\quad c\' = \\text{K-PKE.Enc}(ek, m\'; r\')',
                      note: 'The receiver re-runs encryption from m′ to check whether c could have been honestly generated.',
                    },
                    {
                      label: '4. Constant-Time Implicit Rejection',
                      tex: 'K_{\\text{out}} = \\begin{cases} K\' & \\text{if } c = c\' \\\\ \\bar{K} = J(z \\parallel c) & \\text{if } c \\neq c\' \\end{cases}',
                      note: 'If c ≠ c′, ML-KEM never throws a distinguishing error—it silently returns pseudorandom K̄ derived from secret z and c.',
                    },
                  ]}
                />

                <Fragment index={1}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                    <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                        Incomplete 7-Layer NTT in <MathFormula tex="\mathbb{Z}_{3329}[X]/(X^{256}+1)" />
                      </div>
                      <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                        <div>
                          <strong>Why <MathFormula tex="q = 3329" />?</strong>{' '}
                          <MathFormula tex="3329 - 1 = 3328 = 13 \times 256" />, so <MathFormula tex="\mathbb{Z}_{3329}^\times" />{' '}
                          contains primitive 256th roots of unity—but <strong>not</strong> 512th roots!
                        </div>
                        <div>
                          <strong>7 Layers Instead of 8:</strong> The NTT factors <MathFormula tex="X^{256}+1" /> into 128
                          quadratic polynomials <MathFormula tex="X^2 - \zeta^{2i+1}" />. Matrix-vector multiply{' '}
                          <MathFormula tex="\hat{A}\hat{s}" /> takes 128 tiny 2-coeff schoolbook base muls in{' '}
                          <MathFormula tex="O(n \log n)" /> overall—making ML-KEM-768 faster than X25519 in CPU cycles!
                        </div>
                      </div>
                    </div>

                    <Callout kind="pitfall" title="Why Re-Encryption Is Non-Negotiable">
                      Skip step 3 (<MathFormula tex="c = c'" />) and an active attacker can flip specific ciphertext
                      coordinates to push noise across <MathFormula tex="\lfloor q/4 \rfloor = 832" />, watch whether a
                      handshake succeeds, and binary-search your secret vector <MathFormula tex="s" /> (Fluhrer–Gentry /
                      decryption-failure oracle).
                    </Callout>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 4-step FO Transform Derivation on the left:</strong> Step 1 shows raw{' '}
                <code>K-PKE</code> (noisy Regev encryption), which is only <em>IND-CPA</em> because tampering with{' '}
                <code>(u, v)</code> probes decryption failures to leak secret <code>s</code>. Step 2 forces{' '}
                <code>Encaps</code> to derive coins <code>r</code> deterministically from <code>G(m || H(ek))</code>.
                Steps 3–4 are the heart of <strong>IND-CCA2</strong>: during decapsulation, the receiver re-encrypts
                the recovered <code>m′</code> into <code>c′</code>; if <code>c ≠ c′</code>, it never raises an error—it
                silently returns a pseudorandom key <MathFormula tex="\bar{K} = J(z \parallel c)" />!
              </p>
              <p>
                In FIPS 203, <MathFormula tex="G" /> = <code>SHA3-512</code>, <MathFormula tex="H" /> ={' '}
                <code>SHA3-256</code>, <MathFormula tex="J" /> = <code>SHAKE256</code>, and matrix{' '}
                <MathFormula tex="\hat{A}" /> expands via <code>SHAKE128</code> rejection sampling.
              </p>
            </>
          ),
          references: [
            {
              label: 'Secure Integration of Asymmetric and Symmetric Encryption Schemes (FO Transform)',
              authors: 'Fujisaki, E., & Okamoto, T.',
              venue: 'CRYPTO 1999 / Journal of Cryptology',
              year: 2013,
            },
          ],
        },
        {
          id: 'kyberslash-and-constant-time',
          title: 'ML-KEM-768 Wire Sizes & The KyberSlash Timing Leak',
          subtitle: 'How a single C integer division operator / leaked secret polynomial keys via hardware div latency',
          tag: 'Internals · FIPS 203 & KyberSlash',
          fragments: 1,
          takeaway:
            'ML-KEM-768 uses 1,184 B pk and 1,088 B ct; compiling / 3329 into a variable-latency hardware div instruction created KyberSlash—fixed by constant-time Barrett multiply-shift.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="KyberSlash (2023): Secret-Dependent Division vs. Constant-Time Barrett Shift"
                filename="mlkem_tomsg.c"
                language="c"
                code={KYBERSLASH_CODE}
                steps={[
                  {
                    title: 'Noisy Decoded Coefficient t',
                    lines: [7],
                    tag: 'Secret Data',
                    explanation:
                      'During K-PKE.Dec, polynomial coefficient t = v − sᵀu mod 3329 directly depends on secret vector s and carries secret message bit rounding.',
                  },
                  {
                    title: 'KyberSlash Bug: Integer Division by 3329',
                    lines: [9],
                    tag: 'Timing Leak',
                    explanation:
                      'Writing (((t << 1) + 1665) / 3329) looks innocent in C, but many compilers emit a hardware DIV instruction whose cycle count varies with the dividend t! Measuring decapsulation timing recovered secret keys in real libraries.',
                  },
                  {
                    title: 'Constant-Time Fix: Barrett Multiply + Right Shift',
                    lines: [21, 22, 23, 24],
                    tag: 'Constant-Time',
                    explanation:
                      'Multiplying by ceil(2²⁸ / 3329) = 80636 and shifting right 28 bits computes ⌊((2t + 1665) · 80636) / 2²⁸⌋ with zero mismatches across 0 ≤ t < 3329 (fixing 80635, which fails at t = 832) using only fixed-cycle MUL and SHR.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      NIST FIPS 203 Exact Byte Sizes (ML-KEM-768 Default)
                    </div>
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      ML-KEM-512 (Cat 1): pk = 800 B  | ct = 768 B   | ss = 32 B<br />
                      <strong>ML-KEM-768 (Cat 3): pk = 1,184 B | ct = 1,088 B | ss = 32 B</strong><br />
                      ML-KEM-1024 (Cat 5): pk = 1,568 B | ct = 1,568 B | ss = 32 B
                    </div>
                  </div>

                  <Callout kind="pitfall" title="Silent Compiler Regressions">
                    Even in Kyber reference C code, <code>poly_tomsg</code> and compression helpers used{' '}
                    <code>/ KYBER_Q</code> because authors assumed a constant divisor compiles to Barrett
                    multiplication. Always verify emitted assembly (zero <code>div</code> / <code>idiv</code> /{' '}
                    <code>udiv</code> on secrets)!
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Disclosed in late 2023 by Daniel J. Bernstein, Karthikeyan Bhargavan, Shivam Bhasin, Anupam
                Chattopadhyay, Tee Kiah Chia, Matthias J. Kannwischer, Franziskus Kiefer, Thales B. Paiva, Prasanna
                Ravi, and Goutam Tamvada, <strong>KyberSlash1</strong> and <strong>KyberSlash2</strong> affected
                multiple production Kyber/ML-KEM implementations (including Go, Rust, and C variants depending on
                compiler target flags such as <code>-Os</code> or ARM Cortex-M without single-cycle dividers). Why does{' '}
                <MathFormula tex="80636 / 2^{28}" /> work instead of <MathFormula tex="80635 / 2^{28}" />? Because{' '}
                <MathFormula tex="2^{28} / 3329 \approx 80635.463" />: the floor <MathFormula tex="80635" /> fails
                specifically at <MathFormula tex="t = 832" /> (<MathFormula tex="2t + 1665 = 3329" />), where{' '}
                <MathFormula tex="3329 \times 80635 = 268{,}433{,}915 &lt; 2^{28}" /> yields <code>0</code> instead of{' '}
                <code>1</code>, whereas ceiling <MathFormula tex="80636" /> achieves zero mismatches across all{' '}
                <MathFormula tex="0 \le t &lt; 3329" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'KyberSlash: Exploiting Secret-Dependent Division Timings in Kyber Implementations',
              authors:
                'Bernstein, D. J., Bhargavan, K., Bhasin, S., Chattopadhyay, A., Chia, T. K., Kannwischer, M. J., Kiefer, F., Paiva, T. B., Ravi, P., & Tamvada, G.',
              venue: 'IACR TCHES / kyberslash.cr.yp.to',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-ml-kem-fo-kyberslash',
          title: 'Diagnostic Check: FO Transform & KyberSlash',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2',
          takeaway:
            'FO re-encryption + implicit rejection blocks chosen-ciphertext reaction attacks, while constant-time Barrett multiply-shift eliminates KyberSlash hardware div timing leaks.',
          visual: (
            <CheckQuestion
              scenario="An audit of a custom FIPS 203 ML-KEM-768 decapsulation routine flags two issues: (1) it returns an explicit INVALID_CIPHERTEXT error whenever re-encryption c′ ≠ c fails, and (2) message decoding uses ((t << 1) + 1665) / 3329."
              prompt="What security defects do those two findings introduce?"
              options={[
                {
                  id: 'a',
                  label: 'Returning an error prevents NTT butterfly folding, and / 3329 overflows 16-bit registers on valid keys.',
                },
                {
                  id: 'b',
                  label: 'Explicit rejection breaks IND-CPA semantic secrecy, and / 3329 allows Shor’s algorithm to factor q = 3329.',
                },
                {
                  id: 'c',
                  label: 'Returning an error leaks seed ρ publicly, and / 3329 forces ciphertext sizes from 1,088 B up to 1,568 B.',
                },
                {
                  id: 'd',
                  label: 'Explicit rejection leaks a timing/error oracle, and / 3329 emits variable-latency div leaking secret keys.',
                },
              ]}
              correctId="d"
              explanation="FIPS 203 requires constant-time implicit rejection (returning pseudorandom K̄ = J(z ‖ c) when c ≠ c′) so callers cannot distinguish valid vs invalid ciphertexts via errors or timing. Meanwhile, integer division by 3329 can compile to a secret-dependent variable-latency DIV instruction (KyberSlash), fixed via Barrett multiply-shift."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Both findings leak a 1-bit oracle directly tied to
                the secret vector <code>s</code>! First, in an IND-CCA2 KEM, even throwing an error or taking a
                different code path when re-encryption fails (<code>c ≠ c′</code>) exposes a validation oracle—so both
                branches must execute identically and pick <MathFormula tex="K'" /> vs. <MathFormula tex="\bar{K}" />{' '}
                via constant-time conditional select (<code>cmov</code>). Second, dividing by constant{' '}
                <code>3329</code> can still emit a variable-latency hardware <code>DIV</code> instruction (KyberSlash),
                which must be replaced by fixed-cycle Barrett multiply-shift.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
