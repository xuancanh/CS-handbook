import type { Module } from '@/types/content';
import { folSyntaxSkolemizationUnificationTopic } from './folSyntaxSkolemizationUnification';
import { chainingResolutionCompletenessTopic } from './chainingResolutionCompleteness';
import { descriptionLogicsLeanAlphaProofTopic } from './descriptionLogicsLeanAlphaProof';

export const aiModule06FolDeduction: Module = {
  id: '06-first-order-logic-unification-deduction',
  number: 6,
  title: 'First-Order Logic, Unification & Neuro-Symbolic Deduction',
  subtitle:
    'First-order quantifiers & Herbrand semantics, Prenex Normal Form & Skolemization, Robinson Most General Unifier (MGU) & the occurs-check trap, Forward/Backward chaining (Datalog fixpoints vs. Prolog SLD & tabling), Resolution refutation completeness + factoring, Description Logics (OWL), and Lean 4 / AlphaProof / AlphaGeometry neuro-symbolic bridges.',
  prerequisites:
    'Chapter 5 (Propositional Logic, CNF, Resolution Refutation & CDCL).',
  status: 'ready',
  topics: [
    folSyntaxSkolemizationUnificationTopic,
    chainingResolutionCompletenessTopic,
    descriptionLogicsLeanAlphaProofTopic,
  ],
};
