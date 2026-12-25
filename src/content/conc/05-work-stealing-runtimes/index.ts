import type { Module } from '@/types/content';
import { forkJoinAndChaseLevDequeTopic } from './forkJoinAndChaseLevDeque';
import { productionRuntimesGoTokioLoomTopic } from './productionRuntimesGoTokioLoom';

export const concModule05WorkStealing: Module = {
  id: '05-work-stealing-runtimes',
  number: 5,
  title: 'Work-Stealing Schedulers & Modern Language Runtimes',
  subtitle:
    'From Fork-Join DAG Work/Span bounds, Brent’s Theorem, and the Chase–Lev lock-free deque (PPoPP 2013 weak-memory fences & SMR resizing) to Go GMP (schedtick%61, SIGURG, Go 1.25 cgroup GOMAXPROCS), Rust Tokio lifo_slot/coop, Java Virtual Threads (JDK 24 JEP 491), and live scheduler diagnostics.',
  prerequisites:
    'Chapters 1–4 (Linearizability, lock-free vs. wait-free progress, Store Buffering & SeqCst fences, cache-line RFO contention, and Safe Memory Reclamation).',
  status: 'ready',
  topics: [forkJoinAndChaseLevDequeTopic, productionRuntimesGoTokioLoomTopic],
};
