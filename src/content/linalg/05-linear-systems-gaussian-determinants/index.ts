import type { Module } from '@/types/content';
import { systemsAndGaussianEliminationTopic } from './systemsAndGaussianElimination';
import { inversesDeterminantsAndTradeoffsTopic } from './inversesDeterminantsAndTradeoffs';

export const linalgModule05GaussianDeterminants: Module = {
  id: 'linalg-05-gaussian-det',
  number: 1,
  title: 'Linear Systems, Gaussian Elimination (PA = LU) & Determinants',
  subtitle:
    'Row vs. Column geometry of Ax = b, exact 3×3 forward elimination & Reduced Row Echelon Form (RREF), pivots, free variables & rank, Partial Pivoting (PA = LU) IEEE 754 stability, Gauss–Jordan inverses vs. triangular solves, signed-volume determinants, O(n³) pivot products vs. O(n!) cofactors, log-determinant (slogdet) stability in Normalizing Flows, and GaussianEliminationLuLab.',
  prerequisites:
    'None — Foundations Chapter 1 of Linear Algebra. Assumes basic high-school algebra (lines, planes, and 2×2/3×3 coordinates).',
  status: 'ready',
  topics: [systemsAndGaussianEliminationTopic, inversesDeterminantsAndTradeoffsTopic],
};
