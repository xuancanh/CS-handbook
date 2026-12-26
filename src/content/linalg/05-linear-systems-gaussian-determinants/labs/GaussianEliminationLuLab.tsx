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

type PresetId = 'lu-3x3' | 'no-pivot-blowup' | 'pa-lu-rescue' | 'singular-area-zero';
type PredictionChoice = 'a' | 'b' | 'c' | 'd';

interface PredictionOption {
  id: PredictionChoice;
  label: string;
}

interface EliminationPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  n: 2 | 3;
  pivotingEnabled: boolean;
  isSingular: boolean;
  isBlowup: boolean;
  // Raw display strings for matrices so 1e-16 and IEEE-754 rounding stay crisp
  initialA: string[][];
  initialB: string[];
  afterSwapA: string[][];
  afterSwapB: string[];
  swapNote: string;
  uMatrix: string[][];
  lMatrix: string[][];
  yVec: string[];
  xComputed: string[];
  xTrue: string[];
  pivotsLabel: string;
  multipliersLabel: string;
  detFormula: string;
  detValue: string;
  areaValue: number;
  // For 2x2 geometric parallelogram visualization (null for 3x3)
  geom2d: {
    c1: [number, number];
    c2: [number, number];
    scaleX: number;
    scaleY: number;
  } | null;
  questionStem: string;
  options: PredictionOption[];
  truth: PredictionChoice;
  verdictSummary: string;
  stepSummaries: [string, string, string, string];
}

