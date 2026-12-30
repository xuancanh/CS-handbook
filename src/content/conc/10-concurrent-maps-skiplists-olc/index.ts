import type { Module } from '@/types/content';
import { concurrentHashTablesAndSplitOrderTopic } from './concurrentHashTablesAndSplitOrder';
import { skiplistsOlcAndProductionEnginesTopic } from './skiplistsOlcAndProductionEngines';

export const concModule10ConcurrentIndexes: Module = {
  id: '10-concurrent-maps-skiplists-olc',
  number: 7,
  title: 'Concurrent Hash Tables, SkipLists & Optimistic Ordered Indexes',
  subtitle:
    'From 95/5 read-heavy multicore collapse and Java CHM ForwardingNode cooperative resizing to LongAdder CounterCells, Shalev–Shavit Split-Ordered Lists, Fraser/Herlihy–Shavit Lock-Free SkipLists, Optimistic Lock Coupling (ART-OLC / B+Tree-OLC), Bw-Tree delta-chain pitfalls, 2024–2026 engines, and perf c2c HITM attribution.',
  prerequisites:
    'Chapters 1–6 (Linearizability, Happens-Before, 64 B cache-line RFO bouncing, sharded locks, TL2 version-clocks, Harris mark-bit lists, Hazard Pointers / EBR, and elimination / wait-free / durable linearizability).',
  status: 'ready',
  topics: [
    concurrentHashTablesAndSplitOrderTopic,
    skiplistsOlcAndProductionEnginesTopic,
  ],
};
