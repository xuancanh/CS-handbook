import type { Module } from '@/types/content';
import { multilinearAlgebraAndEinsumTopic } from './multilinearAlgebraAndEinsum';
import { tensorDecompositionsAndProductionTopic } from './tensorDecompositionsAndProduction';

export const linalgModule08MultilinearEinsum: Module = {
  id: 'linalg-08-multilinear-einsum',
  number: 7,
  title: 'Multilinear Algebra, Einsum Contractions & Tensor Decompositions',
  subtitle:
    'Higher-order tensors 𝒳 ∈ ℝ^{I₁×…×I_N}, fibers, slices & mode-n unfolding (X_(n)), multilinear n-mode products, Khatri–Rao, Hadamard & Kronecker tensor algebra, De Silva–Lim rank ill-posedness vs. multilinear rank, einsum contraction-tree NP-hardness avoiding O(N⁴) / O(N²d) blowups in Attention/MLA, CP-ALS, Tucker / HOSVD / ST-HOSVD, Tensor Train (TT / MPS) in O(d n r²) avoiding the curse of dimensionality, opt_einsum / cotengra hypergraph slicing, LLM/MoE tensor compression, quantum MPS simulation, and TensorEinsumDecompLab.',
  prerequisites:
    'Chapters 2, 3, 4 & 6 (linalg-01-spaces, linalg-02-orthogonality, linalg-03-eigen-psd, linalg-04-svd-lora): Outer-product rank decomposition, orthonormal bases, Spectral Theorem, and Singular Value Decomposition (SVD) / Eckart–Young low-rank approximation.',
  status: 'ready',
  topics: [multilinearAlgebraAndEinsumTopic, tensorDecompositionsAndProductionTopic],
};
