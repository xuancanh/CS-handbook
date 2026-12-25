import type { Subject } from '@/types/content';
import { linalgModule01VectorSpacesRank } from './01-vector-spaces-linear-maps';
import { linalgModule02OrthogonalityQr } from './02-orthogonality-gram-schmidt-qr';
import { linalgModule03EigenSpectralPsd } from './03-eigenvalues-spectral-psd';
import { linalgModule04SvdLoraConditioning } from './04-svd-low-rank-lora-conditioning';

export const linearAlgebraSubject: Subject = {
  id: 'linear-algebra',
  title: 'Linear Algebra',
  shortTitle: 'Linear Algebra',
  description:
    'Vector Spaces, Linear Maps & Fundamental Four Subspaces, Orthogonality, Gram–Schmidt & Householder QR Least Squares, Eigenvalues, Spectral Theorem & Positive Semidefinite Matrices, and SVD, Eckart–Young Low-Rank Approximation, LoRA/KV-Cache Compression & Numerical Conditioning.',
  status: 'active',
  modules: [
    linalgModule01VectorSpacesRank,
    linalgModule02OrthogonalityQr,
    linalgModule03EigenSpectralPsd,
    linalgModule04SvdLoraConditioning,
  ],
};
