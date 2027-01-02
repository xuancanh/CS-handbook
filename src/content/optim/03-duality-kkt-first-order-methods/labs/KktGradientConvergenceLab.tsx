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
  | 'kkt-slackness'
  | 'duality-gap'
  | 'kappa-zigzag'
  | 'muon-precond';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  hint: string;
  predictionPrompt: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
  isOkVerdict: boolean;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'kkt-slackness': {
    id: 'kkt-slackness',
    shortLabel: '1. KKT Active Set',
    title: 'Karush–Kuhn–Tucker (KKT) Stationarity & Complementary Slackness',
    subtitle: 'min ½‖x − (2, 2)‖²  s.t.  g₁(x) = x₁ + x₂ − 2 ≤ 0,  g₂(x) = x₁ − 1.5 ≤ 0',
    hint: 'Plain-English tip: gᵢ ≤ 0 marks a fence (gᵢ = 0 means touching; gᵢ < 0 means an air gap). λᵢ ≥ 0 is how hard fence i pushes back.',
    predictionPrompt:
      'Projecting target c = (2, 2) onto x₁ + x₂ ≤ 2 (g₁) and x₁ ≤ 1.5 (g₂), which Karush–Kuhn–Tucker (KKT) multiplier pair (λ₁*, λ₂*) certifies the constrained optimum x*?',
    options: [
      { id: 'both-pos', label: 'λ₁* > 0, λ₂* > 0 (both active)' },
      { id: 'g1-only', label: 'λ₁* = 1.0, λ₂* = 0.0 (only g₁ active at (1, 1))' },
      { id: 'unconstrained', label: 'λ₁* = 0.0, λ₂* = 0.0 (interior point)' },
    ],
    truth: 'g1-only',
    stepSummaries: [
      'Inspect the feasible polygon (teal), target c = (2, 2) outside both half-spaces, and circular level sets of ½‖x − c‖². Predict which multipliers (λ₁*, λ₂*) certify x*.',
      'Locate candidate x* = (1, 1): g₁(1, 1) = 0 is tight (active), while g₂(1, 1) = −0.5 < 0 is strictly slack. Compute −∇f₀(1, 1) = (1, 1) and constraint normals ∇g₁ = (1, 1), ∇g₂ = (1, 0).',
      'Check Complementary Slackness λᵢgᵢ(x*) = 0: since g₂(x*) = −0.5 ≠ 0, λ₂* MUST be 0! Stationarity −∇f₀(1, 1) = λ₁∇g₁(1, 1) holds with λ₁* = 1.0 ≥ 0.',
      'Certified Optimum x* = (1, 1) with λ₁* = 1.0, λ₂* = 0.0: primal feasible, dual feasible (λ ≥ 0), stationary (∇ₓL = 0), and complementary slackness holds!',
    ],
    verdictSummary:
      'x* = (1, 1), λ₁* = 1.0, λ₂* = 0.0: g₂ is slack (−0.5 < 0 ⇒ λ₂* = 0), and −∇f₀ = (1, 1) = 1.0·∇g₁.',
    isOkVerdict: true,
  },
  'duality-gap': {
    id: 'duality-gap',
    shortLabel: '2. Weak vs. Strong Duality',
    title: 'Lagrangian Dual Lower Bound & Strict Duality Gap',
    subtitle: 'Primal min_{x ∈ {0, 1}} x  s.t.  0.3 − x ≤ 0  vs.  Dual g(λ) = min(0.3λ, 1 − 0.7λ)',
    hint: 'Plain-English tip: p* is the best true allowed score; d* is the highest lower bound obtained by tuning the soft toll λ ≥ 0.',
    predictionPrompt:
      'For the non-convex binary problem min_{x ∈ {0, 1}} x subject to x ≥ 0.3, primal optimum p* = 1.0 and dual function g(λ) = min(0.3λ, 1 − 0.7λ) for λ ≥ 0. What is the dual optimum d*?',
    options: [
      { id: 'd-03', label: 'd* = 0.3 (strict duality gap p* − d* = 0.7)' },
      { id: 'd-10', label: 'd* = 1.0 (strong duality, zero gap)' },
      { id: 'd-00', label: 'd* = 0.0 (dual constant at zero)' },
    ],
    truth: 'd-03',
    stepSummaries: [
      'Inspect the non-convex discrete feasible set {0, 1}: only x = 1 satisfies x ≥ 0.3, giving p* = 1.0. Compare against a continuous convex problem where Slater’s condition gives d* = p*.',
      'Plot the two affine Lagrangian branches L(0, λ) = 0.3λ and L(1, λ) = 1 − 0.7λ on the right panel. Every dual point g(λ) = min_x L(x, λ) is concave because it is a pointwise infimum of affine lines!',
      'Find the peak of g(λ): 0.3λ = 1 − 0.7λ intersects at λ* = 1.0 with d* = g(1.0) = 0.3. Weak Duality d* ≤ p* holds (0.3 ≤ 1.0), leaving a strict duality gap of 0.7.',
      'Strict Duality Gap p* − d* = 0.7: Weak Duality always holds (d* ≤ p*), while Strong Duality (d* = p*) requires convexity + a constraint qualification such as Slater’s condition.',
    ],
    verdictSummary:
      'd* = 0.3 at λ* = 1.0: Weak Duality holds (0.3 ≤ 1.0), with Duality Gap p* − d* = 0.7 due to non-convexity.',
    isOkVerdict: false,
  },
  'kappa-zigzag': {
    id: 'kappa-zigzag',
    shortLabel: '3. Condition κ & Momentum',
    title: 'Condition Number κ = L/μ Zig-Zagging vs. Nesterov Acceleration',
    subtitle: 'f(x₁, x₂) = ½(x₁² + 25x₂²)  (μ = 1, L = 25, κ = 25) from x₀ = (2.0, 0.4)',
    hint: 'Plain-English tip: κ = L/μ is the canyon stretch ratio (steep wall 25 ÷ flat floor 1). α is step size; β is how much past velocity NAG carries forward.',
    predictionPrompt:
      'On f(x) = ½(x₁² + 25x₂²) (κ = 25), why does Gradient Descent (GD) with step α = 0.075 (just under stability limit 2/L = 0.08) still converge slowly to (0, 0)?',
    options: [
      { id: 'zigzag', label: 'High-curvature x₂ zig-zags while flat x₁ crawls at (1 − 0.075)^k' },
      { id: 'diverge', label: 'Flat direction x₁ diverges exponentially because α > 2/μ' },
      { id: 'saddle', label: 'Origin (0, 0) is a saddle point trapping GD' },
    ],
    truth: 'zigzag',
    stepSummaries: [
      'Inspect the elongated elliptical contours of f(x) = ½(x₁² + 25x₂²) (κ = 25:1) starting from x₀ = (2.0, 0.4). Predict why near-maximal GD step α = 0.075 struggles.',
      'Trace the first 4 steps: GD bounces across the steep x₂ walls (1 − 0.075·25 = −0.875 per step!) while Nesterov Accelerated Gradient (NAG) with α = 1/L = 0.04, β = (√κ−1)/(√κ+1) = 2/3 damps x₂ to 0.00 immediately.',
      'Run 12 iterations: GD remains stuck at x₁₂ ≈ (0.79, +0.08) because α < 2/L caps progress along x₁ to O(1/κ) per step. NAG’s lookahead momentum glides straight along the flat valley to x₁₂ ≈ (0.47, 0.00) with zero bounce!',
      'Condition-Number Bottleneck: GD needs O(κ log(1/ε)) steps, whereas Nesterov Accelerated Gradient (NAG) improves the dependence from κ to √κ = 5—cutting asymptotic iterations roughly 5× here!',
    ],
    verdictSummary:
      'GD at α = 0.075 oscillates at (−0.875)^k in x₂ and crawls at (0.925)^k in x₁; NAG achieves O(√κ log(1/ε)) convergence.',
    isOkVerdict: true,
  },
  'muon-precond': {
    id: 'muon-precond',
    shortLabel: '4. Muon vs. AdamW & L-BFGS',
    title: 'Diagonal (AdamW) vs. Orthogonal Spectral Preconditioning (Muon)',
    subtitle: 'Rotated 2×2 matrix gradient M with singular values σ₁ = 10.0, σ₂ = 0.2 (50:1 anisotropy)',
    hint: 'Plain-English tip: Singular values σ₁, σ₂ measure how stretched a 2D matrix is along its hidden rotated axes. Goal: push σ₁ and σ₂ close together!',
    predictionPrompt:
      'A weight-matrix momentum M ∈ ℝ^{m×n} has singular values σ₁ = 10.0 and σ₂ = 0.2 along rotated (non-axis-aligned) directions. What does Muon’s 5-step Newton–Schulz update achieve that diagonal AdamW cannot?',
    options: [
      { id: 'polar', label: 'Equalizes singular values via polar factor UVᵀ (ratio 50× → 1.02×)' },
      { id: 'l2-diag', label: 'Folds L₂ weight decay inside √vₜ to rotate coordinate axes' },
      { id: 'secant', label: 'Stores m secant pairs (sᵢ, yᵢ) for exact Hessian inversion' },
    ],
    truth: 'polar',
    stepSummaries: [
      'Inspect normalized singular values of M / ‖M‖_F: σ₁(0) ≈ 1.000 and σ₂(0) ≈ 0.020 (50:1 condition ratio along rotated directions). Predict how Muon transforms this spectrum.',
      'Compare Coordinate vs. Spectral Preconditioning: Adaptive Moment Estimation with Decoupled Weight Decay (AdamW) scales entries axis-by-axis (coordinate-dependent), while Limited-Memory BFGS (L-BFGS) stores m vector secant pairs.',
      'Apply 5 quintic Newton–Schulz steps X_{k+1} = 3.4445X_k − 4.7750X_k³ + 2.0315X_k⁵ (MomentUm Orthogonalized by Newton–Schulz, Muon): σ₂ climbs 0.020 → 0.069 → 0.236 → 0.750 → 1.050 → 0.682 while σ₁ settles at 0.697!',
      'Basis-Invariant Conditioning! Muon collapses the 50:1 singular-value ratio down to 1.02:1 in 5 pure matrix multiplies—no Singular Value Decomposition (SVD) required!',
    ],
    verdictSummary:
      'Muon’s 5-step Newton–Schulz quintic maps σ₁/σ₂ from 50.0× to 1.02× (0.697 / 0.682), approximating polar factor UVᵀ without SVD.',
    isOkVerdict: true,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Gradient / Dual Probe',
  '3. Certificate / Trace',
  '4. Verdict & Proof',
] as const;

