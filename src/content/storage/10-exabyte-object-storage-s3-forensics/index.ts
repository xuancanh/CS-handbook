import type { Module } from '@/types/content';
import { objectSemanticsAndS3ShardingTopic } from './objectSemanticsAndS3Sharding';
import { storageTiersAndAiCheckpointsTopic } from './storageTiersAndAiCheckpoints';
import { tailRecoveryPostmortemsAndLabTopic } from './tailRecoveryPostmortemsAndLab';

export const storageModule10ObjectS3Forensics: Module = {
  id: '10-exabyte-object-storage-s3-forensics',
  number: 10,
  title: 'Exabyte Cloud Object Storage (S3), Metadata Sharding & Tail-Recovery Forensics',
  subtitle:
    'Flat bucket/key immutable object semantics vs. POSIX locks, lexicographic prefix hotspotting vs. dynamic auto-splitting shard trees & Witness Quorums, Amazon S3 2020+ Strong Read-After-Write Consistency, Express One Zone NVMe vs. Intelligent-Tiering vs. Glacier Deep Archive economics, 100+ GiB/s AI checkpoint bursts, and real storage postmortems (silent firmware corruption, correlated SSD wear-out cliffs, and cascading EC rebuild storms).',
  prerequisites:
    'Chapters 1, 6 & 9 (Reliability/URE/T10-PI, Reed–Solomon & LRC erasure coding, and distributed block/cluster storage).',
  status: 'ready',
  topics: [
    objectSemanticsAndS3ShardingTopic,
    storageTiersAndAiCheckpointsTopic,
    tailRecoveryPostmortemsAndLabTopic,
  ],
};
