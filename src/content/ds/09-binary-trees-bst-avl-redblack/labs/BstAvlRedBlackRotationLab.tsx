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

type PresetId = 'bst-skew' | 'avl-lr-double' | 'rbt-case1-uncle' | 'rbt-case3-line';
type PredictionChoice =
  | 'right-spine'
  | 'balanced-h2'
  | 'lr-double'
  | 'single-right'
  | 'recolor-only'
  | 'rotate-right-swap';

interface TreeNodeSpec {
  id: string;
  key: string;
  x: number;
  y: number;
  color: 'red' | 'black' | 'neutral' | 'warn' | 'ok';
  badge?: string;
}

interface TreeEdgeSpec {
  from: string;
  to: string;
  highlight?: 'danger' | 'accent' | 'ok';
}

interface TreeDiagramSpec {
  heading: string;
  sublabel: string;
  nodes: TreeNodeSpec[];
  edges: TreeEdgeSpec[];
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  questionStem: string;
  options: { id: PredictionChoice; label: string }[];
  truth: PredictionChoice;
  beforeTree: TreeDiagramSpec;
  observeTree: TreeDiagramSpec;
  afterTree: TreeDiagramSpec;
  stepSummaries: [string, string, string];
  metrics: {
    heightBefore: string;
    heightAfter: string;
    rotations: string;
    invariantVerdict: string;
  };
}

