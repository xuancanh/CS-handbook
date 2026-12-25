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

type LabMode = 'bias-var' | 'cart-gini' | 'xgboost' | 'kmeans-pca';
type RegRegime = 'underfit' | 'balanced' | 'overfit';

interface ModeSpec {
  id: LabMode;
  shortLabel: string;
  title: string;
  subtitle: string;
  predictionPrompt: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  stepSummaries: [string, string, string, string];
  verdictText: string;
}

const MODE_SPECS: Record<LabMode, ModeSpec> = {
  'bias-var': {
    id: 'bias-var',
    shortLabel: '1. Bias–Variance & λ',
    title: 'Bias–Variance Trade-Off & Regularization Geometry',
    subtitle: 'E[(y − f̂)²] = Bias² + Variance + σ² across Ridge (L2) and Lasso (L1)',
    predictionPrompt:
      'Prediction Question: If we shrink L2 penalty λ from 1.0 down to 0.001 on a degree-7 polynomial, which error term explodes to drive the Test Mean Squared Error (MSE) spike?',
    options: [
      { id: 'bias', label: 'Bias² (Underfitting)' },
      { id: 'variance', label: 'Variance (Overfitting)' },
      { id: 'noise', label: 'Irreducible Noise σ²' },
    ],
    correctOptionId: 'variance',
    stepSummaries: [
      'Inspect the 8 noisy samples drawn from true signal f(x) = 1.2 + 0.8x − 0.35x² (σ² = 0.25). Select a prediction above before stepping through the fit.',
      'Observe the fitted curve and the Ridge (L2 circle) vs. Lasso (L1 diamond) constraint boundary: stronger λ shrinks weights toward 0, while L1 corners snap weak weights to exact zero.',
      'Decompose the Test MSE into Bias² + Variance + σ²: λ = 25 suppresses variance but misses curvature (Bias² = 0.82); λ = 0.001 tracks noise spikes (Variance = 1.24).',
      'Balanced λ = 1.0 hits the U-curve sweet spot (Test MSE = 0.39 = 0.05 + 0.09 + 0.25). Note σ² = 0.25 is an irreducible floor no model can beat without cleaner features.',
    ],
    verdictText:
      'Dropping λ to 0.001 drops Bias² to 0.01 but explodes Variance to 1.24 (Test MSE = 1.50). Balanced λ = 1.0 achieves Test MSE = 0.39.',
  },
  'cart-gini': {
    id: 'cart-gini',
    shortLabel: '2. CART Gini Split',
    title: 'Classification and Regression Trees (CART): Greedy Gini Split Selection',
    subtitle: '8-row tabular dataset · 4 High-Risk (+), 4 Low-Risk (−) · Root Gini = 0.500',
    predictionPrompt:
      'Prediction Question: Across the 8 records (root Gini = 0.500), which candidate split yields the highest Gini Gain ΔG = G(root) − G_weighted?',
    options: [
      { id: 'split-a', label: 'Split A (Retries ≥ 3)' },
      { id: 'split-b', label: 'Split B (LatePay ≥ 2)' },
      { id: 'split-c', label: 'Split C (DebtRatio ≥ 0.40)' },
    ],
    correctOptionId: 'split-b',
    stepSummaries: [
      'Inspect the 8 rows below (4 Positive, 4 Negative → G_root = 1 − (0.5² + 0.5²) = 0.500). Predict which split maximizes Gini Gain ΔG.',
      'Partition rows into Left/Right child buckets and compute each child Gini G(S) = 1 − (p₊² + p₋²).',
      'Compare weighted impurity G_w = (n_L/n)G_L + (n_R/n)G_R across all three splits: LatePay ≥ 2 produces two 100% pure leaves (G_w = 0.000).',
      'Split B wins with ΔG = 0.500! In production, unconstrained depth-4 trees keep splitting noisy cohorts until Cost-Complexity Pruning (ccp_alpha) or min_samples_leaf stops them.',
    ],
    verdictText:
      'Split B (LatePay ≥ 2) achieves G_L = 0.000 and G_R = 0.000, giving maximum Gini Gain ΔG = 0.500 − 0.000 = 0.500.',
  },
  xgboost: {
    id: 'xgboost',
    shortLabel: '3. XGBoost Taylor Gain',
    title: 'Extreme Gradient Boosting (XGBoost): Second-Order Residual Iterations',
    subtitle: 'Targets y = [2, 4, 6, 8], base f₀ = 5.0, learning rate η = 0.5, L2 leaf penalty λ = 1.0',
    predictionPrompt:
      'Prediction Question: At t=1, Left leaf has gradient sum G_L = +4.0, Hessian sum H_L = 2.0, and L2 penalty λ = 1.0. Before multiplying by η = 0.5, what is optimal leaf weight w_L* = −G_L / (H_L + λ)?',
    options: [
      { id: 'unreg', label: 'w_L* = −2.00 (unregularized)' },
      { id: 'damped', label: 'w_L* = −1.33 (L2 damped)' },
      { id: 'pos', label: 'w_L* = +1.33 (wrong sign)' },
    ],
    correctOptionId: 'damped',
    stepSummaries: [
      'Start at base prediction f₀ = 5.0 for all 4 rows. Initial gradients g_i = ŷ_i − y_i = [+3, +1, −1, −3], Hessians h_i = 1, MSE = 5.000. Predict w_L* above.',
      'Tree 1 splits at x ≤ 2.5: G_L = +4, H_L = 2 ⇒ w_L* = −4 / (2 + 1) = −1.333; G_R = −4, H_R = 2 ⇒ w_R* = +1.333. Shrinkage η = 0.5 scales step to ∓0.667.',
      'Iteration t=2 updates residuals g⁽¹⁾ = [+2.33, +0.33, −0.33, −2.33] (MSE 2.778 → 1.790). Iteration t=3 fits a depth-2 tree targeting extreme residuals at x=1 and x=4.',
      'After 3 damped trees, MSE drops 5.000 → 1.012 smoothly. L2 λ + shrinkage η < 1 prevent single-tree over-correction and preserve generalization.',
    ],
    verdictText:
      'w_L* = −4.0 / (2.0 + 1.0) = −1.333. After η = 0.5 shrinkage, f₁(x≤2.5) = 5.0 − 0.667 = 4.333, cutting MSE from 5.000 to 2.778.',
  },
  'kmeans-pca': {
    id: 'kmeans-pca',
    shortLabel: '4. k-Means vs. PCA',
    title: 'Unsupervised Learning: k-Means Lloyd Iterations vs. Principal Component Analysis (PCA)',
    subtitle: '6 concrete 2D points clustered by Euclidean centroids vs. variance-maximizing eigenvector PC1',
    predictionPrompt:
      'Prediction Question: For 2D points stretched along a tight diagonal (x₂ ≈ 0.85·x₁) with tiny perpendicular noise, what happens when running 1D PCA vs. k-Means (k=2)?',
    options: [
      { id: 'pca-99', label: 'PCA keeps 99%+ variance on PC1' },
      { id: 'pca-drop', label: 'PCA discards the diagonal axis' },
      { id: 'km-ellip', label: 'k-Means fits elliptical covariances' },
    ],
    correctOptionId: 'pca-99',
    stepSummaries: [
      'Inspect 6 points in 2D space: lower cluster near (1.5, 1.5), upper cluster near (6.5, 5.5), initialized with skewed centroids μ₁=(1,1) and μ₂=(2,1.5).',
      'Assignment & Update (Iter 1): Points P2..P6 initially bind to μ₂=(2,1.5) (WCSS = 110.25), moving μ₂ to (4.6, 4.0) and dropping WCSS to 45.20.',
      'Iteration 2 Convergence: P2 and P3 reassign to μ₁, shifting centroids to exact cluster means μ₁=(1.5, 1.5) and μ₂=(6.5, 5.5) with converged WCSS = 2.00.',
      'Compare with PCA: Principal Component 1 (PC1) aligns along the diagonal band capturing 99.2% of total variance (vs. 0.8% on PC2), whereas k-Means enforces isotropic Voronoi cells.',
    ],
    verdictText:
      'PC1 aligns with the maximum-variance diagonal eigenvector (99.2% variance retained). k-Means assumes spherical Voronoi cells; use GMMs for elliptical covariances.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Mechanism Trace',
  '3. Metric Decomposition',
  '4. Verdict & Trade-Off',
] as const;

const REGIME_DATA: Record<
  RegRegime,
  {
    label: string;
    lambdaLabel: string;
    bias2: number;
    variance: number;
    noise: number;
    trainMse: number;
    testMse: number;
    curvePoints: string;
    contourScale: number;
  }
> = {
  underfit: {
    label: 'High λ = 25 (Underfit)',
    lambdaLabel: 'λ = 25.0',
    bias2: 0.82,
    variance: 0.04,
    noise: 0.25,
    trainMse: 0.89,
    testMse: 1.11,
    curvePoints: '62,138 110,132 158,127 206,122 254,117 302,111 350,106 398,101',
    contourScale: 0.34,
  },
  balanced: {
    label: 'Optimal λ = 1.0 (Balanced)',
    lambdaLabel: 'λ = 1.0',
    bias2: 0.05,
    variance: 0.09,
    noise: 0.25,
    trainMse: 0.22,
    testMse: 0.39,
    curvePoints: '62,162 110,138 158,118 206,104 254,96 302,96 350,104 398,120',
    contourScale: 0.62,
  },
  overfit: {
    label: 'Tiny λ = 0.001 (Overfit)',
    lambdaLabel: 'λ = 0.001',
    bias2: 0.01,
    variance: 1.24,
    noise: 0.25,
    trainMse: 0.02,
    testMse: 1.50,
    curvePoints: '62,172 110,115 158,134 206,76 254,116 302,72 350,124 398,106',
    contourScale: 0.94,
  },
};

const SAMPLE_POINTS = [
  { x: 62, y: 170 },
  { x: 110, y: 118 },
  { x: 158, y: 132 },
  { x: 206, y: 80 },
  { x: 254, y: 114 },
  { x: 302, y: 76 },
  { x: 350, y: 122 },
  { x: 398, y: 108 },
];

const CART_ROWS = [
  { id: 1, retries: 4, latePay: 3, debt: 0.62, risk: '+' },
  { id: 2, retries: 3, latePay: 2, debt: 0.51, risk: '+' },
  { id: 3, retries: 5, latePay: 4, debt: 0.35, risk: '+' },
  { id: 4, retries: 1, latePay: 2, debt: 0.44, risk: '+' },
  { id: 5, retries: 3, latePay: 0, debt: 0.55, risk: '−' },
  { id: 6, retries: 1, latePay: 1, debt: 0.42, risk: '−' },
  { id: 7, retries: 0, latePay: 0, debt: 0.22, risk: '−' },
  { id: 8, retries: 2, latePay: 1, debt: 0.19, risk: '−' },
] as const;

const CART_SPLITS = [
  {
    id: 'split-a',
    label: 'Split A: Retries ≥ 3',
    left: 'n=4 (3+, 1−) · G_L = 0.375',
    right: 'n=4 (1+, 3−) · G_R = 0.375',
    weighted: 0.375,
    gain: 0.125,
    winner: false,
  },
  {
    id: 'split-b',
    label: 'Split B: LatePay ≥ 2',
    left: 'n=4 (4+, 0−) · G_L = 0.000',
    right: 'n=4 (0+, 4−) · G_R = 0.000',
    weighted: 0.0,
    gain: 0.5,
    winner: true,
  },
  {
    id: 'split-c',
    label: 'Split C: DebtRatio ≥ 0.40',
    left: 'n=5 (3+, 2−) · G_L = 0.480',
    right: 'n=3 (1+, 2−) · G_R = 0.444',
    weighted: 0.467,
    gain: 0.033,
    winner: false,
  },
] as const;

const XGB_ITERS = [
  {
    t: 0,
    label: 't = 0 (Base f₀ = 5.0)',
    preds: [5.0, 5.0, 5.0, 5.0],
    grads: [3.0, 1.0, -1.0, -3.0],
    mse: 5.0,
    note: 'Constant mean baseline f₀ = 5.0; gradients g_i = ŷ_i − y_i.',
  },
  {
    t: 1,
    label: 't = 1 (Tree 1: x ≤ 2.5)',
    preds: [4.33, 4.33, 5.67, 5.67],
    grads: [2.33, 0.33, -0.33, -2.33],
    mse: 2.778,
    note: 'w_L* = −4/(2+1) = −1.333, w_R* = +1.333; scaled by η = 0.5 → ∓0.667.',
  },
  {
    t: 2,
    label: 't = 2 (Tree 2: x ≤ 2.5)',
    preds: [3.89, 3.89, 6.11, 6.11],
    grads: [1.89, -0.11, 0.11, -1.89],
    mse: 1.79,
    note: 'Second tree shrinks remaining residuals: η·w_L* = −0.444, η·w_R* = +0.444.',
  },
  {
    t: 3,
    label: 't = 3 (Tree 3: Depth-2 Tails)',
    preds: [3.42, 3.89, 6.11, 6.58],
    grads: [1.42, -0.11, 0.11, -1.42],
    mse: 1.012,
    note: 'Depth-2 splits isolate tails x=1 and x=4 (η·w* = ∓0.472), cutting MSE to 1.012.',
  },
] as const;

const KMEANS_POINTS = [
  { id: 'P1', x: 1.0, y: 1.0, cluster0: 0, clusterFinal: 0 },
  { id: 'P2', x: 1.5, y: 2.0, cluster0: 1, clusterFinal: 0 },
  { id: 'P3', x: 2.0, y: 1.5, cluster0: 1, clusterFinal: 0 },
  { id: 'P4', x: 6.0, y: 5.0, cluster0: 1, clusterFinal: 1 },
  { id: 'P5', x: 6.5, y: 6.0, cluster0: 1, clusterFinal: 1 },
  { id: 'P6', x: 7.0, y: 5.5, cluster0: 1, clusterFinal: 1 },
] as const;

export function ClassicalMlBiasVarianceGbdtLab() {
  const { reducedMotion } = useSlidePlayback();
  const [modeId, setModeId] = useState<LabMode>('bias-var');
  const [step, setStep] = useState<number>(0);
  const [predictions, setPredictions] = useState<Partial<Record<LabMode, string>>>({});
  const [regime, setRegime] = useState<RegRegime>('balanced');
  const containerRef = useRef<HTMLDivElement>(null);

  const spec = MODE_SPECS[modeId];
  const currentPrediction = predictions[modeId] ?? null;

  const selectMode = (nextMode: LabMode) => {
    setModeId(nextMode);
    setStep(0);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ml-lab-anim',
        { opacity: 0.6, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, modeId, regime, reducedMotion] }
  );

  const showMechanism = step >= 1;
  const showMetrics = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched =
    currentPrediction !== null && currentPrediction === spec.correctOptionId;

  const reg = REGIME_DATA[regime];

  return (
    <CustomLab
      title="Interactive Classical ML Lab: Bias–Variance, CART Gini, XGBoost & Unsupervised Clustering"
      badge="4-Mode Simulator · POE"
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
              setPredictions((prev) => ({ ...prev, [modeId]: undefined }));
            }}
            title="Reset current mode to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Mode Selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="step-pills">
            {(Object.keys(MODE_SPECS) as LabMode[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${modeId === id ? 'active' : ''}`}
                onClick={() => selectMode(id)}
              >
                {MODE_SPECS[id].shortLabel}
              </button>
            ))}
          </div>

          {modeId === 'bias-var' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Regime:
              </span>
              {(['underfit', 'balanced', 'overfit'] as RegRegime[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`step-btn ${regime === r ? 'active' : ''}`}
                  onClick={() => setRegime(r)}
                >
                  {REGIME_DATA[r].lambdaLabel}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Step Navigation */}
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

        {/* Step-0 POE Prediction Question directly ABOVE Predict buttons */}
        <div className="panel-box" style={{ padding: '0.65rem 0.85rem', background: 'var(--bg-subtle)' }}>
          <div style={{ fontSize: '0.81rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.45rem' }}>
            {spec.predictionPrompt}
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
            {spec.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${currentPrediction === opt.id ? 'active' : ''}`}
                onClick={() =>
                  setPredictions((prev) => ({ ...prev, [modeId]: opt.id }))
                }
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Interactive Stage */}
        <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.45rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {spec.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {spec.subtitle}
            </span>
          </div>

          {modeId === 'bias-var' && (
            <svg
              viewBox="0 0 820 228"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Bias-variance regression fit, L1 vs L2 constraint contours, and MSE error decomposition"
            >
              {/* Panel 1: Function Fit */}
              <rect x="12" y="10" width="420" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="26" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                1. Model Fit ({reg.label})
              </text>
              <line x1="42" y1="186" x2="412" y2="186" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="42" y1="42" x2="42" y2="186" stroke="var(--border-strong)" strokeWidth="1.2" />

              {/* True quadratic reference */}
              <polyline
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                points="62,160 110,136 158,116 206,102 254,95 302,95 350,103 398,118"
              />
              {/* Fitted curve shown at step >= 1 */}
              {showMechanism && (
                <polyline
                  className="ml-lab-anim"
                  fill="none"
                  stroke={regime === 'balanced' ? 'var(--ok)' : regime === 'underfit' ? 'var(--warn)' : 'var(--danger)'}
                  strokeWidth="2.8"
                  points={reg.curvePoints}
                />
              )}
              {SAMPLE_POINTS.map((pt, i) => (
                <circle
                  key={`sp-${i}`}
                  cx={pt.x}
                  cy={pt.y}
                  r="4.5"
                  fill="var(--accent)"
                  stroke="var(--bg-elevated)"
                  strokeWidth="1.2"
                />
              ))}
              <text x="228" y="204" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                dashed = true signal f(x) · blue dots = noisy samples
              </text>

              {/* Panel 2: L1/L2 Geometry & Bias-Variance Bars */}
              <rect x="446" y="10" width="362" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="462" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                2. Penalty Contours &amp; Error Split
              </text>

              {/* L2 Circle vs L1 Diamond */}
              <g className="ml-lab-anim" opacity={showMechanism ? 1 : 0.35}>
                <line x1="472" y1="98" x2="572" y2="98" stroke="var(--border-strong)" strokeWidth="1" />
                <line x1="522" y1="48" x2="522" y2="148" stroke="var(--border-strong)" strokeWidth="1" />
                <circle
                  cx="522"
                  cy="98"
                  r={32 * reg.contourScale}
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="1.7"
                />
                <polygon
                  points={`522,${98 - 34 * reg.contourScale} ${522 + 34 * reg.contourScale},98 522,${98 + 34 * reg.contourScale} ${522 - 34 * reg.contourScale},98`}
                  fill="none"
                  stroke="var(--purple)"
                  strokeWidth="1.6"
                  strokeDasharray="3 2"
                />
                <text x="522" y="164" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  L2 circle vs L1 diamond
                </text>
              </g>

              {/* Error Decomposition Bars */}
              <g className="ml-lab-anim" opacity={showMetrics ? 1 : 0.25}>
                <text x="602" y="60" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                  Bias²: {reg.bias2.toFixed(2)}
                </text>
                <rect x="602" y="65" width="184" height="12" rx="4" fill="var(--bg-muted)" />
                <rect x="602" y="65" width={Math.min(184, reg.bias2 * 135)} height="12" rx="4" fill="var(--warn)" />

                <text x="602" y="96" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                  Variance: {reg.variance.toFixed(2)}
                </text>
                <rect x="602" y="101" width="184" height="12" rx="4" fill="var(--bg-muted)" />
                <rect x="602" y="101" width={Math.min(184, reg.variance * 135)} height="12" rx="4" fill="var(--danger)" />

                <text x="602" y="132" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                  Noise σ²: {reg.noise.toFixed(2)}
                </text>
                <rect x="602" y="137" width="184" height="12" rx="4" fill="var(--bg-muted)" />
                <rect x="602" y="137" width={reg.noise * 135} height="12" rx="4" fill="var(--text-muted)" />

                <text x="602" y="173" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Train: {reg.trainMse.toFixed(2)} | Test: {reg.testMse.toFixed(2)}
                </text>
              </g>
            </svg>
          )}

          {modeId === 'cart-gini' && (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ padding: '0.55rem 0.7rem', background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  8-Row Training Node (Root G = 0.500)
                </div>
                <table className="state-trace-table" style={{ fontSize: '0.76rem' }}>
                  <thead>
                    <tr>
                      <th>Row</th>
                      <th>Retries</th>
                      <th>LatePay</th>
                      <th>DebtRatio</th>
                      <th>Risk</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CART_ROWS.map((r) => (
                      <tr key={r.id}>
                        <td className="mono">#{r.id}</td>
                        <td className="mono">{r.retries}</td>
                        <td className="mono">{r.latePay}</td>
                        <td className="mono">{r.debt.toFixed(2)}</td>
                        <td
                          className="mono"
                          style={{
                            fontWeight: 700,
                            color: r.risk === '+' ? 'var(--danger)' : 'var(--ok)',
                          }}
                        >
                          {r.risk}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="panel-box" style={{ padding: '0.55rem 0.7rem', background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.45rem' }}>
                  Candidate Split Impurity Evaluation
                </div>
                <div className="kv-list" style={{ gap: '0.5rem' }}>
                  {CART_SPLITS.map((sp) => {
                    const highlightWinner = showMetrics && sp.winner;
                    return (
                      <div
                        key={sp.id}
                        className="ml-lab-anim"
                        style={{
                          padding: '0.5rem 0.6rem',
                          borderRadius: 'var(--radius-sm)',
                          border: highlightWinner
                            ? '2px solid var(--ok)'
                            : '1px solid var(--border)',
                          background: highlightWinner ? 'var(--ok-soft)' : 'var(--bg-elevated)',
                        }}
                      >
                        <div className="mono" style={{ fontWeight: 700, fontSize: '0.79rem', color: 'var(--text)' }}>
                          {sp.label} {highlightWinner ? '✓ BEST' : ''}
                        </div>
                        {showMechanism ? (
                          <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                            <div>Left: {sp.left}</div>
                            <div>Right: {sp.right}</div>
                            {showMetrics && (
                              <div style={{ fontWeight: 700, color: sp.winner ? 'var(--ok)' : 'var(--text)', marginTop: '0.15rem' }}>
                                G_weighted = {sp.weighted.toFixed(3)} · ΔG = {sp.gain.toFixed(3)}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                            Step to Stage 2 to partition 8 rows and evaluate child Gini.
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {modeId === 'xgboost' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-4">
                {XGB_ITERS.map((it) => {
                  const unlocked = it.t <= step;
                  return (
                    <div
                      key={it.t}
                      className="panel-box ml-lab-anim"
                      style={{
                        padding: '0.55rem 0.65rem',
                        opacity: unlocked ? 1 : 0.4,
                        borderColor: unlocked && it.t === step ? 'var(--accent)' : 'var(--border)',
                        background: unlocked && it.t === step ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text)' }}>
                        {it.label}
                      </div>
                      <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                        <div>ŷ: [{it.preds.map((p) => p.toFixed(2)).join(', ')}]</div>
                        <div>g: [{it.grads.map((g) => g.toFixed(2)).join(', ')}]</div>
                        <div style={{ fontWeight: 700, color: 'var(--ok)', marginTop: '0.15rem' }}>
                          MSE = {it.mse.toFixed(3)}
                        </div>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                        {it.note}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {modeId === 'kmeans-pca' && (
            <svg
              viewBox="0 0 820 220"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Comparison of k-Means Lloyd iterations and PCA first principal component projection"
            >
              {/* Left: k-Means */}
              <rect x="12" y="10" width="390" height="198" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="26" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                A. k-Means Lloyd’s Algorithm (k = 2)
              </text>
              <line x1="40" y1="178" x2="375" y2="178" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="40" y1="44" x2="40" y2="178" stroke="var(--border-strong)" strokeWidth="1.2" />

              {KMEANS_POINTS.map((p) => {
                const cx = 40 + p.x * 42;
                const cy = 182 - p.y * 20;
                const assigned = showMetrics ? p.clusterFinal : p.cluster0;
                const fill =
                  step === 0
                    ? 'var(--text-muted)'
                    : assigned === 0
                    ? 'var(--accent)'
                    : 'var(--teal)';
                return (
                  <g key={p.id}>
                    <circle cx={cx} cy={cy} r="5.5" fill={fill} />
                    <text x={cx + 8} y={cy - 4} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                      {p.id}
                    </text>
                  </g>
                );
              })}

              {/* Centroids */}
              {(() => {
                const c1 = showMetrics ? { x: 1.5, y: 1.5 } : { x: 1.0, y: 1.0 };
                const c2 = showMetrics ? { x: 6.5, y: 5.5 } : showMechanism ? { x: 4.6, y: 4.0 } : { x: 2.0, y: 1.5 };
                return (
                  <g className="ml-lab-anim">
                    <rect
                      x={40 + c1.x * 42 - 6}
                      y={182 - c1.y * 20 - 6}
                      width="12"
                      height="12"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2.2"
                    />
                    <rect
                      x={40 + c2.x * 42 - 6}
                      y={182 - c2.y * 20 - 6}
                      width="12"
                      height="12"
                      fill="none"
                      stroke="var(--teal)"
                      strokeWidth="2.2"
                    />
                    <text x="206" y="196" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
                      {showMetrics
                        ? 'Converged WCSS = 2.00 · μ₁=(1.5,1.5), μ₂=(6.5,5.5)'
                        : showMechanism
                        ? 'Iter 1 WCSS = 45.20 (centroid μ₂ moved to 4.6, 4.0)'
                        : 'Squares = initial centroids μ₁=(1,1), μ₂=(2,1.5)'}
                    </text>
                  </g>
                );
              })()}

              {/* Right: PCA */}
              <rect x="418" y="10" width="390" height="198" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="434" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                B. Principal Component Analysis (PC1 Axis)
              </text>
              <line x1="446" y1="178" x2="782" y2="178" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="446" y1="44" x2="446" y2="178" stroke="var(--border-strong)" strokeWidth="1.2" />

              {showMechanism && (
                <g className="ml-lab-anim">
                  <line x1="472" y1="168" x2="764" y2="56" stroke="var(--purple)" strokeWidth="2.6" />
                  <text x="716" y="50" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                    PC1 (99.2% var)
                  </text>
                </g>
              )}

              {KMEANS_POINTS.map((p) => {
                const cx = 446 + p.x * 42;
                const cy = 182 - p.y * 20;
                return <circle key={`pca-${p.id}`} cx={cx} cy={cy} r="5" fill="var(--purple)" />;
              })}

              <text x="613" y="196" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showVerdict
                  ? 'Projects 2D → 1D retaining 99.2% variance (vs. 0.8% on PC2)'
                  : 'Eigenvector v₁ maximizes variance of centered projections'}
              </text>
            </svg>
          )}
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${showVerdict ? 'lab-banner--ok' : ''}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {spec.stepSummaries[step]}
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
                  <strong>Verdict:</strong> {spec.verdictText}
                </span>
                {currentPrediction !== null && (
                  <span
                    style={{
                      color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                    }}
                  >
                    {!predictionMatched && <AlertTriangle size={14} />}
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : 'Your prediction differed — review Step 2–3 math'}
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
