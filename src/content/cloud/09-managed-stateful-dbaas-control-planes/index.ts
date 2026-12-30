import type { Module } from '@/types/content';
import { managedRdsAuroraOwnershipAndQuorumTopic } from './managedRdsAuroraOwnershipAndQuorum';
import { failoverProxiesDisaggregationAndTriageTopic } from './failoverProxiesDisaggregationAndTriage';

export const cloudModule09ManagedDbaas: Module = {
  id: 'cloud-09-managed-dbaas',
  number: 4,
  title: 'Managed Stateful Platforms & Database-as-a-Service (DBaaS) Control Planes',
  subtitle:
    'Self-managed VMs vs. RDS/Aurora/Cloud SQL/DynamoDB/Spanner operational responsibility split, RPO/RTO Multi-AZ quorum intersection & Little’s Law MaxClients bounds, automated Multi-AZ failover with STONITH/epoch fencing, continuous S3 WAL shipping & PITR hydration, Blue-Green zero-downtime upgrades, RDS Proxy / PgBouncer transaction multiplexing, Aurora Serverless v2 & Neon Safekeeper/Page Server compute-storage disaggregation, stale DNS & split-brain failure modes, 2024–2026 SOTA (S3 WAL, instant CoW branching, Zero-ETL), SQL incident triage, and interactive ManagedDbaasControlPlaneLab.',
  prerequisites:
    'cloud-04-foundations (Ch 1: Regions, AZs & Shared Responsibility), cloud-01-nitro-vpc (Ch 2: Nitro & VPC overlays), and cloud-05-storage (Ch 3: EBS Block Storage & S3 Object Durability).',
  status: 'ready',
  topics: [managedRdsAuroraOwnershipAndQuorumTopic, failoverProxiesDisaggregationAndTriageTopic],
};
