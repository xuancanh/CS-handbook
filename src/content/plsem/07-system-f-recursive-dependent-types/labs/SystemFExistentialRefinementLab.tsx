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

type PresetId = 'system-f-rank2' | 'existential-skolem' | 'gadt-equality' | 'smt-refinement';

interface LabRow {
  id: string;
  title: string;
  badge: string;
  value: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger';
}

interface LabScene {
  leftRows: LabRow[];
  leftBottomTitle: string;
  leftBottomLine1: string;
  leftBottomLine2: string;
  leftBottomTone: 'accent' | 'ok' | 'warn' | 'danger';
  arrowLabel: string;
  arrowTone: 'accent' | 'ok' | 'warn' | 'danger';
  rightRows: LabRow[];
  resultTitle: string;
  resultText: string;
  resultTone: 'accent' | 'ok' | 'warn' | 'danger';
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
}

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  ruleTag: string;
  exprSnippet: string;
  predictionQuestion: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictNote: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'system-f-rank2': {
    id: 'system-f-rank2',
    shortLabel: '1. System F Rank-2',
    title: 'Higher-Rank System F: (λf : ∀α. α → α. (f [Int] 1, f [Bool] true)) (Λα. λx:α. x)',
    ruleTag: 'System F · T-TyAbs / T-TyApp',
    exprSnippet: `id := Λα. λx:α. x   :   ∀α. α → α\napp := λf : (∀α. α → α). (f [Int] 1, f [Bool] true)`,
    predictionQuestion:
      'Hindley–Milner (Ch 4) rejected λf. (f 1, f true) because λ-parameters were monotypes. How does explicit System F handle `app id`?',
    options: [
      { id: 'rank2-ok', label: 'Accepts: f has Rank-2 ∀α type and instantiates [Int] & [Bool]' },
      { id: 'still-fails', label: 'Rejects: Int and Bool still clash at unification' },
      { id: 'infinite-type', label: 'Rejects: hits occurs check α ~ α → β' },
      { id: 'erasure-ub', label: 'Compiles only with runtime reflection tags' },
    ],
    truth: 'rank2-ok',
    stepSummaries: [
      'Inspect `app id`: parameter f carries an explicit Rank-2 annotation `(∀α. α → α)` inside the domain of a λ-abstraction.',
      'Check `id = Λα. λx:α. x` via T-TyAbs: assuming fresh type variable α, λx:α. x has type α → α, so `id : ∀α. α → α`.',
      'Inside `app`: rule T-TyApp instantiates `f [Int] : Int → Int` for argument `1` and `f [Bool] : Bool → Bool` for argument `true` independently!',
      'Typechecks with type (Int × Bool)! By parametricity, `id` cannot branch on α, and type annotations erase completely before runtime execution.',
    ],
    verdictNote:
      'Allowing ∀ inside function domains (Rank-2+) unlocks higher-rank callbacks, while explicit [τ] annotations avoid Wells’s undecidable inference.',
  },
  'existential-skolem': {
    id: 'existential-skolem',
    shortLabel: '2. Existential Skolem Escape',
    title: 'Existential Packaging (∃α. τ) & Skolem Scope-Escape Prevention',
    ruleTag: 'T-Pack / T-Unpack · α ∉ ftv(τ_body)',
    exprSnippet: `pkg : ∃α. { val: α, get: α → Int } := pack ⟨Int, { val: 41, get: λs:Int. s+1 }⟩\nBad:  unpack ⟨α, x⟩ = pkg in x.val        Good: unpack ⟨α, x⟩ = pkg in x.get(x.val)`,
    predictionQuestion:
      'What happens when `Bad` tries to return `x.val` directly out of `unpack ⟨α, x⟩ = pkg in x.val`?',
    options: [
      { id: 'skolem-escape', label: 'Rejected: Skolem α escapes unpack scope (α ∈ ftv(α))' },
      { id: 'returns-41', label: 'Accepted: typechecker unifies α = Int and returns 41' },
      { id: 'casts-to-dyn', label: 'Accepted: auto-boxes α into Dyn / Any' },
      { id: 'runs-gadt', label: 'Accepted: only the representation Int leaks' },
    ],
    truth: 'skolem-escape',
    stepSummaries: [
      'Inspect `pkg : ∃α. {val: α, get: α → Int}`. Outside `pack`, the hidden witness type `Int` is completely erased behind abstract α.',
      'In `Bad`: `unpack ⟨α, x⟩ = pkg in x.val` introduces a fresh rigid Skolem variable `α` and assigns `x.val : α`.',
      'Check T-Unpack side condition `α ∉ ftv(τ_body)`: `Bad` has body type `τ_body = α`, which mentions `α`! Allowing it would leak an unknown abstract type into the outer scope.',
      'Rejected (`Bad` fails Skolem escape check)! Meanwhile `Good` applies `x.get(x.val) : Int` — since `α ∉ ftv(Int)`, `Good` compiles safely and returns `42`.',
    ],
    verdictNote:
      'T-Unpack enforces α ∉ ftv(τ_body) so private representation types never leak—the exact formal foundation of Rust `impl Trait` and ML abstract modules.',
  },
  'gadt-equality': {
    id: 'gadt-equality',
    shortLabel: '3. GADT Type Witness',
    title: 'GADT Pattern Matching: Local Type-Equality Witnesses (a ~ Int)',
    ruleTag: 'GADTs · Type Refinement',
    exprSnippet: `enum Expr<a> { LitInt(Int) : Expr<Int>, LitBool(Bool) : Expr<Bool>, Add(Expr<Int>, Expr<Int>) : Expr<Int> }\nfn eval<a>(e: Expr<a>) -> a = match e { LitInt(n) => n, LitBool(b) => b, Add(x, y) => eval(x) + eval(y) }`,
    predictionQuestion:
      'In `eval<a>(e: Expr<a>) -> a`, why does returning `n : Int` in the `LitInt(n)` arm satisfy return type `a` without a runtime cast?',
    options: [
      { id: 'gadt-witness', label: 'LitInt(n) unpacks local equality witness (a ~ Int)' },
      { id: 'subtyping-coerce', label: 'Int is a structural subtype of every type variable a' },
      { id: 'hm-let-poly', label: 'Hindley–Milner generalizes a = Int globally' },
      { id: 'dynamic-tag', label: 'Compiler wraps n in Box<dyn Any>' },
    ],
    truth: 'gadt-witness',
    stepSummaries: [
      'Inspect `eval<a>(e: Expr<a>) -> a`. In a regular ADT, every constructor returns `Expr<a>` with unconstrained `a`—so returning `n : Int` would fail `Int ≠ a`!',
      'Enter `LitInt(n)` branch: because `LitInt` has GADT signature `Int → Expr<Int>`, matching `e : Expr<a>` against `Expr<Int>` yields a local type-equality proof `a ~ Int`.',
      'Under assumption `a ~ Int`, `n : Int` converts to `a` cleanly, and inside `Add(x, y)` both `x, y : Expr<Int>` let `eval(x) + eval(y)` typecheck as `Int ~ a`!',
      'When exiting each match arm, the local equality `a ~ Int` or `a ~ Bool` is popped—keeping `eval` 100% statically typed and zero-overhead.',
    ],
    verdictNote:
      'GADTs carry existential type-equality witnesses (~) inside data constructors, refining type variables locally per match branch.',
  },
  'smt-refinement': {
    id: 'smt-refinement',
    shortLabel: '4. SMT Refinement VC',
    title: 'SMT-Backed Refinement Subtyping (Liquid Haskell / Verus)',
    ruleTag: '2024–2026 SOTA · QF_LIA + Z3',
    exprSnippet: `requires: 0 <= idx && idx < len(arr)\nfn get_safe(arr: [Int], i: {v: Int | 0 <= v && v < len(arr)}) -> Int\ncall: get_safe(arr, idx + 1)   // off-by-one bug!`,
    predictionQuestion:
      'Given guard `0 <= idx && idx < len(arr)`, how does an SMT refinement checker decide if `idx + 1` satisfies `{v: Int | 0 <= v && v < len(arr)}`?',
    options: [
      { id: 'vc-sat-fail', label: 'Queries ¬VC in Z3 → SAT (counterexample idx = len − 1) → Rejected!' },
      { id: 'vc-unsat-ok', label: 'Queries ¬VC in Z3 → UNSAT → Accepted without bounds check' },
      { id: 'runtime-panic', label: 'Accepts compile-time and inserts a panic! check' },
      { id: 'rank2-needed', label: 'Rejects because System F inference is undecidable' },
    ],
    truth: 'vc-sat-fail',
    stepSummaries: [
      'Inspect `get_safe(arr, idx + 1)` under path condition `Γ = (0 ≤ idx ∧ idx < len(arr))`. Predict the SMT solver’s Verification Condition (VC) verdict.',
      'Subtype Rule <: translates `{v | v = idx + 1} <: {v | 0 ≤ v ∧ v < len(arr)}` into logical implication VC: `(0 ≤ idx ∧ idx < len ∧ v = idx + 1) ⇒ (0 ≤ v ∧ v < len)`.',
      'Solver Negation Check: Liquid Haskell / Verus asks Z3 whether the NEGATION `¬VC` is satisfiable: `0 ≤ idx ∧ idx < len ∧ v = idx + 1 ∧ (v < 0 ∨ v ≥ len)`.',
      'Z3 returns SAT with concrete counterexample `len = 4, idx = 3, v = 4`! The off-by-one bug is caught statically before any binary runs.',
    ],
    verdictNote:
      'Decidable refinement subtyping emits QF_LIA Verification Conditions to Z3: UNSAT(¬VC) proves safety (eliminating bounds checks), while SAT produces an exact counterexample.',
  },
};

