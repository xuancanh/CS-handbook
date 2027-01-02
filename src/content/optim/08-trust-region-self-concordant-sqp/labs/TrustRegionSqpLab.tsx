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
  | 'tr-vs-linesearch'
  | 'dogleg-steihaug'
  | 'gn-vs-lm'
  | 'sqp-lbfgs-budget';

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

const STEP_LABELS = [
  '0. Predict',
  '1. Model & Failure',
  '2. Curvature Fix',
  '3. Verdict & Bounds',
] as const;

const PRESETS: Record<PresetId, LabPreset> = {
  'tr-vs-linesearch': {
    id: 'tr-vs-linesearch',
    shortLabel: '1. TR vs. Indefinite LS',
    title: 'Indefinite Hessian Line-Search Failure vs. Trust-Region Ball ‖p‖₂ ≤ Δ',
    subtitle:
      'f(x₁, x₂) = ½x₁² − ½x₂² + ⅛x₂⁴  at x₀ = (0.20, 0.35),  H₀ = diag(1.0, −0.816)  (indefinite!)',
    predictionPrompt:
      'At x₀ = (0.20, 0.35), gradient g₀ = (0.20, −0.329) and Hessian H₀ = diag(1.0, −0.816) is indefinite. What happens if you blindly apply a Newton line search p = −H₀⁻¹ g₀ versus solving the Trust-Region Subproblem (TRS) inside ‖p‖₂ ≤ Δ₀ = 0.80?',
    options: [
      {
        id: 'tr-shift-downhill',
        label: 'Naive −H₀⁻¹g₀ has g₀ᵀp = +0.092 > 0 (moves uphill toward saddle!); TRS adds λI (λ > 0.816) to make H₀ + λI ≻ 0 and descends to (0, 1.414)',
      },
      {
        id: 'ls-converges-fast',
        label: 'Backtracking line search automatically flips the sign of negative eigenvalues in H₀ without modifying the linear system',
      },
      {
        id: 'tr-ignores-curvature',
        label: 'Trust-Region shrinks Δ₀ → 0 and refuses to move along negative curvature directions',
      },
    ],
    truth: 'tr-shift-downhill',
    stepSummaries: [
      'Inspect f(x₁, x₂) = ½x₁² − ½x₂² + ⅛x₂⁴ at x₀ = (0.20, 0.35): true minima sit at (0, ±1.414) while (0, 0) is a saddle. Predict naive Newton line search (−H₀⁻¹ g₀) vs. Trust-Region (Δ₀ = 0.80).',
      'Line-Search Breakdown: H₀ = diag(1.0, −0.816) gives p_Newton = (−0.20, −0.403). Dot product g₀ᵀ p_Newton = +0.092 > 0 — naive Newton points UPHILL toward the saddle, forcing Armijo backtracking to stall!',
      'Trust-Region Subproblem (TRS): Solving (H₀ + λI)p = −g₀ with λ = 1.230 > 0.816 guarantees H₀ + λI ≻ 0 and hits the ball boundary ‖p_TR‖₂ = 0.80 at p_TR = (−0.090, +0.795) — dropping f immediately with gain ratio ρ₀ = 0.74!',
      'Gain Ratio ρ_k & Radius Control: Because ρ₀ = 0.74 ∈ [0.25, 0.75], Trust-Region accepts the step cleanly while keeping Δ₁ = 0.80, then takes full Newton steps inside the convex basin to hit (0, 1.414) in 5 steps!',
    ],
    verdictSummary:
      'Naive Newton moves uphill (gᵀp = +0.092 > 0); TRS shifts H₀ + λI ≻ 0 (λ = 1.230) inside Δ₀ = 0.80 and converges in 5 steps.',
    isOkVerdict: true,
  },
  'dogleg-steihaug': {
    id: 'dogleg-steihaug',
    shortLabel: '2. Dogleg & Steihaug–CG',
    title: 'Cauchy Point, Powell Dogleg & Steihaug–CG Negative-Curvature Escape',
    subtitle:
      'm(p) = gᵀp + ½pᵀBp inside ‖p‖₂ ≤ Δ = 0.60  (Left: PD B = diag(8, 1); Right: Indefinite B = diag(4, −2))',
    predictionPrompt:
      'Comparing Cauchy Point, Powell Dogleg, and Steihaug–Toint Truncated Conjugate Gradient (CG) inside trust radius Δ = 0.60, how does Steihaug–CG behave when it encounters negative curvature dᵀBd ≤ 0?',
    options: [
      {
        id: 'steihaug-boundary',
        label: 'Steihaug–CG stops CG immediately and marches forward along negative-curvature direction d to the exact boundary ‖p + τd‖₂ = Δ',
      },
      {
        id: 'steihaug-restart',
        label: 'Steihaug–CG discards the current Krylov basis and falls back to exact O(d³) eigenvalue factorization',
      },
      {
        id: 'dogleg-indefinite',
        label: 'Powell Dogleg requires no Cholesky solve and remains valid whenever B has negative eigenvalues',
      },
    ],
    truth: 'steihaug-boundary',
    stepSummaries: [
      'Inspect two models inside ‖p‖₂ ≤ Δ = 0.60: Panel A has positive-definite B = diag(8, 1) with g = (2.4, 0.8); Panel B has indefinite B = diag(4, −2) with g = (1.6, −0.2). Predict Cauchy, Dogleg, and Steihaug–CG paths.',
      'Positive-Definite Valley (Panel A): Cauchy point p^C = (−0.329, −0.110) hits the steep x₁ wall and stops early (‖p^C‖ = 0.347). Powell Dogleg bends toward unconstrained Newton p^B = (−0.30, −0.80) and clips the circle at p_DL = (−0.312, −0.512)!',
      'Indefinite Steihaug–CG (Panel B): CG step 1 moves along −g to p₁ = (−0.409, +0.051); at iteration 2, conjugate direction d₁ = (−0.019, +0.310) yields d₁ᵀ B d₁ = −0.190 < 0! Steihaug–CG solves ‖p₁ + τd₁‖₂ = 0.60 (τ = 1.179) and rides negative curvature straight to (−0.432, +0.416)!',
      'Matrix-Free O(d) Scalability: Steihaug–CG only needs Hessian-vector products Bv, guarantees at least Cauchy-level decrease on every step, and handles both PD valleys and indefinite saddles cleanly.',
    ],
    verdictSummary:
      'Dogleg captures 99.4% of exact TRS reduction on PD B; Steihaug–CG rides dᵀBd < 0 straight to ‖p‖ = Δ using only matrix-free Hv products.',
    isOkVerdict: true,
  },
  'gn-vs-lm': {
    id: 'gn-vs-lm',
    shortLabel: '3. Gauss–Newton vs. LM',
    title: 'Nonlinear Least Squares: Gauss–Newton Singularity vs. Levenberg–Marquardt',
    subtitle:
      'Fit θ₁ exp(−θ₂ tᵢ) to y = [2.00, 0.74, 0.27] at t = [0, 1, 2] from θ₀ = (0.20, 3.00)  (θ* ≈ (2.00, 1.00))',
    predictionPrompt:
      'At θ₀ = (0.20, 3.00), exp(−3t) vanishes for t ≥ 1, making Jacobian column ∂r/∂θ₂ tiny and κ(JᵀJ) ≈ 1.0 × 10⁴. Why does pure Gauss–Newton explode while Levenberg–Marquardt (JᵀJ + λI) converges cleanly?',
    options: [
      {
        id: 'lm-damps-singular',
        label: 'Pure Gauss–Newton inverts ill-conditioned JᵀJ to take a giant wild step Δθ₂ ≈ −66.3; LM adds λI to bound the step and scales λ by ρ_k',
      },
      {
        id: 'gn-always-safe',
        label: 'Gauss–Newton always guarantees monotonic decrease because JᵀJ is symmetric positive semidefinite',
      },
      {
        id: 'lm-ignores-jacobian',
        label: 'Levenberg–Marquardt replaces JᵀJ with the identity matrix for all iterations, sacrificing local speed',
      },
    ],
    truth: 'lm-damps-singular',
    stepSummaries: [
      'Inspect the exponential curve-fitting residuals at θ₀ = (0.20, 3.00): true parameters are (2.00, 1.00), initial cost ½‖r‖² = 1.92. Notice ∂r/∂θ₂ ∝ exp(−3t) ≈ 0 makes JᵀJ nearly singular! Predict GN vs. LM.',
      'Step 1 Explosion (Gauss–Newton): Undamped (JᵀJ)⁻¹ Jᵀr predicts Δθ = (+1.80, −66.3), jumping to θ₁ = (2.00, −63.3) where exp(+126.6) overflows residuals past 10¹⁰⁰!',
      'Levenberg–Marquardt (JᵀJ + λI): Starting with λ₀ = 0.50, LM takes safe damped step Δθ = (+1.22, −0.014) → cost drops 1.92 → 0.425 (ρ = 1.00). LM shrinks λ: 0.50 → 0.125 → 0.031 → 1.2×10⁻⁴, smoothly becoming quadratic Gauss–Newton near θ*!',
      'Trust-Region Equivalence: Damping (JᵀJ + λI)p = −Jᵀr is the exact Lagrangian dual of minimizing ‖Jp + r‖₂² inside ‖p‖₂ ≤ Δ(λ)—combining global stability with fast near-quadratic local convergence.',
    ],
    verdictSummary:
      'Pure GN diverges (> 10¹⁰⁰ cost) from singular JᵀJ; LM (JᵀJ + λI) adapts λ from 0.50 → 1.2×10⁻⁴ and hits (2.000, 0.997) in 6 steps.',
    isOkVerdict: true,
  },
  'sqp-lbfgs-budget': {
    id: 'sqp-lbfgs-budget',
    shortLabel: '4. SQP Filter & L-BFGS',
    title: 'SQP Tangential Step, Filter Acceptance & L-BFGS / acados Budgets',
    subtitle:
      'min ½((x₁ − 2)² + (x₂ − 2)²)  s.t.  c(x) = x₁² + x₂² − 1 = 0  from x₀ = (0.98, 0.20) → x* = (0.707, 0.707)',
    predictionPrompt:
      'At feasible point x₀ = (0.98, 0.20) on the unit circle, the linearized SQP constraint ∇c(x₀)ᵀp = 0 moves along the tangent line—slightly increasing nonlinear violation θ(x) = |x₁² + x₂² − 1|. How do SQP Filters and Second-Order Corrections (SOC) prevent stalling?',
    options: [
      {
        id: 'filter-soc',
        label: 'A filter accepts points not Pareto-dominated in (f, θ) and SOC adds a cheap constraint-restoration step, avoiding Maratos rejection',
      },
      {
        id: 'drop-constraint',
        label: 'SQP drops the nonlinear equality constraint c(x) = 0 after iteration 1 so unconstrained L-BFGS can run freely',
      },
      {
        id: 'lbfgs-full-matrix',
        label: 'L-BFGS stores the full d × d inverse Hessian in O(d²) memory to enforce exact linear feasibility',
      },
    ],
    truth: 'filter-soc',
    stepSummaries: [
      'Inspect the constrained circle problem from x₀ = (0.98, 0.20) (f₀ = 2.14, θ₀ = 0.00): tangent linearization ∇cᵀp = 0 shoots along the tangent toward (0.707, 0.707), bowing slightly outside the circle! Predict SQP acceptance.',
      'Maratos / Linearization Bow: Tangent step p_QP = (−0.111, +0.540) (H ≈ 2.828I) drops f from 2.140 → 1.432, yet nonlinear curvature pushes c(x₀ + p) = +0.304! Exact ℓ₁ merit rejects α = 1 whenever μ > 2.33.',
      'Filter & Second-Order Correction (SOC): A Fletcher–Leyffer filter checks Pareto non-dominance in (f, θ), while SOC solves one extra QP with the same Jacobian to pull x near the manifold: x_SOC = (0.721, 0.710) (θ = 0.023, f = 1.651)!',
      'Production Budgets (L-BFGS & acados RTI): Using L-BFGS (m = 10, 2md = 160 bytes/var) with Powell damping guarantees B_k ≻ 0 for SQP QPs; in robotics MPC, acados RTI-SQP splits Jacobian prep vs. feedback QP for < 0.45 ms ticks!',
    ],
    verdictSummary:
      'SQP + SOC/Filter converges to x* = (0.707, 0.707) in 3 steps; L-BFGS (m=10) needs 20d floats vs. d², and acados RTI runs in ~0.42 ms.',
    isOkVerdict: true,
  },
};

