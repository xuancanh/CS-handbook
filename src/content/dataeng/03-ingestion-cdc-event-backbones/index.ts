import type { Module } from '@/types/content';
import { dataeng03Topic01IngestionCdc } from './apiExtractionAndDualWriteCdc';
import { dataeng03Topic02Backbones } from './eventBackbonesKafkaRedpanda';
import { dataeng03Topic03SkewDlqLab } from './skewDlqsBackpressureAndLab';

export const dataengModule03IngestionCdc: Module = {
  id: '03-ingestion-cdc-event-backbones',
  number: 3,
  title: 'Ingestion, Change Data Capture (CDC) & Event Backbones',
  subtitle:
    'Pull/push extraction & keyset cursor pagination vs. unstable offsets, Dual-Write Problem, Transactional Outbox vs. Debezium WAL logical decoding (pgoutput / MySQL row binlog), Kafka & Redpanda partitioning, KRaft metadata quorum, tiered/diskless object-backed topics, Share Groups, cooperative sticky rebalancing, DLQs, and end-to-end backpressure.',
  prerequisites:
    'Chapter 2 (Avro & Protobuf Wire Formats, Schema Registry Compatibility & Data Contracts).',
  status: 'ready',
  topics: [
    dataeng03Topic01IngestionCdc,
    dataeng03Topic02Backbones,
    dataeng03Topic03SkewDlqLab,
  ],
};