const STEP_LABELS = ['0. Predict', '1. Rule Setup', '2. Check / Solve', '3. Static Verdict'];

function getScene(presetId: PresetId, step: number): LabScene {
  if (presetId === 'system-f-rank2') {
    if (step === 0) {
      return {
        leftRows: [
          { id: 'l1', title: 'id := Λα. λx:α. x', badge: 'System F poly', value: '∀α. α → α', tone: 'accent' },
          { id: 'l2', title: 'app param f', badge: 'Rank-2 arg', value: 'f : (∀α. α → α)  (annotated)', tone: 'accent' },
        ],
        leftBottomTitle: 'WHY HINDLEY–MILNER REJECTED THIS (CH 4)',
        leftBottomLine1: 'HM restricts λ-params to monotypes τ (no ∀ inside →)',
        leftBottomLine2: 'Predict System F behavior with explicit ∀ & [τ]',
        leftBottomTone: 'warn',
        arrowLabel: 'PREDICT',
        arrowTone: 'accent',
        rightRows: [
          { id: 'r1', title: 'f [Int] 1', badge: 'pending', value: '???', tone: 'warn' },
          { id: 'r2', title: 'f [Bool] true', badge: 'pending', value: '???', tone: 'warn' },
        ],
        resultTitle: 'SYSTEM F CHECK',
        resultText: 'Select your prediction above, then step.',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        leftRows: [
          { id: 'l1', title: 'Rule T-TyAbs (id)', badge: 'type param α', value: 'Δ, α ⊢ λx:α. x : α → α', tone: 'ok' },
          { id: 'l2', title: 'Generalize id', badge: 'explicit Λα', value: '⊢ id : ∀α. α → α  ✓', tone: 'ok' },
        ],
        leftBottomTitle: 'CURRY–HOWARD SECOND-ORDER LOGIC',
        leftBottomLine1: 'Λα. e proves ∀α. P(α) for arbitrary proposition α',
        leftBottomLine2: 'f inside app keeps its ∀α quantifier intact!',
        leftBottomTone: 'ok',
        arrowLabel: 'T-TYABS',
        arrowTone: 'ok',
        rightRows: [
          { id: 'r1', title: 'Env inside app', badge: 'Γ, f:∀α.α→α', value: 'f stays polymorphic inside λf!', tone: 'ok' },
          { id: 'r2', title: 'Rank of app', badge: 'Rank-2', value: '(∀α. α → α) → (Int × Bool)', tone: 'accent' },
        ],
        resultTitle: 'HIGHER-RANK PARAMETER BOUND',
        resultText: 'Unlike HM, f enters Γ with full ∀α. α → α scheme.',
        resultTone: 'ok',
        bannerTone: '',
      };
    }
    if (step === 2) {
      return {
        leftRows: [
          { id: 'l1', title: 'T-TyApp: f [Int]', badge: '[Int/α](α→α)', value: 'f [Int] : Int → Int', tone: 'ok' },
          { id: 'l2', title: 'T-TyApp: f [Bool]', badge: '[Bool/α](α→α)', value: 'f [Bool] : Bool → Bool', tone: 'ok' },
        ],
        leftBottomTitle: 'INDEPENDENT INSTANTIATION AT CALL SITES',
        leftBottomLine1: 'f [Int] 1 : Int   and   f [Bool] true : Bool',
        leftBottomLine2: 'No Int ~ Bool clash occurs!',
        leftBottomTone: 'ok',
        arrowLabel: 'T-TYAPP',
        arrowTone: 'ok',
        rightRows: [
          { id: 'r1', title: 'Pair element 1', badge: 'Int', value: '(Λα. λx. x) [Int] 1 → 1', tone: 'ok' },
          { id: 'r2', title: 'Pair element 2', badge: 'Bool', value: '(Λα. λx. x) [Bool] true → true', tone: 'ok' },
        ],
        resultTitle: 'BOTH BRANCHES TYPECHECK',
        resultText: 'Body yields (Int × Bool); id matches f : ∀α. α → α.',
        resultTone: 'ok',
        bannerTone: 'lab-banner--ok',
      };
    }
    return {
      leftRows: [
        { id: 'l1', title: 'Type Erasure', badge: 'zero overhead', value: 'Erase Λα & [τ] → λf. (f 1, f true)', tone: 'ok' },
        { id: 'l2', title: 'Strong Normalization', badge: 'Girard 1972', value: 'Every well-typed System F term halts!', tone: 'ok' },
      ],
      leftBottomTitle: 'TRADEOFF: WELLS (1999) UNDECIDABILITY',
      leftBottomLine1: 'With annotations (System F / GHC RankNTypes): decidable',
      leftBottomLine2: 'Without annotations: inference is undecidable!',
      leftBottomTone: 'accent',
      arrowLabel: 'VERDICT',
      arrowTone: 'ok',
      rightRows: [
        { id: 'r1', title: 'app id : (Int × Bool)', badge: 'accepted ✓', value: 'Evaluates cleanly to (1, true)', tone: 'ok' },
        { id: 'r2', title: 'Parametricity Theorem', badge: 'free theorem', value: '∀α. α→α MUST be identity function', tone: 'ok' },
      ],
      resultTitle: 'ACCEPTED IN SYSTEM F',
      resultText: 'Rank-2 f instantiates [Int] and [Bool] independently ✓',
      resultTone: 'ok',
      bannerTone: 'lab-banner--ok',
    };
  }

  if (presetId === 'existential-skolem') {
    if (step === 0) {
      return {
        leftRows: [
          { id: 'l1', title: 'pack ⟨Int, impl⟩', badge: 'hides Int', value: 'pkg : ∃α. { val: α, get: α → Int }', tone: 'accent' },
          { id: 'l2', title: 'Bad: unpack & return', badge: 'returns x.val', value: 'unpack ⟨α, x⟩ = pkg in x.val', tone: 'warn' },
        ],
        leftBottomTitle: 'EXISTENTIAL ABSTRACTION BOUNDARY',
        leftBottomLine1: 'Callers see ONLY α, never the witness Int',
        leftBottomLine2: 'Predict if returning x.val : α is allowed',
        leftBottomTone: 'accent',
        arrowLabel: 'PREDICT',
        arrowTone: 'accent',
        rightRows: [
          { id: 'r1', title: 'Bad body type', badge: 'pending', value: 'τ_body = ???', tone: 'warn' },
          { id: 'r2', title: 'Good: x.get(x.val)', badge: 'pending', value: 'τ_body = Int', tone: 'accent' },
        ],
        resultTitle: 'T-UNPACK SCOPE CHECK',
        resultText: 'Lock your prediction above, then step.',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        leftRows: [
          { id: 'l1', title: 'T-Pack Verification', badge: 'witness = Int', value: '{val: 41, get: λs.s+1} : [Int/α]{...}', tone: 'ok' },
          { id: 'l2', title: 'T-Unpack Scope Open', badge: 'fresh Skolem α', value: 'x : { val: α, get: α → Int }', tone: 'accent' },
        ],
        leftBottomTitle: 'RIGID SKOLEM TYPE VARIABLE α',
        leftBottomLine1: 'α is opaque: α ≠ Int, α ≠ Bool inside body',
        leftBottomLine2: 'Only x.get knows how to consume x.val!',
        leftBottomTone: 'accent',
        arrowLabel: 'OPEN α',
        arrowTone: 'accent',
        rightRows: [
          { id: 'r1', title: 'Bad: x.val', badge: 'inferred', value: 'Body has type τ_body = α', tone: 'warn' },
          { id: 'r2', title: 'Good: x.get(x.val)', badge: 'α → Int on α', value: 'Body has type τ_body = Int', tone: 'ok' },
        ],
        resultTitle: 'SKOLEM BOUNDARY CHECK NEXT',
        resultText: 'Check side condition α ∉ ftv(τ_body) on both expressions.',
        resultTone: 'warn',
        bannerTone: '',
      };
    }
    if (step === 2) {
      return {
        leftRows: [
          { id: 'l1', title: 'Check Bad: α ∉ ftv(α)?', badge: 'VIOLATION ✗', value: 'ftv(α) = {α} ⇒ α ESCAPES!', tone: 'danger' },
          { id: 'l2', title: 'Check Good: α ∉ ftv(Int)?', badge: 'SAFE ✓', value: 'ftv(Int) = ∅ ⇒ α stays hidden!', tone: 'ok' },
        ],
        leftBottomTitle: 'WHY ESCAPE WOULD BREAK SOUNDNESS',
        leftBottomLine1: 'If two packages pack ⟨Int,...⟩ and ⟨String,...⟩,',
        leftBottomLine2: 'leaking x.val would let caller pass Int to String.get!',
        leftBottomTone: 'danger',
        arrowLabel: 'ESCAPE CHECK',
        arrowTone: 'danger',
        rightRows: [
          { id: 'r1', title: 'Bad: unpack ... in x.val', badge: 'REJECTED ✗', value: 'Skolem escape error!', tone: 'danger' },
          { id: 'r2', title: 'Good: x.get(x.val)', badge: 'ACCEPTED ✓', value: 'Type Int (returns 42)', tone: 'ok' },
        ],
        resultTitle: 'SKOLEM ESCAPE BLOCKED',
        resultText: 'T-Unpack rejects returning α outside its lexical scope!',
        resultTone: 'danger',
        bannerTone: 'lab-banner--danger',
      };
    }
    return {
      leftRows: [
        { id: 'l1', title: 'Heterogeneous Vec', badge: '∃α. (α, α→Int)', value: '[pack⟨Int,...⟩, pack⟨Float,...⟩] ✓', tone: 'ok' },
        { id: 'l2', title: 'Typed Closure Conv.', badge: 'MMH 1996', value: '∃env. (env × (env × Arg → Ret))', tone: 'ok' },
      ],
      leftBottomTitle: 'REAL-WORLD EXISTENTIALS (RUST / OCAML)',
      leftBottomLine1: 'Vec<Box<dyn Draw>> is literally Vec<∃α:Draw. α>',
      leftBottomLine2: 'Rust `impl Trait` return = zero-box static ∃α:Trait. α',
      leftBottomTone: 'ok',
      arrowLabel: 'VERDICT',
      arrowTone: 'ok',
      rightRows: [
        { id: 'r1', title: 'Bad: x.val escape', badge: 'blocked ✗', value: 'α ∈ ftv(α) rejected at compile time', tone: 'danger' },
        { id: 'r2', title: 'Good: x.get(x.val)', badge: 'safe ✓', value: 'Representation independence holds!', tone: 'ok' },
      ],
      resultTitle: 'VERDICT: SKOLEM ESCAPE PREVENTED',
      resultText: 'Bad fails α ∉ ftv(τ_body); Good yields Int safely ✓',
      resultTone: 'ok',
      bannerTone: 'lab-banner--ok',
    };
  }

  if (presetId === 'gadt-equality') {
    if (step === 0) {
      return {
        leftRows: [
          { id: 'l1', title: 'Function signature', badge: 'polymorphic a', value: 'fn eval<a>(e: Expr<a>) -> a', tone: 'accent' },
          { id: 'l2', title: 'Constructor LitInt', badge: 'indexed Expr<Int>', value: 'LitInt(n: Int) : Expr<Int>', tone: 'accent' },
        ],
        leftBottomTitle: 'WHY ORDINARY ADTs FAIL HERE',
        leftBottomLine1: 'In ADT `enum Expr<a>`, every branch returns Expr<a>',
        leftBottomLine2: 'Predict why GADT `LitInt(n) => n` satisfies return `a`',
        leftBottomTone: 'accent',
        arrowLabel: 'PREDICT',
        arrowTone: 'accent',
        rightRows: [
          { id: 'r1', title: 'Arm LitInt(n) => n', badge: 'pending', value: 'Int == a ???', tone: 'warn' },
          { id: 'r2', title: 'Arm LitBool(b) => b', badge: 'pending', value: 'Bool == a ???', tone: 'warn' },
        ],
        resultTitle: 'GADT PATTERN REFINEMENT',
        resultText: 'Select your prediction above, then step.',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        leftRows: [
          { id: 'l1', title: 'Match e : Expr<a>', badge: 'against LitInt', value: 'Unify Expr<a> ~ Expr<Int>', tone: 'ok' },
          { id: 'l2', title: 'Local Witness Gained', badge: 'in arm 1 ONLY', value: 'Coercion eq : (a ~ Int)', tone: 'ok' },
        ],
        leftBottomTitle: 'EXISTENTIAL EQUALITY COERCION (System FC)',
        leftBottomLine1: 'LitInt stores zero runtime tag bits for (a ~ Int) beyond',
        leftBottomLine2: 'the constructor tag already needed for `match`!',
        leftBottomTone: 'ok',
        arrowLabel: 'REFINE a',
        arrowTone: 'ok',
        rightRows: [
          { id: 'r1', title: 'Arm 1 context', badge: 'a ~ Int', value: 'n : Int  ⇒  cast[eq] n : a ✓', tone: 'ok' },
          { id: 'r2', title: 'Arm 2 context', badge: 'a ~ Bool', value: 'b : Bool ⇒  cast[eq] b : a ✓', tone: 'ok' },
        ],
        resultTitle: 'BRANCH-LOCAL TYPE EQUALITY',
        resultText: 'Each match arm refines `a` differently without clashes!',
        resultTone: 'ok',
        bannerTone: '',
      };
    }
    if (step === 2) {
      return {
        leftRows: [
          { id: 'l1', title: 'Arm 3: Add(x, y)', badge: 'witness a ~ Int', value: 'x : Expr<Int>,  y : Expr<Int>', tone: 'ok' },
          { id: 'l2', title: 'Recursive calls', badge: 'polymorphic eval', value: 'eval(x) : Int,  eval(y) : Int', tone: 'ok' },
        ],
        leftBottomTitle: 'ABSURD / UNREACHABLE ARMS',
        leftBottomLine1: 'In `fn evalInt(e: Expr<Int>) -> Int`: matching LitBool',
        leftBottomLine2: 'forces Int ~ Bool (contradiction!) → branch is dead code',
        leftBottomTone: 'accent',
        arrowLabel: 'CHECK ADD',
        arrowTone: 'ok',
        rightRows: [
          { id: 'r1', title: 'eval(x) + eval(y)', badge: 'Int + Int', value: 'Returns Int ≡ a (via a ~ Int) ✓', tone: 'ok' },
          { id: 'r2', title: 'Runtime overhead', badge: 'type erasure', value: 'ZERO boxing (direct int/bool AST)!', tone: 'ok' },
        ],
        resultTitle: 'FULL WELL-TYPED INTERPRETER',
        resultText: 'Ill-typed ASTs like Add(LitInt(1), LitBool(true)) cannot even be built!',
        resultTone: 'ok',
        bannerTone: 'lab-banner--ok',
      };
    }
    return {
      leftRows: [
        { id: 'l1', title: 'Static Invariant', badge: 'impossible state', value: 'Add(LitInt, LitBool) rejected statically', tone: 'ok' },
        { id: 'l2', title: 'Inference Caveat', badge: 'OutsideIn(X)', value: 'GADT return types require signature annotation', tone: 'warn' },
      ],
      leftBottomTitle: 'WHY GADT INFERENCE NEEDS SIGNATURES',
      leftBottomLine1: 'Without `eval : Expr<a> -> a`, inferring a from Int & Bool fails!',
      leftBottomLine2: 'GHC OutsideIn(X) isolates local equalities inside branches',
      leftBottomTone: 'accent',
      arrowLabel: 'VERDICT',
      arrowTone: 'ok',
      rightRows: [
        { id: 'r1', title: 'LitInt(n) => n', badge: 'verified ✓', value: 'Refines via local witness (a ~ Int)', tone: 'ok' },
        { id: 'r2', title: 'Production Uses', badge: 'Haskell / OCaml', value: 'Typed DSLs, protocol state machines', tone: 'ok' },
      ],
      resultTitle: 'GADT WITNESS CONFIRMED',
      resultText: 'Pattern matching unpacks local equality witness (a ~ Int) ✓',
      resultTone: 'ok',
      bannerTone: 'lab-banner--ok',
    };
  }

  // smt-refinement
  if (step === 0) {
    return {
      leftRows: [
        { id: 'l1', title: 'Path Condition Γ', badge: 'guard assumed', value: '0 ≤ idx  ∧  idx < len(arr)', tone: 'accent' },
        { id: 'l2', title: 'Arg Passed: idx + 1', badge: 'actual type', value: '{ v: Int | v = idx + 1 }', tone: 'warn' },
      ],
      leftBottomTitle: 'TARGET PARAMETER REFINEMENT',
      leftBottomLine1: 'i : { v: Int | 0 ≤ v ∧ v < len(arr) }',
      leftBottomLine2: 'Predict Z3 outcome for subtyping check on (idx + 1)',
      leftBottomTone: 'accent',
      arrowLabel: 'PREDICT',
      arrowTone: 'accent',
      rightRows: [
        { id: 'r1', title: 'Verification Cond (VC)', badge: 'pending', value: 'Γ ∧ (v=idx+1) ⇒ (0≤v ∧ v<len)?', tone: 'warn' },
        { id: 'r2', title: 'Z3 Check on ¬VC', badge: 'pending', value: 'SAT or UNSAT?', tone: 'warn' },
      ],
      resultTitle: 'SMT REFINEMENT CHECK',
      resultText: 'Select your prediction above, then inspect the VC.',
      resultTone: 'accent',
      bannerTone: '',
    };
  }
  if (step === 1) {
    return {
      leftRows: [
        { id: 'l1', title: 'Subtype Rule (<:)', badge: 'Liquid / Verus', value: '{v|P₁} <: {v|P₂}  iff  Γ ∧ P₁ ⇒ P₂', tone: 'accent' },
        { id: 'l2', title: 'Substitute Γ & P₁', badge: 'QF_LIA formula', value: '(0≤idx ∧ idx<len ∧ v=idx+1) ⇒ (0≤v ∧ v<len)', tone: 'accent' },
      ],
      leftBottomTitle: 'DECIDABLE SMT FRAGMENT (QF_LIA)',
      leftBottomLine1: 'No arbitrary functions/recursion inside predicates P!',
      leftBottomLine2: 'Linear integer inequalities stay decidable via Z3',
      leftBottomTone: 'ok',
      arrowLabel: 'EMIT VC',
      arrowTone: 'accent',
      rightRows: [
        { id: 'r1', title: 'Lower bound 0 ≤ v', badge: '0 ≤ idx ⇒ 1 ≤ v', value: '0 ≤ v  HOLDS ✓', tone: 'ok' },
        { id: 'r2', title: 'Upper bound v < len', badge: 'idx < len ⇒ idx+1 < len?', value: 'SUSPICIOUS! Check ¬VC in Z3', tone: 'warn' },
      ],
      resultTitle: 'VC EMITTED TO Z3',
      resultText: 'Lower bound holds; upper bound idx + 1 < len is unverified.',
      resultTone: 'warn',
      bannerTone: 'lab-banner--warn',
    };
  }
  if (step === 2) {
    return {
      leftRows: [
        { id: 'l1', title: 'Negated Goal ¬VC', badge: 'seek bug!', value: '0 ≤ idx ∧ idx < len ∧ idx + 1 ≥ len', tone: 'danger' },
        { id: 'l2', title: 'Z3 Solver Result', badge: 'QF_LIA', value: 'SAT! (Bug found in < 1 ms)', tone: 'danger' },
      ],
      leftBottomTitle: 'CONCRETE COUNTEREXAMPLE MODEL',
      leftBottomLine1: 'Z3 witness: len(arr) = 4, idx = 3, v = idx + 1 = 4',
      leftBottomLine2: 'Passes guard (3 < 4), yet v = 4 is OUT OF BOUNDS!',
      leftBottomTone: 'danger',
      arrowLabel: 'Z3: SAT ✗',
      arrowTone: 'danger',
      rightRows: [
        { id: 'r1', title: 'get_safe(arr, idx + 1)', badge: 'REJECTED ✗', value: 'Compile-time refinement failure!', tone: 'danger' },
        { id: 'r2', title: 'Fix: guard idx + 1 < len', badge: 'Z3: UNSAT ✓', value: 'Proves 0 ≤ idx+1 < len statically', tone: 'ok' },
      ],
      resultTitle: 'OFF-BY-ONE CAUGHT STATICALLY',
      resultText: 'SAT(¬VC) rejects unsafe indexing with witness idx = len − 1!',
      resultTone: 'danger',
      bannerTone: 'lab-banner--danger',
    };
  }
  return {
    leftRows: [
      { id: 'l1', title: 'When VC Passes (UNSAT)', badge: 'get_safe(arr, idx)', value: '¬VC is UNSAT ⇒ 0% runtime bounds checks!', tone: 'ok' },
      { id: 'l2', title: 'Production Engines', badge: '2024–2026', value: 'Liquid Haskell, F*, Rust Verus', tone: 'ok' },
    ],
    leftBottomTitle: 'REFINEMENT VS. FULL DEPENDENT TYPES',
    leftBottomLine1: 'Lean 4 / Coq: arbitrary proofs in Π/Σ (expressive, manual)',
    leftBottomLine2: 'Verus / Liquid Haskell: SMT automates arithmetic proofs!',
    leftBottomTone: 'ok',
    arrowLabel: 'VERDICT',
    arrowTone: 'ok',
    rightRows: [
      { id: 'r1', title: 'idx + 1 under idx < len', badge: 'SAT ✗', value: 'Rejected with counterexample idx = len−1', tone: 'danger' },
      { id: 'r2', title: 'idx under idx < len', badge: 'UNSAT ✓', value: 'Array bounds check eliminated statically', tone: 'ok' },
    ],
    resultTitle: 'SMT VERIFICATION CONDITION VERDICT',
    resultText: 'Z3 finds SAT counterexample (idx = len − 1) and blocks bug ✓',
    resultTone: 'ok',
    bannerTone: 'lab-banner--ok',
  };
}

