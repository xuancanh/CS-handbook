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

type PresetId = 'quicksort-dnf' | 'radix-lsd' | 'dfs-edges' | 'tarjan-lowlink';
type TarjanMode = 'scc' | 'bridge';
type PredictionChoice = 'a' | 'b' | 'c';

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Active Pass / Discovery',
  '3. Boundary / Lowlink Update',
  '4. Final Output & Verdict',
] as const;

interface ArrayStepSnapshot {
  arr: number[];
  /** Highlight roles by index */
  ltRange?: [number, number];
  eqRange?: [number, number];
  gtRange?: [number, number];
  activeIndices?: number[];
  activeDigitPos?: number; // 0=ones, 1=tens, 2=hundreds
  pointerNote: string;
  summary: string;
}

const QS_STEPS: ArrayStepSnapshot[] = [
  {
    arr: [5, 2, 5, 8, 5, 1, 5],
    activeIndices: [0],
    pointerNote: 'pivot = 5, lt = 0, i = 0, gt = 6',
    summary:
      'Initial unsorted array with heavy duplicate pivot keys (four 5s). Standard 2-way Lomuto partition lumps equal keys on one side; 3-way Dutch National Flag (DNF) isolates [lt..gt] in the middle.',
  },
  {
    arr: [2, 5, 5, 5, 5, 1, 8],
    ltRange: [0, 0],
    eqRange: [1, 4],
    gtRange: [6, 6],
    activeIndices: [5],
    pointerNote: 'lt = 1, i = 5 (arr[5]=1 < 5), gt = 5',
    summary:
      'Mid-scan: 2 moved left (lt=1); 8 swapped with tail arr[6]=5 and gt decremented to 5; equal 5s sit in [1..4]. Next step swaps arr[5]=1 with arr[lt=1]=5.',
  },
  {
    arr: [2, 1, 5, 5, 5, 5, 8],
    ltRange: [0, 1],
    eqRange: [2, 5],
    gtRange: [6, 6],
    activeIndices: [2, 3, 4, 5],
    pointerNote: 'i = 6 > gt = 5 → loop terminates!',
    summary:
      'Partition finished in 1 linear pass: < 5 occupies [0..1], == 5 occupies [2..5], and > 5 occupies [6..6].',
  },
  {
    arr: [2, 1, 5, 5, 5, 5, 8],
    ltRange: [0, 1],
    eqRange: [2, 5],
    gtRange: [6, 6],
    pointerNote: 'Recurse only on [0..1] and [6..6]; 0 calls on [2..5]',
    summary:
      'Verdict: All four pivot-equal elements occupy [2..5] and require 0 recursive calls—preventing O(n²) degradation on all-equal or low-cardinality keys.',
  },
];

const RADIX_STEPS: ArrayStepSnapshot[] = [
  {
    arr: [329, 457, 657, 839, 436, 720, 355],
    pointerNote: 'Input (7 keys, 3 decimal digits each, d = 3, k = 10)',
    summary:
      'Unsorted 3-digit keys. Least Significant Digit (LSD) Radix Sort avoids key-to-key comparisons completely—running stable Counting Sort once per digit from right to left.',
  },
  {
    arr: [720, 355, 436, 457, 657, 329, 839],
    activeDigitPos: 0,
    activeIndices: [3, 4],
    pointerNote: 'Pass 1 (Ones digit 10⁰): stable bucket order 0,5,6,7,7,9,9',
    summary:
      'Ones digit pass: 457 precedes 657 because Counting Sort preserves input order on ties (digit 7).',
  },
  {
    arr: [720, 329, 436, 839, 355, 457, 657],
    activeDigitPos: 1,
    activeIndices: [5, 6],
    pointerNote: 'Pass 2 (Tens digit 10¹): 2,2,3,3,5,5,5 — ties keep Pass 1 order!',
    summary:
      'Tens digit pass: 355, 457, and 657 all share tens digit 5. Because Pass 1 sorted their ones digits (5 < 7) and Counting Sort is stable, 457 remains strictly before 657!',
  },
  {
    arr: [329, 355, 436, 457, 657, 720, 839],
    activeDigitPos: 2,
    ltRange: [0, 6],
    pointerNote: 'Pass 3 (Hundreds digit 10²): fully sorted in Θ(d·(n + k))',
    summary:
      'Verdict: 457 stays before 657 after Pass 2 due to stability, ensuring Pass 3 yields the exact total order [329, 355, 436, 457, 657, 720, 839] in O(d(n+k)) linear passes.',
  },
];

