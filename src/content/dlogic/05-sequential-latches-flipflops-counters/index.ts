import type { Module } from '@/types/content';
import { latchesFlipFlopsTopic } from './latchesAndFlipFlops';
import { countersLfsrsTopic } from './countersAndLfsrs';

export const dlModule05SequentialFlipFlops: Module = {
  id: '05-sequential-latches-flipflops-counters',
  number: 5,
  title: 'Sequential Logic: Latches, Flip-Flops & Counters',
  subtitle:
    'Bistable feedback loops, SR and gated D latches, transparency races, master–slave edge-triggered D-FFs, setup/hold/recovery/removal timing, async-assert/sync-deassert reset synchronizers, ripple vs. synchronous counters, and maximal-length Fibonacci/Galois LFSRs.',
  prerequisites:
    'Chapters 1–4 (CMOS transmission gates, hazards/glitches, gate delay models, and prefix trees).',
  status: 'ready',
  topics: [latchesFlipFlopsTopic, countersLfsrsTopic],
};
