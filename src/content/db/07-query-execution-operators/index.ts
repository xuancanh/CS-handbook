import type { Module } from '@/types/content';
import { algebraAndExecutionModelsTopic } from './algebraAndExecutionModels';
import { joinsSortAndParallelismTopic } from './joinsSortAndParallelism';

export const dbModule07QueryExecution: Module = {
  id: '07-query-execution-operators',
  number: 8,
  title: 'Relational Algebra, Query Execution & Vectorized Engines',
  subtitle:
    'Relational algebra operator trees, streaming pipelines vs. blocking pipeline breakers, Volcano pull iterators vs. SIMD vectorized DataChunks (MonetDB/X100, DuckDB, Velox) & LLVM JIT codegen (HyPer/Umbra), External k-Way Merge Sort, Block Nested Loop / Grace Hash / Sort-Merge Joins, Bloom-filter pushdown, work_mem spills, Morsel-Driven Parallelism, and Worst-Case Optimal Joins.',
  prerequisites:
    'Chapters 1–7 (Tables, SQL windows/joins, pages, buffer pool memory budget B frames, B+Trees, LSM-Trees, Parquet/columnar layouts, MVCC, WAL).',
  status: 'ready',
  topics: [algebraAndExecutionModelsTopic, joinsSortAndParallelismTopic],
};
