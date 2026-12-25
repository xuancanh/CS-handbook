import type { Subject } from '@/types/content';
import { perfModule01TailHdrOmission } from './01-tail-latency-hdrhistogram-omission';
import { perfModule02FlameGraphsTma } from './02-flame-graphs-tma-ebpf';
import { perfModule03BenchmarksBackpressure } from './03-microbenchmarks-backpressure';

export const performanceEngineeringSubject: Subject = {
  id: 'performance-engineering',
  title: 'Performance Engineering',
  shortTitle: 'Perf Eng',
  description:
    'Tail-Latency Physics, HdrHistogram Logarithmic Bucketing & Coordinated Omission, CPU & Off-CPU Flame Graphs, Top-Down Microarchitecture Analysis (TMA) PMU Counters & eBPF Overhead Budgets, and Pitfall-Free Microbenchmarking, Little’s Law & Production Backpressure.',
  status: 'active',
  modules: [
    perfModule01TailHdrOmission,
    perfModule02FlameGraphsTma,
    perfModule03BenchmarksBackpressure,
  ],
};
