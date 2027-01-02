import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { RateDistortionWaterfillLab } from './labs/RateDistortionWaterfillLab';

function RateDistortionCurveSvg() {
  // Plot R(D) = max(0, 0.5 * log2(16 / D)) for D in [0.5 .. 18]
  // x: D from 0 to 18 mapped to [66 .. 410]
  // y: R from 0 to 3.0 bits mapped to [172 .. 46]
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const d = 0.5 + (i / 60) * 15.5;
    const r = Math.max(0, 0.5 * Math.log2(16 / d));
    const x = 66 + (d / 18) * 344;
    const y = 172 - (r / 3.0) * 124;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  pts.push(`${(66 + (18 / 18) * 344).toFixed(1)},172.0`);

  const markers = [
    { d: 1, r: 2.0, label: '(D=1, R=2b)', tone: 'var(--accent)' },
    { d: 4, r: 1.0, label: '(D=4, R=1b)', tone: 'var(--teal)' },
    { d: 16, r: 0.0, label: '(D=σ²=16, R=0)', tone: 'var(--ok)' },
  ];

  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gaussian rate-distortion curve R(D) = 0.5 log2(sigma^2 / D) showing convex trade-off between Mean Squared Error D and bitrate R"
    >
      {/* Left: R(D) Curve */}
      <rect x="12" y="10" width="424" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Gaussian Rate–Distortion Frontier R(D) = ½ log₂(σ² / D)
      </text>

      <line x1="66" y1="172" x2="416" y2="172" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="66" y1="172" x2="66" y2="44" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Achievable shaded region above curve */}
      <polyline fill="none" stroke="var(--accent)" strokeWidth="2.6" points={pts.join(' ')} />

      {markers.map((m) => {
        const cx = 66 + (m.d / 18) * 344;
        const cy = 172 - (m.r / 3.0) * 124;
        return (
          <g key={m.label}>
            <circle cx={cx} cy={cy} r="4.5" fill={m.tone} />
            <text
              x={m.d === 16 ? cx - 6 : cx + 10}
              y={m.d === 16 ? cy - 10 : cy - 8}
              textAnchor={m.d === 16 ? 'end' : 'start'}
              fontSize="9.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={m.tone}
            >
              {m.label}
            </text>
          </g>
        );
      })}

      {/* Asymptote note */}
      <text x="74" y="60" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        D → 0 ⇒ R → +∞ (continuous!)
      </text>
      <text x="58" y="176" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
      <text x="58" y="92" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">2b</text>
      <text x="58" y="51" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">3b</text>
      <text x="241" y="191" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Mean Squared Error (MSE) Distortion D (here σ² = 16)
      </text>

      {/* Right: Operational Meaning */}
      <rect x="448" y="10" width="360" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="464" y="32" fontSize="11.4" fontWeight="700" fill="var(--teal)">
        B. Operational Law: 6.02 dB SQNR per Bit
      </text>

      <rect x="464" y="48" width="328" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="478" y="68" fontSize="10" fontWeight="700" fill="var(--accent)">
        Distortion–Rate Form: D(R) = σ² · 2^(−2R)
      </text>
      <text x="478" y="86" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        +1 bit/sample cuts MSE by 4× (10 log₁₀ 4 ≈ +6.02 dB)
      </text>
      <text x="478" y="100" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Worked: σ²=16, R=2 bits ⇒ D = 16 · 2⁻⁴ = 1.00 MSE
      </text>

      <rect x="464" y="118" width="328" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="478" y="138" fontSize="10" fontWeight="700" fill="var(--ok)">
        Duality With Channel Capacity (C vs. R(D))
      </text>
      <text x="478" y="156" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Channel: max_p(x) I(X; Y)  |  Lossy: min_p(x̂|x) I(X; X̂)
      </text>
      <text x="478" y="172" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Separation Theorem: feasible iff R(D) &lt; C!
      </text>
    </svg>
  );
}

function TransformCodingPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four-stage transform coding pipeline used in JPEG and Opus from correlated pixels or PCM audio through orthogonal DCT or MDCT transform, perceptual reverse water-filling quantization, and ANS or Huffman entropy coding"
    >
      <defs>
        <marker id="tc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Production Lossy Codec Architecture: Transform Coding + Perceptual Water-Filling + Entropy Coding
      </text>

      {/* Stage 1 */}
      <rect x="26" y="52" width="166" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="109" y="72" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        1. Correlated Signal
      </text>
      <text x="109" y="92" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        8×8 Image Pixels
      </text>
      <text x="109" y="108" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        or PCM Audio Frame
      </text>
      <text x="109" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Neighbors strongly
      </text>
      <text x="109" y="150" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        correlated (ρ ≈ 0.95)
      </text>

      <line x1="192" y1="109" x2="220" y2="109" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tc-arr)" />

      {/* Stage 2 */}
      <rect x="226" y="52" width="174" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="313" y="72" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        2. Orthogonal Transform
      </text>
      <text x="313" y="92" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        DCT (JPEG / AVIF)
      </text>
      <text x="313" y="108" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        MDCT (Opus / AAC)
      </text>
      <text x="313" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        |det Q| = 1 preserves h(X)
      </text>
      <text x="313" y="150" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Compacts energy → low f
      </text>

      <line x1="400" y1="109" x2="428" y2="109" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tc-arr)" />

      {/* Stage 3 */}
      <rect x="434" y="52" width="178" height="114" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="523" y="72" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        3. Perceptual Quantizer
      </text>
      <text x="523" y="92" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        qᵢ = round(cᵢ / Δᵢ)
      </text>
      <text x="523" y="108" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Δᵢ sets weighted θ
      </text>
      <text x="523" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Large Δᵢ kills masked
      </text>
      <text x="523" y="150" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        high freqs → zeros!
      </text>

      <line x1="612" y1="109" x2="640" y2="109" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tc-arr)" />

      {/* Stage 4 */}
      <rect x="646" y="52" width="146" height="114" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="719" y="72" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        4. Lossless Coder
      </text>
      <text x="719" y="92" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Zig-zag RLE +
      </text>
      <text x="719" y="108" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Huffman or ANS
      </text>
      <text x="719" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Packs sparse zeros
      </text>
      <text x="719" y="150" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        near H(q) bits!
      </text>
    </svg>
  );
}

