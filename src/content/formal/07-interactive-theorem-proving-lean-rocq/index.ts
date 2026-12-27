import type { Module } from '@/types/content';
import { curryHowardAndDependentTypesTopic } from './curryHowardAndDependentTypes';
import { proofEngineeringAndVerifiedSystemsTopic } from './proofEngineeringAndVerifiedSystems';

export const formalModule07ItpLeanRocq: Module = {
  id: 'formal-07-itp-lean-rocq',
  number: 6,
  title: 'Interactive Theorem Proving (Lean 4 / Rocq) & Dependent Type Foundations',
  subtitle:
    'Limits of SMT on induction & quantifiers, Curry–Howard Isomorphism, Martin–Löf Dependent Types (Π, Σ, inductive families, Prop/Type universes), De Bruijn small kernel TCB, Lean 4 / Rocq tactics & termination guards, Proof Reflection (bv_decide/LRAT) vs. SMT hammers, AWS Cedar / Fiat-Crypto / CompCert / LLM+Lean SOTA, and CurryHowardDependentTypeLab.',
  prerequisites:
    'formal-04-logic-transitions (Ch 1: Predicate Logic & Induction), formal-03-smt-z3 (Ch 4: SMT Theories & Program Proofs), and formal-06-sep-logic-iris (Ch 5: Separation Logic & Iris Foundations).',
  status: 'ready',
  topics: [curryHowardAndDependentTypesTopic, proofEngineeringAndVerifiedSystemsTopic],
};
