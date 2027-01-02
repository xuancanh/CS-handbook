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

function Gf256XtimeSvg() {
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Visual walkthrough of xtime in GF(2^8) showing multiplying a byte by x via left shift and conditional XOR with 0x1b when bit 7 overflows"
    >
      <rect x="12" y="10" width="796" height="156" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        What Is xtime(a)?  Multiplying an 8-Bit Polynomial by x mod (x⁸ + x⁴ + x³ + x + 1)
      </text>

      {/* Case 1: No overflow */}
      <rect x="26" y="46" width="372" height="106" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="40" y="66" fontSize="10" fontWeight="700" fill="var(--teal)">
        Case A: Bit 7 = 0 (No Overflow!)
      </text>
      <text x="40" y="88" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        a = 0x57 = 0101 0111   (x⁶+x⁴+x²+x+1)
      </text>
      <text x="40" y="108" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        a &lt;&lt; 1   = 1010 1110 = 0xae
      </text>
      <rect x="40" y="119" width="344" height="23" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="212" y="134" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Highest term is x⁷ (&lt; x⁸) → Done! xtime(0x57) = 0xae
      </text>

      {/* Case 2: Overflow -> XOR 0x1b */}
      <rect x="422" y="46" width="372" height="106" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="436" y="66" fontSize="10" fontWeight="700" fill="var(--warn)">
        Case B: Bit 7 = 1 (x⁸ Overflows → XOR 0x1b!)
      </text>
      <text x="436" y="88" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        a = 0xae = 1010 1110   (bit 7 is 1!)
      </text>
      <text x="436" y="108" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        (a&lt;&lt;1)&amp;0xff = 0101 1100  ⊕  0001 1011 (0x1b)
      </text>
      <rect x="436" y="119" width="344" height="23" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="608" y="134" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Replace x⁸ with x⁴+x³+x+1 → xtime(0xae) = 0x47
      </text>
    </svg>
  );
}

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
      <text x="40" y="63" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Byte b = (b_hi ≪ 4) ⊕ b_lo   (two 4-bit halves)
      </text>
      <text x="40" y="79" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--teal)">
        c ⊗ b = TBL_hi[b_hi] ⊕ TBL_lo[b_lo]   (𝔽₂-linear!)
      </text>

      <rect x="28" y="96" width="356" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="40" y="114" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        AVX2: 32 bytes/instr in XMM/YMM registers!
      </text>
      <text x="40" y="131" fontSize="8.5" fill="var(--text-secondary)">
        Zero RAM loads → immune to L1 cache-timing leaks!
      </text>

      <text x="28" y="168" fontSize="8.9" fill="var(--text-muted)">
        Used by: ISA-L Reed–Solomon, Ceph, AES-NI / vpaes
      </text>

      {/* Right: PCLMULQDQ Carryless Mul */}
      <rect x="420" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">
        Hardware Carryless Mul: PCLMULQDQ / PMULL
      </text>
      <rect x="436" y="46" width="356" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="448" y="63" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        A(x), B(x) ∈ 𝔽₂[x] (64-bit) → 127-bit A(x)·B(x)
      </text>
      <text x="448" y="79" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        Zero carry chain (pure XOR array in 1–3 cycles)
      </text>

      <rect x="436" y="96" width="356" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="448" y="114" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2-Step Barrett Reduction mod f(x) (degree 64/128)
      </text>
      <text x="448" y="131" fontSize="8.5" fill="var(--text-secondary)">
        10+ GB/s CRC folding &amp; AES-GCM GHASH (GF(2¹²⁸))
      </text>

      <text x="436" y="168" fontSize="8.9" fill="var(--text-muted)">
        AVX-512 GFNI (VGF2P8AFFINEQB): 64 bytes in 1 op!
      </text>
    </svg>
  );
}

