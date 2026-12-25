import type { Module } from '@/types/content';
import { vfsAndLookupTopic } from './vfsAndLookup';
import { pageCacheAndWritebackTopic } from './pageCacheAndWriteback';
import { onDiskAndJournalingTopic } from './onDiskAndJournaling';
import { durabilityAndAccessControlTopic } from './durabilityAndAccessControl';
import { blockLayerAndIoSchedulersTopic } from './blockLayerAndIoSchedulers';

export const module06StorageFilesystems: Module = {
  id: '06-storage-and-filesystems',
  number: 6,
  title: 'Storage, File Systems & Crash Consistency',
  subtitle:
    'End-to-end Linux storage stack, VFS 4-object model, OverlayFS & lockless RCU-walk, unified page cache & errseq_t, ext4/XFS on-disk layouts, interactive JBD2 vs. CoW crash consistency, NVMe FLUSH/FUA durability, VFS/LSM access control, blk-mq / cgroup v2 isolation, and Staff SRE storage observability.',
  prerequisites: 'Chapters 1–5 (OS Foundations, Processes, Scheduling, Virtual Memory, and Concurrency/RCU).',
  status: 'ready',
  topics: [
    vfsAndLookupTopic,
    pageCacheAndWritebackTopic,
    onDiskAndJournalingTopic,
    durabilityAndAccessControlTopic,
    blockLayerAndIoSchedulersTopic,
  ],
};
