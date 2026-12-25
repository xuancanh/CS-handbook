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

type PresetId = 'spd-bowl' | 'indefinite-saddle' | 'defective-shear' | 'markov-perron';
type PredictionChoice =
  | 'spd-orthogonal'
  | 'indefinite-saddle'
  | 'defective-jordan'
  | 'markov-steady';

interface EigenPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  matrix: [[number, number], [number, number]];
  isSymmetric: boolean;
  isStochastic: boolean;
  trace: number;
  det: number;
  charPoly: string;
  eigenSummary: string;
  lambda1: number;
  lambda2: number;
  v1: [number, number]; // unit vector for display
  v2: [number, number] | null; // null if defective (geo mult 1 < alg mult 2)
  v1Label: string;
  v2Label: string;
  spectralFactorization: string;
  rayleighOrDynamics: string;
  // Precomputed trajectory points (normalized or probability vectors) for k = 0..4
  trajectory: [number, number][];
  trajectoryLabel: string;
  questionStem: string;
  truth: PredictionChoice;
  verdictSummary: string;
  stepSummaries: [string, string, string, string];
}

const INV_SQRT5 = 1 / Math.sqrt(5);
const INV_SQRT2 = 1 / Math.sqrt(2);

const PRESETS: Record<PresetId, EigenPreset> = {
  'spd-bowl': {
    id: 'spd-bowl',
    title: 'Symmetric Positive Definite (SPD) Hessian',
    shortLabel: '1. SPD Bowl (QΛQᵀ)',
    matrix: [
      [5, 2],
      [2, 2],
    ],
    isSymmetric: true,
    isStochastic: false,
    trace: 7,
    det: 6,
    charPoly: 'λ² − 7λ + 6 = (λ − 6)(λ − 1) = 0',
    eigenSummary: 'λ₁ = 6, λ₂ = 1 (both > 0; alg = geo = 1 each)',
    lambda1: 6,
    lambda2: 1,
    v1: [2 * INV_SQRT5, 1 * INV_SQRT5],
    v2: [-1 * INV_SQRT5, 2 * INV_SQRT5],
    v1Label: 'q₁ = (1/√5)[2, 1]ᵀ',
    v2Label: 'q₂ = (1/√5)[−1, 2]ᵀ',
    spectralFactorization: 'A = QΛQᵀ = 6 q₁q₁ᵀ + 1 q₂q₂ᵀ (q₁ ⊥ q₂)',
    rayleighOrDynamics: 'Rayleigh range: 1 ≤ xᵀAx / xᵀx ≤ 6  ·  Gradient Descent (GD) η < 2/6 = 0.333',
    trajectory: [
      [1.0, 0.0],
      [0.928, 0.371],
      [0.901, 0.434],
      [0.896, 0.445],
      [0.894, 0.447],
    ],
    trajectoryLabel: 'Power iteration Aᵏx⁽⁰⁾/‖·‖ → q₁ (ratio (1/6)ᵏ)',
    questionStem:
      'Symmetric 2×2 matrix A = [[5, 2], [2, 2]] has trace 7 and determinant 6. Predict its eigenvector geometry, definiteness, and quadratic energy xᵀAx:',
    truth: 'spd-orthogonal',
    verdictSummary: 'Diagonalizable via orthogonal QΛQᵀ with λ₁=6, λ₂=1 > 0 → Strictly Convex Positive Definite (PD) Bowl.',
    stepSummaries: [
      'Inspect symmetric matrix A = [[5, 2], [2, 2]]. Notice A = Aᵀ, tr(A) = 7, and det(A) = 6. Predict its eigenvalue signs, eigenvector orthogonality, and definiteness.',
      'Solving det(A − λI) = λ² − 7λ + 6 = 0 yields real eigenvalues λ₁ = 6 and λ₂ = 1. Because A = Aᵀ with distinct λ, eigenvectors q₁ ⊥ q₂ are strictly orthogonal!',
      'Mapping the unit circle S¹ (dashed) produces an axis-aligned ellipse stretched 6× along q₁ and 1× along q₂. Every Rayleigh Quotient R_A(x) lies inside [1, 6] > 0.',
      'Normalized power iteration from x⁽⁰⁾ = [1, 0]ᵀ snaps rapidly toward q₁ at rate (λ₂/λ₁)ᵏ = (1/6)ᵏ. All leading minors and eigenvalues are positive: A is Symmetric Positive Definite (SPD)!',
    ],
  },
  'indefinite-saddle': {
    id: 'indefinite-saddle',
    title: 'Symmetric Indefinite Saddle Hessian',
    shortLabel: '2. Indefinite Saddle',
    matrix: [
      [1, 2],
      [2, 1],
    ],
    isSymmetric: true,
    isStochastic: false,
    trace: 2,
    det: -3,
    charPoly: 'λ² − 2λ − 3 = (λ − 3)(λ + 1) = 0',
    eigenSummary: 'λ₁ = 3, λ₂ = −1 (mixed signs; alg = geo = 1 each)',
    lambda1: 3,
    lambda2: -1,
    v1: [1 * INV_SQRT2, 1 * INV_SQRT2],
    v2: [-1 * INV_SQRT2, 1 * INV_SQRT2],
    v1Label: 'q₁ = (1/√2)[1, 1]ᵀ',
    v2Label: 'q₂ = (1/√2)[−1, 1]ᵀ',
    spectralFactorization: 'A = QΛQᵀ = 3 q₁q₁ᵀ − 1 q₂q₂ᵀ (q₁ ⊥ q₂)',
    rayleighOrDynamics: 'Rayleigh range: −1 ≤ xᵀAx / xᵀx ≤ 3  ·  Saddle escape along q₂',
    trajectory: [
      [0.85, 0.53],
      [0.77, 0.64],
      [0.73, 0.68],
      [0.715, 0.699],
      [0.709, 0.705],
    ],
    trajectoryLabel: 'Power iteration Aᵏx⁽⁰⁾/‖·‖ → q₁ (|λ₂/λ₁| = 1/3)',
    questionStem:
      'Symmetric matrix A = [[1, 2], [2, 1]] has positive diagonal entries (1, 1) yet determinant −3. Predict its eigenvector geometry and definiteness:',
    truth: 'indefinite-saddle',
    verdictSummary: 'Orthogonal QΛQᵀ holds (A = Aᵀ), but λ₁ = 3 > 0 and λ₂ = −1 < 0 → Indefinite Saddle (not PSD!).',
    stepSummaries: [
      'Inspect A = [[1, 2], [2, 1]]. Both diagonal entries are +1, yet off-diagonal coupling 2 makes det(A) = 1 − 4 = −3 < 0. Predict its eigenstructure and definiteness.',
      'Solving λ² − 2λ − 3 = 0 gives λ₁ = +3 and λ₂ = −1. Symmetry A = Aᵀ still guarantees orthogonal eigenvectors q₁ ⊥ q₂ at ±45°.',
      'The unit circle flips orientation along q₂ (λ₂ = −1 < 0) while stretching 3× along q₁. Along q₂, quadratic energy is negative: q₂ᵀAq₂ = −1 < 0!',
      'Positive diagonal entries NEVER suffice for Positive Semidefinite (PSD)! Because λ₂ = −1 < 0, A is an indefinite saddle—gradient descent along q₂ escapes downward.',
    ],
  },
  'defective-shear': {
    id: 'defective-shear',
    title: 'Asymmetric Defective Shear (Jordan Block)',
    shortLabel: '3. Defective Shear',
    matrix: [
      [2, 1],
      [0, 2],
    ],
    isSymmetric: false,
    isStochastic: false,
    trace: 4,
    det: 4,
    charPoly: '(λ − 2)² = 0  (repeated root λ = 2)',
    eigenSummary: 'λ₁ = λ₂ = 2 (alg mult = 2, geo mult = 1 → DEFECTIVE)',
    lambda1: 2,
    lambda2: 2,
    v1: [1, 0],
    v2: null,
    v1Label: 'v₁ = [1, 0]ᵀ (only 1D eigenspace)',
    v2Label: 'Missing v₂ (rank(A − 2I) = 1)',
    spectralFactorization: 'Not diagonalizable (no SΛS⁻¹): Aᵏ = [[2ᵏ, k·2ᵏ⁻¹], [0, 2ᵏ]]',
    rayleighOrDynamics: 'Off-diagonal shear k·2ᵏ⁻¹ grows polynomially faster than 2ᵏ',
    trajectory: [
      [0.0, 1.0],
      [0.447, 0.894],
      [0.707, 0.707],
      [0.832, 0.555],
      [0.894, 0.447],
    ],
    trajectoryLabel: 'Aᵏ[0,1]ᵀ/‖·‖ = [k, 2]ᵀ/√(k²+4) slides slowly to v₁',
    questionStem:
      'Upper-triangular shear A = [[2, 1], [0, 2]] is asymmetric with repeated eigenvalue λ = 2 (algebraic multiplicity 2). Predict its geometric multiplicity and diagonalizability:',
    truth: 'defective-jordan',
    verdictSummary: 'Defective! Geometric multiplicity dim N(A − 2I) = 1 < 2, so no eigenbasis S exists and A ≠ SΛS⁻¹.',
    stepSummaries: [
      'Inspect asymmetric upper-triangular shear A = [[2, 1], [0, 2]]. Its diagonal reveals repeated eigenvalue λ = 2 (algebraic multiplicity 2). Predict whether A is diagonalizable.',
      'Check the nullspace of A − 2I = [[0, 1], [0, 0]]: rank is 1, so dim N(A − 2I) = 2 − 1 = 1! Only multiples of v₁ = [1, 0]ᵀ are eigenvectors.',
      'Instead of pure orthogonal scaling, A shears the unit circle horizontally into a tilted ellipse. Without two independent eigenvectors, A cannot be factored as SΛS⁻¹.',
      'Notice the Jordan dynamic: starting at x⁽⁰⁾ = [0, 1]ᵀ, Aᵏx⁽⁰⁾ = [k·2ᵏ⁻¹, 2ᵏ]ᵀ converges slowly (O(1/k)) toward [1, 0]ᵀ while amplifying the upper-right entry by k!',
    ],
  },
  'markov-perron': {
    id: 'markov-perron',
    title: 'Column-Stochastic Markov Chain (Perron–Frobenius)',
    shortLabel: '4. Markov Perron–Frobenius',
    matrix: [
      [0.8, 0.3],
      [0.2, 0.7],
    ],
    isSymmetric: false,
    isStochastic: true,
    trace: 1.5,
    det: 0.5,
    charPoly: 'λ² − 1.5λ + 0.5 = (λ − 1)(λ − 0.5) = 0',
    eigenSummary: 'λ₁ = 1 (steady state), λ₂ = 0.5 (gap 1 − |λ₂| = 0.5)',
    lambda1: 1,
    lambda2: 0.5,
    v1: [0.6, 0.4],
    v2: [INV_SQRT2, -INV_SQRT2],
    v1Label: 'π = [0.6, 0.4]ᵀ (λ₁ = 1)',
    v2Label: 'v₂ = [1, −1]ᵀ/√2 (λ₂ = 0.5)',
    spectralFactorization: 'P = SΛS⁻¹ (diagonalizable, but non-orthogonal: πᵀv₂ ≠ 0)',
    rayleighOrDynamics: 'x⁽ᵏ⁾ = π + 0.4(0.5)ᵏ[1, −1]ᵀ → [0.6, 0.4]ᵀ (rate 0.5ᵏ)',
    trajectory: [
      [1.0, 0.0],
      [0.8, 0.2],
      [0.7, 0.3],
      [0.65, 0.35],
      [0.625, 0.375],
    ],
    trajectoryLabel: 'Markov steps x⁽ᵏ⁾ = Pᵏ[1, 0]ᵀ slide along simplex x₁+x₂=1 → π',
    questionStem:
      'Column-stochastic transition matrix P = [[0.8, 0.3], [0.2, 0.7]] (columns sum to 1) acts on initial state x⁽⁰⁾ = [1, 0]ᵀ. Predict its eigenvalues, orthogonality, and steady state π:',
    truth: 'markov-steady',
    verdictSummary: 'Perron–Frobenius! λ₁ = 1 gives steady state π = [0.6, 0.4]ᵀ, λ₂ = 0.5 controls decay, and eigenvectors are NOT orthogonal (P ≠ Pᵀ).',
    stepSummaries: [
      'Inspect column-stochastic matrix P = [[0.8, 0.3], [0.2, 0.7]] where every entry is positive and columns sum to 1. Predict λ₁, λ₂, orthogonality, and steady state π.',
      'Solving λ² − 1.5λ + 0.5 = 0 yields λ₁ = 1 with strictly positive steady state π = [0.6, 0.4]ᵀ and λ₂ = 0.5 with zero-sum difference mode [1, −1]ᵀ. Since P ≠ Pᵀ, π ⊧̸ v₂!',
      'Applying P contracts every state along the probability simplex line x₁ + x₂ = 1 toward π by factor |λ₂| = 0.5 per step (the spectral gap 1 − |λ₂| = 0.5).',
      'Confirmed by Perron–Frobenius! From x⁽⁰⁾ = [1, 0]ᵀ, Pᵏx⁽⁰⁾ = [0.6, 0.4]ᵀ + 0.4(0.5)ᵏ[1, −1]ᵀ converges geometrically to [0.6, 0.4]ᵀ.',
    ],
  },
};

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'spd-orthogonal', label: 'Orthogonal QΛQᵀ, λ₁,λ₂ > 0 (SPD Bowl)' },
  { id: 'indefinite-saddle', label: 'Orthogonal QΛQᵀ, mixed signs λ₁>0>λ₂ (Saddle)' },
  { id: 'defective-jordan', label: 'Defective (geo mult 1 < 2), not diagonalizable' },
  { id: 'markov-steady', label: 'Non-orthogonal SΛS⁻¹, λ₁=1 steady state π = [0.6, 0.4]ᵀ' },
];

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Characteristic & Eigenpairs',
  '3. Linear Action & Modes',
  '4. Trajectory & Verdict',
] as const;

