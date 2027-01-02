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

type PresetId = 'mergesort-case2' | 'karatsuba-case1' | 'root-case3' | 'akra-bazzi-split';

interface LabOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  recurrenceSpec: string;
  questionStem: string;
  options: LabOption[];
  correctOptionId: string;
  isAnomalyPreset?: boolean;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'mergesort-case2': {
    id: 'mergesort-case2',
    shortLabel: '1. Balanced (Case 2)',
    title: 'Merge Sort Pattern: T(n) = 2T(n/2) + n',
    recurrenceSpec: 'a = 2, b = 2, f(n) = n  ⇒  n^(log_b a) = n¹',
    questionStem:
      'For T(n) = 2T(n/2) + n, where does the asymptotic cost concentrate across the recursion tree, and what is T(n)?',
    options: [
      { id: 'case1', label: 'Leaves dominate: Θ(n²)' },
      { id: 'case2', label: 'All levels tie (n each): Θ(n log n)' },
      { id: 'case3', label: 'Root dominates: Θ(n)' },
      { id: 'exp', label: 'Exponential blowup: Θ(2ⁿ)' },
    ],
    correctOptionId: 'case2',
    stepSummaries: [
      'Inspect the recurrence T(n) = 2T(n/2) + n: root does n work and spawns a = 2 subproblems of size n/2. Predict whether root, leaves, or all levels dominate.',
      'Unroll levels i = 0, 1, 2: Level 0 has 1 node of cost n; Level 1 has 2 nodes of cost n/2 (sum = n); Level 2 has 4 nodes of cost n/4 (sum = n). Every level sums to exactly n!',
      'Compare critical watershed n^(log₂ 2) = n¹ against f(n) = n¹ · log⁰ n. Because they match within Θ(log⁰ n), all h = log₂ n levels contribute equally.',
      'Master Theorem Case 2 (k = 0): T(n) = Θ(n log n). Summing log₂ n levels of cost n plus Θ(n) leaves yields n log₂ n + Θ(n).',
    ],
    verdictDetail: 'Master Case 2 (k = 0): n^(log₂ 2) = n ties f(n) = n ⇒ T(n) = Θ(n log n).',
  },
  'karatsuba-case1': {
    id: 'karatsuba-case1',
    shortLabel: '2. Leaves (Case 1)',
    title: 'Karatsuba Multiplication: T(n) = 3T(n/2) + n',
    recurrenceSpec: 'a = 3, b = 2, f(n) = n  ⇒  n^(log₂ 3) ≈ n^(1.585)',
    questionStem:
      'Karatsuba splits an n-digit multiply into 3 half-size calls plus O(n) additions: T(n) = 3T(n/2) + n. What is the tight bound?',
    options: [
      { id: 'case1', label: 'Leaves dominate: Θ(n^(log₂ 3)) ≈ Θ(n^1.585)' },
      { id: 'case2', label: 'Balanced levels: Θ(n log n)' },
      { id: 'case3', label: 'Root dominates: Θ(n)' },
      { id: 'quad', label: 'Schoolbook quadratic: Θ(n²)' },
    ],
    correctOptionId: 'case1',
    stepSummaries: [
      'Inspect T(n) = 3T(n/2) + n: each call shrinks size by half (b = 2) yet spawns a = 3 recursive calls. Predict the tight asymptotic growth.',
      'Unroll levels: Level 0 sums to n; Level 1 has 3 nodes of size n/2 (sum = 1.5n); Level 2 has 9 nodes of size n/4 (sum = 2.25n). Row cost grows geometrically by factor 3/2 > 1!',
      'Critical exponent log₂ 3 ≈ 1.585 exceeds f(n) = n¹ polynomially (gap ε ≈ 0.585). The 3^(log₂ n) = n^(log₂ 3) leaves hold a constant fraction of total work.',
      'Master Theorem Case 1: T(n) = Θ(n^(log₂ 3)) ≈ Θ(n^1.585) — asymptotically faster than schoolbook Θ(n²) multiplication!',
    ],
    verdictDetail: 'Master Case 1: f(n) = O(n^(log₂ 3 − ε)) ⇒ leaves dominate ⇒ Θ(n^(log₂ 3)).',
  },
  'root-case3': {
    id: 'root-case3',
    shortLabel: '3. Root (Case 3)',
    title: 'Root-Heavy Divide & Conquer: T(n) = 2T(n/4) + n',
    recurrenceSpec: 'a = 2, b = 4, f(n) = n  ⇒  n^(log₄ 2) = √n',
    questionStem:
      'For T(n) = 2T(n/4) + n, total work per level decays geometrically by 2/4 = 1/2. What is T(n), and does regularity hold?',
    options: [
      { id: 'case1', label: 'Leaves dominate: Θ(√n)' },
      { id: 'case2', label: 'Balanced levels: Θ(√n log n)' },
      { id: 'case3', label: 'Root dominates + regularity holds: Θ(n)' },
      { id: 'nlogn', label: 'Logarithmic factor: Θ(n log n)' },
    ],
    correctOptionId: 'case3',
    stepSummaries: [
      'Inspect T(n) = 2T(n/4) + n: each call spawns a = 2 subproblems of size n/4 while doing n work at the root. Predict the tight bound.',
      'Unroll levels: Level 0 costs n; Level 1 costs 2(n/4) = n/2; Level 2 costs 4(n/16) = n/4. The geometric series n(1 + 1/2 + 1/4 + …) is bounded above by 2n!',
      'Compare f(n) = n against watershed n^(log₄ 2) = n^(0.5) = √n: f(n) is polynomially larger (ε = 0.5), AND regularity holds: a·f(n/b) = 2(n/4) = 0.5·n ≤ c·n (c = 1/2 < 1).',
      'Master Theorem Case 3: T(n) = Θ(n). Root work dominates the entire tree; leaves only contribute Θ(√n).',
    ],
    verdictDetail: 'Master Case 3: f(n) = Ω(n^(0.5 + 0.5)) & 2·f(n/4) = 0.5n ≤ c·n ⇒ T(n) = Θ(n).',
  },
  'akra-bazzi-split': {
    id: 'akra-bazzi-split',
    shortLabel: '4. Unequal Split (Akra–Bazzi)',
    title: 'Asymmetric Split (Master Fails!): T(n) = T(n/3) + T(2n/3) + n',
    recurrenceSpec: 'Unequal fractions b₁ = 1/3, b₂ = 2/3  ⇒  (1/3)^p + (2/3)^p = 1',
    questionStem:
      'Master Theorem requires equal-size subproblems, so it cannot handle T(n) = T(n/3) + T(2n/3) + n. What does Akra–Bazzi give?',
    options: [
      { id: 'linear', label: 'Θ(n) because 1/3 + 2/3 = 1' },
      { id: 'nlogn', label: 'Θ(n log n) via p = 1 and ∫₁ⁿ (u / u²) du' },
      { id: 'quad', label: 'Θ(n²) because 2n/3 branch is deeper' },
      { id: 'sublin', label: 'Θ(n^(log₃ 2)) from the smaller branch' },
    ],
    correctOptionId: 'nlogn',
    isAnomalyPreset: true,
    stepSummaries: [
      'Inspect the asymmetric split T(n) = T(n/3) + T(2n/3) + n. The left path shrinks by 1/3 each step (depth log₃ n); the right shrinks by 2/3 = 1/1.5 (depth log₁.₅ n). Predict T(n).',
      'Trace full levels before the shortest path terminates: Level 0 = n; Level 1 = n/3 + 2n/3 = n; Level 2 = (1/9 + 2/9 + 2/9 + 4/9)n = n. Every intact level sums to n!',
      'Apply Akra–Bazzi (where bᵢ is the shrink fraction in (0, 1)): solve (1/3)^p + (2/3)^p = 1 ⇒ p = 1. Evaluate n^p (1 + ∫₁ⁿ f(u) / u^(p+1) du) = n (1 + ∫₁ⁿ 1/u du) = n (1 + ln n).',
      'Akra–Bazzi Verdict: T(n) = Θ(n log n)! Between shortest depth log₃ n and longest depth log₁.₅ n, both bounds are Θ(log n) levels of cost n.',
    ],
    verdictDetail: 'Akra–Bazzi: (1/3)¹ + (2/3)¹ = 1 ⇒ p = 1 ⇒ T(n) = Θ(n(1 + ∫₁ⁿ u⁻¹ du)) = Θ(n log n).',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Unroll Tree Levels',
  '3. Watershed / Integral',
  '4. Asymptotic Verdict',
] as const;

