import type { Module } from '@/types/content';
import { potentialOutcomesAndDagsTopic } from './potentialOutcomesAndDags';
import { quasiExperimentsAndLabTopic } from './quasiExperimentsAndLab';

export const dsModule05CausalDagsQuasiExp: Module = {
  id: '05-causal-inference-dags-quasi-experiments',
  number: 5,
  title: 'Causal Inference, DAGs & Quasi-Experiments',
  subtitle:
    'Neyman–Rubin Potential Outcomes, Pearl causal DAGs (backdoor, frontdoor, collider bias), Propensity Scores / IPW / Doubly Robust AIPW & DML, Difference-in-Differences (parallel trends & staggered Callaway–Sant’Anna), Synthetic Control, RDD, 2SLS/LATE Instrumental Variables, and CausalDagDidSynthLab.',
  prerequisites:
    'Chapters 3 & 4 (Sampling & EDA Traps like Simpson’s/Berkson’s Paradox, Conditional Expectation, Hypothesis Testing & Regression).',
  status: 'ready',
  topics: [potentialOutcomesAndDagsTopic, quasiExperimentsAndLabTopic],
};
