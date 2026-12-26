import type { Module } from '@/types/content';
import { sampleSpacesCountingAndConditioningTopic } from './sampleSpacesCountingAndConditioning';
import { randomVariablesPdfCdfExpectationTopic } from './randomVariablesPdfCdfExpectation';

export const probstatModule06CombRvBasics: Module = {
  id: 'probstat-06-comb-rv-basics',
  number: 1,
  title: 'Combinatorics, Conditioning & Random Variable Foundations',
  subtitle:
    'Outcomes, events, and σ-algebra intuition; permutations, combinations C(n, k), and O(√N) Birthday Paradox hash/UUID collisions; Law of Total Probability, Independent vs. Mutually Exclusive traps, and screening probability trees; Discrete PMF vs. Continuous PDF/CDF and Inverse Transform Sampling; Linearity of Expectation (Coupon Collector & Bloom filters), Variance/Covariance cross-terms, Joint/Marginal/Conditional distributions, and zero-correlation nonlinear dependence, plus RvPdfCdfAndExpectationLab.',
  prerequisites:
    'None — ground-up entry chapter of Probability & Statistics. Elementary algebra and basic set notation only.',
  status: 'ready',
  topics: [sampleSpacesCountingAndConditioningTopic, randomVariablesPdfCdfExpectationTopic],
};
