import type { Module } from '@/types/content';
import { threadsAndMemoryOrderingTopic } from './threadsAndMemoryOrdering';
import { spinlocksAndIrqSafetyTopic } from './spinlocksAndIrqSafety';
import { sleepingLocksAndFutexesTopic } from './sleepingLocksAndFutexes';
import { seqlocksAndRcuTopic } from './seqlocksAndRcu';

export const module05ThreadsConcurrency: Module = {
  id: '05-threads-and-concurrency',
  number: 5,
  title: 'Threads, Concurrency & Kernel Synchronization',
  subtitle:
    '1:1 vs. M:N threads, MESI coherence, CAS/ABA & x86-TSO vs. ARM64 memory models, execution contexts, MCS & Linux 32-bit qspinlock, interactive Dekker wait-queue lab, Drepper 3-state futex, adaptive OSQ mutex & PI futexes, Seqlocks, and Tree RCU.',
  prerequisites: 'Chapters 1–4 (Processes, CPU Scheduling, and Virtual Memory).',
  status: 'ready',
  topics: [
    threadsAndMemoryOrderingTopic,
    spinlocksAndIrqSafetyTopic,
    sleepingLocksAndFutexesTopic,
    seqlocksAndRcuTopic,
  ],
};
