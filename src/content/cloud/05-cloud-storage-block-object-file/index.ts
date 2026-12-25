import type { Module } from '@/types/content';
import { blockStorageAndSnapshotsTopic } from './blockStorageAndSnapshots';
import { objectStoragePosixFileAndLabTopic } from './objectStoragePosixFileAndLab';

export const cloudModule05Storage: Module = {
  id: 'cloud-05-storage',
  number: 3,
  title: 'Cloud Storage: Block, Object & Distributed File Systems',
  subtitle:
    'Block Storage (EBS / Persistent Disk network-attached replicated NVMe, IOPS vs. MiB/s throughput, Queue Depth Little’s Law, gp2/gp3 burst token buckets, AZ pinning & Copy-on-Write incremental snapshots), Object Storage (S3 / GCS flat key-prefix partitioning, 11-nines Reed–Solomon erasure coding across AZs, strong read-after-write consistency & conditional writes, Multipart Upload, Glacier lifecycle metadata traps & Lakehouse Parquet/Iceberg scans), Distributed POSIX File Systems (EFS vs. FSx for Lustre MDT/OST & S3 DRA), and interactive CloudStorageTiersLab.',
  prerequisites:
    'cloud-04-foundations (Regions, Availability Zones & compute isolation) and cloud-01-nitro-vpc (AWS Nitro PCIe EBS NVMe offload & VPC overlay dataplanes).',
  status: 'ready',
  topics: [blockStorageAndSnapshotsTopic, objectStoragePosixFileAndLabTopic],
};
