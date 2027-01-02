import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function NumberLineSvg() {
  const ticks = [
    { x: 90, label: '0', sub: 'zero', color: 'var(--text)' },
    { x: 130, label: '·', sub: '', color: 'var(--warn)' },
    { x: 155, label: '·', sub: '', color: 'var(--warn)' },
    { x: 180, label: '·', sub: '', color: 'var(--warn)' },
    { x: 205, label: 'minN', sub: '2^(1−bias)', color: 'var(--accent)' },
    { x: 245, label: '·', sub: '', color: 'var(--accent)' },
    { x: 285, label: '·', sub: '', color: 'var(--accent)' },
    { x: 325, label: '2·minN', sub: 'gap ×2', color: 'var(--ok)' },
    { x: 405, label: '·', sub: '', color: 'var(--ok)' },
    { x: 485, label: '4·minN', sub: 'gap ×4', color: 'var(--purple)' },
    { x: 645, label: '8·minN', sub: 'gap ×8', color: 'var(--danger)' },
  ];
  return (
    <svg
      viewBox="0 0 740 165"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Floating-point number line showing uniform subnormal spacing near zero and exponentially doubling spacing across normal octaves"
    >
      <rect x="90" y="34" width="115" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="147.5" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        Subnormals (gradual)
      </text>

      <rect x="210" y="34" width="112" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="266" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Octave 1 (gap Δ)
      </text>

      <rect x="327" y="34" width="154" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="404" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Octave 2 (gap 2Δ)
      </text>

      <rect x="486" y="34" width="156" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="564" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Octave 3 (gap 4Δ)
      </text>

      <line x1="60" y1="92" x2="695" y2="92" stroke="var(--border-strong)" strokeWidth="2.5" />
      {ticks.map((t, idx) => (
        <g key={idx}>
          <line x1={t.x} y1="80" x2={t.x} y2="104" stroke={t.color} strokeWidth={t.label === '·' ? 1.8 : 2.5} />
          {t.label !== '·' && (
            <text x={t.x} y="122" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill={t.color}>
              {t.label}
            </text>
          )}
          {t.sub && (
            <text x={t.x} y="138" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              {t.sub}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function FtzCliffSvg() {
  return (
    <svg
      viewBox="0 0 740 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Relative error spike caused by Flush-to-Zero compared to gradual underflow with subnormal numbers"
    >
      <rect x="45" y="18" width="650" height="132" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Axes */}
      <line x1="85" y1="132" x2="665" y2="132" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="85" y1="30" x2="85" y2="132" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="78" y="42" textAnchor="end" fontSize="10" fill="var(--text-faint)" fontFamily="var(--font-mono)">100%</text>
      <text x="78" y="88" textAnchor="end" fontSize="10" fill="var(--text-faint)" fontFamily="var(--font-mono)">50%</text>
      <text x="78" y="134" textAnchor="end" fontSize="10" fill="var(--text-faint)" fontFamily="var(--font-mono)">ε/2</text>

      {/* FTZ cliff line */}
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="3"
        points="90,40 365,40 365,127 650,127"
      />
      {/* Gradual underflow curve */}
      <path
        d="M 90,40 Q 170,118 365,127 L 650,127"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.8"
        strokeDasharray="6 3"
      />

      <line x1="365" y1="30" x2="365" y2="132" stroke="var(--accent)" strokeDasharray="4 4" strokeWidth="1.5" />
      <text x="365" y="148" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        minNormal = 2^(1−bias)
      </text>
      <text x="215" y="148" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Subnormal region (|x| &lt; minNormal)
      </text>
      <text x="520" y="148" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Normal region (|x| ≥ minNormal)
      </text>

      <rect x="440" y="34" width="235" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <line x1="454" y1="50" x2="476" y2="50" stroke="var(--danger)" strokeWidth="3" />
      <text x="484" y="54" fontSize="11" fill="var(--danger)" fontWeight="700">FTZ: instant 100% error cliff</text>
      <line x1="454" y1="70" x2="476" y2="70" stroke="var(--ok)" strokeWidth="2.8" strokeDasharray="5 3" />
      <text x="484" y="74" fontSize="11" fill="var(--ok)" fontWeight="700">Subnormals: smooth decay</text>
      <text x="370" y="176" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
        Note: without subnormals, (x − y == 0) does NOT imply (x == y)!
      </text>
    </svg>
  );
}

function BlockScaleDiagramSvg() {
  const elems = Array.from({ length: 8 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 740 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Block-scaled MXFP8 and two-level NVFP4 memory layout showing shared exponent per block"
    >
      {/* MXFP8 row */}
      <text x="20" y="26" fontSize="12" fontWeight="700" fill="var(--accent)">
        OCP MXFP8 (32 elements share one 8-bit E8M0 power-of-2 scale)
      </text>
      <rect x="20" y="38" width="108" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="74" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">Scale X</text>
      <text x="74" y="72" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">E8M0 = 2^(e−127)</text>
      {elems.map((i) => (
        <g key={`mx-${i}`}>
          <rect
            x={140 + i * 72}
            y="38"
            width="64"
            height="44"
            rx="5"
            fill="var(--accent-soft)"
            stroke="var(--accent-border)"
          />
          <text x={172 + i * 72} y="56" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
            p_{i}
          </text>
          <text x={172 + i * 72} y="72" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
            {i < 7 ? '8b E4M3' : '… ×32'}
          </text>
        </g>
      ))}
      <text x="20" y="99" fontSize="10" fill="var(--text-muted)">
        Amortized cost: 8.25 bits/element (8b mantissa/exp + 8b / 32 shared scale). Exact value = X · p_i.
      </text>

      {/* NVFP4 row */}
      <text x="20" y="128" fontSize="12" fontWeight="700" fill="var(--teal)">
        NVIDIA Blackwell NVFP4 (16 E2M1 elements + UE4M3 micro-scale + FP32 tensor scale)
      </text>
      <rect x="20" y="140" width="96" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="68" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Global s_t</text>
      <text x="68" y="174" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">FP32 / tensor</text>

      <rect x="124" y="140" width="102" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="175" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">Block s_b</text>
      <text x="175" y="174" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">UE4M3 / 16 el</text>

      {Array.from({ length: 7 }, (_, i) => i).map((i) => (
        <g key={`nv-${i}`}>
          <rect
            x={236 + i * 69}
            y="140"
            width="62"
            height="44"
            rx="5"
            fill="var(--ok-soft)"
            stroke="var(--ok-border)"
          />
          <text x={267 + i * 69} y="158" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
            q_{i}
          </text>
          <text x={267 + i * 69} y="174" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
            {i < 6 ? '4b E2M1' : '… ×16'}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const ieee754FormatsTopic: Topic = {
  id: 'ieee754-formats',
  number: '1.1',
  title: 'IEEE 754 Binary Arithmetic, Subnormals & Block-Scaled Formats',
  summary:
    'Sign/exponent/mantissa encoding, machine epsilon, subnormal gradual underflow vs. FTZ cliffs, rounding-to-nearest-even, and 2024–2026 OCP MXFP8 / Blackwell NVFP4 microscaling.',
  status: 'ready',
  sections: [
    {
      id: 'ieee-anatomy-subnormals',
      number: '1.1.1',
      title: 'Why Real Numbers Break Inside Silicon & Binary Format Anatomy',
      depth: 'concept',
      summary:
        'A finite bitstring cannot represent the uncountable real line. IEEE 754 chooses scientific notation in base 2 so relative precision stays nearly constant across dozens of orders of magnitude.',
      terms: ['IEEE 754', 'significand', 'mantissa', 'biased exponent', 'subnormal', 'FTZ', 'DAZ'],
      slides: [
        {
          id: 'num-1-1-1-primer',
          title: 'The Representation Dilemma: Real Line vs. Finite Bits',
          subtitle: 'Every floating-point number is a compromise between dynamic range and precision.',
          tag: 'Primer',
          takeaway: 'Floating-point trades uniform absolute spacing for roughly uniform relative precision across scales.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Puzzle</div>
                <p style={{ margin: 0, fontSize: '0.92rem' }}>
                  In Python, JavaScript, C, or Rust, typing <span className="mono">0.1 + 0.2 == 0.3</span> evaluates to{' '}
                  <strong>false</strong> (<span className="mono">0.30000000000000004</span>). Yet{' '}
                  <span className="mono">0.5 + 0.25 == 0.75</span> is exact. Why? Because computers represent numbers in{' '}
                  <strong>base 2</strong>, where <span className="mono">1/10</span> is an infinite repeating binary fraction.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Sign bit (s ∈ &#123;0, 1&#125;)</div>
                  <p style={{ margin: 0, fontSize: '0.86rem' }}>
                    One bit sets polarity: <span className="mono">(−1)^s</span>. Notice that IEEE 754 includes{' '}
                    <strong>signed zero</strong> (<span className="mono">+0.0</span> and <span className="mono">−0.0</span>), which compare equal but differ in <span className="mono">1/+0 = +∞</span> vs. <span className="mono">1/−0 = −∞</span>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Biased Exponent (E)</div>
                  <p style={{ margin: 0, fontSize: '0.86rem' }}>
                    An unsigned integer shifted by a constant <strong>bias</strong> (<span className="mono">2^(w−1) − 1</span>, e.g., 127 for FP32). Biasing lets hardware compare positive floats using ordinary integer comparison.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Mantissa / Fraction (M)</div>
                  <p style={{ margin: 0, fontSize: '0.86rem' }}>
                    The fractional bits after the binary point. For normal numbers, hardware assumes an <strong>implicit leading 1</strong> (<span className="mono">1.M</span>), giving 1 extra free bit of precision!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Special Encodings</div>
                  <p style={{ margin: 0, fontSize: '0.86rem' }}>
                    <span className="mono">E = 0</span> marks <strong>zero / subnormals</strong> (no leading 1).{' '}
                    <span className="mono">E = all 1s</span> marks <strong>±Infinity</strong> (<span className="mono">M = 0</span>) or <strong>NaN</strong> (<span className="mono">M ≠ 0</span>, "Not a Number").
                  </p>
                </div>
              </div>
              <MathFormula display tex={String.raw`x = (-1)^s \times \left(1 + \frac{M}{2^{p-1}}\right) \times 2^{\,E - \text{bias}} \quad \text{(normal numbers, } 1 \le E \le E_{\max}-1\text{)}`} />
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of floating-point as binary scientific notation packed into a fixed-width integer. Instead of
                writing <span className="mono">6.022 × 10²³</span>, silicon stores three fields: a sign bit{' '}
                <span className="mono">s</span>, a biased exponent <span className="mono">E</span>, and a fraction{' '}
                <span className="mono">M</span> of <span className="mono">p − 1</span> explicit bits (where{' '}
                <span className="mono">p</span> is total significand precision including the hidden bit).
              </p>
              <p>
                Notice why <span className="mono">0.1</span> fails to be exact: in binary,{' '}
                <span className="mono">0.1₁₀ = 0.0001100110011…₂</span> repeats forever, just like{' '}
                <span className="mono">1/3 = 0.3333…₁₀</span> repeats in decimal. Because <span className="mono">M</span> has
                only 53 bits in FP64 (or 24 bits in FP32), the infinite tail is rounded, introducing a tiny ~10⁻¹⁶ error
                before any arithmetic even happens.
              </p>
              <p>
                <strong>Key vocabulary to carry forward:</strong> an <em>octave</em> (binade) is a power-of-two interval{' '}
                <span className="mono">[2^e, 2^(e+1))</span>. Inside every octave, representable numbers are evenly spaced,
                and the spacing doubles each time you cross into the next octave.
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-1-1-numberline',
          title: 'The Floating-Point Number Line Is Non-Uniform',
          subtitle: 'Spacing is uniform within each power-of-2 octave and doubles with every exponent step.',
          tag: 'Diagram',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <NumberLineSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Equal Population Per Octave">
                  In FP32, there are exactly <strong>2²³ = 8,388,608</strong> distinct numbers between{' '}
                  <span className="mono">1.0</span> and <span className="mono">2.0</span> — and the exact same{' '}
                  <strong>8,388,608</strong> numbers between <span className="mono">10⁻³⁰</span> and{' '}
                  <span className="mono">2×10⁻³⁰</span>, and between <span className="mono">10³⁰</span> and{' '}
                  <span className="mono">2×10³⁰</span>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk left to right across the diagram. Near zero sits the <strong>subnormal zone</strong> (amber): here
                the exponent is pinned at its smallest value <span className="mono">1 − bias</span>, the hidden leading{' '}
                <span className="mono">1</span> disappears, and spacing stays completely constant all the way down to zero.
              </p>
              <p>
                Once we pass <span className="mono">minNormal = 2^(1−bias)</span>, each shaded block is one binary octave.
                Because the mantissa always has the same fixed count of explicit bits, every octave holds the exact same
                number of tick marks. That means doubling the interval width automatically doubles the gap between
                adjacent representable numbers.
              </p>
              <p>
                <strong>Practical consequence:</strong> in FP32, the gap between <span className="mono">16,777,216</span>{' '}
                (<span className="mono">2²⁴</span>) and the next float is <strong>2.0</strong> — odd integers can no longer
                be represented at all! That is why video games and GPS simulations suffer jitter far from the world origin.
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-1-1-worked',
          title: 'Worked Example by Hand: Encode −6.625 in IEEE 754 FP16',
          subtitle: 'Every conversion step done explicitly with zero hand-waving.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Hand-Encoding −6.625 into binary16 (1 sign, 5 exp bias=15, 10 mantissa)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Extract Sign Bit',
                  tex: String.raw`x = -6.625 < 0 \implies s = 1,\quad |x| = 6.625`,
                  note: 'Negative numbers always set s = 1. IEEE 754 uses sign-magnitude, NOT two’s complement.',
                },
                {
                  label: 'Step 2 — Convert Integer & Fraction to Binary',
                  tex: String.raw`6_{10} = 110_2,\quad 0.625_{10} = \frac{5}{8} = \frac{1}{2} + \frac{1}{8} = 0.101_2 \implies |x| = 110.101_2`,
                  note: 'Exact termination because 0.625 = 5 × 2⁻³ is a dyadic rational.',
                },
                {
                  label: 'Step 3 — Normalize to 1.xxxxx × 2^e',
                  tex: String.raw`110.101_2 = 1.10101_2 \times 2^{2} \implies e = 2`,
                  note: 'Shift the binary point left by 2 places until a single nonzero 1 sits to its left.',
                },
                {
                  label: 'Step 4 — Bias the Exponent & Pad Mantissa',
                  tex: String.raw`E = e + \text{bias} = 2 + 15 = 17_{10} = 10001_2,\quad M = 1010100000_2`,
                  note: 'Drop the implicit leading 1 and pad the fractional bits with zeros to fill 10 mantissa bits.',
                },
                {
                  label: 'Step 5 — Pack the 16-bit Word',
                  tex: String.raw`\text{bits} = \underbrace{1}_{s}\;\underbrace{10001}_{E}\;\underbrace{1010100000}_{M} = \text{0xC6A0}`,
                  note: 'Verify by decoding: (−1)^1 × (1 + 1/2 + 1/8 + 1/32) × 2^(17−15) = −1.65625 × 4 = −6.625 exactly.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Working a small FP16 encoding by hand makes the entire IEEE 754 bit layout click immediately. FP32 uses the
                exact same five steps, just with <span className="mono">bias = 127</span> and 23 mantissa bits instead of{' '}
                <span className="mono">bias = 15</span> and 10 mantissa bits.
              </p>
              <p>
                Double-check Step 5 in reverse: group the 16 bits into 4 hex nibbles:{' '}
                <span className="mono">1100 0110 1010 0000</span> = <span className="mono">0xC6A0</span>. Whenever you see
                a raw register dump in a debugger, reading the top exponent bits tells you the magnitude instantaneously.
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-1-1-subnormals',
          title: 'Subnormals, Gradual Underflow & the FTZ / DAZ Cliff',
          subtitle: 'Why flushing tiny numbers to zero silently destroys numerical invariants.',
          tag: 'Edge Cases',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FtzCliffSvg />
              <CheckQuestion
                prompt="With Flush-to-Zero (FTZ) enabled in FP32, suppose two distinct tiny positive numbers satisfy x = 1.5e-38 and y = 1.0e-38. What happens when code evaluates (x - y == 0.0)?"
                options={[
                  { id: 'a', label: 'It evaluates to false because x and y are both normal numbers.' },
                  { id: 'b', label: 'It evaluates to true because x − y = 0.5e-38 < minNormal (≈1.175e-38) and gets flushed to 0.' },
                  { id: 'c', label: 'Hardware traps with a SIGFPE divide-by-zero signal.' },
                  { id: 'd', label: 'It returns NaN because subnormal arithmetic is undefined.' },
                ]}
                correctId="b"
                explanation="Because 0.5e-38 falls below FP32 minNormal = 2^-126 ≈ 1.175e-38, FTZ turns the difference into exact 0.0 even though x != y. Gradual underflow (subnormals) preserves Sterbenz's fundamental guarantee that (x - y == 0) iff (x == y)."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Subnormal numbers (denormals)</strong> fill the gap between <span className="mono">0</span> and{' '}
                <span className="mono">minNormal</span> by dropping the implicit leading <span className="mono">1</span>:
                their value is <span className="mono">(−1)^s × (0.M) × 2^(1−bias)</span>. William Kahan fought fiercely to
                include them in IEEE 754 (1985) so that subtracting two distinct close floats can never falsely yield zero.
              </p>
              <p>
                Some older SIMD pipelines and audio DSPs set <strong>FTZ</strong> (Flush-to-Zero outputs) and{' '}
                <strong>DAZ</strong> (Denormals-Are-Zero inputs) in MXCSR to avoid microcode stalls when subnormals appear.
                In production audio/ML code, enabling FTZ/DAZ globally can silently break convergence checks written as{' '}
                <span className="mono">if (b - a == 0) break;</span> or cause sudden 100% relative error spikes in small
                gradients! Note that modern Intel/AMD/ARM cores handle most subnormals at full speed in silicon.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'ieee-epsilon-ulp-rounding',
      number: '1.1.2',
      title: 'Machine Epsilon, ULP Error & Rounding Modes',
      depth: 'mechanism',
      summary:
        'Precisely define machine epsilon vs. unit roundoff, inspect every production float format bit-by-bit, and compare round-to-nearest-even against directed rounding.',
      terms: ['machine epsilon', 'unit roundoff', 'ULP', 'RTNE', 'BF16', 'FP16', 'FP8'],
      slides: [
        {
          id: 'num-1-1-2-eps',
          title: 'Machine Epsilon, Unit Roundoff & ULP Spacing',
          subtitle: 'Two closely related constants that differ by a factor of 2 — mixing them up causes subtle bound bugs.',
          tag: 'Definitions',
          visual: (
            <Derivation
              title="Deriving Machine Epsilon ε_mach, Unit Roundoff u, and ULP(x)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Machine Epsilon ε_mach (spacing at 1.0)',
                  tex: String.raw`\varepsilon_{\text{mach}} = 2^{-(p-1)} = \text{nextafter}(1.0, +\infty) - 1.0`,
                  note: 'Here p is total significand precision including the hidden bit (FP32: p=24 → 2⁻²³ ≈ 1.19e-7; FP64: p=53 → 2⁻⁵² ≈ 2.22e-16).',
                },
                {
                  label: 'Unit Roundoff u (worst-case relative rounding error)',
                  tex: String.raw`u = \frac{1}{2}\varepsilon_{\text{mach}} = 2^{-p} \implies \left|\frac{\operatorname{fl}(x) - x}{x}\right| \le u`,
                  note: 'Under round-to-nearest-even, any real number in normal range sits at most HALF an ULP away from its nearest float.',
                },
                {
                  label: 'Unit in the Last Place ULP(x)',
                  tex: String.raw`\operatorname{ULP}(x) = 2^{\lfloor \log_2 |x| \rfloor - (p-1)} = \varepsilon_{\text{mach}} \cdot 2^{\lfloor \log_2 |x| \rfloor}`,
                  note: 'ULP scales proportionally with the magnitude |x|. Around x = 1024 = 2¹⁰, ULP is 1024× larger than around x = 1.0.',
                },
                {
                  label: 'Standard IEEE 754 Model of Arithmetic',
                  tex: String.raw`\operatorname{fl}(a \circ b) = (a \circ b)(1 + \delta), \quad |\delta| \le u, \quad \circ \in \{+, -, \times, /\}`,
                  note: 'Correctly rounded hardware guarantees every single basic op is accurate to within 0.5 ULP (at most u relative error).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Every numerical engineer needs both <span className="mono">ε_mach</span> and{' '}
                <span className="mono">u</span> memorized — and needs to keep them straight.{' '}
                <strong>Machine epsilon</strong> (<span className="mono">ε_mach</span>) is the gap from{' '}
                <span className="mono">1.0</span> to the very next representable float (<span className="mono">FLT_EPSILON</span>{' '}
                in C, <span className="mono">np.finfo(float).eps</span> in NumPy).
              </p>
              <p>
                <strong>Unit roundoff</strong> (<span className="mono">u = ε_mach / 2</span>) is the maximum relative error of
                rounding to the <em>nearest</em> float. Almost every stability theorem in Higham’s classic textbook uses{' '}
                <span className="mono">u</span> rather than <span className="mono">ε_mach</span> because rounding lands at
                most half a grid step away.
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-1-2-rtne',
          title: 'Rounding Modes: Why Round-to-Nearest-Even (RTNE) Wins',
          subtitle: 'Halfway ties break toward the even last bit to eliminate systematic statistical drift.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Always Round Half Up (Biased!)</div>
                  <p style={{ margin: 0, fontSize: '0.86rem' }}>
                    <span className="mono">2.5 → 3</span>, <span className="mono">3.5 → 4</span>,{' '}
                    <span className="mono">4.5 → 5</span>, <span className="mono">5.5 → 6</span>.
                    <br />
                    Average of rounded values = <strong>4.5</strong> vs. true average <strong>4.0</strong> (+0.5 drift per tie!).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>IEEE Default: Round-to-Nearest-Even</div>
                  <p style={{ margin: 0, fontSize: '0.86rem' }}>
                    <span className="mono">2.5 → 2</span>, <span className="mono">3.5 → 4</span>,{' '}
                    <span className="mono">4.5 → 4</span>, <span className="mono">5.5 → 6</span>.
                    <br />
                    Average of rounded values = <strong>4.0</strong> vs. true average <strong>4.0</strong> (zero tie bias!).
                  </p>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">All 4 IEEE 754 Directed &amp; Nearest Rounding Modes</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-strong)' }}>
                      <th style={{ padding: '0.35rem 0.5rem' }}>Mode</th>
                      <th style={{ padding: '0.35rem 0.5rem' }}>Tie / Rule</th>
                      <th style={{ padding: '0.35rem 0.5rem' }}>Primary Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.35rem 0.5rem' }} className="mono">FE_TONEAREST (RTNE)</td>
                      <td style={{ padding: '0.35rem 0.5rem' }}>Nearest; ties to LSB=0 (even)</td>
                      <td style={{ padding: '0.35rem 0.5rem' }}>Default everywhere; unbiased ties &amp; preserves x+0=x</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.35rem 0.5rem' }} className="mono">FE_TOWARDZERO (RTZ)</td>
                      <td style={{ padding: '0.35rem 0.5rem' }}>Truncate magnitude toward 0</td>
                      <td style={{ padding: '0.35rem 0.5rem' }}>C integer casts (<span className="mono">(int)x</span>)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.35rem 0.5rem' }} className="mono">FE_UPWARD (+∞)</td>
                      <td style={{ padding: '0.35rem 0.5rem' }}>Smallest float ≥ exact value</td>
                      <td style={{ padding: '0.35rem 0.5rem' }}>Interval arithmetic upper bound</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.35rem 0.5rem' }} className="mono">FE_DOWNWARD (−∞)</td>
                      <td style={{ padding: '0.35rem 0.5rem' }}>Largest float ≤ exact value</td>
                      <td style={{ padding: '0.35rem 0.5rem' }}>Interval arithmetic lower bound</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Under <strong>RTNE (Round-to-Nearest, Ties-to-Even)</strong>, halfway cases pick whichever neighbor ends in
                a <span className="mono">0</span> bit (even). Notice that this also keeps the sum of symmetric rounding
                errors centered around zero during long financial, scientific, or gradient accumulations.
              </p>
              <p>
                Directed modes (<span className="mono">FE_UPWARD</span> and <span className="mono">FE_DOWNWARD</span>) are
                the bedrock of <strong>interval arithmetic</strong>: compute every step twice—once rounding down for the
                lower bound and once rounding up for the upper bound—to obtain a mathematically rigorous enclosure of the
                true real result.
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-1-2-bitfield',
          title: 'Bit-Layout Anatomy: FP64 vs. FP32 vs. BF16 vs. FP16 vs. FP8',
          subtitle: 'Click any bit segment to see how modern ML formats trade exponent range against mantissa precision.',
          tag: 'Interactive Inspector',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BitField
                title="IEEE 754 FP32 (binary32) — Standard CPU / Graphics Precision"
                wordWidthLabel="32-bit word · bias 127 · max ≈ 3.4e38 · u ≈ 5.96e-8"
                segments={[
                  { id: 's', bits: '31', name: 'Sign', widthWeight: 1, tone: 'danger', description: 'Sign bit: 0 = positive, 1 = negative.' },
                  { id: 'e', bits: '30:23', name: 'Exponent (8b)', widthWeight: 4, tone: 'accent', description: 'Biased exponent (bias 127). Range: 2^-126 to 2^+127 normal.' },
                  { id: 'm', bits: '22:0', name: 'Mantissa (23b)', widthWeight: 8, tone: 'ok', description: '23 explicit bits + 1 implicit = 24 bits precision (~7.2 decimal digits).' },
                ]}
              />
              <BitField
                title="BF16 (Brain Float16) — Default LLM Training Format"
                wordWidthLabel="16-bit word · bias 127 · max ≈ 3.4e38 · u ≈ 3.91e-3"
                segments={[
                  { id: 'bs', bits: '15', name: 'Sign', widthWeight: 1, tone: 'danger', description: 'Identical top bit to FP32.' },
                  { id: 'be', bits: '14:7', name: 'Exponent (8b)', widthWeight: 5, tone: 'accent', description: 'Exact same 8-bit exponent as FP32! Avoids loss scaling because gradients rarely overflow.' },
                  { id: 'bm', bits: '6:0', name: 'Mantissa (7b)', widthWeight: 4, tone: 'ok', description: 'Only ~2.4 decimal digits. Cast FP32 → BF16 is just rounding off the lower 16 bits.' },
                ]}
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Compare FP16 (1–5–10) with <strong>BF16</strong> (1–8–7). Both occupy exactly 16 bits, yet they make
                opposite bets:
              </p>
              <ul>
                <li>
                  <strong>FP16</strong> spends 10 bits on the mantissa (~3.3 digits) and only 5 on the exponent (max value{' '}
                  <span className="mono">65,504</span>). Small gradients underflow below <span className="mono">6e-8</span>,
                  forcing engineers to implement dynamic loss scaling.
                </li>
                <li>
                  <strong>BF16</strong> copies FP32’s full 8-bit exponent (max value <span className="mono">3.4e38</span>),
                  eliminating overflow/underflow headaches in deep learning training at the cost of coarser precision (~2.4
                  digits).
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'num-1-1-2-chart',
          title: 'Comparing Precision Bits Across Numerical Formats',
          subtitle: 'Every bit removed from the mantissa doubles unit roundoff u and cuts ~0.3 decimal digits.',
          tag: 'Comparison',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Effective Significand Precision (Decimal Digits ≈ p · log₁₀ 2)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'FP64 (binary64)', sublabel: '1s · 11e · 52m · u = 1.1e-16', value: 15.95, displayValue: '15.95 digits', tone: 'ok' },
                  { label: 'FP32 (binary32)', sublabel: '1s · 8e · 23m · u = 6.0e-8', value: 7.22, displayValue: '7.22 digits', tone: 'accent' },
                  { label: 'FP16 (binary16)', sublabel: '1s · 5e · 10m · max 65,504', value: 3.31, displayValue: '3.31 digits', tone: 'teal' },
                  { label: 'BF16', sublabel: '1s · 8e · 7m · max 3.4e38', value: 2.41, displayValue: '2.41 digits', tone: 'purple' },
                  { label: 'FP8 E4M3fn', sublabel: '1s · 4e · 3m · max 448', value: 1.20, displayValue: '1.20 digits', tone: 'warn' },
                  { label: 'FP8 E5M2', sublabel: '1s · 5e · 2m · max 57,344', value: 0.90, displayValue: '0.90 digits', tone: 'danger' },
                  { label: 'FP4 E2M1', sublabel: '1s · 2e · 1m · max 6.0', value: 0.60, displayValue: '0.60 digits', tone: 'danger' },
                ]}
              />
              <CheckQuestion
                prompt="Why did Google Brain design BF16 with 8 exponent bits and 7 mantissa bits rather than 5 exponent bits and 10 mantissa bits like IEEE FP16?"
                options={[
                  { id: 'a', label: 'To make BF16 exact for decimal 0.1 without rounding error.' },
                  { id: 'b', label: 'To match FP64 precision inside a 16-bit register.' },
                  { id: 'c', label: 'To preserve FP32’s huge dynamic range (~10^±38), preventing gradient overflow/underflow without loss scaling.' },
                  { id: 'd', label: 'Because 7-bit mantissas eliminate catastrophic cancellation.' },
                ]}
                correctId="c"
                explanation="Deep neural networks are far more sensitive to exponent overflow/underflow (causing NaN or dead zero gradients) than to coarse ~2.4-digit mantissa precision. Matching FP32's 8-bit exponent makes BF16 a drop-in replacement for FP32 tensors with minimal hardware cost."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Stare at the bottom two bars of the chart: <strong>FP8 E4M3fn</strong> holds less than 1.2 decimal digits,
                and <strong>FP4 E2M1</strong> holds only <strong>16 distinct bit patterns</strong> (magnitudes{' '}
                <span className="mono">&#123;0, 0.5, 1, 1.5, 2, 3, 4, 6&#125;</span> with a sign bit!).
              </p>
              <p>
                How can modern LLMs train and serve accurately with only 16 values per element? The answer is{' '}
                <strong>block scaling (microscaling)</strong> — our next section!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'ocp-mxfp8-nvfp4',
      number: '1.1.3',
      title: '2024–2026 OCP MXFP8 & Blackwell NVFP4 Block-Scaled Formats',
      depth: 'sota',
      summary:
        'Amortize exponent range across small vectors of elements using shared micro-scales so 8-bit and 4-bit Tensor Cores preserve local dynamic range.',
      terms: ['OCP MX', 'MXFP8', 'E8M0', 'NVFP4', 'E2M1', 'UE4M3', 'microscaling'],
      slides: [
        {
          id: 'num-1-1-3-diagram',
          title: 'Microscaling: Share One Exponent Across a Small Tile',
          subtitle: 'Every element in a 16- or 32-value block uses the same local scale, reclaiming mantissa bits.',
          tag: 'SOTA 2024–2026',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BlockScaleDiagramSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">OCP MX v1.0 (AMD, ARM, Intel, Meta, MSFT, NVIDIA)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    Standardizes <strong>block size k = 32</strong> with an unsigned 8-bit pure power-of-two scale{' '}
                    <strong>E8M0</strong> (<span className="mono">2^(E−127)</span>, zero rounding error when scaling). Supports{' '}
                    <span className="mono">MXFP8</span> (E4M3/E5M2), <span className="mono">MXFP6</span>, and{' '}
                    <span className="mono">MXFP4</span> (E2M1).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">NVIDIA Blackwell NVFP4 (2025)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    Shrinks block size to <strong>k = 16</strong> and upgrades the block scale to <strong>UE4M3</strong>{' '}
                    (fractional unsigned FP8!), paired with a second-level <strong>FP32 per-tensor scale</strong>. Tighter
                    blocks reduce outlier squashing inside activation tensors.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                In a single unscaled FP4 tensor, one outlier activation of <span className="mono">600.0</span> forces the
                entire tensor to scale down by 100×, crushing normal weights like <span className="mono">0.4</span> straight
                to zero.
              </p>
              <p>
                <strong>Block scaling (microscaling)</strong> solves this structurally: partition a vector along the dot
                product dimension into chunks of 32 elements (OCP <strong>MXFP8 / MXFP4</strong>) or 16 elements (Blackwell{' '}
                <strong>NVFP4</strong>). Inside each chunk, store one shared scale factor right beside the packed low-bit
                elements. An outlier now only affects its 15 or 31 immediate neighbors instead of millions of parameters!
              </p>
              <p>
                Why did OCP choose <strong>E8M0</strong>? Because multiplying by a pure power of two simply adds to the
                exponent with zero mantissa rounding and minimal hardware area inside systolic/tensor arrays. Why did
                Blackwell add fractional bits to the scale (<strong>UE4M3</strong>)? Because in 4-bit E2M1, power-of-2-only
                scaling wastes up to half the dynamic range when the block max sits just above a power of two (e.g., 6.1).
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-1-3-worked',
          title: 'Worked Example: Quantizing a Vector Block into MXFP8 (E4M3)',
          subtitle: 'Hand-computing the shared E8M0 scale and per-element FP8 codes.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Quantizing 4-element excerpt v = [12.5, −3.0, 0.25, 0.004] with MXFP8 E4M3 (max_norm = 448)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Find Block Maximum Magnitude',
                  tex: String.raw`v_{\max} = \max_i |v_i| = 12.5 \implies \lfloor \log_2(12.5) \rfloor = 3`,
                  note: 'All elements in the 32-element block are scanned to determine the block exponent.',
                },
                {
                  label: 'Step 2 — Choose Shared E8M0 Exponent Scale X',
                  tex: String.raw`\text{emax}_{\text{E4M3}} = 8,\quad e_X = 3 - 8 = -5 \implies X = 2^{-5} = \tfrac{1}{32} = 0.03125`,
                  note: 'Stored as biased byte E8M0 = -5 + 127 = 122. Divides block max to sit right inside E4M3’s top normal octave [256, 448].',
                },
                {
                  label: 'Step 3 — Scale & Round Each Element to FP8 E4M3',
                  tex: String.raw`\frac{v}{X} = [400,\; -96,\; 8,\; 0.128] \;\xrightarrow{\text{E4M3}}\; [384,\; -96,\; 8,\; 0.125]`,
                  note: '400 lies between 384 (2⁸×1.5) and 416 (2⁸×1.625); RTNE snaps to 384. Notice 0.004 becomes 0.125×2⁻⁵ = 0.00390625 (only 2.3% error!).',
                },
                {
                  label: 'Step 4 — Check Effective Quantized Result',
                  tex: String.raw`\hat{v} = X \cdot q = [12.0,\; -3.0,\; 0.25,\; 0.00390625]`,
                  note: 'Even across a 3,125× range inside the same block, the smallest value 0.004 survives accurately because it uses E4M3’s own exponent!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Trace Step 3 closely! In ordinary 8-bit integer quantization (<span className="mono">INT8</span>), the
                smallest entry <span className="mono">0.004</span> divided by <span className="mono">12.5 / 127 ≈ 0.098</span>{' '}
                would round straight to <strong>zero</strong> (100% loss).
              </p>
              <p>
                In <strong>MXFP8</strong>, each element retains its own 4-bit mini-exponent, so <span className="mono">0.128</span>{' '}
                is cleanly stored with only 2.3% error while <span className="mono">12.5</span> still fits without overflow.
                During dot-product accumulation on Tensor Cores, partial sums are still accumulated in high precision (FP32)
                before casting outputs back.
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-1-3-triage',
          title: 'Production Triage: Low-Precision Overflow, Underflow & Outlier Traps',
          subtitle: 'Checklist when migrating BF16 kernels to FP8, MXFP8, or NVFP4.',
          tag: 'Production Triage',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="pitfall" title="Silent Saturation in E4M3fn (No Infinity!)">
                Unlike IEEE FP16/BF16, OCP <span className="mono">E4M3fn</span> has <strong>no Infinity</strong> and only
                one NaN code (<span className="mono">S·1111·111</span>). Overflowing above <span className="mono">448</span>{' '}
                silently saturates or produces NaN depending on hardware mode — always compute block scales in FP32 and
                guard against all-zero blocks (<span className="mono">amax == 0</span>) to avoid <span className="mono">0/0 = NaN</span>.
              </Callout>
              <CheckQuestion
                prompt="Why does NVIDIA Blackwell NVFP4 use a smaller block size (16 elements) and a fractional UE4M3 block scale instead of OCP MXFP4's 32-element power-of-2 E8M0 scale?"
                options={[
                  { id: 'a', label: 'Power-of-2 scales waste up to ~2× dynamic range, and 16-element blocks isolate outliers better when each value only has 4 bits (16 codes).' },
                  { id: 'b', label: 'UE4M3 requires fewer bits per scale than E8M0.' },
                  { id: 'c', label: 'E8M0 cannot represent negative block scales.' },
                  { id: 'd', label: 'Blackwell Tensor Cores cannot accumulate FP32 partial sums.' },
                ]}
                correctId="a"
                explanation="With only 16 representable codes in E2M1, wasting a factor of nearly 2 from pure power-of-2 rounding severely degrades quantization SNR. Adding 3 mantissa bits (UE4M3) plus shrinking the block from 32 to 16 limits outlier blast radius and boosts model accuracy."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Staff-level debugging rule:</strong> whenever low-precision training suddenly diverges with NaNs,
                inspect three things in order: (1) outlier channels in activations/weights exceeding the block scale
                capacity (solved by Hadamard rotation or finer block scaling), (2) zero-valued blocks causing{' '}
                <span className="mono">0/0</span> scale division, and (3) FP32 accumulator flushing or missing delayed
                scaling updates in LayerNorm/Softmax tails.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
