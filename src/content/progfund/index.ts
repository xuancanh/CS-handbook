import type { Subject } from '@/types/content';
import { pfModule01ValuesControl } from './01-values-primitives-expressions-control';
import { pfModule02UnicodeUtf8 } from './02-strings-unicode-utf8-text';
import { pfModule03StackScopeRecursion } from './03-functions-call-stack-scope-recursion';
import { pfModule04CollectionsMutability } from './04-collections-iteration-mutability-pitfalls';
import { pfModule05MemoryModels } from './05-memory-models-heap-pointers-gc-ownership';
import { pfModule06ModularityErrors } from './06-modularity-contracts-error-handling';
import { pfModule07IoStreamsAsync } from './07-buffered-io-streams-serialization-async';
import { pfModule08DebuggingTriage } from './08-debugging-diagnostics-production-triage';

export const programmingFundamentalsSubject: Subject = {
  id: 'programming-fundamentals',
  title: 'Programming Fundamentals',
  shortTitle: 'Prog Basics',
  description:
    'Complete 8-chapter Programming Fundamentals course: Values, Primitives, Expressions & Control Flow (bits, endianness, two’s-complement overflow vs. UB, IEEE 754 floats, short-circuit logic, half-open intervals & loop invariants), Strings, Unicode, UTF-8 & Text Safety (scalar values, UTF-8 prefix bits, grapheme clusters, NFC/NFKC normalization, context-aware escaping & linear-time regex engines), Functions, Call Stack, Scope & Recursion (pass by value/reference/sharing, activation records, stack overflow guards, lexical scope, closures & loop-capture traps, memoization vs. iteration & TCO), Collections, Iteration & Mutability Pitfalls (contiguous arrays, slice-header aliasing, hash-map Eq/Hash contracts, shallow vs. deep copy, iterator invalidation & mutable hash keys), Memory Models (stack vs. heap lifetimes, pointer aliasing, UAF/double-free faults, manual free vs. tracing GC vs. reference counting vs. RAII/ownership), Modularity, Contracts & Error Handling (opaque module boundaries, Design by Contract invariants, LIFO cleanup via defer/Drop/finally/goto, error codes vs. exceptions vs. algebraic Result/Option), Buffered I/O, Streams, Serialization & Async (user-space buffering, partial reads & framing, safe wire encodings, single-threaded event loops & async/await throughput), and Debugging, Diagnostics & Production Triage (scientific bisection, breakpoints/watchpoints, gdb backtraces, structured JSON logging, ASan/Valgrind/lsof leak & FD triage & blameless postmortems).',
  status: 'active',
  modules: [
    { ...pfModule01ValuesControl, number: 1 },
    { ...pfModule02UnicodeUtf8, number: 2 },
    { ...pfModule03StackScopeRecursion, number: 3 },
    { ...pfModule04CollectionsMutability, number: 4 },
    { ...pfModule05MemoryModels, number: 5 },
    { ...pfModule06ModularityErrors, number: 6 },
    { ...pfModule07IoStreamsAsync, number: 7 },
    { ...pfModule08DebuggingTriage, number: 8 },
  ],
};
