import type { Module } from '@/types/content';
import { binaryTreesAndTraversalsTopic } from './binaryTreesAndTraversals';
import { bstAvlAndRedBlackTreesTopic } from './bstAvlAndRedBlackTrees';

export const dsModule09TreesBasics: Module = {
  id: 'ds-09-trees-basics',
  number: 5,
  title: 'Binary Trees, Traversals, BSTs, AVL & Red-Black Trees',
  subtitle:
    'Rooted binary tree invariants (depth, height, full/complete/perfect bounds), recursive & explicit-stack DFS (Pre/In/Post-order) vs. FIFO queue BFS level-order, Binary Search Trees (BST) & Hibbard deletion, sorted-input O(n) skew collapse, AVL balance factors & LL/RR/LR/RL rotations, Red-Black 5 invariants & O(1)-rotation repair, and Linux kernel rb_node internals.',
  prerequisites:
    'Chapter 1 (ds-07-linear-basics): arrays, linked lists, LIFO stacks, FIFO queues, and pointer/recursion fundamentals.',
  status: 'ready',
  topics: [binaryTreesAndTraversalsTopic, bstAvlAndRedBlackTreesTopic],
};
