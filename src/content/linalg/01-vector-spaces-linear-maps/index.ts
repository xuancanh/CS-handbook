import type { Module } from '@/types/content';
import { vectorSpacesAndMatrixMapsTopic } from './vectorSpacesAndMatrixMaps';
import { eliminationSubspacesAndRankTopic } from './eliminationSubspacesAndRank';

export const linalgModule01VectorSpacesRank: Module = {
  id: 'linalg-01-spaces',
  number: 2,
  title: 'Vector Spaces, Linear Maps & The Four Fundamental Subspaces',
  subtitle:
    'Vector spaces & subspace closure, linear independence & basis invariance, column/row/outer-product matrix multiplication, BLAS GEMM & low-rank bottlenecks, Gaussian elimination (PA = LU) & Row-Reduced Echelon Form (RREF), the Four Fundamental Subspaces, Rank–Nullity Theorem, LoRA / numerical rank, and SubspaceRankNullityLab.',
  prerequisites:
    'Chapter 1 (linalg-05-gaussian-det): Linear systems Ax = b, Gaussian elimination, Row-Reduced Echelon Form (RREF), partial pivoting (PA = LU), and determinant intuition.',
  status: 'ready',
  topics: [vectorSpacesAndMatrixMapsTopic, eliminationSubspacesAndRankTopic],
};
