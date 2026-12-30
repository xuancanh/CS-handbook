import type { Module } from '@/types/content';
import { irregularExecutionAndDirectionOptimizingBfsTopic } from './irregularExecutionAndDirectionOptimizingBfs';
import { connectedComponentsMstMisAndGpuGraphsTopic } from './connectedComponentsMstMisAndGpuGraphs';

export const parallelModule08GraphAlgorithmsIrregular: Module = {
  id: 'parallel-08-graph-irregular',
  number: 7,
  title: 'Parallel Graph Algorithms & Irregular Data-Driven Execution',
  subtitle:
    'Tame irregular pointer-chasing workloads: why CSR breaks SIMD, L1 locality & static loops; Push vs. Pull complexity; Beamer Direction-Optimizing BFS (α/β thresholds); Shiloach–Vishkin & Afforest CC; Parallel Borůvka MST & Luby’s MIS; Ligra/GraphIt DSLs; Merrill GPU Warp/CTA balancing; SuiteSparse:GraphBLAS & cuGraph; and 2D/METIS partitioning.',
  prerequisites:
    'parallel-01-work-span, parallel-07-pram-bsp-logp, parallel-02-primitives, parallel-05-openmp-stencils, parallel-09-dense-linalg: Work–Span DAGs, PRAM pointer jumping & BSP supersteps, Blelloch prefix scan & compaction, CSR vs. Merge-Based SpMV load balance, and 2D Block-Cyclic dense partitioning.',
  status: 'ready',
  topics: [
    irregularExecutionAndDirectionOptimizingBfsTopic,
    connectedComponentsMstMisAndGpuGraphsTopic,
  ],
};