interface GraphNodeLayout {
  id: string;
  x: number;
  y: number;
}

interface DfsEdge {
  from: string;
  to: string;
  kind: 'tree' | 'back' | 'cross' | 'forward';
  revealStep: number;
}

const DFS_NODES: GraphNodeLayout[] = [
  { id: 'A', x: 150, y: 120 },
  { id: 'B', x: 340, y: 64 },
  { id: 'D', x: 530, y: 64 },
  { id: 'C', x: 340, y: 184 },
  { id: 'E', x: 530, y: 184 },
];

const DFS_EDGES: DfsEdge[] = [
  { from: 'A', to: 'B', kind: 'tree', revealStep: 1 },
  { from: 'B', to: 'D', kind: 'tree', revealStep: 1 },
  { from: 'D', to: 'A', kind: 'back', revealStep: 1 },
  { from: 'D', to: 'E', kind: 'tree', revealStep: 1 },
  { from: 'A', to: 'C', kind: 'tree', revealStep: 2 },
  { from: 'C', to: 'E', kind: 'cross', revealStep: 2 },
  { from: 'A', to: 'D', kind: 'forward', revealStep: 3 },
];

const DFS_TIMESTAMPS: Array<Record<string, { d?: number; f?: number; color: 'white' | 'gray' | 'black' }>> = [
  {
    A: { color: 'white' },
    B: { color: 'white' },
    C: { color: 'white' },
    D: { color: 'white' },
    E: { color: 'white' },
  },
  {
    A: { d: 1, color: 'gray' },
    B: { d: 2, color: 'gray' },
    D: { d: 3, color: 'gray' },
    E: { d: 4, f: 5, color: 'black' },
    C: { color: 'white' },
  },
  {
    A: { d: 1, color: 'gray' },
    B: { d: 2, f: 7, color: 'black' },
    D: { d: 3, f: 6, color: 'black' },
    E: { d: 4, f: 5, color: 'black' },
    C: { d: 8, f: 9, color: 'black' },
  },
  {
    A: { d: 1, f: 10, color: 'black' },
    B: { d: 2, f: 7, color: 'black' },
    D: { d: 3, f: 6, color: 'black' },
    E: { d: 4, f: 5, color: 'black' },
    C: { d: 8, f: 9, color: 'black' },
  },
];

const DFS_SUMMARIES = [
  'Directed graph starting Depth-First Search (DFS) at A (visiting neighbors in alphabetical order). Observe all vertices initially unvisited (WHITE).',
  'DFS explores A → B → D: edge D → A hits GRAY ancestor A (Back edge → cycle!), then explores D → E and finishes E [4, 5].',
  'After B and D finish, A explores C (d[C]=8). Edge C → E sees E already BLACK with [4, 5] strictly before d[C]=8 → Cross edge!',
  'Finally, A inspects A → D: D is BLACK with [3, 6] nested inside A’s [1, 10] → Forward edge. All 4 DFS edge classes are uniquely classified by (d, f) parenthesis intervals.',
];

const TARJAN_NODES: GraphNodeLayout[] = [
  { id: '0', x: 110, y: 120 },
  { id: '1', x: 245, y: 60 },
  { id: '2', x: 245, y: 180 },
  { id: '3', x: 445, y: 120 },
  { id: '4', x: 595, y: 60 },
  { id: '5', x: 595, y: 180 },
];

interface TarjanEdge {
  from: string;
  to: string;
  isBridge?: boolean;
  isBack?: boolean;
}

const TARJAN_EDGES: TarjanEdge[] = [
  { from: '0', to: '1' },
  { from: '1', to: '2' },
  { from: '2', to: '0', isBack: true },
  { from: '2', to: '3', isBridge: true },
  { from: '3', to: '4' },
  { from: '4', to: '5' },
  { from: '5', to: '3', isBack: true },
];

