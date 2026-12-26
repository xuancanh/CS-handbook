import type { Subject } from '@/types/content';
import { plsemModule04BnfSubstitution } from './04-bnf-syntax-substitution-basics';
import { plsemModule01SemanticsClosures } from './01-operational-semantics-closures';
import { plsemModule02TypesHindleyMilner } from './02-type-systems-hindley-milner';
import { plsemModule03DispatchBorrows } from './03-dispatch-ownership-borrows';
import { plsemModule05EffectsCoroutines } from './05-effects-gradual-typing-coroutines';

export const plSemanticsSubject: Subject = {
  id: 'programming-language-semantics',
  title: 'Programming Language Semantics',
  shortTitle: 'PL Semantics',
  description:
    'Complete 5-chapter Programming Language Semantics course: BNF Grammars, Free/Bound Variables, Alpha-Equivalence & Capture-Avoiding Substitution, Small-Step/Big-Step Operational Semantics & Closures, Soundness Proofs, Subtyping Variance & Hindley–Milner Inference, Vtables/Rust Borrows & Tree Borrows, and Algebraic Effects, Gradual Typing Soundness & Stackless vs. Stackful Coroutines.',
  status: 'active',
  modules: [
    { ...plsemModule04BnfSubstitution, number: 1 },
    { ...plsemModule01SemanticsClosures, number: 2 },
    { ...plsemModule02TypesHindleyMilner, number: 3 },
    { ...plsemModule03DispatchBorrows, number: 4 },
    { ...plsemModule05EffectsCoroutines, number: 5 },
  ],
};
