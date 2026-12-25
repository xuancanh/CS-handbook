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

type PresetId = 'ff-trap' | 'dinic-blocking' | 'dinic-deadend' | 'hlpp-preflow';

interface PredictionOption {
  id: string;
  label: string;
}

interface FlowNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  tone?: 'source' | 'sink' | 'active' | 'cutS' | 'cutT' | 'normal';
}

interface FlowEdge {
  from: string;
  to: string;
  flow: number;
  cap: number;
  /** Optional quadratic Bezier perpendicular bend (px) */
  bend?: number;
  /** Explicit pill offset from midpoint so pills never touch nodes */
  pillDx?: number;
  pillDy?: number;
  tone?: 'normal' | 'active' | 'saturated' | 'residual' | 'pruned';
  customLabel?: string;
}

interface FlowStepSnapshot {
  stepTitle: string;
  opLabel: string;
  totalFlow: number;
  metricA: string;
  metricB: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  formulaNote: string;
  questionStem: string;
  options: PredictionOption[];
  truthId: string;
  truthLabel: string;
  bannerTone: 'ok' | 'warn' | 'danger';
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
  steps: [FlowStepSnapshot, FlowStepSnapshot, FlowStepSnapshot, FlowStepSnapshot];
}

const STEP_LABELS = ['Step 0: Predict', 'Step 1: Pass 1', 'Step 2: Pass 2', 'Step 3: Verdict'] as const;

