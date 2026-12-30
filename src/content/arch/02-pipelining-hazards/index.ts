import type { Module } from '@/types/content';
import { classicFiveStagePipelineTopic } from './classicFiveStagePipeline';
import { hazardsAndForwardingTopic } from './hazardsAndForwarding';
import { preciseExceptionsTopic } from './preciseExceptions';

export const archModule02Pipelining: Module = {
  id: '02-pipelining-hazards',
  number: 3,
  title: 'Pipelining and Hazards',
  subtitle:
    'The classic 5-stage RISC pipeline (IF/ID/EX/MEM/WB) and latch-overhead speedup limits, Structural/Data/Control hazards with an interactive forwarding simulator and compiler scheduling, and hardware precise-exception semantics motivating the Reorder Buffer.',
  prerequisites: 'Chapters 1 & 2 (CPU Foundations, Arithmetic Datapaths, Single-Cycle Control, Iron Law, RISC vs. CISC).',
  status: 'ready',
  topics: [
    classicFiveStagePipelineTopic,
    hazardsAndForwardingTopic,
    preciseExceptionsTopic,
  ],
};
