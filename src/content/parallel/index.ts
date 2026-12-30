import type { Subject } from '@/types/content';
import { parallelModule04ThreadsSimdBasics } from './04-threads-simd-memory-basics';
import { parallelModule01WorkSpanUsl } from './01-work-span-amdahl-usl';
import { parallelModule07PramBspLogp } from './07-pram-bsp-logp-tree-models';
import { parallelModule02PrimitivesSteal } from './02-parallel-primitives-work-stealing';
import { parallelModule05OpenmpStencilsSparse } from './05-openmp-rayon-stencils-sparse';
import { parallelModule09DenseLinalgCommAvoiding } from './09-parallel-dense-linalg-comm-avoiding';
import { parallelModule08GraphAlgorithmsIrregular } from './08-parallel-graph-algorithms-irregular';
import { parallelModule03GpuCollectives } from './03-gpu-simt-roofline-collectives';
import { parallelModule06MpiCollectivesTopo } from './06-distributed-mpi-collectives-topology';
import { parallelModule10PgasRmaTaskDataflow } from './10-pgas-rma-task-dataflow-runtimes';

export const parallelComputingSubject: Subject = {
  id: 'parallel-computing',
  title: 'Parallel Computing',
  shortTitle: 'Parallelism',
  description:
    'Complete 10-chapter Parallel Systems course: Flynn Taxonomy, Threads vs. Tasks, False Sharing & AVX2/NEON SIMD Basics, Work–Span DAGs, Brent’s Theorem & Gunther USL, PRAM/BSP/LogGP Models & Pointer/Tree Algorithms, Parallel Scan, Merge & Work-Stealing Deques, OpenMP/Rayon, NUMA First-Touch, Stencil Cache Tiling & Merge-Based SpMV, Dense Linear Algebra & Communication-Avoiding Bounds (2D Block-Cyclic, Hong–Kung/Ballard–Demmel, SUMMA, 2.5D Matmul, Look-Ahead LU/QR & CUTLASS Tensor Kernels), Irregular Parallel Graph Algorithms (Push–Pull BFS, Afforest CC, Borůvka MST, Luby MIS & GraphBLAS), GPU SIMT Warps, Roofline & NCCL, Distributed MPI Halo Overlap & α-β Collective Topology Tuning, and Task-Based Dataflow Runtimes, PGAS & One-Sided RMA (MPI-3 RMA, UPC++, OpenSHMEM, NVSHMEM IBGDA, Legion/Realm, StarPU, HPX & Morton/Hilbert AMR).',
  status: 'active',
  modules: [
    { ...parallelModule04ThreadsSimdBasics, number: 1 },
    { ...parallelModule01WorkSpanUsl, number: 2 },
    { ...parallelModule07PramBspLogp, number: 3 },
    { ...parallelModule02PrimitivesSteal, number: 4 },
    { ...parallelModule05OpenmpStencilsSparse, number: 5 },
    { ...parallelModule09DenseLinalgCommAvoiding, number: 6 },
    { ...parallelModule08GraphAlgorithmsIrregular, number: 7 },
    { ...parallelModule03GpuCollectives, number: 8 },
    { ...parallelModule06MpiCollectivesTopo, number: 9 },
    { ...parallelModule10PgasRmaTaskDataflow, number: 10 },
  ],
};
