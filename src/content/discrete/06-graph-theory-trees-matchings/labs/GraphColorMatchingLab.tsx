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

type PresetId = 'odd-cycle-2color' | 'k4-planar-kempe' | 'hall-augment' | 'hall-obstruction';
type PredictionChoice = 'chi-3' | 'chi-4' | 'perfect-match' | 'hall-fail';

type NodeTone = 'uncolored' | 'blue' | 'teal' | 'amber' | 'purple' | 'exposed' | 'matched' | 'witness' | 'dim';

interface GraphNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  side?: 'L' | 'R';
}

interface GraphEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
}

interface LabStepSnapshot {
  nodeTones: Record<string, NodeTone>;
  nodeTag: Record<string, string>;
  edgeStates: Record<string, 'normal' | 'matched' | 'augment' | 'conflict' | 'dim'>;
  hallSet?: string[];
  hallNeighbors?: string[];
  sidebarTitle: string;
  sidebarLines: Array<{ text: string; tone: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger' }>;
  summary: string;
}

interface GraphLabPreset {
  id: PresetId;
  mode: 'coloring' | 'matching';
  title: string;
  shortLabel: string;
  graphMeta: string;
  questionStem: string;
  options: Array<{ id: PredictionChoice; label: string }>;
  truth: PredictionChoice;
  nodes: GraphNode[];
  edges: GraphEdge[];
  steps: [LabStepSnapshot, LabStepSnapshot, LabStepSnapshot, LabStepSnapshot];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, GraphLabPreset> = {
  'odd-cycle-2color': {
    id: 'odd-cycle-2color',
    mode: 'coloring',
    title: '5-Cycle (C₅) Register Interference & Bipartite Test',
    shortLabel: '1. Odd Cycle C₅ (Coloring)',
    graphMeta: '|V| = 5 nodes, |E| = 5 edges, max degree Δ(G) = 2',
    questionStem:
      'Starting a Breadth-First Search (BFS) 2-coloring at v₁ = Blue and alternating colors around the 5-cycle C₅, what is the fewest colors needed (chromatic number χ(C₅))?',
    options: [
      { id: 'chi-3', label: 'χ(C₅) = 3 (Odd Cycle Breaks 2-Coloring)' },
      { id: 'chi-4', label: 'χ(C₅) = 4 (Needs 4 Registers)' },
      { id: 'perfect-match', label: 'χ(C₅) = 2 (Bipartite 2-Colorable)' },
    ],
    truth: 'chi-3',
    nodes: [
      { id: 'v1', label: 'v₁', x: 255, y: 58 },
      { id: 'v2', label: 'v₂', x: 390, y: 128 },
      { id: 'v3', label: 'v₃', x: 338, y: 234 },
      { id: 'v4', label: 'v₄', x: 172, y: 234 },
      { id: 'v5', label: 'v₅', x: 120, y: 128 },
    ],
    edges: [
      { id: 'e12', from: 'v1', to: 'v2' },
      { id: 'e23', from: 'v2', to: 'v3' },
      { id: 'e34', from: 'v3', to: 'v4' },
      { id: 'e45', from: 'v4', to: 'v5' },
      { id: 'e51', from: 'v5', to: 'v1' },
    ],
    steps: [
      {
        nodeTones: { v1: 'uncolored', v2: 'uncolored', v3: 'uncolored', v4: 'uncolored', v5: 'uncolored' },
        nodeTag: { v1: '?', v2: '?', v3: '?', v4: '?', v5: '?' },
        edgeStates: { e12: 'normal', e23: 'normal', e34: 'normal', e45: 'normal', e51: 'normal' },
        sidebarTitle: 'Step 0: Inspect Cycle Parity',
        sidebarLines: [
          { text: 'Graph: C₅ (cycle of length 5)', tone: 'neutral' },
          { text: 'Max degree Δ(G) = 2', tone: 'neutral' },
          { text: 'Goal: Assign proper colors', tone: 'accent' },
          { text: 'Neighbors cannot share a color', tone: 'accent' },
        ],
        summary:
          'Inspect the 5-cycle C₅ (every node has degree 2, so max degree Δ = 2). Predict whether 2 colors suffice or how many colors are forced when the odd loop closes.',
      },
      {
        nodeTones: { v1: 'blue', v2: 'teal', v3: 'blue', v4: 'teal', v5: 'uncolored' },
        nodeTag: { v1: 'C1', v2: 'C2', v3: 'C1', v4: 'C2', v5: '?' },
        edgeStates: { e12: 'normal', e23: 'normal', e34: 'normal', e45: 'normal', e51: 'normal' },
        sidebarTitle: 'BFS 2-Coloring Wavefront',
        sidebarLines: [
          { text: 'v₁ ← Color 1 (Blue)', tone: 'accent' },
          { text: 'v₂ ← Color 2 (Teal)', tone: 'ok' },
          { text: 'v₃ ← Color 1, v₄ ← Color 2', tone: 'accent' },
          { text: 'Next: inspect v₅ neighbors', tone: 'warn' },
        ],
        summary:
          'Alternating colors along v₁ → v₂ → v₃ → v₄ succeeds with just two colors {C1, C2}. Now vertex v₅ must be colored without conflicting with v₄ or v₁.',
      },
      {
        nodeTones: { v1: 'blue', v2: 'teal', v3: 'blue', v4: 'teal', v5: 'exposed' },
        nodeTag: { v1: 'C1', v2: 'C2', v3: 'C1', v4: 'C2', v5: '!' },
        edgeStates: { e12: 'dim', e23: 'dim', e34: 'dim', e45: 'conflict', e51: 'conflict' },
        sidebarTitle: 'Odd-Cycle Conflict at v₅',
        sidebarLines: [
          { text: 'Neighbors of v₅: {v₄, v₁}', tone: 'warn' },
          { text: 'v₄ uses C2 (Teal)', tone: 'danger' },
          { text: 'v₁ uses C1 (Blue)', tone: 'danger' },
          { text: '0 of 2 colors left for v₅!', tone: 'danger' },
        ],
        summary:
          'Conflict! Because 5 is odd, v₅ touches BOTH C1 (at v₁) and C2 (at v₄). No odd cycle can ever be properly 2-colored, so C₅ is not bipartite.',
      },
      {
        nodeTones: { v1: 'blue', v2: 'teal', v3: 'blue', v4: 'teal', v5: 'amber' },
        nodeTag: { v1: 'C1', v2: 'C2', v3: 'C1', v4: 'C2', v5: 'C3' },
        edgeStates: { e12: 'matched', e23: 'matched', e34: 'matched', e45: 'matched', e51: 'matched' },
        sidebarTitle: 'Verdict: χ(C₅) = 3',
        sidebarLines: [
          { text: 'Assign v₅ ← Color 3 (Amber)', tone: 'ok' },
          { text: 'All 5 edges properly colored', tone: 'ok' },
          { text: 'Brooks exception: odd cycle', tone: 'warn' },
          { text: 'χ(C₅) = Δ(G) + 1 = 3', tone: 'ok' },
        ],
        summary:
          'χ(C₅) = 3! Odd cycles and complete graphs Kₙ are the ONLY two connected exceptions to Brooks’ Theorem where χ(G) = Δ(G) + 1 instead of ≤ Δ(G).',
      },
    ],
    verdictDetail: 'χ(C₅) = 3 (Non-Bipartite Odd Cycle; Brooks’ Theorem exception max degree Δ + 1 = 3)',
  },

  'k4-planar-kempe': {
    id: 'k4-planar-kempe',
    mode: 'coloring',
    title: 'Planar K₄ Embedding & Tight 4-Color Bound',
    shortLabel: '2. Planar K₄ (4-Color Bound)',
    graphMeta: 'V = 4 nodes, E = 6 edges, F = 4 faces (V − E + F = 2)',
    questionStem:
      'This complete graph K₄ is drawn flat with zero crossing edges (planar). Predict the minimum number of colors needed (chromatic number χ(K₄)):',
    options: [
      { id: 'chi-3', label: 'χ(K₄) = 3 (Color Swap Frees a Color)' },
      { id: 'chi-4', label: 'χ(K₄) = 4 (Tight 4-Color Theorem Bound)' },
      { id: 'perfect-match', label: 'χ(K₄) = 2 (Euler Bound Allows 2)' },
    ],
    truth: 'chi-4',
    nodes: [
      { id: 'v1', label: 'v₁', x: 255, y: 56 },
      { id: 'v2', label: 'v₂', x: 392, y: 236 },
      { id: 'v3', label: 'v₃', x: 118, y: 236 },
      { id: 'v4', label: 'v₄', x: 255, y: 170 },
    ],
    edges: [
      { id: 'e12', from: 'v1', to: 'v2' },
      { id: 'e23', from: 'v2', to: 'v3' },
      { id: 'e31', from: 'v3', to: 'v1' },
      { id: 'e14', from: 'v1', to: 'v4' },
      { id: 'e24', from: 'v2', to: 'v4' },
      { id: 'e34', from: 'v3', to: 'v4' },
    ],
    steps: [
      {
        nodeTones: { v1: 'uncolored', v2: 'uncolored', v3: 'uncolored', v4: 'uncolored' },
        nodeTag: { v1: '?', v2: '?', v3: '?', v4: '?' },
        edgeStates: { e12: 'normal', e23: 'normal', e31: 'normal', e14: 'normal', e24: 'normal', e34: 'normal' },
        sidebarTitle: 'Step 0: Planar Embedding Check',
        sidebarLines: [
          { text: 'Vertices V = 4, Edges E = 6', tone: 'neutral' },
          { text: 'Faces F = 4 (3 inner + 1 outer)', tone: 'neutral' },
          { text: 'Euler check: 4 − 6 + 4 = 2', tone: 'ok' },
          { text: 'Every node touches all others', tone: 'accent' },
        ],
        summary:
          'K₄ is planar (0 crossings, V − E + F = 2) and sits right on Euler’s cap E = 6 ≤ 3V − 6 = 6. Predict the minimum number of colors needed to properly color K₄.',
      },
      {
        nodeTones: { v1: 'blue', v2: 'teal', v3: 'amber', v4: 'uncolored' },
        nodeTag: { v1: 'C1', v2: 'C2', v3: 'C3', v4: '?' },
        edgeStates: { e12: 'matched', e23: 'matched', e31: 'matched', e14: 'normal', e24: 'normal', e34: 'normal' },
        sidebarTitle: 'Outer Triangle K₃ Colored',
        sidebarLines: [
          { text: 'v₁ ← C1 (Blue)', tone: 'accent' },
          { text: 'v₂ ← C2 (Teal)', tone: 'ok' },
          { text: 'v₃ ← C3 (Amber)', tone: 'warn' },
          { text: 'Triangle forces 3 colors', tone: 'neutral' },
        ],
        summary:
          'The outer triangle (3-clique {v₁, v₂, v₃}) forces 3 distinct colors {C1, C2, C3}. Now only center vertex v₄ remains uncolored.',
      },
      {
        nodeTones: { v1: 'blue', v2: 'teal', v3: 'amber', v4: 'exposed' },
        nodeTag: { v1: 'C1', v2: 'C2', v3: 'C3', v4: '!' },
        edgeStates: { e12: 'dim', e23: 'dim', e31: 'dim', e14: 'conflict', e24: 'conflict', e34: 'conflict' },
        sidebarTitle: 'All 3 Colors Blocked at v₄',
        sidebarLines: [
          { text: 'v₄ touches C1, C2, and C3', tone: 'danger' },
          { text: 'Try Kempe C1↔C2 swap on v₁?', tone: 'warn' },
          { text: 'Edge v₁—v₂ swaps both colors', tone: 'warn' },
          { text: '{C1,C2,C3} still all hit v₄!', tone: 'danger' },
        ],
        summary:
          'Even swapping two colors along a Kempe chain cannot free a color for v₄ because v₁, v₂, and v₃ are all wired to each other—swapping any two colors leaves all three present around v₄.',
      },
      {
        nodeTones: { v1: 'blue', v2: 'teal', v3: 'amber', v4: 'purple' },
        nodeTag: { v1: 'C1', v2: 'C2', v3: 'C3', v4: 'C4' },
        edgeStates: { e12: 'matched', e23: 'matched', e31: 'matched', e14: 'matched', e24: 'matched', e34: 'matched' },
        sidebarTitle: 'Verdict: χ(K₄) = 4 (Tight)',
        sidebarLines: [
          { text: 'Assign v₄ ← Color 4 (Purple)', tone: 'ok' },
          { text: 'Max clique: χ(G) ≥ ω(G) = 4', tone: 'ok' },
          { text: '4-Color Theorem: χ(G) ≤ 4', tone: 'ok' },
          { text: 'Bound χ ≤ 4 is exact & tight!', tone: 'accent' },
        ],
        summary:
          'χ(K₄) = 4! Because K₄ is a 4-clique (max clique ω = 4) and is planar, it proves the 4-Color Theorem bound χ(G) ≤ 4 cannot be lowered to 3.',
      },
    ],
    verdictDetail: 'χ(K₄) = 4 — Clique lower bound ω(K₄) = 4 matches the 4-Color Theorem upper bound',
  },

  'hall-augment': {
    id: 'hall-augment',
    mode: 'matching',
    title: 'Bipartite Task Assignment: Greedy Stall → Augmenting Path',
    shortLabel: '3. Augmenting Path (Match = 3)',
    graphMeta: 'Bipartite graph: |L| = 3 workers, |R| = 3 tasks',
    questionStem:
      'Greedy matching M₀ paired u₁—w₁ and u₃—w₂, stranding worker u₂ (who only qualifies for w₁). Does a perfect matching of size 3 exist?',
    options: [
      { id: 'perfect-match', label: 'Yes: |M| = 3 via Augmenting Path' },
      { id: 'hall-fail', label: 'No: Hall Violation |N(S)| < |S|' },
      { id: 'chi-3', label: 'No: Greedy Matching Is Already Best' },
    ],
    truth: 'perfect-match',
    nodes: [
      { id: 'u1', label: 'u₁', sublabel: 'Worker 1', x: 140, y: 68, side: 'L' },
      { id: 'u2', label: 'u₂', sublabel: 'Worker 2', x: 140, y: 152, side: 'L' },
      { id: 'u3', label: 'u₃', sublabel: 'Worker 3', x: 140, y: 236, side: 'L' },
      { id: 'w1', label: 'w₁', sublabel: 'Task 1', x: 368, y: 68, side: 'R' },
      { id: 'w2', label: 'w₂', sublabel: 'Task 2', x: 368, y: 152, side: 'R' },
      { id: 'w3', label: 'w₃', sublabel: 'Task 3', x: 368, y: 236, side: 'R' },
    ],
    edges: [
      { id: 'u1w1', from: 'u1', to: 'w1' },
      { id: 'u1w2', from: 'u1', to: 'w2' },
      { id: 'u2w1', from: 'u2', to: 'w1' },
      { id: 'u3w2', from: 'u3', to: 'w2' },
      { id: 'u3w3', from: 'u3', to: 'w3' },
    ],
    steps: [
      {
        nodeTones: { u1: 'matched', u2: 'exposed', u3: 'matched', w1: 'matched', w2: 'matched', w3: 'exposed' },
        nodeTag: { u1: 'M₀', u2: 'FREE', u3: 'M₀', w1: 'M₀', w2: 'M₀', w3: 'FREE' },
        edgeStates: { u1w1: 'matched', u1w2: 'normal', u2w1: 'normal', u3w2: 'matched', u3w3: 'normal' },
        sidebarTitle: 'Step 0: Greedy M₀ (Size 2)',
        sidebarLines: [
          { text: 'M₀ = {(u₁,w₁), (u₃,w₂)}', tone: 'neutral' },
          { text: 'Unmatched: u₂ ∈ L, w₃ ∈ R', tone: 'warn' },
          { text: 'u₂ only links to busy task w₁', tone: 'warn' },
          { text: 'Can we re-assign to hit size 3?', tone: 'accent' },
        ],
        summary:
          'Greedy matching M₀ = {(u₁,w₁), (u₃,w₂)} leaves u₂ and w₃ unmatched (FREE). Notice u₂ only connects to w₁, which is already taken! Predict whether a size-3 matching exists.',
      },
      {
        nodeTones: { u1: 'witness', u2: 'witness', u3: 'matched', w1: 'witness', w2: 'witness', w3: 'exposed' },
        nodeTag: { u1: 'S', u2: 'S', u3: 'M₀', w1: 'N(S)', w2: 'N(S)', w3: 'FREE' },
        edgeStates: { u1w1: 'matched', u1w2: 'normal', u2w1: 'normal', u3w2: 'matched', u3w3: 'normal' },
        hallSet: ['u1', 'u2'],
        hallNeighbors: ['w1', 'w2'],
        sidebarTitle: 'Hall Check: Every S ⊆ L',
        sidebarLines: [
          { text: 'S={u₂}: N(S)={w₁} (1 ≥ 1 ok)', tone: 'ok' },
          { text: 'S={u₁,u₂}: N(S)={w₁,w₂} (2 ≥ 2)', tone: 'ok' },
          { text: 'S=L: N(L)={w₁,w₂,w₃} (3 ≥ 3)', tone: 'ok' },
          { text: 'Hall holds → perfect M exists!', tone: 'ok' },
        ],
        summary:
          'Every subset S of workers has at least |S| eligible tasks in its neighborhood N(S) (for example, S = {u₁, u₂} reaches {w₁, w₂}). By Hall’s Theorem, a perfect matching MUST exist!',
      },
      {
        nodeTones: { u1: 'blue', u2: 'amber', u3: 'blue', w1: 'blue', w2: 'blue', w3: 'amber' },
        nodeTag: { u1: 'P', u2: 'START', u3: 'P', w1: 'P', w2: 'P', w3: 'END' },
        edgeStates: { u1w1: 'augment', u1w2: 'augment', u2w1: 'augment', u3w2: 'augment', u3w3: 'augment' },
        sidebarTitle: 'Berge Augmenting Path P',
        sidebarLines: [
          { text: 'Start at unmatched u₂', tone: 'warn' },
          { text: 'u₂ —(free)— w₁ —(M₀)— u₁', tone: 'accent' },
          { text: 'u₁ —(free)— w₂ —(M₀)— u₃', tone: 'accent' },
          { text: 'u₃ —(free)— w₃ (unmatched!)', tone: 'ok' },
        ],
        summary:
          'Alternating BFS finds the 5-edge Berge augmenting path P: u₂ → w₁ → u₁ → w₂ → u₃ → w₃, alternating unused (free) and currently matched (M₀) edges between two unmatched endpoints.',
      },
      {
        nodeTones: { u1: 'matched', u2: 'matched', u3: 'matched', w1: 'matched', w2: 'matched', w3: 'matched' },
        nodeTag: { u1: '→ w₂', u2: '→ w₁', u3: '→ w₃', w1: '← u₂', w2: '← u₁', w3: '← u₃' },
        edgeStates: { u1w1: 'dim', u1w2: 'matched', u2w1: 'matched', u3w2: 'dim', u3w3: 'matched' },
        sidebarTitle: 'Verdict: M′ = M₀ ⊕ P (|M′| = 3)',
        sidebarLines: [
          { text: 'XOR flip edges along path P', tone: 'accent' },
          { text: 'Drop (u₁,w₁), (u₃,w₂)', tone: 'neutral' },
          { text: 'Add (u₂,w₁), (u₁,w₂), (u₃,w₃)', tone: 'ok' },
          { text: 'Perfect matching |M′| = 3!', tone: 'ok' },
        ],
        summary:
          'Taking the symmetric difference (XOR flip) M′ = M₀ ⊕ P drops 2 old edges and adds 3 new edges, yielding the perfect matching {(u₂,w₁), (u₁,w₂), (u₃,w₃)} of size 3.',
      },
    ],
    verdictDetail: 'Perfect Matching |M′| = 3 — Found via Berge augmenting path u₂–w₁–u₁–w₂–u₃–w₃',
  },

  'hall-obstruction': {
    id: 'hall-obstruction',
    mode: 'matching',
    title: 'Hall’s Bottleneck & König Min–Max Certificate',
    shortLabel: '4. Hall Failure & König Cut',
    graphMeta: 'Bipartite graph: |L| = 4 workers, |R| = 4 tasks',
    questionStem:
      'Workers {u₁, u₂, u₃} qualify ONLY for tasks {w₁, w₂}, while u₄ qualifies for {w₃, w₄}. Predict the max matching size ν(G) and its proof certificate:',
    options: [
      { id: 'perfect-match', label: 'Perfect Matching |M| = 4 Exists' },
      { id: 'hall-fail', label: 'Max |M| = 3: Hall Fail |N(S)| = 2 < |S| = 3' },
      { id: 'chi-4', label: 'Max |M| = 2: Only 2 Tasks Can Match' },
    ],
    truth: 'hall-fail',
    nodes: [
      { id: 'u1', label: 'u₁', x: 140, y: 54, side: 'L' },
      { id: 'u2', label: 'u₂', x: 140, y: 114, side: 'L' },
      { id: 'u3', label: 'u₃', x: 140, y: 174, side: 'L' },
      { id: 'u4', label: 'u₄', x: 140, y: 234, side: 'L' },
      { id: 'w1', label: 'w₁', x: 368, y: 54, side: 'R' },
      { id: 'w2', label: 'w₂', x: 368, y: 114, side: 'R' },
      { id: 'w3', label: 'w₃', x: 368, y: 174, side: 'R' },
      { id: 'w4', label: 'w₄', x: 368, y: 234, side: 'R' },
    ],
    edges: [
      { id: 'u1w1', from: 'u1', to: 'w1' },
      { id: 'u1w2', from: 'u1', to: 'w2' },
      { id: 'u2w1', from: 'u2', to: 'w1' },
      { id: 'u2w2', from: 'u2', to: 'w2' },
      { id: 'u3w1', from: 'u3', to: 'w1' },
      { id: 'u3w2', from: 'u3', to: 'w2' },
      { id: 'u4w3', from: 'u4', to: 'w3' },
      { id: 'u4w4', from: 'u4', to: 'w4' },
    ],
    steps: [
      {
        nodeTones: {
          u1: 'uncolored', u2: 'uncolored', u3: 'uncolored', u4: 'uncolored',
          w1: 'uncolored', w2: 'uncolored', w3: 'uncolored', w4: 'uncolored',
        },
        nodeTag: { u1: '?', u2: '?', u3: '?', u4: '?', w1: '?', w2: '?', w3: '?', w4: '?' },
        edgeStates: {
          u1w1: 'normal', u1w2: 'normal', u2w1: 'normal', u2w2: 'normal',
          u3w1: 'normal', u3w2: 'normal', u4w3: 'normal', u4w4: 'normal',
        },
        sidebarTitle: 'Step 0: Inspect Qualification Graph',
        sidebarLines: [
          { text: '|L| = 4 workers, |R| = 4 tasks', tone: 'neutral' },
          { text: 'L degrees all = 2 (R: 3,3,1,1!)', tone: 'warn' },
          { text: 'Not truly 2-regular on both', tone: 'accent' },
          { text: 'Can all 4 workers get a task?', tone: 'accent' },
        ],
        summary:
          'Every worker in L has degree 2, yet the right side R has uneven degrees (w₁, w₂ have deg 3; w₃, w₄ have deg 1). Two disconnected islands form—predict the maximum matching size ν(G).',
      },
      {
        nodeTones: {
          u1: 'matched', u2: 'matched', u3: 'exposed', u4: 'matched',
          w1: 'matched', w2: 'matched', w3: 'matched', w4: 'exposed',
        },
        nodeTag: { u1: 'M', u2: 'M', u3: 'FREE', u4: 'M', w1: 'M', w2: 'M', w3: 'M', w4: 'FREE' },
        edgeStates: {
          u1w1: 'matched', u1w2: 'normal', u2w1: 'normal', u2w2: 'matched',
          u3w1: 'normal', u3w2: 'normal', u4w3: 'matched', u4w4: 'normal',
        },
        sidebarTitle: 'Matching M of Size 3',
        sidebarLines: [
          { text: 'M = {(u₁,w₁),(u₂,w₂),(u₄,w₃)}', tone: 'ok' },
          { text: 'Unmatched: u₃ ∈ L and w₄ ∈ R', tone: 'warn' },
          { text: 'Run alternating BFS from u₃', tone: 'accent' },
          { text: 'to see if w₄ is reachable...', tone: 'accent' },
        ],
        summary:
          'We easily match 3 pairs: (u₁,w₁), (u₂,w₂), and (u₄,w₃), leaving u₃ and w₄ unmatched (FREE). Let us run alternating BFS from u₃ to test whether w₄ is reachable.',
      },
      {
        nodeTones: {
          u1: 'witness', u2: 'witness', u3: 'witness', u4: 'matched',
          w1: 'exposed', w2: 'exposed', w3: 'matched', w4: 'dim',
        },
        nodeTag: { u1: 'S', u2: 'S', u3: 'S', u4: 'M', w1: 'N(S)', w2: 'N(S)', w3: 'M', w4: 'NO PATH' },
        edgeStates: {
          u1w1: 'conflict', u1w2: 'conflict', u2w1: 'conflict', u2w2: 'conflict',
          u3w1: 'conflict', u3w2: 'conflict', u4w3: 'matched', u4w4: 'dim',
        },
        hallSet: ['u1', 'u2', 'u3'],
        hallNeighbors: ['w1', 'w2'],
        sidebarTitle: 'Hall Obstruction Witness S',
        sidebarLines: [
          { text: 'BFS from u₃ halts inside island:', tone: 'danger' },
          { text: 'S = {u₁, u₂, u₃} → |S| = 3', tone: 'danger' },
          { text: 'N(S) = {w₁, w₂} → |N(S)| = 2', tone: 'danger' },
          { text: 'Shortfall |S| − |N(S)| = 1', tone: 'warn' },
        ],
        summary:
          'Alternating BFS from u₃ visits only S = {u₁, u₂, u₃} and their eligible tasks N(S) = {w₁, w₂}, never reaching w₄! By the Pigeonhole Principle, 3 workers cannot fit into 2 tasks.',
      },
      {
        nodeTones: {
          u1: 'matched', u2: 'matched', u3: 'exposed', u4: 'purple',
          w1: 'purple', w2: 'purple', w3: 'matched', w4: 'exposed',
        },
        nodeTag: { u1: 'M', u2: 'M', u3: 'UNSAT', u4: 'COVER', w1: 'COVER', w2: 'COVER', w3: 'M', w4: 'FREE' },
        edgeStates: {
          u1w1: 'matched', u1w2: 'dim', u2w1: 'dim', u2w2: 'matched',
          u3w1: 'dim', u3w2: 'dim', u4w3: 'matched', u4w4: 'dim',
        },
        sidebarTitle: 'König Proof: ν(G) = τ(G) = 3',
        sidebarLines: [
          { text: 'Max matching size ν(G) = 3', tone: 'ok' },
          { text: 'Min cover C = {w₁, w₂, u₄}', tone: 'accent' },
          { text: 'Every edge hits C and |C| = 3', tone: 'ok' },
          { text: 'No size-4 matching can exist!', tone: 'ok' },
        ],
        summary:
          'Optimal at |M| = 3! The purple Minimum Vertex Cover C = {w₁, w₂, u₄} touches every single edge with |C| = 3 = |M|, certifying via König’s Theorem (ν(G) = τ(G)) that no size-4 matching exists.',
      },
    ],
    verdictDetail: 'Max Matching ν(G) = 3 — Certified by Hall Set |N(S)|=2 < |S|=3 and König Cover C={w₁,w₂,u₄}',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Explore / Check',
  '3. Conflict / Path',
  '4. Verdict & Proof',
] as const;

function nodeColors(tone: NodeTone): { fill: string; stroke: string; text: string } {
  switch (tone) {
    case 'blue':
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
    case 'teal':
    case 'matched':
      return { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)' };
    case 'amber':
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    case 'purple':
      return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' };
    case 'exposed':
    case 'witness':
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    case 'dim':
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border)', text: 'var(--text-muted)' };
    default:
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text)' };
  }
}

export function GraphColorMatchingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('odd-cycle-2color');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const snap = preset.steps[step] ?? preset.steps[0];
  const showVerdict = step === STEP_LABELS.length - 1;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.gcm-anim-target',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthOptionLabel =
    preset.options.find((o) => o.id === preset.truth)?.label ?? preset.truth;
  const predOptionLabel =
    preset.options.find((o) => o.id === prediction)?.label ?? '';

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'hall-fail'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  const nodeById = new Map(preset.nodes.map((n) => [n.id, n]));

