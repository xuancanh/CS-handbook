import { useMemo, useRef, useState } from 'react';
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
  | 'init-variance'
  | 'residual-highway'
  | 'norm-placement'
  | 'clipping-geometry';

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
  defaultDepth: number;
  defaultParam: number;
  paramLabel: string;
  paramMin: number;
  paramMax: number;
  paramStep: number;
  formatParam: (v: number) => string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'init-variance': {
    id: 'init-variance',
    shortLabel: '1. Xavier vs. Kaiming He',
    title: 'ReLU Layer Variance Propagation: σ² = 1/n vs. σ² = 2/n',
    subtitle: 'Forward Var(h_ℓ) & Backward ||∂L/∂h_ℓ|| across L ReLU layers (x₀ variance = 1.0)',
    predictionPrompt:
      'In a 24-layer ReLU MLP (without normalization or residuals) initialized with symmetric Xavier gain (σ² = 1/n instead of Kaiming He σ² = 2/n), what happens to activation variance Var(h₂₄)?',
    options: [
      { id: 'stays-one', label: 'Stays constant near 1.0 across all 24 layers' },
      { id: 'vanishes', label: 'Collapses exponentially by (1/2)²⁴ ≈ 6×10⁻⁸ (vanishing)' },
      { id: 'explodes', label: 'Explodes exponentially by 2²⁴ ≈ 1.6×10⁷' },
    ],
    truth: 'vanishes',
    stepSummaries: [
      'Inspect a deep ReLU chain h_ℓ = ReLU(W_ℓ h_{ℓ-1}). Each ReLU zeros negative pre-activations, cutting second-moment energy by 1/2. Predict what happens at depth L = 24 under Xavier (gain 1.0) vs. He (gain √2).',
      'Trace Forward Variance Var(h_ℓ): With gain g = 1.0 (Xavier), each layer multiplies variance by 0.5 × 1.0² = 0.5. By layer 12, Var(h₁₂) = 2.4×10⁻⁴; by layer 24, signals vanish into floating-point dust!',
      'Compare Kaiming He (g = √2 ≈ 1.414): 0.5 × (√2)² = 1.00 preserves Var(h_ℓ) ≈ 1.0 at every layer! Over-scaling (g = 1.7) multiplies variance by 1.445 per layer, exploding to > 6,000 by layer 24.',
      'Kaiming He Invariant Confirmed! Exact variance preservation requires E[φ′(z)²] · n_in · Var(W) = 1. Drag the Gain slider below to test the razor-thin edge of chaos around g = √2 ≈ 1.414.',
    ],
    verdictSummary:
      'Xavier (g = 1.0) on ReLU loses 50% variance per layer → 0.5²⁴ ≈ 6.0×10⁻⁸; Kaiming He (g = √2 ≈ 1.414) maintains Var(h_ℓ) = 1.0 across depth.',
    isOkVerdict: true,
    defaultDepth: 24,
    defaultParam: 1.41,
    paramLabel: 'Custom Init Gain g',
    paramMin: 0.7,
    paramMax: 1.8,
    paramStep: 0.02,
    formatParam: (v) => `g = ${v.toFixed(2)} (layer mult ${(0.5 * v * v).toFixed(2)}×)`,
  },
  'residual-highway': {
    id: 'residual-highway',
    shortLabel: '2. Residual Highway',
    title: 'Plain Chain vs. Identity Skip Connection (x + F(x)) Gradient Flow',
    subtitle: 'Backward gradient norm ||∂L/∂x_ℓ|| / ||∂L/∂x_L|| from top layer L down to layer 1',
    predictionPrompt:
      'Suppose every residual block F_ℓ has small initial Jacobian norm ||J_F|| = 0.35 across L = 32 layers. How does the backward gradient norm at layer 1 compare between a Plain Net and a Residual Net (x + F(x))?',
    options: [
      { id: 'both-vanish', label: 'Both vanish identically to 0.35³² ≈ 2.6×10⁻¹⁵' },
      { id: 'res-survives', label: 'Plain vanishes to ~10⁻¹⁵, while Residual stays ≥ O(1) via the identity I term' },
      { id: 'res-zero', label: 'Residual cancels gradients to zero because F_ℓ weights are small' },
    ],
    truth: 'res-survives',
    stepSummaries: [
      'Compare a Plain network (x_{ℓ+1} = F_ℓ(x_ℓ)) against a Residual network (x_{ℓ+1} = x_ℓ + β F_ℓ(x_ℓ)) when branch gain ||J_F|| = 0.35. Predict layer-1 backward gradient survival at depth L = 32.',
      'Plain Chain Jacobian: ∂x_L/∂x₁ = ∏ J_ℓ shrinks by 0.35 per layer → 0.35¹⁰ = 2.8×10⁻⁵ and 0.35³² ≈ 2.6×10⁻¹⁵. Early layers receive essentially zero learning signal.',
      'Residual Superhighway: ∂L/∂x_ℓ = ∂L/∂x_L (I + ∂/∂x_ℓ ∑ F_i). Because I has unit singular values, the direct path preserves gradient norm ≈ 1.0 even when branches are small or near-zero!',
      'Skip-Connection Invariant Confirmed! Identity skips prevent vanishing gradients; scaling branches by β = 1/√(2L) also prevents forward variance Var(x_L) = 1 + L·β²σ² from blowing up.',
    ],
    verdictSummary:
      'Plain chain decays exponentially as (0.35)³² ≈ 10⁻¹⁵; Identity skip x + (1/√2L)F(x) keeps early gradients O(1) and forward stream norm bounded.',
    isOkVerdict: true,
    defaultDepth: 32,
    defaultParam: 0.35,
    paramLabel: 'Branch Jacobian ||J_F||',
    paramMin: 0.1,
    paramMax: 0.9,
    paramStep: 0.05,
    formatParam: (v) => `||J_F|| = ${v.toFixed(2)}`,
  },
  'norm-placement': {
    id: 'norm-placement',
    shortLabel: '3. Post-LN vs. Pre-LN vs. DeepNorm',
    title: 'Normalization Placement: Forward Stream Norm & Backward Gradient Profile',
    subtitle: 'Comparing Post-LN, Pre-LN, and DeepNorm (α = (2N)^{1/4}) across N transformer blocks',
    predictionPrompt:
      'In a deep 36-block Transformer without learning-rate warmup, why does Pre-LN train reliably at step 0 while Post-LN struggles—and what is Pre-LN’s hidden architectural cost?',
    options: [
      { id: 'preln-curse', label: 'Pre-LN preserves identity gradients, but residual norm ||x_ℓ|| grows as √ℓ, diluting deep branches' },
      { id: 'postln-grow', label: 'Post-LN causes forward residual norms to grow as O(L) while Pre-LN clips them to 1.0' },
      { id: 'identical', label: 'Post-LN and Pre-LN produce identical Jacobians and residual norms at all depths' },
    ],
    truth: 'preln-curse',
    stepSummaries: [
      'Inspect forward stream RMS ||x_ℓ|| and backward gradient ratio ||g_ℓ|| / ||g_L|| across N = 36 blocks for Post-LN, Pre-LN, and DeepNorm. Predict Pre-LN’s strength and hidden trade-off.',
      'Post-LN (LN(x + F(x))): Forward norm is clamped to 1.0 at every block, so each LN divides backward gradients by √(1 + σ_F²), causing early-layer gradients to decay exponentially without warmup.',
      'Pre-LN (x + F(LN(x))): Unobstructed identity skip keeps backward gradients O(1) everywhere, BUT adding unit-scale branches causes ||x_ℓ|| to grow as √(1 + ℓ) — diluting upper-layer branch impact ("Pre-LN Curse")!',
      'DeepNorm Balance: Scaling the skip α = (2N)^{1/4} and init β = (8N)^{-1/4} inside LN(αx + F(x)) keeps Post-LN capacity while holding update norms O(1) at 1,000+ layers.',
    ],
    verdictSummary:
      'Pre-LN eliminates Post-LN gradient decay via the identity skip, at the cost of √ℓ residual norm growth; DeepNorm / Peri-LN / QK-Norm restore balance.',
    isOkVerdict: true,
    defaultDepth: 36,
    defaultParam: 1.0,
    paramLabel: 'Branch Output Scale σ_F',
    paramMin: 0.4,
    paramMax: 1.8,
    paramStep: 0.1,
    formatParam: (v) => `σ_F = ${v.toFixed(1)}`,
  },
  'clipping-geometry': {
    id: 'clipping-geometry',
    shortLabel: '4. Gradient Clipping Geometry',
    title: 'Global L₂ Norm Clipping vs. Elementwise Value Clipping on Gradient Spikes',
    subtitle: '2D parameter gradient g = (g₁, g₂) = (4.5, 1.5), ||g||₂ = 4.74 > threshold τ',
    predictionPrompt:
      'Given an exploding gradient vector g = (4.5, 1.5) (||g||₂ = 4.74, angle 18.4°) and threshold τ = 1.0, how does Global L₂ Norm Clipping differ geometrically from Elementwise Value Clipping?',
    options: [
      { id: 'both-rotate', label: 'Both rotate the gradient vector toward the 45° diagonal (1, 1)' },
      { id: 'l2-preserves', label: 'Global L₂ clipping preserves exact angle (18.4°); Value clipping clips to (1, 1) at 45°!' },
      { id: 'val-preserves', label: 'Value clipping preserves exact angle while Global L₂ zeroes out small components' },
    ],
    truth: 'l2-preserves',
    stepSummaries: [
      'Inspect a 2D gradient spike g = (4.5, 1.5) pointing toward the valley minimum along 18.4° (slope 1/3). Predict what happens when we cap gradients at τ = 1.0.',
      'Elementwise Value Clipping (clip(gᵢ, −τ, τ)): Independently clamps g₁=4.5→1.0 and g₂=1.5→1.0, yielding (1.0, 1.0)! The direction rotates by +26.6° toward the 45° hypercube corner.',
      'Global L₂ Norm Clipping (g · τ / ||g||₂): Scales both coordinates uniformly by 1.0 / 4.74 = 0.211, yielding (0.95, 0.32). The vector lands on the L₂ circle of radius τ with 0.0° angular distortion!',
      'Direction Invariant Confirmed! Global L₂ clipping acts as a pure adaptive step-size brake (η_eff = η·τ/||g||₂), preserving steepest-descent alignment −∇L.',
    ],
    verdictSummary:
      'Global L₂ clipping projects onto the τ-ball preserving exact descent angle (18.4°); value clipping distorts gradients toward hypercube corners (45°).',
    isOkVerdict: true,
    defaultDepth: 16,
    defaultParam: 1.0,
    paramLabel: 'Clip Threshold τ',
    paramMin: 0.5,
    paramMax: 2.5,
    paramStep: 0.1,
    formatParam: (v) => `τ = ${v.toFixed(1)}`,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Baseline Failure',
  '3. Mechanism Fix',
  '4. Verdict & Sweep',
] as const;

