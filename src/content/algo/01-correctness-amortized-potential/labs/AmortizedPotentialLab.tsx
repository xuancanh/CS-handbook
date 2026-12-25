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
  | 'array-doubling'
  | 'array-thrashing'
  | 'dsu-rank-only'
  | 'dsu-path-compress';

type PredictionId = 'o1' | 'logn' | 'linear';

interface ArraySlot {
  label: string;
  state: 'filled' | 'copied' | 'new' | 'empty';
}

interface ArrayStepSnapshot {
  stepTitle: string;
  opLabel: string;
  size: number;
  capacity: number;
  actualCost: number;
  phiBefore: number;
  phiAfter: number;
  amortizedCost: number;
  slots: ArraySlot[];
}

interface DsuNode {
  id: number;
  x: number;
  y: number;
  rank: number;
  parent: number;
  highlight?: 'active' | 'root' | 'compressed';
}

interface DsuEdge {
  from: number;
  to: number;
  label?: string;
  labelPos?: 'above' | 'below';
  tone?: 'normal' | 'active' | 'compressed';
}

interface DsuStepSnapshot {
  stepTitle: string;
  opLabel: string;
  actualCost: number;
  phiBefore: number;
  phiAfter: number;
  amortizedCost: number;
  nodes: DsuNode[];
  edges: DsuEdge[];
}

interface LabPreset {
  id: PresetId;
  kind: 'array' | 'dsu';
  shortLabel: string;
  title: string;
  formulaNote: string;
  questionStem: string;
  truth: PredictionId;
  truthLabel: string;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
  arraySteps?: [ArrayStepSnapshot, ArrayStepSnapshot, ArrayStepSnapshot, ArrayStepSnapshot];
  dsuSteps?: [DsuStepSnapshot, DsuStepSnapshot, DsuStepSnapshot, DsuStepSnapshot];
}

