import type { Module } from '@/types/content';
import { hddAnatomyZbrTopic } from './hddAnatomyZbrAndQueueing';
import { cmrSmrZbcTopic } from './cmrVsSmrZonesAndZbc';
import { ltoTapeQueueTopic } from './ltoTapeAndPhysicalQueueingLab';

export const storageModule02HddSmrTape: Module = {
  id: '02-magnetic-disks-smr-tape-queueing',
  number: 2,
  title: 'Magnetic Disks (CMR/SMR), Cold Tape Tiers & Physical Queueing',
  subtitle:
    'Platter/actuator seek and 7200 RPM rotational settle math, Zone Bit Recording (ZBR) 2× outer-vs.-inner bandwidth drop, NCQ/SPTF scheduling & rotational vibration throttling, CMR vs. DM-SMR RMW cliffs vs. HM-SMR (ZBC/ZAC), and LTO linear serpentine tape M/M/c mount queueing.',
  prerequisites:
    'Chapter 1 (IOPS vs. sequential MB/s, Little’s Law queueing knees, and URE/LSE reliability bounds).',
  status: 'ready',
  topics: [
    hddAnatomyZbrTopic,
    cmrSmrZbcTopic,
    ltoTapeQueueTopic,
  ],
};