const TARJAN_STATES_SCC = [
  {
    stack: [] as string[],
    sccs: [] as string[][],
    vals: {} as Record<string, { disc: number; low: number }>,
    summary:
      '6-node directed graph with edges 0→1→2→0, 2→3, and 3→4→5→3. Predict which Strongly Connected Component (SCC) root pops first when DFS runs from 0.',
  },
  {
    stack: ['0', '1', '2', '3', '4', '5'],
    sccs: [] as string[][],
    vals: {
      '0': { disc: 0, low: 0 },
      '1': { disc: 1, low: 1 },
      '2': { disc: 2, low: 0 },
      '3': { disc: 3, low: 3 },
      '4': { disc: 4, low: 4 },
      '5': { disc: 5, low: 3 },
    },
    summary:
      'DFS reaches 5: back-edge 2→0 lowered low[2]=0, and back-edge 5→3 lowers low[5] = min(5, disc[3]) = 3. Active Tarjan stack: [0, 1, 2, 3, 4, 5].',
  },
  {
    stack: ['0', '1', '2'],
    sccs: [['3', '4', '5']],
    vals: {
      '0': { disc: 0, low: 0 },
      '1': { disc: 1, low: 0 },
      '2': { disc: 2, low: 0 },
      '3': { disc: 3, low: 3 },
      '4': { disc: 4, low: 3 },
      '5': { disc: 5, low: 3 },
    },
    summary:
      'Unwinding 5 → 4 → 3 propagates low=3 to vertex 3. Since low[3] == disc[3] == 3, Tarjan pops {3, 4, 5} as SCC #1! Then 2→1→0 propagate low=0.',
  },
  {
    stack: [] as string[],
    sccs: [['3', '4', '5'], ['0', '1', '2']],
    vals: {
      '0': { disc: 0, low: 0 },
      '1': { disc: 1, low: 0 },
      '2': { disc: 2, low: 0 },
      '3': { disc: 3, low: 3 },
      '4': { disc: 4, low: 3 },
      '5': { disc: 5, low: 3 },
    },
    summary:
      'Verdict: Vertex 3 satisfies low[3] == disc[3] first and pops {3, 4, 5}, then Vertex 0 satisfies low[0] == disc[0] and pops {0, 1, 2}. Condensation DAG: {0,1,2} → {3,4,5}.',
  },
];

const TARJAN_STATES_BRIDGE = [
  {
    highlightBridge: false,
    vals: {} as Record<string, { disc: number; low: number }>,
    summary:
      'Undirected view of the same 6-node network. Edge (2, 3) connects two triangles. Predict what low[3] > disc[2] proves when DFS backtracks from 3 to 2.',
  },
  {
    highlightBridge: false,
    vals: {
      '0': { disc: 0, low: 0 },
      '1': { disc: 1, low: 1 },
      '2': { disc: 2, low: 0 },
      '3': { disc: 3, low: 3 },
      '4': { disc: 4, low: 4 },
      '5': { disc: 5, low: 3 },
    },
    summary:
      'DFS explores 0—1—2—3—4—5: back-edge (2, 0) sets low[2]=0, and back-edge (5, 3) sets low[5]=3 (ignoring parent edges).',
  },
  {
    highlightBridge: true,
    vals: {
      '0': { disc: 0, low: 0 },
      '1': { disc: 1, low: 0 },
      '2': { disc: 2, low: 0 },
      '3': { disc: 3, low: 3 },
      '4': { disc: 4, low: 3 },
      '5': { disc: 5, low: 3 },
    },
    summary:
      'Returning from child v=3 to parent u=2: low[3] = 3 > disc[2] = 2! No edge from {3, 4, 5} bypasses (2, 3) to reach an ancestor of 3.',
  },
  {
    highlightBridge: true,
    vals: {
      '0': { disc: 0, low: 0 },
      '1': { disc: 1, low: 0 },
      '2': { disc: 2, low: 0 },
      '3': { disc: 3, low: 3 },
      '4': { disc: 4, low: 3 },
      '5': { disc: 5, low: 3 },
    },
    summary:
      'Verdict: low[3] > disc[2] proves (2, 3) is a Bridge (Single Point of Failure, SPOF) and vertices 2 & 3 are Articulation Points whose failure splits the network.',
  },
];

interface PredictionSpec {
  question: string;
  options: Array<{ id: PredictionChoice; label: string }>;
  correct: PredictionChoice;
}

