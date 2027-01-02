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
  | 'adamw-vs-muon'
  | 'mup-width-transfer'
  | 'double-descent'
  | 'grokking-phase';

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
  'adamw-vs-muon': {
    id: 'adamw-vs-muon',
    shortLabel: '1. AdamW vs. Muon',
    title: 'Matrix Conditioning: SGD+Mom vs. AdamW vs. Newton–Schulz Muon',
    subtitle: '2×2 ill-conditioned linear head L(W) = ½‖W A − Y‖²_F, κ(AᵀA) = 64',
    predictionPrompt:
      'When gradient G = U Σ Vᵀ has singular values σ₁ = 8.0 and σ₂ = 0.125 (condition number κ = 64), how does Muon (5-step Newton–Schulz polar factor) rescale the update spectrum compared to SGD?',
    options: [
      { id: 'amplify', label: 'Squares σ₁/σ₂ so only the top singular direction updates' },
      { id: 'equalize', label: 'Equalizes singular values toward 1 (U Vᵀ) so both directions progress uniformly' },
      { id: 'zeros', label: 'Zeroes out σ₂ < 1 to prune low-rank noise' },
    ],
    truth: 'equalize',
    stepSummaries: [
      'Inspect the anisotropic loss bowl (κ = 64): gradient G has σ₁ = 8.0 along steep v₁ and σ₂ = 0.125 along flat v₂. Predict what Muon’s Newton–Schulz orthogonalization does to (σ₁, σ₂).',
      'Compare Step 1 updates: SGD+Momentum moves 64× farther along v₁ than v₂ (oscillating across the ravine); AdamW normalizes per-coordinate RMS, still leaving rotated cross-axis anisotropy.',
      'Apply 5 quintic Newton–Schulz iterations X_{k+1} = a X_k + b(X_k X_kᵀ)X_k + c(X_k X_kᵀ)²X_k on normalized G/‖G‖_F: singular values contract toward ≈ 1.0, approximating the orthogonal polar factor U Vᵀ.',
      'Spectral Preconditioning Confirmed! By mapping every nonzero singular value to ~1, Muon advances uniformly across both steep and flat matrix subspaces without storing O(d²) second moments.',
    ],
    verdictSummary:
      'Muon’s Newton–Schulz iteration approximates msign(G) = U Vᵀ, collapsing κ = 64 spectral spread toward ~1.0 for balanced matrix-space descent.',
    isOkVerdict: true,
  },
  'mup-width-transfer': {
    id: 'mup-width-transfer',
    shortLabel: '2. SP vs. μP Transfer',
    title: 'Width Scaling (n = 256 → 4096): Standard Parametrization vs. μP',
    subtitle: 'Optimal AdamW learning rate η* & hidden feature update norm ‖Δh^(ℓ)‖₂ / √n',
    predictionPrompt:
      'You tune optimal AdamW LR η* = 1e-3 on a width n = 256 Transformer. When scaling width 16× to n = 4096 with fixed η = 1e-3, what happens under Standard Parametrization (SP) vs. μP?',
    options: [
      { id: 'sp-fail', label: 'SP optimal η* shifts downward (η = 1e-3 diverges/suboptimal); μP keeps η*_base ≈ 1e-3 invariant' },
      { id: 'both-same', label: 'Both SP and μP keep η* = 1e-3 invariant because Adam normalizes gradients' },
      { id: 'mup-shrinks', label: 'μP requires larger η* at wider widths while SP stays constant' },
    ],
    truth: 'sp-fail',
    stepSummaries: [
      'Inspect the width n = 256 proxy sweep: both SP and μP achieve lowest loss at base LR η* = 1e-3. Predict how the optimal LR curve shifts when width scales 16× to n = 4096.',
      'Trace hidden-layer feature update scaling ‖Δh‖₂/√n: in SP with fixed LR, inner products grow as Θ(n) unless LR shrinks, pushing SP into divergence or lazy drift as n → 4096.',
      'Apply μP scaling rules (Hidden Adam LR ∝ 1/n, Output init ∝ 1/n², Input LR ∝ 1): hidden activation updates stay Θ(1) at n = 256, 1024, and 4096, locking the optimal base LR curve in place!',
      'Zero-Shot μP Transfer Confirmed! Tuning η*_base on a tiny n = 256 proxy (<1% FLOPs) directly transfers to n = 4096+, eliminating expensive multi-run sweeps at full scale.',
    ],
    verdictSummary:
      'SP shifts η* leftward with width (fixed η = 1e-3 spikes at n = 4096), whereas μP keeps Δh = Θ(1) and transfers η*_base = 1e-3 zero-shot.',
    isOkVerdict: true,
  },
  'double-descent': {
    id: 'double-descent',
    shortLabel: '3. Double Descent',
    title: 'Model-Wise Double Descent Across Parameter-to-Data Ratio p / N',
    subtitle: 'Linear/MLP regression with N = 100 noisy samples (15% label noise σ_ε = 0.25)',
    predictionPrompt:
      'As effective parameter count p increases past sample count N = 100 (p/N = 0.2 → 1.0 → 5.0) under 15% label noise, where does test error peak sharply before dropping again?',
    options: [
      { id: 'at-zero', label: 'At p/N = 0.2 (under-parameterized regime) only' },
      { id: 'at-interp', label: 'Right at the interpolation threshold p/N ≈ 1.0 (zero-margin noise fitting)' },
      { id: 'monotone', label: 'Test error increases monotonically forever once p > N' },
    ],
    truth: 'at-interp',
    stepSummaries: [
      'Inspect the classical under-parameterized U-curve for p/N < 0.8 (bias drops, variance rises modestly) on N = 100 noisy targets. Predict what happens as p reaches N = 100.',
      'Reach the Interpolation Threshold (p/N = 1.0): there is only ONE unique interpolator passing through all N = 100 noisy points! The feature matrix smallest singular value σ_min → 0, blowing up ‖ŵ‖₂ and test MSE.',
      'Enter Over-Parameterized Benign Overfitting (p/N = 2.5 → 5.0): infinitely many interpolators exist; Gradient Descent selects the minimum-ℓ₂-norm solution, spreading noise across orthogonal directions so test MSE drops below the classical minimum!',
      'Double Descent Confirmed! The classical U-curve describes only p < N; modern over-parameterized models escape the p ≈ N condition-number spike via implicit minimum-norm bias.',
    ],
    verdictSummary:
      'Test MSE peaks violently at p/N = 1.0 (ill-conditioned exact interpolation of noise), then descends for p/N ≫ 1 via minimum-norm implicit regularization.',
    isOkVerdict: false,
  },
  'grokking-phase': {
    id: 'grokking-phase',
    shortLabel: '4. Grokking',
    title: 'Grokking: Delayed Generalization on Modular Addition (a + b) mod 97',
    subtitle: '1-layer Transformer, 30% train split, AdamW (η = 1e-3): λ = 0.00 vs. λ = 0.05',
    predictionPrompt:
      'At epoch 1,200, train accuracy hits 100% while validation accuracy is still stuck near random chance (~1%). What drives the sudden validation jump to 99%+ around epoch 8,000?',
    options: [
      { id: 'lr-spike', label: 'Turning weight decay λ = 0 off so weights can grow unboundedly' },
      { id: 'wd-circuit', label: 'Nonzero weight decay λ > 0 penalizes high-norm memorization, favoring a sparse low-norm Fourier circuit' },
      { id: 'data-leak', label: 'Gradient noise eventually overwrites all training labels' },
    ],
    truth: 'wd-circuit',
    stepSummaries: [
      'Inspect Phase 1 (Epochs 0–1,200): the network quickly memorizes the 30% training pairs (train acc → 100%, val acc ≈ 1%). Weight norm ‖θ‖₂ grows rapidly. Predict why validation later jumps.',
      'Compare λ = 0.00 vs. λ = 0.05 across Epochs 1,200–5,000: with λ = 0.00, memorization remains a zero-loss fixed point and val acc stays ~1%. With λ = 0.05, weight decay erodes the high-norm lookup table.',
      'Witness Phase 3 (Epochs 6,000–9,000): the generalizing trigonometric Fourier circuit cos(ω(a+b)), sin(ω(a+b)) achieves lower ℓ₂ parameter norm at equal zero train loss, causing a sharp phase transition to 99.4% val acc!',
      'Grokking Phase Transition Confirmed! Delayed generalization is an optimization competition between fast high-norm memorization and slow low-norm structured circuits selected by weight decay.',
    ],
    verdictSummary:
      'With λ = 0, train reaches 100% yet val stalls at 1%; with λ = 0.05, weight decay prunes the high-norm memorization circuit and triggers grokking to 99.4%.',
    isOkVerdict: true,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Mechanism Probe',
  '3. Dynamics Trace',
  '4. Verdict & Law',
] as const;

