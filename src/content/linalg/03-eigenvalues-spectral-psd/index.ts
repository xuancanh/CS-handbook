import type { Module } from '@/types/content';
import { eigenvaluesAndDiagonalizationTopic } from './eigenvaluesAndDiagonalization';
import { spectralTheoremPsdAndMarkovTopic } from './spectralTheoremPsdAndMarkov';

export const linalgModule03EigenSpectralPsd: Module = {
  id: 'linalg-03-eigen-psd',
  number: 3,
  title: 'Eigenvalues, Spectral Theorem, Positive Semidefinite (PSD) & Markov Chains',
  subtitle:
    'Characteristic polynomial det(A − λI) = 0, diagonalization & matrix powers Aᵏ = SΛᵏS⁻¹, Power Iteration & QR eigensolvers, Spectral Theorem for real symmetric matrices (QΛQᵀ), Positive Semidefinite (PSD) matrices & Rayleigh Quotients (ML loss Hessians), Markov Perron–Frobenius steady states, PageRank, Graph Laplacians, and EigenSpectralDynamicsLab.',
  prerequisites:
    'Chapters 1 & 2 (linalg-01-spaces, linalg-02-orthogonality): Fundamental subspaces, Rank–Nullity, determinant intuition, orthonormal bases Q, and QR factorization.',
  status: 'ready',
  topics: [eigenvaluesAndDiagonalizationTopic, spectralTheoremPsdAndMarkovTopic],
};
