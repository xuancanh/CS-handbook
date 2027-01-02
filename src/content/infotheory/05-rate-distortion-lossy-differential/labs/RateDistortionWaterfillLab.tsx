import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'reverse-waterfill'
  | 'diff-entropy-scale'
  | 'dct-vs-rd'
  | 'llm-vq-frontier';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  questionStem: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
  isOkVerdict: boolean;
  defaultBudgetD: number;
}

const BAND_VARIANCES = [16.0, 4.0, 1.0, 0.25] as const;
const BAND_NAMES = ['Band 1 (DC/Low)', 'Band 2 (Mid-Low)', 'Band 3 (Mid-High)', 'Band 4 (High)'] as const;

const PRESETS: Record<PresetId, LabPreset> = {
  'reverse-waterfill': {
    id: 'reverse-waterfill',
    shortLabel: '1. Reverse Water-Filling',
    title: 'Reverse Water-Filling Across 4 Unequal-Variance Sub-Bands',
    subtitle: 'Independent Gaussian bands σᵢ² = [16, 4, 1, 0.25] with total Mean Squared Error (MSE) budget D = 3.25',
    questionStem:
      'Given 4 independent Gaussian sub-bands with variances σᵢ² = [16, 4, 1, 0.25] and total Mean Squared Error (MSE) distortion budget D = 3.25, predict which bands receive positive bitrate Rᵢ > 0 under Shannon Reverse Water-Filling:',
    options: [
      { id: 'all-four', label: 'All 4 bands receive equal 0.75 bits each to share MSE fairly' },
      { id: 'only-b1-b2', label: 'Only Bands 1 & 2 get bits (θ = 1.0); Bands 3 & 4 drop to 0 bits' },
      { id: 'only-b4', label: 'High-variance Band 1 is dropped; tiny Band 4 gets most bits' },
    ],
    truth: 'only-b1-b2',
    stepSummaries: [
      'Inspect the 4 sub-band variance towers σᵢ² = [16.0, 4.0, 1.0, 0.25] (total variance 21.25). Predict how Reverse Water-Filling sets the water level θ and allocates bits under MSE budget D = 3.25.',
      'Lower the water level θ until ∑ min(θ, σᵢ²) = D = 3.25: at θ = 1.0, Bands 1–3 are capped at Dᵢ = 1.0 while Band 4 (σ₄² = 0.25 < θ) stays completely uncoded at D₄ = 0.25 (1.0 + 1.0 + 1.0 + 0.25 = 3.25).',
      'Compute optimal per-band rates Rᵢ = ½ log₂(σᵢ² / Dᵢ): Band 1 gets ½ log₂(16/1) = 2.000 bits, Band 2 gets ½ log₂(4/1) = 1.000 bit, and Bands 3 & 4 both receive 0.000 bits (total 3.000 bits).',
      'Optimal Reverse Water-Filling hits MSE = 3.25 using 3.000 bits total, whereas equal-rate allocation (0.75 bits/band) suffers MSE = 7.513 (>2.3× worse distortion at the exact same bitrate!).',
    ],
    verdictDetail:
      'Water level θ = 1.0 caps active bands at D₁=D₂=1.0 (R₁=2.0, R₂=1.0 bits) and drops Bands 3 & 4 to R=0 bits, cutting MSE from 7.513 to 3.250.',
    isOkVerdict: true,
    defaultBudgetD: 3.25,
  },
  'diff-entropy-scale': {
    id: 'diff-entropy-scale',
    shortLabel: '2. Differential Entropy Scale Trap',
    title: 'Differential Entropy Unit-Rescaling vs. Invariant Mutual Information',
    subtitle: 'Gaussian signal X ~ N(0, 1 m²) with noise Z ~ N(0, 0.25 m²), rescaled to centimeters Y = 100 X',
    questionStem:
      'A sensor voltage/distance X ~ N(0, 1 m²) is rescaled from meters to centimeters (Y = 100·X, so σ_Y = 100 cm) over the same noisy physical link. Predict what happens to differential entropy h(Y) vs. Mutual Information I(X; X+Z):',
    options: [
      { id: 'both-grow', label: 'Both h(Y) and link Mutual Information grow by +log₂(100) ≈ +6.64 bits' },
      { id: 'h-shifts-i-same', label: 'h(Y) jumps by +6.64 bits, while I(Y; Y+100Z) stays invariant at 1.161 bits' },
      { id: 'h-always-pos', label: 'Differential entropy is always ≥ 0 bits and unit-invariant like discrete H(X)' },
    ],
    truth: 'h-shifts-i-same',
    stepSummaries: [
      'Compare continuous signal X ~ N(0, 1) in meters against Y = 100·X in centimeters, plus Uniform[0, 0.25] whose Probability Density Function (PDF) height f(x) = 4 > 1. Predict how h(X) and I(X; X+Z) behave under unit rescaling.',
      'Apply Jacobian change-of-variables f_Y(y) = f_X(y/a)/|a|: differential entropy shifts by h(aX) = h(X) + log₂|a|. Going meters → cm adds +log₂(100) = +6.644 bits (2.047 → 8.691 bits); shrinking Uniform[0,1] → [0,0.25] flips h to −2.000 bits!',
      'Evaluate channel Mutual Information I(Y; Y + 100Z) = h(Y + 100Z) − h(100Z): both terms pick up +log₂(100), so the scale shift cancels identically! Signal-to-Noise Ratio (SNR) = 1/0.25 = 4 stays fixed.',
      'Invariant verified: differential entropy h(X) is NOT scale-invariant and CAN be negative, whereas Mutual Information I(X;Y) = ½ log₂(1 + SNR) = 1.161 bits and Rate–Distortion R(D) = ½ log₂(σ²/D) depend only on dimensionless ratios!',
    ],
    verdictDetail:
      'h(100X) = h(X) + log₂(100) = 8.691 bits (and h(U[0,0.25]) = −2.000 bits), while I(X; X+Z) = ½ log₂(1 + 4) = 1.161 bits is strictly scale-invariant.',
    isOkVerdict: false,
    defaultBudgetD: 3.25,
  },
  'dct-vs-rd': {
    id: 'dct-vs-rd',
    shortLabel: '3. DCT Scalar vs. Shannon R(D)',
    title: 'Transform Coding Scalar Quantization vs. Shannon R(D) Frontier',
    subtitle: 'Entropy-coded uniform scalar quantizer (step Δ, MSE = Δ²/12) on Gaussian Discrete Cosine Transform (DCT) coefficients',
    questionStem:
      'A Joint Photographic Experts Group (JPEG) Discrete Cosine Transform (DCT) encoder applies a uniform scalar quantizer of step Δ (high-rate MSE D = Δ²/12) followed by Huffman/ANS entropy coding to Gaussian coefficients. What fundamental rate gap separates it from Shannon’s R(D)?',
    options: [
      { id: 'exact-zero', label: '0.00 bits/sample — entropy coding achieves Shannon R(D) even in 1D' },
      { id: 'gap-0255', label: '+0.255 bits/sample (1.53 dB) space-filling gap of 1D intervals vs. n-spheres' },
      { id: 'double-rate', label: '2.00× higher bitrate because scalar quantizers halve variance per bit' },
    ],
    truth: 'gap-0255',
    stepSummaries: [
      'Inspect a 1D uniform scalar quantizer (interval width Δ, MSE = Δ²/12) vs. Shannon’s Gaussian bound R(D) = ½ log₂(σ²/D). Predict the minimum excess bitrate of 1D scalar quantization.',
      'Compute the entropy-coded scalar rate at high resolution: R_scalar(D) ≈ h(X) − log₂ Δ = ½ log₂(2πeσ²) − ½ log₂(12D) = ½ log₂(σ²/D) + ½ log₂(πe/6).',
      'Evaluate the constant offset: ½ log₂(πe/6) ≈ +0.255 bits/sample (equivalently 10·log₁₀(πe/6) ≈ 1.53 dB in Signal-to-Quantization-Noise Ratio, SQNR).',
      'Geometry explains why: 1D intervals (hypercubes in Rⁿ) pack less efficiently than n-dimensional spheres! Closing that 0.255-bit/dim gap requires grouping dimensions via Vector Quantization (VQ).',
    ],
    verdictDetail:
      '1D Entropy-Coded Scalar Quantization incurs ½ log₂(πe/6) ≈ +0.255 bits/sample (1.53 dB) granular penalty above Shannon’s Gaussian R(D).',
    isOkVerdict: true,
    defaultBudgetD: 3.25,
  },
  'llm-vq-frontier': {
    id: 'llm-vq-frontier',
    shortLabel: '4. LLM 2-Bit Lattice VQ',
    title: '2024–2026 SOTA: 2-Bit Large Language Model (LLM) Vector Quantization',
    subtitle: 'Comparing R = 2.0 bits/weight across INT2 Scalar, 8D E8 Lattice VQ (QuIP#), and Shannon’s R(D) bound',
    questionStem:
      'After Hadamard incoherence transforms make LLM weights nearly Gaussian N(0, 1), you compress to R = 2.0 bits/weight. Shannon’s R(D) sets the absolute floor MSE = 2^(-2R) = 0.0625. How do 1D INT2 scalar quantization and 8D E8 Lattice Vector Quantization (VQ) compare?',
    options: [
      { id: 'scalar-wins', label: '1D INT2 uniform scalar beats E8 Lattice VQ because 1D avoids Hadamard noise' },
      { id: 'vq-beats-scalar', label: '8D E8 Lattice VQ packs spheres in 8D to beat 1D INT2 by ~1.3–2× MSE toward 0.0625' },
      { id: 'both-below-shannon', label: 'Both achieve MSE < 0.0625 by storing codebook indices in FP16' },
    ],
    truth: 'vq-beats-scalar',
    stepSummaries: [
      'Compare 2.0 bits/weight quantizers on standardized Gaussian weights (σ² = 1): Shannon’s absolute R(D) floor at R = 2 bits/dim is D = 2⁻⁴ = 0.0625 (SQNR = 12.04 dB). Predict 1D INT2 vs. 8D E8 Lattice VQ.',
      'Check 1D 4-level INT2 scalar quantization (Lloyd–Max optimal 2-bit scalar): MSE = 0.1175 (SQNR = 9.30 dB), nearly 2× worse distortion than Shannon’s 0.0625 limit due to 1D interval geometry & zero entropy coding.',
      'Now pack 8 weights jointly into an 8D vector using the E8 Gosset Lattice (QuIP#, 16 bits / 8 dims = 2.0 bits/weight): E8’s spherical Voronoi cells cut normalized second moment from 1/12 (0.0833) down to 0.0717, hitting ~0.078 MSE (11.1 dB)!',
      'Staff ML takeaway: Hadamard incoherence + 8D E8 Lattice VQ (QuIP#) or Additive Multi-Codebook VQ (AQLM) closes most of the gap to Shannon’s R(D) curve without per-element entropy decoding stalls during GPU inference!',
    ],
    verdictDetail:
      'At 2.0 bits/weight (σ²=1), 8D E8 Lattice VQ (~0.078 MSE, 11.1 dB) dramatically beats 1D INT2 scalar (0.1175 MSE, 9.3 dB) and approaches Shannon’s 0.0625 floor (12.04 dB).',
    isOkVerdict: true,
    defaultBudgetD: 3.25,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Water Level / Geometry',
  '3. Rate & MSE Math',
  '4. Frontier Verdict',
] as const;

function solveWaterfill(variances: readonly number[], budgetD: number) {
  const totalVar = variances.reduce((a, b) => a + b, 0);
  const clampedD = Math.max(0.15, Math.min(totalVar, budgetD));

  // Exact piecewise-linear bisection for theta such that sum(min(theta, sigma_i^2)) = clampedD
  let lo = 0;
  let hi = Math.max(...variances);
  for (let iter = 0; iter < 50; iter++) {
    const mid = (lo + hi) / 2;
    const sum = variances.reduce((acc, v) => acc + Math.min(mid, v), 0);
    if (sum < clampedD) lo = mid;
    else hi = mid;
  }
  const theta = (lo + hi) / 2;
  const distortions = variances.map((v) => Math.min(theta, v));
  const rates = variances.map((v, i) =>
    v > distortions[i] + 1e-9 ? 0.5 * Math.log2(v / distortions[i]) : 0
  );
  const totalRate = rates.reduce((a, b) => a + b, 0);

  // Equal-rate baseline: same totalRate spread equally (totalRate / 4 per band)
  const rEq = totalRate / variances.length;
  const eqDistortions = variances.map((v) => v * Math.pow(2, -2 * rEq));
  const eqTotalMse = eqDistortions.reduce((a, b) => a + b, 0);

  return { theta, distortions, rates, totalRate, eqTotalMse, clampedD };
}

export function RateDistortionWaterfillLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('reverse-waterfill');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [budgetD, setBudgetD] = useState<number>(3.25);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const isCustomBudget = presetId === 'reverse-waterfill' && Math.abs(budgetD - preset.defaultBudgetD) > 0.01;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setBudgetD(PRESETS[id].defaultBudgetD);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.rd-lab-anim',
        { opacity: 0.62, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, budgetD, reducedMotion] }
  );

  const wf = solveWaterfill(BAND_VARIANCES, budgetD);
  const showGeometry = step >= 1;
  const showRates = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = preset.options.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  const bannerClass = !showVerdict
    ? ''
    : preset.isOkVerdict
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  // SVG dimensions
  const svgW = 820;
  const svgH = 264;

  return (
    <CustomLab
      title="Interactive Lab: Reverse Water-Filling, Differential Scaling & R(D) Frontier"
      badge="Rate–Distortion Lab · Predict–Observe–Explain (POE)"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
              setBudgetD(preset.defaultBudgetD);
            }}
            title="Reset preset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset & Step Selectors */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="step-pills">
            {(Object.keys(PRESETS) as PresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${presetId === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {PRESETS[id].shortLabel}
              </button>
            ))}
          </div>

          <div className="step-pills">
            {STEP_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* Step-0 POE Prediction Card (question stem directly ABOVE Predict: buttons) */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.78rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
            borderColor: 'var(--accent-border)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {preset.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Distortion Budget Slider for Preset 1 */}
        {presetId === 'reverse-waterfill' && (
          <div
            className="panel-box"
            style={{
              padding: '0.48rem 0.78rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <label
              className="slider-control"
              style={{ flex: '1 1 320px', flexDirection: 'row', alignItems: 'center', gap: '0.75rem' }}
            >
              <span className="mono" style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                MSE Budget D = {wf.clampedD.toFixed(2)}
              </span>
              <input
                type="range"
                min={0.6}
                max={12.0}
                step={0.05}
                value={budgetD}
                onChange={(e) => setBudgetD(parseFloat(e.target.value))}
              />
            </label>
            <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>Water level θ = {wf.theta.toFixed(3)}</span>
              {isCustomBudget && (
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => setBudgetD(preset.defaultBudgetD)}
                >
                  Restore D = 3.25
                </button>
              )}
            </div>
          </div>
        )}

        {/* Visualization Canvas */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
              flexWrap: 'wrap',
              gap: '0.4rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.subtitle}
            </span>
          </div>

          {presetId === 'reverse-waterfill' && (
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
              role="img"
              aria-label="Reverse water-filling across four unequal-variance Gaussian sub-bands"
            >
              {/* Left Panel: Sub-band Towers & Water Level */}
              <rect x="10" y="8" width="510" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.3" fontWeight="700" fill="var(--text)">
                Sub-Band Variance σᵢ² vs. Distortion Dᵢ = min(θ, σᵢ²)  (√-scaled height)
              </text>

              {/* Baseline */}
              <line x1="36" y1="196" x2="496" y2="196" stroke="var(--border-strong)" strokeWidth="1.4" />

              {BAND_VARIANCES.map((variance, idx) => {
                // Use log-compressed or sqrt height so [16, 4, 1, 0.25] all stay crisp and legible
                const heightScale = (val: number) => Math.max(8, Math.sqrt(val) * 34);
                const fullH = heightScale(variance);
                const distH = heightScale(wf.distortions[idx]);
                const barX = 56 + idx * 112;
                const barW = 58;
                const fullTop = 196 - fullH;
                const distTop = 196 - distH;
                const isActiveBand = wf.rates[idx] > 1e-4;

                return (
                  <g key={BAND_NAMES[idx]} className="rd-lab-anim">
                    {/* Coded signal energy (above water level, when active) */}
                    <rect
                      x={barX}
                      y={fullTop}
                      width={barW}
                      height={fullH}
                      rx="5"
                      fill={showGeometry && isActiveBand ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                      stroke={showGeometry && isActiveBand ? 'var(--accent)' : 'var(--border-strong)'}
                      strokeWidth="1.5"
                    />
                    {/* Retained MSE distortion water (bottom part up to min(theta, sigma^2)) */}
                    {showGeometry && (
                      <rect
                        x={barX}
                        y={distTop}
                        width={barW}
                        height={distH}
                        rx="4"
                        fill={isActiveBand ? 'var(--teal-soft)' : 'var(--warn-soft)'}
                        stroke={isActiveBand ? 'var(--teal)' : 'var(--warn)'}
                        strokeWidth="1.6"
                      />
                    )}
                    {/* Variance label above bar */}
                    <text
                      x={barX + barW / 2}
                      y={fullTop - 7}
                      textAnchor="middle"
                      fontSize="9.8"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      σ²={variance}
                    </text>

                    {/* Band index label */}
                    <text
                      x={barX + barW / 2}
                      y="214"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-secondary)"
                    >
                      Band {idx + 1}
                    </text>

                    {/* D_i and R_i readout pill */}
                    <text
                      x={barX + barW / 2}
                      y="231"
                      textAnchor="middle"
                      fontSize="8.9"
                      fontFamily="var(--font-mono)"
                      fill={showGeometry ? (isActiveBand ? 'var(--teal)' : 'var(--warn)') : 'var(--text-faint)'}
                    >
                      {showGeometry ? `D=${wf.distortions[idx].toFixed(2)}` : 'D = ?'}
                    </text>
                    <text
                      x={barX + barW / 2}
                      y="245"
                      textAnchor="middle"
                      fontSize="9.1"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={showRates ? (isActiveBand ? 'var(--accent)' : 'var(--text-muted)') : 'var(--text-faint)'}
                    >
                      {showRates ? `R=${wf.rates[idx].toFixed(2)}b` : 'R = ?'}
                    </text>
                  </g>
                );
              })}

              {/* Water-level line θ */}
              {showGeometry && (
                <g className="rd-lab-anim">
                  {(() => {
                    const thetaY = 196 - Math.max(8, Math.sqrt(wf.theta) * 34);
                    return (
                      <>
                        <line
                          x1="40"
                          y1={thetaY}
                          x2="500"
                          y2={thetaY}
                          stroke="var(--teal)"
                          strokeWidth="2"
                          strokeDasharray="5 3"
                        />
                        <rect x="372" y={Math.max(36, thetaY - 22)} width="128" height="19" rx="4" fill="var(--teal-soft)" stroke="var(--teal-border)" />
                        <text
                          x="436"
                          y={Math.max(49, thetaY - 9)}
                          textAnchor="middle"
                          fontSize="9.4"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="var(--teal)"
                        >
                          θ = {wf.theta.toFixed(2)}
                        </text>
                      </>
                    );
                  })()}
                </g>
              )}

              {/* Right Panel: Metrics Comparison */}
              <rect x="534" y="8" width="276" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="550" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Water-Filling Summary
              </text>

              <rect x="548" y="44" width="248" height="46" rx="7" fill={showGeometry ? 'var(--teal-soft)' : 'var(--bg-subtle)'} stroke={showGeometry ? 'var(--teal-border)' : 'var(--border)'} />
              <text x="560" y="62" fontSize="9.8" fontWeight="700" fill="var(--text-secondary)">Target MSE Budget ∑ Dᵢ</text>
              <text x="560" y="80" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showGeometry ? 'var(--teal)' : 'var(--text-faint)'}>
                {showGeometry ? `${wf.clampedD.toFixed(3)} (θ = ${wf.theta.toFixed(3)})` : '? (Reveal Step 2)'}
              </text>

              <rect x="548" y="98" width="248" height="46" rx="7" fill={showRates ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={showRates ? 'var(--accent-border)' : 'var(--border)'} />
              <text x="560" y="116" fontSize="9.8" fontWeight="700" fill="var(--text-secondary)">Optimal Rate ∑ Rᵢ</text>
              <text x="560" y="134" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showRates ? 'var(--accent)' : 'var(--text-faint)'}>
                {showRates ? `${wf.totalRate.toFixed(3)} bits (${(wf.totalRate / 4).toFixed(3)} b/dim)` : '? (Reveal Step 3)'}
              </text>

              <rect x="548" y="152" width="248" height="46" rx="7" fill={showVerdict ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={showVerdict ? 'var(--danger-border)' : 'var(--border)'} />
              <text x="560" y="170" fontSize="9.8" fontWeight="700" fill="var(--text-secondary)">Equal-Rate Baseline MSE</text>
              <text x="560" y="188" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--danger)' : 'var(--text-faint)'}>
                {showVerdict ? `${wf.eqTotalMse.toFixed(3)} vs. ${wf.clampedD.toFixed(3)} opt` : '? (Reveal Step 4)'}
              </text>

              <text x="550" y="220" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Bands with σᵢ² ≤ θ drop to Rᵢ = 0
              </text>
              <text x="550" y="236" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Active bands equalize Dᵢ = θ
              </text>
            </svg>
          )}

          {presetId === 'diff-entropy-scale' && (
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
              role="img"
              aria-label="Differential entropy rescaling and negative entropy versus scale-invariant mutual information"
            >
              {/* Left Card: Unit Scaling Trap */}
              <rect x="10" y="8" width="394" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--warn)">
                A. Differential Entropy h(X) Shifts With Units &amp; Can Be &lt; 0
              </text>

              {[
                { label: 'U[0, 0.25] (f=4 > 1)', val: showGeometry ? '−2.000 bits' : '? (Step 2)', barW: 36, xStart: 149, neg: true, tone: 'var(--danger)', soft: 'var(--danger-soft)' },
                { label: 'N(0, 1 m²) [meters]', val: showGeometry ? '+2.047 bits' : '? (Step 2)', barW: 36, xStart: 185, neg: false, tone: 'var(--accent)', soft: 'var(--accent-soft)' },
                { label: 'N(0, 100² cm²) [cm]', val: showGeometry ? '+8.691 bits' : '? (Step 2)', barW: 126, xStart: 185, neg: false, tone: 'var(--warn)', soft: 'var(--warn-soft)' },
              ].map((row, i) => {
                const y = 52 + i * 62;
                return (
                  <g key={row.label} className="rd-lab-anim">
                    <text x="26" y={y + 14} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {row.label}
                    </text>
                    <line x1="185" y1={y + 20} x2="185" y2={y + 44} stroke="var(--border-strong)" strokeWidth="1.4" />
                    <rect
                      x={showGeometry ? row.xStart : 185}
                      y={y + 22}
                      width={showGeometry ? row.barW : 16}
                      height="18"
                      rx="4"
                      fill={showGeometry ? row.soft : 'var(--bg-subtle)'}
                      stroke={showGeometry ? row.tone : 'var(--border)'}
                      strokeWidth="1.5"
                    />
                    <text
                      x={row.neg ? 196 : (showGeometry ? row.xStart + row.barW + 7 : 209)}
                      y={y + 35}
                      fontSize="9.4"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={showGeometry ? row.tone : 'var(--text-faint)'}
                    >
                      {row.val}
                    </text>
                  </g>
                );
              })}
              <text x="26" y="242" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Rule: h(aX) = h(X) + log₂|a|  (here +log₂ 100 = +6.644 bits)
              </text>

              {/* Right Card: Mutual Information Cancellation */}
              <rect x="416" y="8" width="394" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
              <text x="432" y="30" fontSize="11.5" fontWeight="700" fill="var(--ok)">
                B. Mutual Information I(X; Y) Cancels Unit Shifts
              </text>

              <rect x="434" y="48" width="358" height="58" rx="8" fill={showRates ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={showRates ? 'var(--accent-border)' : 'var(--border)'} />
              <text x="448" y="69" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Meters: I(X; X+Z) = h(X+Z) − h(Z)
              </text>
              <text x="448" y="90" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={showRates ? 'var(--accent)' : 'var(--text-faint)'}>
                {showRates ? '2.208 − 1.047 = ½ log₂(1 + 4) = 1.161 bits' : '? (Reveal at Step 3)'}
              </text>

              <rect x="434" y="118" width="358" height="58" rx="8" fill={showRates ? 'var(--teal-soft)' : 'var(--bg-subtle)'} stroke={showRates ? 'var(--teal-border)' : 'var(--border)'} />
              <text x="448" y="139" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Centimeters: I(100X; 100(X+Z))
              </text>
              <text x="448" y="160" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={showRates ? 'var(--teal)' : 'var(--text-faint)'}>
                {showRates ? '8.852 − 7.691 (+6.644 cancels) → 1.161 bits!' : '? (Reveal at Step 3)'}
              </text>

              <rect x="434" y="188" width="358" height="52" rx="8" fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
              <text x="448" y="209" fontSize="10" fontWeight="700" fill={showVerdict ? 'var(--ok)' : 'var(--text-faint)'}>
                {showVerdict ? 'Dimensionless Ratio Invariant:' : 'Invariant Summary (Step 4)'}
              </text>
              <text x="448" y="227" fontSize="9.6" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--text)' : 'var(--text-faint)'}>
                {showVerdict ? 'I(X;Y) ≥ 0 & R(D) = ½ log₂(σ²/D) never depend on units' : '?'}
              </text>
            </svg>
          )}

          {presetId === 'dct-vs-rd' && (
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
              role="img"
              aria-label="Rate versus SQNR comparing 1D entropy-coded scalar quantization against Shannon Gaussian rate-distortion frontier"
            >
              {/* Left: R(D) Curve Plot */}
              <rect x="10" y="8" width="468" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                SQNR (dB) vs. Bitrate R (bits/sample): 1D Scalar vs. Shannon R(D)
              </text>

              {/* Axes */}
              <line x1="62" y1="214" x2="452" y2="214" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="62" y1="214" x2="62" y2="48" stroke="var(--border-strong)" strokeWidth="1.4" />

              {/* Shannon R(D) ideal line: SQNR = 6.02 * R dB */}
              <line x1="62" y1="214" x2="430" y2="62" stroke="var(--ok)" strokeWidth="2.6" />
              <text x="330" y="64" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                Shannon R(D): 6.02·R dB
              </text>

              {/* 1D Scalar ECSQ line: SQNR = 6.02*R - 1.53 dB (shifted right by +0.255 bits = +23.5px) */}
              {showGeometry && (
                <g className="rd-lab-anim">
                  <line x1="85.5" y1="214" x2="430" y2="71.2" stroke="var(--accent)" strokeWidth="2.4" strokeDasharray="5 3" />
                  <text x="302" y="122" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    1D Scalar + ANS/Huffman
                  </text>
                </g>
              )}

              {/* Gap callout at R=3 */}
              {showRates && (
                <g className="rd-lab-anim">
                  <line x1="280" y1="124" x2="306" y2="124" stroke="var(--warn)" strokeWidth="2.4" />
                  <circle cx="280" cy="124" r="4" fill="var(--ok)" />
                  <circle cx="306" cy="124" r="4" fill="var(--accent)" />
                  <rect x="148" y="88" width="166" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                  <text x="231" y="104" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    +0.255 bits/dim (1.53 dB)
                  </text>
                </g>
              )}

              {/* Axis ticks */}
              <text x="54" y="218" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">0 dB</text>
              <text x="54" y="68" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">24 dB</text>
              <text x="62" y="232" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
              <text x="246" y="232" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">2.0 bits</text>
              <text x="430" y="232" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">4.0 bits</text>

              {/* Right Panel: Geometry Comparison */}
              <rect x="492" y="8" width="318" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="508" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Why 1D Cubes Lose to n-Spheres
              </text>

              <rect x="508" y="46" width="286" height="60" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
              <text x="520" y="66" fontSize="10" fontWeight="700" fill="var(--accent)">1D Uniform Scalar Interval ([-Δ/2, Δ/2])</text>
              <text x="520" y="85" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                {showGeometry ? 'Second moment G₁ = 1/12 ≈ 0.08333' : 'G₁ = ? (Step 2)'}
              </text>
              <text x="520" y="99" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showRates ? 'Penalty: ½ log₂(πe/6) = +0.255 bits/dim' : ''}
              </text>

              <rect x="508" y="116" width="286" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
              <text x="520" y="136" fontSize="10" fontWeight="700" fill="var(--ok)">∞-Dim Sphere Packing (Shannon R(D))</text>
              <text x="520" y="155" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                {showGeometry ? 'Second moment G_∞ = 1/(2πe) ≈ 0.05855' : 'G_∞ = ? (Step 2)'}
              </text>
              <text x="520" y="169" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showRates ? 'Ratio: (1/12)/(1/2πe) = πe/6 → 1.53 dB' : ''}
              </text>

              <rect x="508" y="186" width="286" height="54" rx="7" fill={showVerdict ? 'var(--teal-soft)' : 'var(--bg-subtle)'} stroke={showVerdict ? 'var(--teal-border)' : 'var(--border)'} />
              <text x="520" y="206" fontSize="9.6" fontWeight="700" fill={showVerdict ? 'var(--teal)' : 'var(--text-faint)'}>
                {showVerdict ? 'JPEG / Opus Engineering Move:' : 'Media Codec Takeaway (Step 4)'}
              </text>
              <text x="520" y="224" fontSize="9.1" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--text)' : 'var(--text-faint)'}>
                {showVerdict ? 'DCT/MDCT decorrelates; masking sets θᵢ' : '?'}
              </text>
            </svg>
          )}

          {presetId === 'llm-vq-frontier' && (
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
              role="img"
              aria-label="Comparison of 2-bit per weight MSE distortion for INT2 scalar, 8D E8 Lattice VQ, and Shannon Gaussian R(D) bound"
            >
              <rect x="10" y="8" width="800" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
                R = 2.0 Bits/Weight Compression on Standardized Gaussian Weights N(0, 1) — Lower MSE Is Better
              </text>

              {[
                {
                  name: '1D INT2 Scalar (4-level Lloyd–Max)',
                  mse: 0.1175,
                  sqnr: '9.30 dB',
                  w: 440,
                  tone: 'var(--danger)',
                  soft: 'var(--danger-soft)',
                  revealAt: 1,
                },
                {
                  name: '8D E8 Lattice VQ (QuIP#, 16b / 8 dims)',
                  mse: 0.078,
                  sqnr: '11.08 dB',
                  w: 292,
                  tone: 'var(--accent)',
                  soft: 'var(--accent-soft)',
                  revealAt: 2,
                },
                {
                  name: 'Shannon Gaussian R(D) Floor (2⁻²ᴿ)',
                  mse: 0.0625,
                  sqnr: '12.04 dB',
                  w: 234,
                  tone: 'var(--ok)',
                  soft: 'var(--ok-soft)',
                  revealAt: 0,
                },
              ].map((row, idx) => {
                const y = 56 + idx * 62;
                const visible = step >= row.revealAt;
                return (
                  <g key={row.name} className="rd-lab-anim">
                    <text x="28" y={y + 16} fontSize="10.5" fontWeight="700" fill="var(--text)">
                      {row.name}
                    </text>
                    <rect
                      x="28"
                      y={y + 24}
                      width={visible ? row.w : 24}
                      height="22"
                      rx="5"
                      fill={visible ? row.soft : 'var(--bg-subtle)'}
                      stroke={visible ? row.tone : 'var(--border)'}
                      strokeWidth="1.6"
                    />
                    <text
                      x={visible ? 28 + row.w + 12 : 62}
                      y={y + 39}
                      fontSize="10.2"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={visible ? row.tone : 'var(--text-faint)'}
                    >
                      {visible ? `MSE = ${row.mse.toFixed(4)} · SQNR = ${row.sqnr}` : '? (Reveal in later step)'}
                    </text>
                  </g>
                );
              })}

              <text x="28" y="242" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showVerdict
                  ? 'Hadamard incoherence rotates outliers into Gaussian vectors so E8 Lattice VQ hits within ~1 dB of Shannon R(D)!'
                  : 'Compare 1D scalar vs. 8D E8 sphere packing at fixed 2.0 bits/weight.'}
              </text>
            </svg>
          )}
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.isOkVerdict && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !preset.isOkVerdict && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong>{' '}
                {isCustomBudget && step >= 1
                  ? `Custom budget D = ${wf.clampedD.toFixed(2)}: water level θ = ${wf.theta.toFixed(3)} sets Dᵢ = [${wf.distortions.map((x) => x.toFixed(2)).join(', ')}] and optimal rates Rᵢ = [${wf.rates.map((x) => x.toFixed(2)).join(', ')}] bits (total ${wf.totalRate.toFixed(3)} bits vs. equal-rate MSE ${wf.eqTotalMse.toFixed(3)}).`
                  : preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong>{' '}
                  {isCustomBudget
                    ? `At D = ${wf.clampedD.toFixed(2)}, θ = ${wf.theta.toFixed(3)} allocates ${wf.totalRate.toFixed(3)} bits total (${wf.rates.filter((r) => r > 1e-4).length} active band(s)); equal-rate coding suffers MSE = ${wf.eqTotalMse.toFixed(3)}.`
                    : preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction differed (Expected: ${truthLabel})`}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