function NttRootsPrimerSvg() {
  const pts = [
    { label: 'ω⁰ = 1', x: 184, y: 108, tx: 204, ty: 112, anchor: 'start' as const, color: 'var(--ok)' },
    { label: 'ω¹ = 4', x: 122, y: 46, tx: 122, ty: 34, anchor: 'middle' as const, color: 'var(--purple)' },
    { label: 'ω² = 16 ≡ −1', x: 60, y: 108, tx: 54, ty: 128, anchor: 'middle' as const, color: 'var(--accent)' },
    { label: 'ω³ = 13 ≡ −4', x: 122, y: 170, tx: 122, ty: 188, anchor: 'middle' as const, color: 'var(--teal)' },
  ];

  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Unit-circle analogy comparing 4th roots of unity in F_17 with complex roots e to the minus 2 pi i over 4 and explaining bit-reversal butterfly halving"
    >
      {/* Left: 4th roots on a clock */}
      <rect x="12" y="10" width="276" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="150" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        4th Roots of Unity in 𝔽₁₇ (ω = 4)
      </text>
      <circle cx="122" cy="108" r="62" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />
      <line x1="60" y1="108" x2="184" y2="108" stroke="var(--border)" strokeWidth="1" />
      <line x1="122" y1="46" x2="122" y2="170" stroke="var(--border)" strokeWidth="1" />
      {pts.map((p) => (
        <g key={p.label}>
          <circle cx={p.x} cy={p.y} r="7" fill={p.color} />
          <text x={p.tx} y={p.ty} textAnchor={p.anchor} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={p.color}>
            {p.label}
          </text>
        </g>
      ))}
      <text x="122" y="111" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        × 4 (mod 17)
      </text>

      {/* Right: FFT vs NTT + Why Bit-Reversal */}
      <rect x="304" y="10" width="504" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="320" y="32" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        Why ω Works Just Like Complex i in the Classic FFT
      </text>

      <rect x="320" y="44" width="472" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="334" y="63" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Complex FFT (floats):  i¹=i,  i²=−1,  i³=−i,  i⁴=1   (drift risk!)
      </text>
      <text x="334" y="83" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Finite-Field NTT (𝔽₁₇): 4¹=4,  4²≡−1, 4³≡−4, 4⁴≡1  (100% EXACT!)
      </text>
      <text x="334" y="96" fontSize="8.2" fill="var(--text-muted)">
        Because ω^(n/2) ≡ −1, pairs share the same square: (ω^k)² = (−ω^k)² — cutting work in half at every level!
      </text>

      <rect x="320" y="112" width="472" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="334" y="131" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Bit-Reversal Splits Even &amp; Odd Terms Before Butterflies
      </text>
      <text x="334" y="149" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        a(x) = (a₀ + a₂x²) + x·(a₁ + a₃x²)   →   [a₀, a₂, a₁, a₃] = [1, 3, 2, 4]
      </text>
      <text x="334" y="165" fontSize="8.4" fill="var(--text-secondary)">
        Inverse NTT (INTT): swap ω for ω⁻¹ mod p, then multiply every output by n⁻¹ mod p!
      </text>
    </svg>
  );
}

