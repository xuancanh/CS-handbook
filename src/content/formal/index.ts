import type { Subject } from '@/types/content';
import { formalModule04LogicTransitions } from './04-logic-proofs-transition-basics';
import { formalModule01TemporalTla } from './01-temporal-logic-tla-plus';
import { formalModule02AlloyModelCheck } from './02-alloy-model-checking';
import { formalModule03SmtInductive } from './03-smt-z3-inductive-proofs';
import { formalModule05ProdCaseStudies } from './05-tla-alloy-production-case-studies';

export const formalMethodsSubject: Subject = {
  id: 'formal-methods',
  title: 'Formal Methods',
  shortTitle: 'Formal Methods',
  description:
    'Complete 5-chapter Formal Methods course: Propositional/Predicate Logic, Proof Hygiene & Kripke Transition Invariants, Linear/Branching Temporal Logic & TLA+ with TLC Model Checking, Relational Alloy & Bounded SAT/IC3/PDR, CDCL SAT, DPLL(T)/Z3 SMT & Hoare Inductive Proofs, and Production Case Studies (Distributed Lock Fencing, Raft Leases, 2PC Crash Blocking, AWS Zelkova IAM & Rust Stateright).',
  status: 'active',
  modules: [
    { ...formalModule04LogicTransitions, number: 1 },
    { ...formalModule01TemporalTla, number: 2 },
    { ...formalModule02AlloyModelCheck, number: 3 },
    { ...formalModule03SmtInductive, number: 4 },
    { ...formalModule05ProdCaseStudies, number: 5 },
  ],
};
