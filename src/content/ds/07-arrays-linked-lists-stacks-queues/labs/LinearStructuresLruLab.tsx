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

type LabMode = 'lru' | 'mono';
type LruPresetId = 'lru-hit-promote' | 'lru-update-overwrite' | 'lru-sentinel-bug';
type MonoPresetId = 'mono-stack-nge' | 'mono-deque-window';

interface DllNodeView {
  key: string;
  val: number;
  highlight?: 'target' | 'evict' | 'new' | 'normal';
}

interface HashSlotView {
  key: string;
  target: string;
  status: 'active' | 'evicted' | 'inserted' | 'normal';
}

interface LruStepSnapshot {
  stepLabel: string;
  summary: string;
  nodes: DllNodeView[];
  hashEntries: HashSlotView[];
  pointerOps: string;
  capacity: number;
}

interface LruPreset {
  id: LruPresetId;
  shortLabel: string;
  title: string;
  questionStem: string;
  options: { id: string; label: string }[];
  truth: string;
  verdictNote: string;
  steps: [LruStepSnapshot, LruStepSnapshot, LruStepSnapshot, LruStepSnapshot];
}

const LRU_PRESETS: Record<LruPresetId, LruPreset> = {
  'lru-hit-promote': {
    id: 'lru-hit-promote',
    shortLabel: '1. get(K3) Hit + put(K4)',
    title: 'Capacity-3 LRU Cache: get(K3) Promotes Tail Node Before put(K4, 40)',
    questionStem:
      'The capacity-3 Least Recently Used (LRU) cache holds [MRU: K2, K1, LRU: K3]. After calling get(K3) and then put(K4, 40), which key gets evicted?',
    options: [
      { id: 'k1', label: 'Evict K1' },
      { id: 'k2', label: 'Evict K2' },
      { id: 'k3', label: 'Evict K3' },
    ],
    truth: 'k1',
    verdictNote:
      'get(K3) jumps via HashMap in O(1), unlinks K3 from TAIL.prev, and splices it after HEAD. K1 becomes TAIL.prev (LRU) and is evicted when put(K4, 40) arrives.',
    steps: [
      {
        stepLabel: '1. Initial & Predict',
        summary:
          'Predict: Cache size = 3/3. HEAD.next is MRU (K2); TAIL.prev is LRU (K3). Next operations: get(K3), then put(K4, 40). Commit to a prediction above.',
        capacity: 3,
        nodes: [
          { key: 'K2', val: 20, highlight: 'normal' },
          { key: 'K1', val: 10, highlight: 'normal' },
          { key: 'K3', val: 30, highlight: 'normal' },
        ],
        hashEntries: [
          { key: 'K1', target: 'node(K1)', status: 'normal' },
          { key: 'K2', target: 'node(K2)', status: 'normal' },
          { key: 'K3', target: 'node(K3)', status: 'normal' },
        ],
        pointerOps: 'Initial state: size = 3, cap = 3. LRU victim = TAIL.prev (K3).',
      },
      {
        stepLabel: '2. get(K3) O(1) Lookup',
        summary:
          'HashMap lookup map["K3"] returns node(K3) in O(1) without scanning the list. K3 is currently TAIL.prev, so we prepare to unlink it and move it to HEAD.next.',
        capacity: 3,
        nodes: [
          { key: 'K2', val: 20, highlight: 'normal' },
          { key: 'K1', val: 10, highlight: 'normal' },
          { key: 'K3', val: 30, highlight: 'target' },
        ],
        hashEntries: [
          { key: 'K1', target: 'node(K1)', status: 'normal' },
          { key: 'K2', target: 'node(K2)', status: 'normal' },
          { key: 'K3', target: 'node(K3)', status: 'active' },
        ],
        pointerOps: 'map.find("K3") -> hit (val = 30); unlink(K3): K1.next = TAIL; TAIL.prev = K1.',
      },
      {
        stepLabel: '3. Promote K3 -> Evict K1',
        summary:
          'K3 is spliced at HEAD.next (new MRU), shifting K1 to TAIL.prev! When put(K4, 40) sees size == 3, it evicts victim = TAIL.prev = K1 from both DLL and HashMap.',
        capacity: 3,
        nodes: [
          { key: 'K3', val: 30, highlight: 'target' },
          { key: 'K2', val: 20, highlight: 'normal' },
          { key: 'K1', val: 10, highlight: 'evict' },
        ],
        hashEntries: [
          { key: 'K1', target: 'EVICTED', status: 'evicted' },
          { key: 'K2', target: 'node(K2)', status: 'normal' },
          { key: 'K3', target: 'node(K3)', status: 'active' },
        ],
        pointerOps: 'splice_front(K3): 4 ptr writes; evict(TAIL.prev = K1): map.erase("K1").',
      },
      {
        stepLabel: '4. Insert K4 & Verdict',
        summary:
          'New node [K4:40] is spliced at HEAD.next and registered in map["K4"]. Every step ran in strict O(1) worst-case time (zero list traversals, zero capacity reallocations).',
        capacity: 3,
        nodes: [
          { key: 'K4', val: 40, highlight: 'new' },
          { key: 'K3', val: 30, highlight: 'normal' },
          { key: 'K2', val: 20, highlight: 'normal' },
        ],
        hashEntries: [
          { key: 'K2', target: 'node(K2)', status: 'normal' },
          { key: 'K3', target: 'node(K3)', status: 'normal' },
          { key: 'K4', target: 'node(K4)', status: 'inserted' },
        ],
        pointerOps: 'Final MRU->LRU order: [K4, K3, K2]. Total pointer writes = 12 (O(1)).',
      },
    ],
  },
  'lru-update-overwrite': {
    id: 'lru-update-overwrite',
    shortLabel: '2. put(K1, 99) Overwrite',
    title: 'Capacity-3 LRU Cache: Overwriting Existing Key Must Also Promote to MRU',
    questionStem:
      'Cache holds [MRU: K3, K2, LRU: K1]. We execute put(K1, 99) (updating an existing key) and then put(K4, 40). Which key is evicted?',
    options: [
      { id: 'k1', label: 'Evict K1' },
      { id: 'k2', label: 'Evict K2' },
      { id: 'k3', label: 'Evict K3' },
    ],
    truth: 'k2',
    verdictNote:
      'Updating an existing key via put(K1, 99) refreshes its value AND promotes K1 to HEAD.next. Omitting unlink+push_front on hit is a common production LRU bug that leaves K1 stale at TAIL.prev.',
    steps: [
      {
        stepLabel: '1. Initial & Predict',
        summary:
          'Predict: Cache holds [K3:30, K2:20, K1:10]. Notice K1 is currently at TAIL.prev. Next: put(K1, 99), then put(K4, 40). Predict the evicted key above.',
        capacity: 3,
        nodes: [
          { key: 'K3', val: 30, highlight: 'normal' },
          { key: 'K2', val: 20, highlight: 'normal' },
          { key: 'K1', val: 10, highlight: 'normal' },
        ],
        hashEntries: [
          { key: 'K1', target: 'node(K1)', status: 'normal' },
          { key: 'K2', target: 'node(K2)', status: 'normal' },
          { key: 'K3', target: 'node(K3)', status: 'normal' },
        ],
        pointerOps: 'Initial state: size = 3, cap = 3. K1 sits at TAIL.prev.',
      },
      {
        stepLabel: '2. put(K1, 99) Hit',
        summary:
          'map.find("K1") hits! We update node(K1).val = 99 in place (no allocation, size stays 3) and must unlink K1 to promote it to MRU.',
        capacity: 3,
        nodes: [
          { key: 'K3', val: 30, highlight: 'normal' },
          { key: 'K2', val: 20, highlight: 'normal' },
          { key: 'K1', val: 99, highlight: 'target' },
        ],
        hashEntries: [
          { key: 'K1', target: 'node(K1)', status: 'active' },
          { key: 'K2', target: 'node(K2)', status: 'normal' },
          { key: 'K3', target: 'node(K3)', status: 'normal' },
        ],
        pointerOps: 'node(K1).val = 99; unlink(K1): K2.next = TAIL; TAIL.prev = K2.',
      },
      {
        stepLabel: '3. Promote K1 -> Evict K2',
        summary:
          'With K1 promoted to HEAD.next, K2 becomes TAIL.prev! Now put(K4, 40) checks size == cap (3) and evicts K2 instead of K1.',
        capacity: 3,
        nodes: [
          { key: 'K1', val: 99, highlight: 'target' },
          { key: 'K3', val: 30, highlight: 'normal' },
          { key: 'K2', val: 20, highlight: 'evict' },
        ],
        hashEntries: [
          { key: 'K1', target: 'node(K1)', status: 'active' },
          { key: 'K2', target: 'EVICTED', status: 'evicted' },
          { key: 'K3', target: 'node(K3)', status: 'normal' },
        ],
        pointerOps: 'push_front(K1); victim = TAIL.prev (K2); map.erase("K2").',
      },
      {
        stepLabel: '4. Insert K4 & Verdict',
        summary:
          'K4 enters at HEAD.next. Final order: [K4:40, K1:99, K3:30]. K1 survived because put() overwrites update recency just like get().',
        capacity: 3,
        nodes: [
          { key: 'K4', val: 40, highlight: 'new' },
          { key: 'K1', val: 99, highlight: 'normal' },
          { key: 'K3', val: 30, highlight: 'normal' },
        ],
        hashEntries: [
          { key: 'K1', target: 'node(K1)', status: 'normal' },
          { key: 'K3', target: 'node(K3)', status: 'normal' },
          { key: 'K4', target: 'node(K4)', status: 'inserted' },
        ],
        pointerOps: 'Invariant: Every access (get or hit put) ends with node == HEAD.next.',
      },
    ],
  },
  'lru-sentinel-bug': {
    id: 'lru-sentinel-bug',
    shortLabel: '3. Cap=1 Sentinel Proof',
    title: 'Capacity-1 Edge Case: Dummy HEAD & TAIL Sentinels Eliminate Null Branches',
    questionStem:
      'With capacity = 1 and only [K1:10] in the list, put(K2, 20) evicts K1 and inserts K2. How many if (head == null) or if (tail == null) branches does a sentinel DLL need?',
    options: [
      { id: '0', label: '0 null branches' },
      { id: '2', label: '2 null branches' },
      { id: '4', label: '4 null branches' },
    ],
    truth: '0',
    verdictNote:
      'Because HEAD and TAIL dummy sentinels always exist, unlinking the sole real node K1 leaves HEAD ⇄ TAIL intact (size = 0) with zero null-pointer checks, and inserting K2 runs the identical 4-pointer splice.',
    steps: [
      {
        stepLabel: '1. Initial & Predict',
        summary:
          'Predict: Cap = 1, only [K1:10] sits between dummy HEAD and dummy TAIL. Next: put(K2, 20) must unlink K1 (leaving size = 0 briefly) and insert K2. Predict the null checks needed.',
        capacity: 1,
        nodes: [{ key: 'K1', val: 10, highlight: 'normal' }],
        hashEntries: [{ key: 'K1', target: 'node(K1)', status: 'normal' }],
        pointerOps: 'HEAD.next == K1, K1.prev == HEAD, K1.next == TAIL, TAIL.prev == K1.',
      },
      {
        stepLabel: '2. Unlink Sole Node K1',
        summary:
          'Unlink executes unconditionally: K1.prev.next = K1.next (HEAD.next = TAIL) and K1.next.prev = K1.prev (TAIL.prev = HEAD). Neither K1.prev nor K1.next can ever be null!',
        capacity: 1,
        nodes: [],
        hashEntries: [{ key: 'K1', target: 'EVICTED', status: 'evicted' }],
        pointerOps: 'Empty state invariant holds automatically: HEAD.next == TAIL && TAIL.prev == HEAD.',
      },
      {
        stepLabel: '3. Splice K2 After HEAD',
        summary:
          'push_front(K2) executes the exact same 4 assignments: K2.next = HEAD.next (TAIL); K2.prev = HEAD; HEAD.next.prev = K2; HEAD.next = K2.',
        capacity: 1,
        nodes: [{ key: 'K2', val: 20, highlight: 'new' }],
        hashEntries: [{ key: 'K2', target: 'node(K2)', status: 'inserted' }],
        pointerOps: 'Zero special cases for empty list, 1-element list, head removal, or tail removal.',
      },
      {
        stepLabel: '4. Branch-Free Verdict',
        summary:
          '0 null-pointer branches! Dummy sentinels turn 4 fragile edge cases (empty, single-node, head, tail) into one universal 2-line unlink and 4-line splice.',
        capacity: 1,
        nodes: [{ key: 'K2', val: 20, highlight: 'new' }],
        hashEntries: [{ key: 'K2', target: 'node(K2)', status: 'inserted' }],
        pointerOps: 'Rule: Always allocate permanent HEAD & TAIL sentinels in DLL constructors.',
      },
    ],
  },
};

