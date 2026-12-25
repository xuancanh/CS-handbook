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

type PresetId = 'pratt-arith' | 'pratt-assign' | 'lr-dangling-else' | 'lr-expr-prec';
type ParserMode = 'pratt' | 'lr';

interface PredictionOption {
  id: string;
  label: string;
}

interface TreeNodeVis {
  id: string;
  label: string;
  sub?: string;
  x: number; // relative to right panel (0..400)
  y: number; // relative to right panel (0..242)
  tone?: 'accent' | 'ok' | 'warn' | 'purple';
}

interface TreeEdgeVis {
  from: string;
  to: string;
}

interface StepSnapshot {
  cursorIdx: number; // index into tokens
  lookahead: string;
  ruleBadge: string;
  stackFrames: Array<{ title: string; detail: string; tone?: 'accent' | 'ok' | 'warn' }>;
  nodes: TreeNodeVis[];
  edges: TreeEdgeVis[];
  summary: string;
  bannerTone?: 'normal' | 'ok' | 'warn';
}

interface ParserPreset {
  id: PresetId;
  mode: ParserMode;
  shortLabel: string;
  title: string;
  specLine: string;
  tokens: string[];
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  steps: [StepSnapshot, StepSnapshot, StepSnapshot, StepSnapshot];
  verdict: string;
}

