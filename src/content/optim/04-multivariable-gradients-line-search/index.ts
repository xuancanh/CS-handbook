import type { Module } from '@/types/content';
import { multivariableCalculusAndHessiansTopic } from './multivariableCalculusAndHessians';
import { descentLineSearchAndQuasiNewtonTopic } from './descentLineSearchAndQuasiNewton';

export const optimModule04GradientsLineSearch: Module = {
  id: 'optim-04-gradients-linesearch',
  number: 1,
  title: 'Multivariable Calculus, Hessians, Line Search & Quasi-Newton Curvature',
  subtitle:
    'Objective functions, decision variables & constraints, directional derivatives & steepest ascent (+∇f), second-order Taylor expansion & Hessian saddle-point classification, damped Levenberg–Marquardt (LM) Newton steps, fixed learning-rate divergence (η > 2/L), Armijo–Goldstein backtracking & Wolfe curvature, Broyden–Fletcher–Goldfarb–Shanno (BFGS) / Limited-Memory BFGS (L-BFGS), and GradientDescentLineSearchLab.',
  prerequisites:
    'Basic single-variable calculus (derivatives), vector dot products, and matrix-vector multiplication. No prior optimization theory assumed.',
  status: 'ready',
  topics: [multivariableCalculusAndHessiansTopic, descentLineSearchAndQuasiNewtonTopic],
};