function computeGdAndNagPaths() {
  // f(x1, x2) = 0.5*(x1^2 + 25*x2^2), start (2.0, 0.4)
  const gd: Array<[number, number]> = [[2.0, 0.4]];
  const alphaGd = 0.075;
  for (let k = 0; k < 12; k++) {
    const [x1, x2] = gd[gd.length - 1];
    gd.push([(1 - alphaGd) * x1, (1 - 25 * alphaGd) * x2]);
  }

  // NAG: alpha = 1/L = 0.04, beta = (sqrt(25)-1)/(sqrt(25)+1) = 4/6 = 2/3
  const alphaNag = 0.04;
  const beta = 2 / 3;
  const nag: Array<[number, number]> = [[2.0, 0.4]];
  let prev: [number, number] = [2.0, 0.4];
  for (let k = 0; k < 12; k++) {
    const curr = nag[nag.length - 1];
    const y1 = curr[0] + beta * (curr[0] - prev[0]);
    const y2 = curr[1] + beta * (curr[1] - prev[1]);
    const next: [number, number] = [
      y1 - alphaNag * y1,
      y2 - alphaNag * 25 * y2,
    ];
    prev = curr;
    nag.push(next);
  }
  return { gd, nag };
}

function computeMuonSpectrum() {
  const a = 3.4445;
  const b = -4.775;
  const c = 2.0315;
  const poly = (s: number) => a * s + b * s ** 3 + c * s ** 5;
  const cubic = (s: number) => 1.5 * s - 0.5 * s ** 3;
  const norm = Math.hypot(10, 0.2);
  let s1 = 10 / norm;
  let s2 = 0.2 / norm;
  let c2 = 0.2 / norm;
  const rows: Array<{ k: number; s1: number; s2: number; c2: number }> = [
    { k: 0, s1, s2, c2 },
  ];
  for (let k = 1; k <= 5; k++) {
    s1 = poly(s1);
    s2 = poly(s2);
    c2 = cubic(c2);
    rows.push({ k, s1, s2, c2 });
  }
  return rows;
}

