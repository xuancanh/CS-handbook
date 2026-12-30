import type { Module } from '@/types/content';
import { tsdbGraphAndSpatialTopic } from './tsdbGraphAndSpatial';
import { embeddedAndInMemoryTopic } from './embeddedAndInMemory';

export const dbModule12SpecializedEngines: Module = {
  id: '12-specialized-engines-tsdb-graph-sqlite-redis',
  number: 12,
  title: 'Specialized Database Engines: Time-Series, Graph, Spatial, Embedded & In-Memory Stores',
  subtitle:
    'Capstone survey of specialized storage engines where general B+Trees and OLAP lakehouses break: TSDB inverted roaring-bitmap indexes + Gorilla/Chimp128 XOR compression & Parquet-backed InfluxDB 3 / VictoriaMetrics; Graph Index-Free Adjacency (Neo4j) vs. columnar CSR (Kùzu) & ISO GQL; Spatial PostGIS GiST Filter-and-Refine, S2 & H3; single-file SQLite WAL/-shm, SQLITE_BUSY, Litestream & libSQL/Turso; and Redis/Valkey epoll loops, Valkey 8.0 I/O threads & BGSAVE Copy-on-Write 2× RAM cliffs + interactive lab.',
  prerequisites:
    'Chapters 1–11 (B+Trees & GiST previews from Ch. 3–4; LSM-Trees & Gorilla preview from Ch. 5; MVCC & WAL durability from Ch. 6–7; vectorized joins & WITH RECURSIVE from Ch. 2 & 8; distributed consensus from Ch. 10; Parquet/Lakehouses & HNSW vector graphs from Ch. 11).',
  status: 'ready',
  topics: [tsdbGraphAndSpatialTopic, embeddedAndInMemoryTopic],
};
