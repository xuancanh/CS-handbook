import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function ContinuousBinningSvg() {
  // Smooth Gaussian-like bell curve and Riemann bins of width Delta
  const pts: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const u = -2.4 + (i / 48) * 4.8;
    const fx = Math.exp(-0.5 * u * u) / Math.sqrt(2 * Math.PI);
    const x = 66 + ((u + 2.4) / 4.8) * 316;
    const y = 172 - fx * 260;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const binWidths = [
    { label: 'Δ = 1.0', dx: 66, count: 4, bits: 'H(X^Δ) = 1.98 b', tone: 'var(--accent)' },
    { label: 'Δ = 0.25', dx: 16, count: 16, bits: 'H(X^Δ) = 3.98 b', tone: 'var(--teal)' },
    { label: 'Δ = 0.01', dx: 6, count: 24, bits: 'H(X^Δ) → +∞', tone: 'var(--danger)' },
  ];

  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Riemann discretization of a continuous Probability Density Function into bins of width Delta showing discrete entropy diverging as minus log2 Delta while differential entropy remains finite"
    >
      {/* Left Panel: Riemann Bins under PDF */}
      <rect x="12" y="10" width="398" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Discretizing a Continuous PDF f(x) into Width-Δ Bins
      </text>
      <text x="28" y="48" fontSize="9.6" fill="var(--text-muted)">
        Bin probability pᵢ ≈ f(xᵢ)·Δ shrinks linearly as bin width Δ → 0
      </text>

      {/* Baseline */}
      <line x1="48" y1="172" x2="394" y2="172" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Riemann rectangles */}
      {[-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((u) => {
        const fx = Math.exp(-0.5 * u * u) / Math.sqrt(2 * Math.PI);
        const cx = 66 + ((u + 2.4) / 4.8) * 316;
        const w = 36;
        const h = fx * 260;
        return (
          <rect
            key={u}
            x={cx - w / 2}
            y={172 - h}
            width={w}
            height={h}
            fill="var(--accent-soft)"
            stroke="var(--accent-border)"
            strokeWidth="1.2"
          />
        );
      })}

      {/* Continuous PDF curve */}
      <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={pts.join(' ')} />

      {/* Highlight one bin */}
      <rect x="224" y="138" width="154" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.3" />
      <text x="301" y="151" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        pᵢ ≈ f(xᵢ)·Δ
      </text>
      <text x="301" y="163" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        −log₂ pᵢ ≈ −log₂ f − log₂ Δ
      </text>

      <text x="211" y="191" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x-axis partitioned into intervals of width Δ
      </text>

      {/* Right Panel: Divergence vs Offset */}
      <rect x="424" y="10" width="384" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="440" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Why Discrete Bits Explode as Δ → 0
      </text>
      <text x="440" y="48" fontSize="9.6" fill="var(--text-muted)">
        H(X^Δ) ≈ h(X) − log₂ Δ: infinite precision needs ∞ bits
      </text>

      {binWidths.map((row, idx) => {
        const y = 64 + idx * 42;
        return (
          <g key={row.label}>
            <rect x="440" y={y} width="352" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="454" y={y + 21} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={row.tone}>
              {row.label}
            </text>
            <text x="540" y={y + 21} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {row.bits}
            </text>
            <text x="778" y={y + 21} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {idx < 2 ? 'finite grid' : 'diverges!'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function DifferentialTrapsSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Uniform distributions showing positive, zero, and negative differential entropy values and unit-rescaling shift"
    >
      {/* Left: Negative Differential Entropy */}
      <rect x="12" y="10" width="404" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Trap 1: Differential Entropy h(X) Can Be Negative!
      </text>
      <text x="28" y="48" fontSize="9.4" fill="var(--text-muted)">
        Uniform[0, a] integrates to 1, so narrow support forces f(x) = 1/a &gt; 1
      </text>

      <line x1="48" y1="164" x2="392" y2="164" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* U[0, 2] -> f=0.5, h=+1 bit */}
      <rect x="58" y="142" width="160" height="22" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="142" y="136" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        U[0, 2]: f = 0.5 → h = +1.0 bit
      </text>

      {/* U[0, 1] -> f=1, h=0 bit */}
      <rect x="58" y="120" width="80" height="44" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="146" y="114" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        U[0, 1]: f = 1 → h = 0.0 bits
      </text>

      {/* U[0, 0.25] -> f=4, h=-2 bits */}
      <rect x="58" y="64" width="20" height="100" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="86" y="80" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        U[0, 0.25]: f = 4 &gt; 1
      </text>
      <text x="86" y="95" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        h = log₂(0.25) = −2.0 bits!
      </text>

      <text x="214" y="183" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Discrete H(X) ≥ 0 always; continuous h(X) ∈ (−∞, +∞)
      </text>

      {/* Right: Scale Dependence vs Mutual Information */}
      <rect x="430" y="10" width="378" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="446" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Trap 2: h(aX) Shifts by log₂|a|, While I(X; Y) Cancels It
      </text>

      <rect x="446" y="50" width="346" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="460" y="70" fontSize="10" fontWeight="700" fill="var(--warn)">
        Unit Rescaling (Meters → Millimeters, a = 1000)
      </text>
      <text x="460" y="88" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        h(1000·X) = h(X) + log₂(1000) = h(X) + 9.966 bits
      </text>
      <text x="460" y="102" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Jacobian f_Y(y) = (1/|a|) f_X(y/a) shifts density height!
      </text>

      <rect x="446" y="120" width="346" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="460" y="140" fontSize="10" fontWeight="700" fill="var(--ok)">
        Dimensionless Rescue: I(X; Y) = h(X) − h(X | Y)
      </text>
      <text x="460" y="158" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        I(aX; bY) = [h(X)+log₂|a|] − [h(X|Y)+log₂|a|] = I(X; Y)
      </text>
      <text x="460" y="172" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Additive offsets (−log₂ Δ and +log₂|a|) cancel identically!
      </text>
    </svg>
  );
}

function AwgnChannelProofSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Continuous Additive White Gaussian Noise channel diagram and mutual information upper bound via Gaussian maximum differential entropy"
    >
      <defs>
        <marker id="awgn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Continuous Proof of the Additive White Gaussian Noise (AWGN) Channel Capacity
      </text>

      {/* Input X */}
      <rect x="30" y="54" width="166" height="60" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="113" y="76" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Input Signal X
      </text>
      <text x="113" y="96" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Power E[X²] ≤ P
      </text>

      <line x1="196" y1="84" x2="262" y2="84" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#awgn-arr)" />

      {/* Summer node */}
      <circle cx="288" cy="84" r="20" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="288" y="89" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text)">+</text>

      {/* Noise Z */}
      <rect x="206" y="130" width="164" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="288" y="150" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Noise Z ~ N(0, N)
      </text>
      <text x="288" y="167" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        h(Z) = ½ log₂(2πeN)
      </text>
      <line x1="288" y1="130" x2="288" y2="108" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#awgn-arr)" />

      <line x1="308" y1="84" x2="386" y2="84" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#awgn-arr)" />

      {/* Output Y */}
      <rect x="394" y="48" width="396" height="128" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="70" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Output Y = X + Z  ⇒  Var(Y) = E[X²] + N ≤ P + N
      </text>
      <text x="410" y="92" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        I(X; Y) = h(Y) − h(Y | X) = h(Y) − h(Z)
      </text>
      <text x="410" y="114" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        ≤ ½ log₂(2πe(P + N)) − ½ log₂(2πeN)
      </text>
      <text x="410" y="138" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        = ½ log₂(1 + P / N)  bits / channel use
      </text>
      <text x="410" y="160" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Equality achieved iff X ~ N(0, P) (making Y ~ N(0, P + N))!
      </text>
    </svg>
  );
}

