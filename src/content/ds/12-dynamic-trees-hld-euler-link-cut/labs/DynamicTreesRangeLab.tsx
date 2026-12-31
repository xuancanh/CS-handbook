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

type PresetId = 'sparse-mo' | 'tin-lift' | 'hld-chains' | 'lct-access';
type PredictionChoice =
  | 'st-k2-overlap'
  | 'st-k1-disjoint'
  | 'st-k3-full'
  | 'lift-equalize-2'
  | 'lift-linear-walk'
  | 'lift-tin-only'
  | 'hld-3-intervals'
  | 'hld-6-edges'
  | 'hld-1-interval'
  | 'lct-demote-5'
  | 'lct-delete-5'
  | 'lct-merge-56';

interface SvgNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  tone: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger' | 'purple';
  shape?: 'circle' | 'rect';
}

interface SvgEdge {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  tone?: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger' | 'purple';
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
  'sparse-mo': {
    id: 'sparse-mo',
    shortLabel: '1. Sparse Table & Mo',
    title: 'Static RMQ(1, 6) Over A = [4, 2, 7, 1, 5, 3, 6, 2] (Len = 6)',
    questionStem:
      'For RMQ over inclusive range [1..6] (6 elements), k = floor(log2(6)) = 2 (block width 2^2 = 4). Which two Sparse Table lookups answer RMQ(1, 6) in O(1)?',
    options: [
      { id: 'st-k1-disjoint', label: 'Three disjoint k=1 blocks: [1..2], [3..4], [5..6]' },
      { id: 'st-k2-overlap', label: 'Two overlapping k=2 blocks: st[2][1] ([1..4]) and st[2][3] ([3..6])' },
      { id: 'st-k3-full', label: 'Single k=3 block st[3][0] ([0..7])' },
    ],
    truth: 'st-k2-overlap',
    leftPanel: {
      heading: 'A. Array A[0..7] & Sparse Table Rows',
      sublabel: 'Static immutable array · query interval [1..6]',
      edges: [
        { x1: 36, y1: 122, x2: 204, y2: 122, tone: 'neutral', dashed: true },
        { x1: 120, y1: 162, x2: 288, y2: 162, tone: 'neutral', dashed: true },
      ],
      nodes: [
        { id: 'a0', label: '4', sub: 'i=0', x: 46, y: 78, w: 36, h: 26, tone: 'neutral', shape: 'rect' },
        { id: 'a1', label: '2', sub: 'i=1', x: 92, y: 78, w: 36, h: 26, tone: 'accent', shape: 'rect' },
        { id: 'a2', label: '7', sub: 'i=2', x: 138, y: 78, w: 36, h: 26, tone: 'accent', shape: 'rect' },
        { id: 'a3', label: '1', sub: 'i=3', x: 184, y: 78, w: 36, h: 26, tone: 'ok', shape: 'rect' },
        { id: 'a4', label: '5', sub: 'i=4', x: 230, y: 78, w: 36, h: 26, tone: 'accent', shape: 'rect' },
        { id: 'a5', label: '3', sub: 'i=5', x: 276, y: 78, w: 36, h: 26, tone: 'accent', shape: 'rect' },
        { id: 'a6', label: '6', sub: 'i=6', x: 322, y: 78, w: 36, h: 26, tone: 'accent', shape: 'rect' },
        { id: 'a7', label: '2', sub: 'i=7', x: 368, y: 78, w: 36, h: 26, tone: 'neutral', shape: 'rect' },
        { id: 'st0', label: 'k=0 (len 1)', x: 95, y: 132, w: 120, h: 22, tone: 'neutral', shape: 'rect' },
        { id: 'st1', label: 'k=1 (len 2)', x: 228, y: 132, w: 120, h: 22, tone: 'neutral', shape: 'rect' },
        { id: 'st2', label: 'k=2 (len 4)', x: 162, y: 172, w: 140, h: 24, tone: 'accent', shape: 'rect' },
      ],
      caption: 'Query [1..6] spans 6 indices; len = 6 -> clz gives k = 2',
    },
    observePanel: {
      heading: 'B. Observe: Overlap [1..4] U [3..6]',
      sublabel: 'st[2][1] = 1, st[2][3] = 1 (overlap at indices 3..4)',
      edges: [
        { x1: 498, y1: 128, x2: 636, y2: 128, tone: 'accent' },
        { x1: 590, y1: 168, x2: 728, y2: 168, tone: 'ok' },
      ],
      nodes: [
        { id: 'oa0', label: '4', sub: '0', x: 452, y: 78, w: 36, h: 26, tone: 'neutral', shape: 'rect' },
        { id: 'oa1', label: '2', sub: '1', x: 498, y: 78, w: 36, h: 26, tone: 'accent', shape: 'rect' },
        { id: 'oa2', label: '7', sub: '2', x: 544, y: 78, w: 36, h: 26, tone: 'accent', shape: 'rect' },
        { id: 'oa3', label: '1', sub: '3*', x: 590, y: 78, w: 36, h: 26, tone: 'warn', shape: 'rect' },
        { id: 'oa4', label: '5', sub: '4*', x: 636, y: 78, w: 36, h: 26, tone: 'warn', shape: 'rect' },
        { id: 'oa5', label: '3', sub: '5', x: 682, y: 78, w: 36, h: 26, tone: 'ok', shape: 'rect' },
        { id: 'oa6', label: '6', sub: '6', x: 728, y: 78, w: 36, h: 26, tone: 'ok', shape: 'rect' },
        { id: 'oa7', label: '2', sub: '7', x: 774, y: 78, w: 36, h: 26, tone: 'neutral', shape: 'rect' },
        { id: 'blk1', label: 'st[2][1] = 1', x: 567, y: 128, w: 128, h: 24, tone: 'accent', shape: 'rect' },
        { id: 'blk2', label: 'st[2][3] = 1', x: 659, y: 168, w: 128, h: 24, tone: 'ok', shape: 'rect' },
      ],
      caption: 'Indices 3 & 4 are included twice: min(1, 1) = 1 exact!',
    },
    explainPanel: {
      heading: 'C. Explain: Idempotence vs. Mo Offline',
      sublabel: 'O(1) min/max/gcd vs. O((n+q) sqrt(n)) distinct count',
      edges: [
        { x1: 522, y1: 102, x2: 522, y2: 146, tone: 'ok' },
        { x1: 696, y1: 102, x2: 696, y2: 146, tone: 'purple' },
      ],
      nodes: [
        { id: 'ex1', label: 'Idempotent: min(x,x)=x', x: 522, y: 88, w: 164, h: 28, tone: 'ok', shape: 'rect' },
        { id: 'ex2', label: 'Sparse Table: O(1) query', x: 522, y: 160, w: 164, h: 28, tone: 'ok', shape: 'rect' },
        { id: 'ex3', label: 'Non-idemp: distinct / mode', x: 696, y: 88, w: 164, h: 28, tone: 'purple', shape: 'rect' },
        { id: 'ex4', label: 'Mo Sort (l/B, +/-r)', x: 696, y: 160, w: 164, h: 28, tone: 'purple', shape: 'rect' },
      ],
      caption: 'Overlapping double-counts sum/distinct -> use Mo offline',
    },
    stepSummaries: [
      'Predict: How many Sparse Table blocks (and which power k) cover static interval [1..6] in O(1)?',
      'Observe: k = 31 - clz(6) = 2 selects two length-4 windows st[2][1] ([1..4]) and st[2][3] ([3..6]), overlapping on [3..4].',
      'Explain: min(1, 1) = 1 works because min is idempotent (f(x,x)=x). Non-idempotent static queries (distinct count, mode) sort queries in Mo blocks of size sqrt(n).',
    ],
    metrics: {
      before: 'O(n) scan (6 ops)',
      after: '2 lookups (O(1))',
      metricLabel: 'RMQ Speedup',
      verdict: '2^k overlap O(1) for idempotent ops; Mo O((n+q)sqrt(n)) otherwise',
    },
  },
  'tin-lift': {
    id: 'tin-lift',
    shortLabel: '2. Flattening & Lift',
    title: 'DFS Flattening (tin/tout) & Binary Lifting lca(5, 2)',
    questionStem:
      'On this 7-node rooted tree (depth[5]=3, depth[2]=1), after Phase 1 equalizes depth[5] -> depth 1 via up[5][1], what depth and node does Binary Lifting reach before Phase 2?',
    options: [
      { id: 'lift-linear-walk', label: 'Parent-by-parent step 5 -> 3 -> 1 (2 linear hops)' },
      { id: 'lift-equalize-2', label: 'Single 2^1 jump up[5][1] = node 1 (depth 1), then lift 1 & 2 to root 0' },
      { id: 'lift-tin-only', label: 'Check tin[5] <= tout[2] and jump straight to 2' },
    ],
    truth: 'lift-equalize-2',
    leftPanel: {
      heading: 'A. Rooted Tree & Subtree [tin, tout]',
      sublabel: 'DFS timestamps map subtree(1) -> contiguous [2..6]',
      edges: [
        { x1: 185, y1: 72, x2: 118, y2: 116, tone: 'accent' },
        { x1: 185, y1: 72, x2: 266, y2: 116, tone: 'neutral' },
        { x1: 118, y1: 116, x2: 76, y2: 164, tone: 'accent' },
        { x1: 118, y1: 116, x2: 160, y2: 164, tone: 'neutral' },
        { x1: 76, y1: 164, x2: 48, y2: 206, tone: 'accent' },
        { x1: 76, y1: 164, x2: 104, y2: 206, tone: 'neutral' },
      ],
      nodes: [
        { id: 't0', label: '0', sub: '1..7', x: 185, y: 72, tone: 'neutral', shape: 'circle' },
        { id: 't1', label: '1', sub: '2..6', x: 118, y: 116, tone: 'accent', shape: 'circle' },
        { id: 't2', label: '2', sub: '7..7', x: 266, y: 116, tone: 'warn', shape: 'circle' },
        { id: 't3', label: '3', sub: '3..5', x: 76, y: 164, tone: 'accent', shape: 'circle' },
        { id: 't4', label: '4', sub: '6..6', x: 160, y: 164, tone: 'neutral', shape: 'circle' },
        { id: 't5', label: '5', sub: '4..4', x: 48, y: 206, tone: 'ok', shape: 'circle' },
        { id: 't6', label: '6', sub: '5..5', x: 104, y: 206, tone: 'neutral', shape: 'circle' },
        { id: 'flat', label: 'Euler: [0, 1, 3, 5, 6, 4, 2]', x: 295, y: 175, w: 174, h: 26, tone: 'accent', shape: 'rect' },
      ],
      caption: 'tin[1]=2, tout[1]=6 -> Fenwick/Seg sum(2..6) = subtree(1)',
    },
    observePanel: {
      heading: 'B. Observe: Phase 1 Jump (up[5][1] = 1)',
      sublabel: 'diff = 3 - 1 = 2 (binary 10): jump 2^1, then joint 2^0',
      edges: [
        { x1: 590, y1: 72, x2: 525, y2: 116, tone: 'ok' },
        { x1: 590, y1: 72, x2: 672, y2: 116, tone: 'ok' },
        { x1: 525, y1: 116, x2: 482, y2: 164, tone: 'neutral', dashed: true },
        { x1: 482, y1: 164, x2: 458, y2: 206, tone: 'neutral', dashed: true },
        { x1: 458, y1: 192, x2: 512, y2: 126, tone: 'accent' },
      ],
      nodes: [
        { id: 'o0', label: '0*', sub: 'LCA', x: 590, y: 72, tone: 'ok', shape: 'circle' },
        { id: 'o1', label: '1', sub: 'd=1', x: 525, y: 116, tone: 'accent', shape: 'circle' },
        { id: 'o2', label: '2', sub: 'd=1', x: 672, y: 116, tone: 'warn', shape: 'circle' },
        { id: 'o3', label: '3', x: 482, y: 164, tone: 'neutral', shape: 'circle' },
        { id: 'o5', label: '5', sub: 'd=3', x: 458, y: 206, tone: 'accent', shape: 'circle' },
        { id: 'j1', label: 'up[5][1]=1', x: 718, y: 164, w: 124, h: 24, tone: 'accent', shape: 'rect' },
        { id: 'j2', label: 'up[1][0]=up[2][0]=0', x: 718, y: 198, w: 142, h: 24, tone: 'ok', shape: 'rect' },
      ],
      caption: 'Two pointer jumps instead of climbing edge-by-edge',
    },
    explainPanel: {
      heading: 'C. Explain: O(log n) vs Four-Russians O(1)',
      sublabel: 'up[v][k] = up[up[v][k-1]][k-1] DP table',
      edges: [
        { x1: 540, y1: 102, x2: 540, y2: 146, tone: 'accent' },
        { x1: 710, y1: 102, x2: 710, y2: 146, tone: 'ok' },
      ],
      nodes: [
        { id: 'ex-bl', label: 'Binary Lifting: O(n log n)', x: 540, y: 88, w: 164, h: 28, tone: 'accent', shape: 'rect' },
        { id: 'ex-bl2', label: 'Query: O(log n) + kth_anc', x: 540, y: 160, w: 164, h: 28, tone: 'accent', shape: 'rect' },
        { id: 'ex-fr', label: 'Euler +/-1 RMQ (BFC 2000)', x: 710, y: 88, w: 164, h: 28, tone: 'ok', shape: 'rect' },
        { id: 'ex-fr2', label: 'O(n) space, O(1) static LCA', x: 710, y: 160, w: 164, h: 28, tone: 'ok', shape: 'rect' },
      ],
      caption: 'tin/tout answers ancestor(u, v) in O(1); up[][] finds LCA',
    },
    stepSummaries: [
      'Predict: How does Binary Lifting jump from depth 3 (node 5) to match depth 1 (node 2)?',
      'Observe: Binary bit 1 of diff = 2 triggers a single up[5][1] = 1 jump, then Phase 2 steps 1 and 2 together via k=0 to LCA 0.',
      'Explain: Flattening gives O(1) subtree-slice bounds [tin, tout]; Binary Lifting gives O(log n) LCA & k-th ancestor; Bender-Farach-Colton +/-1 RMQ compresses static LCA to O(1).',
    ],
    metrics: {
      before: 'O(h) linear climb',
      after: 'O(log n) jumps',
      metricLabel: 'LCA / k-th Ancestor',
      verdict: 'Binary Lifting O(log n) or Euler +/-1 RMQ O(1)',
    },
  },
  'hld-chains': {
    id: 'hld-chains',
    shortLabel: '3. HLD Heavy Chains',
    title: 'Heavy-Light Decomposition: Path Query(6, 2) Over Contiguous Chains',
    questionStem:
      'With heavy spine 0-1-3-5 (head 0) and singleton light chains [6], [4], [2], how many contiguous Segment Tree intervals does HLD query for path(6, 2)?',
    options: [
      { id: 'hld-3-intervals', label: '3 contiguous intervals: pos[6..6], pos[2..2], and pos[0..3]' },
      { id: 'hld-6-edges', label: '6 separate single-node lookups along every edge' },
      { id: 'hld-1-interval', label: '1 contiguous interval because DFS2 flattens the whole tree into one path' },
    ],
    truth: 'hld-3-intervals',
    leftPanel: {
      heading: 'A. Heavy Edges (Solid) vs. Light Edges (Dashed)',
      sublabel: 'heavy[u] = child with max sz[v]; visited FIRST in DFS2',
      edges: [
        { x1: 185, y1: 70, x2: 120, y2: 112, tone: 'accent' },
        { x1: 185, y1: 70, x2: 266, y2: 112, tone: 'warn', dashed: true },
        { x1: 120, y1: 112, x2: 80, y2: 158, tone: 'accent' },
        { x1: 120, y1: 112, x2: 164, y2: 158, tone: 'neutral', dashed: true },
        { x1: 80, y1: 158, x2: 52, y2: 204, tone: 'accent' },
        { x1: 80, y1: 158, x2: 112, y2: 204, tone: 'warn', dashed: true },
      ],
      nodes: [
        { id: 'h0', label: '0', sub: 'sz=7', x: 185, y: 70, tone: 'accent', shape: 'circle' },
        { id: 'h1', label: '1', sub: 'sz=5', x: 120, y: 112, tone: 'accent', shape: 'circle' },
        { id: 'h2', label: '2', sub: 'sz=1', x: 266, y: 112, tone: 'warn', shape: 'circle' },
        { id: 'h3', label: '3', sub: 'sz=3', x: 80, y: 158, tone: 'accent', shape: 'circle' },
        { id: 'h4', label: '4', sub: 'sz=1', x: 164, y: 158, tone: 'neutral', shape: 'circle' },
        { id: 'h5', label: '5', sub: 'sz=1', x: 52, y: 204, tone: 'accent', shape: 'circle' },
        { id: 'h6', label: '6', sub: 'sz=1', x: 112, y: 204, tone: 'warn', shape: 'circle' },
        { id: 'hd', label: 'Heavy chain head[0,1,3,5]=0', x: 292, y: 182, w: 178, h: 26, tone: 'accent', shape: 'rect' },
      ],
      caption: 'DFS2 assigns pos[0]=0, pos[1]=1, pos[3]=2, pos[5]=3',
    },
    observePanel: {
      heading: 'B. Observe: Climb Deeper Chain Head First',
      sublabel: 'Query [pos[6]], [pos[2]], then final chain slice [pos[0]..pos[3]]',
      edges: [
        { x1: 454, y1: 110, x2: 590, y2: 110, tone: 'ok' },
      ],
      nodes: [
        { id: 'p0', label: '0*', sub: 'p=0', x: 454, y: 84, w: 40, h: 28, tone: 'ok', shape: 'rect' },
        { id: 'p1', label: '1*', sub: 'p=1', x: 500, y: 84, w: 40, h: 28, tone: 'ok', shape: 'rect' },
        { id: 'p3', label: '3*', sub: 'p=2', x: 546, y: 84, w: 40, h: 28, tone: 'ok', shape: 'rect' },
        { id: 'p5', label: '5', sub: 'p=3', x: 592, y: 84, w: 40, h: 28, tone: 'neutral', shape: 'rect' },
        { id: 'p6', label: '6*', sub: 'p=4', x: 638, y: 84, w: 40, h: 28, tone: 'warn', shape: 'rect' },
        { id: 'p4', label: '4', sub: 'p=5', x: 684, y: 84, w: 40, h: 28, tone: 'neutral', shape: 'rect' },
        { id: 'p2', label: '2*', sub: 'p=6', x: 730, y: 84, w: 40, h: 28, tone: 'warn', shape: 'rect' },
        { id: 'q1', label: '1) seg(4..4) [6] -> jump to 3', x: 613, y: 146, w: 230, h: 22, tone: 'warn', shape: 'rect' },
        { id: 'q2', label: '2) seg(6..6) [2] -> jump to 0', x: 613, y: 174, w: 230, h: 22, tone: 'warn', shape: 'rect' },
        { id: 'q3', label: '3) seg(0..2) [0,1,3] same head!', x: 613, y: 202, w: 230, h: 22, tone: 'ok', shape: 'rect' },
      ],
      caption: '3 Segment Tree queries aggregate the entire path(6, 2)',
    },
    explainPanel: {
      heading: 'C. Explain: Light-Edge <= floor(log2 n) Bound',
      sublabel: 'Every light hop at least doubles subtree size: sz[p] >= 2 sz[v]',
      edges: [
        { x1: 530, y1: 102, x2: 530, y2: 148, tone: 'accent' },
        { x1: 702, y1: 102, x2: 702, y2: 148, tone: 'ok' },
      ],
      nodes: [
        { id: 'e1', label: 'At most log2(n) light hops', x: 530, y: 88, w: 164, h: 28, tone: 'accent', shape: 'rect' },
        { id: 'e2', label: 'O(log^2 n) w/ Segment Tree', x: 530, y: 162, w: 164, h: 28, tone: 'accent', shape: 'rect' },
        { id: 'e3', label: 'Subtree(u) = [pos[u], tout[u]]', x: 702, y: 88, w: 164, h: 28, tone: 'ok', shape: 'rect' },
        { id: 'e4', label: 'Static topology, mutable weights', x: 702, y: 162, w: 164, h: 28, tone: 'ok', shape: 'rect' },
      ],
      caption: 'Flat array keeps heavy chains cache-warm in DRAM/L2',
    },
    stepSummaries: [
      'Predict: How many contiguous Segment Tree intervals cover path(6, 2) under HLD?',
      'Observe: Node 6 (chain [4..4]) jumps to 3, node 2 (chain [6..6]) jumps to 0, and finally 0..3 share head 0 for seg(0..2).',
      'Explain: By the Light-Edge Lemma (sz[p] >= 2 sz[v]), any path visits <= floor(log2 n) + 1 chains, giving O(log^2 n) static-topology path & subtree ops.',
    ],
    metrics: {
      before: 'O(n) tree walk',
      after: '<= log2(n) chains',
      metricLabel: 'Path Decomposition',
      verdict: '3 intervals here; <= 20 chains for N = 1,000,000!',
    },
  },
  'lct-access': {
    id: 'lct-access',
    shortLabel: '4. Link-Cut access()',
    title: 'Link-Cut Tree: access(6) Splay Splice & Preferred-Path Rewiring',
    questionStem:
      'Currently the preferred path (solid auxiliary Splay Tree) is 0-1-3-5, and node 6 connects via a dashed path_parent to 3. After access(6), what happens to node 5?',
    options: [
      { id: 'lct-delete-5', label: 'Node 5 is removed from the forest and must be re-linked later' },
      { id: 'lct-merge-56', label: 'Nodes 5 and 6 sit side-by-side in the same solid Splay Tree' },
      { id: 'lct-demote-5', label: 'Node 5 is detached as a dashed path_parent->3 child; 6 becomes solid right child of 3' },
    ],
    truth: 'lct-demote-5',
    leftPanel: {
      heading: 'A. Before access(6): Preferred Path 0-1-3-5',
      sublabel: 'Solid edges = Splay BST keyed by depth; Dashed = path_parent',
      edges: [
        { x1: 145, y1: 72, x2: 112, y2: 116, tone: 'accent' },
        { x1: 112, y1: 116, x2: 86, y2: 160, tone: 'accent' },
        { x1: 86, y1: 160, x2: 64, y2: 204, tone: 'accent' },
        { x1: 86, y1: 160, x2: 136, y2: 204, tone: 'warn', dashed: true },
        { x1: 112, y1: 116, x2: 184, y2: 160, tone: 'neutral', dashed: true },
        { x1: 145, y1: 72, x2: 230, y2: 116, tone: 'neutral', dashed: true },
      ],
      nodes: [
        { id: 'l0', label: '0', x: 145, y: 72, tone: 'accent', shape: 'circle' },
        { id: 'l1', label: '1', x: 112, y: 116, tone: 'accent', shape: 'circle' },
        { id: 'l2', label: '2', x: 230, y: 116, tone: 'neutral', shape: 'circle' },
        { id: 'l3', label: '3', x: 86, y: 160, tone: 'accent', shape: 'circle' },
        { id: 'l4', label: '4', x: 184, y: 160, tone: 'neutral', shape: 'circle' },
        { id: 'l5', label: '5', sub: 'solid', x: 64, y: 204, tone: 'accent', shape: 'circle' },
        { id: 'l6', label: '6', sub: 'dashed', x: 136, y: 204, tone: 'warn', shape: 'circle' },
        { id: 'ls', label: 'Splay0 = [0, 1, 3, 5]', x: 300, y: 182, w: 156, h: 26, tone: 'accent', shape: 'rect' },
      ],
      caption: 'Node 3 right child in Splay0 is 5 (deeper than 3)',
    },
    observePanel: {
      heading: 'B. Observe: Splay(6), Splay(3), Swap Right Child',
      sublabel: 'access(6) cuts 3->5 solid link (keeps 5.pp=3) & splices 3->6 solid',
      edges: [
        { x1: 552, y1: 72, x2: 520, y2: 116, tone: 'ok' },
        { x1: 520, y1: 116, x2: 492, y2: 160, tone: 'ok' },
        { x1: 492, y1: 160, x2: 540, y2: 204, tone: 'ok' },
        { x1: 492, y1: 160, x2: 462, y2: 204, tone: 'danger', dashed: true },
        { x1: 520, y1: 116, x2: 590, y2: 160, tone: 'neutral', dashed: true },
        { x1: 552, y1: 72, x2: 636, y2: 116, tone: 'neutral', dashed: true },
      ],
      nodes: [
        { id: 'r0', label: '0', x: 552, y: 72, tone: 'ok', shape: 'circle' },
        { id: 'r1', label: '1', x: 520, y: 116, tone: 'ok', shape: 'circle' },
        { id: 'r2', label: '2', x: 636, y: 116, tone: 'neutral', shape: 'circle' },
        { id: 'r3', label: '3', x: 492, y: 160, tone: 'ok', shape: 'circle' },
        { id: 'r4', label: '4', x: 590, y: 160, tone: 'neutral', shape: 'circle' },
        { id: 'r5', label: '5', sub: 'pp=3', x: 462, y: 204, tone: 'danger', shape: 'circle' },
        { id: 'r6', label: '6', sub: 'solid', x: 540, y: 204, tone: 'ok', shape: 'circle' },
        { id: 'rs', label: 'Splay0 = [0, 1, 3, 6]', x: 710, y: 182, w: 156, h: 26, tone: 'ok', shape: 'rect' },
      ],
      caption: 'Splay0 now holds root-to-6 path; 5 stays linked via pp=3!',
    },
    explainPanel: {
      heading: 'C. Explain: O(log n) Amortized Preferred Paths',
      sublabel: 'At most log2(n) heavy-edge preference changes; light edges paid by Phi',
      edges: [
        { x1: 530, y1: 102, x2: 530, y2: 148, tone: 'ok' },
        { x1: 702, y1: 102, x2: 702, y2: 148, tone: 'warn' },
      ],
      nodes: [
        { id: 'lex1', label: 'access / link / cut: O(log n)', x: 530, y: 88, w: 164, h: 28, tone: 'ok', shape: 'rect' },
        { id: 'lex2', label: 'makeroot: access(v) + rev^=1', x: 530, y: 162, w: 164, h: 28, tone: 'ok', shape: 'rect' },
        { id: 'lex3', label: 'Pitfall: Dashed subtrees!', x: 702, y: 88, w: 164, h: 28, tone: 'warn', shape: 'rect' },
        { id: 'lex4', label: 'Subtree min needs ETT / TopTree', x: 702, y: 162, w: 164, h: 28, tone: 'warn', shape: 'rect' },
      ],
      caption: 'LCT rocks path ops; ETT/Top Trees handle dynamic subtrees',
    },
    stepSummaries: [
      'Predict: When access(6) promotes 0-1-3-6 to the preferred path, what happens to node 5?',
      'Observe: Splaying 3 and replacing ch[1] = 6 detaches 5 from the solid Splay Tree while preserving 5.path_parent = 3 as a dashed pointer.',
      'Explain: Sleator-Tarjan preferred-path potential proves access(v) costs O(log n) amortized; path aggregates live on ch[0..1], whereas subtree aggregates need ETT or virtual-subtree tracking.',
    ],
    metrics: {
      before: 'HLD rebuild: O(n)',
      after: 'access(6): O(log n)',
      metricLabel: 'Dynamic Topology',
      verdict: '1 dashed splice rewires root-to-6 path in O(log n) amortized',
    },
  },
};

