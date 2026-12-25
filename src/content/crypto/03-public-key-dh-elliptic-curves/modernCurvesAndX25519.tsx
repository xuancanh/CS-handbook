import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';
import { EccKeyExchangeLab } from './labs/EccKeyExchangeLab';

const X25519_LADDER_C = `// RFC 7748 §5 constant-time scalar clamping + CSWAP Montgomery ladder
static void cswap(uint64_t swap, fe x2, fe x3) {
    uint64_t mask = 0ULL - swap; // 0x000..0 if swap==0, 0xfff..f if swap==1
    for (int i = 0; i < 4; i++) {
        uint64_t dummy = mask & (x2[i] ^ x3[i]);
        x2[i] ^= dummy;
        x3[i] ^= dummy;
    }
}

void x25519_clamp_and_ladder(uint8_t k[32], const fe u_in, fe out_u) {
    k[0]  &= 248; // clear bits 0,1,2 -> k is divisible by cofactor 8
    k[31] &= 127; // clear bit 255    -> k < 2^255
    k[31] |= 64;  // set bit 254      -> fixed top bit (constant 255 steps)

    fe x2 = {1}, z2 = {0}, x3, z3 = {1};
    fe_copy(x3, u_in);
    uint64_t swap = 0;

    for (int t = 254; t >= 0; t--) {
        uint64_t k_t = (k[t >> 3] >> (t & 7)) & 1;
        swap ^= k_t;
        cswap(swap, x2, x3);
        cswap(swap, z2, z3);
        swap = k_t;
        ladder_step(u_in, x2, z2, x3, z3); // xDBL(x2,z2) + xADD(x2,z2,x3,z3)
    }
    cswap(swap, x2, x3);
    cswap(swap, z2, z3);
    fe_inv(z2_inv, z2);      // single Fermat inversion z2^(p-2) mod (2^255 - 19)
    fe_mul(out_u, x2, z2_inv);
}`;