interface TreeNodeSpec {
  id: string;
  x: number;
  y: number;
  label: string;
  level: number;
}

interface TreeEdgeSpec {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

function buildTreeLayout(presetId: PresetId): {
  nodes: TreeNodeSpec[];
  edges: TreeEdgeSpec[];
  levelSums: [string, string, string];
  levelLabels: [string, string, string];
  leavesLabel: string;
  watershedLabel: string;
  ratioLabel: string;
  verdictTitle: string;
  verdictExpr: string;
} {
  if (presetId === 'mergesort-case2') {
    const nodes: TreeNodeSpec[] = [
      { id: 'r', x: 268, y: 42, label: 'n', level: 0 },
      { id: 'l1', x: 152, y: 110, label: 'n/2', level: 1 },
      { id: 'r1', x: 384, y: 110, label: 'n/2', level: 1 },
      { id: 'll', x: 94, y: 178, label: 'n/4', level: 2 },
      { id: 'lr', x: 210, y: 178, label: 'n/4', level: 2 },
      { id: 'rl', x: 326, y: 178, label: 'n/4', level: 2 },
      { id: 'rr', x: 442, y: 178, label: 'n/4', level: 2 },
    ];
    const edges: TreeEdgeSpec[] = [
      { x1: 268, y1: 58, x2: 152, y2: 94 },
      { x1: 268, y1: 58, x2: 384, y2: 94 },
      { x1: 152, y1: 126, x2: 94, y2: 162 },
      { x1: 152, y1: 126, x2: 210, y2: 162 },
      { x1: 384, y1: 126, x2: 326, y2: 162 },
      { x1: 384, y1: 126, x2: 442, y2: 162 },
    ];
    return {
      nodes,
      edges,
      levelSums: ['n', '2·(n/2) = n', '4·(n/4) = n'],
      levelLabels: ['Lvl 0', 'Lvl 1', 'Lvl 2'],
      leavesLabel: 'Leaves: 2^(log₂ n) = n',
      watershedLabel: 'n^(log₂ 2) = n¹  vs  f(n) = n',
      ratioLabel: 'Row ratio: a / b = 2 / 2 = 1 (tie)',
      verdictTitle: 'Master Case 2 (k = 0)',
      verdictExpr: 'T(n) = Θ(n log n)',
    };
  }

  if (presetId === 'karatsuba-case1') {
    const nodes: TreeNodeSpec[] = [
      { id: 'r', x: 268, y: 42, label: 'n', level: 0 },
      { id: 'c0', x: 112, y: 110, label: 'n/2', level: 1 },
      { id: 'c1', x: 268, y: 110, label: 'n/2', level: 1 },
      { id: 'c2', x: 424, y: 110, label: 'n/2', level: 1 },
      { id: 'g0', x: 70, y: 178, label: 'n/4', level: 2 },
      { id: 'g1', x: 112, y: 178, label: 'n/4', level: 2 },
      { id: 'g2', x: 154, y: 178, label: 'n/4', level: 2 },
      { id: 'g3', x: 226, y: 178, label: 'n/4', level: 2 },
      { id: 'g4', x: 268, y: 178, label: 'n/4', level: 2 },
      { id: 'g5', x: 310, y: 178, label: 'n/4', level: 2 },
      { id: 'g6', x: 382, y: 178, label: 'n/4', level: 2 },
      { id: 'g7', x: 424, y: 178, label: 'n/4', level: 2 },
      { id: 'g8', x: 466, y: 178, label: 'n/4', level: 2 },
    ];
    const edges: TreeEdgeSpec[] = [
      { x1: 268, y1: 58, x2: 112, y2: 94 },
      { x1: 268, y1: 58, x2: 268, y2: 94 },
      { x1: 268, y1: 58, x2: 424, y2: 94 },
      { x1: 112, y1: 126, x2: 70, y2: 162 },
      { x1: 112, y1: 126, x2: 112, y2: 162 },
      { x1: 112, y1: 126, x2: 154, y2: 162 },
      { x1: 268, y1: 126, x2: 226, y2: 162 },
      { x1: 268, y1: 126, x2: 268, y2: 162 },
      { x1: 268, y1: 126, x2: 310, y2: 162 },
      { x1: 424, y1: 126, x2: 382, y2: 162 },
      { x1: 424, y1: 126, x2: 424, y2: 162 },
      { x1: 424, y1: 126, x2: 466, y2: 162 },
    ];
    return {
      nodes,
      edges,
      levelSums: ['n', '3·(n/2) = 1.5n', '9·(n/4) = 2.25n'],
      levelLabels: ['Lvl 0', 'Lvl 1', 'Lvl 2'],
      leavesLabel: 'Leaves: 3^(log₂ n) = n^1.585',
      watershedLabel: 'n^(log₂ 3) ≈ n^1.585  >  f(n) = n',
      ratioLabel: 'Row ratio: 3 / 2 = 1.5 > 1 (grows)',
      verdictTitle: 'Master Case 1 (Leaves Win)',
      verdictExpr: 'T(n) = Θ(n^(log₂ 3))',
    };
  }

  if (presetId === 'root-case3') {
    const nodes: TreeNodeSpec[] = [
      { id: 'r', x: 268, y: 42, label: 'n', level: 0 },
      { id: 'l1', x: 152, y: 110, label: 'n/4', level: 1 },
      { id: 'r1', x: 384, y: 110, label: 'n/4', level: 1 },
      { id: 'll', x: 94, y: 178, label: 'n/16', level: 2 },
      { id: 'lr', x: 210, y: 178, label: 'n/16', level: 2 },
      { id: 'rl', x: 326, y: 178, label: 'n/16', level: 2 },
      { id: 'rr', x: 442, y: 178, label: 'n/16', level: 2 },
    ];
    const edges: TreeEdgeSpec[] = [
      { x1: 268, y1: 58, x2: 152, y2: 94 },
      { x1: 268, y1: 58, x2: 384, y2: 94 },
      { x1: 152, y1: 126, x2: 94, y2: 162 },
      { x1: 152, y1: 126, x2: 210, y2: 162 },
      { x1: 384, y1: 126, x2: 326, y2: 162 },
      { x1: 384, y1: 126, x2: 442, y2: 162 },
    ];
    return {
      nodes,
      edges,
      levelSums: ['n', '2·(n/4) = n/2', '4·(n/16) = n/4'],
      levelLabels: ['Lvl 0', 'Lvl 1', 'Lvl 2'],
      leavesLabel: 'Leaves: 2^(log₄ n) = √n',
      watershedLabel: 'f(n) = n  >  n^(log₄ 2) = √n',
      ratioLabel: 'Row ratio: 2 / 4 = 0.5 < 1 (decays)',
      verdictTitle: 'Master Case 3 (Root + Reg.)',
      verdictExpr: 'T(n) = Θ(n)',
    };
  }

  // akra-bazzi-split
  const nodes: TreeNodeSpec[] = [
    { id: 'r', x: 268, y: 42, label: 'n', level: 0 },
    { id: 'l1', x: 152, y: 110, label: 'n/3', level: 1 },
    { id: 'r1', x: 384, y: 110, label: '2n/3', level: 1 },
    { id: 'll', x: 94, y: 178, label: 'n/9', level: 2 },
    { id: 'lr', x: 210, y: 178, label: '2n/9', level: 2 },
    { id: 'rl', x: 326, y: 178, label: '2n/9', level: 2 },
    { id: 'rr', x: 442, y: 178, label: '4n/9', level: 2 },
  ];
  const edges: TreeEdgeSpec[] = [
    { x1: 268, y1: 58, x2: 152, y2: 94 },
    { x1: 268, y1: 58, x2: 384, y2: 94 },
    { x1: 152, y1: 126, x2: 94, y2: 162 },
    { x1: 152, y1: 126, x2: 210, y2: 162 },
    { x1: 384, y1: 126, x2: 326, y2: 162 },
    { x1: 384, y1: 126, x2: 442, y2: 162 },
  ];
  return {
    nodes,
    edges,
    levelSums: ['n', '(1/3 + 2/3)n = n', '(1/9 + 2/9 + 2/9 + 4/9)n = n'],
    levelLabels: ['Lvl 0', 'Lvl 1', 'Lvl 2'],
    leavesLabel: 'Depths: log₃ n (left) .. log₁.₅ n (right)',
    watershedLabel: '(1/3)^p + (2/3)^p = 1  ⇒  p = 1',
    ratioLabel: '∫₁ⁿ (u / u²) du = ln n',
    verdictTitle: 'Akra–Bazzi Theorem',
    verdictExpr: 'T(n) = Θ(n log n)',
  };
}

export function RecurrenceTreeMasterLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('mergesort-case2');
  const [step, setStep] = useState<number>(0); // Initialize at Step 0 for POE learning
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const layout = buildTreeLayout(presetId);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.rtm-anim-target',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.26, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showLevels = step >= 1;
  const showWatershed = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctOptionId;
  const correctOptLabel = preset.options.find((o) => o.id === preset.correctOptionId)?.label ?? '';
  const chosenOptLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';