const PRESETS: Record<PresetId, EliminationPreset> = {
  'lu-3x3': {
    id: 'lu-3x3',
    title: 'Exact 3×3 Forward Elimination & LU Solve',
    shortLabel: '1. 3×3 Exact LU',
    n: 3,
    pivotingEnabled: false,
    isSingular: false,
    isBlowup: false,
    initialA: [
      ['1', '2', '1'],
      ['2', '5', '4'],
      ['-1', '0', '5'],
    ],
    initialB: ['4', '11', '4'],
    afterSwapA: [
      ['1', '2', '1'],
      ['2', '5', '4'],
      ['-1', '0', '5'],
    ],
    afterSwapB: ['4', '11', '4'],
    swapNote: 'No row swaps needed (s = 0)',
    uMatrix: [
      ['1', '2', '1'],
      ['0', '1', '2'],
      ['0', '0', '2'],
    ],
    lMatrix: [
      ['1', '0', '0'],
      ['2', '1', '0'],
      ['-1', '2', '1'],
    ],
    yVec: ['4', '3', '2'],
    xComputed: ['1', '1', '1'],
    xTrue: ['1', '1', '1'],
    pivotsLabel: 'Pivots U₁₁ = 1, U₂₂ = 1, U₃₃ = 2',
    multipliersLabel: 'Multipliers: ℓ₂₁ = 2, ℓ₃₁ = −1, ℓ₃₂ = 2',
    detFormula: 'det(A) = (−1)⁰ · (1 · 1 · 2) = +2',
    detValue: '+2',
    areaValue: 2,
    geom2d: null,
    questionStem:
      'Inspect the 3×3 system [A | b]. After eliminating col 1 (ℓ₂₁=2, ℓ₃₁=−1) and col 2 (ℓ₃₂=2), predict the 3rd pivot U₃₃, det(A), and solution x:',
    options: [
      { id: 'a', label: 'U₃₃ = 0, det(A) = 0, singular (no unique solution)' },
      { id: 'b', label: 'U₃₃ = 2, det(A) = 2, unique x = [1, 1, 1]ᵀ' },
      { id: 'c', label: 'U₃₃ = 4, det(A) = 4, unique x = [2, 0, 1]ᵀ' },
      { id: 'd', label: 'U₃₃ = −2, det(A) = −2, unique x = [1, −1, 1]ᵀ' },
    ],
    truth: 'b',
    verdictSummary: 'Exact PA = LU (P = I): y = [4, 3, 2]ᵀ via Ly = b, then x = [1, 1, 1]ᵀ via Ux = y.',
    stepSummaries: [
      'Start with A (3×3) and b = [4, 11, 4]ᵀ. Notice pivot 1 is A₁₁ = 1. Predict the final pivot U₃₃, det(A), and solution vector x before running elimination.',
      'Step 1 eliminates below col 1 (R₂ ← R₂ − 2R₁, R₃ ← R₃ + R₁) giving [0, 1, 2 | 3] and [0, 2, 6 | 8]; Step 2 applies R₃ ← R₃ − 2R₂, leaving pivot U₃₃ = 2.',
      'Storing multipliers directly yields unit lower-triangular L and upper-triangular U with A = LU. Because L has 1s on its diagonal, det(A) = 1 · 1 · 2 = +2!',
      'Forward substitution Ly = b gives y = [4, 3, 2]ᵀ, and backward substitution Ux = y solves 2x₃ = 2, x₂ + 2x₃ = 3, x₁ + 2x₂ + x₃ = 4 ⇒ x = [1, 1, 1]ᵀ (0 error).',
    ],
  },
  'no-pivot-blowup': {
    id: 'no-pivot-blowup',
    title: 'Naive LU Without Pivoting (ε = 10⁻¹⁶ IEEE 754 Blowup)',
    shortLabel: '2. No Pivoting (ε=10⁻¹⁶)',
    n: 2,
    pivotingEnabled: false,
    isSingular: false,
    isBlowup: true,
    initialA: [
      ['1e-16', '1'],
      ['1', '1'],
    ],
    initialB: ['1', '2'],
    afterSwapA: [
      ['1e-16', '1'],
      ['1', '1'],
    ],
    afterSwapB: ['1', '2'],
    swapNote: 'Pivoting OFF: stuck with tiny A₁₁ = 10⁻¹⁶!',
    uMatrix: [
      ['1e-16', '1'],
      ['0', '-1e16'],
    ],
    lMatrix: [
      ['1', '0'],
      ['1e16', '1'],
    ],
    yVec: ['1', '-1e16'],
    xComputed: ['0.0', '1.0'],
    xTrue: ['1.0', '1.0'],
    pivotsLabel: 'Tiny pivot 10⁻¹⁶ forces |ℓ₂₁| = 10¹⁶!',
    multipliersLabel: 'fl(1 − 10¹⁶) = −10¹⁶ (53-bit significand drops +1!)',
    detFormula: 'Exact det(A) = 10⁻¹⁶ − 1 ≈ −1 (computed: −1e16·1e-16 = −1)',
    detValue: '−1',
    areaValue: 1,
    geom2d: { c1: [0.0001, 1], c2: [1, 1], scaleX: 54, scaleY: 42 },
    questionStem:
      'In 64-bit IEEE 754 floating-point (machine epsilon ≈ 2.2×10⁻¹⁶), we eliminate without row swaps on A₁₁ = 10⁻¹⁶, b = [1, 2]ᵀ. Predict the computed x₁:',
    options: [
      { id: 'a', label: 'x₁ ≈ 1.0 (tiny pivot cancels cleanly in back-substitution)' },
      { id: 'b', label: 'Division by zero crash (NaN in U₂₂)' },
      { id: 'c', label: 'x₁ = 0.0 (100% error! fl(2 − 10¹⁶) rounds away the +2)' },
      { id: 'd', label: 'x₁ = 10¹⁶ (overflow in forward substitution)' },
    ],
    truth: 'c',
    verdictSummary: 'Catastrophic IEEE 754 swamping! Computed x = [0.0, 1.0]ᵀ vs. true x ≈ [1.0, 1.0]ᵀ (100% error on x₁).',
    stepSummaries: [
      'A₁₁ = 10⁻¹⁶ is nonzero, yet tiny relative to A₂₁ = 1. Geometrically the columns [0, 1]ᵀ and [1, 1]ᵀ form a sturdy unit-area parallelogram (|det| ≈ 1). Predict x₁ without pivoting!',
      'Multiplier ℓ₂₁ = 1 / 10⁻¹⁶ = 10¹⁶! Computing R₂ ← R₂ − 10¹⁶ R₁ forms 1 − 10¹⁶ and 2 − 10¹⁶. In 53-bit IEEE 754 FP64, +1 and +2 vanish below 1 ULP of 10¹⁶!',
      'L and U now hold huge 10¹⁶ entries, even though |det(A)| = 1. Notice the geometry is well-conditioned—only our unpivoted multiplier blew up!',
      'Back-substitution gets x₂ = (−10¹⁶)/(−10¹⁶) = 1.0, then x₁ = (1 − 1·1.0)/10⁻¹⁶ = 0.0! A 100% relative error from skipping one row swap.',
    ],
  },
  'pa-lu-rescue': {
    id: 'pa-lu-rescue',
    title: 'Partial Pivoting PA = LU Rescue (ε = 10⁻¹⁶)',
    shortLabel: '3. Partial Pivoting PA=LU',
    n: 2,
    pivotingEnabled: true,
    isSingular: false,
    isBlowup: false,
    initialA: [
      ['1e-16', '1'],
      ['1', '1'],
    ],
    initialB: ['1', '2'],
    afterSwapA: [
      ['1', '1'],
      ['1e-16', '1'],
    ],
    afterSwapB: ['2', '1'],
    swapNote: 'Swap R₁ ↔ R₂ (s = 1) because |A₂₁| = 1 > |A₁₁| = 10⁻¹⁶',
    uMatrix: [
      ['1', '1'],
      ['0', '1'],
    ],
    lMatrix: [
      ['1', '0'],
      ['1e-16', '1'],
    ],
    yVec: ['2', '1'],
    xComputed: ['1.0', '1.0'],
    xTrue: ['1.0', '1.0'],
    pivotsLabel: 'Pivots U₁₁ = 1, U₂₂ = 1 − 10⁻¹⁶ ≈ 1',
    multipliersLabel: 'Bounded multiplier |ℓ₂₁| = 10⁻¹⁶ ≤ 1 (zero swamping!)',
    detFormula: 'det(A) = (−1)¹ · (1 · (1 − 10⁻¹⁶)) ≈ −1 (Area = |det| ≈ 1)',
    detValue: '−1',
    areaValue: 1,
    geom2d: { c1: [0.0001, 1], c2: [1, 1], scaleX: 54, scaleY: 42 },
    questionStem:
      'Same ill-pivoted matrix (A₁₁ = 10⁻¹⁶), now solved WITH Partial Pivoting (PA = LU). Predict |ℓ₂₁|, det(A), and computed x₁:',
    options: [
      { id: 'a', label: '|ℓ₂₁| = 10⁻¹⁶ ≤ 1, det(A) ≈ −1 (from 1 row swap), x ≈ [1.0, 1.0]ᵀ' },
      { id: 'b', label: '|ℓ₂₁| = 10¹⁶, det(A) ≈ +1, x = [0.0, 1.0]ᵀ' },
      { id: 'c', label: '|ℓ₂₁| = 10⁻¹⁶, det(A) ≈ +1 (row swaps never change det), x = [1.0, 1.0]ᵀ' },
      { id: 'd', label: '|ℓ₂₁| = 1, det(A) = 0, singular after swap' },
    ],
    truth: 'a',
    verdictSummary: 'Partial Pivoting keeps |ℓ₂₁| = 10⁻¹⁶ ≤ 1: det(A) = (−1)¹·1 = −1, and x = [1.0, 1.0]ᵀ to full 16-digit accuracy!',
    stepSummaries: [
      'Same matrix A and RHS b = [1, 2]ᵀ, but now Partial Pivoting scans column 1 for the largest magnitude entry. Predict the multiplier bound, sign of det(A), and x₁.',
      'Row swap R₁ ↔ R₂ places 1 in the pivot slot (s = 1 swap) and permutes b to Pb = [2, 1]ᵀ. Now ℓ₂₁ = 10⁻¹⁶ / 1 = 10⁻¹⁶, strictly bounded by |ℓ| ≤ 1!',
      'U₂₂ = 1 − 10⁻¹⁶·1 ≈ 1.0 (full precision preserved!). The 1 row swap gives det(P) = −1, so det(A) = (−1)¹ · (1 · 1) = −1, matching the flipped orientation of the unit square.',
      'Forward solve Ly = Pb gives y = [2, 1]ᵀ; back-substitution Ux = y gives x₂ = 1.0 and x₁ = 2 − 1.0 = 1.0! Zero swamping, full IEEE 754 precision.',
    ],
  },
  'singular-area-zero': {
    id: 'singular-area-zero',
    title: '2D Determinant Area Collapse & Singular U₂₂ = 0',
    shortLabel: '4. Area Collapse (det=0)',
    n: 2,
    pivotingEnabled: true,
    isSingular: true,
    isBlowup: false,
    initialA: [
      ['2', '1'],
      ['4', '2'],
    ],
    initialB: ['3', '5'],
    afterSwapA: [
      ['4', '2'],
      ['2', '1'],
    ],
    afterSwapB: ['5', '3'],
    swapNote: 'Partial Pivoting swaps R₁ ↔ R₂ (|4| > |2|, s = 1)',
    uMatrix: [
      ['4', '2'],
      ['0', '0'],
    ],
    lMatrix: [
      ['1', '0'],
      ['0.5', '1'],
    ],
    yVec: ['5', '0.5'],
    xComputed: ['undef', 'undef'],
    xTrue: ['none', 'none'],
    pivotsLabel: 'Pivots: U₁₁ = 4, U₂₂ = 0 (Rank r = 1 < 2!)',
    multipliersLabel: 'ℓ₂₁ = 2 / 4 = 0.5 ⇒ R₂ − 0.5 R₁ leaves 0 = 0.5!',
    detFormula: 'det(A) = (−1)¹ · (4 · 0) = 0  ⇒  2D Area = 0 (Collinear!)',
    detValue: '0',
    areaValue: 0,
    geom2d: { c1: [2, 4], c2: [1, 2], scaleX: 28, scaleY: 16 },
    questionStem:
      'Matrix A has columns a₁ = [2, 4]ᵀ and a₂ = [1, 2]ᵀ with b = [3, 5]ᵀ. Predict the 2D parallelogram area |det(A)|, pivot U₂₂, and solvability:',
    options: [
      { id: 'a', label: 'Area = 4, U₂₂ = 2, unique solution x = [1, 1]ᵀ' },
      { id: 'b', label: 'Area = 0, U₂₂ = 0, infinitely many solutions (b is on the line)' },
      { id: 'c', label: 'Area = 8, U₂₂ = −2, unique solution after row swap' },
      { id: 'd', label: 'Area = 0, U₂₂ = 0, zero solutions (0 = 0.5 contradiction)' },
    ],
    truth: 'd',
    verdictSummary: 'Unit square squashes onto 1D line (Area = |det(A)| = 0); U₂₂ = 0 halts Ux = y with 0·x₂ = 0.5 (inconsistent)!',
    stepSummaries: [
      'Inspect columns a₁ = [2, 4]ᵀ and a₂ = [1, 2]ᵀ: notice a₁ = 2·a₂! Geometrically both vectors lie on the same line. Predict |det(A)|, U₂₂, and whether Ax = b can be solved.',
      'Partial Pivoting swaps R₁ ↔ R₂ (picking pivot 4), then eliminates with ℓ₂₁ = 0.5. Row 2 becomes [0, 0 | 0.5]—zero pivot U₂₂ = 0!',
      'det(A) = (−1)¹ · (4 · 0) = 0! In 2D, A maps the unit square (area 1) onto a zero-area 1D line segment Span{[1, 2]ᵀ}, proving A is singular and non-invertible.',
      'Forward solve gives y₂ = 0.5, so back-substitution faces 0 · x₂ = 0.5—impossible! Zero solutions because b = [3, 5]ᵀ lies off the 1D column line.',
    ],
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Pivot & Eliminate',
  '3. LU & Determinant',
  '4. Solve & Verdict',
] as const;

export function GaussianEliminationLuLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('lu-3x3');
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
        '.lu-anim-node',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showElim = step >= 1;
  const showLuDet = step >= 2;
  const showVerdict = step >= 3;

  const displayedMatrix = showElim ? preset.uMatrix : preset.initialA;
  const displayedRhs = showElim ? preset.yVec : preset.initialB;

  const bannerClass = !showVerdict
    ? ''
    : preset.isBlowup || preset.isSingular
    ? 'lab-banner--danger'
    : 'lab-banner--ok';

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = preset.options.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  // SVG dimensions
  const svgW = 820;
  const svgH = 286;

  // Matrix cell geometry inside Left Panel (x = 22..396, centerX = 209)
  const cellW = preset.n === 3 ? 60 : 80;
  const cellH = preset.n === 3 ? 34 : 38;
  const rowGap = preset.n === 3 ? 42 : 48;
  const totalGridW = (preset.n + 1) * cellW + 16;
  const gridStartX = 209 - totalGridW / 2;
  const gridStartY = preset.n === 3 ? 78 : 88;

  // 2D geometry transform coordinates inside Right Panel plot box (x=436..788, y=62..204)
  const geomOriginX = 528;
  const geomOriginY = 178;

  return (
    <CustomLab
      title="Interactive Lab: Gaussian Elimination, Partial Pivoting (PA = LU) & 2D Determinant Area"
      badge="Predict–Observe–Explain (POE)"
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

        {/* Dual-Panel SVG: Left = Augmented Matrix [A|b] -> [U|y], Right = 2D Determinant Area / LU Solve */}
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
              {preset.n}×{preset.n} · Partial Pivoting: {preset.pivotingEnabled ? 'ON (PA = LU)' : 'OFF (A = LU)'}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Gaussian elimination, LU factorization, and determinant transformation for ${preset.title}`}
          >
            <defs>
              <marker id="lu-lab-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lu-lab-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
              </marker>
              <marker id="lu-lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
            </defs>

            {/* Outer Container */}
            <rect
              x="8"
              y="8"
              width="804"
              height="270"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <line x1="410" y1="20" x2="410" y2="266" stroke="var(--border)" strokeWidth="1.2" />

            {/* LEFT PANEL */}
            <text x="24" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
              {showElim ? 'Upper Echelon [U | y] (After Elimination)' : 'Original Augmented System [A | b]'}
            </text>
            <text x="24" y="47" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {showElim ? preset.swapNote : 'Columns x₁..xₙ · Right-Hand Side (RHS) b'}
            </text>

            {/* Column Headers */}
            {Array.from({ length: preset.n + 1 }, (_, cIdx) => {
              const isRhs = cIdx === preset.n;
              const cx = gridStartX + cIdx * cellW + (isRhs ? 16 : 0) + cellW / 2;
              return (
                <text
                  key={`hdr-${cIdx}`}
                  x={cx}
                  y={gridStartY - 10}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={isRhs ? 'var(--accent)' : 'var(--text-muted)'}
                >
                  {isRhs ? (showElim ? 'y (Pb)' : 'b') : `x${cIdx + 1}`}
                </text>
              );
            })}

            {/* Matrix Grid */}
            {displayedMatrix.map((row, rIdx) => {
              const ry = gridStartY + rIdx * rowGap;
              const rhsStr = displayedRhs[rIdx];
              const isZeroRow = showElim && row.every((v) => v === '0');
              const isInconsistent = isZeroRow && rhsStr !== '0';

              return (
                <g key={`row-${rIdx}`} className="lu-anim-node">
                  {row.map((val, cIdx) => {
                    const cx = gridStartX + cIdx * cellW;
                    const isDiag = rIdx === cIdx;
                    const isZeroPivot = showElim && isDiag && val === '0';
                    const isTinyOrHuge = val.includes('e-') || val.includes('e16');
                    const isZeroBelow = showElim && rIdx > cIdx && val === '0';

                    const fill = isInconsistent || isZeroPivot
                      ? 'var(--danger-soft)'
                      : showElim && isDiag && preset.isBlowup
                      ? 'var(--warn-soft)'
                      : showElim && isDiag
                      ? 'var(--ok-soft)'
                      : 'var(--bg-subtle)';
                    const stroke = isInconsistent || isZeroPivot
                      ? 'var(--danger)'
                      : showElim && isDiag && preset.isBlowup
                      ? 'var(--warn)'
                      : showElim && isDiag
                      ? 'var(--ok)'
                      : 'var(--border-strong)';

                    return (
                      <g key={`cell-${rIdx}-${cIdx}`}>
                        <rect
                          x={cx + 3}
                          y={ry}
                          width={cellW - 6}
                          height={cellH}
                          rx="6"
                          fill={fill}
                          stroke={stroke}
                          strokeWidth={showElim && isDiag ? 1.7 : 1.1}
                        />
                        <text
                          x={cx + cellW / 2}
                          y={ry + cellH / 2 + 4}
                          textAnchor="middle"
                          fontSize={isTinyOrHuge ? '10.5' : '12'}
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill={
                            isZeroPivot
                              ? 'var(--danger)'
                              : showElim && isDiag && !preset.isBlowup
                              ? 'var(--ok)'
                              : showElim && isDiag && preset.isBlowup
                              ? 'var(--warn)'
                              : isZeroBelow
                              ? 'var(--text-faint)'
                              : 'var(--text)'
                          }
                        >
                          {val}
                        </text>
                      </g>
                    );
                  })}

                  {/* Augmented Divider */}
                  <line
                    x1={gridStartX + preset.n * cellW + 7}
                    y1={ry + 2}
                    x2={gridStartX + preset.n * cellW + 7}
                    y2={ry + cellH - 2}
                    stroke="var(--border-strong)"
                    strokeWidth="1.6"
                    strokeDasharray="3 2"
                  />

                  {/* RHS Cell */}
                  <rect
                    x={gridStartX + preset.n * cellW + 19}
                    y={ry}
                    width={cellW - 6}
                    height={cellH}
                    rx="6"
                    fill={isInconsistent ? 'var(--danger-soft)' : 'var(--accent-soft)'}
                    stroke={isInconsistent ? 'var(--danger)' : 'var(--accent-border)'}
                    strokeWidth={isInconsistent ? 1.8 : 1.2}
                  />
                  <text
                    x={gridStartX + preset.n * cellW + 16 + cellW / 2}
                    y={ry + cellH / 2 + 4}
                    textAnchor="middle"
                    fontSize={rhsStr.includes('e16') ? '10.5' : '12'}
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={isInconsistent ? 'var(--danger)' : 'var(--accent)'}
                  >
                    {rhsStr}
                  </text>
                </g>
              );
            })}

            {/* Left Footer Box */}
            <rect x="24" y="214" width="372" height="50" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="36" y="234" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {showElim ? preset.pivotsLabel : 'Elimination Rule: subtract ℓᵢⱼ = Aᵢⱼ / Aⱼⱼ times row j'}
            </text>
            <text x="36" y="252" fontSize="9.4" fontFamily="var(--font-mono)" fill={preset.isBlowup && showElim ? 'var(--danger)' : 'var(--text-secondary)'}>
              {showElim ? preset.multipliersLabel : 'Predict diagonal pivots Uᵢᵢ and multiplier size |ℓᵢⱼ|'}
            </text>

            {/* RIGHT PANEL */}
            <text x="426" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
              {preset.geom2d ? '2D Determinant Area & Column Map' : 'PA = LU Factors & Forward/Back Solve'}
            </text>
            <text x="426" y="47" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {preset.geom2d
                ? 'Unit square (Area = 1) mapped to parallelogram (Area = |det A|)'
                : 'Factor once in O(n³), solve any RHS b in O(n²)'}
            </text>

            {preset.geom2d ? (
              <g className="lu-anim-node">
                <rect x="426" y="62" width="372" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                {/* Axes */}
                <line x1="444" y1={geomOriginY} x2="778" y2={geomOriginY} stroke="var(--border-strong)" strokeWidth="1.1" />
                <line x1={geomOriginX} y1="70" x2={geomOriginX} y2="196" stroke="var(--border-strong)" strokeWidth="1.1" />

                {/* Unit Square [0,1]^2 */}
                <rect
                  x={geomOriginX}
                  y={geomOriginY - preset.geom2d.scaleY}
                  width={preset.geom2d.scaleX}
                  height={preset.geom2d.scaleY}
                  fill="none"
                  stroke="var(--text-muted)"
                  strokeWidth="1.3"
                  strokeDasharray="4 3"
                />
                <text
                  x={geomOriginX - 8}
                  y={geomOriginY - preset.geom2d.scaleY + 12}
                  textAnchor="end"
                  fontSize="8.8"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  Unit (1)
                </text>

                {/* Transformed Parallelogram (revealed from Step 1 onward) */}
                {(() => {
                  const { c1, c2, scaleX, scaleY } = preset.geom2d;
                  const p0x = geomOriginX;
                  const p0y = geomOriginY;
                  const p1x = geomOriginX + c1[0] * scaleX;
                  const p1y = geomOriginY - c1[1] * scaleY;
                  const p2x = geomOriginX + c2[0] * scaleX;
                  const p2y = geomOriginY - c2[1] * scaleY;
                  const p3x = geomOriginX + (c1[0] + c2[0]) * scaleX;
                  const p3y = geomOriginY - (c1[1] + c2[1]) * scaleY;

                  return (
                    <>
                      {showElim && !preset.isSingular && (
                        <polygon
                          points={`${p0x},${p0y} ${p1x},${p1y} ${p3x},${p3y} ${p2x},${p2y}`}
                          fill={showLuDet ? 'var(--ok-soft)' : 'var(--accent-soft)'}
                          stroke={showLuDet ? 'var(--ok)' : 'var(--accent)'}
                          strokeWidth="1.5"
                          opacity="0.88"
                        />
                      )}
                      {showElim && preset.isSingular && (
                        <line
                          x1={p0x}
                          y1={p0y}
                          x2={p3x}
                          y2={p3y}
                          stroke="var(--danger)"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      )}
                      {/* Column vectors */}
                      <line
                        x1={p0x}
                        y1={p0y}
                        x2={p1x}
                        y2={p1y}
                        stroke="var(--accent)"
                        strokeWidth="2.3"
                        markerEnd="url(#lu-lab-arr-acc)"
                      />
                      <text
                        x={p1x - 8}
                        y={p1y - 6}
                        textAnchor="end"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--accent)"
                      >
                        a₁
                      </text>
                      <line
                        x1={p0x}
                        y1={p0y}
                        x2={p2x}
                        y2={p2y}
                        stroke="var(--teal)"
                        strokeWidth="2.3"
                        markerEnd="url(#lu-lab-arr-teal)"
                      />
                      <text
                        x={p2x + 8}
                        y={p2y + 4}
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--teal)"
                      >
                        a₂
                      </text>
                    </>
                  );
                })()}

                {/* Area Pill (top-right inside plot, clear of vectors) */}
                <rect
                  x="644"
                  y="72"
                  width="142"
                  height="44"
                  rx="6"
                  fill={
                    !showLuDet
                      ? 'var(--bg-elevated)'
                      : preset.isSingular
                      ? 'var(--danger-soft)'
                      : 'var(--ok-soft)'
                  }
                  stroke={
                    !showLuDet
                      ? 'var(--border-strong)'
                      : preset.isSingular
                      ? 'var(--danger)'
                      : 'var(--ok)'
                  }
                />
                <text
                  x="715"
                  y="90"
                  textAnchor="middle"
                  fontSize="9.6"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={!showLuDet ? 'var(--text-muted)' : preset.isSingular ? 'var(--danger)' : 'var(--ok)'}
                >
                  {showLuDet ? `Area = |det A| = ${preset.areaValue}` : 'Predict |det(A)|'}
                </text>
                <text x="715" y="106" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showLuDet ? (preset.isSingular ? 'Collapsed to 1D line!' : `Signed det(A) = ${preset.detValue}`) : 'Steps 2–3 reveal map'}
                </text>
              </g>
            ) : (
              /* 3x3 LU & Solve View */
              <g className="lu-anim-node">
                <rect x="426" y="62" width="174" height="142" rx="8" fill="var(--bg-subtle)" stroke={showLuDet ? 'var(--accent)' : 'var(--border)'} strokeWidth={showLuDet ? 1.5 : 1.1} />
                <text x="438" y="81" fontSize="10.2" fontWeight="700" fill="var(--accent)">
                  Unit Lower L (Multipliers)
                </text>
                {preset.lMatrix.map((row, rIdx) => (
                  <text
                    key={`lrow-${rIdx}`}
                    x="513"
                    y={108 + rIdx * 24}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={showLuDet ? 'var(--text)' : 'var(--text-faint)'}
                  >
                    {showLuDet ? `[ ${row.join('   ')} ]` : '[ ?   ?   ? ]'}
                  </text>
                ))}
                <text x="513" y="192" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  det(L) = 1 · 1 · 1 = 1
                </text>

                <rect x="612" y="62" width="186" height="142" rx="8" fill="var(--bg-subtle)" stroke={showVerdict ? 'var(--ok)' : 'var(--border)'} strokeWidth={showVerdict ? 1.5 : 1.1} />
                <text x="624" y="81" fontSize="10.2" fontWeight="700" fill="var(--ok)">
                  Triangular Solves (2n²)
                </text>
                <text x="624" y="106" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  1. Forward Ly = b:
                </text>
                <text x="624" y="124" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--accent)' : 'var(--text-faint)'}>
                  {showVerdict ? `y = [${preset.yVec.join(', ')}]ᵀ` : 'y = [?, ?, ?]ᵀ'}
                </text>
                <text x="624" y="152" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  2. Back Ux = y:
                </text>
                <text x="624" y="170" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-faint)'}>
                  {showVerdict ? `x = [${preset.xComputed.join(', ')}]ᵀ` : 'x = [?, ?, ?]ᵀ'}
                </text>
                <text x="624" y="192" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  3D Vol = |det A| = 2
                </text>
              </g>
            )}

            {/* Right Footer Box */}
            <rect
              x="426"
              y="214"
              width="372"
              height="50"
              rx="7"
              fill={
                !showVerdict
                  ? 'var(--bg-subtle)'
                  : preset.isBlowup || preset.isSingular
                  ? 'var(--danger-soft)'
                  : 'var(--ok-soft)'
              }
              stroke={
                !showVerdict
                  ? 'var(--border)'
                  : preset.isBlowup || preset.isSingular
                  ? 'var(--danger-border)'
                  : 'var(--ok-border)'
              }
            />
            <text
              x="438"
              y="234"
              fontSize="9.6"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={!showVerdict ? 'var(--text)' : preset.isBlowup || preset.isSingular ? 'var(--danger)' : 'var(--ok)'}
            >
              {showLuDet ? preset.detFormula : 'Advance to Step 3 for det(A) = (−1)ˢ ∏ Uᵢᵢ'}
            </text>
            <text x="438" y="252" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {showVerdict
                ? preset.isSingular
                  ? 'Solve halted at 0·x₂ = 0.5 (No solution)'
                  : `Computed x = [${preset.xComputed.join(', ')}]ᵀ  vs.  True x = [${preset.xTrue.join(', ')}]ᵀ`
                : 'Advance to Step 4 to run Ly = Pb and Ux = y'}
            </text>
          </svg>
        </div>

        {/* Step Explanation & POE Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && !preset.isBlowup && !preset.isSingular && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && (preset.isBlowup || preset.isSingular) && (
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
                      : `Predicted "${preset.options.find((o) => o.id === prediction)?.label}" vs. "${truthLabel}"`}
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
