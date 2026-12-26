import type { Module } from '@/types/content';
import { workSpanAndBrentTopic } from './workSpanAndBrent';
import { amdahlGustafsonAndUslTopic } from './amdahlGustafsonAndUsl';

export const parallelModule01WorkSpanUsl: Module = {
  id: 'parallel-01-work-span',
  number: 2,
  title: 'Work, Span, Brent’s Theorem, Amdahl vs. Gustafson & Universal Scalability',
  subtitle:
    'Model parallel computations as task Directed Acyclic Graphs (DAGs): Work (T₁), Span (T∞), Parallelism (T₁/T∞), Brent’s Scheduling Theorem, Amdahl’s strong-scaling wall vs. Gustafson’s weak-scaling speedup, and Gunther’s Universal Scalability Law (USL) with α serialization and β coherence cliffs.',
  prerequisites:
    'parallel-04-threads-simd: Flynn’s Taxonomy (SISD/SIMD/MIMD), OS threads vs. tasks, Modified–Exclusive–Shared–Invalid (MESI) cache-line false sharing, and CPU Single Instruction, Multiple Data (SIMD) lanes; plus basic asymptotic notation O(·) and recursion trees.',
  status: 'ready',
  topics: [workSpanAndBrentTopic, amdahlGustafsonAndUslTopic],
};
