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

type PresetId = 'simplify-3color' | 'briggs-optimistic' | 'coalesce-criterion' | 'remat-vs-spill';

interface PredictionOption {
  id: string;
  label: string;
}

type NodeTone = 'default' | 'accent' | 'ok' | 'warn' | 'purple' | 'danger';

interface GraphNodeState {
  id: string;
  label: string;
  sub: string;
  x: number; // within right panel (0..416)
  y: number; // within right panel (0..308)
  removed?: boolean;
  tone?: NodeTone;
}

interface GraphEdgeSpec {
  from: string;
  to: string;
  kind?: 'interfere' | 'move';
  pillLabel?: string;
}

interface StackEntry {
  text: string;
  detail: string;
  tone?: NodeTone;
}

interface RegAllocStep {
  phaseBadge: string;
  nodes: GraphNodeState[];
  stack: StackEntry[];
  summary: string;
  bannerTone?: 'normal' | 'ok' | 'warn';
}

interface RegAllocPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  kRegs: number;
  irSnippet: string[];
  edges: GraphEdgeSpec[];
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  steps: [RegAllocStep, RegAllocStep, RegAllocStep, RegAllocStep];
  verdict: string;
}

const PRESETS: Record<PresetId, RegAllocPreset> = {
  'simplify-3color': {
    id: 'simplify-3color',
    shortLabel: '1. Simplify → Select (K=3)',
    title: 'Chaitin–Briggs Simplify & Select',
    kRegs: 3,
    irSnippet: [
      'v0 = load [rdi]     ; lives while v2 active',
      'v1 = add v0, 1      ; overlaps v0 and v2',
      'v3 = mul v2, 3      ; overlaps v2 and v4',
      'v4 = sub v3, v2     ; deg(v2) = 4 >= K = 3',
    ],
    edges: [
      { from: 'v0', to: 'v1' },
      { from: 'v0', to: 'v2' },
      { from: 'v1', to: 'v2' },
      { from: 'v2', to: 'v3' },
      { from: 'v2', to: 'v4' },
      { from: 'v3', to: 'v4' },
    ],
    question: 'v2 has initial degree 4 >= K = 3. Does Chaitin–Briggs have to spill v2 to memory?',
    options: [
      { id: 'no-spill', label: 'No — simplify removes deg < 3 neighbors first, dropping v2 to deg 0' },
      { id: 'must-spill', label: 'Yes — any node with initial degree >= K must immediately spill to stack' },
      { id: 'need-k5', label: 'Yes — coloring 5 virtual registers always requires K = 5 registers' },
    ],
    correctOptionId: 'no-spill',
    steps: [
      {
        phaseBadge: 'Initial Graph · Predict before stepping',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'deg 2', x: 108, y: 86, tone: 'accent' },
          { id: 'v1', label: 'v1', sub: 'deg 2', x: 308, y: 86, tone: 'accent' },
          { id: 'v2', label: 'v2', sub: 'deg 4!', x: 208, y: 152, tone: 'warn' },
          { id: 'v3', label: 'v3', sub: 'deg 2', x: 108, y: 226, tone: 'accent' },
          { id: 'v4', label: 'v4', sub: 'deg 2', x: 308, y: 226, tone: 'accent' },
        ],
        stack: [],
        summary:
          'Predict first! v2 interferes with all 4 other nodes (deg 4 >= K = 3), while v0, v1, v3, v4 each have deg 2 < 3.',
      },
      {
        phaseBadge: 'Simplify: Peel v0, v1 (deg < 3)',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'stacked', x: 108, y: 86, removed: true },
          { id: 'v1', label: 'v1', sub: 'stacked', x: 308, y: 86, removed: true },
          { id: 'v2', label: 'v2', sub: 'deg 2 < 3', x: 208, y: 152, tone: 'ok' },
          { id: 'v3', label: 'v3', sub: 'deg 2', x: 108, y: 226, tone: 'accent' },
          { id: 'v4', label: 'v4', sub: 'deg 2', x: 308, y: 226, tone: 'accent' },
        ],
        stack: [
          { text: 'v1', detail: 'deg=2 < 3 → Simplify', tone: 'accent' },
          { text: 'v0', detail: 'deg=2 < 3 → Simplify', tone: 'accent' },
        ],
        summary:
          'Removing trivial nodes v0 and v1 deletes their edges to v2, lowering v2 from degree 4 down to degree 2 (< K).',
      },
      {
        phaseBadge: 'Simplify Complete: Empty Graph',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'stacked', x: 108, y: 86, removed: true },
          { id: 'v1', label: 'v1', sub: 'stacked', x: 308, y: 86, removed: true },
          { id: 'v2', label: 'v2', sub: 'stacked', x: 208, y: 152, removed: true },
          { id: 'v3', label: 'v3', sub: 'stacked', x: 108, y: 226, removed: true },
          { id: 'v4', label: 'v4', sub: 'stacked', x: 308, y: 226, removed: true },
        ],
        stack: [
          { text: 'v2 (top)', detail: 'deg=0 < 3 → Simplify', tone: 'ok' },
          { text: 'v4', detail: 'deg=1 < 3 → Simplify', tone: 'accent' },
          { text: 'v3', detail: 'deg=2 < 3 → Simplify', tone: 'accent' },
          { text: 'v1', detail: 'deg=2 < 3 → Simplify', tone: 'accent' },
          { text: 'v0 (base)', detail: 'deg=2 < 3 → Simplify', tone: 'accent' },
        ],
        summary:
          'Once v3 and v4 are peeled, v2 drops to degree 0 and enters the stack. No potential spill was ever needed!',
      },
      {
        phaseBadge: 'Select: Pop & Assign {R0, R1, R2}',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'R2', x: 108, y: 86, tone: 'purple' },
          { id: 'v1', label: 'v1', sub: 'R1', x: 308, y: 86, tone: 'ok' },
          { id: 'v2', label: 'v2', sub: 'R0', x: 208, y: 152, tone: 'accent' },
          { id: 'v3', label: 'v3', sub: 'R2', x: 108, y: 226, tone: 'purple' },
          { id: 'v4', label: 'v4', sub: 'R1', x: 308, y: 226, tone: 'ok' },
        ],
        stack: [
          { text: 'v2 → R0', detail: 'colored first (0 conflicts)', tone: 'accent' },
          { text: 'v4 → R1', detail: 'avoids v2(R0)', tone: 'ok' },
          { text: 'v3 → R2', detail: 'avoids v2(R0), v4(R1)', tone: 'purple' },
          { text: 'v1 → R1, v0 → R2', detail: 'all 5 vregs colored!', tone: 'ok' },
        ],
        summary:
          'Popping in reverse guarantees at most K - 1 = 2 colored neighbors at each step, so every virtual register gets a valid physical register.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Zero spills: peeling degree < 3 neighbors unravels v2 and 3-colors all 5 vregs.',
  },
  'briggs-optimistic': {
    id: 'briggs-optimistic',
    shortLabel: '2. Briggs Optimistic (K=2)',
    title: 'Briggs Optimistic Coloring on C4 (K=2)',
    kRegs: 2,
    irSnippet: [
      'C4 = 4-node cycle, K = 2 regs (R0, R1)',
      'every node has deg = 2 >= K (stuck!)',
      'Briggs pushes v0* as potential spill',
      'Select checks if neighbors share a color',
    ],
    edges: [
      { from: 'v0', to: 'v1' },
      { from: 'v0', to: 'v2' },
      { from: 'v1', to: 'v3' },
      { from: 'v2', to: 'v3' },
    ],
    question: 'Every node has deg = 2 = K. What happens when Briggs pushes v0 as a potential spill and runs Select?',
    options: [
      { id: 'select-succeeds', label: 'Select succeeds with 0 spills because v1 and v2 share one color' },
      { id: 'actual-spill', label: 'v0 must spill at Select because its initial degree equaled K = 2' },
      { id: 'chaitin-colors', label: 'Pessimistic Chaitin (1981) colors v0 immediately without spilling' },
    ],
    correctOptionId: 'select-succeeds',
    steps: [
      {
        phaseBadge: 'Stuck at Simplify · Predict before stepping',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'deg 2!', x: 208, y: 74, tone: 'warn' },
          { id: 'v1', label: 'v1', sub: 'deg 2!', x: 102, y: 156, tone: 'warn' },
          { id: 'v2', label: 'v2', sub: 'deg 2!', x: 314, y: 156, tone: 'warn' },
          { id: 'v3', label: 'v3', sub: 'deg 2!', x: 208, y: 238, tone: 'warn' },
        ],
        stack: [],
        summary:
          'Predict first! No node has degree < 2. Pessimistic Chaitin (1981) would immediately spill v0. Briggs marks v0 as a potential spill and pushes it onto the stack.',
      },
      {
        phaseBadge: 'Potential Spill: Push v0 Optimistically',
        nodes: [
          { id: 'v0', label: 'v0*', sub: 'pot. sp', x: 208, y: 74, removed: true },
          { id: 'v1', label: 'v1', sub: 'deg=1<2', x: 102, y: 156, tone: 'ok' },
          { id: 'v2', label: 'v2', sub: 'deg=1<2', x: 314, y: 156, tone: 'ok' },
          { id: 'v3', label: 'v3', sub: 'deg 2', x: 208, y: 238, tone: 'accent' },
        ],
        stack: [
          { text: 'v0* (potential)', detail: 'deg=2 >= K → optimistic push', tone: 'warn' },
        ],
        summary:
          'Once v0* leaves the active graph, its neighbors v1 and v2 drop to degree 1 < K = 2, unlocking Simplify!',
      },
      {
        phaseBadge: 'Cascade Simplify: v1, v2, v3',
        nodes: [
          { id: 'v0', label: 'v0*', sub: 'stacked', x: 208, y: 74, removed: true },
          { id: 'v1', label: 'v1', sub: 'stacked', x: 102, y: 156, removed: true },
          { id: 'v2', label: 'v2', sub: 'stacked', x: 314, y: 156, removed: true },
          { id: 'v3', label: 'v3', sub: 'stacked', x: 208, y: 238, removed: true },
        ],
        stack: [
          { text: 'v3 (top)', detail: 'deg=0 < 2 → Simplify', tone: 'accent' },
          { text: 'v2', detail: 'deg=1 < 2 → Simplify', tone: 'accent' },
          { text: 'v1', detail: 'deg=1 < 2 → Simplify', tone: 'accent' },
          { text: 'v0* (base)', detail: 'potential spill', tone: 'warn' },
        ],
        summary:
          'v1, v2, and v3 all simplify trivially. v0* sits at the bottom of the stack—meaning it will be colored LAST in Select.',
      },
      {
        phaseBadge: 'Optimistic Select: v1 & v2 Share R1!',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'R0 ✓', x: 208, y: 74, tone: 'accent' },
          { id: 'v1', label: 'v1', sub: 'R1', x: 102, y: 156, tone: 'ok' },
          { id: 'v2', label: 'v2', sub: 'R1', x: 314, y: 156, tone: 'ok' },
          { id: 'v3', label: 'v3', sub: 'R0', x: 208, y: 238, tone: 'accent' },
        ],
        stack: [
          { text: 'v3 → R0', detail: 'popped first', tone: 'accent' },
          { text: 'v2 → R1, v1 → R1', detail: 'both avoid v3(R0)', tone: 'ok' },
          { text: 'v0* → R0 ✓', detail: 'neighbors used {R1}, R0 free!', tone: 'ok' },
        ],
        summary:
          'Because v1 and v2 both received R1, v0 sees only 1 distinct neighbor color! Briggs rescues v0 without a single spill.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Optimistic coloring succeeds: C4 is bipartite (2-colorable) with 0 spills.',
  },
  'coalesce-criterion': {
    id: 'coalesce-criterion',
    shortLabel: '3. Conservative Coalescing',
    title: 'Briggs Conservative Coalescing (K=3)',
    kRegs: 3,
    irSnippet: [
      'v2 = mov v0           ; candidate MOVE edge',
      'N(v0) ∪ N(v2) = {v1, v3, v4}',
      'deg(v1)=3, deg(v3)=4, deg(v4)=3 (all >= K)',
      'unsafe merge -> K4 clique -> forced spill',
    ],
    edges: [
      { from: 'v0', to: 'v2', kind: 'move', pillLabel: 'MOVE' },
      { from: 'v0', to: 'v1' },
      { from: 'v0', to: 'v3' },
      { from: 'v2', to: 'v3' },
      { from: 'v2', to: 'v4' },
      { from: 'v1', to: 'v3' },
      { from: 'v3', to: 'v4' },
      { from: 'v1', to: 'v4' },
    ],
    question: 'v0 and v2 have a MOVE edge, and their combined neighbors {v1, v3, v4} all have deg >= 3. Should we coalesce v0 + v2?',
    options: [
      { id: 'reject-coalesce', label: 'No — conservative coalescing rejects it because merging creates a K4 clique spill' },
      { id: 'always-coalesce', label: 'Yes — coalescing every MOVE always reduces total register pressure' },
      { id: 'spill-v3', label: 'Yes — merge v0 + v2 first, then simplify v3 because deg(v3) < 3' },
    ],
    correctOptionId: 'reject-coalesce',
    steps: [
      {
        phaseBadge: 'Check MOVE (v0, v2) · Predict first',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'deg 2', x: 88, y: 84, tone: 'accent' },
          { id: 'v2', label: 'v2', sub: 'deg 2', x: 88, y: 228, tone: 'accent' },
          { id: 'v1', label: 'v1', sub: 'deg 3', x: 300, y: 78, tone: 'warn' },
          { id: 'v3', label: 'v3', sub: 'deg 4', x: 216, y: 156, tone: 'warn' },
          { id: 'v4', label: 'v4', sub: 'deg 3', x: 300, y: 234, tone: 'warn' },
        ],
        stack: [
          { text: 'Briggs Rule', detail: 'merged node < K=3 sig-deg neighbors', tone: 'warn' },
        ],
        summary:
          'Predict first! Merging v0 and v2 eliminates one mov instruction, but their combined neighbor set {v1, v3, v4} already has 3 nodes of degree >= 3.',
      },
      {
        phaseBadge: 'Reject Coalesce: 3 Sig-Deg Neighbors >= K',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'deg=2<3', x: 88, y: 84, tone: 'ok' },
          { id: 'v2', label: 'v2', sub: 'deg=2<3', x: 88, y: 228, tone: 'ok' },
          { id: 'v1', label: 'v1', sub: 'deg 3', x: 300, y: 78, tone: 'warn' },
          { id: 'v3', label: 'v3', sub: 'deg 4', x: 216, y: 156, tone: 'warn' },
          { id: 'v4', label: 'v4', sub: 'deg 3', x: 300, y: 234, tone: 'warn' },
        ],
        stack: [
          { text: 'Reject (v0, v2)', detail: '3 sig-deg >= K=3 (would form K4!)', tone: 'danger' },
          { text: 'Freeze MOVE', detail: 'keep v0, v2 separate so Simplify succeeds', tone: 'ok' },
        ],
        summary:
          'Briggs rejects coalescing (v0, v2) because merging them creates a K4 clique {v02, v1, v3, v4} that cannot be 3-colored. Freezing lets Simplify peel v0 and v2!',
      },
      {
        phaseBadge: 'Simplify Unblocked: Peel v0, v2, then K3',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'stacked', x: 88, y: 84, removed: true },
          { id: 'v2', label: 'v2', sub: 'stacked', x: 88, y: 228, removed: true },
          { id: 'v1', label: 'v1', sub: 'stacked', x: 300, y: 78, removed: true },
          { id: 'v3', label: 'v3', sub: 'stacked', x: 216, y: 156, removed: true },
          { id: 'v4', label: 'v4', sub: 'stacked', x: 300, y: 234, removed: true },
        ],
        stack: [
          { text: 'v4, v3, v1', detail: 'K3 drops <= deg 2 after peel', tone: 'accent' },
          { text: 'v2', detail: 'deg=2 < 3 → Simplify', tone: 'ok' },
          { text: 'v0 (base)', detail: 'deg=2 < 3 → Simplify', tone: 'ok' },
        ],
        summary:
          'Peeling v0 and v2 drops v1, v3, v4 to degree 2 < 3, so the entire remaining triangle simplifies without any spills.',
      },
      {
        phaseBadge: 'Select: 3-Colored with Zero Spills',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'R2', x: 88, y: 84, tone: 'purple' },
          { id: 'v2', label: 'v2', sub: 'R0', x: 88, y: 228, tone: 'accent' },
          { id: 'v1', label: 'v1', sub: 'R0', x: 300, y: 78, tone: 'accent' },
          { id: 'v3', label: 'v3', sub: 'R1', x: 216, y: 156, tone: 'ok' },
          { id: 'v4', label: 'v4', sub: 'R2', x: 300, y: 234, tone: 'purple' },
        ],
        stack: [
          { text: 'v1=R0, v3=R1, v4=R2', detail: 'triangle colored cleanly', tone: 'ok' },
          { text: 'v2 → R0', detail: 'avoids v3(R1), v4(R2)', tone: 'accent' },
          { text: 'v0 → R2', detail: 'avoids v1(R0), v3(R1); 1 cheap mov kept', tone: 'purple' },
        ],
        summary:
          'Keeping one cheap register-to-register mov (v2 <- v0) avoided a costly memory spill from an unsafe K4 merge.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Conservative coalescing rejected unsafe merge, preventing a K4 spill under K=3.',
  },
  'remat-vs-spill': {
    id: 'remat-vs-spill',
    shortLabel: '4. Spill vs. Rematerialize (K=2)',
    title: 'True Spill vs. Rematerialization (K=2)',
    kRegs: 2,
    irSnippet: [
      'v0 = mov 0x1000       ; remat cost = 1',
      'v1 = loop_acc(...)    ; hot loop, cost = 20',
      'v2 = loop_idx(...)    ; hot loop, cost = 20',
      'K3 clique vs K = 2 regs -> must evict v0',
    ],
    edges: [
      { from: 'v0', to: 'v1' },
      { from: 'v0', to: 'v2' },
      { from: 'v1', to: 'v2' },
    ],
    question: 'A K3 triangle cannot fit in K = 2 registers. How should the allocator handle v0 = mov 0x1000?',
    options: [
      { id: 'rematerialize', label: 'Rematerialize v0 at its use site, saving stack-spill store/load traffic' },
      { id: 'spill-v1', label: 'Spill hot loop accumulator v1 to stack and keep constant v0 in R0' },
      { id: 'coalesce-k3', label: 'Coalesce v0 and v1 to shrink the K3 triangle into a 1-node graph' },
    ],
    correctOptionId: 'rematerialize',
    steps: [
      {
        phaseBadge: 'K3 > K=2 Conflict · Predict first',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'cost=1', x: 208, y: 76, tone: 'warn' },
          { id: 'v1', label: 'v1', sub: 'cost=20', x: 108, y: 226, tone: 'accent' },
          { id: 'v2', label: 'v2', sub: 'cost=20', x: 308, y: 226, tone: 'accent' },
        ],
        stack: [
          { text: 'cost / degree', detail: 'v0: 0.5 vs. v1,v2: 10', tone: 'warn' },
        ],
        summary:
          'Predict first! A K3 clique has chromatic number 3 > K = 2, so one node must be evicted. v0 has the lowest cost/degree ratio (0.5).',
      },
      {
        phaseBadge: 'Push v0* as Spill/Remat Victim',
        nodes: [
          { id: 'v0', label: 'v0*', sub: 'victim', x: 208, y: 76, removed: true },
          { id: 'v1', label: 'v1', sub: 'deg=1<2', x: 108, y: 226, tone: 'ok' },
          { id: 'v2', label: 'v2', sub: 'deg=1<2', x: 308, y: 226, tone: 'ok' },
        ],
        stack: [
          { text: 'v2 (top)', detail: 'deg=0 < 2 → Simplify', tone: 'accent' },
          { text: 'v1', detail: 'deg=1 < 2 → Simplify', tone: 'accent' },
          { text: 'v0* (base)', detail: 'eviction candidate (remat=true)', tone: 'warn' },
        ],
        summary:
          'Pushing v0* leaves {v1, v2} with degree 1 < 2, so both hot loop values simplify and stay pinned in registers.',
      },
      {
        phaseBadge: 'Select: v0* Has No Free Color',
        nodes: [
          { id: 'v0', label: 'v0*', sub: '0 FREE', x: 208, y: 76, tone: 'danger' },
          { id: 'v1', label: 'v1', sub: 'R1', x: 108, y: 226, tone: 'ok' },
          { id: 'v2', label: 'v2', sub: 'R0', x: 308, y: 226, tone: 'accent' },
        ],
        stack: [
          { text: 'v2 → R0', detail: 'colored', tone: 'accent' },
          { text: 'v1 → R1', detail: 'colored', tone: 'ok' },
          { text: 'v0* → CONFLICT', detail: 'neighbors use {R0, R1}; 0 colors left', tone: 'danger' },
        ],
        summary:
          'At Select, v0* sees both R0 and R1 occupied by v2 and v1. A naive allocator inserts stack store/reload instructions.',
        bannerTone: 'warn',
      },
      {
        phaseBadge: 'Rematerialize v0 Instead of Stack Spill',
        nodes: [
          { id: 'v0', label: 'v0', sub: 'REMAT', x: 208, y: 76, tone: 'purple' },
          { id: 'v1', label: 'v1', sub: 'R1', x: 108, y: 226, tone: 'ok' },
          { id: 'v2', label: 'v2', sub: 'R0', x: 308, y: 226, tone: 'accent' },
        ],
        stack: [
          { text: 'v2 → R0, v1 → R1', detail: 'hot loop values stay in registers', tone: 'ok' },
          { text: 'v0 → Remat', detail: 're-emit mov 0x1000 (0 stack loads)', tone: 'purple' },
        ],
        summary:
          'Because v0 is a pure, side-effect-free constant (mov 0x1000 / lea), rematerialization recomputes it in 1 cycle with zero stack-frame memory traffic.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Rematerialization avoids stack store/load traffic while keeping v1 and v2 in registers.',
  },
};

