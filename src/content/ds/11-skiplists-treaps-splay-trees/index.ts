import type { Module } from '@/types/content';
import { skiplistAndTreapFoundationsTopic } from './skiplistAndTreapFoundations';
import { splayTreesAndSotaTopic } from './splayTreesAndSota';

export const dsModule11SkiplistsTreapsSplay: Module = {
  id: 'ds-11-skiplists-treaps-splay',
  number: 6,
  title: 'Randomized & Self-Adjusting Search Structures: Skip Lists, Treaps & Splay Trees',
  subtitle:
    'Multi-level express-lane Skip Lists (high-probability O(log n) Chernoff bounds, single-allocation arena towers, p=1/4 vs. p=1/2), Cartesian Heap+BST Treaps (harmonic depth proof, rotation-free split/merge & Implicit Treaps), Splay Trees (Zig/Zig-Zig/Zig-Zag, Sleator-Tarjan Phi = sum log s(x) Access/Static Optimality/Working-Set theorems), concurrency & cache cliffs, and 2024-2026 SOTA (RocksDB InlineSkipList, crossbeam-skiplist, Redis zskiplist).',
  prerequisites:
    'Ch 1 (ds-07-linear-basics: linked lists & sentinels), Ch 2 (ds-01-memory-layout: 64 B cache lines & arena allocation), & Ch 5 (ds-09-trees-basics: BST invariants, AVL & Red-Black trees).',
  status: 'ready',
  topics: [skiplistAndTreapFoundationsTopic, splayTreesAndSotaTopic],
};