interface MonoStepSnapshot {
  stepLabel: string;
  summary: string;
  activeIdx: number;
  containerLabel: string;
  containerItems: string[];
  outputItems: string[];
  opCountNote: string;
}

interface MonoPreset {
  id: MonoPresetId;
  shortLabel: string;
  title: string;
  inputArray: number[];
  questionStem: string;
  options: { id: string; label: string }[];
  truth: string;
  verdictNote: string;
  steps: [MonoStepSnapshot, MonoStepSnapshot, MonoStepSnapshot, MonoStepSnapshot];
}

const MONO_PRESETS: Record<MonoPresetId, MonoPreset> = {
  'mono-stack-nge': {
    id: 'mono-stack-nge',
    shortLabel: '1. Monotonic Stack (NGE)',
    title: 'Monotonic Decreasing Stack: Next Greater Element (NGE) on [4, 2, 1, 5, 3]',
    inputArray: [4, 2, 1, 5, 3],
    questionStem:
      'Input A = [4, 2, 1, 5, 3]. When A[3] = 5 arrives at the Monotonic Decreasing Stack holding [4, 2, 1], how many total pops occur across the ENTIRE 5-element run (and what is NGE[0])?',
    options: [
      { id: '3pops-5', label: '3 pops; NGE[0] = 5' },
      { id: '5pops-5', label: '5 pops; NGE[0] = 5' },
      { id: '4pops-neg1', label: '4 pops; NGE[0] = -1' },
    ],
    truth: '3pops-5',
    verdictNote:
      'Each of the 5 elements is pushed once and popped at most once! A[3]=5 pops 1, 2, and 4 (3 pops total across the whole run), resolving NGE[2]=5, NGE[1]=5, and NGE[0]=5 in O(n) total time.',
    steps: [
      {
        stepLabel: '1. Initial & Predict',
        summary:
          'Predict: Array A = [4, 2, 1, 5, 3]. Stack stores unresolved indices in strictly decreasing value order. Commit to your prediction above before stepping.',
        activeIdx: -1,
        containerLabel: 'Monotonic Decreasing Stack (bottom -> top)',
        containerItems: [],
        outputItems: ['?', '?', '?', '?', '?'],
        opCountNote: 'Pushes: 0 · Pops: 0 · Amortized bound: total pops <= n = 5.',
      },
      {
        stepLabel: '2. Push 4, 2, 1 (i = 0..2)',
        summary:
          '4, 2, and 1 arrive in descending order: none is greater than the stack top, so 0 pops occur and Stack = [idx0:4, idx1:2, idx2:1].',
        activeIdx: 2,
        containerLabel: 'Monotonic Decreasing Stack (bottom -> top)',
        containerItems: ['i=0 (4)', 'i=1 (2)', 'i=2 (1)'],
        outputItems: ['?', '?', '?', '?', '?'],
        opCountNote: 'Pushes: 3 · Pops: 0 · Monotonic invariant 4 > 2 > 1 holds.',
      },
      {
        stepLabel: '3. Cascade Pop at A[3] = 5',
        summary:
          'A[3] = 5 triggers 3 pops in one while-loop: pops idx2(1) -> NGE[2]=5; pops idx1(2) -> NGE[1]=5; pops idx0(4) -> NGE[0]=5! Then pushes idx3(5).',
        activeIdx: 3,
        containerLabel: 'Monotonic Decreasing Stack (bottom -> top)',
        containerItems: ['i=3 (5)'],
        outputItems: ['5', '5', '5', '?', '?'],
        opCountNote: 'Pushes: 4 · Pops: 3 (1, 2, 4 popped once and never re-pushed!).',
      },
      {
        stepLabel: '4. Push 3 & Final NGE',
        summary:
          'A[4] = 3 < 5 pushes onto stack without popping. Remaining stack indices [3, 4] have no greater element to their right -> -1. Total: 5 pushes, 3 pops = O(n)!',
        activeIdx: 4,
        containerLabel: 'Monotonic Decreasing Stack (bottom -> top)',
        containerItems: ['i=3 (5)', 'i=4 (3)'],
        outputItems: ['5', '5', '5', '-1', '-1'],
        opCountNote: 'Final total: 5 pushes + 3 pops = 8 stack ops for n = 5 (<= 2n).',
      },
    ],
  },
  'mono-deque-window': {
    id: 'mono-deque-window',
    shortLabel: '2. Circular Deque (Window Max)',
    title: 'Circular Array Deque (Cap = 4, mask = & 3): Sliding-Window Max (k = 3) on [8, 3, 5, 2, 9]',
    inputArray: [8, 3, 5, 2, 9],
    questionStem:
      'A sliding window of width k = 3 scans A = [8, 3, 5, 2, 9] using a monotonic decreasing index deque. When 5 arrives at i = 2, which element is popped from the back, and when is 8 evicted from the front?',
    options: [
      { id: 'pop3-evict3', label: 'Pop 3 at back; evict 8 at i = 3' },
      { id: 'pop8-evict3', label: 'Pop 8 at back; evict 3 at i = 3' },
      { id: 'keep-evict4', label: 'Keep all 3; evict 8 at i = 4' },
    ],
    truth: 'pop3-evict3',
    verdictNote:
      'Because 5 > 3 and arrives later, 3 can never be a window maximum again—so 5 pops 3 from the back. Element 8 stays at the front for window [8,3,5], then expires from the front at i = 3 when window [3,5,2] starts at index 1.',
    steps: [
      {
        stepLabel: '1. Initial & Predict',
        summary:
          'Predict: Circular ring deque of capacity 4 (index & 3 wrap) stores candidate indices in decreasing value order for k = 3. Commit to your prediction above.',
        activeIdx: -1,
        containerLabel: 'Circular Ring Deque (front -> back)',
        containerItems: [],
        outputItems: ['Win0: ?', 'Win1: ?', 'Win2: ?'],
        opCountNote: 'head = 0, tail = 0, mask = 3 (power-of-two modulo without division).',
      },
      {
        stepLabel: '2. Window 0 [8, 3, 5] at i = 2',
        summary:
          'i=0 pushes 8; i=1 pushes 3; i=2 (5) pops 3 from BACK (5 > 3) and pushes 5. Front is i=0 (8), giving Win0 max = 8!',
        activeIdx: 2,
        containerLabel: 'Circular Ring Deque (front -> back)',
        containerItems: ['i=0 (8)', 'i=2 (5)'],
        outputItems: ['Win0: 8', 'Win1: ?', 'Win2: ?'],
        opCountNote: 'Back pop removed 3; deque retains [i=0(8), i=2(5)] in ring slots.',
      },
      {
        stepLabel: '3. Window 1 [3, 5, 2] at i = 3',
        summary:
          'Window [1..3] starts at i - k + 1 = 1! Front i=0 (8) < 1 expires -> pop_front() advances head! Then i=3 (2) pushes at back. Win1 max = front = 5!',
        activeIdx: 3,
        containerLabel: 'Circular Ring Deque (front -> back)',
        containerItems: ['i=2 (5)', 'i=3 (2)'],
        outputItems: ['Win0: 8', 'Win1: 5', 'Win2: ?'],
        opCountNote: 'Front eviction at i = 3: head = (head + 1) & 3.',
      },
      {
        stepLabel: '4. Window 2 [5, 2, 9] at i = 4',
        summary:
          'i=4 (9) is larger than 2 and 5, popping both from the back and pushing i=4 (9). Win2 max = 9. Total ring pushes = 5, total pops = 4 -> O(n) worst-case!',
        activeIdx: 4,
        containerLabel: 'Circular Ring Deque (front -> back)',
        containerItems: ['i=4 (9)'],
        outputItems: ['Win0: 8', 'Win1: 5', 'Win2: 9'],
        opCountNote: 'All 3 windows resolved in O(n) with zero heap node allocations.',
      },
    ],
  },
};

