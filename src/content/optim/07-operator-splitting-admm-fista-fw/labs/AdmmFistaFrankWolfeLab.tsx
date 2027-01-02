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
  | 'fista-restart'
  | 'frank-wolfe'
  | 'admm-rho'
  | 'pdlp-ruiz';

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
  '1. Early Steps',
  '2. Tail / Adaptation',
  '3. Verdict & Proof',
] as const;

const PRESETS: Record<PresetId, LabPreset> = {
  'fista-restart': {
    id: 'fista-restart',
    shortLabel: '1. FISTA & Restart',
    title: 'ISTA vs. Beck–Teboulle FISTA O(1/k²) & Adaptive-Restart Oscillations',
    subtitle: 'min ½(x₁ − 2)² + 8x₂² + 0.5(|x₁| + |x₂|)  (L = 16, η = 1/16, x* = (1.5, 0))',
    predictionPrompt:
      'On the composite objective ½(x₁ − 2)² + 8x₂² + 0.5‖x‖₁, why does vanilla Fast ISTA (FISTA) overshoot and ripple near x* = (1.5, 0), and how does O’Donoghue–Candès Adaptive Restart cure it?',
    options: [
      {
        id: 'restart-grad',
        label: 'Unbounded inertia β_k → 1 causes momentum overshoot; resetting t_k = 1 when ⟨y_k − x_{k+1}, x_{k+1} − x_k⟩ > 0 restores monotonic decay',
      },
      {
        id: 'restart-hessian',
        label: 'FISTA diverges unless it inverts the exact Hessian every step to drop the ℓ₁ norm',
      },
      {
        id: 'ista-faster',
        label: 'Plain ISTA always beats FISTA because momentum breaks soft-thresholding convexity',
      },
    ],
    truth: 'restart-grad',
    stepSummaries: [
      'Inspect the composite error curves from x₀ = (4.0, 1.0): plain ISTA takes η = 1/16 gradient + soft-thresholding steps (no inertia). Predict how vanilla FISTA vs. Adaptive-Restart FISTA behaves over 28 steps.',
      'Steps 1–8: FISTA’s Nesterov extrapolation y_k = x_k + β_k(x_k − x_{k−1}) shoots ahead of ISTA, cutting error from 1.49 → 0.95 at k=8 (and over 13× lower by k=15!).',
      'Steps 9–28: Vanilla FISTA carries stale momentum past x₁* = 1.5 and ripples back up to 0.18 near k=20! Adaptive Restart detects ⟨y_k − x_{k+1}, x_{k+1} − x_k⟩ > 0 (gradient opposing motion) and resets t = 1—crushing error monotonically!',
      'Optimal O(1/k²) + Linear Restart: Adaptive-Restart FISTA eliminates Nesterov’s oscillatory ripples without tuning μ, dropping error to 0.0032 while vanilla FISTA bounces!',
    ],
    verdictSummary:
      'At k=28: ISTA = 0.410, Vanilla FISTA ripples up to 0.18 (ending 0.029), Adaptive-Restart FISTA plunges monotonically to 0.0032!',
    isOkVerdict: true,
  },
  'frank-wolfe': {
    id: 'frank-wolfe',
    shortLabel: '2. Frank–Wolfe vs. AFW',
    title: 'Vanilla Frank–Wolfe Zig-Zagging vs. Away-Step Frank–Wolfe (AFW)',
    subtitle: 'min ½[(x₁ − 0.5)² + (x₂ − 0.9)²]  s.t.  ‖x‖₁ ≤ 1,  x₀ = (0, −1) → x* = (0.3, 0.7)',
    predictionPrompt:
      'Minimizing distance to (0.5, 0.9) over the ℓ₁ diamond ‖x‖₁ ≤ 1 (optimum x* = (0.3, 0.7) on the top-right edge), why does Vanilla Frank–Wolfe slow to O(1/k) while Away-Step Frank–Wolfe (AFW) converges linearly?',
    options: [
      {
        id: 'afw-drop',
        label: 'Vanilla FW only pulls toward extreme corners (1,0)/(0,1), zig-zagging across the edge; AFW moves away from bad active atom (0,−1) to drop it to zero',
      },
      {
        id: 'fw-svd',
        label: 'Vanilla FW computes a full Euclidean projection every step, making it slower per iteration than AFW',
      },
      {
        id: 'afw-unconstrained',
        label: 'Away-Step FW ignores the ‖x‖₁ ≤ 1 boundary and steps outside to (0.5, 0.9)',
      },
    ],
    truth: 'afw-drop',
    stepSummaries: [
      'Inspect the ℓ₁ diamond ‖x‖₁ ≤ 1 starting at bottom vertex x₀ = (0, −1): target (0.5, 0.9) lies outside, so x* = (0.3, 0.7) sits on the interior of edge [(1,0), (0,1)]. Predict Vanilla FW vs. Away-Step FW.',
      'Steps 1–4: Vanilla FW bounces between (0, 1) and (1, 0) while holding lingering weight on (0, −1) (err = 0.045 at k=4); AFW drops (0, −1) to exact 0 and lands on x* = (0.300, 0.700) by k=4!',
      'Steps 5–10: Vanilla FW keeps zig-zagging asymptotically toward the edge (still stuck at (0.286, 0.673), err = 0.030 at k=10), while AFW stays parked at exact optimality x* = (0.300, 0.700)!',
      'Projection-Free Linear Rate: AFW maintains an active atom set S_k and achieves O(exp(−k/κ_py)) linear convergence on polytopes while keeping each step strictly inside ‖x‖₁ ≤ 1!',
    ],
    verdictSummary:
      'At k=10: Vanilla FW stalls at (0.286, 0.673) from lingering (0,−1) weight; Away-Step FW drops (0,−1) and hits exact x* = (0.300, 0.700) in 4 steps!',
    isOkVerdict: true,
  },
  'admm-rho': {
    id: 'admm-rho',
    shortLabel: '3. ADMM (r_k, s_k) & ρ',
    title: 'ADMM Primal/Dual Residuals (r_k, s_k) & Adaptive ρ Penalty Balancing',
    subtitle: 'min ½(x − 3)² + |z|  s.t.  x − z = 0  (x* = z* = 2.0, z₀ = 0, u₀ = 0)',
    predictionPrompt:
      'In ADMM, primal residual r_k = x_k − z_k and dual residual s_k = ρ(z_k − z_{k−1}) depend oppositely on penalty ρ. What happens if ρ is poorly tuned (e.g. ρ = 25 vs. ρ = 0.05) compared to He–Yang–Wang adaptive ρ scaling?',
    options: [
      {
        id: 'rho-balance',
        label: 'Large ρ crushes r_k while inflating s_k (slow dual); small ρ crushes s_k while leaving r_k huge; adaptive ρ doubles/halves ρ to balance ‖r_k‖ ≈ ‖s_k‖',
      },
      {
        id: 'rho-no-effect',
        label: 'Penalty ρ cancels out completely from both r_k and s_k, so every positive ρ converges in 2 iterations',
      },
      {
        id: 'rho-inf',
        label: 'Setting ρ = 10⁹ eliminates dual residual s_k immediately and solves ADMM in 1 step',
      },
    ],
    truth: 'rho-balance',
    stepSummaries: [
      'Inspect ADMM splitting min ½(x − 3)² + |z| s.t. x = z (exact optimum x* = z* = 2.0) across ρ = 0.05 (tiny), ρ = 25 (huge), and Adaptive ρ (starting at 0.05). Predict the residual dynamics.',
      'Steps 1–4: ρ = 25 pins x ≈ z (r≈0) yet stalls z at 0.29 (s=1.71!); ρ = 0.05 leaves huge gap r=2.47 (z=0.00!). Adaptive ρ grows 0.05→0.40, balancing r=0.41 and s=0.45!',
      'Steps 5–14: Adaptive ρ reaches z = 2.000 by k=8 with r, s < 0.001, while fixed ρ = 25 is still dragging at z = 0.844 with huge dual residual s = 1.156!',
      'Residual-Balanced Convergence: Production solvers (OSQP, COSMO) adapt ρ dynamically whenever primal and dual residuals diverge by > 10×, avoiding manual hyperparameter tuning.',
    ],
    verdictSummary:
      'Fixed ρ=25 stalls at z=0.844 (s=1.16) at k=14; Adaptive ρ balances ‖r_k‖ and ‖s_k‖ to hit z* = 2.000 by k=8!',
    isOkVerdict: true,
  },
  'pdlp-ruiz': {
    id: 'pdlp-ruiz',
    shortLabel: '4. PDLP + Ruíz & OSQP',
    title: 'Chambolle–Pock PDHG (PDLP) + Ruíz Preconditioning & OSQP 1 kHz MPC',
    subtitle: 'Ill-conditioned K = [[100, 0.1], [0, 0.01]] (κ = 10,000:1) under Ruíz Equilibration',
    predictionPrompt:
      'Google PDLP / NVIDIA cuOpt solve massive LPs via GPU Chambolle–Pock PDHG (pure SpMV, zero matrix factorizations). Why is Ruíz diagonal equilibration (D₁ K D₂) mandatory before running PDHG on K = [[100, 0.1], [0, 0.01]]?',
    options: [
      {
        id: 'ruiz-equilibrate',
        label: 'Unscaled PDHG step size τσ < 1/‖K‖₂² = 10⁻⁴ crawls on row 2; Ruíz scales rows/cols to ℓ_∞ norm 1.0, collapsing κ from 10,000 → 1.058',
      },
      {
        id: 'ruiz-dense-lu',
        label: 'Ruíz performs a dense LU factorization on the GPU so PDHG can skip matrix-vector multiplies',
      },
      {
        id: 'ruiz-changes-opt',
        label: 'Ruíz alters the feasible polytope corners to force an interior-point central path',
      },
    ],
    truth: 'ruiz-equilibrate',
    stepSummaries: [
      'Inspect constraint matrix K = [[100, 0.1], [0, 0.01]]: row 1 norm is 100 while row 2 norm is 0.01 (10,000:1 scale mismatch!). Predict how Ruíz equilibration transforms K for GPU PDHG.',
      'Unscaled PDHG bottleneck: stability requires τσ < 1/‖K‖₂² ≈ 10⁻⁴, which shrinks updates along row 2 (scale 0.01) to ~10⁻⁶ per SpMV—taking millions of steps!',
      'Run 2 Ruíz passes: divide rows by √‖row‖_∞ and cols by √‖col‖_∞ simultaneously. Row/col norms converge to exact 1.000, giving K̂ = [[1.000, 0.056], [0, 1.000]] (κ = 1.058)!',
      'GPU LP & 1 kHz MPC Synergy: Ruíz + adaptive restart lets PDLP/cuOpt solve 10⁸-nonzero LPs via pure GPU SpMVs; meanwhile OSQP caches one QDLDL KKT factorization for <0.4 ms 1 kHz MPC QPs!',
    ],
    verdictSummary:
      'Ruíz equilibration drops κ(K) from 10,000:1 to 1.058:1 in just 2 O(nnz) passes, unlocking ~10,000× larger τσ for GPU PDHG.',
    isOkVerdict: true,
  },
};

