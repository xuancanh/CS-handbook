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
      <text x="478" y="172" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Joint Source–Channel Theorem: Lossy feasible iff R(D) &lt; C!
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
  number: '5.2',
  title: 'Rate–Distortion Theory R(D) & Lossy Media / AI Vector Compression',
  summary:
    'Shannon’s Rate–Distortion function R(D), Gaussian quadratic bound ½ log₂(σ²/D), Reverse Water-Filling across unequal-variance sub-bands, Transform Coding (DCT/MDCT) & perceptual masking, Information Bottleneck, and 2024–2026 LLM Lattice Vector Quantization & KV-Cache compression.',
  status: 'ready',
  sections: [
    {
      id: 'rate-distortion-and-waterfilling',
      number: '5.2.1',
      title: 'Shannon’s Rate–Distortion R(D) & Reverse Water-Filling',
      depth: 'internals',
      summary:
        'Variational definition of R(D), exact Gaussian quadratic bound ½ log₂(σ²/D) and its 6.02 dB/bit rule, Karush–Kuhn–Tucker (KKT) derivation of Reverse Water-Filling across parallel frequency sub-bands, and the 0.255-bit/dim (1.53 dB) Vector Quantization granular gain.',
      prerequisites: ['5.1.1', '5.1.2'],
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
                  <div className="panel-box">
                    <div className="panel-box-title">1. Variational Definition of R(D)</div>
                    <MathFormula
                      tex="R(D) = \min_{p(\hat{x}\mid x):\,\mathbb{E}[d(X,\hat{X})] \le D} I(X; \hat{X})"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In lossless source coding, <MathFormula tex="\hat{X} = X" /> forces <MathFormula tex="I(X;X) = H(X)" />{' '}
                      (which diverges to <MathFormula tex="+\infty" /> for continuous PDFs!). Allowing expected{' '}
                      <strong>Mean Squared Error (MSE)</strong> <MathFormula tex="D = \mathbb{E}[(X-\hat{X})^2] &gt; 0" />{' '}
                      minimizes the mutual information between source and quantized representation over a test channel{' '}
                      <MathFormula tex="p(\hat{x}\mid x)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Backward Gaussian Test Channel &amp; 6.02 dB Rule
                    </div>
                    <MathFormula
                      tex="R(D) = \max\!\left(0,\; \frac{1}{2}\log_2\frac{\sigma^2}{D}\right) \iff D(R) = \sigma^2 \cdot 2^{-2R}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The optimal test channel writes <MathFormula tex="X = \hat{X} + Z_q" /> with{' '}
                      <MathFormula tex="\hat{X} \sim \mathcal{N}(0, \sigma^2 - D)" /> independent of error{' '}
                      <MathFormula tex="Z_q \sim \mathcal{N}(0, D)" />: <MathFormula tex="I(X;\hat{X}) = h(X) - h(Z_q) = \frac{1}{2}\log_2(\sigma^2/D)" />.
                      Every <MathFormula tex="+1" /> bit/sample multiplies <strong>Signal-to-Quantization-Noise Ratio (SQNR)</strong>{' '}
                      <MathFormula tex="\sigma^2 / D" /> by <MathFormula tex="4\times" /> (<MathFormula tex="+6.02\text{ decibels (dB)}" />)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why the Gaussian source is the <em>hardest</em> continuous source of variance{' '}
                <MathFormula tex="\sigma^2" /> to compress! For any non-Gaussian source <MathFormula tex="X" /> of
                variance <MathFormula tex="\sigma^2" />, <MathFormula tex="h(X) &lt; \frac{1}{2}\log_2(2\pi e\sigma^2)" />,
                so its Rate–Distortion curve satisfies Shannon’s Upper/Lower Sandwich:{' '}
                <MathFormula tex="h(X) - \frac{1}{2}\log_2(2\pi e D) \le R_X(D) \le \frac{1}{2}\log_2(\sigma^2/D)" />!
              </p>
              <Callout kind="invariant" title="Joint Source–Channel Coding Separation">
                Can you transmit an analog Gaussian sensor over an AWGN channel with distortion <MathFormula tex="D" />?
                Shannon’s separation theorem proves it is achievable if and only if <MathFormula tex="R(D) &lt; C" />,
                giving <MathFormula tex="\frac{1}{2}\log_2(\sigma^2/D) &lt; \frac{1}{2}\log_2(1 + \text{SNR}) \implies D &gt; \frac{\sigma^2}{1 + \text{SNR}}" />!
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
                  note: 'Adding inequality multipliers μᵢ(Dᵢ − σᵢ²) ≤ 0 handles bands that hit their ceiling Dᵢ = σᵢ² (zero bits allocated).',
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
                Notice why it is called <strong>Reverse</strong> Water-Filling! In <em>channel</em> capacity over colored
                noise (forward water-filling), you pour signal power <em>into</em> the cleanest low-noise vessels up to
                a water level <MathFormula tex="\nu" /> (<MathFormula tex="P_i = (\nu - N_i)^+" />). In{' '}
                <em>source</em> compression (reverse water-filling), you fill distortion <em>from the bottom up</em> to
                water level <MathFormula tex="\theta" /> (<MathFormula tex="D_i = \min(\theta, \sigma_i^2)" />), encoding
                only the signal energy poking <em>above</em> the waterline!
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
                    lines: [17, 18, 19, 20, 22, 23, 24, 25],
                    tag: '2.31× MSE Win',
                    explanation:
                      'At identical 3.000 bits total, spreading 0.75 bits equally across all 4 bands wastes bits on Band 4 (σ²=0.25) and suffers 7.513 MSE vs. 3.250 optimal!',
                  },
                  {
                    title: '4. High-Rate 1D Scalar Penalty (+0.255 bits/dim)',
                    lines: [27, 28, 29],
                    tag: 'Geometry Gap',
                    explanation:
                      'Even with optimal Huffman/ANS coding, 1D uniform scalar intervals have normalized second moment 1/12 vs. 1/(2πe) for n-spheres, costing ½ log₂(πe/6) = +0.255 bits/dim.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why 1D Scalar Quantizers Lose 1.53 dB</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A 1D uniform quantizer of step <MathFormula tex="\Delta" /> has high-rate MSE{' '}
                      <MathFormula tex="D = \Delta^2 / 12" /> and entropy-coded rate{' '}
                      <MathFormula tex="R_{\text{1D}} \approx h(X) - \log_2 \Delta = \frac{1}{2}\log_2(\sigma^2/D) + \frac{1}{2}\log_2(\pi e / 6)" />.
                      That <MathFormula tex="+0.255\text{ bits/dim}" /> (<MathFormula tex="1.53\text{ dB}" />) overhead
                      comes purely from tiling <MathFormula tex="\mathbb{R}^n" /> with hypercubes instead of spheres!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Vector Quantization (VQ) Space-Filling Gain
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Vector Quantization (VQ)</strong> quantizes blocks of <MathFormula tex="d" /> samples
                      jointly using spherical or lattice Voronoi cells (such as the 8D E8 lattice). Even for{' '}
                      <em>independent</em> Gaussian dimensions, VQ eliminates the hypercube corner waste and approaches{' '}
                      <MathFormula tex="R(D)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the <strong>three distinct gains</strong> of Vector Quantization (VQ) identified by Gersho &amp; Gray:
                (1) <em>Correlation gain</em> (captured cleanly by DCT/MDCT transform coding), (2) <em>Shape gain</em>{' '}
                (matching non-uniform PDF tails, captured by Huffman/ANS), and (3) <em>Space-filling / granular gain</em>{' '}
                (up to <MathFormula tex="1.53\text{ dB}" /> / <MathFormula tex="0.255\text{ bits/dim}" />, which ONLY
                multi-dimensional lattice/codebook VQ can capture!).
              </p>
            </>
          ),
          terms: ['Reverse Water-Filling', 'Vector Quantization (VQ)'],
        },
        {
          id: 'check-rate-distortion-waterfill',
          title: 'Diagnostic Check: Reverse Water-Filling Bit Allocation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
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
                Notice a quick mental check for water-filling problems: sort bands descending, test{' '}
                <MathFormula tex="\theta = \sigma_k^2" /> as a candidate water level, and see whether{' '}
                <MathFormula tex="\sum \min(\theta, \sigma_i^2)" /> is above or below <MathFormula tex="D" />. Here at{' '}
                <MathFormula tex="\theta = 0.5" />, sum is <MathFormula tex="0.5 + 0.5 + 0.5 = 1.5 &lt; 2.5" />; at{' '}
                <MathFormula tex="\theta = 4.0" />, sum is <MathFormula tex="4 + 4 + 0.5 = 8.5 &gt; 2.5" />; so{' '}
                <MathFormula tex="\theta \in (0.5, 4.0)" /> means exactly 2 active bands, giving{' '}
                <MathFormula tex="2\theta + 0.5 = 2.5 \implies \theta = 1.0" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'media-codecs-and-sota-ai-vq',
      number: '5.2.2',
      title: 'Transform Coding (JPEG/Opus), Information Bottleneck & 2024–2026 LLM Vector Quantization',
      depth: 'sota',
      summary:
        'How DCT in JPEG and MDCT in Opus/AAC turn correlated signals into unequal-variance sub-bands for perceptual Reverse Water-Filling, Information Bottleneck & neural hyperprior codecs, 2024–2026 LLM weight/KV-cache Vector Quantization (QuIP# Lattice VQ, AQLM, KIVI), and RateDistortionWaterfillLab.',
      prerequisites: ['5.2.1'],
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
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why DCT &amp; MDCT Enable Water-Filling</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Adjacent pixels or <strong>Pulse-Code Modulation (PCM)</strong> audio samples are heavily correlated.
                      The <strong>Discrete Cosine Transform (DCT)</strong> in{' '}
                      <strong>Joint Photographic Experts Group (JPEG)</strong> images (8×8 blocks) and the lapped{' '}
                      <strong>Modified Discrete Cosine Transform (MDCT)</strong> in <strong>Opus</strong> and{' '}
                      <strong>Advanced Audio Coding (AAC)</strong> approximate the data’s eigenbasis: energy compacts into
                      a few large low-frequency variances <MathFormula tex="\sigma_1^2 \gg \sigma_k^2" /> while{' '}
                      <MathFormula tex="|\det Q| = 1" /> preserves total differential entropy!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Psychovisual &amp; Psychoacoustic Masking
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Human eyes (contrast sensitivity) and ears (Bark-scale auditory masking) tolerate far more noise
                      in high frequencies and near loud tones. Instead of unweighted MSE, codecs minimize perceptual error{' '}
                      <MathFormula tex="\sum_i w_i (c_i - \hat{c}_i)^2" /> via large quantization steps{' '}
                      <MathFormula tex="\Delta_i" /> (JPEG quantization tables, Opus bit-allocation) followed by{' '}
                      <strong>Asymmetric Numeral Systems (ANS)</strong> or Huffman coding of the resulting sparse zeros!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>MDCT</strong> beats plain blockwise DCT for audio: a plain non-overlapping block
                transform creates audible &ldquo;blocking clicks&rdquo; at frame boundaries when quantized. MDCT overlaps
                consecutive frames by 50% yet still achieves critical sampling (Time-Domain Aliasing Cancellation) so it
                adds zero redundant coefficients while eliminating boundary discontinuities!
              </p>
              <Callout kind="production" title="Chroma Subsampling Is Explicit Reverse Water-Filling">
                JPEG and H.265/AV1 convert RGB to YCbCr (luminance Y + chrominance Cb, Cr) and immediately downsample
                Cb/Cr 2× horizontally and vertically (4:2:0)—a textbook perceptual water-filling cut that allocates 4×
                more spatial sub-band precision to luminance than color!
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
                    label: '8D E8 Lattice Vector Quantization (Lattice VQ) (QuIP#, 16b / 8 dims)',
                    sublabel: 'Spherical 8D Voronoi cells + Hadamard: 11.08 dB Signal-to-Quantization-Noise Ratio (SQNR)',
                    value: 0.078,
                    displayValue: '0.0780 MSE',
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
                  <div className="panel-box">
                    <div className="panel-box-title">1. Information Bottleneck (IB) &amp; Neural Codecs</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Tishby’s <strong>Information Bottleneck (IB)</strong> solves{' '}
                      <MathFormula tex="\min_{p(z\mid x)} I(X; Z) - \beta I(Z; Y)" />, replacing MSE with semantic
                      relevance to target <MathFormula tex="Y" />. Similarly, learned{' '}
                      <strong>Variational Autoencoder (VAE)</strong> image/video codecs optimize rate-distortion loss{' '}
                      <MathFormula tex="R + \lambda D" /> end-to-end with hyperprior entropy models!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. LLM 2-Bit Lattice VQ (QuIP# / AQLM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Decoding a 70B <strong>Large Language Model (LLM)</strong> is bound by{' '}
                      <strong>High Bandwidth Memory (HBM)</strong> bytes, not FLOPs. <strong>QuIP#</strong> applies fast
                      orthogonal Hadamard rotations so outlier weights become near-Gaussian <MathFormula tex="\mathcal{N}(0,\sigma^2)" />,
                      then quantizes 8D blocks on the <strong>E8 Lattice Vector Quantization (Lattice VQ)</strong> grid—hitting
                      ~2 bits/weight near <MathFormula tex="R(D)" /> (while <strong>AQLM</strong> uses additive VQ codebooks)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. KV-Cache Sub-Band Compression (KIVI / PQ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Long-context inference explodes the attention <strong>Key-Value (KV)</strong> cache.{' '}
                      <strong>KIVI</strong> exploits channel variance asymmetry—quantizing Keys per-channel and Values
                      per-token to <strong>2-bit integer (INT2)</strong>—while <strong>Product Quantization (PQ)</strong>{' '}
                      (e.g., PQCache) partitions head vectors into sub-vectors to match unequal attention-band energy!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Hadamard incoherence</strong> in QuIP# is the exact modern cousin of DCT in JPEG!
                Raw LLM weight matrices have rare massive outlier weights that blow up uniform quantization grids.
                Multiplying by a randomized orthogonal Hadamard matrix (<MathFormula tex="H W H^\top" />, computable in{' '}
                <MathFormula tex="O(n \log n)" /> additions without multiplications!) spreads outlier energy uniformly
                across coordinates—turning the weights into an i.i.d. Gaussian-like vector where E8 Lattice VQ achieves
                near-optimal Rate–Distortion!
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
          tag: 'Interactive Lab · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Reverse Water-Filling allocates bits only to sub-bands above the distortion floor θ, while multi-dimensional VQ closes the +0.255 bits/dim scalar gap toward Shannon’s R(D) curve.',
          visual: <RateDistortionWaterfillLab />,
          notes: (
            <>
              <p>
                Explore all four presets using the Step-0 <strong>Predict–Observe–Explain (POE)</strong> loop:
              </p>
              <ol>
                <li>
                  <strong>Reverse Water-Filling:</strong> Predict which of the 4 sub-bands (<MathFormula tex="\sigma^2 = [16, 4, 1, 0.25]" />)
                  drop to 0 bits at <MathFormula tex="D = 3.25" />, then drag the live MSE Budget <MathFormula tex="D" />{' '}
                  slider to watch <MathFormula tex="\theta" /> rise and swallow Band 3, then Band 2!
                </li>
                <li>
                  <strong>Differential Entropy Scale Trap:</strong> Watch meters → centimeters shift{' '}
                  <MathFormula tex="h(Y)" /> by <MathFormula tex="+6.644\text{ bits}" /> while{' '}
                  <MathFormula tex="I(X; X+Z) = 1.161\text{ bits}" /> remains strictly invariant.
                </li>
                <li>
                  <strong>DCT Scalar vs. Shannon R(D):</strong> Inspect why 1D uniform intervals incur{' '}
                  <MathFormula tex="+0.255\text{ bits/dim}" /> (<MathFormula tex="1.53\text{ dB}" />) above <MathFormula tex="R(D)" />.
                </li>
                <li>
                  <strong>LLM 2-Bit Lattice VQ:</strong> Compare 1D INT2 scalar (<MathFormula tex="0.1175" /> MSE) against
                  8D E8 Lattice VQ (<MathFormula tex="0.0780" /> MSE) and Shannon’s <MathFormula tex="0.0625" /> floor!
                </li>
              </ol>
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
          tag: 'Retrieval Check · Section 5.2.2',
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
                Notice the unified arc across all of Chapter 5: from differential entropy <MathFormula tex="h(X)" /> and
                Gaussian max-entropy (<MathFormula tex="\frac{1}{2}\ln(2\pi e\sigma^2)" />) in AWGN channels, to
                Gaussian Rate–Distortion <MathFormula tex="R(D) = \frac{1}{2}\log_2(\sigma^2/D)" />, Reverse
                Water-Filling in JPEG/Opus, and 8D E8 Lattice VQ in 2024–2026 LLM inference—every single system is
                governed by the exact same <MathFormula tex="\pi e / 6" /> (<MathFormula tex="1.53\text{ dB}" />) sphere
                versus hypercube geometry!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
