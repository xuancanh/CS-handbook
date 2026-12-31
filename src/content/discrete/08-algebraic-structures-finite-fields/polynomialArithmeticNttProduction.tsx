import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { FiniteFieldAndSemiringLab } from './labs/FiniteFieldAndSemiringLab';

const GF256_CODE = `def gf256_mul(a: int, b: int) -> int:
    """Carryless multiply in GF(2^8) = F_2[x] / (x^8 + x^4 + x^3 + x + 1)."""
    p = 0
    for _ in range(8):
        if b & 1:
            p ^= a                  # polynomial addition = XOR (no carries!)
        hi_bit = a & 0x80
        a = (a << 1) & 0xFF         # multiply by x
        if hi_bit:
            a ^= 0x1B               # reduce x^8 ≡ x^4 + x^3 + x + 1 (0x1B)
        b >>= 1
    return p

def gf256_inv_const_time(a: int) -> int:
    """Timing-safe Fermat inversion: a^(2^8 - 2) = a^254 in GF(2^8)."""
    res = 1
    sq = a                          # sq = a^(2^1), a^(2^2), ..., a^(2^7)
    for _ in range(7):
        sq = gf256_mul(sq, sq)      # Frobenius squaring
        res = gf256_mul(res, sq)    # multiply a^2 * a^4 * ... * a^128
    return res                      # 0 -> 0 safely, nonzero a -> a^-1`;

function PclmulVsPshufbSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of PSHUFB 4-bit nibble lookup SIMD tables versus PCLMULQDQ carryless polynomial multiplication"
    >
      {/* Left: PSHUFB Nibble Split */}
      <rect x="12" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        SIMD PSHUFB: 4-Bit Nibble Split (GF(2⁸) Vectors)
      </text>
      <rect x="28" y="46" width="356" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="63" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Byte b = (b_hi ≪ 4) ⊕ b_lo   (two 4-bit nibbles)
      </text>
      <text x="40" y="79" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">
        c ⊗ b = TBL_hi[b_hi] ⊕ TBL_lo[b_lo]   (𝔽₂-linear!)
      </text>

      <rect x="28" y="96" width="356" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="40" y="114" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        AVX2: 32 bytes/instr in XMM/YMM registers!
      </text>
      <text x="40" y="131" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero RAM loads → immune to L1 cache-timing leaks!
      </text>

      <text x="28" y="168" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Used by: ISA-L Reed–Solomon, Ceph, AES-NI / vpaes
      </text>

      {/* Right: PCLMULQDQ Carryless Mul */}
      <rect x="420" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">
        Hardware Carryless Mul: PCLMULQDQ / PMULL
      </text>
      <rect x="436" y="46" width="356" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="448" y="63" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        A(x), B(x) ∈ 𝔽₂[x] (64-bit) → 127-bit A(x)·B(x)
      </text>
      <text x="448" y="79" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        Zero carry chain (pure XOR array in 1–3 cycles)
      </text>

      <rect x="436" y="96" width="356" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="448" y="114" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2-Step Barrett Reduction mod f(x) (degree 64/128)
      </text>
      <text x="448" y="131" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        10+ GB/s CRC folding &amp; AES-GCM GHASH (GF(2¹²⁸))
      </text>

      <text x="436" y="168" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        AVX-512 GFNI (VGF2P8AFFINEQB): 64-byte GF(2⁸) in 1 op!
      </text>
    </svg>
  );
}