function computeFistaPaths() {
  // min 0.5*(x1 - 2)^2 + 8*x2^2 + 0.5*(|x1| + |x2|), x* = (1.5, 0), L = 16, eta = 1/16
  const eta = 1 / 16;
  const lam = 0.5 * eta;
  const soft = (v: number) => (v > lam ? v - lam : v < -lam ? v + lam : 0);
  const gradStep = (x: [number, number]): [number, number] => [
    soft(x[0] - eta * (x[0] - 2)),
    soft(x[1] - eta * (16 * x[1])),
  ];
  const err = (x: [number, number]) => Math.hypot(x[0] - 1.5, x[1]);

  const ista: number[] = [];
  const fista: number[] = [];
  const restart: number[] = [];

  let xi: [number, number] = [4.0, 1.0];
  let xf: [number, number] = [4.0, 1.0];
  let yf: [number, number] = [4.0, 1.0];
  let tf = 1;

  let xr: [number, number] = [4.0, 1.0];
  let yr: [number, number] = [4.0, 1.0];
  let tr = 1;

  for (let k = 0; k <= 28; k++) {
    ista.push(err(xi));
    fista.push(err(xf));
    restart.push(err(xr));

    xi = gradStep(xi);

    const xfNext = gradStep(yf);
    const tfNext = 0.5 * (1 + Math.sqrt(1 + 4 * tf * tf));
    const bf = (tf - 1) / tfNext;
    yf = [xfNext[0] + bf * (xfNext[0] - xf[0]), xfNext[1] + bf * (xfNext[1] - xf[1])];
    xf = xfNext;
    tf = tfNext;

    const xrNext = gradStep(yr);
    const dot = (yr[0] - xrNext[0]) * (xrNext[0] - xr[0]) + (yr[1] - xrNext[1]) * (xrNext[1] - xr[1]);
    if (dot > 0) {
      tr = 1;
      yr = [...xrNext];
    } else {
      const trNext = 0.5 * (1 + Math.sqrt(1 + 4 * tr * tr));
      const br = (tr - 1) / trNext;
      yr = [xrNext[0] + br * (xrNext[0] - xr[0]), xrNext[1] + br * (xrNext[1] - xr[1])];
      tr = trNext;
    }
    xr = xrNext;
  }
  return { ista, fista, restart };
}

