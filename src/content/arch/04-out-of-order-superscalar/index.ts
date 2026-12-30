import type { Module } from '@/types/content';
import { ilpAndRegisterRenamingTopic } from './ilpAndRegisterRenaming';
import { tomasuloAndRobTopic } from './tomasuloAndRob';
import { lsqAndModernWideCoresTopic } from './lsqAndModernWideCores';

export const archModule04OutOfOrder: Module = {
  id: '04-out-of-order-superscalar',
  number: 5,
  title: 'Out-of-Order Execution & Superscalar Microarchitecture',
  subtitle:
    'Hardware register renaming (RAT + PRF), interactive Tomasulo + Reorder Buffer (ROB) simulation, Load/Store Queues, Store-to-Load Forwarding & 4 KiB aliasing stalls, µop caches, and modern wide cores (Apple M-series, AMD Zen 5, Intel Lion Cove) & Memory-Level Parallelism.',
  prerequisites:
    'Chapters 1–4 (ISA, Arithmetic Hardware, Pipelining, RAW/WAR/WAW Hazards, Precise Exceptions, Branch Prediction & Speculation).',
  status: 'ready',
  topics: [
    ilpAndRegisterRenamingTopic,
    tomasuloAndRobTopic,
    lsqAndModernWideCoresTopic,
  ],
};
