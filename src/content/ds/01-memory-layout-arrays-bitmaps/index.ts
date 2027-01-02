import type { Module } from '@/types/content';
import { contiguousLayoutAndArraysTopic } from './contiguousLayoutAndArrays';
import { ringsIntrusiveAndBitmapsTopic } from './ringsIntrusiveAndBitmaps';

export const dsModule01MemoryLayout: Module = {
  id: 'ds-01-memory-layout',
  number: 2,
  title: 'Memory Layout, Arrays, Ring Buffers & Bitmaps',
  subtitle:
    'Hardware-sympathetic foundations: 64-byte cache lines, spatial/temporal locality, AoS vs. SoA vs. AoSoA SIMD layouts, SBO/SSO inline storage, 2× vs. golden-ratio φ growth amortization, power-of-two SPSC ring buffers with alignas(64), intrusive container_of vs. chunked arenas, Roaring Bitmaps, POPCNT/TZCNT bit-parallelism, and perf stat L1D/LLC diagnostics.',
  prerequisites:
    'Recaps Chapter 1 (ds-07-linear-basics) inline: arrays store items side-by-side in memory while linked lists connect scattered nodes via pointers. No external lookup needed—this chapter opens with a plain-English 64-byte cache-line primer.',
  status: 'ready',
  topics: [contiguousLayoutAndArraysTopic, ringsIntrusiveAndBitmapsTopic],
};
