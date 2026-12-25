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

type PresetId = 'delta-1' | 'delta-1e4' | 'delta-1e7' | 'delta-1e9';
type PredictionChoice =
  | 'all-accurate'
  | 'ne-half-digits'
  | 'cgs-ortho-ne-cliff'
  | 'ne-singular-hh-survives';

interface SolverMetrics {
  cgsOrthoErr: number;
  mgsOrthoErr: number;
  hhOrthoErr: number;
  xNE: number[];
  neSingular: boolean;
  errNE: number;
  xCGS: number[];
  errCGS: number;
  xMGS: number[];
  errMGS: number;
  xHH: number[];
  errHH: number;
  ataOffDiagRatio: string;
}

interface LauchliPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  delta: number;
  deltaLabel: string;
  kappaLabel: string;
  kappaSqLabel: string;
  questionStem: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
}

const X_TRUE = [1, 2, 3];

const PRESETS: Record<PresetId, LauchliPreset> = {
  'delta-1': {
    id: 'delta-1',
    shortLabel: '1. δ = 1 (κ ≈ 2)',
    title: 'Well-Conditioned 4×3 Läuchli Fit (δ = 1, κ₂(A) ≈ 2.0)',
    delta: 1,
    deltaLabel: '1',
    kappaLabel: '2.0',
    kappaSqLabel: '4.0',
    questionStem:
      'For δ = 1 (κ₂(A) ≈ 2.0 in IEEE-754 float64, ε_mach ≈ 2.2×10⁻¹⁶), predict how Classical Gram–Schmidt (CGS), Modified Gram–Schmidt (MGS), Normal Equations (AᵀA), and Householder QR behave:',
    truth: 'all-accurate',
    stepSummaries: [
      'Inspect the 4×3 Läuchli matrix A and right-hand side b = A[1, 2, 3]ᵀ + 0.5·e (with e ∈ N(Aᵀ)). Predict whether all solvers stay accurate when κ₂(A) ≈ 2.',
      'Step 2 runs real float64 orthogonalization: CGS, MGS, and Householder all achieve ||QᵀQ − I||_max ≈ 10⁻¹⁶ because the columns are well separated.',
      'Step 3 compares Normal Equations AᵀA = [[2,1,1],[1,2,1],[1,1,2]] against Householder upper-triangular R: zero float64 cancellation occurs.',
      'All four methods recover x̂ = [1, 2, 3]ᵀ to ~15–16 digits! When κ(A) is O(1), squaring κ(A)² = 4 is completely harmless.',
    ],
    verdictSummary: 'All solvers agree to machine precision (~10⁻¹⁶ relative error).',
  },
  'delta-1e4': {
    id: 'delta-1e4',
    shortLabel: '2. δ = 10⁻⁴ (κ ≈ 1.7×10⁴)',
    title: 'Mildly Ill-Conditioned Fit (δ = 10⁻⁴, κ₂(A) ≈ 1.7×10⁴)',
    delta: 1e-4,
    deltaLabel: '10⁻⁴',
    kappaLabel: '1.7×10⁴',
    kappaSqLabel: '3.0×10⁸',
    questionStem:
      'Now δ = 10⁻⁴ gives κ₂(A) ≈ 1.7×10⁴ so κ₂(A)² ≈ 3×10⁸. Predict how Normal Equations (AᵀA) and Gram–Schmidt orthogonality behave in float64:',
    truth: 'ne-half-digits',
    stepSummaries: [
      'Columns of A now start nearly parallel ([1, 10⁻⁴, 0, 0]ᵀ vs [1, 0, 10⁻⁴, 0]ᵀ). Predict how many of the 16 float64 digits Normal Equations loses vs. Householder QR.',
      'Orthogonality check: Householder holds ~10⁻¹⁵, MGS holds ~10⁻¹³, while CGS already slips to ~10⁻⁹ because it projects against original A columns.',
      'In Normal Equations, 1 + δ² = 1 + 10⁻⁸ loses 8 of 16 mantissa digits when adding 10⁻⁸ to 1.0! Householder QR works directly with δ = 10⁻⁴ without squaring it.',
      'Normal Equations still gets ~8 digits (~10⁻⁸ error), whereas Householder QR retains ~12 digits (~10⁻¹² error)—an early warning of the κ(A)² cliff.',
    ],
    verdictSummary: 'Normal Equations loses ~8 digits (κ² ≈ 10⁸); Householder QR retains ~12 digits.',
  },
  'delta-1e7': {
    id: 'delta-1e7',
    shortLabel: '3. δ = 10⁻⁷ (κ ≈ 1.7×10⁷)',
    title: 'Severe Conditioning Cliff (δ = 10⁻⁷, κ₂(A) ≈ 1.7×10⁷)',
    delta: 1e-7,
    deltaLabel: '10⁻⁷',
    kappaLabel: '1.7×10⁷',
    kappaSqLabel: '3.0×10¹⁴',
    questionStem:
      'With δ = 10⁻⁷ (κ₂(A) ≈ 1.7×10⁷, κ₂(A)² ≈ 3×10¹⁴ in float64), predict what happens to CGS orthogonality ||QᵀQ − I|| and Normal Equations x̂ accuracy:',
    truth: 'cgs-ortho-ne-cliff',
    stepSummaries: [
      'Condition number κ(A) ≈ 1.7×10⁷ means κ(A)² ≈ 3×10¹⁴—dangerously close to 1/ε_mach ≈ 4.5×10¹⁵! Predict the fate of CGS and Normal Equations.',
      'CGS orthogonality collapses to ~1.3×10⁻² (columns q₁, q₃ are no longer perpendicular!), whereas MGS holds ~1.6×10⁻⁹ and Householder stays at ~10⁻¹⁵.',
      'Normal Equations forms 1 + δ² = 1 + 10⁻¹⁴, wiping out 14 of 16 digits! Notice MGS with naive Qᵀb also suffers because Q is only ~10⁻⁹ orthogonal.',
      'Normal Equations and naive Gram–Schmidt drop to ~2 digits of accuracy (~10⁻²–10⁻³ error), while Householder QR (which applies reflectors directly to b) keeps ~9–10 digits!',
    ],
    verdictSummary: 'CGS loses orthogonality (~10⁻²), Normal Eq. loses 14 digits; Householder QR stays ~10⁻¹⁰ accurate.',
  },
  'delta-1e9': {
    id: 'delta-1e9',
    shortLabel: '4. δ = 10⁻⁹ (κ ≈ 1.7×10⁹)',
    title: 'Float64 Singularity Cliff (δ = 10⁻⁹, κ₂(A) ≈ 1.7×10⁹)',
    delta: 1e-9,
    deltaLabel: '10⁻⁹',
    kappaLabel: '1.7×10⁹',
    kappaSqLabel: '3.0×10¹⁸ (> 1/ε)',
    questionStem:
      'At δ = 10⁻⁹ (κ₂(A) ≈ 1.7×10⁹), δ² = 10⁻¹⁸ &lt; ε_mach ≈ 2.2×10⁻¹⁶. Predict what happens to Normal Equations (AᵀA) vs. Householder QR in float64:',
    truth: 'ne-singular-hh-survives',
    stepSummaries: [
      'Observe that δ = 10⁻⁹ is well above ε_mach, yet δ² = 10⁻¹⁸ falls BELOW float64 machine epsilon! Predict what happens when computing AᵀA vs. Householder reflectors.',
      'CGS fails catastrophically (||QᵀQ − I|| ≈ 0.50: 60° instead of 90°!). MGS keeps ~7×10⁻¹⁰ orthogonality, and Householder stays rock-solid at ~10⁻¹⁵.',
      'In float64, 1 + (10⁻⁹)² evaluates to EXACTLY 1.0! Thus AᵀA rounds to an all-ones rank-1 matrix and Normal Equations hits a zero pivot (singular!).',
      'Normal Equations crashes/diverges completely, and naive Qᵀb fails (~130% error), yet Householder QR still solves x̂ ≈ [1.0000001, 2.0000001, 2.9999998]ᵀ (~7 accurate digits)!',
    ],
    verdictSummary: 'AᵀA collapses to rank 1 (singular!) in float64; Householder QR survives with ~7 accurate digits.',
  },
};

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'all-accurate', label: 'All 4 solvers stay ~10⁻¹⁵ accurate & orthogonal' },
  { id: 'ne-half-digits', label: 'Normal Eq. loses ~8 of 16 digits; Householder keeps ~12' },
  { id: 'cgs-ortho-ne-cliff', label: 'CGS loses orthogonality (~10⁻²); Normal Eq. keeps ~2 digits' },
  { id: 'ne-singular-hh-survives', label: 'AᵀA rounds to singular (1+δ²===1); Householder keeps ~7 digits' },
];

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Orthogonalization Q',
  '3. AᵀA vs. R Cliff',
  '4. Verdict & Error Audit',
] as const;

