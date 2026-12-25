import type { Module } from '@/types/content';
import { samplingAndFlameGraphsTopic } from './samplingAndFlameGraphs';
import { tmaAndEbpfProbesTopic } from './tmaAndEbpfProbes';

export const perfModule02FlameGraphsTma: Module = {
  id: 'perf-02-flame-tma',
  number: 2,
  title: 'Flame Graphs, Top-Down Microarchitecture Analysis & eBPF',
  subtitle:
    'Statistical PMU sampling vs. instrumentation, -fno-omit-frame-pointer vs. DWARF/ORC/LBR stack walking, Brendan Gregg’s On-CPU vs. Off-CPU Flame Graphs, Intel’s 4-slot TMA hierarchy (Retiring, Bad Speculation, Frontend Bound, Backend Bound), and eBPF runqlat/biolatency/profile probes.',
  prerequisites:
    'perf-01-tail-hdr (Chapter 1: Tail Latency, Coordinated Omission & HdrHistogram Internals) — wait time W vs. service time S, plus basic C/Linux call-stack intuition.',
  status: 'ready',
  topics: [samplingAndFlameGraphsTopic, tmaAndEbpfProbesTopic],
};
