import type { Module } from '@/types/content';
import { innerProductsProjectionsTopic } from './innerProductsProjections';
import { gramSchmidtQrLeastSquaresTopic } from './gramSchmidtQrLeastSquares';

export const linalgModule02OrthogonalityQr: Module = {
  id: 'linalg-02-orthogonality',
  number: 3,
  title: 'Orthogonality, Projections, Gram–Schmidt & QR Least Squares',
  subtitle:
    'Inner products and orthogonal complements (C(Aᵀ) ⊥ N(A)), orthogonal projection matrices (P = A(AᵀA)⁻¹Aᵀ), Classical vs. Modified Gram–Schmidt vs. Householder QR numerical orthogonality, Least Squares conditioning (κ(A) vs. κ(A)² normal-equations cliff), blocked LAPACK DGEQRF & Tall–Skinny QR (TSQR), and QrLeastSquaresLab.',
  prerequisites:
    'Chapter 2 (linalg-01-spaces): Vector spaces, linear independence, matrix multiplication views, Gaussian elimination (PA = LU), and the Four Fundamental Subspaces.',
  status: 'ready',
  topics: [innerProductsProjectionsTopic, gramSchmidtQrLeastSquaresTopic],
};
