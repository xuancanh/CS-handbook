import type { Module } from '@/types/content';
import { tieredJitsAndSpeculativeOptTopic } from './tieredJitsAndSpeculativeOpt';
import { concurrentGcAndBarriersTopic } from './concurrentGcAndBarriers';

export const compModule04JitGc: Module = {
  id: 'comp-04-jit-gc',
  number: 6,
  title: 'Tiered JITs, Speculative Optimization & Concurrent GC',
  subtitle:
    'Switch vs. computed-goto bytecode dispatch, V8 Hidden Classes (Maps/Shapes) and Monomorphic/Polymorphic/Megamorphic Inline Caches, tiered JIT pipelines (Ignition → Sparkplug → Maglev → TurboFan; HotSpot C1/C2), OSR & speculative Deoptimization, Tri-Color SATB & card-table write barriers, and sub-millisecond ZGC/Shenandoah concurrent compaction.',
  prerequisites:
    'Chapters 4 & 5 (comp-02-ssa-opt: SSA IR, GVN/escape analysis; comp-03-backend: instruction selection, register allocation, ABIs) and Concurrency basics.',
  status: 'ready',
  topics: [tieredJitsAndSpeculativeOptTopic, concurrentGcAndBarriersTopic],
};
