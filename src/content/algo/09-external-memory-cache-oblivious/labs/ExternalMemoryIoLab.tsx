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

type LabMode = 'external-memory' | 'cache-oblivious';

type EmPresetId = 'k-way-merge' | 'replacement-selection' | 'page-cache-vs-direct';
type EmPrediction = 'one-pass' | 'seven-passes' | 'two-m' | 'avoid-double-buf';

type CoPresetId = 'z-order-transpose' | 'k-funnel-merger' | 'veb-tree-layout';
type CoPrediction = 'n2-over-b' | 'm-ge-b2' | 'log-b-n' | 'log-2-n';

interface EmBar {
  label: string;
  detail: string;
  pct: number;
  valueText: string;
  tone: 'ok' | 'warn' | 'danger' | 'accent';
}

interface EmPreset {
  id: EmPresetId;
  shortLabel: string;
  title: string;
  modelBadge: string;
  kind: 'merge' | 'snowplow' | 'pagecache';
  bars: EmBar[];
  edgePillTop: string;
  edgePillBottom: string;
  questionStem: string;
  options: { id: EmPrediction; label: string }[];
  truth: EmPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

interface CoPreset {
  id: CoPresetId;
  shortLabel: string;
  title: string;
  modelBadge: string;
  kind: 'transpose' | 'funnel' | 'veb';
  questionStem: string;
  options: { id: CoPrediction; label: string }[];
  truth: CoPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

const EM_PRESETS: Record<EmPresetId, EmPreset> = {
  'k-way-merge': {
    id: 'k-way-merge',
    shortLabel: '1. k-Way Merge (M/B = 1,000)',
    title: 'External Merge Sort: N = 10⁸ Records, Memory M = 10⁶, Block B = 10³',
    modelBadge: 'Aggarwal–Vitter (M, B) · Run Fan-In k = M/B − 1 = 999',
    kind: 'merge',
    bars: [
      {
        label: 'k-Way Merge (k = 999 inputs + 1 output)',
        detail: 'Phase 1 emits 100 runs of size M; ⌈log₉₉₉(100)⌉ = 1 merge pass',
        pct: 25,
        valueText: '200,000 block I/Os',
        tone: 'ok',
      },
      {
        label: '2-Way Merge (binary fan-in k = 2)',
        detail: 'Phase 1 emits 100 runs; ⌈log₂(100)⌉ = 7 full read+write passes!',
        pct: 100,
        valueText: '800,000 block I/Os',
        tone: 'danger',
      },
    ],
    edgePillTop: 'k = M/B − 1 = 999 input buffers + 1 output buffer = 1,000 blocks in Random-Access Memory (RAM)',
    edgePillBottom: '100 sorted runs ≤ 999 ⇒ single pass finishes entire sort!',
    questionStem:
      'Predict: Given N = 10⁸ records, memory M = 10⁶ records, and block size B = 10³ records (M/B = 1,000), how many full k-way merge passes follow run generation when fan-in k = M/B − 1 = 999?',
    options: [
      { id: 'one-pass', label: '1 merge pass' },
      { id: 'seven-passes', label: '7 merge passes' },
      { id: 'two-m', label: '100 merge passes' },
      { id: 'avoid-double-buf', label: '1,000 merge passes' },
    ],
    truth: 'one-pass',
    stepSummaries: [
      'Inspect the (M, B) budget: N/M = 100 initial sorted runs, and M/B = 1,000 memory blocks available during merging.',
      'Observe: Dedicating 1 block as the output buffer leaves k = M/B − 1 = 999 simultaneous input stream buffers. Since 100 runs ≤ 999, ALL 100 runs merge in 1 pass instead of ⌈log₂ 100⌉ = 7 binary passes!',
      'Explain: Maximizing merge fan-in to Θ(M/B) shrinks pass count from log₂(N/M) to log_{M/B}(N/M), hitting the Aggarwal–Vitter Θ((N/B) log_{M/B}(N/B)) I/O lower bound.',
    ],
    verdict: '100 runs ≤ 999 input buffers ⇒ 1 merge pass (4× fewer total block transfers than binary merge)',
  },
  'replacement-selection': {
    id: 'replacement-selection',
    shortLabel: '2. Replacement Selection',
    title: 'Replacement Selection (Snowplow): Heap Capacity M = 3 on [14, 6, 22, 3, 18, 9, 25, 4]',
    modelBadge: 'Min-Heap + Frozen Partition inside M Slots',
    kind: 'snowplow',
    bars: [
      {
        label: 'Naive In-Memory Sort-Flush',
        detail: 'Reads M = 3 items, sorts, flushes: [6,14,22], [3,9,18], [4,25]',
        pct: 55,
        valueText: '3 runs (len ≤ M)',
        tone: 'warn',
      },
      {
        label: 'Replacement Selection (Snowplow)',
        detail: 'Run 1 emits [6, 14, 18, 22, 25] (len 5 > M!); Run 2 emits [3, 4, 9]',
        pct: 92,
        valueText: '2 runs (E[len] = 2M)',
        tone: 'ok',
      },
    ],
    edgePillTop: 'Active Heap: keys ≥ last_out join Run 1; smaller keys freeze for Run 2',
    edgePillBottom: 'Knuth snowplow theorem: uniform random keys average 2M run length',
    questionStem:
      'Predict: On uniformly random keys using an in-memory priority queue of capacity M, what expected sorted run length does Replacement Selection produce?',
    options: [
      { id: 'two-m', label: '2M records' },
      { id: 'one-pass', label: 'M records' },
      { id: 'seven-passes', label: 'M / 2 records' },
      { id: 'avoid-double-buf', label: 'M log₂ M records' },
    ],
    truth: 'two-m',
    stepSummaries: [
      'Watch how the M = 3 priority queue partitions incoming keys into Active (≥ last_out) vs. Frozen (< last_out).',
      'Observe: Outputting 6 admits 3 (frozen), then 14 admits 18 (active!), 18 admits 9 (frozen), 22 admits 25 (active!), yielding Run 1 = [6, 14, 18, 22, 25] of length 5 from only M = 3 slots.',
      'Explain: By Knuth’s snowplow analogy, a snowplow sweeping a circular track of circumference M encounters snow falling behind and ahead at equal rates—doubling expected run length to 2M and halving initial run count.',
    ],
    verdict: 'Expected run length = 2M on uniform keys (and up to N on nearly sorted streams)',
  },
  'page-cache-vs-direct': {
    id: 'page-cache-vs-direct',
    shortLabel: '3. Page Cache vs. O_DIRECT',
    title: 'Operating System (OS) Page Cache vs. Direct Input/Output (O_DIRECT) Buffer Pool',
    modelBadge: 'Kernel Writeback Stalls vs. Explicit User-Space DMA Ring',
    kind: 'pagecache',
    bars: [
      {
        label: 'Buffered I/O (OS Page Cache)',
        detail: 'Copies blocks twice (NVMe → kernel page cache → user M) + writeback bursts',
        pct: 100,
        valueText: '2× RAM + tail stalls',
        tone: 'danger',
      },
      {
        label: 'O_DIRECT + User Double-Buffer',
        detail: 'Direct Memory Access (DMA) straight to aligned user M-pool + async prefetch',
        pct: 48,
        valueText: '1× RAM + smooth I/O',
        tone: 'ok',
      },
    ],
    edgePillTop: 'Buffered path: kernel caches runs you already hold in user merge buffers',
    edgePillBottom: 'O_DIRECT path: bypasses page cache; explicit M-budget prevents swap storms',
    questionStem:
      'Predict: When an external sort engine already manages an explicit M-byte merge buffer pool in user space, why does switching from buffered OS I/O to O_DIRECT improve tail latency and memory efficiency?',
    options: [
      { id: 'avoid-double-buf', label: 'Avoids double buffering & OS writeback stalls' },
      { id: 'one-pass', label: 'Eliminates physical block size B on SSD' },
      { id: 'seven-passes', label: 'Turns disk seeks into O(1) RAM pointers' },
      { id: 'two-m', label: 'Converts k-way sort into cache-oblivious' },
    ],
    truth: 'avoid-double-buf',
    stepSummaries: [
      'Compare the two data paths between Non-Volatile Memory Express (NVMe) Solid-State Drive (SSD) blocks and the user-space k-way merge heap.',
      'Observe: Buffered write()/read() copies temporary run files into the OS page cache—doubling RAM consumption, evicting hot application pages, and triggering sudden dirty-page flush stalls.',
      'Explain: O_DIRECT transfers aligned B-byte blocks directly between storage and the user-space buffer pool via Direct Memory Access (DMA), letting asynchronous double-buffering overlap compute with I/O.',
    ],
    verdict: 'O_DIRECT eliminates kernel double-buffering, LRU pollution, and unpredictable dirty-page stalls',
  },
};

const CO_PRESETS: Record<CoPresetId, CoPreset> = {
  'z-order-transpose': {
    id: 'z-order-transpose',
    shortLabel: '1. Matrix Transpose (Z-Order)',
    title: 'Cache-Oblivious N × N Matrix Transpose (No M, B Parameters in Code)',
    modelBadge: '4-Quadrant Divide-and-Conquer vs. Naive Row/Column Loops',
    kind: 'transpose',
    questionStem:
      'Predict: For an N × N row-major matrix where N ≫ M/B (each column access evicts cache lines before reuse), how many block transfers (cache misses) does recursive cache-oblivious transpose incur vs. naive loop transpose?',
    options: [
      { id: 'n2-over-b', label: 'O(N² / B) vs. Θ(N²)' },
      { id: 'm-ge-b2', label: 'O(N log N) vs. Θ(N²)' },
      { id: 'log-b-n', label: 'O(N² / B²) vs. Θ(N² / B)' },
      { id: 'log-2-n', label: 'O(N / B) vs. Θ(N)' },
    ],
    truth: 'n2-over-b',
    stepSummaries: [
      'Compare scanning row i of A while writing scattered column i of Aᵀ against recursively splitting A into four (N/2) × (N/2) quadrants.',
      'Observe: Naive column writes touch N distinct B-element blocks per row, thrashing cache for Θ(N²) misses. Recursive quadrant splitting continues automatically until a base b × b tile (with b = Θ(√M)) fits entirely in cache M.',
      'Explain: Each b × b tile loads O(b²/B + b) blocks; under Tall Cache M = Ω(B²), b ≥ B so b²/B ≥ b, paying O(b²/B) per tile and O(N²/B) overall—simultaneously optimal at L1, L2, L3, and SSD!',
    ],
    verdict: 'Recursive 4-way transpose achieves O(1 + N²/B) misses without knowing M or B',
  },
  'k-funnel-merger': {
    id: 'k-funnel-merger',
    shortLabel: '2. k-Funnel Merger (M ≥ B²)',
    title: 'Cache-Oblivious k-Funnel Merger & Tall-Cache Threshold',
    modelBadge: 'Recursive √k-Mergers · Space S(k) = O(k²) · Output k³',
    kind: 'funnel',
    questionStem:
      'Predict: For a k-funnel merger occupying O(k²) buffer space and outputting k³ items to match the optimal external-memory sorting bound without knowing M or B, what tall-cache relation between M and B is required?',
    options: [
      { id: 'm-ge-b2', label: 'M = Ω(B²) (Tall Cache)' },
      { id: 'n2-over-b', label: 'M = O(B) (Single Block)' },
      { id: 'log-b-n', label: 'M = Ω(N / B) (Full Input)' },
      { id: 'log-2-n', label: 'M = Θ(log₂ B) (Tiny Cache)' },
    ],
    truth: 'm-ge-b2',
    stepSummaries: [
      'Examine the k = 16 funnel: 4 leaf √k-mergers write into buffers of size 2k^(3/2) feeding a root √k-merger.',
      'Observe: Choose the largest recursive sub-funnel fitting inside cache: space S(k) = O(k²) ≤ cM sets k = Θ(√M). To pin ≥ 1 block of size B for every one of its k input streams, cache must satisfy k·B ≤ M.',
      'Explain: Substituting k = Θ(√M) into k·B ≤ M gives √M·B ≤ M ⇔ M = Ω(B²)! Under this tall-cache property, log_M N = Θ(log_{M/B}(N/B)), matching Aggarwal–Vitter sort(N) cache-obliviously.',
    ],
    verdict: 'Tall Cache M = Ω(B²) guarantees a k = Θ(√M) sub-funnel holds one B-block per input stream',
  },
  'veb-tree-layout': {
    id: 'veb-tree-layout',
    shortLabel: '3. Static vEB Tree Layout',
    title: 'Static van Emde Boas (vEB) Height-Halving Layout vs. Breadth-First Search (BFS)',
    modelBadge: 'N = 15 Nodes · Block Size B = 3 · Search Target Node 14',
    kind: 'veb',
    questionStem:
      'Predict: For a static complete binary search tree of N nodes stored with unknown block size B, how many block transfers does a root-to-leaf search incur under the recursive van Emde Boas (vEB) layout vs. Breadth-First Search (BFS) heap layout?',
    options: [
      { id: 'log-b-n', label: 'O(log_B N) vs. O(log₂ N)' },
      { id: 'log-2-n', label: 'O(log₂ N) vs. O(N / B)' },
      { id: 'n2-over-b', label: 'O(1) vs. O(log_B N)' },
      { id: 'm-ge-b2', label: 'O(N / B) vs. O(log₂ N)' },
    ],
    truth: 'log-b-n',
    stepSummaries: [
      'Trace the root-to-leaf path [0 → 2 → 6 → 14] across flat memory blocks of size B = 3 under BFS order vs. vEB order.',
      'Observe: BFS puts [0,1,2], [3,4,5], [6,7,8], [9,10,11], [12,13,14]—jumping across 3 distinct blocks ([0,1,2], [6,7,8], [12,13,14]) and growing to Θ(log₂ N) misses at scale. vEB groups top [0,1,2] and bottom subtree [6,13,14] into only 2 blocks!',
      'Explain: Recursive height-halving stops at subtrees of size ≤ B (height Θ(log₂ B)), so every contiguous subtree fits in ≤ 2 blocks of size B—packing log₂ B search steps per block for O(log_B N) I/Os.',
    ],
    verdict: 'Static vEB packs Θ(log₂ B) tree levels per B-block ⇒ O(log_B N) misses without knowing B',
  },
};

const STEP_LABELS = ['0. Predict', '1. Observe Trace', '2. Explain'] as const;

export function ExternalMemoryIoLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('external-memory');
  const [emPresetId, setEmPresetId] = useState<EmPresetId>('k-way-merge');
  const [coPresetId, setCoPresetId] = useState<CoPresetId>('z-order-transpose');
  const [step, setStep] = useState<number>(0);
  const [emPred, setEmPred] = useState<EmPrediction | null>(null);
  const [coPred, setCoPred] = useState<CoPrediction | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const emPreset = EM_PRESETS[emPresetId];
  const coPreset = CO_PRESETS[coPresetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.algo9-lab-anim',
        { opacity: 0.52, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, step, emPresetId, coPresetId, reducedMotion] }
  );

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
    setEmPred(null);
    setCoPred(null);
  };

  const selectEmPreset = (id: EmPresetId) => {
    setEmPresetId(id);
    setStep(0);
    setEmPred(null);
  };

  const selectCoPreset = (id: CoPresetId) => {
    setCoPresetId(id);
    setStep(0);
    setCoPred(null);
  };

  const showObserve = step >= 1;
  const showExplain = step >= 2;
  const hasPred = mode === 'external-memory' ? emPred !== null : coPred !== null;
  const matched =
    mode === 'external-memory' ? emPred === emPreset.truth : coPred === coPreset.truth;

  const bannerClass = !showExplain
    ? ''
    : !hasPred || matched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  const toneColor = (tone: EmBar['tone']) =>
    tone === 'ok'
      ? 'var(--ok)'
      : tone === 'warn'
      ? 'var(--warn)'
      : tone === 'danger'
      ? 'var(--danger)'
      : 'var(--accent)';

  const toneSoft = (tone: EmBar['tone']) =>
    tone === 'ok'
      ? 'var(--ok-soft)'
      : tone === 'warn'
      ? 'var(--warn-soft)'
      : tone === 'danger'
      ? 'var(--danger-soft)'
      : 'var(--accent-soft)';

  const toneBorder = (tone: EmBar['tone']) =>
    tone === 'ok'
      ? 'var(--ok-border)'
      : tone === 'warn'
      ? 'var(--warn-border)'
      : tone === 'danger'
      ? 'var(--danger-border)'
      : 'var(--accent-border)';

  const snowplowTrace = [
    { step: '1. Pop 6', heap: '[6, 14, 22]', frozen: '[]', inKey: '3 (< 6 → freeze!)', out: '6' },
    { step: '2. Pop 14', heap: '[14, 22]', frozen: '[3]', inKey: '18 (≥ 14 → active)', out: '6, 14' },
    { step: '3. Pop 18', heap: '[18, 22]', frozen: '[3]', inKey: '9 (< 18 → freeze!)', out: '6, 14, 18' },
    { step: '4. Pop 22', heap: '[22]', frozen: '[3, 9]', inKey: '25 (≥ 22 → active)', out: '6, 14, 18, 22' },
    { step: '5. Pop 25', heap: '[25]', frozen: '[3, 9]', inKey: '4 (< 25 → Run 2)', out: 'Run1: [6,14,18,22,25]' },
  ];

  const vebNodes = [
    { id: 0, x: 245, y: 58, topTree: true, onPath: true },
    { id: 1, x: 155, y: 112, topTree: true, onPath: false },
    { id: 2, x: 335, y: 112, topTree: true, onPath: true },
    { id: 3, x: 110, y: 168, topTree: false, onPath: false },
    { id: 4, x: 200, y: 168, topTree: false, onPath: false },
    { id: 5, x: 290, y: 168, topTree: false, onPath: false },
    { id: 6, x: 380, y: 168, topTree: false, onPath: true },
    { id: 13, x: 356, y: 222, topTree: false, onPath: false },
    { id: 14, x: 404, y: 222, topTree: false, onPath: true },
  ];

  return (
    <CustomLab
      title="Interactive Lab: External-Memory (M, B) Sorting & Cache-Oblivious Layouts"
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
              setEmPred(null);
              setCoPred(null);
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
              className={`step-btn ${mode === 'external-memory' ? 'active' : ''}`}
              onClick={() => switchMode('external-memory')}
            >
              Mode A: (M, B) Sorting &amp; Input/Output (I/O)
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'cache-oblivious' ? 'active' : ''}`}
              onClick={() => switchMode('cache-oblivious')}
            >
              Mode B: Cache-Oblivious &amp; van Emde Boas (vEB)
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
          {mode === 'external-memory'
            ? (Object.keys(EM_PRESETS) as EmPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${emPresetId === id ? 'active' : ''}`}
                  onClick={() => selectEmPreset(id)}
                >
                  {EM_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(CO_PRESETS) as CoPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${coPresetId === id ? 'active' : ''}`}
                  onClick={() => selectCoPreset(id)}
                >
                  {CO_PRESETS[id].shortLabel}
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
            <span>{mode === 'external-memory' ? emPreset.questionStem : coPreset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {mode === 'external-memory'
              ? emPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${emPred === opt.id ? 'active' : ''}`}
                    onClick={() => setEmPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))
              : coPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${coPred === opt.id ? 'active' : ''}`}
                    onClick={() => setCoPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
          </div>
        </div>

        {/* Visualization Panel */}
        {mode === 'external-memory' ? (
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
                {emPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>
                {emPreset.modelBadge}
              </span>
            </div>

            <svg
              viewBox="0 0 840 296"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`External memory trace diagram for ${emPreset.title}`}
            >
              <defs>
                <marker
                  id="algo9-lab-arr-ok"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker
                  id="algo9-lab-arr-accent"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              <rect
                x="10"
                y="8"
                width="820"
                height="280"
                rx="10"
                fill="var(--bg-subtle)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />

              {/* Edge-label pills clear above trace area */}
              <rect x="26" y="20" width="788" height="24" rx="12" fill="var(--accent-soft)" stroke="var(--accent-border)" />
              <text x="420" y="36" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {emPreset.edgePillTop}
              </text>

              {emPreset.kind === 'snowplow' && showObserve ? (
                <g className="algo9-lab-anim">
                  <text x="28" y="64" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Snowplow Execution Trace (Heap M = 3 slots; initial heap loaded with [6, 14, 22])
                  </text>
                  {snowplowTrace.map((row, idx) => {
                    const y = 74 + idx * 34;
                    return (
                      <g key={row.step}>
                        <rect x="26" y={y} width="788" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                        <text x="38" y={y + 18} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                          {row.step}
                        </text>
                        <text x="148" y={y + 18} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
                          Active: {row.heap}
                        </text>
                        <text x="315" y={y + 18} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
                          Frozen: {row.frozen}
                        </text>
                        <text x="458" y={y + 18} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                          {row.inKey}
                        </text>
                        <text x="650" y={y + 18} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          {row.out}
                        </text>
                      </g>
                    );
                  })}
                </g>
              ) : (
                emPreset.bars.map((bar, idx) => {
                  const y = 58 + idx * 92;
                  const fillW = showObserve ? Math.max(24, Math.round((bar.pct / 100) * 530)) : 24;
                  const color = toneColor(bar.tone);
                  return (
                    <g key={bar.label} className="algo9-lab-anim">
                      <rect
                        x="26"
                        y={y}
                        width="788"
                        height="76"
                        rx="8"
                        fill="var(--bg-elevated)"
                        stroke={showObserve ? toneBorder(bar.tone) : 'var(--border)'}
                        strokeWidth="1.4"
                      />
                      <text x="44" y={y + 23} fontSize="11.2" fontWeight="700" fill="var(--text)">
                        {bar.label}
                      </text>
                      <text x="44" y={y + 41} fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {showObserve ? bar.detail : 'Lock in your prediction above, then advance to Step 1 to compare.'}
                      </text>

                      <rect
                        x="44"
                        y={y + 50}
                        width="530"
                        height="16"
                        rx="5"
                        fill="var(--bg-subtle)"
                        stroke="var(--border)"
                      />
                      <rect
                        x="44"
                        y={y + 50}
                        width={fillW}
                        height="16"
                        rx="5"
                        fill={showObserve ? toneSoft(bar.tone) : 'var(--border)'}
                        stroke={showObserve ? color : 'var(--border-strong)'}
                        strokeWidth="1.3"
                      />

                      <rect
                        x="592"
                        y={y + 22}
                        width="206"
                        height="36"
                        rx="6"
                        fill={showObserve ? toneSoft(bar.tone) : 'var(--bg-subtle)'}
                        stroke={showObserve ? toneBorder(bar.tone) : 'var(--border)'}
                      />
                      <text
                        x="695"
                        y={y + 44}
                        textAnchor="middle"
                        fontSize="10.8"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={showObserve ? color : 'var(--text-muted)'}
                      >
                        {showObserve ? bar.valueText : '??? (Step 0)'}
                      </text>
                    </g>
                  );
                })
              )}

              {/* Bottom pill clear below bars */}
              <rect x="26" y="250" width="788" height="24" rx="12" fill="var(--ok-soft)" stroke="var(--ok-border)" />
              <text x="420" y="266" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                {showObserve ? emPreset.edgePillBottom : 'Step 0 (Predict): Commit an answer above before revealing costs'}
              </text>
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
                {coPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>
                {coPreset.modelBadge}
              </span>
            </div>

            <svg
              viewBox="0 0 840 316"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Cache-oblivious algorithm diagram for ${coPreset.title}`}
            >
              <defs>
                <marker
                  id="algo9-co-arr-accent"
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
                  id="algo9-co-arr-ok"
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
                height="300"
                rx="10"
                fill="var(--bg-subtle)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />

              {coPreset.kind === 'transpose' && (
                <g className="algo9-lab-anim">
                  {/* Left: Naive loop transpose */}
                  <rect x="26" y="24" width="382" height="232" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
                  <text x="42" y="47" fontSize="11.4" fontWeight="700" fill="var(--danger)">
                    A. Naive Loop Transpose (Θ(N²) Cache Misses)
                  </text>
                  <text x="42" y="65" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Row read hits B items/block; column write misses EVERY step!
                  </text>
                  {[0, 1, 2, 3].map((r) =>
                    [0, 1, 2, 3].map((c) => {
                      const cx = 56 + c * 42;
                      const cy = 84 + r * 32;
                      const activeCol = showObserve && c === 1;
                      return (
                        <rect
                          key={`nv-${r}-${c}`}
                          x={cx}
                          y={cy}
                          width="36"
                          height="26"
                          rx="4"
                          fill={activeCol ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                          stroke={activeCol ? 'var(--danger)' : 'var(--border)'}
                        />
                      );
                    })
                  )}
                  <text x="242" y="122" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Stride = N elements
                  </text>
                  <text x="242" y="142" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showObserve ? '1 miss per write ⇒ Θ(N²)' : 'Predict miss count above'}
                  </text>
                  <rect x="42" y="218" width="350" height="24" rx="12" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                  <text x="217" y="234" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    {showObserve ? 'Column line evicted before next row reaches it' : 'Thrashing when N > M/B'}
                  </text>

                  {/* Right: Recursive Z-order quadrant transpose */}
                  <rect x="432" y="24" width="382" height="232" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                  <text x="448" y="47" fontSize="11.4" fontWeight="700" fill="var(--ok)">
                    B. Recursive 4-Quadrant Transpose (O(N²/B) Misses)
                  </text>
                  <text x="448" y="65" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Splits into Q₁₁, Q₁₂, Q₂₁, Q₂₂ until base b×b fits in M
                  </text>
                  {[
                    { label: 'Q₁₁ (diag)', x: 462, y: 84, tone: 'ok' },
                    { label: 'Q₁₂ ↔ Q₂₁', x: 562, y: 84, tone: 'accent' },
                    { label: 'Q₂₁ ↔ Q₁₂', x: 462, y: 146, tone: 'accent' },
                    { label: 'Q₂₂ (diag)', x: 562, y: 146, tone: 'ok' },
                  ].map((q) => (
                    <g key={q.label}>
                      <rect
                        x={q.x}
                        y={q.y}
                        width="92"
                        height="54"
                        rx="6"
                        fill={showObserve ? `var(--${q.tone}-soft)` : 'var(--bg-subtle)'}
                        stroke={showObserve ? `var(--${q.tone})` : 'var(--border-strong)'}
                        strokeWidth="1.5"
                      />
                      <text
                        x={q.x + 46}
                        y={q.y + 31}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        {q.label}
                      </text>
                    </g>
                  ))}
                  <text x="670" y="114" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Base b ≤ √(cM)
                  </text>
                  <text x="670" y="134" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {showObserve ? 'Tile fits in cache!' : 'Zero M/B constants'}
                  </text>
                  <rect x="448" y="218" width="350" height="24" rx="12" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="623" y="234" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showObserve ? 'Optimal O(1 + N²/B) across L1, L2, L3 & SSD' : 'Cache-oblivious divide & conquer'}
                  </text>
                </g>
              )}

              {coPreset.kind === 'funnel' && (
                <g className="algo9-lab-anim">
                  {/* Edge label pill clear above root */}
                  <rect x="190" y="22" width="460" height="24" rx="12" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                  <text x="420" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    k = 16 Funnel: √k = 4 Leaf Mergers → Buffers (size 2k^(3/2)) → Root 4-Merger
                  </text>

                  {/* 4 leaf sqrt(k)-mergers */}
                  {[0, 1, 2, 3].map((i) => {
                    const lx = 58 + i * 192;
                    return (
                      <g key={`leaf-${i}`}>
                        <rect
                          x={lx}
                          y="178"
                          width="148"
                          height="50"
                          rx="8"
                          fill="var(--bg-elevated)"
                          stroke="var(--accent)"
                          strokeWidth="1.5"
                        />
                        <text x={lx + 74} y="200" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          √k-Merger #{i + 1}
                        </text>
                        <text x={lx + 74} y="217" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                          4 input streams
                        </text>
                        <line
                          x1={lx + 74}
                          y1="178"
                          x2={420 + (i - 1.5) * 40}
                          y2="120"
                          stroke="var(--ok)"
                          strokeWidth="1.8"
                          markerEnd="url(#algo9-co-arr-ok)"
                        />
                      </g>
                    );
                  })}

                  {/* Buffer label pill cleanly positioned on connector midpoint */}
                  <rect x="260" y="136" width="320" height="22" rx="11" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                  <text x="420" y="151" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showObserve ? '4 intermediate buffers × 2k^(3/2) ⇒ S(k) = O(k²)' : 'Intermediate circular buffers'}
                  </text>

                  {/* Root sqrt(k)-merger */}
                  <rect x="300" y="64" width="240" height="54" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
                  <text x="420" y="87" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Root √k-Merger (4-way)
                  </text>
                  <text x="420" y="105" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
                    {showObserve ? 'Base sub-funnel: k = Θ(√M) & M = Ω(B²)' : 'Outputs k³ sorted elements'}
                  </text>

                  <rect x="44" y="248" width="752" height="24" rx="12" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                  <text x="420" y="264" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    {showObserve
                      ? 'Tall Cache M = Ω(B²) ⇒ k = Θ(√M) holds 1 block of size B for every one of k streams'
                      : 'Lock in your prediction on the tall-cache requirement M vs. B'}
                  </text>
                </g>
              )}

              {coPreset.kind === 'veb' && (
                <g className="algo9-lab-anim">
                  {/* Top pill */}
                  <rect x="26" y="20" width="788" height="22" rx="11" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                  <text x="420" y="35" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    Tree Search Path [0 → 2 → 6 → 14] · Block Size B = 3 Nodes
                  </text>

                  {/* Tree edges */}
                  {[
                    [0, 1],
                    [0, 2],
                    [1, 3],
                    [1, 4],
                    [2, 5],
                    [2, 6],
                    [6, 13],
                    [6, 14],
                  ].map(([u, v]) => {
                    const nu = vebNodes.find((n) => n.id === u);
                    const nv = vebNodes.find((n) => n.id === v);
                    if (!nu || !nv) return null;
                    const pathEdge = nu.onPath && nv.onPath && showObserve;
                    return (
                      <line
                        key={`edge-${u}-${v}`}
                        x1={nu.x}
                        y1={nu.y}
                        x2={nv.x}
                        y2={nv.y}
                        stroke={pathEdge ? 'var(--ok)' : 'var(--border-strong)'}
                        strokeWidth={pathEdge ? 2.4 : 1.3}
                      />
                    );
                  })}

                  {/* Top subtree highlight box */}
                  <rect
                    x="122"
                    y="40"
                    width="248"
                    height="90"
                    rx="10"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.4"
                    strokeDasharray="5 3"
                  />
                  {/* Bottom right subtree highlight box */}
                  <rect
                    x="334"
                    y="148"
                    width="94"
                    height="94"
                    rx="10"
                    fill="none"
                    stroke="var(--ok)"
                    strokeWidth="1.4"
                    strokeDasharray="5 3"
                  />

                  {vebNodes.map((n) => (
                    <g key={`node-${n.id}`}>
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r="14"
                        fill={
                          n.onPath && showObserve
                            ? 'var(--ok-soft)'
                            : n.topTree
                            ? 'var(--accent-soft)'
                            : 'var(--bg-elevated)'
                        }
                        stroke={
                          n.onPath && showObserve
                            ? 'var(--ok)'
                            : n.topTree
                            ? 'var(--accent)'
                            : 'var(--border-strong)'
                        }
                        strokeWidth="1.7"
                      />
                      <text
                        x={n.x}
                        y={n.y + 4}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        {n.id}
                      </text>
                    </g>
                  ))}

                  {/* Right panel: Memory Block Layout Comparison */}
                  <rect x="462" y="52" width="352" height="196" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                  <text x="478" y="74" fontSize="11" fontWeight="700" fill="var(--text)">
                    Flat Array Layout (Block Size B = 3)
                  </text>

                  <text x="478" y="100" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    1. Breadth-First Search (BFS) Order:
                  </text>
                  <rect x="478" y="108" width="320" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                  <text x="638" y="126" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
                    [0,1,2] | [3,4,5] | [6,7,8] | [9,10,11] | [12,13,14]
                  </text>
                  <text x="478" y="150" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
                    {showObserve ? 'Path touches 3 blocks (scales as Θ(log₂ N))' : 'Predict BFS vs. vEB misses'}
                  </text>

                  <text x="478" y="178" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    2. Static van Emde Boas (vEB) Order:
                  </text>
                  <rect x="478" y="186" width="320" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="638" y="204" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
                    [0,1,2] | [3,7,8] | [4,9,10] | [5,11,12] | [6,13,14]
                  </text>
                  <text x="478" y="228" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showObserve ? 'Path touches ONLY 2 blocks (scales as O(log_B N))' : 'Recursive height halving'}
                  </text>
                </g>
              )}

              {/* Bottom caption pill for all CO modes */}
              <rect x="26" y="274" width="788" height="22" rx="11" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="420" y="289" textAnchor="middle" fontSize="9.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showObserve
                  ? coPreset.verdict
                  : 'Step 0 (Predict): Choose the asymptotic bound above, then advance to Observe Trace'}
              </text>
            </svg>
          </div>
        )}

        {/* Step Summary / Explain Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {showExplain ? (
              !hasPred || matched ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : null}
            <div>
              <strong>{STEP_LABELS[step]}:</strong>{' '}
              {mode === 'external-memory'
                ? emPreset.stepSummaries[step]
                : coPreset.stepSummaries[step]}
              {showExplain && (
                <div style={{ marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                  Verdict:{' '}
                  {mode === 'external-memory' ? emPreset.verdict : coPreset.verdict}
                  {hasPred && !matched && (
                    <span style={{ color: 'var(--warn)', marginLeft: '0.5rem' }}>
                      (Your Step-0 prediction differed — compare the step-by-step trace above!)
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
