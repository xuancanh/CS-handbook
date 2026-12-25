import type { Module } from '@/types/content';
import { microbenchmarksAndSympathyTopic } from './microbenchmarksAndSympathy';
import { useRedAndBackpressureTopic } from './useRedAndBackpressure';

export const perfModule03BenchmarksBackpressure: Module = {
  id: 'perf-03-benchmarks',
  number: 3,
  title: 'Microbenchmark Rigor, Mechanical Sympathy, USE/RED & Backpressure',
  subtitle:
    'Defeating Dead-Code Elimination (DCE), constant folding, JIT On-Stack Replacement (OSR), and Turbo Boost drift via std::hint::black_box; 64 B cache alignment, branchless Lookup Tables (LUTs), and Transparent Huge Pages (THP); USE/RED triage; and Little’s Law queue-depth backpressure.',
  prerequisites:
    'Chapters 1–2 (perf-01-tail-hdr: Tail Latency, Coordinated Omission & HdrHistogram; perf-02-flame-tma: Flame Graphs, TMA & eBPF).',
  status: 'ready',
  topics: [microbenchmarksAndSympathyTopic, useRedAndBackpressureTopic],
};
