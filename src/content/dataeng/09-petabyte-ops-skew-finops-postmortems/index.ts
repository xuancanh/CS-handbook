import type { Module } from '@/types/content';
import { skewAndCompactionTopic } from './skewAndCompaction';
import { petabyteBackfillsAndFinopsTopic } from './petabyteBackfillsAndFinops';
import { productionPostmortemsTopic } from './productionPostmortems';

export const dataengModule09PetabyteOpsFinops: Module = {
  id: '09-petabyte-ops-skew-finops-postmortems',
  number: 9,
  title: 'Petabyte Operations, Skew Mitigation, FinOps & Pipeline Postmortems',
  subtitle:
    'Straggler tasks & Zipfian data skew (isolated skew broadcast, deterministic key salting, Spark AQE skew-join splitting), small-file compaction (binpack vs. Z-order vs. Liquid Clustering) & non-sargable partition-pruning cliffs, safe chunked & rate-limited petabyte backfills, cloud Data FinOps unit economics (cross-AZ egress, auto-suspend, retention tiering), and real 3 AM pipeline postmortems.',
  prerequisites:
    'Chapters 4, 6, and 7 (Spark/Trino Execution, Lakehouse CoW/MoR Storage, Orchestration & WAP Quality Gates).',
  status: 'ready',
  topics: [
    skewAndCompactionTopic,
    petabyteBackfillsAndFinopsTopic,
    productionPostmortemsTopic,
  ],
};
