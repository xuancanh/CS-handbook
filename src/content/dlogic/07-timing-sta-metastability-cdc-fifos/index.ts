import type { Module } from '@/types/content';
import { staAndMetastabilityTopic } from './staAndMetastability';
import { cdcAndAsyncFifoTopic } from './cdcAndAsyncFifo';

export const dlModule07TimingCdc: Module = {
  id: '07-timing-sta-metastability-cdc-fifos',
  number: 7,
  title: 'Static Timing Analysis, Metastability & CDC Async FIFOs',
  subtitle:
    'Setup and hold timing inequalities, clock skew and jitter, multi-cycle/false paths, metastability MTBF physics, 2-FF and toggle pulse synchronizers, Gray-coded async FIFOs, and interactive STA/CDC lab.',
  prerequisites:
    'Chapter 6 (FSMs, Flip-Flops & Clocked State Transitions).',
  status: 'ready',
  topics: [
    staAndMetastabilityTopic,
    cdcAndAsyncFifoTopic,
  ],
};