function ZkFieldsComparisonSvg() {
  const fields = [
    {
      name: 'Goldilocks',
      prime: '2⁶⁴ − 2³² + 1',
      twoAdic: '2³² NTT roots',
      fastTrick: 'φ² ≡ φ − 1, φ³ ≡ −1 (φ = 2³²)',
      engine: 'Plonky2, Polygon zkEVM',
      color: 'var(--accent)',
      bg: 'var(--accent-soft)',
    },
    {
      name: 'BabyBear',
      prime: '2³¹ − 2²⁷ + 1',
      twoAdic: '2²⁷ NTT roots',
      fastTrick: 'Fits 31b → 8× AVX2 u32 lanes',
      engine: 'Plonky3, RISC Zero, SP1',
      color: 'var(--teal)',
      bg: 'var(--teal-soft)',
    },
    {
      name: 'Mersenne-31',
      prime: '2³¹ − 1',
      twoAdic: 'Circle group (2³¹)',
      fastTrick: '2³¹ ≡ 1: bit-mask add/fold!',
      engine: 'Circle STARKs (Stwo)',
      color: 'var(--purple)',
      bg: 'var(--purple-soft)',
    },
    {
      name: 'Binius Tower',
      prime: 'GF(2¹²⁸) tower',
      twoAdic: 'Additive FFT',
      fastTrick: '1-bit VM cells + PCLMULQDQ',
      engine: 'Irreducible Binius',
      color: 'var(--ok)',
      bg: 'var(--ok-soft)',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2024 to 2026 Zero-Knowledge proof fields comparing Goldilocks, BabyBear, Mersenne-31, and Binius binary towers"
    >
      <rect x="10" y="10" width="800" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
        2024–2026 Zero-Knowledge (ZK) Field Revolution: Replacing 256-Bit Curves with CPU-Native Fields
      </text>

      {fields.map((f, i) => {
        const x = 22 + i * 196;
        return (
          <g key={f.name}>
            <rect x={x} y="46" width="184" height="126" rx="8" fill={f.bg} stroke={f.color} strokeWidth="1.5" />
            <text x={x + 92} y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill={f.color}>
              {f.name}
            </text>
            <text x={x + 92} y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {f.prime}
            </text>
            <line x1={x + 14} y1="98" x2={x + 170} y2="98" stroke="var(--border)" />
            <text x={x + 92} y="116" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {f.twoAdic}
            </text>
            <text x={x + 92} y="136" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
              {f.fastTrick}
            </text>
            <text x={x + 92} y="158" textAnchor="middle" fontSize="8" fontWeight="700" fill={f.color}>
              {f.engine}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const polynomialArithmeticNttProductionTopic: Topic = {
  id: 'polynomial-arithmetic-ntt-production',
  number: '6.2',
  title: 'Finite-Field Hardware, NTT, Side Channels & Modern ZK/Storage Systems',
  summary:
    'Master polynomial EEA inverses over GF(2ᵏ), PCLMULQDQ vs PSHUFB vectorization, finite-field Number Theoretic Transforms (NTT), timing-safe Fermat inversion, Frobenius subfields, 2024–2026 ZK fields, and CRC-32C / ISA-L erasure coding.',
  status: 'ready',
  sections: [
    {
      id: 'irreducible-gf2k-hardware-ntt',
      number: '6.2.1',
      title: 'Irreducible Polynomials, GF(2ᵏ) Inverse, PCLMULQDQ/PSHUFB & NTT',
      depth: 'mechanism',
      summary:
        'Compute polynomial inverses in GF(2ᵏ) via Extended Euclid, understand PCLMULQDQ carryless multiplication vs PSHUFB nibble lookups, and apply n-th roots of unity for exact O(n log n) Number Theoretic Transforms (NTT).',
      prerequisites: ['Section 6.1.3 (Quotient Fields 𝔽ₚ[x]/(f(x)))', 'Section 5.1.2 (Extended Euclidean Algorithm)'],
      terms: [
        'AES Irreducible Polynomial (0x11b)',
        'Polynomial EEA Inverse',
        'Carryless Multiplication (PCLMULQDQ)',
        'PSHUFB Nibble Lookup',
        'Number Theoretic Transform (NTT)',
      ],
      slides: [
        {
          id: 'gf256-aes-irreducible-xtime',
          title: 'AES & Reed–Solomon Polynomial Arithmetic over GF(2⁸)',
          subtitle: 'Addition is carry-free XOR, multiplication is shift-and-XOR modulo 0x11b or 0x11d',
          tag: 'Mechanism · Section 6.2.1',
          fragments: 2,
          takeaway:
            'In GF(2⁸), every byte encodes a degree-≤7 polynomial over 𝔽₂; addition is a single CPU XOR, and multiplying by x (xtime) shifts left 1 bit and conditionally XORs 0x1b (x⁴+x³+x+1) whenever bit 7 overflows.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title">AES Field: 0x11b (FIPS-197)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <MathFormula tex="f_{\text{AES}}(x) = x^8 + x^4 + x^3 + x + 1" /> (binary <code>1_0001_1011</code> ={' '}
                    <code>0x11b</code>). Since <MathFormula tex="x^8 \equiv x^4 + x^3 + x + 1" /> (<code>0x1b</code>),
                    overflowing bit 8 is eliminated by <code>^ 0x1b</code>! Here <MathFormula tex="x+1" /> (<code>0x03</code>)
                    generates all 255 nonzero bytes, while <MathFormula tex="x" /> (<code>0x02</code>) has order 51.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Reed–Solomon Field: 0x11d (ISA-L / Ceph)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Storage systems often pick <MathFormula tex="f_{\text{RS}}(x) = x^8 + x^4 + x^3 + x^2 + 1" /> (
                    <code>0x11d</code>)—a <strong>primitive polynomial</strong> where <MathFormula tex="\alpha = x" />{' '}
                    (<code>0x02</code>) itself has full order 255, simplifying Vandermonde exponent tables{' '}
                    <MathFormula tex="\alpha^0, \alpha^1, \dots, \alpha^{254}" />!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <CodeWalkthrough
                  title="Bitwise GF(2⁸) Multiplication &amp; Constant-Time Fermat Inversion"
                  filename="gf256.py"
                  language="python"
                  code={GF256_CODE}
                  steps={[
                    {
                      title: 'Carryless accumulation',
                      lines: [4, 5, 6],
                      tag: 'XOR = Add',
                      explanation:
                        'Whenever bit 0 of b is 1, XOR current shifted a into accumulator p. Over 𝔽₂, +1 ≡ −1 mod 2 so carries never propagate!',
                    },
                    {
                      title: 'xtime step & 0x1b reduction',
                      lines: [7, 8, 9, 10],
                      tag: 'mod 0x11b',
                      explanation:
                        'Check MSB (0x80) before left-shifting. If bit 7 was 1, x⁸ overflows and reduces via x⁸ ≡ x⁴+x³+x+1 (0x1B).',
                    },
                    {
                      title: 'Timing-safe a^254 inversion',
                      lines: [14, 15, 16, 17, 18, 19, 20],
                      tag: 'Fermat FLT',
                      explanation:
                        'Because |GF(2⁸)×| = 255, Lagrange/Fermat gives a²⁵⁵ = 1 ⇒ a⁻¹ = a²⁵⁴ = a^(2+4+8+16+32+64+128) in 7 fixed iterations!',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Hand-Trace: 0x57 ⊗ 0x83 = 0xc1 in GF(2⁸)">
                  Decompose <code>0x83 = 0x80 ⊕ 0x02 ⊕ 0x01</code>. Repeated <code>xtime(0x57)</code> yields{' '}
                  <code>x·0x57 = 0xae</code>, <code>x²·0x57 = 0x47</code>, …, <code>x⁷·0x57 = 0x38</code>. XORing the
                  active bits gives <code>0x38 ⊕ 0xae ⊕ 0x57 = 0xc1</code> (<MathFormula tex="x^7+x^6+1" />)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how clean polynomial division is over <MathFormula tex="\mathbb{F}_2" />: there is no borrowing or
              carrying, and subtraction is identical to addition (<code>^</code>). That is why hardware Galois arithmetic
              uses far fewer transistors than integer multipliers!
            </p>
          ),
          terms: ['AES Irreducible Polynomial (0x11b)'],
        },
        {
          id: 'polynomial-eea-inverse-trace',
          title: 'Extended Euclidean Algorithm (EEA) Over 𝔽₂[x]',
          subtitle: 'Finding multiplicative inverses in GF(2ᵏ) in O(k) polynomial divisions',
          tag: 'Mechanism · Section 6.2.1',
          fragments: 1,
          takeaway:
            'Polynomial EEA mirrors integer EEA line-for-line, replacing integer quotients with polynomial long division over 𝔽₂[x] until remainder r = 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Polynomial EEA Trace: Computing (x² + 1)⁻¹ in GF(2⁴) = 𝔽₂[x] / (x⁴ + x + 1)"
                columns={['r(x) = a·s + b·t', 'q(x) = old_r // r', 'Bézout coeff t(x)']}
                steps={[
                  {
                    label: 'Init',
                    summary: 'Initialize a = x⁴+x+1 (t₀ = 0) and b = x²+1 (t₁ = 1).',
                    state: {
                      'r(x) = a·s + b·t': 'old_r = x⁴+x+1,  r = x²+1',
                      'q(x) = old_r // r': '—',
                      'Bézout coeff t(x)': 'old_t = 0,  t = 1',
                    },
                  },
                  {
                    label: 'Div 1: deg 4 ÷ deg 2',
                    summary: '(x⁴+x+1) = (x²+1)(x²+1) + x, so q₁ = x²+1, r₂ = x, t₂ = 0 ⊕ (x²+1)·1 = x²+1.',
                    state: {
                      'r(x) = a·s + b·t': 'old_r = x²+1,  r = x',
                      'q(x) = old_r // r': 'x² + 1',
                      'Bézout coeff t(x)': 'old_t = 1,  t = x² + 1',
                    },
                  },
                  {
                    label: 'Div 2: deg 2 ÷ deg 1',
                    summary: '(x²+1) = x·x + 1, so q₂ = x, r₃ = 1, t₃ = 1 ⊕ x(x²+1) = x³ + x + 1.',
                    status: 'ok',
                    state: {
                      'r(x) = a·s + b·t': 'old_r = x,  r = 1  (GCD = 1!)',
                      'q(x) = old_r // r': 'x',
                      'Bézout coeff t(x)': 'old_t = x²+1,  t = x³ + x + 1',
                    },
                  },
                  {
                    label: 'Halt & Verify',
                    summary: 'r₄ = 0, returning t = x³ + x + 1. Check: (x²+1)(x³+x+1) = x⁵+x²+x+1 ≡ 1 mod (x⁴+x+1).',
                    status: 'ok',
                    state: {
                      'r(x) = a·s + b·t': 'old_r = 1,  r = 0',
                      'q(x) = old_r // r': 'x',
                      'Bézout coeff t(x)': '(x² + 1)⁻¹ = x³ + x + 1  (0x0B) ✓',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Degree Drop Guarantees Termination">
                  Every step strictly reduces polynomial degree: <MathFormula tex="\deg r_{i+1} &lt; \deg r_i" />.
                  Because <MathFormula tex="f(x)" /> is irreducible, <MathFormula tex="\gcd(b(x), f(x)) = 1" /> for
                  every nonzero <MathFormula tex="b(x)" /> of degree <MathFormula tex="&lt; k" />, guaranteeing a unique
                  inverse in at most <MathFormula tex="k" /> divisions!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Verify the last check by hand: <MathFormula tex="(x^2+1)(x^3+x+1) = x^5 + x^3 + x^2 + x^3 + x + 1 = x^5 + x^2 + x + 1" />{' '}
              (since <MathFormula tex="x^3 + x^3 = 0" /> in <MathFormula tex="\mathbb{F}_2" />). Since{' '}
              <MathFormula tex="x^4 \equiv x + 1" />, multiplying by <MathFormula tex="x" /> gives{' '}
              <MathFormula tex="x^5 \equiv x^2 + x" />, which cancels <MathFormula tex="x^2 + x" /> to leave{' '}
              <MathFormula tex="1" />!
            </p>
          ),
          terms: ['Polynomial EEA Inverse'],
        },
        {
          id: 'pclmulqdq-vs-pshufb-simd',
          title: 'Hardware Acceleration: PCLMULQDQ Carryless Mul vs SIMD PSHUFB',
          subtitle: 'Why naive 256-entry L1 lookup tables fail timing security and memory bandwidth—and how CPUs fix both',
          tag: 'Mechanism · Section 6.2.1',
          fragments: 2,
          takeaway:
            'PSHUFB vectorizes GF(2⁸) multiplication across 16–32 bytes in registers via 4-bit nibble decomposition without RAM accesses, while PCLMULQDQ executes 64×64 carryless polynomial multiplication in hardware for 10+ GB/s CRC and GHASH.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PclmulVsPshufbSvg />
              <Fragment index={1}>
                <MetricChart
                  title="Representative Single-Core GF(2⁸) / GF(2¹²⁸) Throughput Scaling Across CPU Mechanisms"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'Scalar Bitwise Loop (8 iterations/byte)',
                      sublabel: '~16–24 cycles/byte, high branch/loop overhead',
                      value: 150,
                      displayValue: '~0.15 GB/s',
                      tone: 'warn',
                    },
                    {
                      label: '256-Byte Scalar LUT (L1 cache indexed)',
                      sublabel: '~1–2 cycles/byte, BUT vulnerable to cache-timing attacks',
                      value: 2000,
                      displayValue: '~2.0 GB/s (unsafe for crypto)',
                      tone: 'accent',
                    },
                    {
                      label: 'AVX2 PSHUFB 4-Bit Nibble Tables (32 bytes/op)',
                      sublabel: 'Constant-time register shuffle (~0.15 cycles/byte)',
                      value: 18000,
                      displayValue: '~18 GB/s (timing-safe!)',
                      tone: 'teal',
                    },
                    {
                      label: 'AVX-512 GFNI / VPCLMULQDQ Hardware Unit',
                      sublabel: 'Dedicated silicon Galois / carryless pipeline',
                      value: 45000,
                      displayValue: '~45+ GB/s',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Throughput depends on CPU microarchitecture, clock frequency, and L1/L2 streaming bandwidth; PSHUFB requires 2 shuffles + 1 XOR per 32-byte AVX2 lane."
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Why 4-Bit Nibble Decomposition Works (𝔽₂-Linearity)">
                  Split an 8-bit byte <MathFormula tex="b = b_{\text{hi}} \cdot 2^4 \oplus b_{\text{lo}}" /> where{' '}
                  <MathFormula tex="b_{\text{hi}}, b_{\text{lo}} \in \{0, \dots, 15\}" />. Because multiplication distributes
                  over XOR, for any fixed multiplier <MathFormula tex="c" />,{' '}
                  <MathFormula tex="c \otimes b = (c \otimes 16\,b_{\text{hi}}) \oplus (c \otimes b_{\text{lo}})" />. Each
                  half has only 16 entries—fitting inside a single 16-byte SIMD register (`xmm`) queried in constant
                  time via `PSHUFB`!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note the crucial distinction: `PSHUFB` shines for multiplying a whole vector of bytes by a fixed scalar (as
              in Reed–Solomon parity rows or AES `vpaes`), whereas `PCLMULQDQ` shines for multiplying two dynamic
              64-bit polynomials (as in `AES-GCM` `GHASH` over <MathFormula tex="GF(2^{128})" /> and folded `CRC-32C`).
            </p>
          ),
          terms: ['Carryless Multiplication (PCLMULQDQ)', 'PSHUFB Nibble Lookup'],
        },
        {
          id: 'ntt-roots-of-unity',
          title: 'Number Theoretic Transform (NTT): Exact Finite-Field FFT',
          subtitle: 'Replacing complex roots e^(−2πi/n) with primitive n-th roots of unity ω ∈ 𝔽ₚ× when n | (p − 1)',
          tag: 'Mechanism · Section 6.2.1',
          fragments: 2,
          takeaway:
            'The Number Theoretic Transform (NTT) evaluates and multiplies degree-n polynomials in O(n log n) operations with zero floating-point rounding error whenever p − 1 is divisible by n.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Existence of n-th Roots of Unity
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    By Section 6.1.2, <MathFormula tex="\mathbb{F}_p^\times" /> is cyclic of order{' '}
                    <MathFormula tex="p - 1" />. For any <MathFormula tex="n \mid (p - 1)" /> with primitive root{' '}
                    <MathFormula tex="g" />, setting <MathFormula tex="\omega = g^{(p-1)/n} \bmod p" /> gives a{' '}
                    <strong>primitive n-th root of unity</strong>:
                    <br />• <MathFormula tex="\omega^n \equiv 1 \pmod p" />
                    <br />• <MathFormula tex="\omega^{n/2} \equiv -1 \pmod p" /> (enabling Cooley–Tukey halving!)
                    <br />• <MathFormula tex="n^{-1} \bmod p" /> exists (since <MathFormula tex="n \le p - 1 &lt; p" />).
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Hand-Trace: 4-Point NTT in 𝔽₁₇ (ω = 4)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Here <MathFormula tex="p - 1 = 16" /> and <MathFormula tex="4 \mid 16" />. Check{' '}
                    <MathFormula tex="\omega = 4" />: <MathFormula tex="4^2 = 16 \equiv -1" />,{' '}
                    <MathFormula tex="4^4 \equiv 1 \pmod{17}" />.
                    <br />• Evaluate <MathFormula tex="a(x) = 1 + 2x + 3x^2 + 4x^3" /> at{' '}
                    <MathFormula tex="\{1, 4, 16, 13\}" />:
                    <br />• <MathFormula tex="A = [10, 7, 15, 6] \pmod{17}" /> via 2 butterfly stages (<MathFormula tex="n \log_2 n" />)!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Post-Quantum Cryptography (ML-KEM / ML-DSA) &amp; ZK Polynomials">
                  NIST’s post-quantum standards <strong>ML-KEM (Kyber, FIPS 203)</strong> and{' '}
                  <strong>ML-DSA (Dilithium, FIPS 204)</strong> multiply degree-256 polynomials in{' '}
                  <MathFormula tex="\mathbb{Z}_q[x]/(x^{256}+1)" /> using NTT primes{' '}
                  <MathFormula tex="q = 3329 = 13 \cdot 2^8 + 1" /> and <MathFormula tex="q = 8380417 = 1023 \cdot 2^{13} + 1" />!
                  Notice how <MathFormula tex="3329 - 1 = 2^8 \cdot 13" /> provides a primitive 256th root of unity (and
                  negacyclic 512th roots via incomplete NTT), slashing lattice key-encapsulation latency to microseconds.
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="FFT Precision Drift vs Exact NTT">
                  Using IEEE-754 <code>f64</code> FFT to convolve large integer polynomials loses precision once partial
                  sums exceed <MathFormula tex="2^{53}" /> (53-bit significand). NTT stays 100% exact inside{' '}
                  <MathFormula tex="\mathbb{F}_p" />, and multiplying over 2–3 distinct 32-bit/64-bit NTT primes plus{' '}
                  <strong>Chinese Remainder Theorem (Chapter 5)</strong> recovers arbitrary-precision integer products!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              For cyclic convolution of length <MathFormula tex="n" /> (like <MathFormula tex="x^n - 1" />), pick{' '}
              <MathFormula tex="n \mid (p - 1)" />. For negacyclic convolution mod <MathFormula tex="x^n + 1" /> (used
              in Ring-LWE / Kyber / Dilithium), you need a primitive <MathFormula tex="2n" />-th root{' '}
              <MathFormula tex="\psi" /> satisfying <MathFormula tex="\psi^n \equiv -1 \pmod p" />, i.e.{' '}
              <MathFormula tex="2n \mid (p - 1)" />!
            </p>
          ),
          terms: ['Number Theoretic Transform (NTT)'],
        },
        {
          id: 'check-ntt-divisibility',
          title: 'Diagnostic Check: NTT Root Existence & GF(2ᵏ) Arithmetic',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'A radix-2 NTT of size n over 𝔽ₚ requires n | (p − 1) so a primitive n-th root of unity exists in the cyclic group 𝔽ₚ×.',
          visual: (
            <CheckQuestion
              scenario="You need to multiply two degree-1023 polynomials (requiring a 2048-point radix-2 NTT of size n = 2¹¹) over a prime field 𝔽ₚ."
              prompt="Which prime p supports an exact 2048-point NTT over 𝔽ₚ, and why?"
              options={[
                {
                  id: 'a',
                  label: 'p = 2³¹ − 1 (Mersenne-31), because p is odd and larger than 2048',
                  detail: 'p − 1 = 2³¹ − 2 = 2(2³⁰ − 1) is only divisible by 2¹, not 2¹¹!',
                },
                {
                  id: 'b',
                  label: 'p = 12289 = 3 · 2¹² + 1, because 2¹¹ | (p − 1) guarantees a primitive 2048th root of unity',
                  detail: 'Since |𝔽ₚ×| = p − 1 = 3·2¹², Lagrange/cyclic group theory guarantees ω = g^((p−1)/2048) has order 2048!',
                },
                {
                  id: 'c',
                  label: 'p = 2053, because 2053 > 2048 automatically ensures a 2048th root of unity',
                  detail: '2053 − 1 = 2052 = 4 · 513 is only divisible by 2², supporting at most a 4-point NTT.',
                },
                {
                  id: 'd',
                  label: 'Any GF(2¹¹) field supports a 2048-point multiplicative NTT',
                  detail: '|GF(2¹¹)×| = 2¹¹ − 1 = 2047 is odd, so 2048 ∤ 2047 (binary fields use additive/Cantor FFT instead).',
                },
              ]}
              correctId="b"
              explanation="By Lagrange’s Theorem on the cyclic group 𝔽ₚ× of order p − 1, an element of order n = 2048 = 2¹¹ exists iff 2¹¹ | (p − 1). Only p = 12289 = 3·2¹² + 1 satisfies this (2¹² is divisible by 2¹¹), whereas Mersenne-31 has p − 1 divisible only by 2¹, 2052 only by 2², and GF(2¹¹)× has odd order 2047."
            />
          ),
          notes: (
            <p>
              Note why <MathFormula tex="p = 12289 = 3 \cdot 2^{12} + 1" /> was historically famous in early lattice
              cryptography (NewHope): it was one of the smallest primes supporting 1024/2048-point negacyclic NTTs!
            </p>
          ),
        },
      ],
    },
    {
      id: 'constant-time-subfields-frobenius',
      number: '6.2.2',
      title: 'Timing-Safe Field Inversion, Subfields & Frobenius Endomorphisms',
      depth: 'internals',
      summary:
        'Contrast branch-leaking EEA against constant-time Fermat a^(q−2) inversion, exploit Frobenius x ↦ xᵖ linearity ("Freshman’s Dream") in characteristic p, and decompose GF(2⁸) through tower subfields.',
      prerequisites: ['Section 6.1.3 (Galois Fields GF(pᵏ))', 'Section 6.2.1 (Polynomial EEA & GF(2⁸))'],
      terms: [
        'Constant-Time Fermat Inversion',
        'Cache-Timing Side Channel',
        'Frobenius Endomorphism',
        'Tower Field Decomposition',
      ],
      slides: [
        {
          id: 'constant-time-inversion-vs-eea',
          title: 'Security Trap: Branchy EEA vs Timing-Safe Fermat Inversion (a^(q−2))',
          subtitle: 'Why variable-step division loops and scalar S-box lookup tables leak secret keys across shared CPUs',
          tag: 'Deep Dive · Section 6.2.2',
          fragments: 2,
          takeaway:
            'Standard Extended Euclid branches on intermediate bit-lengths and division quotients—leaking secret scalars via timing/cache side channels; constant-time implementations compute a^(q−2) via fixed addition chains (Fermat / Itoh–Tsujii).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Why Branchy EEA &amp; LUTs Leak Keys
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Variable Loop Count:</strong> EEA terminates in anywhere from 1 to <MathFormula tex="O(\log q)" />{' '}
                      steps depending on the secret input <MathFormula tex="a" />.
                    </li>
                    <li>
                      <strong>Secret-Dependent Branches:</strong> Conditional <code>if (r &amp; 1)</code> or polynomial
                      degree comparisons trigger branch-predictor mispredictions observable from co-resident SMT threads.
                    </li>
                    <li>
                      <strong>L1 Cache S-Box LUTs:</strong> Bernstein (2005) showed <code>SBOX[secret ^ key]</code>{' '}
                      lookup latency recovers full 128-bit AES keys over the network!
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Constant-Time Fermat <MathFormula tex="a^{q-2}" />
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      In <MathFormula tex="\mathbb{F}_q^\times" /> (order <MathFormula tex="q - 1" />),{' '}
                      <MathFormula tex="a^{q-1} = 1 \implies a^{-1} = a^{q-2}" /> (and <MathFormula tex="0^{q-2} = 0" />).
                    </li>
                    <li>
                      <strong>Fixed Instruction Sequence:</strong> Every input executes the <em>exact same</em>{' '}
                      squarings and multiplications—zero secret-dependent branches or RAM indices!
                    </li>
                    <li>
                      <strong>Itoh–Tsujii in <MathFormula tex="GF(2^k)" />:</strong> Factors{' '}
                      <MathFormula tex="2^8 - 2 = 2((2^4-1)\cdot 2^4 + \dots)" /> down to just 4 multiplications + 7 free
                      squarings, or bitsliced logic gates across 64 blocks in parallel!
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Bernstein–Yang Safegcd (divsteps, 2019)">
                  Wait—what if <MathFormula tex="q" /> is a 256-bit prime (Curve25519 / secp256k1), where{' '}
                  <MathFormula tex="a^{p-2}" /> takes ~265 field multiplications? Bernstein &amp; Yang (2019) proved a
                  constant-time fixed-iteration binary GCD variant (<code>divsteps</code>, used in <code>libsecp256k1</code>)
                  that beats Fermat <MathFormula tex="a^{p-2}" /> in speed while executing zero secret branches!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Production Rule: Constant-Time Crypto Verification">
                  Verify constant-time execution in CI using <code>valgrind</code> taint tracking (<code>ctgrind</code> /{' '}
                  <code>dudect</code> statistical timing tests): secrets may NEVER drive branch conditions, array indices,
                  or variable-latency hardware `DIV` instructions!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note an extra bonus of <MathFormula tex="a^{q-2}" /> for AES S-box construction: for <MathFormula tex="a = 0" />,
              <MathFormula tex="0^{254} = 0" /> automatically maps <MathFormula tex="0 \mapsto 0" /> without needing an{' '}
              <code>if (a == 0)</code> branch!
            </p>
          ),
          terms: ['Constant-Time Fermat Inversion', 'Cache-Timing Side Channel'],
          references: [
            {
              label: 'Cache-timing attacks on AES',
              authors: 'Bernstein, D. J.',
              venue: 'University of Illinois at Chicago Technical Report',
              year: 2005,
            },
            {
              label: 'Fast constant-time gcd computation and modular inversion',
              authors: 'Bernstein, D. J. & Yang, B.-Y.',
              venue: 'IACR Transactions on Cryptographic Hardware and Embedded Systems (TCHES)',
              year: 2019,
            },
          ],
        },
        {
          id: 'frobenius-endomorphism-subfields',
          title: 'Frobenius Endomorphisms (x ↦ xᵖ) & Tower Subfields GF(2ᵈ) ⊂ GF(2ᵏ)',
          subtitle: 'Why "Freshman’s Dream" (a + b)ᵖ = aᵖ + bᵖ makes squaring linear and shrinks AES silicon gates',
          tag: 'Deep Dive · Section 6.2.2',
          fragments: 2,
          takeaway:
            'In characteristic p, the Frobenius map Φ(x) = xᵖ is an 𝔽ₚ-linear field automorphism; in GF(2ᵏ), squaring is pure bit-interleaving + XOR, and subfields GF(2ᵈ) exist iff d | k—enabling compact tower-field AES circuits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title">Freshman’s Dream in Characteristic p</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Over <MathFormula tex="\mathbb{F}_{p^k}" />, binomial expansion gives{' '}
                    <MathFormula tex="(a + b)^p = \sum_{i=0}^p \binom{p}{i} a^{p-i} b^i" />. For{' '}
                    <MathFormula tex="1 \le i \le p - 1" />, prime <MathFormula tex="p" /> divides the numerator{' '}
                    <MathFormula tex="p!" /> and cancels neither <MathFormula tex="i!" /> nor{' '}
                    <MathFormula tex="(p-i)!" />, so <MathFormula tex="\binom{p}{i} \equiv 0 \pmod p" />! Thus:
                    <br />
                    <MathFormula tex="(a + b)^p = a^p + b^p \quad \text{and} \quad (ab)^p = a^p b^p" />.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Subfield Lattice &amp; AES Tower Fields
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>Subfield Theorem:</strong> <MathFormula tex="GF(p^d) \subseteq GF(p^k) \iff d \mid k" />{' '}
                    (the fixed points of <MathFormula tex="\Phi^d(x) = x^{p^d} = x" />). For AES{' '}
                    <MathFormula tex="GF(2^8)" />, divisors <MathFormula tex="1 \mid 2 \mid 4 \mid 8" /> create the
                    tower <MathFormula tex="GF(2) \subset GF(2^2) \subset GF(2^4) \subset GF(2^8)" />!
                    <br />• Every byte splits into <MathFormula tex="a_1 y + a_0" /> with{' '}
                    <MathFormula tex="a_1, a_0 \in GF(2^4)" />, shrinking hardware S-box inversion from ~600 gates to
                    ~113 gates (Canright 2005 / Boyar–Peralta)!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Squaring in GF(2ᵏ) Is Free Linear Algebra">
                  In <MathFormula tex="GF(2^k)" />, squaring <MathFormula tex="(\sum c_i x^i)^2 = \sum c_i x^{2i}" />{' '}
                  simply spreads bits to even positions <MathFormula tex="0, 2, 4, \dots, 2k-2" /> and XORs a fixed sparse
                  reduction matrix—zero AND-gate multipliers! In pairing-based cryptography and binary-tower ZK systems,
                  Frobenius maps replace expensive exponentiations with <MathFormula tex="O(1)" /> linear shifts.
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Do Not Confuse Quotient Subfields with Integer Divisors">
                  Just because <MathFormula tex="4 \mid 8" /> means <MathFormula tex="GF(2^4) \subset GF(2^8)" />, wait:
                  does <MathFormula tex="GF(2^3) \subset GF(2^8)" />? NO! Because <MathFormula tex="3 \nmid 8" />,{' '}
                  <MathFormula tex="GF(2^8)" /> contains NO copy of <MathFormula tex="GF(8)" />! Notice also that{' '}
                  <MathFormula tex="8 = 2^3" /> has subfield <MathFormula tex="GF(2)" /> only, whereas{' '}
                  <MathFormula tex="16 = 2^4" /> has <MathFormula tex="GF(2) \subset GF(4) \subset GF(16)" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of Frobenius <MathFormula tex="\Phi(x) = x^p" /> as the finite-field analogue of complex conjugation{' '}
              <MathFormula tex="z \mapsto \bar{z}" /> over <MathFormula tex="\mathbb{C}/\mathbb{R}" />: the elements fixed
              by <MathFormula tex="\Phi" /> (<MathFormula tex="x^p = x" />) are precisely the base field{' '}
              <MathFormula tex="\mathbb{F}_p" />, and the Galois group <MathFormula tex="\operatorname{Gal}(GF(p^k)/\mathbb{F}_p)" />{' '}
              is cyclic of order <MathFormula tex="k" />, generated by <MathFormula tex="\Phi" />!
            </p>
          ),
          terms: ['Frobenius Endomorphism', 'Tower Field Decomposition'],
        },
        {
          id: 'check-frobenius-const-time',
          title: 'Diagnostic Check: Constant-Time Inversion & Frobenius Linearity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Fermat inversion a^(q−2) eliminates secret-dependent branches/caches, and Frobenius (a + b)^p = a^p + b^p holds in every field of prime characteristic p.',
          visual: (
            <CheckQuestion
              scenario="A hardware security engineer reviews two finite-field implementations for a shared cloud enclave: Implementation X uses Extended Euclidean Algorithm (EEA) for x⁻¹ in GF(2⁸), while Implementation Y computes x²⁵⁴ via a fixed square-and-multiply chain and exploits (a + b)² = a² + b²."
              prompt="Which assessment of X and Y is mathematically and security-wise accurate?"
              options={[
                {
                  id: 'a',
                  label: 'X is timing-safe because polynomial division is linear; Y’s (a + b)² = a² + b² is only an approximation',
                  detail: 'Polynomial EEA branches on degree drops/MSB checks, while (a+b)² = a² + 2ab + b² = a² + b² is exact in characteristic 2!',
                },
                {
                  id: 'b',
                  label: 'GF(2⁸) contains GF(2³) as a subfield so x²⁵⁴ can be computed inside 3-bit arithmetic',
                  detail: '3 does not divide 8, so GF(2³) is NOT a subfield of GF(2⁸); only GF(2), GF(2²), and GF(2⁴) embed in GF(2⁸).',
                },
                {
                  id: 'c',
                  label: 'Y fails on x = 0 unless guarded by an if-branch, and x²⁵⁴ only works for prime fields 𝔽ₚ',
                  detail: '0²⁵⁴ = 0 matches AES S-box convention (0 ↦ 0) with zero branches, and Lagrange applies to GF(2⁸)× just like 𝔽ₚ×!',
                },
                {
                  id: 'd',
                  label: 'Y computes x⁻¹ = x²⁵⁴ safely with zero secret branches and exact (a + b)² = a² + b², while X leaks via variable steps',
                  detail: 'By Fermat/Lagrange on |GF(2⁸)×| = 255, x²⁵⁴ = x⁻¹ for nonzero x (and 0²⁵⁴ = 0), and 2ab ≡ 0 mod 2.',
                },
              ]}
              correctId="d"
              explanation="In GF(2⁸), characteristic p = 2 gives 2ab = 0, so Frobenius squaring (a + b)² = a² + b² is exact and linear. Moreover, |GF(2⁸)×| = 2⁸ − 1 = 255, so every nonzero element satisfies x²⁵⁵ = 1 ⇒ x²⁵⁴ = x⁻¹ (and 0²⁵⁴ = 0). A fixed addition chain for x²⁵⁴ executes identical instructions for every secret input, whereas standard EEA has input-dependent step counts and branches."
            />
          ),
          notes: (
            <p>
              Always remember: in <MathFormula tex="GF(2^k)" />, the multiplicative group order is{' '}
              <MathFormula tex="2^k - 1" />, NOT <MathFormula tex="2^k" />! Thus inversion exponent is{' '}
              <MathFormula tex="2^k - 2" /> (e.g., <MathFormula tex="254" /> for <MathFormula tex="GF(2^8)" />).
            </p>
          ),
        },
      ],
    },
    {
      id: 'zk-fields-crc-isal-lab',
      number: '6.2.3',
      title: '2024–2026 ZK Fields (Goldilocks/BabyBear/M31/Binius), Production CRC/ISA-L & Lab',
      depth: 'sota',
      summary:
        'Survey 2024–2026 Zero-Knowledge prime fields and Binius binary towers, analyze hardware CRC-32C, AES MixColumns, and ISA-L Ceph/S3 Reed–Solomon sizing math, and run FiniteFieldAndSemiringLab.',
      prerequisites: ['Section 6.2.1 (NTT & Carryless Hardware)', 'Section 6.2.2 (Frobenius & Subfield Towers)'],
      terms: [
        'Goldilocks Field',
        'BabyBear / Mersenne-31 (Circle STARK)',
        'Binius Binary Tower',
        'CRC-32C (Castagnoli)',
        'ISA-L Reed–Solomon Erasure Coding',
      ],
      slides: [
        {
          id: 'sota-zk-fields-2024-2026',
          title: '2024–2026 SOTA: Goldilocks, BabyBear, Mersenne-31 & Binius Binary Towers',
          subtitle: 'Co-designing prime and binary-tower finite fields to saturate 32/64-bit CPU SIMD and carryless pipelines',
          tag: 'SOTA · Section 6.2.3',
          fragments: 2,
          takeaway:
            'Modern STARK/SNARK provers abandoned slow 256-bit elliptic-curve fields for 31–64 bit NTT-friendly primes (Goldilocks, BabyBear), Circle STARKs over Mersenne-31, and Binius binary tower fields GF(2^(2ᵏ)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ZkFieldsComparisonSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Why Small Primes Need Extension Fields</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A 31-bit prime (<MathFormula tex="2^{31}-1" />) is too small for 128-bit cryptographic soundness
                      alone (Schwartz–Zippel probability <MathFormula tex="d / |F| \approx 2^{-11}" />!). Provers keep
                      huge VM witness tables in the fast 31-bit/64-bit <em>base field</em> and sample verifier
                      challenges in a degree-4 or degree-2 <strong>extension field</strong>{' '}
                      <MathFormula tex="\mathbb{F}_{p^4} = \mathbb{F}_p[x]/(x^4 - \beta)" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Mersenne-31 Circle STARKs &amp; Binius Towers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>Circle STARKs (Haböck, Levitan, Papini 2024):</strong> <MathFormula tex="M_{31} = 2^{31}-1" />{' '}
                      has <MathFormula tex="p - 1" /> divisible only by <MathFormula tex="2^1" />, so Circle STARKs use
                      the curve <MathFormula tex="x^2 + y^2 \equiv 1 \pmod p" /> whose group order is{' '}
                      <MathFormula tex="p + 1 = 2^{31}" />!
                      <br />• <strong>Binius (Diamond &amp; Posen 2024):</strong> Packs 1-bit VM registers natively in
                      Cantor binary towers <MathFormula tex="GF(2^{2^k})" /> with zero 32× padding waste.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="research" title="Goldilocks Fast Reduction Identity: φ² ≡ φ − 1 (mod 2⁶⁴ − 2³² + 1)">
                  Write <MathFormula tex="\varphi = 2^{32}" />, so <MathFormula tex="p = \varphi^2 - \varphi + 1" />.
                  Notice <MathFormula tex="\varphi^2 \equiv \varphi - 1 \pmod p" /> and{' '}
                  <MathFormula tex="\varphi^3 = \varphi(\varphi - 1) = \varphi^2 - \varphi \equiv -1 \pmod p" />! Multiplying
                  two 64-bit limbs produces 128 bits <MathFormula tex="x_0 + x_1\varphi + x_2\varphi^2 + x_3\varphi^3" />,
                  which collapses immediately to{' '}
                  <MathFormula tex="(x_0 - x_3 - x_2) + (x_1 + x_2)\varphi \pmod p" /> with zero integer division!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Every single piece of Chapter 6 converges here: cyclic group two-adicity (<MathFormula tex="2^k \mid p - 1" />)
              determines whether classical NTT works (Goldilocks, BabyBear), algebraic curves rescue <MathFormula tex="p + 1" />{' '}
              two-adicity when <MathFormula tex="p = 2^{31}-1" /> (Circle STARKs), and polynomial tower fields{' '}
              <MathFormula tex="GF(2^{2^k})" /> give Binius native bit-level packing!
            </p>
          ),
          terms: ['Goldilocks Field', 'BabyBear / Mersenne-31 (Circle STARK)', 'Binius Binary Tower'],
          references: [
            {
              label: 'Succinct Arguments over Towers of Binary Fields (Binius)',
              authors: 'Diamond, B. E. & Posen, J.',
              venue: 'IACR ePrint 2023/1784 (EUROCRYPT 2025)',
              year: 2024,
            },
            {
              label: 'Circle STARKs',
              authors: 'Haböck, U., Levitan, D., & Papini, S.',
              venue: 'IACR ePrint 2024/278',
              year: 2024,
            },
          ],
        },
        {
          id: 'staff-production-crc-aes-isal',
          title: 'Staff Production: Hardware CRC-32C, AES MixColumns & ISA-L Erasure Coding',
          subtitle: 'Sizing CPU SIMD budgets, storage overhead, and polynomial integrity in NVMe, TLS, and Ceph/S3',
          tag: 'Production · Section 6.2.3',
          fragments: 2,
          takeaway:
            'Hardware CRC-32C runs polynomial remainder mod 0x1EDC6F41 in silicon, AES MixColumns diffuses bytes via a GF(2⁸) MDS matrix, and ISA-L Reed–Solomon (k, m) over GF(2⁸) trades 3× replication (200% overhead) for 1.4× parity (40% overhead) at 10–40+ GB/s per core.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title">1. Hardware CRC-32C</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Message bits form <MathFormula tex="M(x) \in \mathbb{F}_2[x]" />; checksum is{' '}
                    <MathFormula tex="M(x)x^{32} \bmod G(x)" /> with Castagnoli{' '}
                    <code>0x1EDC6F41</code>. Detects all 1-bit, 2-bit, odd-bit, and ≤ 32-bit burst errors. x86{' '}
                    <code>CRC32</code> + <code>PCLMULQDQ</code> folding saturates 100 Gbps NICs/NVMe!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. AES MixColumns
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Multiplies each 4-byte state column over <MathFormula tex="GF(2^8)" /> by circulant MDS matrix{' '}
                    <code>[02, 03, 01, 01]</code> (branch number = 5: 1-byte input diff flips ≥ 4 output bytes!).
                    Inverse uses <code>[0e, 0b, 0d, 09]</code> over the same field.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. ISA-L / Ceph / S3 RS(10, 4)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Reed–Solomon `(k=10, m=4)` evaluates data shards at distinct points in <MathFormula tex="GF(2^8)" />{' '}
                    (supports <MathFormula tex="k+m \le 255" />!). Tolerates any 4 shard failures at{' '}
                    <strong>1.4× storage</strong> vs 3.0× for 3-way replication—saving 53% raw disk fleet cost!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Staff Sizing Math &amp; CLI Diagnostics (ISA-L + perf)">
                  <strong>Throughput Budget:</strong> Suppose a storage node ingests 12 GB/s across Gen4 NVMe drives
                  using <code>RS(10, 4)</code>. Each stripe computes <MathFormula tex="m = 4" /> parity vectors across{' '}
                  <MathFormula tex="k = 10" /> data chunks. With Intel <code>ISA-L</code> (<code>ec_encode_data</code>{' '}
                  using AVX2 `PSHUFB` nibble tables at ~18 GB/s total matrix throughput or AVX-512 `GFNI` at ~45 GB/s),
                  encoding 12 GB/s of incoming data consumes only ~1–2 cores! Verify with{' '}
                  <code>./isa-l/erasure_code/gf_vect_mul_perf</code> and inspect vector-port saturation via{' '}
                  <code>perf stat -e cycles,instructions,fp_arith_inst_retired.256b_packed_single</code> /{' '}
                  <code>ceph osd erasure-code-profile get</code>.
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Why RS(k, m) Over GF(2⁸) Caps k + m ≤ 255 (and Why Vandermonde Needs Care)">
                  Every shard needs a distinct nonzero evaluation point in <MathFormula tex="GF(2^8)^\times" /> (or
                  MDS Cauchy rows), capping total shards at <MathFormula tex="256" />. Worse: naive Vandermonde matrices
                  over <MathFormula tex="GF(2^8)" /> can have singular submatrices when <MathFormula tex="m \ge 3" />!
                  Production libraries (<code>ISA-L</code>, Ceph <code>jerasure</code>) enforce{' '}
                  <strong>Cauchy matrices</strong> <MathFormula tex="C_{ij} = (x_i \oplus y_j)^{-1}" /> (with disjoint{' '}
                  <MathFormula tex="x_i, y_j \in GF(2^8)" />), because <em>every</em> square submatrix of a Cauchy
                  matrix is provably invertible!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice why <code>CRC-32C</code> is NOT cryptographic: because <MathFormula tex="\bmod G(x)" /> is{' '}
              <MathFormula tex="\mathbb{F}_2" />-linear,{' '}
              <MathFormula tex="\operatorname{CRC}(A \oplus B) = \operatorname{CRC}(A) \oplus \operatorname{CRC}(B)" />{' '}
              (up to initialization/final XOR), so an active attacker can flip message bits and patch the CRC! Use CRC
              strictly for accidental hardware bit-rot, and authenticated encryption (AES-GCM `GHASH` or ChaCha20-Poly1305)
              for adversarial integrity.
            </p>
          ),
          terms: ['CRC-32C (Castagnoli)', 'ISA-L Reed–Solomon Erasure Coding'],
        },
        {
          id: 'finite-field-semiring-lab',
          title: 'Interactive Lab: Tropical Semirings, Lagrange Cosets, GF(2⁸) & Finite-Field NTT',
          subtitle: 'Predict at Step 0, then trace tropical shortest paths, subgroup cosets, AES multiplication, and NTT butterflies',
          tag: 'Interactive Lab · Section 6.2.3',
          fragments: 0,
          takeaway:
            'Tropical (min, +) maps shortest paths to matrix multiplication, Lagrange constrains subgroup orders to divide |G|, GF(2⁸) turns byte mul into carryless xtime + XOR, and NTT performs exact O(n log n) convolution when n | (p − 1).',
          visual: <FiniteFieldAndSemiringLab />,
          notes: (
            <>
              <p>
                Work through all four presets using Predict → Observe → Explain:
              </p>
              <ol>
                <li>
                  <strong>Tropical (min, +):</strong> Trace <MathFormula tex="(W \otimes W)[0, 2]" /> and verify why{' '}
                  <MathFormula tex="+\infty" /> is the additive identity and <MathFormula tex="0" /> is the multiplicative
                  identity.
                </li>
                <li>
                  <strong>Lagrange &amp; Primitive Root:</strong> Contrast order-3 subgroup{' '}
                  <MathFormula tex="\langle 2 \rangle = \{1, 2, 4\}" /> + coset <MathFormula tex="\{3, 6, 5\}" /> against
                  primitive root <MathFormula tex="\langle 3 \rangle" /> in <MathFormula tex="(\mathbb{Z}/7\mathbb{Z})^\times" />.
                </li>
                <li>
                  <strong>GF(2⁸) AES Mul:</strong> Watch <code>0x57 ⊗ 0x83</code> reduce modulo <code>0x11b</code> to{' '}
                  <code>0xc1</code> via <code>xtime</code> and carryless XOR.
                </li>
                <li>
                  <strong>4-Point NTT (𝔽₁₇):</strong> Trace bit-reversal and two butterfly stages with{' '}
                  <MathFormula tex="\omega = 4" /> producing <code>[10, 7, 15, 6] mod 17</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-zk-and-isal-production',
          title: 'Diagnostic Check: 2024–2026 ZK Fields & Erasure Coding Design',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.3',
          fragments: 0,
          takeaway:
            'Mersenne-31 uses Circle STARKs (order p+1 = 2³¹) because p−1 lacks 2-adicity, while Cauchy Reed–Solomon over GF(2⁸) guarantees invertibility for up to k + m ≤ 256 shards.',
          visual: (
            <CheckQuestion
              scenario="A distributed storage & ZK engineering team makes two architectural proposals: (1) Use Mersenne-31 (p = 2³¹ − 1) with a standard multiplicative radix-2 NTT of size 2²⁰; (2) Use Cauchy Reed–Solomon RS(16, 4) over GF(2⁸) for NVMe erasure coding."
              prompt="Which diagnosis of Proposals (1) and (2) is accurate?"
              options={[
                {
                  id: 'a',
                  label: 'Both proposals work natively: p − 1 = 2³¹ − 2 has 2²⁰ roots of unity, and GF(2⁸) supports RS(16, 4)',
                  detail: '2³¹ − 2 = 2(2³⁰ − 1) is only divisible by 2¹, not 2²⁰!',
                },
                {
                  id: 'b',
                  label: '(1) works natively, while (2) fails because 16 + 4 = 20 exceeds GF(2⁸)’s 8-element limit',
                  detail: 'GF(2⁸) has 2⁸ = 256 elements (supporting up to 256 distinct Cauchy points), not 8 elements.',
                },
                {
                  id: 'c',
                  label: '(1) fails standard NTT because 2²⁰ ∤ (p − 1) (needs Circle STARKs over x²+y²=1 or BabyBear); (2) succeeds cleanly since 16+4 ≤ 256 and Cauchy submatrices are always invertible',
                  detail: 'Mersenne-31 swaps multiplicative NTT for the order-(p+1) = 2³¹ circle group, while GF(2⁸) Cauchy RS(16, 4) runs at 1.25× storage overhead via AVX2 PSHUFB / GFNI.',
                },
                {
                  id: 'd',
                  label: 'Both proposals fail: M31 lacks inverses and GF(2⁸) uses ℤ/256ℤ which has zero divisors',
                  detail: '2³¹ − 1 is prime (full field) and GF(2⁸) = 𝔽₂[x]/(f(x)) has zero divisors nowhere.',
                },
              ]}
              correctId="c"
              explanation="Proposal (1) fails standard multiplicative NTT because p − 1 = 2³¹ − 2 = 2(2³⁰ − 1) only has 2-adicity 2¹ (whereas BabyBear p = 2³¹ − 2²⁷ + 1 gives 2²⁷ NTT roots, or Mersenne-31 uses Circle STARKs over the circle group x² + y² = 1 of order p + 1 = 2³¹). Proposal (2) is textbook production design: 16 + 4 = 20 ≤ 256 fits easily in GF(2⁸), and Cauchy matrices guarantee every 16×16 recovery submatrix is invertible!"
            />
          ),
          notes: (
            <p>
              Congratulations on completing Chapter 6! You now command the full algebraic stack from Monoids and
              Tropical shortest-path semirings through Lagrange’s Theorem, Galois fields <MathFormula tex="GF(p^k)" />,
              hardware carryless / SIMD acceleration, NTTs, and 2024–2026 ZK &amp; storage systems—ready for Chapter 7
              (Graph Theory, Trees &amp; Matchings), Chapter 8 (Probabilistic Method, Extremal &amp; Expander Graph Theory),
              and Chapter 9 (Asymptotic Bounds &amp; Recurrences).
            </p>
          ),
        },
      ],
    },
  ],
};
