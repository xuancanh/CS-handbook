import type { Module } from '@/types/content';
import { latencyThroughputPhysicsTopic } from './latencyThroughputPhysics';
import { amdahlQueueingDiagnosticsTopic } from './amdahlQueueingDiagnostics';

export const perfModule04FoundationsAmdahl: Module = {
  id: 'perf-04-foundations-amdahl',
  number: 1,
  title: 'Foundations of Latency, Throughput, Scalability Laws & Queueing Physics',
  subtitle:
    'Latency vs. Throughput vs. Bandwidth/Goodput & IOPS; multimodal distributions (p50/p95/p99/p99.9); the 1 ns–70 ms hardware latency ladder & N-way fan-out tail amplification; Amdahl’s, Gustafson’s & Gunther’s USL scaling bounds; Little’s Law (L = λW), the M/M/1 queueing knee, and USE/RED triage.',
  prerequisites:
    'None — Chapter 1 starts from first-principles systems intuition (requests, CPU cores, storage blocks, and networks).',
  status: 'ready',
  topics: [latencyThroughputPhysicsTopic, amdahlQueueingDiagnosticsTopic],
};
