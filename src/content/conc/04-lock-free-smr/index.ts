import type { Module } from '@/types/content';
import { lockFreeStructuresAndAbaTopic } from './lockFreeStructuresAndAba';
import { safeMemoryReclamationSotaTopic } from './safeMemoryReclamationSota';

export const concModule04LockFreeSmr: Module = {
  id: '04-lock-free-smr',
  number: 5,
  title: 'Lock-Free Data Structures & Safe Memory Reclamation',
  subtitle:
    'Linearizable lock-free algorithms and Safe Memory Reclamation: Treiber Stack, wait-free SPSC rings with shadow-cached indices, Michael–Scott helping queues, Harris pointer-marked lists, ABA & 128-bit DWCAS limits, Hazard Pointers (C++26), 3-epoch EBR, IBR/DEBRA+, LCRQ/FAA rings, and live perf c2c / loom / jemalloc diagnostics.',
  prerequisites:
    'Chapters 1–4 (Linearizability, lock-free vs. wait-free progress, CAS Consensus Number ∞, acquire/release Happens-Before, store buffers, 64 B cache-line RFO bouncing, and Transactional Memory).',
  status: 'ready',
  topics: [lockFreeStructuresAndAbaTopic, safeMemoryReclamationSotaTopic],
};
