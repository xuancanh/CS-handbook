import type { Module } from '@/types/content';
import { onlineModelsAndClassicProblemsTopic } from './onlineModelsAndClassicProblems';
import { onlineMatchingLearningAugmentedAndProdTopic } from './onlineMatchingLearningAugmentedAndProd';

export const algoModule13OnlineCompetitive: Module = {
  id: 'algo-13-online-competitive',
  number: 10,
  title: 'Online Algorithms, Competitive Analysis & Adversarial Decision-Making',
  subtitle:
    'Irrevocable decisions under zero future visibility, Competitive Ratio (ρ), Oblivious vs. Adaptive-Online vs. Adaptive-Offline adversaries, Yao’s Minimax Principle, Ski Rental (2 vs. e/(e−1)), Online Paging (k vs. 2H_k), Graham List Scheduling (2 − 1/m), Secretary (1/e), Prophet Inequalities (1/2), Online Primal-Dual AdWords (1 − 1/e), Learning-Augmented Algorithms (consistency vs. robustness Pareto frontiers), and cloud spot/load-shedding/CDN bounds.',
  prerequisites:
    'Chapters 2, 7, and 9 (algo-01-amortized, algo-06-network-flows, algo-08-randomized) — Amortized potential analysis, bipartite matching/duality, and expectation/randomized bounds.',
  status: 'ready',
  topics: [onlineModelsAndClassicProblemsTopic, onlineMatchingLearningAugmentedAndProdTopic],
};
