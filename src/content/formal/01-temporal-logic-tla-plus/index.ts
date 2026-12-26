import type { Module } from '@/types/content';
import { transitionSystemsAndTemporalLogicsTopic } from './transitionSystemsAndTemporalLogics';
import { tlaPlusAndDistributedVerificationTopic } from './tlaPlusAndDistributedVerification';

export const formalModule01TemporalTla: Module = {
  id: 'formal-01-temporal-tla',
  number: 2,
  title: 'Temporal Logic, State Machines & TLA+',
  subtitle:
    'State-transition systems (S, I, N), safety vs. liveness invariants (Alpern–Schneider), Linear Temporal Logic (LTL: □, ◇, ↝) & Computation Tree Logic (CTL), Temporal Logic of Actions Plus (TLA+) specs (Init, Next, Spec), Weak & Strong Fairness, stuttering invariance, Raft/AWS/Azure Cosmos DB bug-finding, and TlaStateMachineLab.',
  prerequisites:
    'formal-04-logic-transitions (Chapter 1: Propositional & Predicate Logic, Quantifier Hygiene, Transition Systems, Kripke Structures & Inductive Invariants).',
  status: 'ready',
  topics: [transitionSystemsAndTemporalLogicsTopic, tlaPlusAndDistributedVerificationTopic],
};
