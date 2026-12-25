import type { Module } from '@/types/content';
import { cacheCoherenceMesiTopic } from './cacheCoherenceMesi';
import { directoriesAndNumaTopic } from './directoriesAndNuma';
import { memoryConsistencyModelsTopic } from './memoryConsistencyModels';

export const archModule06CoherenceConsistency: Module = {
  id: '06-coherence-consistency',
  number: 6,
  title: 'Multicore Coherence & Memory Consistency Models',
  subtitle:
    'MSI → MESI → MOESI/MESIF coherence protocols, interactive 3-core MESI & false-sharing simulator, directory-based Home Agents, Ring/2D-Mesh NoCs & NUMA latency cliffs, and SC vs. x86-TSO vs. ARM64/RISC-V weak ordering.',
  prerequisites:
    'Chapters 1–5 (ISA, Out-of-Order ROB & Load/Store Queues, Memory Hierarchy & 64-byte Write-Back Caches).',
  status: 'ready',
  topics: [
    cacheCoherenceMesiTopic,
    directoriesAndNumaTopic,
    memoryConsistencyModelsTopic,
  ],
};
