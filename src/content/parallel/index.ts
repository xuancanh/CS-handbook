import type { Subject } from '@/types/content';
import { parallelModule04ThreadsSimdBasics } from './04-threads-simd-memory-basics';
import { parallelModule01WorkSpanUsl } from './01-work-span-amdahl-usl';
import { parallelModule02PrimitivesSteal } from './02-parallel-primitives-work-stealing';
import { parallelModule05OpenmpStencilsSparse } from './05-openmp-rayon-stencils-sparse';
import { parallelModule03GpuCollectives } from './03-gpu-simt-roofline-collectives';
import { parallelModule06MpiCollectivesTopo } from './06-distributed-mpi-collectives-topology';

export const parallelComputingSubject: Subject = {
  id: 'parallel-computing',
  title: 'Parallel Computing',
  shortTitle: 'Parallelism',
  description:
    'Complete 6-chapter Parallel Systems course: Flynn Taxonomy, Threads vs. Tasks, False Sharing & AVX2/NEON SIMD Basics, Work–Span DAGs, Brent’s Theorem & Gunther USL, Parallel Scan, Merge & Work-Stealing Deques, OpenMP/Rayon, NUMA First-Touch, Stencil Cache Tiling & Merge-Based SpMV, GPU SIMT Warps, Roofline & NCCL, and Distributed MPI Halo Overlap & α-β Collective Topology Tuning.',
  status: 'active',
  modules: [
    { ...parallelModule04ThreadsSimdBasics, number: 1 },
    { ...parallelModule01WorkSpanUsl, number: 2 },
    { ...parallelModule02PrimitivesSteal, number: 3 },
    { ...parallelModule05OpenmpStencilsSparse, number: 4 },
    { ...parallelModule03GpuCollectives, number: 5 },
    { ...parallelModule06MpiCollectivesTopo, number: 6 },
  ],
};
