import type { Module } from '@/types/content';
import { raidGeometryAndRmwTopic } from './raidGeometryAndRmw';
import { writeHoleAndSolutionsTopic } from './writeHoleAndSolutions';
import { rebuildCliffAndDeclusteredTopic } from './rebuildCliffAndDeclustered';

export const storageModule05RaidDeclustered: Module = {
  id: '05-raid-write-hole-rebuild-declustered',
  number: 5,
  title: 'RAID Architectures, The Write Hole, Rebuild Cliffs & Declustered Parity',
  subtitle:
    'Stripe geometry across RAID 0/1/10/5/6 (XOR P vs. GF(2⁸) Q), the 4-I/O Read-Modify-Write small-write penalty, the crash Write Hole & NVRAM/PPL/RAID-Z CoW fixes, multi-TiB URE rebuild cliffs, and O(N) declustered parity (dRAID).',
  prerequisites:
    'Chapter 1 (Reliability Math, MTTDL, URE & Silent Corruption) and Chapter 2 (HDD Mechanics).',
  status: 'ready',
  topics: [
    raidGeometryAndRmwTopic,
    writeHoleAndSolutionsTopic,
    rebuildCliffAndDeclusteredTopic,
  ],
};
