import type { Module } from '@/types/content';
import { mdpAndBellmanContractionTopic } from './mdpAndBellmanContraction';
import { pomdpsAndBanditsTopic } from './pomdpsAndBandits';
import { tabularRlAndDynaTopic } from './tabularRlAndDyna';

export const aiModule10MdpPomdpRl: Module = {
  id: '10-mdps-pomdps-tabular-rl',
  number: 10,
  title: 'MDPs, POMDPs, Bandits & Tabular RL',
  subtitle:
    'Markov Decision Processes (S, A, P, R, γ), Bellman Expectation and Optimality equations with γ-contraction fixed-point proofs, Value Iteration vs. Policy Iteration, Partially Observable POMDPs and belief-space PBVI, Multi-Armed Bandits (UCB1, Thompson Sampling), and Tabular SARSA vs. Q-Learning vs. Dyna-Q.',
  prerequisites:
    'Chapter 2 (Heuristic Search) and Chapter 9 (Bayesian Networks, Bayes Rule & Expected Utility).',
  status: 'ready',
  topics: [
    mdpAndBellmanContractionTopic,
    pomdpsAndBanditsTopic,
    tabularRlAndDynaTopic,
  ],
};