const PRESETS: Record<PresetId, LabPreset> = {
  'bst-skew': {
    id: 'bst-skew',
    shortLabel: '1. BST Sorted Skew',
    title: 'Unbalanced Binary Search Tree (BST): Sorted Insert [10, 20, 30, 40]',
    questionStem:
      'Inserting already-sorted keys [10, 20, 30, 40] into a plain Binary Search Tree (BST): what shape and lookup bound emerge?',
    options: [
      { id: 'balanced-h2', label: 'Balanced tree (h = 2, O(log n))' },
      { id: 'right-spine', label: 'Right-spine chain (h = n - 1, O(n))' },
      { id: 'single-right', label: 'Auto-rotates at 30 (h = 2)' },
    ],
    truth: 'right-spine',
    beforeTree: {
      heading: 'A. Initial BST: [10, 20, 30]',
      sublabel: 'Every key > parent -> appended right',
      nodes: [
        { id: 'n10', key: '10', x: 105, y: 78, color: 'neutral', badge: 'h=2' },
        { id: 'n20', key: '20', x: 175, y: 128, color: 'neutral', badge: 'h=1' },
        { id: 'n30', key: '30', x: 245, y: 178, color: 'neutral', badge: 'h=0' },
      ],
      edges: [
        { from: 'n10', to: 'n20' },
        { from: 'n20', to: 'n30' },
      ],
    },
    observeTree: {
      heading: 'B. Observe: insert(40) Appends Deeper',
      sublabel: '4 comparisons, 0 rotations performed',
      nodes: [
        { id: 'n10', key: '10', x: 500, y: 68, color: 'warn', badge: 'h=3' },
        { id: 'n20', key: '20', x: 562, y: 112, color: 'warn', badge: 'h=2' },
        { id: 'n30', key: '30', x: 624, y: 156, color: 'warn', badge: 'h=1' },
        { id: 'n40', key: '40', x: 686, y: 200, color: 'warn', badge: 'NEW' },
      ],
      edges: [
        { from: 'n10', to: 'n20', highlight: 'danger' },
        { from: 'n20', to: 'n30', highlight: 'danger' },
        { from: 'n30', to: 'n40', highlight: 'danger' },
      ],
    },
    afterTree: {
      heading: 'C. Result: Degenerate Linked List',
      sublabel: 'Left pointers all NULL; h = n - 1 = 3',
      nodes: [
        { id: 'n10', key: '10', x: 500, y: 68, color: 'warn', badge: 'BF=-3' },
        { id: 'n20', key: '20', x: 562, y: 112, color: 'warn', badge: 'BF=-2' },
        { id: 'n30', key: '30', x: 624, y: 156, color: 'warn', badge: 'BF=-1' },
        { id: 'n40', key: '40', x: 686, y: 200, color: 'warn', badge: 'BF=0' },
      ],
      edges: [
        { from: 'n10', to: 'n20', highlight: 'danger' },
        { from: 'n20', to: 'n30', highlight: 'danger' },
        { from: 'n30', to: 'n40', highlight: 'danger' },
      ],
    },
    stepSummaries: [
      'Predict the structure formed after inserting strictly ascending keys [10, 20, 30, 40] into an unaugmented BST.',
      'Observe: Each insert takes the right branch (40 > 30 > 20 > 10). Plain BSTs have no height invariant, so nothing triggers rebalancing.',
      'Explain: Sorted or timestamp-ordered keys collapse a BST into a singly-linked right spine of height n - 1: lookups degrade to O(n) and recursive traversals risk stack overflow at large n.',
    ],
    metrics: {
      heightBefore: 'h = 2 (3 nodes)',
      heightAfter: 'h = 3 (n - 1 linear chain)',
      rotations: '0 (unbalanced BST)',
      invariantVerdict: 'BST order valid, O(log n) height LOST',
    },
  },
  'avl-lr-double': {
    id: 'avl-lr-double',
    shortLabel: '2. AVL LR Double Rotation',
    title: 'Adelson-Velsky & Landis (AVL) Tree: Left-Right (LR) Imbalance',
    questionStem:
      'AVL tree has root 30 (left child 10). Inserting 20 creates BF(30) = +2 and BF(10) = -1 (LR zig-zag). Which repair restores |BF| <= 1?',
    options: [
      { id: 'single-right', label: 'Single Right Rotation on 30' },
      { id: 'lr-double', label: 'Double LR: Left(10), then Right(30)' },
      { id: 'recolor-only', label: 'Recolor 10 Black (0 rotations)' },
    ],
    truth: 'lr-double',
    beforeTree: {
      heading: 'A. Imbalance After insert(20)',
      sublabel: 'BF(30) = +2, BF(10) = -1 (LR zig-zag)',
      nodes: [
        { id: 'n30', key: '30', x: 245, y: 74, color: 'warn', badge: 'BF=+2' },
        { id: 'n10', key: '10', x: 145, y: 138, color: 'neutral', badge: 'BF=-1' },
        { id: 'n20', key: '20', x: 215, y: 202, color: 'ok', badge: 'NEW' },
      ],
      edges: [
        { from: 'n30', to: 'n10', highlight: 'danger' },
        { from: 'n10', to: 'n20', highlight: 'danger' },
      ],
    },
    observeTree: {
      heading: 'B. Step 1 of LR: rotateLeft(10)',
      sublabel: 'Straightens LR zig-zag into LL line',
      nodes: [
        { id: 'n30', key: '30', x: 670, y: 74, color: 'warn', badge: 'BF=+2' },
        { id: 'n20', key: '20', x: 590, y: 138, color: 'ok', badge: 'BF=+1' },
        { id: 'n10', key: '10', x: 510, y: 202, color: 'neutral', badge: 'BF=0' },
      ],
      edges: [
        { from: 'n30', to: 'n20', highlight: 'accent' },
        { from: 'n20', to: 'n10', highlight: 'accent' },
      ],
    },
    afterTree: {
      heading: 'C. Step 2 of LR: rotateRight(30)',
      sublabel: '20 promoted; all |BF| = 0, h = 1',
      nodes: [
        { id: 'n20', key: '20', x: 605, y: 82, color: 'ok', badge: 'BF=0' },
        { id: 'n10', key: '10', x: 520, y: 170, color: 'ok', badge: 'BF=0' },
        { id: 'n30', key: '30', x: 690, y: 170, color: 'ok', badge: 'BF=0' },
      ],
      edges: [
        { from: 'n20', to: 'n10', highlight: 'ok' },
        { from: 'n20', to: 'n30', highlight: 'ok' },
      ],
    },
    stepSummaries: [
      'Predict why an LR zig-zag (parent BF = +2, left child BF = -1) cannot be fixed by a single right rotation on root 30.',
      'Observe (Step 1): rotateLeft(10) elevates 20 into 10’s slot and attaches 10 as 20.left, converting the LR zig-zag into a straight LL line (30 -> 20 -> 10).',
      'Explain (Step 2): rotateRight(30) then elevates 20 to root with left=10, right=30. In-order [10, 20, 30] is preserved and every node now satisfies |BF| <= 1.',
    ],
    metrics: {
      heightBefore: 'h = 2 (BF(30) = +2 violated)',
      heightAfter: 'h = 1 (all BF = 0)',
      rotations: '2 rotations (1 double LR)',
      invariantVerdict: 'AVL |BF| <= 1 restored ✓',
    },
  },
  'rbt-case1-uncle': {
    id: 'rbt-case1-uncle',
    shortLabel: '3. RBT Case 1 (Red Uncle)',
    title: 'Red-Black Tree (RBT): Insert 5 With Red Uncle (30)',
    questionStem:
      'Root 20 is Black; children 10 and 30 are Red. Inserting Red 5 under 10 creates a Red-Red edge with Red Uncle 30. How does RBT repair it?',
    options: [
      { id: 'recolor-only', label: 'Recolor 10, 30 Black (0 rotations)' },
      { id: 'single-right', label: 'Single Right Rotation on 20' },
      { id: 'lr-double', label: 'Double LR Rotation' },
    ],
    truth: 'recolor-only',
    beforeTree: {
      heading: 'A. Red-Red Violation (Uncle 30 = RED)',
      sublabel: 'Parent 10 (R) + Child 5 (R), Uncle 30 (R)',
      nodes: [
        { id: 'n20', key: '20', x: 205, y: 74, color: 'black', badge: 'B' },
        { id: 'n10', key: '10', x: 125, y: 138, color: 'red', badge: 'R' },
        { id: 'n30', key: '30', x: 285, y: 138, color: 'red', badge: 'Uncle R' },
        { id: 'n5', key: '5', x: 75, y: 202, color: 'red', badge: 'NEW R' },
      ],
      edges: [
        { from: 'n20', to: 'n10' },
        { from: 'n20', to: 'n30' },
        { from: 'n10', to: 'n5', highlight: 'danger' },
      ],
    },
    observeTree: {
      heading: 'B. Observe: Push Blackness Down',
      sublabel: '10 -> Black, 30 -> Black, 20 -> Red (temp)',
      nodes: [
        { id: 'n20', key: '20', x: 605, y: 74, color: 'red', badge: 'R->B' },
        { id: 'n10', key: '10', x: 525, y: 138, color: 'black', badge: 'B' },
        { id: 'n30', key: '30', x: 685, y: 138, color: 'black', badge: 'B' },
        { id: 'n5', key: '5', x: 475, y: 202, color: 'red', badge: 'R' },
      ],
      edges: [
        { from: 'n20', to: 'n10', highlight: 'accent' },
        { from: 'n20', to: 'n30', highlight: 'accent' },
        { from: 'n10', to: 'n5' },
      ],
    },
    afterTree: {
      heading: 'C. Root Forced Black (bh = 2 below root)',
      sublabel: 'Zero rotations; all 5 RBT invariants hold',
      nodes: [
        { id: 'n20', key: '20', x: 605, y: 74, color: 'black', badge: 'Root B' },
        { id: 'n10', key: '10', x: 525, y: 138, color: 'black', badge: 'B' },
        { id: 'n30', key: '30', x: 685, y: 138, color: 'black', badge: 'B' },
        { id: 'n5', key: '5', x: 475, y: 202, color: 'red', badge: 'R' },
      ],
      edges: [
        { from: 'n20', to: 'n10', highlight: 'ok' },
        { from: 'n20', to: 'n30', highlight: 'ok' },
        { from: 'n10', to: 'n5', highlight: 'ok' },
      ],
    },
    stepSummaries: [
      'Predict the repair when both the parent (10) and uncle (30) of newly inserted Red node 5 are Red.',
      'Observe: Case 1 flips Parent (10) and Uncle (30) to Black and Grandparent (20) to Red—preserving the Black-Height count on both subtrees.',
      'Explain: Because 20 is the root, Invariant 2 forces 20 back to Black (raising CLRS bh(root) strictly below root, including NIL, from 1 to 2). Zero pointer rotations were needed!',
    ],
    metrics: {
      heightBefore: 'bh(root) = 1 (Red-Red on 10-5)',
      heightAfter: 'bh(root) = 2 (below root, incl. NIL)',
      rotations: '0 rotations (recolor only)',
      invariantVerdict: 'All 5 RBT invariants satisfied ✓',
    },
  },
  'rbt-case3-line': {
    id: 'rbt-case3-line',
    shortLabel: '4. RBT Case 3 (Black Uncle)',
    title: 'Red-Black Tree (RBT): LL Line With Black NIL Uncle',
    questionStem:
      'Root 30 is Black, left child 20 is Red, and 30.right is NIL (Black Uncle). Inserting Red 5 under 20 forms an LL Red-Red line. Which repair works?',
    options: [
      { id: 'recolor-only', label: 'Recolor 20 Black only (0 rotations)' },
      { id: 'rotate-right-swap', label: 'Rotate Right(30) + swap 20/30 colors' },
      { id: 'single-right', label: 'Rotate Left(20) only' },
    ],
    truth: 'rotate-right-swap',
    beforeTree: {
      heading: 'A. LL Red-Red Line (Uncle = NIL Black)',
      sublabel: 'Simple recolor breaks bh on right NIL!',
      nodes: [
        { id: 'n30', key: '30', x: 215, y: 74, color: 'black', badge: 'B' },
        { id: 'n20', key: '20', x: 135, y: 138, color: 'red', badge: 'R' },
        { id: 'n5', key: '5', x: 75, y: 202, color: 'red', badge: 'NEW R' },
        { id: 'nil', key: 'NIL', x: 295, y: 138, color: 'black', badge: 'Uncle B' },
      ],
      edges: [
        { from: 'n30', to: 'n20' },
        { from: 'n30', to: 'nil' },
        { from: 'n20', to: 'n5', highlight: 'danger' },
      ],
    },
    observeTree: {
      heading: 'B. Observe: rotateRight(30)',
      sublabel: '20 moves up; 30 drops to 20.right',
      nodes: [
        { id: 'n20', key: '20', x: 605, y: 82, color: 'red', badge: 'R->B' },
        { id: 'n5', key: '5', x: 520, y: 170, color: 'red', badge: 'R' },
        { id: 'n30', key: '30', x: 690, y: 170, color: 'black', badge: 'B->R' },
      ],
      edges: [
        { from: 'n20', to: 'n5', highlight: 'accent' },
        { from: 'n20', to: 'n30', highlight: 'accent' },
      ],
    },
    afterTree: {
      heading: 'C. Swap Colors: 20->B, 30->R (Done)',
      sublabel: 'Every path below root has bh = 1 ✓',
      nodes: [
        { id: 'n20', key: '20', x: 605, y: 82, color: 'black', badge: 'B' },
        { id: 'n5', key: '5', x: 520, y: 170, color: 'red', badge: 'R' },
        { id: 'n30', key: '30', x: 690, y: 170, color: 'red', badge: 'R' },
      ],
      edges: [
        { from: 'n20', to: 'n5', highlight: 'ok' },
        { from: 'n20', to: 'n30', highlight: 'ok' },
      ],
    },
    stepSummaries: [
      'Predict why simple recoloring fails when Uncle (30.right = NIL) is Black, and what rotation + color swap fixes the LL violation.',
      'Observe: Simply painting 20 Black would give left paths bh = 2 below root while right NIL stays at bh = 1. Instead, Case 3 rotates Right around Grandparent 30.',
      'Explain: Swapping Parent 20 -> Black and Grandparent 30 -> Red restores root blackness, eliminates Red-Red edges, and keeps bh(root) = 1 below root (incl. NIL) on every path—terminating immediately.',
    ],
    metrics: {
      heightBefore: 'bh(root) = 1 (Red-Red 20-5)',
      heightAfter: 'bh(root) = 1 (h = 1 balanced)',
      rotations: '1 rotation + color swap (terminates)',
      invariantVerdict: 'All 5 RBT invariants satisfied ✓',
    },
  },
};

