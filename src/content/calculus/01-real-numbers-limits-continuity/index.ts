import type { Module } from '@/types/content';
import { realNumbersAndLimitsTopic } from './realNumbersAndLimits';
import { continuityAndFloatCliffsTopic } from './continuityAndFloatCliffs';

export const calcModule01LimitsContinuity: Module = {
  id: 'calc-01-limits-continuity',
  number: 1,
  title: 'Real Numbers, Limits & Continuity',
  subtitle:
    'Completeness of ℝ and supremum, intuitive-to-formal ε–δ limits, algebraic limit laws and Squeeze Theorem, continuity, IVT & EVT with hand-worked bisection, uniform & Lipschitz continuity, IEEE 754 FP64/BF16 step cliffs & overflow, and EpsilonDeltaLimitLab.',
  prerequisites:
    'High-school algebra and basic trigonometry (functions, inequalities, absolute value |x − c|, sin/cos/exp). Zero prior calculus required.',
  status: 'ready',
  topics: [realNumbersAndLimitsTopic, continuityAndFloatCliffsTopic],
};
