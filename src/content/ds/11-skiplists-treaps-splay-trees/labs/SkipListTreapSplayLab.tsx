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

type PresetId = 'skiplist-search' | 'treap-split' | 'splay-zigzig' | 'concurrent-mesi';
type PredictionChoice =
  | 'sl-4-hops'
  | 'sl-8-hops'
  | 'sl-1-hop'
  | 'treap-rehang'
  | 'treap-rebuild'
  | 'treap-rotate-all'
  | 'splay-halved'
  | 'splay-still-4'
  | 'splay-flat'
  | 'mesi-shared'
  | 'mesi-bounce'
  | 'mesi-l1-hit';

interface SvgNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  tone: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger';
  shape?: 'circle' | 'rect';
}

interface SvgEdge {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  tone?: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger';
  dashed?: boolean;
}

interface PanelSpec {
  heading: string;
  sublabel: string;
  nodes: SvgNode[];
  edges: SvgEdge[];
  caption?: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  questionStem: string;
  options: { id: PredictionChoice; label: string }[];
  truth: PredictionChoice;
  leftPanel: PanelSpec;
  observePanel: PanelSpec;
  explainPanel: PanelSpec;
  stepSummaries: [string, string, string];
  metrics: {
    before: string;
    after: string;
    metricLabel: string;
    verdict: string;
  };
  isWarningAfter?: boolean;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'skiplist-search': {
    id: 'skiplist-search',
    shortLabel: '1. Skip List Express',
    title: 'Skip List Search(40): Express Lanes vs. Linear List (N = 8)',
    questionStem:
      'Searching for key 40 across [3, 7, 12, 18, 25, 31, 40, 52] with express levels L2=[12] and L1=[12, 31, 52]: how many total moves (forward hops + level drops) reach 40?',
    options: [
      { id: 'sl-8-hops', label: '8 linear steps (scans L0 sequentially)' },
      { id: 'sl-4-hops', label: '5 moves (3 forward hops: H->12, 12->31, 31->40 + 2 level drops)' },
      { id: 'sl-1-hop', label: '1 hop (direct hash jump to 40)' },
    ],
    truth: 'sl-4-hops',
    leftPanel: {
      heading: 'A. 3-Level Tower Arena Layout',
      sublabel: 'Sentinel H + keys [3..52], p = 1/2 towers',
      edges: [
        // L2: H -> 12 -> NIL
        { x1: 58, y1: 76, x2: 148, y2: 76, tone: 'neutral' },
        // L1: H -> 12 -> 31 -> 52
        { x1: 58, y1: 122, x2: 148, y2: 122, tone: 'neutral' },
        { x1: 184, y1: 122, x2: 266, y2: 122, tone: 'neutral' },
        { x1: 302, y1: 122, x2: 344, y2: 122, tone: 'neutral' },
        // L0: H -> 3 -> 7 -> 12 -> 18 -> 25 -> 31 -> 40 -> 52
        { x1: 58, y1: 168, x2: 72, y2: 168, tone: 'neutral' },
        { x1: 96, y1: 168, x2: 110, y2: 168, tone: 'neutral' },
        { x1: 134, y1: 168, x2: 148, y2: 168, tone: 'neutral' },
        { x1: 184, y1: 168, x2: 196, y2: 168, tone: 'neutral' },
        { x1: 220, y1: 168, x2: 232, y2: 168, tone: 'neutral' },
        { x1: 256, y1: 168, x2: 266, y2: 168, tone: 'neutral' },
        { x1: 302, y1: 168, x2: 312, y2: 168, tone: 'neutral' },
        { x1: 336, y1: 168, x2: 344, y2: 168, tone: 'neutral' },
      ],
      nodes: [
        { id: 'h2', label: 'H', x: 42, y: 76, w: 30, h: 24, tone: 'neutral', shape: 'rect' },
        { id: 'h1', label: 'H', x: 42, y: 122, w: 30, h: 24, tone: 'neutral', shape: 'rect' },
        { id: 'h0', label: 'H', x: 42, y: 168, w: 30, h: 24, tone: 'neutral', shape: 'rect' },
        { id: 'k3', label: '3', x: 84, y: 168, w: 24, h: 24, tone: 'neutral', shape: 'rect' },
        { id: 'k7', label: '7', x: 122, y: 168, w: 24, h: 24, tone: 'neutral', shape: 'rect' },
        { id: 'k12-2', label: '12', x: 166, y: 76, w: 34, h: 24, tone: 'accent', shape: 'rect' },
        { id: 'k12-1', label: '12', x: 166, y: 122, w: 34, h: 24, tone: 'accent', shape: 'rect' },
        { id: 'k12-0', label: '12', x: 166, y: 168, w: 34, h: 24, tone: 'accent', shape: 'rect' },
        { id: 'k18', label: '18', x: 208, y: 168, w: 24, h: 24, tone: 'neutral', shape: 'rect' },
        { id: 'k25', label: '25', x: 244, y: 168, w: 24, h: 24, tone: 'neutral', shape: 'rect' },
        { id: 'k31-1', label: '31', x: 284, y: 122, w: 34, h: 24, tone: 'accent', shape: 'rect' },
        { id: 'k31-0', label: '31', x: 284, y: 168, w: 34, h: 24, tone: 'accent', shape: 'rect' },
        { id: 'k40', label: '40', x: 324, y: 168, w: 24, h: 24, tone: 'warn', shape: 'rect' },
        { id: 'k52-1', label: '52', x: 362, y: 122, w: 34, h: 24, tone: 'neutral', shape: 'rect' },
        { id: 'k52-0', label: '52', x: 362, y: 168, w: 34, h: 24, tone: 'neutral', shape: 'rect' },
      ],
      caption: 'One contiguous tower struct per key: next[0..h-1] inline',
    },
    observePanel: {
      heading: 'B. Observe: Top-Down Express Descent to 40',
      sublabel: 'H->12 (L2), drop, 12->31 (L1), drop, 31->40 (L0)',
      edges: [
        { x1: 464, y1: 76, x2: 554, y2: 76, tone: 'accent' },
        { x1: 572, y1: 88, x2: 572, y2: 110, tone: 'accent' },
        { x1: 590, y1: 122, x2: 672, y2: 122, tone: 'accent' },
        { x1: 690, y1: 134, x2: 690, y2: 156, tone: 'ok' },
        { x1: 708, y1: 168, x2: 720, y2: 168, tone: 'ok' },
      ],
      nodes: [
        { id: 'oh2', label: 'H', x: 448, y: 76, w: 30, h: 24, tone: 'accent', shape: 'rect' },
        { id: 'ok12-2', label: '12', x: 572, y: 76, w: 34, h: 24, tone: 'accent', shape: 'rect' },
        { id: 'ok12-1', label: '12', x: 572, y: 122, w: 34, h: 24, tone: 'accent', shape: 'rect' },
        { id: 'ok31-1', label: '31', x: 690, y: 122, w: 34, h: 24, tone: 'accent', shape: 'rect' },
        { id: 'ok31-0', label: '31', x: 690, y: 168, w: 34, h: 24, tone: 'ok', shape: 'rect' },
        { id: 'ok40', label: '40*', x: 734, y: 168, w: 28, h: 24, tone: 'ok', shape: 'rect' },
        { id: 'ok52-1', label: '52', x: 774, y: 122, w: 32, h: 24, tone: 'danger', shape: 'rect' },
      ],
      caption: 'At 31(L1), peek right sees 52 > 40 -> drop to L0, step to 40!',
    },
    explainPanel: {
      heading: 'C. Explain: Geometric Tails & p=1/4 Sizing',
      sublabel: 'Expected ptrs/node = 1 / (1 - p): 2.0 vs 1.33',
      edges: [
        { x1: 464, y1: 86, x2: 554, y2: 86, tone: 'ok' },
        { x1: 590, y1: 128, x2: 672, y2: 128, tone: 'ok' },
        { x1: 708, y1: 170, x2: 720, y2: 170, tone: 'ok' },
      ],
      nodes: [
        { id: 'eh2', label: 'H', x: 448, y: 86, w: 30, h: 24, tone: 'ok', shape: 'rect' },
        { id: 'ek12', label: '12', x: 572, y: 86, w: 34, h: 24, tone: 'ok', shape: 'rect' },
        { id: 'ek31', label: '31', x: 690, y: 128, w: 34, h: 24, tone: 'ok', shape: 'rect' },
        { id: 'ek40', label: '40', x: 734, y: 170, w: 28, h: 24, tone: 'ok', shape: 'rect' },
        { id: 'ep4', label: 'p=1/4: 1.33 ptrs/node', x: 613, y: 208, w: 196, h: 26, tone: 'ok', shape: 'rect' },
      ],
      caption: 'Skip Lists achieve O(log n) w.h.p. with zero tree rotations',
    },
    stepSummaries: [
      'Predict how many total moves (forward hops plus downward drops) reach key 40 starting from sentinel H at top express level L2.',
      'Observe: L2 hops H->12 (skipping 3, 7) and drops to L1 on NIL; L1 hops 12->31 (skipping 18, 25) and drops to L0 on 52 > 40; L0 steps 31->40 (3 forward hops + 2 drops = 5 moves).',
      'Explain: Random coin flips give Pr[level >= k] = p^k. Redis and LevelDB/RocksDB pick p=1/4 so average pointers/node shrink from 2.0 to 1.33 while height stays O(log_4 n) w.h.p.',
    ],
    metrics: {
      before: '8 linear steps',
      after: '5 moves (3 fwd hops + 2 drops)',
      metricLabel: 'Pointers/node (p=1/4 vs 1/2)',
      verdict: '1.33 ptrs/node; O(log n) w.h.p.',
    },
  },
  'treap-split': {
    id: 'treap-split',
    shortLabel: '2. Treap split(k)',
    title: 'Cartesian Treap: split(root, 25) Without Rotation Casework',
    questionStem:
      'Splitting a Min-Heap Treap (BST by key, Min-Heap by random priority p) at pivot k=25: how are L (keys <= 25) and R (keys > 25) constructed?',
    options: [
      { id: 'treap-rebuild', label: 'Sort all keys into an array and rebuild both trees O(n)' },
      { id: 'treap-rehang', label: 'Walk BST spine toward 25; hang subtrees onto L.right / R.left O(log n)' },
      { id: 'treap-rotate-all', label: 'Color nodes Red/Black and run 3-case uncle repair' },
    ],
    truth: 'treap-rehang',
    leftPanel: {
      heading: 'A. Initial Treap (key, min-heap prio)',
      sublabel: 'Root (20, p=1) has right child (30, p=3)',
      edges: [
        { x1: 205, y1: 76, x2: 115, y2: 132, tone: 'neutral' },
        { x1: 205, y1: 76, x2: 295, y2: 132, tone: 'warn' },
        { x1: 295, y1: 132, x2: 245, y2: 186, tone: 'accent' },
        { x1: 295, y1: 132, x2: 345, y2: 186, tone: 'neutral' },
      ],
      nodes: [
        { id: 't20', label: '20', sub: 'p=1', x: 205, y: 76, tone: 'neutral' },
        { id: 't10', label: '10', sub: 'p=5', x: 115, y: 132, tone: 'neutral' },
        { id: 't30', label: '30', sub: 'p=3', x: 295, y: 132, tone: 'warn' },
        { id: 't24', label: '24', sub: 'p=7', x: 245, y: 186, tone: 'accent' },
        { id: 't40', label: '40', sub: 'p=9', x: 345, y: 186, tone: 'neutral' },
      ],
      caption: '20 <= 25 (goes to L); cut passes between 20 and 30 (> 25)',
    },
    observePanel: {
      heading: 'B. Observe: Recursive Cut Along Spine',
      sublabel: '20 <= 25 splits right(30); 30 > 25 splits left(24)',
      edges: [
        { x1: 525, y1: 82, x2: 470, y2: 138, tone: 'ok' },
        { x1: 525, y1: 82, x2: 572, y2: 138, tone: 'accent', dashed: true },
        { x1: 705, y1: 82, x2: 755, y2: 138, tone: 'warn' },
        { x1: 705, y1: 82, x2: 655, y2: 138, tone: 'danger', dashed: true },
      ],
      nodes: [
        { id: 'o20', label: '20', sub: 'p=1 (L)', x: 525, y: 82, tone: 'ok' },
        { id: 'o10', label: '10', sub: 'p=5', x: 470, y: 138, tone: 'ok' },
        { id: 'o24', label: '24', sub: 'p=7->L.r', x: 572, y: 138, tone: 'accent' },
        { id: 'o30', label: '30', sub: 'p=3 (R)', x: 705, y: 82, tone: 'warn' },
        { id: 'o40', label: '40', sub: 'p=9', x: 755, y: 138, tone: 'warn' },
        { id: 'ocut', label: 'cut', x: 655, y: 138, w: 34, h: 22, tone: 'danger', shape: 'rect' },
      ],
      caption: 'Node 24 (<= 25) detaches from 30.left and binds to 20.right',
    },
    explainPanel: {
      heading: 'C. Result: Two Valid Treaps L and R',
      sublabel: 'Both preserve BST key order AND min-heap priorities!',
      edges: [
        { x1: 525, y1: 82, x2: 470, y2: 142, tone: 'ok' },
        { x1: 525, y1: 82, x2: 575, y2: 142, tone: 'ok' },
        { x1: 705, y1: 82, x2: 755, y2: 142, tone: 'ok' },
      ],
      nodes: [
        { id: 'e20', label: '20', sub: 'p=1', x: 525, y: 82, tone: 'ok' },
        { id: 'e10', label: '10', sub: 'p=5', x: 470, y: 142, tone: 'ok' },
        { id: 'e24', label: '24', sub: 'p=7', x: 575, y: 142, tone: 'ok' },
        { id: 'e30', label: '30', sub: 'p=3', x: 705, y: 82, tone: 'ok' },
        { id: 'e40', label: '40', sub: 'p=9', x: 755, y: 142, tone: 'ok' },
      ],
      caption: 'p(20)=1 < p(24)=7 and p(30)=3 < p(40)=9 automatically!',
    },
    stepSummaries: [
      'Predict how split(root, 25) partitions the Treap into L (<= 25) and R (> 25) while maintaining both BST and Heap order.',
      'Observe: At 20 <= 25, 20 stays in L and we recurse on 20.right (30). At 30 > 25, 30 stays in R and we recurse on 30.left (24), returning (24, NULL).',
      'Explain: Descending a single O(log n) spine re-hangs orphan subtrees onto L.right / R.left. Because original parent priorities were strictly smaller, heap order holds automatically with zero rotations!',
    ],
    metrics: {
      before: '1 Treap (5 nodes)',
      after: 'L=[10,20,24], R=[30,40]',
      metricLabel: 'Expected Spine Depth',
      verdict: 'O(log n) w/ 0 rotation cases',
    },
  },
  'splay-zigzig': {
    id: 'splay-zigzig',
    shortLabel: '3. Splay Zig-Zig',
    title: 'Splay Tree: Zig-Zig Path Halving vs. Naive Move-to-Root',
    questionStem:
      'Given a linear left-spine [50 -> 40 -> 30 -> 20 -> 10] (height 4), splaying 10 to root via Zig-Zig (rotate grandparent first, then parent): what happens to tree height and long-spine depths?',
    options: [
      { id: 'splay-still-4', label: 'Stays height 4 (merely reverses spine direction)' },
      { id: 'splay-halved', label: 'Folds pairs into branches (h = 4 -> 3 here; cuts long chains ~in half)' },
      { id: 'splay-flat', label: 'Collapses into a 1-level flat array' },
    ],
    truth: 'splay-halved',
    leftPanel: {
      heading: 'A. Adversarial Left-Spine (h = 4)',
      sublabel: 'Target key 10 sits at depth 4',
      edges: [
        { x1: 270, y1: 64, x2: 230, y2: 96, tone: 'warn' },
        { x1: 230, y1: 96, x2: 190, y2: 128, tone: 'warn' },
        { x1: 190, y1: 128, x2: 150, y2: 160, tone: 'warn' },
        { x1: 150, y1: 160, x2: 110, y2: 192, tone: 'accent' },
      ],
      nodes: [
        { id: 's50', label: '50', x: 270, y: 64, tone: 'warn' },
        { id: 's40', label: '40', x: 230, y: 96, tone: 'warn' },
        { id: 's30', label: '30', x: 190, y: 128, tone: 'warn' },
        { id: 's20', label: '20', x: 150, y: 160, tone: 'warn' },
        { id: 's10', label: '10*', x: 110, y: 192, tone: 'accent' },
      ],
      caption: 'Naive Move-to-Root leaves [10->50->40->30->20] at h=4!',
    },
    observePanel: {
      heading: 'B. Observe: Step 1 Zig-Zig on (30, 20, 10)',
      sublabel: 'RotateRight(30) FIRST, then RotateRight(20)',
      edges: [
        { x1: 650, y1: 68, x2: 605, y2: 98, tone: 'neutral' },
        { x1: 605, y1: 98, x2: 550, y2: 130, tone: 'accent' },
        { x1: 550, y1: 130, x2: 595, y2: 162, tone: 'ok' },
        { x1: 595, y1: 162, x2: 640, y2: 194, tone: 'ok' },
      ],
      nodes: [
        { id: 'os50', label: '50', x: 650, y: 68, tone: 'neutral' },
        { id: 'os40', label: '40', x: 605, y: 98, tone: 'neutral' },
        { id: 'os10', label: '10*', x: 550, y: 130, tone: 'accent' },
        { id: 'os20', label: '20', x: 595, y: 162, tone: 'ok' },
        { id: 'os30', label: '30', x: 640, y: 194, tone: 'ok' },
      ],
      caption: '20-30 fold right off the spine; next Zig-Zig runs on (50, 40, 10)',
    },
    explainPanel: {
      heading: 'C. Result: Height Folded (h = 4 -> 3; ~50% on Long Chains)',
      sublabel: 'Potential Phi drops 6.91 -> 5.32 (-1.58 bits)',
      edges: [
        { x1: 530, y1: 76, x2: 630, y2: 118, tone: 'ok' },
        { x1: 630, y1: 118, x2: 585, y2: 164, tone: 'ok' },
        { x1: 630, y1: 118, x2: 675, y2: 164, tone: 'ok' },
        { x1: 585, y1: 164, x2: 555, y2: 198, tone: 'ok' },
      ],
      nodes: [
        { id: 'es10', label: '10', sub: 'root', x: 530, y: 76, tone: 'ok' },
        { id: 'es40', label: '40', x: 630, y: 118, tone: 'ok' },
        { id: 'es20', label: '20', x: 585, y: 164, tone: 'ok' },
        { id: 'es50', label: '50', x: 675, y: 164, tone: 'ok' },
        { id: 'es30', label: '30', x: 555, y: 198, tone: 'ok' },
      ],
      caption: 'Depth drops 4 -> 3 here; on a chain of length k it drops ~k/2!',
    },
    stepSummaries: [
      'Predict the tree height after splaying key 10 from the bottom of a 5-node left spine using Zig-Zig double rotations.',
      'Observe: Zig-Zig rotates the grandparent (30) before the parent (20), folding (20, 30) off the left spine, then repeats on (50, 40, 10).',
      'Explain: Unlike Move-to-Root (which leaves the spine at height 4), Zig-Zig folds pairs off the path (h = 4 -> 3 here, and ~k/2 on a deep length-k chain), releasing 1.58 bits of potential credit!',
    ],
    metrics: {
      before: 'h = 4 (Phi = 6.91)',
      after: 'h = 3 (Phi = 5.32, ~50% on long chains)',
      metricLabel: 'Amortized Access Bound',
      verdict: '<= 3(r\'(x) - r(x)) + 1',
    },
  },
  'concurrent-mesi': {
    id: 'concurrent-mesi',
    shortLabel: '4. Read Contention',
    title: '16-Core Read-Mostly Workload: Splay Tree vs. Lock-Free InlineSkipList',
    questionStem:
      '16 CPU cores run 99% concurrent read-only find(k) lookups on a shared ordered index. What happens to L1D cache coherence in a Splay Tree vs. RocksDB InlineSkipList?',
    options: [
      { id: 'mesi-shared', label: 'Both keep all nodes in Shared (S) cache lines with zero stalls' },
      { id: 'mesi-bounce', label: 'Splay writes on every read (MESI Modified bounce + write lock); InlineSkipList stays Shared (S)' },
      { id: 'mesi-l1-hit', label: 'Splay skips L1 cache completely and reads registers directly' },
    ],
    truth: 'mesi-bounce',
    isWarningAfter: true,
    leftPanel: {
      heading: 'A. Splay find(k) Mutates Root Pointer',
      sublabel: 'Read-only lookup still rotates & writes memory!',
      edges: [
        { x1: 110, y1: 86, x2: 205, y2: 126, tone: 'danger' },
        { x1: 300, y1: 86, x2: 205, y2: 126, tone: 'danger' },
        { x1: 205, y1: 152, x2: 205, y2: 188, tone: 'danger' },
      ],
      nodes: [
        { id: 'c0', label: 'Core 0 find()', x: 105, y: 82, w: 120, h: 28, tone: 'warn', shape: 'rect' },
        { id: 'c1', label: 'Core 1 find()', x: 305, y: 82, w: 120, h: 28, tone: 'warn', shape: 'rect' },
        { id: 'rwlock', label: 'Exclusive Mutex / Write-Lock!', x: 205, y: 138, w: 230, h: 28, tone: 'danger', shape: 'rect' },
        { id: 'sroot', label: 'Root CL: MESI (M) Bounce', x: 205, y: 196, w: 220, h: 28, tone: 'danger', shape: 'rect' },
      ],
      caption: 'Every read invalidates L1D lines on all 15 other cores',
    },
    observePanel: {
      heading: 'B. Observe: Splay Serialization vs. InlineSkipList',
      sublabel: 'Compare read-path memory writes per lookup',
      edges: [
        { x1: 480, y1: 92, x2: 560, y2: 92, tone: 'danger' },
        { x1: 480, y1: 170, x2: 560, y2: 170, tone: 'ok' },
      ],
      nodes: [
        { id: 'spl1', label: 'Splay find()', x: 480, y: 92, w: 96, h: 28, tone: 'danger', shape: 'rect' },
        { id: 'spl2', label: 'Writes ptrs -> 16-core serialize', x: 675, y: 92, w: 215, h: 28, tone: 'danger', shape: 'rect' },
        { id: 'isk1', label: 'InlineSkipList', x: 480, y: 170, w: 104, h: 28, tone: 'ok', shape: 'rect' },
        { id: 'isk2', label: 'Acquire loads -> 0 writes (Shared)', x: 675, y: 170, w: 215, h: 28, tone: 'ok', shape: 'rect' },
      ],
      caption: 'Skip List readers never mutate next[] pointers during lookup',
    },
    explainPanel: {
      heading: 'C. Explain: Read-Path Mutability Trap',
      sublabel: 'Splay = single-threaded/partitioned; SkipList = concurrent',
      edges: [
        { x1: 520, y1: 100, x2: 690, y2: 100, tone: 'danger' },
        { x1: 520, y1: 172, x2: 690, y2: 172, tone: 'ok' },
      ],
      nodes: [
        { id: 'ex1', label: 'Splay: 0% read scaling', x: 510, y: 100, w: 156, h: 30, tone: 'danger', shape: 'rect' },
        { id: 'ex2', label: 'Thread-local / Zipf cache', x: 702, y: 100, w: 188, h: 30, tone: 'warn', shape: 'rect' },
        { id: 'ex3', label: 'SkipList: linear reads', x: 510, y: 172, w: 156, h: 30, tone: 'ok', shape: 'rect' },
        { id: 'ex4', label: 'RocksDB / crossbeam', x: 702, y: 172, w: 188, h: 30, tone: 'ok', shape: 'rect' },
      ],
      caption: 'Lock-free Acquire loads keep hot upper levels in L1/L2 Shared (S)',
    },
    stepSummaries: [
      'Predict what happens to L1D cache lines when 16 CPU cores concurrently run read-only find(k) lookups on a shared Splay Tree versus a lock-free Skip List.',
      'Observe: A Splay Tree mutates child/root pointers on EVERY find(k), forcing exclusive locking and MESI Modified (M) cache-line invalidation across all cores.',
      'Explain: Read-only lookups on RocksDB InlineSkipList or Rust crossbeam-skiplist perform zero writes (pure Acquire loads), keeping upper express lanes in Shared (S) L1/L2 cache lines for linear multi-core scaling.',
    ],
    metrics: {
      before: 'Splay: ~16x lock serialization',
      after: 'SkipList: lock-free Shared (S) reads',
      metricLabel: 'Coherence Traffic on Read',
      verdict: 'Never share a raw Splay Tree across reader threads',
    },
  },
};

