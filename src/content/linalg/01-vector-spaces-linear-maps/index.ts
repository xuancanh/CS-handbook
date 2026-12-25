import type { Module } from '@/types/content';
import { vectorSpacesAndMatrixMapsTopic } from './vectorSpacesAndMatrixMaps';
import { eliminationSubspacesAndRankTopic } from './eliminationSubspacesAndRank';

export const linalgModule01VectorSpacesRank: Module = {
  id: 'linalg-01-spaces',
  number: 1,
  title: 'Vector Spaces, Linear Maps & The Four Fundamental Subspaces',
  subtitle:
    'Vector spaces & subspace closure, linear independence & basis invariance, column/row/outer-product matrix multiplication, BLAS GEMM & low-rank bottlenecks, Gaussian elimination (PA = LU) & Row-Reduced Echelon Form (RREF), the Four Fundamental Subspaces, Rank–Nullity Theorem, LoRA / numerical rank, and SubspaceRankNullityLab.',
  prerequisites:
    'None — entry chapter of Linear Algebra. Assumes basic high-school algebra (linear equations, ℝ²/ℝ³ coordinates).',
  status: 'ready',
  topics: [vectorSpacesAndMatrixMapsTopic, eliminationSubspacesAndRankTopic],
};
