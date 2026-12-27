import type { Module } from '@/types/content';
import { complexSpectralSchurAndJordanTopic } from './complexSpectralSchurAndJordan';
import { matrixFunctionsPseudospectraAndSsmTopic } from './matrixFunctionsPseudospectraAndSsm';

export const linalgModule07ComplexSchur: Module = {
  id: 'linalg-07-complex-schur',
  number: 5,
  title: 'Complex Vector Spaces, Schur & Jordan Canonical Forms & Matrix Functions (e^{At})',
  subtitle:
    'Complex inner products ⟨x, y⟩ = x*y, Hermitian/Unitary/Normal Complex Spectral Theorem (UΛU*), Schur Triangularization (UTU*), QZ Generalized Eigenproblems (Ax = λBx), Sylvester’s Law of Inertia, Jordan Normal Form & Cayley–Hamilton, Scaling-and-Squaring Padé e^{At}, Polar A = UP & A^{1/2}, LAPACK dgees/dgeev Francis QR, ε-Pseudospectra, S4/Mamba ZOH exp(ΔA) & RoPE, CTMC e^{Qt}, Unitary DFT, and SchurMatrixExpLab.',
  prerequisites:
    'Chapters 3–4 (linalg-02-orthogonality, linalg-03-eigen-psd): Orthonormal bases, Householder QR, characteristic polynomials, diagonalization, Symmetric Spectral Theorem, and Positive Semidefinite (PSD) quadratic forms.',
  status: 'ready',
  topics: [complexSpectralSchurAndJordanTopic, matrixFunctionsPseudospectraAndSsmTopic],
};
