import type { Subject } from '@/types/content';
import { plsemModule01SemanticsClosures } from './01-operational-semantics-closures';
import { plsemModule02TypesHindleyMilner } from './02-type-systems-hindley-milner';
import { plsemModule03DispatchBorrows } from './03-dispatch-ownership-borrows';

export const plSemanticsSubject: Subject = {
  id: 'programming-language-semantics',
  title: 'Programming Language Semantics',
  shortTitle: 'PL Semantics',
  description:
    'Small-Step & Big-Step Operational Semantics, Lexical Scoping & Closure Upvalues, Soundness Proofs, Structural/Nominal Type Systems & Hindley–Milner Let-Polymorphism Inference, and Vtables/Monomorphization vs. Rust Affine Ownership, Polonius & Stacked Borrows.',
  status: 'active',
  modules: [
    plsemModule01SemanticsClosures,
    plsemModule02TypesHindleyMilner,
    plsemModule03DispatchBorrows,
  ],
};
