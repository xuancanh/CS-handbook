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
  | 'normal-rotation'
  | 'defective-jordan'
  | 'nonnormal-transient'
  | 'ssm-zoh-mamba';

type PredictionChoice =
  | 'unitary-circle'
  | 'defective-bump'
  | 'nonnormal-surge'
  | 'zoh-stable-euler-blowup';

interface ComplexPoint {
  re: number;
  im: number;
}

interface TrajectoryPoint {
  t: number;
  x: number;
  y: number;
  norm: number;
  altX?: number;
  altY?: number;
  altNorm?: number;
}

interface SchurPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  matrixLabel: string;
  eigenSummary: string;
  schurForm: string;
  jordanOrNormal: string;
  expFormula: string;
  pseudospectrumNote: string;
  eigenvalues: ComplexPoint[];
  pseudoRadius: number;
  pseudoBulgeRx: number;
  pseudoBulgeRy: number;
  isDiscrete: boolean;
  maxNorm: number;
  trajectory: TrajectoryPoint[];
  x0Label: string;
  questionStem: string;
  truth: PredictionChoice;
  verdictSummary: string;
  stepSummaries: [string, string, string, string];
}

function buildNormalRotationTrajectory(): TrajectoryPoint[] {
  const pts: TrajectoryPoint[] = [];
  for (let k = 0; k <= 12; k++) {
    const t = k * 0.4;
    const x = Math.cos(t);
    const y = Math.sin(t);
    pts.push({ t, x, y, norm: Math.hypot(x, y) });
  }
  return pts;
}

function buildDefectiveJordanTrajectory(): TrajectoryPoint[] {
  // A = [[-1, 4], [0, -1]], x(0) = [0, 1]^T -> x(t) = e^{-t} [4t, 1]^T
  const pts: TrajectoryPoint[] = [];
  for (let k = 0; k <= 12; k++) {
    const t = k * 0.35;
    const e = Math.exp(-t);
    const x = e * 4 * t;
    const y = e;
    pts.push({ t, x, y, norm: Math.hypot(x, y) });
  }
  return pts;
}

function buildNonNormalTrajectory(): TrajectoryPoint[] {
  // A = [[-0.2, 8], [0, -0.3]], x(0) = [0, 1]^T
  // x(t) = [80 * (e^{-0.2t} - e^{-0.3t}), e^{-0.3t}]^T
  const pts: TrajectoryPoint[] = [];
  for (let k = 0; k <= 12; k++) {
    const t = k * 1.2;
    const e1 = Math.exp(-0.2 * t);
    const e2 = Math.exp(-0.3 * t);
    const x = 80 * (e1 - e2);
    const y = e2;
    pts.push({ t, x, y, norm: Math.hypot(x, y) });
  }
  return pts;
}

function buildSsmZohaTrajectory(): TrajectoryPoint[] {
  // Continuous A = [[-0.5, -2], [2, -0.5]], Delta = 0.8, x_0 = [1, 0]^T
  // ZOH: A_bar = exp(0.8 A) = e^{-0.4} R(1.6)
  // Euler: I + 0.8 A = [[0.6, -1.6], [1.6, 0.6]] -> modulus sqrt(2.92) = 1.7088 > 1
  const pts: TrajectoryPoint[] = [];
  let zx = 1;
  let zy = 0;
  let ex = 1;
  let ey = 0;
  const decay = Math.exp(-0.4);
  const c = Math.cos(1.6);
  const s = Math.sin(1.6);

  for (let k = 0; k <= 5; k++) {
    pts.push({
      t: k,
      x: zx,
      y: zy,
      norm: Math.hypot(zx, zy),
      altX: ex,
      altY: ey,
      altNorm: Math.hypot(ex, ey),
    });
    const nextZx = decay * (c * zx - s * zy);
    const nextZy = decay * (s * zx + c * zy);
    zx = nextZx;
    zy = nextZy;

    const nextEx = 0.6 * ex - 1.6 * ey;
    const nextEy = 1.6 * ex + 0.6 * ey;
    ex = nextEx;
    ey = nextEy;
  }
  return pts;
}

