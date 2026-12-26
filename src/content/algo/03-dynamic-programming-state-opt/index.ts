import type { Module } from '@/types/content';
import { dpFoundationsTopic } from './dpFoundationsAndClassicalRecurrence';
import { stateOptimizationTopic } from './stateSpaceOptimizationsAndBitmask';

export const algoModule03DynamicProg: Module = {
  id: 'algo-03-dp',
  number: 4,
  title: 'Dynamic Programming & State-Space Optimization',
  subtitle:
    'Optimal substructure vs. overlapping subproblems, topological DAG longest/shortest paths, 0/1 Knapsack rolling arrays, LCS & Levenshtein Edit Distance with Hirschberg O(min(n, m)) space, Held–Karp bitmask TSP & SOS DP, Divide-and-Conquer DP, Monotone-Queue sliding windows, and Convex Hull Trick (CHT) envelopes.',
  prerequisites:
    'Chapter 2 (algo-01-amortized: Correctness invariants, recursion, and asymptotic bounds), arrays, and Directed Acyclic Graphs (DAGs, Chapter 1).',
  status: 'ready',
  topics: [dpFoundationsTopic, stateOptimizationTopic],
};
