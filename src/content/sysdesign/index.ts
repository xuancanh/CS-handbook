import type { Subject } from '@/types/content';
import { sysdModule05FoundationsStorage } from './05-design-framework-storage-selection';
import { sysdModule01Capacity } from './01-requirements-capacity-back-of-envelope';
import { sysdModule02ApiSchemas } from './02-api-contracts-schemas-idempotency';
import { sysdModule03CachingMultiRegion } from './03-caching-sharding-multi-region';
import { sysdModule06AsyncMessaging } from './06-async-messaging-streams-workflows';
import { sysdModule04ResilienceCells } from './04-resilience-rate-limiting-cells';
import { sysdModule07InternetCases } from './07-case-studies-internet-systems';
import { sysdModule08RealtimeGeoPayments } from './08-case-studies-realtime-geo-payments';

export const systemDesignSubject: Subject = {
  id: 'system-design',
  title: 'System Design',
  shortTitle: 'System Design',
  description:
    'Complete 8-chapter course covering the 7-Step Design Framework & Storage Engine Selection Matrix, Back-of-Envelope Capacity & Little’s Law Tail Math, gRPC/Expand–Contract Schemas & Idempotent Outbox, Caching/Sharding & Multi-Region Active-Active, Async Queues vs. Partitioned Logs & Temporal Sagas, Rate Limiting & Shuffle-Sharded Cells, and 8 End-to-End Staff Case Studies (URL Shortener, Dynamo KV, Cron, News Feed, Chat, Geo Ride-Hailing, Video CDN, Payments Ledger).',
  status: 'active',
  modules: [
    { ...sysdModule05FoundationsStorage, number: 1 },
    { ...sysdModule01Capacity, number: 2 },
    { ...sysdModule02ApiSchemas, number: 3 },
    { ...sysdModule03CachingMultiRegion, number: 4 },
    { ...sysdModule06AsyncMessaging, number: 5 },
    { ...sysdModule04ResilienceCells, number: 6 },
    { ...sysdModule07InternetCases, number: 7 },
    { ...sysdModule08RealtimeGeoPayments, number: 8 },
  ],
};
