import type { Module } from '@/types/content';
import { networkSerializationInternalsTopic } from './networkSerializationInternals';
import { causalProfilingAndFinopsTopic } from './causalProfilingAndFinops';

export const perfModule07NetSerCausalFinops: Module = {
  id: 'perf-07-net-ser-causal-finops',
  number: 5,
  title: 'Network Stack, Serialization (simdjson), Causal Profiling (coz) & FinOps',
  subtitle:
    'Why CPU/Memory/Disk USE profiling misses slow RPCs; SO_SNDBUF/SO_RCVBUF Bandwidth-Delay Product sizing & Nagle (TCP_NODELAY) + Delayed-ACK 40 ms stalls; Protobuf vs. zero-copy FlatBuffers/Cap’n Proto & simdjson two-stage SIMD structural indexing; JIT warm-up P99 tail amplification & kTLS/MSG_ZEROCOPY/io_uring SEND_ZC; coz virtual-speedup causal profiling + PMU PEBS attribution; and Cloud FinOps unit economics ($/M-req, $/GB) & automated CI cost-regression gates.',
  prerequisites:
    'Chapters 1–4 (perf-04-foundations-amdahl: Latency/Queueing; perf-01-tail-hdr: Tail Latency & HdrHistogram; perf-02-flame-tma: Flame Graphs, TMA & eBPF; perf-05-alloc-gc-io: User-Space Allocators, GC Cliffs & Disk/NVMe I/O Profiling).',
  status: 'ready',
  topics: [networkSerializationInternalsTopic, causalProfilingAndFinopsTopic],
};
