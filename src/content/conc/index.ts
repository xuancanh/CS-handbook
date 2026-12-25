import type { Subject } from '@/types/content';
import { concModule01Foundations } from './01-foundations-linearizability';
import { concModule02MemoryModels } from './02-memory-models-data-races';
import { concModule03LocksContention } from './03-locks-contention-composable';
import { concModule04LockFreeSmr } from './04-lock-free-smr';
import { concModule05WorkStealing } from './05-work-stealing-runtimes';
import { concModule06AsyncActors } from './06-async-actors-csp-backpressure';
import { concModule07DataParallelGpu } from './07-data-parallel-gpu-algorithms';
import { concModule08VerificationDst } from './08-verification-sanitizers-dst';

export const concurrencySubject: Subject = {
  id: 'concurrency',
  title: 'Concurrency & Parallel Computing',
  shortTitle: 'Concurrency',
  description:
    'Complete 8-chapter Graduate & Staff/Principal concurrency course: from Linearizability, Herlihy Consensus Hierarchy & Boehm memory-model foundations through SC-DRF / ARM64 LDAPR, NUMA locks & Flat Combining, Lock-Free structures & Hazard Pointers / EBR, Chase–Lev work-stealing (Go GMP, Tokio, Java Virtual Threads), CSP/Actors & Rust Pin/cancellation safety, Blelloch scan & GPU warp shuffles, and ThreadSanitizer / Loom / TLA+ / Deterministic Simulation Testing.',
  status: 'active',
  modules: [
    concModule01Foundations,
    concModule02MemoryModels,
    concModule03LocksContention,
    concModule04LockFreeSmr,
    concModule05WorkStealing,
    concModule06AsyncActors,
    concModule07DataParallelGpu,
    concModule08VerificationDst,
  ],
};