const PRESETS: Record<PresetId, LabPreset> = {
  'ff-trap': {
    id: 'ff-trap',
    shortLabel: '1. Ford–Fulkerson Trap',
    title: 'Adversarial Depth-First Search (DFS) on Unit Cross-Edge (u -> v, cap = 1)',
    formulaNote: 'Residual capacity c_f(u, v) = c(u, v) - f(u, v) + f(v, u)',
    questionStem:
      'Predict: DFS picks s -> u -> v -> t (+1) first, then uses backward residual edge v -> u on s -> v -> u -> t (+1). If DFS keeps alternating across (u, v) instead of using Breadth-First Search (BFS) shortest paths, how many augmentations does Ford–Fulkerson take to reach max flow 200?',
    options: [
      { id: '2', label: '2 augmentations' },
      { id: '100', label: '100 augmentations' },
      { id: '200', label: '200 augmentations' },
    ],
    truthId: '200',
    truthLabel: '200 augmentations — O(E * |f*|)',
    bannerTone: 'danger',
    stepSummaries: [
      'Initial network has 0 flow across four outer capacity-100 edges and cross-edge u -> v (cap 1). Predict the total augmentation count under adversarial DFS.',
      'Pass 1: Adversarial DFS pushes +1 along s -> u -> v -> t, saturating u -> v (1/1) and creating a unit backward residual edge v -> u (cap 1).',
      'Pass 2: Next DFS takes s -> v -> u -> t (+1) using backward edge v -> u, cancelling flow on u -> v back to 0/1! Net flow rose by only 2 after 2 passes.',
      'Verdict: Repeating this ping-pong takes 200 augmentations! Switching to Breadth-First Search (BFS) shortest paths (Edmonds–Karp / Dinic) routes +100 on s->u->t and +100 on s->v->t in 2 steps.',
    ],
    verdictDetail: 'Without BFS shortest paths, capacity-dependent DFS loops 2 * U = 200 times across (u, v).',
    steps: [
      {
        stepTitle: 'Initial Network (Flow = 0, Max Flow = 200)',
        opLabel: 'State: f = 0',
        totalFlow: 0,
        metricA: 'Augmentations: 0',
        metricB: 'u->v flow: 0/1',
        nodes: [
          { id: 's', label: 's', sublabel: 'source', x: 105, y: 150, tone: 'source' },
          { id: 'u', label: 'u', sublabel: 'top mid', x: 405, y: 74, tone: 'normal' },
          { id: 'v', label: 'v', sublabel: 'bot mid', x: 405, y: 226, tone: 'normal' },
          { id: 't', label: 't', sublabel: 'sink', x: 715, y: 150, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'u', flow: 0, cap: 100, pillDx: -18, pillDy: -22 },
          { from: 's', to: 'v', flow: 0, cap: 100, pillDx: -18, pillDy: 22 },
          { from: 'u', to: 'v', flow: 0, cap: 1, pillDx: 50, pillDy: 0 },
          { from: 'u', to: 't', flow: 0, cap: 100, pillDx: 18, pillDy: -22 },
          { from: 'v', to: 't', flow: 0, cap: 100, pillDx: 18, pillDy: 22 },
        ],
      },
      {
        stepTitle: 'Pass 1: DFS Picks s -> u -> v -> t (+1)',
        opLabel: 'Augment #1: +1',
        totalFlow: 1,
        metricA: 'Augmentations: 1',
        metricB: 'Creates back-edge v->u (1)',
        nodes: [
          { id: 's', label: 's', sublabel: 'source', x: 105, y: 150, tone: 'source' },
          { id: 'u', label: 'u', sublabel: 'active', x: 405, y: 74, tone: 'active' },
          { id: 'v', label: 'v', sublabel: 'active', x: 405, y: 226, tone: 'active' },
          { id: 't', label: 't', sublabel: 'sink', x: 715, y: 150, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'u', flow: 1, cap: 100, pillDx: -18, pillDy: -22, tone: 'active' },
          { from: 's', to: 'v', flow: 0, cap: 100, pillDx: -18, pillDy: 22 },
          { from: 'u', to: 'v', flow: 1, cap: 1, pillDx: 50, pillDy: 0, tone: 'saturated' },
          { from: 'u', to: 't', flow: 0, cap: 100, pillDx: 18, pillDy: -22 },
          { from: 'v', to: 't', flow: 1, cap: 100, pillDx: 18, pillDy: 22, tone: 'active' },
        ],
      },
      {
        stepTitle: 'Pass 2: DFS Cancels u->v via Residual v -> u (+1)',
        opLabel: 'Augment #2: +1',
        totalFlow: 2,
        metricA: 'Augmentations: 2',
        metricB: 'u->v reset to 0/1!',
        nodes: [
          { id: 's', label: 's', sublabel: 'source', x: 105, y: 150, tone: 'source' },
          { id: 'u', label: 'u', sublabel: 'active', x: 405, y: 74, tone: 'active' },
          { id: 'v', label: 'v', sublabel: 'active', x: 405, y: 226, tone: 'active' },
          { id: 't', label: 't', sublabel: 'sink', x: 715, y: 150, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'u', flow: 1, cap: 100, pillDx: -18, pillDy: -22 },
          { from: 's', to: 'v', flow: 1, cap: 100, pillDx: -18, pillDy: 22, tone: 'active' },
          { from: 'v', to: 'u', flow: 0, cap: 1, pillDx: 58, pillDy: 0, tone: 'residual', customLabel: 'undo 1' },
          { from: 'u', to: 't', flow: 1, cap: 100, pillDx: 18, pillDy: -22, tone: 'active' },
          { from: 'v', to: 't', flow: 1, cap: 100, pillDx: 18, pillDy: 22 },
        ],
      },
      {
        stepTitle: 'Verdict: 200 DFS Passes vs. 2 BFS Passes (Min-Cut = 200)',
        opLabel: 'Max Flow = 200',
        totalFlow: 200,
        metricA: 'DFS: 200 | BFS: 2',
        metricB: 'Min-Cut: {s} | {u,v,t}',
        nodes: [
          { id: 's', label: 's', sublabel: 'Cut S', x: 105, y: 150, tone: 'cutS' },
          { id: 'u', label: 'u', sublabel: 'Cut T', x: 405, y: 74, tone: 'cutT' },
          { id: 'v', label: 'v', sublabel: 'Cut T', x: 405, y: 226, tone: 'cutT' },
          { id: 't', label: 't', sublabel: 'Cut T', x: 715, y: 150, tone: 'cutT' },
        ],
        edges: [
          { from: 's', to: 'u', flow: 100, cap: 100, pillDx: -18, pillDy: -22, tone: 'saturated' },
          { from: 's', to: 'v', flow: 100, cap: 100, pillDx: -18, pillDy: 22, tone: 'saturated' },
          { from: 'u', to: 'v', flow: 0, cap: 1, pillDx: 50, pillDy: 0, tone: 'normal' },
          { from: 'u', to: 't', flow: 100, cap: 100, pillDx: 18, pillDy: -22, tone: 'saturated' },
          { from: 'v', to: 't', flow: 100, cap: 100, pillDx: 18, pillDy: 22, tone: 'saturated' },
        ],
      },
    ],
  },

  'dinic-blocking': {
    id: 'dinic-blocking',
    shortLabel: '2. Dinic Blocking Flow',
    title: 'Dinic Level Graph L_f (L[v] = L[u] + 1) & Multi-Phase Blocking Flow',
    formulaNote: 'Each Dinic phase strictly increases BFS sink level L[t]',
    questionStem:
      'Predict: In Phase 1, Dinic builds a Breadth-First Search (BFS) level graph requiring L[v] = L[u] + 1, temporarily excluding same-level edge d -> c (L=2 -> L=2). How does d -> c affect L[t] and total max flow?',
    options: [
      { id: 'same-14', label: 'L[t] stays 3; flow = 14' },
      { id: 'inc-19', label: 'L[t] rises 3 -> 4; flow = 19' },
      { id: 'skip-20', label: 'd->c unused; flow = 20' },
    ],
    truthId: 'inc-19',
    truthLabel: 'L[t] rises 3 -> 4; max flow = 19',
    bannerTone: 'ok',
    stepSummaries: [
      'Initial BFS assigns L[s]=0, L[a]=L[b]=1, L[c]=L[d]=2, L[t]=3. Same-level edge d -> c (cap 6) is excluded from Phase 1 level graph. Predict L[t] and final max flow.',
      'Phase 1 Blocking Flow (L[t] = 3): DFS pushes +4 via s->a->c->t, +6 via s->a->d->t (saturating s->a), and +4 via s->b->d->t (saturating d->t at 10/10). Total flow = 14.',
      'Phase 2 BFS Re-levels (L[t] = 4): With d->t full, BFS reaches c through d -> c! New levels L[s]=0, L[b]=1, L[d]=2, L[c]=3, L[t]=4 push +5 along s->b->d->c->t.',
      'Verdict: Max flow = 14 + 5 = 19! Saturating b->d (9/9) and s->a (10/10) forms the residual cut S={s,b} | T={a,c,d,t} with capacity 10 + 9 = 19.',
    ],
    verdictDetail: 'Blocking flow saturates L[t]=3 paths first (+14); next BFS lifts L[t] to 4 via d->c (+5 -> 19).',
    steps: [
      {
        stepTitle: 'Step 0: Initial Graph (Phase 1 BFS: L[t] = 3)',
        opLabel: 'L[t] = 3 | f = 0',
        totalFlow: 0,
        metricA: 'BFS Phase: 1 (L[t]=3)',
        metricB: 'd->c excluded (L=2->2)',
        nodes: [
          { id: 's', label: 's', sublabel: 'L=0', x: 86, y: 150, tone: 'source' },
          { id: 'a', label: 'a', sublabel: 'L=1', x: 290, y: 74, tone: 'normal' },
          { id: 'b', label: 'b', sublabel: 'L=1', x: 290, y: 226, tone: 'normal' },
          { id: 'c', label: 'c', sublabel: 'L=2', x: 520, y: 74, tone: 'normal' },
          { id: 'd', label: 'd', sublabel: 'L=2', x: 520, y: 226, tone: 'normal' },
          { id: 't', label: 't', sublabel: 'L=3', x: 734, y: 150, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'a', flow: 0, cap: 10, pillDx: -12, pillDy: -22 },
          { from: 's', to: 'b', flow: 0, cap: 10, pillDx: -12, pillDy: 22 },
          { from: 'a', to: 'c', flow: 0, cap: 4, pillDx: 0, pillDy: -20 },
          { from: 'a', to: 'd', flow: 0, cap: 8, pillDx: -42, pillDy: -18 },
          { from: 'b', to: 'd', flow: 0, cap: 9, pillDx: 0, pillDy: -18 },
          { from: 'd', to: 'c', flow: 0, cap: 6, pillDx: 44, pillDy: 0, tone: 'pruned' },
          { from: 'c', to: 't', flow: 0, cap: 10, pillDx: 12, pillDy: -22 },
          { from: 'd', to: 't', flow: 0, cap: 10, pillDx: 12, pillDy: 22 },
        ],
      },
      {
        stepTitle: 'Phase 1 Blocking Flow (+14: s->a->c->t, s->a->d->t, s->b->d->t)',
        opLabel: 'Phase 1: +14 (f=14)',
        totalFlow: 14,
        metricA: 'Phase 1 Blocking: +14',
        metricB: 'Saturated: s->a, a->c, d->t',
        nodes: [
          { id: 's', label: 's', sublabel: 'L=0', x: 86, y: 150, tone: 'source' },
          { id: 'a', label: 'a', sublabel: 'L=1', x: 290, y: 74, tone: 'active' },
          { id: 'b', label: 'b', sublabel: 'L=1', x: 290, y: 226, tone: 'active' },
          { id: 'c', label: 'c', sublabel: 'L=2', x: 520, y: 74, tone: 'active' },
          { id: 'd', label: 'd', sublabel: 'L=2', x: 520, y: 226, tone: 'active' },
          { id: 't', label: 't', sublabel: 'L=3', x: 734, y: 150, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'a', flow: 10, cap: 10, pillDx: -12, pillDy: -22, tone: 'saturated' },
          { from: 's', to: 'b', flow: 4, cap: 10, pillDx: -12, pillDy: 22, tone: 'active' },
          { from: 'a', to: 'c', flow: 4, cap: 4, pillDx: 0, pillDy: -20, tone: 'saturated' },
          { from: 'a', to: 'd', flow: 6, cap: 8, pillDx: -42, pillDy: -18, tone: 'active' },
          { from: 'b', to: 'd', flow: 4, cap: 9, pillDx: 0, pillDy: -18, tone: 'active' },
          { from: 'd', to: 'c', flow: 0, cap: 6, pillDx: 44, pillDy: 0, tone: 'pruned' },
          { from: 'c', to: 't', flow: 4, cap: 10, pillDx: 12, pillDy: -22, tone: 'active' },
          { from: 'd', to: 't', flow: 10, cap: 10, pillDx: 12, pillDy: 22, tone: 'saturated' },
        ],
      },
      {
        stepTitle: 'Phase 2 BFS Lifts L[t] = 4 via d -> c (+5 along s->b->d->c->t)',
        opLabel: 'Phase 2: +5 (f=19)',
        totalFlow: 19,
        metricA: 'BFS Phase: 2 (L[t]=4)',
        metricB: 'd->c active: 5/6',
        nodes: [
          { id: 's', label: 's', sublabel: 'L=0', x: 86, y: 150, tone: 'source' },
          { id: 'a', label: 'a', sublabel: 'L=-', x: 290, y: 74, tone: 'normal' },
          { id: 'b', label: 'b', sublabel: 'L=1', x: 290, y: 226, tone: 'active' },
          { id: 'c', label: 'c', sublabel: 'L=3', x: 520, y: 74, tone: 'active' },
          { id: 'd', label: 'd', sublabel: 'L=2', x: 520, y: 226, tone: 'active' },
          { id: 't', label: 't', sublabel: 'L=4', x: 734, y: 150, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'a', flow: 10, cap: 10, pillDx: -12, pillDy: -22, tone: 'saturated' },
          { from: 's', to: 'b', flow: 9, cap: 10, pillDx: -12, pillDy: 22, tone: 'active' },
          { from: 'a', to: 'c', flow: 4, cap: 4, pillDx: 0, pillDy: -20, tone: 'saturated' },
          { from: 'a', to: 'd', flow: 6, cap: 8, pillDx: -42, pillDy: -18 },
          { from: 'b', to: 'd', flow: 9, cap: 9, pillDx: 0, pillDy: -18, tone: 'saturated' },
          { from: 'd', to: 'c', flow: 5, cap: 6, pillDx: 44, pillDy: 0, tone: 'active' },
          { from: 'c', to: 't', flow: 9, cap: 10, pillDx: 12, pillDy: -22, tone: 'active' },
          { from: 'd', to: 't', flow: 10, cap: 10, pillDx: 12, pillDy: 22, tone: 'saturated' },
        ],
      },
      {
        stepTitle: 'Verdict: Max Flow = 19, Min-Cut S = {s, b} | T = {a, c, d, t}',
        opLabel: 'Max Flow = 19',
        totalFlow: 19,
        metricA: 'Total Phases: 2',
        metricB: 'Cut: s->a (10) + b->d (9) = 19',
        nodes: [
          { id: 's', label: 's', sublabel: 'Cut S', x: 86, y: 150, tone: 'cutS' },
          { id: 'a', label: 'a', sublabel: 'Cut T', x: 290, y: 74, tone: 'cutT' },
          { id: 'b', label: 'b', sublabel: 'Cut S', x: 290, y: 226, tone: 'cutS' },
          { id: 'c', label: 'c', sublabel: 'Cut T', x: 520, y: 74, tone: 'cutT' },
          { id: 'd', label: 'd', sublabel: 'Cut T', x: 520, y: 226, tone: 'cutT' },
          { id: 't', label: 't', sublabel: 'Cut T', x: 734, y: 150, tone: 'cutT' },
        ],
        edges: [
          { from: 's', to: 'a', flow: 10, cap: 10, pillDx: -12, pillDy: -22, tone: 'saturated' },
          { from: 's', to: 'b', flow: 9, cap: 10, pillDx: -12, pillDy: 22 },
          { from: 'a', to: 'c', flow: 4, cap: 4, pillDx: 0, pillDy: -20, tone: 'saturated' },
          { from: 'a', to: 'd', flow: 6, cap: 8, pillDx: -42, pillDy: -18 },
          { from: 'b', to: 'd', flow: 9, cap: 9, pillDx: 0, pillDy: -18, tone: 'saturated' },
          { from: 'd', to: 'c', flow: 5, cap: 6, pillDx: 44, pillDy: 0 },
          { from: 'c', to: 't', flow: 9, cap: 10, pillDx: 12, pillDy: -22 },
          { from: 'd', to: 't', flow: 10, cap: 10, pillDx: 12, pillDy: 22, tone: 'saturated' },
        ],
      },
    ],
  },

  'dinic-deadend': {
    id: 'dinic-deadend',
    shortLabel: '3. Current-Arc Pruning',
    title: 'Dinic Current-Arc Pointer ptr[u] Preventing Quadratic Dead-End Rescans',
    formulaNote: 'Each failed DFS edge advances ptr[u]++ so dead edges cost O(E) per phase',
    questionStem:
      'Predict: Vertex u has outgoing edge u -> x (leading to a dead end with 0 path to t) ordered BEFORE u -> t (cap 10). When DFS reaches u first via a and later via b in the same phase, what does ptr[u] do?',
    options: [
      { id: 'rescan', label: 'Rescans u->x on every arrival' },
      { id: 'skip', label: 'Advances ptr[u] past u->x once' },
      { id: 'abort', label: 'Aborts entire BFS phase early' },
    ],
    truthId: 'skip',
    truthLabel: 'Advances ptr[u] past u->x once — O(VE) phase bound',
    bannerTone: 'ok',
    stepSummaries: [
      'Both a and b reach u (L=2). Edge u -> x goes to dead-end x (L=3, 0 out-edges). Predict how ptr[u] avoids re-exploring u -> x when DFS revisits u via b.',
      'Pass 1 (via s -> a -> u): DFS inspects adj[u][ptr[u]=0] = (u -> x), sees x cannot reach t, increments ptr[u] -> 1, then pushes +6 along adj[u][1] = (u -> t).',
      'Pass 2 (via s -> b -> u): DFS arrives at u with ptr[u] ALREADY at 1! It skips dead edge u -> x in O(1) and pushes +4 directly onto u -> t (saturating u -> t at 10/10).',
      'Verdict: Advancing ptr[u] amortizes dead-end exploration to O(deg(u)) per phase -> O(E) total failed advances + O(VE) path saturations = O(V^2 E) overall.',
    ],
    verdictDetail: 'ptr[u] never resets within a phase, bounding failed edge checks to O(E) per phase.',
    steps: [
      {
        stepTitle: 'Step 0: ptr[u] = 0 Points at Dead-End Edge u -> x',
        opLabel: 'ptr[u] = 0 | f = 0',
        totalFlow: 0,
        metricA: 'ptr[u] = 0 (u -> x)',
        metricB: 'u -> x leads to dead end',
        nodes: [
          { id: 's', label: 's', sublabel: 'L=0', x: 86, y: 150, tone: 'source' },
          { id: 'a', label: 'a', sublabel: 'L=1', x: 270, y: 74, tone: 'normal' },
          { id: 'b', label: 'b', sublabel: 'L=1', x: 270, y: 226, tone: 'normal' },
          { id: 'u', label: 'u', sublabel: 'L=2 ptr=0', x: 475, y: 150, tone: 'active' },
          { id: 'x', label: 'x', sublabel: 'dead end', x: 675, y: 74, tone: 'normal' },
          { id: 't', label: 't', sublabel: 'L=3 sink', x: 725, y: 218, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'a', flow: 0, cap: 6, pillDx: -10, pillDy: -22 },
          { from: 's', to: 'b', flow: 0, cap: 6, pillDx: -10, pillDy: 22 },
          { from: 'a', to: 'u', flow: 0, cap: 6, pillDx: 10, pillDy: -22 },
          { from: 'b', to: 'u', flow: 0, cap: 6, pillDx: 10, pillDy: 22 },
          { from: 'u', to: 'x', flow: 0, cap: 4, pillDx: -6, pillDy: -22 },
          { from: 'u', to: 't', flow: 0, cap: 10, pillDx: -8, pillDy: 24 },
        ],
      },
      {
        stepTitle: 'Pass 1 via a: u->x Fails, ptr[u] -> 1, Push +6 to t',
        opLabel: 'ptr[u] = 1 | +6',
        totalFlow: 6,
        metricA: 'ptr[u]: 0 -> 1 (skipped u->x)',
        metricB: 's->a->u->t pushed +6',
        nodes: [
          { id: 's', label: 's', sublabel: 'L=0', x: 86, y: 150, tone: 'source' },
          { id: 'a', label: 'a', sublabel: 'L=1', x: 270, y: 74, tone: 'active' },
          { id: 'b', label: 'b', sublabel: 'L=1', x: 270, y: 226, tone: 'normal' },
          { id: 'u', label: 'u', sublabel: 'L=2 ptr=1', x: 475, y: 150, tone: 'active' },
          { id: 'x', label: 'x', sublabel: 'pruned!', x: 675, y: 74, tone: 'normal' },
          { id: 't', label: 't', sublabel: 'L=3 sink', x: 725, y: 218, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'a', flow: 6, cap: 6, pillDx: -10, pillDy: -22, tone: 'saturated' },
          { from: 's', to: 'b', flow: 0, cap: 6, pillDx: -10, pillDy: 22 },
          { from: 'a', to: 'u', flow: 6, cap: 6, pillDx: 10, pillDy: -22, tone: 'saturated' },
          { from: 'b', to: 'u', flow: 0, cap: 6, pillDx: 10, pillDy: 22 },
          { from: 'u', to: 'x', flow: 0, cap: 4, pillDx: -6, pillDy: -22, tone: 'pruned', customLabel: 'pruned' },
          { from: 'u', to: 't', flow: 6, cap: 10, pillDx: -8, pillDy: 24, tone: 'active' },
        ],
      },
      {
        stepTitle: 'Pass 2 via b: Starts at ptr[u] = 1, Pushes +4 Directly',
        opLabel: 'ptr[u] = 1 | +4',
        totalFlow: 10,
        metricA: 'u->x skipped in O(1)!',
        metricB: 'u->t saturated (10/10)',
        nodes: [
          { id: 's', label: 's', sublabel: 'L=0', x: 86, y: 150, tone: 'source' },
          { id: 'a', label: 'a', sublabel: 'L=1', x: 270, y: 74, tone: 'normal' },
          { id: 'b', label: 'b', sublabel: 'L=1', x: 270, y: 226, tone: 'active' },
          { id: 'u', label: 'u', sublabel: 'L=2 ptr=1', x: 475, y: 150, tone: 'active' },
          { id: 'x', label: 'x', sublabel: 'pruned!', x: 675, y: 74, tone: 'normal' },
          { id: 't', label: 't', sublabel: 'L=3 sink', x: 725, y: 218, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'a', flow: 6, cap: 6, pillDx: -10, pillDy: -22, tone: 'saturated' },
          { from: 's', to: 'b', flow: 4, cap: 6, pillDx: -10, pillDy: 22, tone: 'active' },
          { from: 'a', to: 'u', flow: 6, cap: 6, pillDx: 10, pillDy: -22, tone: 'saturated' },
          { from: 'b', to: 'u', flow: 4, cap: 6, pillDx: 10, pillDy: 22, tone: 'active' },
          { from: 'u', to: 'x', flow: 0, cap: 4, pillDx: -6, pillDy: -22, tone: 'pruned', customLabel: 'pruned' },
          { from: 'u', to: 't', flow: 10, cap: 10, pillDx: -8, pillDy: 24, tone: 'saturated' },
        ],
      },
      {
        stepTitle: 'Verdict: Max Flow = 10, Cut {s, a, b, u, x} | {t}',
        opLabel: 'Max Flow = 10',
        totalFlow: 10,
        metricA: 'Dead edges scanned once',
        metricB: 'Min-Cut: u->t = 10',
        nodes: [
          { id: 's', label: 's', sublabel: 'Cut S', x: 86, y: 150, tone: 'cutS' },
          { id: 'a', label: 'a', sublabel: 'Cut S', x: 270, y: 74, tone: 'cutS' },
          { id: 'b', label: 'b', sublabel: 'Cut S', x: 270, y: 226, tone: 'cutS' },
          { id: 'u', label: 'u', sublabel: 'Cut S', x: 475, y: 150, tone: 'cutS' },
          { id: 'x', label: 'x', sublabel: 'Cut S', x: 675, y: 74, tone: 'cutS' },
          { id: 't', label: 't', sublabel: 'Cut T', x: 725, y: 218, tone: 'cutT' },
        ],
        edges: [
          { from: 's', to: 'a', flow: 6, cap: 6, pillDx: -10, pillDy: -22, tone: 'saturated' },
          { from: 's', to: 'b', flow: 4, cap: 6, pillDx: -10, pillDy: 22 },
          { from: 'a', to: 'u', flow: 6, cap: 6, pillDx: 10, pillDy: -22, tone: 'saturated' },
          { from: 'b', to: 'u', flow: 4, cap: 6, pillDx: 10, pillDy: 22 },
          { from: 'u', to: 'x', flow: 0, cap: 4, pillDx: -6, pillDy: -22, tone: 'pruned', customLabel: 'pruned' },
          { from: 'u', to: 't', flow: 10, cap: 10, pillDx: -8, pillDy: 24, tone: 'saturated' },
        ],
      },
    ],
  },

  'hlpp-preflow': {
    id: 'hlpp-preflow',
    shortLabel: '4. Push–Relabel Preflow',
    title: 'Push–Relabel Preflow: Height Invariant h[u] <= h[v] + 1 & Excess Return',
    formulaNote: 'Admissible push requires c_f(u,v) > 0 and h[u] == h[v] + 1',
    questionStem:
      'Predict: After saturating s->u (8) and s->v (4) with h[s]=4, node u holds excess e[u]=8 at h[u]=0 while h[v]=0 and h[t]=0. What must Push–Relabel do at u before any flow reaches t?',
    options: [
      { id: 'push-direct', label: 'Push 8 directly at h[u]=0' },
      { id: 'relabel-1', label: 'Relabel h[u]=1, push 3+5' },
      { id: 'relabel-4', label: 'Relabel h[u]=4, send to s' },
    ],
    truthId: 'relabel-1',
    truthLabel: 'Relabel h[u] = 1, then push 3 to t and 5 to v',
    bannerTone: 'warn',
    stepSummaries: [
      'Initial preflow saturates outgoing edges from s (h[s]=4): e[u]=8, e[v]=4, all other heights = 0. Predict the next action at u.',
      'Pass 1 (Relabel u -> h=1): u raises h[u] = 1 + min(h[t], h[v]) = 1, then pushes +3 downhill to t (saturating u->t) and +5 to v (now e[u]=0, e[v]=9).',
      'Pass 2 (Relabel v -> h=1): v raises h[v] = 1 and pushes +7 downhill to t (saturating v->t). Residual excess e[v] = 2 remains trapped with no downhill path to t.',
      'Verdict: Blocked excess (2) relabels upward (h[v]=2 -> u, h[u]=5 -> s) back to source s! Final conservation flow reaching t = 3 + 7 = 10.',
    ],
    verdictDetail: 'Local relabeling raises h[u] to 1 to push downhill, then returns trapped excess (2) back to s.',
    steps: [
      {
        stepTitle: 'Step 0: Initial Preflow Saturated from s (e[u]=8, e[v]=4)',
        opLabel: 'Preflow Init | t=0',
        totalFlow: 0,
        metricA: 'e[u]=8 (h=0) | e[v]=4 (h=0)',
        metricB: 'No admissible downhill edge!',
        nodes: [
          { id: 's', label: 's', sublabel: 'h=4', x: 105, y: 150, tone: 'source' },
          { id: 'u', label: 'u', sublabel: 'h=0 e=8', x: 405, y: 74, tone: 'active' },
          { id: 'v', label: 'v', sublabel: 'h=0 e=4', x: 405, y: 226, tone: 'active' },
          { id: 't', label: 't', sublabel: 'h=0 e=0', x: 715, y: 150, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'u', flow: 8, cap: 8, pillDx: -18, pillDy: -22, tone: 'saturated' },
          { from: 's', to: 'v', flow: 4, cap: 4, pillDx: -18, pillDy: 22, tone: 'saturated' },
          { from: 'u', to: 'v', flow: 0, cap: 5, pillDx: 50, pillDy: 0 },
          { from: 'u', to: 't', flow: 0, cap: 3, pillDx: 18, pillDy: -22 },
          { from: 'v', to: 't', flow: 0, cap: 7, pillDx: 18, pillDy: 22 },
        ],
      },
      {
        stepTitle: 'Pass 1: Relabel u (h=1) -> Push 3 to t & 5 to v',
        opLabel: 'h[u]=1 | t=3',
        totalFlow: 3,
        metricA: 'e[u]=0 | e[v]=9 (h=0)',
        metricB: 'Admissible: u->t (+3), u->v (+5)',
        nodes: [
          { id: 's', label: 's', sublabel: 'h=4', x: 105, y: 150, tone: 'source' },
          { id: 'u', label: 'u', sublabel: 'h=1 e=0', x: 405, y: 74, tone: 'active' },
          { id: 'v', label: 'v', sublabel: 'h=0 e=9', x: 405, y: 226, tone: 'active' },
          { id: 't', label: 't', sublabel: 'h=0 e=3', x: 715, y: 150, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'u', flow: 8, cap: 8, pillDx: -18, pillDy: -22, tone: 'saturated' },
          { from: 's', to: 'v', flow: 4, cap: 4, pillDx: -18, pillDy: 22, tone: 'saturated' },
          { from: 'u', to: 'v', flow: 5, cap: 5, pillDx: 50, pillDy: 0, tone: 'saturated' },
          { from: 'u', to: 't', flow: 3, cap: 3, pillDx: 18, pillDy: -22, tone: 'saturated' },
          { from: 'v', to: 't', flow: 0, cap: 7, pillDx: 18, pillDy: 22 },
        ],
      },
      {
        stepTitle: 'Pass 2: Relabel v (h=1) -> Push 7 to t (2 Excess Stuck)',
        opLabel: 'h[v]=1 | t=10',
        totalFlow: 10,
        metricA: 'e[v]=2 trapped (v->t full)',
        metricB: 'Gap: t unreachable from {u,v}',
        nodes: [
          { id: 's', label: 's', sublabel: 'h=4', x: 105, y: 150, tone: 'source' },
          { id: 'u', label: 'u', sublabel: 'h=1 e=0', x: 405, y: 74, tone: 'normal' },
          { id: 'v', label: 'v', sublabel: 'h=1 e=2', x: 405, y: 226, tone: 'active' },
          { id: 't', label: 't', sublabel: 'h=0 e=10', x: 715, y: 150, tone: 'sink' },
        ],
        edges: [
          { from: 's', to: 'u', flow: 8, cap: 8, pillDx: -18, pillDy: -22, tone: 'saturated' },
          { from: 's', to: 'v', flow: 4, cap: 4, pillDx: -18, pillDy: 22, tone: 'saturated' },
          { from: 'u', to: 'v', flow: 5, cap: 5, pillDx: 50, pillDy: 0, tone: 'saturated' },
          { from: 'u', to: 't', flow: 3, cap: 3, pillDx: 18, pillDy: -22, tone: 'saturated' },
          { from: 'v', to: 't', flow: 7, cap: 7, pillDx: 18, pillDy: 22, tone: 'saturated' },
        ],
      },
      {
        stepTitle: 'Verdict: Excess Returns to s (Flow = 10, Cut {s,u,v}|{t})',
        opLabel: 'Max Flow = 10',
        totalFlow: 10,
        metricA: 'Returned 2 excess via v->s',
        metricB: 'Cut: u->t (3) + v->t (7) = 10',
        nodes: [
          { id: 's', label: 's', sublabel: 'Cut S h=4', x: 105, y: 150, tone: 'cutS' },
          { id: 'u', label: 'u', sublabel: 'Cut S h=5', x: 405, y: 74, tone: 'cutS' },
          { id: 'v', label: 'v', sublabel: 'Cut S h=5', x: 405, y: 226, tone: 'cutS' },
          { id: 't', label: 't', sublabel: 'Cut T h=0', x: 715, y: 150, tone: 'cutT' },
        ],
        edges: [
          { from: 's', to: 'u', flow: 8, cap: 8, pillDx: -18, pillDy: -22, tone: 'saturated' },
          { from: 's', to: 'v', flow: 2, cap: 4, pillDx: -18, pillDy: 22, tone: 'residual', customLabel: '2/4 (ret 2)' },
          { from: 'u', to: 'v', flow: 5, cap: 5, pillDx: 50, pillDy: 0, tone: 'saturated' },
          { from: 'u', to: 't', flow: 3, cap: 3, pillDx: 18, pillDy: -22, tone: 'saturated' },
          { from: 'v', to: 't', flow: 7, cap: 7, pillDx: 18, pillDy: 22, tone: 'saturated' },
        ],
      },
    ],
  },
};

