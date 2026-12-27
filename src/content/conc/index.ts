import type { Subject } from '@/types/content';
import { concModule01Foundations } from './01-foundations-linearizability';
import { concModule02MemoryModels } from './02-memory-models-data-races';
import { concModule03LocksContention } from './03-locks-contention-composable';
import { concModule09TransactionalMemory } from './09-transactional-memory-stm-htm';
import { concModule04LockFreeSmr } from './04-lock-free-smr';
import { concModule10ConcurrentIndexes } from './10-concurrent-maps-skiplists-olc';
import { concModule05WorkStealing } from './05-work-stealing-runtimes';
import { concModule06AsyncActors } from './06-async-actors-csp-backpressure';
import { concModule07DataParallelGpu } from './07-data-parallel-gpu-algorithms';
import { concModule08VerificationDst } from './08-verification-sanitizers-dst';

export const concurrencySubject: Subject = {
  id: 'concurrency',
  title: 'Concurrency & Parallel Computing',
  shortTitle: 'Concurrency',
  description:
    'Complete 10-chapter Graduate & Staff/Principal concurrency course: from Linearizability, Herlihy Consensus Hierarchy & Boehm memory-model foundations through SC-DRF / ARM64 LDAPR, NUMA locks & Flat Combining, Transactional Memory (STM/HTM, Opacity, TL2, TSX/TAA), Lock-Free structures & Hazard Pointers / EBR, Concurrent Hash Tables / Split-Ordered Lists / SkipLists / Optimistic Lock Coupling (OLC), Chase–Lev work-stealing (Go GMP, Tokio, Java Virtual Threads), CSP/Actors & Rust Pin/cancellation safety, Blelloch scan & GPU warp shuffles, and ThreadSanitizer / Loom / TLA+ / Deterministic Simulation Testing.',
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
    { ...concModule07DataParallelGpu, number: 9 },
    { ...concModule08VerificationDst, number: 10 },
  ],
};
