import type { Module } from '@/types/content';
import { timeWatermarksAndWindowsTopic } from './timeWatermarksAndWindows';
import { flinkStateAndCheckpointingTopic } from './flinkStateAndCheckpointing';
import { streamingJoinsDualityAndSqlTopic } from './streamingJoinsDualityAndSql';

export const dataengModule05StatefulStreaming: Module = {
  id: '05-stateful-streaming-watermarks-duality',
  number: 5,
  title: 'Stateful Stream Processing, Watermarks & Stream-Table Duality',
  subtitle:
    'Event vs. ingestion vs. processing time, watermark propagation & idle-partition stalls, late-data side outputs, Tumbling/Sliding/Session windows, Apache Flink RocksDB keyed state & Chandy–Lamport aligned/unaligned checkpoint barriers, interval/temporal joins, changelog retraction duality, and 2024–2026 Streaming SQL (RisingWave / Materialize).',
  prerequisites:
    'Chapter 3 (CDC/Outbox/Kafka Partitioning) & Chapter 4 (Batch Compute & LSM/State Concepts).',
  status: 'ready',
  topics: [
    timeWatermarksAndWindowsTopic,
    flinkStateAndCheckpointingTopic,
    streamingJoinsDualityAndSqlTopic,
  ],
};
