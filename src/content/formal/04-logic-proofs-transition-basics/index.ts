import type { Module } from '@/types/content';
import { logicQuantifiersAndProofHygieneTopic } from './logicQuantifiersAndProofHygiene';
import { transitionSystemsAndInvariantsTopic } from './transitionSystemsAndInvariants';

export const formalModule04LogicTransitions: Module = {
  id: 'formal-04-logic-transitions',
  number: 1,
  title: 'Propositional & Predicate Logic, Proofs & Transition Systems',
  subtitle:
    'Concrete state machines and interleavings, Boolean connectives, implication vacuous truth (P => Q), De Morgan’s laws, First-Order Logic (FOL) quantifiers and alternation, natural deduction, proof hygiene (direct, contrapositive, contradiction, structural induction, Spec vs. Impl), Transition Systems (S, S0, ->), Kripke Structures, Hoare loop invariants, inductive strengthening, and TransitionInvariantLab.',
  prerequisites:
    'None — foundational Formal Methods chapter. Basic programming comfort (variables, conditionals, and loops) is sufficient.',
  status: 'ready',
  topics: [logicQuantifiersAndProofHygieneTopic, transitionSystemsAndInvariantsTopic],
};
