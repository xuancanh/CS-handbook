import type { Module } from '@/types/content';
import { staticRangeAndTreeDecompTopic } from './staticRangeAndTreeDecomp';
import { dynamicTreesAndLabTopic } from './dynamicTreesAndLab';

export const dsModule12DynamicTreesHld: Module = {
  id: 'ds-12-dynamic-trees-hld',
  number: 10,
  title: 'Dynamic Trees, Path/Subtree Decompositions & Static Range Queries',
  subtitle:
    'Rooted tree DFS flattening (tin/tout), Static Range Toolkit (O(1) Sparse Table RMQ, Binary Lifting LCA & k-th ancestor, Sqrt Decomposition & Mo’s Offline Algorithm), Light-Edge Lemma & Four-Russians O(n)/O(1) LCA, Heavy-Light Decomposition (HLD), Euler-Tour Trees (ETT), Link-Cut Trees (LCT, Sleator–Tarjan potential), Top Trees, Holm–de Lichtenberg–Thorup dynamic connectivity, and batch-parallel RC-Trees.',
  prerequisites:
    'Ch 6 (ds-11-skiplists-treaps-splay: Implicit Treaps & Splay Trees), Ch 8 (ds-10-heaps-tries-graphs: DFS & Disjoint-Set Union), & Ch 9 (ds-04-heaps-ranges: Fenwick, Segment Trees & Sparse Tables).',
  status: 'ready',
  topics: [staticRangeAndTreeDecompTopic, dynamicTreesAndLabTopic],
};
