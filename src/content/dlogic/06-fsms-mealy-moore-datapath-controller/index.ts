import type { Module } from '@/types/content';
import { fsmTheoryAndEncodingTopic } from './fsmTheoryAndEncoding';
import { fsmdAndInteractiveLabTopic } from './fsmdAndInteractiveLab';

export const dlModule06FsmDatapath: Module = {
  id: '06-fsms-mealy-moore-datapath-controller',
  number: 6,
  title: 'FSMs, Mealy vs. Moore & Datapath–Controller Partitioning',
  subtitle:
    'Formal FSM 6-tuples, Mealy vs. Moore latency and glitch trade-offs, binary/Gray/one-hot encoding, exact state minimization, HLSM/FSMD datapath-controller partitioning, and interactive Mealy/Moore lab.',
  prerequisites:
    'Chapter 5 (Latches, Flip-Flops, Counters & Sequential Building Blocks).',
  status: 'ready',
  topics: [
    fsmTheoryAndEncodingTopic,
    fsmdAndInteractiveLabTopic,
  ],
};
