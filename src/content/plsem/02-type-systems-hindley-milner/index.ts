import type { Module } from '@/types/content';
import { typeSoundnessAndSubtypingTopic } from './typeSoundnessAndSubtyping';
import { polymorphismAndHindleyMilnerTopic } from './polymorphismAndHindleyMilner';

export const plsemModule02TypesHindleyMilner: Module = {
  id: 'plsem-02-types-hm',
  number: 4,
  title: 'Type Systems, Subtyping Variance & Hindley–Milner (Algorithm W)',
  subtitle:
    'Progress & Preservation soundness theorems ("well-typed programs cannot go wrong"), Structural vs. Nominal typing, Subtyping variance (Covariance, Contravariance, Invariance), Parametric Polymorphism (System F), and Hindley–Milner Algorithm W let-polymorphism, Robinson unification, occurs check, and the Value Restriction.',
  prerequisites:
    'Chapters 2–3: Operational Semantics & Denotational Domain Theory (plsem-01-semantics, plsem-06-denotational). Assumes small-step operational semantics, capture-avoiding substitution, and fixed-point domain basics.',
  status: 'ready',
  topics: [typeSoundnessAndSubtypingTopic, polymorphismAndHindleyMilnerTopic],
};