const PRESETS: Record<PresetId, ParserPreset> = {
  'pratt-arith': {
    id: 'pratt-arith',
    mode: 'pratt',
    shortLabel: '1. Pratt: 1 + 2 * 3 ^ 2',
    title: 'Pratt Top-Down Precedence Climbing',
    specLine: '+ (11,12) left · * (13,14) left · ^ (21,20) right',
    tokens: ['1', '+', '2', '*', '3', '^', '2', 'EOF'],
    question: 'Which operator becomes the root of the parsed Abstract Syntax Tree (AST)?',
    options: [
      { id: 'plus-root', label: '+ at root: 1 + (2 * (3 ^ 2))' },
      { id: 'mul-root', label: '* at root: (1 + 2) * (3 ^ 2)' },
      { id: 'pow-root', label: '^ at root: ((1 + 2) * 3) ^ 2' },
    ],
    correctOptionId: 'plus-root',
    steps: [
      {
        cursorIdx: 0,
        lookahead: '1',
        ruleBadge: 'Call expr_bp(0) — predict AST root first',
        stackFrames: [
          { title: 'expr_bp(min_bp = 0)', detail: 'nud("1") → lhs = Lit(1)', tone: 'accent' },
        ],
        nodes: [{ id: 'n1', label: '1', x: 110, y: 120, tone: 'accent' }],
        edges: [],
        summary:
          'Predict first! The parser starts at min_bp = 0, consumes prefix atom 1, and inspects lookahead "+". Which operator ends up at the AST root?',
      },
      {
        cursorIdx: 1,
        lookahead: '+',
        ruleBadge: 'lbp("+")=11 >= 0 → take "+", recurse rbp=12',
        stackFrames: [
          { title: 'expr_bp(min_bp = 0)', detail: 'lhs = 1, op = "+" (rbp=12)', tone: 'accent' },
          { title: 'expr_bp(min_bp = 12)', detail: 'nud("2") → lhs = Lit(2)', tone: 'ok' },
        ],
        nodes: [
          { id: 'plus', label: '+', sub: 'root', x: 200, y: 42, tone: 'ok' },
          { id: 'n1', label: '1', x: 110, y: 116, tone: 'accent' },
          { id: 'n2', label: '2', x: 290, y: 116, tone: 'accent' },
        ],
        edges: [
          { from: 'plus', to: 'n1' },
          { from: 'plus', to: 'n2' },
        ],
        summary:
          'Because "+" has left binding power 11 >= 0, the outer loop takes "+" and spawns a recursive RHS call with min_bp = 12.',
      },
      {
        cursorIdx: 3,
        lookahead: '*',
        ruleBadge: 'lbp("*")=13 >= 12 → bind "*"; lbp("^")=21 >= 14',
        stackFrames: [
          { title: 'expr_bp(0)', detail: 'waiting on "+" RHS (rbp=12)', tone: 'accent' },
          { title: 'expr_bp(12)', detail: 'lhs = 2, op = "*" (rbp=14)', tone: 'accent' },
          { title: 'expr_bp(14)', detail: 'lhs = 3, op = "^" (rbp=20)', tone: 'ok' },
        ],
        nodes: [
          { id: 'plus', label: '+', x: 190, y: 34, tone: 'ok' },
          { id: 'n1', label: '1', x: 96, y: 100 },
          { id: 'mul', label: '*', x: 274, y: 100, tone: 'accent' },
          { id: 'n2', label: '2', x: 210, y: 162 },
          { id: 'pow', label: '^', x: 322, y: 162, tone: 'purple' },
          { id: 'n3', label: '3', x: 280, y: 212 },
          { id: 'n2b', label: '2', x: 356, y: 212 },
        ],
        edges: [
          { from: 'plus', to: 'n1' },
          { from: 'plus', to: 'mul' },
          { from: 'mul', to: 'n2' },
          { from: 'mul', to: 'pow' },
          { from: 'pow', to: 'n3' },
          { from: 'pow', to: 'n2b' },
        ],
        summary:
          'At min_bp = 12, "*" (lbp 13) binds tighter than "+". Inside "*" (min_bp = 14), "^" (lbp 21) binds tighter still—pushing 3 ^ 2 deepest.',
      },
      {
        cursorIdx: 7,
        lookahead: 'EOF',
        ruleBadge: 'lbp(EOF) = 0 < every active min_bp → unwind stack',
        stackFrames: [
          { title: 'expr_bp(0) returned', detail: '1 + (2 * (3 ^ 2))', tone: 'ok' },
        ],
        nodes: [
          { id: 'plus', label: '+', sub: 'root', x: 190, y: 34, tone: 'ok' },
          { id: 'n1', label: '1', x: 96, y: 100 },
          { id: 'mul', label: '*', x: 274, y: 100, tone: 'accent' },
          { id: 'n2', label: '2', x: 210, y: 162 },
          { id: 'pow', label: '^', x: 322, y: 162, tone: 'purple' },
          { id: 'n3', label: '3', x: 280, y: 212 },
          { id: 'n2b', label: '2', x: 356, y: 212 },
        ],
        edges: [
          { from: 'plus', to: 'n1' },
          { from: 'plus', to: 'mul' },
          { from: 'mul', to: 'n2' },
          { from: 'mul', to: 'pow' },
          { from: 'pow', to: 'n3' },
          { from: 'pow', to: 'n2b' },
        ],
        summary:
          'At EOF (lbp 0), every inner loop exits and returns its subtree. "+" sits at the root because its rbp=12 yielded to higher-precedence "*" and "^".',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Root is "+"; AST = (+ 1 (* 2 (^ 3 2))) = 19.',
  },
  'pratt-assign': {
    id: 'pratt-assign',
    mode: 'pratt',
    shortLabel: '2. Pratt Right-Assoc: a = b = c + 1',
    title: 'Asymmetric Binding Power for Right-Associativity',
    specLine: '= has (lbp = 2, rbp = 1) · + has (lbp = 11, rbp = 12)',
    tokens: ['a', '=', 'b', '=', 'c', '+', '1', 'EOF'],
    question: 'Why does rbp("=") = 1 < lbp("=") = 2 make a = b = c + 1 valid?',
    options: [
      { id: 'right-assoc', label: 'Inner = sees lbp(2) >= min_bp(1), grouping a = (b = (c + 1))' },
      { id: 'left-assoc', label: 'Outer = exits first, grouping (a = b) = (c + 1)' },
      { id: 'plus-root', label: '+ binds loosest, grouping (a = b = c) + 1' },
    ],
    correctOptionId: 'right-assoc',
    steps: [
      {
        cursorIdx: 0,
        lookahead: 'a',
        ruleBadge: 'Call expr_bp(0) — predict chained "=" grouping',
        stackFrames: [
          { title: 'expr_bp(0)', detail: 'nud("a") → lhs = Ident(a)', tone: 'accent' },
        ],
        nodes: [{ id: 'a', label: 'a', x: 110, y: 120, tone: 'accent' }],
        edges: [],
        summary:
          'Assignment "=" has asymmetric binding power (lbp = 2, rbp = 1), whereas "+" has (11, 12). Predict how the two "=" operators associate.',
      },
      {
        cursorIdx: 1,
        lookahead: '=',
        ruleBadge: 'lbp("=")=2 >= 0 → take "=", recurse min_bp=1',
        stackFrames: [
          { title: 'expr_bp(0)', detail: 'lhs = a, op = "=" (rbp=1)', tone: 'accent' },
          { title: 'expr_bp(1)', detail: 'nud("b") → lhs = Ident(b)', tone: 'ok' },
        ],
        nodes: [
          { id: 'eq1', label: '=', x: 170, y: 42, tone: 'ok' },
          { id: 'a', label: 'a', x: 96, y: 114 },
          { id: 'b', label: 'b', x: 244, y: 114, tone: 'accent' },
        ],
        edges: [
          { from: 'eq1', to: 'a' },
          { from: 'eq1', to: 'b' },
        ],
        summary:
          'The first "=" recurses with min_bp = rbp("=") = 1 (one LOWER than lbp = 2). This is the trick that creates right-associativity.',
      },
      {
        cursorIdx: 3,
        lookahead: '=',
        ruleBadge: 'lbp("=")=2 >= 1 → second "=" nests on RHS',
        stackFrames: [
          { title: 'expr_bp(0)', detail: 'waiting on first "=" RHS', tone: 'accent' },
          { title: 'expr_bp(1)', detail: 'lhs = b, op = "=" (rbp=1)', tone: 'ok' },
          { title: 'expr_bp(1) [inner]', detail: 'nud("c") → sees "+" (lbp=11 >= 1)', tone: 'accent' },
        ],
        nodes: [
          { id: 'eq1', label: '=', x: 148, y: 34, tone: 'ok' },
          { id: 'a', label: 'a', x: 76, y: 98 },
          { id: 'eq2', label: '=', x: 228, y: 98, tone: 'accent' },
          { id: 'b', label: 'b', x: 168, y: 160 },
          { id: 'plus', label: '+', x: 296, y: 160, tone: 'purple' },
          { id: 'c', label: 'c', x: 256, y: 210 },
          { id: 'one', label: '1', x: 336, y: 210 },
        ],
        edges: [
          { from: 'eq1', to: 'a' },
          { from: 'eq1', to: 'eq2' },
          { from: 'eq2', to: 'b' },
          { from: 'eq2', to: 'plus' },
          { from: 'plus', to: 'c' },
          { from: 'plus', to: 'one' },
        ],
        summary:
          'Because lbp("=") = 2 >= min_bp = 1, the inner call steals the second "=" and then "+" (lbp 11 >= 1) steals c + 1 onto its RHS.',
      },
      {
        cursorIdx: 7,
        lookahead: 'EOF',
        ruleBadge: 'lbp(EOF) = 0 < 1 → unwind right-associated chain',
        stackFrames: [
          { title: 'expr_bp(0) returned', detail: 'a = (b = (c + 1))', tone: 'ok' },
        ],
        nodes: [
          { id: 'eq1', label: '=', sub: 'outer', x: 148, y: 34, tone: 'ok' },
          { id: 'a', label: 'a', x: 76, y: 98 },
          { id: 'eq2', label: '=', sub: 'inner', x: 228, y: 98, tone: 'accent' },
          { id: 'b', label: 'b', x: 168, y: 160 },
          { id: 'plus', label: '+', x: 296, y: 160, tone: 'purple' },
          { id: 'c', label: 'c', x: 256, y: 210 },
          { id: 'one', label: '1', x: 336, y: 210 },
        ],
        edges: [
          { from: 'eq1', to: 'a' },
          { from: 'eq1', to: 'eq2' },
          { from: 'eq2', to: 'b' },
          { from: 'eq2', to: 'plus' },
          { from: 'plus', to: 'c' },
          { from: 'plus', to: 'one' },
        ],
        summary:
          'With rbp < lbp, operators nest rightward without needing right-recursive grammar hacks. With rbp > lbp (+ has 11, 12), operators nest leftward.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Right-associated AST: (= a (= b (+ c 1))).',
  },
  'lr-dangling-else': {
    id: 'lr-dangling-else',
    mode: 'lr',
    shortLabel: '3. LR(1) Dangling Else Conflict',
    title: 'LR(1) Shift-Reduce Conflict: Dangling Else',
    specLine: 'Grammar: S → if E then S | if E then S else S | s',
    tokens: ['if', 'c1', 'then', 'if', 'c2', 'then', 's1', 'else', 's2'],
    question: 'With stack [if c1 then, if c2 then S] and lookahead "else", how do standard LR generators resolve the conflict?',
    options: [
      { id: 'shift', label: 'Shift "else" (binds else to nearest inner "if c2")' },
      { id: 'reduce', label: 'Reduce S → if c2 then S (binds else to outer "if c1")' },
      { id: 'error', label: 'Panic-mode drop "else" as a syntax error' },
    ],
    correctOptionId: 'shift',
    steps: [
      {
        cursorIdx: 6,
        lookahead: 'else',
        ruleBadge: 'Stack [..., if c2 then S]; lookahead = "else"',
        stackFrames: [
          { title: 'State 4 (outer)', detail: 'if c1 then • S', tone: 'accent' },
          { title: 'State 9 (inner)', detail: 'if c2 then S •  [FOLLOW: else, EOF]', tone: 'warn' },
        ],
        nodes: [
          { id: 'if1', label: 'if c1', x: 140, y: 42, tone: 'accent' },
          { id: 'if2', label: 'if c2', x: 240, y: 112, tone: 'warn' },
          { id: 's1', label: 's1', x: 184, y: 182 },
          { id: 'qm', label: 'else ?', x: 296, y: 182, tone: 'warn' },
        ],
        edges: [
          { from: 'if1', to: 'if2' },
          { from: 'if2', to: 's1' },
          { from: 'if2', to: 'qm' },
        ],
        summary:
          'We reduced s1 → S inside the inner "if". Now State 9 has a Shift-Reduce conflict on lookahead "else": Shift else vs. Reduce inner "if". Predict the resolution!',
      },
      {
        cursorIdx: 7,
        lookahead: 'else',
        ruleBadge: 'CONFLICT on "else": Shift(s11) vs Reduce(S)',
        stackFrames: [
          { title: 'Option A: SHIFT "else"', detail: 'if c2 then S • else S  → attaches to inner if', tone: 'ok' },
          { title: 'Option B: REDUCE inner', detail: 'pops inner if → attaches else to outer if c1', tone: 'warn' },
        ],
        nodes: [
          { id: 'if1', label: 'if c1', x: 130, y: 42, tone: 'accent' },
          { id: 'if2', label: 'if c2', x: 240, y: 112, tone: 'warn' },
          { id: 's1', label: 's1', x: 182, y: 182 },
          { id: 'el', label: 'else ?', x: 298, y: 182, tone: 'warn' },
        ],
        edges: [
          { from: 'if1', to: 'if2' },
          { from: 'if2', to: 's1' },
          { from: 'if2', to: 'el' },
        ],
        summary:
          'Both actions are valid in the ambiguous CFG! Standard Yacc/Bison/Menhir LR tables resolve Shift-Reduce conflicts by preferring SHIFT.',
        bannerTone: 'warn',
      },
      {
        cursorIdx: 8,
        lookahead: 's2',
        ruleBadge: 'Action[9, else] = SHIFT → push else & s2 → S',
        stackFrames: [
          { title: 'State 4 (outer)', detail: 'if c1 then • S', tone: 'accent' },
          { title: 'State 11 (inner)', detail: 'if c2 then S else • S', tone: 'ok' },
          { title: 'Shift s2 → Reduce S', detail: 'completes inner if-then-else', tone: 'ok' },
        ],
        nodes: [
          { id: 'if1', label: 'if c1', x: 140, y: 42, tone: 'accent' },
          { id: 'if2', label: 'if c2', x: 240, y: 112, tone: 'ok' },
          { id: 's1', label: 's1', x: 182, y: 182 },
          { id: 's2', label: 'else s2', x: 298, y: 182, tone: 'ok' },
        ],
        edges: [
          { from: 'if1', to: 'if2' },
          { from: 'if2', to: 's1' },
          { from: 'if2', to: 's2' },
        ],
        summary:
          'Shifting "else" keeps the inner "if c2" open on the stack, so s2 attaches to "if c2" when reduced.',
      },
      {
        cursorIdx: 8,
        lookahead: 'EOF',
        ruleBadge: 'Reduce inner if-else → reduce outer if → ACCEPT',
        stackFrames: [
          { title: 'State 0 → ACCEPT', detail: 'if c1 then (if c2 then s1 else s2)', tone: 'ok' },
        ],
        nodes: [
          { id: 'if1', label: 'if c1', sub: 'outer', x: 140, y: 42, tone: 'ok' },
          { id: 'if2', label: 'if c2', sub: 'inner', x: 240, y: 112, tone: 'ok' },
          { id: 's1', label: 's1', x: 182, y: 182 },
          { id: 's2', label: 'else s2', x: 298, y: 182, tone: 'ok' },
        ],
        edges: [
          { from: 'if1', to: 'if2' },
          { from: 'if2', to: 's1' },
          { from: 'if2', to: 's2' },
        ],
        summary:
          'Preferring SHIFT resolves the dangling-else conflict cleanly in favor of the nearest enclosing "if", matching C/Java/Python/Rust semantics.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Action = SHIFT "else" → binds else to innermost "if c2".',
  },
  'lr-expr-prec': {
    id: 'lr-expr-prec',
    mode: 'lr',
    shortLabel: '4. LALR(1) Precedence: id + id * id',
    title: 'LALR(1) Shift-Reduce Table with %left Declarations',
    specLine: 'Ambiguous E → E + E | E * E | id  with %left "+", %left "*"',
    tokens: ['id₁', '+', 'id₂', '*', 'id₃', 'EOF'],
    question: 'When stack has [E₁, +, E₂] and lookahead is "*", which action preserves * > + precedence?',
    options: [
      { id: 'shift-star', label: 'SHIFT "*" (delays + reduction until E₂ * E₃ completes)' },
      { id: 'reduce-plus', label: 'REDUCE E → E₁ + E₂ immediately before shifting "*"' },
      { id: 'shift-eof', label: 'ACCEPT early without consuming id₃' },
    ],
    correctOptionId: 'shift-star',
    steps: [
      {
        cursorIdx: 2,
        lookahead: '*',
        ruleBadge: 'Stack [E₁, +, E₂], lookahead "*" — predict action',
        stackFrames: [
          { title: 'Stack Bottom → Top', detail: 'State 0: E₁  |  State 3: +  |  State 5: E₂', tone: 'accent' },
          { title: 'State 5 Conflict on "*"', detail: 'Item: E → E + E •  vs  E → E • * E', tone: 'warn' },
        ],
        nodes: [
          { id: 'e1', label: 'E₁ (id₁)', x: 100, y: 120 },
          { id: 'plus', label: '+', x: 190, y: 120, tone: 'accent' },
          { id: 'e2', label: 'E₂ (id₂)', x: 280, y: 120 },
        ],
        edges: [],
        summary:
          'id₁ reduced to E₁, "+" shifted, id₂ reduced to E₂. Now State 5 sees lookahead "*". Predict whether the LALR(1) table Shifts "*" or Reduces "+".',
      },
      {
        cursorIdx: 3,
        lookahead: '*',
        ruleBadge: 'prec("*") > prec("+") → Action[5, "*"] = SHIFT(State 6)',
        stackFrames: [
          { title: 'Precedence Rule', detail: '%left "*" > %left "+" → SHIFT "*" wins', tone: 'ok' },
          { title: 'New Stack', detail: '[E₁, +, E₂, *, (State 6)]', tone: 'accent' },
        ],
        nodes: [
          { id: 'plus', label: '+', x: 140, y: 46, tone: 'accent' },
          { id: 'e1', label: 'id₁', x: 76, y: 118 },
          { id: 'mul', label: '*', x: 230, y: 118, tone: 'ok' },
          { id: 'e2', label: 'id₂', x: 176, y: 188 },
          { id: 'q', label: '?', x: 284, y: 188, tone: 'warn' },
        ],
        edges: [
          { from: 'plus', to: 'e1' },
          { from: 'plus', to: 'mul' },
          { from: 'mul', to: 'e2' },
          { from: 'mul', to: 'q' },
        ],
        summary:
          'Because "*" has higher declared precedence than the pending rule E → E + E, the table generator drops the Reduce entry and keeps SHIFT "*".',
      },
      {
        cursorIdx: 4,
        lookahead: 'EOF',
        ruleBadge: 'Shift id₃ → Reduce E₃ → Reduce E₂ * E₃',
        stackFrames: [
          { title: 'Reduce 1', detail: 'id₃ → E₃', tone: 'accent' },
          { title: 'Reduce 2', detail: '[E₂, *, E₃] → E (multiplication subtree)', tone: 'ok' },
        ],
        nodes: [
          { id: 'plus', label: '+', x: 140, y: 46, tone: 'accent' },
          { id: 'e1', label: 'id₁', x: 76, y: 118 },
          { id: 'mul', label: '*', x: 230, y: 118, tone: 'ok' },
          { id: 'e2', label: 'id₂', x: 176, y: 188 },
          { id: 'e3', label: 'id₃', x: 284, y: 188, tone: 'ok' },
        ],
        edges: [
          { from: 'plus', to: 'e1' },
          { from: 'plus', to: 'mul' },
          { from: 'mul', to: 'e2' },
          { from: 'mul', to: 'e3' },
        ],
        summary:
          'Bottom-up reduction collapses [E₂, *, E₃] into a single E handle first, leaving [E₁, +, E] on the stack.',
      },
      {
        cursorIdx: 5,
        lookahead: 'EOF',
        ruleBadge: 'Lookahead = EOF → Reduce [E₁, +, E] → E → ACCEPT',
        stackFrames: [
          { title: 'Final Stack', detail: '[E] + Lookahead EOF → ACCEPT ✓', tone: 'ok' },
        ],
        nodes: [
          { id: 'plus', label: '+', sub: 'root', x: 140, y: 46, tone: 'ok' },
          { id: 'e1', label: 'id₁', x: 76, y: 118 },
          { id: 'mul', label: '*', x: 230, y: 118, tone: 'ok' },
          { id: 'e2', label: 'id₂', x: 176, y: 188 },
          { id: 'e3', label: 'id₃', x: 284, y: 188 },
        ],
        edges: [
          { from: 'plus', to: 'e1' },
          { from: 'plus', to: 'mul' },
          { from: 'mul', to: 'e2' },
          { from: 'mul', to: 'e3' },
        ],
        summary:
          'With EOF as lookahead, E → E + E reduces last. Notice how LR precedence rules encode the same tree as Pratt binding powers, via table disambiguation!',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Action = SHIFT "*" → reduces (id₂ * id₃) before (id₁ + E).',
  },
};

const STEP_LABELS = ['0. Predict', '1. Decision', '2. Build Subtree', '3. Unwind & Verdict'] as const;

export function PrattAndLrParserLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('pratt-arith');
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
        '.parser-lab-anim',
        { opacity: 0.5, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  // Token ribbon geometry inside 840x340 viewBox
  const tokenCount = preset.tokens.length;
  const ribbonLeft = 24;
  const ribbonWidth = 792;
  const tokGap = 8;
  const tokWidth = Math.floor((ribbonWidth - tokGap * (tokenCount - 1)) / tokenCount);

  const toneColor = (tone?: 'accent' | 'ok' | 'warn' | 'purple') => {
    if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
    if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
    if (tone === 'purple') return { fill: 'var(--purple-soft)', stroke: 'var(--purple)' };
    if (tone === 'accent') return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
    return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)' };
  };

  return (
    <CustomLab
      title="Interactive Parser Lab: Pratt Binding Power vs. LR(1)/LALR(1) Shift-Reduce"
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

        {/* POE Prediction Prompt (always visible at Step 0, or shows locked choice afterwards) */}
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

        {/* Visualization SVG */}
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
            aria-label={`Interactive parser trace for ${preset.title}`}
          >
            {/* Token Ribbon */}
            {preset.tokens.map((tok, idx) => {
              const x = ribbonLeft + idx * (tokWidth + tokGap);
              const isCursor = idx === current.cursorIdx;
              const isDone = idx < current.cursorIdx;
              return (
                <g key={`${tok}-${idx}`}>
                  <rect
                    x={x}
                    y={12}
                    width={tokWidth}
                    height={32}
                    rx={6}
                    fill={
                      isCursor
                        ? 'var(--accent-soft)'
                        : isDone
                        ? 'var(--ok-soft)'
                        : 'var(--bg-elevated)'
                    }
                    stroke={
                      isCursor
                        ? 'var(--accent)'
                        : isDone
                        ? 'var(--ok-border)'
                        : 'var(--border-strong)'
                    }
                    strokeWidth={isCursor ? 2 : 1.3}
                  />
                  <text
                    x={x + tokWidth / 2}
                    y={32}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {tok}
                  </text>
                </g>
              );
            })}

            {/* Lookahead Pill strictly below ribbon & strictly above panels */}
            {(() => {
              const cx = Math.min(
                740,
                Math.max(100, ribbonLeft + current.cursorIdx * (tokWidth + tokGap) + tokWidth / 2)
              );
              return (
                <g className="parser-lab-anim">
                  <rect
                    x={cx - 64}
                    y={50}
                    width={128}
                    height={20}
                    rx={10}
                    fill="var(--accent)"
                  />
                  <text
                    x={cx}
                    y={64}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="#ffffff"
                  >
                    lookahead: {current.lookahead}
                  </text>
                </g>
              );
            })()}

            {/* Left Panel: Call Stack / Parse Stack */}
            <rect
              x={20}
              y={80}
              width={384}
              height={248}
              rx={10}
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text
              x={36}
              y={102}
              fontSize="11"
              fontWeight="700"
              fill="var(--text-muted)"
            >
              {preset.mode === 'pratt'
                ? 'RECURSION CALL STACK (expr_bp FRAMES)'
                : 'LR SHIFT-REDUCE STACK & TABLE STATE'}
            </text>

            {current.stackFrames.map((frame, i) => {
              const fy = 114 + i * 52;
              const palette = toneColor(frame.tone);
              return (
                <g key={`${frame.title}-${i}`} className="parser-lab-anim">
                  <rect
                    x={34}
                    y={fy}
                    width={356}
                    height={44}
                    rx={7}
                    fill={palette.fill}
                    stroke={palette.stroke}
                    strokeWidth="1.5"
                  />
                  <text
                    x={46}
                    y={fy + 18}
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {frame.title}
                  </text>
                  <text
                    x={46}
                    y={fy + 34}
                    fontSize="10.2"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {frame.detail}
                  </text>
                </g>
              );
            })}

            {/* Rule / Action strip cleanly pinned in dedicated footer */}
            <rect
              x={34}
              y={282}
              width={356}
              height={34}
              rx={6}
              fill="var(--bg-elevated)"
              stroke="var(--accent-border)"
            />
            <text
              x={212}
              y={303}
              textAnchor="middle"
              fontSize="9.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--accent)"
            >
              {current.ruleBadge}
            </text>

            {/* Right Panel: Constructed AST */}
            <g transform="translate(420, 80)">
              <rect
                x={0}
                y={0}
                width={400}
                height={248}
                rx={10}
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.5"
              />
              <text
                x={16}
                y={22}
                fontSize="11"
                fontWeight="700"
                fill="var(--text-muted)"
              >
                SYNTAX TREE CONSTRUCTION
              </text>

              {/* Tree Edges */}
              {current.edges.map((edge, idx) => {
                const src = current.nodes.find((n) => n.id === edge.from);
                const dst = current.nodes.find((n) => n.id === edge.to);
                if (!src || !dst) return null;
                return (
                  <line
                    key={`${edge.from}-${edge.to}-${idx}`}
                    className="parser-lab-anim"
                    x1={src.x}
                    y1={src.y + 15}
                    x2={dst.x}
                    y2={dst.y - 15}
                    stroke="var(--border-strong)"
                    strokeWidth="1.8"
                  />
                );
              })}

              {/* Tree Nodes */}
              {current.nodes.map((node) => {
                const palette = toneColor(node.tone);
                return (
                  <g key={node.id} className="parser-lab-anim">
                    <rect
                      x={node.x - 32}
                      y={node.y - 15}
                      width={64}
                      height={30}
                      rx={7}
                      fill={palette.fill}
                      stroke={palette.stroke}
                      strokeWidth="1.6"
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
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
                      : 'Prediction differed — compare binding powers / shift rule above'}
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
