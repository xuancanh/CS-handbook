import type { Module } from '@/types/content';
import { rateLimitingAndOverloadProtectionTopic } from './rateLimitingAndOverloadProtection';
import { cellsShuffleShardingAndResilienceTopic } from './cellsShuffleShardingAndResilience';

export const sysdModule04ResilienceCells: Module = {
  id: 'sysd-04-resilience-cells',
  number: 6,
  title: 'Resilience, Rate Limiting, Load Shedding & Cell-Based Architectures',
  subtitle:
    'Bound traffic bursts with Token/Leaky Buckets and O(1) Sliding Window Counters; build race-free Redis Lua limiters with local fail-open fallbacks; break metastable retry storms using Full Jitter, Retry Budgets, AIMD/CoDel adaptive concurrency, and priority load shedding; design Static Stability with pre-provisioned AZ headroom; and contain poison-pill blast radius via deterministic AWS Shuffle Sharding C(N, K), FMEA/STAMP hazard analysis, and Chaos Game Days.',
  prerequisites:
    'sysd-05-foundations-storage, sysd-01-capacity, sysd-02-api-schemas, sysd-03-caching-sharding-multi-region, sysd-06-async-messaging (Design Framework & Storage, Capacity & Tail Latency, API Contracts & Idempotency, Caching & Multi-Region Active-Active, Async Messaging & Backpressure).',
  status: 'ready',
  topics: [rateLimitingAndOverloadProtectionTopic, cellsShuffleShardingAndResilienceTopic],
};
