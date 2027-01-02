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

type PresetId = 'df-diamond' | 'df-loop' | 'sccp-prune' | 'sccp-backedge';
type NodeTone = 'neutral' | 'accent' | 'ok' | 'warn' | 'danger' | 'purple';

interface PredictionOption {
  id: string;
  label: string;
}

interface CfgBlockVis {
  id: string;
  cx: number;
  cy: number;
  code: string;
  tone: NodeTone;
  badge?: string;
}

interface CfgEdgeVis {
  from: string;
  to: string;
  label?: string;
  curved?: 'top' | 'bottom';
  state: 'active' | 'pending' | 'dead' | 'phi-source';
}

interface LatticeRow {
  key: string;
  value: string;
  tone?: NodeTone;
}

interface StepSnapshot {
  ruleBadge: string;
  blocks: CfgBlockVis[];
  edges: CfgEdgeVis[];
  rightTitle: string;
  rows: LatticeRow[];
  irLines: string[];
  summary: string;
  bannerTone?: 'normal' | 'ok' | 'warn';
}

interface SsaPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  specLine: string;
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  steps: [StepSnapshot, StepSnapshot, StepSnapshot, StepSnapshot];
  verdict: string;
}

const NODE_COORDS: Record<string, { cx: number; cy: number }> = {
  B0: { cx: 220, cy: 62 },
  B1: { cx: 104, cy: 172 },
  B2: { cx: 336, cy: 172 },
  B3: { cx: 220, cy: 278 },
};

