import type { Module } from '@/types/content';
import { matrixCalculusAndKroneckerTopic } from './matrixCalculusAndKronecker';
import { sparseIterativeSolversAndPreconditioningTopic } from './sparseIterativeSolversAndPreconditioning';

export const linalgModule06MatrixCalcIterative: Module = {
  id: 'linalg-06-calc-iterative',
  number: 7,
  title: 'Matrix Calculus, Kronecker Curvature & Large-Scale Sparse Iterative Solvers',
  subtitle:
    'Vector/matrix derivatives & Magnus–Neudecker trace tricks, Pearlmutter O(1)-pass Hessian–Vector Products (HVP), Kronecker products vec(AXB) = (Bᵀ ⊗ A)vec(X) powering K-FAC & 2024–2026 Shampoo/SOAP, O(nnz) Krylov subspace solvers (Conjugate Gradient √κ bound vs. GMRES Arnoldi restarts), Preconditioning (Jacobi, IC/ILU, Algebraic Multigrid AMG), and MatrixCalculusAndCgSolverLab.',
  prerequisites:
    'Chapters 2, 4, 5 & 6 (linalg-01-spaces, linalg-03-eigen-psd, linalg-07-complex-schur, linalg-04-svd-lora): Vector spaces & fundamental subspaces, Spectral Theorem & Positive Semidefinite (PSD) quadratic forms, Schur/Cayley–Hamilton theory, and Singular Value Decomposition (SVD) & Condition Number κ₂(A).',
  status: 'ready',
  topics: [matrixCalculusAndKroneckerTopic, sparseIterativeSolversAndPreconditioningTopic],
};
