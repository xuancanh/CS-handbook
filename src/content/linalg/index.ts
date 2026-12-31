import type { Subject } from '@/types/content';
import { linalgModule05GaussianDeterminants } from './05-linear-systems-gaussian-determinants';
import { linalgModule01VectorSpacesRank } from './01-vector-spaces-linear-maps';
import { linalgModule02OrthogonalityQr } from './02-orthogonality-gram-schmidt-qr';
import { linalgModule03EigenSpectralPsd } from './03-eigenvalues-spectral-psd';
import { linalgModule07ComplexSchur } from './07-complex-schur-jordan-matrix-exp';
import { linalgModule04SvdLoraConditioning } from './04-svd-low-rank-lora-conditioning';
import { linalgModule08MultilinearEinsum } from './08-multilinear-einsum-tensor-decompositions';
import { linalgModule06MatrixCalcIterative } from './06-matrix-calculus-kronecker-iterative';

export const linearAlgebraSubject: Subject = {
  id: 'linear-algebra',
  title: 'Linear Algebra',
  shortTitle: 'Linear Algebra',
  description:
    'Complete 8-chapter Linear Algebra course: Linear Systems, Gaussian RREF, Partial-Pivoting PA=LU & Determinants, Vector Spaces, Linear Maps & Four Fundamental Subspaces, Orthogonality, Gram–Schmidt & Householder QR, Eigenvalues, Spectral Theorem & PSD Matrices, Complex Vector Spaces, Schur & Jordan Forms, QZ Pencils & Matrix Exponentials (e^{At}), SVD, Eckart–Young LoRA/KV-Cache Compression & Conditioning, Multilinear Algebra, Einsum Contraction Trees, CP-ALS, HOSVD/Tucker & Tensor Train (MPS), and Matrix Calculus, Kronecker K-FAC/SOAP & Conjugate Gradient / GMRES Krylov Solvers.',
  status: 'active',
  modules: [
    { ...linalgModule05GaussianDeterminants, number: 1 },
    { ...linalgModule01VectorSpacesRank, number: 2 },
    { ...linalgModule02OrthogonalityQr, number: 3 },
    { ...linalgModule03EigenSpectralPsd, number: 4 },
    { ...linalgModule07ComplexSchur, number: 5 },
    { ...linalgModule04SvdLoraConditioning, number: 6 },
    { ...linalgModule08MultilinearEinsum, number: 7 },
    { ...linalgModule06MatrixCalcIterative, number: 8 },
  ],
};