function solveExactTrs2d(
  g: [number, number],
  hDiag: [number, number],
  delta: number
): { p: [number, number]; lambda: number } {
  const minEig = Math.min(hDiag[0], hDiag[1]);
  // Check unconstrained PD solution first
  if (minEig > 0) {
    const pu: [number, number] = [-g[0] / hDiag[0], -g[1] / hDiag[1]];
    if (Math.hypot(pu[0], pu[1]) <= delta) {
      return { p: pu, lambda: 0 };
    }
  }
  // Bisection on lambda > max(0, -minEig)
  let lo = Math.max(0, -minEig) + 1e-6;
  let hi = lo + 20;
  const normAt = (lam: number) =>
    Math.hypot(-g[0] / (hDiag[0] + lam), -g[1] / (hDiag[1] + lam));
  while (normAt(hi) > delta) hi *= 2;
  for (let i = 0; i < 48; i++) {
    const mid = 0.5 * (lo + hi);
    if (normAt(mid) > delta) lo = mid;
    else hi = mid;
  }
  const lam = 0.5 * (lo + hi);
  return {
    p: [-g[0] / (hDiag[0] + lam), -g[1] / (hDiag[1] + lam)],
    lambda: lam,
  };
}

function computeTrTrajectory() {
  const f = (x: [number, number]) =>
    0.5 * x[0] * x[0] - 0.5 * x[1] * x[1] + 0.125 * Math.pow(x[1], 4);
  const grad = (x: [number, number]): [number, number] => [
    x[0],
    -x[1] + 0.5 * Math.pow(x[1], 3),
  ];
  const hessDiag = (x: [number, number]): [number, number] => [
    1.0,
    -1.0 + 1.5 * x[1] * x[1],
  ];

  let x: [number, number] = [0.2, 0.35];
  let delta = 0.8;
  const trPts: Array<{ x: [number, number]; delta: number; f: number; lam: number; rho: number }> = [
    { x, delta, f: f(x), lam: 0, rho: 0 },
  ];

  for (let k = 0; k < 5; k++) {
    const g = grad(x);
    const h = hessDiag(x);
    const { p, lambda } = solveExactTrs2d(g, h, delta);
    const xNew: [number, number] = [x[0] + p[0], x[1] + p[1]];
    const predRed = -(
      g[0] * p[0] +
      g[1] * p[1] +
      0.5 * (h[0] * p[0] * p[0] + h[1] * p[1] * p[1])
    );
    const actRed = f(x) - f(xNew);
    const rho = predRed > 1e-12 ? actRed / predRed : 0;
    if (rho > 0.25) {
      x = xNew;
    }
    if (rho > 0.75 && Math.hypot(p[0], p[1]) >= 0.98 * delta) {
      delta = Math.min(2.0, delta * 2.0);
    } else if (rho < 0.25) {
      delta *= 0.25;
    }
    trPts.push({ x, delta, f: f(x), lam: lambda, rho });
  }

  // Naive Newton at x0 = (0.2, 0.35)
  const g0 = grad([0.2, 0.35]);
  const h0 = hessDiag([0.2, 0.35]);
  const pNaive: [number, number] = [-g0[0] / h0[0], -g0[1] / h0[1]];

  return { trPts, pNaive };
}

