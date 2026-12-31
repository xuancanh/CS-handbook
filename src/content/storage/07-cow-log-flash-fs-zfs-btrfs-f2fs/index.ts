import type { Module } from '@/types/content';
import { cowAndOpenZfsTopic } from './cowAndOpenZfs';
import { btrfsBcachefsAndSnapshotsTopic } from './btrfsBcachefsAndSnapshots';
import { f2fsAndLabTopic } from './f2fsAndLab';

export const storageModule07CowFlashFs: Module = {
  id: '07-cow-log-flash-fs-zfs-btrfs-f2fs',
  number: 7,
  title: 'Copy-on-Write, Log-Structured & Flash-Friendly Filesystems (ZFS, Btrfs, bcachefs, F2FS)',
  subtitle:
    'In-place overwrite hazards vs. shadow-paged CoW, OpenZFS blkptr_t Merkle trees, uberblock ring, TXGs, ARC, ZIL/SLOG & special vdevs, Btrfs subvolumes/balance/RAID56 write-hole, bcachefs NVMe/HDD tiering, zero-copy snapshots & zfs send/recv, and F2FS NAT + 6-log flash separation.',
  prerequisites:
    'Chapters 1–6 (Reliability & silent corruption, NAND/FTL garbage collection, NVMe/ZNS, and RAID write-hole geometry).',
  status: 'ready',
  topics: [
    cowAndOpenZfsTopic,
    btrfsBcachefsAndSnapshotsTopic,
    f2fsAndLabTopic,
  ],
};
