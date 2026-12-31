import type { Module } from '@/types/content';
import { satCdclAndSmtTheoriesTopic } from './satCdclAndSmtTheories';
import { hoareLogicAndInductiveVerificationTopic } from './hoareLogicAndInductiveVerification';

export const formalModule03SmtInductive: Module = {
  id: 'formal-03-smt-z3',
  number: 5,
  title: 'CDCL SAT, DPLL(T) SMT in Z3 & Inductive Program Proofs',
  subtitle:
    'Conflict-Driven Clause Learning (CDCL) with 1-UIP backjumping, DPLL(T) Satisfiability Modulo Theories (EUF, Linear Arithmetic, Bitvectors, Arrays) in Python Z3, Hoare logic {P} c {Q} & Weakest Preconditions, Crash Hoare Logic (FSCQ), AWS Zelkova policy proofs, and SmtZ3ProofLab.',
  prerequisites:
    'formal-04-logic-transitions (Chapter 1: Logic, Proofs & Transition Invariants), formal-01-temporal-tla (Chapter 2: State-Transition Systems, LTL/CTL, TLA+ Invariants), formal-02-alloy-mc (Chapter 3: SAT Compilation, Bounded Checking, IC3/PDR Inductive Invariants), and formal-08-abstract-interp-cbmc (Chapter 4: Abstract Interpretation, CEGAR & Bit-Precise SSA Unrolling).',
  status: 'ready',
  topics: [satCdclAndSmtTheoriesTopic, hoareLogicAndInductiveVerificationTopic],
};
