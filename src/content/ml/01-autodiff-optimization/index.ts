import type { Module } from '@/types/content';
import { tensorsAndAutodiffTopic } from './tensorsAndAutodiff';
import { optimizersAndMixedPrecisionTopic } from './optimizersAndMixedPrecision';

export const mlModule01AutodiffOptimization: Module = {
  id: '01-autodiff-optimization',
  number: 1,
  title: 'Tensors, Autodiff & Optimization Foundations',
  subtitle:
    'Start from flat 1D arrays and high-school calculus: strided tensor memory, GEMM 2MNK cost math, reverse-mode backpropagation, activation checkpointing, residual highways, RMSNorm, AdamW, and mixed-precision numerics.',
  prerequisites:
    'Basic programming (arrays, memory addresses, loops) and high-school calculus / matrix multiplication intuition. Zero ML systems jargon assumed.',
  status: 'ready',
  topics: [tensorsAndAutodiffTopic, optimizersAndMixedPrecisionTopic],
};
