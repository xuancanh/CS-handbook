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

type PresetId = 'nfa-dfa-abb' | 'nfa-blowup' | 'll1-first-follow' | 'll1-dangling-else';

interface PredictionOption {
  id: string;
  label: string;
}

interface AutomataNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  accepting?: boolean;
  active?: boolean;
  tone?: 'accent' | 'ok' | 'warn' | 'purple' | 'danger';
}

interface AutomataEdge {
  from: string;
  to: string;
  label: string;
  curved?: 'up' | 'down' | 'self';
  highlight?: boolean;
}

interface Ll1Cell {
  nt: string;
  term: string;
  prod: string;
  conflict?: boolean;
}

interface LabStepSnapshot {
  badge: string;
  summary: string;
  bannerTone?: 'normal' | 'ok' | 'warn' | 'danger';
  // Automata mode fields
  nfaNodes?: AutomataNode[];
  nfaEdges?: AutomataEdge[];
  dfaNodes?: AutomataNode[];
  dfaEdges?: AutomataEdge[];
  subsetRows?: Array<{ state: string; subset: string; onA: string; onB: string }>;
  // LL(1) mode fields
  firstSets?: Array<{ nt: string; set: string }>;
  followSets?: Array<{ nt: string; set: string }>;
  ll1Cells?: Ll1Cell[];
}

interface LabPreset {
  id: PresetId;
  mode: 'automata' | 'll1';
  shortLabel: string;
  title: string;
  specLine: string;
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  verdict: string;
  ll1Terminals?: string[];
  ll1NonTerminals?: string[];
  grammarLines?: string[];
  steps: [LabStepSnapshot, LabStepSnapshot, LabStepSnapshot, LabStepSnapshot];
}

const STEP_LABELS = [
  '0. Predict',
  '1. Expand / FIRST',
  '2. Build / FOLLOW',
  '3. Table & Verdict',
] as const;

