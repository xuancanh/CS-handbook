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
    for (int i = 0; i < 5; i++) { // 5x51 radix-2^51 limbs (use i < 4 for packed 4x64)
        uint64_t dummy = mask & (x2[i] ^ x3[i]);
        x2[i] ^= dummy;
        x3[i] ^= dummy;
    }
}

void x25519_clamp_and_ladder(uint8_t k[32], const fe u_in, fe out_u) {
    k[0]  &= 248; // clear bits 0,1,2 -> k is divisible by cofactor 8
    k[31] &= 127; // clear bit 255    -> k < 2^255
    k[31] |= 64;  // set bit 254      -> fixed top bit (constant 255 steps)

    fe x2 = {1}, z2 = {0}, x3, z3 = {1}, z2_inv;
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
      <text x="296" y="94" textAnchor="middle" fontSize="10.1" fontFamily="var(--font-mono)" fill="var(--text)">
        mask = 0 − (swap ⊕ k_t)
      </text>
      <text x="296" y="114" textAnchor="middle" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--text)">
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
      <text x="737" y="94" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        CSWAP(swap, R₀, R₁)
      </text>
      <text x="737" y="114" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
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
        Full ~125.5-bit security against Pollard rho (order ℓ ≈ 2²⁵² + 2.77×10³⁷)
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
  number: '4.2',
  title: 'Modern Curves: Curve25519, X25519 & Subtle Traps',
  summary:
    'Design constant-time x-only ECDH with Montgomery curves and the CSWAP Montgomery ladder (RFC 7748), analyze cofactor 8 clamping, quadratic twists, and Weierstrass invalid-curve attacks, explore the live F_1093 lab, and preview Shor’s quantum threat.',
  status: 'ready',
  sections: [
    {
      id: 'modern-curves-x25519-traps',
      number: '4.3',
      title: 'Curve25519 / X25519, Montgomery Ladders & Subtle Traps',
      depth: 'sota',
      summary:
        'Explore Curve25519 and RFC 7748 X25519: Montgomery x-only differential addition, branchless CSWAP, scalar clamping, cofactor clearing, quadratic twist security, invalid-curve attacks, and Shor’s quantum algorithm.',
      prerequisites: ['Section 4.2 (DH subgroups & ECC geometry)'],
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
          subtitle: 'From a 3-bit toy ladder over 𝔽₁₇ to x-only X25519 over 𝔽_{2²⁵⁵−19} with zero secret branches',
          tag: 'Mechanism · RFC 7748',
          takeaway:
            'Curve25519 (y² = x³ + 486662x² + x mod 2²⁵⁵−19) pairs pseudo-Mersenne limb arithmetic with the x-only Montgomery ladder, running identical CSWAP + xDBL + xADD operations for every bit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Plain-English Idea &amp; Tiny 𝔽₁₇ Ladder (k = 5 = 101₂)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div>
                      <strong>Why Montgomery Curves?</strong> Naive Weierstrass double-and-add only calls{' '}
                      <code>add()</code> when secret bit <MathFormula tex="k_t = 1" />, leaking your key via timing or
                      power. A <strong>Montgomery ladder</strong> tracks two points <MathFormula tex="(R_0, R_1)" />{' '}
                      always spaced apart by <MathFormula tex="R_1 - R_0 = P" />, running 1 doubling (<code>xDBL</code>)
                      + 1 differential add (<code>xADD</code>) on <em>every</em> bit using only the{' '}
                      <MathFormula tex="x" />-coordinate (called <MathFormula tex="u" /> in <strong>RFC 7748</strong>)!
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      Toy Curve: y² ≡ x³ + 6x² + x (mod 17), P=(3,4), x(P)=3<br />
                      Start: (R₀, R₁) = (0·P, 1·P)   [diff = P]<br />
                      k₂=1 → (1·P, 2·P)  |  k₁=0 → (2·P, 3·P)  |  k₀=1 → (5·P, 6·P)<br />
                      Final R₀ = 5P ⇒ x([5]P) = 6  (exact, zero y used!)
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Real Curve25519 &amp; X25519 (RFC 7748 ECDH)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div>
                      <strong>X25519</strong> is <strong>ECDH</strong> (Elliptic Curve Diffie–Hellman) using the{' '}
                      <MathFormula tex="u" />-coordinate on{' '}
                      <MathFormula tex="y^2 \equiv x^3 + 486662 x^2 + x \pmod p" /> with base{' '}
                      <MathFormula tex="u_G = 9" /> and <strong>pseudo-Mersenne prime</strong>{' '}
                      <MathFormula tex="p = 2^{255} - 19" /> (close to a power of 2, so reduction replaces{' '}
                      <MathFormula tex="2^{255}" /> with <MathFormula tex="19" />!).
                    </div>
                    <div>
                      <strong>Limbs &amp; Cofactor:</strong> A 255-bit integer splits into five 51-bit{' '}
                      <strong>limbs</strong> (pieces fitting in 64-bit registers with carry headroom). Total group size
                      is <MathFormula tex="8 \cdot \ell" /> where <strong>cofactor 8</strong> multiplies a 252-bit prime{' '}
                      <MathFormula tex="\ell" />. <strong>CSWAP</strong> = branchless conditional swap.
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
                Start with the top-left <strong>tiny 𝔽₁₇ ladder</strong> for scalar <MathFormula tex="k = 5 = 101_2" />{' '}
                before looking at 255-bit numbers. At every step we maintain the invariant{' '}
                <MathFormula tex="R_1 - R_0 = P" />: when bit <MathFormula tex="k_t = 1" />, we swap, double{' '}
                <MathFormula tex="R_1" />, and add <MathFormula tex="R_0 + R_1" /> using difference <code>x(P) = 3</code>;
                when <MathFormula tex="k_t = 0" />, we double <MathFormula tex="R_0" /> and add{' '}
                <MathFormula tex="R_0 + R_1" />. Both branches perform the exact same operations—just swapping which
                slot plays which role—ending cleanly at <MathFormula tex="R_0 = 5P" /> with <code>x = 6</code>.
                (Because <MathFormula tex="y" /> is discarded, <code>x</code> alone suffices for ECDH shared secrets.)
              </p>
              <p>
                Now read <strong>Panel A</strong> of the SVG left-to-right: Stage 1 sets{' '}
                <MathFormula tex="R_0 = (1 : 0) = \mathcal{O}" /> and <MathFormula tex="R_1 = (u_1 : 1) = P" />. Stage
                2 performs a branchless <strong>CSWAP</strong> using a two’s-complement mask. Stage 3 unconditionally
                computes <code>xADD</code> and <code>xDBL</code> using the tiny constant{' '}
                <MathFormula tex="a_{24} = (486662 - 2)/4 = 121665" /> (specifically chosen to fit in 17 bits so
                multiplying by it is blazing fast!). Stage 4 runs one final un-swap and a single modular inversion{' '}
                <MathFormula tex="X_2 \cdot Z_2^{p-2} \bmod p" />.
              </p>
              <p>
                Read <strong>Panel B</strong> right below it: RFC 7748 clamps the 32-byte scalar by forcing bit 255 to{' '}
                <code>0</code>, pinning bit 254 to <code>1</code> (so every secret runs the exact same 255 iterations),
                and clearing the bottom 3 bits to <code>000</code> (making <MathFormula tex="k" /> a multiple of 8,
                which wipes out both Curve25519’s cofactor 8 and its twist’s cofactor 4—explained two slides ahead).
                Main prime order is <MathFormula tex="\ell = 2^{252} + 27742317777372353535851937790883648493" />, and
                the quadratic twist order is <MathFormula tex="4 \cdot \ell'" /> for a 253-bit prime{' '}
                <MathFormula tex="\ell'" />.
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
                    '0ULL - swap turns 0 into 0x0000..00 and 1 into 0xFFFF..FF without an if-statement. Every limb of x2 and x3 is unconditionally read, XOR-masked, and written back so cache/branch timing never leaks swap.',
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
                    'Starts with R0 = (1:0) representing infinity 𝒪 and R1 = (u_in:1) representing P, establishing the invariant R1 − R0 = P before bit t = 254.',
                },
                {
                  title: '255-Bit CSWAP + Differential Step Loop',
                  lines: [20, 21, 22, 23, 24, 25, 26, 27],
                  tag: 'xDBL + xADD',
                  explanation:
                    'swap ^= k_t merges the previous bit’s un-swap with the new bit’s swap into a single CSWAP pair! ladder_step executes 5 mults, 4 squarings, and 1 mult-by-121665 every iteration.',
                },
                {
                  title: 'Final Un-Swap & Single Fermat Inversion',
                  lines: [28, 29, 30, 31],
                  tag: '1 Inversion',
                  explanation:
                    'After bit 0, a final CSWAP restores (x2, z2), and fe_inv computes z2^(p−2) mod (2^255−19) via Fermat’s Little Theorem (fixed operations, unlike variable-time Extended GCD — Extended Greatest Common Divisor).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the C implementation in five bites. First, look at lines 2–9 (<code>cswap</code>): if you
                wrote <code>if (swap) swap_limbs(x2, x3);</code>, CPU branch prediction and memory-write patterns could
                leak secret scalar bits. Instead, <code>0ULL - swap</code> creates either an all-zero or all-one 64-bit
                bitmask via unsigned wrap-around, and XORing <code>mask &amp; (x2[i] ^ x3[i])</code> into both arrays
                touches every byte identically regardless of <code>swap</code>.
              </p>
              <p>
                Next, look at lines 12–14: the three bitwise instructions implement RFC 7748 clamping directly on the
                32-byte little-endian buffer. Notice the neat optimization on lines 21–25: instead of un-swapping at the
                end of every iteration and swapping again at the start of the next, <code>swap ^= k_t</code> combines
                both into one conditional swap per bit, leaving a single cleanup <code>cswap</code> on lines 28–29.
                Finally, line 30 computes the lone affine inversion using Fermat’s Little Theorem rather than the
                Extended GCD algorithm (whose loop count varies depending on secret operand values).
              </p>
              <p>
                <strong>Compiler hazard warning:</strong> Aggressive C optimizers (Clang/GCC) can recognize arithmetic
                mask idioms like <code>0ULL - swap</code> and silently turn them back into branch instructions or
                variable-latency conditional moves (<code>cmov</code>). Production libraries (<code>libsodium</code>,{' '}
                <code>BoringSSL</code>, <code>dalek-cryptography/subtle</code>) add compiler memory barriers and verify
                compiled binaries with timing-leak test harnesses (<code>dudect</code>) or taint analysis (Valgrind).
              </p>
              <Callout kind="pitfall" title="RFC 7748 §6.1 All-Zero Shared Secret Check">
                Because clamping multiplies any input point by 8, feeding a low-order point (order 1, 2, 4, or 8—such as{' '}
                <code>u = 0</code> or <code>u = 1</code>) produces <code>z2 = 0</code>, mapping to an all-zero 32-byte
                output! Protocols requiring <strong>contributory</strong> agreement (meaning both peers actually
                contribute fresh randomness—like TLS 1.3 and the <strong>Noise</strong> handshake framework used by
                WireGuard) MUST reject an all-zero X25519 output in constant time.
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
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Weierstrass Invalid-Curve Attack (Biehl–Meyer–Müller 2000)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div>
                      <strong>Root Algebraic Flaw:</strong> Short-Weierstrass slope formulas{' '}
                      <MathFormula tex="\lambda = (y_2-y_1)/(x_2-x_1)" /> and{' '}
                      <MathFormula tex="\lambda = (3x_1^2+a)/(2y_1)" /> never reference curve constant{' '}
                      <MathFormula tex="b" />!
                    </div>
                    <div>
                      <strong>The Attack:</strong> On curves like <strong>NIST P-256</strong> (a widely used U.S.
                      standard Weierstrass curve), if static ECDH skips checking{' '}
                      <MathFormula tex="y^2 \equiv x^3 + ax + b \pmod p" />, an attacker sends small-order{' '}
                      <strong>torsion points</strong> <MathFormula tex="Q_i" /> (points where <MathFormula tex="[r_i]Q_i = \mathcal{O}" />{' '}
                      for tiny prime <MathFormula tex="r_i" />) from crafted <em>invalid</em> curves{' '}
                      <MathFormula tex="b' \neq b" />, then reassembles static secret <MathFormula tex="d" /> via{' '}
                      <strong>CRT</strong> (Chinese Remainder Theorem).
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    What Is a Quadratic Twist <MathFormula tex="E^t" />?
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div>
                      <strong>The Other Half of <MathFormula tex="\mathbb{F}_p" />:</strong> For ~50% of inputs{' '}
                      <MathFormula tex="u \in \mathbb{F}_p" />, <MathFormula tex="u^3 + Au^2 + u" /> has no square
                      root in <MathFormula tex="\mathbb{F}_p" /> (e.g., on <MathFormula tex="y^2 = x^3 + 2x + 2 \bmod 17" />,{' '}
                      <code>x = 1</code> gives <code>5</code>, a non-square). Those inputs live on the{' '}
                      <strong>quadratic twist</strong> <MathFormula tex="d y^2 = x^3 + Ax^2 + x" /> (non-square{' '}
                      <MathFormula tex="d" />).
                    </div>
                    <div>
                      <strong>Why X25519 Sees <MathFormula tex="E^t" />:</strong> Because the <MathFormula tex="x" />-only
                      ladder never computes <MathFormula tex="y" />, it evaluates <MathFormula tex="[k]u" /> silently on{' '}
                      <MathFormula tex="E^t" />!
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How Curve25519 Stops Twist &amp; Invalid-Curve Attacks
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>1. Only Two Curves Exist:</strong> Any 255-bit <MathFormula tex="u" /> lands on{' '}
                        <MathFormula tex="E" /> (order <MathFormula tex="8\ell" />) or <MathFormula tex="E^t" />{' '}
                        (order <MathFormula tex="4\ell'" />)—there is no free parameter <MathFormula tex="b'" /> for an
                        attacker to hijack!
                      </div>
                      <div>
                        <strong>2. Twist-Security (<MathFormula tex="\ell' \approx 2^{253}" />):</strong>{' '}
                        Curve25519’s twist order is <MathFormula tex="4\ell'" /> for a huge 253-bit prime{' '}
                        <MathFormula tex="\ell'" />—zero small odd subgroups exist on the twist.
                      </div>
                      <div>
                        <strong>3. Clamping Clears Both Cofactors:</strong> Forcing <MathFormula tex="8 \mid k" /> clears
                        cofactor <MathFormula tex="8" /> on <MathFormula tex="E" /> AND cofactor{' '}
                        <MathFormula tex="4" /> on <MathFormula tex="E^t" /> at the same time.
                      </div>
                    </div>
                  </div>

                  <Callout kind="invariant" title="Subtlety: Cofactor & Key-Confirmation in Protocols">
                    Because <MathFormula tex="8 \mid k" />, adding a cofactor-8 point <MathFormula tex="P_8" /> to a
                    peer’s public key (<MathFormula tex="u + P_8" />) produces the same X25519 secret. Always feed both
                    public keys into the <strong>KDF</strong> (Key Derivation Function) transcript—as TLS 1.3 and Noise
                    do—so keys stay uniquely bound to exact identities.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Connect the top-left card directly back to the punchline from Section 4.2’s chord-and-tangent SVG:
                neither Weierstrass slope formula references <code>b</code>! So if a static ECDH server skips verifying{' '}
                <MathFormula tex="y^2 \equiv x^3 + ax + b \pmod p" />, an attacker can hand it points from crafted
                curves <MathFormula tex="b'" /> whose order factors into tiny primes (3, 5, 7, 11, …) and extract the
                server’s static private key <MathFormula tex="d" /> via CRT (demonstrated against real TLS libraries by
                Jager, Schwenk &amp; Somorovsky at ESORICS 2015).
              </p>
              <p>
                Now read the bottom-left card to see why Montgomery <MathFormula tex="x" />-only curves have a much
                smaller attack surface. Every field element <MathFormula tex="u" /> plugs into{' '}
                <MathFormula tex="u^3 + Au^2 + u" />, which is either a square mod <MathFormula tex="p" /> (so it sits
                on the main curve <MathFormula tex="E" />) or a non-square (so it sits on the single quadratic twist{' '}
                <MathFormula tex="E^t" />). <strong>What if a curve is NOT twist-secure?</strong> Running{' '}
                <MathFormula tex="x" />-only arithmetic on a curve like NIST P-256 without checking membership lets an
                attacker recover the secret scalar modulo small prime factors of its twist order (Fouque–Lercier–Réal–Valette
                2008).
              </p>
              <p>
                Reveal the right column to see Curve25519’s elegant three-part defense: no free <code>b′</code>, a
                twist-secure 253-bit prime <MathFormula tex="\ell'" />, and clamping <MathFormula tex="8 \mid k" /> to
                annihilate both cofactors 8 and 4 simultaneously.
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
          subtitle: 'Predict → Observe → Explain on exact 𝔽₁₀₉₃ Montgomery CSWAP steps and Weierstrass CRT recovery',
          tag: 'Interactive Lab · Predict → Observe → Explain',
          takeaway:
            'Curve25519’s clamping + prime-order twist stops small-subgroup and twist leaks, while unvalidated Weierstrass ECDH loses the entire static secret d via CRT on smooth invalid curves.',
          visual: <EccKeyExchangeLab />,
          notes: (
            <>
              <p>
                This interactive lab runs exact finite-field elliptic curve arithmetic over{' '}
                <MathFormula tex="\mathbb{F}_{1093}" /> (chosen because <MathFormula tex="1093 \equiv 5 \pmod 8" />,
                matching Curve25519’s prime <MathFormula tex="2^{255}-19 \equiv 5 \pmod 8" />). For every preset, make
                your prediction at <strong>Step 0</strong> before clicking <strong>Next</strong> to inspect the exact
                parameters, arithmetic trace, and verdict:
              </p>
              <ol>
                <li>
                  <strong>1. Honest X25519:</strong> Runs the real 10-bit clamped Montgomery ladder on{' '}
                  <MathFormula tex="y^2 = x^3 + 94x^2 + x \pmod{1093}" /> (order <MathFormula tex="8 \times 139" />).
                  Notice every row in Step 2 runs the identical CSWAP + <code>xADD</code> + <code>xDBL</code> step, and
                  Alice and Bob land on the exact same shared coordinate.
                </li>
                <li>
                  <strong>2. Small-Subgroup Leak:</strong> Injects order-8 point <MathFormula tex="u_8 = 399" /> against
                  an unclamped scalar (<MathFormula tex="685 \equiv 5 \pmod 8" />), leaking{' '}
                  <MathFormula tex="k_A \bmod 8" /> up to sign. Click <strong>Toggle Defense: Enable Clamping</strong>{' '}
                  and step again to watch <MathFormula tex="[680]u_8 \to \mathcal{O} \to 0" /> neutralize the leak.
                </li>
                <li>
                  <strong>3. Twist-Safe X25519:</strong> Injects twist coordinate <MathFormula tex="u_T = 2 \in E^t" />{' '}
                  (where RHS <code>386</code> is non-square mod 1093, twist order <MathFormula tex="4 \times 269" />).
                  Because clamped <MathFormula tex="8 \mid k" /> clears cofactor 4 and 269 is prime, zero bits leak.
                </li>
                <li>
                  <strong>4. Invalid-Curve CRT:</strong> Queries 4 small-order torsion points (3, 5, 7, 11) on invalid
                  curve <MathFormula tex="b' = 196" /> (<MathFormula tex="3 \cdot 5 \cdot 7 \cdot 11 = 1155 &gt; 1123" />)
                  to recover static secret <MathFormula tex="d = 742" /> in just 26 curve additions—then toggle the
                  on-curve validation check to block all 4 queries!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'shor-quantum-horizon',
          title: 'Shor’s Algorithm & the Post-Quantum Horizon (→ Chapter 8)',
          subtitle: 'Why a fault-tolerant quantum computer breaks RSA, FFDHE, and ECC in polynomial time',
          tag: 'SOTA · Quantum Threat Preview',
          fragments: 1,
          takeaway:
            'Shor’s quantum period-finding algorithm solves integer factoring, finite-field DLP, and ECDLP in O((log N)³) time—driving Harvest Now, Decrypt Later (HNDL) migration to hybrid X25519 + ML-KEM (Ch 8).',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Why Shor’s Algorithm (1994) Breaks All Three Classical Groups
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>Hidden Period Finding:</strong> Both RSA factoring (smallest{' '}
                      <MathFormula tex="r" /> with <MathFormula tex="x^r \equiv 1 \pmod N" />) and DH/ECDLP (period of{' '}
                      <MathFormula tex="f(u, v) = [u]P + [v]Q = \mathcal{O}" />) reduce to finding a repeating pattern
                      inside an <strong>abelian group</strong> (where combining elements is commutative:{' '}
                      <MathFormula tex="A + B = B + A" />).
                    </div>
                    <div>
                      <strong>Quantum Fourier Transform (QFT):</strong> A fault-tolerant quantum computer evaluates{' '}
                      <MathFormula tex="f" /> across a quantum <strong>superposition</strong> (weighted combination of
                      many inputs at once) and applies QFT to extract the period in{' '}
                      <MathFormula tex="O((\log N)^3)" /> gates—collapsing 3072-bit RSA and 256-bit Curve25519 from{' '}
                      <MathFormula tex="2^{128}" /> steps to polynomial time!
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
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Harvest Now, Decrypt Later (HNDL) &amp; Hybrid KEMs
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>Immediate Risk:</strong> Adversaries can record today’s X25519/RSA TLS traffic and
                        decrypt long-lived secrets once fault-tolerant quantum computers exist.
                      </div>
                      <div>
                        <strong>Hybrid Defense (Chapter 8):</strong> Modern TLS 1.3 (Chrome, Cloudflare, OpenSSH) pairs
                        classical <strong>X25519</strong> with <strong>ML-KEM-768</strong> (Module-Lattice-Based Key
                        Encapsulation Mechanism, U.S. standard <strong>NIST FIPS 203</strong>) in{' '}
                        <code>X25519MLKEM768</code>—staying secure if <em>either</em> assumption holds.
                      </div>
                    </div>
                  </div>

                  <Callout kind="research" title="Symmetric Crypto Survives Quantum Search">
                    <strong>Grover’s algorithm</strong> gives only a <em>quadratic</em> speedup for unstructured
                    brute-force search (<MathFormula tex="2^{n} \to 2^{n/2}" />)—so AES-256 and SHA-256/SHA-384 remain
                    strong against quantum attackers, whereas every abelian public-key scheme (RSA, DH, ECDH, ECDSA,
                    Ed25519) falls completely to Shor.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right to connect everything in Chapter 4 to the post-quantum transition. On the top left,
                notice that RSA, finite-field DH, and ECC all look different on the surface, yet mathematically they all
                depend on hiding a repeating period inside a commutative (abelian) group—which is the exact structure
                Shor’s Quantum Fourier Transform breaks exponentially faster than any known classical algorithm.
              </p>
              <p>
                One surprising resource fact: breaking 256-bit ECC via Shor’s algorithm actually takes <em>fewer</em>{' '}
                logical qubits (~2,330 logical qubits, Roetteler et al. 2017) than factoring 2048-bit RSA (~4,098
                logical qubits, Gidney &amp; Ekerå 2021)—though both still require millions of noisy physical qubits
                with error correction.
              </p>
              <p>
                The bottom-left box shows how simple X25519 keys look in OpenSSL (just 32 raw bytes, no curve OID
                ambiguity). On the right, understand why migration happens <em>today</em> even without large quantum
                computers: <strong>Harvest Now, Decrypt Later</strong> means secrets captured on the wire today must
                stay safe 10–20 years from now, which is why browsers and CDNs deploy hybrid{' '}
                <code>X25519MLKEM768</code> right now. Keep symmetric crypto separate in your head: Grover’s algorithm
                only halves effective bit-strength, so AES-256 stays firmly quantum-safe.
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
          tag: 'Retrieval Check · Section 4.3',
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
                Verify the correct answer (<strong>A</strong>) against Panel B of Slide 1’s Montgomery ladder SVG:
                <code>k[0] &amp;= 248</code> zeroes bits 0, 1, and 2 so <MathFormula tex="8 \mid k" /> (annihilating both
                Curve25519’s cofactor 8 and the quadratic twist’s cofactor 4 at once), while{' '}
                <code>k[31] &amp;= 127; k[31] |= 64</code> sets bit 255 to <code>0</code> and bit 254 to <code>1</code>{' '}
                so every scalar has the exact same bit-length and executes all 255 ladder iterations without early-exit
                timing leaks.
              </p>
              <p>
                Why are the three distractors wrong? <strong>B</strong> mixes up X25519 with <strong>Ed25519</strong>{' '}
                (RFC 8032 digital signatures on the twisted Edwards form of Curve25519, covered next chapter—Ed25519
                hashes the 32-byte seed with SHA-512 and then clamps the lower half). <strong>C</strong> is nonsensical
                because scalar clamping only changes integer bits of <code>k</code>—it does not alter the curve equation
                or convert Montgomery points into Weierstrass form. <strong>D</strong> is dangerous: pinning a single
                top bit does <em>not</em> equalize the number of <code>1</code> bits across scalars, so branchless{' '}
                <code>CSWAP</code> remains strictly mandatory for constant-time execution.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
