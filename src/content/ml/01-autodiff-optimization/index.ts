import type { Module } from '@/types/content';
import { tensorsAndAutodiffTopic } from './tensorsAndAutodiff';
import { optimizersAndMixedPrecisionTopic } from './optimizersAndMixedPrecision';

export const mlModule01AutodiffOptimization: Module = {
  id: '01-autodiff-optimization',
  number: 3,
  title: 'Tensors, Autodiff & Optimization Foundations',
  subtitle:
    'Start from flat 1D arrays and high-school calculus: strided tensor memory, GEMM 2MNK cost math, reverse-mode backpropagation, activation checkpointing, residual highways, RMSNorm, AdamW, and mixed-precision numerics.',
  prerequisites:
    'ML Chapters 1–2 (linear/logistic regression, empirical risk, gradients, regularization) plus basic programming (arrays, memory addresses, loops) and high-school calculus / matrix multiplication intuition.',
  status: 'ready',
  topics: [tensorsAndAutodiffTopic, optimizersAndMixedPrecisionTopic],
};
