import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Info,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'heap-sift-down'
  | 'floyd-build-heap'
  | 'trie-radix-compress'
  | 'dsu-rank-compress';

type PredictionChoice =
  | 'swap-left-5'
  | 'swap-right-4'
  | 'swap-last-10'
  | 'start-i0'
  | 'start-i2'
  | 'start-i6'
  | 'trie-7-radix-3'
  | 'trie-3-radix-1'
  | 'trie-1-radix-1'
  | 'p3-0-p4-0'
  | 'p3-2-p0-4'
  | 'p3-0-p4-3';

interface ArrayCellSpec {
  idx: string;
  val: string;
  tone?: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger';
}

interface HeapNodeSpec {
  id: string;
  label: string;
  idxTag: string;
  x: number;
  y: number;
  tone?: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger';
}

interface EdgeSpec {
  from: string;
  to: string;
  edgeLabel?: string;
  tone?: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger';
}

interface HeapPanelSpec {
  kind: 'heap';
  heading: string;
  sublabel: string;
  nodes: HeapNodeSpec[];
  edges: EdgeSpec[];
  cells: ArrayCellSpec[];
  arrayLabel: string;
}

interface TrieNodeSpec {
  id: string;
  label: string;
  x: number;
  y: number;
  terminal?: string;
  tone?: 'neutral' | 'accent' | 'ok' | 'warn';
}

interface TriePanelSpec {
  kind: 'trie';
  heading: string;
  sublabel: string;
  nodes: TrieNodeSpec[];
  edges: EdgeSpec[];
  footerNote: string;
}

interface DsuNodeSpec {
  id: string;
  label: string;
  badge?: string;
  x: number;
  y: number;
  tone?: 'neutral' | 'accent' | 'ok' | 'warn';
}

interface DsuPanelSpec {
  kind: 'dsu';
  heading: string;
  sublabel: string;
  nodes: DsuNodeSpec[];
  edges: EdgeSpec[];
  cells: ArrayCellSpec[];
  arrayLabel: string;
}

type PanelSpec = HeapPanelSpec | TriePanelSpec | DsuPanelSpec;

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  questionStem: string;
  options: { id: PredictionChoice; label: string }[];
  truth: PredictionChoice;
  beforePanel: PanelSpec;
  observePanel: PanelSpec;
  afterPanel: PanelSpec;
  stepSummaries: [string, string, string];
  metrics: {
    complexity: string;
    detailBefore: string;
    detailAfter: string;
    verdict: string;
  };
}

const STEP_LABELS = ['1. Predict', '2. Observe', '3. Explain'] as const;

function toneColors(tone: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger' = 'neutral') {
  switch (tone) {
    case 'accent':
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
    case 'ok':
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    case 'warn':
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    case 'danger':
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    default:
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text)' };
  }
}

function makeHeapTreeNodes(
  values: (string | null)[],
  offsetX: number,
  tones: Partial<Record<number, HeapNodeSpec['tone']>> = {}
): { nodes: HeapNodeSpec[]; edges: EdgeSpec[] } {
  const coords: { x: number; y: number }[] = [
    { x: 207 + offsetX, y: 78 },
    { x: 125 + offsetX, y: 126 },
    { x: 289 + offsetX, y: 126 },
    { x: 84 + offsetX, y: 174 },
    { x: 166 + offsetX, y: 174 },
    { x: 248 + offsetX, y: 174 },
    { x: 330 + offsetX, y: 174 },
  ];
  const nodes: HeapNodeSpec[] = [];
  const edges: EdgeSpec[] = [];
  values.forEach((val, idx) => {
    if (val === null) return;
    nodes.push({
      id: `h-${offsetX}-${idx}`,
      label: val,
      idxTag: `[${idx}]`,
      x: coords[idx].x,
      y: coords[idx].y,
      tone: tones[idx] ?? 'neutral',
    });
    if (idx > 0) {
      const p = Math.floor((idx - 1) / 2);
      if (values[p] !== null) {
        const childTone = tones[idx];
        edges.push({
          from: `h-${offsetX}-${p}`,
          to: `h-${offsetX}-${idx}`,
          tone: childTone === 'warn' || childTone === 'ok' || childTone === 'accent' ? childTone : 'neutral',
        });
      }
    }
  });
  return { nodes, edges };
}

