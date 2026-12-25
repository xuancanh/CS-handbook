import type { Module } from '@/types/content';
import { binaryHeapsAndPriorityQueuesTopic } from './binaryHeapsAndPriorityQueues';
import { triesGraphsAndDisjointSetTopic } from './triesGraphsAndDisjointSet';

export const dsModule10HeapsTriesGraphs: Module = {
  id: 'ds-10-heaps-tries-graphs',
  number: 7,
  title: 'Binary Heaps, Prefix Tries, Graphs & Disjoint-Set Union',
  subtitle:
    'Implicit contiguous-array Binary Heaps (2i+1, 2i+2), sift_up & sift_down invariants, Floyd O(n) bottom-up build_heap proof, Heapsort, Top-K & Merge-K Sorted Lists; Prefix Tries & Radix Trie edge compression; Adjacency Matrix vs. Adjacency List vs. Edge List graph representations; and Disjoint-Set Union (Union-Find) rank + path compression with production sizing and interactive POE lab.',
  prerequisites:
    'Chapters 1 & 5 (ds-07-linear-basics, ds-09-trees-basics): contiguous arrays, LIFO stacks, FIFO queues, and rooted binary trees.',
  status: 'ready',
  topics: [binaryHeapsAndPriorityQueuesTopic, triesGraphsAndDisjointSetTopic],
};