function dot(u: number[], v: number[]): number {
  let s = 0;
  for (let i = 0; i < u.length; i += 1) s += u[i] * v[i];
  return s;
}

function norm2(u: number[]): number {
  return Math.sqrt(dot(u, u));
}

function colOf(M: number[][], j: number): number[] {
  return M.map((r) => r[j]);
}

function orthoError(Q: number[][], n: number): number {
  let maxErr = 0;
  for (let i = 0; i < n; i += 1) {
    const qi = colOf(Q, i);
    for (let j = 0; j < n; j += 1) {
      const qj = colOf(Q, j);
      const err = Math.abs(dot(qi, qj) - (i === j ? 1 : 0));
      if (err > maxErr) maxErr = err;
    }
  }
  return maxErr;
}

function backSub(R: number[][], y: number[], n: number): number[] {
  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i -= 1) {
    let s = y[i];
    for (let j = i + 1; j < n; j += 1) s -= R[i][j] * x[j];
    x[i] = Math.abs(R[i][i]) < 1e-30 ? Number.NaN : s / R[i][i];
  }
  return x;
}

function relErr(x: number[], truth: number[]): number {
  if (x.some((v) => !Number.isFinite(v))) return Number.POSITIVE_INFINITY;
  const diff = x.map((v, i) => v - truth[i]);
  return norm2(diff) / norm2(truth);
}