function computeGnVsLm() {
  const ts = [0, 1, 2];
  const ys = [2.0, 0.74, 0.27];
  const evalRes = (th: [number, number]) =>
    ts.map((t, i) => th[0] * Math.exp(-th[1] * t) - ys[i]);
  const cost = (th: [number, number]) => {
    const r = evalRes(th);
    return 0.5 * (r[0] * r[0] + r[1] * r[1] + r[2] * r[2]);
  };
  const jac = (th: [number, number]) =>
    ts.map((t) => {
      const e = Math.exp(-th[1] * t);
      return [e, -th[0] * t * e];
    });

  // Pure GN 1 step from (0.2, 3.0)
  const th0: [number, number] = [0.2, 3.0];
  const r0 = evalRes(th0);
  const j0 = jac(th0);
  let a00 = 0,
    a01 = 0,
    a11 = 0,
    b0 = 0,
    b1 = 0;
  for (let i = 0; i < 3; i++) {
    a00 += j0[i][0] * j0[i][0];
    a01 += j0[i][0] * j0[i][1];
    a11 += j0[i][1] * j0[i][1];
    b0 -= j0[i][0] * r0[i];
    b1 -= j0[i][1] * r0[i];
  }
  const detGn = a00 * a11 - a01 * a01;
  const pGn: [number, number] = [
    (a11 * b0 - a01 * b1) / detGn,
    (a00 * b1 - a01 * b0) / detGn,
  ];

  // LM trajectory
  const lmHist: Array<{ th: [number, number]; cost: number; lam: number }> = [
    { th: th0, cost: cost(th0), lam: 0.5 },
  ];
  let th: [number, number] = [...th0];
  let lam = 0.5;
  for (let k = 0; k < 6; k++) {
    const r = evalRes(th);
    const J = jac(th);
    let h00 = lam,
      h01 = 0,
      h11 = lam,
      g0 = 0,
      g1 = 0;
    for (let i = 0; i < 3; i++) {
      h00 += J[i][0] * J[i][0];
      h01 += J[i][0] * J[i][1];
      h11 += J[i][1] * J[i][1];
      g0 -= J[i][0] * r[i];
      g1 -= J[i][1] * r[i];
    }
    const det = h00 * h11 - h01 * h01;
    const p: [number, number] = [(h11 * g0 - h01 * g1) / det, (h00 * g1 - h01 * g0) / det];
    const thCand: [number, number] = [th[0] + p[0], th[1] + p[1]];
    if (cost(thCand) < cost(th)) {
      th = thCand;
      lam = Math.max(1e-4, lam * 0.25);
    } else {
      lam *= 4.0;
    }
    lmHist.push({ th, cost: cost(th), lam });
  }
  return { pGn, lmHist };
}