const PRESETS: Record<PresetId, LabPreset> = {
  'heap-sift-down': {
    id: 'heap-sift-down',
    shortLabel: '1. Min-Heap Sift-Down',
    title: 'Binary Min-Heap pop_min() & sift_down on Implicit Array (2i+1, 2i+2)',
    questionStem:
      'After pop_min() removes 2 and places last item 8 at root A[0] ([8, 5, 4, 12, 9, 10]), which child does sift_down swap 8 with first, and what is A[0] at the end?',
    options: [
      { id: 'swap-left-5', label: 'Swap with left child A[1]=5; final A[0]=5' },
      { id: 'swap-right-4', label: 'Swap with right child A[2]=4; final A[0]=4' },
      { id: 'swap-last-10', label: 'Swap with A[5]=10; final A[0]=8' },
    ],
    truth: 'swap-right-4',
    beforePanel: {
      kind: 'heap',
      heading: 'A. pop_min() Moves Last Element A[6]=8 to Root',
      sublabel: 'Violates min-heap at i=0: 8 > min(A[1]=5, A[2]=4)',
      ...makeHeapTreeNodes(['8', '5', '4', '12', '9', '10', null], 0, {
        0: 'warn',
        1: 'neutral',
        2: 'accent',
      }),
      arrayLabel: 'A[0..5] (n=6):',
      cells: [
        { idx: '0', val: '8', tone: 'warn' },
        { idx: '1', val: '5', tone: 'neutral' },
        { idx: '2', val: '4', tone: 'accent' },
        { idx: '3', val: '12', tone: 'neutral' },
        { idx: '4', val: '9', tone: 'neutral' },
        { idx: '5', val: '10', tone: 'neutral' },
      ],
    },
    observePanel: {
      kind: 'heap',
      heading: 'B. Observe: Swap A[0]=8 with Smaller Child A[2]=4',
      sublabel: 'min(A[1]=5, A[2]=4) = A[2]=4 -> swap(0, 2)',
      ...makeHeapTreeNodes(['4', '5', '8', '12', '9', '10', null], 406, {
        0: 'ok',
        2: 'accent',
        5: 'neutral',
      }),
      arrayLabel: 'A[0..5] after swap(0,2):',
      cells: [
        { idx: '0', val: '4', tone: 'ok' },
        { idx: '1', val: '5', tone: 'neutral' },
        { idx: '2', val: '8', tone: 'accent' },
        { idx: '3', val: '12', tone: 'neutral' },
        { idx: '4', val: '9', tone: 'neutral' },
        { idx: '5', val: '10', tone: 'neutral' },
      ],
    },
    afterPanel: {
      kind: 'heap',
      heading: 'C. Explain: Check Child A[5]=10 -> Stop (8 <= 10)',
      sublabel: '2*2+1=5 (<6), 2*2+2=6 (>=6 out of bounds); heap restored!',
      ...makeHeapTreeNodes(['4', '5', '8', '12', '9', '10', null], 406, {
        0: 'ok',
        1: 'ok',
        2: 'ok',
        3: 'ok',
        4: 'ok',
        5: 'ok',
      }),
      arrayLabel: 'Final Min-Heap:',
      cells: [
        { idx: '0', val: '4', tone: 'ok' },
        { idx: '1', val: '5', tone: 'ok' },
        { idx: '2', val: '8', tone: 'ok' },
        { idx: '3', val: '12', tone: 'ok' },
        { idx: '4', val: '9', tone: 'ok' },
        { idx: '5', val: '10', tone: 'ok' },
      ],
    },
    stepSummaries: [
      'Predict which child sift_down picks at root i = 0 when A[0] = 8 has left child A[1] = 5 and right child A[2] = 4.',
      'Observe: sift_down must swap with the SMALLER child (A[2] = 4) so the new root 4 is <= both children (4 <= 5 and 4 <= 8). Swapping with 5 would violate 5 <= 4.',
      'Explain: At index i = 2, the only in-bounds child is left = 2*2+1 = 5 (A[5] = 10). Since 8 <= 10, the loop terminates in O(log n) worst-case swaps with zero pointers.',
    ],
    metrics: {
      complexity: 'O(log n) time · O(1) extra space',
      detailBefore: 'A[0]=8 (violates children 5, 4)',
      detailAfter: 'A=[4, 5, 8, 12, 9, 10] (valid min-heap)',
      verdict: '1 swap, 3 comparisons — heap invariant restored',
    },
  },
  'floyd-build-heap': {
    id: 'floyd-build-heap',
    shortLabel: '2. Floyd Build-Heap',
    title: "Floyd's Bottom-Up O(n) build_min_heap on [14, 9, 11, 3, 7, 2, 10]",
    questionStem:
      "Running Floyd's bottom-up build_min_heap on [14, 9, 11, 3, 7, 2, 10] (n = 7), at which index i does the loop start, and how many swaps happen in total?",
    options: [
      { id: 'start-i0', label: 'Starts at root i = 0; 6 swaps total' },
      { id: 'start-i2', label: 'Starts at i = floor(n/2)-1 = 2; 4 swaps total' },
      { id: 'start-i6', label: 'Starts at leaf i = 6; 7 swaps total' },
    ],
    truth: 'start-i2',
    beforePanel: {
      kind: 'heap',
      heading: 'A. Unordered Array (Leaves 3..6 Already Valid)',
      sublabel: 'Indices floor(7/2)..6 have 0 children -> skip all 4 leaves',
      ...makeHeapTreeNodes(['14', '9', '11', '3', '7', '2', '10'], 0, {
        0: 'warn',
        1: 'warn',
        2: 'warn',
      }),
      arrayLabel: 'Input A[0..6]:',
      cells: [
        { idx: '0', val: '14', tone: 'warn' },
        { idx: '1', val: '9', tone: 'warn' },
        { idx: '2', val: '11', tone: 'warn' },
        { idx: '3', val: '3', tone: 'neutral' },
        { idx: '4', val: '7', tone: 'neutral' },
        { idx: '5', val: '2', tone: 'neutral' },
        { idx: '6', val: '10', tone: 'neutral' },
      ],
    },
    observePanel: {
      kind: 'heap',
      heading: 'B. Observe: sift_down(i=2) & sift_down(i=1)',
      sublabel: 'i=2: swap(11, 2); i=1: swap(9, 3) -> 2 swaps so far',
      ...makeHeapTreeNodes(['14', '3', '2', '9', '7', '11', '10'], 406, {
        0: 'warn',
        1: 'accent',
        2: 'accent',
        3: 'accent',
        5: 'accent',
      }),
      arrayLabel: 'After i=2, i=1:',
      cells: [
        { idx: '0', val: '14', tone: 'warn' },
        { idx: '1', val: '3', tone: 'accent' },
        { idx: '2', val: '2', tone: 'accent' },
        { idx: '3', val: '9', tone: 'accent' },
        { idx: '4', val: '7', tone: 'neutral' },
        { idx: '5', val: '11', tone: 'accent' },
        { idx: '6', val: '10', tone: 'neutral' },
      ],
    },
    afterPanel: {
      kind: 'heap',
      heading: 'C. Explain: sift_down(i=0) Cascades 14 -> 2 -> 10',
      sublabel: 'swap(0,2) then swap(2,6) -> 2+2 = 4 swaps total (O(n))',
      ...makeHeapTreeNodes(['2', '3', '10', '9', '7', '11', '14'], 406, {
        0: 'ok',
        1: 'ok',
        2: 'ok',
        3: 'ok',
        4: 'ok',
        5: 'ok',
        6: 'ok',
      }),
      arrayLabel: 'Heapified A:',
      cells: [
        { idx: '0', val: '2', tone: 'ok' },
        { idx: '1', val: '3', tone: 'ok' },
        { idx: '2', val: '10', tone: 'ok' },
        { idx: '3', val: '9', tone: 'ok' },
        { idx: '4', val: '7', tone: 'ok' },
        { idx: '5', val: '11', tone: 'ok' },
        { idx: '6', val: '14', tone: 'ok' },
      ],
    },
    stepSummaries: [
      'Predict where Floyd bottom-up heapify begins when n = 7 and how many swaps occur on [14, 9, 11, 3, 7, 2, 10].',
      'Observe: Leaves at indices 3..6 are already trivial 1-node heaps. Starting at i = floor(7/2) - 1 = 2: A[2]=11 swaps with A[5]=2 (1 swap), then i = 1: A[1]=9 swaps with A[3]=3 (2 swaps).',
      'Explain: Finally i = 0 sifts 14 past A[2]=2 and then past A[6]=10 (2 more swaps -> 4 swaps total). Because >= half of nodes are leaves (0 work), total work sums to <= 2n = O(n).',
    ],
    metrics: {
      complexity: 'O(n) worst-case build_heap',
      detailBefore: 'Unordered [14, 9, 11, 3, 7, 2, 10]',
      detailAfter: 'Valid [2, 3, 10, 9, 7, 11, 14]',
      verdict: '4 swaps total across 3 internal nodes (i=2,1,0)',
    },
  },
  'trie-radix-compress': {
    id: 'trie-radix-compress',
    shortLabel: '3. Prefix vs. Radix Trie',
    title: 'Prefix Trie vs. Radix Trie Edge Compression on ["car", "cart", "cat"] + "cartoon"',
    questionStem:
      'Inserting "cartoon" into a trie holding ["car", "cart", "cat"]: how many NEW nodes does an uncompressed Prefix Trie allocate vs. a compressed Radix Trie?',
    options: [
      { id: 'trie-7-radix-3', label: '7 new Trie nodes vs. 3 new Radix nodes' },
      { id: 'trie-3-radix-1', label: '3 new Trie nodes (o->o->n) vs. 1 Radix node (edge "oon")' },
      { id: 'trie-1-radix-1', label: '1 new Trie node vs. 1 new Radix node' },
    ],
    truth: 'trie-3-radix-1',
    beforePanel: {
      kind: 'trie',
      heading: 'A. Initial Prefix Trie: ["car", "cart", "cat"]',
      sublabel: '6 nodes total; shared prefix "ca" reused by all 3 keys',
      nodes: [
        { id: 'r', label: 'root', x: 44, y: 108, tone: 'neutral' },
        { id: 'c', label: 'c', x: 90, y: 108, tone: 'neutral' },
        { id: 'a', label: 'a', x: 136, y: 108, tone: 'neutral' },
        { id: 'r2', label: 'r', x: 184, y: 108, terminal: 'car*', tone: 'ok' },
        { id: 't1', label: 't', x: 232, y: 108, terminal: 'cart*', tone: 'ok' },
        { id: 't2', label: 't', x: 184, y: 174, terminal: 'cat*', tone: 'ok' },
      ],
      edges: [
        { from: 'r', to: 'c', edgeLabel: 'c' },
        { from: 'c', to: 'a', edgeLabel: 'a' },
        { from: 'a', to: 'r2', edgeLabel: 'r' },
        { from: 'r2', to: 't1', edgeLabel: 't' },
        { from: 'a', to: 't2', edgeLabel: 't' },
      ],
      footerNote: 'Each 1-char edge pays full child-pointer array overhead in naive tries.',
    },
    observePanel: {
      kind: 'trie',
      heading: 'B. Observe: Uncompressed Trie Appends 3 Nodes (o->o->n)',
      sublabel: 'Follows c->a->r->t, then allocates 3 single-child nodes',
      nodes: [
        { id: 'r', label: 'root', x: 446, y: 108, tone: 'neutral' },
        { id: 'c', label: 'c', x: 490, y: 108, tone: 'accent' },
        { id: 'a', label: 'a', x: 534, y: 108, tone: 'accent' },
        { id: 'r2', label: 'r', x: 578, y: 108, terminal: 'car*', tone: 'accent' },
        { id: 't1', label: 't', x: 622, y: 108, terminal: 'cart*', tone: 'accent' },
        { id: 'o1', label: 'o', x: 666, y: 108, tone: 'warn' },
        { id: 'o2', label: 'o', x: 710, y: 108, tone: 'warn' },
        { id: 'n', label: 'n', x: 754, y: 108, terminal: 'cartoon*', tone: 'warn' },
        { id: 't2', label: 't', x: 578, y: 174, terminal: 'cat*', tone: 'neutral' },
      ],
      edges: [
        { from: 'r', to: 'c', edgeLabel: 'c', tone: 'accent' },
        { from: 'c', to: 'a', edgeLabel: 'a', tone: 'accent' },
        { from: 'a', to: 'r2', edgeLabel: 'r', tone: 'accent' },
        { from: 'r2', to: 't1', edgeLabel: 't', tone: 'accent' },
        { from: 't1', to: 'o1', edgeLabel: 'o', tone: 'warn' },
        { from: 'o1', to: 'o2', edgeLabel: 'o', tone: 'warn' },
        { from: 'o2', to: 'n', edgeLabel: 'n', tone: 'warn' },
        { from: 'a', to: 't2', edgeLabel: 't' },
      ],
      footerNote: 'Uncompressed: 9 nodes total (3 new nodes just for suffix "oon").',
    },
    afterPanel: {
      kind: 'trie',
      heading: 'C. Explain: Radix Trie Merges Chains -> 1 New Node ("oon")',
      sublabel: 'Only branching prefixes & terminals keep nodes (6 nodes total)',
      nodes: [
        { id: 'r', label: 'root', x: 452, y: 112, tone: 'neutral' },
        { id: 'ca', label: 'ca', x: 530, y: 112, tone: 'ok' },
        { id: 'car', label: 'car', x: 608, y: 94, terminal: 'car*', tone: 'ok' },
        { id: 'cart', label: 'cart', x: 686, y: 94, terminal: 'cart*', tone: 'ok' },
        { id: 'toon', label: 'oon', x: 766, y: 94, terminal: 'cartoon*', tone: 'ok' },
        { id: 'cat', label: 'cat', x: 608, y: 170, terminal: 'cat*', tone: 'ok' },
      ],
      edges: [
        { from: 'r', to: 'ca', edgeLabel: '"ca"', tone: 'ok' },
        { from: 'ca', to: 'car', edgeLabel: '"r"', tone: 'ok' },
        { from: 'car', to: 'cart', edgeLabel: '"t"', tone: 'ok' },
        { from: 'cart', to: 'toon', edgeLabel: '"oon"', tone: 'ok' },
        { from: 'ca', to: 'cat', edgeLabel: '"t"', tone: 'ok' },
      ],
      footerNote: 'Radix compression bounds total nodes to <= 2N regardless of key length.',
    },
    stepSummaries: [
      'Predict how many new nodes inserting "cartoon" adds in an uncompressed character Trie vs. a compressed Radix Trie.',
      'Observe: Prefix "cart" already exists, so an uncompressed Trie walks 4 edges and allocates 3 single-child nodes (o -> o -> n) for the non-branching tail.',
      'Explain: A Radix (Patricia) Trie collapses any single-child chain into one multi-character edge ("ca", "oon"), allocating only 1 new node and capping tree height & cache misses.',
    ],
    metrics: {
      complexity: 'O(L) lookup, independent of N keys',
      detailBefore: 'Uncompressed: 6 -> 9 nodes (+3)',
      detailAfter: 'Radix compressed: 5 -> 6 nodes (+1)',
      verdict: 'Radix collapses single-child chains into 1 edge',
    },
  },
  'dsu-rank-compress': {
    id: 'dsu-rank-compress',
    shortLabel: '4. DSU Rank + Compression',
    title: 'Disjoint-Set Union (DSU): union(3, 5) with Path Compression & Union by Rank',
    questionStem:
      'Tree A has chain 3 -> 2 -> 0 (rank[0]=2) and Tree B has 5 -> 4 (rank[4]=1). Calling union(3, 5) with Path Compression + Union by Rank: what are parent[3] and parent[4]?',
    options: [
      { id: 'p3-0-p4-0', label: 'parent[3] = 0 (compressed) & parent[4] = 0 (rank[0]=2)' },
      { id: 'p3-2-p0-4', label: 'parent[3] = 2 & parent[0] = 4 (rank[4] becomes 3)' },
      { id: 'p3-0-p4-3', label: 'parent[3] = 0 & parent[4] = 3 (attaches to node 3)' },
    ],
    truth: 'p3-0-p4-0',
    beforePanel: {
      kind: 'dsu',
      heading: 'A. Initial Forest: {0,1,2,3} and {4,5}',
      sublabel: 'rank[0]=2, rank[4]=1; node 3 is at depth 2 via 3->2->0',
      nodes: [
        { id: 'n0', label: '0', badge: 'rk=2', x: 138, y: 82, tone: 'accent' },
        { id: 'n1', label: '1', x: 90, y: 134, tone: 'neutral' },
        { id: 'n2', label: '2', badge: 'rk=1', x: 186, y: 134, tone: 'neutral' },
        { id: 'n3', label: '3', x: 186, y: 182, tone: 'warn' },
        { id: 'n4', label: '4', badge: 'rk=1', x: 312, y: 82, tone: 'accent' },
        { id: 'n5', label: '5', x: 312, y: 134, tone: 'warn' },
      ],
      edges: [
        { from: 'n1', to: 'n0' },
        { from: 'n2', to: 'n0' },
        { from: 'n3', to: 'n2', tone: 'warn' },
        { from: 'n5', to: 'n4', tone: 'warn' },
      ],
      arrayLabel: 'parent[0..5]:',
      cells: [
        { idx: '0', val: '0', tone: 'accent' },
        { idx: '1', val: '0', tone: 'neutral' },
        { idx: '2', val: '0', tone: 'neutral' },
        { idx: '3', val: '2', tone: 'warn' },
        { idx: '4', val: '4', tone: 'accent' },
        { idx: '5', val: '4', tone: 'warn' },
      ],
    },
    observePanel: {
      kind: 'dsu',
      heading: 'B. Observe: find(3) Compresses 3->0; find(5)=4',
      sublabel: 'Path compression rewires parent[3] = 0 on recursion unwind',
      nodes: [
        { id: 'n0', label: '0', badge: 'rk=2', x: 544, y: 82, tone: 'ok' },
        { id: 'n1', label: '1', x: 472, y: 136, tone: 'neutral' },
        { id: 'n2', label: '2', badge: 'rk=1', x: 544, y: 136, tone: 'neutral' },
        { id: 'n3', label: '3', x: 616, y: 136, tone: 'ok' },
        { id: 'n4', label: '4', badge: 'rk=1', x: 718, y: 82, tone: 'accent' },
        { id: 'n5', label: '5', x: 718, y: 136, tone: 'accent' },
      ],
      edges: [
        { from: 'n1', to: 'n0' },
        { from: 'n2', to: 'n0' },
        { from: 'n3', to: 'n0', tone: 'ok' },
        { from: 'n5', to: 'n4', tone: 'accent' },
      ],
      arrayLabel: 'parent[0..5]:',
      cells: [
        { idx: '0', val: '0', tone: 'ok' },
        { idx: '1', val: '0', tone: 'neutral' },
        { idx: '2', val: '0', tone: 'neutral' },
        { idx: '3', val: '0', tone: 'ok' },
        { idx: '4', val: '4', tone: 'accent' },
        { idx: '5', val: '4', tone: 'accent' },
      ],
    },
    afterPanel: {
      kind: 'dsu',
      heading: 'C. Explain: Attach Smaller Rank Root 4 Under Root 0',
      sublabel: 'rank[0]=2 > rank[4]=1 -> parent[4]=0, rank[0] stays 2',
      nodes: [
        { id: 'n0', label: '0', badge: 'rk=2', x: 584, y: 80, tone: 'ok' },
        { id: 'n1', label: '1', x: 468, y: 134, tone: 'ok' },
        { id: 'n2', label: '2', x: 536, y: 134, tone: 'ok' },
        { id: 'n3', label: '3', x: 604, y: 134, tone: 'ok' },
        { id: 'n4', label: '4', badge: 'rk=1', x: 684, y: 134, tone: 'ok' },
        { id: 'n5', label: '5', x: 684, y: 182, tone: 'ok' },
      ],
      edges: [
        { from: 'n1', to: 'n0', tone: 'ok' },
        { from: 'n2', to: 'n0', tone: 'ok' },
        { from: 'n3', to: 'n0', tone: 'ok' },
        { from: 'n4', to: 'n0', tone: 'ok' },
        { from: 'n5', to: 'n4', tone: 'ok' },
      ],
      arrayLabel: 'Final parent[]:',
      cells: [
        { idx: '0', val: '0', tone: 'ok' },
        { idx: '1', val: '0', tone: 'ok' },
        { idx: '2', val: '0', tone: 'ok' },
        { idx: '3', val: '0', tone: 'ok' },
        { idx: '4', val: '0', tone: 'ok' },
        { idx: '5', val: '4', tone: 'ok' },
      ],
    },
    stepSummaries: [
      'Predict how find(3), find(5), and union by rank update parent[3] and parent[4].',
      'Observe: find(3) walks 3 -> 2 -> 0 and compresses parent[3] = 0 directly. find(5) returns root 4.',
      'Explain: Union compares roots 0 (rank=2) and 4 (rank=1). Attaching the shallower tree 4 under 0 keeps max depth at 2 and achieves O(alpha(n)) amortized time.',
    ],
    metrics: {
      complexity: 'O(alpha(n)) <= 4 ops amortized',
      detailBefore: '3->2->0 (depth 2), 5->4 (depth 1)',
      detailAfter: 'parent[3]=0, parent[4]=0 (rank[0]=2)',
      verdict: 'Flattened + rank-balanced in 1 contiguous array',
    },
  },
};