function runFloat64Solvers(delta: number): SolverMetrics {
  const m = 4;
  const n = 3;
  const A = [
    [1, 1, 1],
    [delta, 0, 0],
    [0, delta, 0],
    [0, 0, delta],
  ];
  // Construct b = A * x_true + 0.5 * e where e = [-delta, 1, 1, 1]^T is in N(A^T)
  const e = [-delta, 1, 1, 1];
  const b = A.map((r, i) => r[0] * X_TRUE[0] + r[1] * X_TRUE[1] + r[2] * X_TRUE[2] + 0.5 * e[i]);

  // 1. Classical Gram-Schmidt (CGS)
  const Qc = Array.from({ length: m }, () => Array(n).fill(0));
  const Rc = Array.from({ length: n }, () => Array(n).fill(0));
  for (let j = 0; j < n; j += 1) {
    const aj = colOf(A, j);
    let v = [...aj];
    for (let i = 0; i < j; i += 1) Rc[i][j] = dot(colOf(Qc, i), aj);
    for (let i = 0; i < j; i += 1) {
      const qi = colOf(Qc, i);
      v = v.map((val, k) => val - Rc[i][j] * qi[k]);
    }
    Rc[j][j] = norm2(v);
    for (let k = 0; k < m; k += 1) Qc[k][j] = v[k] / Rc[j][j];
  }
  const yC = Array.from({ length: n }, (_, i) => dot(colOf(Qc, i), b));
  const xCGS = backSub(Rc, yC, n);

  // 2. Modified Gram-Schmidt (MGS)
  const Qm = Array.from({ length: m }, () => Array(n).fill(0));
  const Rm = Array.from({ length: n }, () => Array(n).fill(0));
  for (let j = 0; j < n; j += 1) {
    let v = colOf(A, j);
    for (let i = 0; i < j; i += 1) {
      const qi = colOf(Qm, i);
      Rm[i][j] = dot(qi, v);
      v = v.map((val, k) => val - Rm[i][j] * qi[k]);
    }
    Rm[j][j] = norm2(v);
    for (let k = 0; k < m; k += 1) Qm[k][j] = v[k] / Rm[j][j];
  }
  const yM = Array.from({ length: n }, (_, i) => dot(colOf(Qm, i), b));
  const xMGS = backSub(Rm, yM, n);

  // 3. Normal Equations A^T A x = A^T b (Gaussian elimination with partial pivoting)
  const ATA = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (__, j) => dot(colOf(A, i), colOf(A, j)))
  );
  const ATb = Array.from({ length: n }, (_, i) => dot(colOf(A, i), b));
  const aug = ATA.map((r, i) => [...r, ATb[i]]);
  let neSingular = false;
  for (let k = 0; k < n; k += 1) {
    let piv = k;
    for (let i = k + 1; i < n; i += 1) {
      if (Math.abs(aug[i][k]) > Math.abs(aug[piv][k])) piv = i;
    }
    [aug[k], aug[piv]] = [aug[piv], aug[k]];
    if (Math.abs(aug[k][k]) < 1e-28) {
      neSingular = true;
      break;
    }
    for (let i = k + 1; i < n; i += 1) {
      const f = aug[i][k] / aug[k][k];
      for (let j = k; j <= n; j += 1) aug[i][j] -= f * aug[k][j];
    }
  }
  let xNE = [Number.NaN, Number.NaN, Number.NaN];
  if (!neSingular) {
    xNE = Array(n).fill(0);
    for (let i = n - 1; i >= 0; i -= 1) {
      let s = aug[i][n];
      for (let j = i + 1; j < n; j += 1) s -= aug[i][j] * xNE[j];
      xNE[i] = s / aug[i][i];
    }
  }

  // 4. Householder QR
  const R = A.map((r) => [...r]);
  const qty = [...b];
  const Qh = Array.from({ length: m }, (_, i) =>
    Array.from({ length: m }, (__, j) => (i === j ? 1 : 0))
  );
  for (let k = 0; k < n; k += 1) {
    const x = R.slice(k).map((r) => r[k]);
    const nx = norm2(x);
    const s = x[0] >= 0 ? 1 : -1;
    const v = [...x];
    v[0] += s * nx;
    const nv = norm2(v);
    const u = v.map((val) => val / nv);

    for (let j = k; j < n; j += 1) {
      let d = 0;
      for (let i = 0; i < m - k; i += 1) d += u[i] * R[k + i][j];
      for (let i = 0; i < m - k; i += 1) R[k + i][j] -= 2 * u[i] * d;
    }
    let db = 0;
    for (let i = 0; i < m - k; i += 1) db += u[i] * qty[k + i];
    for (let i = 0; i < m - k; i += 1) qty[k + i] -= 2 * u[i] * db;

    for (let i = 0; i < m; i += 1) {
      let dq = 0;
      for (let j = 0; j < m - k; j += 1) dq += Qh[i][k + j] * u[j];
      for (let j = 0; j < m - k; j += 1) Qh[i][k + j] -= 2 * dq * u[j];
    }
  }
  const xHH = backSub(R, qty, n);

  const diagVal = ATA[0][0];
  const ataOffDiagRatio =
    diagVal === 1 ? '1.0000000000000000 (=== 1!)' : diagVal.toExponential(4);

  return {
    cgsOrthoErr: orthoError(Qc, n),
    mgsOrthoErr: orthoError(Qm, n),
    hhOrthoErr: orthoError(Qh, n),
    xNE,
    neSingular,
    errNE: neSingular ? Number.POSITIVE_INFINITY : relErr(xNE, X_TRUE),
    xCGS,
    errCGS: relErr(xCGS, X_TRUE),
    xMGS,
    errMGS: relErr(xMGS, X_TRUE),
    xHH,
    errHH: relErr(xHH, X_TRUE),
    ataOffDiagRatio,
  };
}

