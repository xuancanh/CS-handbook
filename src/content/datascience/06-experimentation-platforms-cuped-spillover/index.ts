import type { Module } from '@/types/content';
import { platformBucketingSrmCupedTopic } from './platformBucketingSrmCuped';
import { spilloverSwitchbacksSurrogatesTopic } from './spilloverSwitchbacksSurrogates';

export const dsModule06ExpPlatformsCuped: Module = {
  id: '06-experimentation-platforms-cuped-spillover',
  number: 6,
  title: 'Experimentation Platforms, CUPED & Network Spillover',
  subtitle:
    'Deterministic salted hash-bucketing & orthogonal layers, Sample Ratio Mismatch (SRM) chi-square forensics, CUPED/CUPAC variance reduction & Lin (2013) regression, SUTVA violations (marketplace cannibalization & network spillover), switchbacks, cluster/ego-cluster randomization, long-term surrogate indices, and CupedSrmSwitchbackLab.',
  prerequisites:
    'Chapters 4 & 5 (Hypothesis Testing, Power/MDE, Sequential Testing, Potential Outcomes & SUTVA).',
  status: 'ready',
  topics: [platformBucketingSrmCupedTopic, spilloverSwitchbacksSurrogatesTopic],
};
