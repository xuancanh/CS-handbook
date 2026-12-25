import type { Subject } from '@/types/content';
import { parallelModule01WorkSpanUsl } from './01-work-span-amdahl-usl';
import { parallelModule02PrimitivesSteal } from './02-parallel-primitives-work-stealing';
import { parallelModule03GpuCollectives } from './03-gpu-simt-roofline-collectives';

export const parallelComputingSubject: Subject = {
  id: 'parallel-computing',
  title: 'Parallel Computing',
  shortTitle: 'Parallelism',
  description:
    'Work–Span DAG Scheduling, Brent’s Theorem, Amdahl/Gustafson & Gunther Universal Scalability Law (USL), Parallel Prefix Scan, Merge & Lock-Free Work-Stealing Deques, and GPU SIMT Warps, Occupancy, Shared-Memory Bank Conflicts, Roofline & NCCL Collectives.',
  status: 'active',
  modules: [
    parallelModule01WorkSpanUsl,
    parallelModule02PrimitivesSteal,
    parallelModule03GpuCollectives,
  ],
};
