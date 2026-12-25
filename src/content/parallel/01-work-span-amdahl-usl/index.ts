import type { Module } from '@/types/content';
import { workSpanAndBrentTopic } from './workSpanAndBrent';
import { amdahlGustafsonAndUslTopic } from './amdahlGustafsonAndUsl';

export const parallelModule01WorkSpanUsl: Module = {
  id: 'parallel-01-work-span',
  number: 1,
  title: 'Work, Span, Brent’s Theorem, Amdahl vs. Gustafson & Universal Scalability',
  subtitle:
    'Model parallel computations as task Directed Acyclic Graphs (DAGs): Work (T₁), Span (T∞), Parallelism (T₁/T∞), Brent’s Scheduling Theorem, Amdahl’s strong-scaling wall vs. Gustafson’s weak-scaling speedup, and Gunther’s Universal Scalability Law (USL) with α serialization and β coherence cliffs.',
  prerequisites:
    'None within Parallel Computing (root chapter); basic asymptotic notation O(·), recursion trees, and single-threaded call-stack intuition suffice.',
  status: 'ready',
  topics: [workSpanAndBrentTopic, amdahlGustafsonAndUslTopic],
};
