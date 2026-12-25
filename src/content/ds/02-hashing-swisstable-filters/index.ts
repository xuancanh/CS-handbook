import type { Module } from '@/types/content';
import { hashingAndSwissTableTopic } from './hashingAndSwissTable';
import { probabilisticFiltersTopic } from './probabilisticFiltersAndSota';

export const dsModule02HashingFilters: Module = {
  id: 'ds-02-hashing-filters',
  number: 2,
  title: 'Hashing, SwissTable & Probabilistic Filters',
  subtitle:
    'Carter–Wegman universal hashing & HashDoS defense with keyed SipHash-2-4, Separate Chaining vs. Robin Hood backward-shift probing, SwissTable H1/H2 16-byte SSE2 control-group SIMD lookup, Bloom optimal k & m/n derivation, Cuckoo partial-key deletion, and static XOR / Ribbon filters for RocksDB SSTables.',
  prerequisites:
    'Chapter 1 (ds-01-memory-layout): 64-byte cache lines, contiguous vs. pointer-chasing memory layouts, and POPCNT/TZCNT bit-parallel operations.',
  status: 'ready',
  topics: [hashingAndSwissTableTopic, probabilisticFiltersTopic],
};
