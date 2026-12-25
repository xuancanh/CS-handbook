import type { Subject } from '@/types/content';
import { probstatModule01ProbabilityBayes } from './01-probability-conditioning-bayes';
import { probstatModule02DistributionsTails } from './02-distributions-heavy-tails';
import { probstatModule03ConcentrationBounds } from './03-concentration-inequalities';
import { probstatModule04MarkovQueueing } from './04-markov-chains-queueing-theory';
import { probstatModule05InferenceSequentialAb } from './05-statistical-inference-ab-testing';

export const probabilityStatisticsSubject: Subject = {
  id: 'probability-and-statistics',
  title: 'Probability & Statistics',
  shortTitle: 'Probability',
  description:
    'Axiomatic Probability, Bayes Theorem & Simpson’s Paradox, Discrete/Continuous & Heavy-Tail Power-Law Distributions, Markov/Chebyshev/Chernoff/Hoeffding Concentration Bounds, Ergodic Markov Chains, M/M/1 & M/G/1 Queueing Math, and MLE/MAP, CUPED, Sequential Testing & Production A/B Pitfalls.',
  status: 'active',
  modules: [
    probstatModule01ProbabilityBayes,
    probstatModule02DistributionsTails,
    probstatModule03ConcentrationBounds,
    probstatModule04MarkovQueueing,
    probstatModule05InferenceSequentialAb,
  ],
};