function MontgomeryLadderSvg() {
  return (
    <svg
      viewBox="0 0 840 350"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Constant-time RFC 7748 X25519 Montgomery ladder maintaining invariant R1 minus R0 equals P across 255 branchless CSWAP, xDBL, and xADD iterations, plus the 256-bit clamped scalar layout"
    >
      <defs>
        <marker id="ml-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ml-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Panel: Constant-Time Montgomery Ladder Pipeline */}
      <rect x="14" y="12" width="812" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Constant-Time x-Only Montgomery Ladder (t = 254 → 0, Zero Secret Branches)
      </text>
      <text x="810" y="34" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Invariant: (X₃:Z₃) − (X₂:Z₂) = P (u₁)
      </text>

      {/* Stage 1: Init */}
      <rect x="30" y="52" width="144" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="102" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        1. Init State
      </text>
      <text x="102" y="94" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        R₀ = (1 : 0) = 𝒪
      </text>
      <text x="102" y="114" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        R₁ = (u₁ : 1) = P
      </text>
      <text x="102" y="138" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        swap = 0
      </text>

      <line x1="174" y1="105" x2="206" y2="105" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ml-arr-acc)" />

      {/* Stage 2: CSWAP */}
      <rect x="208" y="52" width="176" height="106" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="296" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. Branchless CSWAP
      </text>
      <text x="296" y="94" textAnchor="middle" fontSize="10.3" fontFamily="var(--font-mono)" fill="var(--text)">
        mask = 0 − (swap ⊕ k_t)
      </text>
      <text x="296" y="114" textAnchor="middle" fontSize="10.3" fontFamily="var(--font-mono)" fill="var(--text)">
        R₀, R₁ ^= mask &amp; (R₀⊕R₁)
      </text>
      <text x="296" y="138" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Identical memory touches!
      </text>

      <line x1="384" y1="105" x2="416" y2="105" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ml-arr-acc)" />

      {/* Stage 3: xDBL + xADD */}
      <rect x="418" y="52" width="212" height="106" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="524" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        3. Differential Step (Always)
      </text>
      <text x="524" y="94" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        R₁′ = xADD(R₀, R₁, u₁)
      </text>
      <text x="524" y="114" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        R₀′ = xDBL(R₀, a₂₄)
      </text>
      <text x="524" y="138" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        a₂₄ = (486662 − 2)/4 = 121665
      </text>

      <line x1="630" y1="105" x2="662" y2="105" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ml-arr-ok)" />

      {/* Stage 4: Final Inversion */}
      <rect x="664" y="52" width="146" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="737" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        4. Affine Output
      </text>
      <text x="737" y="94" textAnchor="middle" fontSize="10.3" fontFamily="var(--font-mono)" fill="var(--text)">
        CSWAP(swap, R₀, R₁)
      </text>
      <text x="737" y="114" textAnchor="middle" fontSize="10.3" fontFamily="var(--font-mono)" fill="var(--text)">
        u = X₂ · Z₂^(p−2)
      </text>
      <text x="737" y="138" textAnchor="middle" fontSize="9.5" fill="var(--ok)">
        1 inversion total!
      </text>

      <text x="30" y="192" fontSize="10.3" fill="var(--text-secondary)">
        Loop runs 255 fixed iterations: k_t = 0 and k_t = 1 execute the exact same xDBL + xADD arithmetic and instruction stream.
      </text>

      {/* Bottom Panel: RFC 7748 256-Bit Scalar Clamping Layout */}
      <rect x="14" y="226" width="812" height="112" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="248" fontSize="12" fontWeight="700" fill="var(--text)">
        B. RFC 7748 Scalar Clamping (32-Byte Little-Endian Scalar k)
      </text>
      <text x="810" y="248" textAnchor="end" fontSize="10.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        k ∈ 8 · [2²⁵¹, 2²⁵² − 1]
      </text>

      {/* Bit Segments */}
      <rect x="30" y="264" width="92" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="76" y="281" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        b₂₅₅ = 0
      </text>
      <text x="76" y="296" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        k[31] &amp;= 127
      </text>

      <rect x="128" y="264" width="106" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="181" y="281" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        b₂₅₄ = 1
      </text>
      <text x="181" y="296" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        k[31] |= 64
      </text>

      <rect x="240" y="264" width="424" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="452" y="281" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Bits 253 … 3 : 251 Uniform Secret Random Bits
      </text>
      <text x="452" y="296" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Full ~125.5-bit security against Pollard rho (order ℓ ≈ 2²⁵² + 27742317777372353535851937790883648493)
      </text>

      <rect x="670" y="264" width="140" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="740" y="281" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        b₂b₁b₀ = 000
      </text>
      <text x="740" y="296" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        k[0] &amp;= 248 (8 | k)
      </text>

      <text x="30" y="326" fontSize="10.2" fill="var(--text-secondary)">
        b₂₅₄ = 1 prevents variable-length ladder shortcuts; b₂b₁b₀ = 000 clears main cofactor 8 AND twist cofactor 4 simultaneously.
      </text>
    </svg>
  );
}

