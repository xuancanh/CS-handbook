import type { Module } from '@/types/content';
import { sparseFormatsAndReorderingTopic } from './sparseFormatsAndReordering';
import { multifrontalDirectSolversTopic } from './multifrontalDirectSolvers';
import { krylovAmgAndHMatricesTopic } from './krylovAmgAndHMatrices';

export const numModule07SparseKrylovAmg: Module = {
  id: '07-sparse-solvers-reordering-krylov-amg',
  number: 7,
  title: 'Sparse Solvers, Reordering, Krylov & AMG',
  subtitle:
    'COO/CSR/CSC/BSR/ELL memory layouts, bandwidth & fill-in minimization via RCM & Nested Dissection, multifrontal direct solvers (SuiteSparse/MUMPS), Krylov orthogonality loss (CGS2/reorthogonalized GMRES & CG), Algebraic Multigrid (AMG), and H-matrices.',
  prerequisites:
    'Chapter 3 (Dense LU/Cholesky, pivoting, growth factor) and Chapter 6 (Implicit ODE/PDE sparse systems).',
  status: 'ready',
  topics: [
    sparseFormatsAndReorderingTopic,
    multifrontalDirectSolversTopic,
    krylovAmgAndHMatricesTopic,
  ],
};
