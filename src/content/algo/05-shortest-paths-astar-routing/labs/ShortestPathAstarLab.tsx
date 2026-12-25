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
  | 'dijkstra-neg'
  | 'astar-consistent'
  | 'astar-inconsistent'
  | 'ch-bidirectional';

interface GraphNode {
  id: string;
  x: number;
  y: number;
  subtitle: string;
  state: 'unvisited' | 'frontier' | 'settled' | 'reopened' | 'bypassed' | 'apex';
}

interface GraphEdge {
  from: string;
  to: string;
  label: string;
  pillX: number;
  pillY: number;
  curveCtrl?: { x: number; y: number };
  tone: 'normal' | 'active' | 'bad' | 'shortcut' | 'optimal';
  dashed?: boolean;
}

interface LabStepSnapshot {
  stepTitle: string;
  queueState: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
  metricLeft: string;
  metricRight: string;
}

interface PredictionChoice {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  formulaNote: string;
  questionStem: string;
  choices: [PredictionChoice, PredictionChoice, PredictionChoice];
  truth: string;
  truthLabel: string;
  verdictTone: 'ok' | 'warn' | 'danger';
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
  steps: [LabStepSnapshot, LabStepSnapshot, LabStepSnapshot, LabStepSnapshot];
}

const STEP_LABELS = [
  '0. Predict',
  '1. Expand',
  '2. Critical Pop',
  '3. Verdict',
] as const;

