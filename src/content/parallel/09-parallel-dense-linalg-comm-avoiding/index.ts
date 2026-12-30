import type { Module } from '@/types/content';
import { partitioningAndCommunicationLowerBoundsTopic } from './partitioningAndCommunicationLowerBounds';
import { summa25dAndTensorKernelsTopic } from './summa25dAndTensorKernels';

export const parallelModule09DenseLinalgCommAvoiding: Module = {
  id: 'parallel-09-dense-linalg',
  number: 6,
  title: 'Parallel Dense Linear Algebra & Communication-Avoiding Bounds',
  subtitle:
    'Scale dense GEMM and LU/Cholesky/QR across multi-node clusters: 1D row/col vs. 2D Block-Cyclic (ScaLAPACK) load balance, Hong–Kung / Ballard–Demmel Ω(N³/(P√M)) lower bounds, Cannon’s algorithm, double-buffered SUMMA, Solomonik–Demmel 2.5D Matmul, pipelined look-ahead factorizations, and 2024–2026 CUTLASS/cuBLAS warp-specialized overlapping tensor kernels.',
  prerequisites:
    'parallel-04-threads-simd, parallel-01-work-span, parallel-07-pram-bsp-logp, parallel-05-openmp-stencils: Cache-line spatial locality & SIMD vectors, Work–Span DAGs, BSP/LogGP communication cost models, and 2D cache tiling.',
  status: 'ready',
  topics: [
    partitioningAndCommunicationLowerBoundsTopic,
    summa25dAndTensorKernelsTopic,
  ],
};
