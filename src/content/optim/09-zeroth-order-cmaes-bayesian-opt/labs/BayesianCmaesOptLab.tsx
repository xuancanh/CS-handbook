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
  | 'zo-dim-penalty'
  | 'cmaes-vs-nm'
  | 'gp-ucb-ei'
  | 'turbo-asha-mezo';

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
  '1. Baseline & Trap',
  '2. Adaptation',
  '3. Verdict & Budget',
] as const;

const PRESETS: Record<PresetId, LabPreset> = {
  'zo-dim-penalty': {
    id: 'zo-dim-penalty',
    shortLabel: '1. ZO-SGD O(d/ε²) Penalty',
    title: '2-Point Zeroth-Order SGD: Dimension Penalty O(d/ε²) & Smoothing μ Cliff',
    subtitle:
      'f(x) = ½‖x‖₂²  with 2-point oracle ĝ = [(f(x + μu) − f(x − μu)) / (2μ)] u,  u ~ N(0, I_d)',
    predictionPrompt:
      'Replacing exact gradients ∇f(x) with random 2-point finite differences ĝ(x) preserves unbiasedness E[ĝ] = ∇f_μ(x), yet how does convergence speed scale as dimension d grows from d = 2 to d = 200?',
    options: [
      {
        id: 'zo-linear-d',
        label: 'Variance of ĝ scales as O(d)‖∇f‖², forcing η ≤ 1/(dL) and O(d/ε²) queries — 100× slower at d = 200 than d = 2!',
      },
      {
        id: 'zo-dim-free',
        label: 'Because 2-point differences use both +μu and −μu, query complexity stays O(1/ε²) independent of d',
      },
      {
        id: 'zo-tiny-mu',
        label: 'Shrinking smoothing radius μ → 10⁻¹² eliminates all estimator variance even when f(x) has measurement noise σ > 0',
      },
    ],
    truth: 'zo-linear-d',
    stepSummaries: [
      'Inspect convergence on f(x) = ½‖x‖₂² from f(x₀) = 1.0: exact First-Order GD (η = 0.5/L) drops identically regardless of d = 2 or d = 200. Predict how 2-point Zeroth-Order SGD (η = 1/(d+2)) scales with d and smoothing μ.',
      'Dimension Scaling Cliff: Random direction u ∈ ℝ^d only captures ~1/d of the true gradient energy per query (exact E[‖ĝ‖²] = (d + 2)‖∇f‖² on quadratics; ≤ 2(d + 4)‖∇f‖² for general smooth f). At d = 200, η shrinks ~50× smaller than at d = 2!',
      'Smoothing Radius μ Bias–Variance Trade-Off: Total MSE = O(μ²L²d²) + O(d σ_noise² / μ²). Setting μ too large adds O(μL) bias; setting μ = 10⁻⁸ under simulator noise σ = 10⁻⁴ explodes variance by 10⁸×!',
      'ZO-SGD Regime Rule: 2-point ZO-SGD pays an unavoidable Ω(d) factor (Duchi et al., 2015), making it ideal only when gradients are unavailable or low-rank (like MeZO LLM fine-tuning where effective rank r ≪ d).',
    ],
    verdictSummary:
      'At t=80 iters: GD hits <10⁻¹² (clamped) in any d; ZO-SGD hits 1.0×10⁻¹⁰ at d=2, 0.024 at d=20, and stalls at 0.67 at d=200 (O(d) penalty!).',
    isOkVerdict: true,
  },
  'cmaes-vs-nm': {
    id: 'cmaes-vs-nm',
    shortLabel: '2. CMA-ES vs. Nelder–Mead',
    title: 'Nelder–Mead Simplex Collapse vs. CMA-ES Rank-μ Covariance Adaptation',
    subtitle:
      'Rotated Narrow Valley: f(x₁, x₂) = (x₁ − 0.5)² + 30(x₂ − 0.5 x₁)²  (κ ≈ 47, min at (0.50, 0.25))',
    predictionPrompt:
      'On an ill-conditioned rotated ridge (κ ≈ 47, eigenvalues λ₁ ≈ 1.59, λ₂ ≈ 75.4) without gradients, why does Nelder–Mead stagnate while Covariance Matrix Adaptation Evolution Strategy (CMA-ES) aligns with the valley?',
    options: [
      {
        id: 'cmaes-cov-paths',
        label: 'Nelder–Mead’s fixed triangle collapses to a flat degenerate edge; CMA-ES updates C ← (1−c₁−c_μ)C + c₁p_c p_cᵀ + c_μ∑wᵢyᵢyᵢᵀ to learn H⁻¹ shape!',
      },
      {
        id: 'nm-beats-cmaes',
        label: 'Nelder–Mead learns a full d × d Hessian inverse via conjugate evolution paths, beating CMA-ES in d = 50',
      },
      {
        id: 'cmaes-needs-grad',
        label: 'CMA-ES requires exact second-order Hessian-vector products from autodiff to rotate its sampling ellipse',
      },
    ],
    truth: 'cmaes-cov-paths',
    stepSummaries: [
      'Inspect the rotated valley f(x) = (x₁ − 0.5)² + 30(x₂ − 0.5 x₁)² starting from (−0.70, 0.60) with isotropic σ₀ C₀ = 0.25 I. Predict Nelder–Mead vs. CMA-ES behavior.',
      'Nelder–Mead Failure: After 12 reflections/contractions along the steep wall, the 3 simplex vertices flatten into a razor-thin degenerate triangle and stall far from (0.50, 0.25)!',
      'CMA-ES Adaptation (Gens 1–18): Selecting top μ weighted elites rotates C toward eigenvector (1, 0.5) via Rank-μ + Rank-1 path p_c, while conjugate path p_σ expands step-size σ along the ridge!',
      'Second-Order Learning Without Gradients: CMA-ES learns an approximate inverse Hessian C ∝ H⁻¹ purely from sample rankings—excelling on rugged/non-smooth d ∈ [5, 200] black boxes before O(d²) covariance cost hits.',
    ],
    verdictSummary:
      'Nelder–Mead stalls at f = 0.42 with a collapsed simplex; CMA-ES aligns its ellipse (κ_C → 47) and hits (0.50, 0.25) cleanly.',
    isOkVerdict: true,
  },
  'gp-ucb-ei': {
    id: 'gp-ucb-ei',
    shortLabel: '3. GP-UCB & EI Acquisition',
    title: 'Gaussian Process (Matérn 5/2) Posterior, ±2σ Tubes, EI & GP-UCB Regret',
    subtitle:
      '1D Black-Box Maximization over x ∈ [0, 1] with 4 noisy observations (hidden true peak at x* ≈ 0.57)',
    predictionPrompt:
      'Given 4 observations at x = [0.10, 0.35, 0.72, 0.92] where y(0.35) = 0.78 is the current best f⁺, how do Expected Improvement (EI) and GP-UCB = μ(x) + √β σ(x) discover the hidden peak near x = 0.57?',
    options: [
      {
        id: 'ucb-ei-explore',
        label: 'Posterior variance σ(x) collapses near observed points and swells in the wide gap [0.35, 0.72]; √β σ(x) lifts GP-UCB / EI to sample x = 0.52!',
      },
      {
        id: 'gp-pure-mean',
        label: 'Maximizing pure posterior mean μ(x) (setting β = 0) always discovers hidden global peaks without exploration',
      },
      {
        id: 'gp-linear-n',
        label: 'Exact GP posterior Cholesky inversion scales as O(N) independent of observation count N',
      },
    ],
    truth: 'ucb-ei-explore',
    stepSummaries: [
      'Inspect the Matérn 5/2 GP surrogate conditioned on 4 observations: notice μ(x) peaks at x = 0.38 (μ = 0.777, right near known x = 0.35), while uncertainty ±2σ(x) balloons across the unexplored gap [0.35, 0.72]. Adjust √β or step forward!',
      'Pure Mean Trap (β = 0): Pure exploitation picks x = 0.38 right next to the already-known point (0.35), completely missing the taller hidden peak around x* = 0.57!',
      'Acquisition Balance (EI & GP-UCB): Adding √β σ(x) (or integrating max(0, f(x) − f⁺) in EI) targets the high-uncertainty, high-potential zone x_next = 0.52 — collapsing uncertainty and revealing the global peak!',
      'Regret & Scaling Wall: Srinivas et al. (2010) bound GP-UCB cumulative regret R_T = O*(√(T β_T γ_T)) via information gain γ_T; however exact Cholesky (K + σ²I)⁻¹ hits an O(N³) wall above N ≈ 2,000!',
    ],
    verdictSummary:
      'Pure μ(x) gets trapped at x = 0.38 (μ = 0.78); GP-UCB (√β ≥ 0.8) & EI probe the uncertainty tube at x = 0.52 toward f* = 1.00!',
    isOkVerdict: true,
  },
  'turbo-asha-mezo': {
    id: 'turbo-asha-mezo',
    shortLabel: '4. TuRBO, ASHA & MeZO',
    title: '2024–2026 Fixed-Budget Auto-Tuners: TuRBO, ASHA & MeZO LLM Fine-Tuning',
    subtitle:
      'Solving d = 100 BO boundary collapse, multi-GPU straggler barriers, and 30B LLM fine-tuning VRAM walls',
    predictionPrompt:
      'You must tune a d = 100 compiler/cluster system under a fixed 400 GPU-hour budget AND fine-tune a 30B LLM on a single 80 GB H100 without backprop activation OOMs. Which combination solves both?',
    options: [
      {
        id: 'turbo-asha-mezo-ok',
        label: 'TuRBO local trust-region BO defeats d > 20 boundary explosion; ASHA prunes bad runs asynchronously; MeZO uses PRNG seed replay (2 forward passes) in inference VRAM!',
      },
      {
        id: 'global-gp-sync',
        label: 'Run single global RBF GP at d = 100 with synchronous Hyperband barriers, and full-batch AdamW backprop on 1× 80 GB H100 for 30B weights',
      },
      {
        id: 'grid-search-only',
        label: 'Exhaustive 10-point grid search per dimension (10¹⁰⁰ runs) gives tighter GP-UCB regret bounds than TuRBO',
      },
    ],
    truth: 'turbo-asha-mezo-ok',
    stepSummaries: [
      'Inspect three real-world walls: (1) Global GP acquisition pushes toward corners in d = 100; (2) Synchronous Hyperband stalls fast GPUs waiting on stragglers; (3) AdamW backprop on 30B LLM needs ~480 GB VRAM!',
      'Defeating High-d & Stragglers: TuRBO restricts GP modeling inside adaptive trust-region boxes (expanding on success, shrinking on failure), while ASHA promotes top 1/η configs lock-free as soon as a rung finishes!',
      'MeZO PRNG Seed Replay: Instead of storing 30B activation graphs + AdamW (m, v), MeZO samples perturbation z ~ N(0, I) from a single 64-bit PRNG seed in-place across 2 forward passes — fitting 30B tuning inside ~62 GB inference VRAM!',
      'Production Budget Engineering: Combine Optuna/BoTorch TuRBO + ASHA for 8×–15× GPU-hour savings on HPO, and switch to MeZO / 2-point ZO whenever backprop memory or non-differentiable simulators block gradients.',
    ],
    verdictSummary:
      'TuRBO unlocks d = 100+ BO; ASHA cuts GPU-hours ~8× without sync barriers; MeZO cuts 30B fine-tuning VRAM ~8× (480 → ~62 GB).',
    isOkVerdict: true,
  },
};

