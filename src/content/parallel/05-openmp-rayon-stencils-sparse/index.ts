import type { Module } from '@/types/content';
import { openmpRayonAndNumaFirstTouchTopic } from './openmpRayonAndNumaFirstTouch';
import { stencilTilingAndSparseSpmvTopic } from './stencilTilingAndSparseSpmv';

export const parallelModule05OpenmpStencilsSparse: Module = {
  id: 'parallel-05-openmp-stencils',
  number: 4,
  title: 'Shared-Memory Patterns, Stencils & Sparse Parallelism',
  subtitle:
    'Declarative fork-join scheduling in Open Multi-Processing (OpenMP) vs. Rust Rayon adaptive work-stealing, Linux Non-Uniform Memory Access (NUMA) first-touch page placement, 2D/3D spatial & temporal stencil cache tiling, and Sparse Matrix–Vector Multiply (SpMV) from CSR/ELLPACK/BCSR to Merge-Based load balancing.',
  prerequisites:
    'parallel-04-threads-simd, parallel-01-work-span, parallel-02-primitives: Thread & Single Instruction, Multiple Data (SIMD) memory bandwidth, Work–Span Directed Acyclic Graphs (DAGs), Amdahl/USL scaling, and Chase–Lev work-stealing.',
  status: 'ready',
  topics: [openmpRayonAndNumaFirstTouchTopic, stencilTilingAndSparseSpmvTopic],
};
