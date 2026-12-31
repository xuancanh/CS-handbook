import type { Module } from '@/types/content';
import { hierarchyQueueingTopic } from './storageHierarchyAndQueueing';
import { reliabilityMttdlUreTopic } from './reliabilityMathMttdlAndUre';
import { endToEndIntegrityTopic } from './endToEndIntegrityAndLab';

export const storageModule01ReliabilityIntegrity: Module = {
  id: '01-hierarchy-reliability-mttdl-integrity',
  number: 1,
  title: 'Storage Hierarchy, Reliability Math (MTTDL, URE) & End-to-End Integrity',
  subtitle:
    'IOPS vs. sequential throughput, Little’s Law tail-latency knees across NVMe/SAS/SATA/Optane/LTO, bathtub curve & Backblaze AFR, Markov Chain MTTDL derivations, URE rebuild cliffs, silent data corruption taxonomy, and CRC32C/xxHash64/BLAKE3 + T10-PI (DIF/DIX) end-to-end verification.',
  prerequisites:
    'Basic probability (exponential distributions), binary/hexadecimal sector addressing, and OS I/O system call basics.',
  status: 'ready',
  topics: [
    hierarchyQueueingTopic,
    reliabilityMttdlUreTopic,
    endToEndIntegrityTopic,
  ],
};
