import type { Subject } from '@/types/content';
import { dataengModule01FoundationsModeling } from './01-foundations-functional-pipelines-modeling';
import { dataengModule02SchemasContracts } from './02-schemas-serialization-data-contracts';
import { dataengModule03IngestionCdc } from './03-ingestion-cdc-event-backbones';
import { dataengModule04BatchCompute } from './04-batch-compute-spark-trino-duckdb';
import { dataengModule05StatefulStreaming } from './05-stateful-streaming-watermarks-duality';
import { dataengModule06WarehousesLakehouses } from './06-warehouses-lakehouses-dbt-sqlmesh';
import { dataengModule07OrchestrationGovernance } from './07-orchestration-lineage-quality-governance';
import { dataengModule08ArrowMultimodalAi } from './08-arrow-multimodal-ai-feature-ops';
import { dataengModule09PetabyteOpsFinops } from './09-petabyte-ops-skew-finops-postmortems';

export const dataEngineeringSubject: Subject = {
  id: 'data-engineering',
  title: 'Data Engineering',
  shortTitle: 'Data Engineering',
  description:
    'Complete 9-chapter Data Engineering course: OLTP/OLAP Physics, Functional Data Engineering & Dimensional/Data Vault/OBT Modeling; Binary Serialization (Avro, Protobuf, Parquet/ORC Dremel, Lance/Vortex), Schema Registry & Data Contracts; Keyset Ingestion, Transactional Outbox, Debezium WAL CDC & Kafka/Redpanda Event Backbones; Distributed Batch Compute (Spark Catalyst/Tungsten/AQE, Celeborn/Uniffle, Trino MPP) & Scale-Up Vectorized Engines (DuckDB/Polars/DataFusion); Stateful Streaming (Event Time, Watermarks, Flink RocksDB/Chandy–Lamport Checkpoints, Stream-Table Duality & RisingWave/Materialize); Cloud Data Warehouses, Open Lakehouses (Iceberg, Delta Lake, DuckLake, CoW vs. MoR) & dbt/SQLMesh/WAP Transformation DAGs; Orchestration (Airflow, Dagster, Temporal), OpenLineage, Statistical Circuit Breakers & GDPR/PII Governance; Zero-Copy Arrow IPC/Flight/ADBC, Ray Data/Daft Multimodal AI Pipelines, Point-in-Time ASOF Feature Joins & Incremental RAG Refresh; and Petabyte Operations (Zipfian Skew Mitigation, Liquid Clustering Compaction, Safe Backfills, Data FinOps & 3 AM Postmortems).',
  status: 'active',
  modules: [
    dataengModule01FoundationsModeling,
    dataengModule02SchemasContracts,
    dataengModule03IngestionCdc,
    dataengModule04BatchCompute,
    dataengModule05StatefulStreaming,
    dataengModule06WarehousesLakehouses,
    dataengModule07OrchestrationGovernance,
    dataengModule08ArrowMultimodalAi,
    dataengModule09PetabyteOpsFinops,
  ],
};
