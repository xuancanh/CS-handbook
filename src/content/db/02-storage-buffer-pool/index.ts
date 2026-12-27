import type { Module } from '@/types/content';
import { pagesAndSlottedLayoutsTopic } from './pagesAndSlottedLayouts';
import { bufferPoolManagementTopic } from './bufferPoolManagement';

export const dbModule02StorageBufferPool: Module = {
  id: '02-storage-buffer-pool',
  number: 3,
  title: 'Disk Pages, Slotted Layouts & Buffer Pool Management',
  subtitle:
    'Fixed-size 4–16 KiB pages, heap files, slotted-page compaction & torn-page durability, NSM/DSM/PAX storage layouts, buffer pool frames & Clock/LRU-K scan protection, why mmap breaks DBMSs, O_DIRECT, PG 18 io_uring, NVMe ZNS/FDP/CXL, and LeanStore pointer swizzling.',
  prerequisites:
    'Chapters 1–2 (Tables, rows, columns, keys, relational schemas, OLTP vs. OLAP, RAM vs. disk latency gap).',
  status: 'ready',
  topics: [pagesAndSlottedLayoutsTopic, bufferPoolManagementTopic],
};