  return (
    <CustomLab
      title="Interactive Graph Coloring & Bipartite Matching Lab (Predict → Observe → Explain)"
      badge="Coloring & Matching"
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
        {/* Preset Selector + Step Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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

        {/* Prediction Prompt directly ABOVE Predict: buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.78rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.4rem',
            borderColor: 'var(--accent-border)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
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
              <HelpCircle size={13} /> Predict:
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

        {/* Interactive Graph SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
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
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.73rem' }}>
              {preset.graphMeta}
            </span>
          </div>

          <svg
            viewBox="0 0 820 282"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive graph visualization for ${preset.title}`}
          >
            {/* Left Graph Stage Box */}
            <rect
              x="12"
              y="8"
              width="488"
              height="266"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            {/* Bipartite Partition Halos when in matching mode */}
            {preset.mode === 'matching' && (
              <g>
                <rect
                  x="104"
                  y="26"
                  width="72"
                  height="232"
                  rx="12"
                  fill="var(--bg-subtle)"
                  stroke="var(--border)"
                  strokeDasharray="4 3"
                />
                <text
                  x="140"
                  y="20"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  Workers L
                </text>
                <rect
                  x="332"
                  y="26"
                  width="72"
                  height="232"
                  rx="12"
                  fill="var(--bg-subtle)"
                  stroke="var(--border)"
                  strokeDasharray="4 3"
                />
                <text
                  x="368"
                  y="20"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  Tasks R
                </text>
              </g>
            )}

            {/* Hall Set Highlight Boxes if active */}
            {snap.hallSet && snap.hallSet.length > 0 && (() => {
              const sNodes = snap.hallSet.map((id) => nodeById.get(id)!).filter(Boolean);
              const nNodes = (snap.hallNeighbors ?? []).map((id) => nodeById.get(id)!).filter(Boolean);
              const minSy = Math.min(...sNodes.map((n) => n.y)) - 24;
              const maxSy = Math.max(...sNodes.map((n) => n.y)) + 24;
              const minNy = Math.min(...nNodes.map((n) => n.y)) - 24;
              const maxNy = Math.max(...nNodes.map((n) => n.y)) + 24;
              return (
                <g className="gcm-anim-target">
                  <rect
                    x="108"
                    y={minSy}
                    width="64"
                    height={maxSy - minSy}
                    rx="10"
                    fill="none"
                    stroke="var(--danger)"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                  />
                  <rect
                    x="336"
                    y={minNy}
                    width="64"
                    height={maxNy - minNy}
                    rx="10"
                    fill="none"
                    stroke="var(--warn)"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                  />
                </g>
              );
            })()}

            {/* Edges */}
            {preset.edges.map((edge) => {
              const src = nodeById.get(edge.from);
              const dst = nodeById.get(edge.to);
              if (!src || !dst) return null;
              const st = snap.edgeStates[edge.id] ?? 'normal';
              const stroke =
                st === 'matched'
                  ? 'var(--teal)'
                  : st === 'augment'
                  ? 'var(--accent)'
                  : st === 'conflict'
                  ? 'var(--danger)'
                  : 'var(--border-strong)';
              const strokeWidth = st === 'matched' || st === 'augment' || st === 'conflict' ? 3 : 1.7;
              const opacity = st === 'dim' ? 0.28 : 1;
              const dash = st === 'augment' ? '6 3' : undefined;
              return (
                <line
                  key={edge.id}
                  x1={src.x}
                  y1={src.y}
                  x2={dst.x}
                  y2={dst.y}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeDasharray={dash}
                  opacity={opacity}
                />
              );
            })}

            {/* Vertices */}
            {preset.nodes.map((node) => {
              const tone = snap.nodeTones[node.id] ?? 'uncolored';
              const c = nodeColors(tone);
              const tag = snap.nodeTag[node.id] ?? '';
              const r = preset.nodes.length > 6 ? 17 : 20;
              // Keep 64px pill badge clear of node circle, partition halos (104/404), and borders (12/500)
              const badgeOnLeft = node.side === 'L' || node.x < 180;
              const badgeX =
                node.side === 'L'
                  ? 60
                  : node.side === 'R'
                  ? 448
                  : badgeOnLeft
                  ? Math.max(52, node.x - r - 38)
                  : Math.min(456, node.x + r + 38);

              return (
                <g key={node.id} className="gcm-anim-target">
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={r}
                    fill={c.fill}
                    stroke={c.stroke}
                    strokeWidth="2.2"
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={c.text}
                  >
                    {node.label}
                  </text>

                  {tag && (
                    <g>
                      <rect
                        x={badgeX - 32}
                        y={node.y - 10}
                        width="64"
                        height="20"
                        rx="5"
                        fill="var(--bg-elevated)"
                        stroke={c.stroke}
                        strokeWidth="1.2"
                      />
                      <text
                        x={badgeX}
                        y={node.y + 3.5}
                        textAnchor="middle"
                        fontSize="9.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={c.text}
                      >
                        {tag}
                      </text>
                    </g>
                  )}

                  {node.sublabel && (
                    <text
                      x={badgeX}
                      y={node.y + 21}
                      textAnchor="middle"
                      fontSize="8.5"
                      fill="var(--text-muted)"
                    >
                      {node.sublabel}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Right Diagnostic Panel */}
            <rect
              x="512"
              y="8"
              width="296"
              height="266"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text
              x="528"
              y="32"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {snap.sidebarTitle}
            </text>
            <line x1="526" y1="42" x2="794" y2="42" stroke="var(--border)" strokeWidth="1" />

            {snap.sidebarLines.map((item, idx) => {
              const boxY = 54 + idx * 50;
              const boxFill =
                item.tone === 'ok'
                  ? 'var(--ok-soft)'
                  : item.tone === 'warn'
                  ? 'var(--warn-soft)'
                  : item.tone === 'danger'
                  ? 'var(--danger-soft)'
                  : item.tone === 'accent'
                  ? 'var(--accent-soft)'
                  : 'var(--bg-subtle)';
              const boxStroke =
                item.tone === 'ok'
                  ? 'var(--ok-border)'
                  : item.tone === 'warn'
                  ? 'var(--warn-border)'
                  : item.tone === 'danger'
                  ? 'var(--danger-border)'
                  : item.tone === 'accent'
                  ? 'var(--accent-border)'
                  : 'var(--border)';
              const txtColor =
                item.tone === 'ok'
                  ? 'var(--ok)'
                  : item.tone === 'warn'
                  ? 'var(--warn)'
                  : item.tone === 'danger'
                  ? 'var(--danger)'
                  : item.tone === 'accent'
                  ? 'var(--accent)'
                  : 'var(--text-secondary)';
              return (
                <g key={`diag-${idx}`} className="gcm-anim-target">
                  <rect
                    x="526"
                    y={boxY}
                    width="268"
                    height="40"
                    rx="7"
                    fill={boxFill}
                    stroke={boxStroke}
                    strokeWidth="1.3"
                  />
                  <text
                    x="538"
                    y={boxY + 24}
                    fontSize="10.2"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                    fill={txtColor}
                  >
                    {item.text}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth !== 'hall-fail' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth === 'hall-fail' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {snap.summary}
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
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? `Prediction matched ✓ (${truthOptionLabel})`
                      : `Your prediction ("${predOptionLabel}") differed`}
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
