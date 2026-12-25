import type { Module } from '@/types/content';
import { cspActorsAndStacklessFuturesTopic } from './cspActorsAndStacklessFutures';
import { structuredConcurrencyAndThreadPerCoreTopic } from './structuredConcurrencyAndThreadPerCore';

export const concModule06AsyncActors: Module = {
  id: '06-async-actors-csp-backpressure',
  number: 6,
  title: 'Asynchronous I/O, Actors, CSP & Reactive Backpressure',
  subtitle:
    'Message-passing concurrency and modern async I/O: Hoare CSP channels vs. Hewitt/Erlang OTP actors and supervision trees, zero-allocation stackless Future state machines, Pin<!Unpin> self-referential safety, tokio::select! cancellation hazards, structured concurrency nurseries, Little’s Law bounded backpressure, executor starvation triage, and Thread-per-Core io_uring engines.',
  prerequisites:
    'Chapters 1–5 (Linearizability, Happens-Before, 64 B cache-line RFO bouncing, wait-free SPSC rings, Work/Span DAGs, Go GMP/netpoller, Tokio work-stealing, and Java Virtual Threads).',
  status: 'ready',
  topics: [
    cspActorsAndStacklessFuturesTopic,
    structuredConcurrencyAndThreadPerCoreTopic,
  ],
};