export function LinearStructuresLruLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('lru');
  const [lruPresetId, setLruPresetId] = useState<LruPresetId>('lru-hit-promote');
  const [monoPresetId, setMonoPresetId] = useState<MonoPresetId>('mono-stack-nge');
  const [step, setStep] = useState<number>(0);
  const [lruPred, setLruPred] = useState<string | null>(null);
  const [monoPred, setMonoPred] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const lruPreset = LRU_PRESETS[lruPresetId];
  const monoPreset = MONO_PRESETS[monoPresetId];
  const lruSnap = lruPreset.steps[step] ?? lruPreset.steps[0];
  const monoSnap = monoPreset.steps[step] ?? monoPreset.steps[0];

  const switchMode = (next: LabMode) => {
    setMode(next);
    setStep(0);
    setLruPred(null);
    setMonoPred(null);
  };

  const selectLruPreset = (id: LruPresetId) => {
    setLruPresetId(id);
    setStep(0);
    setLruPred(null);
  };

  const selectMonoPreset = (id: MonoPresetId) => {
    setMonoPresetId(id);
    setStep(0);
    setMonoPred(null);
  };

  const resetCurrent = () => {
    setStep(0);
    setLruPred(null);
    setMonoPred(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.lin-lru-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, lruPresetId, monoPresetId, step, reducedMotion] }
  );

  const showVerdict = step === 3;
  const currentPred = mode === 'lru' ? lruPred : monoPred;
  const currentTruth = mode === 'lru' ? lruPreset.truth : monoPreset.truth;
  const predictionMatched = currentPred !== null && currentPred === currentTruth;

  const bannerClass = !showVerdict
    ? ''
    : predictionMatched || currentPred === null
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  // SVG coordinates for Mode A (LRU DLL + HashMap)
  const sentinelHeadX = 28;
  const sentinelTailX = 708;
  const nodeStartX = 164;
  const nodeGap = 180;

  return (
    <CustomLab
      title="Linear Structures & O(1) LRU Cache Simulator"
      badge="POE Trace Lab"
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
          <span className="slide-counter">{step + 1} / 4</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button type="button" className="step-btn" onClick={resetCurrent} title="Reset to Step 0">
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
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
              className={`step-btn ${mode === 'lru' ? 'active' : ''}`}
              onClick={() => switchMode('lru')}
            >
              Mode A: O(1) LRU Cache (HashMap + DLL)
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'mono' ? 'active' : ''}`}
              onClick={() => switchMode('mono')}
            >
              Mode B: Monotonic Stack &amp; Circular Deque
            </button>
          </div>

          <div className="step-pills">
            {(mode === 'lru' ? lruPreset.steps : monoPreset.steps).map((st, idx) => (
              <button
                key={st.stepLabel}
                type="button"
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {st.stepLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Preset Selector */}
        <div className="step-pills">
          {mode === 'lru'
            ? (Object.keys(LRU_PRESETS) as LruPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${lruPresetId === id ? 'active' : ''}`}
                  onClick={() => selectLruPreset(id)}
                >
                  {LRU_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(MONO_PRESETS) as MonoPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${monoPresetId === id ? 'active' : ''}`}
                  onClick={() => selectMonoPreset(id)}
                >
                  {MONO_PRESETS[id].shortLabel}
                </button>
              ))}
        </div>

        {/* Step-0 POE Prediction Question Stem Directly ABOVE Predict Buttons */}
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
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', lineHeight: 1.4 }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{mode === 'lru' ? lruPreset.questionStem : monoPreset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {(mode === 'lru' ? lruPreset.options : monoPreset.options).map((opt) => {
              const isSelected = currentPred === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => (mode === 'lru' ? setLruPred(opt.id) : setMonoPred(opt.id))}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Trace SVG */}
        {mode === 'lru' ? (
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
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
                {lruPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                cap = {lruSnap.capacity} · size = {lruSnap.nodes.length}
              </span>
            </div>

            <svg
              viewBox="0 0 840 232"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`LRU Cache state diagram for ${lruPreset.title}`}
            >
              <defs>
                <marker id="lru-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker id="lru-arr-prev" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
                </marker>
              </defs>

              {/* Outer DLL Panel */}
              <rect
                x="10"
                y="6"
                width="820"
                height="122"
                rx="9"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <text x="24" y="25" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Doubly Linked List (DLL) with Dummy Sentinels: MRU at HEAD.next, LRU at TAIL.prev
              </text>

              {/* Dummy HEAD */}
              <rect x={sentinelHeadX} y="48" width="96" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
              <text x={sentinelHeadX + 48} y="70" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                HEAD
              </text>
              <text x={sentinelHeadX + 48} y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                (sentinel)
              </text>

              {/* Dummy TAIL */}
              <rect x={sentinelTailX} y="48" width="96" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
              <text x={sentinelTailX + 48} y="70" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                TAIL
              </text>
              <text x={sentinelTailX + 48} y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                (sentinel)
              </text>

              {/* Empty sentinel link when size == 0 */}
              {lruSnap.nodes.length === 0 && (
                <g className="lin-lru-anim">
                  <line x1={sentinelHeadX + 96} y1="68" x2={sentinelTailX} y2="68" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lru-arr-ok)" />
                  <line x1={sentinelTailX} y1="86" x2={sentinelHeadX + 96} y2="86" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#lru-arr-prev)" />
                  <text x="420" y="59" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    HEAD.next = TAIL (size = 0, zero null pointers)
                  </text>
                </g>
              )}

              {/* Active DLL Nodes */}
              {lruSnap.nodes.map((node, idx) => {
                const x = nodeStartX + idx * nodeGap;
                const w = 136;
                const fill =
                  node.highlight === 'evict'
                    ? 'var(--danger-soft)'
                    : node.highlight === 'new'
                    ? 'var(--ok-soft)'
                    : node.highlight === 'target'
                    ? 'var(--accent-soft)'
                    : 'var(--bg-subtle)';
                const stroke =
                  node.highlight === 'evict'
                    ? 'var(--danger)'
                    : node.highlight === 'new'
                    ? 'var(--ok)'
                    : node.highlight === 'target'
                    ? 'var(--accent)'
                    : 'var(--border-strong)';
                const badge =
                  node.highlight === 'evict'
                    ? 'EVICT VICTIM'
                    : idx === 0
                    ? 'MRU'
                    : idx === lruSnap.nodes.length - 1
                    ? 'LRU'
                    : 'MID';
                const badgeColor =
                  node.highlight === 'evict'
                    ? 'var(--danger)'
                    : idx === 0
                    ? 'var(--ok)'
                    : idx === lruSnap.nodes.length - 1
                    ? 'var(--warn)'
                    : 'var(--text-muted)';

                const prevXEnd = idx === 0 ? sentinelHeadX + 96 : nodeStartX + (idx - 1) * nodeGap + w;
                const isLast = idx === lruSnap.nodes.length - 1;

                return (
                  <g key={`${node.key}-${idx}`} className="lin-lru-anim">
                    {/* Incoming from prev */}
                    <line x1={prevXEnd} y1="68" x2={x - 3} y2="68" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#lru-arr-ok)" />
                    <line x1={x} y1="86" x2={prevXEnd + 3} y2="86" stroke="var(--teal)" strokeWidth="1.7" markerEnd="url(#lru-arr-prev)" />

                    {/* Outgoing to TAIL if last */}
                    {isLast && (
                      <>
                        <line x1={x + w} y1="68" x2={sentinelTailX - 3} y2="68" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#lru-arr-ok)" />
                        <line x1={sentinelTailX} y1="86" x2={x + w + 3} y2="86" stroke="var(--teal)" strokeWidth="1.7" markerEnd="url(#lru-arr-prev)" />
                      </>
                    )}

                    {/* Node Box */}
                    <rect x={x} y="48" width={w} height="56" rx="7" fill={fill} stroke={stroke} strokeWidth="1.7" />
                    <text x={x + w / 2} y="69" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {node.key} : {node.val}
                    </text>
                    <text x={x + w / 2} y="87" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      prev ⇄ next
                    </text>
                    {/* Role tag positioned cleanly ABOVE box */}
                    <text x={x + w / 2} y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={badgeColor}>
                      {badge}
                    </text>
                  </g>
                );
              })}

              {/* Bottom Panel: O(1) HashMap Index */}
              <rect
                x="10"
                y="138"
                width="820"
                height="86"
                rx="9"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <text x="24" y="157" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                HashMap&lt;Key, Node*&gt; — O(1) Direct Node Address Lookup
              </text>
              <text x="814" y="157" textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Key -&gt; exact DLL node address
              </text>

              {lruSnap.hashEntries.map((entry, idx) => {
                const bx = 24 + idx * 266;
                const fill =
                  entry.status === 'evicted'
                    ? 'var(--danger-soft)'
                    : entry.status === 'inserted'
                    ? 'var(--ok-soft)'
                    : entry.status === 'active'
                    ? 'var(--accent-soft)'
                    : 'var(--bg-subtle)';
                const stroke =
                  entry.status === 'evicted'
                    ? 'var(--danger)'
                    : entry.status === 'inserted'
                    ? 'var(--ok)'
                    : entry.status === 'active'
                    ? 'var(--accent)'
                    : 'var(--border-strong)';
                return (
                  <g key={`${entry.key}-${idx}`} className="lin-lru-anim">
                    <rect x={bx} y="169" width="250" height="40" rx="6" fill={fill} stroke={stroke} strokeWidth="1.4" />
                    <text x={bx + 14} y="193" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      map[&quot;{entry.key}&quot;]
                    </text>
                    <text x={bx + 236} y="193" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
                      -&gt; {entry.target}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div
              className="mono"
              style={{
                marginTop: '0.35rem',
                padding: '0.28rem 0.5rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                fontSize: '0.73rem',
                color: 'var(--text-secondary)',
              }}
            >
              <strong>Pointer / Map Ops:</strong> {lruSnap.pointerOps}
            </div>
          </div>
        ) : (
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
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
                {monoPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                {monoSnap.opCountNote}
              </span>
            </div>

            <svg
              viewBox="0 0 840 222"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Monotonic structure trace for ${monoPreset.title}`}
            >
              {/* Top: Input Array */}
              <rect x="10" y="6" width="820" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="24" y="24" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Input Array A[0..4] (Contiguous O(1) Index Access)
              </text>
              {monoPreset.inputArray.map((val, i) => {
                const cx = 24 + i * 160;
                const isActive = monoSnap.activeIdx === i;
                const isVisited = monoSnap.activeIdx >= i;
                return (
                  <g key={`in-${i}`} className="lin-lru-anim">
                    <rect
                      x={cx}
                      y="33"
                      width="144"
                      height="35"
                      rx="6"
                      fill={isActive ? 'var(--accent-soft)' : isVisited ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                      stroke={isActive ? 'var(--accent)' : isVisited ? 'var(--ok-border)' : 'var(--border-strong)'}
                      strokeWidth={isActive ? '1.8' : '1.3'}
                    />
                    <text x={cx + 72} y="55" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      A[{i}] = {val}
                    </text>
                  </g>
                );
              })}

              {/* Middle: Monotonic Stack or Circular Deque */}
              <rect x="10" y="86" width="820" height="68" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
              <text x="24" y="105" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {monoSnap.containerLabel}
              </text>
              {monoSnap.containerItems.length === 0 ? (
                <text x="420" y="132" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  [ empty ]
                </text>
              ) : (
                monoSnap.containerItems.map((item, idx) => {
                  const sx = 24 + idx * 152;
                  return (
                    <g key={`${item}-${idx}`} className="lin-lru-anim">
                      <rect x={sx} y="114" width="138" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                      <text x={sx + 69} y="133" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {item}
                      </text>
                    </g>
                  );
                })
              )}

              {/* Bottom: Output Array */}
              <rect x="10" y="162" width="820" height="54" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="24" y="180" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {monoPresetId === 'mono-stack-nge' ? 'Resolved Next Greater Element (NGE[0..4])' : 'Resolved Sliding-Window Maxima (k = 3)'}
              </text>
              {monoSnap.outputItems.map((out, idx) => {
                const count = monoSnap.outputItems.length;
                const slotW = count === 5 ? 144 : 250;
                const gap = count === 5 ? 160 : 266;
                const ox = 24 + idx * gap;
                const resolved = !out.endsWith('?');
                return (
                  <g key={`out-${idx}`} className="lin-lru-anim">
                    <rect
                      x={ox}
                      y="187"
                      width={slotW}
                      height="22"
                      rx="5"
                      fill={resolved ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                      stroke={resolved ? 'var(--ok-border)' : 'var(--border-strong)'}
                    />
                    <text
                      x={ox + slotW / 2}
                      y="202"
                      textAnchor="middle"
                      fontSize="10.2"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={resolved ? 'var(--ok)' : 'var(--text-muted)'}
                    >
                      {monoPresetId === 'mono-stack-nge' ? `NGE[${idx}] = ${out}` : out}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        )}

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (predictionMatched || currentPred === null) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && currentPred !== null && !predictionMatched && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{mode === 'lru' ? lruSnap.stepLabel : monoSnap.stepLabel}:</strong>{' '}
                {mode === 'lru' ? lruSnap.summary : monoSnap.summary}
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
                <span>{mode === 'lru' ? lruPreset.verdictNote : monoPreset.verdictNote}</span>
                {currentPred !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--warn)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — inspect Step 2–3 above'}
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