function getPredictionSpec(presetId: PresetId, tarjanMode: TarjanMode): PredictionSpec {
  if (presetId === 'quicksort-dnf') {
    return {
      question:
        'Prediction Question: After 3-way Dutch National Flag partitioning on pivot p = 5, which index range holds all pivot-equal elements and how many recursive calls remain on it?',
      options: [
        { id: 'a', label: '[0..3], 2 recursive calls' },
        { id: 'b', label: '[2..5], 0 recursive calls' },
        { id: 'c', label: '[3..6], 1 recursive call' },
      ],
      correct: 'b',
    };
  }
  if (presetId === 'radix-lsd') {
    return {
      question:
        'Prediction Question: After Pass 2 (tens digit) of stable LSD Radix Sort, what is the relative order of 457 and 657—and why?',
      options: [
        { id: 'a', label: '457 before 657 (stability keeps Pass 1 tie-break)' },
        { id: 'b', label: '657 before 457 (reversed on equal tens digit 5)' },
        { id: 'c', label: '457 and 657 merge regardless of stability' },
      ],
      correct: 'a',
    };
  }
  if (presetId === 'dfs-edges') {
    return {
      question:
        'Prediction Question: In DFS from A (alphabetical neighbors), edge C → E finds E already finished with [d, f] = [4, 5] while C was discovered at d[C] = 8. What edge type is C → E?',
      options: [
        { id: 'a', label: 'Back edge (proves a cycle)' },
        { id: 'b', label: 'Forward edge (descendant shortcut)' },
        { id: 'c', label: 'Cross edge (disjoint intervals, f[E] < d[C])' },
      ],
      correct: 'c',
    };
  }
  if (tarjanMode === 'scc') {
    return {
      question:
        'Prediction Question: As Tarjan’s single-pass DFS explores 0 → 1 → 2 → 3 → 4 → 5 → 3, which vertex first satisfies low[u] == disc[u] and pops an SCC from the stack?',
      options: [
        { id: 'a', label: 'Vertex 0 pops {0, 1, 2, 3, 4, 5}' },
        { id: 'b', label: 'Vertex 3 pops {3, 4, 5}, then Vertex 0 pops {0, 1, 2}' },
        { id: 'c', label: 'Vertex 2 pops {2, 3, 4, 5}' },
      ],
      correct: 'b',
    };
  }
  return {
    question:
      'Prediction Question: Treating those edges as undirected, when DFS returns from child v = 3 (low[3] = 3) to parent u = 2 (disc[2] = 2), what does low[3] > disc[2] prove?',
    options: [
      { id: 'a', label: 'Edge (2, 3) lies inside a 2-edge-connected cycle' },
      { id: 'b', label: 'Edge (2, 3) is a Bridge (SPOF) whose removal disconnects the graph' },
      { id: 'c', label: 'Vertex 3 is an isolated leaf' },
    ],
    correct: 'b',
  };
}

function getEdgeVector(from: GraphNodeLayout, to: GraphNodeLayout, r = 24) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  return {
    x1: from.x + ux * (r + 2),
    y1: from.y + uy * (r + 2),
    x2: to.x - ux * (r + 6),
    y2: to.y - uy * (r + 6),
  };
}

export function SortingAndGraphTraversalLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('quicksort-dnf');
  const [tarjanMode, setTarjanMode] = useState<TarjanMode>('scc');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const selectTarjanMode = (mode: TarjanMode) => {
    setTarjanMode(mode);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.sg-anim-target',
        { opacity: 0.58, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, tarjanMode, reducedMotion] }
  );

  const predSpec = getPredictionSpec(presetId, tarjanMode);
  const showVerdict = step === 3;
  const predictionMatched = prediction !== null && prediction === predSpec.correct;
  const correctLabel = predSpec.options.find((o) => o.id === predSpec.correct)?.label ?? '';

  const activeSummary =
    presetId === 'quicksort-dnf'
      ? QS_STEPS[step].summary
      : presetId === 'radix-lsd'
      ? RADIX_STEPS[step].summary
      : presetId === 'dfs-edges'
      ? DFS_SUMMARIES[step]
      : tarjanMode === 'scc'
      ? TARJAN_STATES_SCC[step].summary
      : TARJAN_STATES_BRIDGE[step].summary;

  return (
    <CustomLab
      title="Interactive Lab: Sorting Partitions, Radix Passes, DFS Timestamps & Tarjan Lowlink"
      badge="Step-0 POE · Sorting & Graphs"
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
        {/* Preset Selector */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills">
            {(
              [
                ['quicksort-dnf', '1. Quicksort 3-Way DNF'],
                ['radix-lsd', '2. LSD Radix (Base 10)'],
                ['dfs-edges', '3. DFS Timestamps & Edges'],
                ['tarjan-lowlink', '4. Tarjan Lowlink (SCC / Bridge)'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${presetId === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {label}
              </button>
            ))}
          </div>

          {presetId === 'tarjan-lowlink' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Mode:
              </span>
              <button
                type="button"
                className={`step-btn ${tarjanMode === 'scc' ? 'active' : ''}`}
                onClick={() => selectTarjanMode('scc')}
              >
                Directed SCC
              </button>
              <button
                type="button"
                className={`step-btn ${tarjanMode === 'bridge' ? 'active' : ''}`}
                onClick={() => selectTarjanMode('bridge')}
              >
                Undirected Bridge
              </button>
            </div>
          )}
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
            padding: '0.6rem 0.85rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ fontSize: '0.84rem', fontWeight: 650, color: 'var(--text)' }}>
            {predSpec.question}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {predSpec.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                <span className="mono" style={{ fontWeight: 700 }}>
                  {opt.id.toUpperCase()}.
                </span>{' '}
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Visual Canvas */}
        <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
          {(presetId === 'quicksort-dnf' || presetId === 'radix-lsd') && (
            <ArrayStageSvg
              mode={presetId}
              snapshot={presetId === 'quicksort-dnf' ? QS_STEPS[step] : RADIX_STEPS[step]}
            />
          )}

          {presetId === 'dfs-edges' && <DfsStageSvg step={step} />}

          {presetId === 'tarjan-lowlink' && (
            <TarjanStageSvg step={step} mode={tarjanMode} />
          )}
        </div>

        {/* Step Summary & Verdict Banner */}
        <div
          className={`lab-banner ${
            !showVerdict
              ? ''
              : prediction === null || predictionMatched
              ? 'lab-banner--ok'
              : 'lab-banner--warn'
          }`}
          style={{ fontSize: '0.84rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (prediction === null || predictionMatched) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && prediction !== null && !predictionMatched && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {activeSummary}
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
                  <strong>Expected Answer ({predSpec.correct.toUpperCase()}):</strong> {correctLabel}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${prediction.toUpperCase()}) differed`}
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

function ArrayStageSvg({
  mode,
  snapshot,
}: {
  mode: 'quicksort-dnf' | 'radix-lsd';
  snapshot: ArrayStepSnapshot;
}) {
  const n = snapshot.arr.length;
  const boxW = 86;
  const gap = 14;
  const totalW = n * boxW + (n - 1) * gap;
  const startX = (820 - totalW) / 2;

  return (
    <svg
      viewBox="0 0 820 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label={
        mode === 'quicksort-dnf'
          ? '3-Way Dutch National Flag Quicksort partition trace'
          : 'Least Significant Digit (LSD) Radix Sort trace'
      }
    >
      <text x="20" y="24" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {snapshot.pointerNote}
      </text>

      {snapshot.arr.map((val, idx) => {
        const x = startX + idx * (boxW + gap);
        const y = 52;
        const inLt = snapshot.ltRange && idx >= snapshot.ltRange[0] && idx <= snapshot.ltRange[1];
        const inEq = snapshot.eqRange && idx >= snapshot.eqRange[0] && idx <= snapshot.eqRange[1];
        const inGt = snapshot.gtRange && idx >= snapshot.gtRange[0] && idx <= snapshot.gtRange[1];
        const isActive = snapshot.activeIndices?.includes(idx);

        const fill = inEq
          ? 'var(--ok-soft)'
          : inLt
          ? 'var(--accent-soft)'
          : inGt
          ? 'var(--purple-soft)'
          : isActive
          ? 'var(--warn-soft)'
          : 'var(--bg-elevated)';
        const stroke = inEq
          ? 'var(--ok)'
          : inLt
          ? 'var(--accent)'
          : inGt
          ? 'var(--purple)'
          : isActive
          ? 'var(--warn)'
          : 'var(--border-strong)';

        const sVal = String(val);

        return (
          <g key={`cell-${idx}`} className="sg-anim-target">
            <text
              x={x + boxW / 2}
              y={44}
              textAnchor="middle"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fill="var(--text-muted)"
            >
              [{idx}]
            </text>
            <rect
              x={x}
              y={y}
              width={boxW}
              height={58}
              rx={8}
              fill={fill}
              stroke={stroke}
              strokeWidth={isActive ? 2.4 : 1.7}
            />
            {mode === 'radix-lsd' && snapshot.activeDigitPos !== undefined ? (
              <text
                x={x + boxW / 2}
                y={y + 36}
                textAnchor="middle"
                fontSize="19"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
              >
                {sVal.split('').map((ch, cIdx) => {
                  const posFromRight = sVal.length - 1 - cIdx;
                  const highlight = posFromRight === snapshot.activeDigitPos;
                  return (
                    <tspan
                      key={cIdx}
                      fill={highlight ? 'var(--accent)' : 'var(--text)'}
                      textDecoration={highlight ? 'underline' : undefined}
                    >
                      {ch}
                    </tspan>
                  );
                })}
              </text>
            ) : (
              <text
                x={x + boxW / 2}
                y={y + 36}
                textAnchor="middle"
                fontSize="19"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
              >
                {val}
              </text>
            )}
          </g>
        );
      })}

      {/* Partition Band Pills (clear below boxes) */}
      {mode === 'quicksort-dnf' && snapshot.ltRange && (
        <g>
          <rect
            x={startX + snapshot.ltRange[0] * (boxW + gap)}
            y={128}
            width={(snapshot.ltRange[1] - snapshot.ltRange[0] + 1) * boxW + (snapshot.ltRange[1] - snapshot.ltRange[0]) * gap}
            height={26}
            rx={6}
            fill="var(--accent-soft)"
            stroke="var(--accent-border)"
          />
          <text
            x={
              startX +
              snapshot.ltRange[0] * (boxW + gap) +
              ((snapshot.ltRange[1] - snapshot.ltRange[0] + 1) * boxW + (snapshot.ltRange[1] - snapshot.ltRange[0]) * gap) / 2
            }
            y={145}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--accent)"
          >
            &lt; 5 (recurse)
          </text>
        </g>
      )}
      {mode === 'quicksort-dnf' && snapshot.eqRange && (
        <g>
          <rect
            x={startX + snapshot.eqRange[0] * (boxW + gap)}
            y={128}
            width={(snapshot.eqRange[1] - snapshot.eqRange[0] + 1) * boxW + (snapshot.eqRange[1] - snapshot.eqRange[0]) * gap}
            height={26}
            rx={6}
            fill="var(--ok-soft)"
            stroke="var(--ok-border)"
          />
          <text
            x={
              startX +
              snapshot.eqRange[0] * (boxW + gap) +
              ((snapshot.eqRange[1] - snapshot.eqRange[0] + 1) * boxW + (snapshot.eqRange[1] - snapshot.eqRange[0]) * gap) / 2
            }
            y={145}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--ok)"
          >
            == 5 (DONE: 0 recursive calls)
          </text>
        </g>
      )}
      {mode === 'quicksort-dnf' && snapshot.gtRange && (
        <g>
          <rect
            x={startX + snapshot.gtRange[0] * (boxW + gap)}
            y={128}
            width={boxW}
            height={26}
            rx={6}
            fill="var(--purple-soft)"
            stroke="var(--purple-border)"
          />
          <text
            x={startX + snapshot.gtRange[0] * (boxW + gap) + boxW / 2}
            y={145}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--purple)"
          >
            &gt; 5
          </text>
        </g>
      )}

      {mode === 'radix-lsd' && (
        <text x="410" y="150" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          Stability Invariant: equal digits retain previous pass order (457 stays before 657 on tens digit 5)
        </text>
      )}
    </svg>
  );
}

function DfsStageSvg({ step }: { step: number }) {
  const ts = DFS_TIMESTAMPS[step];

  return (
    <svg
      viewBox="0 0 820 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DFS discovery and finish timestamps with Tree, Back, Cross, and Forward edge classification"
    >
      <defs>
        <marker id="sg-arr-tree" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sg-arr-back" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="sg-arr-cross" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="sg-arr-fwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Legend strip on right */}
      <rect x="618" y="14" width="186" height="214" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="632" y="36" fontSize="10.8" fontWeight="700" fill="var(--text)">
        DFS Edge Legend
      </text>
      {[
        { y: 60, color: 'var(--accent)', label: 'Tree: WHITE target' },
        { y: 88, color: 'var(--danger)', label: 'Back: GRAY ancestor' },
        { y: 116, color: 'var(--purple)', label: 'Cross: BLACK disjoint' },
        { y: 144, color: 'var(--ok)', label: 'Forward: BLACK child' },
      ].map((item) => (
        <g key={item.label}>
          <line x1="632" y1={item.y - 4} x2="656" y2={item.y - 4} stroke={item.color} strokeWidth="2.4" />
          <text x="664" y={item.y} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {item.label}
          </text>
        </g>
      ))}
      <text x="632" y="182" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Node states:
      </text>
      <text x="632" y="200" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        GRAY = active on stack
      </text>
      <text x="632" y="216" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        BLACK = finished [d, f]
      </text>

      {/* Edges */}
      {DFS_EDGES.map((edge) => {
        const src = DFS_NODES.find((n) => n.id === edge.from)!;
        const dst = DFS_NODES.find((n) => n.id === edge.to)!;
        const revealed = step >= edge.revealStep;
        const color = !revealed
          ? 'var(--border-strong)'
          : edge.kind === 'tree'
          ? 'var(--accent)'
          : edge.kind === 'back'
          ? 'var(--danger)'
          : edge.kind === 'cross'
          ? 'var(--purple)'
          : 'var(--ok)';
        const marker = !revealed
          ? undefined
          : edge.kind === 'tree'
          ? 'url(#sg-arr-tree)'
          : edge.kind === 'back'
          ? 'url(#sg-arr-back)'
          : edge.kind === 'cross'
          ? 'url(#sg-arr-cross)'
          : 'url(#sg-arr-fwd)';

        if (edge.from === 'D' && edge.to === 'A') {
          // Curved back edge above A-B-D
          return (
            <g key={`${edge.from}-${edge.to}`} className="sg-anim-target">
              <path
                d={`M ${src.x - 10} ${src.y - 24} Q 340 -6 ${dst.x + 10} ${dst.y - 24}`}
                fill="none"
                stroke={color}
                strokeWidth={revealed ? 2.2 : 1.3}
                strokeDasharray={revealed ? '5 3' : '2 3'}
                markerEnd={marker}
              />
              {revealed && (
                <rect x="294" y="10" width="92" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
              )}
              {revealed && (
                <text x="340" y="22" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  BACK (D→A)
                </text>
              )}
            </g>
          );
        }

        if (edge.from === 'A' && edge.to === 'D') {
          // Curved forward edge through middle
          return (
            <g key={`${edge.from}-${edge.to}`} className="sg-anim-target">
              <path
                d={`M ${src.x + 24} ${src.y - 6} Q 340 124 ${dst.x - 24} ${dst.y + 8}`}
                fill="none"
                stroke={color}
                strokeWidth={revealed ? 2.2 : 1.3}
                strokeDasharray={revealed ? '4 2' : '2 3'}
                markerEnd={marker}
              />
              {revealed && (
                <rect x="372" y="112" width="84" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
              )}
              {revealed && (
                <text x="414" y="124" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  FWD (A→D)
                </text>
              )}
            </g>
          );
        }

        const vec = getEdgeVector(src, dst, 26);
        return (
          <g key={`${edge.from}-${edge.to}`} className="sg-anim-target">
            <line
              x1={vec.x1}
              y1={vec.y1}
              x2={vec.x2}
              y2={vec.y2}
              stroke={color}
              strokeWidth={revealed ? 2.2 : 1.3}
              strokeDasharray={!revealed ? '2 3' : edge.kind === 'cross' ? '5 3' : undefined}
              markerEnd={marker}
            />
            {revealed && edge.kind === 'cross' && (
              <>
                <rect x="388" y="196" width="100" height="18" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
                <text x="438" y="208" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                  CROSS (C→E)
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {DFS_NODES.map((node) => {
        const st = ts[node.id];
        const fill =
          st.color === 'black'
            ? 'var(--ok-soft)'
            : st.color === 'gray'
            ? 'var(--warn-soft)'
            : 'var(--bg-elevated)';
        const stroke =
          st.color === 'black'
            ? 'var(--ok)'
            : st.color === 'gray'
            ? 'var(--warn)'
            : 'var(--border-strong)';
        const label =
          st.d === undefined ? '- / -' : st.f === undefined ? `${st.d} / _` : `${st.d} / ${st.f}`;

        return (
          <g key={node.id} className="sg-anim-target">
            <circle cx={node.x} cy={node.y} r="25" fill={fill} stroke={stroke} strokeWidth="2.2" />
            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {node.id}
            </text>
            <rect
              x={node.x - 26}
              y={node.y + 28}
              width="52"
              height="18"
              rx="4"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
            />
            <text
              x={node.x}
              y={node.y + 40}
              textAnchor="middle"
              fontSize="9.6"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text-secondary)"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function TarjanStageSvg({ step, mode }: { step: number; mode: TarjanMode }) {
  const sccState = TARJAN_STATES_SCC[step];
  const bridgeState = TARJAN_STATES_BRIDGE[step];
  const vals = mode === 'scc' ? sccState.vals : bridgeState.vals;

  return (
    <svg
      viewBox="0 0 820 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label={
        mode === 'scc'
          ? 'Tarjan single-pass SCC lowlink stack trace'
          : 'Tarjan undirected bridge detection via low[v] > disc[u]'
      }
    >
      <defs>
        <marker id="tj-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tj-arr-back" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="tj-arr-bridge" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* SCC Group Hulls when popped */}
      {mode === 'scc' &&
        sccState.sccs.some((g) => g.includes('3')) && (
          <rect
            x="396"
            y="22"
            width="250"
            height="202"
            rx="14"
            fill="var(--ok-soft)"
            stroke="var(--ok)"
            strokeDasharray="5 3"
          />
        )}
      {mode === 'scc' &&
        sccState.sccs.some((g) => g.includes('0')) && (
          <rect
            x="64"
            y="22"
            width="232"
            height="202"
            rx="14"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeDasharray="5 3"
          />
        )}

      {/* Edges */}
      {TARJAN_EDGES.map((edge) => {
        const src = TARJAN_NODES.find((n) => n.id === edge.from)!;
        const dst = TARJAN_NODES.find((n) => n.id === edge.to)!;
        const vec = getEdgeVector(src, dst, 24);
        const isBridgeAlert = mode === 'bridge' && bridgeState.highlightBridge && edge.isBridge;
        const stroke = isBridgeAlert
          ? 'var(--danger)'
          : edge.isBack
          ? 'var(--purple)'
          : 'var(--accent)';
        const marker =
          mode === 'bridge'
            ? undefined
            : isBridgeAlert
            ? 'url(#tj-arr-bridge)'
            : edge.isBack
            ? 'url(#tj-arr-back)'
            : 'url(#tj-arr)';

        return (
          <g key={`${edge.from}-${edge.to}`}>
            <line
              x1={vec.x1}
              y1={vec.y1}
              x2={vec.x2}
              y2={vec.y2}
              stroke={stroke}
              strokeWidth={isBridgeAlert ? 3.2 : 2}
              strokeDasharray={edge.isBack ? '5 3' : undefined}
              markerEnd={marker}
            />
            {isBridgeAlert && (
              <>
                <rect x="278" y="122" width="134" height="20" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
                <text x="345" y="136" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  BRIDGE (low 3 &gt; 2)
                </text>
              </>
            )}
            {mode === 'scc' && edge.isBridge && (
              <>
                <rect x="296" y="122" width="98" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="345" y="134" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  DAG edge 2→3
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {TARJAN_NODES.map((node) => {
        const info = vals[node.id];
        const isRoot =
          mode === 'scc' &&
          ((node.id === '3' && sccState.sccs.some((g) => g.includes('3'))) ||
            (node.id === '0' && sccState.sccs.some((g) => g.includes('0'))));
        const isArticulation =
          mode === 'bridge' && bridgeState.highlightBridge && (node.id === '2' || node.id === '3');

        return (
          <g key={node.id} className="sg-anim-target">
            <circle
              cx={node.x}
              cy={node.y}
              r="22"
              fill={isRoot ? 'var(--ok-soft)' : isArticulation ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
              stroke={isRoot ? 'var(--ok)' : isArticulation ? 'var(--warn)' : 'var(--accent)'}
              strokeWidth={isRoot || isArticulation ? 2.5 : 1.8}
            />
            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {node.id}
            </text>
            <rect
              x={node.x - 32}
              y={node.y + 24}
              width="64"
              height="18"
              rx="4"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
            />
            <text
              x={node.x}
              y={node.y + 36}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text-secondary)"
            >
              {info ? `d=${info.disc} l=${info.low}` : 'd=- l=-'}
            </text>
          </g>
        );
      })}

      {/* Right Status Box */}
      <rect x="664" y="18" width="144" height="208" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="676" y="40" fontSize="10.5" fontWeight="700" fill="var(--text)">
        {mode === 'scc' ? 'Tarjan Stack' : 'Bridge Rule'}
      </text>
      {mode === 'scc' ? (
        <>
          <text x="676" y="60" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
            [{sccState.stack.join(', ')}]
          </text>
          <text x="676" y="92" fontSize="10.2" fontWeight="700" fill="var(--text)">
            Popped SCCs:
          </text>
          <text x="676" y="114" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
            {sccState.sccs[0] ? `#1: {${sccState.sccs[0].join(',')}}` : '#1: pending'}
          </text>
          <text x="676" y="134" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
            {sccState.sccs[1] ? `#2: {${sccState.sccs[1].join(',')}}` : '#2: pending'}
          </text>
          <text x="676" y="172" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Root condition:
          </text>
          <text x="676" y="188" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            low[u] == disc[u]
          </text>
        </>
      ) : (
        <>
          <text x="676" y="62" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            Tree edge (u, v):
          </text>
          <text x="676" y="80" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            low[v] &gt; disc[u]
          </text>
          <text x="676" y="96" fontSize="9.2" fill="var(--text-muted)">
            =&gt; (u, v) is a Bridge!
          </text>
          <text x="676" y="132" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            Articulation Point:
          </text>
          <text x="676" y="150" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            low[v] &gt;= disc[u]
          </text>
          <text x="676" y="168" fontSize="9.2" fill="var(--text-muted)">
            (or root ≥2 children)
          </text>
        </>
      )}
    </svg>
  );
}
