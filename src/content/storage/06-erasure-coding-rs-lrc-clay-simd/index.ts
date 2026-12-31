import type { Module } from '@/types/content';
import { reedSolomonAndGf256Topic } from './reedSolomonAndGf256';
import { lrcAndRepairOptimalCodesTopic } from './lrcAndRepairOptimalCodes';
import { simdIsalAndProductionTopic } from './simdIsalAndProduction';

export const storageModule06ErasureCoding: Module = {
  id: '06-erasure-coding-rs-lrc-clay-simd',
  number: 6,
  title: 'Erasure Coding — Reed–Solomon, LRC, Repair-Optimal Codes & SIMD GF(2⁸)',
  subtitle:
    'RS(k, m) MDS storage economics vs. 3x replication, Galois Field GF(2⁸) arithmetic modulo 0x11d, Vandermonde vs. Cauchy matrices, Local Reconstruction Codes (LRC), MSR/Hitchhiker/Clay codes, and Intel ISA-L PSHUFB/GFNI SIMD acceleration.',
  prerequisites:
    'Chapter 1 (MTTDL & Failure Domains) and Chapter 5 (RAID Parity & Multi-TiB Rebuild Cliffs).',
  status: 'ready',
  topics: [
    reedSolomonAndGf256Topic,
    lrcAndRepairOptimalCodesTopic,
    simdIsalAndProductionTopic,
  ],
};
