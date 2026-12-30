import type { Module } from '@/types/content';
import { multitenantIsolationAndApiGatewaysTopic } from './multitenantIsolationAndApiGateways';
import { usageMeteringBillingAndLabTopic } from './usageMeteringBillingAndLab';

export const sysdModule09MultitenantGatewaysMetering: Module = {
  id: 'sysd-09-multitenant-gateways-metering',
  number: 7,
  title: 'Multi-Tenant SaaS Isolation, API Gateways & Usage Metering / Billing',
  subtitle:
    'Architect hybrid Pool/Bridge/Silo SaaS isolation with PostgreSQL RLS and celebrity tenant shard splitting; build L7 API Gateways (Envoy Gateway / Kubernetes Gateway API) with O(1) cost-weighted Deficit Round Robin (DRR), Hierarchical Token Buckets (HTB), and Two-Phase AI Token-per-Minute (TPM) + Context-Window limiting; and eliminate billing double-charges and stale-quota wallet drains via idempotent Kafka/ClickHouse rollups (Lago/Orb pattern), Bounded Micro-Leases, and Double-Entry Prepaid Credit Ledgers.',
  prerequisites:
    'sysd-05-foundations-storage, sysd-02-api-schemas, sysd-06-async-messaging, sysd-04-resilience-cells (Design Framework & Storage Selection, API Contracts & Idempotency, Async Messaging & Workflows, Rate Limiting & Cell-Based Shuffle Sharding).',
  status: 'ready',
  topics: [multitenantIsolationAndApiGatewaysTopic, usageMeteringBillingAndLabTopic],
};
