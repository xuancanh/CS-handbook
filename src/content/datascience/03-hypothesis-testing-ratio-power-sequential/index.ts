import type { Module } from '@/types/content';
import { errorsPowerRatioTopic } from './errorsPowerAndRatioMetrics';
import { multipleTestingSequentialTopic } from './multipleTestingAndSequential';
import { bayesianAbBanditsTopic } from './bayesianAbAndBandits';

export const dsModule03HypothesisRatioSequential: Module = {
  id: '03-hypothesis-testing-ratio-power-sequential',
  number: 3,
  title: 'Hypothesis Testing, Ratio Metrics & Sequential Inference',
  subtitle:
    'Type I/II & Gelman–Carlin Type S/M errors, Delta Method variance for ratio metrics, MDE sizing, Bonferroni vs. Benjamini–Hochberg FDR, peeking/mSPRT, and Bayesian A/B / Thompson Sampling.',
  prerequisites:
    'Chapter 2 (Sampling, Heavy-Tail Skew & Bootstrap/Permutation Inference).',
  status: 'ready',
  topics: [
    errorsPowerRatioTopic,
    multipleTestingSequentialTopic,
    bayesianAbBanditsTopic,
  ],
};