const PRESETS: Record<PresetId, SsaPreset> = {
  'df-diamond': {
    id: 'df-diamond',
    shortLabel: '1. DF + Minimal φ (Diamond)',
    title: 'Dominance Frontier & Minimal φ-Insertion',
    specLine: 'Cooper–Harvey–Kennedy idom + DF walk',
    question:
      'Variable x is assigned in B0 and B1 (not B2). Where must a minimal Static Single Assignment (SSA) φ-node be placed?',
    options: [
      { id: 'b3-only', label: 'Only in B3 (B3 ∈ DF(B1) join point)' },
      { id: 'b2-and-b3', label: 'In both B2 and B3 to balance both arms' },
      { id: 'b0-entry', label: 'In B0 entry before the conditional branch' },
    ],
    correctOptionId: 'b3-only',
    steps: [
      {
        ruleBadge: 'Step 0 · Raw CFG before SSA — predict φ placement',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'x = 1; br c', tone: 'accent' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'x = 2; jmp B3', tone: 'warn' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'y = 5; jmp B3', tone: 'neutral' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'ret x', tone: 'neutral' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'T', state: 'pending' },
          { from: 'B0', to: 'B2', label: 'F', state: 'pending' },
          { from: 'B1', to: 'B3', state: 'pending' },
          { from: 'B2', to: 'B3', state: 'pending' },
        ],
        rightTitle: 'DOMINATOR TREE & DF SETS (INITIAL)',
        rows: [
          { key: 'Defs(x)', value: '{ B0, B1 } (B2 leaves x untouched)' },
          { key: 'idom(B1..B3)', value: 'pending computation' },
          { key: 'DF(B1)', value: 'pending' },
          { key: 'φ Worklist', value: 'predict target block first' },
        ],
        irLines: [
          'B0: x = 1; br c, B1, B2',
          'B1: x = 2; jmp B3',
          'B2: y = 5; jmp B3',
          'B3: ret x   // which x reaches here?',
        ],
        summary:
          'Predict first! B0 and B1 assign x, while B2 only defines y. Which block sits on the Dominance Frontier DF(B1) and needs a φ-node?',
      },
      {
        ruleBadge: 'Step 1 · Compute Immediate Dominators (idom)',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'x = 1; br c', tone: 'ok', badge: 'root' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'x = 2; jmp B3', tone: 'accent', badge: 'idom:B0' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'y = 5; jmp B3', tone: 'accent', badge: 'idom:B0' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'ret x', tone: 'purple', badge: 'idom:B0' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'dom', state: 'active' },
          { from: 'B0', to: 'B2', label: 'dom', state: 'active' },
          { from: 'B1', to: 'B3', state: 'pending' },
          { from: 'B2', to: 'B3', state: 'pending' },
        ],
        rightTitle: 'IMMEDIATE DOMINATORS (idom)',
        rows: [
          { key: 'idom(B1)', value: 'B0 (only predecessor)', tone: 'ok' },
          { key: 'idom(B2)', value: 'B0 (only predecessor)', tone: 'ok' },
          { key: 'idom(B3)', value: 'intersect(B1, B2) = B0', tone: 'purple' },
          { key: 'Key Insight', value: 'Neither B1 nor B2 dominates B3!' },
        ],
        irLines: [
          'DomTree: B0 -> { B1, B2, B3 } (flat depth-1)',
          'Because B3 is reachable via B0->B1->B3 and',
          'B0->B2->B3, neither B1 nor B2 dominates B3.',
        ],
        summary:
          'Cooper–Harvey–Kennedy intersects predecessors (B1, B2) in Reverse Postorder and finds idom(B3) = B0. B1 dominates B1, not B3.',
      },
      {
        ruleBadge: 'Step 2 · Runner Walk Computes DF(B1) = {B3}',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'x = 1; br c', tone: 'ok' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'x = 2; jmp B3', tone: 'warn', badge: 'def x' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'y = 5; jmp B3', tone: 'neutral' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'x = φ(B1,B2)', tone: 'ok', badge: 'DF(B1)' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'T', state: 'active' },
          { from: 'B0', to: 'B2', label: 'F', state: 'active' },
          { from: 'B1', to: 'B3', label: 'DF!', state: 'phi-source' },
          { from: 'B2', to: 'B3', label: 'DF!', state: 'phi-source' },
        ],
        rightTitle: 'DOMINANCE FRONTIER WALK AT B3',
        rows: [
          { key: 'Join B3 preds', value: '{ B1, B2 } (|preds| >= 2)', tone: 'accent' },
          { key: 'Runner B1', value: 'B1 != idom(B3) -> DF(B1) ∪= {B3}', tone: 'ok' },
          { key: 'Runner B2', value: 'B2 != idom(B3) -> DF(B2) ∪= {B3}', tone: 'neutral' },
          { key: 'Minimal φ', value: 'Defs(x)={B0,B1} -> φ ONLY in B3', tone: 'ok' },
        ],
        irLines: [
          'for p in preds(B3): runner = p',
          '  while runner != idom(B3):  // stops at B0',
          '    DF[runner].insert(B3); runner = idom[runner]',
          '=> Iterated DF({B0, B1}) = { B3 }!',
        ],
        summary:
          'At join B3, the runner starts at B1, adds B3 to DF(B1), and immediately hits idom(B3) = B0. Thus B3 gets a single φ-node; B2 gets none.',
      },
      {
        ruleBadge: 'Step 3 · Dominator-Tree SSA Variable Renaming',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'x0 = 1; br c', tone: 'ok' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'x1 = 2; jmp B3', tone: 'ok' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'y0 = 5; jmp B3', tone: 'ok' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'x2=φ(x1,x0)', tone: 'ok', badge: 'SSA!' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'x0', state: 'active' },
          { from: 'B0', to: 'B2', label: 'x0', state: 'active' },
          { from: 'B1', to: 'B3', label: 'x1', state: 'phi-source' },
          { from: 'B2', to: 'B3', label: 'x0', state: 'phi-source' },
        ],
        rightTitle: 'FINAL MINIMAL SSA FORM',
        rows: [
          { key: 'B0', value: 'x0 = 1 (stack top = x0)', tone: 'ok' },
          { key: 'B1', value: 'x1 = 2 (pushes x1, pops on exit)', tone: 'ok' },
          { key: 'B2', value: 'inherits x0 from idom B0', tone: 'ok' },
          { key: 'B3', value: 'x2 = φ(B1: x1, B2: x0); ret x2', tone: 'ok' },
        ],
        irLines: [
          'B0: x0 = 1; br c, B1, B2',
          'B1: x1 = 2; jmp B3',
          'B2: y0 = 5; jmp B3',
          'B3: x2 = φ(B1: x1, B2: x0); ret x2',
        ],
        summary:
          'DFS renaming down the Dominator Tree wires B1->B3 to x1 and B2->B3 to x0. Every value now has exactly one static definition.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'DF(B1) = {B3}; minimal SSA inserts x2 = φ(B1: x1, B2: x0) solely in B3.',
  },

  'df-loop': {
    id: 'df-loop',
    shortLabel: '2. Loop Header DF (Backedge φ)',
    title: 'Loop Dominance Frontier & Self-Dominated Headers',
    specLine: 'B0 -> B1 (header) -> B2 (body) -> B1; B1 -> B3 (exit)',
    question:
      'Loop header B1 strictly dominates body B2. Why is B1 STILL in DF(B2) and assigned a φ-node for induction variable i?',
    options: [
      { id: 'strict-dom-fail', label: 'B1 dominates B2, NOT strictly itself — B2→B1 exits B2 dom-region' },
      { id: 'b2-doms-b1', label: 'The backedge makes B2 dominate B1 on the second iteration' },
      { id: 'b3-pushes-up', label: 'Exit block B3 forces a reverse φ-node upward into header B1' },
    ],
    correctOptionId: 'strict-dom-fail',
    steps: [
      {
        ruleBadge: 'Step 0 · Loop CFG — predict why header B1 needs a φ',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'i = 0; jmp B1', tone: 'accent' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'if i < N', tone: 'purple' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'i = i + 1', tone: 'warn' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'ret i', tone: 'neutral' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'init', state: 'pending' },
          { from: 'B1', to: 'B2', label: 'loop', curved: 'top', state: 'pending' },
          { from: 'B2', to: 'B1', label: 'back', curved: 'bottom', state: 'pending' },
          { from: 'B1', to: 'B3', label: 'exit', state: 'pending' },
        ],
        rightTitle: 'LOOP CFG & VARIABLE DEFINITIONS',
        rows: [
          { key: 'Defs(i)', value: '{ B0 (init), B2 (increment) }' },
          { key: 'preds(B1)', value: '{ B0, B2 } (join point at header)' },
          { key: 'idom(B1)', value: 'pending' },
          { key: 'Question', value: 'Does B1 belong to DF(B2)?' },
        ],
        irLines: [
          'B0: i = 0; jmp B1',
          'B1: br (i < N), B2, B3   // loop header',
          'B2: i = i + 1; jmp B1    // backedge to B1',
          'B3: ret i',
        ],
        summary:
          'Predict first! B1 is the loop header with predecessors {B0, B2}. Why does B2 put B1 into DF(B2) even though B1 dominates B2?',
      },
      {
        ruleBadge: 'Step 1 · Dominator Tree: B0 -> B1 -> {B2, B3}',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'i = 0; jmp B1', tone: 'ok', badge: 'root' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'if i < N', tone: 'ok', badge: 'idom:B0' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'i = i + 1', tone: 'accent', badge: 'idom:B1' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'ret i', tone: 'accent', badge: 'idom:B1' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'dom', state: 'active' },
          { from: 'B1', to: 'B2', label: 'dom', curved: 'top', state: 'active' },
          { from: 'B2', to: 'B1', label: 'back', curved: 'bottom', state: 'pending' },
          { from: 'B1', to: 'B3', label: 'dom', state: 'active' },
        ],
        rightTitle: 'DOMINATOR TREE RELATIONSHIPS',
        rows: [
          { key: 'idom(B1)', value: 'B0 (all paths enter B1 via B0)', tone: 'ok' },
          { key: 'idom(B2)', value: 'B1 (B1 strictly dominates B2)', tone: 'ok' },
          { key: 'idom(B3)', value: 'B1 (B1 strictly dominates B3)', tone: 'ok' },
          { key: 'Strict Dom?', value: 'Does B2 strictly dominate B1? NO!' },
        ],
        irLines: [
          'DF(X) rule: Y ∈ DF(X) iff X dominates a',
          'predecessor of Y, and X !sdom Y.',
          'For X=B2, Y=B1: B2 dom B2 (pred of B1),',
          'and B2 does NOT strictly dominate B1!',
        ],
        summary:
          'Every node dominates itself, so B2 dominates pred(B1)=B2, while B2 does NOT strictly dominate B1. Thus B1 ∈ DF(B2) immediately!',
      },
      {
        ruleBadge: 'Step 2 · Runner at B1 Walks Backedge B2 -> B1',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'i = 0; jmp B1', tone: 'ok' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'i = φ(B0,B2)', tone: 'ok', badge: 'DF(B2)' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'i = i + 1', tone: 'warn', badge: 'def i' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'ret i', tone: 'neutral' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'DF!', state: 'phi-source' },
          { from: 'B1', to: 'B2', label: 'loop', curved: 'top', state: 'active' },
          { from: 'B2', to: 'B1', label: 'DF!', curved: 'bottom', state: 'phi-source' },
          { from: 'B1', to: 'B3', label: 'exit', state: 'active' },
        ],
        rightTitle: 'RUNNER TRACE AT HEADER B1',
        rows: [
          { key: 'pred = B0', value: 'B0 == idom(B1) -> loop stops', tone: 'neutral' },
          { key: 'pred = B2', value: 'B2 != B0 -> DF(B2) ∪= {B1}', tone: 'ok' },
          { key: 'runner = idom(B2)', value: 'B1 != B0 -> DF(B1) ∪= {B1}', tone: 'purple' },
          { key: 'runner = idom(B1)', value: 'B0 == idom(B1) -> stop!', tone: 'ok' },
        ],
        irLines: [
          'Because Defs(i) = {B0, B2} and B1 ∈ DF(B2),',
          'minimal SSA places i_phi = φ(...) at loop header B1.',
          'Exit B3 is dominated by B1 -> NO φ needed in B3!',
        ],
        summary:
          'Starting at B2, the runner adds B1 to DF(B2) and DF(B1) before hitting idom(B1) = B0. Exit B3 stays φ-free because B1 dominates B3.',
      },
      {
        ruleBadge: 'Step 3 · Renamed Loop SSA (One Def per Name)',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'i0 = 0; jmp B1', tone: 'ok' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'i1 = φ(i0,i2)', tone: 'ok', badge: 'SSA!' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'i2 = i1 + 1', tone: 'ok' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'ret i1', tone: 'ok' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'i0', state: 'phi-source' },
          { from: 'B1', to: 'B2', label: 'i1', state: 'active' },
          { from: 'B2', to: 'B1', label: 'i2', curved: 'bottom', state: 'phi-source' },
          { from: 'B1', to: 'B3', label: 'i1', state: 'active' },
        ],
        rightTitle: 'RENAMED SSA LOOP IR',
        rows: [
          { key: 'B0', value: 'i0 = 0', tone: 'ok' },
          { key: 'B1 (header)', value: 'i1 = φ(B0: i0, B2: i2)', tone: 'ok' },
          { key: 'B2 (body)', value: 'i2 = i1 + 1; jmp B1', tone: 'ok' },
          { key: 'B3 (exit)', value: 'ret i1 (reuses i1 directly!)', tone: 'ok' },
        ],
        irLines: [
          'B0: i0 = 0; jmp B1',
          'B1: i1 = φ(B0: i0, B2: i2); br (i1 < N), B2, B3',
          'B2: i2 = i1 + 1; jmp B1',
          'B3: ret i1',
        ],
        summary:
          'B1 merges initial i0 and backedge i2 into i1. Exit B3 reads i1 directly without any extra φ-node—ready for induction analysis and LICM.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'B1 ∈ DF(B2) because B2 dominates B2 (pred of B1) without strictly dominating B1.',
  },

  'sccp-prune': {
    id: 'sccp-prune',
    shortLabel: '3. SCCP: Dead-Branch φ Pruning',
    title: 'Sparse Conditional Constant Propagation (SCCP)',
    specLine: 'Lattice: ⊤ (Unreached/Undef) ≻ Constant(c) ≻ ⊥ (Overdefined)',
    question:
      'In B0, k0 = 10 makes (k0 > 0) always true, yet B2 defines x2 = 99. What does SCCP infer for x3 = φ(B1: x1, B2: x2)?',
    options: [
      { id: 'const-42', label: 'x3 = 42 (Constant) because edge B0→B2 never becomes executable' },
      { id: 'overdefined', label: 'x3 = ⊥ (Overdefined) because 42 ≠ 99 at the merge φ' },
      { id: 'const-99', label: 'x3 = 99 (Constant) because B2 is evaluated later in RPO' },
    ],
    correctOptionId: 'const-42',
    steps: [
      {
        ruleBadge: 'Step 0 · All Values ⊤; Only B0 Executable',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'k0=10; br k0>0', tone: 'accent', badge: 'exec' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'x1 = 42', tone: 'neutral', badge: 'unvis' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'x2 = 99', tone: 'neutral', badge: 'unvis' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'x3 = φ(x1,x2)', tone: 'neutral', badge: 'unvis' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'T', state: 'pending' },
          { from: 'B0', to: 'B2', label: 'F', state: 'pending' },
          { from: 'B1', to: 'B3', state: 'pending' },
          { from: 'B2', to: 'B3', state: 'pending' },
        ],
        rightTitle: 'SCCP WORKLISTS & LATTICE (INIT)',
        rows: [
          { key: 'CFG Worklist', value: '[ edge(Entry -> B0) ]', tone: 'accent' },
          { key: 'k0', value: '⊤ (not yet evaluated)' },
          { key: 'x1, x2, x3', value: '⊤, ⊤, ⊤' },
          { key: 'Exec Edges', value: 'B0 only (B1, B2, B3 unreached)' },
        ],
        irLines: [
          'B0: k0 = 10; br (k0 > 0), B1, B2',
          'B1: x1 = 42; jmp B3',
          'B2: x2 = 99; jmp B3',
          'B3: x3 = φ(B1: x1, B2: x2); ret x3',
        ],
        summary:
          'Predict first! SCCP starts with every SSA value at ⊤ (Optimistic/Undefined) and only Entry→B0 executable. What happens to x3?',
      },
      {
        ruleBadge: 'Step 1 · k0 = 10 -> Only B0->B1 Executable',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'k0=10; br T', tone: 'ok', badge: 'exec' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'x1 = 42', tone: 'accent', badge: 'queued' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'x2 = 99', tone: 'danger', badge: 'dead' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'x3 = φ(x1,x2)', tone: 'neutral' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'T:exec', state: 'active' },
          { from: 'B0', to: 'B2', label: 'F:dead', state: 'dead' },
          { from: 'B1', to: 'B3', state: 'pending' },
          { from: 'B2', to: 'B3', state: 'dead' },
        ],
        rightTitle: 'CONDITIONAL BRANCH FOLDING IN B0',
        rows: [
          { key: 'k0', value: '10 (Constant)', tone: 'ok' },
          { key: 'Cond (k0 > 0)', value: 'true -> ONLY push edge(B0->B1)', tone: 'ok' },
          { key: 'Edge B0->B2', value: 'Dead edge -> B2 stays unvisited!', tone: 'danger' },
          { key: 'x2', value: 'remains ⊤ (never evaluated)' },
        ],
        irLines: [
          'Unlike naive constant propagation, SCCP does NOT',
          'blindly push all CFG edges onto the worklist!',
          'Because (10 > 0) == true, B0->B2 stays unexecutable.',
        ],
        summary:
          'Evaluating B0 determines k0 = 10 and (10 > 0) = true, so SCCP marks ONLY B0→B1 executable. B2 and edge B2→B3 are never activated.',
      },
      {
        ruleBadge: 'Step 2 · φ-Meet Over Executable Edges Only',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'k0=10; jmp B1', tone: 'ok' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'x1 = 42', tone: 'ok', badge: '42' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'x2 = 99', tone: 'danger', badge: 'dead' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'x3 = φ(42, ⊤)', tone: 'ok', badge: '42' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'exec', state: 'active' },
          { from: 'B0', to: 'B2', label: 'dead', state: 'dead' },
          { from: 'B1', to: 'B3', label: '42', state: 'phi-source' },
          { from: 'B2', to: 'B3', label: 'skip', state: 'dead' },
        ],
        rightTitle: 'LATTICE MEET AT B3 φ-NODE',
        rows: [
          { key: 'x1 (in B1)', value: '42 (Constant)', tone: 'ok' },
          { key: 'Edge B1->B3', value: 'Executable -> contributes 42', tone: 'ok' },
          { key: 'Edge B2->B3', value: 'NOT Executable -> ignored (⊤)!', tone: 'danger' },
          { key: 'x3 meet', value: '42 ⊓ ⊤ = 42 (Constant!)', tone: 'ok' },
        ],
        irLines: [
          'SCCP φ rule: meet ONLY operands on executable edges!',
          'val(x3) = val(x1) ⊓ ⊤ = 42.',
          'B2 is never reached, so x2 = 99 never lowers x3 to ⊥.',
        ],
        summary:
          'B1 sets x1 = 42 and activates B1→B3. At B3, the φ-node ignores non-executable edge B2→B3, yielding 42 ⊓ ⊤ = 42.',
      },
      {
        ruleBadge: 'Step 3 · Fold ret 42 & Delete Dead Block B2',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'jmp B3 (folded)', tone: 'ok' },
          { id: 'B1', ...NODE_COORDS.B1, code: '(merged/DCE)', tone: 'ok' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'DELETED', tone: 'danger', badge: 'pruned' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'ret 42', tone: 'ok', badge: 'folded!' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'ok', state: 'active' },
          { from: 'B0', to: 'B2', label: 'pruned', state: 'dead' },
          { from: 'B1', to: 'B3', label: '42', state: 'active' },
          { from: 'B2', to: 'B3', label: 'pruned', state: 'dead' },
        ],
        rightTitle: 'SIMPLIFIED CFG AFTER SCCP + DCE',
        rows: [
          { key: 'x3', value: 'Replaced by immediate 42', tone: 'ok' },
          { key: 'B0 branch', value: 'Unconditional jump to B1 -> B3', tone: 'ok' },
          { key: 'B2', value: 'Unreachable basic block deleted', tone: 'ok' },
          { key: 'Final Result', value: 'ret 42 (zero runtime branches)', tone: 'ok' },
        ],
        irLines: [
          'B0: ret 42   // after collapsing empty jumps',
          '// Dead B2 and φ-node x3 completely eliminated!',
        ],
        summary:
          'SCCP replaces x3 with 42, turns B0’s conditional branch into an unconditional jump, and deletes dead block B2 in one sparse pass.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'x3 = 42 (Constant) because SCCP skips non-executable edge B2→B3.',
  },

  'sccp-backedge': {
    id: 'sccp-backedge',
    shortLabel: '4. SCCP Optimistic Loop Lattice',
    title: 'Optimistic ⊤ Initialization Beats Pessimistic Loops',
    specLine: 'Loop header φ(B0: x0=1, B2: x2=99) with unreachable backedge',
    question:
      'Why does SCCP fold z = x1 * 2 to 2 even though B2 assigns x2 = 99 on a backedge into loop header B1?',
    options: [
      { id: 'optimistic-top', label: 'Optimistic init starts x1=⊤; B1→B2 never fires so φ ignores 99' },
      { id: 'gvn-deletes', label: 'GVN unconditionally strips all backedges before SCCP starts' },
      { id: 'b2-downgrades', label: 'B2 runs once and then downgrades x1 from ⊥ back to Constant 1' },
    ],
    correctOptionId: 'optimistic-top',
    steps: [
      {
        ruleBadge: 'Step 0 · Impossible Loop Guard — Predict SCCP',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'x0 = 1; jmp B1', tone: 'accent', badge: 'exec' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'x1=φ(x0,x2); >10', tone: 'neutral' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'x2 = 99; jmp B1', tone: 'neutral' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'z = x1 * 2; ret z', tone: 'neutral' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'x0=1', state: 'pending' },
          { from: 'B1', to: 'B2', label: '>10', curved: 'top', state: 'pending' },
          { from: 'B2', to: 'B1', label: 'x2=99', curved: 'bottom', state: 'pending' },
          { from: 'B1', to: 'B3', label: '<=10', state: 'pending' },
        ],
        rightTitle: 'OPTIMISTIC VS. PESSIMISTIC DATAFLOW',
        rows: [
          { key: 'Pessimistic Pass', value: 'Assumes B2 runs -> x1 = ⊥!' },
          { key: 'SCCP Lattice Init', value: 'x1 = ⊤, x2 = ⊤, z = ⊤' },
          { key: 'Monotone Rule', value: 'Values only move DOWN: ⊤ -> C -> ⊥' },
          { key: 'Predict', value: 'Does B1→B2 ever become executable?' },
        ],
        irLines: [
          'B0: x0 = 1; jmp B1',
          'B1: x1 = φ(B0: x0, B2: x2); br (x1 > 10), B2, B3',
          'B2: x2 = 99; jmp B1',
          'B3: z = x1 * 2; ret z',
        ],
        summary:
          'Predict first! A naive loop-oblivious pass sees x2 = 99 feeding back into B1 and gives up (x1 = ⊥). What does optimistic SCCP prove?',
      },
      {
        ruleBadge: 'Step 1 · x0 = 1 -> Backedge B2->B1 Remains ⊤',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'x0 = 1; jmp B1', tone: 'ok' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'x1=φ(1,⊤)=1', tone: 'accent', badge: 'x1=1' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'x2 = 99', tone: 'danger', badge: 'unvis' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'z = x1 * 2', tone: 'neutral' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: '1', state: 'active' },
          { from: 'B1', to: 'B2', label: '1>10?', curved: 'top', state: 'pending' },
          { from: 'B2', to: 'B1', label: 'dead', curved: 'bottom', state: 'dead' },
          { from: 'B1', to: 'B3', label: '1<=10', state: 'pending' },
        ],
        rightTitle: 'HEADER B1 FIRST EVALUATION',
        rows: [
          { key: 'x0', value: '1 (Constant)', tone: 'ok' },
          { key: 'Edge B2->B1', value: 'Not exec yet -> contributes ⊤', tone: 'neutral' },
          { key: 'x1 = 1 ⊓ ⊤', value: '1 (Optimistic constant!)', tone: 'accent' },
          { key: 'Guard (1 > 10)', value: 'false -> activate ONLY B1->B3!', tone: 'ok' },
        ],
        irLines: [
          'Because B2->B1 is not executable, φ optimistically',
          'sets x1 = 1. Evaluating (1 > 10) yields false,',
          'so B1->B2 is NEVER added to the CFG worklist!',
        ],
        summary:
          'Starting x1 at ⊤ lets B1 evaluate x1 = 1 ⊓ ⊤ = 1. Since 1 > 10 is false, edge B1→B2 never enters the worklist.',
      },
      {
        ruleBadge: 'Step 2 · Fixpoint: B2 Dead, B3 Evaluates z = 2',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'x0 = 1', tone: 'ok' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'x1 = 1; jmp B3', tone: 'ok', badge: 'x1=1' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'x2 = 99', tone: 'danger', badge: 'dead' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'z = 1*2 = 2', tone: 'ok', badge: 'z=2' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: '1', state: 'active' },
          { from: 'B1', to: 'B2', label: 'never', curved: 'top', state: 'dead' },
          { from: 'B2', to: 'B1', label: 'never', curved: 'bottom', state: 'dead' },
          { from: 'B1', to: 'B3', label: 'exec', state: 'active' },
        ],
        rightTitle: 'FIXED-POINT LATTICE CONVERGENCE',
        rows: [
          { key: 'CFG Worklist', value: 'empty (B2 never visited)', tone: 'ok' },
          { key: 'SSA Worklist', value: 'empty (x1=1 propagated to B3)', tone: 'ok' },
          { key: 'z = x1 * 2', value: '1 * 2 = 2 (Constant)', tone: 'ok' },
          { key: 'Monotonicity', value: 'No value ever moved upward!', tone: 'ok' },
        ],
        irLines: [
          'If B1->B2 HAD been taken later, B2 would lower x1 to ⊥',
          'and re-queue B1 & B3 via SSA use-def edges.',
          'B1->B2 never fires -> fixpoint freezes x1=1, z=2.',
        ],
        summary:
          'Both worklists drain with B2 untouched. Optimistic initialization never violates monotonicity (values only descend ⊤→C→⊥) and discovers z = 2.',
      },
      {
        ruleBadge: 'Step 3 · Folded Output: No Loop, ret 2',
        blocks: [
          { id: 'B0', ...NODE_COORDS.B0, code: 'jmp B3', tone: 'ok' },
          { id: 'B1', ...NODE_COORDS.B1, code: 'folded out', tone: 'ok' },
          { id: 'B2', ...NODE_COORDS.B2, code: 'DELETED', tone: 'danger', badge: 'pruned' },
          { id: 'B3', ...NODE_COORDS.B3, code: 'ret 2', tone: 'ok', badge: 'const!' },
        ],
        edges: [
          { from: 'B0', to: 'B1', label: 'ok', state: 'active' },
          { from: 'B1', to: 'B2', label: 'pruned', curved: 'top', state: 'dead' },
          { from: 'B2', to: 'B1', label: 'pruned', curved: 'bottom', state: 'dead' },
          { from: 'B1', to: 'B3', label: 'z=2', state: 'active' },
        ],
        rightTitle: 'FINAL FOLDED FUNCTION',
        rows: [
          { key: 'Dead Loop', value: 'B2 and backedge B2->B1 deleted', tone: 'ok' },
          { key: 'φ-Node', value: 'Trivial x1=φ(1) replaced by 1', tone: 'ok' },
          { key: 'Return Value', value: 'ret 2 (compile-time constant)', tone: 'ok' },
          { key: 'Complexity', value: 'O(|E| + |SSA Uses|) sparse pass', tone: 'ok' },
        ],
        irLines: [
          'define i32 @f() {',
          '  ret i32 2',
          '}',
        ],
        summary:
          'Because SCCP couples CFG reachability with SSA use-def propagation from optimistic ⊤, it eliminates the entire unreachable loop in O(V + E).',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Optimistic init (x1=⊤) keeps B1→B2 dead, yielding x1=1 and z=2.',
  },
};

