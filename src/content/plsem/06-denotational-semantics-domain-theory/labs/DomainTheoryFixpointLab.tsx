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

type PresetId = 'church-yz' | 'kleene-chain' | 'pcf-por' | 'alive2-ub';

interface DomainRow {
  id: string;
  title: string;
  badge: string;
  value: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger';
}

interface DomainScene {
  leftRows: DomainRow[];
  leftBottomTitle: string;
  leftBottomLine1: string;
  leftBottomLine2: string;
  leftBottomTone: 'accent' | 'ok' | 'warn' | 'danger';
  arrowLabel: string;
  arrowTone: 'accent' | 'ok' | 'warn' | 'danger';
  rightRows: DomainRow[];
  resultTitle: string;
  resultText: string;
  resultTone: 'accent' | 'ok' | 'warn' | 'danger';
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
}

interface PredictionOption {
  id: string;
  label: string;
}

interface DomainPreset {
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

const PRESETS: Record<PresetId, DomainPreset> = {
  'church-yz': {
    id: 'church-yz',
    shortLabel: '1. Y vs. Z Combinators',
    title: 'Call-by-Name Y vs. Call-by-Value Z Fixed-Point Combinator',
    ruleTag: 'Untyped λ-Calculus · Self-Application',
    exprSnippet: `Y = λf. (λx. f (x x)) (λx. f (x x))\nZ = λf. (λx. f (λv. x x v)) (λx. f (λv. x x v))`,
    predictionQuestion:
      'We evaluate (Y F 3) versus (Z F 3) in a strict Call-by-Value (CBV) language like OCaml/JS. What happens?',
    options: [
      { id: 'both-6', label: 'Both Y and Z return 6' },
      { id: 'y-loops-z-6', label: 'Y loops forever; Z returns 6' },
      { id: 'z-loops-y-6', label: 'Z loops forever; Y returns 6' },
      { id: 'type-error', label: 'Neither can run without types' },
    ],
    truth: 'y-loops-z-6',
    stepSummaries: [
      'Inspect Y and Z applied to F = λf. λn. if n==0 then 1 else n * f(n-1). Predict how strict CBV treats (x x) inside Y versus (λv. x x v) inside Z.',
      'Step 1 (Y under CBV): Y F reduces to (λx. F (x x)) (λx. F (x x)) → F (M M). Before calling F, CBV insists on evaluating the argument (M M) first!',
      'Step 2 (Divergence vs. η-Thunk): (M M) expands to F (M M) → F (F (M M)) → ∞ (stack overflow!). In Z, (λv. x x v) is already a lambda value, so F receives a suspended thunk!',
      'Step 3 (Z terminates): Z F 3 unfolds F only when (λv. M M v) receives 2, then 1, then 0, returning 3 * 2 * 1 * 1 = 6 cleanly under strict CBV.',
    ],
    verdictNote:
      'η-expanding (x x) into (λv. x x v) blocks premature self-application under strict CBV evaluation.',
  },
  'kleene-chain': {
    id: 'kleene-chain',
    shortLabel: '2. Kleene Chain Fⁿ(⊥)',
    title: 'Kleene Fixed-Point Chain F⁰(⊥) ⊑ F¹(⊥) ⊑ F²(⊥) ⊑ … on [ℕ_⊥ → ℕ_⊥]',
    ruleTag: 'ω-CPO · Scott Continuity',
    exprSnippet: `F(g)(n) = if (n == 0) then 1 else n * g(n - 1)\nApproximants: F⁰(⊥) = λn. ⊥,  Fᵏ⁺¹(⊥) = F(Fᵏ(⊥))`,
    predictionQuestion:
      'Starting from F⁰(⊥) = λn. ⊥, what does the 2nd approximant F²(⊥) return on inputs (0, 1, 2)?',
    options: [
      { id: 'all-bot', label: '(⊥, ⊥, ⊥)' },
      { id: 'one-bot-bot', label: '(1, ⊥, ⊥)' },
      { id: 'one-one-bot', label: '(1, 1, ⊥)' },
      { id: 'one-one-two', label: '(1, 1, 2)' },
    ],
    truth: 'one-one-bot',
    stepSummaries: [
      'Inspect the semantic functional F on partial functions [ℕ_⊥ → ℕ_⊥]. Predict which inputs become defined (≠ ⊥) after 2 applications of F.',
      'F⁰(⊥) = ∅ (all inputs map to ⊥). Applying F once yields F¹(⊥)(0) = 1 (base case does not call g), while F¹(⊥)(1) = 1 * F⁰(⊥)(0) = 1 * ⊥ = ⊥.',
      'Applying F a second time gives F²(⊥)(0) = 1 and F²(⊥)(1) = 1 * F¹(⊥)(0) = 1! For n = 2, 2 * F¹(⊥)(1) = 2 * ⊥ = ⊥ (strict multiplication).',
      'F³(⊥) defines {0↦1, 1↦1, 2↦2}; F⁴(⊥) defines {0..3}. By Kleene’s Theorem, the least upper bound ⊔_{n≥0} Fⁿ(⊥) is the total factorial function!',
    ],
    verdictNote:
      'Each step Fⁿ(⊥) extends the domain of definition by one more recursion depth until the ω-chain supremum yields lfp(F).',
  },
  'pcf-por': {
    id: 'pcf-por',
    shortLabel: '3. PCF Parallel-OR Gap',
    title: 'Plotkin’s PCF Counterexample: Adequate Yet Not Fully Abstract',
    ruleTag: 'Adequacy ≠ Full Abstraction',
    exprSnippet: `T₁ = λg. if (g true ⊥) then (if (g ⊥ true) then (if (g false false) then ⊥ else true) else ⊥) else ⊥\nT₂ = λg. ⊥`,
    predictionQuestion:
      'In sequential PCF, are T₁ and T₂ contextually equivalent (T₁ ≃_ctx T₂), and do they have equal Scott denotations (⟦T₁⟧ = ⟦T₂⟧)?',
    options: [
      { id: 'ctx-eq-den-neq', label: 'T₁ ≃_ctx T₂ holds, but ⟦T₁⟧ ≠ ⟦T₂⟧' },
      { id: 'both-eq', label: 'Both T₁ ≃_ctx T₂ and ⟦T₁⟧ = ⟦T₂⟧ hold' },
      { id: 'ctx-neq-den-eq', label: 'T₁ ≄_ctx T₂, yet ⟦T₁⟧ = ⟦T₂⟧' },
      { id: 'not-adequate', label: 'PCF lacks adequacy even at ground types' },
    ],
    truth: 'ctx-eq-den-neq',
    stepSummaries: [
      'Inspect T₁ and T₂ (both type Bool → Bool → Bool → Bool). Predict whether sequential PCF programs can distinguish T₁ from always-divergent T₂.',
      'Operational check: Any definable sequential PCF function g must inspect arg1 first (so g ⊥ true = ⊥), arg2 first (so g true ⊥ = ⊥), or neither (constant!).',
      'Thus for EVERY sequential PCF term g, T₁ g diverges to ⊥, matching T₂ g: T₁ and T₂ are operationally indistinguishable (T₁ ≃_ctx T₂)!',
      'Scott domain gap: Continuous Parallel-OR (por true ⊥ = true, por ⊥ true = true, por false false = false) lives in the domain model, giving ⟦T₁⟧(por) = true ≠ ⊥ = ⟦T₂⟧(por)!',
    ],
    verdictNote:
      'Standard Scott domains contain non-sequential continuous functions like por, making PCF adequate at Nat/Bool yet NOT fully abstract.',
  },
  'alive2-ub': {
    id: 'alive2-ub',
    shortLabel: '4. LLVM Alive2 Refinement',
    title: 'LLVM Alive2 Denotational Refinement Under Signed-Overflow Poison',
    ruleTag: '2024–2026 SOTA · Alive2 / Poison',
    exprSnippet: `Src: %r = add nsw i32 %x, 1 ; %c = icmp sgt %r, %x ; ret i1 %c\nTgt: ret i1 true`,
    predictionQuestion:
      'If %x = INT_MAX (2³¹ − 1), Src produces poison. Is optimizing Src ⇝ Tgt (ret i1 true) sound in Alive2’s denotational semantics?',
    options: [
      { id: 'sound-refine', label: 'Sound: true refines poison (true ⊑_ref poison)' },
      { id: 'unsound-intmax', label: 'Unsound: INT_MAX wraps to INT_MIN (false)' },
      { id: 'unsound-ub', label: 'Unsound: Target introduces immediate UB' },
      { id: 'only-without-nsw', label: 'Only sound if nsw is removed' },
    ],
    truth: 'sound-refine',
    stepSummaries: [
      'Inspect %r = add nsw i32 %x, 1 followed by icmp sgt %r, %x. Predict how Alive2’s denotational semantics treats %x = INT_MAX.',
      'Case 1 (%x < INT_MAX): No signed wrap occurs, so %x + 1 > %x evaluates to true in both Src and Tgt (exact match).',
      'Case 2 (%x = INT_MAX): Without nsw, wrapping yields INT_MIN < INT_MAX (false → UNSOUND!). WITH nsw, signed overflow produces deferred poison, which propagates through icmp to ret i1 poison.',
      'Refinement Check: In Alive2, returning a concrete value refines returning poison (true ⊑_ref poison) because poison permits the compiler to choose any i1 result! Z3 reports UNSAT for counterexamples → SOUND ✓.',
    ],
    verdictNote:
      'LLVM poison is a deferred non-deterministic value; replacing poison with true is a valid denotational refinement (whereas hoisting udiv introduces immediate UB and fails).',
  },
};

const STEP_LABELS = ['0. Predict', '1. Step One', '2. Step Two', '3. Fixed Point / Verdict'];

function getScene(presetId: PresetId, step: number): DomainScene {
  if (presetId === 'church-yz') {
    if (step === 0) {
      return {
        leftRows: [
          { id: 'l1', title: 'Y (CBN Fixed Point)', badge: 'eager arg?', value: 'λf. (λx. f(x x))(λx. f(x x))', tone: 'accent' },
          { id: 'l2', title: 'Z (CBV Fixed Point)', badge: 'η-thunk', value: 'λf. (λx. f(λv. x x v))(...)', tone: 'accent' },
        ],
        leftBottomTitle: 'EVALUATION STRATEGY: STRICT CBV',
        leftBottomLine1: 'Arguments must reduce to values before β-reduction',
        leftBottomLine2: 'Predict Y F 3 vs. Z F 3 under CBV',
        leftBottomTone: 'accent',
        arrowLabel: 'PREDICT',
        arrowTone: 'accent',
        rightRows: [
          { id: 'r1', title: 'Y F 3 (CBV)', badge: 'pending', value: '???', tone: 'warn' },
          { id: 'r2', title: 'Z F 3 (CBV)', badge: 'pending', value: '???', tone: 'warn' },
        ],
        resultTitle: 'CALL-BY-VALUE TRACE',
        resultText: 'Lock your prediction above, then step.',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        leftRows: [
          { id: 'l1', title: 'Y F unfolds M M', badge: 'M = λx. F(x x)', value: 'Y F → M M → F (M M)', tone: 'warn' },
          { id: 'l2', title: 'CBV Rule on F (M M)', badge: 'strict arg', value: 'Must evaluate (M M) BEFORE F!', tone: 'danger' },
        ],
        leftBottomTitle: 'REDEX SELECTED UNDER CBV',
        leftBottomLine1: 'Y F = F (M M) has redex (M M) in arg position',
        leftBottomLine2: 'F never even sees n = 3 yet!',
        leftBottomTone: 'danger',
        arrowLabel: 'STEP 1',
        arrowTone: 'warn',
        rightRows: [
          { id: 'r1', title: 'Y F 3 Stack', badge: 'expanding', value: 'F (F (M M)) 3 ...', tone: 'danger' },
          { id: 'r2', title: 'Z F unfolds N N', badge: 'N = λx. F(λv.x x v)', value: 'Z F → F (λv. N N v)', tone: 'ok' },
        ],
        resultTitle: 'KEY STRUCTURAL DIFFERENCE',
        resultText: 'λv. N N v is ALREADY a value (lambda abstraction)!',
        resultTone: 'warn',
        bannerTone: 'lab-banner--warn',
      };
    }
    if (step === 2) {
      return {
        leftRows: [
          { id: 'l1', title: 'Y F 3 Trace', badge: 'diverges', value: 'F(F(F(...(M M)...))) → ⊥', tone: 'danger' },
          { id: 'l2', title: 'Z F 3 Trace', badge: 'call n=3', value: '(λn. if n==0 then 1 else n*f(n-1)) 3', tone: 'ok' },
        ],
        leftBottomTitle: 'LAZY THUNK UNFOLDS ON DEMAND',
        leftBottomLine1: 'f is bound to (λv. N N v) without evaluating N N',
        leftBottomLine2: 'Returns 3 * (Z F 2) → 3 * 2 * (Z F 1)',
        leftBottomTone: 'ok',
        arrowLabel: 'UNFOLD',
        arrowTone: 'ok',
        rightRows: [
          { id: 'r1', title: 'Y F 3 Outcome', badge: 'CBV crash', value: 'Diverges (⊥ / Stack Overflow)', tone: 'danger' },
          { id: 'r2', title: 'Z F 3 Progress', badge: 'n = 3→2→1→0', value: '3 * 2 * 1 * (Z F 0)', tone: 'ok' },
        ],
        resultTitle: 'BASE CASE REACHED',
        resultText: 'At n = 0, F returns 1 and never calls f again!',
        resultTone: 'ok',
        bannerTone: 'lab-banner--ok',
      };
    }
    return {
      leftRows: [
        { id: 'l1', title: 'Y F 3 (Call-by-Name)', badge: 'lazy ok', value: '6 (safe only if arg is lazy)', tone: 'warn' },
        { id: 'l2', title: 'Y F 3 (Call-by-Value)', badge: 'diverges ✗', value: '⊥ (infinite self-application)', tone: 'danger' },
      ],
      leftBottomTitle: 'CBV η-EXPANSION INVARIANT',
      leftBottomLine1: 'Wrapping (x x) as (λv. x x v) suspends recursion',
      leftBottomLine2: 'Matches real strict closures in OCaml / JS / Rust',
      leftBottomTone: 'ok',
      arrowLabel: 'VERDICT',
      arrowTone: 'ok',
      rightRows: [
        { id: 'r1', title: 'Z F 3 (Strict CBV)', badge: 'terminates ✓', value: '3 * 2 * 1 * 1 = 6', tone: 'ok' },
        { id: 'r2', title: 'Fixed-Point Eq', badge: 'Z F v ≡ F(Z F) v', value: 'Extensionally equal on values!', tone: 'ok' },
      ],
      resultTitle: 'OUTCOME',
      resultText: 'Y diverges under CBV; Z returns 6 ✓',
      resultTone: 'ok',
      bannerTone: 'lab-banner--ok',
    };
  }

  if (presetId === 'kleene-chain') {
    if (step === 0) {
      return {
        leftRows: [
          { id: 'l1', title: 'F⁰(⊥) = ⊥_fn', badge: 'depth 0', value: '{ }  (every n ↦ ⊥)', tone: 'accent' },
          { id: 'l2', title: 'Functional F(g)', badge: 'monotone', value: '0↦1; n↦n*g(n-1) for n>0', tone: 'accent' },
        ],
        leftBottomTitle: 'INFORMATION ORDER ⊑ ON [ℕ_⊥ → ℕ_⊥]',
        leftBottomLine1: 'g₁ ⊑ g₂ iff ∀n. g₁(n) = ⊥ ∨ g₁(n) = g₂(n)',
        leftBottomLine2: 'Predict F²(⊥) evaluated on (0, 1, 2)',
        leftBottomTone: 'accent',
        arrowLabel: 'PREDICT',
        arrowTone: 'accent',
        rightRows: [
          { id: 'r1', title: 'F¹(⊥)(0, 1, 2)', badge: 'pending', value: '(?, ?, ?)', tone: 'warn' },
          { id: 'r2', title: 'F²(⊥)(0, 1, 2)', badge: 'pending', value: '(?, ?, ?)', tone: 'warn' },
        ],
        resultTitle: 'KLEENE CHAIN APPROXIMANTS',
        resultText: 'Select a prediction, then step through F¹ and F².',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        leftRows: [
          { id: 'l1', title: 'F¹(⊥) = F(F⁰(⊥))', badge: 'n = 0', value: 'F¹(⊥)(0) = 1 (base case!)', tone: 'ok' },
          { id: 'l2', title: 'F¹(⊥)(n ≥ 1)', badge: 'calls F⁰(⊥)', value: 'n * F⁰(⊥)(n-1) = n * ⊥ = ⊥', tone: 'warn' },
        ],
        leftBottomTitle: 'STRICT MULTIPLICATION PRESERVES ⊥',
        leftBottomLine1: 'Graph(F¹(⊥)) = { 0 ↦ 1 }',
        leftBottomLine2: 'Notice F⁰(⊥) ⊑ F¹(⊥) holds strictly',
        leftBottomTone: 'ok',
        arrowLabel: 'APPLY F',
        arrowTone: 'accent',
        rightRows: [
          { id: 'r1', title: 'F⁰(⊥)(0, 1, 2)', badge: 'level 0', value: '(⊥, ⊥, ⊥)', tone: 'accent' },
          { id: 'r2', title: 'F¹(⊥)(0, 1, 2)', badge: 'level 1', value: '(1, ⊥, ⊥)', tone: 'ok' },
        ],
        resultTitle: 'CHAIN GROWTH',
        resultText: 'F¹(⊥) resolves n = 0; n ≥ 1 remain undefined (⊥).',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 2) {
      return {
        leftRows: [
          { id: 'l1', title: 'F²(⊥)(1) = 1 * F¹(⊥)(0)', badge: 'uses F¹(0)=1', value: '1 * 1 = 1 ✓', tone: 'ok' },
          { id: 'l2', title: 'F²(⊥)(2) = 2 * F¹(⊥)(1)', badge: 'uses F¹(1)=⊥', value: '2 * ⊥ = ⊥', tone: 'warn' },
        ],
        leftBottomTitle: 'GRAPH(F²(⊥)) = { 0 ↦ 1, 1 ↦ 1 }',
        leftBottomLine1: 'Chain so far: F⁰(⊥) ⊑ F¹(⊥) ⊑ F²(⊥)',
        leftBottomLine2: 'Defined prefix grows by +1 input per iteration',
        leftBottomTone: 'ok',
        arrowLabel: 'APPLY F',
        arrowTone: 'ok',
        rightRows: [
          { id: 'r1', title: 'F²(⊥)(0, 1, 2)', badge: 'level 2', value: '(1, 1, ⊥) ✓', tone: 'ok' },
          { id: 'r2', title: 'F³(⊥)(0, 1, 2)', badge: 'next step', value: '(1, 1, 2)  (2*1=2)', tone: 'accent' },
        ],
        resultTitle: '2ND APPROXIMANT COMPUTED',
        resultText: 'F²(⊥) returns (1, 1, ⊥) on inputs (0, 1, 2)!',
        resultTone: 'ok',
        bannerTone: 'lab-banner--ok',
      };
    }
    return {
      leftRows: [
        { id: 'l1', title: 'F⁴(⊥) Graph', badge: 'level 4', value: '{0↦1, 1↦1, 2↦2, 3↦6}', tone: 'ok' },
        { id: 'l2', title: 'Scott Continuity', badge: 'exact limit', value: 'F(⊔ Fⁿ(⊥)) = ⊔ Fⁿ⁺¹(⊥)', tone: 'ok' },
      ],
      leftBottomTitle: 'KLEENE FIXED-POINT THEOREM',
      leftBottomLine1: 'lfp(F) = ⊔_{n≥0} Fⁿ(⊥) = total factorial!',
      leftBottomLine2: 'Least fixed point equals operational recursion',
      leftBottomTone: 'ok',
      arrowLabel: 'SUPREMUM ⊔',
      arrowTone: 'ok',
      rightRows: [
        { id: 'r1', title: 'F²(⊥)(0, 1, 2)', badge: 'confirmed', value: '(1, 1, ⊥)', tone: 'ok' },
        { id: 'r2', title: '⊔_{n≥0} Fⁿ(⊥)(k)', badge: '∀k ∈ ℕ', value: 'k! (least fixed point ✓)', tone: 'ok' },
      ],
      resultTitle: 'LEAST FIXED POINT VERIFIED',
      resultText: 'F²(⊥)(0,1,2) = (1, 1, ⊥); ω-chain limit is fact ✓',
      resultTone: 'ok',
      bannerTone: 'lab-banner--ok',
    };
  }

  if (presetId === 'pcf-por') {
    if (step === 0) {
      return {
        leftRows: [
          { id: 'l1', title: 'Term T₁(g)', badge: 'nested tests', value: 'requires g(T,⊥)=T ∧ g(⊥,T)=T ∧ g(F,F)=F', tone: 'accent' },
          { id: 'l2', title: 'Term T₂(g)', badge: 'constant ⊥', value: 'λg. ⊥  (always diverges)', tone: 'accent' },
        ],
        leftBottomTitle: 'CONTEXTUAL EQUIVALENCE VS. DENOTATION',
        leftBottomLine1: 'Adequacy: ⟦M⟧ = c ⇔ M →* c at ground Bool/Nat',
        leftBottomLine2: 'Full Abstraction: M ≃_ctx N ⇔ ⟦M⟧ = ⟦N⟧ everywhere',
        leftBottomTone: 'accent',
        arrowLabel: 'PREDICT',
        arrowTone: 'accent',
        rightRows: [
          { id: 'r1', title: 'Sequential PCF Contexts', badge: 'T₁ ≃_ctx T₂?', value: '???', tone: 'warn' },
          { id: 'r2', title: 'Scott Domain Model', badge: '⟦T₁⟧ = ⟦T₂⟧?', value: '???', tone: 'warn' },
        ],
        resultTitle: 'PLOTKIN 1977 PCF QUESTION',
        resultText: 'Predict whether T₁ and T₂ agree operationally & denotationally.',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        leftRows: [
          { id: 'l1', title: 'Sequential g inspects arg1', badge: 'strict left', value: 'g(⊥, true) MUST diverge to ⊥!', tone: 'ok' },
          { id: 'l2', title: 'Sequential g inspects arg2', badge: 'strict right', value: 'g(true, ⊥) MUST diverge to ⊥!', tone: 'ok' },
        ],
        leftBottomTitle: 'ONLY OTHER OPTION: CONSTANT g',
        leftBottomLine1: 'If g ignores both args and returns true,',
        leftBottomLine2: 'then g(false, false) = true ⇒ T₁ hits else ⊥!',
        leftBottomTone: 'ok',
        arrowLabel: 'SEQ PCF',
        arrowTone: 'ok',
        rightRows: [
          { id: 'r1', title: '∀ sequential g in PCF', badge: 'case split', value: 'T₁(g) →* ⊥  ALWAYS', tone: 'ok' },
          { id: 'r2', title: 'Contextual Equivalence', badge: 'T₁ ≃_ctx T₂', value: 'HOLDS ✓ (indistinguishable)', tone: 'ok' },
        ],
        resultTitle: 'OPERATIONAL EQUIVALENCE PROVEN',
        resultText: 'No sequential PCF program context C[·] can separate T₁ from T₂.',
        resultTone: 'ok',
        bannerTone: '',
      };
    }
    if (step === 2) {
      return {
        leftRows: [
          { id: 'l1', title: 'por(true, ⊥) = true', badge: 'monotonic', value: 'por(⊥, true) = true', tone: 'warn' },
          { id: 'l2', title: 'por(false, false) = false', badge: 'continuous', value: 'por(⊥, ⊥) = ⊥', tone: 'warn' },
        ],
        leftBottomTitle: 'PARALLEL-OR (por) IN SCOTT DOMAINS',
        leftBottomLine1: 'por is monotone & Scott-continuous, so por ∈ ⟦Bool→Bool→Bool⟧!',
        leftBottomLine2: 'Yet por is UNDEFINABLE in sequential PCF',
        leftBottomTone: 'danger',
        arrowLabel: 'APPLY por',
        arrowTone: 'danger',
        rightRows: [
          { id: 'r1', title: '⟦T₁⟧(por)', badge: 'all 3 pass!', value: 'evaluates to true ✓', tone: 'danger' },
          { id: 'r2', title: '⟦T₂⟧(por)', badge: 'always ⊥', value: 'evaluates to ⊥', tone: 'warn' },
        ],
        resultTitle: 'DENOTATIONS DIVERGE!',
        resultText: '⟦T₁⟧(por) = true ≠ ⊥ = ⟦T₂⟧(por) ⇒ ⟦T₁⟧ ≠ ⟦T₂⟧!',
        resultTone: 'danger',
        bannerTone: 'lab-banner--danger',
      };
    }
    return {
      leftRows: [
        { id: 'l1', title: 'Operational: T₁ ≃_ctx T₂', badge: 'sequential', value: 'True (every PCF context yields ⊥)', tone: 'ok' },
        { id: 'l2', title: 'Denotational: ⟦T₁⟧ ≠ ⟦T₂⟧', badge: 'por witness', value: 'False (junk semantic elements)', tone: 'danger' },
      ],
      leftBottomTitle: 'HOW PL THEORY SOLVED FULL ABSTRACTION',
      leftBottomLine1: '1) Add por to PCF → Fully Abstract for Scott domains',
      leftBottomLine2: '2) Restrict domain to Game Semantics (HO / AJM 2000)',
      leftBottomTone: 'warn',
      arrowLabel: 'GAP FOUND',
      arrowTone: 'warn',
      rightRows: [
        { id: 'r1', title: 'Adequacy', badge: 'holds ✓', value: 'Ground outputs match exact steps', tone: 'ok' },
        { id: 'r2', title: 'Full Abstraction', badge: 'fails ✗', value: 'Higher-order model has non-seq por', tone: 'danger' },
      ],
      resultTitle: 'PLOTKIN COUNTEREXAMPLE CONFIRMED',
      resultText: 'T₁ ≃_ctx T₂ holds, yet ⟦T₁⟧ ≠ ⟦T₂⟧ due to por.',
      resultTone: 'warn',
      bannerTone: 'lab-banner--warn',
    };
  }

  // alive2-ub
  if (step === 0) {
    return {
      leftRows: [
        { id: 'l1', title: 'Src (%x < INT_MAX)', badge: 'normal i32', value: '%r = %x + 1 > %x  ⇒  true', tone: 'accent' },
        { id: 'l2', title: 'Src (%x == INT_MAX)', badge: 'nsw overflow', value: '%r = poison ⇒ icmp = poison', tone: 'warn' },
      ],
      leftBottomTitle: 'ALIVE2 REFINEMENT: TGT ⊑_ref SRC',
      leftBottomLine1: 'Tgt must have ≤ UB and match non-poison outputs of Src',
      leftBottomLine2: 'Predict whether Tgt = (ret i1 true) is sound',
      leftBottomTone: 'accent',
      arrowLabel: 'PREDICT',
      arrowTone: 'accent',
      rightRows: [
        { id: 'r1', title: 'Tgt (%x < INT_MAX)', badge: 'constant', value: 'ret i1 true', tone: 'accent' },
        { id: 'r2', title: 'Tgt (%x == INT_MAX)', badge: 'constant', value: 'ret i1 true', tone: 'warn' },
      ],
      resultTitle: 'LLVM POISON SEMANTICS',
      resultText: 'Lock your prediction, then check both input regimes.',
      resultTone: 'accent',
      bannerTone: '',
    };
  }
  if (step === 1) {
    return {
      leftRows: [
        { id: 'l1', title: 'Case A: %x ∈ [INT_MIN, MAX-1]', badge: 'no wrap', value: '%x + 1 mathematically > %x', tone: 'ok' },
        { id: 'l2', title: 'Src Result (Case A)', badge: 'exact', value: 'ret i1 true', tone: 'ok' },
      ],
      leftBottomTitle: 'COMPARE WITHOUT NSW (WRAP BUG!)',
      leftBottomLine1: 'If `nsw` were absent, %x = INT_MAX wraps to INT_MIN,',
      leftBottomLine2: 'making Src return FALSE while Tgt returns TRUE (bug!)',
      leftBottomTone: 'danger',
      arrowLabel: 'CHECK <=',
      arrowTone: 'ok',
      rightRows: [
        { id: 'r1', title: 'Tgt Result (Case A)', badge: 'matches Src', value: 'ret i1 true ✓', tone: 'ok' },
        { id: 'r2', title: 'Without nsw (Case B)', badge: 'counterexample', value: 'Src=false ≠ Tgt=true ✗', tone: 'danger' },
      ],
      resultTitle: 'NON-OVERFLOW CASE MATCHES',
      resultText: 'Case A matches; now check Case B (%x = INT_MAX) with nsw!',
      resultTone: 'ok',
      bannerTone: '',
    };
  }
  if (step === 2) {
    return {
      leftRows: [
        { id: 'l1', title: 'add nsw INT_MAX, 1', badge: 'signed wrap', value: 'yields poison (NOT immediate UB)', tone: 'warn' },
        { id: 'l2', title: 'icmp sgt poison, INT_MAX', badge: 'propagates', value: 'returns poison', tone: 'warn' },
      ],
      leftBottomTitle: 'WHY POISON IS DEFERRED (SPECULATION SAFE)',
      leftBottomLine1: 'poison becomes UB only on side-effecting/branch use',
      leftBottomLine2: 'Denotationally: ⟦poison⟧_i1 = { true, false, poison }',
      leftBottomTone: 'ok',
      arrowLabel: 'REFINES',
      arrowTone: 'ok',
      rightRows: [
        { id: 'r1', title: '⟦Src⟧(INT_MAX)', badge: 'poison set', value: 'Any i1 value is allowed!', tone: 'warn' },
        { id: 'r2', title: '⟦Tgt⟧(INT_MAX)', badge: 'concrete true', value: '{ true } ⊆ ⟦Src⟧(INT_MAX) ✓', tone: 'ok' },
      ],
      resultTitle: 'REFINEMENT HOLDS AT BOUNDARY',
      resultText: 'Concrete `true` is a valid refinement of `poison`!',
      resultTone: 'ok',
      bannerTone: 'lab-banner--ok',
    };
  }
  return {
    leftRows: [
      { id: 'l1', title: 'Alive2 SMT Query', badge: 'Z3 bitvec', value: '∃%x. Tgt(%x) ∉ ⟦Src(%x)⟧  ⇒ UNSAT', tone: 'ok' },
      { id: 'l2', title: 'Contrast: udiv hoist', badge: 'immediate UB', value: 'Tgt hits UB when %y=0, Src did not ✗', tone: 'danger' },
    ],
    leftBottomTitle: 'DENOTATIONAL REFINEMENT LATTICE',
    leftBottomLine1: 'Defined Value ⊑_ref poison ⊑_ref immediate UB',
    leftBottomLine2: 'Optimizations may move DOWN the lattice, never UP',
    leftBottomTone: 'ok',
    arrowLabel: 'SOUND ✓',
    arrowTone: 'ok',
    rightRows: [
      { id: 'r1', title: 'add nsw + icmp sgt → true', badge: 'Alive2 ✓', value: 'Transformation seems correct!', tone: 'ok' },
      { id: 'r2', title: 'Without nsw → true', badge: 'Alive2 ✗', value: 'Counterexample: %x = 0x7fffffff', tone: 'danger' },
    ],
    resultTitle: 'VERDICT: SOUND REFINEMENT',
    resultText: 'true ⊑_ref poison proves Src ⇝ Tgt sound for all 2³² inputs ✓',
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

export function DomainTheoryFixpointLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('church-yz');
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
        '.dom-lab-anim',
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
      title="Interactive Denotational Semantics, Fixed Points & Refinement Lab"
      badge="Domain Theory · POE"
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
              fontSize: '0.76rem',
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
            aria-label={`Denotational semantics and fixed-point state diagram for ${preset.title}`}
          >
            <defs>
              <marker id="dom-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="dom-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="dom-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="dom-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {/* Left Container */}
            <rect x="10" y="10" width="336" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="24" y="31" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              SYNTAX / SEMANTIC DOMAIN INPUT
            </text>

            {scene.leftRows.map((row, idx) => {
              const y = 44 + idx * 56;
              const colors = toneColors(row.tone);
              return (
                <g key={row.id} className="dom-lab-anim">
                  <rect x="22" y={y} width="312" height="46" rx="7" fill={colors.fill} stroke={colors.stroke} strokeWidth="1.5" />
                  <text x="34" y={y + 18} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={colors.stroke}>
                    {row.title}
                  </text>
                  <text x="322" y={y + 18} textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {row.badge}
                  </text>
                  <text x="34" y={y + 36} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {row.value}
                  </text>
                </g>
              );
            })}

            <g className="dom-lab-anim">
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
              <text x="34" y="182" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={leftBottomColors.stroke}>
                {scene.leftBottomTitle}
              </text>
              <text x="34" y="203" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {scene.leftBottomLine1}
              </text>
              <text x="34" y="222" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {scene.leftBottomLine2}
              </text>
            </g>

            {/* Center Transition Arrow */}
            <g className="dom-lab-anim">
              <line
                x1="350"
                y1="132"
                x2="428"
                y2="132"
                stroke={arrowColors.stroke}
                strokeWidth="2.2"
                markerEnd={`url(#dom-arr-${scene.arrowTone})`}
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
                fontSize="8.5"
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
              DENOTATION / FIXED-POINT STATE
            </text>

            {scene.rightRows.map((row, idx) => {
              const y = 44 + idx * 56;
              const colors = toneColors(row.tone);
              return (
                <g key={row.id} className="dom-lab-anim">
                  <rect x="446" y={y} width="312" height="46" rx="7" fill={colors.fill} stroke={colors.stroke} strokeWidth="1.5" />
                  <text x="458" y={y + 18} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={colors.stroke}>
                    {row.title}
                  </text>
                  <text x="746" y={y + 18} textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {row.badge}
                  </text>
                  <text x="458" y={y + 36} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {row.value}
                  </text>
                </g>
              );
            })}

            <g className="dom-lab-anim">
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
              <text x="458" y="182" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={resultColors.stroke}>
                {scene.resultTitle}
              </text>
              <text x="458" y="209" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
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
