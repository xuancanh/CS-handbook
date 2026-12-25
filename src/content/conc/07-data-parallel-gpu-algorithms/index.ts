import type { Module } from '@/types/content';
import { parallelScanReduceAndRadixTopic } from './parallelScanReduceAndRadix';
import { gpuSimtShufflesAndBankConflictsTopic } from './gpuSimtShufflesAndBankConflicts';

export const concModule07DataParallelGpu: Module = {
  id: '07-data-parallel-gpu-algorithms',
  number: 7,
  title: 'Data-Parallel & GPU Parallel Algorithms',
  subtitle:
    'Breaking loop-carried dependencies with associative monoids, Blelloch work-efficient scan, stream compaction & radix split, Cache-Aware Merge Path, CPU AVX2/Rayon coarsening, Volta+ Independent Thread Scheduling, 32-bank shared-memory padding, warp shuffles, Merrill–Garland decoupled look-back, and ncu profiling.',
  prerequisites:
    'Chapters 1–5 (Work/Span T₁ and T_∞, Brent’s Theorem, release/acquire memory fences, cache lines, and work-stealing coarsening thresholds).',
  status: 'ready',
  topics: [parallelScanReduceAndRadixTopic, gpuSimtShufflesAndBankConflictsTopic],
};
