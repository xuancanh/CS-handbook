import type { Module } from '@/types/content';
import { mmioVolatileAndAtomicityTopic } from './mmioVolatileAndAtomicity';
import { safeHalTypeStateAndTriageTopic } from './safeHalTypeStateAndTriage';

export const embModule02MmioBarriers: Module = {
  id: '02-mmio-volatile-memory-barriers-hal',
  number: 2,
  title: 'MMIO, Volatile, Memory Barriers & Safe HALs',
  subtitle:
    'Address-decoded silicon registers, atomic BSRR writes, the true contract of volatile, DMB/DSB/ISB barriers, and zero-cost Rust type-state HALs.',
  prerequisites: 'Chapter 1 (ARM Cortex-M Execution Model & Memory Map)',
  status: 'ready',
  topics: [mmioVolatileAndAtomicityTopic, safeHalTypeStateAndTriageTopic],
};
