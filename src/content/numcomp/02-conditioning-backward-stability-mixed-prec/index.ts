import type { Module } from '@/types/content';
import { conditioningAndWilkinsonTopic } from './conditioningAndWilkinson';
import { roundingAndRefinementTopic } from './roundingAndRefinement';

export const numModule02ConditioningStability: Module = {
  id: '02-conditioning-backward-stability-mixed-prec',
  number: 2,
  title: 'Conditioning, Backward Stability & Mixed-Precision Refinement',
  subtitle:
    'Forward vs. backward error, Wilkinson’s backward-error paradigm, rounding propagation & Higham’s γ_n lemma, stochastic rounding vs. RTNE, 3-precision iterative refinement, GMRES-IR, and Ozaki Tensor Core emulation.',
  prerequisites:
    'Chapter 1 (unit roundoff u, machine epsilon, rounding modes, and catastrophic cancellation).',
  status: 'ready',
  topics: [conditioningAndWilkinsonTopic, roundingAndRefinementTopic],
};
