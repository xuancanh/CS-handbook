import type { Module } from '@/types/content';
import { boundariesContractsAndSchemasTopic } from './boundariesContractsAndSchemas';
import { idempotencyOutboxAndWebhooksTopic } from './idempotencyOutboxAndWebhooks';

export const sysdModule02ApiSchemas: Module = {
  id: 'sysd-02-api-schemas',
  number: 3,
  title: 'Service Boundaries, API Contracts, Schema Evolution & Idempotent Workflows',
  subtitle:
    'Domain boundaries without distributed monoliths; gRPC/Protobuf vs. REST/GraphQL, O(log N) keyset cursor pagination, and money/units/time-timezone invariants; Protobuf field tags, Backward/Forward/Full compatibility, 4-phase Expand–Contract zero-downtime DDL, and dual-write reconciliation with throttled backfills; Stripe-style Idempotency-Key leases, Transactional Outbox + Debezium CDC, and HMAC-hardened webhooks with Dead Letter Queues.',
  prerequisites:
    'sysd-05-foundations-storage & sysd-01-capacity (Design Framework & Storage Selection; Requirements, Capacity Planning & Tail Latency), plus foundational TCP/HTTP and relational database transaction intuition.',
  status: 'ready',
  topics: [boundariesContractsAndSchemasTopic, idempotencyOutboxAndWebhooksTopic],
};