const PRESETS: Record<PresetId, LabPreset> = {
  'dijkstra-neg': {
    id: 'dijkstra-neg',
    shortLabel: '1. Dijkstra Neg-Edge',
    title: 'Dijkstra Without Re-Opening on a Negative Edge (S -> B -> A -> T)',
    formulaNote: 'Greedy invariant: pop min d[u] permanently settles u (requires w >= 0)',
    questionStem:
      'Edges: S->A (+4), S->B (+5), B->A (-3), A->T (+2). Standard Dijkstra settles each popped node permanently and never re-opens it. What final distance d[T] does Dijkstra report?',
    choices: [
      { id: 'opt', label: 'd[T] = 4 (optimal)' },
      { id: 'sub', label: 'd[T] = 6 (suboptimal!)' },
      { id: 'loop', label: 'Infinite cycle loop' },
    ],
    truth: 'sub',
    truthLabel: 'Suboptimal d[T] = 6 (True shortest path is 4)',
    verdictTone: 'danger',
    stepSummaries: [
      'Predict d[T] before running Dijkstra. Note that B->A has weight -3, creating a negative-weight shortcut S->B->A (5 - 3 = 2) that beats S->A (+4).',
      'Step 1: Pop S (d=0). Relax S->A (+4) and S->B (+5). Priority Queue (PQ) holds [(4, A), (5, B)].',
      'Step 2: Pop A (d=4 < 5) and mark A settled permanently! Relax A->T (+2) setting d[T] = 6. Next pop B (d=5) sees B->A (-3) = 2 < 4, but A is already closed!',
      'Step 3: T pops with d[T] = 6 instead of true optimal 5 + (-3) + 2 = 4. One negative edge invalidates Dijkstra’s greedy prefix-settling invariant.',
    ],
    verdictDetail:
      'Dijkstra froze d[A] = 4 too early; ignoring B->A (-3) left d[T] stuck at 6 instead of 4.',
    steps: [
      {
        stepTitle: 'Initial Graph: Source S = 0, All Other Distances = inf',
        queueState: 'Queue: [(0, S)]',
        metricLeft: 'Settled: {} | d[T] = inf',
        metricRight: 'True delta(S, T) = 4',
        nodes: [
          { id: 'S', x: 110, y: 154, subtitle: 'd=0', state: 'frontier' },
          { id: 'A', x: 350, y: 96, subtitle: 'd=inf', state: 'unvisited' },
          { id: 'B', x: 350, y: 214, subtitle: 'd=inf', state: 'unvisited' },
          { id: 'T', x: 670, y: 154, subtitle: 'd=inf', state: 'unvisited' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'w = +4', pillX: 212, pillY: 100, tone: 'normal' },
          { from: 'S', to: 'B', label: 'w = +5', pillX: 212, pillY: 208, tone: 'normal' },
          { from: 'B', to: 'A', label: 'w = -3', pillX: 398, pillY: 155, tone: 'bad' },
          { from: 'A', to: 'T', label: 'w = +2', pillX: 520, pillY: 102, tone: 'normal' },
        ],
      },
      {
        stepTitle: 'Pop S (d=0): Enqueue A (d=4) and B (d=5)',
        queueState: 'Queue: [(4, A), (5, B)]',
        metricLeft: 'Settled: {S} | d[A]=4, d[B]=5',
        metricRight: 'Next min pop: A (4 < 5)',
        nodes: [
          { id: 'S', x: 110, y: 154, subtitle: 'd=0 (done)', state: 'settled' },
          { id: 'A', x: 350, y: 96, subtitle: 'd=4', state: 'frontier' },
          { id: 'B', x: 350, y: 214, subtitle: 'd=5', state: 'frontier' },
          { id: 'T', x: 670, y: 154, subtitle: 'd=inf', state: 'unvisited' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'w = +4', pillX: 212, pillY: 100, tone: 'active' },
          { from: 'S', to: 'B', label: 'w = +5', pillX: 212, pillY: 208, tone: 'active' },
          { from: 'B', to: 'A', label: 'w = -3', pillX: 398, pillY: 155, tone: 'bad' },
          { from: 'A', to: 'T', label: 'w = +2', pillX: 520, pillY: 102, tone: 'normal' },
        ],
      },
      {
        stepTitle: 'Pop A (d=4) Settled Too Early -> B->A (-3) Rejected!',
        queueState: 'Queue: [(6, T)] after B',
        metricLeft: 'Settled: {S, A, B} | d[T]=6',
        metricRight: 'B->A gives 2 < 4 (ignored!)',
        nodes: [
          { id: 'S', x: 110, y: 154, subtitle: 'd=0', state: 'settled' },
          { id: 'A', x: 350, y: 96, subtitle: 'd=4 (frozen)', state: 'reopened' },
          { id: 'B', x: 350, y: 214, subtitle: 'd=5', state: 'settled' },
          { id: 'T', x: 670, y: 154, subtitle: 'd=6', state: 'frontier' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'w = +4', pillX: 212, pillY: 100, tone: 'normal' },
          { from: 'S', to: 'B', label: 'w = +5', pillX: 212, pillY: 208, tone: 'normal' },
          { from: 'B', to: 'A', label: '5-3=2 (skip)', pillX: 406, pillY: 155, tone: 'bad', dashed: true },
          { from: 'A', to: 'T', label: '4+2 = 6', pillX: 520, pillY: 102, tone: 'active' },
        ],
      },
      {
        stepTitle: 'Broken Output: Dijkstra Returns d[T] = 6 (True Path = 4)',
        queueState: 'Queue: empty',
        metricLeft: 'Returned: 6 (Suboptimal!)',
        metricRight: 'Optimal S->B->A->T = 4',
        nodes: [
          { id: 'S', x: 110, y: 154, subtitle: 'd=0', state: 'settled' },
          { id: 'A', x: 350, y: 96, subtitle: 'd=4 != 2', state: 'reopened' },
          { id: 'B', x: 350, y: 214, subtitle: 'd=5', state: 'settled' },
          { id: 'T', x: 670, y: 154, subtitle: 'd=6 (wrong)', state: 'reopened' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'w = +4', pillX: 212, pillY: 100, tone: 'normal' },
          { from: 'S', to: 'B', label: 'w = +5', pillX: 212, pillY: 208, tone: 'optimal' },
          { from: 'B', to: 'A', label: 'w = -3 (missed)', pillX: 414, pillY: 155, tone: 'bad' },
          { from: 'A', to: 'T', label: 'w = +2', pillX: 520, pillY: 102, tone: 'optimal' },
        ],
      },
    ],
  },

  'astar-consistent': {
    id: 'astar-consistent',
    shortLabel: '2. A* Consistent',
    title: 'A* Search With Consistent Heuristic (h(u) <= w(u,v) + h(v))',
    formulaNote: 'Priority f(v) = g(v) + h(v); reduced weights w_h = w + h(v) - h(u) >= 0',
    questionStem:
      'Heuristics: h(S)=5, h(A)=5, h(B)=1, h(T)=0 (consistent everywhere). Edges: S->A (2), A->T (5), S->B (5), B->T (1). How does A* behave when expanding from S?',
    choices: [
      { id: 'skip-a', label: 'Prunes A, 0 re-opens' },
      { id: 'reopen', label: 'Pops A then re-opens T' },
      { id: 'subopt', label: 'Returns S->A->T = 7' },
    ],
    truth: 'skip-a',
    truthLabel: 'Optimal d[T] = 6 with ZERO re-expansions (A never popped!)',
    verdictTone: 'ok',
    stepSummaries: [
      'Predict how A* orders A vs. B. Notice h(u) <= w(u,v) + h(v) holds for every edge, so reduced costs w_h >= 0.',
      'Step 1: Pop S (g=0, f=5). Relax A: f(A) = 2 + 5 = 7. Relax B: f(B) = 5 + 1 = 6. Queue holds [(6, B), (7, A)].',
      'Step 2: Pop B (f=6 < 7). Relax T: g(T) = 5 + 1 = 6, h(T) = 0, so f(T) = 6. Queue holds [(6, T), (7, A)].',
      'Step 3: Pop T (f=6) and terminate immediately! Optimal path S->B->T (cost 6) is proved with A completely unexpanded.',
    ],
    verdictDetail:
      'Consistency makes f-values non-decreasing along paths, settling each popped node once and pruning A completely.',
    steps: [
      {
        stepTitle: 'Initial Graph With Consistent h(v) <= w(u,v) + h(next)',
        queueState: 'Queue: [(f=5, S)]',
        metricLeft: 'Expanded: 0 | Optimal = 6',
        metricRight: 'All w_h = w + h(v) - h(u) >= 0',
        nodes: [
          { id: 'S', x: 110, y: 154, subtitle: 'g=0 h=5 f=5', state: 'frontier' },
          { id: 'A', x: 380, y: 96, subtitle: 'g=inf h=5', state: 'unvisited' },
          { id: 'B', x: 380, y: 214, subtitle: 'g=inf h=1', state: 'unvisited' },
          { id: 'T', x: 670, y: 154, subtitle: 'g=inf h=0', state: 'unvisited' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'w=2 (wh=2)', pillX: 230, pillY: 100, tone: 'normal' },
          { from: 'S', to: 'B', label: 'w=5 (wh=1)', pillX: 230, pillY: 208, tone: 'normal' },
          { from: 'A', to: 'T', label: 'w=5 (wh=0)', pillX: 540, pillY: 100, tone: 'normal' },
          { from: 'B', to: 'T', label: 'w=1 (wh=0)', pillX: 540, pillY: 208, tone: 'normal' },
        ],
      },
      {
        stepTitle: 'Pop S: f(B) = 5+1 = 6 Beats f(A) = 2+5 = 7',
        queueState: 'Queue: [(6, B), (7, A)]',
        metricLeft: 'Expanded: 1 (S)',
        metricRight: 'B leads despite g(B)=5 > g(A)=2',
        nodes: [
          { id: 'S', x: 110, y: 154, subtitle: 'g=0 f=5', state: 'settled' },
          { id: 'A', x: 380, y: 96, subtitle: 'g=2 h=5 f=7', state: 'frontier' },
          { id: 'B', x: 380, y: 214, subtitle: 'g=5 h=1 f=6', state: 'frontier' },
          { id: 'T', x: 670, y: 154, subtitle: 'g=inf h=0', state: 'unvisited' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'w = 2', pillX: 230, pillY: 100, tone: 'normal' },
          { from: 'S', to: 'B', label: 'w = 5', pillX: 230, pillY: 208, tone: 'active' },
          { from: 'A', to: 'T', label: 'w = 5', pillX: 540, pillY: 100, tone: 'normal' },
          { from: 'B', to: 'T', label: 'w = 1', pillX: 540, pillY: 208, tone: 'normal' },
        ],
      },
      {
        stepTitle: 'Pop B (f=6): Relax T With g=6, f=6 (< f(A)=7)',
        queueState: 'Queue: [(6, T), (7, A)]',
        metricLeft: 'Expanded: 2 (S, B)',
        metricRight: 'f(T) = 6 settles before A!',
        nodes: [
          { id: 'S', x: 110, y: 154, subtitle: 'g=0 f=5', state: 'settled' },
          { id: 'A', x: 380, y: 96, subtitle: 'g=2 h=5 f=7', state: 'frontier' },
          { id: 'B', x: 380, y: 214, subtitle: 'g=5 f=6', state: 'settled' },
          { id: 'T', x: 670, y: 154, subtitle: 'g=6 h=0 f=6', state: 'frontier' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'w = 2', pillX: 230, pillY: 100, tone: 'normal' },
          { from: 'S', to: 'B', label: 'w = 5', pillX: 230, pillY: 208, tone: 'optimal' },
          { from: 'A', to: 'T', label: 'w = 5', pillX: 540, pillY: 100, tone: 'normal' },
          { from: 'B', to: 'T', label: '5+1 = 6', pillX: 540, pillY: 208, tone: 'active' },
        ],
      },
      {
        stepTitle: 'Pop T (f=6): Optimal Path Confirmed With Zero Re-Opens',
        queueState: 'Terminated (A never popped)',
        metricLeft: 'Expanded: 3 (S, B, T) | d[T]=6',
        metricRight: '0 re-expansions (consistent h)',
        nodes: [
          { id: 'S', x: 110, y: 154, subtitle: 'g=0 f=5', state: 'settled' },
          { id: 'A', x: 380, y: 96, subtitle: 'pruned (f=7)', state: 'bypassed' },
          { id: 'B', x: 380, y: 214, subtitle: 'g=5 f=6', state: 'settled' },
          { id: 'T', x: 670, y: 154, subtitle: 'g=6 (optimal)', state: 'settled' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'pruned', pillX: 230, pillY: 100, tone: 'normal', dashed: true },
          { from: 'S', to: 'B', label: 'w = 5', pillX: 230, pillY: 208, tone: 'optimal' },
          { from: 'A', to: 'T', label: 'pruned', pillX: 540, pillY: 100, tone: 'normal', dashed: true },
          { from: 'B', to: 'T', label: 'w = 1', pillX: 540, pillY: 208, tone: 'optimal' },
        ],
      },
    ],
  },

  'astar-inconsistent': {
    id: 'astar-inconsistent',
    shortLabel: '3. A* Inconsistent',
    title: 'A* With Admissible-but-Inconsistent Heuristic (Re-Opening Required)',
    formulaNote: 'Admissible h(v) <= delta(v,T), yet B->C violates h(B) <= w(B,C) + h(C)',
    questionStem:
      'Admissible h: h(S)=6, h(A)=1, h(B)=5, h(C)=0, h(T)=0. Edges: S->A (2), A->C (3), S->B (3), B->C (1), C->T (4). What happens when C is first popped?',
    choices: [
      { id: 'zero', label: 'C settles once at g=4' },
      { id: 'reopen-c', label: 'C pops at g=5, re-opens to 4' },
      { id: 'wrong-t', label: 'T pops at 9 before B' },
    ],
    truth: 'reopen-c',
    truthLabel: 'C pops prematurely at g=5, then MUST re-open to g=4 when B pops!',
    verdictTone: 'warn',
    stepSummaries: [
      'Predict C’s lifecycle. Every h(v) <= delta(v, T) is admissible, yet on B->C (w=1), h(B)=5 > 1 + h(C)=1 violates consistency!',
      'Step 1: Pop S -> A (g=2, f=3) and B (g=3, f=8). Pop A (f=3) -> C (g=5, h=0, f=5). Queue holds [(5, C), (8, B)].',
      'Step 2: Pop C (f=5 < 8) with suboptimal g=5! Relax T (g=9, f=9). Next pop B (f=8 < 9) discovers S->B->C has g=4 < 5!',
      'Step 3: C re-opens with g=4, f=4 and updates T to optimal g=8. Blocking re-opens on a closed set would wrongly return 9!',
    ],
    verdictDetail:
      'Admissibility guarantees T is never popped suboptimally, but inconsistency lets intermediate C pop early and require re-expansion.',
    steps: [
      {
        stepTitle: 'Initial Graph: h Admissible Everywhere, Inconsistent at B->C',
        queueState: 'Queue: [(f=6, S)]',
        metricLeft: 'h(B)=5 > w(B,C)+h(C)=1',
        metricRight: 'Optimal S->B->C->T = 8',
        nodes: [
          { id: 'S', x: 96, y: 154, subtitle: 'g=0 h=6', state: 'frontier' },
          { id: 'A', x: 305, y: 96, subtitle: 'h=1', state: 'unvisited' },
          { id: 'B', x: 305, y: 214, subtitle: 'h=5', state: 'unvisited' },
          { id: 'C', x: 525, y: 154, subtitle: 'h=0', state: 'unvisited' },
          { id: 'T', x: 740, y: 154, subtitle: 'h=0', state: 'unvisited' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'w = 2', pillX: 190, pillY: 100, tone: 'normal' },
          { from: 'S', to: 'B', label: 'w = 3', pillX: 190, pillY: 208, tone: 'normal' },
          { from: 'A', to: 'C', label: 'w = 3', pillX: 424, pillY: 100, tone: 'normal' },
          { from: 'B', to: 'C', label: 'w = 1', pillX: 424, pillY: 208, tone: 'bad' },
          { from: 'C', to: 'T', label: 'w = 4', pillX: 632, pillY: 132, tone: 'normal' },
        ],
      },
      {
        stepTitle: 'Pop S then A (f=3): C Enqueued With g=5, f=5 (< f(B)=8)',
        queueState: 'Queue: [(5, C), (8, B)]',
        metricLeft: 'Expanded: S, A',
        metricRight: 'Low h(C)=0 pulls C ahead of B',
        nodes: [
          { id: 'S', x: 96, y: 154, subtitle: 'g=0 f=6', state: 'settled' },
          { id: 'A', x: 305, y: 96, subtitle: 'g=2 f=3', state: 'settled' },
          { id: 'B', x: 305, y: 214, subtitle: 'g=3 h=5 f=8', state: 'frontier' },
          { id: 'C', x: 525, y: 154, subtitle: 'g=5 h=0 f=5', state: 'frontier' },
          { id: 'T', x: 740, y: 154, subtitle: 'g=inf', state: 'unvisited' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'w = 2', pillX: 190, pillY: 100, tone: 'active' },
          { from: 'S', to: 'B', label: 'w = 3', pillX: 190, pillY: 208, tone: 'normal' },
          { from: 'A', to: 'C', label: '2+3 = 5', pillX: 424, pillY: 100, tone: 'active' },
          { from: 'B', to: 'C', label: 'w = 1', pillX: 424, pillY: 208, tone: 'bad' },
          { from: 'C', to: 'T', label: 'w = 4', pillX: 632, pillY: 132, tone: 'normal' },
        ],
      },
      {
        stepTitle: 'Pop C (g=5) -> T=9, Then Pop B (f=8) Finds g(C)=4 < 5!',
        queueState: 'Queue: [(4, C_reopen), (9, T)]',
        metricLeft: 'C popped early at g=5!',
        metricRight: 'B->C gives 3+1 = 4 < 5',
        nodes: [
          { id: 'S', x: 96, y: 154, subtitle: 'g=0', state: 'settled' },
          { id: 'A', x: 305, y: 96, subtitle: 'g=2', state: 'settled' },
          { id: 'B', x: 305, y: 214, subtitle: 'g=3 f=8', state: 'settled' },
          { id: 'C', x: 525, y: 154, subtitle: 're-open 5->4', state: 'reopened' },
          { id: 'T', x: 740, y: 154, subtitle: 'g=9 (stale)', state: 'frontier' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'w = 2', pillX: 190, pillY: 100, tone: 'normal' },
          { from: 'S', to: 'B', label: 'w = 3', pillX: 190, pillY: 208, tone: 'active' },
          { from: 'A', to: 'C', label: 'g = 5', pillX: 424, pillY: 100, tone: 'normal' },
          { from: 'B', to: 'C', label: '3+1=4 (reopen)', pillX: 424, pillY: 208, tone: 'bad' },
          { from: 'C', to: 'T', label: '5+4 = 9', pillX: 632, pillY: 132, tone: 'normal' },
        ],
      },
      {
        stepTitle: 'Re-Open C (g=4) Updates T to Optimal 8 (Closed Set Would Fail)',
        queueState: 'Terminated (d[T] = 8)',
        metricLeft: 'Re-expansions: 1 (node C)',
        metricRight: 'With re-open: 8 | No re-open: 9',
        nodes: [
          { id: 'S', x: 96, y: 154, subtitle: 'g=0', state: 'settled' },
          { id: 'A', x: 305, y: 96, subtitle: 'g=2', state: 'settled' },
          { id: 'B', x: 305, y: 214, subtitle: 'g=3', state: 'settled' },
          { id: 'C', x: 525, y: 154, subtitle: 'g=4 (2nd pop)', state: 'settled' },
          { id: 'T', x: 740, y: 154, subtitle: 'g=8 (optimal)', state: 'settled' },
        ],
        edges: [
          { from: 'S', to: 'A', label: 'w = 2', pillX: 190, pillY: 100, tone: 'normal' },
          { from: 'S', to: 'B', label: 'w = 3', pillX: 190, pillY: 208, tone: 'optimal' },
          { from: 'A', to: 'C', label: 'w = 3', pillX: 424, pillY: 100, tone: 'normal' },
          { from: 'B', to: 'C', label: 'w = 1', pillX: 424, pillY: 208, tone: 'optimal' },
          { from: 'C', to: 'T', label: '4+4 = 8', pillX: 632, pillY: 132, tone: 'optimal' },
        ],
      },
    ],
  },

  'ch-bidirectional': {
    id: 'ch-bidirectional',
    shortLabel: '4. Contraction Hierarchy',
    title: 'Contraction Hierarchies (CH): Upward Bidirectional Search + Shortcuts',
    formulaNote: 'Query relaxes ONLY edges (u -> v) with rank(v) > rank(u); meets at apex v*',
    questionStem:
      'Offline contraction bypassed rank-1 node V by adding shortcut S->M (w=5). Ranks: V(1) < S(2), T(2) < W(3) < M(4). During online S->T query, how does CH find the optimal cost 9?',
    choices: [
      { id: 'visit-v', label: 'Forward scan visits V first' },
      { id: 'skip-v', label: 'Upward searches meet at M' },
      { id: 'no-bwd', label: 'Forward scan alone reaches T' },
    ],
    truth: 'skip-v',
    truthLabel: 'Upward forward & backward searches skip V and meet at apex M (5 + 4 = 9)',
    verdictTone: 'ok',
    stepSummaries: [
      'Predict how the bidirectional upward search operates. Notice rank(V) = 1 < rank(S) = 2, so upward forward search CANNOT enter V.',
      'Step 1 (Forward Upward from S): Only higher-rank neighbors M (r=4, via shortcut S->M=5) and W (r=3, w=6) are relaxed; V (r=1) is ignored!',
      'Step 2 (Backward Upward from T): Reverse search from T (r=2) only climbs to higher-rank M (r=4, w=4) and W (r=3, w=5).',
      'Step 3 (Meet at Apex M): Candidate sum at M is d_fwd(M) + d_bwd(M) = 5 + 4 = 9 (< 6 + 5 = 11 at W). Shortcut S->M unpacks to S->V->M->T.',
    ],
    verdictDetail:
      'Restricting both searches to strictly increasing rank prevents exploring low-degree valley nodes like V while guaranteeing meeting at an apex.',
    steps: [
      {
        stepTitle: 'Preprocessed CH Graph: Shortcut S->M (w=5) Bypasses Rank-1 Node V',
        queueState: 'Ranks: V(1) < S(2)=T(2) < W(3) < M(4)',
        metricLeft: 'Online query: S -> T',
        metricRight: 'Rule: climb rank only',
        nodes: [
          { id: 'S', x: 96, y: 154, subtitle: 'rank=2 (src)', state: 'frontier' },
          { id: 'V', x: 275, y: 154, subtitle: 'rank=1 (valley)', state: 'bypassed' },
          { id: 'M', x: 450, y: 92, subtitle: 'rank=4 (apex)', state: 'unvisited' },
          { id: 'W', x: 450, y: 218, subtitle: 'rank=3', state: 'unvisited' },
          { id: 'T', x: 740, y: 154, subtitle: 'rank=2 (dst)', state: 'frontier' },
        ],
        edges: [
          { from: 'S', to: 'V', label: 'w = 2 (down)', pillX: 185, pillY: 134, tone: 'normal', dashed: true },
          { from: 'V', to: 'M', label: 'w = 3', pillX: 362, pillY: 142, tone: 'normal', dashed: true },
          {
            from: 'S',
            to: 'M',
            label: 'shortcut w=5',
            pillX: 248,
            pillY: 60,
            curveCtrl: { x: 240, y: 44 },
            tone: 'shortcut',
            dashed: true,
          },
          {
            from: 'S',
            to: 'W',
            label: 'w = 6',
            pillX: 248,
            pillY: 246,
            curveCtrl: { x: 240, y: 262 },
            tone: 'normal',
          },
          { from: 'M', to: 'T', label: 'w = 4', pillX: 604, pillY: 100, tone: 'normal' },
          { from: 'W', to: 'T', label: 'w = 5', pillX: 604, pillY: 208, tone: 'normal' },
        ],
      },
      {
        stepTitle: 'Forward Upward Pass From S: Ignores V (rank 1 < 2), Climbs to M & W',
        queueState: 'Fwd Queue: [(5, M), (6, W)]',
        metricLeft: 'd_fwd[M]=5, d_fwd[W]=6',
        metricRight: 'V skipped (downward edge)',
        nodes: [
          { id: 'S', x: 96, y: 154, subtitle: 'rank=2 d=0', state: 'settled' },
          { id: 'V', x: 275, y: 154, subtitle: 'rank=1 (skipped)', state: 'bypassed' },
          { id: 'M', x: 450, y: 92, subtitle: 'r=4 d_fwd=5', state: 'frontier' },
          { id: 'W', x: 450, y: 218, subtitle: 'r=3 d_fwd=6', state: 'frontier' },
          { id: 'T', x: 740, y: 154, subtitle: 'rank=2 d_bwd=0', state: 'frontier' },
        ],
        edges: [
          { from: 'S', to: 'V', label: 'ignored', pillX: 185, pillY: 134, tone: 'normal', dashed: true },
          { from: 'V', to: 'M', label: 'w = 3', pillX: 362, pillY: 142, tone: 'normal', dashed: true },
          {
            from: 'S',
            to: 'M',
            label: 'shortcut w=5',
            pillX: 248,
            pillY: 60,
            curveCtrl: { x: 240, y: 44 },
            tone: 'active',
          },
          {
            from: 'S',
            to: 'W',
            label: 'w = 6',
            pillX: 248,
            pillY: 246,
            curveCtrl: { x: 240, y: 262 },
            tone: 'active',
          },
          { from: 'M', to: 'T', label: 'w = 4', pillX: 604, pillY: 100, tone: 'normal' },
          { from: 'W', to: 'T', label: 'w = 5', pillX: 604, pillY: 208, tone: 'normal' },
        ],
      },
      {
        stepTitle: 'Backward Upward Pass From T: Climbs Reverse Edges to M & W',
        queueState: 'Bwd Queue: [(4, M), (5, W)]',
        metricLeft: 'd_bwd[M]=4, d_bwd[W]=5',
        metricRight: 'Both passes meet at M & W',
        nodes: [
          { id: 'S', x: 96, y: 154, subtitle: 'rank=2 d=0', state: 'settled' },
          { id: 'V', x: 275, y: 154, subtitle: 'rank=1 (skipped)', state: 'bypassed' },
          { id: 'M', x: 450, y: 92, subtitle: 'fwd=5 bwd=4', state: 'apex' },
          { id: 'W', x: 450, y: 218, subtitle: 'fwd=6 bwd=5', state: 'settled' },
          { id: 'T', x: 740, y: 154, subtitle: 'rank=2 d_bwd=0', state: 'settled' },
        ],
        edges: [
          { from: 'S', to: 'V', label: 'ignored', pillX: 185, pillY: 134, tone: 'normal', dashed: true },
          { from: 'V', to: 'M', label: 'w = 3', pillX: 362, pillY: 142, tone: 'normal', dashed: true },
          {
            from: 'S',
            to: 'M',
            label: 'fwd = 5',
            pillX: 248,
            pillY: 60,
            curveCtrl: { x: 240, y: 44 },
            tone: 'active',
          },
          {
            from: 'S',
            to: 'W',
            label: 'fwd = 6',
            pillX: 248,
            pillY: 246,
            curveCtrl: { x: 240, y: 262 },
            tone: 'normal',
          },
          { from: 'M', to: 'T', label: 'bwd = 4', pillX: 604, pillY: 100, tone: 'active' },
          { from: 'W', to: 'T', label: 'bwd = 5', pillX: 604, pillY: 208, tone: 'active' },
        ],
      },
      {
        stepTitle: 'Apex M Wins (5+4 = 9 < 6+5 = 11); Unpack S->M to S->V->M->T',
        queueState: 'Apex v* = M (cost 9)',
        metricLeft: 'Best: 5 + 4 = 9 (W = 11)',
        metricRight: 'V untouched during search!',
        nodes: [
          { id: 'S', x: 96, y: 154, subtitle: 'rank=2', state: 'settled' },
          { id: 'V', x: 275, y: 154, subtitle: 'unpacked at end', state: 'bypassed' },
          { id: 'M', x: 450, y: 92, subtitle: 'apex sum = 9', state: 'apex' },
          { id: 'W', x: 450, y: 218, subtitle: 'sum = 11 (pruned)', state: 'settled' },
          { id: 'T', x: 740, y: 154, subtitle: 'rank=2', state: 'settled' },
        ],
        edges: [
          { from: 'S', to: 'V', label: 'unpack (2)', pillX: 185, pillY: 134, tone: 'optimal', dashed: true },
          { from: 'V', to: 'M', label: 'unpack (3)', pillX: 362, pillY: 142, tone: 'optimal', dashed: true },
          {
            from: 'S',
            to: 'M',
            label: 'shortcut w=5',
            pillX: 248,
            pillY: 60,
            curveCtrl: { x: 240, y: 44 },
            tone: 'optimal',
          },
          {
            from: 'S',
            to: 'W',
            label: 'w = 6',
            pillX: 248,
            pillY: 246,
            curveCtrl: { x: 240, y: 262 },
            tone: 'normal',
          },
          { from: 'M', to: 'T', label: 'w = 4', pillX: 604, pillY: 100, tone: 'optimal' },
          { from: 'W', to: 'T', label: 'w = 5', pillX: 604, pillY: 208, tone: 'normal' },
        ],
      },
    ],
  },
};