export function BackpropVarianceFlowLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('init-variance');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [depth, setDepth] = useState<number>(PRESETS['init-variance'].defaultDepth);
  const [paramVal, setParamVal] = useState<number>(PRESETS['init-variance'].defaultParam);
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
    setDepth(PRESETS[id].defaultDepth);
    setParamVal(PRESETS[id].defaultParam);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.bvlab-anim',
        { opacity: 0.45, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  // Precompute curves for Presets 1, 2, 3
  const initCurves = useMemo(() => {
    const layers = Array.from({ length: depth + 1 }, (_, i) => i);
    const xavier = layers.map((l) => Math.pow(0.5, l));
    const he = layers.map(() => 1.0);
    const customMult = 0.5 * paramVal * paramVal;
    const custom = layers.map((l) => Math.min(1e4, Math.pow(customMult, l)));
    return { layers, xavier, he, custom };
  }, [depth, paramVal]);

  const residualCurves = useMemo(() => {
    const layers = Array.from({ length: depth + 1 }, (_, i) => i);
    // Backward from layer L down to layer l (l = 0..L)
    const plainGrad = layers.map((l) => Math.pow(paramVal, depth - l));
    // Residual with branch Jacobian norm scaled by 1/sqrt(2*depth) or unscaled
    const beta = 1 / Math.sqrt(2 * depth);
    const resGrad = layers.map((l) => {
      // Expected norm with independent centered branches: sqrt((1 + beta^2 * paramVal^2)^(L-l))
      return Math.pow(1 + beta * beta * paramVal * paramVal, (depth - l) / 2);
    });
    const resFwdVar = layers.map((l) => 1 + l * beta * beta * 1.0);
    return { layers, plainGrad, resGrad, resFwdVar };
  }, [depth, paramVal]);

  const normCurves = useMemo(() => {
    const blocks = Array.from({ length: depth + 1 }, (_, i) => i);
    const sigmaF = paramVal;
    // Post-LN: forward norm clamped to 1.0; backward grad attenuates by 1 / sqrt(1 + sigmaF^2) per block
    const postLnFwd = blocks.map(() => 1.0);
    const postLnGrad = blocks.map((l) => Math.pow(1 / Math.sqrt(1 + 0.35 * sigmaF * sigmaF), depth - l));

    // Pre-LN: forward norm grows as sqrt(1 + l * sigmaF^2 * 0.5); backward grad stays ~O(1)
    const preLnFwd = blocks.map((l) => Math.sqrt(1 + 0.45 * sigmaF * sigmaF * l));
    const preLnGrad = blocks.map((l) => 1.0 + 0.04 * Math.sqrt(depth - l) * 0.2);

    // DeepNorm: alpha = (2N)^{1/4}, beta = (8N)^{-1/4}, balanced forward ~1.0 and grad ~O(1)
    const deepNormFwd = blocks.map(() => 1.0);
    const deepNormGrad = blocks.map((l) => Math.pow(0.985, depth - l));

    return { blocks, postLnFwd, postLnGrad, preLnFwd, preLnGrad, deepNormFwd, deepNormGrad };
  }, [depth, paramVal]);

  const bannerClass = !showVerdict
    ? ''
    : preset.isOkVerdict
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Interactive Lab: Backprop Variance Flow, Residual Highways & Norm Geometry"
      badge="Step-0 POE · Theory & Forensics"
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
              setDepth(preset.defaultDepth);
              setParamVal(preset.defaultParam);
            }}
            title="Reset preset"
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

        {/* Prediction Stem */}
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

        {/* Live Sliders */}
        <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
          {presetId !== 'clipping-geometry' ? (
            <label className="panel-box slider-control" style={{ padding: '0.5rem 0.75rem' }}>
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Network Depth (L)</span>
                <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                  {depth} layers
                </span>
              </div>
              <input
                type="range"
                min={6}
                max={48}
                step={2}
                value={depth}
                onChange={(e) => setDepth(Number(e.target.value))}
              />
            </label>
          ) : (
            <div className="panel-box" style={{ padding: '0.5rem 0.75rem', fontSize: '0.78rem' }}>
              <div style={{ fontWeight: 650, color: 'var(--text)' }}>Fixed Spike Vector</div>
              <div className="mono" style={{ color: 'var(--text-muted)', marginTop: '0.18rem' }}>
                g = (4.50, 1.50), ||g||₂ = 4.74, angle = 18.4°
              </div>
            </div>
          )}

          <label className="panel-box slider-control" style={{ padding: '0.5rem 0.75rem' }}>
            <div className="kv-row">
              <span style={{ fontWeight: 600 }}>{preset.paramLabel}</span>
              <span className="mono" style={{ color: 'var(--purple)', fontWeight: 700 }}>
                {preset.formatParam(paramVal)}
              </span>
            </div>
            <input
              type="range"
              min={preset.paramMin}
              max={preset.paramMax}
              step={preset.paramStep}
              value={paramVal}
              onChange={(e) => setParamVal(Number(e.target.value))}
            />
          </label>
        </div>

        {/* SVG Canvas */}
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
            viewBox="0 0 820 272"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive simulation for ${preset.title}`}
          >
            {/* PRESET 1: XAVIER VS KAIMING HE */}
            {presetId === 'init-variance' && (() => {
              const x0 = 64;
              const x1 = 486;
              const yTop = 36;
              const yBot = 232;
              const mapX = (l: number) => x0 + (l / depth) * (x1 - x0);
              // Log10 variance in [-8, +4] -> [yBot, yTop]
              const mapLogY = (v: number) => {
                const lv = Math.max(-8, Math.min(4, Math.log10(Math.max(v, 1e-12))));
                return yBot - ((lv - -8) / 12) * (yBot - yTop);
              };

              const toPts = (arr: number[]) =>
                arr.map((v, idx) => `${mapX(idx).toFixed(1)},${mapLogY(v).toFixed(1)}`).join(' ');

              const xavEnd = initCurves.xavier[depth];
              const custEnd = initCurves.custom[depth];

              return (
                <>
                  {/* Grid lines */}
                  {[-8, -4, 0, 2, 4].map((exp) => {
                    const y = mapLogY(Math.pow(10, exp));
                    return (
                      <g key={exp}>
                        <line
                          x1={x0}
                          y1={y}
                          x2={x1}
                          y2={y}
                          stroke={exp === 0 ? 'var(--ok-border)' : 'var(--border)'}
                          strokeDasharray={exp === 0 ? '4 2' : '2 3'}
                          strokeWidth="1"
                        />
                        <text
                          x={x0 - 8}
                          y={y + 3}
                          textAnchor="end"
                          fontSize="8.2"
                          fontFamily="var(--font-mono)"
                          fill={exp === 0 ? 'var(--ok)' : 'var(--text-muted)'}
                        >
                          10<tspan baselineShift="super" fontSize="6.1">{exp}</tspan>
                        </text>
                      </g>
                    );
                  })}

                  <line x1={x0} y1={yBot} x2={x1 + 8} y2={yBot} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={x0} y1={yTop - 6} x2={x0} y2={yBot} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x={x0} y={yBot + 16} fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Layer 0
                  </text>
                  <text x={x1} y={yBot + 16} textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Layer {depth}
                  </text>
                  <text x={(x0 + x1) / 2} y={yBot + 16} textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    ReLU Layer Index ℓ (Log₁₀ Activation Variance)
                  </text>

                  {/* Xavier baseline curve */}
                  {showStep1 && (
                    <polyline
                      className="bvlab-anim"
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="2.3"
                      points={toPts(initCurves.xavier)}
                    />
                  )}

                  {/* Kaiming He curve */}
                  {showStep2 && (
                    <polyline
                      className="bvlab-anim"
                      fill="none"
                      stroke="var(--ok)"
                      strokeWidth="2.5"
                      points={toPts(initCurves.he)}
                    />
                  )}

                  {/* Custom interactive slider curve */}
                  <polyline
                    fill="none"
                    stroke="var(--purple)"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                    points={toPts(initCurves.custom)}
                  />

                  {/* Right Diagnostics Cards */}
                  <rect x="514" y="24" width="290" height="66" rx="8" fill={showStep1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke="var(--danger-border)" />
                  <text x="528" y="44" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Xavier (g = 1.0, σ² = 1/n)
                  </text>
                  <text x="528" y="61" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    0.5<tspan baselineShift="super" fontSize="6.2">{depth}</tspan> = {xavEnd.toExponential(2)}
                  </text>
                  <text x="528" y="77" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
                    {showStep1 ? 'Exponential signal collapse!' : 'Advance to Step 2 to inspect'}
                  </text>

                  <rect x="514" y="100" width="290" height="66" rx="8" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok-border)" />
                  <text x="528" y="120" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Kaiming He (g = √2, σ² = 2/n)
                  </text>
                  <text x="528" y="137" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    (0.5 × 2)<tspan baselineShift="super" fontSize="6.2">{depth}</tspan> = 1.00 (unit variance)
                  </text>
                  <text x="528" y="153" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showStep2 ? 'Exact variance preservation ✓' : 'Advance to Step 3 to compare'}
                  </text>

                  <rect x="514" y="176" width="290" height="68" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
                  <text x="528" y="196" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                    Live Slider: g = {paramVal.toFixed(2)}
                  </text>
                  <text x="528" y="213" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Layer mult = {(0.5 * paramVal * paramVal).toFixed(3)}×
                  </text>
                  <text x="528" y="229" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--purple)">
                    Var(h<tspan baselineShift="sub" fontSize="6.0">{depth}</tspan>) = {custEnd >= 1e4 ? '> 1.0e+4 (Exploded)' : custEnd.toExponential(2)}
                  </text>
                </>
              );
            })()}

            {/* PRESET 2: RESIDUAL HIGHWAY */}
            {presetId === 'residual-highway' && (() => {
              const x0 = 64;
              const x1 = 486;
              const yTop = 36;
              const yBot = 232;
              const mapX = (l: number) => x0 + (l / depth) * (x1 - x0);
              const mapLogY = (v: number) => {
                const lv = Math.max(-14, Math.min(2, Math.log10(Math.max(v, 1e-16))));
                return yBot - ((lv - -14) / 16) * (yBot - yTop);
              };
              const toPts = (arr: number[]) =>
                arr.map((v, idx) => `${mapX(idx).toFixed(1)},${mapLogY(v).toFixed(1)}`).join(' ');

              const plainL1 = residualCurves.plainGrad[0];
              const resL1 = residualCurves.resGrad[0];

              return (
                <>
                  {[-12, -8, -4, 0].map((exp) => {
                    const y = mapLogY(Math.pow(10, exp));
                    return (
                      <g key={exp}>
                        <line
                          x1={x0}
                          y1={y}
                          x2={x1}
                          y2={y}
                          stroke={exp === 0 ? 'var(--ok-border)' : 'var(--border)'}
                          strokeDasharray={exp === 0 ? '4 2' : '2 3'}
                          strokeWidth="1"
                        />
                        <text x={x0 - 8} y={y + 3} textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill={exp === 0 ? 'var(--ok)' : 'var(--text-muted)'}>
                          10<tspan baselineShift="super" fontSize="6.1">{exp}</tspan>
                        </text>
                      </g>
                    );
                  })}

                  <line x1={x0} y1={yBot} x2={x1 + 8} y2={yBot} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={x0} y1={yTop - 6} x2={x0} y2={yBot} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x={x0} y={yBot + 16} fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Layer 0 (Early)
                  </text>
                  <text x={x1} y={yBot + 16} textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Layer {depth} (Loss)
                  </text>
                  <text x={(x0 + x1) / 2} y={yBot + 16} textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Backward Signal Propagation (Right → Left)
                  </text>

                  {showStep1 && (
                    <polyline
                      className="bvlab-anim"
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="2.4"
                      points={toPts(residualCurves.plainGrad)}
                    />
                  )}

                  {showStep2 && (
                    <polyline
                      className="bvlab-anim"
                      fill="none"
                      stroke="var(--ok)"
                      strokeWidth="2.6"
                      points={toPts(residualCurves.resGrad)}
                    />
                  )}

                  <rect x="514" y="24" width="290" height="68" rx="8" fill={showStep1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke="var(--danger-border)" />
                  <text x="528" y="44" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Plain Chain: ∏ J<tspan baselineShift="sub" fontSize="7.0">ℓ</tspan>
                  </text>
                  <text x="528" y="61" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Layer-0 grad ratio = {plainL1.toExponential(2)}
                  </text>
                  <text x="528" y="77" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
                    {showStep1 ? 'Early layers starved of gradient!' : 'Predict Layer-0 gradient survival'}
                  </text>

                  <rect x="514" y="102" width="290" height="68" rx="8" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok-border)" />
                  <text x="528" y="122" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Residual: I + ∑ ∂F<tspan baselineShift="sub" fontSize="7.0">i</tspan>/∂x<tspan baselineShift="sub" fontSize="7.0">ℓ</tspan>
                  </text>
                  <text x="528" y="139" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Layer-0 grad ratio = {resL1.toFixed(3)} (O(1))
                  </text>
                  <text x="528" y="155" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showStep2 ? 'Identity superhighway intact ✓' : 'Advance to Step 3 for skip flow'}
                  </text>

                  <rect x="514" y="180" width="290" height="64" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
                  <text x="528" y="200" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    1/√(2L) Branch Scaling Check
                  </text>
                  <text x="528" y="217" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    β = {(1 / Math.sqrt(2 * depth)).toFixed(3)} ⇒ Var(x<tspan baselineShift="sub" fontSize="6.1">{depth}</tspan>) = {residualCurves.resFwdVar[depth].toFixed(2)}
                  </text>
                  <text x="528" y="232" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Bounded forward variance (no depth blow-up)
                  </text>
                </>
              );
            })()}

            {/* PRESET 3: POST-LN vs PRE-LN vs DEEPNORM */}
            {presetId === 'norm-placement' && (() => {
              const x0 = 64;
              const x1 = 486;
              const yTop = 36;
              const yBot = 232;
              const mapX = (l: number) => x0 + (l / depth) * (x1 - x0);
              const maxStream = Math.max(4.5, normCurves.preLnFwd[depth] * 1.15);
              const mapY = (v: number) => yBot - (Math.min(maxStream, Math.max(0, v)) / maxStream) * (yBot - yTop);
              const toPts = (arr: number[]) =>
                arr.map((v, idx) => `${mapX(idx).toFixed(1)},${mapY(v).toFixed(1)}`).join(' ');

              return (
                <>
                  {[0, 1, 2, 3, 4].map((val) => {
                    if (val > maxStream) return null;
                    const y = mapY(val);
                    return (
                      <g key={val}>
                        <line x1={x0} y1={y} x2={x1} y2={y} stroke={val === 1 ? 'var(--ok-border)' : 'var(--border)'} strokeDasharray="3 3" strokeWidth="1" />
                        <text x={x0 - 8} y={y + 3} textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                          {val.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}

                  <line x1={x0} y1={yBot} x2={x1 + 8} y2={yBot} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={x0} y1={yTop - 6} x2={x0} y2={yBot} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x={(x0 + x1) / 2} y={yBot + 16} textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Transformer Block ℓ (0 → {depth}): Forward RMS ||x<tspan baselineShift="sub" fontSize="6.1">ℓ</tspan>|| &amp; Early Grad Survival
                  </text>

                  {/* Post-LN grad decay */}
                  {showStep1 && (
                    <polyline
                      className="bvlab-anim"
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="2.3"
                      points={toPts(normCurves.postLnGrad)}
                    />
                  )}

                  {/* Pre-LN forward norm growth */}
                  {showStep2 && (
                    <g className="bvlab-anim">
                      <polyline fill="none" stroke="var(--warn)" strokeWidth="2.4" points={toPts(normCurves.preLnFwd)} />
                      <polyline fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 3" points={toPts(normCurves.preLnGrad)} />
                    </g>
                  )}

                  {/* DeepNorm */}
                  {showVerdict && (
                    <polyline
                      className="bvlab-anim"
                      fill="none"
                      stroke="var(--ok)"
                      strokeWidth="2.4"
                      points={toPts(normCurves.deepNormGrad)}
                    />
                  )}

                  <rect x="514" y="24" width="290" height="66" rx="8" fill={showStep1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke="var(--danger-border)" />
                  <text x="528" y="44" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Post-LN Backward Grad (Red)
                  </text>
                  <text x="528" y="61" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Block-0 grad = {normCurves.postLnGrad[0].toFixed(3)}× top layer
                  </text>
                  <text x="528" y="77" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--danger)">
                    LN shrinks backward flow at every block
                  </text>

                  <rect x="514" y="100" width="290" height="68" rx="8" fill={showStep2 ? 'var(--warn-soft)' : 'var(--bg-elevated)'} stroke="var(--warn-border)" />
                  <text x="528" y="120" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    Pre-LN Stream ||x<tspan baselineShift="sub" fontSize="6.8">ℓ</tspan>|| (Amber)
                  </text>
                  <text x="528" y="137" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    ||x<tspan baselineShift="sub" fontSize="6.1">{depth}</tspan>|| = {normCurves.preLnFwd[depth].toFixed(2)} (grows as √ℓ)
                  </text>
                  <text x="528" y="153" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--accent)">
                    Grad (dashed blue) ≈ 1.0, branch ratio diluted
                  </text>

                  <rect x="514" y="178" width="290" height="66" rx="8" fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok-border)" />
                  <text x="528" y="198" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    DeepNorm α=(2N)<tspan baselineShift="super" fontSize="6.8">¼</tspan> (Green)
                  </text>
                  <text x="528" y="215" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    α = {Math.pow(2 * depth, 0.25).toFixed(2)}, β = {Math.pow(8 * depth, -0.25).toFixed(3)}
                  </text>
                  <text x="528" y="231" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Block-0 grad = {normCurves.deepNormGrad[0].toFixed(2)}, norm = 1.0 ✓
                  </text>
                </>
              );
            })()}

            {/* PRESET 4: GRADIENT CLIPPING GEOMETRY */}
            {presetId === 'clipping-geometry' && (() => {
              const cx = 140;
              const cy = 222;
              const scale = 42; // 1 unit = 42px
              const mapX = (gx: number) => cx + gx * scale;
              const mapY = (gy: number) => cy - gy * scale;

              const g1 = 4.5;
              const g2 = 1.5;
              const normG = Math.hypot(g1, g2);
              const tau = paramVal;
              const l2Scale = Math.min(1, tau / normG);
              const l2x = g1 * l2Scale;
              const l2y = g2 * l2Scale;
              const valx = Math.min(tau, g1);
              const valy = Math.min(tau, g2);
              const valAngle = (Math.atan2(valy, valx) * 180) / Math.PI;
              const trueAngle = (Math.atan2(g2, g1) * 180) / Math.PI;

              return (
                <>
                  <defs>
                    <marker id="bv-arr-raw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
                    </marker>
                    <marker id="bv-arr-val" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                    </marker>
                    <marker id="bv-arr-l2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                    </marker>
                  </defs>

                  {/* Axes */}
                  <line x1="62" y1={cy} x2="462" y2={cy} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={cx} y1="30" x2={cx} y2="246" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="468" y={cy + 4} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">g₁</text>
                  <text x={cx - 16} y="36" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">g₂</text>

                  {/* L_inf box (value clip) and L_2 ball */}
                  <rect
                    x={cx - tau * scale}
                    y={cy - tau * scale}
                    width={2 * tau * scale}
                    height={2 * tau * scale}
                    fill="none"
                    stroke="var(--danger-border)"
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={tau * scale}
                    fill="var(--ok-soft)"
                    fillOpacity="0.45"
                    stroke="var(--ok)"
                    strokeWidth="1.6"
                  />

                  {/* Raw exploding gradient */}
                  <line
                    x1={cx}
                    y1={cy}
                    x2={mapX(g1)}
                    y2={mapY(g2)}
                    stroke="var(--text-muted)"
                    strokeWidth="1.8"
                    strokeDasharray="5 3"
                    markerEnd="url(#bv-arr-raw)"
                  />
                  <circle cx={mapX(g1)} cy={mapY(g2)} r="4" fill="var(--text-muted)" />
                  <text x={mapX(g1) - 6} y={mapY(g2) - 10} textAnchor="end" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Raw g = (4.5, 1.5), θ={trueAngle.toFixed(1)}°
                  </text>

                  {/* Step 1: Value Clipping */}
                  {showStep1 && (
                    <g className="bvlab-anim">
                      <line
                        x1={cx}
                        y1={cy}
                        x2={mapX(valx)}
                        y2={mapY(valy)}
                        stroke="var(--danger)"
                        strokeWidth="2.4"
                        markerEnd="url(#bv-arr-val)"
                      />
                      <circle cx={mapX(valx)} cy={mapY(valy)} r="4.5" fill="var(--danger)" />
                      <text x={mapX(valx) + 8} y={mapY(valy) - 6} fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        Value clip ({valx.toFixed(1)}, {valy.toFixed(1)}), θ={valAngle.toFixed(1)}° ✗
                      </text>
                    </g>
                  )}

                  {/* Step 2: Global L2 Norm Clipping */}
                  {showStep2 && (
                    <g className="bvlab-anim">
                      <line
                        x1={cx}
                        y1={cy}
                        x2={mapX(l2x)}
                        y2={mapY(l2y)}
                        stroke="var(--ok)"
                        strokeWidth="2.8"
                        markerEnd="url(#bv-arr-l2)"
                      />
                      <circle cx={mapX(l2x)} cy={mapY(l2y)} r="4.8" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.2" />
                      <text x={mapX(l2x) + 10} y={mapY(l2y) + 14} fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        L₂ clip ({l2x.toFixed(2)}, {l2y.toFixed(2)}), θ={trueAngle.toFixed(1)}° ✓
                      </text>
                    </g>
                  )}

                  {/* Right Cards */}
                  <rect x="514" y="24" width="290" height="68" rx="8" fill={showStep1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke="var(--danger-border)" />
                  <text x="528" y="44" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Elementwise Value Clip (L∞ Box)
                  </text>
                  <text x="528" y="61" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    g<tspan baselineShift="sub" fontSize="6.1">val</tspan> = ({valx.toFixed(2)}, {valy.toFixed(2)})
                  </text>
                  <text x="528" y="77" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Angle error: +{(valAngle - trueAngle).toFixed(1)}° distortion!
                  </text>

                  <rect x="514" y="102" width="290" height="68" rx="8" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke="var(--ok-border)" />
                  <text x="528" y="122" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Global L₂ Clip: g · min(1, τ/||g||₂)
                  </text>
                  <text x="528" y="139" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    g<tspan baselineShift="sub" fontSize="6.1">L2</tspan> = ({l2x.toFixed(2)}, {l2y.toFixed(2)}), scale = {l2Scale.toFixed(3)}
                  </text>
                  <text x="528" y="155" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Angle error: 0.0° (true steepest direction ✓)
                  </text>

                  <rect x="514" y="180" width="290" height="64" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
                  <text x="528" y="200" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                    Effective Step-Size Equivalence
                  </text>
                  <text x="528" y="217" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    η<tspan baselineShift="sub" fontSize="6.1">eff</tspan> = η · (τ / ||g||₂) = {(l2Scale * 100).toFixed(1)}% of η
                  </text>
                  <text x="528" y="232" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Acts as radial brake on steep loss cliffs
                  </text>
                </>
              );
            })()}
          </svg>
        </div>

        {/* Verdict Banner */}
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