const STEP_LABELS = ['1. Predict', '2. Observe', '3. Explain'] as const;

function toneColors(tone: SvgNode['tone']) {
  switch (tone) {
    case 'ok':
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    case 'warn':
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    case 'danger':
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    case 'accent':
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
    default:
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text)' };
  }
}

function edgeStroke(tone?: SvgEdge['tone']) {
  switch (tone) {
    case 'ok':
      return 'var(--ok)';
    case 'warn':
      return 'var(--warn)';
    case 'danger':
      return 'var(--danger)';
    case 'accent':
      return 'var(--accent)';
    default:
      return 'var(--border-strong)';
  }
}

function renderPanelContent(panel: PanelSpec, animClass: string) {
  return (
    <g className={animClass}>
      {panel.edges.map((e, i) => (
        <line
          key={`e-${i}`}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          stroke={edgeStroke(e.tone)}
          strokeWidth={e.tone && e.tone !== 'neutral' ? '2.2' : '1.6'}
          strokeDasharray={e.dashed ? '4 3' : undefined}
        />
      ))}
      {panel.nodes.map((n) => {
        const c = toneColors(n.tone);
        if (n.shape === 'rect') {
          const w = n.w ?? 36;
          const h = n.h ?? 24;
          return (
            <g key={n.id}>
              <rect
                x={n.x - w / 2}
                y={n.y - h / 2}
                width={w}
                height={h}
                rx="5"
                fill={c.fill}
                stroke={c.stroke}
                strokeWidth="1.5"
              />
              <text
                x={n.x}
                y={n.y + 3.5}
                textAnchor="middle"
                fontSize="8.6"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={n.tone === 'neutral' ? 'var(--text)' : c.text}
              >
                {n.label}
              </text>
            </g>
          );
        }
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="15" fill={c.fill} stroke={c.stroke} strokeWidth="1.8" />
            <text
              x={n.x}
              y={n.y + 3.5}
              textAnchor="middle"
              fontSize="9.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {n.label}
            </text>
            {n.sub && (
              <text
                x={n.x}
                y={n.y + 25}
                textAnchor="middle"
                fontSize="8"
                fontFamily="var(--font-mono)"
                fill={c.text}
              >
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
      {panel.caption && (
        <text
          x={panel.nodes[0]?.x && panel.nodes[0].x > 410 ? 613 : 207}
          y="231"
          textAnchor="middle"
          fontSize="8.4"
          fontFamily="var(--font-mono)"
          fill="var(--text-muted)"
        >
          {panel.caption}
        </text>
      )}
    </g>
  );
}

export function SkipListTreapSplayLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('skiplist-search');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);

  const preset = PRESETS[presetId];
  const showObserve = step >= 1;
  const showExplain = step >= 2;
  const rightSpec = showExplain ? preset.explainPanel : preset.observePanel;

  useGSAP(
    () => {
      if (!containerRef.current) return;
      if (reducedMotion) {
        gsap.set(containerRef.current.querySelectorAll('.ds11-lab-anim'), { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        containerRef.current.querySelectorAll('.ds11-lab-anim'),
        { opacity: 0.45, y: 4 },
        { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', overwrite: 'auto' },
      );
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] },
  );

  const selectPreset = (nextId: PresetId) => {
    setPresetId(nextId);
    setStep(0);
    setPrediction(null);
  };

  const predictionMatched = prediction === preset.truth;
  const bannerClass = !showExplain
    ? ''
    : preset.isWarningAfter
    ? 'warn'
    : 'ok';

  return (
    <CustomLab
      title="Interactive POE Lab: Skip Lists, Treaps & Splay Trees"
      badge="Randomized & Self-Adjusting · Step-0 POE"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="step-btn"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            onClick={() => setStep((s) => Math.min(2, s + 1))}
            disabled={step === 2}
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
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Preset Selector + Step Pills */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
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

        {/* Prediction Prompt */}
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

        {/* Dual-Panel SVG */}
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
              {preset.metrics.verdict}
            </span>
          </div>

          <svg
            viewBox="0 0 820 248"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive simulation for ${preset.title}`}
          >
            {/* Left Panel */}
            <rect
              x="12"
              y="8"
              width="390"
              height="232"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
              {preset.leftPanel.heading}
            </text>
            <text x="26" y="45" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {preset.leftPanel.sublabel}
            </text>
            {renderPanelContent(preset.leftPanel, 'ds11-lab-anim')}

            {/* Right Panel */}
            <rect
              x="418"
              y="8"
              width="390"
              height="232"
              rx="10"
              fill="var(--bg-elevated)"
              stroke={
                !showObserve
                  ? 'var(--border)'
                  : showExplain && !preset.isWarningAfter
                  ? 'var(--ok)'
                  : preset.isWarningAfter && showExplain
                  ? 'var(--warn)'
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
                  fontSize="9.8"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-faint)"
                >
                  Select an option above, then click Next to Observe
                </text>
              </g>
            ) : (
              <>
                <text
                  x="432"
                  y="29"
                  fontSize="11"
                  fontWeight="700"
                  fill={
                    showExplain && !preset.isWarningAfter
                      ? 'var(--ok)'
                      : preset.isWarningAfter && showExplain
                      ? 'var(--warn)'
                      : 'var(--accent)'
                  }
                >
                  {rightSpec.heading}
                </text>
                <text x="432" y="45" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {rightSpec.sublabel}
                </text>
                {renderPanelContent(rightSpec, 'ds11-lab-anim')}
              </>
            )}
          </svg>
        </div>

        {/* Step Summary & Metrics */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showExplain && !preset.isWarningAfter && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showExplain && preset.isWarningAfter && (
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
                  <strong>Before:</strong> {preset.metrics.before} · <strong>After:</strong>{' '}
                  {preset.metrics.after} · <strong>{preset.metrics.metricLabel}:</strong>{' '}
                  {preset.metrics.verdict}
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
