import type { Module } from '@/types/content';
import { bayesianUpdatingMcmcAndVariationalInferenceTopic } from './bayesianUpdatingMcmcAndVariationalInference';
import { bootstrapPermutationAndRegressionDiagnosticsTopic } from './bootstrapPermutationAndRegressionDiagnostics';

export const probstatModule07BayesMcmcReg: Module = {
  id: 'probstat-07-bayes-mcmc-reg',
  number: 9,
  title: 'Computational Inference: Bayesian Updating, MCMC, Bootstrap & Regression Diagnostics',
  subtitle:
    'Conjugate Beta–Binomial & Normal–Normal updating (CTR shrinkage), Markov Chain Monte Carlo (Metropolis–Hastings detailed balance, split-R̂/ESS, HMC–NUTS), Variational Inference (ELBO & Pathfinder SOTA), Nonparametric Bootstrap & Permutation Tests (p99 CI, Block/Cluster Bootstrap), Causal DAGs (Berkson’s Paradox), VIF/HC3 diagnostics, Difference-in-Differences (DiD) & Double ML, plus McmcBootstrapAndRegressionLab.',
  prerequisites:
    'Chapters 2, 6, 7 & 8 (probstat-01-bayes, probstat-09-martingales-renewal-causal-quant, probstat-08-estimation-exp-families-glms, probstat-05-inference-ab): Axiomatic Probability & Bayes Theorem, Martingales & Causal AIPW/Synthetic Control, Exponential Families & Gauss–Markov OLS/GLMs, MLE/MAP, Hypothesis Testing, and Production A/B Pitfalls (Simpson’s Paradox).',
  status: 'ready',
  topics: [
    bayesianUpdatingMcmcAndVariationalInferenceTopic,
    bootstrapPermutationAndRegressionDiagnosticsTopic,
  ],
};
