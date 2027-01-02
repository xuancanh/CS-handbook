import type { Module } from '@/types/content';
import { randomizedResponseFormalDpTopic } from './randomizedResponseFormalDp';
import { mechanismsSensitivityCompositionTopic } from './mechanismsSensitivityComposition';

export const ethicsModule03DpFoundations: Module = {
  id: '03-differential-privacy-foundations',
  number: 3,
  title: 'Differential Privacy Foundations & Accounting',
  subtitle:
    'Plausible deniability and Warner randomized response math, pure epsilon-DP, (epsilon, delta)-DP, Renyi DP (RDP) and zCDP, global vs. local sensitivity, Laplace, Gaussian, and Exponential mechanisms, post-processing invariance, Moments Accountant (OpenDP), and US Census 2020 budgeting.',
  prerequisites:
    'Chapter 2 (Linkage Attacks & Reconstruction Laws); comfort with probability ratios, logarithms, and standard deviation.',
  status: 'ready',
  topics: [
    randomizedResponseFormalDpTopic,
    mechanismsSensitivityCompositionTopic,
  ],
};