const STEP_LABELS = ['0. Predict', '1. Analyze', '2. Propagate', '3. Rewrite & Verdict'] as const;

export function SsaDominanceOptLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('df-diamond');
  const [step, setStep] = useState<number>(0);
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
        '.ssa-lab-anim',
        { opacity: 0.45, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const toneColors = (tone: NodeTone = 'neutral') => {
    switch (tone) {
      case 'ok':
        return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
      case 'warn':
        return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
      case 'danger':
        return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
      case 'purple':
        return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' };
      case 'accent':
        return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
      default:
        return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', text: 'var(--text-muted)' };
    }
  };

  const renderEdge = (edge: CfgEdgeVis, idx: number) => {
    const src = NODE_COORDS[edge.from];
    const dst = NODE_COORDS[edge.to];
    if (!src || !dst) return null;

    const stroke =
      edge.state === 'active'
        ? 'var(--ok)'
        : edge.state === 'phi-source'
        ? 'var(--accent)'
        : edge.state === 'dead'
        ? 'var(--danger)'
        : 'var(--text-muted)';

    const markerId =
      edge.state === 'active'
        ? 'url(#ssa-lab-arr-ok)'
        : edge.state === 'phi-source'
        ? 'url(#ssa-lab-arr-accent)'
        : edge.state === 'dead'
        ? 'url(#ssa-lab-arr-dead)'
        : 'url(#ssa-lab-arr-muted)';

    const dash = edge.state === 'dead' ? '4 4' : undefined;
    const opacity = edge.state === 'dead' ? 0.58 : 1;

    let pathD = '';
    let pillX = 0;
    let pillY = 0;

    if (edge.curved === 'top') {
      // B1 -> B2 top arc: clear of B0 (y<=84) and B1/B2 (y>=150)
      pathD = `M ${src.cx + 68} ${src.cy - 10} Q 220 118 ${dst.cx - 68} ${dst.cy - 10}`;
      pillX = 220;
      pillY = 140;
    } else if (edge.curved === 'bottom') {
      // B2 -> B1 bottom backedge: clear of B1/B2 (y<=194) and B3 (y>=256)
      pathD = `M ${src.cx - 68} ${src.cy + 10} Q 220 226 ${dst.cx + 68} ${dst.cy + 10}`;
      pillX = 220;
      pillY = 204;
    } else {
      // Diagonal vertical transitions (B0->B1, B0->B2, B1->B3, B2->B3)
      const goingDown = dst.cy > src.cy;
      const dx = dst.cx - src.cx;
      const sx = src.cx + (dx === 0 ? 0 : dx > 0 ? 32 : -32);
      const sy = src.cy + (goingDown ? 22 : -22);
      const ex = dst.cx + (dx === 0 ? 0 : dx > 0 ? -18 : 18);
      const ey = dst.cy + (goingDown ? -22 : 22);
      pathD = `M ${sx} ${sy} L ${ex} ${ey}`;
      // Offset pill horizontally away from vertical center so it never touches boxes
      const midY = (sy + ey) / 2;
      const midX = (sx + ex) / 2;
      pillX = dx < 0 ? midX - 30 : dx > 0 ? midX + 30 : midX;
      pillY = midY;
    }

    const edgeTitle =
      edge.state === 'active'
        ? `${edge.from} -> ${edge.to}: Active / executable / dominator edge`
        : edge.state === 'phi-source'
        ? `${edge.from} -> ${edge.to}: Dominance-Frontier / φ-input source edge`
        : edge.state === 'dead'
        ? `${edge.from} -> ${edge.to}: Unreachable / dead edge (pruned by SCCP)`
        : `${edge.from} -> ${edge.to}: Pending / not yet evaluated`;

    return (
      <g key={`${edge.from}-${edge.to}-${idx}`} opacity={opacity} className="ssa-lab-anim">
        <title>{edgeTitle}</title>
        <path
          d={pathD}
          fill="none"
          stroke={stroke}
          strokeWidth={edge.state === 'pending' ? 1.5 : 2}
          strokeDasharray={dash}
          markerEnd={markerId}
        />
        {edge.label && (
          <g>
            <rect
              x={pillX - 28}
              y={pillY - 9}
              width={56}
              height={18}
              rx={9}
              fill="var(--bg-elevated)"
              stroke={stroke}
              strokeWidth="1.2"
            />
            <text
              x={pillX}
              y={pillY + 3.5}
              textAnchor="middle"
              fontSize="9.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={stroke}
            >
              {edge.label}
            </text>
          </g>
        )}
      </g>
    );
  };

  return (
    <CustomLab
      title="Interactive Lab: Dominance Frontiers, Minimal φ-Insertion & SCCP Pruning"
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

        {/* Visualization Canvas */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.35rem', fontSize: '0.76rem' }}>
            <strong className="mono">{preset.title}</strong>
            <span className="mono" style={{ color: 'var(--text-muted)' }}>
              {preset.specLine}
            </span>
          </div>

          <svg
            viewBox="0 0 840 340"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive Control-Flow Graph and SSA optimization trace for ${preset.title}`}
          >
            <defs>
              <marker id="ssa-lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="ssa-lab-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="ssa-lab-arr-dead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="ssa-lab-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
              </marker>
            </defs>

            {/* Left Panel: CFG Graph */}
            <rect
              x={16}
              y={10}
              width={408}
              height={320}
              rx={10}
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={30} y={30} fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
              CONTROL-FLOW GRAPH (CFG) &amp; ACTIVE EDGES
            </text>

            {/* Edges first so arrowheads terminate cleanly on block boxes */}
            {current.edges.map((e, idx) => renderEdge(e, idx))}

            {/* Basic Block Nodes */}
            {current.blocks.map((blk) => {
              const p = toneColors(blk.tone);
              return (
                <g key={blk.id} className="ssa-lab-anim">
                  <title>{`${blk.id}: ${blk.code}${blk.badge ? ` (${blk.badge})` : ''}`}</title>
                  <rect
                    x={blk.cx - 68}
                    y={blk.cy - 22}
                    width={136}
                    height={44}
                    rx={8}
                    fill={p.fill}
                    stroke={p.stroke}
                    strokeWidth="1.7"
                  />
                  <text
                    x={blk.cx - 56}
                    y={blk.cy - 5}
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={p.text}
                  >
                    {blk.id}
                  </text>
                  {blk.badge && (
                    <g>
                      <rect
                        x={blk.cx + 4}
                        y={blk.cy - 17}
                        width={58}
                        height={15}
                        rx={7}
                        fill="var(--bg-elevated)"
                        stroke={p.stroke}
                        strokeWidth="1"
                      />
                      <text
                        x={blk.cx + 33}
                        y={blk.cy - 6.5}
                        textAnchor="middle"
                        fontSize="8.3"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={p.text}
                      >
                        {blk.badge}
                      </text>
                    </g>
                  )}
                  <text
                    x={blk.cx}
                    y={blk.cy + 13}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {blk.code}
                  </text>
                </g>
              );
            })}

            {/* Right Top Panel: Lattice / Dominance Table */}
            <rect
              x={438}
              y={10}
              width={386}
              height={164}
              rx={10}
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={454} y={30} fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
              {current.rightTitle}
            </text>

            {current.rows.map((row, idx) => {
              const ry = 40 + idx * 31;
              const p = toneColors(row.tone);
              return (
                <g key={`${row.key}-${idx}`} className="ssa-lab-anim">
                  <rect
                    x={452}
                    y={ry}
                    width={358}
                    height={26}
                    rx={6}
                    fill={p.fill}
                    stroke={p.stroke}
                    strokeWidth="1.2"
                  />
                  <text
                    x={462}
                    y={ry + 17}
                    fontSize="9.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {row.key}
                  </text>
                  <text
                    x={582}
                    y={ry + 17}
                    fontSize="9.6"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {row.value}
                  </text>
                </g>
              );
            })}

            {/* Right Bottom Panel: SSA IR / Algorithm Trace + Rule Strip */}
            <rect
              x={438}
              y={184}
              width={386}
              height={146}
              rx={10}
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={454} y={204} fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
              SSA IR &amp; ALGORITHM TRACE
            </text>

            {current.irLines.map((line, idx) => (
              <text
                key={`${line}-${idx}`}
                x={454}
                y={224 + idx * 17}
                fontSize="10.2"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
                className="ssa-lab-anim"
              >
                {line}
              </text>
            ))}

            <rect
              x={452}
              y={294}
              width={358}
              height={26}
              rx={6}
              fill="var(--bg-subtle)"
              stroke="var(--accent-border)"
            />
            <text
              x={631}
              y={311}
              textAnchor="middle"
              fontSize="9.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--accent)"
            >
              {current.ruleBadge}
            </text>
          </svg>

          {/* Self-Contained Edge Legend & Symbol Quick-Key */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.5rem 1rem',
              marginTop: '0.45rem',
              paddingTop: '0.4rem',
              borderTop: '1px solid var(--border)',
              fontSize: '0.73rem',
              color: 'var(--text-secondary)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ width: 14, height: 2.5, background: 'var(--ok)', display: 'inline-block', borderRadius: 2 }} />
                Active / Dominator
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ width: 14, height: 2.5, background: 'var(--accent)', display: 'inline-block', borderRadius: 2 }} />
                DF / φ-input edge
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ width: 14, height: 0, borderTop: '2px dashed var(--danger)', display: 'inline-block' }} />
                Dead / pruned edge
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ width: 14, height: 2, background: 'var(--text-muted)', display: 'inline-block', borderRadius: 2 }} />
                Pending
              </span>
            </div>
            <div className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
              <strong>idom</strong>=immediate dom · <strong>DF</strong>=dominance frontier · <strong>φ</strong>=merge selector · <strong>⊤</strong>=unreached · <strong>⊥</strong>=varies · <strong>⊓</strong>=meet
            </div>
          </div>
        </div>

        {/* Step Observation & Verdict Banner */}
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
                      : 'Prediction differed — inspect Dominance Frontier / SCCP edge state above'}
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
