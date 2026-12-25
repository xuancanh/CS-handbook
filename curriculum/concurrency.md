# Concurrency & Parallel Computing — Graduate & Staff/Principal Curriculum Blueprint

> **Subject ID:** `concurrency` (`Area 04 · Systems`)  
> **Design Bar:** Built from first principles for graduate CS students and rusty Staff/Principal engineers. Bridges **formal concurrency semantics** (Linearizability, Herlihy's Consensus Hierarchy, SC-DRF), **hardware/language memory models** (C++11/20, Rust, JVM JMM, x86-TSO vs. ARM64/RISC-V), **lock-based & lock-free synchronization with Safe Memory Reclamation (HP/EBR)**, **modern work-stealing & async runtimes (Go GMP, Tokio, Java Virtual Threads, Seastar/io_uring)**, **data-parallel & GPU warp algorithms**, and **systematic verification / Deterministic Simulation Testing (Loom, ThreadSanitizer, TLA+, MadSim)**. Strict prerequisite closure, small worked interleaving traces, 4-altitude progression (`Concept → Mechanism → Internals → State of the Art`), and 8 bespoke interactive simulators.

---

## Causal Dependency Map

```
Ch 1: Foundations of Concurrency, Parallelism & Formal Correctness (01-foundations-linearizability)
  └─▶ Ch 2: Language Memory Models & Data Races (02-memory-models-data-races)
        ├─▶ Ch 3: Lock-Based Design, Contention & Composable Synchronization (03-locks-contention-composable)
        │     └─▶ Ch 4: Lock-Free Data Structures & Safe Memory Reclamation (04-lock-free-smr)
        ├─▶ Ch 5: Work-Stealing Schedulers & Modern Language Runtimes (05-work-stealing-runtimes)
        │     └─▶ Ch 6: Asynchronous I/O, Actors, CSP & Reactive Backpressure (06-async-actors-csp-backpressure)
        ├─▶ Ch 7: Data-Parallel & GPU Parallel Algorithms (07-data-parallel-gpu-algorithms)
        └─▶ Ch 8: Concurrency Verification, Sanitizers & Testing at Scale (08-verification-sanitizers-dst)
```

---

## Chapter 1: Foundations of Concurrency, Parallelism & Formal Correctness
- **Directory:** `src/content/conc/01-foundations-linearizability`
- **Export:** `concModule01Foundations`
- **Prerequisites:** Basic programming (threads/processes intuition, arrays, queues/stacks) and single-core execution order. Zero formal concurrency theory assumed.
- **Topic 1.1 — Concurrency vs. Parallelism, Races & Mutual Exclusion (`Concept` → `Mechanism`):**
  - Why single-core latency/power walls drove multicore; distinguishing concurrent structure vs. parallel hardware execution; worked 2-thread read-modify-write lost-update interleaving trace (`counter++` breaking into `LD / ADD / ST`).
  - Classical software mutual exclusion from first principles (**Peterson's 2-thread algorithm** and **Lamport's Bakery**), why hardware atomic RMWs (`TAS`, `CAS`, `Fetch-and-Add`, `LL/SC`) replace `O(N)` registers (Burns–Lynch 1993 space lower bound), and why `volatile` in C/C++ is MMIO-only rather than thread synchronization.
- **Topic 1.2 — Correctness Axioms, Consensus Hierarchy & Progress (`Mechanism` → `Internals` → `SOTA`):**
  - Sequential Consistency (Lamport 1979) vs. **Linearizability** (Herlihy & Wing 1990 — real-time precedence + locality/compositionality); interactive small-trace checker (**Interactive Lab: `LinearizabilityHistoryLab`**).
  - **Herlihy's Consensus Hierarchy** (Herlihy 1991: atomic Read/Write = 1, FIFO Queue / TAS / Fetch-and-Add = 2, CAS / LL-SC = ∞) and the Universal Construction; **Progress Guarantees** (`Wait-Free` > `Lock-Free` > `Obstruction-Free` vs. Deadlock/Livelock/Starvation-Free).

## Chapter 2: Language Memory Models (C++11/20, Rust, JMM) & Data Races
- **Directory:** `src/content/conc/02-memory-models-data-races`
- **Export:** `concModule02MemoryModels`
- **Prerequisites:** Chapter 1 (interleavings, Sequential Consistency, Linearizability, CAS/atomic ops).
- **Topic 2.1 — Why Compilers & Store Buffers Break Sequential Consistency (`Concept` → `Mechanism`):**
  - Boehm (PLDI 2005) *"Threads Cannot Be Implemented as a Library"* (register promotion, speculative store hoisting, adjacent bitfield tearing).
  - Store Buffers (x86-TSO `MFENCE`) vs. Out-of-Order Invalidation Queues (ARM64/RISC-V Weak Ordering); classic SB (Store Buffering) and MP (Message Passing) 2-thread litmus tests (**Interactive Lab: `CppMemoryOrderLitmusLab`**).
- **Topic 2.2 — SC-DRF, Acquire-Release, ARM64 `LDAPR` & Production Tooling (`Mechanism` → `Internals` → `SOTA`):**
  - **SC-for-DRF Theorem** (Adve & Hill 1990) & undefined-behavior Data Races in C++20/Rust (`&mut` aliasing invariance); `relaxed`, `consume`, `acquire`, `release`, `acq_rel`, `seq_cst` semantics (`Sequenced-Before`, `Synchronizes-With`, `Happens-Before`, release sequences).
  - Compiling C++/Rust atomics to x86-64 vs. ARMv8 (`LDAR`/`STLR` vs. ARMv8.3 **`LDAPR`** RCpc avoiding store-buffer stalls) vs. RISC-V RVWMO; open **Out-of-Thin-Air (OOTA)** problem; `clang++/rustc -fsanitize=thread` & `objdump` barrier verification.

## Chapter 3: Lock-Based Design, Contention & Composable Synchronization
- **Directory:** `src/content/conc/03-locks-contention-composable`
- **Export:** `concModule03LocksContention`
- **Prerequisites:** Chapters 1–2 (atomics, CAS, acquire/release happens-before, store buffers & cache-line invalidation).
- **Topic 3.1 — Blocking Primitives, Contention Collapse & Granularity (`Concept` → `Mechanism`):**
  - Mutexes vs. Spinlocks vs. RW-locks (writer starvation!), Condition Variables (Mesa spurious wakeup `while (!pred)`), Semaphores & Cyclic Barriers.
  - Gunther's Universal Scalability Law (`α` serialization, `β` coherence retrograde scaling), false sharing (`64 B` cache lines, `alignas(64)` / `CachePadded<T>`), lock convoying, and coarse → sharded/striped → fine-grained hand-over-hand locking (**Interactive Lab: `ContentionThroughputLab`**).
- **Topic 3.2 — Scalable NUMA Locks, Flat Combining & Wait-Free Read Patterns (`Internals` → `SOTA`):**
  - Queueing spinlocks (`MCS`, `CLH`) & **NUMA-aware Cohort / Compact NUMA-Aware (CNA) Locks** in Linux (`qspinlock` + CNA keeping ownership local within one socket before handoff).
  - **Flat Combining** (Hendler et al., SPAA 2010), **Left-Right** double-buffered wait-free reads, reader-writer scaling cliffs, and live contention profiling (`perf c2c`, `perf lock contention -ab`, `pthread` mutex stalls).

## Chapter 4: Lock-Free Data Structures & Safe Memory Reclamation (SMR)
- **Directory:** `src/content/conc/04-lock-free-smr`
- **Export:** `concModule04LockFreeSmr`
- **Prerequisites:** Chapters 1–3 (Linearizability, lock-free progress, `acq_rel` CAS, cache-line bouncing).
- **Topic 4.1 — Fundamental Lock-Free Structures & The ABA Hazard (`Concept` → `Mechanism`):**
  - Treiber Lock-Free Stack, **Michael–Scott Lock-Free Queue** (PODC 1996 — two-step tail-lag helping invariant), **Harris Lock-Free Linked List** (PODC 2001 — LSB pointer mark bit preventing unlink-insert race).
  - **Wait-Free SPSC & Bounded MPMC Ring Buffers** (cached `head`/`tail` reducing RFO traffic); the **ABA Problem** step-by-step corruption trace and why 64-bit tagged pointers / double-wide `CMPXCHG16B` only partially solve it (**Interactive Lab: `AbaAndReclamationLab`**).
- **Topic 4.2 — Safe Memory Reclamation (SMR): HP, EBR, IBR & Bounded Queues (`Internals` → `SOTA`):**
  - Why you cannot `free()` an unlinked node while another thread holds a pointer; comparing **Hazard Pointers** (Michael 2004, C++26 `std::hazard_pointer` — bounded garbage, read-side `seq_cst` store-load fence cost), **Epoch-Based Reclamation (EBR)** (`crossbeam-epoch` — zero read-side fences, unbounded-memory stalled-reader hazard), and **Interval-Based Reclamation / DEBRA+** (hybrid wait-free signaling).
  - **LCRQ / FAAArrayQueue** (`Fetch-and-Add` replacing contended `CAS` loops) + production allocator/reclamation verification (`jemalloc`/`tcmalloc` + `perf stat` `LLC-load-misses`).

## Chapter 5: Work-Stealing Schedulers & Modern Language Runtimes
- **Directory:** `src/content/conc/05-work-stealing-runtimes`
- **Export:** `concModule05WorkStealing`
- **Prerequisites:** Chapters 1–4 (locks, deque concurrency, `acq_rel` memory barriers, OS thread scheduling vs. M:N runtime scheduling).
- **Topic 5.1 — Fork-Join DAGs, Brent's Theorem & Chase–Lev Deques (`Concept` → `Mechanism`):**
  - Computational DAG model: **Work ($T_1$)**, **Span / Critical Path ($T_\infty$)**, **Greedy Scheduler / Brent's Theorem** ($T_P \le T_1/P + T_\infty$), and why OS 1:1 thread pools thrash on microsecond tasks.
  - **Chase–Lev Work-Stealing Deque** (SPAA 2005): owner LIFO `push`/`pop` at bottom (`relaxed`/fast-path) vs. thief FIFO `steal` at top (`CAS` + `SeqCst` empty-check fence); (**Interactive Lab: `WorkStealingDequeLab`**).
- **Topic 5.2 — Production Runtimes: Go GMP, Rust Tokio & Java Virtual Threads (`Internals` → `SOTA`):**
  - **Go GMP Scheduler**: `G` (goroutine ~2 KiB growable stack), `M` (OS thread), `P` (logical processor / local runq + global queue + `netpoller` epoll integration), asynchronous signal-based preemption (Go 1.14+), `sysmon` syscall handoff, and the container **`GOMAXPROCS` CFS throttling cliff** (`uber-go/automaxprocs` & Go 1.25 container awareness).
  - **Rust Tokio** (`multi_thread` work-stealing + LIFO slot optimization) vs. **Java Project Loom Virtual Threads** (stack-chunk heap continuations & `synchronized` carrier-pinning fixed in JDK 24 JEP 491); live tooling (`GODEBUG=schedtrace=1000`, `go tool trace`, `tokio-console`, JFR `jdk.VirtualThreadPinned`).

## Chapter 6: Asynchronous I/O, Actors, CSP & Reactive Backpressure
- **Directory:** `src/content/conc/06-async-actors-csp-backpressure`
- **Export:** `concModule06AsyncActors`
- **Prerequisites:** Chapters 1–5 (event loops, M:N runtimes, channels/queues, non-blocking progress).
- **Topic 6.1 — CSP, Actors, Futures & Stackless State Machines (`Concept` → `Mechanism`):**
  - **Communicating Sequential Processes (CSP)** (Hoare 1978: synchronous/buffered Go channels, `select` multiplexing) vs. **Actor Model** (Hewitt/Erlang OTP isolation, mailbox + supervision trees, "Let It Crash").
  - Why Futures compile down into zero-allocation **stackless state-machine `enum`s** in Rust (`Future::poll`, `Waker`), how **`Pin<P>` / `!Unpin`** protects self-referential coroutine frames across `.await` yield points, and **Cancellation Safety** bugs (`tokio::select!` dropping partially drained futures!) (**Interactive Lab: `AsyncStateMachineLab`**).
- **Topic 6.2 — Structured Concurrency, Backpressure & Thread-per-Core Engines (`Internals` → `SOTA`):**
  - **Structured Concurrency** (nurseries / `JoinSet` / Java `StructuredTaskScope` — eliminating leaked detached tasks & orphaned errors); Little's Law & bounded channel **Backpressure** (`try_send` drop/shed vs. async wait vs. deadlock cycles).
  - **Blocking-on-Executor Starvation** (`spawn_blocking` / Rayon offloads), **Thread-per-Core Shared-Nothing** architectures (**Seastar / ScyllaDB / Redpanda / Glommio** — pinning 1 shard/core + `io_uring` + SPSC inter-core message queues to eliminate cross-core cache bouncing and locks).

## Chapter 7: Data-Parallel & GPU Parallel Algorithms
- **Directory:** `src/content/conc/07-data-parallel-gpu-algorithms`
- **Export:** `concModule07DataParallelGpu`
- **Prerequisites:** Chapters 1–5 (Work/Span $T_1, T_\infty$, hardware memory hierarchy, cache lines & synchronization barriers).
- **Topic 7.1 — Parallel Prefix Sum (Scan), Reduction & Compaction (`Concept` → `Mechanism`):**
  - Why naive loop-carried data dependencies stall vector/GPU lanes; **Hillis–Steele** ($O(N \log N)$ work, $O(\log N)$ span) vs. **Blelloch Work-Efficient Parallel Scan** ($O(N)$ work up-sweep + down-sweep, $O(\log N)$ span); stream compaction / filter & parallel radix sort via prefix scans.
  - **Cache-Aware Parallel Merge** & **SIMD / CPU Rayon** (`par_iter` adaptive work-stealing splitting threshold so recursion overhead < work).
- **Topic 7.2 — GPU SIMT Synchronization, Warp Primitives & Persistent Kernels (`Internals` → `SOTA`):**
  - SIMT lockstep execution (**Independent Thread Scheduling** post-Volta — why warp deadlock happens if branches diverge across `__syncwarp()`!), 32-bank shared-memory bank conflicts (`stride = 32` stalling, XOR/padding fix `idx + (idx >> 5)`), (**Interactive Lab: `BlellochScanWarpLab`**).
  - **Warp Shuffle Reductions** (`__shfl_down_sync` keeping reductions in registers), **Block-to-Grid CUB / Thrust** decoupled look-back single-pass scan (Merrill & Grimshaw 2016), **Cooperative Groups**, Persistent Worker-Queue kernels, and profiling bank conflicts / warp stalls via `ncu`.

## Chapter 8: Concurrency Verification, Sanitizers & Testing at Scale
- **Directory:** `src/content/conc/08-verification-sanitizers-dst`
- **Export:** `concModule08VerificationDst`
- **Prerequisites:** Chapters 1–7 (Linearizability, Happens-Before memory orders, lock-free ABA, async/runtime bugs).
- **Topic 8.1 — Dynamic Race Detection, Static Deadlocks & Historic Failures (`Concept` → `Mechanism`):**
  - Iconic concurrency disasters: **Therac-25 (1985)** (UI editing race + 8-bit overflow safety collapse), **Knight Capital (2012)** (concurrency/flag reuse + dead-code deployment), **Linux RCU/futex subtle memory-ordering CVEs**.
  - **Vector Clocks & FastTrack (Flanagan & Freund, PLDI 2009)** — optimizing `O(T)` ThreadSanitizer epoch checks vs. happens-before false negatives (unobserved schedules!); static lock-graph cycle detectors (Linux `lockdep`).
- **Topic 8.2 — Systematic Model Checking, TLA+ & Deterministic Simulation Testing (`Internals` → `SOTA`):**
  - **Dynamic Partial Order Reduction (DPOR)** & Stateless Model Checking: **Rust `loom`** & **`shuttle`** exhaustively exploring every valid `C++11/Rust` atomic permutation in unit tests (**Interactive Lab: `ConcurrencyModelCheckLab`**).
  - **Formal Temporal Specs (`TLA+` / PlusCal)** catching multi-step ABA / Lost-Wakeup / Spurious-Signal invariants before code; **Deterministic Simulation Testing (DST)** (`Turmoil` / `MadSim` / Antithesis/FoundationDB virtualizing clocks, RNG, and task scheduling for reproducible 1000× chaos runs); `-fsanitize=thread`, `go test -race`, and `MIRI` (`Tree Borrows` + UB checks).
