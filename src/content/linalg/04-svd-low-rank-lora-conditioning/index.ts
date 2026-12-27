import type { Module } from '@/types/content';
import { svdAndLowRankGeometryTopic } from './svdAndLowRankGeometry';
import { conditioningLoraAndSvdLabTopic } from './conditioningLoraAndSvdLab';

export const linalgModule04SvdLoraConditioning: Module = {
  id: 'linalg-04-svd-lora',
  number: 6,
  title: 'Singular Value Decomposition (SVD), Low-Rank Approximation, LoRA & Conditioning',
  subtitle:
    'Geometric rotation–stretch–rotation (A = UΣVᵀ), PSD Gram construction & Thin SVD, Eckart–Young–Mirsky optimal rank-k truncation, Moore–Penrose pseudoinverse A⁺, Principal Component Analysis (PCA), Condition Number κ₂(A) = σ₁/σᵣ, Golub–Kahan & randomized SVD, Low-Rank Adaptation (LoRA), DeepSeek Multi-Head Latent Attention (MLA), and SvdLowRankConditionLab.',
  prerequisites:
    'Chapters 3–5 (linalg-02-orthogonality, linalg-03-eigen-psd, linalg-07-complex-schur): Orthogonal projections, Householder QR factorization, Spectral Theorem, Positive Semidefinite (PSD) quadratic forms, and Polar/Unitary decompositions.',
  status: 'ready',
  topics: [svdAndLowRankGeometryTopic, conditioningLoraAndSvdLabTopic],
};
