import type { Subject } from '@/types/content';
import { sysdModule01Capacity } from './01-requirements-capacity-back-of-envelope';
import { sysdModule02ApiSchemas } from './02-api-contracts-schemas-idempotency';
import { sysdModule03CachingMultiRegion } from './03-caching-sharding-multi-region';
import { sysdModule04ResilienceCells } from './04-resilience-rate-limiting-cells';

export const systemDesignSubject: Subject = {
  id: 'system-design',
  title: 'System Design',
  shortTitle: 'System Design',
  description:
    'Back-of-the-envelope capacity & Little’s Law tail-latency math, gRPC/Expand–Contract schema evolution & idempotent Outbox workflows, Singleflight/Memcache leases & Multi-Region Active-Active failover, and rate limiting, adaptive load shedding & Shuffle-Sharded cells.',
  status: 'active',
  modules: [
    sysdModule01Capacity,
    sysdModule02ApiSchemas,
    sysdModule03CachingMultiRegion,
    sysdModule04ResilienceCells,
  ],
};
