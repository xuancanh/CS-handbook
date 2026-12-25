import type { Module } from '@/types/content';
import { walAndDurabilityTopic } from './walAndDurability';
import { ariesAndCloudStorageTopic } from './ariesAndCloudStorage';

export const dbModule06LoggingRecovery: Module = {
  id: '06-logging-crash-recovery',
  number: 6,
  title: 'Write-Ahead Logging, Crash Recovery & ARIES',
  subtitle:
    'Steal/No-Force buffer pool policies, Write-Ahead Logging’s Two Golden Rules, physiological logging, LSN linkage & fuzzy checkpoints, Group Commit, Mohan et al.’s 3-phase ARIES recovery with CLRs & undoNextLSN, torn-page & WAL CRC-32C defenses, NVMe fsync/FUA, PITR & GitLab 2017, CDC/Debezium logical slots, and Aurora & Neon cloud storage.',
  prerequisites:
    'Chapters 1–5 (Fixed-size pages, slotted-page compaction, buffer pool dirty pages & eviction, B+Trees/LSMs, transactions, ACID, 2PL/MVCC).',
  status: 'ready',
  topics: [walAndDurabilityTopic, ariesAndCloudStorageTopic],
};
