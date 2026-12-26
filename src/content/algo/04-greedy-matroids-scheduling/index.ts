import type { Module } from '@/types/content';
import { greedyExchangeAndHuffmanTopic } from './greedyExchangeAndHuffman';
import { matroidsAndMstAlgorithmsTopic } from './matroidsAndMstAlgorithms';

export const algoModule04GreedyMatroids: Module = {
  id: 'algo-04-greedy-matroids',
  number: 5,
  title: 'Greedy Algorithms, Matroids & Scheduling',
  subtitle:
    'Greedy choice property vs. Dynamic Programming (DP), "stays ahead" & exchange proofs for Interval Scheduling and Partitioning, Huffman prefix-free trees & Kraft–McMillan bounds, Matroid axioms & the Rado–Edmonds theorem, Kruskal vs. Prim Minimum Spanning Tree (MST) internals, and Borůvka parallel contractions.',
  prerequisites:
    'Chapter 2 (algo-01-amortized: Correctness invariants and Union–Find Disjoint-Set Union) and Chapter 4 (algo-03-dp: Optimal substructure and when Dynamic Programming is required over greedy).',
  status: 'ready',
  topics: [greedyExchangeAndHuffmanTopic, matroidsAndMstAlgorithmsTopic],
};
