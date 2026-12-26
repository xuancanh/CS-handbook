import type { Module } from '@/types/content';
import { discreteAndArrivalDistributionsTopic } from './discreteAndArrivalDistributions';
import { covarianceAndHeavyTailsTopic } from './covarianceAndHeavyTails';

export const probstatModule02DistributionsTails: Module = {
  id: 'probstat-02-distributions',
  number: 3,
  title: 'Parametric Distributions, Central Limit Theorem & Heavy-Tail Systems',
  subtitle:
    'Binomial and Geometric trials, Poisson arrivals and Exponential memorylessness, Gaussian standardization and the Central Limit Theorem (CLT), Variance and Positive Semidefinite (PSD) Covariance Matrices, and Pareto Power-Law distributions (α ≤ 2 infinite variance explaining P99.9 latency and file-size skew), plus PowerLawTailLab.',
  prerequisites:
    'Chapter 2 (probstat-01-bayes): Kolmogorov axioms, conditional probability, Bayes’ theorem, independence, and expectation linearity.',
  status: 'ready',
  topics: [discreteAndArrivalDistributionsTopic, covarianceAndHeavyTailsTopic],
};