const PRESETS: Record<PresetId, SchurPreset> = {
  'normal-rotation': {
    id: 'normal-rotation',
    title: '1. Skew-Symmetric Normal Rotation (A*A = AA*)',
    shortLabel: '1. Normal Rotation (e^{tA})',
    matrixLabel: 'A = [[0, −1], [1, 0]] ∈ ℝ²ˣ² (Aᵀ = −A)',
    eigenSummary: 'λ₁,₂ = ±i ∈ ℂ  (0 real eigenpairs; Re(λ) = 0)',
    schurForm: 'Over ℂ: U*AU = diag(i, −i) · Over ℝ: 2×2 Real Schur block',
    jordanOrNormal: 'Normal (A*A = AA* = I) ⇒ Unitary eigenbasis U*U = I, κ₂(U) = 1',
    expFormula: 'e^{At} = [[cos t, −sin t], [sin t, cos t]] (Unitary for all t!)',
    pseudospectrumNote: 'Λ_ε(A) = exact ε-disks around ±i (Kreiss constant K(A) = 1)',
    eigenvalues: [
      { re: 0, im: 1 },
      { re: 0, im: -1 },
    ],
    pseudoRadius: 10,
    pseudoBulgeRx: 10,
    pseudoBulgeRy: 10,
    isDiscrete: false,
    maxNorm: 1.0,
    trajectory: buildNormalRotationTrajectory(),
    x0Label: 'x(0) = [1, 0]ᵀ',
    questionStem:
      'Real 2×2 rotation generator A = [[0, −1], [1, 0]] has no real eigenvectors. Predict its complex spectrum, unitary stability, and trajectory norm ‖e^{At}x(0)‖₂:',
    truth: 'unitary-circle',
    verdictSummary:
      'Normal & skew-Hermitian: A = U diag(i, −i) U* over ℂ² makes e^{At} strictly unitary with ‖e^{At}‖₂ = 1 and zero transient growth.',
    stepSummaries: [
      'Inspect A = [[0, −1], [1, 0]]. Over ℝ², det(A − λI) = λ² + 1 = 0 has no real roots. Predict what happens over ℂ² and to ‖e^{At}x(0)‖₂.',
      'Over ℂ², λ = ±i with orthonormal eigenvectors u₁,₂ = (1/√2)[1, ∓i]ᵀ. Because A*A = AA* = I, A is Normal and Λ_ε(A) consists of tight ε-disks!',
      'In Real Schur form (dgees), A stays a 2×2 block; over ℂ, T = diag(i, −i). The exponential e^{At} = R(t) rotates x(0) around the unit circle.',
      'Verified: ‖x(t)‖₂ = 1.000 at every t ≥ 0. Normal matrices with Re(λ) ≤ 0 never exhibit transient norm amplification!',
    ],
  },
  'defective-jordan': {
    id: 'defective-jordan',
    title: '2. Defective Jordan Block (Non-Diagonalizable)',
    shortLabel: '2. Defective Jordan (t e^{-t})',
    matrixLabel: 'A = [[−1, 4], [0, −1]] ∈ ℝ²ˣ²',
    eigenSummary: 'λ₁ = λ₂ = −1 (alg mult 2, geo mult 1 → defective!)',
    schurForm: 'Already Real Schur: T = A (upper triangular, U = I)',
    jordanOrNormal: 'Non-diagonalizable: S⁻¹ does NOT exist; A = −I + N (N² = 0)',
    expFormula: 'e^{At} = e^{-t}(I + tN) = e^{-t}[[1, 4t], [0, 1]]',
    pseudospectrumNote: 'Λ_ε(A) bulges to radius √(4ε) ≫ ε (0.45 at ε=0.05!)',
    eigenvalues: [{ re: -1, im: 0 }],
    pseudoRadius: 24,
    pseudoBulgeRx: 26,
    pseudoBulgeRy: 26,
    isDiscrete: false,
    maxNorm: 1.523,
    trajectory: buildDefectiveJordanTrajectory(),
    x0Label: 'x(0) = [0, 1]ᵀ',
    questionStem:
      'Defective upper-triangular matrix A = [[−1, 4], [0, −1]] has all eigenvalues equal to −1 < 0. Predict its diagonalizability and transient norm ‖e^{At}x(0)‖₂:',
    truth: 'defective-bump',
    verdictSummary:
      'Not diagonalizable (geo mult 1 < 2): Schur form T = A stays valid and gives e^{At} = e^{-t}(I + tN), creating a 1.52× transient t·e^{-t} bump before decaying.',
    stepSummaries: [
      'Inspect A = [[−1, 4], [0, −1]]. Every eigenvalue is −1 < 0, yet off-diagonal 4 couples x₂ into x₁. Predict diagonalizability and ‖x(t)‖₂.',
      'Eigenvalue −1 has only 1 eigenvector [1, 0]ᵀ, so SΛS⁻¹ fails! Moreover, a tiny ε perturbation shifts eigenvalues by ±√(4ε), inflating Λ_ε(A).',
      'Schur form T = A splits into −I + N with nilpotent N² = 0. Truncating the Taylor series gives e^{At} = e^{-t}(I + 4t·e₁e₂ᵀ) cleanly.',
      'Starting at x(0) = [0, 1]ᵀ, the polynomial factor 4t drives ‖x(t)‖₂ up to 1.523 at t ≈ 0.93 before exponential e^{-t} finally wins!',
    ],
  },
  'nonnormal-transient': {
    id: 'nonnormal-transient',
    title: '3. Non-Normal Transient Surge (Parallel Eigenvectors)',
    shortLabel: '3. Non-Normal Surge (κ(S)≫1)',
    matrixLabel: 'A = [[−0.2, 8], [0, −0.3]] ∈ ℝ²ˣ²',
    eigenSummary: 'λ₁ = −0.2, λ₂ = −0.3 (distinct, both < 0!)',
    schurForm: 'Real Schur T = A (U = I, κ₂(U) = 1); eigenvectors ∠ = 0.72°',
    jordanOrNormal: 'Diagonalizable, BUT κ₂(S_norm) ≈ 160! Naive S e^{Λt} S⁻¹ cancels digits',
    expFormula: 'Parlett Schur: T₁₂(t) = 8(e^{-0.2t}−e^{-0.3t})/0.1 = 80(e^{-0.2t}−e^{-0.3t})',
    pseudospectrumNote: 'Λ_ε(A) spills across Re(λ) = 0 into the right half-plane!',
    eigenvalues: [
      { re: -0.2, im: 0 },
      { re: -0.3, im: 0 },
    ],
    pseudoRadius: 28,
    pseudoBulgeRx: 36,
    pseudoBulgeRy: 22,
    isDiscrete: false,
    maxNorm: 11.85,
    trajectory: buildNonNormalTrajectory(),
    x0Label: 'x(0) = [0, 1]ᵀ',
    questionStem:
      'Matrix A = [[−0.2, 8], [0, −0.3]] has distinct negative eigenvalues −0.2 and −0.3, so it IS diagonalizable. Predict ‖e^{At}x(0)‖₂ from x(0) = [0, 1]ᵀ:',
    truth: 'nonnormal-surge',
    verdictSummary:
      'Nearly parallel eigenvectors (κ₂(S) ≈ 160) cause an 11.85× transient amplitude surge and push Λ_ε(A) past Re(λ) = 0 despite all eigenvalues < 0!',
    stepSummaries: [
      'Inspect A = [[−0.2, 8], [0, −0.3]]. Eigenvalues −0.2 and −0.3 are distinct and strictly negative. Predict whether ‖x(t)‖₂ decays monotonically.',
      'Eigenvectors v₁ = [1, 0]ᵀ and v₂ ∝ [80, −1]ᵀ sit only 0.72° apart (κ₂(S) ≈ 160). Notice how Λ_ε(A) bulges right across the Re(λ) = 0 boundary!',
      'Using Schur form T = A with Parlett/Padé avoids subtracting huge nearly-collinear S modes, whereas naive S e^{Λt} S⁻¹ suffers catastrophic cancellation.',
      'Observed: ‖x(t)‖₂ surges from 1.0 to 11.85 at t ≈ 4.05 before decaying! In fluid flow and RNNs, this non-normal surge triggers instability.',
    ],
  },
  'ssm-zoh-mamba': {
    id: 'ssm-zoh-mamba',
    title: '4. S4 / Mamba Zero-Order Hold (ZOH) Discretization',
    shortLabel: '4. Mamba ZOH exp(ΔA)',
    matrixLabel: 'A = [[−0.5, −2], [2, −0.5]], step Δ = 0.8',
    eigenSummary: 'Continuous λ = −0.5 ± 2i; ZOH e^{Δλ} has |z| = e^{-0.4} ≈ 0.67 < 1',
    schurForm: 'ZOH: Ā = exp(ΔA) = e^{-0.4} R(1.6) · Euler: I + ΔA has |1 + Δλ| = 1.71',
    jordanOrNormal: 'Normal damped oscillator; step size Δ = 0.8 breaks Forward Euler!',
    expFormula: 'Ā = exp(0.8A) ≈ [[−0.02, −0.67], [0.67, −0.02]] (Padé / Scaling-Squaring)',
    pseudospectrumNote: 'ZOH maps left half-plane Re(λ) < 0 strictly inside unit disk |z| < 1!',
    eigenvalues: [
      { re: -0.02, im: 0.67 },
      { re: -0.02, im: -0.67 },
    ],
    pseudoRadius: 10,
    pseudoBulgeRx: 10,
    pseudoBulgeRy: 10,
    isDiscrete: true,
    maxNorm: 14.5,
    trajectory: buildSsmZohaTrajectory(),
    x0Label: 'h₀ = [1, 0]ᵀ (k = 0..5)',
    questionStem:
      'In Mamba/S4 State-Space Models, continuous A = [[−0.5, −2], [2, −0.5]] is discretized with Δ = 0.8. Compare Zero-Order Hold Ā = exp(ΔA) vs. Forward Euler I + ΔA:',
    truth: 'zoh-stable-euler-blowup',
    verdictSummary:
      'ZOH Ā = exp(ΔA) maps Re(λ) = −0.5 inside the unit disk (|z| = 0.67 < 1), staying stable; Forward Euler I + ΔA lands outside (|z| = 1.71 > 1) and blows up!',
    stepSummaries: [
      'Inspect continuous HiPPO-style oscillator A = [[−0.5, −2], [2, −0.5]] with large step Δ = 0.8. Predict discrete stability for Ā = exp(ΔA) vs. I + ΔA.',
      'In the discrete z-plane, stability requires |z| < 1 (inside the dashed unit circle). ZOH places e^{Δλ} at |z| = e^{-0.4} = 0.670; Euler places 1 + Δλ at |0.6 ± 1.6i| = 1.709!',
      'Scaling-and-Squaring Padé computes Ā = exp(ΔA) accurately regardless of Δ, preserving the continuous-time damping envelope e^{-0.5 t}.',
      'Over 5 sequence steps, ZOH contracts smoothly (‖h₅‖₂ = 0.135) while Forward Euler spirals outward (‖h₅‖₂ = 14.57)!',
    ],
  },
};

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'unitary-circle', label: 'No real eigvecs; Normal e^{At} stays unitary (‖x‖₂ = 1)' },
  { id: 'defective-bump', label: 'Not diagonalizable; Schur gives ~1.52× t·e^{-t} bump' },
  { id: 'nonnormal-surge', label: 'Diagonalizable, yet κ(S)≈160 causes ~11.9× transient surge' },
  { id: 'zoh-stable-euler-blowup', label: 'ZOH exp(ΔA) decays (|z|=0.67<1); Euler blows up (|z|=1.71)' },
];

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Spectrum & Pseudospectrum',
  '3. Schur / Padé Form',
  '4. Trajectory & Verdict',
] as const;

