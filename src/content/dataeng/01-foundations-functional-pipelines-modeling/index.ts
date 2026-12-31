import type { Module } from '@/types/content';
import { dataeng01Topic01EtlFunctional } from './etlEltAndFunctionalPipelines';
import { dataeng01Topic02DimensionalScd } from './dimensionalModelingAndScd';
import { dataeng01Topic03VaultObtLab } from './inmonDataVaultObtAndLab';

export const dataengModule01FoundationsModeling: Module = {
  id: '01-foundations-functional-pipelines-modeling',
  number: 1,
  title: 'Data Engineering Foundations, Functional Pipelines & Analytics Modeling',
  subtitle:
    'OLTP vs. OLAP physics, Batch ETL/ELT/Zero-ETL trade-offs, Functional Data Engineering (pure tasks, idempotent partition overwrites, deterministic backfills), Kimball Star/Snowflake & SCD Types 1–6, Inmon vs. Data Vault 2.0 vs. One Big Table (OBT), and schema evolution traps.',
  prerequisites:
    'Basic relational SQL (SELECT, JOIN, GROUP BY) and familiarity with operational databases.',
  status: 'ready',
  topics: [
    dataeng01Topic01EtlFunctional,
    dataeng01Topic02DimensionalScd,
    dataeng01Topic03VaultObtLab,
  ],
};