function computeFrankWolfePaths() {
  // min 0.5*((x1 - 0.5)^2 + (x2 - 0.9)^2) over ||x||_1 <= 1, x0 = (0, -1), x* = (0.3, 0.7)
  const vertices: Array<[number, number]> = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ];
  const grad = (x: [number, number]): [number, number] => [x[0] - 0.5, x[1] - 0.9];

  // Vanilla FW with exact line search
  const fw: Array<[number, number]> = [[0, -1]];
  let xw: [number, number] = [0, -1];
  for (let k = 0; k < 10; k++) {
    const g = grad(xw);
    let bestS = vertices[0];
    let bestVal = Infinity;
    for (const v of vertices) {
      const val = g[0] * v[0] + g[1] * v[1];
      if (val < bestVal) {
        bestVal = val;
        bestS = v;
      }
    }
    const d: [number, number] = [bestS[0] - xw[0], bestS[1] - xw[1]];
    const dd = d[0] * d[0] + d[1] * d[1];
    const gamma = dd > 1e-12 ? Math.min(1, Math.max(0, -(g[0] * d[0] + g[1] * d[1]) / dd)) : 0;
    xw = [xw[0] + gamma * d[0], xw[1] + gamma * d[1]];
    fw.push(xw);
  }

  // Away-step FW tracking weights on the 4 vertices (start 1.0 on vertex 3 = (0,-1))
  const afw: Array<[number, number]> = [[0, -1]];
  const weights = [0, 0, 0, 1];
  let xa: [number, number] = [0, -1];
  for (let k = 0; k < 10; k++) {
    const g = grad(xa);
    let sIdx = 0;
    let minVal = Infinity;
    for (let i = 0; i < 4; i++) {
      const val = g[0] * vertices[i][0] + g[1] * vertices[i][1];
      if (val < minVal) {
        minVal = val;
        sIdx = i;
      }
    }
    let aIdx = 0;
    let maxVal = -Infinity;
    for (let i = 0; i < 4; i++) {
      if (weights[i] > 1e-9) {
        const val = g[0] * vertices[i][0] + g[1] * vertices[i][1];
        if (val > maxVal) {
          maxVal = val;
          aIdx = i;
        }
      }
    }
    const dFw: [number, number] = [vertices[sIdx][0] - xa[0], vertices[sIdx][1] - xa[1]];
    const dAw: [number, number] = [xa[0] - vertices[aIdx][0], xa[1] - vertices[aIdx][1]];
    const gapFw = -(g[0] * dFw[0] + g[1] * dFw[1]);
    const gapAw = -(g[0] * dAw[0] + g[1] * dAw[1]);

    if (gapFw >= gapAw) {
      const dd = dFw[0] * dFw[0] + dFw[1] * dFw[1];
      const gamma = dd > 1e-12 ? Math.min(1, Math.max(0, gapFw / dd)) : 0;
      for (let i = 0; i < 4; i++) weights[i] *= 1 - gamma;
      weights[sIdx] += gamma;
      xa = [xa[0] + gamma * dFw[0], xa[1] + gamma * dFw[1]];
    } else {
      const alphaMax = weights[aIdx] / (1 - weights[aIdx] + 1e-12);
      const dd = dAw[0] * dAw[0] + dAw[1] * dAw[1];
      const gamma = dd > 1e-12 ? Math.min(alphaMax, Math.max(0, gapAw / dd)) : 0;
      for (let i = 0; i < 4; i++) weights[i] *= 1 + gamma;
      weights[aIdx] = Math.max(0, weights[aIdx] - gamma);
      xa = [xa[0] + gamma * dAw[0], xa[1] + gamma * dAw[1]];
    }
    afw.push(xa);
  }
  return { fw, afw };
}