const PYTHON_DIFF_ENTROPY_CODE = `import math
import numpy as np

def riemann_binned_entropy(samples: np.ndarray, delta: float) -> tuple[float, float]:
    """Compare discrete binned H(X^Delta) against h(X) = H(X^Delta) + log2(Delta)."""
    lo, hi = samples.min(), samples.max()
    bins = np.arange(lo, hi + delta, delta)
    counts, _ = np.histogram(samples, bins=bins)
    probs = counts[counts > 0] / len(samples)
    h_discrete = -np.sum(probs * np.log2(probs))
    h_diff_est = h_discrete + math.log2(delta)
    return float(h_discrete), float(h_diff_est)

# 1. Standard Gaussian N(0, 1): exact h(X) = 0.5 * log2(2*pi*e) = 2.0471 bits
rng = np.random.default_rng(7)
x_meters = rng.normal(0.0, 1.0, size=200_000)
for d in (0.5, 0.1, 0.02):
    h_disc, h_diff = riemann_binned_entropy(x_meters, d)
    print(f"delta={d:4.2f} -> H_disc={h_disc:6.3f} b, H_disc+log2(d)={h_diff:6.3f} b")

# 2. Unit rescaling trap: Y = 100 * X (meters -> cm) shifts h by +log2(100) = +6.644 b
y_cm = 100.0 * x_meters
_, h_y = riemann_binned_entropy(y_cm, delta=2.0)
print(f"h(100*X) = {h_y:.3f} b  (exact shift: {0.5*math.log2(2*math.pi*math.e) + math.log2(100):.3f} b)")

# 3. AWGN channel: Z ~ N(0, 0.25) -> SNR = 1.0 / 0.25 = 4 -> C = 0.5*log2(5) = 1.161 b
snr = 1.0 / 0.25
c_awgn = 0.5 * math.log2(1.0 + snr)
print(f"AWGN capacity = {c_awgn:.3f} bits/use (identical in meters or centimeters!)")`;