export function DinicMaxFlowLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('ff-trap');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const snap = preset.steps[step];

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
        '.algo06-lab-anim',
        { opacity: 0.58, y: 4 },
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
  const predictionMatched = prediction !== null && prediction === preset.truthId;
  const bannerClass = !showVerdict
    ? ''
    : preset.bannerTone === 'ok'
    ? 'lab-banner--ok'
    : preset.bannerTone === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Interactive Network Flow & Dinic Level-Graph Analyzer"
      badge="Max-Flow Lab · POE"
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

        {/* Graph Canvas */}
        <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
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
            viewBox="0 0 840 315"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Network flow graph step visualization: ${snap.stepTitle}`}
          >
            <defs>
              <marker id="algo06-lab-norm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
              </marker>
              <marker id="algo06-lab-act" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="algo06-lab-sat" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="algo06-lab-res" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="algo06-lab-prn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            <rect
              x="10"
              y="8"
              width="820"
              height="299"
              rx="9"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="24" y="29" fontSize="11.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {snap.stepTitle}
            </text>
            <text x="814" y="29" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {snap.opLabel}
            </text>

            {/* Edges */}
            {snap.edges.map((edge, idx) => {
              const src = snap.nodes.find((n) => n.id === edge.from);
              const dst = snap.nodes.find((n) => n.id === edge.to);
              if (!src || !dst) return null;

              const dx = dst.x - src.x;
              const dy = dst.y - src.y;
              const len = Math.max(Math.hypot(dx, dy), 1);
              const ux = dx / len;
              const uy = dy / len;

              // Trim endpoints outside 84x44 node boxes cleanly
              const startX = src.x + ux * 42;
              const startY = src.y + uy * 24;
              const endX = dst.x - ux * 46;
              const endY = dst.y - uy * 26;
              const midX = (startX + endX) / 2;
              const midY = (startY + endY) / 2;
              const pillX = midX + (edge.pillDx ?? 0);
              const pillY = midY + (edge.pillDy ?? -18);

              const stroke =
                edge.tone === 'saturated'
                  ? 'var(--ok)'
                  : edge.tone === 'active'
                  ? 'var(--accent)'
                  : edge.tone === 'residual'
                  ? 'var(--warn)'
                  : edge.tone === 'pruned'
                  ? 'var(--danger)'
                  : 'var(--border-strong)';
              const marker =
                edge.tone === 'saturated'
                  ? 'url(#algo06-lab-sat)'
                  : edge.tone === 'active'
                  ? 'url(#algo06-lab-act)'
                  : edge.tone === 'residual'
                  ? 'url(#algo06-lab-res)'
                  : edge.tone === 'pruned'
                  ? 'url(#algo06-lab-prn)'
                  : 'url(#algo06-lab-norm)';

              const labelText = edge.customLabel ?? `${edge.flow}/${edge.cap}`;
              const pillWidth = Math.max(54, labelText.length * 7 + 16);

              return (
                <g key={`edge-${idx}`} className="algo06-lab-anim">
                  <line
                    x1={startX}
                    y1={startY}
                    x2={endX}
                    y2={endY}
                    stroke={stroke}
                    strokeWidth={edge.tone && edge.tone !== 'normal' ? 2.2 : 1.6}
                    strokeDasharray={edge.tone === 'pruned' || edge.tone === 'residual' ? '5 3' : undefined}
                    markerEnd={marker}
                  />
                  <rect
                    x={pillX - pillWidth / 2}
                    y={pillY - 10}
                    width={pillWidth}
                    height="18"
                    rx="5"
                    fill="var(--bg-subtle)"
                    stroke={stroke}
                    strokeWidth="1.1"
                  />
                  <text
                    x={pillX}
                    y={pillY + 3}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={
                      edge.tone === 'saturated'
                        ? 'var(--ok)'
                        : edge.tone === 'active'
                        ? 'var(--accent)'
                        : edge.tone === 'residual'
                        ? 'var(--warn)'
                        : edge.tone === 'pruned'
                        ? 'var(--danger)'
                        : 'var(--text-secondary)'
                    }
                  >
                    {labelText}
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {snap.nodes.map((node) => {
              const fill =
                node.tone === 'source' || node.tone === 'cutS'
                  ? 'var(--accent-soft)'
                  : node.tone === 'sink' || node.tone === 'cutT'
                  ? 'var(--purple-soft)'
                  : node.tone === 'active'
                  ? 'var(--warn-soft)'
                  : 'var(--bg-subtle)';
              const stroke =
                node.tone === 'source' || node.tone === 'cutS'
                  ? 'var(--accent)'
                  : node.tone === 'sink' || node.tone === 'cutT'
                  ? 'var(--purple)'
                  : node.tone === 'active'
                  ? 'var(--warn)'
                  : 'var(--border-strong)';
              return (
                <g key={`node-${node.id}`} className="algo06-lab-anim">
                  <rect
                    x={node.x - 42}
                    y={node.y - 22}
                    width="84"
                    height="44"
                    rx="8"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="1.8"
                  />
                  <text
                    x={node.x}
                    y={node.y - 2}
                    textAnchor="middle"
                    fontSize="12.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 14}
                    textAnchor="middle"
                    fontSize="9.3"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}

            {/* Bottom Metrics Bar */}
            <rect
              x="24"
              y="256"
              width="792"
              height="40"
              rx="7"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
            <text x="40" y="280" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Flow |f| = {snap.totalFlow}   |   {snap.metricA}   |   {snap.metricB}
            </text>
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.bannerTone === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.bannerTone !== 'ok' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.bannerTone === 'warn' ? 'var(--warn)' : 'var(--danger)',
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
                          preset.options.find((o) => o.id === prediction)?.label ?? prediction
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
