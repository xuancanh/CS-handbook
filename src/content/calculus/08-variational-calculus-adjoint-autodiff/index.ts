import type { Module } from '@/types/content';
import { variationalCalculusAndFlowsTopic } from './variationalCalculusAndFlows';
import { wengertAdjointAutodiffTopic } from './wengertAdjointAutodiff';

export const calcModule08VariationalAdjointAd: Module = {
  id: 'calc-08-variational-adjoint-ad',
  number: 8,
  title: 'Calculus of Variations, Adjoint Methods & Automatic Differentiation',
  subtitle:
    'Functionals, stationary action, Euler–Lagrange equation and Beltrami identity, Noether symmetry intuition, functional derivatives of KL divergence, L² vs. Wasserstein-2 gradient flows, Wengert computational graphs, Forward (JVP) vs. Reverse (VJP) AD complexity and checkpointing, continuous adjoint sensitivity for Neural ODEs & Flow Matching, differentiable physics/rendering, and ForwardVsReverseAdLab.',
  prerequisites:
    'Chapters 2, 3, 5, 6 & 7 (derivatives/dual numbers, integration by parts, multivariable Jacobians & Lagrange multipliers, Gauss divergence theorem, and ODE solvers).',
  status: 'ready',
  topics: [variationalCalculusAndFlowsTopic, wengertAdjointAutodiffTopic],
};
