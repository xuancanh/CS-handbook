import type { Module } from '@/types/content';
import { dualityAndKktOptimalityTopic } from './dualityAndKktOptimality';
import { firstOrderAndCurvatureMethodsTopic } from './firstOrderAndCurvatureMethods';

export const optimModule03DualityKktFirstOrder: Module = {
  id: 'optim-03-kkt-sgd',
  number: 4,
  title: 'Lagrangian Duality, KKT Conditions & First-Order Methods',
  subtitle:
    'Lagrangian relaxation & dual concavity, Weak vs. Strong Duality (Slater’s condition), Karush–Kuhn–Tucker (KKT) optimality & Support Vector Machine (SVM) complementary slackness, condition number κ = L/μ zig-zagging, Nesterov O(√κ) momentum, AdamW decoupled decay, Muon orthogonalized momentum, L-BFGS two-loop curvature, and KktGradientConvergenceLab.',
  prerequisites:
    'Chapters 1–3 (Multivariable Gradients & Line Search [optim-04-gradients-linesearch]; Convexity, Subgradients & Proximal Projection [optim-01-convexity]; Linear & Integer Programming [optim-02-lp-ilp]).',
  status: 'ready',
  topics: [dualityAndKktOptimalityTopic, firstOrderAndCurvatureMethodsTopic],
};