export const differentialEntropyAndAwgnTopic: Topic = {
  id: 'differential-entropy-and-awgn',
  number: '5.1',
  title: 'Differential Entropy & Continuous Gaussian Channels',
  summary:
    'Extending Shannon entropy from discrete PMFs to continuous PDFs: differential entropy traps (negative values and unit-scale shifts), the KL-based proof that Gaussians maximize entropy for fixed variance, and the continuous AWGN capacity derivation.',
  status: 'ready',
  sections: [
    {
      id: 'differential-entropy-foundations',
      number: '5.1.1',
      title: 'From Discrete PMFs to Differential Entropy & Its Traps',
      depth: 'concept',
      summary:
        'Riemann quantization of continuous Probability Density Functions (PDFs) into width-Δ bins, why discrete entropy diverges as −log₂ Δ while Differential Entropy h(X) extracts the finite offset, why h(X) can be negative and fails scale invariance, and why Mutual Information I(X; Y) remains strictly invariant.',
      prerequisites: ['Chapter 2 (infotheory-01-entropy: Shannon Entropy, KL Divergence & Mutual Information)'],
      terms: [
        'Probability Mass Function (PMF)',
        'Probability Density Function (PDF)',
        'Differential Entropy',
        'Mutual Information',
      ],
      slides: [
        {
          id: 'discrete-pmf-to-continuous-pdf',
          title: 'From Discrete PMFs to Continuous PDFs: Defining Differential Entropy h(X)',
          subtitle: 'Why Riemann-binning a continuous Probability Density Function (PDF) adds −log₂ Δ bits, and how Differential Entropy h(X) strips away bin width Δ',
          tag: 'Basics · Continuous Entropy',
          fragments: 2,
          takeaway:
            'Quantizing a continuous source to resolution Δ yields H(X^Δ) ≈ h(X) − log₂ Δ; differential entropy h(X) = −∫ f(x) ln f(x) dx captures the finite shape offset after removing −log₂ Δ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ContinuousBinningSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Formal Definition (Nats &amp; Bits)</div>
                    <MathFormula
                      tex="h(X) = -\int_{-\infty}^{\infty} f(x)\ln f(x)\,dx \quad\text{(nats)}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Unlike a discrete <strong>Probability Mass Function (PMF)</strong> <MathFormula tex="p(x) \in [0, 1]" />,
                      a continuous <strong>Probability Density Function (PDF)</strong> <MathFormula tex="f(x)" /> is a
                      probability <em>per unit length</em>. Using <MathFormula tex="\log_2" /> measures{' '}
                      <MathFormula tex="h(X)" /> in bits; dividing by <MathFormula tex="\ln 2" /> converts nats to bits.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Worked Example: Uniform X ~ U[0, a]
                    </div>
                    <MathFormula
                      tex="f(x) = \frac{1}{a} \implies h(X) = -\int_0^a \frac{1}{a}\ln\frac{1}{a}\,dx = \ln a"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="a = 4" />, <MathFormula tex="h(X) = \log_2 4 = +2.00\text{ bits}" />.
                      If you quantize <MathFormula tex="U[0, 4]" /> to resolution <MathFormula tex="\Delta = 1/8" /> (32
                      uniform bins), discrete coding costs{' '}
                      <MathFormula tex="H(X^\Delta) = h(X) - \log_2(1/8) = 2 + 3 = 5\text{ bits}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the operational link to real Analog-to-Digital Converters (ADCs): if a 12-bit ADC steps at{' '}
                <MathFormula tex="\Delta = 2^{-12}" />, encoding a continuous sensor sample takes roughly{' '}
                <MathFormula tex="h(X) + 12\text{ bits}" />. Notice that <MathFormula tex="-\log_2 \Delta" /> depends
                only on your hardware bit depth, whereas <MathFormula tex="h(X)" /> captures the signal distribution’s
                intrinsic spread!
              </p>
              <Callout kind="invariant" title="Why Differential Entropy Uses ∫ f(x) ln f(x) dx">
                By the Mean Value Theorem on bin <MathFormula tex="i" />, <MathFormula tex="p_i = \int_{i\Delta}^{(i+1)\Delta} f(x)\,dx = f(x_i)\Delta" />.
                Summing <MathFormula tex="-\sum p_i \log_2 p_i = -\sum f(x_i)\Delta \log_2 f(x_i) - (\sum f(x_i)\Delta)\log_2 \Delta" />{' '}
                splits cleanly into the Riemann sum for <MathFormula tex="h(X)" /> plus the diverging offset{' '}
                <MathFormula tex="-\log_2 \Delta" />!
              </Callout>
            </>
          ),
          terms: ['Probability Mass Function (PMF)', 'Probability Density Function (PDF)', 'Differential Entropy'],
          references: [
            {
              label: 'A Mathematical Theory of Communication (Part III: Continuous Information)',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, 27(4)',
              year: 1948,
            },
            {
              label: 'Elements of Information Theory (Chapter 8: Differential Entropy)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'differential-entropy-traps',
          title: 'Two Critical Traps of Differential Entropy (And Why Mutual Information Survives)',
          subtitle: 'Differential entropy h(X) CAN be negative and is NOT unit-scale invariant — while Mutual Information I(X; Y) cancels both artifacts',
          tag: 'Formal Theory · Invariants & Traps',
          fragments: 3,
          takeaway:
            'Unlike discrete H(X) ≥ 0, differential entropy h(X) can be negative and shifts under scaling as h(aX) = h(X) + ln|a|; only differences like Mutual Information I(X; Y) = h(X) − h(X | Y) are physically invariant.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DifferentialTrapsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Trap: Negative Values
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because a PDF <MathFormula tex="f(x)" /> is a density (not a probability), narrow support pushes{' '}
                      <MathFormula tex="f(x) &gt; 1" /> so <MathFormula tex="-\ln f(x) &lt; 0" />. For{' '}
                      <MathFormula tex="X \sim U[0, 1/4]" />, <MathFormula tex="h(X) = \ln(1/4) \approx -1.386\text{ nats}" />{' '}
                      (<MathFormula tex="-2.0\text{ bits}" />)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Trap: Unit-Scale Shift
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Rescaling <MathFormula tex="Y = aX" /> (<MathFormula tex="a \ne 0" />) transforms the density via
                      Jacobian <MathFormula tex="f_Y(y) = \frac{1}{|a|}f_X(y/a)" />, yielding{' '}
                      <MathFormula tex="h(aX) = h(X) + \ln|a|" />. Converting meters to millimeters adds{' '}
                      <MathFormula tex="+\log_2(1000) \approx +9.97\text{ bits}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Invariance of I(X; Y)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Kullback–Leibler (KL) Divergence</strong>{' '}
                      <MathFormula tex="D_{\text{KL}}(f \| g) = \int f \ln(f/g)\,dx \ge 0" /> and{' '}
                      <strong>Mutual Information</strong> <MathFormula tex="I(X; Y) = h(X) - h(X \mid Y)" /> depend only
                      on density <em>ratios</em>: both <MathFormula tex="-\ln\Delta" /> and <MathFormula tex="+\ln|a|" />{' '}
                      cancel identically!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice what happens in higher dimensions <MathFormula tex="Y = A X" /> for an invertible{' '}
                <MathFormula tex="n \times n" /> matrix <MathFormula tex="A" />: the Jacobian determinant gives{' '}
                <MathFormula tex="h(AX) = h(X) + \ln|\det A|" />. In particular, orthogonal transforms like the Discrete
                Cosine Transform (DCT) or Hadamard matrices satisfy <MathFormula tex="|\det Q| = 1" />, so they{' '}
                <strong>preserve differential entropy</strong> (<MathFormula tex="h(QX) = h(X)" />)!
              </p>
              <Callout kind="pitfall" title="Never Compare Raw Differential Entropies Across Units or Dimensions">
                Saying &ldquo;model A has lower differential entropy <MathFormula tex="-1.5" /> than model B’s{' '}
                <MathFormula tex="+0.8" />&rdquo; is meaningless unless both signals share identical coordinate units!
                Always compare scale-free quantities such as <MathFormula tex="D_{\text{KL}}(P \| Q)" />,{' '}
                <MathFormula tex="I(X; Y)" />, or Rate–Distortion <MathFormula tex="R(D)" />.
              </Callout>
            </>
          ),
          terms: ['Differential Entropy', 'Kullback–Leibler (KL) Divergence', 'Mutual Information'],
        },
        {
          id: 'check-diff-entropy-traps',
          title: 'Diagnostic Check: Negative Differential Entropy & Rescaling Invariance',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'Scaling a continuous random variable by a factor a shifts h(aX) by log₂|a| bits (allowing negative differential entropy when support is narrower than 1), whereas Mutual Information I(X; Y) is strictly invariant.',
          visual: (
            <CheckQuestion
              scenario="A continuous temperature sensor produces X ~ Uniform[0, 1/8] Volts, so its Probability Density Function (PDF) is f(x) = 8 on [0, 1/8]. An engineer amplifies the voltage by 8× to Y = 8·X (yielding Y ~ Uniform[0, 1] Volts) before sending it across a noisy channel Z."
              prompt="What are the differential entropies h(X) and h(Y) in bits, and how does amplification Y = 8·X (with noise also scaled by 8×) affect Mutual Information I(Y; Y + 8Z)?"
              options={[
                {
                  id: 'a',
                  label: 'h(X) = +3.0 bits, h(Y) = 0 bits, and I(Y; Y + 8Z) shrinks by 8×',
                  detail: 'Sign error: -log2(8) = -3.0 bits for U[0, 1/8], and mutual information never shrinks under invertible scaling.',
                },
                {
                  id: 'b',
                  label: 'h(X) = −3.0 bits, h(Y) = 0 bits, and I(Y; Y + 8Z) = I(X; X + Z) stays unchanged',
                  detail: 'h(U[0, 1/8]) = log₂(1/8) = −3.0 bits; scaling by 8 adds +log₂(8) = +3.0 bits to reach 0 bits, while I cancels the shift.',
                },
                {
                  id: 'c',
                  label: 'h(X) = 0 bits (clamped at zero), h(Y) = +3.0 bits, and I increases by +3.0 bits',
                  detail: 'Differential entropy is not clamped at 0; only discrete Shannon entropy H(X) is non-negative.',
                },
                {
                  id: 'd',
                  label: 'Both h(X) and h(Y) equal +3.0 bits because differential entropy is scale-invariant',
                  detail: 'Differential entropy shifts by +log₂|a| under linear rescaling Y = aX.',
                },
              ]}
              correctId="b"
              explanation="For X ~ Uniform[0, 1/8], f(x) = 8 > 1 so h(X) = −∫₀^(1/8) 8 log₂(8) dx = −3.0 bits (negative differential entropy!). Multiplying by a = 8 adds +log₂(8) = +3.0 bits, giving h(8X) = −3.0 + 3.0 = 0.0 bits (matching U[0, 1]). Meanwhile, Mutual Information I(Y; Y + 8Z) = h(Y + 8Z) − h(8Z) adds +3.0 bits to both terms, cancelling identically!"
            />
          ),
          notes: (
            <>
              <p>
                Notice why uniform rescaling <MathFormula tex="Y = 8X, Z' = 8Z" /> leaves SNR unchanged: signal power
                scales by <MathFormula tex="8^2 = 64" /> and noise power scales by <MathFormula tex="8^2 = 64" />, so
                their ratio cancels completely.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'gaussian-max-entropy-awgn',
      number: '5.1.2',
      title: 'Gaussian Maximum Entropy & Continuous AWGN Capacity',
      depth: 'mechanism',
      summary:
        'Proof via non-negative continuous KL Divergence that the Gaussian distribution uniquely maximizes differential entropy for fixed variance, continuous derivation of Additive White Gaussian Noise (AWGN) channel capacity ½ log₂(1 + P/N), and the 1.53 dB constellation shaping gap.',
      prerequisites: ['5.1.1'],
      terms: [
        'Maximum Differential Entropy',
        'Additive White Gaussian Noise (AWGN)',
        'Signal-to-Noise Ratio (SNR)',
        'Probabilistic Constellation Shaping (PCS)',
      ],
      slides: [
        {
          id: 'gaussian-max-entropy-proof',
          title: 'Proving Gaussian Maximum Differential Entropy for Fixed Variance',
          subtitle: 'Why N(μ, σ²) uniquely achieves h(X) = ½ ln(2πeσ²) nats among all continuous densities with finite variance σ²',
          tag: 'Mechanism · Variational Proof',
          fragments: 0,
          takeaway:
            'By non-negativity of continuous Kullback–Leibler (KL) Divergence D_KL(f || φ) ≥ 0, every density f with variance σ² satisfies h(f) ≤ ½ ln(2πeσ²), with equality if and only if f is Gaussian.',
          visual: (
            <Derivation
              title="Proof: Maximum Differential Entropy Under Fixed Variance Var(X) = σ²"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Fix Reference Gaussian φ(x) Matching Mean μ and Variance σ²',
                  tex: '\\phi(x) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right), \\quad \\mathbb{E}_f[(X-\\mu)^2] = \\sigma^2',
                  note: 'Let f(x) be ANY continuous Probability Density Function (PDF) with mean μ and variance σ². (Shifting mean does not alter h(f).)',
                },
                {
                  label: 'Compute the Gaussian Differential Entropy h(φ) Directly',
                  tex: 'h(\\phi) = -\\int \\phi(x)\\left[-\\tfrac{1}{2}\\ln(2\\pi\\sigma^2) - \\frac{(x-\\mu)^2}{2\\sigma^2}\\right]dx = \\frac{1}{2}\\ln(2\\pi\\sigma^2) + \\frac{\\sigma^2}{2\\sigma^2} = \\frac{1}{2}\\ln(2\\pi e\\sigma^2)',
                  note: 'In bits, h(φ) = ½ log₂(2πeσ²) ≈ ½ log₂(17.079·σ²). For σ = 1, h(N(0,1)) ≈ 2.047 bits.',
                },
                {
                  label: 'Apply Non-Negativity of Continuous KL Divergence D_KL(f || φ) ≥ 0',
                  tex: '0 \\le D_{\\text{KL}}(f \\| \\phi) = \\int f(x)\\ln\\frac{f(x)}{\\phi(x)}\\,dx = -h(f) - \\int f(x)\\ln\\phi(x)\\,dx',
                  note: 'By Jensen’s inequality (Gibbs’ inequality for continuous densities), D_KL(f || φ) ≥ 0 with equality iff f = φ almost everywhere.',
                },
                {
                  label: 'Notice −∫ f(x) ln φ(x) dx Depends Only on Second Moment σ²',
                  tex: '-\\int f(x)\\ln\\phi(x)\\,dx = \\frac{1}{2}\\ln(2\\pi\\sigma^2) + \\frac{\\mathbb{E}_f[(X-\\mu)^2]}{2\\sigma^2} = \\frac{1}{2}\\ln(2\\pi e\\sigma^2) = h(\\phi)',
                  note: 'Because ln φ(x) is quadratic in (x−μ), integrating against ANY density f with variance σ² produces the exact same value h(φ)!',
                },
                {
                  label: 'Conclude Maximum Entropy Bound h(f) ≤ h(φ)',
                  tex: '0 \\le h(\\phi) - h(f) \\implies h(f) \\le \\frac{1}{2}\\ln(2\\pi e\\sigma^2) \\text{ nats} = \\frac{1}{2}\\log_2(2\\pi e\\sigma^2) \\text{ bits}',
                  note: 'Gaussian noise is the worst-case (most random) additive noise for a fixed power budget, and Gaussian inputs maximize output entropy!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the same KL-divergence trick proves the other famous Max-Entropy distributions: if you
                fix <em>bounded support</em> <MathFormula tex="[a, b]" /> with no variance constraint,{' '}
                <MathFormula tex="\text{Uniform}[a, b]" /> maximizes <MathFormula tex="h(X)" /> at{' '}
                <MathFormula tex="\ln(b - a)" />; if you fix non-negative support <MathFormula tex="X \ge 0" /> and{' '}
                <em>mean</em> <MathFormula tex="\mathbb{E}[X] = \mu" />, the <strong>Exponential</strong>{' '}
                <MathFormula tex="\frac{1}{\mu}e^{-x/\mu}" /> maximizes <MathFormula tex="h(X)" /> at{' '}
                <MathFormula tex="\ln(e\mu)" />!
              </p>
              <Callout kind="research" title="Why Gaussians Are Both Best Signal & Worst Noise">
                In communication theory, Gaussian <MathFormula tex="X \sim \mathcal{N}(0, P)" /> maximizes transmit
                entropy for power <MathFormula tex="P" />, while Gaussian noise <MathFormula tex="Z \sim \mathcal{N}(0, N)" />{' '}
                acts as a saddle-point worst-case adversary: any non-Gaussian noise of equal variance <MathFormula tex="N" />{' '}
                has strictly lower <MathFormula tex="h(Z)" /> and therefore <em>higher</em> channel capacity!
              </Callout>
            </>
          ),
          terms: ['Maximum Differential Entropy', 'Kullback–Leibler (KL) Divergence'],
          references: [
            {
              label: 'A Mathematical Theory of Communication',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, 27',
              year: 1948,
            },
            {
              label: 'Elements of Information Theory (Theorem 8.6.5)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'continuous-awgn-channel-limit',
          title: 'Continuous Proof of the Additive White Gaussian Noise (AWGN) Channel Limit',
          subtitle: 'Combining h(Y) ≤ ½ log₂(2πe(P + N)) with h(Y | X) = h(Z) yields C = ½ log₂(1 + SNR) bits/use — and exposes the 1.53 dB shaping gap',
          tag: 'Mechanism · Channel Limit & Shaping',
          fragments: 2,
          takeaway:
            'In the Additive White Gaussian Noise (AWGN) channel Y = X + Z, Gaussian max-entropy bounds h(Y) at ½ log₂(2πe(P+N)), proving C = ½ log₂(1 + P/N) bits/use; uniform QAM lattices lose 1.53 dB unless shaped.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AwgnChannelProofSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. From 1 Use to Continuous-Time Bandwidth B</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because noise <MathFormula tex="Z" /> is independent of <MathFormula tex="X" />,{' '}
                      <MathFormula tex="h(Y \mid X) = h(X + Z \mid X) = h(Z) = \frac{1}{2}\log_2(2\pi e N)" /> and{' '}
                      <MathFormula tex="\operatorname{Var}(Y) \le P + N" />. The <MathFormula tex="2\pi e" /> cancels,
                      leaving <MathFormula tex="\frac{1}{2}\log_2(1 + \text{SNR})" /> bits per real sample—where{' '}
                      <strong>Signal-to-Noise Ratio (SNR)</strong> <MathFormula tex="= P / N" />. Multiplying by{' '}
                      <MathFormula tex="2B" /> Nyquist real dimensions/sec gives Shannon–Hartley{' '}
                      <MathFormula tex="C = B\log_2(1 + \text{SNR})" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Production Gap: QAM vs. Probabilistic Shaping
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Uniform square <strong>Quadrature Amplitude Modulation (QAM)</strong> transmits symbols with equal
                      probability—mimicking a Uniform distribution instead of a Gaussian! At high SNR, that costs{' '}
                      <MathFormula tex="\frac{1}{2}\log_2(\pi e / 6) \approx 0.255\text{ bits/dim}" /> (
                      <strong>1.53 decibels (dB)</strong>). Modern 400G/800G optical transceivers apply{' '}
                      <strong>Probabilistic Constellation Shaping (PCS)</strong> so inner low-energy QAM points fire
                      more often, approximating <MathFormula tex="\mathcal{N}(0, P)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the exact duality you will see again in Topic 5.2! The <strong>1.53 dB shaping gain</strong> in
                AWGN channel coding (<MathFormula tex="\pi e / 6" />, comparing a uniform hypercube constellation
                against a Gaussian input) is the <em>exact same geometric factor</em> as the{' '}
                <strong>1.53 dB granular gain</strong> in lossy Rate–Distortion quantization!
              </p>
            </>
          ),
          terms: [
            'Additive White Gaussian Noise (AWGN)',
            'Signal-to-Noise Ratio (SNR)',
            'Quadrature Amplitude Modulation (QAM)',
            'Probabilistic Constellation Shaping (PCS)',
          ],
          references: [
            {
              label: 'Communication in the Presence of Noise',
              authors: 'Shannon, C. E.',
              venue: 'Proceedings of the IRE, 37(1)',
              year: 1949,
            },
            {
              label: 'Elements of Information Theory (Chapter 9: The Gaussian Channel)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'python-diff-entropy-awgn',
          title: 'Executable Check: Riemann Binning, Scaling & AWGN Capacity in Python',
          subtitle: 'Numerically verifying H(X^Δ) + log₂ Δ → h(X), Jacobian scaling h(100X), and scale-free AWGN mutual information',
          tag: 'Internals · Numerical Verification',
          fragments: 0,
          takeaway:
            'In finite-precision sampling, adding +log₂ Δ to discrete histogram entropy recovers differential entropy h(X) cleanly, while AWGN mutual information stays identical in meters or centimeters.',
          visual: (
            <CodeWalkthrough
              title="Differential Entropy, Rescaling & AWGN Verification"
              filename="diff_entropy_awgn.py"
              language="python"
              code={PYTHON_DIFF_ENTROPY_CODE}
              steps={[
                {
                  title: '1. Riemann Binning & +log₂ Δ Offset',
                  lines: [4, 5, 6, 7, 8, 9, 10, 11, 12],
                  tag: 'Discretization',
                  explanation:
                    'Histogram samples into bins of width delta, compute discrete Shannon entropy H(X^Δ), and add +log₂(delta) to cancel the resolution term and recover differential entropy h(X).',
                },
                {
                  title: '2. Convergence to ½ log₂(2πe) = 2.047 bits',
                  lines: [14, 15, 16, 17, 18, 19],
                  tag: 'Gaussian h(X)',
                  explanation:
                    'As delta shrinks from 0.5 → 0.1 → 0.02, discrete entropy H_disc grows steadily, yet H_disc + log₂(delta) locks onto the exact theoretical 2.047 bits!',
                },
                {
                  title: '3. Unit-Rescaling Trap (Meters → Centimeters)',
                  lines: [21, 22, 23, 24],
                  tag: 'Scaling Shift',
                  explanation:
                    'Multiplying X by 100 shifts differential entropy upward by +log₂(100) ≈ +6.644 bits (to 8.691 bits), proving raw h(X) is unit-dependent.',
                },
                {
                  title: '4. Scale-Free AWGN Mutual Information',
                  lines: [26, 27, 28, 29],
                  tag: 'AWGN Limit',
                  explanation:
                    'Channel capacity ½ log₂(1 + P/N) depends strictly on the dimensionless Signal-to-Noise Ratio (SNR) P/N, remaining 1.161 bits/use regardless of measurement units.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice a subtle numerical pitfall in real estimation: if you shrink <MathFormula tex="\Delta" /> too far
                relative to sample count <MathFormula tex="N_{\text{samples}}" />, most bins contain at most 1 sample,
                collapsing empirical <MathFormula tex="H_{\text{disc}}" /> to <MathFormula tex="\log_2 N_{\text{samples}}" />{' '}
                and biasing <MathFormula tex="\hat{h}(X)" /> downward! Production density-entropy estimators use{' '}
                <MathFormula tex="k" />-nearest-neighbor spacings (Kozachenko–Leonenko) instead of fixed histogram grids.
              </p>
            </>
          ),
          terms: ['Differential Entropy', 'Additive White Gaussian Noise (AWGN)'],
        },
        {
          id: 'check-gaussian-awgn',
          title: 'Diagnostic Check: Gaussian Max Entropy & AWGN Channel Capacity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Only Gaussian inputs achieve AWGN capacity ½ log₂(1 + P/N), and changing Analog-to-Digital Converter (ADC) voltage units cancels identically inside I(X; Y) = h(Y) − h(Z).',
          visual: (
            <CheckQuestion
              scenario="An engineer designs a continuous communication link Y = X + Z with Additive White Gaussian Noise (AWGN) Z ~ N(0, N) and transmit power limit E[X²] ≤ P. Two changes are proposed: (1) switching the receiver Analog-to-Digital Converter (ADC) unit scale from Volts to millivolts (multiplying Y by 1000), and (2) transmitting X uniformly distributed over [−√(3P), +√(3P)] (which has exact variance P) instead of X ~ N(0, P)."
              prompt="How do (1) the millivolt unit rescaling and (2) the uniform input distribution affect the achievable mutual information I(X; Y)?"
              options={[
                {
                  id: 'a',
                  label: '(1) Millivolt rescaling leaves I(X; Y) unchanged; (2) Uniform X achieves strictly LESS than ½ log₂(1 + P/N)',
                  detail: 'Scaling adds +log₂(1000) to both h(Y) and h(Z) so it cancels; by Gaussian max-entropy, non-Gaussian Y cannot reach ½ log₂(2πe(P+N)).',
                },
                {
                  id: 'b',
                  label: '(1) Millivolt rescaling boosts I(X; Y) by +log₂(1000) bits; (2) Uniform X achieves full AWGN capacity',
                  detail: 'Unit scaling never creates channel capacity, and uniform inputs lack the Gaussian bell shape needed to maximize h(Y).',
                },
                {
                  id: 'c',
                  label: '(1) Rescaling cancels out; (2) Uniform X exceeds AWGN capacity because Uniform maximizes entropy',
                  detail: 'Uniform maximizes differential entropy only under a bounded-support constraint, NOT under a fixed-variance power constraint!',
                },
                {
                  id: 'd',
                  label: 'Both changes leave I(X; Y) identical because only E[X²] = P matters for capacity',
                  detail: 'Fixing variance P fixes Var(Y) = P + N, but h(Y) is strictly maximized only when Y is Gaussian (requiring X to be Gaussian).',
                },
              ]}
              correctId="a"
              explanation="First, multiplying Y = X + Z by 1000 adds +log₂(1000) to both h(Y) and h(Z), so I(X; Y) = h(Y) − h(Z) is completely unchanged. Second, although Uniform[−√(3P), √(3P)] has variance P, Y = X + Z is a Uniform-convolved-with-Gaussian density—NOT a Gaussian—so by the Gaussian Maximum Differential Entropy theorem, h(Y) < ½ log₂(2πe(P + N)) and I(X; Y) falls strictly below ½ log₂(1 + P/N)!"
            />
          ),
          notes: (
            <>
              <p>
                In fact, at very high SNR (<MathFormula tex="P \gg N" />), uniform signaling over{' '}
                <MathFormula tex="[-\sqrt{3P}, +\sqrt{3P}]" /> has differential entropy{' '}
                <MathFormula tex="\frac{1}{2}\log_2(12P)" /> instead of <MathFormula tex="\frac{1}{2}\log_2(2\pi e P)" />,
                losing exactly <MathFormula tex="\frac{1}{2}\log_2(\pi e / 6) \approx 0.255\text{ bits/use}" /> (the
                classic <MathFormula tex="1.53\text{ dB}" /> shaping loss)!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
