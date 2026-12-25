import type { Module } from '@/types/content';
import { deductiveProofMethodsTopic } from './deductiveProofMethods';
import { inductionAndStructuralProofsTopic } from './inductionAndStructuralProofs';

export const discreteModule02InductionProofs: Module = {
  id: 'discrete-02-induction',
  number: 2,
  title: 'Proof Techniques, Induction & Structural Recursion',
  subtitle:
    'Master Direct, Contrapositive, and Contradiction proofs (√2 irrationality, Euclid’s infinite primes, diagonalization), Weak vs. Strong Mathematical Induction, the Well-Ordering Principle (WOP) for loop termination, Structural Induction on Abstract Syntax Trees (ASTs) and recursive protocols, IH strengthening, and interactive proof-tree verification.',
  prerequisites:
    'discrete-01-logic (Propositional & Predicate Logic, Boolean equivalences, contrapositive, CNF/DNF, quantifiers ∀/∃, and resolution rules).',
  status: 'ready',
  topics: [deductiveProofMethodsTopic, inductionAndStructuralProofsTopic],
};