const STEP_LABELS = ['1. Predict', '2. Observe Transition', '3. Explain Invariant'] as const;

function renderNodeColors(color: TreeNodeSpec['color']) {
  if (color === 'red') {
    return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
  }
  if (color === 'black') {
    return { fill: 'var(--bg-muted)', stroke: 'var(--text)', text: 'var(--text)' };
  }
  if (color === 'warn') {
    return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
  }
  if (color === 'ok') {
    return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
  }
  return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
}

function renderTreeGroup(spec: TreeDiagramSpec, animClass: string) {
  const byId = new Map(spec.nodes.map((n) => [n.id, n]));
  return (
    <g className={animClass}>
      {spec.edges.map((edge, idx) => {
        const a = byId.get(edge.from);
        const b = byId.get(edge.to);
        if (!a || !b) return null;
        const stroke =
          edge.highlight === 'danger'
            ? 'var(--danger)'
            : edge.highlight === 'ok'
            ? 'var(--ok)'
            : edge.highlight === 'accent'
            ? 'var(--accent)'
            : 'var(--border-strong)';
        return (
          <line
            key={`${edge.from}-${edge.to}-${idx}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={stroke}
            strokeWidth={edge.highlight ? 2.4 : 1.7}
          />
        );
      })}
      {spec.nodes.map((node) => {
        const c = renderNodeColors(node.color);
        const isNil = node.key === 'NIL';
        return (
          <g key={node.id}>
            {isNil ? (
              <rect
                x={node.x - 18}
                y={node.y - 13}
                width="36"
                height="26"
                rx="5"
                fill={c.fill}
                stroke={c.stroke}
                strokeWidth="1.8"
              />
            ) : (
              <circle
                cx={node.x}
                cy={node.y}
                r="18"
                fill={c.fill}
                stroke={c.stroke}
                strokeWidth="2.1"
              />
            )}
            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              fontSize={isNil ? '9.5' : '11.5'}
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={c.text}
            >
              {node.key}
            </text>
            {node.badge && (
              <g>
                <rect
                  x={node.x + 21}
                  y={node.y - 16}
                  width={Math.max(28, node.badge.length * 6.2 + 8)}
                  height="15"
                  rx="4"
                  fill="var(--bg-elevated)"
                  stroke={c.stroke}
                  strokeWidth="1"
                />
                <text
                  x={node.x + 21 + Math.max(28, node.badge.length * 6.2 + 8) / 2}
                  y={node.y - 5.5}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={c.text}
                >
                  {node.badge}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

export function BstAvlRedBlackRotationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('avl-lr-double');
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
        '.ds9-lab-anim',
        { opacity: 0.55, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] }
  );

  const showObserve = step >= 1;
  const showExplain = step >= 2;
  const rightSpec = showExplain ? preset.afterTree : preset.observeTree;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const bannerClass = !showExplain
    ? ''
    : preset.id === 'bst-skew'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="BST Skew, AVL Rotations & Red-Black Repair Simulator"
      badge="Trees · Step-0 POE"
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
        {/* Presets & Step Pills */}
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

        {/* Prediction Question Stem directly ABOVE Predict buttons */}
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
            <span>{preset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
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

        {/* Tree Comparison SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.3rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.metrics.rotations}
            </span>
          </div>

          <svg
            viewBox="0 0 820 246"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive tree trace for ${preset.title}`}
          >
            {/* Left Panel: Initial / Violated Tree */}
            <rect
              x="12"
              y="8"
              width="390"
              height="230"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="26" y="29" fontSize="11.2" fontWeight="700" fill="var(--text)">
              {preset.beforeTree.heading}
            </text>
            <text x="26" y="45" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {preset.beforeTree.sublabel}
            </text>
            {renderTreeGroup(preset.beforeTree, 'ds9-lab-anim')}

            {/* Right Panel: Observe / Repaired Tree */}
            <rect
              x="418"
              y="8"
              width="390"
              height="230"
              rx="10"
              fill="var(--bg-elevated)"
              stroke={
                !showObserve
                  ? 'var(--border)'
                  : showExplain && preset.id !== 'bst-skew'
                  ? 'var(--ok)'
                  : 'var(--accent)'
              }
              strokeWidth="1.6"
            />
            {!showObserve ? (
              <g>
                <text x="613" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">
                  Prediction Locked — Step 1 Active
                </text>
                <text
                  x="613"
                  y="132"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-faint)"
                >
                  Choose an answer above, then click Next to Observe
                </text>
              </g>
            ) : (
              <>
                <text
                  x="432"
                  y="29"
                  fontSize="11.2"
                  fontWeight="700"
                  fill={showExplain && preset.id !== 'bst-skew' ? 'var(--ok)' : 'var(--accent)'}
                >
                  {rightSpec.heading}
                </text>
                <text x="432" y="45" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {rightSpec.sublabel}
                </text>
                {renderTreeGroup(rightSpec, 'ds9-lab-anim')}
              </>
            )}
          </svg>
        </div>

        {/* Step Summary & Metrics */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showExplain && preset.id !== 'bst-skew' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showExplain && preset.id === 'bst-skew' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showExplain && (
              <div
                className="mono"
                style={{
                  fontSize: '0.76rem',
                  paddingTop: '0.3rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Before:</strong> {preset.metrics.heightBefore} · <strong>After:</strong>{' '}
                  {preset.metrics.heightAfter} · <strong>Verdict:</strong> {preset.metrics.invariantVerdict}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — see Explain above'}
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