const PYTHON_WATERFILL_CODE = `import math

def reverse_waterfill(variances: list[float], budget_d: float) -> tuple[float, list[float], list[float]]:
    """Solve D_i = min(theta, sigma_i^2) s.t. sum(D_i) = budget_d via bisection."""
    lo, hi = 0.0, max(variances)
    for _ in range(60):
        mid = 0.5 * (lo + hi)
        if sum(min(mid, v) for v in variances) < budget_d:
            lo = mid
        else:
            hi = mid
    theta = 0.5 * (lo + hi)
    distortions = [min(theta, v) for v in variances]
    rates = [0.5 * math.log2(v / d) if v > d + 1e-12 else 0.0 for v, d in zip(variances, distortions)]
    return theta, distortions, rates

# Worked 4-band DCT sub-band variances with MSE budget D = 3.25
variances = [16.0, 4.0, 1.0, 0.25]
theta, d_opt, r_opt = reverse_waterfill(variances, budget_d=3.25)
total_rate = sum(r_opt)
print(f"theta={theta:.3f}, D_i={[round(x, 3) for x in d_opt]}, R_i={[round(x, 3) for x in r_opt]} (sum={total_rate:.3f} b)")

# Compare against naive equal-rate coding (total_rate / 4 bits in every band)
r_eq = total_rate / len(variances)
mse_eq = sum(v * (2.0 ** (-2.0 * r_eq)) for v in variances)
print(f"Equal-rate MSE = {mse_eq:.3f} vs. Water-filling MSE = {sum(d_opt):.3f} ({mse_eq / sum(d_opt):.2f}x worse!)")

# Space-filling granular gap of 1D uniform scalar quantization vs. Shannon R(D)
scalar_gap_bits = 0.5 * math.log2(math.pi * math.e / 6.0)
print(f"1D Scalar ECSQ gap = +{scalar_gap_bits:.3f} bits/dim ({10*math.log10(math.pi*math.e/6):.2f} dB)")`;

