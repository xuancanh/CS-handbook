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

type PresetId = 'let-poly' | 'lambda-mono' | 'occurs-check' | 'value-restriction';
type PredictionChoice = 'poly-ok' | 'unify-fail' | 'occurs-fail' | 'unsound-blocked';

interface EnvRow {
  id: string;
  binding: string;
  schemeOrType: string;
  note: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger';
}

interface SubstRow {
  id: string;
  lhs: string;
  rhs: string;
  status: 'pending' | 'unified' | 'conflict';
}

interface HmScene {
  envRows: EnvRow[];
  constraintLine1: string;
  constraintLine2: string;
  constraintTone: 'accent' | 'ok' | 'warn' | 'danger';
  substRows: SubstRow[];
  arrowLabel: string;
  arrowTone: 'accent' | 'ok' | 'warn' | 'danger';
  resultText: string;
  resultTone: 'accent' | 'ok' | 'warn' | 'danger';
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
}

interface HmPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  ruleTag: string;
  exprSnippet: string;
  predictionQuestion: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictNote: string;
}

const PRESETS: Record<PresetId, HmPreset> = {
  'let-poly': {
    id: 'let-poly',
    shortLabel: '1. Let-Polymorphism',
    title: 'Let-Polymorphism: Generalize Once, Instantiate Independently',
    ruleTag: 'Algorithm W · T-Let + Inst',
    exprSnippet: `let id = λx. x in (id 1, id true)`,
    predictionQuestion:
      'id is bound by let (not λ), then called on both 1 : Int and true : Bool. What does Hindley–Milner (HM) Algorithm W produce?',
    truth: 'poly-ok',
    stepSummaries: [
      'Inspect the expression: λx. x sits on the right-hand side of let id = .... Predict whether HM accepts (id 1, id true) or hits an Int/Bool clash.',
      'Infer RHS (λx. x): assign fresh x : α₀, body yields α₀ → α₀. Because α₀ ∉ ftv(∅), T-Let generalizes to type scheme ∀α. α → α.',
      'Instantiate at each call site: id 1 gets fresh β₁ → β₁ (unifying β₁ ↦ Int), while id true gets fresh β₂ → β₂ (unifying β₂ ↦ Bool).',
      'Succeeds! Both instantiations stay independent, yielding final type (Int × Bool) with zero type annotations required.',
    ],
    verdictNote: 'let-generalization inserts ∀α at the let boundary so every use site gets fresh type variables via inst().',
  },
  'lambda-mono': {
    id: 'lambda-mono',
    shortLabel: '2. λ-Bound Monotype',
    title: 'λ-Bound Parameter Restriction: Why (λf. (f 1, f true)) Fails',
    ruleTag: 'Prenex Polymorphism · T-Abs',
    exprSnippet: `(λf. (f 1, f true)) (λx. x)`,
    predictionQuestion:
      'Now f is a λ-bound parameter instead of a let-binding, and the body applies f to 1 and true. What happens in Algorithm W?',
    truth: 'unify-fail',
    stepSummaries: [
      'Inspect the λ-abstraction: f is bound by λf, not let. Predict whether Algorithm W can give f a polymorphic type across both calls.',
      'Enter λf: T-Abs assigns f a monotype α₀ (no ∀ allowed under λ!). First call f 1 constrains α₀ ~ Int → β₁.',
      'Second call f true constrains α₀ ~ Bool → β₂. Substituting α₀ = Int → β₁ demands unifying Int → β₁ ~ Bool → β₂.',
      'Unification Clash! Comparing domains forces Int ~ Bool, which fails—HM rejects higher-rank arguments like (∀α. α → α) → ... without annotations.',
    ],
    verdictNote: 'HM restricts ∀ to top-level let-schemes; keeping λ-parameters monomorphic makes type inference decidable.',
  },
  'occurs-check': {
    id: 'occurs-check',
    shortLabel: '3. Occurs Check (λx. x x)',
    title: 'Self-Application & The Occurs Check: Blocking Infinite Types',
    ruleTag: 'Robinson Unification · α ∈ ftv(τ)',
    exprSnippet: `λx. x x`,
    predictionQuestion:
      'In λx. x x, parameter x has type α₀ and is applied to itself. What stops unification from accepting α₀ ~ α₀ → β₁?',
    truth: 'occurs-fail',
    stepSummaries: [
      'Inspect λx. x x (the core of the Ω combinator): x appears as both function and argument. Predict how Robinson unification responds.',
      'Enter λx: assign x : α₀. At application (x x), T-App allocates fresh return type β₁ and emits constraint α₀ ~ α₀ → β₁.',
      'Run Occurs Check before substituting [α₀ ↦ α₀ → β₁]: check whether α₀ ∈ ftv(α₀ → β₁). It IS present on the right-hand side!',
      'Rejected! Accepting α₀ = α₀ → β₁ would build an infinite cyclic tree (((...) → β₁) → β₁), violating finite HM types and allowing non-terminating Ω.',
    ],
    verdictNote: 'The occurs check (α ∉ ftv(τ)) prevents cyclic substitutions and keeps unification terminating on finite trees.',
  },
  'value-restriction': {
    id: 'value-restriction',
    shortLabel: '4. Value Restriction',
    title: 'Mutable Ref Unsoundness & Wright’s Syntactic Value Restriction',
    ruleTag: 'OCaml / SML Soundness · Imperative Effects',
    exprSnippet: `let r = ref [] in (r := [1]; hd (!r) ^ "a")`,
    predictionQuestion:
      'ref [] is a function call allocating a mutable cell, NOT a syntactic value. What does the Value Restriction do at let r = ref []?',
    truth: 'unsound-blocked',
    stepSummaries: [
      'Inspect let r = ref [] in ...: ref [] allocates a mutable reference cell holding an empty list. Predict what the Value Restriction enforces.',
      'Infer ref []: [] has type List α₀, so ref [] returns Ref (List α₀). Because ref [] is an application (non-value), generalizing to ∀α would be UNSOUND!',
      'Value Restriction applies: r keeps monotype Ref (List α₀) with α₀ ungeneralized in Γ. Then r := [1] unifies α₀ ↦ Int.',
      'Soundness Preserved! When the next expression uses !r as List String for string concat (^ "a"), unification catches Int ~ String at compile time!',
    ],
    verdictNote: 'Only syntactic values (λ, constants, variables) are generalized; mutable ref allocations stay monomorphic so they cannot smuggle Int as String.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Fresh Vars / Rule',
  '3. Unify / Check',
  '4. Final Type Verdict',
] as const;

const CHOICE_LABELS: Record<PredictionChoice, string> = {
  'poly-ok': 'Generalizes ∀α (Succeeds)',
  'unify-fail': 'Unification Clash (Int ≠ Bool)',
  'occurs-fail': 'Occurs Check Rejects Cycle',
  'unsound-blocked': 'Blocked by Value Restriction',
};

function getScene(presetId: PresetId, step: number): HmScene {
  if (presetId === 'let-poly') {
    if (step === 0) {
      return {
        envRows: [
          { id: 'e1', binding: 'Γ₀ (initial)', schemeOrType: '1:Int, true:Bool', note: 'base env', tone: 'accent' },
          { id: 'e2', binding: 'let id = λx. x', schemeOrType: 'pending', note: 'awaiting RHS', tone: 'warn' },
        ],
        constraintLine1: 'Goal: infer RHS (λx. x), then generalize',
        constraintLine2: 'Body uses id twice: (id 1, id true)',
        constraintTone: 'accent',
        substRows: [
          { id: 's1', lhs: 'α₀', rhs: 'fresh (for x)', status: 'pending' },
          { id: 's2', lhs: 'id', rhs: '?', status: 'pending' },
        ],
        arrowLabel: 'T-Abs',
        arrowTone: 'accent',
        resultText: 'Inferred: ? (predict outcome first)',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        envRows: [
          { id: 'e1', binding: 'x : α₀', schemeOrType: 'α₀ → α₀', note: 'RHS type', tone: 'accent' },
          { id: 'e2', binding: 'id (generalized)', schemeOrType: '∀α. α → α', note: 'α₀ ∉ ftv(∅)', tone: 'ok' },
        ],
        constraintLine1: 'gen(∅, α₀ → α₀) = ∀α. α → α',
        constraintLine2: 'Polytype stored in Γ for body',
        constraintTone: 'ok',
        substRows: [
          { id: 's1', lhs: 'S₁', rhs: '∅ (identity)', status: 'unified' },
          { id: 's2', lhs: 'scheme(id)', rhs: '∀α. α → α', status: 'unified' },
        ],
        arrowLabel: 'gen(Γ, τ)',
        arrowTone: 'ok',
        resultText: 'Γ₁ = { id : ∀α. α → α }',
        resultTone: 'ok',
        bannerTone: '',
      };
    }
    if (step === 2) {
      return {
        envRows: [
          { id: 'e1', binding: 'use 1: (id 1)', schemeOrType: 'β₁ → β₁', note: 'inst #1', tone: 'accent' },
          { id: 'e2', binding: 'use 2: (id true)', schemeOrType: 'β₂ → β₂', note: 'inst #2', tone: 'accent' },
        ],
        constraintLine1: 'β₁ → β₁ ~ Int → γ₁  ⇒  β₁ = Int, γ₁ = Int',
        constraintLine2: 'β₂ → β₂ ~ Bool → γ₂ ⇒  β₂ = Bool, γ₂ = Bool',
        constraintTone: 'ok',
        substRows: [
          { id: 's1', lhs: 'β₁, γ₁', rhs: 'Int', status: 'unified' },
          { id: 's2', lhs: 'β₂, γ₂', rhs: 'Bool', status: 'unified' },
        ],
        arrowLabel: 'inst + unify',
        arrowTone: 'ok',
        resultText: 'Pair: (γ₁ × γ₂) = (Int × Bool)',
        resultTone: 'ok',
        bannerTone: '',
      };
    }
    return {
      envRows: [
        { id: 'e1', binding: 'id : ∀α. α → α', schemeOrType: 'Polymorphic', note: 'shared def', tone: 'ok' },
        { id: 'e2', binding: '(id 1, id true)', schemeOrType: 'Int × Bool', note: 'valid pair', tone: 'ok' },
      ],
      constraintLine1: 'Solved: MGU (Most General Unifier) found',
      constraintLine2: 'S = [β₁ ↦ Int, β₂ ↦ Bool] (no annotations)',
      constraintTone: 'ok',
      substRows: [
        { id: 's1', lhs: 'id @ Int', rhs: 'Int → Int', status: 'unified' },
        { id: 's2', lhs: 'id @ Bool', rhs: 'Bool → Bool', status: 'unified' },
      ],
      arrowLabel: 'MGU ✓',
      arrowTone: 'ok',
      resultText: 'PASS: ⊢ expr : Int × Bool',
      resultTone: 'ok',
      bannerTone: 'lab-banner--ok',
    };
  }

  if (presetId === 'lambda-mono') {
    if (step === 0) {
      return {
        envRows: [
          { id: 'e1', binding: 'λf. (f 1, f true)', schemeOrType: 'T-Abs', note: 'no ∀ on λ', tone: 'warn' },
          { id: 'e2', binding: 'arg: (λx. x)', schemeOrType: '∀α. α → α', note: 'unused yet', tone: 'accent' },
        ],
        constraintLine1: 'f is bound by λf, NOT let',
        constraintLine2: 'Body applies f to both 1 and true',
        constraintTone: 'warn',
        substRows: [
          { id: 's1', lhs: 'f', rhs: 'α₀ (monotype)', status: 'pending' },
          { id: 's2', lhs: 'body', rhs: '? × ?', status: 'pending' },
        ],
        arrowLabel: 'T-Abs',
        arrowTone: 'accent',
        resultText: 'Inferred: ? (predict outcome first)',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        envRows: [
          { id: 'e1', binding: 'f : α₀', schemeOrType: 'Monotype!', note: 'shared α₀', tone: 'warn' },
          { id: 'e2', binding: 'call 1: (f 1)', schemeOrType: 'α₀ ~ Int → β₁', note: 'locks domain', tone: 'accent' },
        ],
        constraintLine1: 'unify(α₀, Int → β₁) succeeds',
        constraintLine2: 'Now f’s domain is fixed to Int everywhere in λf',
        constraintTone: 'warn',
        substRows: [
          { id: 's1', lhs: 'α₀', rhs: 'Int → β₁', status: 'unified' },
          { id: 's2', lhs: 'f 1', rhs: 'β₁', status: 'unified' },
        ],
        arrowLabel: 'unify',
        arrowTone: 'warn',
        resultText: 'Γ₂ = { f : Int → β₁ }',
        resultTone: 'warn',
        bannerTone: '',
      };
    }
    if (step === 2) {
      return {
        envRows: [
          { id: 'e1', binding: 'f : Int → β₁', schemeOrType: 'Substituted', note: 'from call 1', tone: 'warn' },
          { id: 'e2', binding: 'call 2: (f true)', schemeOrType: 'Bool → β₂', note: 'clash!', tone: 'danger' },
        ],
        constraintLine1: 'unify(Int → β₁, Bool → β₂)',
        constraintLine2: 'Decompose → Int ~ Bool  ✗ FAIL!',
        constraintTone: 'danger',
        substRows: [
          { id: 's1', lhs: 'α₀', rhs: 'Int → β₁', status: 'unified' },
          { id: 's2', lhs: 'Int ~ Bool', rhs: 'CLASH ✗', status: 'conflict' },
        ],
        arrowLabel: 'FAIL ✗',
        arrowTone: 'danger',
        resultText: 'TypeError: Int cannot unify with Bool',
        resultTone: 'danger',
        bannerTone: '',
      };
    }
    return {
      envRows: [
        { id: 'e1', binding: 'λf. ...', schemeOrType: 'Rank-1 Limit', note: 'monomorphic λ', tone: 'danger' },
        { id: 'e2', binding: 'Int ≠ Bool', schemeOrType: 'Rejected', note: 'unification err', tone: 'danger' },
      ],
      constraintLine1: 'HM forbids (∀α. α → α) → τ without rank-N',
      constraintLine2: 'Inference rejects polymorphic λ-parameters',
      constraintTone: 'danger',
      substRows: [
        { id: 's1', lhs: 'f domain', rhs: 'Int vs Bool', status: 'conflict' },
        { id: 's2', lhs: 'Verdict', rhs: 'ILL-TYPED ✗', status: 'conflict' },
      ],
      arrowLabel: 'REJECT ✗',
      arrowTone: 'danger',
      resultText: 'REJECTED: Int ≠ Bool unification clash',
      resultTone: 'danger',
      bannerTone: 'lab-banner--danger',
    };
  }

  if (presetId === 'occurs-check') {
    if (step === 0) {
      return {
        envRows: [
          { id: 'e1', binding: 'λx. x x', schemeOrType: 'Self-apply', note: 'Ω half', tone: 'warn' },
          { id: 'e2', binding: 'x', schemeOrType: 'α₀ (fresh)', note: 'T-Abs param', tone: 'accent' },
        ],
        constraintLine1: 'x appears as both operator and operand',
        constraintLine2: 'Goal: unify operator type with operand → β₁',
        constraintTone: 'accent',
        substRows: [
          { id: 's1', lhs: 'x', rhs: 'α₀', status: 'pending' },
          { id: 's2', lhs: 'x x', rhs: 'β₁ (fresh)', status: 'pending' },
        ],
        arrowLabel: 'T-App',
        arrowTone: 'accent',
        resultText: 'Inferred: ? (predict outcome first)',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        envRows: [
          { id: 'e1', binding: 'operator x', schemeOrType: 'α₀', note: 'must be arrow', tone: 'accent' },
          { id: 'e2', binding: 'operand x', schemeOrType: 'α₀', note: 'arg type', tone: 'accent' },
        ],
        constraintLine1: 'T-App emits constraint: α₀ ~ α₀ → β₁',
        constraintLine2: 'Before binding α₀, run Occurs Check!',
        constraintTone: 'warn',
        substRows: [
          { id: 's1', lhs: 'LHS', rhs: 'α₀', status: 'pending' },
          { id: 's2', lhs: 'RHS', rhs: 'α₀ → β₁', status: 'pending' },
        ],
        arrowLabel: 'constrain',
        arrowTone: 'warn',
        resultText: 'Constraint: α₀ ~ α₀ → β₁',
        resultTone: 'warn',
        bannerTone: '',
      };
    }
    if (step === 2) {
      return {
        envRows: [
          { id: 'e1', binding: 'ftv(α₀ → β₁)', schemeOrType: '{ α₀, β₁ }', note: 'free vars', tone: 'danger' },
          { id: 'e2', binding: 'α₀ ∈ ftv(RHS)', schemeOrType: 'TRUE (Cycle!)', note: 'occurs check', tone: 'danger' },
        ],
        constraintLine1: 'Expanding α₀ = (α₀ → β₁) → β₁ never ends',
        constraintLine2: 'Infinite tree breaks finite HM type syntax',
        constraintTone: 'danger',
        substRows: [
          { id: 's1', lhs: 'α₀ ∈ ftv?', rhs: 'YES → ABORT', status: 'conflict' },
          { id: 's2', lhs: 'Cycle', rhs: 'α₀ = α₀ → β₁', status: 'conflict' },
        ],
        arrowLabel: 'OCCURS ✗',
        arrowTone: 'danger',
        resultText: 'Occurs Check Error: α₀ occurs in α₀ → β₁',
        resultTone: 'danger',
        bannerTone: '',
      };
    }
    return {
      envRows: [
        { id: 'e1', binding: 'λx. x x', schemeOrType: 'Untypable in HM', note: 'blocks Ω', tone: 'danger' },
        { id: 'e2', binding: 'Equi-recursive', schemeOrType: 'μα. α → β', note: 'off by default', tone: 'warn' },
      ],
      constraintLine1: 'Occurs check enforces finite type trees',
      constraintLine2: 'Blocks (λx. x x)(λx. x x) infinite Ω loop',
      constraintTone: 'danger',
      substRows: [
        { id: 's1', lhs: 'Check', rhs: 'α₀ ∈ ftv(τ)', status: 'conflict' },
        { id: 's2', lhs: 'Verdict', rhs: 'REJECTED ✗', status: 'conflict' },
      ],
      arrowLabel: 'BLOCK ✗',
      arrowTone: 'danger',
      resultText: 'REJECTED: Occurs check blocks cycle',
      resultTone: 'danger',
      bannerTone: 'lab-banner--danger',
    };
  }

  // value-restriction
  if (step === 0) {
    return {
      envRows: [
        { id: 'e1', binding: 'ref : α → Ref α', schemeOrType: 'Mutable cell', note: 'impure call', tone: 'warn' },
        { id: 'e2', binding: '[] : List α₀', schemeOrType: 'Empty list', note: 'polymorphic val', tone: 'accent' },
      ],
      constraintLine1: 'let r = ref [] is a CALL, not a value',
      constraintLine2: 'Body writes [1] then reads !r as String',
      constraintTone: 'warn',
      substRows: [
        { id: 's1', lhs: 'ref []', rhs: 'Ref (List α₀)', status: 'pending' },
        { id: 's2', lhs: 'gen(r)?', rhs: 'Value or Call?', status: 'pending' },
      ],
      arrowLabel: 'T-Let?',
      arrowTone: 'warn',
      resultText: 'Inferred: ? (predict outcome first)',
      resultTone: 'accent',
      bannerTone: '',
    };
  }
  if (step === 1) {
    return {
      envRows: [
        { id: 'e1', binding: 'isValue(ref [])', schemeOrType: 'FALSE', note: 'allocates cell', tone: 'warn' },
        { id: 'e2', binding: 'r (if naive ∀α)', schemeOrType: 'UNSOUND!', note: 'alias hole', tone: 'danger' },
      ],
      constraintLine1: 'Naive ∀α. Ref (List α) would be UNSOUND:',
      constraintLine2: 'r := [1] sets Int, then !r reads String!',
      constraintTone: 'danger',
      substRows: [
        { id: 's1', lhs: 'Naive ∀α', rhs: 'Segfault / Tag bug', status: 'conflict' },
        { id: 's2', lhs: 'Wright 1995', rhs: 'Do NOT gen α₀', status: 'unified' },
      ],
      arrowLabel: 'Value Check',
      arrowTone: 'warn',
      resultText: 'Value Restriction keeps α₀ ungeneralized',
      resultTone: 'warn',
      bannerTone: '',
    };
  }
  if (step === 2) {
    return {
      envRows: [
        { id: 'e1', binding: 'r : Ref (List α₀)', schemeOrType: 'Monomorphic α₀', note: 'free in Γ', tone: 'warn' },
        { id: 'e2', binding: 'r := [1]', schemeOrType: 'α₀ ↦ Int', note: 'fixes cell type', tone: 'accent' },
      ],
      constraintLine1: 'Mutation r := [1] unifies α₀ ~ Int',
      constraintLine2: 'Read hd (!r) ^ "a" clashes: Int ~ String',
      constraintTone: 'danger',
      substRows: [
        { id: 's1', lhs: 'α₀ (from :=)', rhs: 'Int', status: 'unified' },
        { id: 's2', lhs: 'Int ~ String', rhs: 'CLASH ✗', status: 'conflict' },
      ],
      arrowLabel: 'unify',
      arrowTone: 'danger',
      resultText: 'Caught! Int cannot unify with String',
      resultTone: 'danger',
      bannerTone: '',
    };
  }
  return {
    envRows: [
      { id: 'e1', binding: 'r : Ref (List Int)', schemeOrType: 'No ∀α allowed', note: 'non-value RHS', tone: 'ok' },
      { id: 'e2', binding: 'hd (!r) ^ "a"', schemeOrType: 'Blocked ✗', note: 'soundness saved', tone: 'warn' },
    ],
    constraintLine1: 'Value Restriction blocks ∀α on ref []',
    constraintLine2: 'Soundness holds even with mutable refs!',
    constraintTone: 'warn',
    substRows: [
      { id: 's1', lhs: 'Rule', rhs: 'gen only if Value', status: 'unified' },
      { id: 's2', lhs: 'Verdict', rhs: 'BLOCKED SAFELY ✓', status: 'conflict' },
    ],
    arrowLabel: 'SOUND ✓',
    arrowTone: 'warn',
    resultText: 'BLOCKED: Value Restriction keeps soundness',
    resultTone: 'warn',
    bannerTone: 'lab-banner--warn',
  };
}

function toneColors(tone: 'accent' | 'ok' | 'warn' | 'danger') {
  if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
  if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
  if (tone === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
  return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
}

function substColors(status: SubstRow['status']) {
  if (status === 'unified') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
  if (status === 'conflict') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
  return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' };
}

export function HindleyMilnerTypeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('let-poly');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const scene = getScene(presetId, step);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.hm-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step === 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const arrowColors = toneColors(scene.arrowTone);
  const constraintColors = toneColors(scene.constraintTone);
  const resultColors = toneColors(scene.resultTone);

  return (
    <CustomLab
      title="Interactive Hindley–Milner (HM) Algorithm W & Unification Lab"
      badge="Type Inference · POE"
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

        {/* Prediction Question Stem DIRECTLY ABOVE Predict: buttons */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.45rem' }}>
            <strong>Predict before stepping:</strong> {preset.predictionQuestion}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(['poly-ok', 'unify-fail', 'occurs-fail', 'unsound-blocked'] as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {CHOICE_LABELS[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Expression + SVG Inference State */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.4rem',
              flexWrap: 'wrap',
              gap: '0.35rem',
            }}
          >
            <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
              {preset.ruleTag}
            </span>
          </div>

          <pre
            className="mono"
            style={{
              margin: '0 0 0.55rem',
              padding: '0.45rem 0.7rem',
              background: 'var(--bg-code)',
              borderRadius: 6,
              border: '1px solid var(--border)',
              fontSize: '0.78rem',
              lineHeight: 1.45,
              overflowX: 'auto',
              color: 'var(--text)',
            }}
          >
            <code>{preset.exprSnippet}</code>
          </pre>

          <svg
            viewBox="0 0 780 256"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
            role="img"
            aria-label={`Hindley-Milner type environment, constraints, and substitution state for ${preset.title}`}
          >
            <defs>
              <marker id="hm-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="hm-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="hm-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="hm-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {/* Left Container: Type Environment Γ & Constraints */}
            <rect x="10" y="10" width="336" height="236" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="24" y="31" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              TYPE ENV Γ &amp; CONSTRAINTS
            </text>

            {scene.envRows.map((row, idx) => {
              const y = 44 + idx * 54;
              const colors = toneColors(row.tone);
              return (
                <g key={row.id} className="hm-lab-anim">
                  <rect x="22" y={y} width="312" height="44" rx="7" fill={colors.fill} stroke={colors.stroke} strokeWidth="1.5" />
                  <text x="32" y={y + 18} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={colors.stroke}>
                    {row.binding}
                  </text>
                  <text x="324" y={y + 18} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {row.note}
                  </text>
                  <text x="32" y={y + 36} fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {row.schemeOrType}
                  </text>
                </g>
              );
            })}

            <g className="hm-lab-anim">
              <rect
                x="22"
                y="158"
                width="312"
                height="74"
                rx="7"
                fill={constraintColors.fill}
                stroke={constraintColors.stroke}
                strokeWidth="1.5"
              />
              <text x="32" y="177" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={constraintColors.stroke}>
                ACTIVE CONSTRAINT / CHECK
              </text>
              <text x="32" y="198" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {scene.constraintLine1}
              </text>
              <text x="32" y="217" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {scene.constraintLine2}
              </text>
            </g>

            {/* Center Transition Arrow in Clean 84px Gap (346..430) */}
            <g className="hm-lab-anim">
              <line
                x1="350"
                y1="128"
                x2="424"
                y2="128"
                stroke={arrowColors.stroke}
                strokeWidth="2.2"
                markerEnd={`url(#hm-arr-${scene.arrowTone})`}
              />
              <rect
                x="352"
                y="96"
                width="72"
                height="20"
                rx="5"
                fill="var(--bg-elevated)"
                stroke={arrowColors.stroke}
                strokeWidth="1.2"
              />
              <text
                x="388"
                y="110"
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={arrowColors.stroke}
              >
                {scene.arrowLabel}
              </text>
            </g>

            {/* Right Container: Substitution Unifier S & Verdict */}
            <rect x="430" y="10" width="340" height="236" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="444" y="31" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              SUBSTITUTION S &amp; INFERRED TYPE
            </text>

            {scene.substRows.map((row, idx) => {
              const y = 44 + idx * 54;
              const colors = substColors(row.status);
              return (
                <g key={row.id} className="hm-lab-anim">
                  <rect x="444" y={y} width="312" height="44" rx="7" fill={colors.fill} stroke={colors.stroke} strokeWidth="1.5" />
                  <text x="454" y={y + 27} fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {row.lhs}
                  </text>
                  <text x="560" y={y + 27} fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    ↦
                  </text>
                  <text x="744" y={y + 27} textAnchor="end" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill={colors.stroke}>
                    {row.rhs}
                  </text>
                </g>
              );
            })}

            <g className="hm-lab-anim">
              <rect
                x="444"
                y="158"
                width="312"
                height="74"
                rx="7"
                fill={resultColors.fill}
                stroke={resultColors.stroke}
                strokeWidth="1.6"
              />
              <text x="454" y="180" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={resultColors.stroke}>
                ALGORITHM W OUTPUT
              </text>
              <text x="454" y="206" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {scene.resultText}
              </text>
            </g>
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${scene.bannerTone}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && scene.bannerTone === 'lab-banner--ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && scene.bannerTone !== 'lab-banner--ok' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: scene.bannerTone === 'lab-banner--danger' ? 'var(--danger)' : 'var(--warn)',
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
                  <strong>Verdict:</strong> {CHOICE_LABELS[preset.truth]} — {preset.verdictNote}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${CHOICE_LABELS[prediction]}) differed`}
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
