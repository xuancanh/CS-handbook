import type { Module } from '@/types/content';
import { addressTranslationTopic } from './addressTranslation';
import { demandPagingAndCowTopic } from './demandPagingAndCow';
import { physicalAndSlabAllocatorsTopic } from './physicalAndSlabAllocators';
import { pageReplacementAndReclaimTopic } from './pageReplacementAndReclaim';
import { userspaceAllocatorsTopic } from './userspaceAllocators';

export const module04VirtualMemory: Module = {
  id: '04-virtual-memory',
  number: 4,
  title: 'Virtual Memory and Physical Reclaim',
  subtitle:
    'Address spaces & 4-level x86-64 hardware page walks, demand paging & Copy-on-Write, interactive Zoned Buddy Allocator & SLUB/mTHP, MGLRU / PSI / S3-FIFO reclaim, and user-space allocators (ptmalloc2, jemalloc, tcmalloc, mimalloc).',
  prerequisites: 'Chapters 2 & 3 (Processes and CPU Scheduling).',
  status: 'ready',
  topics: [
    addressTranslationTopic,
    demandPagingAndCowTopic,
    physicalAndSlabAllocatorsTopic,
    pageReplacementAndReclaimTopic,
    userspaceAllocatorsTopic,
  ],
};
