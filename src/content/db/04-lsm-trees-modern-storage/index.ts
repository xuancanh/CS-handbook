import type { Module } from '@/types/content';
import { lsmAndBloomFiltersTopic } from './lsmAndBloomFilters';
import { compactionAndColumnarTopic } from './compactionAndColumnar';

export const dbModule04LsmColumnar: Module = {
  id: '04-lsm-trees-modern-storage',
  number: 4,
  title: 'LSM-Trees, Compaction & Columnar Engines',
  subtitle:
    'Append-only writes, MemTables & immutable SSTables, Merging Iterator range scans & atomic MANIFEST commits, Bloom/Monkey/Ribbon filters, the RUM Conjecture (Size-Tiered, Leveled & Lazy Leveling) + interactive LSM compaction lab, L0 write stalls, tombstone storms, WiscKey KV separation, and columnar analytics (Parquet, ClickHouse MergeTree, DuckDB, Gorilla).',
  prerequisites:
    'Databases Chapters 1–3 (Tables, Disk Pages, Buffer Pool, B+Trees, Random vs. Sequential I/O, Row vs. Column Intuition).',
  status: 'ready',
  topics: [lsmAndBloomFiltersTopic, compactionAndColumnarTopic],
};
