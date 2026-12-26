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

type PresetId = 'unique-3x2' | 'infinite-2x3' | 'overdet-3x2' | 'rankdef-3x3';
type PredictionChoice = 'unique' | 'infinite' | 'none-full-col' | 'none-rank-def';

interface MatrixPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  m: number;
  n: number;
  rank: number;
  A: number[][];
  b: number[];
  rrefA: number[][];
  rrefB: number[];
  pivotCols: number[]; // 0-indexed column indices
  freeCols: number[]; // 0-indexed column indices
  rowSpaceBasis: string[];
  nullSpaceBasis: string[];
  colSpaceBasis: string[];
  leftNullBasis: string[];
  leftNullCheckLabel: string;
  solutionSummary: string;
  questionStem: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
}

const PRESETS: Record<PresetId, MatrixPreset> = {
  'unique-3x2': {
    id: 'unique-3x2',
    title: 'Tall Full-Column-Rank System (3×2, r = 2)',
    shortLabel: '1. 3×2 Unique (r=2)',
    m: 3,
    n: 2,
    rank: 2,
    A: [
      [1, 0],
      [0, 1],
      [1, 1],
    ],
    b: [2, 3, 5],
    rrefA: [
      [1, 0],
      [0, 1],
      [0, 0],
    ],
    rrefB: [2, 3, 0],
    pivotCols: [0, 1],
    freeCols: [],
    rowSpaceBasis: ['[1, 0]ᵀ', '[0, 1]ᵀ'],
    nullSpaceBasis: ['{ 0 } (dim = 0)'],
    colSpaceBasis: ['[1, 0, 1]ᵀ', '[0, 1, 1]ᵀ'],
    leftNullBasis: ['[1, 1, -1]ᵀ'],
    leftNullCheckLabel: 'yᵀb = 1(2) + 1(3) - 1(5) = 0  ⇒  b ∈ C(A)',
    solutionSummary: 'Unique solution: x = [2, 3]ᵀ (zero free variables, 0 = 0 in row 3)',
    questionStem:
      'Matrix A is 3×2 with linearly independent columns and right-hand side b = [2, 3, 5]ᵀ. Predict the Nullspace dimension dim N(A) and the solution count for Ax = b:',
    truth: 'unique',
    stepSummaries: [
      'Inspect A (3×2) and b = [2, 3, 5]ᵀ. Notice row 3 of A is row 1 + row 2, and b₃ = 5 = 2 + 3. Predict the rank, dim N(A), and solution structure for Ax = b.',
      'Row reduction R₃ ← R₃ - R₁ - R₂ yields Row-Reduced Echelon Form (RREF) with 2 pivots (cols 1, 2) and 0 = 0 in row 3. Zero free columns!',
      'Rank–Nullity gives dim C(Aᵀ) = r = 2, dim N(A) = n - r = 0, dim C(A) = r = 2, and dim N(Aᵀ) = m - r = 1 (spanned by [1, 1, -1]ᵀ).',
      'Unique solution x = [2, 3]ᵀ! Orthogonality holds (yᵀb = 0 for y ∈ N(Aᵀ)), placing b inside the 2D Column Space C(A), while N(A) = {0} rules out multiple solutions.',
    ],
  },
  'infinite-2x3': {
    id: 'infinite-2x3',
    title: 'Wide Underdetermined System (2×3, r = 2)',
    shortLabel: '2. 2×3 Infinite (r=2)',
    m: 2,
    n: 3,
    rank: 2,
    A: [
      [1, 2, 1],
      [0, 1, 3],
    ],
    b: [5, 1],
    rrefA: [
      [1, 0, -5],
      [0, 1, 3],
    ],
    rrefB: [3, 1],
    pivotCols: [0, 1],
    freeCols: [2],
    rowSpaceBasis: ['[1, 0, -5]ᵀ', '[0, 1, 3]ᵀ'],
    nullSpaceBasis: ['[5, -3, 1]ᵀ'],
    colSpaceBasis: ['[1, 0]ᵀ', '[2, 1]ᵀ'],
    leftNullBasis: ['{ 0 } (dim = 0)'],
    leftNullCheckLabel: 'N(Aᵀ) = {0}  ⇒  C(A) = ℝ² (every b is solvable)',
    solutionSummary: 'Infinitely many: x = [3, 1, 0]ᵀ + c·[5, -3, 1]ᵀ (1D line in ℝ³)',
    questionStem:
      'Matrix A is 2×3 with full row rank (r = 2) and b = [5, 1]ᵀ. Predict dim N(A) and the solution structure of Ax = b:',
    truth: 'infinite',
    stepSummaries: [
      'Inspect wide matrix A (2×3) and b = [5, 1]ᵀ. Because n = 3 > m = 2, at most 2 columns can be pivots. Predict dim N(A) and whether Ax = b is solvable.',
      'R₁ ← R₁ - 2R₂ gives RREF: pivots in cols 1 & 2, and free column 3 ([-5, 3]ᵀ). Setting x₃ = 1 gives the special solution [5, -3, 1]ᵀ.',
      'Rank–Nullity checks out: domain ℝ³ splits into 2D Row Space C(Aᵀ) and 1D Nullspace N(A); codomain ℝ² equals C(A) with trivial Left Nullspace N(Aᵀ) = {0}.',
      'Infinitely many solutions! Particular solution xₚ = [3, 1, 0]ᵀ shifts along the 1D Nullspace line c·[5, -3, 1]ᵀ without changing Ax = b.',
    ],
  },
  'overdet-3x2': {
    id: 'overdet-3x2',
    title: 'Overdetermined Inconsistent System (3×2, r = 2)',
    shortLabel: '3. 3×2 Overdetermined',
    m: 3,
    n: 2,
    rank: 2,
    A: [
      [1, 0],
      [0, 1],
      [1, 1],
    ],
    b: [1, 2, 0],
    rrefA: [
      [1, 0],
      [0, 1],
      [0, 0],
    ],
    rrefB: [1, 2, -3],
    pivotCols: [0, 1],
    freeCols: [],
    rowSpaceBasis: ['[1, 0]ᵀ', '[0, 1]ᵀ'],
    nullSpaceBasis: ['{ 0 } (dim = 0)'],
    colSpaceBasis: ['[1, 0, 1]ᵀ', '[0, 1, 1]ᵀ'],
    leftNullBasis: ['[1, 1, -1]ᵀ'],
    leftNullCheckLabel: 'yᵀb = 1(1) + 1(2) - 1(0) = 3 ≠ 0  ⇒  b ∉ C(A)',
    solutionSummary: 'No exact solution: augmented row 3 reads 0 = -3 (requires Least Squares)',
    questionStem:
      'Same 3×2 full-column-rank matrix A, but now b = [1, 2, 0]ᵀ. Predict dim N(A) and the solution count for Ax = b:',
    truth: 'none-full-col',
    stepSummaries: [
      'Inspect A (3×2) with b = [1, 2, 0]ᵀ. Notice x₁ = 1, x₂ = 2 satisfies rows 1–2, yet row 3 demands x₁ + x₂ = 0! Predict the outcome.',
      'RREF of [A | b] reveals 2 pivots in A, zero free columns, and an inconsistent augmented row [0, 0 | -3] (contradiction 0 = -3).',
      'The Four Subspaces of A are identical to Preset 1 (dim N(A) = 0, dim N(Aᵀ) = 1), because A did not change—only b moved outside C(A)!',
      'No solution (overdetermined)! Left-nullspace vector y = [1, 1, -1]ᵀ proves yᵀb = 3 ≠ 0, certifying b ∉ C(A). Chapter 3 solves this via Least Squares projection.',
    ],
  },
  'rankdef-3x3': {
    id: 'rankdef-3x3',
    title: 'Singular Rank-Deficient System (3×3, r = 2)',
    shortLabel: '4. 3×3 Singular (r=2)',
    m: 3,
    n: 3,
    rank: 2,
    A: [
      [1, 2, 3],
      [2, 4, 6],
      [1, 1, 2],
    ],
    b: [1, 5, 2],
    rrefA: [
      [1, 0, 1],
      [0, 1, 1],
      [0, 0, 0],
    ],
    rrefB: [3, -1, 3],
    pivotCols: [0, 1],
    freeCols: [2],
    rowSpaceBasis: ['[1, 0, 1]ᵀ', '[0, 1, 1]ᵀ'],
    nullSpaceBasis: ['[-1, -1, 1]ᵀ'],
    colSpaceBasis: ['[1, 2, 1]ᵀ', '[2, 4, 1]ᵀ'],
    leftNullBasis: ['[-2, 1, 0]ᵀ'],
    leftNullCheckLabel: 'yᵀb = -2(1) + 1(5) + 0(2) = 3 ≠ 0  ⇒  b ∉ C(A)',
    solutionSummary: 'No solution: row 2 = 2·row 1 in A, but b₂ = 5 ≠ 2·b₁ = 2',
    questionStem:
      'Square 3×3 matrix A has Row 2 = 2 × Row 1 and Col 3 = Col 1 + Col 2, with b = [1, 5, 2]ᵀ. Predict dim N(A) and the solution structure of Ax = b:',
    truth: 'none-rank-def',
    stepSummaries: [
      'Inspect square 3×3 matrix A and b = [1, 5, 2]ᵀ. Row 2 of A doubles Row 1, yet b₂ = 5 ≠ 2·b₁. Predict dim N(A) and whether Ax = b has a solution.',
      'Gaussian elimination swaps R₂ ↔ R₃ and eliminates col 2, producing RREF with r = 2 pivots (cols 1, 2), 1 free col (col 3), and augmented contradiction 0 = 3.',
      'Both Nullspaces are non-trivial! Domain ℝ³ has dim C(Aᵀ) = 2, dim N(A) = 1 ([-1, -1, 1]ᵀ); Codomain ℝ³ has dim C(A) = 2, dim N(Aᵀ) = 1 ([-2, 1, 0]ᵀ).',
      'No solution (rank-deficient)! Even though dim N(A) = 1 (if consistent, there would be ∞ solutions), y = [-2, 1, 0]ᵀ ∈ N(Aᵀ) gives yᵀb = 3 ≠ 0, blocking solvability.',
    ],
  },
};

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'unique', label: 'Unique solution (dim N(A) = 0, b ∈ C(A))' },
  { id: 'infinite', label: 'Infinitely many (dim N(A) ≥ 1, b ∈ C(A))' },
  { id: 'none-full-col', label: 'No solution: overdetermined (dim N(A) = 0, b ∉ C(A))' },
  { id: 'none-rank-def', label: 'No solution: rank-deficient (dim N(A) ≥ 1, b ∉ C(A))' },
];

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. RREF & Pivots',
  '3. Four Subspaces',
  '4. Verdict & Witness',
] as const;

