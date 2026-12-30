import type { Subject } from '@/types/content';
import { perfModule04FoundationsAmdahl } from './04-latency-throughput-amdahl-basics';
import { perfModule01TailHdrOmission } from './01-tail-latency-hdrhistogram-omission';
import { perfModule02FlameGraphsTma } from './02-flame-graphs-tma-ebpf';
import { perfModule05AllocGcDiskProf } from './05-allocators-gc-disk-io-profiling';
import { perfModule07NetSerCausalFinops } from './07-network-serialization-causal-finops';
import { perfModule03BenchmarksBackpressure } from './03-microbenchmarks-backpressure';
import { perfModule06LoadCapContProf } from './06-load-testing-capacity-continuous-prof';

export const performanceEngineeringSubject: Subject = {
  id: 'performance-engineering',
  title: 'Performance Engineering',
  shortTitle: 'Perf Eng',
  description:
    'Complete 7-chapter Staff/Principal Performance Engineering course: Latency/Throughput Physics, Amdahl/USL & M/M/1 Queueing, HdrHistogram & Coordinated Omission, CPU/Off-CPU Flame Graphs, TMA Counters & eBPF Overhead, Memory Allocators (`jemalloc`/`ptmalloc`/ZGC) & Disk/Page-Fault Profiling, Network Stack, Serialization (`simdjson`/`FlatBuffers`), Causal Profiling (`coz` + PEBS) & FinOps Unit Economics, Pitfall-Free Microbenchmarking & Backpressure, and Open-Loop Load Testing, N+2 Capacity Planning & Continuous Fleet Profiling.',
  status: 'active',
  modules: [
    { ...perfModule04FoundationsAmdahl, number: 1 },
    { ...perfModule01TailHdrOmission, number: 2 },
    { ...perfModule02FlameGraphsTma, number: 3 },
    { ...perfModule05AllocGcDiskProf, number: 4 },
    { ...perfModule07NetSerCausalFinops, number: 5 },
    { ...perfModule03BenchmarksBackpressure, number: 6 },
    { ...perfModule06LoadCapContProf, number: 7 },
  ],
};