const PRESETS: Record<PresetId, LabPreset> = {
  'array-doubling': {
    id: 'array-doubling',
    kind: 'array',
    shortLabel: '1. Array 2x Doubling',
    title: 'Dynamic Array (2x Growth, Potential Phi = 2*size - cap)',
    formulaNote: 'Amortized cost c_hat = c_actual + (Phi_after - Phi_before)',
    questionStem:
      'Array has size s = 4 and capacity c = 4 (Phi = 4). On the next push(), capacity doubles to 8 and all 4 items copy before inserting item #5. What is the amortized cost per push across any sequence of n pushes?',
    truth: 'o1',
    truthLabel: 'O(1) amortized (c_hat = 3)',
    stepSummaries: [
      'Predict the amortized per-operation bound before revealing the resize trace. Currently s = 4, c = 4, so stored potential Phi = 2(4) - 4 = 4 credits.',
      'Step 1 (Resize Boundary): push(5) triggers allocation of capacity 8, copies 4 existing items + writes 1 new item (c_actual = 5). Potential drops from Phi = 4 to Phi = 2(5) - 8 = 2.',
      'Step 2 (Accounting Balance): Delta Phi = 2 - 4 = -2 releases 2 stored credits, plus 1 unit from each prior steady push, yielding c_hat = 5 + (-2) = 3 = O(1)!',
      'Step 3 (Steady Recharge): Subsequent pushes (s = 6, 7, 8) cost c_actual = 1 and raise Phi by +2 each time (c_hat = 1 + 2 = 3), refilling the bank before the next doubling at c = 8.',
    ],
    verdictDetail: 'Every push pays c_hat = 3: 1 for its own write + 2 banked into Phi = 2s - c to pay future copies.',
    arraySteps: [
      {
        stepTitle: 'Initial Full Buffer (Before push 5)',
        opLabel: 'State: s=4, c=4',
        size: 4,
        capacity: 4,
        actualCost: 1,
        phiBefore: 2,
        phiAfter: 4,
        amortizedCost: 3,
        slots: [
          { label: 'A', state: 'filled' },
          { label: 'B', state: 'filled' },
          { label: 'C', state: 'filled' },
          { label: 'D', state: 'filled' },
        ],
      },
      {
        stepTitle: 'Resize 4 -> 8 + Copy 4 Items + Insert E',
        opLabel: 'push(E): realloc & copy',
        size: 5,
        capacity: 8,
        actualCost: 5,
        phiBefore: 4,
        phiAfter: 2,
        amortizedCost: 3,
        slots: [
          { label: 'A', state: 'copied' },
          { label: 'B', state: 'copied' },
          { label: 'C', state: 'copied' },
          { label: 'D', state: 'copied' },
          { label: 'E', state: 'new' },
          { label: '_', state: 'empty' },
          { label: '_', state: 'empty' },
          { label: '_', state: 'empty' },
        ],
      },
      {
        stepTitle: 'Push F Into Free Slot (Phi Recharges)',
        opLabel: 'push(F): O(1) write',
        size: 6,
        capacity: 8,
        actualCost: 1,
        phiBefore: 2,
        phiAfter: 4,
        amortizedCost: 3,
        slots: [
          { label: 'A', state: 'filled' },
          { label: 'B', state: 'filled' },
          { label: 'C', state: 'filled' },
          { label: 'D', state: 'filled' },
          { label: 'E', state: 'filled' },
          { label: 'F', state: 'new' },
          { label: '_', state: 'empty' },
          { label: '_', state: 'empty' },
        ],
      },
      {
        stepTitle: 'Buffer Full Again at s=8, c=8 (Phi = 8 Ready)',
        opLabel: 'push(G), push(H)',
        size: 8,
        capacity: 8,
        actualCost: 1,
        phiBefore: 6,
        phiAfter: 8,
        amortizedCost: 3,
        slots: [
          { label: 'A', state: 'filled' },
          { label: 'B', state: 'filled' },
          { label: 'C', state: 'filled' },
          { label: 'D', state: 'filled' },
          { label: 'E', state: 'filled' },
          { label: 'F', state: 'filled' },
          { label: 'G', state: 'filled' },
          { label: 'H', state: 'new' },
        ],
      },
    ],
  },
  'array-thrashing': {
    id: 'array-thrashing',
    kind: 'array',
    shortLabel: '2. Shrink-at-1/2 Thrashing',
    title: 'Broken Shrink Rule (Grow 2x at s=c, Shrink 1/2 at s=c/2)',
    formulaNote: 'Adversary alternates push() and pop() right at s = c/2',
    questionStem:
      'A dynamic array doubles when full (c -> 2c) and immediately halves when half-empty (s <= c/2 -> c/2). Starting at s = 4, c = 4, an adversary runs push(), pop(), push(), pop(). What is the amortized cost per op?',
    truth: 'linear',
    truthLabel: 'Theta(n) per op (Broken!)',
    stepSummaries: [
      'Predict the amortized per-op bound when shrink triggers immediately at s = c/2 instead of s = c/4.',
      'Step 1 (push at s=4, c=4): Buffer overflows and doubles to c = 8 with 5 items (c_actual = 5). Potential Phi = 2(5) - 8 = 2 is nearly empty!',
      'Step 2 (pop at s=5, c=8): Removing 1 item drops s = 4 = c/2, immediately triggering a half-shrink to c = 4 and copying all 4 items (c_actual = 4)!',
      'Step 3 (Thrashing Cliff): Every push/pop pair at the boundary pays n + 1 copies with zero intervening buildup. Fixing shrink threshold to s <= c/4 restores O(1) amortized via Phi = |2s - c|.',
    ],
    verdictDetail: 'Alternating push/pop at s = c/2 causes O(n) copies on every single operation; shrink at s <= c/4 fixes it.',
    arraySteps: [
      {
        stepTitle: 'Full Buffer at Boundary (s=4, c=4)',
        opLabel: 'Initial state: s=4, c=4',
        size: 4,
        capacity: 4,
        actualCost: 1,
        phiBefore: 2,
        phiAfter: 4,
        amortizedCost: 3,
        slots: [
          { label: 'A', state: 'filled' },
          { label: 'B', state: 'filled' },
          { label: 'C', state: 'filled' },
          { label: 'D', state: 'filled' },
        ],
      },
      {
        stepTitle: 'push(E) Doubles c: 4 -> 8 (5 Copies)',
        opLabel: 'push(E): c_actual = 5',
        size: 5,
        capacity: 8,
        actualCost: 5,
        phiBefore: 4,
        phiAfter: 2,
        amortizedCost: 3,
        slots: [
          { label: 'A', state: 'copied' },
          { label: 'B', state: 'copied' },
          { label: 'C', state: 'copied' },
          { label: 'D', state: 'copied' },
          { label: 'E', state: 'new' },
          { label: '_', state: 'empty' },
          { label: '_', state: 'empty' },
          { label: '_', state: 'empty' },
        ],
      },
      {
        stepTitle: 'pop() Hits s=4 = c/2 -> Immediate Shrink!',
        opLabel: 'pop(): c_actual = 5 (copies 4!)',
        size: 4,
        capacity: 4,
        actualCost: 5,
        phiBefore: 2,
        phiAfter: 4,
        amortizedCost: 7,
        slots: [
          { label: 'A', state: 'copied' },
          { label: 'B', state: 'copied' },
          { label: 'C', state: 'copied' },
          { label: 'D', state: 'copied' },
        ],
      },
      {
        stepTitle: 'Next push(E) Re-Doubles Again -> Theta(n) Loop!',
        opLabel: 'push(E): repeats c_actual = 5',
        size: 5,
        capacity: 8,
        actualCost: 5,
        phiBefore: 4,
        phiAfter: 2,
        amortizedCost: 3,
        slots: [
          { label: 'A', state: 'copied' },
          { label: 'B', state: 'copied' },
          { label: 'C', state: 'copied' },
          { label: 'D', state: 'copied' },
          { label: 'E', state: 'new' },
          { label: '_', state: 'empty' },
          { label: '_', state: 'empty' },
          { label: '_', state: 'empty' },
        ],
      },
    ],
  },
  'dsu-rank-only': {
    id: 'dsu-rank-only',
    kind: 'dsu',
    shortLabel: '3. DSU Rank Only (No Compress)',
    title: 'Disjoint-Set Union (Union-by-Rank Only, No Path Compression)',
    formulaNote: 'Tree height stays <= floor(log2 n), but deep paths are never flattened',
    questionStem:
      'A Disjoint-Set Union tree has depth 3 (path 3 -> 2 -> 1 -> 0) built via union-by-rank, WITHOUT path compression. An adversary repeatedly calls find(3) m times. What is the asymptotic amortized cost per find?',
    truth: 'logn',
    truthLabel: 'Theta(log n) per find',
    stepSummaries: [
      'Predict the amortized cost per find(3) when Union-by-Rank bounds tree height to O(log n) but find() leaves parent pointers untouched.',
      'Step 1 (First find(3)): Walks 3 -> 2 -> 1 -> 0 (3 hops) and returns root 0. Parent pointers remain unchanged (Phi = 0 throughout).',
      'Step 2 (Second find(3)): Because no pointers were compressed, find(3) walks the exact same 3 -> 2 -> 1 -> 0 chain again (3 hops)!',
      'Step 3 (Repeated Adversary Query): Across m calls to find(3) on a binomial-like rank-k tree of size n = 2^k, total cost is m * log2(n) -> Theta(log n) amortized.',
    ],
    verdictDetail: 'Without path compression, height O(log n) paths are traversed anew on every single query.',
    dsuSteps: [
      {
        stepTitle: 'Rank-3 Chain Before Queries (Height = 3)',
        opLabel: 'Ready: call find(3)',
        actualCost: 0,
        phiBefore: 0,
        phiAfter: 0,
        amortizedCost: 0,
        nodes: [
          { id: 0, x: 140, y: 120, rank: 3, parent: 0, highlight: 'root' },
          { id: 1, x: 320, y: 120, rank: 2, parent: 0 },
          { id: 2, x: 500, y: 120, rank: 1, parent: 1 },
          { id: 3, x: 680, y: 120, rank: 0, parent: 2, highlight: 'active' },
        ],
        edges: [
          { from: 3, to: 2, label: 'parent[3]=2', labelPos: 'above' },
          { from: 2, to: 1, label: 'parent[2]=1', labelPos: 'above' },
          { from: 1, to: 0, label: 'parent[1]=0', labelPos: 'above' },
        ],
      },
      {
        stepTitle: 'Call #1: find(3) Walks 3 Hops, Zero Pointer Updates',
        opLabel: 'find(3) -> 0 (3 hops)',
        actualCost: 3,
        phiBefore: 0,
        phiAfter: 0,
        amortizedCost: 3,
        nodes: [
          { id: 0, x: 140, y: 120, rank: 3, parent: 0, highlight: 'root' },
          { id: 1, x: 320, y: 120, rank: 2, parent: 0, highlight: 'active' },
          { id: 2, x: 500, y: 120, rank: 1, parent: 1, highlight: 'active' },
          { id: 3, x: 680, y: 120, rank: 0, parent: 2, highlight: 'active' },
        ],
        edges: [
          { from: 3, to: 2, label: 'hop 1', labelPos: 'above', tone: 'active' },
          { from: 2, to: 1, label: 'hop 2', labelPos: 'above', tone: 'active' },
          { from: 1, to: 0, label: 'hop 3', labelPos: 'above', tone: 'active' },
        ],
      },
      {
        stepTitle: 'Call #2: find(3) Pays Exact Same 3 Hops Again',
        opLabel: 'find(3) -> 0 (3 hops)',
        actualCost: 3,
        phiBefore: 0,
        phiAfter: 0,
        amortizedCost: 3,
        nodes: [
          { id: 0, x: 140, y: 120, rank: 3, parent: 0, highlight: 'root' },
          { id: 1, x: 320, y: 120, rank: 2, parent: 0, highlight: 'active' },
          { id: 2, x: 500, y: 120, rank: 1, parent: 1, highlight: 'active' },
          { id: 3, x: 680, y: 120, rank: 0, parent: 2, highlight: 'active' },
        ],
        edges: [
          { from: 3, to: 2, label: 'repeat hop 1', labelPos: 'above', tone: 'active' },
          { from: 2, to: 1, label: 'repeat hop 2', labelPos: 'above', tone: 'active' },
          { from: 1, to: 0, label: 'repeat hop 3', labelPos: 'above', tone: 'active' },
        ],
      },
      {
        stepTitle: 'Call #m: Still Depth log2(n) -> Theta(log n) Per Find',
        opLabel: 'm finds = 3m hops',
        actualCost: 3,
        phiBefore: 0,
        phiAfter: 0,
        amortizedCost: 3,
        nodes: [
          { id: 0, x: 140, y: 120, rank: 3, parent: 0, highlight: 'root' },
          { id: 1, x: 320, y: 120, rank: 2, parent: 0, highlight: 'active' },
          { id: 2, x: 500, y: 120, rank: 1, parent: 1, highlight: 'active' },
          { id: 3, x: 680, y: 120, rank: 0, parent: 2, highlight: 'active' },
        ],
        edges: [
          { from: 3, to: 2, label: 'uncompressed', labelPos: 'above', tone: 'active' },
          { from: 2, to: 1, label: 'uncompressed', labelPos: 'above', tone: 'active' },
          { from: 1, to: 0, label: 'uncompressed', labelPos: 'above', tone: 'active' },
        ],
      },
    ],
  },
  'dsu-path-compress': {
    id: 'dsu-path-compress',
    kind: 'dsu',
    shortLabel: '4. DSU Rank + Path Compress',
    title: 'Disjoint-Set Union (Union-by-Rank + Path Compression)',
    formulaNote: 'Path compression pays off depth potential to flatten nodes directly to root',
    questionStem:
      'On the same depth-3 chain (3 -> 2 -> 1 -> 0), we enable Path Compression during find(3) alongside Union-by-Rank. Across any sequence of m Union/Find ops on n elements, what is the tight amortized bound?',
    truth: 'o1',
    truthLabel: 'O(alpha(n)) inverse Ackermann (<= 4)',
    stepSummaries: [
      'Predict the tight amortized bound when Union-by-Rank is combined with Path Compression on find(3).',
      'Step 1 (Ascent): find(3) walks 3 -> 2 -> 1 -> 0 (3 hops) to discover root 0, just like before.',
      'Step 2 (Compression): On unwind, parent[3] and parent[2] are both rewritten directly to root 0! Rank jumps along compressed edges drop tree potential Phi.',
      'Step 3 (Future Queries): Every subsequent find(3) or find(2) finishes in 1 hop. Over m ops, Tarjan proved total cost is O(m * alpha(n)), where alpha(n) <= 4 for all physical n.',
    ],
    verdictDetail: 'Path compression converts one O(log n) traversal into O(1) depth for all nodes on the path -> O(alpha(n)) amortized.',
    dsuSteps: [
      {
        stepTitle: 'Initial Chain With Stored Structural Potential',
        opLabel: 'Ready: find(3) with compression',
        actualCost: 0,
        phiBefore: 4,
        phiAfter: 4,
        amortizedCost: 0,
        nodes: [
          { id: 0, x: 140, y: 125, rank: 3, parent: 0, highlight: 'root' },
          { id: 1, x: 320, y: 125, rank: 2, parent: 0 },
          { id: 2, x: 500, y: 125, rank: 1, parent: 1 },
          { id: 3, x: 680, y: 125, rank: 0, parent: 2, highlight: 'active' },
        ],
        edges: [
          { from: 3, to: 2, label: 'parent[3]=2', labelPos: 'above' },
          { from: 2, to: 1, label: 'parent[2]=1', labelPos: 'above' },
          { from: 1, to: 0, label: 'parent[1]=0', labelPos: 'above' },
        ],
      },
      {
        stepTitle: 'Phase 1: Ascend 3 -> 2 -> 1 -> 0 to Locate Root 0',
        opLabel: 'find(3): locate root = 0',
        actualCost: 3,
        phiBefore: 4,
        phiAfter: 4,
        amortizedCost: 3,
        nodes: [
          { id: 0, x: 140, y: 125, rank: 3, parent: 0, highlight: 'root' },
          { id: 1, x: 320, y: 125, rank: 2, parent: 0, highlight: 'active' },
          { id: 2, x: 500, y: 125, rank: 1, parent: 1, highlight: 'active' },
          { id: 3, x: 680, y: 125, rank: 0, parent: 2, highlight: 'active' },
        ],
        edges: [
          { from: 3, to: 2, label: 'walk 1', labelPos: 'above', tone: 'active' },
          { from: 2, to: 1, label: 'walk 2', labelPos: 'above', tone: 'active' },
          { from: 1, to: 0, label: 'walk 3', labelPos: 'above', tone: 'active' },
        ],
      },
      {
        stepTitle: 'Phase 2: Rewire parent[2]=0 and parent[3]=0 (Phi Drops)',
        opLabel: 'compress: Phi 4 -> 1',
        actualCost: 3,
        phiBefore: 4,
        phiAfter: 1,
        amortizedCost: 0,
        nodes: [
          { id: 0, x: 140, y: 125, rank: 3, parent: 0, highlight: 'root' },
          { id: 1, x: 320, y: 125, rank: 2, parent: 0, highlight: 'compressed' },
          { id: 2, x: 500, y: 125, rank: 1, parent: 0, highlight: 'compressed' },
          { id: 3, x: 680, y: 125, rank: 0, parent: 0, highlight: 'compressed' },
        ],
        edges: [
          { from: 1, to: 0, label: 'parent[1]=0', labelPos: 'above', tone: 'normal' },
          { from: 2, to: 0, label: 'rewired -> 0', labelPos: 'below', tone: 'compressed' },
          { from: 3, to: 0, label: 'rewired -> 0', labelPos: 'above', tone: 'compressed' },
        ],
      },
      {
        stepTitle: 'Next Query: find(3) Takes 1 Hop (O(alpha(n)) Amortized)',
        opLabel: 'find(3) -> 0 (1 hop!)',
        actualCost: 1,
        phiBefore: 1,
        phiAfter: 1,
        amortizedCost: 1,
        nodes: [
          { id: 0, x: 140, y: 125, rank: 3, parent: 0, highlight: 'root' },
          { id: 1, x: 320, y: 125, rank: 2, parent: 0 },
          { id: 2, x: 500, y: 125, rank: 1, parent: 0 },
          { id: 3, x: 680, y: 125, rank: 0, parent: 0, highlight: 'compressed' },
        ],
        edges: [
          { from: 1, to: 0, label: 'depth 1', labelPos: 'above', tone: 'normal' },
          { from: 2, to: 0, label: 'depth 1', labelPos: 'below', tone: 'normal' },
          { from: 3, to: 0, label: '1 hop direct!', labelPos: 'above', tone: 'compressed' },
        ],
      },
    ],
  },
};