function toneColors(tone: 'accent' | 'ok' | 'warn' | 'danger') {
  if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
  if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
  if (tone === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
  return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
}

export function SystemFExistentialRefinementLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('system-f-rank2');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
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
        '.sf-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step === 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = preset.options.find((o) => o.id === preset.truth)?.label ?? preset.truth;
  const userLabel = preset.options.find((o) => o.id === prediction)?.label ?? prediction;
  const leftBottomColors = toneColors(scene.leftBottomTone);
  const arrowColors = toneColors(scene.arrowTone);
  const resultColors = toneColors(scene.resultTone);

  return (
    <CustomLab
      title="Interactive System F, Existential Skolems, GADTs & SMT Refinements Lab"
      badge="Advanced Types · POE"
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
              fontSize: '0.75rem',
              lineHeight: 1.45,
              overflowX: 'auto',
              color: 'var(--text)',
            }}
          >
            <code>{preset.exprSnippet}</code>
          </pre>

          <svg
            viewBox="0 0 780 264"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
            role="img"
            aria-label={`Advanced type checking and verification state for ${preset.title}`}
          >
            <defs>
              <marker id="sf-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="sf-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="sf-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="sf-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {/* Left Container */}
            <rect x="10" y="10" width="336" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="24" y="31" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              TYPE CONTEXT Δ; Γ &amp; CONSTRAINTS
            </text>

            {scene.leftRows.map((row, idx) => {
              const y = 44 + idx * 56;
              const colors = toneColors(row.tone);
              return (
                <g key={row.id} className="sf-lab-anim">
                  <rect x="22" y={y} width="312" height="46" rx="7" fill={colors.fill} stroke={colors.stroke} strokeWidth="1.5" />
                  <text x="34" y={y + 18} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={colors.stroke}>
                    {row.title}
                  </text>
                  <text x="322" y={y + 18} textAnchor="end" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {row.badge}
                  </text>
                  <text x="34" y={y + 36} fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {row.value}
                  </text>
                </g>
              );
            })}

            <g className="sf-lab-anim">
              <rect
                x="22"
                y="162"
                width="312"
                height="78"
                rx="7"
                fill={leftBottomColors.fill}
                stroke={leftBottomColors.stroke}
                strokeWidth="1.5"
              />
              <text x="34" y="182" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill={leftBottomColors.stroke}>
                {scene.leftBottomTitle}
              </text>
              <text x="34" y="203" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {scene.leftBottomLine1}
              </text>
              <text x="34" y="222" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {scene.leftBottomLine2}
              </text>
            </g>

            {/* Center Transition Arrow */}
            <g className="sf-lab-anim">
              <line
                x1="350"
                y1="132"
                x2="428"
                y2="132"
                stroke={arrowColors.stroke}
                strokeWidth="2.2"
                markerEnd={`url(#sf-arr-${scene.arrowTone})`}
              />
              <rect
                x="351"
                y="98"
                width="78"
                height="22"
                rx="5"
                fill="var(--bg-elevated)"
                stroke={arrowColors.stroke}
                strokeWidth="1.2"
              />
              <text
                x="390"
                y="113"
                textAnchor="middle"
                fontSize="8.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={arrowColors.stroke}
              >
                {scene.arrowLabel}
              </text>
            </g>

            {/* Right Container */}
            <rect x="434" y="10" width="336" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="448" y="31" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              JUDGMENT / SOLVER VERIFICATION
            </text>

            {scene.rightRows.map((row, idx) => {
              const y = 44 + idx * 56;
              const colors = toneColors(row.tone);
              return (
                <g key={row.id} className="sf-lab-anim">
                  <rect x="446" y={y} width="312" height="46" rx="7" fill={colors.fill} stroke={colors.stroke} strokeWidth="1.5" />
                  <text x="458" y={y + 18} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={colors.stroke}>
                    {row.title}
                  </text>
                  <text x="746" y={y + 18} textAnchor="end" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {row.badge}
                  </text>
                  <text x="458" y={y + 36} fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {row.value}
                  </text>
                </g>
              );
            })}

            <g className="sf-lab-anim">
              <rect
                x="446"
                y="162"
                width="312"
                height="78"
                rx="7"
                fill={resultColors.fill}
                stroke={resultColors.stroke}
                strokeWidth="1.6"
              />
              <text x="458" y="182" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill={resultColors.stroke}>
                {scene.resultTitle}
              </text>
              <text x="458" y="209" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {scene.resultText}
              </text>
            </g>
          </svg>
        </div>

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
                  <strong>Verdict:</strong> {truthLabel} — {preset.verdictNote}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : `Your prediction (${userLabel}) differed`}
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
