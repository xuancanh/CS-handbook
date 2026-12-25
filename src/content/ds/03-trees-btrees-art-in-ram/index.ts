import type { Module } from '@/types/content';
import { treesAndCacheConsciousBtreesTopic } from './treesAndCacheConsciousBtrees';
import { adaptiveRadixTreeAndLabTopic } from './adaptiveRadixTreeAndLab';

export const dsModule03TreesArt: Module = {
  id: 'ds-03-trees-art',
  number: 3,
  title: 'Search Trees, Cache-Aware B-Trees & Adaptive Radix Tries',
  subtitle:
    'Pointer-chasing Binary Search Trees (AVL vs. Red-Black), branch misprediction & 64 B cache-line waste, Cache-Conscious In-RAM B-Trees (BTreeMap, CSB+-Trees), branchless Eytzinger search (cmov + prefetch), and Adaptive Radix Trees (ART: Node4, Node16 SSE2 SIMD, Node48, Node256, path compression, lazy expansion & OLC).',
  prerequisites:
    'Ch 1 (ds-01-memory-layout: 64 B cache lines, pointer chasing, TZCNT) & Ch 2 (ds-02-hashing-filters: SwissTable SSE2 _mm_cmpeq_epi8 SIMD probing).',
  status: 'ready',
  topics: [treesAndCacheConsciousBtreesTopic, adaptiveRadixTreeAndLabTopic],
};
