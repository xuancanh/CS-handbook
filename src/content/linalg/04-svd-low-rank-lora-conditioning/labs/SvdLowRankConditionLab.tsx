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

type PresetId = 'dominant-r1' | 'ill-cond-cliff' | 'pca-cloud' | 'lora-mla';
type PredictionChoice =
  | 'well-cond-dominant'
  | 'ill-cond-explode'
  | 'pca-98-variance'
  | 'lora-sub-1pct';

interface SvdPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  shapeLabel: string;
  sigma1: number;
  sigma2: number;
  kappa2: string;
  kappaNormal: string;
  rank1EnergyPct: string;
  rank1SpectralErr: string;
  /** Ellipse semi-axes in SVG pixels (max ~54px radius inside a 140x140 viewport) */
  rxSvg: number;
  rySvg: number;
  /** Output ellipse tilt in degrees */
  tiltDeg: number;
  isIllConditioned: boolean;
  /** Second panel metric bars: 4 singular values for visual spectrum */
  spectrumBars: { label: string; value: number; pct: number; kept: boolean }[];
  witnessLabel: string;
  verdictSummary: string;
  questionStem: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
}

const PRESETS: Record<PresetId, SvdPreset> = {
  'dominant-r1': {
    id: 'dominant-r1',
    title: 'Well-Conditioned 2×2 Map (σ₁ = 5.0, σ₂ = 1.0)',
    shortLabel: '1. Rank-1 Dominant',
    shapeLabel: 'A ∈ ℝ²ˣ² · σ₁ = 5.0, σ₂ = 1.0',
    sigma1: 5.0,
    sigma2: 1.0,
    kappa2: '5.0',
    kappaNormal: '25.0',
    rank1EnergyPct: '96.2%',
    rank1SpectralErr: '1.00',
    rxSvg: 54,
    rySvg: 12,
    tiltDeg: -28,
    isIllConditioned: false,
    spectrumBars: [
      { label: 'σ₁', value: 5.0, pct: 100, kept: true },
      { label: 'σ₂', value: 1.0, pct: 20, kept: false },
      { label: 'σ₃', value: 0.0, pct: 0, kept: false },
      { label: 'σ₄', value: 0.0, pct: 0, kept: false },
    ],
    witnessLabel: 'Eckart–Young–Mirsky: ‖A − A₁‖₂ = σ₂ = 1.00 · Energy = 25 / 26 = 96.2%',
    verdictSummary:
      'Well-conditioned (κ₂ = 5.0) and rank-1 approximation A₁ = σ₁u₁v₁ᵀ captures 96.2% of squared Frobenius energy with spectral error σ₂ = 1.00.',
    questionStem:
      'Matrix A ∈ ℝ²ˣ² maps the unit circle to an ellipse with semi-axes σ₁ = 5.0 and σ₂ = 1.0. Predict its condition number κ₂(A) and rank-1 Eckart–Young–Mirsky spectral error ‖A − A₁‖₂:',
    truth: 'well-cond-dominant',
    stepSummaries: [
      'Inspect the unit circle in ℝ² and the input coordinates before applying A = UΣVᵀ. Predict κ₂(A) = σ₁/σ₂ and the best rank-1 error ‖A − A₁‖₂.',
      'SVD rotates by Vᵀ, stretches the axes by Σ = diag(5.0, 1.0), and rotates by U (tilt −28°). The condition number is κ₂(A) = 5.0 / 1.0 = 5.0.',
      'Truncating to rank 1 drops σ₂ = 1.00. By Eckart–Young–Mirsky, A₁ = 5 u₁ v₁ᵀ achieves the exact minimum spectral error ‖A − A₁‖₂ = σ₂ = 1.00 and keeps 96.2% of ‖A‖_F².',
      'Verdict confirmed: κ₂(A) = 5.0 (mild anisotropy, less than 1 decimal digit lost) and rank-1 truncation retains 96.2% Frobenius energy.',
    ],
  },
  'ill-cond-cliff': {
    id: 'ill-cond-cliff',
    title: 'Ill-Conditioned Squashed Ellipse (σ₁ = 10.0, σ₂ = 0.05)',
    shortLabel: '2. Ill-Conditioned Cliff',
    shapeLabel: 'A ∈ ℝ²ˣ² · σ₁ = 10.0, σ₂ = 0.05',
    sigma1: 10.0,
    sigma2: 0.05,
    kappa2: '200.0',
    kappaNormal: '40,000',
    rank1EnergyPct: '99.997%',
    rank1SpectralErr: '0.05',
    rxSvg: 56,
    rySvg: 2.5,
    tiltDeg: -18,
    isIllConditioned: true,
    spectrumBars: [
      { label: 'σ₁', value: 10.0, pct: 100, kept: true },
      { label: 'σ₂', value: 0.05, pct: 2, kept: false },
      { label: 'σ₃', value: 0.0, pct: 0, kept: false },
      { label: 'σ₄', value: 0.0, pct: 0, kept: false },
    ],
    witnessLabel: 'Perturbation amplification: δx = (δb·u₂)/σ₂ = 0.05/0.05 = 1.00 (100% spike!)',
    verdictSummary:
      'Ill-conditioned (κ₂ = 200; normal equations κ₂(AᵀA) = 40,000!). Dividing by σ₂ = 0.05 amplifies tiny measurement noise δb by 200× unless truncated or regularized.',
    questionStem:
      'Matrix A ∈ ℝ²ˣ² has σ₁ = 10.0 and tiny σ₂ = 0.05. You solve Ax = b when b = 10 u₁ is perturbed by tiny noise δb = 0.05 u₂ (0.5% relative noise). Predict what happens to x = A⁻¹(b + δb):',
    truth: 'ill-cond-explode',
    stepSummaries: [
      'Inspect b = 10 u₁ plus tiny orthogonal noise δb = 0.05 u₂ (only 0.5% of ‖b‖). Predict κ₂(A), normal-equations κ₂(AᵀA), and the relative change in x.',
      'SVD reveals severe squashing: σ₁ = 10.0 vs. σ₂ = 0.05 gives κ₂(A) = 200, and forming AᵀA squares it to κ₂(AᵀA) = 40,000 (losing ~4.6 decimal digits)!',
      'Inverting A divides the u₂ noise component by σ₂ = 0.05: δx = (0.05 / 0.05) v₂ = 1.0 v₂, while true x = (10 / 10) v₁ = 1.0 v₁ — 100% relative solution error from 0.5% input noise!',
      'Verdict confirmed: tiny singular values turn A⁻¹ into a noise amplifier. Use Truncated SVD (zeroing σ₂ < rcond·σ₁) or Tikhonov damping σᵢ/(σᵢ² + λ).',
    ],
  },
  'pca-cloud': {
    id: 'pca-cloud',
    title: 'Centered PCA Data Matrix (σ₁ = 4.2, σ₂ = 0.6)',
    shortLabel: '3. PCA Data Cloud',
    shapeLabel: 'X̃ ∈ ℝⁿˣ² · σ₁ = 4.2, σ₂ = 0.6',
    sigma1: 4.2,
    sigma2: 0.6,
    kappa2: '7.0',
    kappaNormal: '49.0',
    rank1EnergyPct: '98.0%',
    rank1SpectralErr: '0.60',
    rxSvg: 54,
    rySvg: 8,
    tiltDeg: -34,
    isIllConditioned: false,
    spectrumBars: [
      { label: 'σ₁', value: 4.2, pct: 100, kept: true },
      { label: 'σ₂', value: 0.6, pct: 14.3, kept: false },
      { label: 'σ₃', value: 0.0, pct: 0, kept: false },
      { label: 'σ₄', value: 0.0, pct: 0, kept: false },
    ],
    witnessLabel: 'PCA Variance Kept (k=1): σ₁² / (σ₁² + σ₂²) = 17.64 / 18.00 = 98.0%',
    verdictSummary:
      'Direct SVD of centered X̃ finds principal direction v₁ without forming X̃ᵀX̃, and rank-1 Principal Component Analysis (PCA) preserves 98.0% of total variance.',
    questionStem:
      'A centered data matrix X̃ has singular values σ₁ = 4.2 and σ₂ = 0.6. Predict the exact fraction of total variance retained when projecting onto the top k = 1 principal component v₁:',
    truth: 'pca-98-variance',
    stepSummaries: [
      'Inspect the centered feature cloud X̃ with singular values σ₁ = 4.2 and σ₂ = 0.6. Predict the percentage of variance captured by the 1st principal component v₁.',
      'Direct SVD X̃ = UΣVᵀ extracts principal axes V without squaring κ₂(X̃) = 7.0 into κ₂(X̃ᵀX̃) = 49.0. Variances scale with σᵢ², not σᵢ!',
      'Computing squared singular values: σ₁² = 17.64 and σ₂² = 0.36 sum to 18.00. Projecting onto v₁ keeps 17.64 / 18.00 = 98.0% of variance!',
      'Verdict confirmed: 98.0% variance retained at 50% dimension reduction, and direct SVD avoids squaring condition numbers in floating-point arithmetic.',
    ],
  },
  'lora-mla': {
    id: 'lora-mla',
    title: '4096×4096 Transformer Weight Update & MLA Latent Rank r = 16',
    shortLabel: '4. LoRA & DeepSeek MLA',
    shapeLabel: 'ΔW ∈ ℝ⁴⁰⁹⁶ˣ⁴⁰⁹⁶ · Rank r = 16 Bottleneck',
    sigma1: 8.0,
    sigma2: 3.1,
    kappa2: '2.58 (eff.)',
    kappaNormal: '6.66',
    rank1EnergyPct: '99.4% (r≤16)',
    rank1SpectralErr: '0.08 (σ₁₇)',
    rxSvg: 54,
    rySvg: 10,
    tiltDeg: -22,
    isIllConditioned: false,
    spectrumBars: [
      { label: 'σ₁', value: 8.0, pct: 100, kept: true },
      { label: 'σ₄', value: 3.1, pct: 39, kept: true },
      { label: 'σ₁₆', value: 0.7, pct: 9, kept: true },
      { label: 'σ₁₇+', value: 0.08, pct: 2, kept: false },
    ],
    witnessLabel: 'LoRA Params: 2·16·4096 = 131,072 vs. 16,777,216 (0.78%) · Zero inference merge cost',
    verdictSummary:
      'Factoring ΔW = B A with rank r = 16 shrinks trainable parameters from 16.78M to 131K (0.78%) while preserving >99% spectral energy and merging into W₀ at zero latency.',
    questionStem:
      'A 4096 × 4096 Large Language Model (LLM) attention projection learns a Low-Rank Adaptation (LoRA) update ΔW = B A with rank r = 16. Predict the trainable parameter share relative to full fine-tuning:',
    truth: 'lora-sub-1pct',
    stepSummaries: [
      'Inspect a 4096 × 4096 dense weight update (16.78M parameters) versus a rank-16 outer-product adapter ΔW = BA. Predict the parameter fraction and spectral tail behavior.',
      'Empirical fine-tuning updates and Key–Value (KV) projections exhibit steep singular decay (σ₁ = 8.0 down to σ₁₇ ≈ 0.08), leaving 99%+ energy inside a tiny subspace.',
      'Factoring B ∈ ℝ⁴⁰⁹⁶ˣ¹⁶ and A ∈ ℝ¹⁶ˣ⁴⁰⁹⁶ requires 16 × (4096 + 4096) = 131,072 parameters — just 0.78% of dense 16.78M weights — and DeepSeek Multi-Head Latent Attention (MLA) absorbs W_UK into W_Q!',
      'Verdict confirmed: 0.78% trainable weights (< 1%), massive optimizer VRAM savings, and exact algebraic merge W = W₀ + (α/r)BA at inference.',
    ],
  },
};

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'well-cond-dominant', label: 'κ₂ = 5.0, rank-1 error ‖A − A₁‖₂ = 1.00 (96.2% energy)' },
  { id: 'ill-cond-explode', label: 'κ₂ = 200 (κ(AᵀA)=40,000), 0.5% noise → 100% spike in x' },
  { id: 'pca-98-variance', label: '98.0% variance kept (σ₁² / (σ₁² + σ₂²) = 17.64 / 18.00)' },
  { id: 'lora-sub-1pct', label: '0.78% trainable weights (131K / 16.78M), >99% energy kept' },
];

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. SVD (UΣVᵀ)',
  '3. Truncate / Perturb',
  '4. Verdict & Witness',
] as const;

