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

type PresetId = 'well-cond-cg' | 'ill-cond-cg' | 'pcg-jacobi' | 'kfac-kronecker';
type PredictionChoice =
  | 'cg-2steps-exact'
  | 'cg-valley-sqrt'
  | 'pcg-10x-collapse'
  | 'kfac-524k-compress';

interface Point2D {
  x: number;
  y: number;
}

interface MetricBar {
  label: string;
  valueText: string;
  pct: number;
  tone: 'ok' | 'warn' | 'danger' | 'accent';
}

interface SolverPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  systemLabel: string;
  kappaRaw: string;
  kappaEff: string;
  mode: 'cg-contour' | 'kfac-block';
  isWarning: boolean;
  /** Ellipses rx, ry around target center in SVG coordinates (cx=285, cy=105) */
  ellipses: { rx: number; ry: number }[];
  /** Steepest Descent path in SVG coordinates */
  sdPath: Point2D[];
  /** Conjugate Gradient / Preconditioned CG path in SVG coordinates */
  cgPath: Point2D[];
  sdIterLabel: string;
  cgIterLabel: string;
  bars: MetricBar[];
  witnessFormula: string;
  verdictSummary: string;
  questionStem: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
}

const PRESETS: Record<PresetId, SolverPreset> = {
  'well-cond-cg': {
    id: 'well-cond-cg',
    title: 'Symmetric Positive Definite (SPD) Bowl: A = diag(2, 1), κ(A) = 2',
    shortLabel: '1. Well-Cond CG (κ=2)',
    systemLabel: 'A ∈ ℝ²ˣ² · x* = [1, 2]ᵀ · x₀ = [0, 0]ᵀ',
    kappaRaw: '2.0',
    kappaEff: '2.0 (√κ = 1.41)',
    mode: 'cg-contour',
    isWarning: false,
    ellipses: [
      { rx: 28, ry: 40 },
      { rx: 56, ry: 80 },
      { rx: 84, ry: 120 },
    ],
    sdPath: [
      { x: 125, y: 205 },
      { x: 242, y: 145 },
      { x: 222, y: 112 },
      { x: 266, y: 98 },
      { x: 260, y: 89 },
      { x: 274, y: 86 },
    ],
    cgPath: [
      { x: 125, y: 205 },
      { x: 242, y: 145 },
      { x: 276, y: 85 },
    ],
    sdIterLabel: '7 steps (1/3)ᵏ decay',
    cgIterLabel: '2 steps (exact x*)',
    bars: [
      { label: 'CG (A-conjugate)', valueText: '2 iters (exact)', pct: 22, tone: 'ok' },
      { label: 'Steepest Descent', valueText: '7 iters (10⁻³)', pct: 68, tone: 'warn' },
      { label: 'Residual r₀ᵀr₁', valueText: '0.000 (orthogonal)', pct: 12, tone: 'accent' },
      { label: 'Conjugacy p₀ᵀAp₁', valueText: '0.000 (exact)', pct: 12, tone: 'ok' },
    ],
    witnessFormula: 'p₀=[2,2]ᵀ, p₁=[−4/9, 8/9]ᵀ ⇒ p₀ᵀ A p₁ = 2(−8/9) + 1(16/9) = 0; x₂ = [1, 2]ᵀ = x*',
    verdictSummary:
      'In ℝ², Conjugate Gradient (CG) spans the full 2D space with A-orthogonal directions in exactly 2 steps, whereas Steepest Descent (SD) still zig-zags across mild elliptical contours.',
    questionStem:
      'For Symmetric Positive Definite (SPD) matrix A = diag(2, 1) with condition number κ(A) = 2 in ℝ², predict how Conjugate Gradient (CG) compares to Steepest Descent (SD) from x₀ = [0, 0]ᵀ:',
    truth: 'cg-2steps-exact',
    stepSummaries: [
      'Inspect the mild quadratic bowl φ(x) = ½xᵀAx − bᵀx centered at x* = [1, 2]ᵀ from start x₀ = [0, 0]ᵀ. Predict the step counts for CG vs. Steepest Descent.',
      'Step 1 is identical for both methods: p₀ = r₀ = [2, 2]ᵀ with α₀ = 2/3 moves to x₁ = [4/3, 4/3]ᵀ, leaving residual r₁ = [−2/3, 2/3]ᵀ orthogonal to r₀.',
      'Step 2 diverges: SD greedily follows r₁ and zig-zags for ~7 steps. CG adds β₁p₀ to form p₁ = [−4/9, 8/9]ᵀ with p₀ᵀAp₁ = 0, hitting x₂ = [1, 2]ᵀ = x* exactly!',
      'Verdict confirmed: CG achieves exact termination in at most n = 2 steps via A-conjugate search directions (p₀ᵀAp₁ = 0) and O(n) 3-term state.',
    ],
  },
  'ill-cond-cg': {
    id: 'ill-cond-cg',
    title: 'Ill-Conditioned Narrow Canyon: A = diag(50, 1), κ(A) = 50',
    shortLabel: '2. Canyon Valley (κ=50)',
    systemLabel: 'A ∈ ℝ²ˣ² · κ(A) = 50 · √κ(A) ≈ 7.07',
    kappaRaw: '50.0',
    kappaEff: '50.0 (√κ = 7.07)',
    mode: 'cg-contour',
    isWarning: true,
    ellipses: [
      { rx: 14, ry: 48 },
      { rx: 28, ry: 92 },
      { rx: 46, ry: 132 },
    ],
    sdPath: [
      { x: 120, y: 210 },
      { x: 294, y: 196 },
      { x: 248, y: 180 },
      { x: 290, y: 164 },
      { x: 254, y: 148 },
      { x: 288, y: 132 },
      { x: 260, y: 116 },
      { x: 284, y: 100 },
    ],
    cgPath: [
      { x: 120, y: 210 },
      { x: 274, y: 204 },
      { x: 276, y: 85 },
    ],
    sdIterLabel: '160+ steps (49/51)ᵏ',
    cgIterLabel: '2 steps (exact in ℝ²)',
    bars: [
      { label: 'CG (n=2 exact)', valueText: '2 iters (O(√κ) in n-D)', pct: 14, tone: 'ok' },
      { label: 'SD Error Factor', valueText: '(κ−1)/(κ+1) = 0.961', pct: 96, tone: 'danger' },
      { label: 'CG Error Factor', valueText: '(√κ−1)/(√κ+1) = 0.752', pct: 55, tone: 'accent' },
      { label: 'SD Steps (10⁻³)', valueText: '174 iterations', pct: 100, tone: 'danger' },
    ],
    witnessFormula: 'SD: ‖eₖ‖_A ≤ (49/51)ᵏ ‖e₀‖_A (3.9%/step) · CG: ‖eₖ‖_A ≤ 2·(0.752)ᵏ ‖e₀‖_A (and exact at k=2 in ℝ²)',
    verdictSummary:
      'Steepest Descent bounces across the steep canyon walls for 174 steps (only 3.9% reduction per step), while CG cancels the steep eigenmode in Step 1 and slides straight down the valley to x* in Step 2.',
    questionStem:
      'Now κ(A) rises 25× to 50 (a steep elliptical canyon). Predict what happens to Steepest Descent (SD) vs. Conjugate Gradient (CG):',
    truth: 'cg-valley-sqrt',
    stepSummaries: [
      'Inspect the stretched elliptical canyon (curvature 50× steeper horizontally than vertically). Predict how Steepest Descent behaves vs. CG.',
      'In Step 1, both methods eliminate error along the steep axis, moving nearly horizontally to x₁—almost zero progress along the flat vertical valley!',
      'SD keeps rebounding between canyon walls (per-step contraction 49/51 = 0.961 → 174 steps!). CG enforces p₀ᵀAp₁ = 0 so p₁ points straight along the canyon floor to x*!',
      'Verdict confirmed: SD degrades linearly as O(κ), whereas CG scales with √κ (174 vs. ~12 steps in high-D, and exact in 2 steps here).',
    ],
  },
  'pcg-jacobi': {
    id: 'pcg-jacobi',
    title: 'Preconditioned CG (PCG): Transforming κ(A) = 10,000 → κ(M⁻¹A) = 4',
    shortLabel: '3. Preconditioned CG',
    systemLabel: '10⁶-DOF Anisotropic System · M⁻¹A Clustering',
    kappaRaw: '10,000 (√κ = 100)',
    kappaEff: '4.0 (√κ_eff = 2)',
    mode: 'cg-contour',
    isWarning: false,
    ellipses: [
      { rx: 32, ry: 34 },
      { rx: 64, ry: 68 },
      { rx: 96, ry: 102 },
    ],
    sdPath: [
      { x: 120, y: 210 },
      { x: 256, y: 186 },
      { x: 218, y: 152 },
      { x: 266, y: 128 },
      { x: 244, y: 102 },
    ],
    cgPath: [
      { x: 120, y: 210 },
      { x: 236, y: 132 },
      { x: 276, y: 85 },
    ],
    sdIterLabel: 'Unprecond CG: ~460 iters',
    cgIterLabel: 'Precond PCG: ~15 iters',
    bars: [
      { label: 'Precond PCG (κ=4)', valueText: '~15 iters (30× faster)', pct: 12, tone: 'ok' },
      { label: 'Unprecond CG (κ=10⁴)', valueText: '~460 iters (√κ=100)', pct: 72, tone: 'warn' },
      { label: 'Steepest Descent', valueText: '~46,000 iters (κ=10⁴)', pct: 100, tone: 'danger' },
      { label: 'Contraction Factor', valueText: '0.980 → 0.333 / step', pct: 33, tone: 'accent' },
    ],
    witnessFormula: 'k ≈ ½√κ ln(2/10⁻⁴): √10⁴=100 → ~460 iters vs. √4=2 → ~15 iters (M⁻¹ = AMG / IC)',
    verdictSummary:
      'Applying a symmetric preconditioner M⁻¹ (such as Incomplete Cholesky or Algebraic Multigrid) reshapes the squashed canyon into a near-circular bowl (κ_eff = 4), cutting CG iterations by 30×.',
    questionStem:
      'On a large system with κ(A) = 10,000, a preconditioner M⁻¹ lowers the effective condition number to κ(M⁻¹A) = 4. Predict the Preconditioned CG (PCG) iteration reduction to reach 10⁻⁴ error:',
    truth: 'pcg-10x-collapse',
    stepSummaries: [
      'Inspect the preconditioned geometry M⁻¹A: eigenvalues that spanned [10⁻⁴, 1] are clustered near [0.25, 1] (κ_eff = 4). Predict the iteration speedup over raw CG.',
      'Preconditioned CG solves M z_k = r_k each iteration (e.g., 1 AMG V-cycle or sparse IC solve), measuring search directions in the clustered M⁻¹A spectrum.',
      'Because √κ drops from √10,000 = 100 to √4 = 2, the Chebyshev factor drops from 0.980 to (2−1)/(2+1) = 0.333 per step—collapsing ~460 CG steps to ~15 PCG steps!',
      'Verdict confirmed: Preconditioning attacks √κ directly. AMG keeps κ(M⁻¹A) = O(1) even as mesh resolution n grows into the tens of millions.',
    ],
  },
  'kfac-kronecker': {
    id: 'kfac-kronecker',
    title: 'Kronecker K-FAC Compression: 1024×1024 Layer (n = 1,048,576 Params)',
    shortLabel: '4. Kronecker K-FAC',
    systemLabel: 'y = Wa ∈ ℝ¹⁰²⁴ · ∇_W L = g aᵀ ⇒ F ≈ A ⊗ G',
    kappaRaw: 'Dense F: 10¹² floats (4.4 TB)',
    kappaEff: 'A⊗G: 2.1×10⁶ floats (8.4 MB)',
    mode: 'kfac-block',
    isWarning: false,
    ellipses: [],
    sdPath: [],
    cgPath: [],
    sdIterLabel: 'Dense F⁻¹: O(d⁶) FLOPs',
    cgIterLabel: 'K-FAC (A⁻¹⊗G⁻¹): O(d³) FLOPs',
    bars: [
      { label: 'K-FAC Storage (2d²)', valueText: '8.4 MB (524,288× less)', pct: 10, tone: 'ok' },
      { label: 'Dense FIM Storage (d⁴)', valueText: '4.4 TB (impossible)', pct: 100, tone: 'danger' },
      { label: 'K-FAC Inverse O(d³)', valueText: '2×10⁹ ops (ms)', pct: 18, tone: 'accent' },
      { label: 'Dense Inverse O(d⁶)', valueText: '10¹⁸ ops (hours)', pct: 100, tone: 'danger' },
    ],
    witnessFormula: '(A ⊗ G)⁻¹ vec(∇_W L) = (A⁻¹ ⊗ G⁻¹) vec(∇_W L) = vec(G⁻¹ (∇_W L) A⁻¹)',
    verdictSummary:
      'Exploiting vec(AXB) = (Bᵀ ⊗ A)vec(X) compresses a 4.4 TB dense Fisher matrix into two 4.2 MB factors (A, G) and computes exact natural-gradient preconditioning via G⁻¹(∇_W L)A⁻¹.',
    questionStem:
      'A 1024 × 1024 linear layer (d = 1024, n = d² ≈ 1.05M weights) approximates its Fisher Information Matrix (FIM) via Kronecker-Factored Approximate Curvature (K-FAC) F ≈ A ⊗ G. Predict the storage savings and inverse apply rule:',
    truth: 'kfac-524k-compress',
    stepSummaries: [
      'Inspect the 1024 × 1024 weight gradient ∇_W L = g aᵀ. A dense Fisher matrix F ∈ ℝ^{d²×d²} has d⁴ ≈ 1.1 × 10¹² entries (4.4 TB in FP32). Predict K-FAC memory and apply cost.',
      'Because vec(g aᵀ) = a ⊗ g, taking expectations factors F ≈ E[aaᵀ] ⊗ E[ggᵀ] = A ⊗ G, storing only two 1024 × 1024 matrices (2d² = 2.1M floats = 8.4 MB in FP32)!',
      'Using (A ⊗ G)⁻¹ = A⁻¹ ⊗ G⁻¹ and vec(MXN) = (Nᵀ ⊗ M)vec(X), natural gradient F⁻¹ vec(∇_W L) evaluates matrix-free as G⁻¹ (∇_W L) A⁻¹ in O(d³) instead of O(d⁶)!',
      'Verdict confirmed: 524,288× memory reduction (4.4 TB → 8.4 MB) and billion-fold inversion speedup—the exact foundation of K-FAC, Shampoo, and 2024–2026 SOAP!',
    ],
  },
};

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'cg-2steps-exact', label: 'CG hits exact x* in 2 A-conjugate steps; SD zig-zags (~7 steps)' },
  { id: 'cg-valley-sqrt', label: 'SD stalls at κ=50 (3.9%/step, 174 steps); CG hits x* in 2 steps' },
  { id: 'pcg-10x-collapse', label: 'Preconditioning cuts √κ 100→2 (~460 CG iters drop to ~15 PCG)' },
  { id: 'kfac-524k-compress', label: 'K-FAC stores A⊗G in 8.4 MB (524,288× less) & applies G⁻¹(∇W)A⁻¹' },
];

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Step 1 / Factor',
  '3. Trajectory / Apply',
  '4. Verdict & Witness',
] as const;