const PATHS = computeGdAndNagPaths();
const MUON_ROWS = computeMuonSpectrum();

export function KktGradientConvergenceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('kkt-slackness');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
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
        '.kkt-anim-target',
        { opacity: 0.45, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showStep1 = step >= 1;
  const showStep2 = step >= 2;
  const showVerdict = step >= 3;

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const chosenOptionLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';

  const bannerClass = !showVerdict
    ? ''
    : preset.isOkVerdict
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  return (
    <CustomLab
      title="Interactive Optimization Lab: KKT Duality, Conditioning & Preconditioners"
      badge="Step-0 POE · Duality & First-Order"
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

        {/* Step Navigation Pills */}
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
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {preset.hint}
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
            viewBox="0 0 820 292"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive visualization for ${preset.title}`}
          >
            <defs>
              <marker id="kkt-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="kkt-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="kkt-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <clipPath id="kkt-lab-left-clip">
                <rect x="14" y="34" width="492" height="244" rx="8" />
              </clipPath>
            </defs>

            {/* Left & Right Panel Containers */}
            <rect x="12" y="10" width="496" height="272" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <rect x="520" y="10" width="288" height="272" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />

            {/* PRESET 1: KKT ACTIVE SET & COMPLEMENTARY SLACKNESS */}
            {presetId === 'kkt-slackness' && (() => {
              // x1 in [-0.2, 2.5] -> [58, 436], x2 in [-0.2, 2.5] -> [254, 48]
              const mapX = (x1: number) => 78 + x1 * 140;
              const mapY = (x2: number) => 244 - x2 * 76;

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    2D Feasible Set &amp; Normal Cone at x* = (1, 1)
                  </text>
                  {/* Axes */}
                  <line x1="56" y1={mapY(0)} x2="474" y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapX(0)} y1="42" x2={mapX(0)} y2="262" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="478" y={mapY(0) + 4} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
                  <text x={mapX(0) - 16} y="48" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>

                  {/* Feasible region: x1 >= 0, x2 >= 0, x1 + x2 <= 2, x1 <= 1.5 */}
                  <polygon
                    points={`${mapX(0)},${mapY(0)} ${mapX(1.5)},${mapY(0)} ${mapX(1.5)},${mapY(0.5)} ${mapX(0)},${mapY(2.0)}`}
                    fill="var(--teal-soft)"
                    stroke="var(--teal)"
                    strokeWidth="2"
                  />
                  <text x={mapX(0.45)} y={mapY(0.55)} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                    Feasible Ω
                  </text>

                  {/* Constraint boundary lines */}
                  <line x1={mapX(-0.1)} y1={mapY(2.1)} x2={mapX(2.15)} y2={mapY(-0.15)} stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="5 3" />
                  <text x={mapX(1.75)} y={mapY(0.32)} fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--teal)">
                    g₁: x₁+x₂=2
                  </text>
                  <line x1={mapX(1.5)} y1="44" x2={mapX(1.5)} y2="260" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="4 3" />
                  <text x={mapX(1.53)} y="58" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">
                    g₂: x₁=1.5
                  </text>

                  {/* Level set contours around c = (2, 2) */}
                  <g clipPath="url(#kkt-lab-left-clip)">
                    <ellipse cx={mapX(2)} cy={mapY(2)} rx={140 * 1.414} ry={76 * 1.414} fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.7" />
                    <ellipse cx={mapX(2)} cy={mapY(2)} rx={140 * 0.85} ry={76 * 0.85} fill="none" stroke="var(--accent)" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.45" />
                  </g>

                  {/* Target c = (2, 2) */}
                  <circle cx={mapX(2)} cy={mapY(2)} r="5" fill="var(--warn)" />
                  <text x={mapX(2) + 8} y={mapY(2) + 4} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    c = (2, 2)
                  </text>

                  {/* Step 1+: Candidate x* = (1, 1) and vectors */}
                  {showStep1 && (
                    <g className="kkt-anim-target">
                      {/* -grad f0 = (1, 1) from (1, 1) to (2, 2) */}
                      <line x1={mapX(1)} y1={mapY(1)} x2={mapX(1.86)} y2={mapY(1.86)} stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#kkt-arr-accent)" />
                      <text x={mapX(1.42)} y={mapY(1.78)} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                        −∇f₀ = (1, 1)
                      </text>
                      {/* grad g1 = (1, 1) */}
                      <line x1={mapX(1)} y1={mapY(1)} x2={mapX(1.62)} y2={mapY(1.62)} stroke="var(--ok)" strokeWidth="2.2" strokeDasharray="4 2" markerEnd="url(#kkt-arr-ok)" />
                      <text x={mapX(1.06)} y={mapY(1.45)} fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        ∇g₁=(1,1)
                      </text>
                      <circle cx={mapX(1)} cy={mapY(1)} r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
                      <text x={mapX(1) - 68} y={mapY(1) - 6} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        x* = (1, 1)
                      </text>
                    </g>
                  )}

                  {/* Step 2+: Slack witness on g2 */}
                  {showStep2 && (
                    <g className="kkt-anim-target">
                      <line x1={mapX(1)} y1={mapY(1)} x2={mapX(1.5)} y2={mapY(1)} stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="3 2" />
                      <text x={mapX(1.02)} y={mapY(1) + 14} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                        gap = 0.5 (g₂ slack)
                      </text>
                    </g>
                  )}

                  {/* Right Panel: KKT Conditions Checklist */}
                  <text x="536" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    4 KKT Conditions at x* = (1, 1)
                  </text>

                  <rect x="536" y="46" width="256" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x="548" y="64" fontSize="9.6" fontWeight="700" fill="var(--teal)">
                    1. Primal Feasibility:
                  </text>
                  <text x="548" y="81" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    g₁ = 0 ≤ 0,  g₂ = −0.5 &lt; 0 ✓
                  </text>

                  <rect x="536" y="100" width="256" height="46" rx="7" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="548" y="118" fontSize="9.6" fontWeight="700" fill={showStep2 ? 'var(--ok)' : 'var(--text)'}>
                    2. Dual Feasibility (λ ≥ 0):
                  </text>
                  <text x="548" y="135" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showStep2 ? 'λ₁* = 1.0 ≥ 0,  λ₂* = 0.0 ≥ 0 ✓' : 'Predict λ₁*, λ₂* ≥ 0'}
                  </text>

                  <rect x="536" y="154" width="256" height="52" rx="7" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="548" y="172" fontSize="9.6" fontWeight="700" fill={showStep2 ? 'var(--ok)' : 'var(--text)'}>
                    3. Complementary Slackness:
                  </text>
                  <text x="548" y="189" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showStep2 ? 'λ₁g₁ = 1·0 = 0;  λ₂g₂ = 0·(−0.5) = 0 ✓' : 'λᵢ · gᵢ(x*) = 0 for all i'}
                  </text>

                  <rect x="536" y="214" width="256" height="54" rx="7" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={showStep2 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="548" y="232" fontSize="9.6" fontWeight="700" fill={showStep2 ? 'var(--ok)' : 'var(--text)'}>
                    4. Stationarity (∇ₓL = 0):
                  </text>
                  <text x="548" y="250" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showStep2 ? '(−1,−1) + 1.0(1,1) + 0(1,0) = (0,0) ✓' : '∇f₀(x*) + ∑ λᵢ∇gᵢ(x*) = 0'}
                  </text>
                </>
              );
            })()}

            {/* PRESET 2: WEAK VS STRONG DUALITY */}
            {presetId === 'duality-gap' && (() => {
              // Left panel: Primal discrete points x in {0, 1} vs convex relaxation [0, 1]
              const lMapX = (x: number) => 120 + x * 260;
              const lMapY = (y: number) => 228 - y * 136;

              // Right panel: Dual g(lambda) for lambda in [0, 2.0]
              const rMapX = (lam: number) => 552 + lam * 112;
              const rMapY = (val: number) => 232 - val * 140;

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Primal Domain x ∈ &#123;0, 1&#125; vs. Lagrangian Lower Bounds
                  </text>
                  <line x1="64" y1={lMapY(0)} x2="466" y2={lMapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={lMapX(0)} y1="48" x2={lMapX(0)} y2="254" stroke="var(--border-strong)" strokeWidth="1.2" />

                  {/* Constraint boundary x = 0.3 */}
                  <rect x={lMapX(0.3)} y="54" width={lMapX(1.15) - lMapX(0.3)} height={lMapY(0) - 54} fill="var(--teal-soft)" opacity="0.45" />
                  <line x1={lMapX(0.3)} y1="52" x2={lMapX(0.3)} y2="250" stroke="var(--teal)" strokeWidth="1.8" strokeDasharray="5 3" />
                  <text x={lMapX(0.3) + 6} y="66" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                    x ≥ 0.3 feasible
                  </text>

                  {/* Objective f0(x) = x line */}
                  <line x1={lMapX(-0.1)} y1={lMapY(-0.1)} x2={lMapX(1.1)} y2={lMapY(1.1)} stroke="var(--accent)" strokeWidth="2.2" />

                  {/* Discrete points x=0 (infeasible) and x=1 (optimal) */}
                  <circle cx={lMapX(0)} cy={lMapY(0)} r="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2.2" />
                  <text x={lMapX(0) - 24} y={lMapY(0) + 18} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
                    x=0 (infeasible)
                  </text>
                  <circle cx={lMapX(1)} cy={lMapY(1)} r="6.5" fill="var(--ok)" />
                  <text x={lMapX(1) - 10} y={lMapY(1) - 12} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    x*=1, p*=1.0
                  </text>

                  {/* Step 1+: Lagrangian line at lambda=1: L(x, 1) = x + 1*(0.3 - x) = 0.3 */}
                  {showStep1 && (
                    <g className="kkt-anim-target">
                      <line x1={lMapX(-0.1)} y1={lMapY(0.3)} x2={lMapX(1.15)} y2={lMapY(0.3)} stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="6 3" />
                      <text x={lMapX(0.68)} y={lMapY(0.3) - 8} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                        L(x, λ=1.0) = 0.3
                      </text>
                    </g>
                  )}

                  {/* Step 2+: Show duality gap arrow */}
                  {showStep2 && (
                    <g className="kkt-anim-target">
                      <line x1={lMapX(1)} y1={lMapY(0.32)} x2={lMapX(1)} y2={lMapY(0.95)} stroke="var(--danger)" strokeWidth="2.2" />
                      <text x={lMapX(1) + 8} y={lMapY(0.64)} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        Gap = 0.7
                      </text>
                    </g>
                  )}

                  {/* Right Panel: Dual Concave Function g(lambda) */}
                  <text x="536" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Dual Function g(λ) (Always Concave!)
                  </text>
                  <line x1="546" y1={rMapY(0)} x2="788" y2={rMapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={rMapX(0)} y1="54" x2={rMapX(0)} y2="254" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="776" y={rMapY(0) + 14} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">λ</text>

                  {/* p* reference line at y = 1.0 */}
                  <line x1={rMapX(0)} y1={rMapY(1.0)} x2="784" y2={rMapY(1.0)} stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="5 3" />
                  <text x={rMapX(1.32)} y={rMapY(1.0) - 6} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Primal p* = 1.0
                  </text>

                  {/* g(lambda) branches */}
                  {showStep1 && (
                    <g className="kkt-anim-target">
                      <line x1={rMapX(0)} y1={rMapY(0)} x2={rMapX(1.8)} y2={rMapY(0.54)} stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
                      <line x1={rMapX(0)} y1={rMapY(1.0)} x2={rMapX(1.43)} y2={rMapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
                      <polyline
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="2.8"
                        points={`${rMapX(0)},${rMapY(0)} ${rMapX(1.0)},${rMapY(0.3)} ${rMapX(1.43)},${rMapY(0)}`}
                      />
                      <text x={rMapX(0.32)} y={rMapY(0.18)} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
                        0.3λ
                      </text>
                      <text x={rMapX(1.25)} y={rMapY(0.22)} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
                        1−0.7λ
                      </text>
                    </g>
                  )}

                  {showStep2 && (
                    <g className="kkt-anim-target">
                      <circle cx={rMapX(1.0)} cy={rMapY(0.3)} r="5.5" fill="var(--warn)" />
                      <text x={rMapX(1.0)} y={rMapY(0.3) - 12} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                        d* = 0.3 at λ*=1
                      </text>
                      <line x1={rMapX(1.0)} y1={rMapY(0.33)} x2={rMapX(1.0)} y2={rMapY(0.98)} stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 2" />
                      <text x={rMapX(1.06)} y={rMapY(0.65)} fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        p* − d* = 0.7
                      </text>
                    </g>
                  )}
                </>
              );
            })()}

            {/* PRESET 3: CONDITION NUMBER KAPPA & MOMENTUM */}
            {presetId === 'kappa-zigzag' && (() => {
              // x1 in [-0.3, 2.2] -> [52, 464], x2 in [-0.6, 0.6] -> [250, 56]
              const mapX = (x1: number) => 98 + x1 * 168;
              const mapY = (x2: number) => 154 - x2 * 160;

              const gdPts = (showStep2 ? PATHS.gd : showStep1 ? PATHS.gd.slice(0, 5) : PATHS.gd.slice(0, 1))
                .map(([x, y]) => `${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`)
                .join(' ');
              const nagPts = (showStep2 ? PATHS.nag : showStep1 ? PATHS.nag.slice(0, 5) : PATHS.nag.slice(0, 1))
                .map(([x, y]) => `${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`)
                .join(' ');

              const lastGd = PATHS.gd[PATHS.gd.length - 1];
              const lastNag = PATHS.nag[PATHS.nag.length - 1];

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Elliptical Ravine (κ = 25): GD (α=0.075) vs. NAG (β=2/3)
                  </text>
                  <line x1="42" y1={mapY(0)} x2="478" y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapX(0)} y1="46" x2={mapX(0)} y2="264" stroke="var(--border-strong)" strokeWidth="1.2" />

                  {/* Elliptical contours */}
                  <g clipPath="url(#kkt-lab-left-clip)">
                    <ellipse cx={mapX(0)} cy={mapY(0)} rx={168 * 2.1} ry={160 * 0.42} fill="none" stroke="var(--border)" strokeWidth="1.2" />
                    <ellipse cx={mapX(0)} cy={mapY(0)} rx={168 * 1.4} ry={160 * 0.28} fill="none" stroke="var(--border)" strokeWidth="1.2" />
                    <ellipse cx={mapX(0)} cy={mapY(0)} rx={168 * 0.7} ry={160 * 0.14} fill="none" stroke="var(--border)" strokeWidth="1.2" />
                  </g>

                  {/* Origin */}
                  <circle cx={mapX(0)} cy={mapY(0)} r="5" fill="var(--ok)" />
                  <text x={mapX(0) - 34} y={mapY(0) + 16} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    x*=(0,0)
                  </text>

                  {/* GD trajectory */}
                  {showStep1 && (
                    <g className="kkt-anim-target">
                      <polyline fill="none" stroke="var(--danger)" strokeWidth="2.1" points={gdPts} />
                      {PATHS.gd.slice(0, showStep2 ? 13 : 5).map(([x, y], i) => (
                        <circle key={`gd-${i}`} cx={mapX(x)} cy={mapY(y)} r="3.2" fill="var(--danger)" />
                      ))}
                      {showStep2 && (
                        <text x={mapX(lastGd[0]) - 10} y={mapY(lastGd[1]) + 20} fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                          GD k=12: x₁={lastGd[0].toFixed(2)}
                        </text>
                      )}
                    </g>
                  )}

                  {/* NAG trajectory */}
                  {showStep1 && (
                    <g className="kkt-anim-target">
                      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.5" points={nagPts} />
                      {PATHS.nag.slice(0, showStep2 ? 13 : 5).map(([x, y], i) => (
                        <circle key={`nag-${i}`} cx={mapX(x)} cy={mapY(y)} r="3.4" fill="var(--ok)" />
                      ))}
                      {showStep2 && (
                        <text x={mapX(lastNag[0]) + 10} y={mapY(lastNag[1]) - 10} fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                          NAG k=12: x₁={lastNag[0].toFixed(2)}
                        </text>
                      )}
                    </g>
                  )}

                  {/* Start point */}
                  <circle cx={mapX(2.0)} cy={mapY(0.4)} r="5.5" fill="var(--accent)" />
                  <text x={mapX(2.0) - 42} y={mapY(0.4) - 10} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    x₀ = (2.0, 0.4)
                  </text>

                  {/* Right Panel: Eigenvalue Contraction Comparison */}
                  <text x="536" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Per-Step Contraction &amp; Scaling
                  </text>

                  <rect x="536" y="48" width="256" height="66" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
                  <text x="548" y="67" fontSize="9.6" fontWeight="700" fill="var(--danger)">
                    Gradient Descent (α = 0.075 &lt; 2/L):
                  </text>
                  <text x="548" y="84" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    x₁ factor: +0.925 | x₂ factor: −0.875
                  </text>
                  <text x="548" y="102" fontSize="9.1" fill="var(--text-muted)">
                    Complexity scales linearly in O(κ log 1/ε).
                  </text>

                  <rect x="536" y="124" width="256" height="68" rx="7" fill="var(--bg-elevated)" stroke={showStep1 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="548" y="143" fontSize="9.6" fontWeight="700" fill={showStep1 ? 'var(--ok)' : 'var(--text)'}>
                    Nesterov Momentum (α = 0.04, β = 2/3):
                  </text>
                  <text x="548" y="160" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    √κ = 5 ⇒ √κ−1 / √κ+1 = 2/3
                  </text>
                  <text x="548" y="178" fontSize="9.1" fill="var(--text-muted)">
                    Complexity drops to O(√κ log 1/ε) (5× faster).
                  </text>

                  {showStep2 && (
                    <g className="kkt-anim-target">
                      <rect x="536" y="202" width="256" height="64" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                      <text x="548" y="221" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        After 12 Steps:
                      </text>
                      <text x="548" y="239" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
                        ‖x₁₂‖ GD = {Math.hypot(lastGd[0], lastGd[1]).toFixed(3)} vs. NAG = {Math.hypot(lastNag[0], lastNag[1]).toFixed(3)}
                      </text>
                      <text x="548" y="256" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
                        NAG reduces residual {(Math.hypot(lastGd[0], lastGd[1]) / Math.max(Math.hypot(lastNag[0], lastNag[1]), 1e-4)).toFixed(2)}× further!
                      </text>
                    </g>
                  )}
                </>
              );
            })()}

            {/* PRESET 4: MUON VS ADAMW & L-BFGS */}
            {presetId === 'muon-precond' && (() => {
              const mapK = (k: number) => 78 + k * 76;
              const mapS = (s: number) => 242 - s * 165;

              const maxShow = showStep2 ? 6 : showStep1 ? 3 : 1;
              const visRows = MUON_ROWS.slice(0, maxShow);
              const s1Pts = visRows.map((r) => `${mapK(r.k)},${mapS(r.s1).toFixed(1)}`).join(' ');
              const s2Pts = visRows.map((r) => `${mapK(r.k)},${mapS(r.s2).toFixed(1)}`).join(' ');
              const c2Pts = visRows.map((r) => `${mapK(r.k)},${mapS(r.c2).toFixed(1)}`).join(' ');

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Muon 5-Step Newton–Schulz Singular Value Trajectory
                  </text>
                  <line x1="62" y1={mapS(0)} x2="480" y2={mapS(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapK(0)} y1="48" x2={mapK(0)} y2="252" stroke="var(--border-strong)" strokeWidth="1.2" />

                  {/* Reference line s = 1.0 and s = 0.7 */}
                  <line x1={mapK(0)} y1={mapS(1.0)} x2="474" y2={mapS(1.0)} stroke="var(--border)" strokeWidth="1.2" strokeDasharray="4 3" />
                  <text x="38" y={mapS(1.0) + 4} fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>
                  <text x="38" y={mapS(0.5) + 4} fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.5</text>
                  <text x="38" y={mapS(0) + 4} fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.0</text>

                  {[0, 1, 2, 3, 4, 5].map((k) => (
                    <text key={`k-${k}`} x={mapK(k)} y="262" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      k={k}
                    </text>
                  ))}

                  {/* Curves */}
                  {maxShow > 1 && (
                    <g className="kkt-anim-target">
                      <polyline fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="5 3" points={c2Pts} />
                      <polyline fill="none" stroke="var(--accent)" strokeWidth="2.4" points={s1Pts} />
                      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.8" points={s2Pts} />
                    </g>
                  )}

                  {visRows.map((r) => (
                    <g key={`pt-${r.k}`}>
                      <circle cx={mapK(r.k)} cy={mapS(r.s1)} r="4" fill="var(--accent)" />
                      <circle cx={mapK(r.k)} cy={mapS(r.s2)} r="4.5" fill="var(--ok)" />
                    </g>
                  ))}

                  {/* Initial labels */}
                  <text x={mapK(0) + 8} y={mapS(1.0) - 8} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    σ₁(0) = 1.000
                  </text>
                  <text x={mapK(0) + 8} y={mapS(0.02) - 8} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    σ₂(0) = 0.020
                  </text>

                  {showStep2 && (
                    <g className="kkt-anim-target">
                      <text x={mapK(5) - 128} y={mapS(0.84)} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        σ₁≈0.697, σ₂≈0.682 (1.02×!)
                      </text>
                      <text x={mapK(5) - 136} y={mapS(0.15) - 8} fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
                        Cubic NS σ₂=0.151 (6.6×)
                      </text>
                    </g>
                  )}

                  {/* Right Panel: Preconditioner Geometry Comparison */}
                  <text x="536" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    How Each Optimizer Preconditions
                  </text>

                  <rect x="536" y="46" width="256" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x="548" y="64" fontSize="9.6" fontWeight="700" fill="var(--warn)">
                    AdamW (Diagonal vₜ + Decoupled Decay):
                  </text>
                  <text x="548" y="81" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    θ ← (1−αγ)θ − α·m̂/(√v̂ + ε)
                  </text>
                  <text x="548" y="97" fontSize="9.0" fill="var(--text-muted)">
                    Axis-aligned; rotated spectra stay skewed.
                  </text>

                  <rect x="536" y="116" width="256" height="72" rx="7" fill="var(--bg-elevated)" stroke={showStep1 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="548" y="134" fontSize="9.6" fontWeight="700" fill={showStep1 ? 'var(--ok)' : 'var(--text)'}>
                    Muon (Matrix Polar Orthogonalization):
                  </text>
                  <text x="548" y="151" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    X₀ = M/‖M‖_F → 5× (aX + bX³ + cX⁵)
                  </text>
                  <text x="548" y="167" fontSize="9.0" fill="var(--text-muted)">
                    Basis-invariant: approximates UVᵀ in O(1)
                  </text>
                  <text x="548" y="180" fontSize="9.0" fill="var(--text-muted)">
                    memory overhead without SVD!
                  </text>

                  <rect x="536" y="196" width="256" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x="548" y="214" fontSize="9.6" fontWeight="700" fill="var(--purple)">
                    L-BFGS (Quasi-Newton Curvature):
                  </text>
                  <text x="548" y="231" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Hₖ⁻¹∇f via m pairs (sᵢ, yᵢ) in O(md)
                  </text>
                  <text x="548" y="247" fontSize="9.0" fill="var(--text-muted)">
                    Full-batch superlinear convergence; fragile
                  </text>
                  <text x="548" y="260" fontSize="9.0" fill="var(--text-muted)">
                    under noisy mini-batch SGD gradients.
                  </text>
                </>
              );
            })()}
          </svg>
        </div>

        {/* Step Narrative & POE Verdict Banner */}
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
                      : `Your prediction (${chosenOptionLabel}) differed`}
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
