import type { Module } from '@/types/content';
import { tieredJitsAndSpeculativeOptTopic } from './tieredJitsAndSpeculativeOpt';
import { concurrentGcAndBarriersTopic } from './concurrentGcAndBarriers';

export const compModule04JitGc: Module = {
  id: 'comp-04-jit-gc',
  number: 10,
  title: 'Tiered JITs, Speculative Optimization & Concurrent GC',
  subtitle:
    'Switch vs. computed-goto bytecode dispatch, V8 Hidden Classes (Maps/Shapes) and Monomorphic/Polymorphic/Megamorphic Inline Caches, tiered JIT pipelines (Ignition → Sparkplug → Maglev → TurboFan; HotSpot C1/C2), OSR & speculative Deoptimization, Tri-Color SATB & card-table write barriers, and sub-millisecond ZGC/Shenandoah concurrent compaction.',
  prerequisites:
    'Chapters 4, 5, 7 & 8 (comp-02-ssa-opt: SSA IR; comp-08-loop-polyhedral: loop optimizations; comp-03-backend: instruction selection, register allocation, ABIs; comp-10-linking-coro: ELF linking & unwind metadata). Hardware and concurrency primitives used here (BTB, TLB page aliasing, atomic CAS, memory fences, and safepoints) are defined inline.',
  status: 'ready',
  topics: [tieredJitsAndSpeculativeOptTopic, concurrentGcAndBarriersTopic],
};
