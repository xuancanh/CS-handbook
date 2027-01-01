import type { Module } from '@/types/content';
import { loadTestingAndCapacityPlanningTopic } from './loadTestingAndCapacityPlanning';
import { continuousProfilingAndPerfCiTopic } from './continuousProfilingAndPerfCi';

export const perfModule06LoadCapContProf: Module = {
  id: 'perf-06-load-capacity-contprof',
  number: 7,
  title: 'Rigorous Load Testing, Fleet Capacity & Continuous Profiling',
  subtitle:
    'Open-loop constant-arrival generators (k6, wrk2) vs. closed-loop Coordinated Omission, think-time, Zipfian skew, DNS/pool warm-up, Envoy dark traffic mirroring, adaptive LIFO/CoDel load shedding & N+2 AZ failover sizing; 2024–2026 always-on eBPF continuous profiling (Parca/Pyroscope/GWP, DWARF .eh_frame, ORC, debuginfod), differential flame graphs, and Mann–Whitney U / E-Divisive CI gates.',
  prerequisites:
    'Chapters 1–6 (perf-04-foundations-amdahl: Foundations; perf-01-tail-hdr: Tail Latency; perf-02-flame-tma: Flame Graphs & TMA; perf-05-alloc-gc-io: Allocators, GC & Disk/NVMe I/O; perf-07-net-ser-causal-finops: Network Stack, simdjson, coz & FinOps; perf-03-benchmarks: Microbenchmarks, USE/RED & Backpressure).',
  status: 'ready',
  topics: [loadTestingAndCapacityPlanningTopic, continuousProfilingAndPerfCiTopic],
};
