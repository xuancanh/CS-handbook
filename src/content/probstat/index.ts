import type { Subject } from '@/types/content';
import { probstatModule06CombRvBasics } from './06-combinatorics-rv-pdf-cdf-basics';
import { probstatModule01ProbabilityBayes } from './01-probability-conditioning-bayes';
import { probstatModule02DistributionsTails } from './02-distributions-heavy-tails';
import { probstatModule03ConcentrationBounds } from './03-concentration-inequalities';
import { probstatModule04MarkovQueueing } from './04-markov-chains-queueing-theory';
import { probstatModule05InferenceSequentialAb } from './05-statistical-inference-ab-testing';
import { probstatModule07BayesMcmcReg } from './07-bayesian-mcmc-bootstrap-regression';

export const probabilityStatisticsSubject: Subject = {
  id: 'probability-and-statistics',
  title: 'Probability & Statistics',
  shortTitle: 'Probability',
  description:
    'Complete 7-chapter Probability & Statistics course: Combinatorics, Birthday Paradox, PMF/PDF/CDF & Linearity of Expectation, Axiomatic Probability, Bayes Theorem & Simpson’s Paradox, Discrete/Continuous & Heavy-Tail Pareto Distributions, Chernoff/Hoeffding Concentration Bounds, Markov Chains & M/M/1/M/G/1 Queueing Math, MLE/MAP, CUPED & Sequential A/B Pitfalls, and Conjugate Bayes, HMC/NUTS MCMC, Block Bootstrap & Causal Regression.',
  status: 'active',
  modules: [
    { ...probstatModule06CombRvBasics, number: 1 },
    { ...probstatModule01ProbabilityBayes, number: 2 },
    { ...probstatModule02DistributionsTails, number: 3 },
    { ...probstatModule03ConcentrationBounds, number: 4 },
    { ...probstatModule04MarkovQueueing, number: 5 },
    { ...probstatModule05InferenceSequentialAb, number: 6 },
    { ...probstatModule07BayesMcmcReg, number: 7 },
  ],
};
