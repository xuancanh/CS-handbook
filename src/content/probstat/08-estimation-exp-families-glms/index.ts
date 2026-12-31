import type { Module } from '@/types/content';
import { estimationTheoryAndExponentialFamiliesTopic } from './estimationTheoryAndExponentialFamilies';
import { generalizedLinearModelsAndCalibrationTopic } from './generalizedLinearModelsAndCalibration';

export const probstatModule08EstimationExpFamiliesGlms: Module = {
  id: 'probstat-08-estimation-exp-families-glms',
  number: 7,
  title: 'Parametric Estimation Theory, Exponential Families & Generalized Linear Models',
  subtitle:
    'Sample Mean vs. Median (Gaussian vs. Cauchy tails), Bias–Variance MSE Decomposition, Exact χ², t, and F Sampling Distributions, Neyman–Fisher Sufficiency & Rao–Blackwell UMVUE, Canonical Exponential Families, Fisher Information & Cramér–Rao Lower Bound (CRLB), Wilks LRT / Wald / Score Tests, Gauss–Markov BLUE Theorem, Generalized Linear Models (GLMs) & IRLS, Separation/Overdispersion Diagnostics, Split Conformal Prediction & glmnet Coordinate Descent, and Ads CTR Calibration / ANOVA F-Gates, plus FisherCrlbGlmLab.',
  prerequisites:
    'Chapters 3, 4 & 6 (probstat-02-distributions, probstat-03-concentration, probstat-09-martingales-renewal-causal-quant): Parametric Distributions, Central Limit Theorem (CLT), Heavy Tails, Concentration Inequalities & Martingale/Poisson Foundations.',
  status: 'ready',
  topics: [
    estimationTheoryAndExponentialFamiliesTopic,
    generalizedLinearModelsAndCalibrationTopic,
  ],
};
