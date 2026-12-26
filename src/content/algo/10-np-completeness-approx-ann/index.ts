import type { Module } from '@/types/content';
import { npCompletenessAndReductionsTopic } from './npCompletenessAndReductions';
import { approximationAndVectorAnnTopic } from './approximationAndVectorAnn';

export const algoModule10NpAndAnn: Module = {
  id: 'algo-10-np-ann',
  number: 11,
  title: 'NP-Completeness, Approximation Algorithms & High-Dimensional Vector ANN',
  subtitle:
    'Polynomial Time (P) vs. Nondeterministic Polynomial Time (NP), Cook–Levin Boolean Satisfiability (SAT) tableaux, polynomial-time Karp reductions (3-SAT → Independent Set → Vertex Cover, Hamiltonian Cycle → Traveling Salesperson Problem), 2-approx Vertex Cover, Christofides–Serdyukov 1.5-approx Metric TSP, 0/1 Knapsack Fully Polynomial-Time Approximation Scheme (FPTAS), Hierarchical Navigable Small World (HNSW) graphs, and DiskANN / Vamana Solid-State Drive (SSD) beam search.',
  prerequisites:
    'Chapters 4, 5, 7, and 9 (algo-03-dp, algo-04-greedy-matroids, algo-06-network-flows, algo-08-randomized) — Dynamic programming, matroids and spanning trees, bipartite matching, and randomized hashing sketches.',
  status: 'ready',
  topics: [npCompletenessAndReductionsTopic, approximationAndVectorAnnTopic],
};