export function SvdLowRankConditionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('dominant-r1');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.svd-anim-node',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showSvd = step >= 1;
  const showTrunc = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.isIllConditioned
    ? 'lab-banner--danger'
    : 'lab-banner--ok';

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = PREDICTION_OPTIONS.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  // SVG dimensions: keep all labels/boxes safely inside 820x286
  const svgW = 820;
  const svgH = 286;

  // Compute rotated endpoints for u1 and u2 inside output circle box centered at (302, 162)
  const outCx = 302;
  const outCy = 162;
  const rad = (preset.tiltDeg * Math.PI) / 180;
  const cosT = Math.cos(rad);
  const sinT = Math.sin(rad);
  const u1x = outCx + preset.rxSvg * cosT;
  const u1y = outCy + preset.rxSvg * sinT;
  const u2x = outCx - Math.max(preset.rySvg, 8) * sinT;
  const u2y = outCy + Math.max(preset.rySvg, 8) * cosT;

  return (
    <CustomLab
      title="Interactive Lab: Singular Value Decomposition (SVD), Rank-k Truncation, LoRA & Conditioning"
      badge="Spectral Geometry · Predict–Observe–Explain (POE)"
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
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector + Step Pills */}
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

        {/* POE Prediction Question Stem Directly ABOVE Predict: Buttons */}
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
            {PREDICTION_OPTIONS.map((opt) => (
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

        {/* Dual-Panel SVG: Left = Rotation-Stretch-Rotation Geometry, Right = Singular Spectrum & Truncation/Conditioning */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.74rem' }}>
              {showSvd ? `${preset.shapeLabel} · κ₂ = ${preset.kappa2}` : `${preset.shapeLabel} · predict κ₂ & error`}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`SVD geometric transformation and singular spectrum lab diagram for ${preset.title}`}
          >
            <defs>
              <marker id="svd-lab-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="svd-lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="svd-lab-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
            </defs>

            {/* Outer Container */}
            <rect
              x="8"
              y="8"
              width="804"
              height="270"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <line x1="408" y1="20" x2="408" y2="266" stroke="var(--border)" strokeWidth="1.2" />

            {/* LEFT PANEL: Geometric Unit Circle -> Ellipse under A = UΣV^T */}
            <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Geometric Action: Unit Circle → Σ-Stretched Ellipse (A = UΣVᵀ)
            </text>
            <text x="24" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {showSvd
                ? `Vᵀ aligns v₁,v₂ → Σ scales (σ₁=${preset.sigma1}, σ₂=${preset.sigma2}) → U rotates`
                : 'Step 1: Inspect unit ball S = {x : ‖x‖₂ = 1} before applying A'}
            </text>

            {/* Domain Unit Circle Box */}
            <g className="svd-anim-node">
              <rect x="24" y="60" width="160" height="170" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
              <text x="104" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                Domain: Unit Circle
              </text>
              <line x1="46" y1="154" x2="162" y2="154" stroke="var(--border-strong)" strokeWidth="1" />
              <line x1="104" y1="98" x2="104" y2="208" stroke="var(--border-strong)" strokeWidth="1" />
              <circle cx="104" cy="154" r="38" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
              {/* Orthonormal right singular vectors v1, v2 */}
              <line x1="104" y1="154" x2="132" y2="130" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#svd-lab-arr-ok)" />
              <text x="137" y="126" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                v₁
              </text>
              <line x1="104" y1="154" x2="80" y2="126" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#svd-lab-arr-warn)" />
              <text x="66" y="124" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                v₂
              </text>
              <text x="104" y="220" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                v₁ ⊥ v₂ (‖vᵢ‖₂ = 1)
              </text>
            </g>

            {/* Arrow from Domain to Codomain */}
            <line x1="188" y1="145" x2="216" y2="145" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#svd-lab-arr-acc)" />
            <text x="202" y="135" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              UΣVᵀ
            </text>

            {/* Codomain Ellipse Box */}
            <g className="svd-anim-node">
              <rect
                x="220"
                y="60"
                width="172"
                height="170"
                rx="8"
                fill={showSvd ? (preset.isIllConditioned ? 'var(--danger-soft)' : 'var(--ok-soft)') : 'var(--bg-subtle)'}
                stroke={showSvd ? (preset.isIllConditioned ? 'var(--danger)' : 'var(--ok)') : 'var(--border-strong)'}
                strokeWidth="1.4"
              />
              <text
                x="306"
                y="79"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={showSvd ? (preset.isIllConditioned ? 'var(--danger)' : 'var(--ok)') : 'var(--text)'}
              >
                {showSvd ? 'Codomain: Image Ellipse' : 'Codomain Image (?)'}
              </text>
              <line x1="234" y1="162" x2="378" y2="162" stroke="var(--border-strong)" strokeWidth="1" />
              <line x1="302" y1="96" x2="302" y2="212" stroke="var(--border-strong)" strokeWidth="1" />

              {showSvd ? (
                <>
                  <g transform={`translate(${outCx}, ${outCy}) rotate(${preset.tiltDeg})`}>
                    <ellipse
                      cx="0"
                      cy="0"
                      rx={preset.rxSvg}
                      ry={preset.rySvg}
                      fill={preset.isIllConditioned ? 'var(--danger-soft)' : 'var(--teal-soft)'}
                      stroke={preset.isIllConditioned ? 'var(--danger)' : 'var(--teal)'}
                      strokeWidth="2"
                    />
                  </g>
                  {/* Rank-1 projection line when truncated */}
                  {showTrunc && (
                    <line
                      x1={outCx - (preset.rxSvg + 8) * cosT}
                      y1={outCy - (preset.rxSvg + 8) * sinT}
                      x2={outCx + (preset.rxSvg + 8) * cosT}
                      y2={outCy + (preset.rxSvg + 8) * sinT}
                      stroke="var(--purple)"
                      strokeWidth="2.2"
                      strokeDasharray="4 2"
                    />
                  )}
                  <line x1={outCx} y1={outCy} x2={u1x} y2={u1y} stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#svd-lab-arr-ok)" />
                  <text x={u1x + 4} y={u1y - 4} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    σ₁u₁
                  </text>
                  <line x1={outCx} y1={outCy} x2={u2x} y2={u2y} stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#svd-lab-arr-warn)" />
                  <text x={u2x - 24} y={u2y - 4} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    σ₂u₂
                  </text>
                </>
              ) : (
                <text x="306" y="154" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Advance to Step 2
                </text>
              )}

              <text x="306" y="220" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showTrunc ? 'Dashed line = rank-1 A₁' : showSvd ? `κ₂ = σ₁/σ₂ = ${preset.kappa2}` : 'Semi-axes = σ₁, σ₂'}
              </text>
            </g>

            {/* Bottom Left Legend Strip */}
            <rect x="24" y="238" width="368" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="208" y="256" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {showSvd
                ? `A v₁ = ${preset.sigma1} u₁ · A v₂ = ${preset.sigma2} u₂ · κ₂(AᵀA) = ${preset.kappaNormal}`
                : 'Orthogonal U, V preserve lengths; only Σ scales energy'}
            </text>

            {/* RIGHT PANEL: Singular Spectrum Bars & Eckart-Young / Conditioning Metrics */}
            <text x="424" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Singular Spectrum Σ &amp; Optimal Rank-k / Conditioning Audit
            </text>
            <text x="424" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {showTrunc
                ? 'Eckart–Young–Mirsky keeps top-k bars; dropped tail sets error'
                : 'Step 2 reveals σᵢ heights; Step 3 applies rank-k cutoff'}
            </text>

            {/* Spectrum Bar Plot */}
            <g className="svd-anim-node">
              <rect x="424" y="60" width="372" height="122" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
              {preset.spectrumBars.map((bar, idx) => {
                const rowY = 74 + idx * 26;
                const barMaxW = 200;
                const w = showSvd ? Math.max(bar.pct > 0 ? 4 : 0, (bar.pct / 100) * barMaxW) : 0;
                const isDropped = showTrunc && !bar.kept && bar.value > 0;
                const barFill = isDropped
                  ? 'var(--danger)'
                  : bar.kept
                  ? 'var(--ok)'
                  : 'var(--border-strong)';
                return (
                  <g key={bar.label}>
                    <text x="438" y={rowY + 13} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {bar.label}
                    </text>
                    <rect x="478" y={rowY + 2} width={barMaxW} height="14" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                    {showSvd && w > 0 && (
                      <rect x="478" y={rowY + 2} width={w} height="14" rx="4" fill={barFill} />
                    )}
                    <text
                      x="688"
                      y={rowY + 13}
                      fontSize="9.4"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={isDropped ? 'var(--danger)' : showSvd ? 'var(--text-secondary)' : 'var(--text-muted)'}
                    >
                      {showSvd
                        ? `${bar.value.toFixed(2)}${isDropped ? ' (cut)' : bar.value > 0 && showTrunc ? ' (kept)' : ''}`
                        : '?'}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Metric Readout Cards */}
            <g className="svd-anim-node">
              <rect x="424" y="190" width="180" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
              <text x="436" y="207" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                Condition κ₂(A) = σ₁ / σᵣ
              </text>
              <text x="436" y="224" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showSvd ? `${preset.kappa2} (κ(AᵀA)=${preset.kappaNormal})` : 'Predict at Step 0'}
              </text>

              <rect x="614" y="190" width="182" height="42" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
              <text x="626" y="207" fontSize="9.2" fontWeight="700" fill="var(--purple)">
                Truncated Error &amp; Energy
              </text>
              <text x="626" y="224" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showTrunc ? `err=${preset.rank1SpectralErr} · ${preset.rank1EnergyPct}` : 'Advance to Step 3'}
              </text>
            </g>

            {/* Witness Footer Bar */}
            <rect
              x="424"
              y="238"
              width="372"
              height="28"
              rx="6"
              fill={
                !showVerdict
                  ? 'var(--bg-subtle)'
                  : preset.isIllConditioned
                  ? 'var(--danger-soft)'
                  : 'var(--ok-soft)'
              }
              stroke={
                !showVerdict
                  ? 'var(--border)'
                  : preset.isIllConditioned
                  ? 'var(--danger-border)'
                  : 'var(--ok-border)'
              }
            />
            <text
              x="610"
              y="256"
              textAnchor="middle"
              fontSize="9.3"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={!showVerdict ? 'var(--text-muted)' : preset.isIllConditioned ? 'var(--danger)' : 'var(--ok)'}
            >
              {showVerdict ? preset.witnessLabel : 'Step 4 verifies exact error / amplification witness'}
            </text>
          </svg>
        </div>

        {/* Step Explanation & POE Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && !preset.isIllConditioned && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.isIllConditioned && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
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
                  <strong>Verdict:</strong> {preset.verdictSummary}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Predicted "${PREDICTION_OPTIONS.find((o) => o.id === prediction)?.label}" vs. "${truthLabel}"`}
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
