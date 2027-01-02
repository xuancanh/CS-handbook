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
  | 'xor-collapse'
  | 'activation-regions'
  | 'dead-relu-trap'
  | 'telgarsky-sawtooth';

type ActivationKind = 'relu' | 'gelu' | 'silu';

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
  'xor-collapse': {
    id: 'xor-collapse',
    shortLabel: '1. XOR Linear Collapse vs. MLP',
    title: 'Single Perceptron Failure vs. 2-Layer ReLU Folding on XOR',
    subtitle: 'Points: (0,0)→0, (0,1)→1, (1,0)→1, (1,1)→0',
    predictionPrompt:
      'For the 4 XOR corners, can a single hyperplane w₁x₁ + w₂x₂ + b = 0 classify all 4 points accurately, and how many hidden ReLU units suffice?',
    options: [
      { id: 'single-ok', label: 'A single perceptron reaches 100% by rotating w' },
      { id: 'need-two', label: 'Single perceptron maxes at 75% (3/4); 2 hidden ReLU units reach 100%' },
      { id: 'need-four', label: 'At least 4 hidden units are required—one per corner' },
    ],
    truth: 'need-two',
    stepSummaries: [
      'Inspect the 4 XOR points in (x₁, x₂) space: class 0 at (0,0), (1,1) and class 1 at (0,1), (1,0). Notice their convex hulls intersect at (0.5, 0.5). Predict what a single line vs. 2 hidden ReLUs achieves.',
      'Single Perceptron Limit: any line w₁x₁ + w₂x₂ + b = 0 leaves at least one corner on the wrong half-space (best accuracy = 75%, 3/4 points). Linear separability fails.',
      '2-Unit ReLU Fold: h₁ = ReLU(x₁ + x₂) and h₂ = ReLU(x₁ + x₂ − 1) carve ℝ² into 3 parallel linear strips, folding (0,0) and (1,1) onto the same side of ŷ = h₁ − 2h₂.',
      'Exact XOR Separation! Output ŷ = h₁ − 2h₂ gives exact values 0, 1, 1, 0 across the 4 corners, proving depth-2 nonlinearity overcomes linear inseparability.',
    ],
    verdictSummary:
      'Convex hulls of XOR overlap at (0.5, 0.5), capping 1-layer accuracy at 75%; 2 ReLU units fold the strip 0 < x₁+x₂ < 1 to achieve 100%.',
    isOkVerdict: true,
  },
  'activation-regions': {
    id: 'activation-regions',
    shortLabel: '2. ReLU Polytopes vs. GELU/SiLU',
    title: 'Piecewise-Linear Convex Regions (ReLU) vs. Smooth Boundaries (GELU / SiLU)',
    subtitle: '2-layer MLP (d_in = 2, m = 3 hidden units) enclosing a compact 2D region',
    predictionPrompt:
      'With d_in = 2 inputs and m = 3 ReLU hidden neurons, what is the MAXIMUM number of convex linear regions (Zaslavsky bound) the layer can form?',
    options: [
      { id: 'three', label: '3 regions (one per hidden neuron)' },
      { id: 'seven', label: '7 regions: C(3,0) + C(3,1) + C(3,2) = 1 + 3 + 3 = 7' },
      { id: 'eight', label: '8 regions (2³ orthants always exist in 2D)' },
    ],
    truth: 'seven',
    stepSummaries: [
      'Inspect 3 hidden hyperplanes in ℝ² forming a triangle around the origin. Toggle ReLU, GELU, and SiLU below to compare sharp polytope creases against smooth curves.',
      'Apply Zaslavsky’s hyperplane arrangement theorem: 3 lines in general position in ℝ² partition the plane into Σₖ₌₀² C(3, k) = 1 + 3 + 3 = 7 convex polytopes (the 8th orthant (−,−,−) is empty!).',
      'Compare activations: ReLU produces an exact polygonal triangle where each region is purely affine A_σx + c_σ; GELU and SiLU round the corners with C^∞ smooth non-zero curvature.',
      'Smooth activations (GELU / SiLU) retain non-zero gradients near the boundary and avoid sharp gradient discontinuities while preserving compact decision regions.',
    ],
    verdictSummary:
      '3 lines in ℝ² create at most 7 convex polytopes (not 2³ = 8); ReLU yields exact piecewise-linear facets while GELU/SiLU smooth the creases.',
    isOkVerdict: true,
  },
  'dead-relu-trap': {
    id: 'dead-relu-trap',
    shortLabel: '3. Dead-ReLU Trapping',
    title: 'Dead-ReLU Gradient Collapse vs. SiLU / Negative-Slope Rescue',
    subtitle: 'Neuron pre-activation z = w₁x₁ + w₂x₂ + b across 4 training samples',
    predictionPrompt:
      'After a large learning-rate step pushes Neuron #2’s bias to b = −2.6 so z₂ < 0 for EVERY input in the dataset, what happens to its weight gradient ∂L/∂w₂ on all future steps?',
    options: [
      { id: 'recovers', label: 'It shrinks slowly and recovers once other neurons converge' },
      { id: 'oscillates', label: 'It oscillates between positive and negative values' },
      { id: 'dead', label: 'Identically 0.0 everywhere — Neuron #2 is permanently trapped dead' },
    ],
    truth: 'dead',
    stepSummaries: [
      'Inspect the 4 data samples in ℝ² and Neuron #2’s hyperplane w₂ᵀx + b₂ = 0. Drag the bias slider b₂ or switch activation to observe active vs. gated samples.',
      'Because ReLU(z) = 0 and ReLU′(z) = 0 for all z < 0, every sample falling on the negative half-space produces zero forward activation AND zero backward local gradient δ₂ = 0.',
      'Check ∂L/∂w₂ = Σᵢ δ₂,ᵢ xᵢ = 0 and ∂L/∂b₂ = Σᵢ δ₂,ᵢ = 0 across the entire batch! Standard gradient descent cannot move the hyperplane back toward the data.',
      'Dead-ReLU Trap Confirmed! Proper He initialization (Var = 2/d_in), controlled learning rates, or smooth activations (SiLU/GELU with non-zero negative derivative) prevent permanent collapse.',
    ],
    verdictSummary:
      'When b₂ ≤ −2.4 pushes all training samples into z₂ < 0, ReLU′(z₂) = 0 annihilates 100% of parameter gradients; SiLU/GELU keep non-zero flow.',
    isOkVerdict: false,
  },
  'telgarsky-sawtooth': {
    id: 'telgarsky-sawtooth',
    shortLabel: '4. Telgarsky Depth Separation',
    title: 'Telgarsky Exponential Sawtooth Amplification: Depth L vs. Width m',
    subtitle: 'Repeated composition of 1D triangle map g(x) = 2·ReLU(x) − 4·ReLU(x − 0.5) + 2·ReLU(x − 1)',
    predictionPrompt:
      'Each composition of the 3-unit triangle map g(x) folds [0, 1] in half. How many linear pieces does a depth-L composition g∘⋯∘g(x) (L = 4) produce?',
    options: [
      { id: 'linear', label: '8 linear pieces (grows linearly as 2L)' },
      { id: 'exp', label: '16 linear pieces (2^L exponential growth with only 3L units)' },
      { id: 'const', label: '2 linear pieces (composing piecewise-linear maps cannot add kinks)' },
    ],
    truth: 'exp',
    stepSummaries: [
      'Inspect the base 1-layer triangle g(x) on [0, 1]: 1 peak and 2 linear pieces built from just 3 ReLU units. Adjust the Depth L slider (1..4) to watch compositions fold.',
      'At Depth L = 2, g(g(x)) maps both rising [0, 0.5] and falling [0.5, 1] halves through g again, doubling peaks to 2 and linear segments to 2² = 4.',
      'At Depth L = 3 and L = 4, each layer doubles frequency: 8 segments (4 peaks) at L = 3 and 16 segments (8 peaks) at L = 4 using only O(L) parameters!',
      'Telgarsky Separation Proven! A shallow 2-layer network needs Ω(2^L) width to match the oscillations generated by O(L) units across L composed layers.',
    ],
    verdictSummary:
      'Depth L generates 2^L piecewise-linear segments with O(L) parameters, whereas a shallow ReLU net needs Ω(2^L) units to represent the same oscillatory function.',
    isOkVerdict: true,
  },
};

