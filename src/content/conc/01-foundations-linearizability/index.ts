import type { Module } from '@/types/content';
import { concurrencyAndMutualExclusionTopic } from './concurrencyAndMutualExclusion';
import { correctnessAndConsensusHierarchyTopic } from './correctnessAndConsensusHierarchy';

export const concModule01Foundations: Module = {
  id: '01-foundations-linearizability',
  number: 1,
  title: 'Foundations of Concurrency, Parallelism & Formal Correctness',
  subtitle:
    'Start from threads and single-core interleavings: concurrency vs. parallelism, lost-update races, Peterson and Lamport Bakery locks, Burns–Lynch Ω(N) register bounds, hardware atomic RMWs, Linearizability vs. Sequential Consistency, Herlihy’s Consensus Hierarchy, and Progress Guarantees.',
  prerequisites:
    'Basic programming (threads/processes intuition, arrays, queues/stacks) and single-core execution order. Zero formal concurrency theory assumed.',
  status: 'ready',
  topics: [concurrencyAndMutualExclusionTopic, correctnessAndConsensusHierarchyTopic],
};
