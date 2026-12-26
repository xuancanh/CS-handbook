import type { Module } from '@/types/content';
import { svdAndLowRankGeometryTopic } from './svdAndLowRankGeometry';
import { conditioningLoraAndSvdLabTopic } from './conditioningLoraAndSvdLab';

export const linalgModule04SvdLoraConditioning: Module = {
  id: 'linalg-04-svd-lora',
  number: 5,
  title: 'Singular Value Decomposition (SVD), Low-Rank Approximation, LoRA & Conditioning',
  subtitle:
    'Geometric rotation–stretch–rotation (A = UΣVᵀ), PSD Gram construction & Thin SVD, Eckart–Young–Mirsky optimal rank-k truncation, Moore–Penrose pseudoinverse A⁺, Principal Component Analysis (PCA), Condition Number κ₂(A) = σ₁/σᵣ, Golub–Kahan & randomized SVD, Low-Rank Adaptation (LoRA), DeepSeek Multi-Head Latent Attention (MLA), and SvdLowRankConditionLab.',
  prerequisites:
    'Chapters 3–4 (linalg-02-orthogonality, linalg-03-eigen-psd): Orthogonal projections, Householder QR factorization, Spectral Theorem for symmetric matrices, and Positive Semidefinite (PSD) quadratic forms.',
  status: 'ready',
  topics: [svdAndLowRankGeometryTopic, conditioningLoraAndSvdLabTopic],
};