export const modernCurvesX25519Topic: Topic = {
  id: 'modern-curves-x25519',
  number: '3.2',
  title: 'Modern Curves: Curve25519, X25519 & Subtle Traps',
  summary:
    'Design constant-time x-only ECDH with Montgomery curves and the CSWAP Montgomery ladder (RFC 7748), analyze cofactor 8 clamping, quadratic twists, and Weierstrass invalid-curve attacks, explore the live F_1093 lab, and preview Shor’s quantum threat.',
  status: 'ready',
  sections: [
    {
      id: 'modern-curves-x25519-traps',
      number: '3.3',
      title: 'Curve25519 / X25519, Montgomery Ladders & Subtle Traps',
      depth: 'sota',
      summary:
        'Explore Curve25519 and RFC 7748 X25519: Montgomery x-only differential addition, branchless CSWAP, scalar clamping, cofactor clearing, quadratic twist security, invalid-curve attacks, and Shor’s quantum algorithm.',
      prerequisites: ['Section 3.2 (DH subgroups & ECC geometry)'],
      terms: [
        'Montgomery Curve',
        'Curve25519 / X25519 (RFC 7748)',
        'Montgomery Ladder & CSWAP',
        'Scalar Clamping',
        'Cofactor 8',
        'Quadratic Twist & Invalid-Curve Attack',
        'Shor’s Algorithm',
      ],
      slides: [
        {
          id: 'montgomery-curve25519-ladder',
          title: 'Curve25519 & the Constant-Time Montgomery Ladder',
          subtitle: 'x-only projective differential arithmetic over F_{2²⁵⁵−19} with zero secret branches',
          tag: 'Mechanism · RFC 7748',
          takeaway:
            'Curve25519 (y² = x³ + 486662x² + x mod 2²⁵⁵−19) pairs pseudo-Mersenne carry-chain arithmetic with the x-only Montgomery ladder, running identical xDBL + xADD operations for every bit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Why Bernstein Designed Curve25519 (2006)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>Montgomery Equation:</strong>{' '}
                      <MathFormula tex="B y^2 \equiv x^3 + A x^2 + x \pmod p" /> with{' '}
                      <MathFormula tex="p = 2^{255} - 19" />, <MathFormula tex="A = 486662" />,{' '}
                      <MathFormula tex="B = 1" />, and base coordinate <MathFormula tex="u_G = 9" />.
                    </div>
                    <div>
                      <strong>Why <MathFormula tex="2^{255} - 19" />?</strong> Reducing mod <MathFormula tex="2^{255} - 19" />{' '}
                      replaces <MathFormula tex="2^{255}" /> with <MathFormula tex="19" /> (a single shift-and-multiply),
                      fitting cleanly in five 51-bit limbs in 64-bit registers without carry branches!
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why x-Only Differential Addition Beats Naive Double-and-Add
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>Standard Double-and-Add Leak:</strong> Executing <code>add()</code> only when bit{' '}
                      <MathFormula tex="k_t = 1" /> creates a massive branch/power/cache side channel.
                    </div>
                    <div>
                      <strong>Montgomery Ladder Invariant:</strong> Track two points <MathFormula tex="(R_0, R_1)" />{' '}
                      whose difference is <em>always</em> <MathFormula tex="R_1 - R_0 = P" />. Knowing{' '}
                      <MathFormula tex="x(P)" /> lets us compute <MathFormula tex="x(R_0 + R_1)" /> without{' '}
                      <MathFormula tex="y" />—executing 1 <code>xDBL</code> + 1 <code>xADD</code> on every bit!
                    </div>
                  </div>
                </div>
              </div>

              <MontgomeryLadderSvg />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <MathFormula tex="A = 486662" /> was chosen specifically: it is the smallest positive integer
                such that <MathFormula tex="(A - 2)/4 = 121665" /> fits in 17 bits, the main curve order is{' '}
                <MathFormula tex="8 \cdot \ell" /> (<MathFormula tex="\ell" /> is a 252-bit prime), and its quadratic
                twist order is <MathFormula tex="4 \cdot \ell'" /> (<MathFormula tex="\ell'" /> is a 253-bit prime).
              </p>
              <p>
                Because Montgomery x-only formulas also behave cleanly for <MathFormula tex="(0,0)" /> and{' '}
                <MathFormula tex="\mathcal{O}" />, X25519 avoids the special-case exception branches that plagued naive
                short-Weierstrass implementations!
              </p>
            </>
          ),
          references: [
            {
              label: 'Curve25519: New Diffie-Hellman Speed Records',
              authors: 'Bernstein, D. J.',
              venue: 'PKC 2006',
              year: 2006,
            },
            {
              label: 'RFC 7748: Elliptic Curves for Security (X25519 & X448)',
              authors: 'Langley, A., Hamburg, M., & Turner, S.',
              venue: 'IETF',
              year: 2016,
            },
          ],
        },
        {
          id: 'x25519-clamping-cswap-walkthrough',
          title: 'Inside RFC 7748: Scalar Clamping & Branchless CSWAP in C',
          subtitle: 'Line-by-line inspection of constant-time bit masks, cofactor clearing, and Fermat inversion',
          tag: 'Internals · Constant-Time C',
          takeaway:
            'RFC 7748 combines 3-instruction scalar clamping (clearing cofactor 8 and pinning bit 254) with arithmetic mask CSWAP so zero branches or secret-indexed memory reads occur.',
          visual: (
            <CodeWalkthrough
              title="RFC 7748 X25519 Clamping & Constant-Time Ladder"
              filename="x25519_ladder.c"
              language="c"
              code={X25519_LADDER_C}
              steps={[
                {
                  title: 'Branchless CSWAP via Two’s-Complement Mask',
                  lines: [2, 3, 4, 5, 6, 7, 8, 9],
                  tag: 'Constant-Time',
                  explanation:
                    '0ULL - swap turns 0 into 0x0000..00 and 1 into 0xFFFF..FF without an if-statement. Both limbs are unconditionally read, masked, and written back.',
                },
                {
                  title: 'RFC 7748 Scalar Clamping',
                  lines: [12, 13, 14],
                  tag: 'Cofactor 8',
                  explanation:
                    'k[0] &= 248 forces k ≡ 0 (mod 8) to wipe out small-subgroup attacks on both Curve25519 (cofactor 8) and its twist (cofactor 4). k[31] |= 64 pins bit 254 so every key runs the exact same 255 iterations.',
                },
                {
                  title: 'Ladder State Initialization',
                  lines: [16, 17, 18],
                  tag: 'Invariant',
                  explanation:
                    'Starts with R0 = (1:0) representing infinity 𝒪 and R1 = (u_in:1) representing P, establishing R1 − R0 = P before bit t = 254.',
                },
                {
                  title: '255-Bit CSWAP + Differential Step Loop',
                  lines: [20, 21, 22, 23, 24, 25, 26, 27],
                  tag: 'xDBL + xADD',
                  explanation:
                    'Notice the clever trick: swap ^= k_t combines the previous bit’s un-swap with the new bit’s swap into a single CSWAP pair! ladder_step executes 5 mults, 4 squarings, and 1 mult-by-121665 every iteration.',
                },
                {
                  title: 'Final Un-Swap & Single Fermat Inversion',
                  lines: [28, 29, 30, 31],
                  tag: '1 Inversion',
                  explanation:
                    'After bit 0, a final CSWAP restores (x2, z2), and fe_inv computes z2^(p−2) mod (2^255−19) in constant time (Fermat’s Little Theorem avoids variable-time Extended GCD!).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Compiler hazard warning (Ch 8):</strong> Modern optimizing compilers (Clang/GCC) can sometimes
                recognize <code>0ULL - swap</code> patterns and emit conditional move (<code>cmov</code>) or even branch
                instructions on 1-bit variables. Production libraries (<code>libsodium</code>, <code>BoringSSL</code>,{' '}
                <code>dalek-cryptography/subtle</code>) add compiler memory barriers or inspect generated assembly with{' '}
                <code>dudect</code> / Valgrind taint analysis.
              </p>
              <Callout kind="pitfall" title="RFC 7748 §6.1 All-Zero Shared Secret Check">
                Because clamping multiplies any input point by 8, feeding a low-order point (of order 1, 2, 4, or 8,
                such as <code>u = 0</code> or <code>u = 1</code>) produces <code>z2 = 0</code>, which maps to an
                all-zero 32-byte shared secret! Protocols requiring contributory behavior (like TLS 1.3 and Noise) MUST
                reject an all-zero X25519 output in constant time.
              </Callout>
            </>
          ),
        },
        {
          id: 'invalid-curve-and-twist-attacks',
          title: 'Invalid-Curve Attacks, Cofactor 8 & Quadratic Twists',
          subtitle: 'Why skipping y² ≡ x³ + ax + b breaks NIST P-256, and how Curve25519 defeats twist attacks by construction',
          tag: 'SOTA & Failures · Curve Validation',
          fragments: 1,
          takeaway:
            'Weierstrass addition formulas omit b, allowing unvalidated peer points on smooth invalid curves to extract static keys via CRT; Curve25519 eliminates this by being twist-secure (|Eᵗ| = 4ℓ′) and clamping k ≡ 0 (mod 8).',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Weierstrass Invalid-Curve Attack (Biehl–Meyer–Müller 2000)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>Root Algebraic Flaw:</strong> Recall the Weierstrass chord/tangent formulas{' '}
                      <MathFormula tex="\lambda = (y_2-y_1)/(x_2-x_1)" /> and{' '}
                      <MathFormula tex="\lambda = (3x_1^2+a)/(2y_1)" />. Curve constant <MathFormula tex="b" />{' '}
                      <strong>never appears anywhere</strong> in point addition!
                    </div>
                    <div>
                      <strong>The Attack:</strong> If a static ECDH server skips verifying{' '}
                      <MathFormula tex="y^2 \stackrel{?}{\equiv} x^3 + ax + b \pmod p" />, an attacker sends points{' '}
                      <MathFormula tex="Q_i" /> from smooth <em>invalid</em> curves{' '}
                      <MathFormula tex="y^2 = x^3 + ax + b'" /> of tiny prime orders{' '}
                      <MathFormula tex="r_1, r_2, \dots" /> and reconstructs the server’s entire private scalar{' '}
                      <MathFormula tex="d" /> via CRT (broken across Java/BouncyCastle/TLS implementations in Jager et
                      al. 2015!).
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    What Is a Quadratic Twist <MathFormula tex="E^t" />?
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>Half of All <MathFormula tex="x" /> Values:</strong> For roughly 50% of inputs{' '}
                      <MathFormula tex="u \in \mathbb{F}_p" />, <MathFormula tex="u^3 + Au^2 + u" /> has{' '}
                      <em>no</em> square root in <MathFormula tex="\mathbb{F}_p" />. Those points live on the{' '}
                      <strong>quadratic twist</strong> <MathFormula tex="d y^2 = x^3 + Ax^2 + x" /> (for non-square{' '}
                      <MathFormula tex="d" />).
                    </div>
                    <div>
                      <strong>Why x-Only Arithmetic Touches <MathFormula tex="E^t" />:</strong> Because the Montgomery
                      ladder uses only <MathFormula tex="x" /> and <MathFormula tex="a_{24}" />, it happily computes
                      scalar multiplication on <MathFormula tex="E^t" /> without ever checking if <MathFormula tex="u" />{' '}
                      is on <MathFormula tex="E" />!
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How Curve25519 Makes Twist &amp; Invalid-Curve Attacks Impossible
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>1. Only Two Curves Possible:</strong> Any 255-bit <MathFormula tex="u" /> lies on{' '}
                        <em>either</em> <MathFormula tex="E" /> (order <MathFormula tex="8\ell" />) <em>or</em>{' '}
                        <MathFormula tex="E^t" /> (order <MathFormula tex="4\ell'" />)—nowhere else! There is no free{' '}
                        <MathFormula tex="b'" /> parameter for an attacker to hijack.
                      </div>
                      <div>
                        <strong>2. Twist-Security (<MathFormula tex="\ell' \approx 2^{253}" />):</strong> Unlike naive
                        curves whose twists have smooth orders, Curve25519’s twist order is <MathFormula tex="4 \cdot \ell'" />{' '}
                        where <MathFormula tex="\ell'" /> is a massive 253-bit prime.
                      </div>
                      <div>
                        <strong>3. Clamping Clears Both Cofactors:</strong> Setting <MathFormula tex="8 \mid k" /> clears
                        cofactor <MathFormula tex="8" /> on <MathFormula tex="E" /> <em>and</em> cofactor{' '}
                        <MathFormula tex="4" /> on <MathFormula tex="E^t" /> simultaneously!
                      </div>
                    </div>
                  </div>

                  <Callout kind="invariant" title="Subtlety: Cofactor & Key-Confirmation in Protocols">
                    Although clamping + all-zero check stops key recovery in X25519, cofactor 8 means two distinct peer
                    public keys <MathFormula tex="u" /> and <MathFormula tex="u + P_8" /> can yield the same shared
                    secret (non-contributory malleability if protocols hash raw keys without transcript binding). Always
                    bind both public keys into the KDF transcript—as TLS 1.3 and Noise do!
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>What if a curve is NOT twist-secure?</strong> If a library uses x-only Montgomery arithmetic on
                a curve whose twist order has small prime factors (e.g., an unvalidated NIST P-256 x-only variant, where
                the twist order factors smoothly), an attacker can feed a twist <MathFormula tex="x" />-coordinate and
                recover the static scalar modulo those small twist primes—the <em>twist attack</em> (Fouque–Lercier–Réal–Valette
                2008).
              </p>
            </>
          ),
          references: [
            {
              label: 'Invalid-Curve Attacks on Elliptic Curve Cryptosystems',
              authors: 'Biehl, I., Meyer, B., & Müller, V.',
              venue: 'CRYPTO 2000',
              year: 2000,
            },
            {
              label: 'Practical Invalid Curve Attacks on TLS-ECDH',
              authors: 'Jager, T., Schwenk, J., & Somorovsky, J.',
              venue: 'ESORICS 2015',
              year: 2015,
            },
          ],
        },
        {
          id: 'ecc-key-exchange-lab',
          title: 'Interactive Lab: X25519 Ladder, Cofactor 8 & Invalid-Curve Trap',
          subtitle: 'Predict at Step 0, then trace real F_{1093} Montgomery CSWAP steps and Weierstrass CRT key extraction',
          tag: 'Interactive Lab · Step-0 POE',
          takeaway:
            'Curve25519’s clamping + prime-order twist stops small-subgroup and twist leaks, while unvalidated Weierstrass ECDH loses the entire static secret d via CRT on smooth invalid curves.',
          visual: <EccKeyExchangeLab />,
          notes: (
            <>
              <p>
                This lab runs real finite-field elliptic curve arithmetic over <MathFormula tex="\mathbb{F}_{1093}" /> (
                <MathFormula tex="1093 \equiv 5 \pmod 8" />, matching <MathFormula tex="2^{255}-19 \equiv 5 \pmod 8" />
                ):
              </p>
              <ol>
                <li>
                  <strong>1. Honest X25519:</strong> Computes real Montgomery ladder iterations on{' '}
                  <MathFormula tex="y^2 = x^3 + 94x^2 + x \pmod{1093}" /> (order <MathFormula tex="8 \times 139" />).
                </li>
                <li>
                  <strong>2. Small-Subgroup Leak:</strong> Injects order-8 point <MathFormula tex="u_8 = 399" /> against
                  an unclamped scalar (<MathFormula tex="685 \equiv 5 \pmod 8" />), then lets you toggle RFC 7748 clamping
                  to watch <MathFormula tex="[680]u_8 \to \mathcal{O} \to 0" /> neutralize it.
                </li>
                <li>
                  <strong>3. Twist-Safe X25519:</strong> Injects twist coordinate <MathFormula tex="u_T = 2 \in E^t" />{' '}
                  (twist order <MathFormula tex="4 \times 269" />), verifying that clamped <MathFormula tex="8 \mid k" />{' '}
                  clears twist cofactor 4 with zero small-subgroup leakage.
                </li>
                <li>
                  <strong>4. Invalid-Curve CRT:</strong> Queries 4 torsion points (<MathFormula tex="3, 5, 7, 11" />) on
                  invalid curve <MathFormula tex="b' = 196" /> (<MathFormula tex="3 \cdot 5 \cdot 7 \cdot 11 = 1155 > 1123" />)
                  to recover static secret <MathFormula tex="d = 742" /> completely, then lets you toggle the on-curve check.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'shor-quantum-horizon',
          title: 'Shor’s Algorithm & the Post-Quantum Horizon (→ Chapter 6)',
          subtitle: 'Why a fault-tolerant quantum computer breaks RSA, FFDHE, and ECC in polynomial time',
          tag: 'SOTA · Quantum Threat Preview',
          fragments: 1,
          takeaway:
            'Shor’s quantum period-finding algorithm solves integer factoring, finite-field DLP, and ECDLP in O((log N)³) time—driving Harvest Now, Decrypt Later (HNDL) migration to hybrid X25519 + ML-KEM (Ch 6).',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Why Shor’s Algorithm (1994) Breaks All Three Classical Groups
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Hidden Subgroup / Period Finding:</strong> Both RSA factoring (order of{' '}
                      <MathFormula tex="x^r \equiv 1 \pmod N" />) and DH/ECDLP (period of{' '}
                      <MathFormula tex="f(u, v) = [u]P + [v]Q = \mathcal{O}" />) reduce to finding the period of a
                      periodic function over an abelian group.
                    </div>
                    <div>
                      <strong>Quantum Fourier Transform (QFT):</strong> A fault-tolerant quantum computer evaluates{' '}
                      <MathFormula tex="f" /> in superposition and applies QFT to extract the period in{' '}
                      <MathFormula tex="O((\log N)^3)" /> quantum gates—reducing 3072-bit RSA and 256-bit Curve25519 from{' '}
                      <MathFormula tex="2^{128}" /> steps down to polynomial time!
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Inspecting X25519 Keys in Production (OpenSSL 3.x)
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    openssl genpkey -algorithm X25519 -out x25519.pem<br />
                    openssl pkey -in x25519.pem -text -noout<br />
                    # Key size is strictly 32 bytes (256 bits);<br />
                    # TLS 1.3 hybrid uses X25519MLKEM768 (FIPS 203).
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Harvest Now, Decrypt Later (HNDL) &amp; Hybrid KEMs
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>Immediate Risk Today:</strong> Even though large fault-tolerant quantum computers do
                        not yet exist, adversaries can record today’s X25519/RSA TLS traffic and decrypt long-lived
                        secrets once quantum hardware matures.
                      </div>
                      <div>
                        <strong>Hybrid Defense (Chapter 6):</strong> Modern TLS 1.3 (Chrome, Cloudflare, OpenSSH)
                        combines classical <strong>X25519</strong> with lattice-based <strong>ML-KEM-768</strong> (NIST
                        FIPS 203) into <code>X25519MLKEM768</code>—staying secure as long as <em>either</em> assumption
                        holds!
                      </div>
                    </div>
                  </div>

                  <Callout kind="research" title="Symmetric Crypto Survives Quantum Search">
                    Grover’s quantum search algorithm gives only a <em>quadratic</em> speedup on unstructured search (
                    <MathFormula tex="2^{n} \to 2^{n/2}" />)—meaning AES-256 and SHA-256/SHA-384 remain quantum-safe,
                    whereas all abelian public-key schemes (RSA, DH, ECDH, ECDSA, Ed25519) fall completely to Shor.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice an interesting resource contrast: breaking 256-bit ECC via Shor’s algorithm actually requires{' '}
                <em>fewer</em> logical qubits (~2,330 logical qubits, Roetteler et al. 2017) than factoring 2048-bit RSA
                (~4,098 logical qubits, Gidney &amp; Ekerå 2021)—though both still require millions of physical qubits
                with surface-code error correction.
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
          ],
        },
        {
          id: 'check-x25519-clamping-twist',
          title: 'Diagnostic Check: X25519 Clamping, Twists & Invalid Curves',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.3',
          takeaway:
            'RFC 7748 clamping makes k ≡ 0 (mod 8) to clear Curve25519’s cofactor 8 and its twist’s cofactor 4 while fixing bit 254 for a constant-length 255-step ladder.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements RFC 7748 X25519 from scratch using the x-only Montgomery ladder over F_{2^255 - 19}, and notices the spec requires k[0] &= 248, k[31] &= 127, and k[31] |= 64 before running the loop."
              prompt="Why are those three scalar-clamping bit masks essential to X25519's security?"
              options={[
                {
                  id: 'a',
                  label: 'Clamping sets k ≡ 0 (mod 8) to clear both the main cofactor 8 and twist cofactor 4 while fixing the loop top bit.',
                },
                {
                  id: 'b',
                  label: 'Clamping hashes the 32-byte scalar through SHA-512 so every peer receives an ephemeral random subgroup basepoint.',
                },
                {
                  id: 'c',
                  label: 'Clamping forces k into a prime-order Weierstrass curve y² = x³ + ax + b so invalid-curve points fail addition.',
                },
                {
                  id: 'd',
                  label: 'Clamping removes the need for constant-time CSWAP because bit 254 guarantees uniform Hamming weight across scalars.',
                },
              ]}
              correctId="a"
              explanation="Clearing the low 3 bits (k[0] &= 248) guarantees 8 | k, annihilating points in the cofactor-8 subgroup of Curve25519 AND clearing the cofactor-4 subgroup on its twist-secure quadratic twist E^t (order 4*l'). Clearing bit 255 and setting bit 254 keeps every scalar at fixed bit-length so the ladder always runs 255 iterations."
            />
          ),
          notes: (
            <>
              <p>
                Notice Option B describes <strong>Ed25519</strong> key derivation (RFC 8032 hashes the 32-byte seed with
                SHA-512 and then clamps the lower 32 bytes before scalar multiplication—covered in Chapter 4!), not
                X25519’s scalar clamping itself.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
