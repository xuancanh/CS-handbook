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
  | 'lr-cliff'
  | 'armijo-backtrack'
  | 'saddle-damping'
  | 'wolfe-secant';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  predictionPrompt: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
  isOkVerdict: boolean;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'lr-cliff': {
    id: 'lr-cliff',
    shortLabel: '1. Learning-Rate Cliff (η > 2/L)',
    title: 'Fixed Learning-Rate Cliff: Stability Ceiling η < 2/L',
    subtitle: 'f(x) = 5x²  (L = 10, 2/L = 0.20)  starting at x₀ = 2.0',
    predictionPrompt:
      'On f(x) = 5x² (smoothness L = 10, stability ceiling 2/L = 0.20), starting from x₀ = 2.0, what happens to fixed-step Gradient Descent (GD) when learning rate η = 0.22?',
    options: [
      { id: 'crawl', label: 'Slow monotone crawl toward x* = 0' },
      { id: 'exact', label: 'Converges to x* = 0 in 1 step' },
      { id: 'diverge', label: 'Oscillating exponential divergence (|1 − ηL| = 1.2 > 1)' },
    ],
    truth: 'diverge',
    stepSummaries: [
      'Inspect f(x) = 5x² (L = 10) at x₀ = 2.0 (f(x₀) = 20.0) and compare three step sizes: η = 0.02 (tiny), η = 0.10 (1/L), and η = 0.22 (> 2/L = 0.20). Predict the η = 0.22 trajectory.',
      'Compute the exact 1-step multiplier r = 1 − ηL: η = 0.02 shrinks by 0.80× (x₁ = 1.60), η = 0.10 hits 0.00× (x₁ = 0.0), while η = 0.22 flips sign with r = −1.20× (x₁ = −2.40, f = 28.8 > 20.0)!',
      'Trace k = 0..4 iterations: η = 0.02 crawls (2.0 → 1.60 → 1.28 → 1.02 → 0.82), η = 0.10 stops at x* = 0, while η = 0.22 explodes across the parabola (2.0 → −2.40 → +2.88 → −3.46 → +4.15).',
      'Divergence Confirmed! Any fixed η ≥ 2/L violates |1 − ηL| < 1 along the steepest curvature L, causing Gradient Descent (GD) iterates and objective loss to blow up exponentially.',
    ],
    verdictSummary:
      'η = 0.22 > 2/L = 0.20 gives |1 − ηL| = 1.20 > 1, growing f(x_k) from 20.0 to 86.0 in 4 steps; safe descent requires 0 < η < 2/L.',
    isOkVerdict: false,
  },
  'armijo-backtrack': {
    id: 'armijo-backtrack',
    shortLabel: '2. Armijo Backtracking',
    title: 'Armijo Sufficient-Decrease Backtracking Line Search',
    subtitle: 'f(x) = 1.5x², x₀ = 1.0, d₀ = −3.0, c₁ = 0.35, α₀ = 1.0, β = 0.5',
    predictionPrompt:
      'With initial step α₀ = 1.0, shrink factor β = 0.5, and Armijo slope c₁ = 0.35 on φ(α) = f(x₀ + αd₀) = 1.5(1 − 3α)², which step size α is first ACCEPTED?',
    options: [
      { id: 'a-10', label: 'α = 1.00 (initial trial passes immediately)' },
      { id: 'a-05', label: 'α = 0.50 (accepted because φ(0.5) < φ(0))' },
      { id: 'a-025', label: 'α = 0.25 (after rejecting α = 1.00 and α = 0.50)' },
    ],
    truth: 'a-025',
    stepSummaries: [
      'Inspect φ(α) = 1.5(1 − 3α)² (blue) vs. the Armijo sufficient-decrease line ℓ(α) = 1.50 − 3.15α (dashed). Predict which power-of-0.5 trial step first satisfies φ(α) ≤ ℓ(α).',
      'Probe 1 (α = 1.00): x = −2.0 gives φ(1.00) = 6.00 > ℓ(1.00) = −1.65. Huge overshoot! Reject α = 1.00 and shrink α ← 0.5 × 1.00 = 0.50.',
      'Probe 2 (α = 0.50): x = −0.5 gives φ(0.50) = 0.375. Even though 0.375 < φ(0) = 1.50, it STILL exceeds ℓ(0.50) = −0.075! Reject α = 0.50 and shrink α ← 0.25.',
      'Probe 3 (α = 0.25) ACCEPTED! φ(0.25) = 0.094 ≤ ℓ(0.25) = 0.713, guaranteeing significant decrease in 3 function evaluations without knowing L globally.',
    ],
    verdictSummary:
      'α = 1.00 (6.00 > −1.65) and α = 0.50 (0.375 > −0.075) fail Armijo; α = 0.25 (0.094 ≤ 0.713) passes sufficient decrease.',
    isOkVerdict: true,
  },
  'saddle-damping': {
    id: 'saddle-damping',
    shortLabel: '3. Saddle Trap vs. Damping',
    title: 'Indefinite Hessian Saddle Trap vs. Levenberg–Marquardt (LM) Damping',
    subtitle: 'f(x₁, x₂) = ½x₁² − 2x₂²  at x₀ = (0.4, 0.5),  H = diag(1, −4)',
    predictionPrompt:
      'At x₀ = (0.4, 0.5) on saddle surface f(x₁, x₂) = ½x₁² − 2x₂² (H = diag(1, −4)), where does the UNDAMPED Newton step d = −H⁻¹∇f(x₀) move?',
    options: [
      { id: 'escape', label: 'Downhill along −x₂ away from the saddle ridge' },
      { id: 'saddle', label: 'Uphill straight into saddle (0, 0), raising f from −0.42 to 0.00' },
      { id: 'cycle', label: 'Orthogonal to the gradient with zero change in f' },
    ],
    truth: 'saddle',
    stepSummaries: [
      'Inspect saddle contours f(x₁, x₂) = ½x₁² − 2x₂² around (0, 0): positive curvature +1 along x₁, negative curvature −4 along x₂. At x₀ = (0.4, 0.5), f(x₀) = −0.42. Predict undamped Newton’s step.',
      'Evaluate gradient & Hessian: ∇f(x₀) = (0.4, −2.0) and H = diag(1, −4) is INDEFINITE (λ₂ = −4 < 0). Undamped Newton computes d_N = −H⁻¹∇f = (−0.4, −0.5).',
      'Check directional derivative: ∇f(x₀)ᵀ d_N = (0.4)(−0.4) + (−2.0)(−0.5) = +0.84 > 0! Newton points UPHILL straight to the saddle (0, 0), whereas Levenberg–Marquardt (LM) damping (H + 6I) = diag(7, 2) ≻ 0 steps downhill to (0.34, 1.50)!',
      'Saddle Trap Exposed! Undamped Newton seeks any stationary point (∇f = 0) regardless of curvature sign; adding τI with τ > |λ_min| restores H + τI ≻ 0 and guarantees descent (f drops −0.42 → −4.44).',
    ],
    verdictSummary:
      'Undamped Newton jumps uphill to saddle (0, 0) (∇fᵀd_N = +0.84 > 0); LM shift (H + 6I) ≻ 0 yields descent to f = −4.44.',
    isOkVerdict: false,
  },
  'wolfe-secant': {
    id: 'wolfe-secant',
    shortLabel: '4. Wolfe Curvature & BFGS',
    title: 'Wolfe Curvature Condition & Secant Positivity (sᵀy > 0)',
    subtitle: 'f(x) = ½x², x₀ = 2, d₀ = −2 ⇒ φ(α) = 2(1 − α)², c₁ = 0.1, c₂ = 0.5',
    predictionPrompt:
      'At candidate step α = 0.05, Armijo sufficient decrease passes (φ(0.05) = 1.805 ≤ 1.98), yet the slope is φ′(0.05) = −3.80 < c₂φ′(0) = −2.00. Why does Wolfe line search reject α = 0.05?',
    options: [
      { id: 'too-short', label: 'Step is too short (slope barely flattened; risks stalling & weak curvature)' },
      { id: 'overshoot', label: 'Step overshot the minimum and climbed uphill' },
      { id: 'hessian-neg', label: 'Exact Hessian became negative definite at α = 0.05' },
    ],
    truth: 'too-short',
    stepSummaries: [
      'Inspect φ(α) = 2(1 − α)² (blue) with initial slope φ′(0) = −4.0. Both α = 0.05 and α = 0.60 lie below the Armijo line ℓ(α) = 2.0 − 0.4α. Predict why Wolfe rejects α = 0.05.',
      'Check Armijo at α = 0.05: φ(0.05) = 1.805 ≤ 1.98 passes, because c₁ = 0.1 is easy to satisfy for tiny steps. However, progress is minuscule and the slope remains steep.',
      'Check Wolfe Curvature φ′(α) ≥ c₂φ′(0) = −2.00: at α = 0.05, φ′(0.05) = −3.80 < −2.00 (FAILS!). At α = 0.60, φ′(0.60) = −1.60 ≥ −2.00 (PASSES!) and secant curvature sᵀy = (−1.20)(−1.20) = +1.44 > 0.',
      'Wolfe Balances Progress & BFGS Stability! Rejecting tiny steps avoids stalling while guaranteeing s_kᵀ y_k ≥ (c₂ − 1)α_k ∇f_kᵀ d_k > 0 so Broyden–Fletcher–Goldfarb–Shanno (BFGS) inverse Hessians stay positive definite.',
    ],
    verdictSummary:
      'α = 0.05 passes Armijo but fails Wolfe slope (−3.80 < −2.00); α = 0.60 satisfies both conditions and guarantees sᵀy = +1.44 > 0.',
    isOkVerdict: true,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Curvature / Probe',
  '3. Trace & Compare',
  '4. Verdict & Bound',
] as const;

