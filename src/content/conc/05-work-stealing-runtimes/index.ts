import type { Module } from '@/types/content';
import { forkJoinAndChaseLevDequeTopic } from './forkJoinAndChaseLevDeque';
import { productionRuntimesGoTokioLoomTopic } from './productionRuntimesGoTokioLoom';

export const concModule05WorkStealing: Module = {
  id: '05-work-stealing-runtimes',
  number: 8,
  title: 'Concurrent Task Schedulers & Language Runtimes',
  subtitle:
    'Chase–Lev lock-free work-stealing deques (PPoPP 2013 weak-memory fences & SMR resizing), Go GMP (schedtick%61, SIGURG, Go 1.25 cgroup GOMAXPROCS), Rust Tokio lifo_slot/coop, Java Virtual Threads (JDK 24 JEP 491), and live scheduler diagnostics. (Work–Span/Brent DAG bounds and data-parallel/GPU algorithms live in Parallel Computing Ch 2, 4 & 7.)',
  prerequisites:
    'Chapters 1–6 (Linearizability, lock-free vs. wait-free progress, Store Buffering & SeqCst fences, cache-line RFO contention, Safe Memory Reclamation, and Elimination / Wait-Free Helping).',
  status: 'ready',
  topics: [forkJoinAndChaseLevDequeTopic, productionRuntimesGoTokioLoomTopic],
};
