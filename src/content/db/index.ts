import type { Subject } from '@/types/content';
import { dbModule01Foundations } from './01-foundations';
import { dbModule02StorageBufferPool } from './02-storage-buffer-pool';
import { dbModule03BtreesHashIndexes } from './03-btrees-hash-indexes';
import { dbModule04LsmColumnar } from './04-lsm-trees-modern-storage';
import { dbModule05TransactionsIsolation } from './05-transactions-isolation';
import { dbModule06LoggingRecovery } from './06-logging-crash-recovery';
import { dbModule07QueryExecution } from './07-query-execution-operators';
import { dbModule08OptimizationProduction } from './08-query-optimization-production';
import { dbModule09DistributedNewSql } from './09-distributed-db-newsql';
import { dbModule10WarehousesLakehouse } from './10-data-warehouses-lakehouse-bigdata';

export const databasesStorageEnginesSubject: Subject = {
  id: 'databases-storage-engines',
  title: 'Databases & Storage Engines',
  shortTitle: 'Databases',
  description:
    'Complete 10-chapter Graduate & Staff/Principal databases course: from flat-file failure modes and slotted pages/buffer pools through B+Trees & B-Link latches, LSM-Trees/Bloom filters/Parquet, 2PL/MVCC/SSI, WAL/ARIES/Aurora, Vectorized/JIT execution, Query Optimization/EXPLAIN, NewSQL (Spanner/CockroachDB/TiDB/FDB/Calvin), and Cloud Data Warehouses, Lakehouses (Iceberg/Spark/Flink) & AI Vector Indexes.',
  status: 'active',
  modules: [
    dbModule01Foundations,
    dbModule02StorageBufferPool,
    dbModule03BtreesHashIndexes,
    dbModule04LsmColumnar,
    dbModule05TransactionsIsolation,
    dbModule06LoggingRecovery,
    dbModule07QueryExecution,
    dbModule08OptimizationProduction,
    dbModule09DistributedNewSql,
    dbModule10WarehousesLakehouse,
  ],
};