  const bannerClass = !showVerdict
    ? ''
    : preset.isAnomalyPreset
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="Interactive Lab: Recursion-Tree, Master Theorem & Akra–Bazzi Explorer"
      badge="Tree Unroller · Step-0 Predict–Observe–Explain"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Preset Selector */}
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

        {/* Step Pills */}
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

        {/* Prediction Question Stem directly ABOVE Predict: buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
            background: 'var(--bg-subtle)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            <span className="mono" style={{ color: 'var(--accent)', marginRight: '0.35rem' }}>
              Predict–Observe–Explain (POE) Target:
            </span>
            <span className="mono" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>
              {preset.recurrenceSpec}
            </span>
            <div style={{ marginTop: '0.2rem', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Key: <strong>a</strong> = child calls per node · <strong>b</strong> = divisor in n/b (Akra–Bazzi{' '}
              <strong>bᵢ</strong> = shrink fraction in (0, 1)) · <strong>f(n)</strong> = work at root ·{' '}
              <strong>n^(log_b a)</strong> = leaf-count watershed
            </div>
            <div style={{ marginTop: '0.25rem', color: 'var(--text)' }}>{preset.questionStem}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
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

        {/* Recursion Tree + Cost Summary SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', fontSize: '0.78rem' }}>
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              Levels 0–2 + Asymptotic Accounting
            </span>
          </div>

          <svg
            viewBox="0 0 820 242"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Recursion tree and level-cost diagram for ${preset.title}`}
          >
            {/* Left tree stage */}
            <rect x="8" y="8" width="486" height="226" rx="10" fill="var(--bg-stage)" stroke="var(--border)" strokeWidth="1.2" />

            {/* Dashed level bands */}
            {[42, 110, 178].map((cy, lvl) => {
              const visible = lvl === 0 || showLevels;
              return (
                <g key={lvl} opacity={visible ? 1 : 0.28}>
                  <line x1="50" y1={cy} x2="486" y2={cy} stroke="var(--border)" strokeDasharray="3 3" />
                  <text
                    x="16"
                    y={cy + 3.5}
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {layout.levelLabels[lvl]}
                  </text>
                </g>
              );
            })}

            {/* Edges */}
            {showLevels &&
              layout.edges.map((e, idx) => (
                <line
                  key={idx}
                  className="rtm-anim-target"
                  x1={e.x1}
                  y1={e.y1}
                  x2={e.x2}
                  y2={e.y2}
                  stroke="var(--border-strong)"
                  strokeWidth="1.6"
                />
              ))}

            {/* Nodes */}
            {layout.nodes.map((node) => {
              if (node.level > 0 && !showLevels) return null;
              const isRoot = node.level === 0;
              const highlightRoot = showVerdict && presetId === 'root-case3' && isRoot;
              const highlightLeaves = showVerdict && presetId === 'karatsuba-case1' && node.level === 2;
              const nodeW = node.label.length >= 4 ? 50 : 36;
              return (
                <g key={node.id} className="rtm-anim-target">
                  <rect
                    x={node.x - nodeW / 2}
                    y={node.y - 15}
                    width={nodeW}
                    height={30}
                    rx={8}
                    fill={
                      highlightRoot || highlightLeaves
                        ? 'var(--ok-soft)'
                        : isRoot
                        ? 'var(--accent-soft)'
                        : node.level === 1
                        ? 'var(--teal-soft)'
                        : 'var(--purple-soft)'
                    }
                    stroke={
                      highlightRoot || highlightLeaves
                        ? 'var(--ok)'
                        : isRoot
                        ? 'var(--accent)'
                        : node.level === 1
                        ? 'var(--teal)'
                        : 'var(--purple)'
                    }
                    strokeWidth="1.6"
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fontSize="10.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}

            {/* Bottom tree footer note */}
            <text
              x="251"
              y="222"
              textAnchor="middle"
              fontSize="9.8"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              fill={showWatershed ? 'var(--accent)' : 'var(--text-muted)'}
            >
              {showWatershed ? layout.leavesLabel : 'Advance to Step 2 to unroll child levels & row sums'}
            </text>

            {/* Right panel: Level sums + Watershed + Verdict */}
            <rect x="506" y="8" width="306" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <text x="522" y="30" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Row Work Sums &amp; Critical Test
            </text>

            {[0, 1, 2].map((lvl) => {
              const y = 44 + lvl * 30;
              const active = lvl === 0 || showLevels;
              return (
                <g key={lvl} className="rtm-anim-target" opacity={active ? 1 : 0.35}>
                  <rect x="522" y={y} width="274" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="532" y={y + 15.5} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {layout.levelLabels[lvl]}:
                  </text>
                  <text x="786" y={y + 15.5} textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {active ? layout.levelSums[lvl] : '?'}
                  </text>
                </g>
              );
            })}

            {/* Watershed / Akra-Bazzi Box */}
            <rect
              x="522"
              y="138"
              width="274"
              height="42"
              rx="6"
              fill={showWatershed ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={showWatershed ? 'var(--accent)' : 'var(--border)'}
              strokeWidth="1.3"
            />
            <text x="659" y="155" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {showWatershed ? layout.watershedLabel : 'Critical Exponent Comparison'}
            </text>
            <text x="659" y="171" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {showWatershed ? layout.ratioLabel : 'Revealed at Step 3'}
            </text>

            {/* Verdict Box */}
            <rect
              x="522"
              y="186"
              width="274"
              height="38"
              rx="6"
              fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={showVerdict ? 'var(--ok)' : 'var(--border)'}
              strokeWidth="1.5"
            />
            <text x="659" y="202" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
              {showVerdict ? layout.verdictTitle : 'Tight Asymptotic Bound'}
            </text>
            <text x="659" y="217" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {showVerdict ? layout.verdictExpr : 'T(n) = ?'}
            </text>
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && !preset.isAnomalyPreset && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.isAnomalyPreset && (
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
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? `Prediction matched (${correctOptLabel}) ✓`
                      : `Your prediction (${chosenOptLabel}) differed — expected ${correctOptLabel}`}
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
