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
  | 'andersen-vs-steensgaard'
  | 'cha-rta-vta'
  | 'escape-stack-promo'
  | 'inline-bloat-thinlto';

type Tone = 'neutral' | 'accent' | 'ok' | 'warn' | 'danger' | 'purple';

interface PredictionOption {
  id: string;
  label: string;
}

interface GraphNodeVis {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w: number;
  tone: Tone;
}

interface GraphEdgeVis {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  label: string;
  tone: 'ok' | 'warn' | 'danger' | 'accent';
  dashed?: boolean;
}

interface MetricRow {
  key: string;
  value: string;
  tone?: Tone;
}

interface StepSnapshot {
  ruleBadge: string;
  leftTitle: string;
  nodes: GraphNodeVis[];
  edges: GraphEdgeVis[];
  rightTitle: string;
  rows: MetricRow[];
  codeLines: string[];
  summary: string;
  bannerTone?: 'normal' | 'ok' | 'warn';
}

interface IpaPreset {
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
  '1. Build Constraints',
  '2. Propagate Lattice',
  '3. Verify Precision & Cost',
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

const PRESETS: Record<PresetId, IpaPreset> = {
  'andersen-vs-steensgaard': {
    id: 'andersen-vs-steensgaard',
    shortLabel: '1. Andersen vs. Steensgaard',
    title: 'Inclusion O(N³) vs. Unification O(N α(N)) Aliasing',
    specLine: 'p = &a;  q = &b;  p = q;  // Query: MayAlias(*q, a)?',
    question:
      'After executing p = &a; q = &b; p = q;, does q ever point to a? How do Steensgaard vs. Andersen answer MayAlias(*q, a)?',
    options: [
      {
        id: 'steens-spurious',
        label: 'No in reality: Andersen proves q -> {b} only, while Steensgaard merges p & q to {a, b}',
      },
      {
        id: 'both-merge',
        label: 'Yes: both Andersen and Steensgaard conclude q -> {a, b} via flow-insensitivity',
      },
      {
        id: 'andersen-fails',
        label: 'Steensgaard is exact here, while Andersen loses precision due to O(N³) widening',
      },
    ],
    correctOptionId: 'steens-spurious',
    steps: [
      {
        ruleBadge: 'Step 0 · Predict directional subset vs. unification on p = q',
        leftTitle: 'POINTER VARIABLES & ALLOCATION SITES',
        nodes: [
          { id: 'p', label: 'ptr p', sub: 'pts(p) = ?', x: 38, y: 66, w: 120, tone: 'accent' },
          { id: 'q', label: 'ptr q', sub: 'pts(q) = ?', x: 38, y: 196, w: 120, tone: 'purple' },
          { id: 'a', label: 'loc a', sub: 'stack var a', x: 222, y: 66, w: 120, tone: 'neutral' },
          { id: 'b', label: 'loc b', sub: 'stack var b', x: 222, y: 196, w: 120, tone: 'neutral' },
        ],
        edges: [],
        rightTitle: 'CONSTRAINT SYSTEM',
        rows: [
          { key: 'Stmt 1', value: 'p = &a  =>  a ∈ pts(p)', tone: 'accent' },
          { key: 'Stmt 2', value: 'q = &b  =>  b ∈ pts(q)', tone: 'purple' },
          { key: 'Stmt 3', value: 'p = q   =>  pts(q) vs. pts(p)', tone: 'warn' },
          { key: 'Query', value: 'Can *q alias a? Predict first!', tone: 'neutral' },
        ],
        codeLines: [
          'int a = 1, b = 2;',
          'int *p = &a;',
          'int *q = &b;',
          'p = q;  // directional copy: p gets q, NOT q gets p!',
        ],
        summary:
          'Predict first! Assignment p = q copies q into p, never p into q. Which algorithm preserves that one-way asymmetry?',
      },
      {
        ruleBadge: 'Step 1 · Seed address-of constraints (a ∈ pts(p), b ∈ pts(q))',
        leftTitle: 'BASE ADDRESS-OF EDGES',
        nodes: [
          { id: 'p', label: 'ptr p', sub: 'pts(p) = {a}', x: 38, y: 66, w: 120, tone: 'accent' },
          { id: 'q', label: 'ptr q', sub: 'pts(q) = {b}', x: 38, y: 196, w: 120, tone: 'purple' },
          { id: 'a', label: 'loc a', sub: 'target of p', x: 222, y: 66, w: 120, tone: 'ok' },
          { id: 'b', label: 'loc b', sub: 'target of q', x: 222, y: 196, w: 120, tone: 'ok' },
        ],
        edges: [
          { fromX: 158, fromY: 94, toX: 220, toY: 94, label: 'pts', tone: 'accent' },
          { fromX: 158, fromY: 224, toX: 220, toY: 224, label: 'pts', tone: 'accent' },
        ],
        rightTitle: 'INITIAL POINTS-TO SETS',
        rows: [
          { key: 'Andersen', value: 'pts(p)={a}, pts(q)={b}', tone: 'ok' },
          { key: 'Steensgaard', value: 'ECR(p)->{a}, ECR(q)->{b}', tone: 'ok' },
          { key: 'Next Step', value: 'Process copy edge: p = q', tone: 'warn' },
          { key: 'Time Bound', value: 'Andersen O(N³) vs. Union-Find', tone: 'neutral' },
        ],
        codeLines: [
          '// Constraint 1: {a} subset-of pts(p)',
          '// Constraint 2: {b} subset-of pts(q)',
          '// Copy edge: p <- q waiting for propagation...',
        ],
        summary:
          'Before processing p = q, both analyses start identically: p points to {a} and q points to {b}.',
      },
      {
        ruleBadge: 'Step 2 · Apply p = q: Subset Inclusion vs. Union-Find Merge',
        leftTitle: 'ANDERSEN (TOP) VS STEENSGAARD (BOTTOM)',
        nodes: [
          { id: 'ap', label: 'Andersen p', sub: 'pts={a, b}', x: 28, y: 54, w: 130, tone: 'ok' },
          { id: 'aq', label: 'Andersen q', sub: 'pts={b} ONLY', x: 218, y: 54, w: 138, tone: 'ok' },
          { id: 'sp', label: 'Steensgaard', sub: 'ECR(p)==ECR(q)', x: 28, y: 196, w: 130, tone: 'danger' },
          { id: 'sa', label: 'Merged Target', sub: 'pts = {a, b}!', x: 218, y: 196, w: 138, tone: 'danger' },
        ],
        edges: [
          { fromX: 218, fromY: 82, toX: 160, toY: 82, label: 'q ⊆ p', tone: 'ok' },
          { fromX: 158, fromY: 224, toX: 216, toY: 224, label: 'UNION', tone: 'danger' },
        ],
        rightTitle: 'LATTICE PROPAGATION RULE',
        rows: [
          { key: 'Andersen', value: 'pts(q) ⊆ pts(p) => q stays {b}', tone: 'ok' },
          { key: 'Steensgaard', value: 'join(ECR(p), ECR(q)) => both {a,b}', tone: 'danger' },
          { key: 'Symmetry Trap', value: 'Union-Find loses 1-way direction', tone: 'warn' },
          { key: 'Complexity', value: 'O(N³) inclusion vs. O(N α(N))', tone: 'accent' },
        ],
        codeLines: [
          '// Andersen: pts(p) = {a} U {b} = {a, b}; pts(q) = {b}',
          '// Steensgaard: unify(ECR(p), ECR(q)) merges both buckets!',
          '// Now *q appears to alias a in Steensgaard (false positive).',
        ],
        summary:
          'Steensgaard replaces subset constraints pts(q) ⊆ pts(p) with equality pts(p) = pts(q) to gain near-linear Union-Find speed—polluting q with a!',
        bannerTone: 'warn',
      },
      {
        ruleBadge: 'Step 3 · Verify Query: Constant Folding Under Alias Precision',
        leftTitle: 'DOWNSTREAM SSA OPTIMIZATION IMPACT',
        nodes: [
          { id: 'and', label: 'Andersen', sub: 'a=1; *q=99; ret a', x: 24, y: 66, w: 140, tone: 'ok' },
          { id: 'and_r', label: 'Fold: return 1', sub: 'NoAlias(q, &a)', x: 224, y: 66, w: 142, tone: 'ok' },
          { id: 'st', label: 'Steensgaard', sub: 'a=1; *q=99; ret a', x: 24, y: 196, w: 140, tone: 'danger' },
          { id: 'st_r', label: 'Blocked!', sub: 'Reloads a (MayAlias)', x: 224, y: 196, w: 142, tone: 'danger' },
        ],
        edges: [
          { fromX: 164, fromY: 94, toX: 222, toY: 94, label: 'NoAlias', tone: 'ok' },
          { fromX: 164, fromY: 224, toX: 222, toY: 224, label: 'MayAlias', tone: 'danger' },
        ],
        rightTitle: 'PRODUCTION VERDICT',
        rows: [
          { key: 'Andersen q', value: 'pts(q)={b} => NoAlias(q, &a) proven', tone: 'ok' },
          { key: 'Steensgaard q', value: 'pts(q)={a,b} => MayAlias(q, &a)', tone: 'danger' },
          { key: 'DSE / LICM', value: 'Andersen keeps a in reg across *q', tone: 'ok' },
          { key: 'Rule of Thumb', value: 'Steensgaard pre-pass; Andersen precision', tone: 'accent' },
        ],
        codeLines: [
          'a = 1; *q = 99; return a;',
          '// Andersen: q only points to b -> return 1 (folded!)',
          '// Steensgaard: q may alias a -> forced stack reload of a!',
        ],
        summary:
          'Andersen proves NoAlias(q, &a) and folds return a to 1; Steensgaard suffers false aliasing on a because Union-Find merged the equivalence classes.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Andersen inclusion keeps pts(q) = {b} disjoint from a, whereas Steensgaard unification merges pts(p) = pts(q) = {a, b}.',
  },
  'cha-rta-vta': {
    id: 'cha-rta-vta',
    shortLabel: '2. CHA -> RTA -> VTA',
    title: 'Call-Graph Pruning & Whole-Program Devirtualization',
    specLine: 'struct Shape { virtual int area() = 0; };  Circle c;  Shape *s = &c;  s->area();',
    question:
      'If Triangle exists in the codebase (linked) but is NEVER instantiated, and Square is instantiated elsewhere, which pass first proves s->area() ONLY calls Circle::area()?',
    options: [
      {
        id: 'vta-only',
        label: 'VTA (Variable Type Analysis): RTA keeps {Circle, Square}; VTA tracks s <- &c -> {Circle}',
      },
      {
        id: 'cha-enough',
        label: 'CHA alone proves {Circle} by scanning the Shape vtable signature',
      },
      {
        id: 'rta-enough',
        label: 'RTA alone proves {Circle} because Square is never assigned to s',
      },
    ],
    correctOptionId: 'vta-only',
    steps: [
      {
        ruleBadge: 'Step 0 · Virtual call site s->area() with 3 subclasses in module',
        leftTitle: 'CLASS HIERARCHY & INSTANTIATION',
        nodes: [
          { id: 'sh', label: 'Shape::area', sub: 'virtual root', x: 132, y: 44, w: 124, tone: 'accent' },
          { id: 'ci', label: 'Circle', sub: 'new in main()', x: 22, y: 186, w: 108, tone: 'ok' },
          { id: 'sq', label: 'Square', sub: 'new in helper()', x: 142, y: 186, w: 108, tone: 'warn' },
          { id: 'tr', label: 'Triangle', sub: '0 allocs (dead)', x: 262, y: 186, w: 108, tone: 'neutral' },
        ],
        edges: [
          { fromX: 162, fromY: 100, toX: 76, toY: 184, label: 'impl', tone: 'ok' },
          { fromX: 194, fromY: 100, toX: 196, toY: 184, label: 'impl', tone: 'warn' },
          { fromX: 226, fromY: 100, toX: 316, toY: 184, label: 'impl', tone: 'danger', dashed: true },
        ],
        rightTitle: 'CALL-SITE UNCERTAINTY',
        rows: [
          { key: 'Call Site', value: 's->area() via vptr + slot[0]', tone: 'accent' },
          { key: 'Live Classes', value: '{Circle, Square} instantiated', tone: 'warn' },
          { key: 'Dead Class', value: 'Triangle linked, 0 allocations', tone: 'neutral' },
          { key: 'Predict', value: 'Which analysis isolates {Circle}?', tone: 'purple' },
        ],
        codeLines: [
          'Circle c;  Shape *s = &c;',
          'void helper() { Square q; q.area(); }',
          '// Triangle::area exists in .o, never constructed!',
          'return s->area();  // Indirect vtable dispatch',
        ],
        summary:
          'Predict first! Three subclasses override Shape::area(). How do CHA, RTA, and VTA progressively shrink the call-target set?',
      },
      {
        ruleBadge: 'Step 1 · CHA inspects the static inheritance tree only',
        leftTitle: 'CHA CALL GRAPH: 3 TARGETS (CONSERVATIVE)',
        nodes: [
          { id: 'call', label: 's->area()', sub: 'Static type: Shape*', x: 122, y: 44, w: 144, tone: 'danger' },
          { id: 'ci', label: 'Circle::area', sub: 'CANDIDATE', x: 22, y: 186, w: 108, tone: 'warn' },
          { id: 'sq', label: 'Square::area', sub: 'CANDIDATE', x: 142, y: 186, w: 108, tone: 'warn' },
          { id: 'tr', label: 'Triangle::area', sub: 'SPURIOUS!', x: 262, y: 186, w: 108, tone: 'danger' },
        ],
        edges: [
          { fromX: 158, fromY: 100, toX: 76, toY: 184, label: 'CHA', tone: 'warn' },
          { fromX: 194, fromY: 100, toX: 196, toY: 184, label: 'CHA', tone: 'warn' },
          { fromX: 230, fromY: 100, toX: 316, toY: 184, label: 'CHA', tone: 'danger' },
        ],
        rightTitle: 'CHA PRECISION & COST',
        rows: [
          { key: 'Targets(s)', value: '{Circle, Square, Triangle} (|T|=3)', tone: 'danger' },
          { key: 'Complexity', value: 'O(|Classes|), fast, ignores new', tone: 'accent' },
          { key: 'Devirtualize?', value: 'NO — 3 targets remain', tone: 'danger' },
          { key: 'Inlining?', value: 'Blocked by indirect vcall barrier', tone: 'warn' },
        ],
        codeLines: [
          '// CHA walks class hierarchy only:',
          '// Subtypes(Shape) = {Circle, Square, Triangle}',
          '// Result: indirect call remains call *(%rax)!',
        ],
        summary:
          'CHA checks only static inheritance: it includes Triangle::area even though no Triangle object can ever exist at runtime.',
      },
      {
        ruleBadge: 'Step 2 · RTA intersects with whole-program instantiated types',
        leftTitle: 'RTA CALL GRAPH: 2 TARGETS (TRIANGLE PRUNED)',
        nodes: [
          { id: 'call', label: 's->area()', sub: 'Instantiated mask', x: 122, y: 44, w: 144, tone: 'warn' },
          { id: 'ci', label: 'Circle::area', sub: 'ALLOCATED', x: 22, y: 186, w: 108, tone: 'ok' },
          { id: 'sq', label: 'Square::area', sub: 'ALLOCATED', x: 142, y: 186, w: 108, tone: 'warn' },
          { id: 'tr', label: 'Triangle::area', sub: 'PRUNED (dead)', x: 262, y: 186, w: 108, tone: 'neutral' },
        ],
        edges: [
          { fromX: 162, fromY: 100, toX: 76, toY: 184, label: 'RTA', tone: 'ok' },
          { fromX: 196, fromY: 100, toX: 196, toY: 184, label: 'RTA', tone: 'warn' },
        ],
        rightTitle: 'RTA PRECISION & LIMIT',
        rows: [
          { key: 'Instantiated', value: 'Global set I = {Circle, Square}', tone: 'ok' },
          { key: 'Targets(s)', value: 'Subtypes(Shape) ∩ I = {Circle, Square}', tone: 'warn' },
          { key: 'Triangle?', value: 'Eliminated & dead-stripped!', tone: 'ok' },
          { key: 'Devirtualize?', value: 'Still |T|=2 (needs speculative guard)', tone: 'warn' },
        ],
        codeLines: [
          '// RTA maintains one global set I of instantiated types:',
          '// helper() allocates Square -> Square enters I!',
          '// So s->area() still sees {Circle, Square} (|T| = 2).',
        ],
        summary:
          'RTA drops Triangle, shrinking the call graph and enabling dead-code removal, but because Square is instantiated elsewhere in the binary, RTA keeps Square as a candidate for s.',
      },
      {
        ruleBadge: 'Step 3 · VTA propagates concrete types along assignment graph',
        leftTitle: 'VTA TYPE-FLOW GRAPH: SINGLETON {Circle}!',
        nodes: [
          { id: 'alloc_c', label: '&c (Circle)', sub: 'Type source', x: 24, y: 54, w: 122, tone: 'ok' },
          { id: 'var_s', label: 'var s', sub: 'types(s)={Circle}', x: 206, y: 54, w: 148, tone: 'ok' },
          { id: 'call', label: 's->area()', sub: 'DIRECT CALL!', x: 206, y: 190, w: 148, tone: 'ok' },
          { id: 'sq', label: 'Square q', sub: 'Disjoint flow', x: 24, y: 190, w: 122, tone: 'neutral' },
        ],
        edges: [
          { fromX: 146, fromY: 82, toX: 204, toY: 82, label: 's = &c', tone: 'ok' },
          { fromX: 280, fromY: 112, toX: 280, toY: 188, label: '|T|=1', tone: 'ok' },
        ],
        rightTitle: 'WHOLE-PROGRAM DEVIRTUALIZATION',
        rows: [
          { key: 'types(s)', value: '{Circle} ONLY (singleton!)', tone: 'ok' },
          { key: 'Lowered Call', value: 'Direct call Circle::area -> INLINED', tone: 'ok' },
          { key: 'Vtable Load', value: 'Eliminated (0 indirect branches)', tone: 'ok' },
          { key: 'Requirement', value: 'LTO + -fwhole-program-vtables', tone: 'accent' },
        ],
        codeLines: [
          '// VTA solves reaching-types on assignment edges:',
          '// s->area() => Circle::area(&c) => INLINED to return 314;',
        ],
        summary:
          'VTA builds a type-propagation graph along variable assignments, proving types(s) = {Circle} and unlocking direct-call devirtualization plus constant inlining!',
        bannerTone: 'ok',
      },
    ],
    verdict: 'VTA tracks reaching types per variable (s <- &c), narrowing s->area() to {Circle} where CHA (3) and RTA (2) still saw multiple targets.',
  },
  'escape-stack-promo': {
    id: 'escape-stack-promo',
    shortLabel: '3. Escape & Stack Promo',
    title: 'Connection-Graph Escape Analysis & Stack Scalarization',
    specLine: 'Point *p = new Point{x, y};  int r = p->x + p->y;  // vs. global_ptr = p;',
    question:
      'When new Point{x, y} is computed inside dist() after inlining, what converts the heap malloc into zero-allocation CPU registers?',
    options: [
      {
        id: 'noescape-sroa',
        label: 'NoEscape in Connection Graph -> Stack alloca promotion -> SROA splits into registers',
      },
      {
        id: 'arg-escape',
        label: 'ArgEscape still lets LLVM convert heap malloc into registers without inlining',
      },
      {
        id: 'global-escape',
        label: 'Even if global_ptr = p executes on a cold branch, malloc can always be elided',
      },
    ],
    correctOptionId: 'noescape-sroa',
    steps: [
      {
        ruleBadge: 'Step 0 · Heap allocation inside helper before IPA / Inlining',
        leftTitle: 'CONNECTION GRAPH BEFORE INLINING',
        nodes: [
          { id: 'obj', label: 'Alloc O1', sub: 'new Point{3, 4}', x: 28, y: 66, w: 132, tone: 'warn' },
          { id: 'arg', label: 'ArgEscape', sub: 'passed to sum(p)', x: 222, y: 66, w: 138, tone: 'warn' },
          { id: 'heap', label: 'Heap Cost', sub: 'malloc + free', x: 122, y: 196, w: 144, tone: 'danger' },
        ],
        edges: [
          { fromX: 160, fromY: 94, toX: 220, toY: 94, label: 'escape?', tone: 'warn' },
          { fromX: 96, fromY: 124, toX: 160, toY: 194, label: 'blocks', tone: 'danger' },
        ],
        rightTitle: 'ESCAPE LATTICE STATES',
        rows: [
          { key: 'Lattice', value: 'NoEscape < ArgEscape < GlobalEscape', tone: 'accent' },
          { key: 'Current State', value: 'ArgEscape (opaque call sum(p))', tone: 'warn' },
          { key: 'Heap Alloc', value: 'Required unless sum is known pure', tone: 'danger' },
          { key: 'Predict', value: 'What happens after inlining sum?', tone: 'purple' },
        ],
        codeLines: [
          'int compute(int x, int y) {',
          '  Point *p = new Point{x, y};',
          '  return sum_point(p); // escapes into callee!',
          '}',
        ],
        summary:
          'Predict first! Before IPA or inlining inspects sum_point(p), the compiler must conservatively assume sum_point could stash p into a global.',
      },
      {
        ruleBadge: 'Step 1 · Inline sum_point or prove nocapture -> NoEscape!',
        leftTitle: 'POST-INLINE CONNECTION GRAPH: NoEscape',
        nodes: [
          { id: 'obj', label: 'Alloc O1', sub: 'State: NoEscape', x: 28, y: 66, w: 132, tone: 'ok' },
          { id: 'fields', label: 'O1.x, O1.y', sub: 'Local reads only', x: 222, y: 66, w: 138, tone: 'ok' },
          { id: 'glob', label: 'Global / Ret', sub: 'Unreachable from O1', x: 122, y: 196, w: 144, tone: 'neutral' },
        ],
        edges: [
          { fromX: 160, fromY: 94, toX: 220, toY: 94, label: 'local', tone: 'ok' },
        ],
        rightTitle: 'CONNECTION GRAPH PROOF',
        rows: [
          { key: 'Out-edges', value: 'No path from Global/Return to O1', tone: 'ok' },
          { key: 'Lifetime', value: 'Strictly bounded by compute() frame', tone: 'ok' },
          { key: 'Transform 1', value: 'Heap new -> Stack alloca Point', tone: 'accent' },
          { key: 'Transform 2', value: 'SROA splits struct into scalar regs', tone: 'ok' },
        ],
        codeLines: [
          '// After inlining sum_point(p):',
          'Point p = {x, y};   // Stack promotion (0 heap allocs)',
          'return p.x + p.y;   // SROA -> add x, y in registers!',
        ],
        summary:
          'Because O1 is unreachable from globals, return values, and escaped pointers, it reaches NoEscape—enabling stack promotion and full SROA scalarization.',
        bannerTone: 'ok',
      },
      {
        ruleBadge: 'Step 2 · Contrast: Cold Global Store forces GlobalEscape',
        leftTitle: 'ESCAPE CLIFF: COLD global_ptr = p',
        nodes: [
          { id: 'obj', label: 'Alloc O1', sub: 'GlobalEscape!', x: 28, y: 66, w: 132, tone: 'danger' },
          { id: 'cond', label: 'if (rare_err)', sub: 'global_log = p', x: 222, y: 66, w: 138, tone: 'danger' },
          { id: 'heap', label: 'Heap malloc', sub: 'NO STACK PROMO', x: 122, y: 196, w: 144, tone: 'danger' },
        ],
        edges: [
          { fromX: 160, fromY: 94, toX: 220, toY: 94, label: 'pts-to', tone: 'danger' },
          { fromX: 288, fromY: 124, toX: 214, toY: 194, label: 'forces', tone: 'danger' },
        ],
        rightTitle: 'WHY GLOBALESCAPE BLOCKS PROMO',
        rows: [
          { key: 'Path Exists', value: 'global_log -> O1 (outlives frame!)', tone: 'danger' },
          { key: 'Stack Danger', value: 'Returning would dangle global_log', tone: 'danger' },
          { key: 'Cost', value: 'Allocator call + GC barrier / free', tone: 'warn' },
          { key: 'Fix', value: 'Pass fields or sink alloc inside if', tone: 'accent' },
        ],
        codeLines: [
          'Point *p = new Point{x, y};',
          'if (rare_err) global_log = p; // GlobalEscape!',
          '// Even 99.99% untaken, stack promo is UNSOUND!',
        ],
        summary:
          'If any reachable path stores p into a global or escapes on return, GlobalEscape prevents stack allocation—even on a 0.01% cold branch!',
        bannerTone: 'warn',
      },
      {
        ruleBadge: 'Step 3 · Production Impact: Zero-Alloc Hot Loops & Sinking',
        leftTitle: 'ALLOCATION SINKING + SCALARIZATION',
        nodes: [
          { id: 'regs', label: 'x, y in Regs', sub: '0 bytes allocated', x: 24, y: 66, w: 140, tone: 'ok' },
          { id: 'cold', label: 'Cold Branch', sub: 'Materialize lazily', x: 218, y: 66, w: 144, tone: 'accent' },
          { id: 'gain', label: 'Hot Path: 1 cyc', sub: 'No malloc/GC load', x: 112, y: 196, w: 162, tone: 'ok' },
        ],
        edges: [
          { fromX: 164, fromY: 94, toX: 216, toY: 94, label: 'sink', tone: 'accent' },
          { fromX: 100, fromY: 124, toX: 166, toY: 194, label: 'fast', tone: 'ok' },
        ],
        rightTitle: 'STAFF OPTIMIZATION PLAYBOOK',
        rows: [
          { key: 'NoEscape', value: 'Stack alloca + SROA -> 0 bytes, 0ns', tone: 'ok' },
          { key: 'Partial Escape', value: 'Graal PEA sinks new to cold branch', tone: 'accent' },
          { key: 'LLVM Attr', value: 'nocapture / readonly aid IPA', tone: 'ok' },
          { key: 'GC Impact', value: 'Cuts young-gen alloc rate 5-20x', tone: 'ok' },
        ],
        codeLines: [
          '// Partial Escape Analysis (Graal / HotSpot):',
          'if (rare_err) { global_log = new Point{x, y}; }',
          '// Fast path executes ZERO heap allocations!',
        ],
        summary:
          'Whole-program Escape Analysis turns temporary abstractions (Optional, iterators, tuples) into register values—and Partial Escape Analysis sinks rare escapes into cold paths.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Proving NoEscape via inlining or nocapture lets the compiler stack-promote and SROA-scalarize heap allocations into registers.',
  },
  'inline-bloat-thinlto': {
    id: 'inline-bloat-thinlto',
    shortLabel: '4. I-Cache Bloat & ThinLTO',
    title: 'Inlining Cost Models, L1i Thrashing & ThinLTO Summary Limits',
    specLine: 'HotLoop calls 180-instr cold_parse() across TU boundary (ThinLTO vs. Full LTO)',
    question:
      'What happens when aggressive inlining pushes a tight loop beyond the 32 KiB L1i cache, and what does ThinLTO export across translation units?',
    options: [
      {
        id: 'icache-summary',
        label: 'L1i misses spike from I-cache bloat; ThinLTO exports compact summaries (no cross-TU alias graph)',
      },
      {
        id: 'thinlto-fullir',
        label: 'ThinLTO merges all module bitcode into one giant IR graph just like Full LTO',
      },
      {
        id: 'inline-always-faster',
        label: 'Inlining more functions always improves IPC because call/ret instructions vanish',
      },
    ],
    correctOptionId: 'icache-summary',
    steps: [
      {
        ruleBadge: 'Step 0 · Cross-TU call site under ThinLTO vs. inline threshold',
        leftTitle: 'CALLER HOT LOOP + CALLEE COLD BODY',
        nodes: [
          { id: 'loop', label: 'HotLoop (4 KB)', sub: 'Fits in 32KB L1i', x: 24, y: 66, w: 138, tone: 'ok' },
          { id: 'cold', label: 'cold_parse()', sub: '180 instr, cross-TU', x: 214, y: 66, w: 148, tone: 'warn' },
          { id: 'idx', label: 'ThinLTO Index', sub: 'Summary-only graph', x: 112, y: 196, w: 162, tone: 'accent' },
        ],
        edges: [
          { fromX: 162, fromY: 94, toX: 212, toY: 94, label: 'calls', tone: 'warn' },
          { fromX: 280, fromY: 124, toX: 214, toY: 194, label: 'exports', tone: 'accent' },
        ],
        rightTitle: 'INLINE COST MODEL FACTORS',
        rows: [
          { key: 'Base Threshold', value: '225 (O2) / 275 (O3) / 75 (Os)', tone: 'accent' },
          { key: 'Bonuses', value: 'Const args, single BB, cold penalty', tone: 'ok' },
          { key: 'ThinLTO Index', value: 'Size, calls, TypeIds (no full alias)', tone: 'warn' },
          { key: 'Predict', value: 'Why can over-inlining slow HotLoop?', tone: 'purple' },
        ],
        codeLines: [
          'for (int i = 0; i < N; i++) {',
          '  if (unlikely(err)) cold_parse(buf[i]);',
          '  process_fast(buf[i]); // must stay L1i-resident!',
          '}',
        ],
        summary:
          'Predict first! Inlining cold_parse() removes a rarely taken call, but injects 180 instructions straight into the hot loop footprint.',
      },
      {
        ruleBadge: 'Step 1 · ThinLTO Phase: Parallel Summary Index Import',
        leftTitle: 'THINLTO PARALLEL IMPORT PIPELINE',
        nodes: [
          { id: 'tu1', label: 'a.o (Bitcode)', sub: 'Summary A', x: 24, y: 54, w: 122, tone: 'accent' },
          { id: 'tu2', label: 'b.o (Bitcode)', sub: 'Summary B', x: 24, y: 186, w: 122, tone: 'accent' },
          { id: 'thin', label: 'ThinLink', sub: 'O(N) summary merge', x: 214, y: 120, w: 148, tone: 'ok' },
        ],
        edges: [
          { fromX: 146, fromY: 82, toX: 212, toY: 136, label: 'summary', tone: 'accent' },
          { fromX: 146, fromY: 214, toX: 212, toY: 162, label: 'summary', tone: 'accent' },
        ],
        rightTitle: 'THINLTO SUMMARY PRECISION LIMITS',
        rows: [
          { key: 'What Imports', value: 'Hot callees below instr threshold', tone: 'ok' },
          { key: 'What is Lost', value: 'Full global field-sensitive Andersen', tone: 'warn' },
          { key: 'WPD Support', value: 'TypeId summaries enable cross-TU WPD', tone: 'ok' },
          { key: 'Scale Win', value: 'Parallel backends (5-10x faster)', tone: 'ok' },
        ],
        codeLines: [
          '// ThinLTO does NOT merge all bitcode into 1 module.',
          '// ThinLink reads FunctionSummary + TypeIdSummary only,',
          '// then schedules parallel backend workers per .o file.',
        ],
        summary:
          'ThinLTO scales to 100M+ LOC by keeping modules separate during linking—trading away whole-program heap alias precision for fast summary-driven cross-TU imports.',
      },
      {
        ruleBadge: 'Step 2 · Over-Inlining Trap: 32 KiB L1i Cache Eviction',
        leftTitle: 'I-CACHE THRASHING (> 32 KiB WORKING SET)',
        nodes: [
          { id: 'bloat', label: 'Bloated Loop', sub: '48 KiB machine code', x: 24, y: 66, w: 142, tone: 'danger' },
          { id: 'l1i', label: '32 KiB L1i', sub: 'Evicts loop head!', x: 222, y: 66, w: 138, tone: 'danger' },
          { id: 'stall', label: 'Frontend Stall', sub: '+28% L1i misses', x: 112, y: 196, w: 162, tone: 'danger' },
        ],
        edges: [
          { fromX: 166, fromY: 94, toX: 220, toY: 94, label: 'overflow', tone: 'danger' },
          { fromX: 286, fromY: 124, toX: 214, toY: 194, label: 'causes', tone: 'danger' },
        ],
        rightTitle: 'DIAGNOSTIC TELEMETRY',
        rows: [
          { key: 'Footprint', value: '48 KiB > 32 KiB L1i (thrashing)', tone: 'danger' },
          { key: 'L1i Misses', value: 'Spikes from 0.2% to 8.4% of cycles', tone: 'danger' },
          { key: 'Clang Audit', value: '-Rpass=inline logs cost vs threshold', tone: 'accent' },
          { key: 'Fix', value: '[[gnu::cold]] / noinline or PGO/MLGO', tone: 'ok' },
        ],
        codeLines: [
          '// remark: cold_parse inlined (cost=190, threshold=225)',
          '// Without PGO, compiler guesses profitability statically!',
          '// L1i misses wipe out saved call/ret overhead 10x over.',
        ],
        summary:
          'Inlining cold helpers bloats hot loops past the 32 KiB L1i cache and uop cache—turning saved call overhead into costly instruction-fetch stalls!',
        bannerTone: 'warn',
      },
      {
        ruleBadge: 'Step 3 · Production Fix: PGO + MLGO + Cold Outlining',
        leftTitle: 'PGO / MLGO SELECTIVE INLINING',
        nodes: [
          { id: 'hot', label: 'Hot Callees', sub: 'Inlined + DCE', x: 24, y: 66, w: 138, tone: 'ok' },
          { id: 'cold', label: 'cold_parse()', sub: 'Outlined (.text.cold)', x: 216, y: 66, w: 146, tone: 'ok' },
          { id: 'l1i_ok', label: '14 KiB Loop', sub: '100% L1i + uop hit', x: 112, y: 196, w: 162, tone: 'ok' },
        ],
        edges: [
          { fromX: 162, fromY: 94, toX: 214, toY: 94, label: 'split', tone: 'ok' },
          { fromX: 100, fromY: 124, toX: 166, toY: 194, label: 'fits L1i', tone: 'ok' },
        ],
        rightTitle: 'STAFF PRODUCTION OUTCOME',
        rows: [
          { key: 'MLGO / PGO', value: 'Prunes cold inlines; boosts hot ones', tone: 'ok' },
          { key: 'I-Cache Fit', value: 'Loop drops 48 KiB -> 14 KiB (<32 KiB)', tone: 'ok' },
          { key: 'ThinLTO + WPD', value: 'Fast parallel link + cross-TU WPD', tone: 'ok' },
          { key: 'Binary Size', value: '-8% to -15% .text vs static -O3', tone: 'accent' },
        ],
        codeLines: [
          'clang++ -O2 -flto=thin -fwhole-program-vtables -fprofile-use=p',
          '// MLGO / PGO keeps hot loops compact inside 32 KiB L1i!',
        ],
        summary:
          'Combining ThinLTO summaries with PGO or MLGO preserves hot-loop I-cache locality while retaining cross-TU inlining and devirtualization.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Excessive inlining overflows 32 KiB L1i caches; ThinLTO scales via compact summaries (omitting global alias graphs) and pairs with PGO/MLGO to curb bloat.',
  },
};

export function IpaPointsToLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('andersen-vs-steensgaard');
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
        containerRef.current.querySelectorAll('.ipa-lab-anim'),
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
      title="IPA, Points-To Lattices, Devirtualization & ThinLTO Simulator"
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
            aria-label={`Interactive IPA and points-to graph simulator for ${preset.title}`}
          >
            <defs>
              <marker id="ipa-lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="ipa-lab-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="ipa-lab-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="ipa-lab-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {/* Left Panel: Points-To / Call Graph */}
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

            {current.edges.map((edge, idx) => {
              const color =
                edge.tone === 'ok'
                  ? 'var(--ok)'
                  : edge.tone === 'warn'
                  ? 'var(--warn)'
                  : edge.tone === 'danger'
                  ? 'var(--danger)'
                  : 'var(--accent)';
              const mx = (edge.fromX + edge.toX) / 2;
              const my = (edge.fromY + edge.toY) / 2;
              const pillW = Math.max(42, edge.label.length * 5.2 + 14);
              const isHoriz = Math.abs(edge.fromY - edge.toY) < 16;
              const pillY = isHoriz ? my - 23 : my - 8;
              return (
                <g key={`edge-${idx}`} className="ipa-lab-anim">
                  <line
                    x1={edge.fromX}
                    y1={edge.fromY}
                    x2={edge.toX}
                    y2={edge.toY}
                    stroke={color}
                    strokeWidth="2"
                    strokeDasharray={edge.dashed ? '4 3' : undefined}
                    markerEnd={`url(#ipa-lab-arr-${edge.tone})`}
                  />
                  <rect
                    x={mx - pillW / 2}
                    y={pillY}
                    width={pillW}
                    height={16}
                    rx={5}
                    fill="var(--bg-elevated)"
                    stroke={color}
                    strokeWidth="1.1"
                  />
                  <text
                    x={mx}
                    y={pillY + 11}
                    textAnchor="middle"
                    fontSize="7.4"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={color}
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {current.nodes.map((n) => {
              const st = toneStyle(n.tone);
              return (
                <g key={n.id} className="ipa-lab-anim">
                  <rect
                    x={n.x}
                    y={n.y}
                    width={n.w}
                    height={56}
                    rx={8}
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth="1.6"
                  />
                  <text
                    x={n.x + n.w / 2}
                    y={n.y + 22}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {n.label}
                  </text>
                  <text
                    x={n.x + n.w / 2}
                    y={n.y + 40}
                    textAnchor="middle"
                    fontSize="7.6"
                    fontFamily="var(--font-mono)"
                    fill={st.text}
                  >
                    {n.sub}
                  </text>
                </g>
              );
            })}

            {/* Right Top Panel */}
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
                <g key={`${row.key}-${idx}`} className="ipa-lab-anim">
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
                    fontSize="8"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {row.value}
                  </text>
                </g>
              );
            })}

            {/* Right Bottom Panel */}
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
              IR TRACE &amp; OPTIMIZER INVARIANT
            </text>

            {current.codeLines.map((line, idx) => (
              <text
                key={`${line}-${idx}`}
                x={410}
                y={224 + idx * 16}
                fontSize="8.4"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
                className="ipa-lab-anim"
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
              fontSize="7.9"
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
                      : 'Prediction differed — inspect points-to sets & call targets above'}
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
