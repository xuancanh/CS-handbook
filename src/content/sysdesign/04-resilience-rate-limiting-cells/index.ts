import type { Module } from '@/types/content';
import { rateLimitingAndOverloadProtectionTopic } from './rateLimitingAndOverloadProtection';
import { cellsShuffleShardingAndResilienceTopic } from './cellsShuffleShardingAndResilience';

export const sysdModule04ResilienceCells: Module = {
  id: 'sysd-04-resilience-cells',
  number: 4,
  title: 'Resilience, Rate Limiting, Load Shedding & Cell-Based Architectures',
  subtitle:
    'Bound traffic bursts with Token/Leaky Buckets and O(1) Sliding Window Counters; build race-free Redis Lua limiters with local fail-open fallbacks; break metastable retry storms using Full Jitter, Retry Budgets, AIMD/CoDel adaptive concurrency, and priority load shedding; and contain poison-pill blast radius via deterministic AWS Shuffle Sharding C(N, K) and Chaos Game Days.',
  prerequisites:
    'sysd-01-capacity, sysd-02-api-schemas, sysd-03-caching-multi-region (Capacity & Tail Latency, API Contracts & Idempotency, Caching & Multi-Region Active-Active).',
  status: 'ready',
  topics: [rateLimitingAndOverloadProtectionTopic, cellsShuffleShardingAndResilienceTopic],
};