const PRESET_ORDER: PresetId[] = [
  'xor-collapse',
  'activation-regions',
  'dead-relu-trap',
  'telgarsky-sawtooth',
];

const STEP_LABELS = [
  'Step 0 · Setup & Predict',
  'Step 1 · Geometry / Forward',
  'Step 2 · Gradients / Folding',
  'Step 3 · Verdict & Explain',
];

function evalActivation(kind: ActivationKind, z: number): number {
  if (kind === 'relu') return z > 0 ? z : 0;
  if (kind === 'silu') return z / (1 + Math.exp(-z));
  // GELU approximation (Hendrycks & Gimpel, 2016)
  const c = Math.sqrt(2 / Math.PI);
  return 0.5 * z * (1 + Math.tanh(c * (z + 0.044715 * z * z * z)));
}

function evalActivationDeriv(kind: ActivationKind, z: number): number {
  if (kind === 'relu') return z > 0 ? 1 : 0;
  if (kind === 'silu') {
    const s = 1 / (1 + Math.exp(-z));
    return s + z * s * (1 - s);
  }
  const c = Math.sqrt(2 / Math.PI);
  const inner = c * (z + 0.044715 * z * z * z);
  const t = Math.tanh(inner);
  const dt = (1 - t * t) * c * (1 + 3 * 0.044715 * z * z);
  return 0.5 * (1 + t) + 0.5 * z * dt;
}

