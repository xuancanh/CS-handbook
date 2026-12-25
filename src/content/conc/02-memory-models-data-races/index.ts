import type { Module } from '@/types/content';
import { storeBuffersAndCompilerReorderingTopic } from './storeBuffersAndCompilerReordering';
import { scDrfAndHardwareFencesTopic } from './scDrfAndHardwareFences';

export const concModule02MemoryModels: Module = {
  id: '02-memory-models-data-races',
  number: 2,
  title: 'Language Memory Models & Data Races',
  subtitle:
    'Why optimizing compilers and CPU store buffers break Sequential Consistency—and how C++11/20, Rust, and the JVM restore order via SC-DRF, happens-before, hardware fences, and ARMv8.3 LDAPR.',
  prerequisites:
    'Chapter 1 (Sequential Consistency, Linearizability, interleaving traces, atomic RMWs like CAS/Fetch-and-Add, and why C/C++ volatile is not synchronization).',
  status: 'ready',
  topics: [storeBuffersAndCompilerReorderingTopic, scDrfAndHardwareFencesTopic],
};
