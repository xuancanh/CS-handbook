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

type LabMode = 'fenwick' | 'lazy-segtree';
type FenwickPresetId = 'add-3' | 'sum-7' | 'add-5';
type SegPresetId = 'range-add-0-3' | 'query-1-2' | 'range-add-2-5';

interface FenwickPreset {
  id: FenwickPresetId;
  shortLabel: string;
  title: string;
  opKind: 'update' | 'query';
  startIdx: number;
  delta?: number;
  visited: number[];
  stepLabels: string[];
  baseBit: number[]; // 1-indexed [1..8]
  afterBit: number[]; // 1-indexed [1..8]
  querySum?: number;
  options: { id: string; label: string }[];
  truth: string;
  stepSummaries: [string, string, string];
}

interface SegNodeState {
  id: number;
  span: string;
  sum: number;
  lazy: number;
  tone: 'idle' | 'path' | 'lazy' | 'ok';
}

interface SegPreset {
  id: SegPresetId;
  shortLabel: string;
  title: string;
  operation: string;
  initialNodes: SegNodeState[]; // 1-indexed length 16 (index 1..15)
  traceNodes: SegNodeState[];
  options: { id: string; label: string }[];
  truth: string;
  stepSummaries: [string, string, string];
  resultNote: string;
}

const BASE_BIT_INIT = [0, 3, 4, 4, 10, 5, 7, 6, 24]; // 1-indexed 1..8
const BIT_SPANS = ['', '[1..1]', '[1..2]', '[3..3]', '[1..4]', '[5..5]', '[5..6]', '[7..7]', '[1..8]'];
const BIT_BIN = ['', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000'];

const FENWICK_PRESETS: Record<FenwickPresetId, FenwickPreset> = {
  'add-3': {
    id: 'add-3',
    shortLabel: '1. point_add(3, +5)',
    title: 'Fenwick Update: point_add(idx = 3, delta = +5) via i += i & -i',
    opKind: 'update',
    startIdx: 3,
    delta: 5,
    visited: [3, 4, 8],
    stepLabels: ['+1 (LSB)', '+4 (LSB)'],
    baseBit: BASE_BIT_INIT,
    afterBit: [0, 3, 4, 9, 15, 5, 7, 6, 29],
    options: [
      { id: '3-4-8', label: 'bit[3], bit[4], bit[8]' },
      { id: '3-6-7', label: 'bit[3], bit[6], bit[7]' },
      { id: '1-2-3', label: 'bit[1], bit[2], bit[3]' },
    ],
    truth: '3-4-8',
    stepSummaries: [
      'Predict: Starting at index 3 (0011₂) and repeatedly adding Least Significant Bit i += (i & -i), which bit[] slots are updated?',
      'Trace: 3 (0011₂) + 1 = 4 (0100₂); 4 + 4 = 8 (1000₂); 8 + 8 = 16 > 8 stops. Only 3 contiguous array slots receive +5.',
      'Explain: Every slot whose responsibility range [i - LSB(i) + 1 .. i] contains index 3 lies directly on the upward i += (i & -i) bitwalk.',
    ],
  },
  'sum-7': {
    id: 'sum-7',
    shortLabel: '2. prefix_sum(7)',
    title: 'Fenwick Query: prefix_sum(idx = 7) via i -= i & -i',
    opKind: 'query',
    startIdx: 7,
    visited: [7, 6, 4],
    stepLabels: ['-1 (LSB)', '-2 (LSB)'],
    baseBit: BASE_BIT_INIT,
    afterBit: BASE_BIT_INIT,
    querySum: 23,
    options: [
      { id: '7-6-4', label: 'bit[7] + bit[6] + bit[4]' },
      { id: '7-5-1', label: 'bit[7] + bit[5] + bit[1]' },
      { id: '1-to-7', label: 'All slots bit[1..7]' },
    ],
    truth: '7-6-4',
    stepSummaries: [
      'Predict: Starting at index 7 (0111₂) and repeatedly stripping Least Significant Bit i -= (i & -i), which bit[] slots sum [1..7]?',
      'Trace: 7 (0111₂) contributes [7..7]=6, strips 1 -> 6 (0110₂) contributes [5..6]=7, strips 2 -> 4 (0100₂) contributes [1..4]=10 -> 0 stops. Total = 23.',
      'Explain: Stripping the lowest 1-bit decomposes 7 = 4 + 2 + 1 into disjoint power-of-two intervals [1..4] ⊔ [5..6] ⊔ [7..7] in O(log N) steps.',
    ],
  },
  'add-5': {
    id: 'add-5',
    shortLabel: '3. point_add(5, +4)',
    title: 'Fenwick Update: point_add(idx = 5, delta = +4) via i += i & -i',
    opKind: 'update',
    startIdx: 5,
    delta: 4,
    visited: [5, 6, 8],
    stepLabels: ['+1 (LSB)', '+2 (LSB)'],
    baseBit: BASE_BIT_INIT,
    afterBit: [0, 3, 4, 4, 10, 9, 11, 6, 28],
    options: [
      { id: '5-6-8', label: 'bit[5], bit[6], bit[8]' },
      { id: '5-7-8', label: 'bit[5], bit[7], bit[8]' },
      { id: '4-5-6', label: 'bit[4], bit[5], bit[6]' },
    ],
    truth: '5-6-8',
    stepSummaries: [
      'Predict: Starting at index 5 (0101₂) and repeatedly adding i += (i & -i), which bit[] slots are updated?',
      'Trace: 5 (0101₂) + 1 = 6 (0110₂); 6 + 2 = 8 (1000₂); 8 + 8 = 16 > 8 stops. Notice bit[7] is skipped because 7 covers only [7..7].',
      'Explain: Adding LSB(i) flips the trailing 01₁ pattern to 10₁ and clears carries up to the next power of two, jumping straight to enclosing parent blocks.',
    ],
  },
};

function makeCleanSegNodes(): SegNodeState[] {
  const sums = [0, 24, 10, 14, 6, 4, 7, 7, 2, 4, 1, 3, 5, 2, 6, 1];
  const spans = [
    '',
    '[0..7]',
    '[0..3]',
    '[4..7]',
    '[0..1]',
    '[2..3]',
    '[4..5]',
    '[6..7]',
    '[0]',
    '[1]',
    '[2]',
    '[3]',
    '[4]',
    '[5]',
    '[6]',
    '[7]',
  ];
  return sums.map((sum, id) => ({
    id,
    span: spans[id],
    sum,
    lazy: 0,
    tone: 'idle' as const,
  }));
}

function makeAfterAdd03Nodes(showColors: boolean): SegNodeState[] {
  const nodes = makeCleanSegNodes();
  nodes[1].sum = 44;
  nodes[2].sum = 30;
  nodes[2].lazy = 5;
  if (showColors) {
    nodes[1].tone = 'ok';
    nodes[2].tone = 'lazy';
  }
  return nodes;
}

function makeAfterQuery12Nodes(): SegNodeState[] {
  const nodes = makeAfterAdd03Nodes(false);
  nodes[1].tone = 'path';
  nodes[2].lazy = 0; // pushed down!
  nodes[2].tone = 'path';
  nodes[4].sum = 16;
  nodes[4].lazy = 0; // pushed further to leaves 8,9
  nodes[4].tone = 'path';
  nodes[5].sum = 14;
  nodes[5].lazy = 0; // pushed further to leaves 10,11
  nodes[5].tone = 'path';
  nodes[8].sum = 7;
  nodes[8].tone = 'idle';
  nodes[9].sum = 9;
  nodes[9].tone = 'ok';
  nodes[10].sum = 6;
  nodes[10].tone = 'ok';
  nodes[11].sum = 8;
  nodes[11].tone = 'idle';
  return nodes;
}

function makeAfterAdd25Nodes(): SegNodeState[] {
  const nodes = makeCleanSegNodes();
  nodes[1].sum = 36;
  nodes[1].tone = 'ok';
  nodes[2].sum = 16;
  nodes[2].tone = 'ok';
  nodes[3].sum = 20;
  nodes[3].tone = 'ok';
  nodes[5].sum = 10;
  nodes[5].lazy = 3;
  nodes[5].tone = 'lazy';
  nodes[6].sum = 13;
  nodes[6].lazy = 3;
  nodes[6].tone = 'lazy';
  return nodes;
}

const SEG_PRESETS: Record<SegPresetId, SegPreset> = {
  'range-add-0-3': {
    id: 'range-add-0-3',
    shortLabel: '1. range_add([0..3], +5)',
    title: 'Lazy Segment Tree: range_add([0..3], +5) on 8-element tree',
    operation: 'range_add(l = 0, r = 3, delta = +5)',
    initialNodes: makeCleanSegNodes(),
    traceNodes: makeAfterAdd03Nodes(true),
    options: [
      { id: 'n2', label: 'n2 [0..3] holds lazy = +5' },
      { id: 'n4-n5', label: 'n4 [0..1] and n5 [2..3] hold lazy = +5' },
      { id: 'leaves', label: 'Leaves n8..n11 are updated directly' },
    ],
    truth: 'n2',
    stepSummaries: [
      'Predict: Applying +5 to [0..3], where does Lazy Propagation stop descending and park a deferred lazy tag?',
      'Trace: n1 [0..7] recurses left to n2 [0..3], which matches [0..3] completely. n2 updates sum 10 -> 30, parks lazy = +5, and pulls up n1 = 44.',
      'Explain: Total cost is 2 visited nodes instead of 4 leaf writes. Leaves n8..n11 keep old sums until a later query forces push(n2).',
    ],
    resultNote: 'n2.sum = 30 (ready immediately), n2.lazy = +5 (deferred for n4, n5), root n1.sum = 44.',
  },
  'query-1-2': {
    id: 'query-1-2',
    shortLabel: '2. query([1..2]) after lazy',
    title: 'Lazy Push on Read: query_sum([1..2]) when n2 [0..3] has lazy = +5',
    operation: 'query_sum(l = 1, r = 2) with pending n2.lazy = +5',
    initialNodes: makeAfterAdd03Nodes(true),
    traceNodes: makeAfterQuery12Nodes(),
    options: [
      { id: 'push-down', label: 'push(n2) propagates +5 down to n4, n5, then leaves n9, n10' },
      { id: 'stale-read', label: 'Reads stale leaves n9 (4) + n10 (1) = 5' },
      { id: 'skip-n4', label: 'Clears n2.lazy and skips n4 [0..1]' },
    ],
    truth: 'push-down',
    stepSummaries: [
      'Predict: n2 [0..3] holds lazy = +5 while we query [1..2]. What must happen before descending into n4 [0..1] and n5 [2..3]?',
      'Trace: Partial overlap at n2 triggers push(n2): children n4 (+10) & n5 (+10) receive +5 tags, which then push to leaves n8..n11. Query returns n9 (9) + n10 (6) = 15.',
      'Explain: Because lazy tags are pushed lazily only along the O(log N) query path, every read sees exact updated values without eager O(N) work.',
    ],
    resultNote: 'query_sum([1..2]) = n9 (9) + n10 (6) = 15. Notice n2.lazy is now 0.',
  },
  'range-add-2-5': {
    id: 'range-add-2-5',
    shortLabel: '3. range_add([2..5], +3)',
    title: 'Lazy Split: range_add([2..5], +3) straddling midpoint',
    operation: 'range_add(l = 2, r = 5, delta = +3)',
    initialNodes: makeCleanSegNodes(),
    traceNodes: makeAfterAdd25Nodes(),
    options: [
      { id: 'n5-n6', label: '2 nodes: n5 [2..3] & n6 [4..5]' },
      { id: 'n1-only', label: '1 node: root n1 [0..7]' },
      { id: 'n10-n13', label: '4 leaves: n10, n11, n12, n13' },
    ],
    truth: 'n5-n6',
    stepSummaries: [
      'Predict: Range [2..5] crosses the root midpoint between index 3 and 4. How many internal nodes receive a deferred lazy tag?',
      'Trace: n1 splits to n2 and n3; left stops at n5 [2..3] (sum 4 -> 10, lazy = +3) and right stops at n6 [4..5] (sum 7 -> 13, lazy = +3). Pull-up sets n1 = 36.',
      'Explain: Any contiguous range [l, r] decomposes into at most 2 * ceil(log2 N) maximal aligned Segment Tree blocks—bounding both update and query to O(log N).',
    ],
    resultNote: 'n5.lazy = +3, n6.lazy = +3; ancestors n2 = 16, n3 = 20, root n1 = 36 updated on return.',
  },
};

const STEP_LABELS = ['1. Predict', '2. Observe Trace', '3. Explain'] as const;

// Tree node SVG coordinates for 1..15 in 840x255 viewBox
const SEG_COORDS: Record<number, { x: number; y: number; w: number }> = {
  1: { x: 420, y: 26, w: 120 },
  2: { x: 215, y: 84, w: 112 },
  3: { x: 625, y: 84, w: 112 },
  4: { x: 112, y: 142, w: 102 },
  5: { x: 318, y: 142, w: 102 },
  6: { x: 522, y: 142, w: 102 },
  7: { x: 728, y: 142, w: 102 },
  8: { x: 60, y: 204, w: 84 },
  9: { x: 164, y: 204, w: 84 },
  10: { x: 266, y: 204, w: 84 },
  11: { x: 370, y: 204, w: 84 },
  12: { x: 470, y: 204, w: 84 },
  13: { x: 574, y: 204, w: 84 },
  14: { x: 676, y: 204, w: 84 },
  15: { x: 780, y: 204, w: 84 },
};

export function SegmentAndFenwickLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('fenwick');
  const [fenwickPresetId, setFenwickPresetId] = useState<FenwickPresetId>('add-3');
  const [segPresetId, setSegPresetId] = useState<SegPresetId>('range-add-0-3');
  const [step, setStep] = useState<number>(0);
  const [fenwickPred, setFenwickPred] = useState<string | null>(null);
  const [segPred, setSegPred] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const fenwickPreset = FENWICK_PRESETS[fenwickPresetId];
  const segPreset = SEG_PRESETS[segPresetId];

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
    setFenwickPred(null);
    setSegPred(null);
  };

  const selectFenwickPreset = (id: FenwickPresetId) => {
    setFenwickPresetId(id);
    setStep(0);
    setFenwickPred(null);
  };

  const selectSegPreset = (id: SegPresetId) => {
    setSegPresetId(id);
    setStep(0);
    setSegPred(null);
  };

  const resetCurrent = () => {
    setStep(0);
    setFenwickPred(null);
    setSegPred(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ds4-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, fenwickPresetId, segPresetId, step, reducedMotion] }
  );

  const showTrace = step >= 1;
  const showExplain = step >= 2;
  const currentPred = mode === 'fenwick' ? fenwickPred : segPred;
  const currentTruth = mode === 'fenwick' ? fenwickPreset.truth : segPreset.truth;
  const isPredictionMatched = currentPred !== null && currentPred === currentTruth;

  const activeFenwickValues = showTrace ? fenwickPreset.afterBit : fenwickPreset.baseBit;
  const activeSegNodes = showTrace ? segPreset.traceNodes : segPreset.initialNodes;

  return (
    <CustomLab
      title="Fenwick LSB Bitwalk & Lazy Segment Tree Simulator"
      badge="Range Engines · POE"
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
          <button type="button" className="step-btn" onClick={resetCurrent} title="Reset to Step 0">
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Mode Switcher & Step Pills */}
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
              className={`step-btn ${mode === 'fenwick' ? 'active' : ''}`}
              onClick={() => switchMode('fenwick')}
            >
              Mode A: Fenwick Tree (i &amp; -i)
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'lazy-segtree' ? 'active' : ''}`}
              onClick={() => switchMode('lazy-segtree')}
            >
              Mode B: Lazy Segment Tree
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

        {/* Presets & POE Hypothesis Buttons */}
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
            {mode === 'fenwick'
              ? (Object.keys(FENWICK_PRESETS) as FenwickPresetId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-pill ${fenwickPresetId === id ? 'active' : ''}`}
                    onClick={() => selectFenwickPreset(id)}
                  >
                    {FENWICK_PRESETS[id].shortLabel}
                  </button>
                ))
              : (Object.keys(SEG_PRESETS) as SegPresetId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-pill ${segPresetId === id ? 'active' : ''}`}
                    onClick={() => selectSegPreset(id)}
                  >
                    {SEG_PRESETS[id].shortLabel}
                  </button>
                ))}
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
              <HelpCircle size={12} /> Predict:
            </span>
            {(mode === 'fenwick' ? fenwickPreset.options : segPreset.options).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${currentPred === opt.id ? 'active' : ''}`}
                style={{ fontSize: '0.74rem', padding: '0.22rem 0.5rem' }}
                onClick={() => {
                  if (mode === 'fenwick') setFenwickPred(opt.id);
                  else setSegPred(opt.id);
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step Summary Banner */}
        <div
          className={`lab-banner ${
            showExplain ? (isPredictionMatched ? 'lab-banner--ok' : 'lab-banner--warn') : ''
          }`}
          style={{ fontSize: '0.82rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            {showExplain ? (
              isPredictionMatched ? (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : (
              <HelpCircle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div>
              <strong>{mode === 'fenwick' ? fenwickPreset.title : segPreset.title}:</strong>{' '}
              {mode === 'fenwick'
                ? fenwickPreset.stepSummaries[step]
                : segPreset.stepSummaries[step]}
              {showTrace && currentPred !== null && (
                <span style={{ marginLeft: '0.45rem', fontWeight: 600 }}>
                  {isPredictionMatched
                    ? '(Prediction confirmed!)'
                    : '(Compare your hypothesis against the highlighted trace below.)'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Main Interactive Visualization */}
        {mode === 'fenwick' ? (
          <div className="panel-box ds4-lab-anim" style={{ padding: '0.65rem 0.8rem' }}>
            <svg
              viewBox="0 0 840 228"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Fenwick Binary Indexed Tree array bit[1..8] showing binary indices, responsibility ranges, and i plus or minus LSB bitwalk arcs"
            >
              <defs>
                <marker id="ds4-lab-fw-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="ds4-lab-fw-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              {/* Arcs & Step Pills ABOVE boxes (y = 8..62) so zero overlap with boxes (y = 74..158) */}
              {showTrace &&
                fenwickPreset.visited.slice(0, -1).map((fromIdx, arcIdx) => {
                  const toIdx = fenwickPreset.visited[arcIdx + 1];
                  const x1 = 18 + (fromIdx - 1) * 101 + 45;
                  const x2 = 18 + (toIdx - 1) * 101 + 45;
                  const midX = (x1 + x2) / 2;
                  const arcTopY = arcIdx === 0 ? 34 : 20;
                  const pillY = arcTopY - 14;
                  const strokeCol =
                    fenwickPreset.opKind === 'update' ? 'var(--ok)' : 'var(--accent)';
                  const markerRef =
                    fenwickPreset.opKind === 'update' ? 'url(#ds4-lab-fw-ok)' : 'url(#ds4-lab-fw-acc)';
                  return (
                    <g key={`fw-arc-${fromIdx}-${toIdx}`}>
                      <path
                        d={`M ${x1} 72 Q ${midX} ${arcTopY} ${x2} 72`}
                        fill="none"
                        stroke={strokeCol}
                        strokeWidth="2"
                        markerEnd={markerRef}
                      />
                      <rect
                        x={midX - 38}
                        y={pillY}
                        width="76"
                        height="18"
                        rx="9"
                        fill="var(--bg-elevated)"
                        stroke={strokeCol}
                        strokeWidth="1.2"
                      />
                      <text
                        x={midX}
                        y={pillY + 12.5}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={strokeCol}
                      >
                        {fenwickPreset.stepLabels[arcIdx]}
                      </text>
                    </g>
                  );
                })}

              {!showTrace && (
                <text
                  x="420"
                  y="42"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="600"
                  fill="var(--text-muted)"
                >
                  Step 0: Predict which bit[i] cells are touched by {fenwickPreset.shortLabel.slice(3)} before stepping to Observe Trace
                </text>
              )}

              {/* 8 Array Cells */}
              {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
                const x = 18 + (idx - 1) * 101;
                const isHit = showTrace && fenwickPreset.visited.includes(idx);
                const isStart = idx === fenwickPreset.startIdx;
                const strokeColor = isHit
                  ? fenwickPreset.opKind === 'update'
                    ? 'var(--ok)'
                    : 'var(--accent)'
                  : isStart && !showTrace
                  ? 'var(--accent-border)'
                  : 'var(--border)';
                const fillColor = isHit
                  ? fenwickPreset.opKind === 'update'
                    ? 'var(--ok-soft)'
                    : 'var(--accent-soft)'
                  : 'var(--bg-elevated)';
                const baseV = fenwickPreset.baseBit[idx];
                const nowV = activeFenwickValues[idx];
                const changed = showTrace && baseV !== nowV;

                return (
                  <g key={`bit-cell-${idx}`}>
                    <rect
                      x={x}
                      y="74"
                      width="90"
                      height="84"
                      rx="8"
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth={isHit ? '2' : '1.2'}
                    />
                    <text
                      x={x + 45}
                      y="92"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={isHit ? strokeColor : 'var(--text)'}
                    >
                      bit[{idx}]
                    </text>
                    <text
                      x={x + 45}
                      y="107"
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-muted)"
                    >
                      {BIT_BIN[idx]}₂
                    </text>
                    <text
                      x={x + 45}
                      y="130"
                      textAnchor="middle"
                      fontSize="13.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {changed ? `${baseV}->${nowV}` : `${nowV}`}
                    </text>
                    <text
                      x={x + 45}
                      y="148"
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-muted)"
                    >
                      {BIT_SPANS[idx]}
                    </text>
                  </g>
                );
              })}

              {/* Bottom LSB Explanation Bar */}
              <rect
                x="18"
                y="174"
                width="804"
                height="44"
                rx="8"
                fill="var(--bg-subtle)"
                stroke="var(--border)"
              />
              <text
                x="420"
                y="193"
                textAnchor="middle"
                fontSize="10.8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
              >
                {showTrace
                  ? fenwickPreset.opKind === 'update'
                    ? `Visited bitwalk: ${fenwickPreset.visited.join(' -> ')} (each += delta ${fenwickPreset.delta})`
                    : `Disjoint sum: ${fenwickPreset.visited.map((i) => `bit[${i}]=${fenwickPreset.baseBit[i]}`).join(' + ')} = ${fenwickPreset.querySum}`
                  : `Start index ${fenwickPreset.startIdx} (${BIT_BIN[fenwickPreset.startIdx]}₂) has LSB = ${
                      fenwickPreset.startIdx & -fenwickPreset.startIdx
                    }`}
              </text>
              <text
                x="420"
                y="209"
                textAnchor="middle"
                fontSize="9.8"
                fill="var(--text-muted)"
              >
                Contiguous 1D array: 8 elements fit inside a single 64-byte cache line (64 B = 8 × 8-byte ints)
              </text>
            </svg>
          </div>
        ) : (
          <div className="panel-box ds4-lab-anim" style={{ padding: '0.65rem 0.8rem' }}>
            <svg
              viewBox="0 0 840 278"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="4-level Lazy Propagation Segment Tree showing node sums, spans, and deferred lazy tags"
            >
              {/* Parent-child edges drawn first behind nodes */}
              {[1, 2, 3, 4, 5, 6, 7].map((p) => {
                const pc = SEG_COORDS[p];
                const lc = SEG_COORDS[p * 2];
                const rc = SEG_COORDS[p * 2 + 1];
                return (
                  <g key={`seg-edge-${p}`}>
                    <line
                      x1={pc.x}
                      y1={pc.y + 18}
                      x2={lc.x}
                      y2={lc.y - 18}
                      stroke="var(--border-strong)"
                      strokeWidth="1.4"
                    />
                    <line
                      x1={pc.x}
                      y1={pc.y + 18}
                      x2={rc.x}
                      y2={rc.y - 18}
                      stroke="var(--border-strong)"
                      strokeWidth="1.4"
                    />
                  </g>
                );
              })}

              {/* 15 Tree Nodes */}
              {activeSegNodes.slice(1).map((node) => {
                const pos = SEG_COORDS[node.id];
                const fillMap = {
                  idle: 'var(--bg-elevated)',
                  path: 'var(--accent-soft)',
                  lazy: 'var(--warn-soft)',
                  ok: 'var(--ok-soft)',
                };
                const strokeMap = {
                  idle: 'var(--border)',
                  path: 'var(--accent)',
                  lazy: 'var(--warn)',
                  ok: 'var(--ok)',
                };
                return (
                  <g key={`seg-node-${node.id}`}>
                    <rect
                      x={pos.x - pos.w / 2}
                      y={pos.y - 18}
                      width={pos.w}
                      height="38"
                      rx="6"
                      fill={fillMap[node.tone]}
                      stroke={strokeMap[node.tone]}
                      strokeWidth={node.tone === 'idle' ? '1.2' : '2'}
                    />
                    <text
                      x={pos.x}
                      y={pos.y - 3}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={node.tone === 'idle' ? 'var(--text-muted)' : strokeMap[node.tone]}
                    >
                      n{node.id} {node.span}
                    </text>
                    <text
                      x={pos.x}
                      y={pos.y + 12}
                      textAnchor="middle"
                      fontSize="9.8"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {node.lazy > 0 ? `s=${node.sum} lz=+${node.lazy}` : `sum=${node.sum}`}
                    </text>
                  </g>
                );
              })}

              {/* Footer note inside SVG */}
              <rect
                x="18"
                y="234"
                width="804"
                height="34"
                rx="7"
                fill="var(--bg-subtle)"
                stroke="var(--border)"
              />
              <text
                x="420"
                y="255"
                textAnchor="middle"
                fontSize="10.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
              >
                {showTrace ? segPreset.resultNote : `Operation: ${segPreset.operation} — Commit a prediction first`}
              </text>
            </svg>
          </div>
        )}

        {/* Step 2 Explain Synthesis */}
        {showExplain && (
          <div className="lab-grid-2 ds4-lab-anim">
            <div className="panel-box">
              <div className="panel-box-title">Memory &amp; Cache Footprint</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Array size for N elements</span>
                  <span className="mono">
                    {mode === 'fenwick' ? '1 × N (8N bytes)' : '4 × N (32N bytes w/ lazy)'}
                  </span>
                </div>
                <div className="kv-row">
                  <span>Operations touched</span>
                  <span className="mono">
                    {mode === 'fenwick'
                      ? `${fenwickPreset.visited.length} array reads/writes`
                      : 'O(log N) tree path (~4–6 nodes)'}
                  </span>
                </div>
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Key Production Takeaway</div>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {mode === 'fenwick'
                  ? 'Use a Fenwick Tree whenever the operation is invertible (+, XOR) and you need point updates + prefix queries in half the memory of a Segment Tree.'
                  : 'Use Lazy Propagation when range updates cover wide intervals: parking O(1) lazy tags keeps both range writes and range reads at O(log N).'}
              </p>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
