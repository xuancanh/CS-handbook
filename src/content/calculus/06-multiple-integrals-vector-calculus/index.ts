import type { Module } from '@/types/content';
import { multipleIntegralsAndJacobiansTopic } from './multipleIntegralsAndJacobians';
import { vectorFieldsAndIntegralTheoremsTopic } from './vectorFieldsAndIntegralTheorems';

export const calcModule06VectorCalculus: Module = {
  id: 'calc-06-vector-calculus',
  number: 6,
  title: 'Multiple Integrals & Vector Calculus Theorems',
  subtitle:
    'Double and triple iterated integrals, Fubini and Tonelli order-swapping, polar/cylindrical/spherical volume elements |det J|, Box–Muller Gaussian sampling, exact log-density tracking in Normalizing Flows, line and surface integrals, divergence/curl/conservative potentials, Green, Stokes, and Gauss Divergence Theorems, and JacobianFlowStokesLab.',
  prerequisites:
    'Chapters 3 & 5 (calc-03-integrals-ftc, calc-05-multivariable-jacobians): 1D integrals, FTC, partial derivatives, gradients, and Jacobian determinants.',
  status: 'ready',
  topics: [multipleIntegralsAndJacobiansTopic, vectorFieldsAndIntegralTheoremsTopic],
};
