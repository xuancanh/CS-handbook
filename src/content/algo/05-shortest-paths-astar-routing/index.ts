import type { Module } from '@/types/content';
import { singleSourceAndAllPairsTopic } from './singleSourceAndAllPairs';
import { astarAndContractionHierarchiesTopic } from './astarAndContractionHierarchies';

export const algoModule05ShortestPaths: Module = {
  id: 'algo-05-shortest-paths',
  number: 6,
  title: 'Shortest Paths, A* Search & Contraction Hierarchies',
  subtitle:
    'Edge relaxation and Breadth-First Search (BFS) / 0–1 deque BFS, Dijkstra binary vs. d-ary vs. Fibonacci heap trade-offs, Bellman–Ford negative-cycle detection and Shortest Path Faster Algorithm (SPFA) pitfalls, Johnson’s all-pairs potential reweighting, A-star (A*) admissible vs. consistent heuristics, and Contraction Hierarchies (CH) for continent-scale map routing.',
  prerequisites:
    'Chapter 2 (algo-01-amortized) & Chapter 5 (algo-04-greedy-matroids) — Amortized potential analysis, greedy cut/exchange invariants, and adjacency-list graph traversal (Chapter 1).',
  status: 'ready',
  topics: [singleSourceAndAllPairsTopic, astarAndContractionHierarchiesTopic],
};