export function OptDynamicsAndMupLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('adamw-vs-muon');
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
        '.optlab-anim',
        { opacity: 0.45, scale: 0.97 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.25,
          stagger: 0.04,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const bannerClass = !showVerdict
    ? ''
    : preset.isOkVerdict
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  return (
    <CustomLab
      title="Interactive Lab: AdamW vs. Muon, μP Transfer, Double Descent & Grokking"
      badge="Step-0 POE · DL Optimization"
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

        {/* Prediction Prompt Box */}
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

          <svg
            viewBox="0 0 820 278"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive chart for ${preset.title}`}
          >
            <defs>
              <marker id="optlab-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="optlab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="optlab-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {/* PRESET 1: ADAMW VS MUON */}
            {presetId === 'adamw-vs-muon' && (
              <>
                {/* Left panel: Anisotropic contours & update trajectories */}
                <rect x="12" y="10" width="440" height="258" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="26" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  A. Rotated Ill-Conditioned Ravine (κ = 64)
                </text>

                {/* Rotated loss ellipses centered at (280, 152) */}
                <g transform="translate(260, 150) rotate(-26)">
                  <ellipse cx="0" cy="0" rx="142" ry="30" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <ellipse cx="0" cy="0" rx="96" ry="20" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <ellipse cx="0" cy="0" rx="50" ry="11" fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="4 2" />
                </g>

                {/* Optimum W* */}
                <circle cx="260" cy="150" r="4.5" fill="var(--ok)" />
                <text x="268" y="164" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  W*
                </text>

                {/* Start W0 */}
                <circle cx="105" cy="202" r="4.5" fill="var(--text)" />
                <text x="78" y="218" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  W₀
                </text>

                {/* SGD+Mom trajectory */}
                {showStep1 && (
                  <g className="optlab-anim">
                    <polyline
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="2"
                      points="105,202 142,148 158,196 184,154 198,186 220,162"
                    />
                    <text x="112" y="138" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      SGD+Mom (zig-zag across steep v₁)
                    </text>
                  </g>
                )}

                {/* AdamW trajectory */}
                {showStep1 && (
                  <g className="optlab-anim">
                    <polyline
                      fill="none"
                      stroke="var(--warn)"
                      strokeWidth="2"
                      strokeDasharray="5 3"
                      points="105,202 146,184 182,174 214,166 238,159"
                    />
                    <text x="150" y="232" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                      AdamW (diagonal RMS, rotated drift)
                    </text>
                  </g>
                )}

                {/* Muon trajectory */}
                {showStep2 && (
                  <g className="optlab-anim">
                    <polyline
                      fill="none"
                      stroke="var(--ok)"
                      strokeWidth="2.5"
                      points="105,202 158,184 210,167 256,151"
                      markerEnd="url(#optlab-arr-ok)"
                    />
                    <text x="166" y="114" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      Muon (U Vᵀ spectral step → direct!)
                    </text>
                  </g>
                )}

                {/* Right panel: Singular Value Contraction */}
                <rect x="468" y="10" width="340" height="258" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="482" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  B. Singular Value Spectrum via Newton–Schulz
                </text>

                {/* Two bar comparisons: Raw G vs NS-5 */}
                <text x="484" y="56" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Normalized Raw Gradient G/‖G‖_F (κ = 64)
                </text>
                <rect x="484" y="66" width="290" height="16" rx="4" fill="var(--bg-subtle)" />
                <rect x="484" y="66" width="260" height="16" rx="4" fill="var(--danger)" opacity="0.85" />
                <text x="492" y="77" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
                  σ₁ / ‖G‖ = 0.999
                </text>

                <rect x="484" y="88" width="290" height="16" rx="4" fill="var(--bg-subtle)" />
                <rect x="484" y="88" width="12" height="16" rx="4" fill="var(--warn)" />
                <text x="502" y="99" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  σ₂ / ‖G‖ = 0.0156 (64× smaller!)
                </text>

                <text x="484" y="132" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showStep2 ? 'After 5 Newton–Schulz Steps (a=3.44, b=−4.78, c=2.03)' : 'Pending 5-Step Newton–Schulz Trace...'}
                </text>

                <rect x="484" y="142" width="290" height="16" rx="4" fill="var(--bg-subtle)" />
                {showStep2 && (
                  <rect x="484" y="142" width="202" height="16" rx="4" fill="var(--ok)" className="optlab-anim" />
                )}
                <text x="492" y="153" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? '#ffffff' : 'var(--text-muted)'}>
                  {showStep2 ? 'σ₁′ ≈ 0.70 (polar band [0.7, 1.2])' : 'σ₁′ pending'}
                </text>

                <rect x="484" y="164" width="290" height="16" rx="4" fill="var(--bg-subtle)" />
                {showStep2 && (
                  <rect x="484" y="164" width="262" height="16" rx="4" fill="var(--teal)" className="optlab-anim" />
                )}
                <text x="492" y="175" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? '#ffffff' : 'var(--text-muted)'}>
                  {showStep2 ? 'σ₂′ ≈ 0.90 (boosted 58×!)' : 'σ₂′ pending'}
                </text>

                {/* Summary Box */}
                <rect x="484" y="198" width="308" height="56" rx="7" fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                <text x="496" y="217" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text)'}>
                  {showVerdict ? 'Effective κ drops 64.0 → 1.29' : 'Optimizer State Footprint'}
                </text>
                <text x="496" y="234" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  AdamW: 2 buffers (m, v) | Muon: 1 buffer (M)
                </text>
                <text x="496" y="247" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  bfloat16 MatMul NS-5 overhead: &lt; 1.5% step time
                </text>
              </>
            )}

            {/* PRESET 2: SP VS MUP WIDTH TRANSFER */}
            {presetId === 'mup-width-transfer' && (
              <>
                {/* Left: SP LR Curve Drift */}
                <rect x="12" y="10" width="390" height="258" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
                <text x="26" y="30" fontSize="10.2" fontWeight="700" fill="var(--danger)">
                  A. Standard Parametrization (SP): η* Shifts!
                </text>
                <line x1="54" y1="224" x2="376" y2="224" stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1="54" y1="48" x2="54" y2="224" stroke="var(--border-strong)" strokeWidth="1.2" />
                <text x="215" y="244" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Base Learning Rate log₁₀(η)  [1e-4 → 1e-3 → 1e-2]
                </text>
                <text x="34" y="54" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Loss</text>

                {/* n=256 U-curve */}
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                  points="76,184 128,150 185,128 242,118 292,138 340,188"
                />
                <circle cx="242" cy="118" r="4.5" fill="var(--accent)" />
                <text x="242" y="108" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  n=256: η*=1e-3
                </text>

                {/* n=1024 shifted left */}
                {showStep1 && (
                  <g className="optlab-anim">
                    <polyline
                      fill="none"
                      stroke="var(--warn)"
                      strokeWidth="2.2"
                      strokeDasharray="5 3"
                      points="76,162 128,130 182,115 242,134 286,184 314,218"
                    />
                    <circle cx="182" cy="115" r="4.5" fill="var(--warn)" />
                    <text x="172" y="104" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                      n=1024: η*=3e-4
                    </text>
                  </g>
                )}

                {/* n=4096 shifted further left & blows up at 1e-3 */}
                {showStep2 && (
                  <g className="optlab-anim">
                    <polyline
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="2.4"
                      points="76,136 122,110 170,124 218,168 242,60"
                    />
                    <circle cx="122" cy="110" r="4.5" fill="var(--danger)" />
                    <text x="126" y="96" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      n=4096: η*=8e-5 (1e-3 diverges!)
                    </text>
                  </g>
                )}

                {/* Right: μP Invariant Curves */}
                <rect x="418" y="10" width="390" height="258" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                <text x="432" y="30" fontSize="10.2" fontWeight="700" fill="var(--ok)">
                  B. Maximal Update (μP): Zero-Shot Transfer ✓
                </text>
                <line x1="460" y1="224" x2="782" y2="224" stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1="460" y1="48" x2="460" y2="224" stroke="var(--border-strong)" strokeWidth="1.2" />
                <text x="621" y="244" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Base Learning Rate log₁₀(η_base)  [1e-4 → 1e-3 → 1e-2]
                </text>
                <text x="440" y="54" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Loss</text>

                {/* Vertical alignment guide at 1e-3 */}
                <line x1="648" y1="54" x2="648" y2="224" stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="4 3" />

                {/* n=256 */}
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                  points="482,190 536,162 592,138 648,128 704,146 756,192"
                />
                <circle cx="648" cy="128" r="4" fill="var(--accent)" />

                {/* n=1024 */}
                {showStep1 && (
                  <g className="optlab-anim">
                    <polyline
                      fill="none"
                      stroke="var(--teal)"
                      strokeWidth="2.2"
                      points="482,174 536,144 592,120 648,110 704,128 756,174"
                    />
                    <circle cx="648" cy="110" r="4" fill="var(--teal)" />
                  </g>
                )}

                {/* n=4096 */}
                {showStep2 && (
                  <g className="optlab-anim">
                    <polyline
                      fill="none"
                      stroke="var(--ok)"
                      strokeWidth="2.5"
                      points="482,158 536,128 592,102 648,92 704,110 756,158"
                    />
                    <circle cx="648" cy="92" r="5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.2" />
                    <text x="648" y="74" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      All widths lock at η*_base = 1e-3 (monotone drop!)
                    </text>
                  </g>
                )}

                <text x="648" y="214" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Hidden LR = η_base / n  |  Output init ~ 1/n²
                </text>
              </>
            )}

            {/* PRESET 3: DOUBLE DESCENT */}
            {presetId === 'double-descent' && (
              <>
                <rect x="12" y="10" width="796" height="258" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  Test MSE vs. Parameter-to-Data Ratio p / N (15% Label Noise, N = 100)
                </text>

                {/* Axes */}
                <line x1="66" y1="226" x2="776" y2="226" stroke="var(--border-strong)" strokeWidth="1.3" />
                <line x1="66" y1="46" x2="66" y2="226" stroke="var(--border-strong)" strokeWidth="1.3" />
                <text x="421" y="250" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Model Capacity Ratio p / N  (0.1 → 1.0 Interpolation Threshold → 5.0)
                </text>
                <text x="24" y="136" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)" transform="rotate(-90 24 136)" textAnchor="middle">
                  Test Error (MSE)
                </text>

                {/* Interpolation threshold vertical bar */}
                <rect x="330" y="48" width="44" height="178" fill="var(--danger-soft)" opacity="0.55" />
                <line x1="352" y1="48" x2="352" y2="226" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="352" y="43" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  p / N = 1.0 (Exact Interpolation)
                </text>

                {/* Train error curve */}
                <polyline
                  fill="none"
                  stroke="var(--teal)"
                  strokeWidth="1.8"
                  strokeDasharray="5 3"
                  points="80,148 160,180 240,204 352,224 520,224 750,224"
                />
                <text x="640" y="216" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  Train MSE → 0 for p ≥ N
                </text>

                {/* Classical U-curve segment (always shown) */}
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  points="80,104 140,146 210,164 275,152"
                />
                <text x="154" y="178" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Classical U-Sweet Spot
                </text>

                {/* Interpolation Spike (Step 1+) */}
                {showStep1 && (
                  <g className="optlab-anim">
                    <polyline
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="2.7"
                      points="275,152 318,116 352,62 386,118 424,154"
                    />
                    <circle cx="352" cy="62" r="5" fill="var(--danger)" />
                    <text x="410" y="76" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      σ_min(X) → 0 ⇒ ‖ŵ‖₂ spikes!
                    </text>
                  </g>
                )}

                {/* Modern Over-parameterized descent (Step 2+) */}
                {showStep2 && (
                  <g className="optlab-anim">
                    <polyline
                      fill="none"
                      stroke="var(--ok)"
                      strokeWidth="2.7"
                      points="424,154 500,174 590,184 680,188 754,190"
                    />
                    <circle cx="754" cy="190" r="5" fill="var(--ok)" />
                    <text x="580" y="150" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      Min-ℓ₂-Norm Benign Overfitting (p ≫ N)
                    </text>
                    <text x="580" y="164" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      Test MSE drops BELOW classical minimum
                    </text>
                  </g>
                )}
              </>
            )}

            {/* PRESET 4: GROKKING PHASE TRANSITION */}
            {presetId === 'grokking-phase' && (
              <>
                <rect x="12" y="10" width="796" height="258" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  Accuracy &amp; Parameter Norm Trajectory on (a + b) mod 97 (Log Epoch Scale)
                </text>

                {/* Axes */}
                <line x1="66" y1="220" x2="774" y2="220" stroke="var(--border-strong)" strokeWidth="1.3" />
                <line x1="66" y1="48" x2="66" y2="220" stroke="var(--border-strong)" strokeWidth="1.3" />
                <text x="420" y="246" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Optimization Epochs:  10²  →  10³ (Memorization)  →  10⁴ (Grokking)
                </text>
                <text x="54" y="56" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">100%</text>
                <text x="54" y="222" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0%</text>

                {/* Phase zone markers */}
                <line x1="270" y1="48" x2="270" y2="220" stroke="var(--border)" strokeDasharray="3 3" />
                <line x1="560" y1="48" x2="560" y2="220" stroke="var(--border)" strokeDasharray="3 3" />
                <text x="168" y="45" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Phase 1: Memorize
                </text>
                <text x="415" y="45" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Phase 2: Norm Competition
                </text>
                <text x="668" y="45" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Phase 3: Generalize
                </text>

                {/* Train Accuracy (always jumps early) */}
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  points="70,214 140,192 210,88 270,58 760,56"
                />
                <text x="172" y="76" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Train Acc = 100%
                </text>

                {/* Val Acc with lambda = 0 (Step 1+) */}
                {showStep1 && (
                  <g className="optlab-anim">
                    <polyline
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="2.2"
                      strokeDasharray="5 3"
                      points="70,216 270,216 560,215 760,214"
                    />
                    <text x="450" y="206" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      λ = 0.00 Val Acc ≈ 1% (trapped in memorization!)
                    </text>
                  </g>
                )}

                {/* Val Acc with lambda = 0.05 (Step 2+) */}
                {showStep2 && (
                  <g className="optlab-anim">
                    <polyline
                      fill="none"
                      stroke="var(--ok)"
                      strokeWidth="2.7"
                      points="70,216 270,215 510,210 568,176 606,82 650,60 760,58"
                    />
                    <circle cx="606" cy="82" r="5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.2" />
                    <text x="598" y="128" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      λ = 0.05 Grokking! (99.4%)
                    </text>
                    {/* Weight norm rise & drop indicator */}
                    <polyline
                      fill="none"
                      stroke="var(--purple)"
                      strokeWidth="1.8"
                      strokeDasharray="3 2"
                      points="70,210 270,136 480,104 590,152 760,164"
                    />
                    <text x="350" y="96" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                      ‖θ‖₂ peaks then drops as Fourier circuit takes over
                    </text>
                  </g>
                )}
              </>
            )}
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
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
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
