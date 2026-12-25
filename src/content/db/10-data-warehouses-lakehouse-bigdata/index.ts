import type { Module } from '@/types/content';
import { warehousesAndLakehousesTopic } from './warehousesAndLakehouses';
import { bigDataStreamingAndVectorsTopic } from './bigDataStreamingAndVectors';

export const dbModule10WarehousesLakehouse: Module = {
  id: '10-data-warehouses-lakehouse-bigdata',
  number: 10,
  title: 'Modern Data Warehouses, Lakehouses, Big Data & Vector Storage',
  subtitle:
    'Petabyte cloud analytics, real-time streaming, and AI-era vector retrieval: decoupled compute & object storage (Snowflake micro-partitions, BigQuery/Dremel nested shredding & RAM Shuffle-as-a-Service, ClickHouse MergeTree & DuckDB), Open Lakehouse ACID table formats (Apache Iceberg v2/v3, OCC Catalog CAS, CoW vs. MoR deletes, DuckLake, Lance/Vortex, interactive Lakehouse Simulator, Z-Order/Liquid Clustering), distributed compute (MapReduce → Spark Catalyst/Tungsten/AQE/Remote Shuffle → Trino), stateful streaming (Flink watermarks, RocksDB state, Chandy–Lamport Aligned/Unaligned ABS, Differential Dataflow IVM), and billion-scale AI search (HNSW, IVF-PQ/RaBitQ, DiskANN Vamana, CSR vs. Index-Free Adjacency, Lucene BM25 + Filtered Hybrid RRF & interactive Vector Lab).',
  prerequisites:
    'Chapters 1–9 (PAX layout & NVMe I/O from Ch. 2; B+Trees & Bw-Tree CAS from Ch. 3; columnar Parquet/zone maps, LSM-Trees & SkipList MemTables from Ch. 4; MVCC Snapshot Isolation from Ch. 5; Write-Ahead Logging from Ch. 6; vectorized/morsel-driven execution & joins from Ch. 7; cost-based query optimization from Ch. 8; sharding, consistent hashing, FoundationDB, 2PC, & disaggregated cloud storage from Ch. 9).',
  status: 'ready',
  topics: [warehousesAndLakehousesTopic, bigDataStreamingAndVectorsTopic],
};