function fmtSci(v: number): string {
  if (!Number.isFinite(v)) return 'SINGULAR (NaN)';
  if (v === 0) return '0.00e+0';
  return v.toExponential(2);
}

function fmtVec(v: number[]): string {
  if (v.some((x) => !Number.isFinite(x))) return '[NaN, NaN, NaN]ᵀ';
  return `[${v.map((x) => Number(x.toPrecision(6))).join(', ')}]ᵀ`;
}

function logBarPct(err: number): number {
  if (!Number.isFinite(err)) return 100;
  const clamped = Math.max(1e-16, Math.min(1, err));
  // Map 10^-16 -> 8%, 10^0 -> 100%
  return Math.max(8, Math.min(100, ((Math.log10(clamped) + 16) / 16) * 92 + 8));
}

export function QrLeastSquaresLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('delta-1');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const metrics = useMemo(() => runFloat64Solvers(preset.delta), [preset.delta]);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.qr-lab-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showOrtho = step >= 1;
  const showNormalVsQr = step >= 2;
  const showVerdict = step >= 3;

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = PREDICTION_OPTIONS.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  const bannerClass = !showVerdict
    ? ''
    : preset.id === 'delta-1'
    ? 'lab-banner--ok'
    : preset.id === 'delta-1e4'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const svgW = 820;
  const svgH = 296;

  return (
    <CustomLab
      title="Interactive Lab: Gram–Schmidt Orthogonality & Normal-Equations vs. QR Conditioning"
      badge="Live IEEE-754 float64 · Predict–Observe–Explain (POE)"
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
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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

        {/* Step-0 POE Prediction Question Stem Directly ABOVE Predict: Buttons */}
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

        {/* Dual-Panel SVG: Left = Lauchli Matrix & Q Orthogonality Loss, Right = Solver Accuracy vs Conditioning */}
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
              κ₂(A) ≈ {preset.kappaLabel} · κ₂(AᵀA) ≈ {preset.kappaSqLabel} · exact x̂ = [1, 2, 3]ᵀ
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Live IEEE-754 double precision comparison of Classical Gram-Schmidt, Modified Gram-Schmidt, Normal Equations, and Householder QR for ${preset.title}`}
          >
            <rect
              x="8"
              y="8"
              width="804"
              height="280"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <line x1="362" y1="20" x2="362" y2="276" stroke="var(--border)" strokeWidth="1.2" />

            {/* LEFT PANEL: Lauchli Matrix A + Orthogonality Loss */}
            <text x="24" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
              4×3 Läuchli System &amp; Loss of Orthogonality
            </text>
            <text x="24" y="47" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              A = [1,1,1 ; δ,0,0 ; 0,δ,0 ; 0,0,δ] · δ = {preset.deltaLabel}
            </text>

            {/* 4x3 Matrix display */}
            {[
              ['1', '1', '1'],
              [preset.deltaLabel, '0', '0'],
              ['0', preset.deltaLabel, '0'],
              ['0', '0', preset.deltaLabel],
            ].map((row, rIdx) => (
              <g key={`lauchli-row-${rIdx}`}>
                {row.map((cell, cIdx) => {
                  const isDelta = rIdx > 0 && rIdx - 1 === cIdx;
                  return (
                    <g key={`lauchli-${rIdx}-${cIdx}`}>
                      <rect
                        x={24 + cIdx * 62}
                        y={58 + rIdx * 23}
                        width="56"
                        height="20"
                        rx="4"
                        fill={isDelta ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                        stroke={isDelta ? 'var(--accent-border)' : 'var(--border)'}
                      />
                      <text
                        x={52 + cIdx * 62}
                        y={71 + rIdx * 23}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={isDelta ? 'var(--accent)' : 'var(--text)'}
                      >
                        {cell}
                      </text>
                    </g>
                  );
                })}
              </g>
            ))}

            {/* Right-hand-side box */}
            <rect x="220" y="58" width="128" height="89" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="284" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
              Target Fit b
            </text>
            <text x="284" y="94" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              b = A·[1,2,3]ᵀ + 0.5·e
            </text>
            <text x="284" y="111" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              e = [−δ, 1, 1, 1]ᵀ
            </text>
            <text x="284" y="130" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              Aᵀe = 0 (exact x̂=[1,2,3]ᵀ)
            </text>

            {/* Orthogonality Error Bars (Step 2+) */}
            <text x="24" y="168" fontSize="10.2" fontWeight="700" fill="var(--text)">
              {showOrtho ? 'Measured ||QᵀQ − I||_max (log₁₀ scale, lower is better):' : 'Step 2 measures ||QᵀQ − I||_max across CGS, MGS, Householder'}
            </text>

            {[
              {
                label: 'CGS',
                err: metrics.cgsOrthoErr,
                y: 178,
                color: metrics.cgsOrthoErr > 1e-4 ? 'var(--danger)' : 'var(--accent)',
              },
              {
                label: 'MGS',
                err: metrics.mgsOrthoErr,
                y: 208,
                color: metrics.mgsOrthoErr > 1e-6 ? 'var(--warn)' : 'var(--teal)',
              },
              {
                label: 'Householder',
                err: metrics.hhOrthoErr,
                y: 238,
                color: 'var(--ok)',
              },
            ].map((row) => {
              const barMaxW = 164;
              const pct = showOrtho ? logBarPct(row.err) : 12;
              return (
                <g key={row.label} className="qr-lab-anim">
                  <text x="24" y={row.y + 15} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {row.label}
                  </text>
                  <rect x="104" y={row.y + 3} width={barMaxW} height="16" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <rect
                    x="104"
                    y={row.y + 3}
                    width={(barMaxW * pct) / 100}
                    height="16"
                    rx="4"
                    fill={showOrtho ? row.color : 'var(--border-strong)'}
                    opacity={showOrtho ? 0.85 : 0.4}
                  />
                  <text
                    x="276"
                    y={row.y + 15}
                    fontSize="9.6"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={showOrtho ? row.color : 'var(--text-muted)'}
                  >
                    {showOrtho ? fmtSci(row.err) : 'pending'}
                  </text>
                </g>
              );
            })}

            {/* RIGHT PANEL: Normal Equations A^T A vs QR Solution Error */}
            <text x="380" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Least Squares Solver Conditioning (Float64)
            </text>
            <text x="380" y="47" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {showNormalVsQr
                ? `Normal Eq. diagonal (AᵀA)ᵢᵢ = 1 + δ² = ${metrics.ataOffDiagRatio}`
                : 'Advance to Step 3 to inspect AᵀA vs. Householder R'}
            </text>

            {/* A^T A vs R Comparison Box */}
            <g className="qr-lab-anim">
              <rect
                x="380"
                y="58"
                width="202"
                height="72"
                rx="8"
                fill={
                  !showNormalVsQr
                    ? 'var(--bg-subtle)'
                    : metrics.neSingular
                    ? 'var(--danger-soft)'
                    : metrics.errNE > 1e-5
                    ? 'var(--warn-soft)'
                    : 'var(--ok-soft)'
                }
                stroke={
                  !showNormalVsQr
                    ? 'var(--border-strong)'
                    : metrics.neSingular
                    ? 'var(--danger)'
                    : metrics.errNE > 1e-5
                    ? 'var(--warn)'
                    : 'var(--ok)'
                }
                strokeWidth="1.5"
              />
              <text x="392" y="76" fontSize="10.2" fontWeight="700" fill="var(--text)">
                Normal Eq. (AᵀA)
              </text>
              <text x="392" y="94" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showNormalVsQr
                  ? `diag = ${metrics.ataOffDiagRatio.split(' ')[0]}`
                  : 'Squares κ(A) → κ(A)²'}
              </text>
              <text
                x="392"
                y="114"
                fontSize="9.4"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={
                  !showNormalVsQr
                    ? 'var(--text-muted)'
                    : metrics.neSingular
                    ? 'var(--danger)'
                    : metrics.errNE > 1e-5
                    ? 'var(--warn)'
                    : 'var(--ok)'
                }
              >
                {showNormalVsQr
                  ? metrics.neSingular
                    ? 'SINGULAR: 1 + δ² === 1!'
                    : `rel err: ${fmtSci(metrics.errNE)}`
                  : 'Step 3 reveals digits lost'}
              </text>
            </g>

            <g className="qr-lab-anim">
              <rect
                x="594"
                y="58"
                width="202"
                height="72"
                rx="8"
                fill={showNormalVsQr ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={showNormalVsQr ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth="1.5"
              />
              <text x="606" y="76" fontSize="10.2" fontWeight="700" fill={showNormalVsQr ? 'var(--ok)' : 'var(--text)'}>
                Householder QR (R)
              </text>
              <text x="606" y="94" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showNormalVsQr ? `keeps δ = ${preset.deltaLabel} unsquared` : 'Applies Hₙ…H₁ directly to b'}
              </text>
              <text x="606" y="114" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                {showNormalVsQr ? `rel err: ${fmtSci(metrics.errHH)}` : 'Avoids forming AᵀA'}
              </text>
            </g>

            {/* Recovered Solution Table (Step 4 / Step 3 preview) */}
            <rect x="380" y="142" width="416" height="134" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="394" y="160" fontSize="10.2" fontWeight="700" fill="var(--text)">
              {showVerdict
                ? 'Recovered Least Squares x̂ vs. Exact [1, 2, 3]ᵀ:'
                : 'Step 4 audits recovered x̂ across all 4 solvers'}
            </text>

            {[
              {
                name: 'Normal Eq (AᵀA)',
                vec: fmtVec(metrics.xNE),
                err: fmtSci(metrics.errNE),
                y: 182,
                tone: metrics.neSingular || metrics.errNE > 1e-4 ? 'var(--danger)' : metrics.errNE > 1e-10 ? 'var(--warn)' : 'var(--ok)',
              },
              {
                name: 'CGS (Qᵀb)',
                vec: fmtVec(metrics.xCGS),
                err: fmtSci(metrics.errCGS),
                y: 205,
                tone: metrics.errCGS > 1e-4 ? 'var(--danger)' : metrics.errCGS > 1e-10 ? 'var(--warn)' : 'var(--ok)',
              },
              {
                name: 'MGS (naive Qᵀb)',
                vec: fmtVec(metrics.xMGS),
                err: fmtSci(metrics.errMGS),
                y: 228,
                tone: metrics.errMGS > 1e-4 ? 'var(--danger)' : metrics.errMGS > 1e-10 ? 'var(--warn)' : 'var(--ok)',
              },
              {
                name: 'Householder QR',
                vec: fmtVec(metrics.xHH),
                err: fmtSci(metrics.errHH),
                y: 251,
                tone: 'var(--ok)',
              },
            ].map((row) => (
              <g key={row.name} className="qr-lab-anim">
                <text x="394" y={row.y} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {row.name}
                </text>
                <text x="514" y={row.y} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showVerdict ? row.vec : 'pending Step 4'}
                </text>
                <text
                  x="784"
                  y={row.y}
                  textAnchor="end"
                  fontSize="9.3"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={showVerdict ? row.tone : 'var(--text-muted)'}
                >
                  {showVerdict ? row.err : '—'}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Step Explanation & POE Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.id === 'delta-1' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.id !== 'delta-1' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.id === 'delta-1e4' ? 'var(--warn)' : 'var(--danger)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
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
                      : `Predicted "${PREDICTION_OPTIONS.find((o) => o.id === prediction)?.label}" vs. "${truthLabel}"`}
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
