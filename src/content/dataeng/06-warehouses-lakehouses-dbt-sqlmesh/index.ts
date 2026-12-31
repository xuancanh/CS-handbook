import type { Module } from '@/types/content';
import { cloudDwDecouplingTopic } from './cloudDwDecoupling';
import { openTableFormatsLakehouseTopic } from './openTableFormatsLakehouse';
import { eltDbtSqlmeshWapTopic } from './eltDbtSqlmeshWap';

export const dataengModule06WarehousesLakehouses: Module = {
  id: '06-warehouses-lakehouses-dbt-sqlmesh',
  number: 6,
  title: 'Cloud Data Warehouses, Open Lakehouses & Transformation DAGs',
  subtitle:
    'Storage-compute decoupling (Snowflake micro-partitions & virtual warehouses, BigQuery Dremel/Capacitor), Open Table Formats (Apache Iceberg snapshot trees, Delta Lake, DuckLake, REST catalogs, OCC commit conflicts, CoW vs. MoR delete amplification), dbt vs. SQLMesh virtual environments, incremental MERGE idempotency, and Write-Audit-Publish (WAP) branching.',
  prerequisites:
    'Chapter 1 (Data Modeling), Chapter 2 (Parquet/Columnar Formats), & Chapter 4 (Distributed Batch Compute).',
  status: 'ready',
  topics: [
    cloudDwDecouplingTopic,
    openTableFormatsLakehouseTopic,
    eltDbtSqlmeshWapTopic,
  ],
};
