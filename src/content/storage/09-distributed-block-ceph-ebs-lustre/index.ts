import type { Module } from '@/types/content';
import { networkBlockAndEbsReplicationTopic } from './networkBlockAndEbsReplication';
import { cephCrushAndBlueStoreTopic } from './cephCrushAndBlueStore';
import { hpcClusterFsAndLabTopic } from './hpcClusterFsAndLab';

export const storageModule09DistBlockHpc: Module = {
  id: '09-distributed-block-ceph-ebs-lustre',
  number: 9,
  title: 'Distributed Block & Parallel Cluster Filesystems (Ceph, EBS, Longhorn, Lustre/WekaFS)',
  subtitle:
    'Networked virtual block protocols (iSCSI/NBD/virtio-blk/Nitro SRD), Chain Replication vs. Primary-Backup vs. Raft-sharded block logs (Amazon EBS, Longhorn, Rook), Ceph internals (CRUSH deterministic hierarchical placement, PGs, RADOS peering, BlueStore raw NVMe + RocksDB), and HPC/AI cluster filesystems (Lustre MDS+OST striping, GPFS, WekaFS/VAST NVMe-oF + GPUDirect Storage).',
  prerequisites:
    'Chapters 4–6 (NVMe/NVMe-oF/SPDK, RAID parity & declustered rebuilds, and erasure coding fundamentals).',
  status: 'ready',
  topics: [
    networkBlockAndEbsReplicationTopic,
    cephCrushAndBlueStoreTopic,
    hpcClusterFsAndLabTopic,
  ],
};
