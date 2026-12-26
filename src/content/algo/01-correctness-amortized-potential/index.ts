import type { Module } from '@/types/content';
import { correctnessAndRecurrencesTopic } from './correctnessAndRecurrences';
import { amortizedPotentialAndDsuTopic } from './amortizedPotentialAndDsu';

export const algoModule01Amortized: Module = {
  id: 'algo-01-amortized',
  number: 2,
  title: 'Correctness Proofs, Recurrences & Amortized Potential',
  subtitle:
    'Loop invariants and decreasing variants for total correctness, recursion trees, Master Theorem and Akra–Bazzi critical exponents, Aggregate/Accounting/Potential methods (Phi_i), dynamic array doubling and golden-ratio reuse, Disjoint-Set Union (union-by-rank + path compression inverse Ackermann alpha(n)), and incremental de-amortization.',
  prerequisites:
    'Chapter 1 (algo-11-sorting-graphs-basics): Asymptotic bounds (O/Omega/Theta), comparison sorting, binary search, and basic graph traversals.',
  status: 'ready',
  topics: [correctnessAndRecurrencesTopic, amortizedPotentialAndDsuTopic],
};