function FrobeniusAndTowerSvg() {
  const levels = [
    { name: 'GF(2)', bits: '1 bit', elems: '2', color: 'var(--text-muted)', bg: 'var(--bg-subtle)' },
    { name: 'GF(2²)', bits: '2 bits', elems: '4', color: 'var(--teal)', bg: 'var(--teal-soft)' },
    { name: 'GF(2⁴)', bits: '4 bits', elems: '16', color: 'var(--accent)', bg: 'var(--accent-soft)' },
    { name: 'GF(2⁸)', bits: '8 bits', elems: '256', color: 'var(--ok)', bg: 'var(--ok-soft)' },
  ];

  return (
    <svg
      viewBox="0 0 820 180"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Freshman's Dream binomial cancellation in characteristic 2 and the GF(2) to GF(2^8) subfield tower diagram showing GF(2^3) does not embed in GF(2^8)"
    >
      {/* Left: Freshman's Dream */}
      <rect x="12" y="10" width="356" height="160" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Frobenius Map Φ(x) = xᵖ  (“Freshman’s Dream”)
      </text>
      <text x="26" y="54" fontSize="8.8" fill="var(--text-secondary)">
        Characteristic p = smallest positive p with 1+1+…+1 = 0.
      </text>
      <rect x="26" y="64" width="328" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="190" y="83" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Mod 2:  (a + b)² = a² + 2ab + b² = a² + b²
      </text>
      <text x="190" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        (2 ≡ 0 cancels the middle cross term!)
      </text>
      <text x="26" y="130" fontSize="8.8" fill="var(--text-secondary)">
        General prime p: every middle C(p, i) ≡ 0 (mod p),
      </text>
      <text x="26" y="148" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        so (a + b)ᵖ = aᵖ + bᵖ  and  (ab)ᵖ = aᵖbᵖ!
      </text>

      {/* Right: Tower Lattice */}
      <rect x="384" y="10" width="424" height="160" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="398" y="32" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        Tower Subfields:  GF(2ᵈ) ⊂ GF(2ᵏ)  ⟺  d divides k
      </text>

      {levels.map((lv, i) => {
        const x = 400 + i * 100;
        return (
          <g key={lv.name}>
            <rect x={x} y="52" width="84" height="58" rx="7" fill={lv.bg} stroke={lv.color} strokeWidth="1.5" />
            <text x={x + 42} y="73" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={lv.color}>
              {lv.name}
            </text>
            <text x={x + 42} y="89" textAnchor="middle" fontSize="8.2" fill="var(--text)">
              {lv.bits}
            </text>
            <text x={x + 42} y="102" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
              {lv.elems} elems
            </text>
            {i < levels.length - 1 && (
              <text x={x + 92} y="85" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-muted)">
                ⊂
              </text>
            )}
          </g>
        );
      })}

      <rect x="400" y="124" width="392" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="596" y="138" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--warn)">
        1 | 2 | 4 | 8 all divide 8 → valid tower for AES hardware!
      </text>
      <text x="596" y="151" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Does GF(2³) sit inside GF(2⁸)? NO — because 3 does NOT divide 8!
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
      fastTrick: 'φ² ≡ φ − 1, φ³ ≡ −1',
      engine: 'Plonky2, Polygon zkEVM',
      color: 'var(--accent)',
      bg: 'var(--accent-soft)',
    },
    {
      name: 'BabyBear',
      prime: '2³¹ − 2²⁷ + 1',
      twoAdic: '2²⁷ NTT roots',
      fastTrick: '31b → 8× AVX2 u32 lanes',
      engine: 'Plonky3, RISC Zero, SP1',
      color: 'var(--teal)',
      bg: 'var(--teal-soft)',
    },
    {
      name: 'Mersenne-31',
      prime: '2³¹ − 1',
      twoAdic: 'Circle group (2³¹)',
      fastTrick: '2³¹ ≡ 1: bit-mask fold!',
      engine: 'Circle STARKs (Stwo)',
      color: 'var(--purple)',
      bg: 'var(--purple-soft)',
    },
    {
      name: 'Binius Tower',
      prime: 'GF(2¹²⁸) tower',
      twoAdic: 'Additive FFT',
      fastTrick: '1-bit flags + PCLMULQDQ',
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
            <text x={x + 92} y="88" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {f.prime}
            </text>
            <line x1={x + 14} y1="98" x2={x + 170} y2="98" stroke="var(--border)" />
            <text x={x + 92} y="116" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {f.twoAdic}
            </text>
            <text x={x + 92} y="136" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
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
              <Gf256XtimeSvg />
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
                    (<code>0x02</code>) itself has full order 255, simplifying exponent tables{' '}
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
                      lines: [14, 15, 16, 17, 18, 19, 20, 21],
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
            <>
              <p>
                Now let&apos;s scale the tiny 4-element field <MathFormula tex="GF(4)" /> right up to real 8-bit bytes:{' '}
                <MathFormula tex="GF(2^8)" />. Each bit in a byte is simply one polynomial coefficient—for example,{' '}
                <code>0x57</code> in binary is <code>0101 0111</code>, which stands for{' '}
                <MathFormula tex="x^6 + x^4 + x^2 + x + 1" />. Addition (and subtraction!) is a single carry-free CPU{' '}
                <code>XOR</code> instruction because <code>1 + 1 = 0</code> mod 2.
              </p>
              <p>
                To multiply arbitrary bytes, we only need one building block called <strong><code>xtime</code></strong>
                —multiplying a polynomial by <code>x</code>. Trace both cases in the top diagram! On the left,{' '}
                <code>0x57</code> has bit 7 equal to <code>0</code>, so shifting left by 1 bit produces{' '}
                <code>0xae</code> with no overflow. On the right, <code>0xae</code> has bit 7 equal to <code>1</code>,
                meaning shifting left creates an illegal <MathFormula tex="x^8" /> term! Just like wrapping around mod
                5, AES replaces <MathFormula tex="x^8" /> with <MathFormula tex="x^4 + x^3 + x + 1" /> (<code>0x1b</code>)
                via one XOR, landing on <code>0x47</code>.
              </p>
              <p>
                Notice the two standard irreducible polynomials in the cards below: <strong>AES</strong> picked{' '}
                <code>0x11b</code> (the lowest-weight irreducible degree-8 polynomial), while storage systems like{' '}
                <strong>ISA-L</strong> and <strong>Ceph</strong> often pick <code>0x11d</code> because <code>0x02</code>{' '}
                (<MathFormula tex="x" />) generates all 255 nonzero bytes directly. Step through Fragment 1&apos;s
                Python code: <code>gf256_mul</code> is literally shift-and-XOR Russian peasant multiplication in
                polynomials, and <code>gf256_inv_const_time</code> turns Lagrange&apos;s theorem into a 7-iteration
                inverse with zero branches!
              </p>
              <p>
                Before moving on, double-check Fragment 2&apos;s hand trace: <code>0x83</code> has bits 7, 1, and 0 set,
                so <code>0x57 ⊗ 0x83</code> XORs <code>x⁷·0x57 = 0x38</code>, <code>x¹·0x57 = 0xae</code>, and{' '}
                <code>x⁰·0x57 = 0x57</code> to get <code>0xc1</code>—no carries, no borrows!
              </p>
            </>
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
                columns={['Variable', 'Polynomial in 𝔽₂[x]', 'Change vs Previous']}
                steps={[
                  {
                    label: 'Init',
                    summary: 'Initialize a = x⁴+x+1 (t₀ = 0) and b = x²+1 (t₁ = 1).',
                    state: {
                      'old_r, r': 'old_r = x⁴+x+1,  r = x²+1',
                      'quotient q = old_r // r': '—',
                      'old_t, t (Bézout coeff)': 'old_t = 0,  t = 1',
                    },
                  },
                  {
                    label: 'Div 1: deg 4 ÷ deg 2',
                    summary: '(x⁴+x+1) = (x²+1)(x²+1) + x, so q₁ = x²+1, r₂ = x, t₂ = 0 ⊕ (x²+1)·1 = x²+1.',
                    state: {
                      'old_r, r': 'old_r = x²+1,  r = x',
                      'quotient q = old_r // r': 'x² + 1',
                      'old_t, t (Bézout coeff)': 'old_t = 1,  t = x² + 1',
                    },
                  },
                  {
                    label: 'Div 2: deg 2 ÷ deg 1',
                    summary: '(x²+1) = x·x + 1, so q₂ = x, r₃ = 1, t₃ = 1 ⊕ x(x²+1) = x³ + x + 1.',
                    status: 'ok',
                    state: {
                      'old_r, r': 'old_r = x,  r = 1  (GCD = 1!)',
                      'quotient q = old_r // r': 'x',
                      'old_t, t (Bézout coeff)': 'old_t = x²+1,  t = x³ + x + 1',
                    },
                  },
                  {
                    label: 'Halt & Verify',
                    summary: 'r₄ = 0, returning t = x³ + x + 1. Check: (x²+1)(x³+x+1) = x⁵+x²+x+1 ≡ 1 mod (x⁴+x+1).',
                    status: 'ok',
                    state: {
                      'old_r, r': 'old_r = 1,  r = 0',
                      'quotient q = old_r // r': 'x',
                      'old_t, t (Bézout coeff)': '(x² + 1)⁻¹ = x³ + x + 1  (0x0B) ✓',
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
            <>
              <p>
                Suppose someone hands you an element in <MathFormula tex="GF(2^4) = \mathbb{F}_2[x]/(x^4 + x + 1)" />{' '}
                and asks for its multiplicative inverse. How do you compute it algebraically without guessing all 15
                nonzero elements? You run the exact same <strong>Extended Euclidean Algorithm (EEA)</strong> from
                Chapter 5—just swapping integer division for polynomial long division over{' '}
                <MathFormula tex="\mathbb{F}_2[x]" />!
              </p>
              <p>
                Step through the trace one click at a time. At <strong>Init</strong>, we set our modulus{' '}
                <code>old_r = x⁴ + x + 1</code> and target <code>r = x² + 1</code>, tracking the coefficient{' '}
                <code>t</code> so that at every step <code>r ≡ t · (x² + 1) (mod x⁴ + x + 1)</code>. In{' '}
                <strong>Div 1</strong>, divide <code>x⁴ + x + 1</code> by <code>x² + 1</code>: multiplying{' '}
                <code>(x² + 1)(x² + 1)</code> gives <code>x⁴ + 1</code> (remember <code>x² + x² = 0</code> in mod 2!),
                leaving remainder <code>x</code>. Update <code>t</code> by XORing <code>0 ⊕ (x²+1)·1 = x² + 1</code>.
              </p>
              <p>
                In <strong>Div 2</strong>, divide <code>x² + 1</code> by <code>x</code>: quotient is <code>x</code>,
                remainder drops to <code>1</code>, and <code>t</code> updates to{' '}
                <code>1 ⊕ x(x²+1) = x³ + x + 1</code>. Since the remainder hit <code>1</code>, we already know{' '}
                <code>(x³ + x + 1)·(x² + 1) ≡ 1</code>! Verify that product by hand to lock it in:{' '}
                <code>(x²+1)(x³+x+1) = x⁵ + x³ + x² + x³ + x + 1 = x⁵ + x² + x + 1</code>. Since{' '}
                <code>x⁴ ≡ x + 1</code>, multiplying both sides by <code>x</code> gives <code>x⁵ ≡ x² + x</code>, which
                cancels <code>x² + x</code> completely and leaves <code>1</code>!
              </p>
              <p>
                Notice Fragment 1&apos;s termination guarantee: the degree shrinks strictly at every division, so EEA
                always finishes in at most <code>k</code> rounds. (Later in Section 6.2.2, we&apos;ll see why standard
                EEA is great for math and offline tables, yet dangerous for secret cryptographic keys!)
              </p>
            </>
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
                  half has only 16 entries—fitting inside a single 16-byte SIMD register (<code>xmm</code>) queried in
                  constant time via <code>PSHUFB</code>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A naive programmer implementing <MathFormula tex="GF(2^8)" /> for disk parity or encryption usually
                starts with an 8-iteration loop (~0.15 GB/s per core), then upgrades to a 256-entry lookup table in RAM
                (~2 GB/s). Both hit walls in production: the loop is 100× too slow for modern NVMe drives, and the
                256-byte table leaks secret indices through L1 CPU cache timing! Real CPUs solve this with two totally
                different SIMD tricks shown side by side above.
              </p>
              <p>
                Look at the left card: <strong><code>PSHUFB</code></strong> (Packed Shuffle Bytes) treats a 16-byte SIMD
                register as a tiny, RAM-free 16-entry lookup table. Because an 8-bit byte has 256 values, it won&apos;t
                fit—so we split each byte into two 4-bit halves (<em>nibbles</em>): high 4 bits <code>b_hi</code> and
                low 4 bits <code>b_lo</code>. Each nibble has only 16 possible values! By distributivity (Fragment 2),
                multiplying a fixed scalar <code>c</code> by <code>b</code> equals{' '}
                <code>TBL_hi[b_hi] ⊕ TBL_lo[b_lo]</code>. AVX2 runs that shuffle across <strong>32 bytes at once</strong>{' '}
                purely inside registers—blazingly fast (~18 GB/s) and immune to cache-timing leaks!
              </p>
              <p>
                Now look at the right card: <strong><code>PCLMULQDQ</code></strong> (x86 carryless multiply, or{' '}
                <code>PMULL</code> on ARM). Unlike <code>PSHUFB</code>, which multiplies a buffer by a <em>fixed</em>{' '}
                byte constant, <code>PCLMULQDQ</code> multiplies two <em>dynamic</em> 64-bit bit-polynomials with zero
                carry propagation in 1–3 cycles. That powers high-speed CRC-32C folding and{' '}
                <strong>AES-GCM <code>GHASH</code></strong>—the built-in authentication tag in TLS/HTTPS that multiplies
                every ciphertext block by a secret key inside <MathFormula tex="GF(2^{128})" /> so attackers cannot
                tamper with encrypted packets!
              </p>
            </>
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
              <NttRootsPrimerSvg />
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
                  negacyclic pairing for <MathFormula tex="x^{256}+1" />), slashing lattice key-encapsulation latency to
                  microseconds.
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
            <>
              <p>
                How do you multiply two degree-100,000 polynomials quickly? Schoolbook multiplication takes{' '}
                <MathFormula tex="O(n^2)" /> steps. You probably know the Fast Fourier Transform (FFT) drops that to{' '}
                <MathFormula tex="O(n \log n)" /> by evaluating polynomials at evenly spaced points on the complex unit
                circle—but complex floats suffer rounding drift! The <strong>Number Theoretic Transform (NTT)</strong>{' '}
                replaces the complex circle with a cyclic finite field <MathFormula tex="\mathbb{F}_p^\times" /> so
                every single arithmetic step is 100% exact!
              </p>
              <p>
                Stare at the clock diagram on the left of the primer SVG. An <strong>n-th root of unity</strong>{' '}
                <MathFormula tex="\omega" /> (&quot;omega&quot;) is simply an element whose powers spin around a cycle
                of length <code>n</code> before returning to <code>1</code>. Over <MathFormula tex="\mathbb{F}_{17}" />,
                check <MathFormula tex="\omega = 4" />: <code>4⁰ = 1</code>, <code>4¹ = 4</code>,{' '}
                <code>4² = 16 ≡ -1</code>, <code>4³ ≡ -4 ≡ 13</code>, and <code>4⁴ ≡ 1</code>! Because the halfway
                point equals <code>-1</code>, opposite points on the clock square to the exact same value—allowing
                Cooley–Tukey butterflies to split the polynomial in half at every level. That is why we reorder inputs
                by <strong>bit-reversal</strong> (<code>[a₀, a₂, a₁, a₃]</code>): even powers sit together, odd powers
                sit together!
              </p>
              <p>
                When does a prime <code>p</code> give you an <code>n</code>-th root of unity? Whenever{' '}
                <MathFormula tex="n \mid (p - 1)" />! That directly explains the famous post-quantum primes in Fragment
                1: <code>q = 3329 = 13 · 2⁸ + 1</code> (Kyber/ML-KEM) was specifically picked so <code>q - 1</code> has
                a big power of 2. And to undo the transform (<strong>Inverse NTT</strong>), just run the same algorithm
                with <MathFormula tex="\omega^{-1} \bmod p" /> and multiply every entry by{' '}
                <MathFormula tex="n^{-1} \bmod p" />.
              </p>
              <p>
                Notice one neat bonus detail for lattice crypto: multiplying mod <MathFormula tex="x^n - 1" /> (cyclic)
                needs <MathFormula tex="n \mid (p - 1)" />, whereas multiplying mod <MathFormula tex="x^n + 1" />{' '}
                (negacyclic, used in Dilithium/ML-DSA) uses a <MathFormula tex="2n" />-th root so{' '}
                <MathFormula tex="\psi^n \equiv -1 \pmod p" />!
              </p>
            </>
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
              That divisibility check—&quot;does the highest power of 2 dividing <MathFormula tex="p - 1" /> cover my
              transform size?&quot;—is called the prime&apos;s <strong>2-adicity</strong>. Keep{' '}
              <MathFormula tex="p = 12289 = 3 \cdot 2^{12} + 1" /> in mind: it became famous in early lattice
              cryptography (NewHope) as one of the smallest primes supporting 1024- and 2048-point negacyclic NTTs!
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
                  or variable-latency hardware <code>DIV</code> instructions!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two functions can compute the exact same mathematical answer—yet one is completely safe in a cloud
                server and the other leaks your private encryption key! Compare the left (warning) card against the
                right (green) card. Even though Extended Euclid (EEA) is fast on average, it terminates after a{' '}
                <em>different</em> number of loop iterations depending on the secret value <code>a</code>, and it
                branches on secret bits. An attacker sharing the same CPU core (or simply measuring many TLS handshake
                latencies) can statistically reconstruct secret bits from tiny nanosecond timing shifts.
              </p>
              <p>
                The classic cache-timing trap is even sneakier: storing the precomputed AES S-box inverse in a
                256-byte array and indexing <code>SBOX[secret ^ key]</code> loads different L1 cache lines depending on
                the key. Daniel Bernstein famously recovered full 128-bit AES keys over a normal network strictly from
                those cache hits and misses!
              </p>
              <p>
                Now look at the green fix: <strong>Constant-Time Fermat Inversion</strong>. By Lagrange&apos;s Theorem,
                every nonzero element in <MathFormula tex="\mathbb{F}_q" /> satisfies{' '}
                <MathFormula tex="a^{q-1} = 1" />, so <MathFormula tex="a^{-1} = a^{q-2}" />. Compute{' '}
                <MathFormula tex="a^{q-2}" /> using a <em>fixed</em> chain of squarings and multiplications—every
                secret input runs the exact same instructions in the exact same order! Bonus gift: for{' '}
                <code>a = 0</code>, <MathFormula tex="0^{254} = 0" /> automatically matches the AES S-box convention{' '}
                <code>0 ↦ 0</code> without needing an <code>if (a == 0)</code> branch.
              </p>
              <p>
                And when 256-bit curves make Fermat slightly pricey (~265 multiplications), Fragment 1 points to modern
                cryptography&apos;s best-of-both-worlds trick: Bernstein–Yang <code>divsteps</code>, a fixed-step
                branchless GCD that runs even faster than Fermat. Fragment 2 lists the exact CI tools
                (<code>ctgrind</code>, <code>dudect</code>) teams use to catch accidental secret branches before code
                ships.
              </p>
            </>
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
              <FrobeniusAndTowerSvg />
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
                <Callout kind="pitfall" title="Do Not Confuse Subfield Exponents with Integer Divisors">
                  Just because <MathFormula tex="4 \mid 8" /> means <MathFormula tex="GF(2^4) \subset GF(2^8)" />, wait:
                  does <MathFormula tex="GF(2^3) \subset GF(2^8)" />? NO! Because <MathFormula tex="3 \nmid 8" />,{' '}
                  <MathFormula tex="GF(2^8)" /> contains NO copy of <MathFormula tex="GF(8)" />! Notice also that{' '}
                  <MathFormula tex="GF(2^3)" /> has subfield <MathFormula tex="GF(2)" /> only, whereas{' '}
                  <MathFormula tex="GF(2^4)" /> has <MathFormula tex="GF(2) \subset GF(4) \subset GF(16)" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The phrase <strong>Frobenius endomorphism</strong> sounds fancy, so translate it into plain English
                right away: it is just the function <MathFormula tex="\Phi(x) = x^p" /> (raising every element to the
                field&apos;s prime characteristic <code>p</code>), and <em>endomorphism</em> means a map from the field
                back to itself that preserves both <code>+</code> and <code>×</code>.
              </p>
              <p>
                In high-school algebra, writing <MathFormula tex="(a + b)^2 = a^2 + b^2" /> gets you marked wrong
                because you forgot the middle <code>2ab</code> term—hence the joke name{' '}
                <strong>&quot;Freshman&apos;s Dream.&quot;</strong> In <MathFormula tex="GF(2^k)" />, however,{' '}
                <code>2 ≡ 0</code>! The middle term literally vanishes, making{' '}
                <MathFormula tex="(a + b)^2 = a^2 + b^2" /> 100% exact! The exact same miracle happens for any prime{' '}
                <code>p</code> because every middle binomial coefficient <MathFormula tex="\binom{p}{i}" /> contains a
                factor of <code>p</code> that never cancels, so it equals <code>0 mod p</code>. That makes squaring in{' '}
                <MathFormula tex="GF(2^k)" /> practically free (Fragment 1): just spread each bit to even positions and
                XOR a fixed reduction pattern!
              </p>
              <p>
                Now look at the right side of the diagram: <strong>tower subfields</strong>. A smaller field{' '}
                <MathFormula tex="GF(2^d)" /> fits cleanly inside <MathFormula tex="GF(2^k)" /> if and only if{' '}
                <code>d</code> divides <code>k</code>. For AES&apos;s 8-bit field <MathFormula tex="GF(2^8)" />, the
                divisors <code>1, 2, 4, 8</code> form a neat nested tower: every 8-bit byte acts like a tiny degree-1
                polynomial over two 4-bit nibbles, each nibble splits over two 2-bit pairs, and each pair splits into
                bits! Hardware engineers exploit that tower to shrink an AES chip&apos;s S-box inverter by more than 5×
                in transistor count.
              </p>
              <p>
                And watch the classic exam trap in Fragment 2: even though <code>3 &lt; 8</code>,{' '}
                <MathFormula tex="GF(2^3)" /> does <em>not</em> sit inside <MathFormula tex="GF(2^8)" /> because{' '}
                <code>3</code> does not divide <code>8</code>!
              </p>
            </>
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
              Quick mental check you can always lean on: in <MathFormula tex="GF(2^k)" />, how many <em>nonzero</em>{' '}
              elements exist? <MathFormula tex="2^k - 1" /> (not <MathFormula tex="2^k" />!). Subtract one more to get
              the Fermat inversion exponent <MathFormula tex="2^k - 2" />—for example, <code>254</code> in{' '}
              <MathFormula tex="GF(2^8)" /> and <code>14</code> in <MathFormula tex="GF(2^4)" />.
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
                      alone (by the Schwartz–Zippel lemma, two distinct degree-<code>d</code> polynomials can agree on at
                      most <code>d</code> points, so a random check misses errors with probability{' '}
                      <MathFormula tex="d / |F| \approx 2^{-11}" />!). Provers keep huge VM witness tables in the fast
                      31-bit/64-bit <em>base field</em> and sample verifier challenges in a degree-4 or degree-2{' '}
                      <strong>extension field</strong>{' '}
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
                      <br />• <strong>Binius (Diamond &amp; Posen 2024):</strong> Stacks binary towers{' '}
                      <MathFormula tex="GF(2) \subset GF(2^2) \subset \dots \subset GF(2^{128})" /> (Cantor towers) so
                      1-bit VM flags need zero 32× padding waste!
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
            <>
              <p>
                Every single concept from this module comes alive inside 2024–2026 Zero-Knowledge (ZK) proof systems—the
                engines that let a tiny phone verify a massive server computation in milliseconds. Early ZK provers
                worked inside huge 256-bit prime fields tied to elliptic curves, which meant software spent most of its
                time juggling slow multi-word BigInt arithmetic. The four cards above show how modern provers
                co-designed finite fields specifically to fit native CPU registers!
              </p>
              <p>
                <strong>Goldilocks</strong> (<code>2⁶⁴ - 2³² + 1</code>) fits inside one 64-bit register, has a huge{' '}
                <MathFormula tex="2^{32}" /> NTT root subgroup, and reduces 128-bit products with just shifts and adds
                (read Fragment 2&apos;s <MathFormula tex="\varphi^2 \equiv \varphi - 1" /> shortcut—zero slow CPU{' '}
                <code>DIV</code> instructions!). <strong>BabyBear</strong> (<code>2³¹ - 2²⁷ + 1</code>) fits inside a
                single 32-bit lane, letting AVX2 pack 8 field elements per vector instruction while still offering{' '}
                <MathFormula tex="2^{27}" /> NTT roots.
              </p>
              <p>
                <strong>Mersenne-31</strong> (<code>2³¹ - 1</code>) is even faster to reduce—because{' '}
                <MathFormula tex="2^{31} \equiv 1" />, overflow wraps straight back to bit 0! Its only flaw is that{' '}
                <code>p - 1</code> is barely divisible by <code>2</code>, blocking standard NTTs. Circle STARKs
                brilliantly sidestep that by doing FFT-like halving on the unit circle{' '}
                <MathFormula tex="x^2 + y^2 \equiv 1" />, which has <MathFormula tex="p + 1 = 2^{31}" /> points!
              </p>
              <p>
                Finally, <strong>Binius</strong> throws out prime fields entirely and builds a nested binary tower{' '}
                <MathFormula tex="GF(2) \subset GF(2^2) \subset \dots \subset GF(2^{128})" />—just like the AES tower
                from Section 6.2.2! Single-bit flags in a CPU trace live natively as 1-bit field elements instead of
                being wasted inside 32-bit or 64-bit primes. Notice Fragment 1 explains why tiny base fields always
                pair with a degree-4 extension field for security checks: Schwartz–Zippel soundness requires a huge
                random challenge space!
              </p>
            </>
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
                    Multiplies each 4-byte state column over <MathFormula tex="GF(2^8)" /> by circulant matrix{' '}
                    <code>[02, 03, 01, 01]</code>—an <strong>MDS</strong> (Maximum Distance Separable) matrix with
                    branch number 5: flipping 1 input byte is guaranteed to change all 4 output bytes (1+4 = 5)! Inverse
                    uses <code>[0e, 0b, 0d, 09]</code> over the same field.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. ISA-L / Ceph / S3 RS(10, 4)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Reed–Solomon <code>(k=10, m=4)</code> evaluates data shards at distinct points in{' '}
                    <MathFormula tex="GF(2^8)" /> (supports <MathFormula tex="k+m \le 255" />!). Tolerates any 4 shard
                    failures at <strong>1.4× storage</strong> vs 3.0× for 3-way replication—saving 53% raw disk fleet
                    cost!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Staff Sizing Math &amp; CLI Diagnostics (ISA-L + perf)">
                  <strong>Throughput Budget:</strong> Suppose a storage node ingests 12 GB/s across Gen4 NVMe drives
                  using <code>RS(10, 4)</code>. Each stripe computes <MathFormula tex="m = 4" /> parity vectors across{' '}
                  <MathFormula tex="k = 10" /> data chunks. With Intel <code>ISA-L</code> (<code>ec_encode_data</code>{' '}
                  using AVX2 <code>PSHUFB</code> nibble tables at ~18 GB/s total matrix throughput or AVX-512{' '}
                  <code>GFNI</code> at ~45 GB/s), encoding 12 GB/s of incoming data consumes only ~1–2 cores! Verify with{' '}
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
            <>
              <p>
                Here are the three classic systems engines powered by finite fields in everyday data centers. Start with{' '}
                <strong>CRC-32C</strong> (left card): every packet header or NVMe block is treated as one gigantic
                polynomial over <MathFormula tex="\mathbb{F}_2" />, shifted left by 32 bits, and divided by the fixed
                Castagnoli generator polynomial <code>0x1EDC6F41</code>. The 32-bit remainder catches all 1-bit, 2-bit,
                odd-bit, and burst errors up to 32 bits—and silicon <code>CRC32</code> plus <code>PCLMULQDQ</code>{' '}
                folding keeps up effortlessly with 100 Gbps networking.
              </p>
              <p>
                In the middle card, <strong>AES MixColumns</strong> multiplies each 4-byte column of the AES state by a
                tiny circulant matrix over <MathFormula tex="GF(2^8)" />. Because it is <strong>MDS</strong> (Maximum
                Distance Separable—meaning a single byte change forces all 4 output bytes to change, giving branch
                number <code>1 + 4 = 5</code>), differences avalanche across the whole cipher block in just two rounds!
              </p>
              <p>
                On the right card, cloud object stores like S3 and Ceph use <strong>Reed–Solomon <code>RS(10, 4)</code></strong>{' '}
                over <MathFormula tex="GF(2^8)" /> to protect petabytes of data. Instead of storing 3 full copies (300%
                raw disk), you store 10 data shards plus 4 parity shards (140% raw disk) and can lose <em>any 4</em>{' '}
                drives without losing a single byte! Check Fragment 1&apos;s quick back-of-the-envelope capacity math:
                encoding 12 GB/s takes barely 1–2 CPU cores using AVX2 <code>PSHUFB</code> tables inside Intel{' '}
                <code>ISA-L</code>.
              </p>
              <p>
                Remember two production pitfalls: first, Fragment 2 explains why Cauchy matrices replace naive
                Vandermonde matrices when <code>m ≥ 3</code> (every square Cauchy submatrix is guaranteed invertible!).
                Second, never mistake CRC-32C for cryptography—because remainder mod <code>G(x)</code> is XOR-linear, an
                attacker can flip message bits and patch the CRC. Use CRC strictly for accidental hardware bit-rot, and{' '}
                <code>AES-GCM GHASH</code> or <code>ChaCha20-Poly1305</code> against active attackers.
              </p>
            </>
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
                Work through all four presets using <strong>Predict → Observe → Explain</strong>. Don&apos;t skip Step
                0: locking in a prediction before stepping forces your brain to test its mental model!
              </p>
              <ol>
                <li>
                  <strong>Tropical (min, +):</strong> Trace <MathFormula tex="(W \otimes W)[0, 2]" /> and verify why{' '}
                  <MathFormula tex="+\infty" /> is the additive identity (neutral for <code>min</code>) and{' '}
                  <MathFormula tex="0" /> is the multiplicative identity (neutral for <code>+</code>).
                </li>
                <li>
                  <strong>Lagrange &amp; Primitive Root:</strong> Contrast order-3 subgroup{' '}
                  <MathFormula tex="\langle 2 \rangle = \{1, 2, 4\}" /> + coset <MathFormula tex="\{3, 6, 5\}" /> against
                  primitive root <MathFormula tex="\langle 3 \rangle" /> in <MathFormula tex="(\mathbb{Z}/7\mathbb{Z})^\times" />.
                </li>
                <li>
                  <strong>GF(2⁸) AES Mul:</strong> Watch <code>0x57 ⊗ 0x83</code> reduce modulo <code>0x11b</code> to{' '}
                  <code>0xc1</code> via <code>xtime</code> shifts and carryless XOR.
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
              Congratulations on completing Module 6! You now command the full algebraic stack from sets, binary
              operations, Monoids, and Tropical shortest-path semirings through Lagrange’s Theorem, Galois fields{' '}
              <MathFormula tex="GF(p^k)" />, hardware carryless / SIMD acceleration, NTTs, and 2024–2026 ZK &amp;
              storage systems—ready for Graph Theory, Trees &amp; Matchings, Expander Graphs, and Asymptotic Bounds!
            </p>
          ),
        },
      ],
    },
  ],
};
