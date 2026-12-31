import type { Subject } from '@/types/content';
import { plsemModule04BnfSubstitution } from './04-bnf-syntax-substitution-basics';
import { plsemModule01SemanticsClosures } from './01-operational-semantics-closures';
import { plsemModule06DenotationalDomainTheory } from './06-denotational-semantics-domain-theory';
import { plsemModule02TypesHindleyMilner } from './02-type-systems-hindley-milner';
import { plsemModule07SystemFDependentTypes } from './07-system-f-recursive-dependent-types';
import { plsemModule08SemanticSoundnessRustBelt } from './08-semantic-type-soundness-logical-relations-rustbelt';
import { plsemModule03DispatchBorrows } from './03-dispatch-ownership-borrows';
import { plsemModule05EffectsCoroutines } from './05-effects-gradual-typing-coroutines';

export const plSemanticsSubject: Subject = {
  id: 'programming-language-semantics',
  title: 'Programming Language Semantics',
  shortTitle: 'PL Semantics',
  description:
    'Complete 8-chapter Programming Language Semantics course: BNF Grammars & Capture-Avoiding Substitution, Small-Step/Big-Step Operational Semantics & Closures, Denotational Semantics, Y/Z Fixpoints, ω-CPO Domain Theory, ITrees & LLVM Alive2, Soundness Proofs, Subtyping Variance & Hindley–Milner Inference, System F, Recursive/Existential & Dependent/Refinement Types (Liquid Haskell, F*, Verus, Lean 4), Semantic Type Soundness, Step-Indexed Logical Relations & RustBelt Verification (Tree Borrows, Verus, Aeneas), Vtables/Rust Borrows & Tree Borrows, and Algebraic Effects, Gradual Typing Soundness & Stackless vs. Stackful Coroutines.',
  status: 'active',
  modules: [
    { ...plsemModule04BnfSubstitution, number: 1 },
    { ...plsemModule01SemanticsClosures, number: 2 },
    { ...plsemModule06DenotationalDomainTheory, number: 3 },
    { ...plsemModule02TypesHindleyMilner, number: 4 },
    { ...plsemModule07SystemFDependentTypes, number: 5 },
    { ...plsemModule08SemanticSoundnessRustBelt, number: 6 },
    { ...plsemModule03DispatchBorrows, number: 7 },
    { ...plsemModule05EffectsCoroutines, number: 8 },
  ],
};
