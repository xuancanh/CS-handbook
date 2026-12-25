import type { Module } from '@/types/content';
import { asymptoticsSortingBinarySearchTopic } from './asymptoticsSortingBinarySearch';
import { graphTraversalsDagsSccsTopic } from './graphTraversalsDagsSccs';

export const algoModule11SortingGraphBasics: Module = {
  id: 'algo-11-sorting-graphs-basics',
  number: 1,
  title: 'Asymptotics, Sorting, Binary Search & Fundamental Graph Traversals',
  subtitle:
    'Landau asymptotics (O/Omega/Theta/o/omega) and Word-RAM, adaptive Insertion Sort, MergeSort, Lomuto/Hoare/3-way Quicksort, Heapsort, the Omega(n log n) decision-tree lower bound, Counting/Radix/Bucket Sort, pdqsort & Timsort, Binary & Parametric Search, BFS/DFS edge classification, DAG Topological Sort, Tarjan/Kosaraju SCCs, and Bridges & Articulation Points.',
  prerequisites:
    'None (Chapter 1) — assumes basic programming (arrays, loops, recursion) and elementary logarithms.',
  status: 'ready',
  topics: [asymptoticsSortingBinarySearchTopic, graphTraversalsDagsSccsTopic],
};
