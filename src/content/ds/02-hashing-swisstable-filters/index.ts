import type { Module } from '@/types/content';
import { hashingAndSwissTableTopic } from './hashingAndSwissTable';
import { probabilisticFiltersTopic } from './probabilisticFiltersAndSota';

export const dsModule02HashingFilters: Module = {
  id: 'ds-02-hashing-filters',
  number: 4,
  title: 'Hashing, SwissTable & Probabilistic Filters',
  subtitle:
    'Carter–Wegman universal hashing & HashDoS defense with keyed SipHash-2-4, Separate Chaining vs. Robin Hood backward-shift probing, SwissTable H1/H2 16-byte SSE2 control-group SIMD lookup, Bloom optimal k & m/n derivation, Cuckoo partial-key deletion, and static XOR / Ribbon filters for RocksDB SSTables.',
  prerequisites:
    'Chapters 2 & 3 (ds-01-memory-layout, ds-08-hash-basics): 64-byte cache lines, POPCNT/TZCNT bit-parallel operations, and core hashing / open addressing.',
  status: 'ready',
  topics: [hashingAndSwissTableTopic, probabilisticFiltersTopic],
};
