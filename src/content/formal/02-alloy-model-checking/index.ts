import type { Module } from '@/types/content';
import { relationalLogicAndAlloyTopic } from './relationalLogicAndAlloy';
import { modelCheckingEnginesAndPdrTopic } from './modelCheckingEnginesAndPdr';

export const formalModule02AlloyModelCheck: Module = {
  id: 'formal-02-alloy-mc',
  number: 3,
  title: 'Alloy, Relational Modeling & Symbolic Model Checking',
  subtitle:
    'Model software structures in relational First-Order Logic (Alloy sig, fact, pred, assert), compile bounded queries to SAT via Kodkod under the Small-Scope Hypothesis, scale explicit BFS with symmetry reduction in TLC, and prove unbounded safety with OBDDs and IC3/PDR.',
  prerequisites:
    'formal-01-temporal-tla (Chapter 2: State-Transition Systems, LTL/CTL Temporal Logic, TLA+ Init/Next/Spec, Fairness & Stuttering Invariance).',
  status: 'ready',
  topics: [relationalLogicAndAlloyTopic, modelCheckingEnginesAndPdrTopic],
};