export function GradientDescentLineSearchLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('lr-cliff');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showStep1 = step >= 1;
  const showStep2 = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.gdlab-anim',
        { opacity: 0.45, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.26, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const bannerClass = !showVerdict
    ? ''
    : preset.isOkVerdict
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Interactive Lab: Step-Size Cliffs, Armijo–Wolfe Line Search & Saddle Damping"
      badge="Step-0 POE · Calculus & Descent"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Preset Selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.45rem' }}>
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
        </div>

        {/* Step Pills */}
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

        {/* Prediction Question Stem Directly ABOVE Predict: Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ fontSize: '0.83rem', fontWeight: 600, color: 'var(--text)' }}>
            {preset.predictionPrompt}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                marginRight: '0.15rem',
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

        {/* SVG Visualization Canvas */}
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

          <svg
            viewBox="0 0 820 296"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive visualization for ${preset.title}`}
          >
            <defs>
              <marker id="gdlab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="gdlab-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="gdlab-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="gdlab-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
            </defs>

            {/* Left & Right Panel Containers */}
            <rect x="12" y="10" width="496" height="276" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <rect x="520" y="10" width="288" height="276" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />

            {/* PRESET 1: LEARNING-RATE CLIFF */}
            {presetId === 'lr-cliff' && (() => {
              // x in [-4.3, 4.3] -> [52, 478], y = 5*x^2 in [0, 92] -> [254, 48]
              const mapX = (x: number) => 265 + x * 49.5;
              const mapY = (y: number) => 254 - Math.min(92, y) * 2.22;

              const curvePts: string[] = [];
              for (let x = -4.2; x <= 4.21; x += 0.15) {
                curvePts.push(`${mapX(x).toFixed(1)},${mapY(5 * x * x).toFixed(1)}`);
              }

              const divergeXs = [2.0, -2.4, 2.88, -3.456, 4.147];
              const crawlXs = [2.0, 1.6, 1.28, 1.024, 0.819];

              return (
                <>
                  <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
                    1D Quadratic f(x) = 5x² (L = 10, Stability Limit 2/L = 0.20)
                  </text>

                  {/* Axes */}
                  <line x1="46" y1={mapY(0)} x2="486" y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapX(0)} y1="42" x2={mapX(0)} y2="262" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="488" y={mapY(0) + 4} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x</text>
                  <text x={mapX(0) + 6} y="50" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">f(x)</text>

                  {/* Parabola */}
                  <polyline fill="none" stroke="var(--accent)" strokeWidth="2.3" points={curvePts.join(' ')} />

                  {/* Minimum & Start */}
                  <circle cx={mapX(0)} cy={mapY(0)} r="4.5" fill="var(--ok)" />
                  <text x={mapX(0) + 7} y="272" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    x* = 0
                  </text>
                  <circle cx={mapX(2.0)} cy={mapY(20)} r="5" fill="var(--accent)" />
                  <text x={mapX(2.0) + 8} y={mapY(20) + 4} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    x₀ = 2.0
                  </text>

                  {/* Step 1: First step comparison */}
                  {showStep1 && (
                    <g className="gdlab-anim">
                      {/* Crawl k=1 */}
                      <line x1={mapX(2.0)} y1={mapY(20)} x2={mapX(1.6)} y2={mapY(12.8)} stroke="var(--warn)" strokeWidth="2" markerEnd="url(#gdlab-arr-warn)" />
                      <circle cx={mapX(1.6)} cy={mapY(12.8)} r="4" fill="var(--warn)" />
                      {/* Optimal 1/L k=1 */}
                      <line x1={mapX(2.0)} y1={mapY(20)} x2={mapX(0)} y2={mapY(0)} stroke="var(--ok)" strokeWidth="2.1" strokeDasharray="4 2" markerEnd="url(#gdlab-arr-ok)" />
                      {/* Divergent k=1 */}
                      <line x1={mapX(2.0)} y1={mapY(20)} x2={mapX(-2.4)} y2={mapY(28.8)} stroke="var(--danger)" strokeWidth="2.3" markerEnd="url(#gdlab-arr-danger)" />
                      <circle cx={mapX(-2.4)} cy={mapY(28.8)} r="4.5" fill="var(--danger)" />
                      <text x={mapX(-2.4) - 6} y={mapY(28.8) - 8} textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        x₁ = −2.40 (f=28.8)
                      </text>
                    </g>
                  )}

                  {/* Step 2+: Multi-step trajectory */}
                  {showStep2 && (
                    <g className="gdlab-anim">
                      {/* Crawl polyline */}
                      <polyline
                        fill="none"
                        stroke="var(--warn)"
                        strokeWidth="1.9"
                        strokeDasharray="3 2"
                        points={crawlXs.map((x) => `${mapX(x).toFixed(1)},${mapY(5 * x * x).toFixed(1)}`).join(' ')}
                      />
                      {crawlXs.slice(2).map((x, idx) => (
                        <circle key={`cr-${idx}`} cx={mapX(x)} cy={mapY(5 * x * x)} r="3.2" fill="var(--warn)" />
                      ))}
                      {/* Diverge polyline */}
                      <polyline
                        fill="none"
                        stroke="var(--danger)"
                        strokeWidth="2.2"
                        points={divergeXs.map((x) => `${mapX(x).toFixed(1)},${mapY(5 * x * x).toFixed(1)}`).join(' ')}
                      />
                      {divergeXs.slice(2).map((x, idx) => (
                        <circle key={`dv-${idx}`} cx={mapX(x)} cy={mapY(5 * x * x)} r="4" fill="var(--danger)" />
                      ))}
                      <text x={mapX(4.147) - 6} y={mapY(86) - 6} textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        x₄ = +4.15 (f=86.0!)
                      </text>
                    </g>
                  )}

                  {/* Right Panel Telemetry */}
                  <text x="534" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
                    Step-Size Regime Telemetry
                  </text>

                  <rect x="534" y="44" width="260" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
                  <text x="546" y="62" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    η = 0.02 (Too Small · 0.2/L)
                  </text>
                  <text x="546" y="79" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    r = 1 − 0.20 = +0.80 (monotone crawl)
                  </text>
                  <text x="546" y="95" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {showStep2 ? 'x₄ = 0.819, f(x₄) = 3.36' : 'x₀ = 2.000, f(x₀) = 20.00'}
                  </text>

                  <rect x="534" y="116" width="260" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                  <text x="546" y="134" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    η = 0.10 (Optimal 1/L)
                  </text>
                  <text x="546" y="151" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    r = 1 − 1.00 = 0.00 (exact 1-step)
                  </text>
                  <text x="546" y="167" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showStep1 ? 'x₁ = 0.000, f(x₁) = 0.00 ✓' : 'x₀ = 2.000, f(x₀) = 20.00'}
                  </text>

                  <rect x="534" y="188" width="260" height="84" rx="7" fill={showStep1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke="var(--danger-border)" />
                  <text x="546" y="206" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    η = 0.22 (CLIFF: &gt; 2/L = 0.20)
                  </text>
                  <text x="546" y="223" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    r = 1 − 2.20 = −1.20 (|r| &gt; 1!)
                  </text>
                  <text x="546" y="240" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
                    {showStep2
                      ? 'x₄ = +4.147, f(x₄) = 86.00 ↑'
                      : showStep1
                      ? 'x₁ = −2.400, f(x₁) = 28.80 ↑'
                      : 'Predict: converges or diverges?'}
                  </text>
                  <text x="546" y="258" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Stability ceiling: 0 &lt; η &lt; 2/L
                  </text>
                </>
              );
            })()}

            {/* PRESET 2: ARMIJO BACKTRACKING */}
            {presetId === 'armijo-backtrack' && (() => {
              // alpha in [0, 1.08] -> [62, 474], y in [-2.0, 6.4] -> [254, 46]
              const mapA = (a: number) => 62 + a * 380;
              const mapY = (y: number) => 254 - ((y + 2.0) / 8.4) * 208;
              const phi = (a: number) => 1.5 * (1 - 3 * a) * (1 - 3 * a);
              const armijoLine = (a: number) => 1.5 - 3.15 * a;

              const phiPts: string[] = [];
              for (let a = 0; a <= 1.04; a += 0.025) {
                phiPts.push(`${mapA(a).toFixed(1)},${mapY(phi(a)).toFixed(1)}`);
              }

              return (
                <>
                  <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
                    1D Slice φ(α) = f(x₀ + αd₀) vs. Armijo Line ℓ(α) = f₀ + c₁α∇f₀ᵀd₀
                  </text>

                  {/* Axes */}
                  <line x1="56" y1={mapY(0)} x2="484" y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapA(0)} y1="44" x2={mapA(0)} y2="262" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="488" y={mapY(0) + 4} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">α</text>
                  <text x="34" y="50" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">φ(α)</text>

                  {/* Armijo line */}
                  <line
                    x1={mapA(0)}
                    y1={mapY(armijoLine(0))}
                    x2={mapA(1.0)}
                    y2={mapY(armijoLine(1.0))}
                    stroke="var(--teal)"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                  />
                  <text x={mapA(0.68)} y={mapY(armijoLine(0.68)) + 16} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                    ℓ(α) = 1.50 − 3.15α
                  </text>

                  {/* Curve phi(alpha) */}
                  <polyline fill="none" stroke="var(--accent)" strokeWidth="2.4" points={phiPts.join(' ')} />
                  <circle cx={mapA(0)} cy={mapY(1.5)} r="4.5" fill="var(--accent)" />
                  <text x={mapA(0) + 8} y={mapY(1.5) - 6} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    φ(0) = 1.50
                  </text>

                  {/* Probe 1: alpha = 1.0 */}
                  {showStep1 && (
                    <g className="gdlab-anim">
                      <line x1={mapA(1.0)} y1={mapY(armijoLine(1.0))} x2={mapA(1.0)} y2={mapY(6.0)} stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />
                      <circle cx={mapA(1.0)} cy={mapY(6.0)} r="5" fill="var(--danger)" />
                      <text x={mapA(1.0) - 8} y={mapY(6.0) + 4} textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        α=1.0: φ=6.00 ✗
                      </text>
                    </g>
                  )}

                  {/* Probe 2: alpha = 0.5 */}
                  {showStep2 && (
                    <g className="gdlab-anim">
                      <line x1={mapA(0.5)} y1={mapY(armijoLine(0.5))} x2={mapA(0.5)} y2={mapY(0.375)} stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 2" />
                      <circle cx={mapA(0.5)} cy={mapY(0.375)} r="5" fill="var(--warn)" />
                      <text x={mapA(0.5) + 8} y={mapY(0.375) - 10} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                        α=0.5: 0.38 &gt; −0.08 ✗
                      </text>
                    </g>
                  )}

                  {/* Probe 3: alpha = 0.25 */}
                  {showVerdict && (
                    <g className="gdlab-anim">
                      <line x1={mapA(0.25)} y1={mapY(0.09375)} x2={mapA(0.25)} y2={mapY(armijoLine(0.25))} stroke="var(--ok)" strokeWidth="2" />
                      <circle cx={mapA(0.25)} cy={mapY(0.09375)} r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.4" />
                      <text x={mapA(0.25) + 8} y={mapY(0.09375) + 18} fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        α=0.25: 0.094 ≤ 0.713 ✓
                      </text>
                    </g>
                  )}

                  {/* Right Panel Backtracking Trace */}
                  <text x="534" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
                    Backtracking Loop (β = 0.5)
                  </text>

                  <rect x="534" y="46" width="260" height="64" rx="7" fill={showStep1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke={showStep1 ? 'var(--danger-border)' : 'var(--border)'} />
                  <text x="546" y="64" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--danger)' : 'var(--text)'}>
                    Trial 1: α = 1.00
                  </text>
                  <text x="546" y="81" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    φ(1.0) = 6.000 vs. ℓ = −1.650
                  </text>
                  <text x="546" y="98" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--danger)' : 'var(--text-muted)'}>
                    {showStep1 ? 'REJECT (overshoot) → α ← 0.50' : 'Pending inspection...'}
                  </text>

                  <rect x="534" y="120" width="260" height="68" rx="7" fill={showStep2 ? 'var(--warn-soft)' : 'var(--bg-elevated)'} stroke={showStep2 ? 'var(--warn-border)' : 'var(--border)'} />
                  <text x="546" y="138" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--warn)' : 'var(--text)'}>
                    Trial 2: α = 0.50
                  </text>
                  <text x="546" y="155" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    φ(0.5) = 0.375 vs. ℓ = −0.075
                  </text>
                  <text x="546" y="172" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--warn)' : 'var(--text-muted)'}>
                    {showStep2 ? 'REJECT (insufficient drop) → 0.25' : 'Pending...'}
                  </text>

                  <rect x="534" y="198" width="260" height="72" rx="7" fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="546" y="216" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text)'}>
                    Trial 3: α = 0.25
                  </text>
                  <text x="546" y="233" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    φ(0.25) = 0.094 ≤ ℓ = 0.713
                  </text>
                  <text x="546" y="250" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                    {showVerdict ? 'ACCEPT α* = 0.25 ✓ (x₁ = +0.25)' : 'Pending...'}
                  </text>
                </>
              );
            })()}

            {/* PRESET 3: SADDLE TRAP VS. NEWTON DAMPING */}
            {presetId === 'saddle-damping' && (() => {
              // x1 in [-1.6, 1.6] -> [64, 464], x2 in [-0.4, 1.8] -> [254, 46]
              const mapX1 = (x1: number) => 264 + x1 * 125;
              const mapX2 = (x2: number) => 224 - x2 * 95;

              // Hyperbolic saddle contours f = 0.5*x1^2 - 2*x2^2 = c
              const makeContour = (cVal: number, color: string) => {
                // c > 0 -> x1 = +/- sqrt(2c + 4*x2^2); c < 0 -> x2 = sqrt((0.5*x1^2 - c)/2)
                if (cVal < 0) {
                  const pts: string[] = [];
                  for (let x1 = -1.45; x1 <= 1.46; x1 += 0.08) {
                    const x2 = Math.sqrt((0.5 * x1 * x1 - cVal) / 2);
                    if (x2 <= 1.75) pts.push(`${mapX1(x1).toFixed(1)},${mapX2(x2).toFixed(1)}`);
                  }
                  return <polyline key={`c-${cVal}`} fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="4 3" points={pts.join(' ')} />;
                }
                const ptsR: string[] = [];
                const ptsL: string[] = [];
                for (let x2 = -0.25; x2 <= 1.3; x2 += 0.08) {
                  const x1 = Math.sqrt(2 * cVal + 4 * x2 * x2);
                  if (x1 <= 1.5) {
                    ptsR.push(`${mapX1(x1).toFixed(1)},${mapX2(x2).toFixed(1)}`);
                    ptsL.push(`${mapX1(-x1).toFixed(1)},${mapX2(x2).toFixed(1)}`);
                  }
                }
                return (
                  <g key={`c-${cVal}`}>
                    <polyline fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="4 3" points={ptsR.join(' ')} />
                    <polyline fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="4 3" points={ptsL.join(' ')} />
                  </g>
                );
              };

              return (
                <>
                  <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
                    2D Saddle Contours f(x) = ½x₁² − 2x₂² (H = diag(1, −4))
                  </text>

                  {/* Axes */}
                  <line x1="56" y1={mapX2(0)} x2="476" y2={mapX2(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapX1(0)} y1="42" x2={mapX1(0)} y2="262" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="480" y={mapX2(0) + 4} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
                  <text x={mapX1(0) + 6} y="50" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>

                  {/* Contours */}
                  {makeContour(-0.42, 'var(--teal)')}
                  {makeContour(-2.5, 'var(--ok)')}
                  {makeContour(0.25, 'var(--warn)')}

                  {/* Saddle point at origin */}
                  <rect x={mapX1(0) - 5} y={mapX2(0) - 5} width="10" height="10" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="1.3" />
                  <text x={mapX1(0) + 9} y={mapX2(0) + 14} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    Saddle (0, 0), f=0
                  </text>

                  {/* Start point x0 = (0.4, 0.5) */}
                  <circle cx={mapX1(0.4)} cy={mapX2(0.5)} r="5" fill="var(--accent)" />
                  <text x={mapX1(0.4) + 9} y={mapX2(0.5) + 4} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    x₀=(0.4, 0.5), f=−0.42
                  </text>

                  {/* Step 1: Gradient vector -grad f = (-0.4, +2.0) */}
                  {showStep1 && (
                    <g className="gdlab-anim">
                      <line
                        x1={mapX1(0.4)}
                        y1={mapX2(0.5)}
                        x2={mapX1(0.2)}
                        y2={mapX2(1.42)}
                        stroke="var(--accent)"
                        strokeWidth="2"
                        strokeDasharray="4 2"
                        markerEnd="url(#gdlab-arr-accent)"
                      />
                      <text x={mapX1(0.2) - 8} y={mapX2(1.38)} textAnchor="end" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                        −∇f = (−0.4, +2.0)
                      </text>
                    </g>
                  )}

                  {/* Step 2+: Undamped Newton vs Damped Newton */}
                  {showStep2 && (
                    <g className="gdlab-anim">
                      {/* Undamped Newton goes to (0, 0) */}
                      <line
                        x1={mapX1(0.4)}
                        y1={mapX2(0.5)}
                        x2={mapX1(0.03)}
                        y2={mapX2(0.04)}
                        stroke="var(--danger)"
                        strokeWidth="2.4"
                        markerEnd="url(#gdlab-arr-danger)"
                      />
                      <text x={mapX1(0.06) - 10} y={mapX2(0.22)} textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        Undamped Newton → (0,0) ↑
                      </text>

                      {/* Damped Newton (H + 6I) -> (0.34, 1.50) */}
                      <line
                        x1={mapX1(0.4)}
                        y1={mapX2(0.5)}
                        x2={mapX1(0.343)}
                        y2={mapX2(1.45)}
                        stroke="var(--ok)"
                        strokeWidth="2.5"
                        markerEnd="url(#gdlab-arr-ok)"
                      />
                      <circle cx={mapX1(0.343)} cy={mapX2(1.5)} r="5" fill="var(--ok)" />
                      <text x={mapX1(0.343) + 10} y={mapX2(1.5) + 3} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        LM Damped → f=−4.44 ↓
                      </text>
                    </g>
                  )}

                  {/* Right Panel Diagnostics */}
                  <text x="534" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
                    Hessian Spectrum &amp; Step Check
                  </text>

                  <rect x="534" y="46" width="260" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x="546" y="64" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    H = diag(+1, −4) [Indefinite]
                  </text>
                  <text x="546" y="81" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    ∇f(x₀) = (+0.40, −2.00)
                  </text>
                  <text x="546" y="98" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    λ₁ = +1 (convex), λ₂ = −4 (concave)
                  </text>

                  <rect x="534" y="118" width="260" height="72" rx="7" fill={showStep2 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke="var(--danger-border)" />
                  <text x="546" y="136" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Undamped Newton: −H⁻¹∇f
                  </text>
                  <text x="546" y="153" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    d_N = (−0.40, −0.50) → (0.0, 0.0)
                  </text>
                  <text x="546" y="170" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    {showStep2 ? '∇fᵀd_N = +0.84 > 0 (UPHILL!)' : 'Predict: downhill or saddle?'}
                  </text>

                  <rect x="534" y="200" width="260" height="72" rx="7" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok-border)" />
                  <text x="546" y="218" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Damped: −(H + 6I)⁻¹∇f
                  </text>
                  <text x="546" y="235" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    H + 6I = diag(7, 2) ≻ 0 (SPD!)
                  </text>
                  <text x="546" y="252" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showStep2 ? '∇fᵀd = −2.02 < 0 (f: −0.42 → −4.44)' : 'Shift τ = 6 > |λ_min| = 4'}
                  </text>
                </>
              );
            })()}

            {/* PRESET 4: WOLFE CURVATURE & BFGS SECANT */}
            {presetId === 'wolfe-secant' && (() => {
              // alpha in [0, 1.0] -> [62, 470], phi in [0, 2.2] -> [248, 48]
              const mapA = (a: number) => 62 + a * 408;
              const mapY = (y: number) => 248 - (y / 2.2) * 196;
              const phi = (a: number) => 2 * (1 - a) * (1 - a);
              const armijo = (a: number) => 2.0 - 0.4 * a;

              const pts: string[] = [];
              for (let a = 0; a <= 1.0; a += 0.025) {
                pts.push(`${mapA(a).toFixed(1)},${mapY(phi(a)).toFixed(1)}`);
              }

              // Tangent helper at alpha
              const tangentLine = (a0: number, span: number, color: string) => {
                const y0 = phi(a0);
                const slope = -4 * (1 - a0);
                return (
                  <line
                    x1={mapA(Math.max(0, a0 - span))}
                    y1={mapY(y0 - slope * span)}
                    x2={mapA(Math.min(1, a0 + span))}
                    y2={mapY(y0 + slope * span)}
                    stroke={color}
                    strokeWidth="2.1"
                  />
                );
              };

              return (
                <>
                  <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
                    Wolfe Curvature Condition: φ′(α) ≥ c₂φ′(0) = −2.00
                  </text>

                  {/* Axes */}
                  <line x1="56" y1={mapY(0)} x2="482" y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapA(0)} y1="44" x2={mapA(0)} y2="258" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="486" y={mapY(0) + 4} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">α</text>
                  <text x="34" y="50" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">φ(α)</text>

                  {/* Armijo ceiling */}
                  <line x1={mapA(0)} y1={mapY(armijo(0))} x2={mapA(1.0)} y2={mapY(armijo(1.0))} stroke="var(--teal)" strokeWidth="1.8" strokeDasharray="5 3" />
                  <text x={mapA(0.68)} y={mapY(armijo(0.68)) - 8} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                    Armijo ℓ(α)
                  </text>

                  {/* Curve */}
                  <polyline fill="none" stroke="var(--accent)" strokeWidth="2.4" points={pts.join(' ')} />

                  {/* Candidate alpha=0.05 */}
                  {showStep1 && (
                    <g className="gdlab-anim">
                      {tangentLine(0.05, 0.08, 'var(--danger)')}
                      <circle cx={mapA(0.05)} cy={mapY(phi(0.05))} r="5" fill="var(--danger)" />
                      <text x={mapA(0.05) + 12} y={mapY(phi(0.05)) + 16} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        α=0.05: φ′=−3.80 &lt; −2.00 ✗
                      </text>
                    </g>
                  )}

                  {/* Candidate alpha=0.60 */}
                  {showStep2 && (
                    <g className="gdlab-anim">
                      {tangentLine(0.6, 0.14, 'var(--ok)')}
                      <circle cx={mapA(0.6)} cy={mapY(phi(0.6))} r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.4" />
                      <text x={mapA(0.6) + 8} y={mapY(phi(0.6)) - 26} textAnchor="start" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        α=0.60: φ′=−1.60 ≥ −2.00 ✓
                      </text>
                    </g>
                  )}

                  {/* Right Panel Diagnostics */}
                  <text x="534" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
                    Armijo vs. Wolfe &amp; BFGS Secant
                  </text>

                  <rect x="534" y="46" width="260" height="72" rx="7" fill={showStep1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke="var(--danger-border)" />
                  <text x="546" y="64" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Short Step: α = 0.05
                  </text>
                  <text x="546" y="81" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Armijo: 1.805 ≤ 1.980 (PASS)
                  </text>
                  <text x="546" y="98" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    {showStep1 ? 'Wolfe: φ′=−3.80 < −2.00 (REJECT!)' : 'Pending curvature check...'}
                  </text>

                  <rect x="534" y="128" width="260" height="72" rx="7" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok-border)" />
                  <text x="546" y="146" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Well-Scaled Step: α = 0.60
                  </text>
                  <text x="546" y="163" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Armijo: 0.320 ≤ 1.760 (PASS)
                  </text>
                  <text x="546" y="180" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showStep2 ? 'Wolfe: φ′=−1.60 ≥ −2.00 (ACCEPT ✓)' : 'Pending curvature check...'}
                  </text>

                  <rect x="534" y="210" width="260" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
                  <text x="546" y="228" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                    BFGS Secant Positivity
                  </text>
                  <text x="546" y="245" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showStep2 ? 's₀=−1.20, y₀=−1.20 ⇒ s₀ᵀy₀ = +1.44 > 0' : 'Requires sᵀy > 0 for SPD H_{k+1}'}
                  </text>
                </>
              );
            })()}
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.isOkVerdict && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !preset.isOkVerdict && (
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
                      : `Your prediction (${preset.options.find((o) => o.id === prediction)?.label ?? prediction}) differed`}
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
