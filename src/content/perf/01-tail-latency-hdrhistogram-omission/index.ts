import type { Module } from '@/types/content';
import { tailLatencyAndOmissionTopic } from './tailLatencyAndOmission';
import { hdrHistogramInternalsTopic } from './hdrHistogramInternals';

export const perfModule01TailHdrOmission: Module = {
  id: 'perf-01-tail-hdr',
  number: 2,
  title: 'Tail Latency, Coordinated Omission & HdrHistogram Internals',
  subtitle:
    'Why averages mask P₉₉/P₉₉.₉ outliers and fan-out tail amplification, Service Time vs. Response Time (R = W + S), Gil Tene’s Coordinated Omission in closed-loop wrk vs. open-loop wrk2, and HdrHistogram bit-packed log-linear buckets with CLZ O(1) indexing.',
  prerequisites:
    'Chapter 1 (perf-04-foundations-amdahl: Latency/Throughput Physics, Little’s Law L = λ·W, M/M/1 Queueing & Amdahl’s Law) — plus basic systems intuition (threads, HTTP/RPC requests, and integer arithmetic).',
  status: 'ready',
  topics: [tailLatencyAndOmissionTopic, hdrHistogramInternalsTopic],
};