function pointsToSvgPath(pts: Point2D[], count: number): string {
  const slice = pts.slice(0, count);
  if (slice.length === 0) return '';
  return slice.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
}

export function MatrixCalculusAndCgSolverLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('well-cond-cg');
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
        '.cg-lab-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showStep1 = step >= 1;
  const showFullTraj = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.isWarning
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = PREDICTION_OPTIONS.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  const svgW = 820;
  const svgH = 290;
  const targetCx = 276;
  const targetCy = 85;

  const sdVisibleCount = !showStep1 ? 1 : showFullTraj ? preset.sdPath.length : 2;
  const cgVisibleCount = !showStep1 ? 1 : showFullTraj ? preset.cgPath.length : 2;

  return (
    <CustomLab
      title="Interactive Lab: Matrix Calculus, Kronecker K-FAC & Conjugate Gradient Solver"
      badge="Curvature & Krylov · Predict–Observe–Explain (POE)"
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
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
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

        {/* Dual-Panel SVG */}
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
              {preset.systemLabel}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive solver and Kronecker compression visualization for ${preset.title}`}
          >
            <defs>
              <marker id="cg-lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="cg-lab-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="cg-lab-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {/* Outer Container */}
            <rect
              x="8"
              y="8"
              width="804"
              height="274"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <line x1="408" y1="20" x2="408" y2="270" stroke="var(--border)" strokeWidth="1.2" />

            {/* LEFT PANEL */}
            {preset.mode === 'cg-contour' ? (
              <g>
                <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
                  A. Quadratic Contours φ(x) = ½xᵀAx − bᵀx
                </text>
                <text x="24" y="45" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showStep1
                    ? 'Green = CG (A-conjugate) · Amber = Steepest Descent'
                    : 'Inspect elliptical bowl contours before stepping'}
                </text>

                {/* Plot frame */}
                <rect
                  x="26"
                  y="54"
                  width="364"
                  height="184"
                  rx="8"
                  fill="var(--bg-subtle)"
                  stroke="var(--border)"
                  strokeWidth="1.2"
                />

                {/* Elliptical contours tilted cleanly around target */}
                <g transform={`translate(${targetCx}, ${targetCy}) rotate(-28)`}>
                  {preset.ellipses.map((el, idx) => (
                    <ellipse
                      key={idx}
                      cx="0"
                      cy="0"
                      rx={el.rx}
                      ry={el.ry}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="1.15"
                      strokeOpacity={0.35 + idx * 0.15}
                      strokeDasharray={idx === 2 ? '4 3' : undefined}
                    />
                  ))}
                </g>

                {/* Start x0 & Target x* markers */}
                <circle cx="125" cy="205" r="4.5" fill="var(--accent)" />
                <text x="108" y="222" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  x₀
                </text>

                <circle cx={targetCx} cy={targetCy} r="5" fill="var(--ok)" />
                <text x={targetCx + 10} y={targetCy + 4} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  x* (min)
                </text>

                {/* Steepest Descent Path */}
                {showStep1 && (
                  <g className="cg-lab-anim">
                    <path
                      d={pointsToSvgPath(preset.sdPath, sdVisibleCount)}
                      fill="none"
                      stroke="var(--warn)"
                      strokeWidth="2.1"
                      strokeDasharray="4 3"
                    />
                    {preset.sdPath.slice(1, sdVisibleCount).map((pt, idx) => (
                      <circle key={idx} cx={pt.x} cy={pt.y} r="3.2" fill="var(--warn)" />
                    ))}
                  </g>
                )}

                {/* Conjugate Gradient Path */}
                {showStep1 && (
                  <g className="cg-lab-anim">
                    <path
                      d={pointsToSvgPath(preset.cgPath, cgVisibleCount)}
                      fill="none"
                      stroke="var(--ok)"
                      strokeWidth="2.6"
                      markerEnd="url(#cg-lab-arr-ok)"
                    />
                    {preset.cgPath.slice(1, cgVisibleCount).map((pt, idx) => (
                      <circle key={idx} cx={pt.x} cy={pt.y} r="4.2" fill="var(--ok)" />
                    ))}
                    {preset.cgPath[1] && (
                      <text
                        x={preset.cgPath[1].x + 8}
                        y={preset.cgPath[1].y + 14}
                        fontSize="9.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--ok)"
                      >
                        x₁
                      </text>
                    )}
                  </g>
                )}

                {/* Bottom Legend Pill inside Left Panel */}
                <rect x="26" y="245" width="364" height="24" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="38" y="261" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  {showFullTraj ? preset.sdIterLabel : 'SD: ∇φ = −rₖ (greedy)'}
                </text>
                <text x="218" y="261" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showFullTraj ? preset.cgIterLabel : 'CG: p₀ᵀAp₁ = 0'}
                </text>
              </g>
            ) : (
              <g>
                <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
                  A. Kronecker Factorization of Fisher Matrix F
                </text>
                <text x="24" y="45" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  d = 1024 weights/dim ⇒ n = d² = 1,048,576 parameters
                </text>

                {/* Dense FIM box */}
                <rect
                  x="26"
                  y="62"
                  width="148"
                  height="168"
                  rx="8"
                  fill="var(--danger-soft)"
                  stroke="var(--danger)"
                  strokeWidth="1.5"
                />
                <text x="100" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
                  Dense FIM F
                </text>
                <text x="100" y="102" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  d² × d² matrix
                </text>
                <text x="100" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  10¹² entries
                </text>
                <text x="100" y="158" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
                  4.4 TB (FP32)
                </text>
                <text x="100" y="198" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Invert: O(d⁶) FLOPs
                </text>

                {/* Arrow to Kronecker */}
                <line
                  x1="180"
                  y1="146"
                  x2="216"
                  y2="146"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                  markerEnd="url(#cg-lab-arr-acc)"
                />
                <text x="198" y="134" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  K-FAC
                </text>

                {/* Kronecker A and G boxes */}
                <rect
                  x="222"
                  y="62"
                  width="168"
                  height="76"
                  rx="8"
                  fill={showStep1 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                  stroke={showStep1 ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeWidth="1.5"
                />
                <text x="306" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
                  A = E[a aᵀ] (d × d)
                </text>
                <text x="306" y="102" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  1024 × 1024 · 4.2 MB
                </text>
                <text x="306" y="122" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showFullTraj ? 'Invert A⁻¹ in O(d³)' : 'Input covariance'}
                </text>

                <text x="306" y="150" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  ⊗ (Kronecker)
                </text>

                <rect
                  x="222"
                  y="158"
                  width="168"
                  height="72"
                  rx="8"
                  fill={showStep1 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                  stroke={showStep1 ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeWidth="1.5"
                />
                <text x="306" y="180" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
                  G = E[g gᵀ] (d × d)
                </text>
                <text x="306" y="198" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  1024 × 1024 · 4.2 MB
                </text>
                <text x="306" y="216" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showFullTraj ? 'Invert G⁻¹ in O(d³)' : 'Grad covariance'}
                </text>

                <rect x="26" y="245" width="364" height="24" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="208" y="261" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showFullTraj ? 'Apply F⁻¹∇W = G⁻¹(∇W)A⁻¹ (no d²×d² build!)' : 'Total K-FAC: 2d² = 8.4 MB (524,288× less)'}
                </text>
              </g>
            )}

            {/* RIGHT PANEL: Metric Bars & Algebraic Witness */}
            <text x="424" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
              {preset.mode === 'cg-contour'
                ? 'B. Convergence Speed & Orthogonality Bounds'
                : 'B. Memory & Inversion Complexity Comparison'}
            </text>
            <text x="424" y="45" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Raw κ: {preset.kappaRaw} · Effective: {preset.kappaEff}
            </text>

            {preset.bars.map((bar, idx) => {
              const rowY = 64 + idx * 41;
              const fillColor =
                bar.tone === 'ok'
                  ? 'var(--ok)'
                  : bar.tone === 'warn'
                  ? 'var(--warn)'
                  : bar.tone === 'danger'
                  ? 'var(--danger)'
                  : 'var(--accent)';
              const barW = showStep1 ? Math.max(12, Math.round((bar.pct / 100) * 184)) : 12;
              return (
                <g key={bar.label} className="cg-lab-anim">
                  <text x="424" y={rowY + 12} fontSize="9.4" fontWeight="700" fill="var(--text)">
                    {bar.label}
                  </text>
                  <text x="794" y={rowY + 12} textAnchor="end" fontSize="9.1" fontFamily="var(--font-mono)" fill={fillColor}>
                    {showStep1 ? bar.valueText : 'predict first...'}
                  </text>
                  <rect
                    x="424"
                    y={rowY + 18}
                    width="370"
                    height="12"
                    rx="4"
                    fill="var(--bg-subtle)"
                    stroke="var(--border)"
                  />
                  <rect
                    x="424"
                    y={rowY + 18}
                    width={showStep1 ? Math.round((bar.pct / 100) * 370) : barW}
                    height="12"
                    rx="4"
                    fill={fillColor}
                    fillOpacity="0.82"
                  />
                </g>
              );
            })}

            {/* Witness Formula Box */}
            <rect
              x="424"
              y="236"
              width="370"
              height="34"
              rx="6"
              fill={showVerdict ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={showVerdict ? 'var(--accent-border)' : 'var(--border)'}
            />
            <text
              x="609"
              y="257"
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={showVerdict ? 'var(--accent)' : 'var(--text-muted)'}
            >
              {showFullTraj ? preset.witnessFormula : 'Advance to Step 3–4 to reveal exact algebraic witness'}
            </text>
          </svg>
        </div>

        {/* Step Narrative Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict ? (
              preset.isWarning ? (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : null}
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text)' }}>{STEP_LABELS[step]}: </strong>
              {preset.stepSummaries[step]}
            </div>
          </div>
        </div>

        {/* POE Verdict Comparison */}
        {showVerdict && (
          <div className={`lab-banner ${predictionMatched ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
            <div style={{ fontSize: '0.83rem' }}>
              <strong>
                {prediction === null
                  ? 'No prediction selected — '
                  : predictionMatched
                  ? 'Prediction matched! '
                  : 'Prediction mismatch — '}
              </strong>
              <span>
                Expected: <strong>{truthLabel}</strong>. {preset.verdictSummary}
              </span>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
