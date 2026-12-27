import type { Module } from '@/types/content';
import { persistentHamtAndRopesTopic } from './persistentHamtAndRopes';
import { prollyTreesAndSotaTopic } from './prollyTreesAndSota';

export const dsModule05PersistentProlly: Module = {
  id: 'ds-05-persistent-prolly',
  number: 10,
  title: 'Persistent Data Structures, HAMTs, Ropes & Prolly Trees',
  subtitle:
    'Immutability & O(log n) Copy-on-Write path copying for MVCC snapshots, Bagwell 32-way Hash Array Mapped Tries (HAMTs) with 5-bit POPCNT bitmap compression (depth <= 7), Ropes & Piece Trees (VS Code / Zed SumTree), and Prolly (Probabilistic B-) Trees using rolling Content-Defined Chunking for history-independent O(diff) Merkle sync in Dolt and Noms.',
  prerequisites:
    'ds-01-memory-layout, ds-02-hashing-filters, ds-03-trees-art (Ch 2, 4, 7: 64 B cache lines, POPCNT, hashing, and cache-conscious trees).',
  status: 'ready',
  topics: [persistentHamtAndRopesTopic, prollyTreesAndSotaTopic],
};
