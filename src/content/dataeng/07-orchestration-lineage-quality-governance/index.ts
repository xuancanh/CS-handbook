import type { Module } from '@/types/content';
import { orchestrationParadigmsTopic } from './orchestrationParadigms';
import { lineageAndQualityCircuitsTopic } from './lineageAndQualityCircuits';
import { privacyGovernanceGdprTopic } from './privacyGovernanceGdpr';

export const dataengModule07OrchestrationGovernance: Module = {
  id: '07-orchestration-lineage-quality-governance',
  number: 7,
  title: 'Orchestration, Metadata Lineage, Data Quality & Governance',
  subtitle:
    'Crontab fragility vs. DAG orchestrators, task-centric Airflow (.expand()/Datasets) vs. asset-centric Dagster (@asset/partitions) vs. Temporal durable execution, OpenLineage column-level blast radius, statistical circuit breakers & WAP quarantine branches, GDPR Right-to-be-Forgotten Deletion Vectors vs. CoW + snapshot vacuum, and keyed PII tokenization.',
  prerequisites:
    'Chapters 1–6 (Functional Data Engineering, Lakehouse CoW/MoR Snapshots, Batch & Streaming Compute).',
  status: 'ready',
  topics: [
    orchestrationParadigmsTopic,
    lineageAndQualityCircuitsTopic,
    privacyGovernanceGdprTopic,
  ],
};