function triangleMap(x: number): number {
  const r1 = x > 0 ? x : 0;
  const r2 = x - 0.5 > 0 ? x - 0.5 : 0;
  const r3 = x - 1 > 0 ? x - 1 : 0;
  return 2 * r1 - 4 * r2 + 2 * r3;
}

function composedSawtooth(x: number, depth: number): number {
  let v = x;
  for (let i = 0; i < depth; i++) {
    v = triangleMap(v);
  }
  return v;
}

export function MlpDecisionBoundaryLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('xor-collapse');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Interactive parameters that learners can also tweak live
  const [useMlpOnXor, setUseMlpOnXor] = useState(true);
  const [actKind, setActKind] = useState<ActivationKind>('relu');
  const [deadBias, setDeadBias] = useState<number>(-2.6);
  const [deadAct, setDeadAct] = useState<ActivationKind>('relu');
  const [sawDepth, setSawDepth] = useState<number>(3);

  const svgRef = useRef<SVGSVGElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (!svgRef.current || reducedMotion) return;
      const targets = svgRef.current.querySelectorAll('.mlp-anim');
      if (targets.length === 0) return;
      gsap.fromTo(
        targets,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.05, ease: 'power2.out' }
      );
    },
    { scope: svgRef, dependencies: [presetId, step, useMlpOnXor, actKind, deadBias, deadAct, sawDepth, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  // Precompute 2D heatmap grid for Preset 1 & 2
  const xorHeatmap = useMemo(() => {
    if (presetId !== 'xor-collapse') return [];
    const cells: { ix: number; iy: number; val: number }[] = [];
    const N = 22;
    const mlpMode = step === 1 ? false : step >= 2 ? true : useMlpOnXor;
    for (let iy = 0; iy < N; iy++) {
      for (let ix = 0; ix < N; ix++) {
        const x1 = -0.25 + (ix + 0.5) * (1.5 / N);
        const x2 = -0.25 + (iy + 0.5) * (1.5 / N);
        let yHat = 0;
        if (!mlpMode) {
          // Best single linear separator: x1 + x2 - 0.5 -> fails (1,1)
          const z = 1.6 * (x1 + x2 - 0.5);
          yHat = 1 / (1 + Math.exp(-z));
        } else {
          // Exact integer-weight 2-unit ReLU XOR network:
          // h1 = ReLU(x1 + x2), h2 = ReLU(x1 + x2 - 1), y_hat = h1 - 2*h2
          const h1 = Math.max(0, x1 + x2);
          const h2 = Math.max(0, x1 + x2 - 1);
          const out = 2.6 * (h1 - 2 * h2 - 0.5);
          yHat = 1 / (1 + Math.exp(-2.2 * out));
        }
        cells.push({ ix, iy, val: yHat });
      }
    }
    return cells;
  }, [presetId, step, useMlpOnXor]);

  const polytopeHeatmap = useMemo(() => {
    if (presetId !== 'activation-regions') return [];
    const cells: { ix: number; iy: number; val: number }[] = [];
    const N = 24;
    // Triangle of 3 half-spaces enclosing origin:
    // z1 = 1 - x2, z2 = 1 + 0.866*x1 + 0.5*x2, z3 = 1 - 0.866*x1 + 0.5*x2
    // Wait: inside triangle all 3 > 0; outside, negative slopes!
    // Using f(x) = 2.2 - sum ReLU(-z_j) -> positive only inside triangle!
    for (let iy = 0; iy < N; iy++) {
      for (let ix = 0; ix < N; ix++) {
        const x1 = -1.6 + (ix + 0.5) * (3.2 / N);
        const x2 = -1.6 + (iy + 0.5) * (3.2 / N);
        const z1 = -(0.85 - x2);
        const z2 = -(0.85 + 0.866 * x1 + 0.5 * x2);
        const z3 = -(0.85 - 0.866 * x1 + 0.5 * x2);
        const h1 = evalActivation(actKind, 2.2 * z1);
        const h2 = evalActivation(actKind, 2.2 * z2);
        const h3 = evalActivation(actKind, 2.2 * z3);
        const score = 1.15 - (h1 + h2 + h3);
        const prob = 1 / (1 + Math.exp(-2.8 * score));
        cells.push({ ix, iy, val: prob });
      }
    }
    return cells;
  }, [presetId, actKind]);

  const showStep2 = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction === preset.truth;

  const bannerClass = showVerdict
    ? preset.isOkVerdict
      ? 'lab-banner--ok'
      : 'lab-banner--danger'
    : step > 0
    ? 'lab-banner--warn'
    : '';

  return (
    <CustomLab
      title="Interactive Lab: MLP Decision Boundaries, Polytopes, Dead ReLUs & Depth Separation"
      badge="Predict · Observe · Explain"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">{step + 1} / 4</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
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
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          {PRESET_ORDER.map((id) => (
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
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-btn ${step === idx ? 'active' : ''}`}
              style={{ fontSize: '0.73rem', padding: '0.2rem 0.5rem' }}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
          <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
            {preset.subtitle}
          </span>
        </div>

        {/* Step 0 Prediction Prompt */}
        {step === 0 && (
          <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.7rem 0.9rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
              <HelpCircle size={14} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)' }}>
                Predict Before Stepping ({preset.title})
              </span>
            </div>
            <div style={{ fontSize: '0.83rem', color: 'var(--text)', marginBottom: '0.45rem' }}>
              {preset.predictionPrompt}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {preset.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                  onClick={() => {
                    setPrediction(opt.id);
                    setStep(1);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Parameter Strip (live exploration per preset) */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.85rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.75rem',
            background: 'var(--bg-subtle)',
          }}
        >
          {presetId === 'xor-collapse' && (
            <>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                Architecture Toggle:
              </span>
              <button
                type="button"
                className={`step-btn ${!useMlpOnXor ? 'danger-active' : ''}`}
                onClick={() => setUseMlpOnXor(false)}
              >
                1-Layer Perceptron (Linear)
              </button>
              <button
                type="button"
                className={`step-btn ${useMlpOnXor ? 'active' : ''}`}
                onClick={() => setUseMlpOnXor(true)}
              >
                2-Layer ReLU MLP (2 Hidden Units)
              </button>
            </>
          )}

          {presetId === 'activation-regions' && (
            <>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                Hidden Activation:
              </span>
              {(['relu', 'gelu', 'silu'] as ActivationKind[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  className={`step-btn ${actKind === k ? 'active' : ''}`}
                  onClick={() => setActKind(k)}
                >
                  {k.toUpperCase()}
                </button>
              ))}
            </>
          )}

          {presetId === 'dead-relu-trap' && (
            <>
              <label className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>Neuron #2 Bias b₂ = {deadBias.toFixed(1)}:</span>
                <input
                  type="range"
                  min={-3.2}
                  max={0.8}
                  step={0.2}
                  value={deadBias}
                  onChange={(e) => setDeadBias(parseFloat(e.target.value))}
                  style={{ width: 130, accentColor: 'var(--accent)' }}
                />
              </label>
              <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.75rem' }}>Activation:</span>
                {(['relu', 'silu', 'gelu'] as ActivationKind[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    className={`step-btn ${deadAct === k ? 'active' : ''}`}
                    onClick={() => setDeadAct(k)}
                  >
                    {k.toUpperCase()}
                  </button>
                ))}
              </div>
            </>
          )}

          {presetId === 'telgarsky-sawtooth' && (
            <>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                Composition Depth L:
              </span>
              {[1, 2, 3, 4].map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`step-btn ${sawDepth === d ? 'active' : ''}`}
                  onClick={() => setSawDepth(d)}
                >
                  L = {d} ({Math.pow(2, d)} pieces)
                </button>
              ))}
            </>
          )}
        </div>

        {/* Visualization Canvas */}
        <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
          <svg
            ref={svgRef}
            viewBox="0 0 820 278"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            {/* PRESET 1: XOR LINEAR COLLAPSE VS 2-LAYER MLP */}
            {presetId === 'xor-collapse' && (() => {
              const mlpActive = step === 1 ? false : step >= 2 ? true : useMlpOnXor;
              // Map x1,x2 in [-0.25, 1.25] -> x in [72, 336], y in [238, 44]
              const mapX = (x: number) => 72 + ((x + 0.25) / 1.5) * 264;
              const mapY = (y: number) => 238 - ((y + 0.25) / 1.5) * 194;
              const cellW = 264 / 22;
              const cellH = 194 / 22;

              const xorPts = [
                { x1: 0, x2: 0, cls: 0, lbl: '(0,0)' },
                { x1: 1, x2: 1, cls: 0, lbl: '(1,1)' },
                { x1: 0, x2: 1, cls: 1, lbl: '(0,1)' },
                { x1: 1, x2: 0, cls: 1, lbl: '(1,0)' },
              ];

              return (
                <>
                  <text x="26" y="26" fontSize="10.5" fontWeight="700" fill="var(--text)">
                    {mlpActive ? 'Input Space (x₁, x₂) — 2-Layer ReLU MLP' : 'Input Space (x₁, x₂) — 1-Layer Perceptron'}
                  </text>

                  {/* Heatmap cells */}
                  {xorHeatmap.map((c) => (
                    <rect
                      key={`${c.ix}-${c.iy}`}
                      x={72 + c.ix * cellW}
                      y={238 - (c.iy + 1) * cellH}
                      width={cellW + 0.5}
                      height={cellH + 0.5}
                      fill={c.val >= 0.5 ? 'var(--ok)' : 'var(--danger)'}
                      opacity={0.12 + 0.26 * Math.abs(c.val - 0.5) * 2}
                    />
                  ))}

                  {/* Convex hull diagonals in Step 0+ */}
                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(1)} y2={mapY(1)} stroke="var(--danger)" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.65" />
                  <line x1={mapX(0)} y1={mapY(1)} x2={mapX(1)} y2={mapY(0)} stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.65" />

                  {/* Hyperplane(s): decision boundaries x₁+x₂ = 0.5 and x₁+x₂ = 1.5 */}
                  {!mlpActive ? (
                    <line x1={mapX(-0.25)} y1={mapY(0.75)} x2={mapX(0.75)} y2={mapY(-0.25)} stroke="var(--text)" strokeWidth="2.2" />
                  ) : (
                    <>
                      <line x1={mapX(-0.25)} y1={mapY(0.75)} x2={mapX(0.75)} y2={mapY(-0.25)} stroke="var(--accent)" strokeWidth="1.9" strokeDasharray="5 3" />
                      <line x1={mapX(0.25)} y1={mapY(1.25)} x2={mapX(1.25)} y2={mapY(0.25)} stroke="var(--purple)" strokeWidth="1.9" strokeDasharray="5 3" />
                    </>
                  )}

                  {/* Axes */}
                  <rect x="72" y="44" width="264" height="194" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="204" y="258" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    x₁ ∈ [−0.25, 1.25]
                  </text>

                  {/* 4 XOR corners */}
                  {xorPts.map((p) => (
                    <g key={p.lbl}>
                      <circle
                        cx={mapX(p.x1)}
                        cy={mapY(p.x2)}
                        r="6.5"
                        fill={p.cls === 1 ? 'var(--ok)' : 'var(--danger)'}
                        stroke="var(--bg-elevated)"
                        strokeWidth="1.8"
                      />
                      <text
                        x={mapX(p.x1) + (p.x1 === 1 ? 10 : -10)}
                        y={mapY(p.x2) + 3}
                        textAnchor={p.x1 === 1 ? 'start' : 'end'}
                        fontSize="8.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        {p.lbl}:{p.cls}
                      </text>
                    </g>
                  ))}

                  {/* Right Panel: Hidden Folded Space (h1, h2) */}
                  <rect x="408" y="14" width="396" height="250" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="424" y="34" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    Hidden Representation Space (h₁, h₂) &amp; Readout
                  </text>

                  {/* Hidden space axes */}
                  <line x1="446" y1="168" x2="660" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1="464" y1="54" x2="464" y2="184" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="665" y="171" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">h₁</text>
                  <text x="454" y="58" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">h₂</text>

                  {/* Exact mapped coordinates for h1=ReLU(x1+x2), h2=ReLU(x1+x2-1) */}
                  {showStep2 && (
                    <g className="mlp-anim">
                      {/* Separating line h1 - 2*h2 = 0.5 => h2 = 0.5*h1 - 0.25 */}
                      <line x1="464" y1="168" x2="650" y2="92" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />
                      <text x="580" y="96" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        h₁ − 2h₂ = 0.5
                      </text>
                    </g>
                  )}

                  {/* Mapped XOR points: (0,0)->(0,0), (0,1)&(1,0)->(1,0), (1,1)->(2,1) */}
                  <circle cx="464" cy="168" r="6" fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="1.4" />
                  <text x="470" y="182" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">(0,0)→(0,0)</text>

                  <circle cx="546" cy="168" r="6.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.4" />
                  <text x="546" y="154" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    (0,1),(1,0)→(1,0)
                  </text>

                  <circle cx="628" cy="96" r="6" fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="1.4" />
                  <text x="628" y="82" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    (1,1)→(2,1)
                  </text>

                  {/* Metrics box inside right panel */}
                  <rect x="424" y="196" width="364" height="54" rx="7" fill="var(--bg-elevated)" stroke={mlpActive ? 'var(--ok-border)' : 'var(--danger-border)'} />
                  <text x="438" y="216" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={mlpActive ? 'var(--ok)' : 'var(--danger)'}>
                    {mlpActive ? '2-Layer ReLU MLP: Accuracy = 100% (4/4 exact)' : '1-Layer Perceptron: Accuracy = 75% (3/4, fails (1,1))'}
                  </text>
                  <text x="438" y="236" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {mlpActive ? 'ŷ = h₁ − 2h₂ ⇒ 0, 1, 1, 0 (boundary: h₁ − 2h₂ = 0.5)' : 'Convex hulls cross at (0.5, 0.5); no line exists in ℝ²'}
                  </text>
                </>
              );
            })()}

            {/* PRESET 2: RELU POLYTOPES VS GELU/SILU */}
            {presetId === 'activation-regions' && (() => {
              // Map x1,x2 in [-1.6, 1.6] -> x in [44, 344], y in [242, 42]
              const mapX = (x: number) => 44 + ((x + 1.6) / 3.2) * 300;
              const mapY = (y: number) => 242 - ((y + 1.6) / 3.2) * 200;
              const cellW = 300 / 24;
              const cellH = 200 / 24;

              return (
                <>
                  <text x="26" y="26" fontSize="10.5" fontWeight="700" fill="var(--text)">
                    2D Activation Regions ({actKind.toUpperCase()}, m = 3 units)
                  </text>

                  {polytopeHeatmap.map((c) => (
                    <rect
                      key={`${c.ix}-${c.iy}`}
                      x={44 + c.ix * cellW}
                      y={242 - (c.iy + 1) * cellH}
                      width={cellW + 0.5}
                      height={cellH + 0.5}
                      fill={c.val >= 0.5 ? 'var(--accent)' : 'var(--bg-subtle)'}
                      opacity={c.val >= 0.5 ? 0.18 + 0.52 * (c.val - 0.5) * 2 : 0.35}
                    />
                  ))}

                  {/* 3 Hyperplane boundaries of the triangle clipped to [-1.6, 1.6]^2 */}
                  <line x1={mapX(-1.6)} y1={mapY(0.85)} x2={mapX(1.6)} y2={mapY(0.85)} stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 3" />
                  <line x1={mapX(-1.6)} y1={mapY(1.07)} x2={mapX(-0.058)} y2={mapY(-1.6)} stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 3" />
                  <line x1={mapX(1.6)} y1={mapY(1.07)} x2={mapX(0.058)} y2={mapY(-1.6)} stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 3" />

                  <rect x="44" y="42" width="300" height="200" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="194" y="260" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    3 hyperplanes partition ℝ² into 7 convex polytopes
                  </text>

                  {/* Right Panel: 1D Activation Curve & Derivative */}
                  <rect x="382" y="14" width="424" height="250" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="398" y="34" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    1D Profile φ(z) &amp; Derivative φ′(z) — {actKind.toUpperCase()}
                  </text>

                  {/* Axes for z in [-3, 3] -> [418, 774], val in [-0.5, 2.5] -> [200, 62] */}
                  <line x1="418" y1="177" x2="774" y2="177" stroke="var(--border-strong)" strokeWidth="1.1" />
                  <line x1="596" y1="54" x2="596" y2="202" stroke="var(--border-strong)" strokeWidth="1.1" />

                  {(() => {
                    const mapZ = (z: number) => 596 + (z / 3) * 172;
                    const mapV = (v: number) => 177 - (v / 2.5) * 115;
                    const actPts: string[] = [];
                    const drvPts: string[] = [];
                    for (let z = -3; z <= 3.01; z += 0.1) {
                      actPts.push(`${mapZ(z).toFixed(1)},${mapV(evalActivation(actKind, z)).toFixed(1)}`);
                      drvPts.push(`${mapZ(z).toFixed(1)},${mapV(evalActivationDeriv(actKind, z)).toFixed(1)}`);
                    }
                    return (
                      <>
                        <polyline fill="none" stroke="var(--accent)" strokeWidth="2.4" points={actPts.join(' ')} />
                        <polyline fill="none" stroke="var(--teal)" strokeWidth="1.8" strokeDasharray="4 2" points={drvPts.join(' ')} />
                        <text x="770" y="68" textAnchor="end" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                          — φ(z)
                        </text>
                        <text x="770" y="82" textAnchor="end" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                          --- φ′(z)
                        </text>
                      </>
                    );
                  })()}

                  <rect x="398" y="206" width="392" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
                  <text x="412" y="224" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    {actKind === 'relu'
                      ? 'ReLU: Piecewise-linear facets; sharp corners; φ′(z<0) = 0'
                      : actKind === 'gelu'
                      ? 'GELU: z·Φ(z) smooth C^∞; slight non-monotonic dip at z ≈ −0.75'
                      : 'SiLU: z·σ(z) smooth self-gate; backbone of SwiGLU LLM FFNs'}
                  </text>
                  <text x="412" y="241" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Zaslavsky Bound (d=2, m=3): C(3,0)+C(3,1)+C(3,2) = 7 max linear regions
                  </text>
                </>
              );
            })()}

            {/* PRESET 3: DEAD RELU TRAPPING */}
            {presetId === 'dead-relu-trap' && (() => {
              // 4 data samples in [0, 2] x [0, 2]
              const samples = [
                { x1: 0.4, x2: 0.5 },
                { x1: 0.9, x2: 0.4 },
                { x1: 0.6, x2: 1.2 },
                { x1: 1.3, x2: 1.1 },
              ];
              // Weight w = [1.0, 1.0], bias = deadBias
              // Active boundary: x1 + x2 + deadBias = 0 => x2 = -deadBias - x1
              const mapX = (x: number) => 60 + (x / 2.2) * 290;
              const mapY = (y: number) => 236 - (y / 2.2) * 186;

              const zVals = samples.map((s) => s.x1 + s.x2 + deadBias);
              const dVals = zVals.map((z) => evalActivationDeriv(deadAct, z));
              const activeCount = zVals.filter((z) => z > 0).length;
              const meanGradScale = dVals.reduce((a, b) => a + b, 0) / dVals.length;
              const isDead = deadAct === 'relu' && activeCount === 0;

              // Line segment x2 = -deadBias - x1 clipped visually to [0, 2.2]
              const c = -deadBias;
              const linePts: [number, number][] = [];
              for (const xTry of [0, 2.2]) {
                const yTry = c - xTry;
                if (yTry >= 0 && yTry <= 2.2) linePts.push([xTry, yTry]);
              }
              for (const yTry of [0, 2.2]) {
                const xTry = c - yTry;
                if (xTry > 0 && xTry < 2.2) linePts.push([xTry, yTry]);
              }

              return (
                <>
                  <text x="26" y="26" fontSize="10.5" fontWeight="700" fill="var(--text)">
                    Neuron #2 Hyperplane x₁ + x₂ + b₂ = 0 (b₂ = {deadBias.toFixed(1)})
                  </text>

                  <rect x="60" y="50" width="290" height="186" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />

                  {linePts.length >= 2 && (
                    <line
                      x1={mapX(linePts[0][0])}
                      y1={mapY(linePts[0][1])}
                      x2={mapX(linePts[1][0])}
                      y2={mapY(linePts[1][1])}
                      stroke={isDead ? 'var(--danger)' : 'var(--accent)'}
                      strokeWidth="2.4"
                    />
                  )}

                  {samples.map((s, idx) => {
                    const z = zVals[idx];
                    const onPos = z > 0;
                    return (
                      <g key={idx}>
                        <circle
                          cx={mapX(s.x1)}
                          cy={mapY(s.x2)}
                          r="6.5"
                          fill={onPos ? 'var(--ok)' : isDead ? 'var(--danger)' : 'var(--warn)'}
                          stroke="var(--bg-elevated)"
                          strokeWidth="1.5"
                        />
                        <text
                          x={mapX(s.x1) + 9}
                          y={mapY(s.x2) + 3}
                          fontSize="7.8"
                          fontFamily="var(--font-mono)"
                          fill="var(--text)"
                        >
                          z={z.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}

                  <text x="205" y="256" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Green: z &gt; 0 (active) · Red/Amber: z ≤ 0 (negative half-space)
                  </text>

                  {/* Right Diagnostics Panel */}
                  <rect x="386" y="14" width="420" height="250" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="402" y="34" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    Batch Gradient Diagnostics ({deadAct.toUpperCase()})
                  </text>

                  <rect x="402" y="50" width="388" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                  <text x="416" y="70" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Active Samples (z &gt; 0): {activeCount} / 4
                  </text>
                  <text x="416" y="88" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Pre-activations z: [{zVals.map((v) => v.toFixed(1)).join(', ')}]
                  </text>
                  <text x="416" y="103" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Local φ′(z): [{dVals.map((v) => v.toFixed(2)).join(', ')}]
                  </text>

                  <rect
                    x="402"
                    y="124"
                    width="388"
                    height="62"
                    rx="7"
                    fill={isDead ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                    stroke={isDead ? 'var(--danger-border)' : 'var(--ok-border)'}
                  />
                  <text
                    x="416"
                    y="144"
                    fontSize="8.4"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={isDead ? 'var(--danger)' : 'var(--ok)'}
                  >
                    {isDead
                      ? 'STATUS: PERMANENTLY DEAD RELU (‖∇w₂‖ = 0.000)'
                      : `STATUS: ALIVE — Mean Gradient Scale = ${meanGradScale.toFixed(3)}`}
                  </text>
                  <text x="416" y="164" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {isDead
                      ? 'Every sample has z ≤ 0 ⇒ ReLU′(z) = 0 ⇒ Zero weight/bias update forever'
                      : 'Non-zero φ′(z) propagates error back to w₂ and b₂'}
                  </text>

                  <rect x="402" y="198" width="388" height="50" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
                  <text x="416" y="218" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    Try: Set b₂ = −2.6 with RELU (Dead!), then switch to SILU/GELU
                  </text>
                  <text x="416" y="235" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Modern LLMs use SwiGLU / GELU + He/RMSNorm scaling to avoid dead FFNs
                  </text>
                </>
              );
            })()}

            {/* PRESET 4: TELGARSKY SAWTOOTH DEPTH SEPARATION */}
            {presetId === 'telgarsky-sawtooth' && (() => {
              const effDepth = step === 0 ? 1 : step === 1 ? 2 : step === 2 ? Math.max(3, sawDepth) : sawDepth;
              const numSamples = 256;
              const mapX = (x: number) => 56 + x * 412;
              const mapY = (y: number) => 232 - y * 172;
              const pts: string[] = [];
              for (let i = 0; i <= numSamples; i++) {
                const x = i / numSamples;
                const y = composedSawtooth(x, effDepth);
                pts.push(`${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`);
              }
              const pieces = Math.pow(2, effDepth);
              const peaks = Math.pow(2, effDepth - 1);

              return (
                <>
                  <text x="26" y="26" fontSize="10.5" fontWeight="700" fill="var(--text)">
                    Telgarsky Sawtooth g^({effDepth})(x) on [0, 1]
                  </text>

                  {/* Plot Box */}
                  <line x1="56" y1="232" x2="476" y2="232" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1="56" y1="50" x2="56" y2="232" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1="56" y1="60" x2="468" y2="60" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="42" y="64" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>
                  <text x="42" y="235" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                  <text x="56" y="248" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.0</text>
                  <text x="262" y="248" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.5</text>
                  <text x="468" y="248" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>

                  <polyline fill="none" stroke="var(--accent)" strokeWidth="2.1" points={pts.join(' ')} className="mlp-anim" />

                  {/* Right Side Metrics */}
                  <rect x="498" y="14" width="308" height="250" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="514" y="34" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    Depth vs. Shallow Width Cost
                  </text>

                  <rect x="514" y="50" width="276" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="528" y="70" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Deep ReLU Net (Depth L = {effDepth})
                  </text>
                  <text x="528" y="88" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Hidden Units: 3 × {effDepth} = {3 * effDepth} total units
                  </text>
                  <text x="528" y="103" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Output: {peaks} peaks · {pieces} linear pieces
                  </text>

                  <rect x="514" y="124" width="276" height="62" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                  <text x="528" y="144" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Shallow 2-Layer ReLU Equivalent
                  </text>
                  <text x="528" y="162" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    1D width m gives ≤ m + 1 pieces
                  </text>
                  <text x="528" y="177" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Needs ≥ {pieces - 1} units (Ω(2^L) scaling!)
                  </text>

                  <rect x="514" y="198" width="276" height="50" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
                  <text x="528" y="218" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
                    At L = 20: Deep = 60 units
                  </text>
                  <text x="528" y="234" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Shallow 2-layer ≥ 1,048,575 units!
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
