import type { Module } from '@/types/content';
import { nandPhysics3dTopic } from './nandPhysicsAnd3dCtf';
import { ssdFtlGcTopic } from './ssdFtlGcAndWriteAmp';
import { ssdSotaLabTopic } from './ssdSotaTriageAndGcLab';

export const storageModule03NandFtl: Module = {
  id: '03-nand-flash-3d-ssd-ftl',
  number: 3,
  title: 'NAND Flash Physics, 3D NAND & SSD Flash Translation Layer (FTL)',
  subtitle:
    'Floating-gate & 3D Charge-Trap Flash (CTF) physics, SLC/MLC/TLC/QLC/PLC 2ᵇ V_th margin decay, asymmetric page program vs. erase-before-write block granularity, P/E wear-out & read/program disturb, FTL L2P DRAM sizing (~1 GiB/TiB) vs. Host Memory Buffer (HMB), greedy/windowed GC, Write Amplification vs. Over-Provisioning, TRIM/DEALLOCATE, and pSLC cache cliffs.',
  prerequisites:
    'Chapter 1 (IOPS/latency queueing, URE/LDPC error basics) and Chapter 2 (out-of-place vs. in-place media constraints).',
  status: 'ready',
  topics: [
    nandPhysics3dTopic,
    ssdFtlGcTopic,
    ssdSotaLabTopic,
  ],
};