function nodeStyles(state: GraphNode['state']) {
  switch (state) {
    case 'settled':
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    case 'frontier':
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
    case 'reopened':
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    case 'apex':
      return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' };
    case 'bypassed':
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-muted)' };
    default:
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-secondary)' };
  }
}

function edgeStyles(tone: GraphEdge['tone']) {
  switch (tone) {
    case 'optimal':
      return { stroke: 'var(--ok)', marker: 'url(#algo05-lab-ok)', text: 'var(--ok)' };
    case 'active':
      return { stroke: 'var(--accent)', marker: 'url(#algo05-lab-acc)', text: 'var(--accent)' };
    case 'bad':
      return { stroke: 'var(--danger)', marker: 'url(#algo05-lab-bad)', text: 'var(--danger)' };
    case 'shortcut':
      return { stroke: 'var(--purple)', marker: 'url(#algo05-lab-pur)', text: 'var(--purple)' };
    default:
      return { stroke: 'var(--border-strong)', marker: 'url(#algo05-lab-norm)', text: 'var(--text-secondary)' };
  }
}

export function ShortestPathAstarLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('dijkstra-neg');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const snap = preset.steps[step] ?? preset.steps[0];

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
        '.algo05-lab-anim',
        { opacity: 0.55, y: 4 },
        {
          opacity: 1,
          y: 0,
          duration: 0.24,
          stagger: 0.025,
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
    : preset.verdictTone === 'ok'
    ? 'lab-banner--ok'
    : preset.verdictTone === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Shortest-Path, A* Heuristic & Contraction Hierarchy Tracer"
      badge="Routing Lab · Predict-Observe-Explain"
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
            {preset.choices.map((opt) => (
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

        {/* SVG Graph Canvas */}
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

          <svg
            viewBox="0 0 840 326"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Shortest path trace: ${snap.stepTitle}`}
          >
            <defs>
              <marker id="algo05-lab-norm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
              </marker>
              <marker id="algo05-lab-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="algo05-lab-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="algo05-lab-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="algo05-lab-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            <rect
              x="10"
              y="8"
              width="820"
              height="310"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="26" y="30" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {snap.stepTitle}
            </text>
            <text x="814" y="30" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--accent)">
              {snap.queueState}
            </text>

            {/* Directed Edges + Pills Strictly Clear of Nodes */}
            {snap.edges.map((edge, idx) => {
              const src = snap.nodes.find((n) => n.id === edge.from);
              const dst = snap.nodes.find((n) => n.id === edge.to);
              if (!src || !dst) return null;

              const st = edgeStyles(edge.tone);
              const dx = dst.x - src.x;
              const dy = dst.y - src.y;
              const dist = Math.hypot(dx, dy) || 1;
              const sx = src.x + (dx / dist) * 46;
              const sy = src.y + (dy / dist) * 24;
              const ex = dst.x - (dx / dist) * 48;
              const ey = dst.y - (dy / dist) * 26;

              const pathD = edge.curveCtrl
                ? `M ${sx} ${sy} Q ${edge.curveCtrl.x} ${edge.curveCtrl.y}, ${ex} ${ey}`
                : `M ${sx} ${sy} L ${ex} ${ey}`;

              const pillW = Math.max(66, edge.label.length * 6.5 + 18);

              return (
                <g key={`${edge.from}-${edge.to}-${idx}`} className="algo05-lab-anim">
                  <path
                    d={pathD}
                    fill="none"
                    stroke={st.stroke}
                    strokeWidth={edge.tone === 'normal' ? 1.6 : 2.3}
                    strokeDasharray={edge.dashed ? '5 4' : undefined}
                    markerEnd={st.marker}
                  />
                  <rect
                    x={edge.pillX - pillW / 2}
                    y={edge.pillY - 10}
                    width={pillW}
                    height="20"
                    rx="5"
                    fill="var(--bg-subtle)"
                    stroke={st.stroke}
                    strokeWidth="1.1"
                  />
                  <text
                    x={edge.pillX}
                    y={edge.pillY + 3.5}
                    textAnchor="middle"
                    fontSize="9.4"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={st.text}
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {snap.nodes.map((node) => {
              const ns = nodeStyles(node.state);
              return (
                <g key={node.id} className="algo05-lab-anim">
                  <rect
                    x={node.x - 46}
                    y={node.y - 24}
                    width="92"
                    height="48"
                    rx="8"
                    fill={ns.fill}
                    stroke={ns.stroke}
                    strokeWidth="1.8"
                  />
                  <text
                    x={node.x}
                    y={node.y - 3}
                    textAnchor="middle"
                    fontSize="12.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.id}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 15}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                    fill={ns.text}
                  >
                    {node.subtitle}
                  </text>
                </g>
              );
            })}

            {/* Bottom Ledger Bar */}
            <rect
              x="26"
              y="264"
              width="788"
              height="42"
              rx="7"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
            <text x="42" y="289" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {snap.metricLeft}
            </text>
            <text x="798" y="289" textAnchor="end" fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--accent)">
              {snap.metricRight}
            </text>
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.verdictTone === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.verdictTone !== 'ok' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.verdictTone === 'warn' ? 'var(--warn)' : 'var(--danger)',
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
                          preset.choices.find((c) => c.id === prediction)?.label ?? prediction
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
