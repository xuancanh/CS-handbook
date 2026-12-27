import type { Subject } from '@/types/content';
import { concModule01Foundations } from './01-foundations-linearizability';
import { concModule02MemoryModels } from './02-memory-models-data-races';
import { concModule03LocksContention } from './03-locks-contention-composable';
import { concModule09TransactionalMemory } from './09-transactional-memory-stm-htm';
import { concModule04LockFreeSmr } from './04-lock-free-smr';
import { concModule10ConcurrentIndexes } from './10-concurrent-maps-skiplists-olc';
import { concModule05WorkStealing } from './05-work-stealing-runtimes';
import { concModule06AsyncActors } from './06-async-actors-csp-backpressure';
import { concModule08VerificationDst } from './08-verification-sanitizers-dst';

export const concurrencySubject: Subject = {
  id: 'concurrency',
  title: 'Concurrency',
  shortTitle: 'Concurrency',
  description:
    'Complete 9-chapter Graduate & Staff/Principal concurrency course: Linearizability & Herlihy Consensus Hierarchy, SC-DRF / x86-TSO / ARM64 LDAPR memory models, NUMA locks & Flat Combining, Transactional Memory (STM/HTM, Opacity, TL2, TSX/TAA), Lock-Free structures & Hazard Pointers / EBR, Concurrent Hash Tables / SkipLists / Optimistic Lock Coupling (OLC), Concurrent Task Schedulers & Language Runtimes (Chase–Lev deques, Go GMP, Tokio, Java Virtual Threads), CSP / Actors / Rust Pin & io_uring backpressure, and ThreadSanitizer / Loom / TLA+ / Deterministic Simulation Testing. (Data-parallel scan/sort, GPU SIMT/Roofline, and MPI collectives live in the companion Parallel Computing handbook.)',
  status: 'active',
  modules: [
    { ...concModule01Foundations, number: 1 },
    { ...concModule02MemoryModels, number: 2 },
    { ...concModule03LocksContention, number: 3 },
    { ...concModule09TransactionalMemory, number: 4 },
    { ...concModule04LockFreeSmr, number: 5 },
    { ...concModule10ConcurrentIndexes, number: 6 },
    { ...concModule05WorkStealing, number: 7 },
    { ...concModule06AsyncActors, number: 8 },
    { ...concModule08VerificationDst, number: 9 },
  ],
};