function renderArrayStrip(cells: ArrayCellSpec[], offsetX: number, label: string) {
  const startX = offsetX + 124;
  const count = cells.length;
  const boxW = count === 7 ? 36 : 42;
  const gap = 4;
  return (
    <g>
      <text
        x={offsetX + 24}
        y={226}
        fontSize="9.5"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        {label}
      </text>
      {cells.map((cell, i) => {
        const c = toneColors(cell.tone);
        const bx = startX + i * (boxW + gap);
        return (
          <g key={`${offsetX}-cell-${cell.idx}`}>
            <rect
              x={bx}
              y={208}
              width={boxW}
              height={24}
              rx={4}
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth={1.3}
            />
            <text
              x={bx + boxW / 2}
              y={224}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={c.text}
            >
              {cell.val}
            </text>
            <text
              x={bx + boxW / 2}
              y={244}
              textAnchor="middle"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
              fill="var(--text-faint)"
            >
              [{cell.idx}]
            </text>
          </g>
        );
      })}
    </g>
  );
}

function renderPanelBody(panel: PanelSpec, offsetX: number, animClass: string) {
  if (panel.kind === 'heap') {
    const nodeMap = new Map(panel.nodes.map((n) => [n.id, n]));
    return (
      <g className={animClass}>
        {panel.edges.map((e) => {
          const a = nodeMap.get(e.from);
          const b = nodeMap.get(e.to);
          if (!a || !b) return null;
          const stroke =
            e.tone === 'ok'
              ? 'var(--ok)'
              : e.tone === 'warn'
              ? 'var(--warn)'
              : e.tone === 'accent'
              ? 'var(--accent)'
              : 'var(--border-strong)';
          return (
            <line
              key={`${e.from}-${e.to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={stroke}
              strokeWidth={e.tone && e.tone !== 'neutral' ? 2.1 : 1.5}
            />
          );
        })}
        {panel.nodes.map((n) => {
          const c = toneColors(n.tone);
          return (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={16} fill={c.fill} stroke={c.stroke} strokeWidth={1.7} />
              <text
                x={n.x}
                y={n.y + 4}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={c.text}
              >
                {n.label}
              </text>
              <text
                x={n.x + 19}
                y={n.y - 8}
                fontSize="8.2"
                fontFamily="var(--font-mono)"
                fill="var(--text-faint)"
              >
                {n.idxTag}
              </text>
            </g>
          );
        })}
        {renderArrayStrip(panel.cells, offsetX, panel.arrayLabel)}
      </g>
    );
  }

  if (panel.kind === 'trie') {
    const nodeMap = new Map(panel.nodes.map((n) => [n.id, n]));
    return (
      <g className={animClass}>
        {panel.edges.map((e) => {
          const a = nodeMap.get(e.from);
          const b = nodeMap.get(e.to);
          if (!a || !b) return null;
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const stroke =
            e.tone === 'ok'
              ? 'var(--ok)'
              : e.tone === 'warn'
              ? 'var(--warn)'
              : e.tone === 'accent'
              ? 'var(--accent)'
              : 'var(--border-strong)';
          return (
            <g key={`${e.from}-${e.to}`}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={stroke}
                strokeWidth={e.tone && e.tone !== 'neutral' ? 2.1 : 1.5}
              />
              {e.edgeLabel && (
                <text
                  x={mx}
                  y={my - 9}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={stroke === 'var(--border-strong)' ? 'var(--text-muted)' : stroke}
                >
                  {e.edgeLabel}
                </text>
              )}
            </g>
          );
        })}
        {panel.nodes.map((n) => {
          const c = toneColors(n.tone);
          const isRoot = n.label === 'root';
          return (
            <g key={n.id}>
              <circle
                cx={n.x}
                cy={n.y}
                r={isRoot ? 15 : 14}
                fill={c.fill}
                stroke={c.stroke}
                strokeWidth={n.terminal ? 2.2 : 1.5}
              />
              <text
                x={n.x}
                y={n.y + 3.5}
                textAnchor="middle"
                fontSize={n.label.length > 2 ? '9' : '10.5'}
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={c.text}
              >
                {n.label}
              </text>
              {n.terminal && (
                <text
                  x={n.x}
                  y={n.y + 26}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={c.text}
                >
                  {n.terminal}
                </text>
              )}
            </g>
          );
        })}
        <rect
          x={offsetX + 24}
          y={216}
          width={366}
          height={28}
          rx={6}
          fill="var(--bg-subtle)"
          stroke="var(--border)"
        />
        <text
          x={offsetX + 207}
          y={234}
          textAnchor="middle"
          fontSize="9.2"
          fontFamily="var(--font-mono)"
          fill="var(--text-secondary)"
        >
          {panel.footerNote}
        </text>
      </g>
    );
  }

  // DSU panel
  const nodeMap = new Map(panel.nodes.map((n) => [n.id, n]));
  return (
    <g className={animClass}>
      {panel.edges.map((e) => {
        const child = nodeMap.get(e.from);
        const parent = nodeMap.get(e.to);
        if (!child || !parent) return null;
        const stroke =
          e.tone === 'ok'
            ? 'var(--ok)'
            : e.tone === 'warn'
            ? 'var(--warn)'
            : e.tone === 'accent'
            ? 'var(--accent)'
            : 'var(--border-strong)';
        return (
          <line
            key={`${e.from}-${e.to}`}
            x1={child.x}
            y1={child.y}
            x2={parent.x}
            y2={parent.y}
            stroke={stroke}
            strokeWidth={e.tone && e.tone !== 'neutral' ? 2.1 : 1.5}
          />
        );
      })}
      {panel.nodes.map((n) => {
        const c = toneColors(n.tone);
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={16} fill={c.fill} stroke={c.stroke} strokeWidth={1.7} />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={c.text}
            >
              {n.label}
            </text>
            {n.badge && (
              <text
                x={n.x + 20}
                y={n.y - 7}
                fontSize="8.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={c.text}
              >
                {n.badge}
              </text>
            )}
          </g>
        );
      })}
      {renderArrayStrip(panel.cells, offsetX, panel.arrayLabel)}
    </g>
  );
}

export function HeapTrieDsuBasicsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('heap-sift-down');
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
        '.ds10-lab-anim',
        { opacity: 0.55, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] }
  );

  const showObserve = step >= 1;
  const showExplain = step >= 2;
  const rightPanel = showExplain ? preset.afterPanel : preset.observePanel;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  return (
    <CustomLab
      title="Binary Heap, Prefix/Radix Trie & Disjoint-Set Union (DSU) Simulator"
      badge="POE Lab · Predict → Observe → Explain"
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

        {/* Prediction question stem directly ABOVE Predict buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.72rem',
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

        {/* Visual Comparison SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.3rem',
              fontSize: '0.78rem',
              gap: '0.5rem',
              flexWrap: 'wrap',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.metrics.complexity}
            </span>
          </div>

          <svg
            viewBox="0 0 820 264"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive Predict-Observe-Explain trace for ${preset.title}`}
          >
            {/* Left Panel: Initial State */}
            <rect
              x="12"
              y="8"
              width="390"
              height="248"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
              {preset.beforePanel.heading}
            </text>
            <text x="26" y="45" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {preset.beforePanel.sublabel}
            </text>
            {renderPanelBody(preset.beforePanel, 0, 'ds10-lab-anim')}

            {/* Right Panel: Observe / Explain */}
            <rect
              x="418"
              y="8"
              width="390"
              height="248"
              rx="10"
              fill="var(--bg-elevated)"
              stroke={!showObserve ? 'var(--border)' : showExplain ? 'var(--ok)' : 'var(--accent)'}
              strokeWidth="1.6"
            />
            {!showObserve ? (
              <g>
                <text x="613" y="116" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">
                  Prediction Locked — Step 1 Active
                </text>
                <text
                  x="613"
                  y="136"
                  textAnchor="middle"
                  fontSize="9.8"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-faint)"
                >
                  Select a Predict option above, then click Next to Observe
                </text>
              </g>
            ) : (
              <>
                <text
                  x="432"
                  y="29"
                  fontSize="11"
                  fontWeight="700"
                  fill={showExplain ? 'var(--ok)' : 'var(--accent)'}
                >
                  {rightPanel.heading}
                </text>
                <text x="432" y="45" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {rightPanel.sublabel}
                </text>
                {renderPanelBody(rightPanel, 406, 'ds10-lab-anim')}
              </>
            )}
          </svg>
        </div>

        {/* Step Summary & Metrics */}
        <div className={`lab-banner ${showExplain ? 'lab-banner--ok' : ''}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showExplain ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <Info size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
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
                  <strong>Before:</strong> {preset.metrics.detailBefore} · <strong>After:</strong>{' '}
                  {preset.metrics.detailAfter} · <strong>Verdict:</strong> {preset.metrics.verdict}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — review Explain'}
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
