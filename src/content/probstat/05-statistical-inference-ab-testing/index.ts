import type { Module } from '@/types/content';
import { mleMapAndHypothesisTestingTopic } from './mleMapAndHypothesisTesting';
import { multipleComparisonsSequentialAndAbPitfallsTopic } from './multipleComparisonsSequentialAndAbPitfalls';

export const probstatModule05InferenceSequentialAb: Module = {
  id: 'probstat-05-inference-ab',
  number: 6,
  title: 'Statistical Inference, Sequential Testing & Production A/B Pitfalls',
  subtitle:
    'Maximum Likelihood Estimation (MLE) vs. Maximum A Posteriori (MAP) and L1/L2 regularization duality, Hypothesis Testing (p-values, Power, Minimum Detectable Effect MDE, CUPED variance reduction), Multiple Comparisons (Bonferroni FWER vs. Benjamini–Hochberg FDR), Sequential Testing (O’Brien–Fleming alpha-spending & Mixture SPRT mSPRT), and Production A/B Pitfalls (Optional Stopping/Peeking, Simpson’s Paradox, Sample Ratio Mismatch SRM, Network Interference), plus AbSequentialTestingLab.',
  prerequisites:
    'Chapters 3 & 4 (probstat-02-distributions, probstat-03-concentration): Parametric Distributions & Central Limit Theorem (CLT), Covariance Matrices, and Concentration Inequalities (Hoeffding, Chernoff, MGFs).',
  status: 'ready',
  topics: [mleMapAndHypothesisTestingTopic, multipleComparisonsSequentialAndAbPitfallsTopic],
};
