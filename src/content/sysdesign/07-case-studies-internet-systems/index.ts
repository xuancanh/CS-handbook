import type { Module } from '@/types/content';
import { urlShortenerAndDynamoKvTopic } from './urlShortenerAndDynamoKv';
import { jobSchedulerAndNewsFeedTopic } from './jobSchedulerAndNewsFeed';

export const sysdModule07InternetCases: Module = {
  id: 'sysd-07-internet-cases',
  number: 7,
  title: 'Flagship Case Studies I: Internet-Scale Data & Feeds',
  subtitle:
    'Worked Staff/Principal end-to-end designs with SQL/storage schemas, QPS/RAM sizing math, sequence flows, and failure modes: URL Shortener & 64-bit Snowflake IDs (vs. RFC 9562 UUIDv7), Distributed Key-Value Store (Dynamo consistent hashing vnodes, sloppy quorum W+R>N, hinted handoff, Merkle anti-entropy), Distributed Job/Cron Scheduler (shard polling, monotonic fencing leases, retry jitter), and Social News Feed (Hybrid Push/Pull fan-out, ID-only Redis ZSETs, MGET hydration, and cursor pagination).',
  prerequisites:
    'sysd-05-foundations-storage, sysd-03-caching-sharding-multi-region, sysd-06-async-messaging (Design Framework & Storage Selection, Caching/Sharding/Multi-Region, Async Messaging & Workflows).',
  status: 'ready',
  topics: [urlShortenerAndDynamoKvTopic, jobSchedulerAndNewsFeedTopic],
};
