import type { Module } from '@/types/content';
import { localityAndCacheGeometryTopic } from './localityAndCacheGeometry';
import { advancedCacheMicroarchTopic } from './advancedCacheMicroarch';
import { dramAndCacheOptimizationTopic } from './dramAndCacheOptimization';

export const archModule05MemoryHierarchy: Module = {
  id: '05-memory-hierarchy-caches',
  number: 6,
  title: 'Memory Hierarchy, CPU Caches & DRAM',
  subtitle:
    'Locality, AMAT/MPKI & Tag | Index | Offset geometry, 3Cs & SRRIP/DRRIP replacement with an interactive simulator, MSHRs (Kroft 1981), VM/TLB & VIPT L1 indexing, prefetchers & LLC inclusion, DRAM row buffers & HBM3e, Rowhammer security, AoS/SoA, loop tiling, HFT/SwissTable, and perf/NUMA/RDT production debugging.',
  prerequisites:
    'Chapters 1–5 (Data Representation, ISA, Arithmetic Hardware, Pipelining, Out-of-Order Execution & Memory-Level Parallelism).',
  status: 'ready',
  topics: [
    localityAndCacheGeometryTopic,
    advancedCacheMicroarchTopic,
    dramAndCacheOptimizationTopic,
  ],
};