function buildEllipsePoints(
  m: [[number, number], [number, number]],
  cx: number,
  cy: number,
  scale: number
): string {
  const pts: string[] = [];
  const N = 64;
  for (let i = 0; i <= N; i++) {
    const theta = (2 * Math.PI * i) / N;
    const ux = Math.cos(theta);
    const uy = Math.sin(theta);
    const ax = m[0][0] * ux + m[0][1] * uy;
    const ay = m[1][0] * ux + m[1][1] * uy;
    const px = cx + ax * scale;
    const py = cy - ay * scale;
    pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return `${pts.join(' ')} Z`;
}

export function EigenSpectralDynamicsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('spd-bowl');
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
        '.eigen-anim-node',
        { opacity: 0.45, y: 4 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showEigenpairs = step >= 1;
  const showAction = step >= 2;
  const showTrajectory = step >= 3;

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = PREDICTION_OPTIONS.find((o) => o.id === preset.truth)?.label ?? preset.truth;
  const bannerClass = !showTrajectory
    ? ''
    : presetId === 'indefinite-saddle' || presetId === 'defective-shear'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  // Phase plane geometry inside right panel (x=356..804, y=14..286)
  const cx = 580;
  const cy = 152;
  const unitR = presetId === 'markov-perron' ? 76 : 44;
  // Scale transformed ellipse safely to stay inside box [366..794, 48..252]
  const maxEntry = Math.max(
    Math.abs(preset.lambda1),
    Math.abs(preset.lambda2),
    Math.hypot(preset.matrix[0][0], preset.matrix[1][0]),
    Math.hypot(preset.matrix[0][1], preset.matrix[1][1])
  );
  const actionScale = presetId === 'markov-perron' ? unitR : Math.min(unitR * 0.9, 86 / Math.max(1, maxEntry));
  const ellipsePath = buildEllipsePoints(preset.matrix, cx, cy, actionScale);

  const vecLen = presetId === 'markov-perron' ? 84 : 74;

  return (
    <CustomLab
      title="Interactive Lab: Eigenvalues, Spectral Orthogonality, Positive Semidefinite (PSD) Hessians & Markov Steady States"
      badge="Spectral Dynamics · Predict–Observe–Explain (POE)"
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
        {/* Preset Selector & Step Pills */}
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

        {/* Dual-Panel SVG: Left = Algebraic Eigen-Audit, Right = 2D Phase Plane / Geometry */}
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
              {preset.isSymmetric ? 'Symmetric (A = Aᵀ)' : preset.isStochastic ? 'Column-Stochastic (P ≠ Pᵀ)' : 'Asymmetric (A ≠ Aᵀ)'} · tr = {preset.trace} · det = {preset.det}
            </span>
          </div>

          <svg
            viewBox="0 0 820 302"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Spectral geometry and power dynamics for ${preset.title}`}
          >
            <defs>
              <marker id="eig-arr-v1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="eig-arr-v2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
              <marker id="eig-arr-x0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
            </defs>

            {/* Outer Shell */}
            <rect
              x="8"
              y="8"
              width="804"
              height="286"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <line x1="348" y1="20" x2="348" y2="282" stroke="var(--border)" strokeWidth="1.2" />

            {/* LEFT PANEL: Matrix + Characteristic Polynomial + Eigen-Audit */}
            <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
              1. Matrix &amp; Spectral Invariants
            </text>

            {/* 2x2 Matrix Display */}
            {preset.matrix.map((row, rIdx) =>
              row.map((val, cIdx) => {
                const bx = 34 + cIdx * 58;
                const by = 44 + rIdx * 40;
                return (
                  <g key={`m-${rIdx}-${cIdx}`}>
                    <rect
                      x={bx}
                      y={by}
                      width="52"
                      height="34"
                      rx="6"
                      fill={rIdx === cIdx ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                      stroke={rIdx === cIdx ? 'var(--accent-border)' : 'var(--border-strong)'}
                      strokeWidth="1.2"
                    />
                    <text
                      x={bx + 26}
                      y={by + 21}
                      textAnchor="middle"
                      fontSize="12.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={rIdx === cIdx ? 'var(--accent)' : 'var(--text)'}
                    >
                      {val}
                    </text>
                  </g>
                );
              })
            )}

            {/* Trace / Det / Symmetry Box */}
            <rect x="160" y="44" width="174" height="74" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="170" y="63" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              tr(A) = {preset.trace} (= λ₁ + λ₂)
            </text>
            <text x="170" y="81" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              det(A) = {preset.det} (= λ₁ · λ₂)
            </text>
            <text
              x="170"
              y="102"
              fontSize="9.3"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={preset.isSymmetric ? 'var(--ok)' : preset.isStochastic ? 'var(--teal)' : 'var(--warn)'}
            >
              {preset.isSymmetric
                ? 'A = Aᵀ ⇒ Spectral Theorem ✓'
                : preset.isStochastic
                ? 'P ≥ 0, 1ᵀP = 1ᵀ (Markov)'
                : 'A ≠ Aᵀ (Non-symmetric)'}
            </text>

            {/* Characteristic Polynomial & Eigenpairs Card */}
            <g className="eigen-anim-node">
              <rect
                x="24"
                y="130"
                width="310"
                height="74"
                rx="8"
                fill={showEigenpairs ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={showEigenpairs ? 'var(--ok-border)' : 'var(--border)'}
                strokeWidth="1.3"
              />
              <text x="34" y="148" fontSize="10" fontWeight="700" fill={showEigenpairs ? 'var(--ok)' : 'var(--text)'}>
                Characteristic Equation det(A − λI) = 0
              </text>
              <text x="34" y="166" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showEigenpairs ? preset.charPoly : 'Advance to Step 2 to factor det(A − λI) = 0'}
              </text>
              <text x="34" y="182" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                {showEigenpairs ? preset.v1Label : 'v₁: pending...'}
              </text>
              <text
                x="34"
                y="196"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={preset.v2 ? 'var(--purple)' : 'var(--danger)'}
              >
                {showEigenpairs ? preset.v2Label : 'v₂: pending...'}
              </text>
            </g>

            {/* Factorization & Definiteness Card */}
            <g className="eigen-anim-node">
              <rect
                x="24"
                y="214"
                width="310"
                height="68"
                rx="8"
                fill={showAction ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                stroke={showAction ? 'var(--accent-border)' : 'var(--border)'}
                strokeWidth="1.3"
              />
              <text x="34" y="232" fontSize="10" fontWeight="700" fill={showAction ? 'var(--accent)' : 'var(--text)'}>
                Factorization &amp; Energy / Dynamics
              </text>
              <text x="34" y="250" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showAction ? preset.spectralFactorization : 'Advance to Step 3 for A = QΛQᵀ / SΛS⁻¹ check'}
              </text>
              <text x="34" y="268" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showAction ? preset.rayleighOrDynamics : 'Rayleigh Quotient & stability bounds appear here'}
              </text>
            </g>

            {/* RIGHT PANEL: 2D Phase Plane / Unit Circle & Eigenvectors */}
            <text x="364" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
              2. Geometric Action in ℝ² {presetId === 'markov-perron' ? '(Simplex x₁ + x₂ = 1)' : '(Unit Circle S¹ → A·S¹)'}
            </text>

            {/* Coordinate Axes */}
            <line x1="378" y1={cy} x2="788" y2={cy} stroke="var(--border-strong)" strokeWidth="1.1" />
            <line x1={cx} y1="44" x2={cx} y2="254" stroke="var(--border-strong)" strokeWidth="1.1" />
            <text x="792" y={cy + 4} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              x₁
            </text>
            <text x={cx + 6} y="52" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              x₂
            </text>

            {/* Reference Unit Circle or Markov Simplex */}
            {presetId === 'markov-perron' ? (
              <>
                <line
                  x1={cx}
                  y1={cy - unitR}
                  x2={cx + unitR}
                  y2={cy}
                  stroke="var(--teal)"
                  strokeWidth="2.2"
                  strokeDasharray="5 3"
                />
                <text x={cx + unitR + 6} y={cy + 14} fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">
                  (1, 0)
                </text>
                <text x={cx - 34} y={cy - unitR + 4} fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">
                  (0, 1)
                </text>
              </>
            ) : (
              <circle
                cx={cx}
                cy={cy}
                r={actionScale}
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
            )}

            {/* Step >= 2: Transformed Ellipse A(S^1) */}
            {showAction && presetId !== 'markov-perron' && (
              <path
                d={ellipsePath}
                fill="var(--accent-soft)"
                fillOpacity="0.45"
                stroke="var(--accent)"
                strokeWidth="2.2"
                className="eigen-anim-node"
              />
            )}

            {/* Step >= 1: Eigenvector Directions */}
            {showEigenpairs && (
              <g className="eigen-anim-node">
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + preset.v1[0] * vecLen}
                  y2={cy - preset.v1[1] * vecLen}
                  stroke="var(--ok)"
                  strokeWidth="2.6"
                  markerEnd="url(#eig-arr-v1)"
                />
                <text
                  x={cx + preset.v1[0] * (vecLen + 14)}
                  y={cy - preset.v1[1] * (vecLen + 12)}
                  fontSize="9.8"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--ok)"
                >
                  {presetId === 'markov-perron' ? `π (λ₁=1)` : `v₁ (λ₁=${preset.lambda1})`}
                </text>

                {preset.v2 && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={cx + preset.v2[0] * vecLen}
                      y2={cy - preset.v2[1] * vecLen}
                      stroke="var(--purple)"
                      strokeWidth="2.4"
                      markerEnd="url(#eig-arr-v2)"
                    />
                    <text
                      x={cx + preset.v2[0] * (vecLen + 14) - (preset.v2[0] < 0 ? 58 : 0)}
                      y={cy - preset.v2[1] * (vecLen + 12) + (preset.v2[1] < 0 ? 12 : 0)}
                      fontSize="9.8"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--purple)"
                    >
                      v₂ (λ₂={preset.lambda2})
                    </text>
                  </>
                )}
              </g>
            )}

            {/* Step >= 3: Power Iteration / Markov Trajectory */}
            {showTrajectory && (
              <g className="eigen-anim-node">
                {preset.trajectory.map((pt, idx) => {
                  const scale = presetId === 'markov-perron' ? unitR : 62;
                  const px = cx + pt[0] * scale;
                  const py = cy - pt[1] * scale;
                  return (
                    <g key={`traj-${idx}`}>
                      <circle
                        cx={px}
                        cy={py}
                        r={idx === 0 ? 4.8 : idx === preset.trajectory.length - 1 ? 5.2 : 3.8}
                        fill={idx === 0 ? 'var(--warn)' : idx === preset.trajectory.length - 1 ? 'var(--ok)' : 'var(--accent)'}
                        stroke="var(--bg-elevated)"
                        strokeWidth="1.2"
                      />
                      {(idx === 0 || idx === preset.trajectory.length - 1) && (
                        <text
                          x={px + 7}
                          y={py + (idx === 0 ? 12 : -7)}
                          fontSize="9"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill={idx === 0 ? 'var(--warn)' : 'var(--ok)'}
                        >
                          {idx === 0 ? 'x⁽⁰⁾' : `x⁽${idx}⁾`}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            )}

            {/* Bottom Trajectory Status Strip */}
            <rect x="364" y="258" width="434" height="24" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text
              x="581"
              y="274"
              textAnchor="middle"
              fontSize="9.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={showTrajectory ? 'var(--ok)' : 'var(--text-muted)'}
            >
              {showTrajectory ? preset.trajectoryLabel : 'Step 4 plots the discrete trajectory x⁽⁰⁾ → x⁽¹⁾ → … → x⁽⁴⁾'}
            </text>
          </svg>
        </div>

        {/* POE Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showTrajectory && (presetId === 'spd-bowl' || presetId === 'markov-perron') && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showTrajectory && (presetId === 'indefinite-saddle' || presetId === 'defective-shear') && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showTrajectory && (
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