export function SubspaceRankNullityLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('unique-3x2');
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
        '.subspace-anim-node',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showRref = step >= 1;
  const showSubspaces = step >= 2;
  const showVerdict = step >= 3;

  const displayedA = showRref ? preset.rrefA : preset.A;
  const displayedB = showRref ? preset.rrefB : preset.b;
  const isConsistent = preset.truth === 'unique' || preset.truth === 'infinite';

  const bannerClass = !showVerdict
    ? ''
    : isConsistent
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = PREDICTION_OPTIONS.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  // SVG layout dimensions
  const svgW = 820;
  const svgH = 290;

  return (
    <CustomLab
      title="Interactive Lab: Row-Reduced Echelon Form (RREF), Four Fundamental Subspaces & Rank–Nullity"
      badge="Matrix Anatomy · Predict–Observe–Explain (POE)"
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

        {/* Dual-Panel SVG: Left = Augmented Matrix [A|b] -> RREF, Right = Four Fundamental Subspaces */}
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
              m = {preset.m} rows · n = {preset.n} cols · {showRref ? `rank r = ${preset.rank}` : 'predict rank r'}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Augmented matrix reduction and Four Fundamental Subspaces diagram for ${preset.title}`}
          >
            <defs>
              <marker id="sub-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="sub-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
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
            <line x1="340" y1="20" x2="340" y2="270" stroke="var(--border)" strokeWidth="1.2" />

            {/* LEFT PANEL: Augmented Matrix [A | b] or [R | d] */}
            <text x="24" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
              {showRref ? 'Row-Reduced Echelon Form [R | d]' : 'Original Augmented Matrix [A | b]'}
            </text>
            <text x="24" y="47" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {showRref
                ? `Pivots: ${preset.pivotCols.map((c) => `x${c + 1}`).join(', ')} · Free: ${
                    preset.freeCols.length > 0 ? preset.freeCols.map((c) => `x${c + 1}`).join(', ') : 'none'
                  }`
                : 'Columns x₁..xₙ · Right-hand side b'}
            </text>

            {/* Column Headers */}
            {Array.from({ length: preset.n + 1 }, (_, cIdx) => {
              const isRhs = cIdx === preset.n;
              const colW = 54;
              const totalColsW = (preset.n + 1) * colW + 18;
              const startX = 174 - totalColsW / 2;
              const cx = startX + cIdx * colW + (isRhs ? 18 : 0) + colW / 2;
              const isPivot = !isRhs && showRref && preset.pivotCols.includes(cIdx);
              const isFree = !isRhs && showRref && preset.freeCols.includes(cIdx);
              const hdrColor = isRhs
                ? 'var(--accent)'
                : isPivot
                ? 'var(--ok)'
                : isFree
                ? 'var(--purple)'
                : 'var(--text-muted)';
              const hdrLabel = isRhs ? 'b' : isPivot ? `x${cIdx + 1} ★` : isFree ? `x${cIdx + 1} (F)` : `x${cIdx + 1}`;
              return (
                <text
                  key={`hdr-${cIdx}`}
                  x={cx}
                  y="73"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={hdrColor}
                >
                  {hdrLabel}
                </text>
              );
            })}

            {/* Matrix Rows */}
            {displayedA.map((row, rIdx) => {
              const colW = 54;
              const totalColsW = (preset.n + 1) * colW + 18;
              const startX = 174 - totalColsW / 2;
              const rowY = 82 + rIdx * 42;
              const isZeroRowA = showRref && row.every((v) => v === 0);
              const rhsVal = displayedB[rIdx];
              const isContradiction = isZeroRowA && rhsVal !== 0;

              return (
                <g key={`mat-row-${rIdx}`} className="subspace-anim-node">
                  {row.map((val, cIdx) => {
                    const x = startX + cIdx * colW;
                    const isPivotCol = showRref && preset.pivotCols.includes(cIdx);
                    const isPivotEntry = isPivotCol && val === 1 && row.slice(0, cIdx).every((v) => v === 0);
                    const isFreeCol = showRref && preset.freeCols.includes(cIdx);
                    const cellFill = isContradiction
                      ? 'var(--danger-soft)'
                      : isPivotEntry
                      ? 'var(--ok-soft)'
                      : isFreeCol
                      ? 'var(--purple-soft)'
                      : 'var(--bg-subtle)';
                    const cellStroke = isContradiction
                      ? 'var(--danger)'
                      : isPivotEntry
                      ? 'var(--ok)'
                      : isFreeCol
                      ? 'var(--purple-border)'
                      : 'var(--border-strong)';

                    return (
                      <g key={`cell-${rIdx}-${cIdx}`}>
                        <rect
                          x={x + 3}
                          y={rowY}
                          width={colW - 6}
                          height="34"
                          rx="6"
                          fill={cellFill}
                          stroke={cellStroke}
                          strokeWidth={isPivotEntry || isContradiction ? 1.7 : 1.1}
                        />
                        <text
                          x={x + colW / 2}
                          y={rowY + 21}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill={isPivotEntry ? 'var(--ok)' : isContradiction ? 'var(--danger)' : 'var(--text)'}
                        >
                          {val}
                        </text>
                      </g>
                    );
                  })}

                  {/* Augmented divider */}
                  <line
                    x1={startX + preset.n * colW + 8}
                    y1={rowY + 2}
                    x2={startX + preset.n * colW + 8}
                    y2={rowY + 32}
                    stroke="var(--border-strong)"
                    strokeWidth="1.6"
                    strokeDasharray="3 2"
                  />

                  {/* RHS Cell */}
                  <rect
                    x={startX + preset.n * colW + 21}
                    y={rowY}
                    width={colW - 6}
                    height="34"
                    rx="6"
                    fill={isContradiction ? 'var(--danger-soft)' : 'var(--accent-soft)'}
                    stroke={isContradiction ? 'var(--danger)' : 'var(--accent-border)'}
                    strokeWidth={isContradiction ? 1.8 : 1.2}
                  />
                  <text
                    x={startX + preset.n * colW + 18 + colW / 2}
                    y={rowY + 21}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={isContradiction ? 'var(--danger)' : 'var(--accent)'}
                  >
                    {rhsVal}
                  </text>
                </g>
              );
            })}

            {/* Matrix Footer Legend */}
            <rect x="24" y="214" width="300" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="36" y="233" fontSize="10" fontWeight="700" fill="var(--text)">
              {showRref ? 'Rank–Nullity Dimension Audit:' : 'Dimension Equation:'}
            </text>
            <text x="36" y="250" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {showRref
                ? `rank(${preset.rank}) + nullity(${preset.n - preset.rank}) = n(${preset.n}) · m-r = ${
                    preset.m - preset.rank
                  }`
                : `rank(A) + dim N(A) = ${preset.n} · rank(A) ≤ min(${preset.m}, ${preset.n})`}
            </text>

            {/* RIGHT PANEL: Four Fundamental Subspaces Map */}
            <text x="358" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Four Fundamental Subspaces (Domain ℝ^{preset.n} → Codomain ℝ^{preset.m})
            </text>
            <text x="358" y="47" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {showSubspaces
                ? 'C(Aᵀ) ⊥ N(A) in ℝⁿ  ·  C(A) ⊥ N(Aᵀ) in ℝᵐ'
                : 'Advance to Step 3 to reveal all 4 subspace bases'}
            </text>

            {/* Domain: Row Space C(A^T) */}
            <g className="subspace-anim-node">
              <rect
                x="358"
                y="62"
                width="184"
                height="82"
                rx="8"
                fill={showSubspaces ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={showSubspaces ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth="1.5"
              />
              <text x="368" y="81" fontSize="10.2" fontWeight="700" fill={showSubspaces ? 'var(--ok)' : 'var(--text)'}>
                Row Space C(Aᵀ)
              </text>
              <text x="532" y="81" textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                {showSubspaces ? `dim=${preset.rank}` : 'dim=r'}
              </text>
              <text x="368" y="102" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showSubspaces ? preset.rowSpaceBasis[0] : 'basis: pivot rows of R'}
              </text>
              {showSubspaces && preset.rowSpaceBasis[1] && (
                <text x="368" y="118" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {preset.rowSpaceBasis[1]}
                </text>
              )}
              <text x="368" y="135" fontSize="9" fill="var(--text-muted)">
                Orthogonal to N(A) in ℝ^{preset.n}
              </text>
            </g>

            {/* Domain: Nullspace N(A) */}
            <g className="subspace-anim-node">
              <rect
                x="358"
                y="156"
                width="184"
                height="74"
                rx="8"
                fill={showSubspaces ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
                stroke={showSubspaces ? 'var(--purple)' : 'var(--border-strong)'}
                strokeWidth="1.5"
              />
              <text x="368" y="175" fontSize="10.2" fontWeight="700" fill={showSubspaces ? 'var(--purple)' : 'var(--text)'}>
                Nullspace N(A)
              </text>
              <text x="532" y="175" textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                {showSubspaces ? `dim=${preset.n - preset.rank}` : 'dim=n-r'}
              </text>
              <text x="368" y="196" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showSubspaces ? preset.nullSpaceBasis[0] : 'Ax = 0 (special solutions)'}
              </text>
              <text x="368" y="216" fontSize="9" fill="var(--text-muted)">
                {preset.n - preset.rank === 0 ? 'Trivial {0}: injective A' : 'Maps to 0 in ℝᵐ'}
              </text>
            </g>

            {/* Mapping Arrows */}
            <line
              x1="546"
              y1="103"
              x2="604"
              y2="103"
              stroke="var(--ok)"
              strokeWidth="2"
              markerEnd="url(#sub-arr-ok)"
            />
            <text x="576" y="93" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              A (1-to-1)
            </text>

            <line
              x1="546"
              y1="193"
              x2="604"
              y2="193"
              stroke="var(--text-muted)"
              strokeWidth="1.6"
              strokeDasharray="3 2"
              markerEnd="url(#sub-arr-muted)"
            />
            <text x="576" y="183" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Ax = 0
            </text>

            {/* Codomain: Column Space C(A) */}
            <g className="subspace-anim-node">
              <rect
                x="610"
                y="62"
                width="188"
                height="82"
                rx="8"
                fill={showSubspaces ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                stroke={showSubspaces ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth="1.5"
              />
              <text x="620" y="81" fontSize="10.2" fontWeight="700" fill={showSubspaces ? 'var(--accent)' : 'var(--text)'}>
                Column Space C(A)
              </text>
              <text x="788" y="81" textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showSubspaces ? `dim=${preset.rank}` : 'dim=r'}
              </text>
              <text x="620" y="102" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showSubspaces ? preset.colSpaceBasis[0] : 'basis: pivot cols of A'}
              </text>
              {showSubspaces && preset.colSpaceBasis[1] && (
                <text x="620" y="118" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {preset.colSpaceBasis[1]}
                </text>
              )}
              <text x="620" y="135" fontSize="9" fill="var(--text-muted)">
                All reachable Ax in ℝ^{preset.m}
              </text>
            </g>

            {/* Codomain: Left Nullspace N(A^T) */}
            <g className="subspace-anim-node">
              <rect
                x="610"
                y="156"
                width="188"
                height="74"
                rx="8"
                fill={showSubspaces ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                stroke={showSubspaces ? 'var(--warn)' : 'var(--border-strong)'}
                strokeWidth="1.5"
              />
              <text x="620" y="175" fontSize="10.2" fontWeight="700" fill={showSubspaces ? 'var(--warn)' : 'var(--text)'}>
                Left Null N(Aᵀ)
              </text>
              <text x="788" y="175" textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                {showSubspaces ? `dim=${preset.m - preset.rank}` : 'dim=m-r'}
              </text>
              <text x="620" y="196" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showSubspaces ? preset.leftNullBasis[0] : 'Aᵀy = 0 (obstructions)'}
              </text>
              <text x="620" y="216" fontSize="9" fill="var(--text-muted)">
                {preset.m - preset.rank === 0 ? 'Full row rank: surjective' : 'Tests b ∈ C(A) via yᵀb=0'}
              </text>
            </g>

            {/* Orthogonality Witness Bar */}
            <rect
              x="358"
              y="240"
              width="440"
              height="28"
              rx="6"
              fill={
                !showVerdict
                  ? 'var(--bg-subtle)'
                  : isConsistent
                  ? 'var(--ok-soft)'
                  : 'var(--danger-soft)'
              }
              stroke={
                !showVerdict
                  ? 'var(--border)'
                  : isConsistent
                  ? 'var(--ok-border)'
                  : 'var(--danger-border)'
              }
            />
            <text
              x="578"
              y="258"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={!showVerdict ? 'var(--text-muted)' : isConsistent ? 'var(--ok)' : 'var(--danger)'}
            >
              {showVerdict
                ? preset.leftNullCheckLabel
                : 'Step 4 checks Left-Nullspace solvability test yᵀb = 0'}
            </text>
          </svg>
        </div>

        {/* Step Explanation & POE Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && isConsistent && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !isConsistent && (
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
                  <strong>Verdict:</strong> {preset.solutionSummary}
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