export function SchurMatrixExpLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('normal-rotation');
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
        '.schur-anim-node',
        { opacity: 0.45, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showSpectrum = step >= 1;
  const showSchur = step >= 2;
  const showTrajectory = step >= 3;

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = PREDICTION_OPTIONS.find((o) => o.id === preset.truth)?.label ?? preset.truth;
  const bannerClass = !showTrajectory
    ? ''
    : presetId === 'defective-jordan' || presetId === 'nonnormal-transient'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  // Left complex plane center (178, 146), scale = 38 px/unit for z-plane or 44 px/unit for lambda-plane
  const cxLam = 186;
  const cyLam = 148;
  const scaleLam = preset.isDiscrete ? 42 : 44;

  // Right state trajectory center
  const cxState = presetId === 'nonnormal-transient' ? 470 : 604;
  const cyState = presetId === 'nonnormal-transient' ? 210 : 150;
  const maxAbsX = Math.max(1.2, ...preset.trajectory.map((p) => Math.max(Math.abs(p.x), Math.abs(p.altX ?? 0))));
  const maxAbsY = Math.max(1.2, ...preset.trajectory.map((p) => Math.max(Math.abs(p.y), Math.abs(p.altY ?? 0))));
  const stateScale =
    presetId === 'nonnormal-transient'
      ? 24
      : Math.min(72 / maxAbsX, 72 / maxAbsY);

  const mainPath = preset.trajectory
    .map((p, idx) => {
      const px = cxState + p.x * stateScale;
      const py = cyState - p.y * stateScale;
      return `${idx === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
    })
    .join(' ');

  const eulerPath = preset.isDiscrete
    ? preset.trajectory
        .map((p, idx) => {
          const px = cxState + (p.altX ?? 0) * stateScale;
          const py = cyState - (p.altY ?? 0) * stateScale;
          return `${idx === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
        })
        .join(' ')
    : '';

  return (
    <CustomLab
      title="Interactive Lab: Complex Spectrum, Schur Form, ε-Pseudospectra & Matrix Exponential e^{At}"
      badge="Complex Schur & e^{At} · Predict–Observe–Explain (POE)"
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

        {/* POE Prediction Prompt */}
        <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.65rem 0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
              {preset.questionStem}
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.45rem' }}>
            {PREDICTION_OPTIONS.map((opt) => {
              const selected = prediction === opt.id;
              const isTruth = opt.id === preset.truth;
              let borderColor = selected ? 'var(--accent)' : 'var(--border)';
              let background = selected ? 'var(--accent-soft)' : 'var(--bg-subtle)';
              if (showTrajectory && isTruth) {
                borderColor = 'var(--ok)';
                background = 'var(--ok-soft)';
              } else if (showTrajectory && selected && !isTruth) {
                borderColor = 'var(--danger)';
                background = 'var(--danger-soft)';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPrediction(opt.id)}
                  style={{
                    textAlign: 'left',
                    padding: '0.42rem 0.6rem',
                    borderRadius: 7,
                    border: `1.5px solid ${borderColor}`,
                    background,
                    color: 'var(--text)',
                    fontSize: '0.76rem',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dual-Panel Visualization */}
        <div className="panel-box" style={{ padding: '0.5rem' }}>
          <svg
            viewBox="0 0 820 296"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label="Complex plane eigenvalues with epsilon pseudospectrum contour alongside 2D matrix exponential trajectory"
          >
            {/* Left Panel: Complex Plane & Pseudospectrum */}
            <rect x="10" y="10" width="380" height="276" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <text x="24" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
              {preset.isDiscrete ? 'A. Discrete z-Plane (Unit Circle |z|=1)' : 'A. Complex λ-Plane & Λ_ε(A)'}
            </text>
            <text x="24" y="46" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {preset.matrixLabel}
            </text>

            {/* Complex Plane Axes */}
            <line x1="26" y1={cyLam} x2="372" y2={cyLam} stroke="var(--border-strong)" strokeWidth="1.2" />
            <line x1={cxLam} y1="60" x2={cxLam} y2="236" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="348" y={cyLam - 6} fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Re
            </text>
            <text x={cxLam + 6} y="68" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Im
            </text>

            {preset.isDiscrete ? (
              <circle
                cx={cxLam}
                cy={cyLam}
                r={scaleLam}
                fill="var(--ok-soft)"
                fillOpacity="0.28"
                stroke="var(--ok)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            ) : (
              <>
                <rect
                  x="26"
                  y="60"
                  width={cxLam - 26}
                  height="176"
                  fill="var(--ok-soft)"
                  fillOpacity="0.24"
                />
                <line
                  x1={cxLam}
                  y1="60"
                  x2={cxLam}
                  y2="236"
                  stroke="var(--warn)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <text x="34" y="74" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Stable: Re(λ) &lt; 0
                </text>
              </>
            )}

            {/* Step >= 1: Eigenvalues & Pseudospectrum Bulge */}
            {showSpectrum && (
              <g className="schur-anim-node">
                {preset.eigenvalues.map((ev, idx) => {
                  const ex = cxLam + ev.re * scaleLam;
                  const ey = cyLam - ev.im * scaleLam;
                  return (
                    <g key={`ev-${idx}`}>
                      <ellipse
                        cx={ex}
                        cy={ey}
                        rx={preset.pseudoBulgeRx}
                        ry={preset.pseudoBulgeRy}
                        fill="var(--purple-soft)"
                        fillOpacity="0.55"
                        stroke="var(--purple)"
                        strokeWidth="1.3"
                        strokeDasharray="3 2"
                      />
                      <circle cx={ex} cy={ey} r="4.5" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth="1.3" />
                      <text
                        x={ex + 7}
                        y={ey - 6}
                        fontSize="8.4"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--accent)"
                      >
                        {ev.im === 0
                          ? `λ=${ev.re}`
                          : `λ=${ev.re}${ev.im > 0 ? `+${ev.im}` : ev.im}i`}
                      </text>
                    </g>
                  );
                })}
                {preset.isDiscrete && (
                  <g>
                    {/* Euler eigenvalues at 0.6 +/- 1.6i */}
                    <circle cx={cxLam + 0.6 * scaleLam} cy={cyLam - 1.6 * scaleLam} r="4.3" fill="var(--danger)" />
                    <circle cx={cxLam + 0.6 * scaleLam} cy={cyLam + 1.6 * scaleLam} r="4.3" fill="var(--danger)" />
                    <text
                      x={cxLam + 0.6 * scaleLam + 7}
                      y={cyLam - 1.6 * scaleLam + 3}
                      fontSize="8.1"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--danger)"
                    >
                      Euler |z|=1.71
                    </text>
                  </g>
                )}
              </g>
            )}

            {/* Info strip inside Left Panel */}
            <rect x="22" y="242" width="356" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="32" y="256" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill={showSpectrum ? 'var(--purple)' : 'var(--text-muted)'}>
              {showSpectrum ? preset.eigenSummary : 'Step 2 reveals complex eigenvalues & Λ_ε(A)'}
            </text>
            <text x="32" y="269" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {showSchur ? preset.schurForm : preset.pseudospectrumNote}
            </text>

            {/* Right Panel: State-Space Trajectory x(t) = e^{At} x(0) */}
            <rect x="404" y="10" width="406" height="276" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <text x="418" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
              B. State Trajectory x(t) = e^{'{At}'} x(0)
            </text>
            <text x="418" y="46" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {showSchur ? preset.expFormula : `Initial condition: ${preset.x0Label}`}
            </text>

            {/* State axes */}
            <line x1="420" y1={cyState} x2="794" y2={cyState} stroke="var(--border-strong)" strokeWidth="1.2" />
            <line x1={cxState} y1="60" x2={cxState} y2="236" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="774" y={cyState - 6} fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              x₁
            </text>
            <text x={cxState + 6} y="68" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              x₂
            </text>

            {/* Unit circle reference (radius 1) */}
            <circle
              cx={cxState}
              cy={cyState}
              r={stateScale}
              fill="none"
              stroke="var(--text-muted)"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />

            {/* Step >= 3: Trajectory path */}
            {showTrajectory && (
              <g className="schur-anim-node">
                {preset.isDiscrete && (
                  <path
                    d={eulerPath}
                    fill="none"
                    stroke="var(--danger)"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                )}
                <path d={mainPath} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
                {preset.trajectory.map((pt, idx) => {
                  const px = cxState + pt.x * stateScale;
                  const py = cyState - pt.y * stateScale;
                  const isStart = idx === 0;
                  const isEnd = idx === preset.trajectory.length - 1;
                  return (
                    <g key={`st-${idx}`}>
                      <circle
                        cx={px}
                        cy={py}
                        r={isStart ? 4.5 : isEnd ? 5 : 3.2}
                        fill={isStart ? 'var(--warn)' : isEnd ? 'var(--ok)' : 'var(--accent)'}
                        stroke="var(--bg-elevated)"
                        strokeWidth="1.1"
                      />
                      {isStart && (
                        <text
                          x={px + 6}
                          y={py + 12}
                          fontSize="8.3"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="var(--warn)"
                        >
                          x(0)
                        </text>
                      )}
                      {isEnd && (
                        <text
                          x={Math.min(735, px + 6)}
                          y={Math.max(72, py - 6)}
                          fontSize="8.3"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="var(--ok)"
                        >
                          ‖x‖={pt.norm.toFixed(2)}
                        </text>
                      )}
                    </g>
                  );
                })}
                {presetId === 'nonnormal-transient' && (
                  <text
                    x={cxState + 11.85 * stateScale - 74}
                    y={cyState - 26}
                    fontSize="8.3"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--danger)"
                  >
                    Peak ‖x‖=11.85!
                  </text>
                )}
              </g>
            )}

            {/* Bottom info strip in Right Panel */}
            <rect x="418" y="242" width="378" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="428" y="256" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill={showTrajectory ? 'var(--ok)' : 'var(--text-muted)'}>
              {showTrajectory
                ? `Peak ‖x(t)‖₂ = ${preset.maxNorm.toFixed(2)} · Final = ${preset.trajectory[preset.trajectory.length - 1].norm.toFixed(3)}`
                : 'Step 4 traces e^{At}x(0) and transient norm peak'}
            </text>
            <text x="428" y="269" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {preset.jordanOrNormal}
            </text>
          </svg>
        </div>

        {/* POE Summary Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showTrajectory && (presetId === 'normal-rotation' || presetId === 'ssm-zoh-mamba') && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showTrajectory && (presetId === 'defective-jordan' || presetId === 'nonnormal-transient') && (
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
