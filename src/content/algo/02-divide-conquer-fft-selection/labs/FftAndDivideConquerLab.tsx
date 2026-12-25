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

type LabMode = 'fft' | 'dc-selection';

type FftPresetId = 'bit-reverse-n8' | 'impulse-spectrum' | 'ntt-mod-17';
type FftPrediction = 'idx-6' | 'flat-ones' | 'poly-156' | 'spike-8';

type DcPresetId = 'karatsuba-1024' | 'bfprt-group5' | 'bfprt-group3' | 'introselect-depth';
type DcPrediction = '59049-mults' | 'at-most-70' | 'n-log-n' | 'two-log-n';

interface FftPreset {
  id: FftPresetId;
  shortLabel: string;
  title: string;
  domainLabel: string;
  nSize: 4 | 8;
  inputVec: string[];
  bitRevVec: string[];
  stage1Vec: string[];
  finalVec: string[];
  highlightIdx?: number;
  highlightTargetIdx?: number;
  questionStem: string;
  options: { id: FftPrediction; label: string }[];
  truth: FftPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

interface DcPreset {
  id: DcPresetId;
  shortLabel: string;
  title: string;
  formulaLabel: string;
  bars: {
    label: string;
    detail: string;
    pct: number;
    valueText: string;
    tone: 'ok' | 'warn' | 'danger' | 'accent';
  }[];
  edgePillTop: string;
  edgePillBottom: string;
  questionStem: string;
  options: { id: DcPrediction; label: string }[];
  truth: DcPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

const FFT_PRESETS: Record<FftPresetId, FftPreset> = {
  'bit-reverse-n8': {
    id: 'bit-reverse-n8',
    shortLabel: '1. Bit-Reversal (N = 8)',
    title: 'In-Place Cooley–Tukey Radix-2 Permutation for N = 8 Elements',
    domainLabel: 'Complex Roots ω₈ᵏ = e^(2πik/8)',
    nSize: 8,
    inputVec: ['x₀ (000)', 'x₁ (001)', 'x₂ (010)', 'x₃ (011)', 'x₄ (100)', 'x₅ (101)', 'x₆ (110)', 'x₇ (111)'],
    bitRevVec: ['x₀', 'x₄', 'x₂', 'x₆', 'x₁', 'x₅', 'x₃', 'x₇'],
    stage1Vec: ['x₀+x₄', 'x₀−x₄', 'x₂+x₆', 'x₂−x₆', 'x₁+x₅', 'x₁−x₅', 'x₃+x₇', 'x₃−x₇'],
    finalVec: ['X[0]', 'X[1]', 'X[2]', 'X[3]', 'X[4]', 'X[5]', 'X[6]', 'X[7]'],
    highlightIdx: 3,
    highlightTargetIdx: 6,
    questionStem:
      'Predict: Before Stage 1 butterflies run on N = 8 elements (3-bit indices), which slot index receives x₃ (binary 011₂) after bit-reversal permutation?',
    options: [
      { id: 'idx-6', label: 'Slot 6 (110₂)' },
      { id: 'flat-ones', label: 'Slot 1 (001₂)' },
      { id: 'spike-8', label: 'Slot 3 (011₂)' },
      { id: 'poly-156', label: 'Slot 5 (101₂)' },
    ],
    truth: 'idx-6',
    stepSummaries: [
      'Inspect the 8 input elements indexed 000₂ through 111₂ and lock in your prediction for x₃.',
      'Observe: Recursive even/odd splitting routes index 3 (011₂: odd at root, odd at level 2, even at leaf) to position reverse(011₂) = 110₂ = 6, pairing it beside x₁ (100₂→001₂) and x₇ (111₂).',
      'Explain: Pre-permuting pairs by bit-reversed index aligns every leaf pair adjacently (stride 1, then 2, then 4), turning recursive FFT into an in-place O(1)-extra-space loop.',
    ],
    verdict: 'rev₃(011₂) = 110₂ = slot 6; Stage 1 pairs [x₂, x₆] and [x₃, x₇] contiguously in memory',
  },
  'impulse-spectrum': {
    id: 'impulse-spectrum',
    shortLabel: '2. Unit Impulse FFT (N = 8)',
    title: 'Evaluating A(x) = 1 Across All 8th Roots of Unity',
    domainLabel: 'Complex DFT: A = [1, 0, 0, 0, 0, 0, 0, 0]',
    nSize: 8,
    inputVec: ['1', '0', '0', '0', '0', '0', '0', '0'],
    bitRevVec: ['1', '0', '0', '0', '0', '0', '0', '0'],
    stage1Vec: ['1', '1', '0', '0', '0', '0', '0', '0'],
    finalVec: ['1', '1', '1', '1', '1', '1', '1', '1'],
    questionStem:
      'Predict: For the unit impulse A(x) = 1 (vector [1, 0, 0, 0, 0, 0, 0, 0]), what does the 8-point Discrete Fourier Transform (DFT) output?',
    options: [
      { id: 'flat-ones', label: '[1, 1, 1, 1, 1, 1, 1, 1]' },
      { id: 'spike-8', label: '[8, 0, 0, 0, 0, 0, 0, 0]' },
      { id: 'idx-6', label: '[1, −1, 1, −1, 1, −1, 1, −1]' },
      { id: 'poly-156', label: '[0, 0, 0, 0, 0, 0, 0, 1]' },
    ],
    truth: 'flat-ones',
    stepSummaries: [
      'Inspect the impulse vector [1, 0, 0, 0, 0, 0, 0, 0] and predict the 8 output evaluations.',
      'Observe: Stage 1 spreads 1 into [1, 1]; Stage 2 spreads it across 4 slots [1, 1, 1, 1]; Stage 3 adds 0 across stride 4 to produce [1, 1, 1, 1, 1, 1, 1, 1].',
      'Explain: Evaluating A(x) = 1 at any ω₈ᵏ gives 1 regardless of k—a time-domain impulse contains equal energy at every frequency bin.',
    ],
    verdict: 'DFT([1, 0, ..., 0]) = [1, 1, 1, 1, 1, 1, 1, 1] (all-ones flat spectrum)',
  },
  'ntt-mod-17': {
    id: 'ntt-mod-17',
    shortLabel: '3. Exact NTT (mod 17, N = 4)',
    title: 'Exact Polynomial Multiply (1 + 2x)(1 + 3x) via Number Theoretic Transform',
    domainLabel: 'Finite Field Z₁₇ · ω = 4 (4⁴ ≡ 1 mod 17, 4⁻¹ ≡ 13)',
    nSize: 4,
    inputVec: ['A=[1,2,0,0]', 'B=[1,3,0,0]', 'rev(A)=[1,0,2,0]', 'rev(B)=[1,0,3,0]'],
    bitRevVec: ['1', '0', '2', '0'],
    stage1Vec: ['NTT(A)=[3,9,16,10]', 'NTT(B)=[4,13,15,6]', 'Prod=[12,15,2,9]', '× 4⁻¹ mod 17'],
    finalVec: ['1', '5', '6', '0'],
    questionStem:
      'Predict: After forward NTT(A) = [3, 9, 16, 10] and NTT(B) = [4, 13, 15, 6] mod 17, pointwise multiply, and Inverse NTT (scaled by 4⁻¹ ≡ 13 mod 17), what integer coefficients emerge?',
    options: [
      { id: 'poly-156', label: '[1, 5, 6, 0] (1 + 5x + 6x²)' },
      { id: 'flat-ones', label: '[1, 1, 1, 1] (unit wrap)' },
      { id: 'spike-8', label: '[12, 15, 2, 9] (unscaled)' },
      { id: 'idx-6', label: '[4, 3, 7, 0] (no 1/N scale)' },
    ],
    truth: 'poly-156',
    stepSummaries: [
      'Inspect A(x) = 1 + 2x and B(x) = 1 + 3x padded to N = 4 in Z₁₇ with primitive 4th root ω = 4.',
      'Observe: Pointwise products [3·4, 9·13, 16·15, 10·6] mod 17 = [12, 15, 2, 9]. Running Inverse NTT (ω⁻¹ = 13) yields raw [4, 3, 7, 0]; multiplying by N⁻¹ = 13 mod 17 gives [1, 5, 6, 0].',
      'Explain: Modular arithmetic in Z_p reproduces exact integer convolution (1 + 5x + 6x²) with ZERO floating-point rounding error—the engine behind Post-Quantum ML-KEM and big-integer libraries.',
    ],
    verdict: 'Inverse NTT([12, 15, 2, 9]) × 13 mod 17 = [1, 5, 6, 0] = 1 + 5x + 6x² (exact!)',
  },
};

const DC_PRESETS: Record<DcPresetId, DcPreset> = {
  'karatsuba-1024': {
    id: 'karatsuba-1024',
    shortLabel: '1. Karatsuba (n = 1024)',
    title: 'Leaf Base Multiplies: Schoolbook 4-Branch vs. Karatsuba 3-Branch (n = 1024 = 2¹⁰)',
    formulaLabel: 'T_K(n) = 3T(n/2) + Θ(n) vs. T_S(n) = 4T(n/2) + Θ(n)',
    bars: [
      {
        label: 'Schoolbook (4¹⁰ leaves)',
        detail: '4 recursive half-size products at each of 10 levels',
        pct: 100,
        valueText: '1,048,576 mults',
        tone: 'danger',
      },
      {
        label: 'Karatsuba (3¹⁰ leaves)',
        detail: '3 recursive products + linear add/sub combine',
        pct: 12,
        valueText: '59,049 mults',
        tone: 'ok',
      },
    ],
    edgePillTop: '4^10 = 1,048,576 leaf products',
    edgePillBottom: '3^10 = 59,049 leaf products (17.8× fewer)',
    questionStem:
      'Predict: Recursing down to 1-digit leaves for two n = 1024-digit integers (10 halving levels), how many leaf multiplications does Karatsuba execute compared to Schoolbook’s 1,048,576?',
    options: [
      { id: '59049-mults', label: '59,049 (3¹⁰)' },
      { id: 'at-most-70', label: '10,240 (10n)' },
      { id: 'n-log-n', label: '262,144 (4⁹)' },
      { id: 'two-log-n', label: '524,288 (n²/2)' },
    ],
    truth: '59049-mults',
    stepSummaries: [
      'Predict the exact leaf multiplication count 3^(log₂ 1024) for pure recursive Karatsuba.',
      'Observe: Each halving spawns 3 subproblems instead of 4. Over 10 levels, 3¹⁰ = 59,049 vs. 4¹⁰ = 1,048,576—a 17.8× reduction in scalar multiplications.',
      'Explain: At n ~ 1024 digits, asymptotic savings overcome extra additions; in practice, libraries like GMP switch to schoolbook below a crossover threshold n₀ (e.g., 16–32 limbs) where branch/add overhead dominates.',
    ],
    verdict: '3¹⁰ = 59,049 leaf multiplications vs. 4¹⁰ = 1,048,576 (17.8× savings at n = 1024)',
  },
  'bfprt-group5': {
    id: 'bfprt-group5',
    shortLabel: '2. BFPRT Group-5 (n = 100)',
    title: 'Blum–Floyd–Pratt–Rivest–Tarjan (BFPRT) Worst-Case Pivot Partition (n = 100)',
    formulaLabel: 'T(n) ≤ T(⌈n/5⌉) + T(7n/10 + 6) + Θ(n) = O(n)',
    bars: [
      {
        label: 'Guaranteed ≥ pivot p*',
        detail: 'Half of 20 groups × 3 elements = 10 × 3 = 30 elements',
        pct: 30,
        valueText: '≥ 30 elements',
        tone: 'ok',
      },
      {
        label: 'Max recursive partition',
        detail: 'Adversary places target on the larger side: 100 − 30',
        pct: 70,
        valueText: '≤ 70 elements',
        tone: 'accent',
      },
    ],
    edgePillTop: 'Median-of-Medians step: ⌈100/5⌉ = 20 items',
    edgePillBottom: '1/5 + 7/10 = 9/10 < 1 (geometric decay!)',
    questionStem:
      'Predict: For n = 100 distinct elements divided into 20 groups of 5, what is the maximum number of elements that can enter the single recursive partition step around the Median-of-Medians p*?',
    options: [
      { id: 'at-most-70', label: '≤ 70 elements (7n/10)' },
      { id: '59049-mults', label: '≤ 50 elements (n/2)' },
      { id: 'n-log-n', label: '≤ 80 elements (4n/5)' },
      { id: 'two-log-n', label: '≤ 99 elements (n − 1)' },
    ],
    truth: 'at-most-70',
    stepSummaries: [
      'Count how many groups of 5 have medians ≤ p* and ≥ p* before locking in your prediction.',
      'Observe: At least 10 of the 20 group medians are ≥ p* (and 10 are ≤ p*). Each such group contributes 3 elements on that side, guaranteeing ≥ 30 elements on BOTH sides of p*.',
      'Explain: Therefore at most 100 − 30 = 70 elements can survive into the partition recursion. Because 1/5 + 7/10 = 0.9 < 1, total work across all levels sums geometrically to O(n).',
    ],
    verdict: 'At least 30 elements lie on each side of p*, capping the recursive partition at ≤ 70 elements',
  },
  'bfprt-group3': {
    id: 'bfprt-group3',
    shortLabel: '3. Group-of-3 Trap',
    title: 'Why Replacing Group Size 5 With Group Size 3 Breaks Linear Time',
    formulaLabel: 'T(n) ≤ T(n/3) + T(2n/3) + Θ(n)',
    bars: [
      {
        label: 'Median-of-Medians call',
        detail: '⌈n/3⌉ group medians to select from',
        pct: 33.3,
        valueText: 'n / 3 work',
        tone: 'warn',
      },
      {
        label: 'Worst-case partition call',
        detail: 'Half of n/3 groups × 2 elements = n/3 discarded → 2n/3 remain',
        pct: 66.7,
        valueText: '2n / 3 work',
        tone: 'danger',
      },
    ],
    edgePillTop: 'Subproblem fraction sum: 1/3 + 2/3 = 1.00',
    edgePillBottom: 'Every recursion tree level pays full Θ(n) cost!',
    questionStem:
      'Predict: If BFPRT uses groups of 3 instead of groups of 5, yielding T(n) ≤ T(n/3) + T(2n/3) + Θ(n), what is the resulting worst-case asymptotic runtime?',
    options: [
      { id: 'n-log-n', label: 'Θ(n log n)' },
      { id: 'at-most-70', label: 'Θ(n)' },
      { id: '59049-mults', label: 'Θ(n^1.585)' },
      { id: 'two-log-n', label: 'Θ(n²)' },
    ],
    truth: 'n-log-n',
    stepSummaries: [
      'Inspect the subproblem fractions 1/3 and 2/3 for groups of 3 and predict the asymptotic bound.',
      'Observe: At least (1/2)(n/3) · 2 = n/3 elements lie on each side, leaving up to 2n/3 in the partition call. Together, n/3 + 2n/3 = 1.00n per level!',
      'Explain: Because the fraction sum equals 1 instead of < 1, work does NOT decay geometrically—all Θ(log n) levels sum to Θ(n log n), losing the linear-time guarantee.',
    ],
    verdict: '1/3 + 2/3 = 1 triggers Θ(n) work per level across Θ(log n) depth → Θ(n log n)',
  },
  'introselect-depth': {
    id: 'introselect-depth',
    shortLabel: '4. Introselect Fallback',
    title: 'Musser’s Introselect (std::nth_element): Fast Quickselect + Worst-Case Guard',
    formulaLabel: 'Quickselect fast path → Fallback when depth exceeds budget',
    bars: [
      {
        label: 'Normal Quickselect path',
        detail: 'Median-of-3 / Tukey ninther keeps depth ~ O(log n)',
        pct: 25,
        valueText: '~2.5n comps (fast)',
        tone: 'ok',
      },
      {
        label: 'Adversarial depth limit hit',
        detail: 'Budget exhausted → switches to worst-case O(n) / O(n log n) guard',
        pct: 90,
        valueText: 'Fallback triggers!',
        tone: 'warn',
      },
    ],
    edgePillTop: 'Fast path: low-overhead median-of-3 Quickselect',
    edgePillBottom: 'Guard: switches before O(n²) tail can materialize',
    questionStem:
      'Predict: When does Musser’s Introselect (as used in standard library nth_element implementations) switch from Quickselect to its deterministic fallback?',
    options: [
      { id: 'two-log-n', label: 'After ~2⌊log₂ n⌋ bad recursions' },
      { id: 'at-most-70', label: 'On every single partition step' },
      { id: '59049-mults', label: 'Only when n ≤ 32 elements' },
      { id: 'n-log-n', label: 'Never (uses pure random pivot)' },
    ],
    truth: 'two-log-n',
    stepSummaries: [
      'Consider why std::nth_element avoids running BFPRT on normal inputs while defeating O(n²) killer inputs.',
      'Observe: Introselect tracks recursion depth against a logarithmic budget (2⌊log₂ n⌋ in Musser 1997). Normal inputs finish long before the budget expires.',
      'Explain: Only adversarial inputs that repeatedly produce skewed partitions exhaust the depth budget and trigger the fallback (BFPRT Median-of-Medians for O(n), or heapsort fallback in classic implementations), preserving fast cache-friendly constants without O(n²) risk.',
    ],
    verdict: 'Depth budget ~2⌊log₂ n⌋ triggers deterministic fallback only on adversarial pivot skew',
  },
};

const STEP_LABELS = ['0. Predict', '1. Observe Trace', '2. Explain'] as const;

export function FftAndDivideConquerLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('fft');
  const [fftPresetId, setFftPresetId] = useState<FftPresetId>('bit-reverse-n8');
  const [dcPresetId, setDcPresetId] = useState<DcPresetId>('karatsuba-1024');
  const [step, setStep] = useState<number>(0);
  const [fftPred, setFftPred] = useState<FftPrediction | null>(null);
  const [dcPred, setDcPred] = useState<DcPrediction | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const fftPreset = FFT_PRESETS[fftPresetId];
  const dcPreset = DC_PRESETS[dcPresetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.algo2-lab-anim',
        { opacity: 0.5, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, step, fftPresetId, dcPresetId, reducedMotion] }
  );

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
    setFftPred(null);
    setDcPred(null);
  };

  const selectFftPreset = (id: FftPresetId) => {
    setFftPresetId(id);
    setStep(0);
    setFftPred(null);
  };

  const selectDcPreset = (id: DcPresetId) => {
    setDcPresetId(id);
    setStep(0);
    setDcPred(null);
  };

  const showObserve = step >= 1;
  const showExplain = step >= 2;
  const hasPred = mode === 'fft' ? fftPred !== null : dcPred !== null;
  const matched =
    mode === 'fft' ? fftPred === fftPreset.truth : dcPred === dcPreset.truth;

  const bannerClass = !showExplain
    ? ''
    : !hasPred || matched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  return (
    <CustomLab
      title="Interactive Lab: Cooley–Tukey FFT Butterfly, NTT & Sub-Quadratic / Selection Bounds"
      badge="Trace Lab · POE"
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
              setFftPred(null);
              setDcPred(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Mode Switcher + Step Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${mode === 'fft' ? 'active' : ''}`}
              onClick={() => switchMode('fft')}
            >
              Mode A: FFT Bit-Reversal &amp; NTT
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'dc-selection' ? 'active' : ''}`}
              onClick={() => switchMode('dc-selection')}
            >
              Mode B: Karatsuba, BFPRT &amp; Introselect
            </button>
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

        {/* Preset Selector */}
        <div className="step-pills">
          {mode === 'fft'
            ? (Object.keys(FFT_PRESETS) as FftPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${fftPresetId === id ? 'active' : ''}`}
                  onClick={() => selectFftPreset(id)}
                >
                  {FFT_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(DC_PRESETS) as DcPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${dcPresetId === id ? 'active' : ''}`}
                  onClick={() => selectDcPreset(id)}
                >
                  {DC_PRESETS[id].shortLabel}
                </button>
              ))}
        </div>

        {/* Prediction Stem directly ABOVE Predict buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            borderColor: 'var(--accent-border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', lineHeight: 1.45 }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{mode === 'fft' ? fftPreset.questionStem : dcPreset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {mode === 'fft'
              ? fftPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${fftPred === opt.id ? 'active' : ''}`}
                    onClick={() => setFftPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))
              : dcPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${dcPred === opt.id ? 'active' : ''}`}
                    onClick={() => setDcPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
          </div>
        </div>

        {/* Main SVG Visualization */}
        {mode === 'fft' ? (
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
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
                {fftPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>
                {fftPreset.domainLabel}
              </span>
            </div>

            <svg
              viewBox="0 0 840 310"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Cooley-Tukey FFT and NTT pipeline diagram for ${fftPreset.title}`}
            >
              <defs>
                <marker
                  id="algo2-lab-arr-accent"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker
                  id="algo2-lab-arr-ok"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              <rect
                x="10"
                y="8"
                width="820"
                height="294"
                rx="10"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />

              {/* Column Headers */}
              {[
                { x: 95, title: 'Input Coeffs' },
                { x: 300, title: fftPreset.nSize === 8 ? 'Bit-Reversed' : 'Bit-Rev A(x)' },
                { x: 525, title: fftPreset.nSize === 8 ? 'Stage 1 (Pairs)' : 'NTT Eval & Mul' },
                { x: 735, title: fftPreset.nSize === 8 ? 'Final DFT' : 'Inverse NTT C(x)' },
              ].map((col) => (
                <text
                  key={col.title}
                  x={col.x}
                  y="30"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  {col.title}
                </text>
              ))}

              {/* Connector Labels placed ABOVE connectors (y=46), completely clear of node boxes */}
              <rect x="148" y="38" width="102" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
              <text x="199" y="49" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                rev(idx) permute
              </text>

              <rect x="358" y="38" width="110" height="16" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="413" y="49" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                butterfly E ± ωO
              </text>

              <rect x="578" y="38" width="106" height="16" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
              <text x="631" y="49" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                {fftPreset.nSize === 8 ? 'stages 2 & 3' : 'scale × N⁻¹'}
              </text>

              {/* Node Rows */}
              {fftPreset.inputVec.map((inp, i) => {
                const rowCount = fftPreset.inputVec.length;
                const rowStep = rowCount === 8 ? 29 : 54;
                const boxH = rowCount === 8 ? 23 : 36;
                const y = 62 + i * rowStep;
                const cy = y + boxH / 2;

                const isHighlightIn = fftPreset.highlightIdx === i;
                const isHighlightTarget = fftPreset.highlightTargetIdx === i;

                const bitRevText = showObserve ? fftPreset.bitRevVec[i] : '?';
                const stage1Text = showObserve ? fftPreset.stage1Vec[i] : '?';
                const finalText = showObserve ? fftPreset.finalVec[i] : '?';

                // Bit reversal mapping y for arrow from Input -> Bit-Reversed
                const revMap8 = [0, 4, 2, 6, 1, 5, 3, 7];
                const dstRow = rowCount === 8 ? revMap8[i] : i;
                const dstCy = 62 + dstRow * rowStep + boxH / 2;

                return (
                  <g key={`row-${i}`} className="algo2-lab-anim">
                    {/* Col 1: Input */}
                    <rect
                      x="24"
                      y={y}
                      width="142"
                      height={boxH}
                      rx="5"
                      fill={isHighlightIn ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                      stroke={isHighlightIn ? 'var(--warn)' : 'var(--border-strong)'}
                      strokeWidth={isHighlightIn ? '1.8' : '1.1'}
                    />
                    <text
                      x="95"
                      y={cy + 4}
                      textAnchor="middle"
                      fontSize="9.6"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {inp}
                    </text>

                    {/* Connector 1 -> 2 */}
                    <line
                      x1="166"
                      y1={cy}
                      x2="226"
                      y2={showObserve ? dstCy : cy}
                      stroke={isHighlightIn && showObserve ? 'var(--warn)' : 'var(--accent)'}
                      strokeWidth={isHighlightIn && showObserve ? '2.1' : '1.2'}
                      opacity={showObserve ? (isHighlightIn || fftPreset.highlightIdx === undefined ? 0.95 : 0.35) : 0.25}
                      markerEnd="url(#algo2-lab-arr-accent)"
                    />

                    {/* Col 2: Bit-Reversed */}
                    <rect
                      x="232"
                      y={y}
                      width="136"
                      height={boxH}
                      rx="5"
                      fill={
                        showObserve && isHighlightTarget
                          ? 'var(--ok-soft)'
                          : showObserve
                          ? 'var(--accent-soft)'
                          : 'var(--bg-subtle)'
                      }
                      stroke={
                        showObserve && isHighlightTarget
                          ? 'var(--ok)'
                          : showObserve
                          ? 'var(--accent-border)'
                          : 'var(--border)'
                      }
                      strokeWidth={showObserve && isHighlightTarget ? '1.8' : '1.1'}
                    />
                    <text
                      x="300"
                      y={cy + 4}
                      textAnchor="middle"
                      fontSize="9.6"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={showObserve && isHighlightTarget ? 'var(--ok)' : 'var(--text)'}
                    >
                      {bitRevText}
                    </text>

                    {/* Connector 2 -> 3 */}
                    <line
                      x1="368"
                      y1={cy}
                      x2="444"
                      y2={cy}
                      stroke="var(--accent)"
                      strokeWidth="1.2"
                      opacity={showObserve ? 0.8 : 0.25}
                      markerEnd="url(#algo2-lab-arr-accent)"
                    />

                    {/* Col 3: Stage 1 / NTT */}
                    <rect
                      x="450"
                      y={y}
                      width="150"
                      height={boxH}
                      rx="5"
                      fill={showObserve ? 'var(--bg-subtle)' : 'var(--bg-subtle)'}
                      stroke={showObserve ? 'var(--border-strong)' : 'var(--border)'}
                    />
                    <text
                      x="525"
                      y={cy + 4}
                      textAnchor="middle"
                      fontSize="9.4"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={showObserve ? 'var(--text)' : 'var(--text-muted)'}
                    >
                      {stage1Text}
                    </text>

                    {/* Connector 3 -> 4 */}
                    <line
                      x1="600"
                      y1={cy}
                      x2="658"
                      y2={cy}
                      stroke="var(--ok)"
                      strokeWidth="1.3"
                      opacity={showObserve ? 0.9 : 0.25}
                      markerEnd="url(#algo2-lab-arr-ok)"
                    />

                    {/* Col 4: Final Output */}
                    <rect
                      x="664"
                      y={y}
                      width="142"
                      height={boxH}
                      rx="5"
                      fill={showObserve ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                      stroke={showObserve ? 'var(--ok)' : 'var(--border)'}
                      strokeWidth={showObserve ? '1.6' : '1.1'}
                    />
                    <text
                      x="735"
                      y={cy + 4}
                      textAnchor="middle"
                      fontSize="9.8"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={showObserve ? 'var(--ok)' : 'var(--text-muted)'}
                    >
                      {finalText}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        ) : (
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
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
                {dcPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>
                {dcPreset.formulaLabel}
              </span>
            </div>

            <svg
              viewBox="0 0 840 230"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Divide and conquer and selection partition comparison for ${dcPreset.title}`}
            >
              <rect
                x="10"
                y="8"
                width="820"
                height="214"
                rx="10"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />

              {/* Top Edge Pill clear of bar rectangles */}
              <rect x="26" y="20" width="380" height="22" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
              <text x="216" y="35" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showObserve ? dcPreset.edgePillTop : 'Step 0: Predict quantitative bound above'}
              </text>

              {dcPreset.bars.map((bar, idx) => {
                const y = 58 + idx * 66;
                const trackX = 270;
                const trackW = 390;
                const fillW = showObserve ? Math.max(18, (bar.pct / 100) * trackW) : 0;
                const toneColor =
                  bar.tone === 'ok'
                    ? 'var(--ok)'
                    : bar.tone === 'warn'
                    ? 'var(--warn)'
                    : bar.tone === 'danger'
                    ? 'var(--danger)'
                    : 'var(--accent)';
                const toneSoft =
                  bar.tone === 'ok'
                    ? 'var(--ok-soft)'
                    : bar.tone === 'warn'
                    ? 'var(--warn-soft)'
                    : bar.tone === 'danger'
                    ? 'var(--danger-soft)'
                    : 'var(--accent-soft)';

                return (
                  <g key={bar.label} className="algo2-lab-anim">
                    <rect
                      x="26"
                      y={y}
                      width="232"
                      height="48"
                      rx="6"
                      fill={toneSoft}
                      stroke={toneColor}
                      strokeWidth="1.3"
                    />
                    <text
                      x="38"
                      y={y + 20}
                      fontSize="10.4"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {bar.label}
                    </text>
                    <text
                      x="38"
                      y={y + 36}
                      fontSize="8.8"
                      fill="var(--text-secondary)"
                    >
                      {bar.detail}
                    </text>

                    <rect
                      x={trackX}
                      y={y + 10}
                      width={trackW}
                      height="26"
                      rx="5"
                      fill="var(--bg-subtle)"
                      stroke="var(--border)"
                    />
                    {showObserve && (
                      <rect
                        x={trackX}
                        y={y + 10}
                        width={fillW}
                        height="26"
                        rx="5"
                        fill={toneColor}
                      />
                    )}
                    <rect
                      x="672"
                      y={y + 8}
                      width="142"
                      height="30"
                      rx="5"
                      fill="var(--bg-subtle)"
                      stroke="var(--border-strong)"
                    />
                    <text
                      x="743"
                      y={y + 27}
                      textAnchor="middle"
                      fontSize="9.8"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={showObserve ? toneColor : 'var(--text-muted)'}
                    >
                      {showObserve ? bar.valueText : 'Step 1+ reveals'}
                    </text>
                  </g>
                );
              })}

              {/* Bottom Edge Pill clear of bar rectangles */}
              <rect x="26" y="188" width="788" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
              <text x="420" y="203" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                {showObserve ? dcPreset.edgePillBottom : 'Advance to Step 1 (Observe Trace) to inspect exact quantities'}
              </text>
            </svg>
          </div>
        )}

        {/* POE Feedback Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showExplain ? (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertTriangle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <div>
                {mode === 'fft' ? fftPreset.stepSummaries[step] : dcPreset.stepSummaries[step]}
              </div>
              {showObserve && (
                <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <strong>Observed verdict:</strong>{' '}
                  {mode === 'fft' ? fftPreset.verdict : dcPreset.verdict}
                  {hasPred && (
                    <span
                      style={{
                        marginLeft: '0.5rem',
                        fontWeight: 700,
                        color: matched ? 'var(--ok)' : 'var(--danger)',
                      }}
                    >
                      [{matched ? 'Prediction matched!' : 'Compare against your prediction'}]
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