function computeAdmmTraces() {
  // min 0.5*(x - 3)^2 + |z| s.t. x - z = 0; x* = z* = 2
  const run = (rhoInit: number, adaptive: boolean) => {
    let rho = rhoInit;
    let z = 0;
    let u = 0;
    const rows: Array<{ k: number; r: number; s: number; rho: number; z: number }> = [];
    for (let k = 1; k <= 14; k++) {
      const x = (3 + rho * (z - u)) / (1 + rho);
      const v = x + u;
      const th = 1 / rho;
      const zNext = v > th ? v - th : v < -th ? v + th : 0;
      const uNext = u + x - zNext;
      const r = Math.abs(x - zNext);
      const s = Math.abs(rho * (zNext - z));
      rows.push({ k, r, s, rho, z: zNext });
      z = zNext;
      u = uNext;
      if (adaptive && (r > 1e-6 || s > 1e-6)) {
        if (r > 10 * s && rho < 100) {
          rho *= 2;
          u /= 2;
        } else if (s > 10 * r && rho > 0.01) {
          rho /= 2;
          u *= 2;
        }
      }
    }
    return rows;
  };
  return {
    small: run(0.05, false),
    large: run(25, false),
    adaptive: run(0.05, true),
  };
}

const FISTA_DATA = computeFistaPaths();
const FW_DATA = computeFrankWolfePaths();
const ADMM_DATA = computeAdmmTraces();

export function AdmmFistaFrankWolfeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('fista-restart');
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
        '.split-anim-target',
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

  return (
    <CustomLab
      title="Interactive Operator Splitting Lab: FISTA Restart, Frank–Wolfe, ADMM & PDLP Ruíz"
      badge="Step-0 POE · Splitting & First-Order"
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
        <div
          style={{
            fontSize: '0.78rem',
            color: 'var(--text-secondary)',
            padding: '0.35rem 0.65rem',
            borderRadius: '6px',
            background: 'var(--accent-soft)',
            border: '1px solid var(--accent-border)',
          }}
        >
          <strong>How to use this lab:</strong> (1) Pick one of the 4 solver tabs below, (2) click your{' '}
          <strong>Predict</strong> guess on Step 0 before peeking, then (3) step through <strong>Next</strong> to
          compare exact computed iterates against your intuition.
        </div>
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
            <rect x="12" y="10" width="496" height="272" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <rect x="520" y="10" width="288" height="272" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />

            {/* PRESET 1: FISTA & RESTART */}
            {presetId === 'fista-restart' && (() => {
              const limit = showStep2 ? 28 : showStep1 ? 8 : 0;
              const mapX = (k: number) => 64 + (k / 28) * 412;
              // Log10 error in [-2.8, 0.5] -> [248, 56]
              const mapY = (e: number) => {
                const lv = Math.max(-2.8, Math.min(0.5, Math.log10(Math.max(e, 1e-4))));
                return 248 - ((lv + 2.8) / 3.3) * 188;
              };
              const pts = (arr: number[]) =>
                arr
                  .slice(0, limit + 1)
                  .map((v, k) => `${mapX(k).toFixed(1)},${mapY(v).toFixed(1)}`)
                  .join(' ');

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Log₁₀ Error ‖x_k − x*‖₂ Across Iterations k = 0..28
                  </text>
                  <line x1="64" y1="248" x2="482" y2="248" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1="64" y1="54" x2="64" y2="254" stroke="var(--border-strong)" strokeWidth="1.2" />
                  {[0, -1, -2].map((lv) => (
                    <g key={lv}>
                      <line x1="60" y1={mapY(10 ** lv)} x2="478" y2={mapY(10 ** lv)} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
                      <text x="56" y={mapY(10 ** lv) + 3} textAnchor="end" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        10^{lv}
                      </text>
                    </g>
                  ))}
                  <text x="476" y="264" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">k = 28</text>

                  <circle cx={mapX(0)} cy={mapY(FISTA_DATA.ista[0])} r="4.5" fill="var(--accent)" />
                  {limit > 0 && (
                    <g className="split-anim-target">
                      <polyline fill="none" stroke="var(--warn)" strokeWidth="2.1" strokeDasharray="5 3" points={pts(FISTA_DATA.ista)} />
                      <polyline fill="none" stroke="var(--danger)" strokeWidth="2.2" points={pts(FISTA_DATA.fista)} />
                      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.7" points={pts(FISTA_DATA.restart)} />
                    </g>
                  )}

                  {/* Legend */}
                  <text x="536" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
                    Error at k = {limit}
                  </text>
                  <rect x="536" y="46" width="256" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
                  <text x="548" y="64" fontSize="9.2" fontWeight="700" fill="var(--warn)">
                    1. ISTA (O(1/k), no inertia):
                  </text>
                  <text x="548" y="83" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    ‖x_{limit} − x*‖₂ = {FISTA_DATA.ista[limit].toFixed(3)}
                  </text>

                  <rect x="536" y="118" width="256" height="68" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
                  <text x="548" y="136" fontSize="9.2" fontWeight="700" fill="var(--danger)">
                    2. Vanilla FISTA (overshoots!):
                  </text>
                  <text x="548" y="155" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    ‖x_{limit} − x*‖₂ = {FISTA_DATA.fista[limit].toFixed(3)}
                  </text>
                  <text x="548" y="172" fontSize="8.0" fill="var(--text-muted)">
                    Stale t_k causes oscillatory ripples
                  </text>

                  <rect x="536" y="196" width="256" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                  <text x="548" y="214" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                    3. Adaptive-Restart FISTA:
                  </text>
                  <text x="548" y="233" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
                    ‖x_{limit} − x*‖₂ = {FISTA_DATA.restart[limit].toFixed(4)}
                  </text>
                  <text x="548" y="251" fontSize="8.0" fill="var(--text-muted)">
                    Resets t=1 when ⟨y_k−x_k+1, x_k+1−x_k⟩ &gt; 0
                  </text>
                </>
              );
            })()}

            {/* PRESET 2: FRANK-WOLFE VS AWAY-STEP */}
            {presetId === 'frank-wolfe' && (() => {
              const mapX = (x1: number) => 240 + x1 * 124;
              const mapY = (x2: number) => 154 - x2 * 96;
              const limit = showStep2 ? 10 : showStep1 ? 4 : 0;
              const pts = (arr: Array<[number, number]>) =>
                arr
                  .slice(0, limit + 1)
                  .map(([x1, x2]) => `${mapX(x1).toFixed(1)},${mapY(x2).toFixed(1)}`)
                  .join(' ');

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    ℓ₁ Diamond ‖x‖₁ ≤ 1: Vanilla FW Zig-Zag vs. Away-Step FW
                  </text>
                  <polygon
                    points={`${mapX(1)},${mapY(0)} ${mapX(0)},${mapY(1)} ${mapX(-1)},${mapY(0)} ${mapX(0)},${mapY(-1)}`}
                    fill="var(--teal-soft)"
                    stroke="var(--teal)"
                    strokeWidth="2"
                  />
                  <circle cx={mapX(0.5)} cy={mapY(0.9)} r="4.5" fill="var(--accent)" />
                  <text x={mapX(0.5) + 8} y={mapY(0.9) + 3} fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">target (0.5, 0.9)</text>
                  <circle cx={mapX(0.3)} cy={mapY(0.7)} r="5.5" fill="var(--ok)" />
                  <text x={mapX(0.3) - 10} y={mapY(0.7) - 8} textAnchor="end" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">x*=(0.3,0.7)</text>
                  <circle cx={mapX(0)} cy={mapY(-1)} r="4.5" fill="var(--purple)" />
                  <text x={mapX(0) + 8} y={mapY(-1) + 4} fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">x₀=(0,−1)</text>

                  {limit > 0 && (
                    <g className="split-anim-target">
                      <polyline fill="none" stroke="var(--danger)" strokeWidth="2.1" strokeDasharray="4 2" points={pts(FW_DATA.fw)} />
                      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.6" points={pts(FW_DATA.afw)} />
                    </g>
                  )}

                  <text x="536" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
                    LMO &amp; Active Atom Status (k = {limit})
                  </text>
                  <rect x="536" y="46" width="256" height="66" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
                  <text x="548" y="64" fontSize="9.2" fontWeight="700" fill="var(--danger)">
                    Vanilla Frank–Wolfe (O(1/k)):
                  </text>
                  <text x="548" y="82" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    x_{limit} = ({FW_DATA.fw[limit][0].toFixed(3)}, {FW_DATA.fw[limit][1].toFixed(3)})
                  </text>
                  <text x="548" y="99" fontSize="8.0" fill="var(--text-muted)">
                    Trapped by lingering (0,−1) atom weight
                  </text>

                  <rect x="536" y="122" width="256" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                  <text x="548" y="140" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                    Away-Step Frank–Wolfe (Linear):
                  </text>
                  <text x="548" y="158" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
                    x_{limit} = ({FW_DATA.afw[limit][0].toFixed(3)}, {FW_DATA.afw[limit][1].toFixed(3)})
                  </text>
                  <text x="548" y="176" fontSize="8.0" fill="var(--text-muted)">
                    Drops (0,−1); slides cleanly on facet!
                  </text>

                  <rect x="536" y="204" width="256" height="64" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x="548" y="222" fontSize="9.2" fontWeight="700" fill="var(--teal)">
                    Zero Projections Needed:
                  </text>
                  <text x="548" y="240" fontSize="8.2" fill="var(--text-secondary)">
                    On nuclear-norm balls, LMO only needs
                  </text>
                  <text x="548" y="255" fontSize="8.2" fill="var(--text-secondary)">
                    rank-1 top SVD (u₁, v₁), never full O(n³)!
                  </text>
                </>
              );
            })()}

            {/* PRESET 3: ADMM RESIDUALS & ADAPTIVE RHO */}
            {presetId === 'admm-rho' && (() => {
              const limit = showStep2 ? 14 : showStep1 ? 4 : 0;
              const mapX = (k: number) => 64 + ((k - 1) / 13) * 412;
              const mapY = (v: number) => {
                const lv = Math.max(-3.0, Math.min(1.2, Math.log10(Math.max(v, 1e-4))));
                return 248 - ((lv + 3.0) / 4.2) * 188;
              };
              const ptsR = (rows: typeof ADMM_DATA.small) =>
                rows
                  .slice(0, limit)
                  .map((d) => `${mapX(d.k).toFixed(1)},${mapY(d.r).toFixed(1)}`)
                  .join(' ');
              const ptsS = (rows: typeof ADMM_DATA.small) =>
                rows
                  .slice(0, limit)
                  .map((d) => `${mapX(d.k).toFixed(1)},${mapY(d.s).toFixed(1)}`)
                  .join(' ');

              const curSmall = ADMM_DATA.small[Math.max(0, limit - 1)];
              const curLarge = ADMM_DATA.large[Math.max(0, limit - 1)];
              const curAdapt = ADMM_DATA.adaptive[Math.max(0, limit - 1)];

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Log₁₀ ADMM Residuals: Primal ‖r_k‖ (solid) vs. Dual ‖s_k‖ (dashed)
                  </text>
                  <line x1="64" y1="248" x2="482" y2="248" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1="64" y1="54" x2="64" y2="254" stroke="var(--border-strong)" strokeWidth="1.2" />
                  {[1, 0, -1, -2].map((lv) => (
                    <g key={lv}>
                      <line x1="60" y1={mapY(10 ** lv)} x2="478" y2={mapY(10 ** lv)} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
                      <text x="56" y={mapY(10 ** lv) + 3} textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        10^{lv}
                      </text>
                    </g>
                  ))}

                  {limit > 1 && (
                    <g className="split-anim-target">
                      <polyline fill="none" stroke="var(--warn)" strokeWidth="2.0" points={ptsR(ADMM_DATA.small)} />
                      <polyline fill="none" stroke="var(--danger)" strokeWidth="2.0" strokeDasharray="5 3" points={ptsS(ADMM_DATA.large)} />
                      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.6" points={ptsR(ADMM_DATA.adaptive)} />
                      <polyline fill="none" stroke="var(--teal)" strokeWidth="2.2" strokeDasharray="4 2" points={ptsS(ADMM_DATA.adaptive)} />
                    </g>
                  )}

                  <text x="536" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
                    Residual Balance at k = {limit}
                  </text>
                  <rect x="536" y="46" width="256" height="64" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
                  <text x="548" y="64" fontSize="9.1" fontWeight="700" fill="var(--warn)">
                    Fixed Tiny ρ = 0.05 (Primal Lags):
                  </text>
                  <text x="548" y="82" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {limit === 0 ? 'Awaiting Step 1' : `r=${curSmall.r.toFixed(3)}, s=${curSmall.s.toFixed(3)}`}
                  </text>
                  <text x="548" y="98" fontSize="7.9" fill="var(--text-muted)">z = {limit === 0 ? '0.00' : curSmall.z.toFixed(2)} (target 2.00)</text>

                  <rect x="536" y="120" width="256" height="64" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
                  <text x="548" y="138" fontSize="9.1" fontWeight="700" fill="var(--danger)">
                    Fixed Huge ρ = 25 (Dual Explodes):
                  </text>
                  <text x="548" y="156" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {limit === 0 ? 'Awaiting Step 1' : `r=${curLarge.r.toFixed(3)}, s=${curLarge.s.toFixed(3)}`}
                  </text>
                  <text x="548" y="172" fontSize="7.9" fill="var(--text-muted)">z = {limit === 0 ? '0.00' : curLarge.z.toFixed(2)} (sluggish!)</text>

                  <rect x="536" y="194" width="256" height="74" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                  <text x="548" y="212" fontSize="9.1" fontWeight="700" fill="var(--ok)">
                    Adaptive ρ (He–Yang–Wang):
                  </text>
                  <text x="548" y="230" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {limit === 0 ? 'Starts at ρ=0.05' : `ρ=${curAdapt.rho.toFixed(2)}, r=${curAdapt.r.toFixed(3)}, s=${curAdapt.s.toFixed(3)}`}
                  </text>
                  <text x="548" y="248" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    z = {limit === 0 ? '0.00' : curAdapt.z.toFixed(3)} → 2.000 ✓
                  </text>
                </>
              );
            })()}

            {/* PRESET 4: PDLP + RUIZ & OSQP */}
            {presetId === 'pdlp-ruiz' && (
              <>
                <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                  Ruíz Diagonal Equilibration: D₁ K D₂ for GPU PDHG (PDLP)
                </text>

                {/* Unscaled Matrix */}
                <rect x="28" y="52" width="212" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.5" />
                <text x="134" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
                  Unscaled Matrix K
                </text>
                <text x="134" y="106" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
                  [ 100.0   0.10 ]
                </text>
                <text x="134" y="128" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
                  [   0.0   0.01 ]
                </text>
                <text x="134" y="164" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
                  κ(K) = 10,000 : 1
                </text>
                <text x="134" y="186" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                  τσ &lt; 1/‖K‖₂² = 10⁻⁴
                </text>
                <text x="134" y="204" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                  Row 2 creeps at 10⁻⁶/step!
                </text>

                {/* Scaled Matrix */}
                <rect x="276" y="52" width="216" height="196" rx="8" fill="var(--bg-subtle)" stroke={showStep2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
                <text x="384" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fill={showStep2 ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showStep2 ? 'After 2 Ruíz Passes: K̂' : 'Ruíz Scaled Matrix (Step 2)'}
                </text>
                <text x="384" y="106" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showStep2 ? '[ 1.000  0.056 ]' : '[  ?.??   ?.?? ]'}
                </text>
                <text x="384" y="128" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showStep2 ? '[ 0.000  1.000 ]' : '[  ?.??   ?.?? ]'}
                </text>
                <text x="384" y="164" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showStep2 ? 'κ(K̂) = 1.058 : 1!' : 'Divides rows/cols by √‖·‖_∞'}
                </text>
                <text x="384" y="186" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                  {showStep2 ? 'τσ < 0.94 (~9,400× larger!)' : 'Pure O(nnz) diagonal scaling'}
                </text>
                <text x="384" y="204" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                  Pure GPU SpMV (cuOpt / PDLP)
                </text>

                <text x="536" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
                  2024–2026 Solver Mechanics
                </text>
                <rect x="536" y="46" width="256" height="68" rx="7" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
                <text x="548" y="64" fontSize="9.2" fontWeight="700" fill="var(--teal)">
                  Google PDLP &amp; NVIDIA cuOpt:
                </text>
                <text x="548" y="81" fontSize="8.2" fill="var(--text-secondary)">
                  No sparse LU/Cholesky fill-in on GPUs;
                </text>
                <text x="548" y="97" fontSize="8.2" fill="var(--text-secondary)">
                  PDHG + Ruíz + adaptive restart = SpMVs!
                </text>

                <rect x="536" y="124" width="256" height="68" rx="7" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
                <text x="548" y="142" fontSize="9.2" fontWeight="700" fill="var(--purple)">
                  OSQP (1 kHz Real-Time MPC):
                </text>
                <text x="548" y="159" fontSize="8.2" fill="var(--text-secondary)">
                  Caches 1 sparse QDLDL KKT factorization;
                </text>
                <text x="548" y="175" fontSize="8.2" fill="var(--text-secondary)">
                  warm-started 1 ms ticks run in ~0.35 ms!
                </text>

                <rect x="536" y="202" width="256" height="66" rx="7" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                <text x="548" y="220" fontSize="9.2" fontWeight="700" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                  Tail Precision Rule:
                </text>
                <text x="548" y="238" fontSize="8.2" fill="var(--text-secondary)">
                  Splitting hits 10⁻³–10⁻⁴ super-fast; use
                </text>
                <text x="548" y="254" fontSize="8.2" fill="var(--text-secondary)">
                  crossover / Clarabel if 10⁻⁹ is needed.
                </text>
              </>
            )}
          </svg>
        </div>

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