const STEP_LABELS = [
  '0. Predict',
  '1. Trigger Op',
  '2. Potential Delta',
  '3. Steady Bound',
] as const;

const PREDICTION_CHOICES: { id: PredictionId; label: string }[] = [
  { id: 'o1', label: 'O(1) / O(alpha(n)) Amortized' },
  { id: 'logn', label: 'Theta(log n) Per Op' },
  { id: 'linear', label: 'Theta(n) Per Op (Broken)' },
];

export function AmortizedPotentialLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('array-doubling');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionId | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const resetLab = () => {
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.algo01-lab-anim',
        { opacity: 0.55, y: 4 },
        {
          opacity: 1,
          y: 0,
          duration: 0.24,
          stagger: 0.03,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step === 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'o1'
    ? 'lab-banner--ok'
    : preset.truth === 'logn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const arraySnap = preset.arraySteps?.[step];
  const dsuSnap = preset.dsuSteps?.[step];

  return (
    <CustomLab
      title="Interactive Potential & Union-Find Analyzer"
      badge="Amortized Lab · POE"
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
            onClick={resetLab}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Presets + Step Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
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

        {/* Step-0 POE Prediction Question Stem directly ABOVE Predict Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.7rem',
            borderColor: 'var(--accent-border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.45rem',
              fontSize: '0.82rem',
              lineHeight: 1.4,
            }}
          >
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{preset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {PREDICTION_CHOICES.map((opt) => (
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

        {/* Visualization Canvas */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.35rem',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.formulaNote}
            </span>
          </div>

          {preset.kind === 'array' && arraySnap && (
            <svg
              viewBox="0 0 840 250"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Dynamic array resizing trace: ${arraySnap.stepTitle}`}
            >
              <rect
                x="10"
                y="8"
                width="820"
                height="234"
                rx="9"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {arraySnap.stepTitle}
              </text>
              <text x="814" y="30" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                {arraySnap.opLabel}
              </text>

              {/* Slots */}
              {arraySnap.slots.map((slot, i) => {
                const slotW = 88;
                const gap = 10;
                const x = 28 + i * (slotW + gap);
                const y = 52;
                const fill =
                  slot.state === 'new'
                    ? 'var(--ok-soft)'
                    : slot.state === 'copied'
                    ? 'var(--warn-soft)'
                    : slot.state === 'filled'
                    ? 'var(--accent-soft)'
                    : 'var(--bg-subtle)';
                const stroke =
                  slot.state === 'new'
                    ? 'var(--ok)'
                    : slot.state === 'copied'
                    ? 'var(--warn)'
                    : slot.state === 'filled'
                    ? 'var(--accent)'
                    : 'var(--border-strong)';
                return (
                  <g key={`slot-${i}`} className="algo01-lab-anim">
                    <rect
                      x={x}
                      y={y}
                      width={slotW}
                      height={54}
                      rx={7}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={1.6}
                      strokeDasharray={slot.state === 'empty' ? '4 3' : undefined}
                    />
                    <text
                      x={x + slotW / 2}
                      y={y + 24}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {slot.label}
                    </text>
                    <text
                      x={x + slotW / 2}
                      y={y + 42}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-muted)"
                    >
                      {slot.state === 'empty' ? `slot[${i}]` : slot.state.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              {/* Potential & Cost Ledger */}
              <rect
                x="28"
                y="128"
                width="784"
                height="96"
                rx="8"
                fill="var(--bg-subtle)"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <text x="46" y="152" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Accounting Ledger: size s = {arraySnap.size} | capacity c = {arraySnap.capacity} | Phi = 2s - c = {arraySnap.phiAfter}
              </text>

              {/* 4 metric pills */}
              {[
                { label: 'c_actual', val: `${arraySnap.actualCost}`, tone: arraySnap.actualCost >= 4 ? 'warn' : 'accent' },
                { label: 'Phi_before', val: `${arraySnap.phiBefore}`, tone: 'purple' },
                { label: 'Delta Phi', val: `${arraySnap.phiAfter - arraySnap.phiBefore >= 0 ? '+' : ''}${arraySnap.phiAfter - arraySnap.phiBefore}`, tone: 'teal' },
                { label: 'c_hat (Amortized)', val: `${arraySnap.amortizedCost}`, tone: arraySnap.amortizedCost <= 3 ? 'ok' : 'danger' },
              ].map((m, idx) => {
                const bx = 46 + idx * 190;
                const by = 166;
                return (
                  <g key={m.label} className="algo01-lab-anim">
                    <rect
                      x={bx}
                      y={by}
                      width="174"
                      height="44"
                      rx="6"
                      fill={`var(--${m.tone}-soft)`}
                      stroke={`var(--${m.tone}-border)`}
                      strokeWidth="1.3"
                    />
                    <text x={bx + 87} y={by + 16} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {m.label}
                    </text>
                    <text x={bx + 87} y={by + 35} textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${m.tone})`}>
                      {m.val}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}

          {preset.kind === 'dsu' && dsuSnap && (
            <svg
              viewBox="0 0 840 275"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Disjoint-Set Union forest trace: ${dsuSnap.stepTitle}`}
            >
              <defs>
                <marker id="algo01-arr-norm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
                </marker>
                <marker id="algo01-arr-act" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
                </marker>
                <marker id="algo01-arr-cmp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              <rect
                x="10"
                y="8"
                width="820"
                height="259"
                rx="9"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {dsuSnap.stepTitle}
              </text>
              <text x="814" y="30" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                {dsuSnap.opLabel}
              </text>

              {/* Edges with label pills positioned strictly ABOVE or BELOW arcs, clear of node rectangles */}
              {dsuSnap.edges.map((edge, idx) => {
                const src = dsuSnap.nodes.find((n) => n.id === edge.from);
                const dst = dsuSnap.nodes.find((n) => n.id === edge.to);
                if (!src || !dst) return null;
                const span = Math.abs(src.x - dst.x);
                const isLong = span > 200;
                const curveOffset = edge.labelPos === 'below' ? (isLong ? 64 : 42) : isLong ? -70 : -46;
                const startX = src.x - 12;
                const endX = dst.x + 12;
                const midX = (startX + endX) / 2;
                const baseY = src.y;
                const ctrlY = baseY + curveOffset;
                const pillY = edge.labelPos === 'below' ? baseY + (isLong ? 50 : 34) : baseY - (isLong ? 64 : 44);
                const stroke =
                  edge.tone === 'compressed'
                    ? 'var(--ok)'
                    : edge.tone === 'active'
                    ? 'var(--warn)'
                    : 'var(--border-strong)';
                const marker =
                  edge.tone === 'compressed'
                    ? 'url(#algo01-arr-cmp)'
                    : edge.tone === 'active'
                    ? 'url(#algo01-arr-act)'
                    : 'url(#algo01-arr-norm)';

                return (
                  <g key={`dsu-edge-${idx}`} className="algo01-lab-anim">
                    <path
                      d={
                        isLong
                          ? `M ${src.x} ${edge.labelPos === 'below' ? baseY + 26 : baseY - 26} Q ${midX} ${ctrlY}, ${dst.x} ${edge.labelPos === 'below' ? baseY + 26 : baseY - 26}`
                          : `M ${src.x - 42} ${baseY} Q ${midX} ${ctrlY}, ${dst.x + 42} ${baseY}`
                      }
                      fill="none"
                      stroke={stroke}
                      strokeWidth={edge.tone === 'normal' ? 1.7 : 2.2}
                      markerEnd={marker}
                    />
                    {edge.label && (
                      <g>
                        <rect
                          x={midX - 52}
                          y={pillY - 11}
                          width="104"
                          height="18"
                          rx="5"
                          fill="var(--bg-subtle)"
                          stroke={stroke}
                          strokeWidth="1"
                        />
                        <text
                          x={midX}
                          y={pillY + 2}
                          textAnchor="middle"
                          fontSize="9.2"
                          fontWeight="650"
                          fontFamily="var(--font-mono)"
                          fill={edge.tone === 'compressed' ? 'var(--ok)' : edge.tone === 'active' ? 'var(--warn)' : 'var(--text-secondary)'}
                        >
                          {edge.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {dsuSnap.nodes.map((node) => {
                const fill =
                  node.highlight === 'root'
                    ? 'var(--purple-soft)'
                    : node.highlight === 'compressed'
                    ? 'var(--ok-soft)'
                    : node.highlight === 'active'
                    ? 'var(--warn-soft)'
                    : 'var(--accent-soft)';
                const stroke =
                  node.highlight === 'root'
                    ? 'var(--purple)'
                    : node.highlight === 'compressed'
                    ? 'var(--ok)'
                    : node.highlight === 'active'
                    ? 'var(--warn)'
                    : 'var(--accent)';
                return (
                  <g key={`dsu-node-${node.id}`} className="algo01-lab-anim">
                    <rect
                      x={node.x - 42}
                      y={node.y - 24}
                      width="84"
                      height="48"
                      rx="8"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth="1.8"
                    />
                    <text
                      x={node.x}
                      y={node.y - 3}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      node {node.id}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 15}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-muted)"
                    >
                      rank={node.rank} p={node.parent}
                    </text>
                  </g>
                );
              })}

              {/* Bottom metrics bar */}
              <rect
                x="26"
                y="206"
                width="788"
                height="48"
                rx="7"
                fill="var(--bg-subtle)"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <text x="44" y="234" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                c_actual = {dsuSnap.actualCost} hops   |   Phi: {dsuSnap.phiBefore} -&gt; {dsuSnap.phiAfter}   |   Amortized c_hat = {dsuSnap.amortizedCost}
              </text>
            </svg>
          )}
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth === 'o1' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth !== 'o1' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.truth === 'logn' ? 'var(--warn)' : 'var(--danger)',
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
                  <strong>Verdict:</strong> {preset.truthLabel} — {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span
                    style={{
                      color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                      fontWeight: 700,
                    }}
                  >
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${
                          PREDICTION_CHOICES.find((c) => c.id === prediction)?.label ?? prediction
                        }) differed`}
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
