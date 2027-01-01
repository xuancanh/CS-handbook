import type { Module } from '@/types/content';
import { bayesNetsAndDsepTopic } from './bayesNetsAndDsep';
import { inferenceAndSamplingTopic } from './inferenceAndSampling';
import { decisionTheoryAndCausalityTopic } from './decisionTheoryAndCausality';

export const aiModule09BayesNetworks: Module = {
  id: '09-bayesian-networks-decision-theory',
  number: 9,
  title: 'Bayesian Networks, Inference & Decision Theory',
  subtitle:
    'Conditional probability and DAG factorization, d-separation (chains, forks, and explaining-away colliders), Exact Inference via Variable Elimination and Junction Trees, Approximate Sampling (Likelihood Weighting and Gibbs MCMC), Influence Diagrams, Value of Perfect Information (VPI), and causal do(X) interventions.',
  prerequisites:
    'Chapter 1 (Rational Agents) and basic discrete probability (conditional probability and Bayes rule).',
  status: 'ready',
  topics: [
    bayesNetsAndDsepTopic,
    inferenceAndSamplingTopic,
    decisionTheoryAndCausalityTopic,
  ],
};
