import type { Module } from '@/types/content';
import { allocatorsAndGcCliffsTopic } from './allocatorsAndGcCliffs';
import { vmFaultsAndDiskIoProfilingTopic } from './vmFaultsAndDiskIoProfiling';

export const perfModule05AllocGcDiskProf: Module = {
  id: 'perf-05-alloc-gc-io',
  number: 4,
  title: 'User-Space Allocators, GC Cliffs & Disk/NVMe I/O Profiling',
  subtitle:
    'Syscall avoidance (brk/mmap), segregated size classes & thread-local caches (tcache); glibc ptmalloc2 vs. jemalloc vs. tcmalloc/mimalloc, false sharing & RSS bloat; tri-color GC, safepoints, Go GOGC/GOMEMLIMIT & JVM G1/ZGC; minor/major page faults, Linux PSI, iostat vs. blktrace Q2D/D2C, and O_DIRECT + io_uring.',
  prerequisites:
    'Chapters 1–3 (perf-04-foundations-amdahl: Latency/Throughput & Queueing; perf-01-tail-hdr: Tail Latency & HdrHistogram; perf-02-flame-tma: Flame Graphs, TMA & eBPF Probes).',
  status: 'ready',
  topics: [allocatorsAndGcCliffsTopic, vmFaultsAndDiskIoProfilingTopic],
};
