import type { Module } from '@/types/content';
import { bPlusTreeFundamentalsTopic } from './bPlusTreeFundamentals';
import { hashAndConcurrentIndexesTopic } from './hashAndConcurrentIndexes';

export const dbModule03BtreesHashIndexes: Module = {
  id: '03-btrees-hash-indexes',
  number: 3,
  title: 'B+Trees, Hash Indexes & Latch Crabbing',
  subtitle:
    'In-place read-optimized indexing from first principles: fanout math, worked splits & merges, interactive order-4 B+Tree & B-Link labs, clustered vs. heap layouts (InnoDB vs. PostgreSQL), bulk loading, Extendible/Linear hashing, locks vs. latches, Lehman–Yao B-Link concurrency, ART, Learned Indexes, and GIN/GiST/BRIN & PG 18.',
  prerequisites:
    'Chapters 1–2 (relational tables, primary keys, foreign keys, fixed-size disk pages, RIDs, slotted pages, and buffer pool frames).',
  status: 'ready',
  topics: [bPlusTreeFundamentalsTopic, hashAndConcurrentIndexesTopic],
};
