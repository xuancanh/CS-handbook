import type { Module } from '@/types/content';
import { blockingLocksAndContentionPhysicsTopic } from './blockingLocksAndContentionPhysics';
import { numaLocksCombiningAndWaitFreeReadsTopic } from './numaLocksCombiningAndWaitFreeReads';

export const concModule03LocksContention: Module = {
  id: '03-locks-contention-composable',
  number: 3,
  title: 'Lock-Based Design, Contention & Composable Synchronization',
  subtitle:
    'From futexes, Mesa condition variables, and non-composable AB–BA deadlocks to MESI RFO physics, Gunther’s Universal Scalability Law, MCS/CNA NUMA locks, Flat Combining, Left–Right wait-free reads, and perf c2c profiling.',
  prerequisites:
    'Chapters 1–2 (Critical Section, atomic CAS/Fetch-and-Add, Sequential Consistency vs. Linearizability, store buffers, cache-line invalidation, and acquire/release happens-before).',
  status: 'ready',
  topics: [
    blockingLocksAndContentionPhysicsTopic,
    numaLocksCombiningAndWaitFreeReadsTopic,
  ],
};
