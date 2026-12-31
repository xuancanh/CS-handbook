import type { Module } from '@/types/content';
import { mmapInternalsTopic } from './mmapInternals';
import { zeroCopyAndShmTopic } from './zeroCopyAndShm';

export const sysprogModule04MmapZeroCopy: Module = {
  id: '04-mmap-shared-memory-zero-copy',
  number: 4,
  title: 'Memory-Mapped Files (mmap), Shared Memory & Zero-Copy Data Paths',
  subtitle:
    'Collapsing user-kernel copies with mmap, MAP_SHARED vs. MAP_PRIVATE CoW & hugepages, SIGBUS truncation traps, msync/madvise invariants, memfd_create file sealing, sendfile/splice/copy_file_range pipelines, and cache-line-padded SPSC shared-memory rings.',
  prerequisites:
    'Chapter 1 (Virtual Memory, Alignment) and Chapter 3 (File Descriptors, POSIX I/O, Page Cache).',
  status: 'ready',
  topics: [mmapInternalsTopic, zeroCopyAndShmTopic],
};