const PRESETS: Record<PresetId, LabPreset> = {
  'nfa-dfa-abb': {
    id: 'nfa-dfa-abb',
    mode: 'automata',
    shortLabel: '1. NFA → DFA: (a|b)*abb',
    title: 'Rabin–Scott Subset Construction on (a|b)*abb',
    specLine: 'NFA states Q = {q0, q1, q2, q3*} · Alphabet Σ = {a, b}',
    question:
      'Starting from ε-closure({q0}), how many reachable Deterministic Finite Automaton (DFA) states does subset construction produce?',
    options: [
      { id: '3', label: '3 DFA states' },
      { id: '4', label: '4 DFA states' },
      { id: '8', label: '8 DFA states (2^3)' },
      { id: '16', label: '16 DFA states (2^4)' },
    ],
    correctOptionId: '4',
    verdict:
      '4 reachable DFA states out of 2^4 = 16 subsets: A={0}, B={0,1}, C={0,2}, D={0,3}* — deterministic O(|T|) scan.',
    steps: [
      {
        badge: 'Inspect NFA & predict reachable DFA state count',
        summary:
          'Predict first! Inspect the 4-state Nondeterministic Finite Automaton (NFA) for (a|b)*abb. State q0 can loop on a,b AND guess entering q1 on a. How many distinct subsets will Rabin–Scott reach?',
        nfaNodes: [
          { id: 'q0', label: 'q0', x: 64, y: 102, active: true, tone: 'accent' },
          { id: 'q1', label: 'q1', x: 162, y: 102 },
          { id: 'q2', label: 'q2', x: 260, y: 102 },
          { id: 'q3', label: 'q3', x: 356, y: 102, accepting: true },
        ],
        nfaEdges: [
          { from: 'q0', to: 'q0', label: 'a, b', curved: 'self' },
          { from: 'q0', to: 'q1', label: 'a' },
          { from: 'q1', to: 'q2', label: 'b' },
          { from: 'q2', to: 'q3', label: 'b' },
        ],
        dfaNodes: [{ id: 'A', label: 'A', sub: '{0}', x: 76, y: 102, active: true, tone: 'accent' }],
        dfaEdges: [],
        subsetRows: [{ state: 'A (start)', subset: '{q0}', onA: '?', onB: '?' }],
      },
      {
        badge: 'Expand A={q0} on inputs a and b',
        summary:
          'From A={q0}: move(A, a) = {q0, q1} creates new DFA state B. move(A, b) = {q0} loops right back to A.',
        nfaNodes: [
          { id: 'q0', label: 'q0', x: 64, y: 102, active: true, tone: 'accent' },
          { id: 'q1', label: 'q1', x: 162, y: 102, active: true, tone: 'ok' },
          { id: 'q2', label: 'q2', x: 260, y: 102 },
          { id: 'q3', label: 'q3', x: 356, y: 102, accepting: true },
        ],
        nfaEdges: [
          { from: 'q0', to: 'q0', label: 'a, b', curved: 'self', highlight: true },
          { from: 'q0', to: 'q1', label: 'a', highlight: true },
          { from: 'q1', to: 'q2', label: 'b' },
          { from: 'q2', to: 'q3', label: 'b' },
        ],
        dfaNodes: [
          { id: 'A', label: 'A', sub: '{0}', x: 72, y: 102, tone: 'accent' },
          { id: 'B', label: 'B', sub: '{0,1}', x: 168, y: 102, active: true, tone: 'ok' },
        ],
        dfaEdges: [
          { from: 'A', to: 'A', label: 'b', curved: 'self' },
          { from: 'A', to: 'B', label: 'a', highlight: true },
        ],
        subsetRows: [
          { state: 'A (start)', subset: '{q0}', onA: 'B {0,1}', onB: 'A {0}' },
          { state: 'B', subset: '{q0,q1}', onA: '?', onB: '?' },
        ],
      },
      {
        badge: 'Expand B={q0,q1} and C={q0,q2}',
        summary:
          'From B={q0,q1}: on a stay at {q0,q1}=B; on b reach C={q0,q2}. From C={q0,q2}: on a return to B; on b reach accepting state D={q0,q3}*.',
        nfaNodes: [
          { id: 'q0', label: 'q0', x: 64, y: 102, active: true, tone: 'accent' },
          { id: 'q1', label: 'q1', x: 162, y: 102 },
          { id: 'q2', label: 'q2', x: 260, y: 102, active: true, tone: 'purple' },
          { id: 'q3', label: 'q3', x: 356, y: 102, accepting: true, active: true, tone: 'ok' },
        ],
        nfaEdges: [
          { from: 'q0', to: 'q0', label: 'a, b', curved: 'self' },
          { from: 'q0', to: 'q1', label: 'a' },
          { from: 'q1', to: 'q2', label: 'b', highlight: true },
          { from: 'q2', to: 'q3', label: 'b', highlight: true },
        ],
        dfaNodes: [
          { id: 'A', label: 'A', sub: '{0}', x: 64, y: 102, tone: 'accent' },
          { id: 'B', label: 'B', sub: '{0,1}', x: 160, y: 102, tone: 'accent' },
          { id: 'C', label: 'C', sub: '{0,2}', x: 256, y: 102, active: true, tone: 'purple' },
          { id: 'D', label: 'D', sub: '{0,3}', x: 354, y: 102, accepting: true, active: true, tone: 'ok' },
        ],
        dfaEdges: [
          { from: 'A', to: 'A', label: 'b', curved: 'self' },
          { from: 'A', to: 'B', label: 'a' },
          { from: 'B', to: 'B', label: 'a', curved: 'self' },
          { from: 'B', to: 'C', label: 'b', highlight: true },
          { from: 'C', to: 'B', label: 'a', curved: 'down' },
          { from: 'C', to: 'D', label: 'b', highlight: true },
        ],
        subsetRows: [
          { state: 'A (start)', subset: '{q0}', onA: 'B {0,1}', onB: 'A {0}' },
          { state: 'B', subset: '{q0,q1}', onA: 'B {0,1}', onB: 'C {0,2}' },
          { state: 'C', subset: '{q0,q2}', onA: 'B {0,1}', onB: 'D {0,3}*' },
          { state: 'D (accept)', subset: '{q0,q3}', onA: '?', onB: '?' },
        ],
      },
      {
        badge: 'Close D={q0,q3}* — worklist empty!',
        summary:
          'From D={q0,q3}*: move(D, a) = {q0,q1} = B and move(D, b) = {q0} = A. Worklist terminates with 4 reachable states (zero state blowup)!',
        bannerTone: 'ok',
        nfaNodes: [
          { id: 'q0', label: 'q0', x: 64, y: 102, tone: 'accent' },
          { id: 'q1', label: 'q1', x: 162, y: 102 },
          { id: 'q2', label: 'q2', x: 260, y: 102 },
          { id: 'q3', label: 'q3', x: 356, y: 102, accepting: true, tone: 'ok' },
        ],
        nfaEdges: [
          { from: 'q0', to: 'q0', label: 'a, b', curved: 'self' },
          { from: 'q0', to: 'q1', label: 'a' },
          { from: 'q1', to: 'q2', label: 'b' },
          { from: 'q2', to: 'q3', label: 'b' },
        ],
        dfaNodes: [
          { id: 'A', label: 'A', sub: '{0}', x: 64, y: 102, tone: 'accent' },
          { id: 'B', label: 'B', sub: '{0,1}', x: 160, y: 102, tone: 'accent' },
          { id: 'C', label: 'C', sub: '{0,2}', x: 256, y: 102, tone: 'purple' },
          { id: 'D', label: 'D', sub: '{0,3}', x: 354, y: 102, accepting: true, tone: 'ok' },
        ],
        dfaEdges: [
          { from: 'A', to: 'A', label: 'b', curved: 'self' },
          { from: 'A', to: 'B', label: 'a' },
          { from: 'B', to: 'B', label: 'a', curved: 'self' },
          { from: 'B', to: 'C', label: 'b' },
          { from: 'C', to: 'B', label: 'a', curved: 'down' },
          { from: 'C', to: 'D', label: 'b' },
          { from: 'D', to: 'A', label: 'b', curved: 'up', highlight: true },
        ],
        subsetRows: [
          { state: 'A (start)', subset: '{q0}', onA: 'B {0,1}', onB: 'A {0}' },
          { state: 'B', subset: '{q0,q1}', onA: 'B {0,1}', onB: 'C {0,2}' },
          { state: 'C', subset: '{q0,q2}', onA: 'B {0,1}', onB: 'D {0,3}*' },
          { state: 'D (accept)', subset: '{q0,q3}', onA: 'B {0,1}', onB: 'A {0}' },
        ],
      },
    ],
  },

  'nfa-blowup': {
    id: 'nfa-blowup',
    mode: 'automata',
    shortLabel: '2. 2^n Blowup: .*a..',
    title: 'Adversarial 2^n Subset Explosion: .*a.{2} over {a,b}',
    specLine: 'NFA states Q = {q0, q1, q2, q3*} · Checks if 3rd char from end == "a"',
    question:
      'How many DFA states are required at minimum to recognize L_3 = { w in {a,b}* | 3rd symbol from the end is "a" }?',
    options: [
      { id: '3', label: '3 DFA states' },
      { id: '4', label: '4 DFA states' },
      { id: '8', label: '8 DFA states (2^3)' },
      { id: '16', label: '16 DFA states (2^4)' },
    ],
    correctOptionId: '8',
    verdict:
      '2^3 = 8 minimal DFA states: the DFA must memorize a 3-bit sliding window of the last 3 characters (for .*a.{k}, 2^(k+1) states!).',
    steps: [
      {
        badge: 'Inspect 4-state NFA & predict minimal DFA size',
        summary:
          'Predict first! This tiny 4-state NFA accepts iff an "a" occurred exactly 3 positions from the end. Unlike a human scanning backwards, a forward DFA only sees bytes left-to-right.',
        nfaNodes: [
          { id: 'q0', label: 'q0', x: 64, y: 102, active: true, tone: 'accent' },
          { id: 'q1', label: 'q1', x: 162, y: 102 },
          { id: 'q2', label: 'q2', x: 260, y: 102 },
          { id: 'q3', label: 'q3', x: 356, y: 102, accepting: true },
        ],
        nfaEdges: [
          { from: 'q0', to: 'q0', label: 'a, b', curved: 'self' },
          { from: 'q0', to: 'q1', label: 'a' },
          { from: 'q1', to: 'q2', label: 'a, b' },
          { from: 'q2', to: 'q3', label: 'a, b' },
        ],
        dfaNodes: [{ id: 'S0', label: '000', sub: '{0}', x: 64, y: 102, active: true, tone: 'accent' }],
        dfaEdges: [],
        subsetRows: [{ state: 'S_000 (bbb)', subset: '{q0}', onA: '?', onB: '?' }],
      },
      {
        badge: 'Shift-register subset encoding (q1, q2, q3)',
        summary:
          'Because q0 always self-loops, every subset contains q0. Presence of (q1, q2, q3) forms a 3-bit shift register recording whether the last 3 chars were "a" (1) or "b" (0)!',
        nfaNodes: [
          { id: 'q0', label: 'q0', x: 64, y: 102, active: true, tone: 'accent' },
          { id: 'q1', label: 'q1', x: 162, y: 102, active: true, tone: 'warn' },
          { id: 'q2', label: 'q2', x: 260, y: 102, active: true, tone: 'purple' },
          { id: 'q3', label: 'q3', x: 356, y: 102, accepting: true },
        ],
        nfaEdges: [
          { from: 'q0', to: 'q0', label: 'a, b', curved: 'self' },
          { from: 'q0', to: 'q1', label: 'a', highlight: true },
          { from: 'q1', to: 'q2', label: 'a, b', highlight: true },
          { from: 'q2', to: 'q3', label: 'a, b' },
        ],
        dfaNodes: [
          { id: 'S0', label: '000', sub: '{0}', x: 64, y: 66, tone: 'accent' },
          { id: 'S1', label: '100', sub: '{0,1}', x: 164, y: 66, active: true, tone: 'warn' },
          { id: 'S2', label: '110', sub: '{0,1,2}', x: 274, y: 66, active: true, tone: 'purple' },
          { id: 'S3', label: '010', sub: '{0,2}', x: 274, y: 142, tone: 'accent' },
        ],
        dfaEdges: [
          { from: 'S0', to: 'S1', label: 'a', highlight: true },
          { from: 'S1', to: 'S2', label: 'a', highlight: true },
          { from: 'S1', to: 'S3', label: 'b' },
        ],
        subsetRows: [
          { state: 'S_000', subset: '{q0}', onA: 'S_100', onB: 'S_000' },
          { state: 'S_100', subset: '{q0,q1}', onA: 'S_110', onB: 'S_010' },
          { state: 'S_110', subset: '{q0,q1,q2}', onA: 'S_111*', onB: 'S_011*' },
          { state: 'S_010', subset: '{q0,q2}', onA: 'S_101*', onB: 'S_001*' },
        ],
      },
      {
        badge: 'All 8 subsets reachable (4 accepting when q3 ∈ S)',
        summary:
          'Reading a 3-symbol window populates all 2^3 = 8 bit-patterns {000..111}. Any subset with bit3=1 (q3 ∈ S) is accepting: S_001*, S_011*, S_101*, S_111*.',
        nfaNodes: [
          { id: 'q0', label: 'q0', x: 64, y: 102, active: true, tone: 'accent' },
          { id: 'q1', label: 'q1', x: 162, y: 102, active: true, tone: 'warn' },
          { id: 'q2', label: 'q2', x: 260, y: 102, active: true, tone: 'purple' },
          { id: 'q3', label: 'q3', x: 356, y: 102, accepting: true, active: true, tone: 'ok' },
        ],
        nfaEdges: [
          { from: 'q0', to: 'q0', label: 'a, b', curved: 'self' },
          { from: 'q0', to: 'q1', label: 'a' },
          { from: 'q1', to: 'q2', label: 'a, b' },
          { from: 'q2', to: 'q3', label: 'a, b', highlight: true },
        ],
        dfaNodes: [
          { id: 'A0', label: '000', x: 54, y: 58 },
          { id: 'A1', label: '100', x: 138, y: 58, tone: 'warn' },
          { id: 'A2', label: '010', x: 222, y: 58, tone: 'accent' },
          { id: 'A3', label: '110', x: 306, y: 58, tone: 'purple' },
          { id: 'B0', label: '001', x: 54, y: 142, accepting: true, tone: 'ok' },
          { id: 'B1', label: '101', x: 138, y: 142, accepting: true, tone: 'ok' },
          { id: 'B2', label: '011', x: 222, y: 142, accepting: true, tone: 'ok' },
          { id: 'B3', label: '111', x: 306, y: 142, accepting: true, tone: 'ok' },
        ],
        dfaEdges: [
          { from: 'A0', to: 'A1', label: 'a' },
          { from: 'A1', to: 'A3', label: 'a' },
          { from: 'A3', to: 'B3', label: 'a', highlight: true },
          { from: 'A2', to: 'B0', label: 'b' },
        ],
        subsetRows: [
          { state: 'Non-accepting (4)', subset: 'q3 ∉ S', onA: 'shift in 1', onB: 'shift in 0' },
          { state: 'Accepting (4)', subset: 'q3 ∈ S', onA: 'shift in 1', onB: 'shift in 0' },
        ],
      },
      {
        badge: 'Exponential lower bound proved (Myhill–Nerode)',
        summary:
          'Every pair of distinct 3-char strings u ≠ v can be separated by appending padding of length 0..2. For .*a.{20}, ANY equivalent DFA needs >= 2^21 = 2,097,152 states!',
        bannerTone: 'warn',
        nfaNodes: [
          { id: 'q0', label: 'q0', x: 64, y: 102, tone: 'accent' },
          { id: 'q1', label: 'q1', x: 162, y: 102, tone: 'warn' },
          { id: 'q2', label: 'q2', x: 260, y: 102, tone: 'purple' },
          { id: 'q3', label: 'q3', x: 356, y: 102, accepting: true, tone: 'ok' },
        ],
        nfaEdges: [
          { from: 'q0', to: 'q0', label: 'a, b', curved: 'self' },
          { from: 'q0', to: 'q1', label: 'a' },
          { from: 'q1', to: 'q2', label: 'a, b' },
          { from: 'q2', to: 'q3', label: 'a, b' },
        ],
        dfaNodes: [
          { id: 'A0', label: '000', x: 54, y: 58 },
          { id: 'A1', label: '100', x: 138, y: 58, tone: 'warn' },
          { id: 'A2', label: '010', x: 222, y: 58, tone: 'accent' },
          { id: 'A3', label: '110', x: 306, y: 58, tone: 'purple' },
          { id: 'B0', label: '001', x: 54, y: 142, accepting: true, tone: 'ok' },
          { id: 'B1', label: '101', x: 138, y: 142, accepting: true, tone: 'ok' },
          { id: 'B2', label: '011', x: 222, y: 142, accepting: true, tone: 'ok' },
          { id: 'B3', label: '111', x: 306, y: 142, accepting: true, tone: 'ok' },
        ],
        dfaEdges: [
          { from: 'A0', to: 'A1', label: 'a' },
          { from: 'A1', to: 'A3', label: 'a' },
          { from: 'A3', to: 'B3', label: 'a' },
          { from: 'A2', to: 'B0', label: 'b' },
        ],
        subsetRows: [
          { state: 'S_000..S_110', subset: '4 non-accept', onA: 'bit3 ← bit2', onB: 'bit3 ← bit2' },
          { state: 'S_001*..S_111*', subset: '4 accepting', onA: '2^3 = 8 total', onB: 'minimal DFA' },
        ],
      },
    ],
  },

  'll1-first-follow': {
    id: 'll1-first-follow',
    mode: 'll1',
    shortLabel: "3. LL(1) Table: E' → ε",
    title: 'LL(1) Predictive Table via FIRST & FOLLOW Sets',
    specLine: "Factored Grammar: E → T E'  |  E' → + T E' | ε  |  T → ( E ) | id",
    question:
      "In the LL(1) predictive table for E → T E', E' → + T E' | ε, T → ( E ) | id, which lookahead tokens dispatch E' → ε?",
    options: [
      { id: 'plus', label: "Only '+'" },
      { id: 'rparen-eof', label: "Only ')' and '$'" },
      { id: 'id-lparen', label: "'id', '(', and '+'" },
      { id: 'all', label: 'Every terminal in FIRST(T)' },
    ],
    correctOptionId: 'rparen-eof',
    verdict:
      "E' → ε is placed in M[E', )] and M[E', $] because FOLLOW(E') = FOLLOW(E) = { ), $ } and FIRST(+ T E') ∩ FOLLOW(E') = ∅.",
    ll1NonTerminals: ['E', "E'", 'T'],
    ll1Terminals: ['id', '+', '(', ')', '$'],
    grammarLines: [
      "E  → T E'",
      "E' → + T E' | ε",
      'T  → ( E ) | id',
    ],
    steps: [
      {
        badge: 'Inspect factored CFG & predict ε-dispatch cells',
        summary:
          "Predict first! Left recursion has already been eliminated from E → E + T | T. Because E' can derive ε, FIRST(E') alone cannot tell the parser when to stop matching '+ T'.",
        firstSets: [
          { nt: 'FIRST(E)', set: '(pending)' },
          { nt: "FIRST(E')", set: '(pending)' },
          { nt: 'FIRST(T)', set: '(pending)' },
        ],
        followSets: [
          { nt: 'FOLLOW(E)', set: '(pending)' },
          { nt: "FOLLOW(E')", set: '(pending)' },
          { nt: 'FOLLOW(T)', set: '(pending)' },
        ],
        ll1Cells: [],
      },
      {
        badge: 'Compute FIRST sets (bottom-up fixed point)',
        summary:
          "FIRST(T) = { '(', id }. Since E → T E' and T is not nullable, FIRST(E) = { '(', id }. For E', one branch starts with '+' and the other is ε, so FIRST(E') = { '+', ε }.",
        firstSets: [
          { nt: 'FIRST(T)', set: "{ '(', id }" },
          { nt: 'FIRST(E)', set: "{ '(', id }" },
          { nt: "FIRST(E')", set: "{ '+', ε }" },
        ],
        followSets: [
          { nt: 'FOLLOW(E)', set: '(next step)' },
          { nt: "FOLLOW(E')", set: '(next step)' },
          { nt: 'FOLLOW(T)', set: '(next step)' },
        ],
        ll1Cells: [
          { nt: 'E', term: 'id', prod: "T E'" },
          { nt: 'E', term: '(', prod: "T E'" },
          { nt: "E'", term: '+', prod: "+ T E'" },
          { nt: 'T', term: 'id', prod: 'id' },
          { nt: 'T', term: '(', prod: '( E )' },
        ],
      },
      {
        badge: 'Compute FOLLOW sets for nullable E\'',
        summary:
          "E is start symbol ($ ∈ FOLLOW(E)) and appears inside T → ( E ) (')' ∈ FOLLOW(E)). Because E → T E' ends in E', FOLLOW(E') inherits FOLLOW(E) = { ')', '$' }. Meanwhile FOLLOW(T) = FIRST(E')\\{ε} ∪ FOLLOW(E) = { '+', ')', '$' }.",
        firstSets: [
          { nt: 'FIRST(T)', set: "{ '(', id }" },
          { nt: 'FIRST(E)', set: "{ '(', id }" },
          { nt: "FIRST(E')", set: "{ '+', ε }" },
        ],
        followSets: [
          { nt: 'FOLLOW(E)', set: "{ ')', '$' }" },
          { nt: "FOLLOW(E')", set: "{ ')', '$' }" },
          { nt: 'FOLLOW(T)', set: "{ '+', ')', '$' }" },
        ],
        ll1Cells: [
          { nt: 'E', term: 'id', prod: "T E'" },
          { nt: 'E', term: '(', prod: "T E'" },
          { nt: "E'", term: '+', prod: "+ T E'" },
          { nt: "E'", term: ')', prod: 'ε' },
          { nt: "E'", term: '$', prod: 'ε' },
          { nt: 'T', term: 'id', prod: 'id' },
          { nt: 'T', term: '(', prod: '( E )' },
        ],
      },
      {
        badge: 'Zero collisions — valid LL(1) table!',
        summary:
          "Every populated cell holds exactly 1 production! Notice FIRST(+ T E') ∩ FOLLOW(E') = {'+'} ∩ {')', '$'} = ∅, proving 1-token lookahead decides every branch deterministically in O(n).",
        bannerTone: 'ok',
        firstSets: [
          { nt: 'FIRST(T)', set: "{ '(', id }" },
          { nt: 'FIRST(E)', set: "{ '(', id }" },
          { nt: "FIRST(E')", set: "{ '+', ε }" },
        ],
        followSets: [
          { nt: 'FOLLOW(E)', set: "{ ')', '$' }" },
          { nt: "FOLLOW(E')", set: "{ ')', '$' }" },
          { nt: 'FOLLOW(T)', set: "{ '+', ')', '$' }" },
        ],
        ll1Cells: [
          { nt: 'E', term: 'id', prod: "T E'" },
          { nt: 'E', term: '(', prod: "T E'" },
          { nt: "E'", term: '+', prod: "+ T E'" },
          { nt: "E'", term: ')', prod: 'ε' },
          { nt: "E'", term: '$', prod: 'ε' },
          { nt: 'T', term: 'id', prod: 'id' },
          { nt: 'T', term: '(', prod: '( E )' },
        ],
      },
    ],
  },

  'll1-dangling-else': {
    id: 'll1-dangling-else',
    mode: 'll1',
    shortLabel: '4. LL(1) Conflict: Dangling-Else',
    title: 'LL(1) Table Conflict Detection: Dangling-Else Grammar',
    specLine: "S → if E then S S' | other  ·  S' → else S | ε  ·  E → cond",
    question:
      "Even after left-factoring the 'if E then S' prefix, which LL(1) parse-table cell suffers a fatal multi-entry conflict?",
    options: [
      { id: 's-if', label: 'M[S, if]' },
      { id: 'sp-eof', label: "M[S', $]" },
      { id: 'sp-else', label: "M[S', else]" },
      { id: 's-other', label: 'M[S, other]' },
    ],
    correctOptionId: 'sp-else',
    verdict:
      "M[S', else] collides between S' → else S and S' → ε because else ∈ FIRST(else S) ∩ FOLLOW(S')! Fixed by greedy innermost-if preference.",
    ll1NonTerminals: ['S', "S'", 'E'],
    ll1Terminals: ['if', 'else', 'other', 'cond', '$'],
    grammarLines: [
      "S  → if E then S S' | other",
      "S' → else S | ε",
      'E  → cond',
    ],
    steps: [
      {
        badge: 'Inspect left-factored if-then-else grammar',
        summary:
          "Predict first! We factored the common 'if E then S' prefix into S', hoping to make it LL(1). Check whether 1-token lookahead can still uniquely decide S' → else S vs S' → ε!",
        firstSets: [
          { nt: 'FIRST(S)', set: '(pending)' },
          { nt: "FIRST(S')", set: '(pending)' },
          { nt: 'FIRST(E)', set: '(pending)' },
        ],
        followSets: [
          { nt: 'FOLLOW(S)', set: '(pending)' },
          { nt: "FOLLOW(S')", set: '(pending)' },
          { nt: 'FOLLOW(E)', set: '(pending)' },
        ],
        ll1Cells: [],
      },
      {
        badge: 'Compute FIRST sets',
        summary:
          "FIRST(S) = { if, other }, FIRST(E) = { cond }, and FIRST(S') = { else, ε }. So far M[S, if], M[S, other], M[E, cond], and M[S', else] each get one entry from FIRST.",
        firstSets: [
          { nt: 'FIRST(S)', set: '{ if, other }' },
          { nt: "FIRST(S')", set: '{ else, ε }' },
          { nt: 'FIRST(E)', set: '{ cond }' },
        ],
        followSets: [
          { nt: 'FOLLOW(S)', set: '(next step)' },
          { nt: "FOLLOW(S')", set: '(next step)' },
          { nt: 'FOLLOW(E)', set: '{ then }' },
        ],
        ll1Cells: [
          { nt: 'S', term: 'if', prod: "if E then S S'" },
          { nt: 'S', term: 'other', prod: 'other' },
          { nt: "S'", term: 'else', prod: 'else S' },
          { nt: 'E', term: 'cond', prod: 'cond' },
        ],
      },
      {
        badge: "Compute FOLLOW(S) & FOLLOW(S') — watch 'else'!",
        summary:
          "In S → if E then S S', the inner S is immediately followed by S', so FIRST(S')\\{ε} = { else } enters FOLLOW(S)! Because S' is at the end of S, FOLLOW(S) ⊆ FOLLOW(S'), forcing else ∈ FOLLOW(S')!",
        firstSets: [
          { nt: 'FIRST(S)', set: '{ if, other }' },
          { nt: "FIRST(S')", set: '{ else, ε }' },
          { nt: 'FIRST(E)', set: '{ cond }' },
        ],
        followSets: [
          { nt: 'FOLLOW(S)', set: '{ else, $ }' },
          { nt: "FOLLOW(S')", set: '{ else, $ }' },
          { nt: 'FOLLOW(E)', set: '{ then }' },
        ],
        ll1Cells: [
          { nt: 'S', term: 'if', prod: "if E then S S'" },
          { nt: 'S', term: 'other', prod: 'other' },
          { nt: "S'", term: 'else', prod: 'else S | ε', conflict: true },
          { nt: "S'", term: '$', prod: 'ε' },
          { nt: 'E', term: 'cond', prod: 'cond' },
        ],
      },
      {
        badge: "LL(1) Conflict at M[S', else]!",
        summary:
          "FIRST(else S) ∩ FOLLOW(S') = { else } ≠ ∅! Cell M[S', else] cannot choose between attaching 'else' to the inner if (S' → else S) or closing it for the outer if (S' → ε). Production parsers resolve this by greedily choosing S' → else S.",
        bannerTone: 'danger',
        firstSets: [
          { nt: 'FIRST(S)', set: '{ if, other }' },
          { nt: "FIRST(S')", set: '{ else, ε }' },
          { nt: 'FIRST(E)', set: '{ cond }' },
        ],
        followSets: [
          { nt: 'FOLLOW(S)', set: '{ else, $ }' },
          { nt: "FOLLOW(S')", set: '{ else, $ }' },
          { nt: 'FOLLOW(E)', set: '{ then }' },
        ],
        ll1Cells: [
          { nt: 'S', term: 'if', prod: "if E then S S'" },
          { nt: 'S', term: 'other', prod: 'other' },
          { nt: "S'", term: 'else', prod: 'else S | ε', conflict: true },
          { nt: "S'", term: '$', prod: 'ε' },
          { nt: 'E', term: 'cond', prod: 'cond' },
        ],
      },
    ],
  },
};

