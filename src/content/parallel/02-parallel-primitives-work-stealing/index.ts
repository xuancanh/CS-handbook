import type { Module } from '@/types/content';
import { prefixScanAndCompactionTopic } from './prefixScanAndCompaction';
import { parallelSortingAndWorkStealingTopic } from './parallelSortingAndWorkStealing';

export const parallelModule02PrimitivesSteal: Module = {
  id: 'parallel-02-primitives',
  number: 2,
  title: 'Parallel Primitives, Sorting & Work-Stealing Schedulers',
  subtitle:
    'Turn sequential loops into O(log n)-span data-parallel pipelines with Blelloch prefix scan, lock-free stream compaction, single-pass decoupled look-back, O(log² n)-span parallel merge & radix/sample sort, Fork–Join DAGs, and Chase–Lev work-stealing with task coarsening.',
  prerequisites:
    'parallel-01-work-span: Work (T₁), Span / Critical Path (T∞), Parallelism (T₁/T∞), Brent’s Scheduling Theorem, and Amdahl/Gustafson/USL scaling.',
  status: 'ready',
  topics: [prefixScanAndCompactionTopic, parallelSortingAndWorkStealingTopic],
};
