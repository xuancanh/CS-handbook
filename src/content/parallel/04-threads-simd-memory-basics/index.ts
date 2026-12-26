import type { Module } from '@/types/content';
import { threadsTasksAndFalseSharingTopic } from './threadsTasksAndFalseSharing';
import { simdVectorizationAndMemoryLayoutTopic } from './simdVectorizationAndMemoryLayout';

export const parallelModule04ThreadsSimdBasics: Module = {
  id: 'parallel-04-threads-simd',
  number: 1,
  title: 'Parallelism Taxonomy, Threads vs. Tasks, False Sharing & CPU SIMD',
  subtitle:
    'Master hardware-to-software parallel foundations: Concurrency vs. Parallelism, Flynn’s Taxonomy (SISD, SIMD, MISD, MIMD), OS threads vs. lightweight tasks, RMW data races, mutex/atomic/barrier trade-offs, MESI cache-line False Sharing (perf c2c & alignas(64)), and CPU SIMD vectorization (SSE/AVX2/AVX-512/NEON/SVE), AoS vs. SoA/AoSoA, predication, and auto-vectorization blockers.',
  prerequisites:
    'None — foundational hardware-to-software parallel computing chapter; basic single-core C/memory intuition suffices.',
  status: 'ready',
  topics: [threadsTasksAndFalseSharingTopic, simdVectorizationAndMemoryLayoutTopic],
};
