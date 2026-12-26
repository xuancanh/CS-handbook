import type { Module } from '@/types/content';
import { cachingAndStampedeDefenseTopic } from './cachingAndStampedeDefense';
import { shardingHotKeysAndMultiRegionTopic } from './shardingHotKeysAndMultiRegion';

export const sysdModule03CachingMultiRegion: Module = {
  id: 'sysd-03-caching-sharding-multi-region',
  number: 4,
  title: 'Caching, Sharding, Hot Partitions & Multi-Region Active-Active',
  subtitle:
    'Look-aside, Read/Write-Through, and Write-Behind topologies; Cache Stampede defense via Singleflight coalescing, TTL jitter, XFetch early recompute, and Facebook Memcache (NSDI 2013) leases, regional pools, and cold-cluster warmup; consistent hashing with virtual nodes, scatter-gather tail traps, and celebrity key#0..N write-sharding + L1 read caches; plus Multi-Region Active-Active conflict resolution (LWW, CRDTs, Spanner pinning), GDPR residency, and safe Anycast failover.',
  prerequisites:
    'sysd-05-foundations-storage, sysd-01-capacity & sysd-02-api-schemas (Storage Selection, Capacity Planning, Tail-Latency Math, API Contracts & Idempotency).',
  status: 'ready',
  topics: [cachingAndStampedeDefenseTopic, shardingHotKeysAndMultiRegionTopic],
};
