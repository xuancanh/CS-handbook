import type { Module } from '@/types/content';
import { optimizationGeometryAndMupTopic } from './optimizationGeometryAndMup';
import { ntkDoubleDescentGrokkingTopic } from './ntkDoubleDescentGrokking';

export const dlModule03OptMupGen: Module = {
  id: 'dl-03-opt-mup-gen',
  number: 3,
  title: 'Optimization Dynamics (AdamW/Muon), μP Transfer, Double Descent & Grokking',
  subtitle:
    'Loss-landscape Hessian spectrum & Edge of Stability, Sharpness-Aware Minimization (SAM), Heavy-Ball Momentum vs. AdamW decoupled weight decay vs. Newton–Schulz Muon orthogonalized momentum, Maximal Update Parametrization (μP) width-invariant transfer, Neural Tangent Kernel (NTK) lazy vs. feature-learning regimes, Double Descent, Grokking, and OptDynamicsAndMupLab.',
  prerequisites: 'Chapter 2 (Backpropagation, Initialization & Normalization Geometry).',
  status: 'ready',
  topics: [optimizationGeometryAndMupTopic, ntkDoubleDescentGrokkingTopic],
};
