import type { Module } from '@/types/content';
import { prefixScanAndCompactionTopic } from './prefixScanAndCompaction';
import { parallelSortingAndWorkStealingTopic } from './parallelSortingAndWorkStealing';

export const parallelModule02PrimitivesSteal: Module = {
  id: 'parallel-02-primitives',
  number: 4,
  title: 'Parallel Primitives, Sorting & Work-Stealing Schedulers',
  subtitle:
    'Turn sequential loops into O(log n)-span data-parallel pipelines with Blelloch prefix scan, lock-free stream compaction, single-pass decoupled look-back, O(log² n)-span parallel merge & radix/sample sort, Fork–Join DAGs, and Chase–Lev work-stealing with task coarsening.',
  prerequisites:
    'parallel-04-threads-simd, parallel-01-work-span, parallel-07-pram-bsp-logp: OS threads vs. tasks, CPU SIMD lanes, Work (T₁), Span / Critical Path (T∞), Parallelism (T₁/T∞), Brent’s Scheduling Theorem, Amdahl/Gustafson/USL scaling, and PRAM/BSP foundations.',
  status: 'ready',
  topics: [prefixScanAndCompactionTopic, parallelSortingAndWorkStealingTopic],
};
