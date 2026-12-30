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
  | 'egraph-phase-ordering'
  | 'alive2-nsw-poison'
  | 'cranelift-aegraph'
  | 'salsa-red-green';

type Tone = 'neutral' | 'accent' | 'ok' | 'warn' | 'danger' | 'purple';

interface PredictionOption {
  id: string;
  label: string;
}

interface ENodeBox {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w: number;
  tone: Tone;
}

interface EEdge {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  label: string;
  tone: 'ok' | 'warn' | 'danger' | 'accent';
}

interface MetricRow {
  key: string;
  value: string;
  tone?: Tone;
}

interface StepSnapshot {
  ruleBadge: string;
  leftTitle: string;
  boxes: ENodeBox[];
  arrows: EEdge[];
  rightTitle: string;
  rows: MetricRow[];
  codeLines: string[];
  summary: string;
  bannerTone?: 'normal' | 'ok' | 'warn';
}

interface EGraphPreset {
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

const STEP_LABELS = [
  '0. Predict',
  '1. Seed / Encode',
  '2. Saturate / Solve',
  '3. Extract / Verify',
];

function toneStyle(tone?: Tone) {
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
      return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' };
    default:
      return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', text: 'var(--text)' };
  }
}

const PRESETS: Record<PresetId, EGraphPreset> = {
  'egraph-phase-ordering': {
    id: 'egraph-phase-ordering',
    shortLabel: '1. E-Graph Phase Ordering',
    title: 'Defeating Phase Ordering on `(a * 2) / 2` via Equality Saturation',
    specLine: 'Rules:  x * 2 == x << 1   |   (x * 2) / 2 == x   |   x << 1 / 2 != match',
    question:
      'If Strength Reduction destructively rewrites `a * 2 -> a << 1` before Algebraic Simplification runs, what happens—and how does an E-graph avoid this trap?',
    options: [
      {
        id: 'non-destructive',
        label: 'Destructive rewrite stalls at `(a << 1) / 2`; E-graph keeps BOTH `a*2` and `a<<1` in one E-class, unlocking `a`!',
      },
      {
        id: 'both-fold',
        label: 'Both destructive rewriting and E-graphs fold `(a << 1) / 2` identically without extra rules',
      },
      {
        id: 'egraph-deletes',
        label: 'An E-graph deletes `a * 2` immediately so only `a << 1` remains during extraction',
      },
    ],
    correctOptionId: 'non-destructive',
    steps: [
      {
        ruleBadge: 'Step 0 · Compare destructive rewrite order vs. non-destructive E-classes',
        leftTitle: 'INITIAL EXPRESSION DAG: (a * 2) / 2',
        boxes: [
          { id: 'c1', label: 'c1: {a}', sub: 'Input leaf', x: 32, y: 186, w: 120, tone: 'neutral' },
          { id: 'c2', label: 'c2: {2}', sub: 'Const 2', x: 224, y: 186, w: 120, tone: 'neutral' },
          { id: 'c3', label: 'c3: {a * 2}', sub: 'Mul e-node', x: 122, y: 112, w: 138, tone: 'accent' },
          { id: 'c4', label: 'c4: {c3 / c2}', sub: 'Root Div', x: 122, y: 44, w: 138, tone: 'warn' },
        ],
        arrows: [
          { fromX: 191, fromY: 100, toX: 191, toY: 110, label: 'arg0', tone: 'accent' },
          { fromX: 162, fromY: 168, toX: 112, toY: 184, label: 'a', tone: 'accent' },
          { fromX: 220, fromY: 168, toX: 266, toY: 184, label: '2', tone: 'accent' },
        ],
        rightTitle: 'PHASE-ORDERING DILEMMA',
        rows: [
          { key: 'Rule R1', value: 'x * 2 -> x << 1 (Strength Reduction)', tone: 'warn' },
          { key: 'Rule R2', value: '(x * y) / y -> x (Exact div cancel)', tone: 'ok' },
          { key: 'Destructive', value: 'Applying R1 destroys `a * 2` pattern!', tone: 'danger' },
          { key: 'Predict', value: 'How does Equality Saturation avoid losing R2?', tone: 'purple' },
        ],
        codeLines: [
          '// Destructive pass order: StrengthReduce BEFORE InstCombine',
          '// Step 1: (a * 2) / 2  ==>  (a << 1) / 2   [mutates IR in place!]',
          '// Step 2: R2 tries to match `(x * y) / y` -> MISSES! Stuck!',
        ],
        summary:
          'Predict first! In a traditional destructive pass pipeline, applying strength reduction (`a * 2 -> a << 1`) destroys the `*` node needed by `(x * y) / y -> x`.',
      },
      {
        ruleBadge: 'Step 1 · Apply R1 non-destructively: union `a * 2` and `a << 1` into E-class c3',
        leftTitle: 'E-CLASS c3 HOLDS BOTH `a * 2` AND `a << 1`',
        boxes: [
          { id: 'c1', label: 'c1: {a}', sub: 'Leaf', x: 32, y: 186, w: 120, tone: 'neutral' },
          { id: 'c2', label: 'c2: {2, 1}', sub: 'Consts', x: 224, y: 186, w: 120, tone: 'neutral' },
          { id: 'c3', label: 'c3: {a*2, a<<1}', sub: 'Equiv Class!', x: 86, y: 112, w: 210, tone: 'ok' },
          { id: 'c4', label: 'c4: {c3 / 2}', sub: 'Root E-class', x: 116, y: 44, w: 150, tone: 'accent' },
        ],
        arrows: [
          { fromX: 191, fromY: 100, toX: 191, toY: 110, label: 'c3', tone: 'ok' },
          { fromX: 140, fromY: 168, toX: 104, toY: 184, label: 'a', tone: 'accent' },
        ],
        rightTitle: 'ADDITIVE REWRITING (EGG)',
        rows: [
          { key: 'E-Match R1', value: 'Matches `a * 2` in E-class c3', tone: 'accent' },
          { key: 'Union(c3, <<)', value: 'c3 now stores BOTH `a*2` AND `a<<1`', tone: 'ok' },
          { key: 'Congruence', value: 'c4 automatically sees new c3 members!', tone: 'ok' },
          { key: 'Space Cost', value: 'Shared subgraphs via canonical IDs', tone: 'accent' },
        ],
        codeLines: [
          '// E-graph NEVER deletes `a * 2` when adding `a << 1`!',
          'egraph.union(id("a * 2"), egraph.add("a << 1"));',
          '// Both representations coexist in O(1) extra E-node space.',
        ],
        summary:
          'When `egg` applies `x * 2 => x << 1`, it adds `a << 1` and unions it into E-class `c3` alongside `a * 2`—preserving every prior pattern match!',
      },
      {
        ruleBadge: 'Step 2 · Apply R2 (`(x * 2) / 2 == x`) -> union root `c4` with `c1 ({a})`!',
        leftTitle: 'SATURATED E-GRAPH: c4 MERGED WITH c1!',
        boxes: [
          { id: 'c1', label: 'c1=c4: {a, c3/2}', sub: 'Root EQUALS a!', x: 82, y: 46, w: 218, tone: 'ok' },
          { id: 'c3', label: 'c3: {a*2, a<<1}', sub: 'Shared E-class', x: 82, y: 126, w: 218, tone: 'accent' },
          { id: 'c2', label: 'c2: {2}', sub: 'Const 2', x: 132, y: 204, w: 118, tone: 'neutral' },
        ],
        arrows: [
          { fromX: 191, fromY: 102, toX: 191, toY: 124, label: 'c3 / c2', tone: 'accent' },
          { fromX: 191, fromY: 182, toX: 191, toY: 202, label: 'const', tone: 'accent' },
        ],
        rightTitle: 'REBUILD & CONGRUENCE CLOSURE',
        rows: [
          { key: 'E-Match R2', value: 'Matches `(a * 2) / 2` through c3!', tone: 'ok' },
          { key: 'Union(c4, c1)', value: 'Root E-class now contains leaf `a`!', tone: 'ok' },
          { key: 'Rebuild()', value: 'Re-hashes parent nodes, restores invariants', tone: 'accent' },
          { key: 'Saturation', value: 'No new equalities possible -> fixpoint!', tone: 'ok' },
        ],
        codeLines: [
          '// R2 matches `c4 = div(c3, 2)` because `mul(a, 2)` is STILL in c3!',
          'egraph.union(c4, c1);  // Root `(a*2)/2` is now equivalent to `a`!',
          'egraph.rebuild();      // Restores congruence invariant across graph.',
        ],
        summary:
          'Because `a * 2` stayed alive inside `c3`, rule `(x * 2) / 2 => x` still matches and merges root `c4` directly into leaf `c1` (`a`).',
      },
      {
        ruleBadge: 'Step 3 · Cost-based Extraction picks minimum-cost node `a` (cost = 1)',
        leftTitle: 'EXTRACTION: COST(a)=1 < COST((a<<1)/2)=6',
        boxes: [
          { id: 'win', label: 'EXTRACTED: `a`', sub: 'Cost = 1 (Winner!)', x: 86, y: 62, w: 208, tone: 'ok' },
          { id: 'lose1', label: '(a << 1) / 2', sub: 'Cost = 6 (rejected)', x: 32, y: 176, w: 146, tone: 'neutral' },
          { id: 'lose2', label: '(a * 2) / 2', sub: 'Cost = 15 (rejected)', x: 202, y: 176, w: 146, tone: 'neutral' },
        ],
        arrows: [
          { fromX: 140, fromY: 118, toX: 105, toY: 174, label: 'equiv', tone: 'accent' },
          { fromX: 240, fromY: 118, toX: 275, toY: 174, label: 'equiv', tone: 'accent' },
        ],
        rightTitle: 'EXTRACTION SUMMARY',
        rows: [
          { key: 'Root E-Class', value: '{a, (a*2)/2, (a<<1)/2}', tone: 'ok' },
          { key: 'Cost Model', value: 'AstSize / latency-weighted DAG cost', tone: 'accent' },
          { key: 'Best Choice', value: 'Leaf `a` (0 ops, 0 cycles!)', tone: 'ok' },
          { key: 'NP-Hard Note', value: 'Optimal shared-DAG extraction is NP-hard', tone: 'warn' },
        ],
        codeLines: [
          '// Extractor walks saturated E-classes bottom-up:',
          '// cost(a) = 1  <<  cost((a<<1)/2) = 6  <<  cost((a*2)/2) = 15',
          '// Output: `a` — completely phase-order independent!',
        ],
        summary:
          'Extraction evaluates every equivalent expression in the root E-class and selects `a`, completely bypassing the phase-ordering paradox.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'E-graphs store all rewrite results additively in E-classes so rules never shadow each other, then extract the lowest-cost term.',
  },
  'alive2-nsw-poison': {
    id: 'alive2-nsw-poison',
    shortLabel: '2. Alive2 nsw/poison Trap',
    title: 'Alive2 SMT Refinement & The `add nsw` / `poison` Miscompile',
    specLine: 'Source: %y = add i8 %x, 1; %c = icmp sgt i8 %y, %x  ==>  Target: ret i1 true',
    question:
      'Is folding `(x + 1) >s x` to `true` valid in LLVM IR when `add` does NOT carry the `nsw` (No Signed Wrap) flag?',
    options: [
      {
        id: 'unsound-intmax',
        label: 'UNSOUND! At `%x = 127` (i8 INT_MAX), `add` wraps to `-128` (`false != true`); `alive-tv` catches the counterexample',
      },
      {
        id: 'sound-always',
        label: 'SOUND: signed integer overflow is always UB in LLVM IR even without `nsw`',
      },
      {
        id: 'poison-saves',
        label: 'SOUND: without `nsw`, `add` produces `poison`, making `true` a valid refinement',
      },
    ],
    correctOptionId: 'unsound-intmax',
    steps: [
      {
        ruleBadge: 'Step 0 · Candidate InstCombine rule: (x + 1) >s x  ->  true',
        leftTitle: 'SOURCE IR (S) VS. TARGET IR (T)',
        boxes: [
          { id: 'src', label: 'Source S(x)', sub: 'add i8 %x, 1 (NO nsw!)', x: 28, y: 54, w: 156, tone: 'warn' },
          { id: 'tgt', label: 'Target T(x)', sub: 'ret i1 true', x: 212, y: 54, w: 142, tone: 'accent' },
          { id: 'z3', label: 'Alive2 + Z3', sub: 'Check T refines S?', x: 112, y: 188, w: 162, tone: 'purple' },
        ],
        arrows: [
          { fromX: 184, fromY: 82, toX: 210, toY: 82, label: 'rewrite?', tone: 'warn' },
          { fromX: 105, fromY: 112, toX: 170, toY: 186, label: 'encode SMT', tone: 'accent' },
        ],
        rightTitle: 'LLVM TWO-S-COMPLEMENT VS NSW',
        rows: [
          { key: 'Plain `add`', value: 'Defined wrapping mod 2^8 (NO poison!)', tone: 'warn' },
          { key: '`add nsw`', value: 'Returns `poison` on signed overflow', tone: 'accent' },
          { key: 'Refinement', value: 'Forall x: def(S) => def(T) & S(x)==T(x)', tone: 'purple' },
          { key: 'Predict', value: 'Does T refine S when `nsw` is missing?', tone: 'warn' },
        ],
        codeLines: [
          'define i1 @src(i8 %x) {',
          '  %y = add i8 %x, 1        ; NO nsw flag!',
          '  %c = icmp sgt i8 %y, %x',
          '  ret i1 %c',
          '}',
        ],
        summary:
          'Predict first! In LLVM IR, plain `add` wraps in two\'s complement without UB or `poison`. Does folding `%y >s %x` to `true` preserve semantics for all 256 `i8` inputs?',
      },
      {
        ruleBadge: 'Step 1 · Alive2 encodes Source & Target bitvectors + poison flags into Z3',
        leftTitle: 'SMT BITVECTOR & POISON ENCODING',
        boxes: [
          { id: 'sval', label: 'S_val(x)', sub: 'bvadd(x, 1) >s x', x: 28, y: 54, w: 148, tone: 'accent' },
          { id: 'spois', label: 'S_poison(x)', sub: 'false (no nsw!)', x: 28, y: 188, w: 148, tone: 'warn' },
          { id: 'tval', label: 'T_val(x)', sub: 'const #b1 (true)', x: 208, y: 54, w: 148, tone: 'accent' },
          { id: 'sat', label: 'Z3 Query', sub: 'Exists x: S!=poison & S!=T', x: 208, y: 188, w: 148, tone: 'purple' },
        ],
        arrows: [
          { fromX: 176, fromY: 82, toX: 206, toY: 82, label: 'compare', tone: 'accent' },
          { fromX: 176, fromY: 216, toX: 206, toY: 216, label: 'check sat', tone: 'accent' },
        ],
        rightTitle: 'ALIVE2 REFINEMENT FORMULA',
        rows: [
          { key: 'S_poison', value: 'If `nsw` absent: S_poison = false', tone: 'warn' },
          { key: 'S_ub', value: 'false (no div-by-0 or UB load)', tone: 'ok' },
          { key: 'Solver Goal', value: 'Find x where S != T and S not poison', tone: 'purple' },
          { key: 'Bitwidth', value: 'Exact 8-bit bitvector arithmetic', tone: 'accent' },
        ],
        codeLines: [
          '// Alive2 asserts negation of refinement to Z3:',
          'assert(not S_ub(x) and not S_poison(x));',
          'assert(T_ub(x) or T_poison(x) or S_val(x) != T_val(x));',
        ],
        summary:
          'Alive2 translates every instruction into a `(value, poison_bit, ub_bit)` SMT tuple and asks Z3 for a concrete counterexample violating refinement `T ⊑ S`.',
      },
      {
        ruleBadge: 'Step 2 · Z3 returns SAT counterexample: %x = 0x7f (127)!',
        leftTitle: 'COUNTEREXAMPLE FOUND: %x = 127 (0x7f)',
        boxes: [
          { id: 'in', label: 'Input %x = 127', sub: '0x7f (signed max)', x: 28, y: 54, w: 148, tone: 'danger' },
          { id: 'src', label: 'S(127) = false', sub: '127 + 1 = -128 < 127', x: 208, y: 54, w: 148, tone: 'danger' },
          { id: 'tgt', label: 'T(127) = true', sub: 'MISMATCH! MISCOMPILE', x: 112, y: 188, w: 162, tone: 'danger' },
        ],
        arrows: [
          { fromX: 176, fromY: 82, toX: 206, toY: 82, label: 'wraps!', tone: 'danger' },
          { fromX: 282, fromY: 112, toX: 214, toY: 186, label: 'false != true', tone: 'danger' },
        ],
        rightTitle: 'ALIVE-TV DIAGNOSTIC OUTPUT',
        rows: [
          { key: 'Verdict', value: 'Transformation doesn\'t verify! (UNSOUND)', tone: 'danger' },
          { key: 'Counterex', value: '%x = #x7f (127)', tone: 'danger' },
          { key: 'Source Val', value: '%y = #x80 (-128), %c = #b0 (false)', tone: 'warn' },
          { key: 'Target Val', value: '#b1 (true) — silent miscompilation!', tone: 'danger' },
        ],
        codeLines: [
          'ERROR: Value mismatch',
          'Example: i8 %x = #x7f (127)',
          'Source value: #x0 (false)  |  Target value: #x1 (true)',
        ],
        summary:
          'Z3 instantly finds `%x = 127`: plain `add` wraps to `-128`, so Source returns `false` while Target returns `true`—proving the rewrite is an unsound miscompile!',
        bannerTone: 'warn',
      },
      {
        ruleBadge: 'Step 3 · Repair: Require `add nsw` -> overflow produces `poison`, so T refines S!',
        leftTitle: 'FIXED RULE WITH `add nsw`: VERIFIED!',
        boxes: [
          { id: 'src', label: 'add nsw %x, 1', sub: '127 -> POISON!', x: 28, y: 54, w: 148, tone: 'ok' },
          { id: 'tgt', label: 'Target: true', sub: 'Refines poison!', x: 208, y: 54, w: 148, tone: 'ok' },
          { id: 'qed', label: 'Alive2: UNSAT', sub: '0 counterexamples!', x: 112, y: 188, w: 162, tone: 'ok' },
        ],
        arrows: [
          { fromX: 176, fromY: 82, toX: 206, toY: 82, label: 'T ⊑ S', tone: 'ok' },
          { fromX: 282, fromY: 112, toX: 214, toY: 186, label: 'proven!', tone: 'ok' },
        ],
        rightTitle: 'WHY `poison` MAKES IT SOUND',
        rows: [
          { key: 'At %x != 127', value: 'No overflow => S=true == T=true', tone: 'ok' },
          { key: 'At %x == 127', value: '`add nsw` => %y is poison => %c is poison', tone: 'ok' },
          { key: 'Refinement', value: 'Any defined value (`true`) refines `poison`!', tone: 'ok' },
          { key: 'Trap Beware', value: 'Branching on `poison` is immediate UB!', tone: 'warn' },
        ],
        codeLines: [
          'define i1 @src_nsw(i8 %x) { %y = add nsw i8 %x, 1; ... }',
          '// alive-tv: Transformation seems to be correct! (QED for all 256 x)',
        ],
        summary:
          'Adding `nsw` turns signed overflow into `poison`, and since any concrete value (`true`) refines `poison`, Alive2 proves `T ⊑ S` across all 256 inputs!',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Without `nsw`, `add` wraps modulo 2^W so `(x+1) >s x` fails at INT_MAX; with `nsw`, overflow yields `poison` and `alive-tv` proves refinement.',
  },
  'cranelift-aegraph': {
    id: 'cranelift-aegraph',
    shortLabel: '3. Cranelift aegraphs',
    title: '2024–2026 SOTA: Cranelift Acyclic E-Graphs (aegraphs) vs. Full egg',
    specLine: 'Single-Pass Acyclic Union Nodes  vs.  Cyclic Equality Saturation',
    question:
      'Why did Wasmtime\'s Cranelift adopt Acyclic E-Graphs (`aegraphs`) instead of running an unbounded cyclic `egg` saturation loop?',
    options: [
      {
        id: 'linear-jit-budget',
        label: 'JIT compilation requires strict O(N) single-pass compile latency and zero cyclic extraction blowup',
      },
      {
        id: 'aegraph-cyclic',
        label: 'Acyclic e-graphs allow arbitrary infinite rewrite cycles so saturation finds larger kernels',
      },
      {
        id: 'no-gvn',
        label: 'Cranelift `aegraphs` disable hashconsing and Global Value Numbering to save memory',
      },
    ],
    correctOptionId: 'linear-jit-budget',
    steps: [
      {
        ruleBadge: 'Step 0 · Compare JIT latency budget (Cranelift) vs. AOT superopt (egg)',
        leftTitle: 'JIT LATENCY BUDGET VS. E-GRAPH GROWTH',
        boxes: [
          { id: 'wasm', label: 'Wasm Function', sub: 'Cold/hot JIT budget', x: 28, y: 54, w: 146, tone: 'accent' },
          { id: 'egg', label: 'Cyclic `egg`', sub: 'Exp/NP-hard extract', x: 208, y: 54, w: 146, tone: 'warn' },
          { id: 'ae', label: 'Cranelift aegraph', sub: 'Strict DAG, 1 pass!', x: 112, y: 188, w: 162, tone: 'ok' },
        ],
        arrows: [
          { fromX: 174, fromY: 82, toX: 206, toY: 82, label: 'too slow?', tone: 'warn' },
          { fromX: 102, fromY: 112, toX: 170, toY: 186, label: 'bounded', tone: 'ok' },
        ],
        rightTitle: 'WHY CRANELIFT NEEDED BOUNDED E-GRAPHS',
        rows: [
          { key: 'JIT Constraint', value: 'Compile speed matters (Wasm cold start)', tone: 'warn' },
          { key: 'Cyclic Egg Trap', value: 'Associativity x*(y*z) blows up nodes', tone: 'danger' },
          { key: 'aegraph Idea', value: 'Only acyclic union nodes (DAG, no cycles)', tone: 'ok' },
          { key: 'Predict', value: 'What properties do aegraphs preserve in O(N)?', tone: 'purple' },
        ],
        codeLines: [
          '// Full equality saturation: iterate Match->Apply->Rebuild until saturated.',
          '// Problem for Wasmtime JIT: a single loop can explode memory & ms!',
          '// Cranelift aegraph: unify GVN + LICM + mid-end rewrites in ONE DAG pass.',
        ],
        summary:
          'Predict first! Wasmtime\'s Cranelift JIT compiles untrusted WebAssembly in milliseconds—making exponential E-graph saturation and ILP extraction unacceptable.',
      },
      {
        ruleBadge: 'Step 1 · Scoped Hashconsing (GVN) + Immutable Acyclic Union Nodes',
        leftTitle: 'AEGRAPH DAG: PURE NODE + UNION(a, b)',
        boxes: [
          { id: 'old', label: 'x + 0', sub: 'E-node v1 (old)', x: 28, y: 54, w: 138, tone: 'neutral' },
          { id: 'new', label: 'x', sub: 'E-node v2 (simpler)', x: 214, y: 54, w: 138, tone: 'ok' },
          { id: 'uni', label: 'Union(v1, v2)', sub: 'Acyclic binary node', x: 112, y: 188, w: 162, tone: 'accent' },
        ],
        arrows: [
          { fromX: 193, fromY: 186, toX: 98, toY: 112, label: 'left', tone: 'accent' },
          { fromX: 193, fromY: 186, toX: 282, toY: 112, label: 'right', tone: 'ok' },
        ],
        rightTitle: 'AEGRAPH STRUCTURAL INVARIANTS',
        rows: [
          { key: 'GVN Free', value: 'Hashcons table deduplicates pure ops O(1)', tone: 'ok' },
          { key: 'Union Node', value: 'Points only to ALREADY-created E-nodes!', tone: 'accent' },
          { key: 'Acyclic Proof', value: 'Strict topological order -> 0 cycles ever!', tone: 'ok' },
          { key: 'No Rebuild()', value: 'Rewrites fire bottom-up during 1 DOM walk', tone: 'ok' },
        ],
        codeLines: [
          '// Walking Dominator Tree in preorder (1 pass):',
          '// 1) Hashcons pure op -> automatic GVN across dominated blocks!',
          '// 2) Apply ISLE mid-end rules -> create `Union(orig, rewritten)`',
        ],
        summary:
          'Because union nodes only reference earlier IDs in topological order, `aegraphs` are guaranteed acyclic—getting GVN + algebraic rewrites in one dominator-tree traversal!',
      },
      {
        ruleBadge: 'Step 2 · Elaborate / Extract with Loop-Invariant Rematerialization',
        leftTitle: 'ELABORATION: COST + SCOPE PLACEMENT',
        boxes: [
          { id: 'loop', label: 'Loop Body', sub: 'Needs cheapest arg', x: 28, y: 54, w: 146, tone: 'warn' },
          { id: 'pre', label: 'Loop Preheader', sub: 'Invariant exprs!', x: 208, y: 54, w: 146, tone: 'ok' },
          { id: 'out', label: 'Elaborated CFG', sub: 'Cheapest + LICM free!', x: 112, y: 188, w: 162, tone: 'ok' },
        ],
        arrows: [
          { fromX: 174, fromY: 82, toX: 206, toY: 82, label: 'hoist pure', tone: 'ok' },
          { fromX: 280, fromY: 112, toX: 214, toY: 186, label: 'emit SSA', tone: 'ok' },
        ],
        rightTitle: 'BOTTOM-UP EXTRACTION + LICM',
        rows: [
          { key: 'Cost DP', value: 'Single pass computes min cost per Union', tone: 'ok' },
          { key: 'LICM Bonus', value: 'Pure nodes placed at lowest loop-depth LCA', tone: 'ok' },
          { key: 'Union Cap', value: 'Bounded e-class width (e.g. max 3–4 alts)', tone: 'accent' },
          { key: 'Compile Time', value: 'Strictly linear O(N) with tiny overhead', tone: 'ok' },
        ],
        codeLines: [
          '// Elaboration pass walks E-graph to rebuild CFG:',
          '// Picks minimum-cost option in each Union AND schedules pure nodes',
          '// at their earliest dominating block -> LICM + GVN + Peephole in 1!',
        ],
        summary:
          'During elaboration back to SSA CFG, Cranelift computes optimal local costs on the acyclic DAG and places pure nodes at their shallowest loop depth (free LICM!).',
      },
      {
        ruleBadge: 'Step 3 · Production Impact in Wasmtime (2023–2026)',
        leftTitle: 'CRANELIFT PRODUCTION MID-END RESULT',
        boxes: [
          { id: 'speed', label: '~1-pass Compile', sub: 'Matches JIT SLA', x: 28, y: 66, w: 148, tone: 'ok' },
          { id: 'code', label: 'Tighter Wasm', sub: 'GVN+LICM+ISLE fused', x: 206, y: 66, w: 148, tone: 'ok' },
          { id: 'safe', label: '0 Pass-Order Bugs', sub: 'ISLE verified rules', x: 112, y: 192, w: 162, tone: 'accent' },
        ],
        arrows: [
          { fromX: 176, fromY: 94, toX: 204, toY: 94, label: 'produces', tone: 'ok' },
          { fromX: 280, fromY: 124, toX: 214, toY: 190, label: 'guarantees', tone: 'accent' },
        ],
        rightTitle: 'AEGRAPH VS. FULL EGG SUMMARY',
        rows: [
          { key: 'Full egg', value: 'Cyclic, unbounded saturation -> AOT / MLIR', tone: 'accent' },
          { key: 'Cranelift aegraph', value: 'Acyclic DAG, single-pass -> Fast JITs', tone: 'ok' },
          { key: 'Fused Passes', value: 'GVN + Constant Fold + Peephole + LICM', tone: 'ok' },
          { key: 'Key Insight', value: 'Bounded e-graphs bridge research & JITs!', tone: 'ok' },
        ],
        codeLines: [
          '// Cranelift proved e-graphs aren\'t just for slow AOT superoptimizers:',
          '// Acyclic e-graphs deliver phase-order freedom inside fast production JITs!',
        ],
        summary:
          'Cranelift `aegraphs` sacrifice cyclic saturation completeness to gain guaranteed O(N) compile time—unifying GVN, LICM, and algebraic rewrites for Wasmtime.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Cranelift `aegraphs` restrict unions to acyclic DAGs in one dominator-tree walk, delivering GVN + LICM + peephole fusion within strict JIT latency budgets.',
  },
  'salsa-red-green': {
    id: 'salsa-red-green',
    shortLabel: '4. Salsa Red-Green LSP',
    title: 'Incremental Query Compilers (`Salsa` Red–Green Early Cutoff)',
    specLine: 'Edit whitespace / body in `foo()`  ->  Check `diagnostics(bar)` in O(1)',
    question:
      'In a `Salsa`-based LSP compiler (`rust-analyzer`), if you change a local variable inside `foo()` without changing `foo()`\'s return type, what happens to `typecheck(bar)` which calls `foo()`?',
    options: [
      {
        id: 'early-cutoff',
        label: 'Early Cutoff! `sig(foo)` hash matches old value (Green), so `typecheck(bar)` reuses its cached result in O(1)',
      },
      {
        id: 'retype-all',
        label: 'Changing any byte inside `foo()` forces `bar()` and every transitive caller to re-typecheck',
      },
      {
        id: 'batch-passes',
        label: 'Salsa re-runs the entire Lex->Parse->Typecheck pipeline from scratch on every keystroke',
      },
    ],
    correctOptionId: 'early-cutoff',
    steps: [
      {
        ruleBadge: 'Step 0 · Keystroke inside `foo()` body while LSP user views `bar()`',
        leftTitle: 'QUERY DEPENDENCY DAG (REV R1 -> R2)',
        boxes: [
          { id: 'in', label: 'file_text(foo)', sub: 'MUTATED (Rev R2)', x: 24, y: 54, w: 136, tone: 'danger' },
          { id: 'sig', label: 'fn_sig(foo)', sub: 'Still `fn()->i32`', x: 204, y: 54, w: 148, tone: 'warn' },
          { id: 'bar', label: 'typecheck(bar)', sub: 'Depends on fn_sig', x: 112, y: 188, w: 162, tone: 'accent' },
        ],
        arrows: [
          { fromX: 160, fromY: 82, toX: 202, toY: 82, label: 'reads', tone: 'warn' },
          { fromX: 278, fromY: 112, toX: 214, toY: 186, label: 'dep', tone: 'accent' },
        ],
        rightTitle: 'QUERY MEMOIZATION TABLE',
        rows: [
          { key: 'Input Rev', value: 'Global revision bumped R1 -> R2', tone: 'warn' },
          { key: 'Edit Made', value: 'Changed body `1+2` -> `1+3` inside foo', tone: 'accent' },
          { key: 'Query Demand', value: 'IDE asks `diagnostics(bar)` at R2', tone: 'accent' },
          { key: 'Predict', value: 'Does `typecheck(bar)` recompute?', tone: 'purple' },
        ],
        codeLines: [
          'fn foo() -> i32 { 1 + 3 } // User changed 2 -> 3 (signature unchanged!)',
          'fn bar() -> i32 { foo() + 10 }',
          '// Naive compiler: invalidates whole AST + re-typechecks bar()!',
        ],
        summary:
          'Predict first! In a demand-driven Salsa query graph, `typecheck(bar)` depends on `fn_sig(foo)`, NOT on `foo()`\'s internal body expressions.',
      },
      {
        ruleBadge: 'Step 1 · `typecheck(bar)` checks upstream dependencies lazily',
        leftTitle: 'RED-GREEN VERIFICATION WALK',
        boxes: [
          { id: 'bar', label: 'typecheck(bar)', sub: 'verified_at = R1 (stale?)', x: 112, y: 46, w: 166, tone: 'warn' },
          { id: 'sig', label: 'fn_sig(foo)', sub: 'Check changed_at!', x: 24, y: 186, w: 146, tone: 'warn' },
          { id: 'in', label: 'file_text(foo)', sub: 'changed_at = R2 (RED)', x: 204, y: 186, w: 152, tone: 'danger' },
        ],
        arrows: [
          { fromX: 170, fromY: 104, toX: 112, toY: 184, label: 'verify dep', tone: 'warn' },
          { fromX: 170, fromY: 214, toX: 202, toY: 214, label: 'read input', tone: 'danger' },
        ],
        rightTitle: 'WHY VERIFY BOTTOM-UP / ON-DEMAND',
        rows: [
          { key: 'Memo Record', value: 'Stores (value, changed_at, verified_at, deps)', tone: 'accent' },
          { key: 'Check bar', value: 'verified_at (R1) < R2 -> check deps[0]', tone: 'warn' },
          { key: 'Check sig(foo)', value: 'Depends on file_text(foo) changed at R2', tone: 'danger' },
          { key: 'Re-eval sig', value: 'Re-runs ONLY lightweight `fn_sig(foo)`!', tone: 'accent' },
        ],
        codeLines: [
          '// Salsa verify(typecheck(bar)):',
          '//   Is dependency `fn_sig(foo)` still valid at Rev R2?',
          '//   `file_text` changed at R2 > R1 -> must re-run `fn_sig(foo)`!',
        ],
        summary:
          'Salsa walks `typecheck(bar)`\'s recorded dependency edges and detects that `file_text(foo)` changed at revision `R2`—so it re-evaluates `fn_sig(foo)` only.',
      },
      {
        ruleBadge: 'Step 2 · Early Cutoff! `fn_sig(foo)` produces identical `fn()->i32` (GREEN!)',
        leftTitle: 'EARLY CUTOFF: fn_sig(foo) UNCHANGED!',
        boxes: [
          { id: 'in', label: 'file_text(foo)', sub: 'RED (changed at R2)', x: 24, y: 186, w: 146, tone: 'danger' },
          { id: 'sig', label: 'fn_sig(foo)', sub: 'changed_at STAYS R1!', x: 204, y: 186, w: 152, tone: 'ok' },
          { id: 'bar', label: 'typecheck(bar)', sub: 'MARKED GREEN (R2)!', x: 112, y: 46, w: 166, tone: 'ok' },
        ],
        arrows: [
          { fromX: 170, fromY: 214, toX: 202, toY: 214, label: 'recomputed', tone: 'warn' },
          { fromX: 280, fromY: 184, toX: 212, toY: 104, label: 'hash == old!', tone: 'ok' },
        ],
        rightTitle: 'THE EARLY-CUTOFF INVARIANT',
        rows: [
          { key: 'New sig(foo)', value: 'fn() -> i32 == Old sig(foo)!', tone: 'ok' },
          { key: 'changed_at', value: 'Remains R1 (verified_at bumped to R2!)', tone: 'ok' },
          { key: 'bar() Check', value: 'All deps have changed_at <= R1 -> GREEN!', tone: 'ok' },
          { key: 'Skipped Work', value: '0 AST/typecheck recompute for bar()!', tone: 'ok' },
        ],
        codeLines: [
          '// Early Cutoff:',
          '// old_val == new_val  ==>  keep `fn_sig.changed_at = R1`!',
          '// `typecheck(bar)` sees `fn_sig.changed_at (R1) <= bar.verified_at` -> GREEN!',
        ],
        summary:
          'Because `fn_sig(foo)` output equals its cached `R1` value, Salsa keeps `changed_at = R1` and bumps `verified_at = R2`—cutting off downstream invalidation completely!',
        bannerTone: 'ok',
      },
      {
        ruleBadge: 'Step 3 · LSP Sub-10ms Responsiveness Across Million-Line Workspaces',
        leftTitle: 'WHOLE-WORKSPACE LSP INCREMENTALITY',
        boxes: [
          { id: 'edit', label: '1 Keystroke', sub: 'Inside foo() body', x: 24, y: 66, w: 136, tone: 'accent' },
          { id: 'cut', label: 'Early Cutoff', sub: 'Stops at fn_sig(foo)', x: 204, y: 66, w: 148, tone: 'ok' },
          { id: 'lsp', label: 'LSP < 5 ms', sub: '10,000 fns untouched', x: 112, y: 192, w: 162, tone: 'ok' },
        ],
        arrows: [
          { fromX: 160, fromY: 94, toX: 202, toY: 94, label: 'isolates', tone: 'ok' },
          { fromX: 278, fromY: 124, toX: 214, toY: 190, label: 'reuses 99.9%', tone: 'ok' },
        ],
        rightTitle: 'RUSTC / RUST-ANALYZER ARCHITECTURE',
        rows: [
          { key: 'Architecture', value: 'Pull-based memoized query DAG (no passes)', tone: 'accent' },
          { key: 'Rowan CST', value: 'Pairs with Green-Red lossless CSTs (Ch 2)', tone: 'ok' },
          { key: 'Scaling', value: 'Work proportional to O(changed), not O(LOC)', tone: 'ok' },
          { key: 'Users', value: 'rustc, rust-analyzer, Swift, Ty/Ruff', tone: 'accent' },
        ],
        codeLines: [
          '// Traditional batch pipeline: O(total workspace size) per build.',
          '// Salsa Red-Green query compiler: O(actually affected queries)!',
        ],
        summary:
          'Salsa\'s Red–Green algorithm combines demand-driven memoization with equality-based early cutoff, turning batch compilers into sub-10ms incremental IDE engines.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Salsa\'s Red–Green algorithm tracks fine-grained query dependencies and performs early cutoff whenever a recomputed query value matches its prior revision.',
  },
};

export function EGraphAlive2Lab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('egraph-phase-ordering');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const current = preset.steps[step];
  const isFinal = step === preset.steps.length - 1;
  const predictionMatched = prediction === preset.correctOptionId;

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        containerRef.current.querySelectorAll('.eg-lab-anim'),
        { opacity: 0.35, y: 6 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.03, ease: 'power2.out' },
      );
    },
    { dependencies: [presetId, step, reducedMotion], scope: containerRef },
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  return (
    <CustomLab
      title="Equality Saturation (E-Graphs), Alive2 SMT Validation & Salsa Red–Green Simulator"
      badge="Interactive Lab · POE"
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
          <span className="slide-counter">
            {step + 1} / {preset.steps.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === preset.steps.length - 1}
            onClick={() => setStep((s) => Math.min(preset.steps.length - 1, s + 1))}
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
            title="Reset preset"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-btn ${presetId === id ? 'active' : ''}`}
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

        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.35rem', fontSize: '0.76rem' }}>
            <strong className="mono">{preset.title}</strong>
            <span className="mono" style={{ color: 'var(--text-muted)' }}>
              {preset.specLine}
            </span>
          </div>

          <svg
            viewBox="0 0 840 330"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive E-graph, Alive2, and Salsa simulator for ${preset.title}`}
          >
            <defs>
              <marker id="eg-lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="eg-lab-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="eg-lab-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="eg-lab-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            <rect
              x={14}
              y={10}
              width={368}
              height={310}
              rx={10}
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={28} y={30} fontSize="9.4" fontWeight="700" fill="var(--text-muted)">
              {current.leftTitle}
            </text>

            {current.arrows.map((arr, idx) => {
              const color =
                arr.tone === 'ok'
                  ? 'var(--ok)'
                  : arr.tone === 'warn'
                  ? 'var(--warn)'
                  : arr.tone === 'danger'
                  ? 'var(--danger)'
                  : 'var(--accent)';
              const mx = (arr.fromX + arr.toX) / 2;
              const my = (arr.fromY + arr.toY) / 2;
              return (
                <g key={`arr-${idx}`} className="eg-lab-anim">
                  <line
                    x1={arr.fromX}
                    y1={arr.fromY}
                    x2={arr.toX}
                    y2={arr.toY}
                    stroke={color}
                    strokeWidth="2"
                    markerEnd={`url(#eg-lab-arr-${arr.tone})`}
                  />
                  <rect
                    x={mx - 34}
                    y={my - 9}
                    width={68}
                    height={16}
                    rx={5}
                    fill="var(--bg-elevated)"
                    stroke={color}
                    strokeWidth="1.1"
                  />
                  <text
                    x={mx}
                    y={my + 2.5}
                    textAnchor="middle"
                    fontSize="7.4"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={color}
                  >
                    {arr.label}
                  </text>
                </g>
              );
            })}

            {current.boxes.map((b) => {
              const st = toneStyle(b.tone);
              return (
                <g key={b.id} className="eg-lab-anim">
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={54}
                    rx={8}
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth="1.6"
                  />
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + 21}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {b.label}
                  </text>
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + 39}
                    textAnchor="middle"
                    fontSize="7.5"
                    fontFamily="var(--font-mono)"
                    fill={st.text}
                  >
                    {b.sub}
                  </text>
                </g>
              );
            })}

            <rect
              x={394}
              y={10}
              width={432}
              height={164}
              rx={10}
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={410} y={30} fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
              {current.rightTitle}
            </text>

            {current.rows.map((row, idx) => {
              const ry = 40 + idx * 31;
              const st = toneStyle(row.tone);
              return (
                <g key={`${row.key}-${idx}`} className="eg-lab-anim">
                  <rect
                    x={408}
                    y={ry}
                    width={404}
                    height={26}
                    rx={6}
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth="1.2"
                  />
                  <text
                    x={418}
                    y={ry + 16.5}
                    fontSize="8.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {row.key}
                  </text>
                  <text
                    x={526}
                    y={ry + 16.5}
                    fontSize="7.9"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {row.value}
                  </text>
                </g>
              );
            })}

            <rect
              x={394}
              y={184}
              width={432}
              height={136}
              rx={10}
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={410} y={204} fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
              REWRITE / SMT / QUERY TRACE
            </text>

            {current.codeLines.map((line, idx) => (
              <text
                key={`${line}-${idx}`}
                x={410}
                y={224 + idx * 16}
                fontSize="8.2"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
                className="eg-lab-anim"
              >
                {line}
              </text>
            ))}

            <rect
              x={408}
              y={286}
              width={404}
              height={24}
              rx={6}
              fill="var(--bg-subtle)"
              stroke="var(--accent-border)"
            />
            <text
              x={610}
              y={301.5}
              textAnchor="middle"
              fontSize="7.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--accent)"
            >
              {current.ruleBadge}
            </text>
          </svg>
        </div>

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
                      : 'Prediction differed — inspect E-classes / counterexample above'}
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