export const rateDistortionAndLossyCompressionTopic: Topic = {
  id: 'rate-distortion-and-lossy-compression',
  number: '8.2',
  title: 'Rate–Distortion Theory R(D) & Lossy Media / AI Vector Compression',
  summary:
    'Shannon’s Rate–Distortion function R(D), Gaussian quadratic bound ½ log₂(σ²/D), Reverse Water-Filling across unequal-variance sub-bands, Transform Coding (DCT/MDCT) & perceptual masking, Information Bottleneck, and 2024–2026 LLM Lattice Vector Quantization & KV-Cache compression.',
  status: 'ready',
  sections: [
    {
      id: 'rate-distortion-and-waterfilling',
      number: '8.2.1',
      title: 'Shannon’s Rate–Distortion R(D) & Reverse Water-Filling',
      depth: 'internals',
      summary:
        'Variational definition of R(D), exact Gaussian quadratic bound ½ log₂(σ²/D) and its 6.02 dB/bit rule, Karush–Kuhn–Tucker (KKT) derivation of Reverse Water-Filling across parallel frequency sub-bands, and the 0.255-bit/dim (1.53 dB) Vector Quantization granular gain.',
      prerequisites: ['8.1.1', '8.1.2'],
      terms: [
        'Rate–Distortion Function R(D)',
        'Mean Squared Error (MSE)',
        'Signal-to-Quantization-Noise Ratio (SQNR)',
        'Reverse Water-Filling',
        'Vector Quantization (VQ)',
      ],
      slides: [
        {
          id: 'rate-distortion-basics',
          title: 'Shannon’s Rate–Distortion Function R(D) & the Gaussian Quadratic Frontier',
          subtitle: 'Trading bitrate R (bits/sample) against Mean Squared Error (MSE) distortion D — where every extra bit buys +6.02 decibels (dB) of Signal-to-Quantization-Noise Ratio (SQNR)',
          tag: 'Internals · Rate–Distortion Theory',
          fragments: 2,
          takeaway:
            'Lossy coding compresses continuous sources at finite bitrate by bounding expected distortion E[d(X, X̂)] ≤ D; for Gaussian N(0, σ²) under MSE, R(D) = ½ log₂(σ² / D) bits/sample.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RateDistortionCurveSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Variational Definition of R(D)</div>
                    <MathFormula
                      tex="R(D) = \min_{p(\hat{x}\mid x):\,\mathbb{E}[d(X,\hat{X})] \le D} I(X; \hat{X})"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Lossless coding (<MathFormula tex="\hat{X} = X" />) diverges for continuous PDFs. Allowing average{' '}
                      <strong>Mean Squared Error (MSE)</strong> <MathFormula tex="D = \mathbb{E}[(X-\hat{X})^2] &gt; 0" />{' '}
                      minimizes the bits <MathFormula tex="I(X;\hat{X}) = h(X) - h(X\mid\hat{X})" /> retained by{' '}
                      <MathFormula tex="\hat{X}" /> over any test channel <MathFormula tex="p(\hat{x}\mid x)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Backward Gaussian Test Channel &amp; 6.02 dB Rule
                    </div>
                    <MathFormula
                      tex="R(D) = \max\!\left(0,\; \frac{1}{2}\log_2\frac{\sigma^2}{D}\right) \iff D(R) = \sigma^2 \cdot 2^{-2R}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Write <MathFormula tex="X = \hat{X} + Z_q" /> with{' '}
                      <MathFormula tex="\hat{X} \sim \mathcal{N}(0, \sigma^2 - D)" /> independent of error{' '}
                      <MathFormula tex="Z_q \sim \mathcal{N}(0, D)" />: <MathFormula tex="I(X;\hat{X}) = \frac{1}{2}\log_2(\sigma^2/D)" />.
                      Each <MathFormula tex="+1" /> bit/sample cuts MSE by <MathFormula tex="4\times" />, adding{' '}
                      <MathFormula tex="10\log_{10} 4 \approx +6.02" /> <strong>decibels (dB)</strong> of{' '}
                      <strong>Signal-to-Quantization-Noise Ratio (SQNR)</strong> <MathFormula tex="\sigma^2/D" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Topic 8.1 showed that encoding a continuous real number losslessly takes infinitely many bits, which is
                why every real audio, image, video, and model-weight compressor trades a controlled amount of error for a
                finite bitrate. Shannon’s Rate–Distortion function <MathFormula tex="R(D)" /> asks for the absolute
                minimum Mutual Information <MathFormula tex="I(X; \hat{X})" /> needed to keep the average squared
                reconstruction error <MathFormula tex="D = \mathbb{E}[(X - \hat{X})^2]" /> at or below budget{' '}
                <MathFormula tex="D" />. For a Gaussian source <MathFormula tex="\mathcal{N}(0, \sigma^2)" />, the
                curve in Panel A drops smoothly from <MathFormula tex="+\infty" /> as <MathFormula tex="D \to 0" /> down
                to exactly <MathFormula tex="0" /> bits at <MathFormula tex="D = \sigma^2" />, where the decoder simply
                outputs the constant mean <MathFormula tex="0" />.
              </p>
              <p>
                Check the worked points directly on the curve: when <MathFormula tex="\sigma^2 = 16" />, spending{' '}
                <MathFormula tex="R = 1" /> bit buys <MathFormula tex="D = 16 \cdot 2^{-2} = 4" />, and spending{' '}
                <MathFormula tex="R = 2" /> bits drops distortion fourfold to <MathFormula tex="D = 1" />. That gives
                engineers the famous &ldquo;6.02 dB per bit&rdquo; rule of thumb, since{' '}
                <MathFormula tex="10\log_{10} 4 \approx 6.02\text{ dB}" />. Because Gaussians maximize differential
                entropy for fixed variance, <MathFormula tex="\frac{1}{2}\log_2(\sigma^2 / D)" /> is also the hardest
                possible curve—any non-Gaussian source of equal variance satisfies Shannon’s sandwich{' '}
                <MathFormula tex="h(X) - \frac{1}{2}\log_2(2\pi e D) \le R_X(D) \le \frac{1}{2}\log_2(\sigma^2/D)" />.
              </p>
              <p>
                Notice the striking duality with channel capacity from Topic 8.1: channel coding maximizes{' '}
                <MathFormula tex="I(X; Y)" /> over input distributions, whereas lossy compression minimizes{' '}
                <MathFormula tex="I(X; \hat{X})" /> over quantizers. In real systems, though, signals like images and
                audio contain many frequency bands with wildly unequal variances—so next we ask how to split a single
                distortion budget <MathFormula tex="D" /> across parallel sub-bands optimally.
              </p>
              <Callout kind="invariant" title="Joint Source–Channel Coding Separation">
                Can you transmit an analog Gaussian sensor over an AWGN channel of capacity <MathFormula tex="C" /> with
                distortion <MathFormula tex="D" />? Shannon’s separation theorem proves it is feasible if and only if{' '}
                <MathFormula tex="R(D) &lt; C" />, giving{' '}
                <MathFormula tex="\frac{1}{2}\log_2(\sigma^2/D) &lt; \frac{1}{2}\log_2(1 + \text{SNR}) \implies D &gt; \frac{\sigma^2}{1 + \text{SNR}}" />.
              </Callout>
            </>
          ),
          terms: [
            'Rate–Distortion Function R(D)',
            'Mean Squared Error (MSE)',
            'Signal-to-Quantization-Noise Ratio (SQNR)',
          ],
          references: [
            {
              label: 'Coding Theorems for a Discrete Source with a Fidelity Criterion',
              authors: 'Shannon, C. E.',
              venue: 'IRE National Convention Record, Part 4',
              year: 1959,
            },
            {
              label: 'Elements of Information Theory (Chapter 10: Rate Distortion Theory)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'reverse-waterfilling-derivation',
          title: 'Reverse Water-Filling Across Parallel Unequal-Variance Sub-Bands',
          subtitle: 'Deriving the Karush–Kuhn–Tucker (KKT) optimal distortion floor Dᵢ* = min(θ, σᵢ²) that starves weak frequency bands and equalizes active error',
          tag: 'Internals · Optimization Derivation',
          fragments: 0,
          takeaway:
            'Under total MSE budget ∑ Dᵢ = D across independent Gaussian sub-bands, Reverse Water-Filling sets Dᵢ* = min(θ, σᵢ²): bands weaker than the water level θ get Rᵢ = 0 bits, while active bands share equal MSE θ.',
          visual: (
            <Derivation
              title="Derivation: Reverse Water-Filling Across k Parallel Gaussian Sub-Bands"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Decompose Total Rate & Distortion Across Independent Bands',
                  tex: 'R(D) = \\min_{\\sum_{i=1}^k D_i \\le D} \\sum_{i=1}^k \\max\\!\\left(0,\\; \\frac{1}{2}\\log_2\\frac{\\sigma_i^2}{D_i}\\right), \\quad 0 < D_i \\le \\sigma_i^2',
                  note: 'Suppose X₁, …, Xₖ are independent Gaussian sub-bands (e.g., frequency bins) with variances σ₁² ≥ σ₂² ≥ … ≥ σₖ².',
                },
                {
                  label: 'Form the Karush–Kuhn–Tucker (KKT) Lagrangian',
                  tex: '\\mathcal{L}(D_1,\\dots,D_k, \\lambda) = \\sum_{i=1}^k \\frac{1}{2}\\ln\\frac{\\sigma_i^2}{D_i} + \\lambda\\!\\left(\\sum_{i=1}^k D_i - D\\right)',
                  note: 'KKT extends Lagrange multipliers to inequality bounds: active ceilings (Dᵢ = σᵢ²) push back with μᵢ > 0, while interior bands have μᵢ = 0.',
                },
                {
                  label: 'Differentiate w.r.t. Dᵢ to Find the Uniform Water Level θ',
                  tex: '\\frac{\\partial \\mathcal{L}}{\\partial D_i} = -\\frac{1}{2 D_i} + \\lambda = 0 \\implies D_i^* = \\frac{1}{2\\lambda} \\equiv \\theta \\quad (\\text{when } \\theta < \\sigma_i^2)',
                  note: 'Every band that receives positive bits gets the EXACT SAME absolute MSE error θ—NOT the same relative error and NOT the same bitrate!',
                },
                {
                  label: 'Clamp Passive Bands at σᵢ² and Solve ∑ min(θ, σᵢ²) = D',
                  tex: 'D_i^* = \\min(\\theta,\\; \\sigma_i^2), \\qquad R_i^* = \\max\\!\\left(0,\\; \\frac{1}{2}\\log_2\\frac{\\sigma_i^2}{\\theta}\\right)',
                  note: 'Any sub-band whose total energy σᵢ² ≤ θ is dropped completely (Rᵢ = 0, reconstructed as mean 0, paying MSE = σᵢ²).',
                },
                {
                  label: 'Worked Numeric Check: σ² = [16, 4, 1, 0.25], Budget D = 3.25',
                  tex: '\\theta = 1.0 \\implies D^* = [1.0,\\, 1.0,\\, 1.0,\\, 0.25], \\quad R^* = [2.0,\\, 1.0,\\, 0.0,\\, 0.0]\\text{ bits}',
                  note: 'Check sum: 1.0 + 1.0 + 1.0 + 0.25 = 3.25. Bands 3 & 4 drop to 0 bits; total rate is 3.0 bits vs. equal-rate MSE 7.513!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                When a signal decomposes into independent Gaussian sub-bands—such as low-, mid-, and high-frequency
                components of an image block—giving every band the same number of bits wastes precious bandwidth on
                quiet bands that barely move. Reverse Water-Filling solves that constrained optimization using
                Karush–Kuhn–Tucker (KKT) conditions, which extend ordinary Lagrange multipliers to handle inequality
                caps <MathFormula tex="D_i \le \sigma_i^2" />. Taking the derivative with respect to each{' '}
                <MathFormula tex="D_i" /> sets <MathFormula tex="-1/(2D_i) + \lambda = 0" />, forcing every active band
                to share the exact same absolute distortion ceiling <MathFormula tex="\theta = 1/(2\lambda)" />.
              </p>
              <p>
                Think of pouring water into a row of columns of heights <MathFormula tex="\sigma_i^2" /> until the total
                submerged volume equals your distortion budget <MathFormula tex="D" />. Every column taller than the
                waterline <MathFormula tex="\theta" /> gets encoded with rate{' '}
                <MathFormula tex="\frac{1}{2}\log_2(\sigma_i^2 / \theta)" />, while any quiet column completely
                submerged (<MathFormula tex="\sigma_i^2 \le \theta" />) receives zero bits and is simply dropped to its
                mean <MathFormula tex="0" />. It is called <em>reverse</em> water-filling because forward water-filling
                in colored-noise channels pours power <em>into</em> the cleanest bands, whereas here we fill distortion{' '}
                <em>from the bottom up</em> and only code signal energy poking above <MathFormula tex="\theta" />.
              </p>
              <p>
                Check the worked example in Step 5: for variances <MathFormula tex="[16, 4, 1, 0.25]" /> and total MSE
                budget <MathFormula tex="D = 3.25" />, <MathFormula tex="\theta = 1.0" /> hits{' '}
                <MathFormula tex="1 + 1 + 1 + 0.25 = 3.25" /> exactly, spending <MathFormula tex="2.0 + 1.0 = 3.0" />{' '}
                bits on the first two bands and zero bits on the last two. Next, we solve this in Python and examine
                the subtle geometric gap separating 1D scalar quantizers from Shannon’s <MathFormula tex="R(D)" /> limit.
              </p>
            </>
          ),
          terms: ['Reverse Water-Filling', 'Rate–Distortion Function R(D)'],
          references: [
            {
              label: 'Elements of Information Theory (Theorem 10.3.3: Parallel Gaussian Sources)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'reverse-waterfill-code-and-gap',
          title: 'Python Solver & The 1.53 dB Vector Quantization (VQ) Granular Gain',
          subtitle: 'Bisection solver for Reverse Water-Filling plus why 1D scalar quantizers trail Shannon R(D) by +0.255 bits/dimension',
          tag: 'Internals · Scalar vs. Vector Geometry',
          fragments: 2,
          takeaway:
            'Bisection finds the water level θ in O(k) time; closing the final +0.255 bits/dim (1.53 dB) gap below 1D scalar quantizers requires multi-dimensional Vector Quantization (VQ) sphere packing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Reverse Water-Filling Bisection & Scalar Quantization Penalty"
                filename="reverse_waterfill.py"
                language="python"
                code={PYTHON_WATERFILL_CODE}
                steps={[
                  {
                    title: '1. Monotonic Bisection for Water Level θ',
                    lines: [3, 4, 5, 6, 7, 8, 9, 10, 11],
                    tag: 'KKT Solver',
                    explanation:
                      'Because f(θ) = ∑ min(θ, σᵢ²) is continuous and strictly increasing on [0, max(σᵢ²)], 60 bisection steps locate θ to machine precision.',
                  },
                  {
                    title: '2. Clamp Passive Bands & Compute Per-Band Rates',
                    lines: [12, 13, 14, 15],
                    tag: 'Bit Allocation',
                    explanation:
                      'Active bands with σᵢ² > θ receive ½ log₂(σᵢ² / θ) bits; sub-bands below the water line receive 0 bits.',
                  },
                  {
                    title: '3. Contrast Against Naive Equal-Rate Coding',
                    lines: [17, 18, 19, 20, 21, 23, 24, 25, 26],
                    tag: '2.31× MSE Win',
                    explanation:
                      'At identical 3.000 bits total, spreading 0.75 bits equally across all 4 bands wastes bits on Band 4 (σ²=0.25) and suffers 7.513 MSE vs. 3.250 optimal!',
                  },
                  {
                    title: '4. High-Rate 1D Scalar Penalty (+0.255 bits/dim)',
                    lines: [28, 29, 30],
                    tag: 'Geometry Gap',
                    explanation:
                      'Even with optimal Huffman/ANS coding, 1D uniform scalar intervals have normalized second moment 1/12 vs. 1/(2πe) for n-spheres, costing ½ log₂(πe/6) = +0.255 bits/dim.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Why 1D Scalar Quantizers Lose 1.53 dB</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A 1D uniform quantizer of step <MathFormula tex="\Delta" /> has MSE{' '}
                      <MathFormula tex="D = \Delta^2 / 12" /> (normalized second moment{' '}
                      <MathFormula tex="G = \text{MSE} / \text{vol}^{2/n} = 1/12" />) and rate{' '}
                      <MathFormula tex="R_{\text{1D}} \approx \frac{1}{2}\log_2(\sigma^2/D) + \frac{1}{2}\log_2(\pi e / 6)" />.
                      That <MathFormula tex="+0.255\text{ bits/dim}" /> (<MathFormula tex="1.53\text{ dB}" />) penalty
                      comes purely from tiling <MathFormula tex="\mathbb{R}^n" /> with boxy hypercubes instead of round
                      spheres!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Vector Quantization (VQ) Space-Filling Gain
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Vector Quantization (VQ)</strong> quantizes blocks of <MathFormula tex="d" /> samples
                      jointly into near-spherical <strong>Voronoi cells</strong> (all points closest to a codebook
                      center, such as the 8D E8 lattice). Even for <em>independent</em> Gaussian dimensions, VQ trims
                      hypercube corner waste and approaches <MathFormula tex="R(D)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In production codecs, finding the water level <MathFormula tex="\theta" /> takes just a few lines of
                bisection, as shown in Steps 1 and 2 of the Python walkthrough. Because{' '}
                <MathFormula tex="\sum_i \min(\theta, \sigma_i^2)" /> is continuous and strictly increasing in{' '}
                <MathFormula tex="\theta" /> until all bands saturate, 60 bisection iterations converge to machine
                precision in <MathFormula tex="O(k)" /> time. Step 3 quantifies how dramatic optimal allocation is on
                our four-band example: spreading the exact same <MathFormula tex="3.000" /> bits evenly (0.75 bits per
                band) explodes distortion to <MathFormula tex="7.513" /> MSE—more than{' '}
                <MathFormula tex="2.31\times" /> worse than water-filling’s <MathFormula tex="3.250" />.
              </p>
              <p>
                Even after allocating bits optimally across sub-bands, Step 4 reveals a second, purely geometric loss.
                Rounding each coefficient independently with a uniform 1D quantizer tiles{' '}
                <MathFormula tex="n" />-dimensional space with sharp-cornered hypercubes whose normalized second moment
                is <MathFormula tex="1/12 \approx 0.0833" />, whereas an <MathFormula tex="n" />-dimensional sphere
                achieves <MathFormula tex="1/(2\pi e) \approx 0.0585" /> as <MathFormula tex="n \to \infty" />. That
                ratio is <MathFormula tex="\pi e / 6" />—yielding the exact <MathFormula tex="+0.255" /> bits/dimension
                (<MathFormula tex="1.53\text{ dB}" />) gap we first spotted in AWGN constellation shaping!
              </p>
              <p>
                Gersho and Gray famously separated Vector Quantization’s advantage into three pieces: correlation gain
                (handled well by orthogonal transforms like DCT/MDCT), shape gain (matching non-uniform tails via
                Huffman/ANS entropy coding), and space-filling granular gain (up to <MathFormula tex="1.53\text{ dB}" />,
                which <em>only</em> multi-dimensional lattices or codebooks can capture). Test yourself with a quick
                3-band water-filling check before we see these ideas live inside JPEG, Opus, and 2-bit LLMs.
              </p>
            </>
          ),
          terms: ['Reverse Water-Filling', 'Vector Quantization (VQ)'],
        },
        {
          id: 'check-rate-distortion-waterfill',
          title: 'Diagnostic Check: Reverse Water-Filling Bit Allocation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Reverse Water-Filling sets Dᵢ* = min(θ, σᵢ²): any band with variance σᵢ² ≤ θ receives zero bits, while all active bands retain identical absolute MSE θ.',
          visual: (
            <CheckQuestion
              scenario="An encoder processes 3 independent zero-mean Gaussian sub-bands with variances σ₁² = 9.0, σ₂² = 4.0, and σ₃² = 0.5, subject to a total Mean Squared Error (MSE) budget D₁ + D₂ + D₃ ≤ 2.5."
              prompt="Under Shannon Reverse Water-Filling, what are the optimal per-band distortions (D₁, D₂, D₃) and bitrates (R₁, R₂, R₃)?"
              options={[
                {
                  id: 'a',
                  label: 'Equal distortion D = [0.833, 0.833, 0.833] so all 3 bands share the budget fairly',
                  detail: 'Band 3 only has variance 0.5, so D₃ = 0.833 > σ₃² is impossible (un-coded Band 3 already has MSE 0.5)!',
                },
                {
                  id: 'b',
                  label: 'Proportional distortion D = [1.67, 0.74, 0.09] so every band keeps the same SNR',
                  detail: 'Reverse Water-Filling equalizes absolute MSE θ across active bands, NOT relative SNR!',
                },
                {
                  id: 'c',
                  label: 'Drop Band 1 (highest variance) to save bits and spend all budget on Bands 2 and 3',
                  detail: 'Dropping Band 1 alone would incur MSE = 9.0, instantly blowing past the 2.5 budget!',
                },
                {
                  id: 'd',
                  label: 'θ = 1.0 gives D = [1.0, 1.0, 0.5] and rates R = [½ log₂ 9, ½ log₂ 4, 0] = [1.585, 1.000, 0] bits',
                  detail: '1.0 + 1.0 + 0.5 = 2.5 exact; Band 3 (0.5 < θ = 1.0) drops to 0 bits while active Bands 1 & 2 share MSE = 1.0.',
                },
              ]}
              correctId="d"
              explanation="Solving ∑ min(θ, σᵢ²) = 2.5 for σ² = [9, 4, 0.5] gives water level θ = 1.0: min(1, 9) + min(1, 4) + min(1, 0.5) = 1.0 + 1.0 + 0.5 = 2.5. Thus Band 3 (σ₃² = 0.5 < 1.0) receives R₃ = 0 bits, while Band 1 receives ½ log₂(9/1) ≈ 1.585 bits and Band 2 receives ½ log₂(4/1) = 1.000 bit."
            />
          ),
          notes: (
            <>
              <p>
                A fast mental habit solves Reverse Water-Filling problems on sight: sort the band variances from
                largest to smallest, then test each variance as a candidate waterline <MathFormula tex="\theta" />. Here
                at <MathFormula tex="\theta = 0.5" />, the capped sum is <MathFormula tex="0.5 + 0.5 + 0.5 = 1.5" />,
                still below <MathFormula tex="2.5" />; at <MathFormula tex="\theta = 4.0" />, it jumps to{' '}
                <MathFormula tex="8.5" />. That proves exactly two bands stay active, so{' '}
                <MathFormula tex="2\theta + 0.5 = 2.5" /> yields <MathFormula tex="\theta = 1.0" />.
              </p>
              <p>
                Remember the common misconception tested by options A and B: water-filling equalizes <em>absolute</em>{' '}
                MSE <MathFormula tex="\theta" /> across active bands, never relative SNR, and it never wastes bits
                pushing a band’s distortion below its own variance cap. Next, Section 8.2.2 connects this exact math to
                JPEG, Opus, Information Bottleneck, and 2024–2026 LLM quantization.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'media-codecs-and-sota-ai-vq',
      number: '8.2.2',
      title: 'Transform Coding (JPEG/Opus), Information Bottleneck & 2024–2026 LLM Vector Quantization',
      depth: 'sota',
      summary:
        'How DCT in JPEG and MDCT in Opus/AAC turn correlated signals into unequal-variance sub-bands for perceptual Reverse Water-Filling, Information Bottleneck & neural hyperprior codecs, 2024–2026 LLM weight/KV-cache Vector Quantization (QuIP# Lattice VQ, AQLM, KIVI), and RateDistortionWaterfillLab.',
      prerequisites: ['8.2.1'],
      terms: [
        'Discrete Cosine Transform (DCT)',
        'Modified Discrete Cosine Transform (MDCT)',
        'Information Bottleneck (IB)',
        'Lattice Vector Quantization (Lattice VQ)',
        'Key-Value (KV) Cache Quantization',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'transform-coding-jpeg-opus',
          title: 'Media Codecs: Discrete Cosine Transform (DCT), Modified Discrete Cosine Transform (MDCT) & Perceptual Masking',
          subtitle: 'How Joint Photographic Experts Group (JPEG) images and Opus / Advanced Audio Coding (AAC) audio turn correlated pixels and Pulse-Code Modulation (PCM) frames into uncorrelated sub-bands for Reverse Water-Filling and Asymmetric Numeral Systems (ANS) coding',
          tag: 'Production · Audio & Image Codecs',
          fragments: 2,
          takeaway:
            'Orthogonal transforms (DCT in JPEG, MDCT in Opus/AAC) diagonalize spatial/temporal correlation without losing entropy; psychovisual/psychoacoustic masking then weights water-filling thresholds to drop imperceptible high frequencies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TransformCodingPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Why DCT &amp; MDCT Enable Water-Filling</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Adjacent pixels or <strong>Pulse-Code Modulation (PCM)</strong> audio samples are heavily
                      correlated. The <strong>Discrete Cosine Transform (DCT)</strong> in{' '}
                      <strong>Joint Photographic Experts Group (JPEG)</strong> images (8×8 blocks) and the lapped{' '}
                      <strong>Modified Discrete Cosine Transform (MDCT)</strong> in <strong>Opus</strong> and{' '}
                      <strong>Advanced Audio Coding (AAC)</strong> approximate the uncorrelated frequency basis: signal
                      energy compacts into a few huge low-frequency variances <MathFormula tex="\sigma_1^2 \gg \sigma_k^2" />{' '}
                      while <MathFormula tex="|\det Q| = 1" /> preserves total differential entropy!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Psychovisual &amp; Psychoacoustic Masking
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Human eyes and ears tolerate far more error in high frequencies and near loud tones. Instead of
                      plain MSE, codecs weight perceptual error <MathFormula tex="\sum_i w_i (c_i - \hat{c}_i)^2" /> via
                      larger step sizes <MathFormula tex="\Delta_i" /> (JPEG tables, Opus bit-allocation), then pack
                      runs of quantized zeros using lossless entropy coders—<strong>Huffman</strong> or{' '}
                      <strong>Asymmetric Numeral Systems (ANS)</strong> (assigning shortest codes to common zeros)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every classic lossy media codec follows the exact four-stage pipeline sketched above. Real pixels and
                PCM audio waveforms violate Reverse Water-Filling’s independence assumption because neighboring samples
                are strongly correlated (often <MathFormula tex="\rho \approx 0.95" />). Stage 2 fixes that by applying
                an orthogonal rotation—DCT in JPEG/AVIF or lapped MDCT in Opus/AAC—which leaves total differential
                entropy unchanged (<MathFormula tex="|\det Q| = 1" />) while concentrating almost all signal energy
                into a handful of low-frequency coefficients.
              </p>
              <p>
                Once the signal sits in uncorrelated frequency bands with sharply unequal variances, Stage 3 runs a
                perceptually weighted version of Reverse Water-Filling. Quantizing high-frequency coefficients with
                large step sizes <MathFormula tex="\Delta_i" /> rounds weak details straight to zero—literally placing
                them below the perceptual waterline—while preserving sensitive low frequencies. Stage 4 then sweeps those
                sparse trailing zeros in zig-zag order and packs them tightly near their discrete entropy using Huffman
                or ANS lossless coding.
              </p>
              <p>
                Audio codecs prefer MDCT over plain non-overlapping block DCT for an acoustic reason: independent blocks
                produce audible clicks at frame edges once quantized. MDCT overlaps consecutive frames by 50% yet uses
                Time-Domain Aliasing Cancellation so the total coefficient count stays unchanged while boundary clicks
                vanish. Next, we see how modern neural codecs and 2-bit LLMs generalize this exact transform-plus-
                quantize recipe into 2024–2026 frontier AI systems.
              </p>
              <Callout kind="production" title="Chroma Subsampling Is Explicit Reverse Water-Filling">
                JPEG and H.265/AV1 convert RGB to YCbCr (luminance Y + chrominance Cb, Cr) and immediately downsample
                Cb/Cr 2× horizontally and vertically (4:2:0)—a textbook perceptual water-filling cut that allocates 4×
                more spatial sub-band precision to brightness than color.
              </Callout>
            </>
          ),
          terms: [
            'Discrete Cosine Transform (DCT)',
            'Modified Discrete Cosine Transform (MDCT)',
            'Asymmetric Numeral Systems (ANS)',
          ],
          references: [
            {
              label: 'The JPEG Still Picture Compression Standard',
              authors: 'Wallace, G. K.',
              venue: 'Communications of the ACM, 34(4)',
              year: 1991,
            },
            {
              label: 'Definition of the Opus Audio Codec (RFC 6716)',
              authors: 'Valin, J.-M., Vos, K. & Terriberry, T.',
              venue: 'IETF RFC 6716',
              year: 2012,
            },
          ],
        },
        {
          id: 'information-bottleneck-sota-llm',
          title: '2024–2026 SOTA: Information Bottleneck, Neural Codecs & LLM Vector Quantization',
          subtitle: 'From Information Bottleneck (IB) and Variational Autoencoder (VAE) codecs to 2-bit Large Language Model (LLM) Lattice Vector Quantization (Lattice VQ) & Key-Value (KV) Cache compression',
          tag: 'SOTA · 2024–2026 AI Compression',
          fragments: 3,
          takeaway:
            'Information Bottleneck generalizes R(D) to semantic relevance I(Z; Y), while 2024–2026 LLM inference uses Hadamard incoherence + 8D E8 Lattice VQ (QuIP#/AQLM) and sub-band KV-cache quantization (KIVI/PQCache) to approach Shannon’s R(D) frontier in GPU High Bandwidth Memory (HBM).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="2.0 Bits/Weight Compression on Standardized N(0, 1) Weights — MSE Distortion (Lower Is Better)"
                defaultScale="linear"
                items={[
                  {
                    label: '1D INT2 Scalar (4-level Lloyd–Max)',
                    sublabel: '2-bit integer (INT2) 1D intervals: 9.30 dB SQNR',
                    value: 0.1175,
                    displayValue: '0.1175 MSE',
                    tone: 'danger',
                  },
                  {
                    label: '8D E8 Lattice VQ (QuIP#, 16 bits / 8 dims)',
                    sublabel: 'Spherical 8D Voronoi cells + Hadamard: ~11.08 dB SQNR',
                    value: 0.078,
                    displayValue: '~0.0780 MSE',
                    tone: 'accent',
                  },
                  {
                    label: 'Shannon Gaussian R(D) Floor (2⁻²ᴿ)',
                    sublabel: 'Infinite-dim sphere packing ceiling: 12.04 dB SQNR',
                    value: 0.0625,
                    displayValue: '0.0625 MSE',
                    tone: 'ok',
                  },
                ]}
                footnote="At R = 2.0 bits/weight, 8D E8 Lattice VQ cuts MSE by ~34% vs. 1D INT2 scalar—closing most of the gap to Shannon’s 0.0625 floor without variable-length entropy decoding stalls."
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Information Bottleneck (IB) &amp; Neural Codecs</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Tishby’s <strong>Information Bottleneck (IB)</strong> solves{' '}
                      <MathFormula tex="\min_{p(z\mid x)} I(X; Z) - \beta I(Z; Y)" />: e.g., compress digit pixels{' '}
                      <MathFormula tex="X" /> into latent <MathFormula tex="Z" /> that keeps label{' '}
                      <MathFormula tex="Y" /> while discarding stroke jitter. Learned{' '}
                      <strong>Variational Autoencoder (VAE)</strong> codecs optimize{' '}
                      <MathFormula tex="R + \lambda D" /> directly with hyperprior entropy models!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. LLM 2-Bit Lattice VQ (QuIP# / AQLM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Decoding a 70B <strong>Large Language Model (LLM)</strong> is bound by{' '}
                      <strong>High Bandwidth Memory (HBM)</strong> bytes. <strong>QuIP#</strong> applies fast orthogonal
                      Hadamard rotations to spread outlier weights into near-Gaussian{' '}
                      <MathFormula tex="\mathcal{N}(0,\sigma^2)" /> vectors, then quantizes 8D blocks on the{' '}
                      <strong>E8 Lattice VQ</strong> grid at ~2 bits/weight (while <strong>AQLM</strong> sums multiple
                      learned VQ codebooks)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. KV-Cache Sub-Band Compression (KIVI / PQ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Long-context inference explodes the attention <strong>Key-Value (KV)</strong> cache.{' '}
                      <strong>KIVI</strong> exploits variance asymmetry—quantizing Keys per-channel and Values per-token
                      to <strong>2-bit integer (INT2)</strong>—while <strong>Product Quantization (PQ)</strong>{' '}
                      (e.g., PQCache) splits head vectors into unequal-energy sub-vectors!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two decades after classic Rate–Distortion shaped JPEG and Opus, the exact same ideas now dominate AI
                efficiency. First, Tishby’s Information Bottleneck replaces pixel MSE with task relevance: instead of
                faithfully reconstructing every smudge of a handwritten digit <MathFormula tex="X" />, it squeezes{' '}
                <MathFormula tex="I(X; Z)" /> as small as possible while keeping label information{' '}
                <MathFormula tex="I(Z; Y)" /> high, tuned by trade-off weight <MathFormula tex="\beta" />. Learned
                VAE image codecs extend this principle end-to-end, balancing learned bitrate against perceptual loss via{' '}
                <MathFormula tex="R + \lambda D" />.
              </p>
              <p>
                Second, serving a 70B LLM hits a brutal GPU memory-bandwidth wall: autoregressive decoding spends most
                of its time streaming weight matrices and attention KV-cache bytes out of HBM. The chart above compares
                three ways to spend <MathFormula tex="2.0" /> bits per standardized Gaussian weight. A 1D 4-level INT2
                scalar quantizer stalls at <MathFormula tex="0.1175" /> MSE (<MathFormula tex="9.30\text{ dB}" />).
                QuIP# closes most of the gap to Shannon’s <MathFormula tex="0.0625" /> floor (
                <MathFormula tex="12.04\text{ dB}" />) by applying an orthogonal Hadamard transform—the fast,
                multiplication-free cousin of JPEG’s DCT—to smear rare outlier weights into i.i.d. Gaussian vectors,
                then quantizing 8D blocks on the spherical E8 Gosset lattice (<MathFormula tex="\approx 0.078" /> MSE,{' '}
                <MathFormula tex="11.08\text{ dB}" />).
              </p>
              <p>
                Notice why fixed-rate Lattice VQ (QuIP#) and additive codebooks (AQLM) matter in GPU kernels: unlike
                variable-length Huffman/ANS bitstreams, fixed 16-bit indices for 8-weight blocks let warps dequantize
                straight from registers with zero serial decoding stalls. Now open the interactive lab next to explore
                reverse water-filling, differential scaling, the 1.53 dB scalar gap, and LLM 2-bit quantization
                hands-on.
              </p>
            </>
          ),
          terms: [
            'Information Bottleneck (IB)',
            'Lattice Vector Quantization (Lattice VQ)',
            'Key-Value (KV) Cache Quantization',
          ],
          references: [
            {
              label: 'The Information Bottleneck Method',
              authors: 'Tishby, N., Pereira, F. C. & Bialek, W.',
              venue: 'Allerton Conference on Communication, Control, and Computing',
              year: 1999,
            },
            {
              label: 'Variational Image Compression with a Scale Hyperprior',
              authors: 'Ballé, J., Minnen, D., Singh, S., Hwang, S. J. & Johnston, N.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2018,
            },
            {
              label: 'QuIP#: Even Better LLM Quantization with Hadamard Incoherence and Lattice Codebooks',
              authors: 'Tseng, A., Chee, J., Sun, Q., Kuleshov, V. & De Sa, C.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2024,
            },
            {
              label: 'Extreme Compression of Large Language Models via Additive Quantization (AQLM)',
              authors: 'Egiazarian, V., Panferov, A., Kuznedelev, D., Frantar, E., Babenko, A. & Alistarh, D.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2024,
            },
            {
              label: 'KIVI: A Tuning-Free Asymmetric 2bit Quantization for KV Cache',
              authors: 'Liu, Z., Yuan, J., Jin, H., Zhong, S., Xu, Z., Braverman, V., Chen, B. & Hu, X.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2024,
            },
          ],
        },
        {
          id: 'rate-distortion-waterfill-lab',
          title: 'Interactive Lab: Reverse Water-Filling, Differential Scaling & R(D) Frontier',
          subtitle: 'Predict–Observe–Explain (POE) across sub-band water-filling with live MSE budget D slider, differential entropy rescaling, JPEG DCT scalar penalty, and LLM 2-bit E8 Lattice VQ',
          tag: 'Interactive Lab · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Reverse Water-Filling allocates bits only to sub-bands above the distortion floor θ, while multi-dimensional VQ closes the +0.255 bits/dim scalar gap toward Shannon’s R(D) curve.',
          visual: <RateDistortionWaterfillLab />,
          notes: (
            <>
              <p>
                Use this interactive lab to turn all four pillars of Chapter 8 into physical intuition by making a
                prediction at Step 0 before stepping through the geometry and math. In Preset 1 (Reverse Water-Filling),
                watch the waterline <MathFormula tex="\theta" /> cap the four variance towers{' '}
                <MathFormula tex="[16, 4, 1, 0.25]" /> at budget <MathFormula tex="D = 3.25" />, then drag the live MSE
                slider upward and downward to see quiet bands smoothly drop to zero bits—and notice how much worse the
                equal-rate baseline performs at the exact same total bitrate.
              </p>
              <p>
                Presets 2 and 3 reinforce the twin invariants behind continuous information theory: Preset 2 shifts{' '}
                <MathFormula tex="h(Y)" /> by <MathFormula tex="+6.644" /> bits when switching meters to centimeters
                while proving <MathFormula tex="I(X; X+Z) = 1.161" /> bits cancels the shift identically, and Preset 3
                visualizes the <MathFormula tex="+0.255" /> bits/dim (<MathFormula tex="1.53\text{ dB}" />) gap separating
                1D scalar quantization from Shannon’s <MathFormula tex="R(D)" /> line. Finish in Preset 4 to compare 1D
                INT2 scalar (<MathFormula tex="0.1175" /> MSE) directly against 8D E8 Lattice VQ (
                <MathFormula tex="\approx 0.0780" /> MSE) and Shannon’s <MathFormula tex="0.0625" /> floor before taking
                the final diagnostic check.
              </p>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Reverse Water-Filling',
            'Rate–Distortion Function R(D)',
            'Lattice Vector Quantization (Lattice VQ)',
          ],
        },
        {
          id: 'check-rate-distortion-sota',
          title: 'Diagnostic Check: LLM 2-Bit Lattice VQ & Rate–Distortion Optimality',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Orthogonal Hadamard incoherence makes weights isotropic Gaussian without changing differential entropy, enabling multi-dimensional Lattice VQ (like 8D E8) to capture sphere-packing granular gain toward Shannon’s R(D) bound.',
          visual: (
            <CheckQuestion
              scenario="A Staff ML Systems Engineer is compressing a 70B-parameter Large Language Model (LLM) to 2.0 bits/weight to alleviate GPU High Bandwidth Memory (HBM) latency during token generation. Rather than per-weight 1D 2-bit integer (INT2) scalar quantization, the team adopts QuIP#: an orthogonal Hadamard rotation followed by 8-dimensional E8 Lattice Vector Quantization (Lattice VQ)."
              prompt="Information-theoretically, why does Hadamard rotation paired with 8D E8 Lattice VQ achieve dramatically lower Mean Squared Error (MSE) than 1D INT2 scalar quantization at the exact same 2.0 bits/weight?"
              options={[
                {
                  id: 'a',
                  label: 'Orthogonal Hadamard rotation reduces differential entropy h(W) by log₂(8) = 3 bits/weight before quantization',
                  detail: 'An orthogonal matrix has |det Q| = 1, so it strictly preserves differential entropy h(QW) = h(W)!',
                },
                {
                  id: 'b',
                  label: '8D E8 Lattice VQ violates Shannon’s Gaussian bound R(D) = ½ log₂(σ²/D) by correlating weights across layers',
                  detail: 'No code can beat Shannon’s R(D) bound; E8 Lattice VQ approaches R(D) from above.',
                },
                {
                  id: 'c',
                  label: 'Hadamard rotation turns outlier weights near-Gaussian, and 8D E8 spherical Voronoi cells capture space-filling granular gain toward R(D)',
                  detail: 'Incoherence eliminates scalar outlier range waste while 8D lattice sphere packing cuts second moment G from 1/12 (0.0833) toward 1/(2πe).',
                },
                {
                  id: 'd',
                  label: '1D INT2 scalar fails because Reverse Water-Filling requires dropping 75% of transformer layers to 0 bits',
                  detail: 'Reverse Water-Filling applies across unequal-variance sub-bands, not dropping 75% of entire transformer layers.',
                },
              ]}
              correctId="c"
              explanation="Hadamard incoherence is an orthogonal transform (|det H| = 1, preserving entropy) that spreads rare weight outliers evenly across coordinates so each 8D block looks i.i.d. Gaussian. Quantizing 8 coordinates jointly on the E8 Gosset lattice replaces inefficient 1D intervals (normalized second moment 1/12 = 0.0833) with near-spherical 8D Voronoi cells (0.0717), capturing most of the 1.53 dB space-filling gain toward Shannon’s R(D) = ½ log₂(σ²/D) limit!"
            />
          ),
          notes: (
            <>
              <p>
                Eliminating options A and B comes straight from the two core invariants of Chapter 8: an orthogonal
                Hadamard transform has <MathFormula tex="|\det H| = 1" />, so it preserves differential entropy rather
                than shrinking it, and no physical quantizer can ever cross below Shannon’s{' '}
                <MathFormula tex="R(D) = \frac{1}{2}\log_2(\sigma^2 / D)" /> floor.
              </p>
              <p>
                That brings the entire chapter full circle. From continuous differential entropy{' '}
                <MathFormula tex="h(X)" /> and Gaussian maximum entropy in AWGN channels, through Reverse Water-Filling
                in JPEG and Opus, to 8D E8 Lattice VQ in 2024–2026 LLM inference, every breakthrough hinges on the same
                geometry: turning correlated or outlier-heavy data into isotropic Gaussian vectors and packing space
                with spheres instead of hypercubes.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
