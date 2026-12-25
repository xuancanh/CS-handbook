import type { Module } from '@/types/content';
import { queuesLogsAndBackpressureTopic } from './queuesLogsAndBackpressure';
import { sagasAndDurableExecutionTopic } from './sagasAndDurableExecution';

export const sysdModule06AsyncMessaging: Module = {
  id: 'sysd-06-async-messaging',
  number: 5,
  title: 'Asynchronous Messaging, Event Logs, Backpressure & Sagas',
  subtitle:
    'Break synchronous RPC latency and availability coupling with durable asynchronous buffers; contrast Point-to-Point Queues (SQS/RabbitMQ visibility timeouts, competing consumers, FIFO MessageGroupId) against Partitioned Append-Only Logs (Kafka/Pulsar offsets, P-bounded parallelism, Cooperative Sticky / KIP-848 rebalances, log compaction, and replay); isolate poison pills with Dead Letter Queues (DLQs) and consumer lag SLAs; and replace blocking Two-Phase Commit (2PC) with Orchestrated Sagas and Temporal Durable Execution.',
  prerequisites:
    'sysd-05-foundations-storage, sysd-01-capacity, sysd-02-api-schemas (Storage Engine Selection, Capacity Planning & Tail Latency, API Contracts, Transactional Outbox & Idempotency).',
  status: 'ready',
  topics: [queuesLogsAndBackpressureTopic, sagasAndDurableExecutionTopic],
};
