import type { Module } from '@/types/content';
import { gradientsJacobiansHessiansTopic } from './gradientsJacobiansHessians';
import { implicitInverseLagrangeTopic } from './implicitInverseLagrange';

export const calcModule05MultivariableJacobians: Module = {
  id: 'calc-05-multivariable-jacobians',
  number: 5,
  title: 'Multivariable Gradients, Jacobians & Implicit Theorems',
  subtitle:
    'Directional derivatives vs. Fréchet total differentiability, gradient steepest ascent, Jacobian matrices and the multivariable chain rule, Clairaut symmetry and Hessian curvature classification, Inverse and Implicit Function Theorems, Lagrange multiplier geometry and shadow prices, Neural Implicit SDFs, and GradientJacobianLagrangeLab.',
  prerequisites:
    'Chapters 1–2 (calc-01-limits-continuity, calc-02-derivatives-taylor): Limits, continuity, 1D derivatives, chain rule, and Taylor expansions. Helpful alongside basic vectors and 2×2/m×n matrices.',
  status: 'ready',
  topics: [gradientsJacobiansHessiansTopic, implicitInverseLagrangeTopic],
};
