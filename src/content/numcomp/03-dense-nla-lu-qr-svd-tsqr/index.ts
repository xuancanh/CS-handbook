import type { Module } from '@/types/content';
import { luQrCholeskyStabilityTopic } from './luQrCholeskyStability';
import { svdTsqrBlas3Topic } from './svdTsqrBlas3';

export const numModule03DenseNla: Module = {
  id: '03-dense-nla-lu-qr-svd-tsqr',
  number: 3,
  title: 'Dense Numerical Linear Algebra: LU, QR, SVD, TSQR & BLAS-3',
  subtitle:
    'Gaussian elimination growth factor bounds vs. Wilkinson/Wright pathologies, Cholesky & sign-safe Householder QR, Golub–Kahan bidiagonal SVD & syevd, communication-avoiding TSQR, and LAPACK/cuSOLVER compact WY panel blocking.',
  prerequisites:
    'Chapters 1–2 (floating-point rounding, condition number κ₂(A), and backward stability).',
  status: 'ready',
  topics: [luQrCholeskyStabilityTopic, svdTsqrBlas3Topic],
};