const TR_DATA = computeTrTrajectory();
const GN_LM_DATA = computeGnVsLm();

export function TrustRegionSqpLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('tr-vs-linesearch');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [lbfgsM, setLbfgsM] = useState<number>(10);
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
        '.tr-anim-target',
        { opacity: 0.45, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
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

  // L-BFGS memory math for d = 5,000,000 vars in FP64
  const dVars = 5_000_000;
  const lbfgsMb = ((2 * lbfgsM * dVars * 8) / (1024 * 1024)).toFixed(1);

  return (
    <CustomLab
      title="Interactive Lab: Trust-Region, Steihaug–CG, Levenberg–Marquardt & SQP"
      badge="Step-0 POE · Second-Order & SQP"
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

        <div
          className="panel-box"
          style={{
            padding: '0.65rem 0.85rem',
            borderColor: prediction ? 'var(--accent-border)' : 'var(--warn-border)',
            background: 'var(--bg-subtle)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
            <HelpCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{preset.title}</span>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
              {preset.subtitle}
            </span>
          </div>
          <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <strong>Step 0 Predict:</strong> {preset.predictionPrompt}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.4rem' }}>
            {preset.options.map((opt) => {
              const selected = prediction === opt.id;
              const isTruth = opt.id === preset.truth;
              let border = 'var(--border)';
              let bg = 'var(--bg-elevated)';
              if (showVerdict && isTruth) {
                border = 'var(--ok)';
                bg = 'var(--ok-soft)';
              } else if (selected) {
                border = showVerdict && !isTruth ? 'var(--danger)' : 'var(--accent)';
                bg = showVerdict && !isTruth ? 'var(--danger-soft)' : 'var(--accent-soft)';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPrediction(opt.id)}
                  style={{
                    textAlign: 'left',
                    padding: '0.45rem 0.6rem',
                    borderRadius: 7,
                    border: `1.5px solid ${border}`,
                    background: bg,
                    color: 'var(--text)',
                    fontSize: '0.76rem',
                    cursor: 'pointer',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual SVG Canvas */}
        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-elevated)',
            padding: '0.5rem',
          }}
        >
          <svg
            viewBox="0 0 820 278"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            <defs>
              <marker id="trlab-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="trlab-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="trlab-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="trlab-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {/* PRESET 1: TR vs Indefinite Line Search */}
            {presetId === 'tr-vs-linesearch' && (() => {
              const mapX = (x1: number) => 220 + x1 * 125;
              const mapY = (x2: number) => 210 - x2 * 105;
              const p0 = TR_DATA.trPts[0];
              const p1 = TR_DATA.trPts[1];
              const pLast = TR_DATA.trPts[TR_DATA.trPts.length - 1];
              const trPoly = TR_DATA.trPts
                .map((pt) => `${mapX(pt.x[0]).toFixed(1)},${mapY(pt.x[1]).toFixed(1)}`)
                .join(' ');
              const naiveEndX = p0.x[0] + TR_DATA.pNaive[0];
              const naiveEndY = p0.x[1] + TR_DATA.pNaive[1];

              return (
                <>
                  <rect x="14" y="10" width="496" height="258" rx="9" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
                    2D Saddle Basin: f(x) = ½x₁² − ½x₂² + ⅛x₂⁴  (x₀ = (0.20, 0.35))
                  </text>
                  {/* Axes */}
                  <line x1="36" y1={mapY(0)} x2="490" y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1" />
                  <line x1={mapX(0)} y1="44" x2={mapX(0)} y2="254" stroke="var(--border-strong)" strokeWidth="1" />

                  {/* Saddle & Minimum */}
                  <circle cx={mapX(0)} cy={mapY(0)} r="5" fill="var(--warn)" />
                  <text x={mapX(0) + 8} y={mapY(0) + 14} fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">
                    Saddle (0, 0)
                  </text>
                  <circle cx={mapX(0)} cy={mapY(1.414)} r="5.5" fill="var(--ok)" />
                  <text x={mapX(0) + 10} y={mapY(1.414) + 4} fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    x* = (0, 1.414)
                  </text>

                  {/* Trust-region ball at x0 */}
                  <circle
                    cx={mapX(p0.x[0])}
                    cy={mapY(p0.x[1])}
                    r={0.8 * 115}
                    fill="var(--ok-soft)"
                    fillOpacity="0.28"
                    stroke="var(--ok)"
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                  />
                  <circle cx={mapX(p0.x[0])} cy={mapY(p0.x[1])} r="4.5" fill="var(--accent)" />
                  <text x={mapX(p0.x[0]) + 9} y={mapY(p0.x[1]) + 4} fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    x₀
                  </text>

                  {showStep1 && (
                    <g className="tr-anim-target">
                      <line
                        x1={mapX(p0.x[0])}
                        y1={mapY(p0.x[1])}
                        x2={mapX(naiveEndX)}
                        y2={mapY(naiveEndY)}
                        stroke="var(--danger)"
                        strokeWidth="2.4"
                        markerEnd="url(#trlab-danger)"
                      />
                      <text x={mapX(naiveEndX) - 6} y={mapY(naiveEndY) + 14} textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        −H₀⁻¹g₀ (UPHILL!)
                      </text>
                    </g>
                  )}

                  {showStep2 && (
                    <g className="tr-anim-target">
                      <polyline
                        fill="none"
                        stroke="var(--ok)"
                        strokeWidth="2.5"
                        points={trPoly}
                        markerEnd="url(#trlab-ok)"
                      />
                      <circle cx={mapX(p1.x[0])} cy={mapY(p1.x[1])} r="4" fill="var(--ok)" />
                      <text x={mapX(p1.x[0]) - 10} y={mapY(p1.x[1]) - 6} textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
                        x₁ (‖p₀‖=0.80)
                      </text>
                    </g>
                  )}

                  {/* Telemetry Column */}
                  <rect x="526" y="10" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
                  <text x="540" y="30" fontSize="9.2" fontWeight="700" fill="var(--danger)">
                    1. Indefinite Newton Line Search
                  </text>
                  <text x="540" y="48" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showStep1 ? 'p_N = (−0.20, −0.40), g₀ᵀp_N = +0.092' : 'Awaiting Step 1 inspection...'}
                  </text>
                  <text x="540" y="66" fontSize="8.0" fill="var(--text-muted)">
                    {showStep1 ? 'Points toward saddle (0,0) — Armijo fails!' : 'H₀ = diag(1.0, −0.816)'}
                  </text>

                  <rect x="526" y="100" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
                  <text x="540" y="120" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                    2. Exact TRS (H₀ + λI)p = −g₀
                  </text>
                  <text x="540" y="138" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showStep2 ? `λ₀ = ${p1.lam.toFixed(3)} > 0.816 ⇒ PSD!` : 'Awaiting Step 2 TRS shift...'}
                  </text>
                  <text x="540" y="156" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showStep2 ? `p_TR = (${(p1.x[0]-p0.x[0]).toFixed(2)}, ${(p1.x[1]-p0.x[1]).toFixed(2)}), ρ₀ = ${p1.rho.toFixed(2)}` : 'Ball constraint Δ₀ = 0.80'}
                  </text>

                  <rect x="526" y="190" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke={showVerdict ? 'var(--accent-border)' : 'var(--border)'} />
                  <text x="540" y="210" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                    3. Final Convergence (k = 5)
                  </text>
                  <text x="540" y="228" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showVerdict ? `x₅ = (${pLast.x[0].toFixed(3)}, ${pLast.x[1].toFixed(3)})` : 'Target x* = (0.000, 1.414)'}
                  </text>
                  <text x="540" y="246" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showVerdict ? `f(x₅) = ${pLast.f.toFixed(4)} (min −0.5000)` : 'ρ ∈ [0.25,0.75] keeps Δ = 0.80'}
                  </text>
                </>
              );
            })()}

            {/* PRESET 2: Dogleg & Steihaug-CG */}
            {presetId === 'dogleg-steihaug' && (
              <>
                {/* Left Panel: Cauchy vs Powell Dogleg */}
                <rect x="14" y="10" width="388" height="258" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
                <text x="28" y="30" fontSize="10.2" fontWeight="700" fill="var(--accent)">
                  A. Positive-Definite B = diag(8, 1): Cauchy vs. Dogleg
                </text>
                <circle cx="170" cy="140" r="82" fill="var(--accent-soft)" fillOpacity="0.22" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 3" />
                <circle cx="170" cy="140" r="4" fill="var(--text)" />
                <text x="178" y="136" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">0</text>
                {/* Unconstrained Newton p^B = (-0.3, -0.8) outside */}
                <circle cx="129" cy="248" r="4.5" fill="var(--purple)" />
                <text x="140" y="252" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--purple)">p^B (−0.30, −0.80)</text>

                {showStep1 && (
                  <g className="tr-anim-target">
                    {/* Cauchy p^U = (-0.329, -0.110) */}
                    <line x1="170" y1="140" x2="125" y2="155" stroke="var(--warn)" strokeWidth="2.5" markerEnd="url(#trlab-warn)" />
                    <circle cx="125" cy="155" r="4.2" fill="var(--warn)" />
                    <text x="34" y="158" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Cauchy p^C</text>
                    {/* Dogleg corner to boundary */}
                    <line x1="125" y1="155" x2="129" y2="248" stroke="var(--purple)" strokeWidth="1.2" strokeDasharray="3 3" />
                    <line x1="125" y1="155" x2="127" y2="210" stroke="var(--ok)" strokeWidth="2.7" markerEnd="url(#trlab-ok)" />
                    <text x="136" y="214" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">p_DL (‖p‖=Δ)</text>
                  </g>
                )}
                <text x="208" y="261" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                  Dogleg bends from steepest descent toward Newton at Δ = 0.60
                </text>

                {/* Right Panel: Steihaug-CG Negative Curvature */}
                <rect x="418" y="10" width="388" height="258" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
                <text x="432" y="30" fontSize="10.2" fontWeight="700" fill="var(--ok)">
                  B. Indefinite B = diag(4, −2): Steihaug–CG Escape
                </text>
                <circle cx="612" cy="145" r="82" fill="var(--ok-soft)" fillOpacity="0.22" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="4 3" />
                <circle cx="612" cy="145" r="4" fill="var(--text)" />
                <text x="620" y="142" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">p₀ = 0</text>

                {showStep2 && (
                  <g className="tr-anim-target">
                    <line x1="612" y1="145" x2="554" y2="152" stroke="var(--accent)" strokeWidth="2.3" markerEnd="url(#trlab-accent)" />
                    <circle cx="554" cy="152" r="4" fill="var(--accent)" />
                    <text x="444" y="156" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--accent)">p₁ (CG step 1)</text>
                    <line x1="554" y1="152" x2="554" y2="87" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#trlab-ok)" />
                    <text x="562" y="88" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">d₁ᵀBd₁ &lt; 0 ⇒ hit ‖p‖=Δ!</text>
                  </g>
                )}
                <text x="612" y="261" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                  Detects dᵀBd ≤ 0 in O(d) matvecs and rides negative curvature to boundary
                </text>
              </>
            )}

            {/* PRESET 3: Gauss-Newton vs Levenberg-Marquardt */}
            {presetId === 'gn-vs-lm' && (() => {
              const mapK = (k: number) => 56 + k * 70;
              const mapC = (c: number) => 228 - Math.min(2.0, Math.log10(Math.max(c, 1e-4)) + 4) * 32;
              const lmPts = GN_LM_DATA.lmHist
                .map((row, k) => `${mapK(k).toFixed(1)},${mapC(row.cost).toFixed(1)}`)
                .join(' ');
              const cur = GN_LM_DATA.lmHist[GN_LM_DATA.lmHist.length - 1];

              return (
                <>
                  <rect x="14" y="10" width="496" height="258" rx="9" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="28" y="30" fontSize="10.4" fontWeight="700" fill="var(--text)">
                    Log₁₀ Residual Cost ½‖r(θ)‖₂² over Iterations (θ₀ = (0.20, 3.00))
                  </text>
                  <line x1="50" y1="234" x2="492" y2="234" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1="56" y1="48" x2="56" y2="238" stroke="var(--border-strong)" strokeWidth="1.2" />

                  {[0, 1, 2, 3, 4, 5, 6].map((k) => (
                    <text key={k} x={mapK(k)} y="249" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      k={k}
                    </text>
                  ))}

                  {showStep1 && (
                    <g className="tr-anim-target">
                      <line
                        x1={mapK(0)}
                        y1={mapC(GN_LM_DATA.lmHist[0].cost)}
                        x2={mapK(1)}
                        y2="56"
                        stroke="var(--danger)"
                        strokeWidth="2.4"
                        strokeDasharray="4 2"
                        markerEnd="url(#trlab-danger)"
                      />
                      <text x={mapK(1) + 8} y="64" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        Pure GN explodes (cost &gt; 10¹⁰⁰)!
                      </text>
                    </g>
                  )}

                  {showStep2 && (
                    <g className="tr-anim-target">
                      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.8" points={lmPts} />
                      {GN_LM_DATA.lmHist.map((row, k) => (
                        <circle key={k} cx={mapK(k)} cy={mapC(row.cost)} r="4" fill="var(--ok)" />
                      ))}
                      <text x={mapK(4)} y={mapC(cur.cost) - 12} textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        LM (JᵀJ + λI) → 10⁻⁴!
                      </text>
                    </g>
                  )}

                  {/* Right Telemetry */}
                  <rect x="526" y="10" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
                  <text x="540" y="30" fontSize="9.2" fontWeight="700" fill="var(--danger)">
                    1. Pure Gauss–Newton (λ = 0)
                  </text>
                  <text x="540" y="48" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showStep1 ? `Δθ = (${GN_LM_DATA.pGn[0].toFixed(2)}, ${GN_LM_DATA.pGn[1].toFixed(1)})` : 'κ(JᵀJ) ≈ 1.0 × 10⁴'}
                  </text>
                  <text x="540" y="66" fontSize="8.0" fill="var(--text-muted)">
                    {showStep1 ? 'Overshoots θ₂ = −63.3 ⇒ exp(+126)!' : 'Near-singular ∂r/∂θ₂ column'}
                  </text>

                  <rect x="526" y="100" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
                  <text x="540" y="120" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                    2. Levenberg–Marquardt Damping
                  </text>
                  <text x="540" y="138" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showStep2 ? `λ: 0.50 → ${cur.lam.toFixed(4)}` : 'Solves (JᵀJ + λI)p = −Jᵀr'}
                  </text>
                  <text x="540" y="156" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showStep2 ? `θ₆ = (${cur.th[0].toFixed(3)}, ${cur.th[1].toFixed(3)})` : 'Interpolates GN ↔ Steepest Descent'}
                  </text>

                  <rect x="526" y="190" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke={showVerdict ? 'var(--teal-border)' : 'var(--border)'} />
                  <text x="540" y="210" fontSize="9.2" fontWeight="700" fill="var(--teal)">
                    3. Final Residual Cost
                  </text>
                  <text x="540" y="228" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showVerdict ? `Cost: 1.923 → ${cur.cost.toExponential(2)}` : 'Target θ* = (2.00, 1.00)'}
                  </text>
                  <text x="540" y="246" fontSize="8.0" fill="var(--text-muted)">
                    Ceres / Theseus GPU SLAM core loop
                  </text>
                </>
              );
            })()}

            {/* PRESET 4: SQP Filter & L-BFGS Budget */}
            {presetId === 'sqp-lbfgs-budget' && (
              <>
                <rect x="14" y="10" width="496" height="258" rx="9" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="28" y="30" fontSize="10.4" fontWeight="700" fill="var(--text)">
                  SQP on Circle c(x) = x₁² + x₂² − 1 = 0: Tangent Step vs. SOC / Filter
                </text>
                {/* Circle arc */}
                <path d="M 110 218 A 145 145 0 0 1 355 82" fill="none" stroke="var(--border-strong)" strokeWidth="2.2" />
                <circle cx="342" cy="188" r="4.5" fill="var(--accent)" />
                <text x="352" y="192" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">x₀ (0.98, 0.20)</text>
                <circle cx="298" cy="106" r="5.5" fill="var(--ok)" />
                <text x="310" y="104" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">x* (0.707, 0.707)</text>

                {showStep1 && (
                  <g className="tr-anim-target">
                    {/* Tangent line shooting outside */}
                    <line x1="342" y1="188" x2="386" y2="96" stroke="var(--warn)" strokeWidth="2.4" strokeDasharray="4 2" markerEnd="url(#trlab-warn)" />
                    <text x="394" y="96" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">p_QP (bows out!)</text>
                  </g>
                )}

                {showStep2 && (
                  <g className="tr-anim-target">
                    {/* SOC pulling back onto circle */}
                    <line x1="386" y1="96" x2="306" y2="110" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#trlab-ok)" />
                    <circle cx="306" cy="110" r="4.2" fill="var(--ok)" />
                    <text x="142" y="116" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">SOC + Filter → (0.721, 0.710)</text>
                  </g>
                )}

                {/* Right Budget Column */}
                <rect x="526" y="10" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
                <text x="540" y="30" fontSize="9.2" fontWeight="700" fill="var(--warn)">
                  1. Maratos Effect (Merit vs. Filter)
                </text>
                <text x="540" y="48" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showStep1 ? 'f: 2.14 → 1.43, but θ(x): 0 → 0.304!' : 'Tangent step increases θ(x)'}
                </text>
                <text x="540" y="66" fontSize="8.0" fill="var(--text-muted)">
                  Filter accepts non-dominated (f, θ) pairs
                </text>

                <rect x="526" y="100" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
                <text x="540" y="120" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                  2. L-BFGS History Budget (d = 5M)
                </text>
                <text x="540" y="138" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {`m = ${lbfgsM} pairs ⇒ ${lbfgsMb} MB (FP64)`}
                </text>
                <text x="540" y="156" fontSize="7.9" fill="var(--text-muted)">
                  vs. Dense BFGS: 100 TB sym (200 TB full)
                </text>

                <rect x="526" y="190" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                <text x="540" y="210" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                  3. acados RTI-SQP 1 kHz Split
                </text>
                <text x="540" y="228" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Prep: 0.28 ms | Feedback QP: 0.14 ms
                </text>
                <text x="540" y="246" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Total = 0.42 ms (&lt; 1.0 ms drone MPC!)
                </text>
              </>
            )}
          </svg>
        </div>

        {presetId === 'sqp-lbfgs-budget' && (
          <div className="slider-control" style={{ padding: '0.2rem 0.4rem' }}>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
              <span>Tune L-BFGS Ring-Buffer History (m secant pairs for d = 5M variables):</span>
              <span className="mono" style={{ color: 'var(--accent)' }}>
                m = {lbfgsM} → {lbfgsMb} MB
              </span>
            </label>
            <input
              type="range"
              min={3}
              max={30}
              step={1}
              value={lbfgsM}
              onChange={(e) => setLbfgsM(Number(e.target.value))}
            />
          </div>
        )}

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