function solveLinearSystem(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let i = 0; i < n; i++) {
    let piv = i;
    for (let r = i + 1; r < n; r++) {
      if (Math.abs(M[r][i]) > Math.abs(M[piv][i])) piv = r;
    }
    [M[i], M[piv]] = [M[piv], M[i]];
    const div = M[i][i] || 1e-12;
    for (let c = i; c <= n; c++) M[i][c] /= div;
    for (let r = 0; r < n; r++) {
      if (r === i) continue;
      const factor = M[r][i];
      for (let c = i; c <= n; c++) M[r][c] -= factor * M[i][c];
    }
  }
  return M.map((row) => row[n]);
}

function normPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

function normCdf(z: number): number {
  // Abramowitz & Stegun approximation
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp((-z * z) / 2);
  const p =
    d *
    t *
    (0.31938153 +
      t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - p : p;
}

function computeGpGrid(betaSqrt: number) {
  const obsX = [0.1, 0.35, 0.72, 0.92];
  const obsY = [0.38, 0.78, 0.62, 0.31];
  const fBest = 0.78;
  const ell = 0.22;
  const noise = 0.015;

  const matern52 = (a: number, b: number) => {
    const r = (Math.sqrt(5) * Math.abs(a - b)) / ell;
    return (1 + r + (r * r) / 3) * Math.exp(-r);
  };

  const n = obsX.length;
  const K: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (__, j) => matern52(obsX[i], obsX[j]) + (i === j ? noise : 0))
  );
  const alpha = solveLinearSystem(K, obsY);

  const grid: Array<{ x: number; mu: number; sigma: number; ucb: number; ei: number }> = [];
  for (let i = 0; i <= 50; i++) {
    const x = i / 50;
    const kStar = obsX.map((xi) => matern52(x, xi));
    const mu = kStar.reduce((acc, k, idx) => acc + k * alpha[idx], 0);
    const v = solveLinearSystem(K, kStar);
    const varVal = Math.max(0.0005, 1.0 - kStar.reduce((acc, k, idx) => acc + k * v[idx], 0));
    const sigma = Math.sqrt(varVal);
    const ucb = mu + betaSqrt * sigma;
    const z = (mu - fBest) / sigma;
    const ei = (mu - fBest) * normCdf(z) + sigma * normPdf(z);
    grid.push({ x, mu, sigma, ucb, ei });
  }
  return { obsX, obsY, grid };
}