const STEP_LABELS = ['0. Predict', '1. Analyze / Push', '2. Simplify / Check', '3. Select & Verdict'] as const;

export function GraphColorRegAllocLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('simplify-3color');
  const [step, setStep] = useState<number>(0); // Initialize cleanly at Step 0 for POE
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const current = preset.steps[step] ?? preset.steps[0];
  const isFinal = step === STEP_LABELS.length - 1;
  const predictionMatched = prediction !== null && prediction === preset.correctOptionId;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.regalloc-lab-anim',
        { opacity: 0.48, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const tonePalette = (tone?: NodeTone) => {
    if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
    if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
    if (tone === 'purple') return { fill: 'var(--purple-soft)', stroke: 'var(--purple)' };
    if (tone === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
    if (tone === 'accent') return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
    return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)' };
  };

  return (
    <CustomLab
      title="Interactive Register Allocation Lab: Chaitin–Briggs Coloring, Coalescing & Rematerialization"
      badge="POE Simulator"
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
        {/* Presets */}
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

        {/* POE Prediction Prompt */}
        <div className="panel-box" style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem', fontSize: '0.82rem' }}>
            <HelpCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <strong>Predict before stepping:</strong>
            <span>{preset.question}</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {preset.options.map((opt) => {
              const selected = prediction === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${selected ? 'active' : ''}`}
                  onClick={() => setPrediction(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main SVG Workspace */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.35rem', fontSize: '0.76rem' }}>
            <strong className="mono">{preset.title}</strong>
            <span className="mono" style={{ color: 'var(--accent)' }}>
              {current.phaseBadge}
            </span>
          </div>

          <svg
            viewBox="0 0 840 356"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive register allocation interference graph trace for ${preset.title}`}
          >
            {/* Left Panel: IR Context + Simplify/Select Stack */}
            <rect
              x={16}
              y={14}
              width={376}
              height={328}
              rx={10}
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={32} y={36} fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
              VIRTUAL REGISTERS &amp; SIMPLIFY / SELECT STACK
            </text>

            {/* Compact IR Listing */}
            <rect
              x={28}
              y={46}
              width={352}
              height={76}
              rx={7}
              fill="var(--bg-elevated)"
              stroke="var(--border)"
            />
            {preset.irSnippet.map((line, i) => (
              <text
                key={`${line}-${i}`}
                x={38}
                y={64 + i * 16}
                fontSize="10"
                fontFamily="var(--font-mono)"
                fill="var(--text-secondary)"
              >
                {line}
              </text>
            ))}

            <text x={32} y={141} fontSize="10" fontWeight="700" fill="var(--text-muted)">
              COLORING STACK (LIFO)
            </text>

            {current.stack.length === 0 ? (
              <g className="regalloc-lab-anim">
                <rect
                  x={28}
                  y={152}
                  width={352}
                  height={44}
                  rx={7}
                  fill="var(--bg-elevated)"
                  stroke="var(--border)"
                  strokeDasharray="4 4"
                />
                <text
                  x={204}
                  y={178}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  Stack empty — lock your prediction, then click Next
                </text>
              </g>
            ) : (
              current.stack.map((entry, idx) => {
                const ey = 148 + idx * 29;
                const p = tonePalette(entry.tone);
                return (
                  <g key={`${entry.text}-${idx}`} className="regalloc-lab-anim">
                    <rect
                      x={28}
                      y={ey}
                      width={352}
                      height={25}
                      rx={6}
                      fill={p.fill}
                      stroke={p.stroke}
                      strokeWidth="1.4"
                    />
                    <text
                      x={38}
                      y={ey + 16}
                      fontSize="10.2"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {entry.text}
                    </text>
                    <text
                      x={370}
                      y={ey + 16}
                      textAnchor="end"
                      fontSize="9.6"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-secondary)"
                    >
                      {entry.detail}
                    </text>
                  </g>
                );
              })
            )}

            {/* Register Legend Footer */}
            <rect
              x={28}
              y={300}
              width={352}
              height={30}
              rx={6}
              fill="var(--bg-elevated)"
              stroke="var(--border)"
            />
            <text
              x={204}
              y={319}
              textAnchor="middle"
              fontSize="9.6"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {preset.kRegs === 3
                ? 'Colors: R0 (Blue) · R1 (Green) · R2 (Purple)'
                : 'Colors: R0 (Blue) · R1 (Green) · K = 2'}
            </text>

            {/* Right Panel: Interference Graph */}
            <g transform="translate(408, 14)">
              <rect
                x={0}
                y={0}
                width={416}
                height={328}
                rx={10}
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.5"
              />
              <text x={16} y={24} fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
                INTERFERENCE GRAPH G(V, E) · K = {preset.kRegs}
              </text>

              {/* Edges */}
              {preset.edges.map((edge, idx) => {
                const src = current.nodes.find((n) => n.id === edge.from);
                const dst = current.nodes.find((n) => n.id === edge.to);
                if (!src || !dst) return null;
                const dimmed = Boolean(src.removed || dst.removed);
                const isMove = edge.kind === 'move';
                const midX = (src.x + dst.x) / 2;
                const midY = (src.y + dst.y) / 2;
                return (
                  <g key={`${edge.from}-${edge.to}-${idx}`} opacity={dimmed ? 0.2 : 1}>
                    <line
                      x1={src.x}
                      y1={src.y}
                      x2={dst.x}
                      y2={dst.y}
                      stroke={isMove ? 'var(--accent)' : 'var(--border-strong)'}
                      strokeWidth={isMove ? 2 : 1.8}
                      strokeDasharray={isMove ? '5 4' : undefined}
                    />
                    {edge.pillLabel && (
                      <g>
                        <rect
                          x={midX - 26}
                          y={midY - 9}
                          width={52}
                          height={18}
                          rx={9}
                          fill="var(--accent-soft)"
                          stroke="var(--accent)"
                          strokeWidth="1.2"
                        />
                        <text
                          x={midX}
                          y={midY + 3.5}
                          textAnchor="middle"
                          fontSize="9.2"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="var(--accent)"
                        >
                          {edge.pillLabel}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {current.nodes.map((node) => {
                const p = tonePalette(node.tone);
                return (
                  <g
                    key={node.id}
                    className="regalloc-lab-anim"
                    opacity={node.removed ? 0.3 : 1}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={30}
                      fill={node.removed ? 'var(--bg-subtle)' : p.fill}
                      stroke={node.removed ? 'var(--border-strong)' : p.stroke}
                      strokeWidth={node.removed ? 1.3 : 2}
                      strokeDasharray={node.removed ? '4 3' : undefined}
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
                      y={node.y + 13}
                      textAnchor="middle"
                      fontSize="9.2"
                      fontWeight="600"
                      fontFamily="var(--font-mono)"
                      fill={node.removed ? 'var(--text-muted)' : p.stroke}
                    >
                      {node.sub}
                    </text>
                  </g>
                );
              })}

              <text
                x={208}
                y={312}
                textAnchor="middle"
                fontSize="9.4"
                fontFamily="var(--font-mono)"
                fill="var(--text-muted)"
              >
                Solid = interfere · Dashed = MOVE · Faded = stacked
              </text>
            </g>
          </svg>
        </div>

        {/* Observation & Verdict Banner */}
        <div
          className={`lab-banner ${
            current.bannerTone === 'ok'
              ? 'lab-banner--ok'
              : current.bannerTone === 'warn'
              ? 'lab-banner--warn'
              : ''
          }`}
          style={{ fontSize: '0.83rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {current.bannerTone === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {current.bannerTone === 'warn' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {current.summary}
              </div>
            </div>

            {isFinal && (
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
                  <strong>Outcome:</strong> {preset.verdict}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : 'Prediction differed — inspect stack & interference edges above'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Self-contained Glossary Legend */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem 1.1rem',
            padding: '0.45rem 0.75rem',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
          }}
        >
          <span><strong>vreg</strong> (<code>v0, v1…</code>): virtual register</span>
          <span><strong>K</strong>: available physical regs</span>
          <span><strong>deg</strong>: live interference neighbors</span>
          <span><strong>LIFO</strong>: last-in, first-out stack</span>
          <span><strong>MOVE</strong>: copy edge (<code>a = mov b</code>)</span>
          <span><strong>K3 / K4</strong>: clique (all mutually interfere)</span>
          <span><strong>C4</strong>: 4-node cycle (bipartite, 2-colorable)</span>
          <span><strong>REMAT</strong>: recompute constant (no stack spill)</span>
        </div>
      </div>
    </CustomLab>
  );
}