function nodeToneColors(tone?: AutomataNode['tone'], active?: boolean) {
  const t = tone ?? (active ? 'accent' : undefined);
  if (t === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
  if (t === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
  if (t === 'purple') return { fill: 'var(--purple-soft)', stroke: 'var(--purple)' };
  if (t === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
  if (t === 'accent') return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
  return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' };
}

function AutomataPaneSvg({
  title,
  nodes,
  edges,
  markerPrefix,
}: {
  title: string;
  nodes: AutomataNode[];
  edges: AutomataEdge[];
  markerPrefix: string;
}) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const r = 20;

  return (
    <svg
      viewBox="0 0 410 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 410, margin: '0 auto' }}
      role="img"
      aria-label={title}
    >
      <defs>
        <marker
          id={`${markerPrefix}-arr`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker
          id={`${markerPrefix}-arr-hi`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="4"
        y="4"
        width="402"
        height="190"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="16" y="23" fontSize="10.8" fontWeight="700" fill="var(--text)">
        {title}
      </text>

      {/* Start arrow into first node */}
      {nodes.length > 0 && (
        <line
          x1={Math.max(12, nodes[0].x - 36)}
          y1={nodes[0].y}
          x2={nodes[0].x - r - 2}
          y2={nodes[0].y}
          stroke="var(--accent)"
          strokeWidth="1.8"
          markerEnd={`url(#${markerPrefix}-arr)`}
        />
      )}

      {/* Edges */}
      {edges.map((e, idx) => {
        const src = nodeMap.get(e.from);
        const dst = nodeMap.get(e.to);
        if (!src || !dst) return null;
        const stroke = e.highlight ? 'var(--ok)' : 'var(--text-muted)';
        const marker = e.highlight ? `url(#${markerPrefix}-arr-hi)` : `url(#${markerPrefix}-arr)`;

        if (e.curved === 'self') {
          const sx = src.x - 8;
          const ex = src.x + 8;
          const sy = src.y - r;
          return (
            <g key={`edge-${idx}`} className="gapl-anim">
              <path
                d={`M ${sx} ${sy} C ${src.x - 24} ${src.y - 54}, ${src.x + 24} ${src.y - 54}, ${ex} ${sy - 2}`}
                fill="none"
                stroke={stroke}
                strokeWidth={e.highlight ? 2.1 : 1.5}
                markerEnd={marker}
              />
              <rect
                x={src.x - 20}
                y={src.y - 62}
                width="40"
                height="15"
                rx="4"
                fill="var(--bg-elevated)"
                stroke="var(--border)"
              />
              <text
                x={src.x}
                y={src.y - 51}
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={e.highlight ? 'var(--ok)' : 'var(--text-secondary)'}
              >
                {e.label}
              </text>
            </g>
          );
        }

        if (e.curved === 'up' || e.curved === 'down') {
          const dir = e.curved === 'up' ? -1 : 1;
          const midX = (src.x + dst.x) / 2;
          const ctrlY = (src.y + dst.y) / 2 + dir * 58;
          const labelY = (src.y + dst.y) / 2 + dir * 39;
          return (
            <g key={`edge-${idx}`} className="gapl-anim">
              <path
                d={`M ${src.x} ${src.y + dir * r} Q ${midX} ${ctrlY}, ${dst.x} ${dst.y + dir * (r + 2)}`}
                fill="none"
                stroke={stroke}
                strokeWidth={e.highlight ? 2.1 : 1.5}
                markerEnd={marker}
              />
              <rect
                x={midX - 14}
                y={labelY - 8}
                width="28"
                height="15"
                rx="4"
                fill="var(--bg-elevated)"
                stroke="var(--border)"
              />
              <text
                x={midX}
                y={labelY + 3}
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={e.highlight ? 'var(--ok)' : 'var(--text-secondary)'}
              >
                {e.label}
              </text>
            </g>
          );
        }

        const dx = dst.x - src.x;
        const dy = dst.y - src.y;
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist;
        const uy = dy / dist;
        const x1 = src.x + ux * r;
        const y1 = src.y + uy * r;
        const x2 = dst.x - ux * (r + 3);
        const y2 = dst.y - uy * (r + 3);
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 - (Math.abs(dy) < 5 ? 13 : 0);

        return (
          <g key={`edge-${idx}`} className="gapl-anim">
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={stroke}
              strokeWidth={e.highlight ? 2.1 : 1.5}
              markerEnd={marker}
            />
            <rect
              x={mx - 14}
              y={my - 8}
              width="28"
              height="15"
              rx="4"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
            />
            <text
              x={mx}
              y={my + 3}
              textAnchor="middle"
              fontSize="9.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={e.highlight ? 'var(--ok)' : 'var(--text-secondary)'}
            >
              {e.label}
            </text>
          </g>
        );
      })}

      {/* Nodes */}
      {nodes.map((n) => {
        const c = nodeToneColors(n.tone, n.active);
        return (
          <g key={n.id} className="gapl-anim">
            <circle
              cx={n.x}
              cy={n.y}
              r={r}
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth={n.active ? 2.3 : 1.6}
            />
            {n.accepting && (
              <circle
                cx={n.x}
                cy={n.y}
                r={r - 4}
                fill="none"
                stroke={c.stroke}
                strokeWidth="1.4"
              />
            )}
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {n.label}
            </text>
            {n.sub && (
              <text
                x={n.x}
                y={n.y + r + 13}
                textAnchor="middle"
                fontSize="8.8"
                fontFamily="var(--font-mono)"
                fill="var(--text-muted)"
              >
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function GrammarAutomataParseLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('nfa-dfa-abb');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const snap = preset.steps[step];
  const showVerdict = step === 3;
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
        '.gapl-anim',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const bannerClass =
    snap.bannerTone === 'ok'
      ? 'lab-banner--ok'
      : snap.bannerTone === 'warn'
      ? 'lab-banner--warn'
      : snap.bannerTone === 'danger'
      ? 'lab-banner--danger'
      : '';

  return (
    <CustomLab
      title="Interactive Lab: Thompson NFA → Subset DFA & LL(1) Table Conflicts"
      badge="Trace & Predict · POE"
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
        {/* Preset Selector */}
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

        {/* Prediction Question Stem directly ABOVE Predict buttons */}
        <div
          className="panel-box"
          style={{ padding: '0.6rem 0.75rem', borderColor: 'var(--accent-border)' }}
        >
          <div
            style={{
              fontSize: '0.82rem',
              fontWeight: 600,
              color: 'var(--text)',
              marginBottom: '0.4rem',
            }}
          >
            {preset.question}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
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

        {/* Visual Stage */}
        <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.45rem',
              fontSize: '0.77rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)' }}>
              {preset.specLine}
            </span>
          </div>

          {preset.mode === 'automata' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <AutomataPaneSvg
                  title="Input NFA (Nondeterministic)"
                  nodes={snap.nfaNodes ?? []}
                  edges={snap.nfaEdges ?? []}
                  markerPrefix={`nfa-${preset.id}`}
                />
                <AutomataPaneSvg
                  title="Subset DFA (Deterministic)"
                  nodes={snap.dfaNodes ?? []}
                  edges={snap.dfaEdges ?? []}
                  markerPrefix={`dfa-${preset.id}`}
                />
              </div>

              {snap.subsetRows && (
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>DFA State</th>
                      <th>NFA Subset</th>
                      <th>On &apos;a&apos;</th>
                      <th>On &apos;b&apos;</th>
                    </tr>
                  </thead>
                  <tbody>
                    {snap.subsetRows.map((row) => (
                      <tr key={row.state} className="gapl-anim">
                        <td className="mono" style={{ fontWeight: 600 }}>
                          {row.state}
                        </td>
                        <td className="mono">{row.subset}</td>
                        <td className="mono">{row.onA}</td>
                        <td className="mono">{row.onB}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.55rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ fontSize: '0.78rem' }}>
                    Grammar Productions
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', lineHeight: 1.55 }}>
                    {(preset.grammarLines ?? []).map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>

                <div className="panel-box" style={{ padding: '0.55rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ fontSize: '0.78rem' }}>
                    FIRST &amp; FOLLOW Sets
                  </div>
                  <div
                    className="mono"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.25rem 0.6rem',
                      fontSize: '0.75rem',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      {(snap.firstSets ?? []).map((f) => (
                        <div key={f.nt} className="gapl-anim">
                          <strong>{f.nt}:</strong> {f.set}
                        </div>
                      ))}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      {(snap.followSets ?? []).map((f) => (
                        <div key={f.nt} className="gapl-anim">
                          <strong>{f.nt}:</strong> {f.set}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* LL(1) Parse Table */}
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Nonterminal</th>
                    {(preset.ll1Terminals ?? []).map((t) => (
                      <th key={t} className="mono">
                        {t}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(preset.ll1NonTerminals ?? []).map((nt) => (
                    <tr key={nt}>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        {nt}
                      </td>
                      {(preset.ll1Terminals ?? []).map((term) => {
                        const cell = (snap.ll1Cells ?? []).find(
                          (c) => c.nt === nt && c.term === term
                        );
                        return (
                          <td
                            key={term}
                            className="mono gapl-anim"
                            style={{
                              background: cell?.conflict
                                ? 'var(--danger-soft)'
                                : cell
                                ? 'var(--ok-soft)'
                                : undefined,
                              color: cell?.conflict
                                ? 'var(--danger)'
                                : cell
                                ? 'var(--text)'
                                : 'var(--text-faint)',
                              fontWeight: cell ? 600 : 400,
                            }}
                          >
                            {cell ? (cell.conflict ? `⚠ ${cell.prod}` : cell.prod) : '—'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && snap.bannerTone === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && snap.bannerTone !== 'ok' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: snap.bannerTone === 'danger' ? 'var(--danger)' : 'var(--warn)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
              )}
              <div>
                <strong>{STEP_LABELS[step]} ({snap.badge}):</strong> {snap.summary}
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
                  <strong>Verdict:</strong> {preset.verdict}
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
                      : `Your prediction (${preset.options.find((o) => o.id === prediction)?.label ?? prediction}) differed`}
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
