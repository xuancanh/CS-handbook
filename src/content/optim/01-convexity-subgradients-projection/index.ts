import type { Module } from '@/types/content';
import { convexSetsAndFunctionsTopic } from './convexSetsAndFunctions';
import { subgradientsAndProximalOperatorsTopic } from './subgradientsAndProximalOperators';

export const optimModule01ConvexityProjection: Module = {
  id: 'optim-01-convexity',
  number: 2,
  title: 'Convexity, Subgradients & Proximal Projection',
  subtitle:
    'Affine & convex sets, convex cones (R₊ⁿ, SOC, PSD) & separating hyperplanes, Jensen’s inequality, first-/second-order Hessian tests (∇²f ≽ 0), non-smooth subgradients at kinks (|x|), O(1/√k) subgradient descent, proximal operators, L₁ soft-thresholding for sparse ML features, Euclidean simplex projection, and ConvexGeometryLab.',
  prerequisites:
    'Chapter 1 (optim-04-gradients-linesearch): Multivariable gradients, directional derivatives, Hessians, second-order Taylor approximations, and line search. Assumes linear algebra (dot products, symmetric eigenvalues).',
  status: 'ready',
  topics: [convexSetsAndFunctionsTopic, subgradientsAndProximalOperatorsTopic],
};
