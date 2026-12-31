import type { Subject } from '@/types/content';
import { storageModule01ReliabilityIntegrity } from './01-hierarchy-reliability-mttdl-integrity';
import { storageModule02HddSmrTape } from './02-magnetic-disks-smr-tape-queueing';
import { storageModule03NandFtl } from './03-nand-flash-3d-ssd-ftl';
import { storageModule04NvmeZnsSpdk } from './04-nvme-zns-fdp-nvmeof-spdk';
import { storageModule05RaidDeclustered } from './05-raid-write-hole-rebuild-declustered';
import { storageModule06ErasureCoding } from './06-erasure-coding-rs-lrc-clay-simd';
import { storageModule07CowFlashFs } from './07-cow-log-flash-fs-zfs-btrfs-f2fs';
import { storageModule08DedupCrypto } from './08-dedup-compression-xts-encryption';
import { storageModule09DistBlockHpc } from './09-distributed-block-ceph-ebs-lustre';
import { storageModule10ObjectS3Forensics } from './10-exabyte-object-storage-s3-forensics';

export const storageSystemsSubject: Subject = {
  id: 'storage-systems',
  title: 'Storage Systems',
  shortTitle: 'Storage Systems',
  description:
    'Complete 10-chapter Storage Systems course: Storage Hierarchy, Little’s Law Tail-Latency Knees, Markov MTTDL, URE Cliffs & T10-PI (DIF/DIX) Integrity; Magnetic Disks (ZBR, NCQ/SPTF, CMR vs. DM-SMR/HM-SMR ZBC/ZAC) & LTO Tape Queueing; 3D NAND Charge-Trap Physics, SSD FTL/HMB, Garbage Collection & Write Amplification; NVMe Multi-Queue, ZNS, FDP, NVMe-oF (RoCEv2/TCP) & SPDK Polled Drivers; RAID 0/1/10/5/6 RMW Penalties, Crash Write Holes & O(N) Declustered Parity (dRAID); Erasure Coding (Cauchy Reed–Solomon GF(2⁸), LRC, MSR/Clay & Intel ISA-L SIMD); Copy-on-Write & Flash Filesystems (OpenZFS Merkle blkptr_t/TXG/ARC/ZIL, Btrfs, bcachefs & F2FS); Data Reduction & Security (FastCDC, DDFS Bloom/Container Indexes, LZ4/Zstd & AES-XTS + Envelope KMS); Distributed Block & Parallel Cluster Filesystems (EBS/Longhorn, Ceph CRUSH/RADOS/BlueStore, Lustre, GPFS & WekaFS/GDS); and Exabyte Cloud Object Storage (S3 Strong Consistency, Dynamic Prefix Sharding, AI Checkpointing & Tail-Recovery Forensics).',
  status: 'active',
  modules: [
    { ...storageModule01ReliabilityIntegrity, number: 1 },
    { ...storageModule02HddSmrTape, number: 2 },
    { ...storageModule03NandFtl, number: 3 },
    { ...storageModule04NvmeZnsSpdk, number: 4 },
    { ...storageModule05RaidDeclustered, number: 5 },
    { ...storageModule06ErasureCoding, number: 6 },
    { ...storageModule07CowFlashFs, number: 7 },
    { ...storageModule08DedupCrypto, number: 8 },
    { ...storageModule09DistBlockHpc, number: 9 },
    { ...storageModule10ObjectS3Forensics, number: 10 },
  ],
};
