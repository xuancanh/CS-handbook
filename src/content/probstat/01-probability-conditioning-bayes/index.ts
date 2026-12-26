import type { Module } from '@/types/content';
import { probabilitySpacesConditioningTopic } from './probabilitySpacesAndConditioning';
import { bayesTheoremAndExpectationTopic } from './bayesTheoremAndExpectation';

export const probstatModule01ProbabilityBayes: Module = {
  id: 'probstat-01-bayes',
  number: 2,
  title: 'Probability Spaces, Conditioning, Bayes’ Theorem & Expectation',
  subtitle:
    'Kolmogorov axioms & sample spaces (Ω, ℱ, P), Boole’s Union Bound & Inclusion–Exclusion, Conditional Probability & Law of Total Probability (LOTP), Independence vs. Conditional Independence (Forks & Colliders), Bayes’ Theorem & Base-Rate Fallacy in security alerts and spam filters, Linearity of Expectation (even when dependent), and BayesPosteriorLab.',
  prerequisites:
    'Chapter 1 (probstat-06-comb-rv-basics): Sample spaces, counting principles, conditional probability trees, PMF/PDF/CDF basics, and expectation/covariance intuition.',
  status: 'ready',
  topics: [probabilitySpacesConditioningTopic, bayesTheoremAndExpectationTopic],
};