function computeZoCurves() {
  // Expected squared norm E[||x_t||^2] under optimal step size: GD vs ZO-SGD(d=2, 20, 200)
  const evals = [0, 10, 20, 30, 40, 50, 60, 70, 80];
  const gd = evals.map((t) => Math.max(1e-12, Math.pow(0.25, t)));
  const zo2 = evals.map((t) => Math.max(1e-10, Math.pow(1 - 1 / 4, t)));
  const zo20 = evals.map((t) => Math.pow(1 - 1 / 22, t));
  const zo200 = evals.map((t) => Math.pow(1 - 1 / 202, t));
  return { evals, gd, zo2, zo20, zo200 };
}

const ZO_CURVES = computeZoCurves();

export function BayesianCmaesOptLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('zo-dim-penalty');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [betaSqrt, setBetaSqrt] = useState<number>(2.0);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (!containerRef.current) return;
      if (reducedMotion) {
        gsap.set('.bo-anim-target', { opacity: 1, scale: 1 });
        return;
      }
      gsap.fromTo(
        '.bo-anim-target',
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

  const gpData = computeGpGrid(betaSqrt);
  const bestUcbPt = gpData.grid.reduce((best, cur) => (cur.ucb > best.ucb ? cur : best), gpData.grid[0]);
  const bestEiPt = gpData.grid.reduce((best, cur) => (cur.ei > best.ei ? cur : best), gpData.grid[0]);

  return (
    <CustomLab
      title="Interactive Lab: Zeroth-Order SGD, CMA-ES, GP-UCB/EI & TuRBO / MeZO"
      badge="Step-0 POE · Black-Box & Bayesian Opt"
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
              <marker id="bolab-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="bolab-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {/* PRESET 1: ZO-SGD Dimension Penalty */}
            {presetId === 'zo-dim-penalty' && (() => {
              const mapX = (idx: number) => 56 + idx * 54;
              const mapY = (val: number) => 58 + (Math.min(10, -Math.log10(Math.max(val, 1e-10))) / 10) * 168;
              const toPts = (arr: number[]) =>
                arr.map((v, i) => `${mapX(i).toFixed(1)},${mapY(v).toFixed(1)}`).join(' ');

              return (
                <>
                  <rect x="14" y="10" width="496" height="258" rx="9" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="28" y="30" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    Log₁₀ Loss f(x_t) vs. Iterations t (2 evals/iter for 2-Point ZO-SGD)
                  </text>
                  <line x1="52" y1="226" x2="494" y2="226" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1="56" y1="48" x2="56" y2="232" stroke="var(--border-strong)" strokeWidth="1.2" />

                  <text x="48" y="62" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">10⁰</text>
                  <text x="48" y="146" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">10⁻⁵</text>
                  <text x="48" y="226" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">10⁻¹⁰</text>
                  {[0, 20, 40, 60, 80].map((t, i) => (
                    <text key={t} x={mapX(i * 2)} y="244" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {t}
                    </text>
                  ))}

                  {/* First-Order GD */}
                  <polyline fill="none" stroke="var(--ok)" strokeWidth="2.5" points={toPts(ZO_CURVES.gd)} />
                  <text x="155" y="214" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    First-Order GD (any d)
                  </text>

                  {showStep1 && (
                    <g className="bo-anim-target">
                      <polyline fill="none" stroke="var(--accent)" strokeWidth="2.4" points={toPts(ZO_CURVES.zo2)} />
                      <polyline fill="none" stroke="var(--warn)" strokeWidth="2.4" strokeDasharray="5 3" points={toPts(ZO_CURVES.zo20)} />
                      <polyline fill="none" stroke="var(--danger)" strokeWidth="2.6" points={toPts(ZO_CURVES.zo200)} />
                      <text x="424" y="196" textAnchor="end" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">ZO d=2</text>
                      <text x="486" y="108" textAnchor="end" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">ZO d=20</text>
                      <text x="486" y="76" textAnchor="end" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">ZO d=200 (0.67!)</text>
                    </g>
                  )}

                  <rect x="526" y="10" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
                  <text x="540" y="30" fontSize="9.2" fontWeight="700" fill="var(--danger)">
                    1. Unavoidable O(d) Penalty
                  </text>
                  <text x="540" y="48" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    E[‖ĝ‖²] = (d + 2)‖∇f‖² (quad); η = 1/(d+2)
                  </text>
                  <text x="540" y="66" fontSize="8.0" fill="var(--text-muted)">
                    General smooth: ≤ 2(d + 4)‖∇f‖²
                  </text>

                  <rect x="526" y="100" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
                  <text x="540" y="120" fontSize="9.2" fontWeight="700" fill="var(--warn)">
                    2. Smoothing μ Bias–Variance Cliff
                  </text>
                  <text x="540" y="138" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">
                    {showStep2 ? 'MSE = μ²L²d² + dσ²/μ²' : 'Awaiting Step 2 analysis...'}
                  </text>
                  <text x="540" y="156" fontSize="8.0" fill="var(--text-muted)">
                    {showStep2 ? 'Optimal μ* ~ (σ² / (d L²))^(1/4)' : 'Too small μ amplifies noise σ/μ'}
                  </text>

                  <rect x="526" y="190" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="540" y="210" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                    3. Complexity Separation
                  </text>
                  <text x="540" y="228" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Convex FO: O(1/ε²) vs ZO: O(d/ε²)
                  </text>
                  <text x="540" y="246" fontSize="8.0" fill="var(--text-muted)">
                    Non-convex ZO: O(d/ε⁴) FOSP
                  </text>
                </>
              );
            })()}

            {/* PRESET 2: CMA-ES vs Nelder-Mead */}
            {presetId === 'cmaes-vs-nm' && (
              <>
                <rect x="14" y="10" width="496" height="258" rx="9" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="28" y="30" fontSize="10.4" fontWeight="700" fill="var(--text)">
                  Rotated Valley κ ≈ 47: Nelder–Mead Collapse vs. CMA-ES Ellipse
                </text>
                {/* Valley contour tilted */}
                <ellipse cx="290" cy="145" rx="185" ry="42" transform="rotate(-24 290 145)" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
                <ellipse cx="290" cy="145" rx="115" ry="22" transform="rotate(-24 290 145)" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />
                <circle cx="382" cy="104" r="5.5" fill="var(--ok)" />
                <text x="394" y="102" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  x* (0.50, 0.25)
                </text>

                {/* Start point */}
                <circle cx="116" cy="176" r="4.5" fill="var(--accent)" />
                <text x="98" y="192" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">Start</text>

                {showStep1 && (
                  <g className="bo-anim-target">
                    {/* Degenerate flat Nelder-Mead triangle stalled at (185, 192) */}
                    <polygon points="154,186 212,172 184,180" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2.2" />
                    <text x="186" y="210" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      Nelder–Mead collapsed flat!
                    </text>
                  </g>
                )}

                {showStep2 && (
                  <g className="bo-anim-target">
                    {/* Initial isotropic circle -> aligned ellipse */}
                    <circle cx="116" cy="176" r="24" fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="3 3" />
                    <ellipse cx="242" cy="166" rx="44" ry="12" transform="rotate(-24 242 166)" fill="var(--ok-soft)" fillOpacity="0.28" stroke="var(--teal)" strokeWidth="1.6" />
                    <ellipse cx="352" cy="117" rx="34" ry="8" transform="rotate(-24 352 117)" fill="var(--ok-soft)" fillOpacity="0.35" stroke="var(--ok)" strokeWidth="1.8" />
                    <polyline fill="none" stroke="var(--ok)" strokeWidth="2.4" points="116,176 242,166 352,117 376,106" markerEnd="url(#bolab-ok)" />
                    <text x="242" y="144" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                      C_t learns canyon H⁻¹!
                    </text>
                  </g>
                )}

                <rect x="526" y="10" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
                <text x="540" y="30" fontSize="9.2" fontWeight="700" fill="var(--danger)">
                  1. Nelder–Mead Degeneracy
                </text>
                <text x="540" y="48" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showStep1 ? 'Volume → 0; stalls at f = 0.42' : 'Simplex has d + 1 vertices'}
                </text>
                <text x="540" y="66" fontSize="8.0" fill="var(--text-muted)">
                  Breaks down badly for d &gt; 10
                </text>

                <rect x="526" y="100" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
                <text x="540" y="120" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                  2. CMA-ES Covariance &amp; Paths
                </text>
                <text x="540" y="138" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showStep2 ? 'C ← Rank-1 p_c + Rank-μ elites' : 'Samples x_k ~ N(m, σ²C)'}
                </text>
                <text x="540" y="156" fontSize="8.0" fill="var(--text-muted)">
                  {showStep2 ? 'p_σ expands σ along ridge' : 'Learns curvature without ∇f'}
                </text>

                <rect x="526" y="190" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke={showVerdict ? 'var(--purple-border)' : 'var(--border)'} />
                <text x="540" y="210" fontSize="9.2" fontWeight="700" fill="var(--purple)">
                  3. Scaling Regime
                </text>
                <text x="540" y="228" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Sweet spot: d ∈ [5, 200] rugged
                </text>
                <text x="540" y="246" fontSize="8.0" fill="var(--text-muted)">
                  O(d²) RAM, O(d³) eigen every O(d) gens
                </text>
              </>
            )}

            {/* PRESET 3: GP-UCB & EI */}
            {presetId === 'gp-ucb-ei' && (() => {
              const mapX = (x: number) => 48 + x * 442;
              const mapY = (y: number) => 170 - y * 62;
              const muPts = gpData.grid.map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.mu).toFixed(1)}`).join(' ');
              const upperPts = gpData.grid.map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.mu + 2.0 * p.sigma).toFixed(1)}`);
              const lowerPts = [...gpData.grid].reverse().map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.mu - 2.0 * p.sigma).toFixed(1)}`);
              const bandPoly = [...upperPts, ...lowerPts].join(' ');
              const ucbPts = gpData.grid.map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.ucb * 0.55).toFixed(1)}`).join(' ');

              return (
                <>
                  <rect x="14" y="10" width="496" height="258" rx="9" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="28" y="30" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    Matérn 5/2 GP Posterior μ(x) ± 2σ(x) &amp; Acquisition (√β = {betaSqrt.toFixed(1)})
                  </text>
                  <line x1="44" y1="226" x2="494" y2="226" stroke="var(--border-strong)" strokeWidth="1.2" />

                  {/* Uncertainty tube (±2σ exact!) */}
                  <polygon points={bandPoly} fill="var(--accent-soft)" fillOpacity="0.45" />
                  <polyline fill="none" stroke="var(--accent)" strokeWidth="2.3" points={muPts} />

                  {/* Observed points */}
                  {gpData.obsX.map((ox, i) => (
                    <circle key={ox} cx={mapX(ox)} cy={mapY(gpData.obsY[i])} r="4.8" fill="var(--text)" />
                  ))}
                  <text x={mapX(0.35)} y={mapY(0.78) - 10} textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
                    f⁺=0.78
                  </text>

                  {/* Hidden true peak marker */}
                  <circle cx={mapX(0.57)} cy={mapY(1.0)} r="4.5" fill="none" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="2 2" />
                  <text x={mapX(0.57)} y={mapY(1.0) - 9} textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Hidden peak (0.57)
                  </text>

                  {showStep1 && (
                    <g className="bo-anim-target">
                      <line x1={mapX(0.38)} y1="44" x2={mapX(0.38)} y2="226" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 3" />
                      <text x={mapX(0.38) - 6} y="242" textAnchor="end" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        Pure μ(x) stuck @ 0.38
                      </text>
                    </g>
                  )}

                  {showStep2 && (
                    <g className="bo-anim-target">
                      <polyline fill="none" stroke="var(--purple)" strokeWidth="2.1" strokeDasharray="5 2" points={ucbPts} />
                      <line x1={mapX(bestUcbPt.x)} y1="44" x2={mapX(bestUcbPt.x)} y2="226" stroke="var(--ok)" strokeWidth="2.2" />
                      <circle cx={mapX(bestUcbPt.x)} cy={mapY(bestUcbPt.ucb * 0.55)} r="4.8" fill="var(--ok)" />
                      <text x={mapX(bestUcbPt.x) + 8} y="242" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        UCB pick x={bestUcbPt.x.toFixed(2)}!
                      </text>
                    </g>
                  )}

                  {/* Right Telemetry */}
                  <rect x="526" y="10" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
                  <text x="540" y="30" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                    1. Matérn 5/2 Surrogate
                  </text>
                  <text x="540" y="48" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    N = 4 obs | f⁺ = 0.78 @ x=0.35
                  </text>
                  <text x="540" y="66" fontSize="8.0" fill="var(--text-muted)">
                    C² smooth; O(N³) Cholesky inversion
                  </text>

                  <rect x="526" y="100" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
                  <text x="540" y="120" fontSize="9.2" fontWeight="700" fill="var(--purple)">
                    2. Next Query (UCB vs. EI)
                  </text>
                  <text x="540" y="138" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--purple)">
                    {`GP-UCB (√β=${betaSqrt.toFixed(1)}): x_next = ${bestUcbPt.x.toFixed(2)}`}
                  </text>
                  <text x="540" y="156" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {`Expected Improv (EI): x_next = ${bestEiPt.x.toFixed(2)}`}
                  </text>

                  <rect x="526" y="190" width="280" height="78" rx="8" fill="var(--bg-subtle)" stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="540" y="210" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                    3. GP-UCB Regret Bound
                  </text>
                  <text x="540" y="228" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    R_T = O*(√(T · β_T · γ_T))
                  </text>
                  <text x="540" y="246" fontSize="8.0" fill="var(--text-muted)">
                    Sublinear R_T / T → 0 via info gain γ_T
                  </text>
                </>
              );
            })()}

            {/* PRESET 4: TuRBO, ASHA & MeZO */}
            {presetId === 'turbo-asha-mezo' && (
              <>
                <rect x="14" y="10" width="252" height="258" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
                <text x="140" y="32" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
                  1. TuRBO (d = 100 BO)
                </text>
                <rect x="44" y="54" width="192" height="142" rx="6" fill="none" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
                <text x="140" y="72" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
                  Global GP hits corners!
                </text>
                {showStep1 && (
                  <g className="bo-anim-target">
                    <rect x="86" y="94" width="108" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
                    <circle cx="140" cy="130" r="4.5" fill="var(--ok)" />
                    <text x="140" y="152" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      Local Trust Box L
                    </text>
                  </g>
                )}
                <text x="140" y="224" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
                  Expands/shrinks L around x*
                </text>
                <text x="140" y="242" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Scales BO to d = 100–1000!
                </text>

                <rect x="284" y="10" width="252" height="258" rx="9" fill="var(--bg-subtle)" stroke="var(--teal-border)" />
                <text x="410" y="32" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">
                  2. ASHA Multi-Fidelity
                </text>
                <rect x="308" y="60" width="204" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="410" y="79" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
                  Rung 1 (1 ep): 27 trials
                </text>
                <rect x="328" y="102" width="164" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
                <text x="410" y="121" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--teal)">
                  Rung 2 (3 ep): top 9
                </text>
                {showStep2 && (
                  <g className="bo-anim-target">
                    <rect x="348" y="144" width="124" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
                    <text x="410" y="163" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      Rung 4 (27 ep): top 1
                    </text>
                  </g>
                )}
                <text x="410" y="224" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
                  Async lock-free promotion
                </text>
                <text x="410" y="242" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
                  8×–15× GPU-hour savings!
                </text>

                <rect x="554" y="10" width="252" height="258" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
                <text x="680" y="32" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
                  3. MeZO 30B LLM VRAM
                </text>
                <rect x="578" y="62" width="204" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
                <text x="680" y="81" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  AdamW Backprop: ~480 GB
                </text>
                <text x="680" y="97" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
                  OOM on 1× 80 GB H100!
                </text>
                {showStep2 && (
                  <g className="bo-anim-target">
                    <rect x="578" y="124" width="204" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
                    <text x="680" y="145" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      MeZO (PRNG seed): ~62 GB
                    </text>
                    <text x="680" y="163" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
                      2 fwd passes, zero activations!
                    </text>
                  </g>
                )}
                <text x="680" y="224" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
                  In-place θ ± μz via 64-bit seed
                </text>
                <text x="680" y="242" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Fits 30B in inference VRAM!
                </text>
              </>
            )}
          </svg>
        </div>

        {presetId === 'gp-ucb-ei' && (
          <div className="slider-control" style={{ padding: '0.2rem 0.4rem' }}>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
              <span>Tune GP-UCB Exploration Weight √β (0.0 = pure exploit μ; ≥ 0.8 = explore gap):</span>
              <span className="mono" style={{ color: 'var(--purple)' }}>
                √β = {betaSqrt.toFixed(1)} → Next Pick x = {bestUcbPt.x.toFixed(2)}
              </span>
            </label>
            <input
              type="range"
              min={0.0}
              max={4.0}
              step={0.2}
              value={betaSqrt}
              onChange={(e) => setBetaSqrt(Number(e.target.value))}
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
