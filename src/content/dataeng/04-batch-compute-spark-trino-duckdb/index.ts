import type { Module } from '@/types/content';
import { batchFoundationsAndShuffleTopic } from './batchFoundationsAndShuffle';
import { sparkCatalystTungstenAqeTopic } from './sparkCatalystTungstenAqe';
import { trinoMppAndVectorizedScaleupTopic } from './trinoMppAndVectorizedScaleup';

export const dataengModule04BatchCompute: Module = {
  id: '04-batch-compute-spark-trino-duckdb',
  number: 4,
  title: 'Distributed Batch Compute & Scale-Up Vectorized Engines',
  subtitle:
    'MapReduce disk-barrier shuffle bottlenecks, Spark Catalyst CBO & Tungsten off-heap UnsafeRow/whole-stage codegen, Adaptive Query Execution (AQE), disaggregated Celeborn/Uniffle shuffle, Trino MPP pipelining vs. OOM cliffs, and the 2024–2026 DuckDB/Polars/DataFusion scale-up revolution.',
  prerequisites:
    'Chapter 2 (Columnar Storage, Parquet/ORC, Data Serialization) & Chapter 3 (Distributed Event Logs & Partitioning).',
  status: 'ready',
  topics: [
    batchFoundationsAndShuffleTopic,
    sparkCatalystTungstenAqeTopic,
    trinoMppAndVectorizedScaleupTopic,
  ],
};
