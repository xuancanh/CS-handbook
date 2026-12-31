import type { Subject } from '@/types/content';
import { probstatModule06CombRvBasics } from './06-combinatorics-rv-pdf-cdf-basics';
import { probstatModule01ProbabilityBayes } from './01-probability-conditioning-bayes';
import { probstatModule02DistributionsTails } from './02-distributions-heavy-tails';
import { probstatModule03ConcentrationBounds } from './03-concentration-inequalities';
import { probstatModule04MarkovQueueing } from './04-markov-chains-queueing-theory';
import { probstatModule09MartingalesRenewalCausalQuant } from './09-martingales-renewal-causal-quant';
import { probstatModule08EstimationExpFamiliesGlms } from './08-estimation-exp-families-glms';
import { probstatModule05InferenceSequentialAb } from './05-statistical-inference-ab-testing';
import { probstatModule07BayesMcmcReg } from './07-bayesian-mcmc-bootstrap-regression';

export const probabilityStatisticsSubject: Subject = {
  id: 'probability-and-statistics',
  title: 'Probability & Statistics',
  shortTitle: 'Probability',
  description:
    'Complete 9-chapter Probability & Statistics course: Combinatorics, Birthday Paradox, PMF/PDF/CDF & Linearity of Expectation, Axiomatic Probability, Bayes Theorem & Simpson’s Paradox, Discrete/Continuous & Heavy-Tail Pareto Distributions, Chernoff/Hoeffding Concentration Bounds, Markov Chains & M/M/1/M/G/1 Queueing Math, Martingales, Renewal Theory (Inspection Paradox & PASTA), Doob OST, Azuma–Hoeffding, CTMC Uniformization, Brownian Motion/Itô, Kalman Filtering, Kelly Criterion & Causal AIPW/Synthetic Control, Parametric Estimation Theory, Sufficiency/Rao–Blackwell, Exponential Families, Fisher Information/CRLB, Gauss–Markov BLUE & Generalized Linear Models (GLMs/IRLS/Conformal), MLE/MAP, CUPED & Sequential A/B Pitfalls, and Conjugate Bayes, HMC/NUTS MCMC, Block Bootstrap & Causal Regression.',
  status: 'active',
  modules: [
    { ...probstatModule06CombRvBasics, number: 1 },
    { ...probstatModule01ProbabilityBayes, number: 2 },
    { ...probstatModule02DistributionsTails, number: 3 },
    { ...probstatModule03ConcentrationBounds, number: 4 },
    { ...probstatModule04MarkovQueueing, number: 5 },
    { ...probstatModule09MartingalesRenewalCausalQuant, number: 6 },
    { ...probstatModule08EstimationExpFamiliesGlms, number: 7 },
    { ...probstatModule05InferenceSequentialAb, number: 8 },
    { ...probstatModule07BayesMcmcReg, number: 9 },
  ],
};