const STEP_LABELS = ['1. Predict', '2. Observe', '3. Explain'] as const;

function toneStyles(tone: SvgNode['tone']) {
  switch (tone) {
    case 'accent':
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
    case 'ok':
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    case 'warn':
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    case 'danger':
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    case 'purple':
      return { fill: 'var(--accent-soft)', stroke: 'var(--purple)', text: 'var(--purple)' };
    default:
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text)' };
  }
}

function edgeStroke(tone?: SvgEdge['tone']) {
  switch (tone) {
    case 'accent':
      return 'var(--accent)';
    case 'ok':
      return 'var(--ok)';
    case 'warn':
      return 'var(--warn)';
    case 'danger':
      return 'var(--danger)';
    case 'purple':
      return 'var(--purple)';
    default:
      return 'var(--border-strong)';
  }
}

function renderPanelContent(panel: PanelSpec, animClass: string) {
  return (
    <g className={animClass}>
      {panel.edges.map((e, idx) => (
        <line
          key={`e-${idx}`}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          stroke={edgeStroke(e.tone)}
          strokeWidth={e.tone && e.tone !== 'neutral' ? 2 : 1.4}
          strokeDasharray={e.dashed ? '4 3' : undefined}
        />
      ))}

      {panel.nodes.map((n) => {
        const st = toneStyles(n.tone);
        if (n.shape === 'rect') {
          const w = n.w ?? 42;
          const h = n.h ?? 24;
          return (
            <g key={n.id}>
              <rect
                x={n.x - w / 2}
                y={n.y - h / 2}
                width={w}
                height={h}
                rx="4"
                fill={st.fill}
                stroke={st.stroke}
                strokeWidth="1.5"
              />
              <text
                x={n.x}
                y={n.y + 3.5}
                textAnchor="middle"
                fontSize="8.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={st.text}
              >
                {n.label}
              </text>
              {n.sub && (
                <text
                  x={n.x}
                  y={n.y + h / 2 + 11}
                  textAnchor="middle"
                  fontSize="7.4"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  {n.sub}
                </text>
              )}
            </g>
          );
        }

        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="13" fill={st.fill} stroke={st.stroke} strokeWidth="1.5" />
            <text
              x={n.x}
              y={n.y + 3.5}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={st.text}
            >
              {n.label}
            </text>
            {n.sub && (
              <text
                x={n.x}
                y={n.y + 22}
                textAnchor="middle"
                fontSize="7.4"
                fontFamily="var(--font-mono)"
                fill="var(--text-muted)"
              >
                {n.sub}
              </text>
            )}
          </g>
        );
      })}

      {panel.caption && (
        <text
          x={panel.heading.startsWith('A.') ? 206 : 613}
          y="230"
          textAnchor="middle"
          fontSize="8.1"
          fontFamily="var(--font-mono)"
          fill="var(--text-muted)"
        >
          {panel.caption}
        </text>
      )}
    </g>
  );
}

export function DynamicTreesRangeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('sparse-mo');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showObserve = step >= 1;
  const showExplain = step >= 2;
  const rightSpec = showExplain ? preset.explainPanel : preset.observePanel;

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const targets = containerRef.current.querySelectorAll('.ds12-lab-anim');
      if (targets.length === 0) return;
      gsap.fromTo(
        targets,
        { opacity: 0.3, y: 5 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }
      );
    },
    { dependencies: [presetId, step, reducedMotion], scope: containerRef }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const predictionMatched = prediction === preset.truth;
  const bannerClass = !showExplain
    ? ''
    : preset.isWarningAfter
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="Dynamic Trees & Static Range Query Simulator"
      badge="Predict -> Observe -> Explain"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">{step + 1} / 3</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 2}
            onClick={() => setStep((s) => Math.min(2, s + 1))}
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
            <text x="26" y="45" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {preset.leftPanel.sublabel}
            </text>
            {renderPanelContent(preset.leftPanel, 'ds12-lab-anim')}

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
                  fontSize="9.4"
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
                <text x="432" y="45" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {rightSpec.sublabel}
                </text>
                {renderPanelContent(rightSpec, 'ds12-lab-anim')}
              </>
            )}
          </svg>
        </div>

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
