import type { Subject } from '@/types/content';
import { dbModule01Foundations } from './01-foundations';
import { dbModule11RelationalModelingSql } from './11-relational-modeling-sql-windows-temporal';
import { dbModule02StorageBufferPool } from './02-storage-buffer-pool';
import { dbModule03BtreesHashIndexes } from './03-btrees-hash-indexes';
import { dbModule04LsmColumnar } from './04-lsm-trees-modern-storage';
import { dbModule05TransactionsIsolation } from './05-transactions-isolation';
import { dbModule06LoggingRecovery } from './06-logging-crash-recovery';
import { dbModule07QueryExecution } from './07-query-execution-operators';
import { dbModule08OptimizationProduction } from './08-query-optimization-production';
import { dbModule09DistributedNewSql } from './09-distributed-db-newsql';
import { dbModule10WarehousesLakehouse } from './10-data-warehouses-lakehouse-bigdata';
import { dbModule12SpecializedEngines } from './12-specialized-engines-tsdb-graph-sqlite-redis';

export const databasesStorageEnginesSubject: Subject = {
  id: 'databases-storage-engines',
  title: 'Databases & Storage Engines',
  shortTitle: 'Databases',
  description:
    'Complete 12-chapter Graduate & Staff/Principal databases course: from flat-file failure modes, relational modeling/calculi/4NF-5NF/SQL windows/bitemporal schemas, and slotted pages/buffer pools through B+Trees & B-Link latches, LSM-Trees/Bloom filters/Parquet, 2PL/MVCC/SSI, WAL/ARIES/Aurora, Vectorized/JIT execution, Query Optimization/EXPLAIN, NewSQL (Spanner/CockroachDB/TiDB/FDB/Calvin), Cloud Data Warehouses/Lakehouses (Iceberg/Spark/Flink) & AI Vector Indexes, and Specialized Engines (Time-Series/Gorilla/Chimp, Graph/Neo4j/Kùzu/ISO GQL, Spatial/PostGIS/S2/H3, Embedded SQLite WAL & In-Memory Redis/Valkey).',
  status: 'active',
  modules: [
    { ...dbModule01Foundations, number: 1 },
    { ...dbModule11RelationalModelingSql, number: 2 },
    { ...dbModule02StorageBufferPool, number: 3 },
    { ...dbModule03BtreesHashIndexes, number: 4 },
    { ...dbModule04LsmColumnar, number: 5 },
    { ...dbModule05TransactionsIsolation, number: 6 },
    { ...dbModule06LoggingRecovery, number: 7 },
    { ...dbModule07QueryExecution, number: 8 },
    { ...dbModule08OptimizationProduction, number: 9 },
    { ...dbModule09DistributedNewSql, number: 10 },
    { ...dbModule10WarehousesLakehouse, number: 11 },
    { ...dbModule12SpecializedEngines, number: 12 },
  ],
};
