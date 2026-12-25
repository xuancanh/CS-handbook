import type { Subject } from '@/types/content';
import { formalModule01TemporalTla } from './01-temporal-logic-tla-plus';
import { formalModule02AlloyModelCheck } from './02-alloy-model-checking';
import { formalModule03SmtInductive } from './03-smt-z3-inductive-proofs';

export const formalMethodsSubject: Subject = {
  id: 'formal-methods',
  title: 'Formal Methods',
  shortTitle: 'Formal Methods',
  description:
    'Safety vs. Liveness, Linear Temporal Logic & TLA+ State-Machine Specification with TLC Model Checking, Alloy Relational Modeling & Bounded SAT Finding, and SMT/Z3 Solvers, Hoare Logic & Inductive Crash-Consistency Verification.',
  status: 'active',
  modules: [
    formalModule01TemporalTla,
    formalModule02AlloyModelCheck,
    formalModule03SmtInductive,
  ],
};
