import type { Module } from '@/types/content';
import { nvicExceptionsAndSpscRingsTopic } from './nvicExceptionsAndSpscRings';
import { dmaCacheCoherencyAndLabTopic } from './dmaCacheCoherencyAndLab';

export const embModule04NvicDmaCache: Module = {
  id: '04-interrupts-nvic-dma-cache-coherency',
  number: 4,
  title: 'Interrupts, NVIC, DMA & Cache Coherency',
  subtitle:
    'Hardware stacking, tail-chaining, BASEPRI masking, lock-free SPSC rings, ping-pong DMA, scatter-gather descriptors, and 32-byte L1 D-Cache coherency',
  prerequisites:
    'Chapter 1–3 (ARM Cortex-M registers, memory map, stack pointers, MMIO basics)',
  status: 'ready',
  topics: [nvicExceptionsAndSpscRingsTopic, dmaCacheCoherencyAndLabTopic],
};
