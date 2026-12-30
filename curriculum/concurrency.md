# Concurrency — Graduate & Staff/Principal Curriculum Blueprint

> **Subject ID:** `concurrency` (`Area 04 · Systems`)  
> **Design Bar:** Built from first principles for graduate CS students and rusty Staff / Principal engineers. Bridges **formal concurrency semantics** (Linearizability, Herlihy's Consensus Hierarchy, SC-DRF, Opacity, Durable Linearizability), **hardware/language memory models** (C++11/20, Rust, JVM JMM, x86-TSO vs. ARM64/RISC-V), **lock-based, transactional (`STM`/`HTM`), and lock-free synchronization with Safe Memory Reclamation (HP/EBR)**, **Elimination, Multi-Word `K-CAS`, Fast-Path/Slow-Path wait-freedom & NVRAM/`CXL.mem` crash-consistency (`SOFT`, `Recipe`)**, **concurrent hash tables, Split-Ordered Lists, SkipLists & Optimistic Lock Coupling (`ART-OLC`/`B+Tree-OLC`)**, **modern work-stealing & async runtimes (Go GMP, Tokio, Java Virtual Threads, Seastar/io_uring)**, and **systematic verification / Deterministic Simulation Testing (Loom, ThreadSanitizer, TLA+, MadSim)**. *(Note: Data-parallel scan/sort, GPU SIMT/Roofline, and MPI collectives live cleanly in the companion `Parallel Computing` handbook [`curriculum/parallel-computing.md`] with zero duplication.)* Strict prerequisite closure, small worked interleaving traces, 4-altitude progression (`Concept → Mechanism → Internals → State of the Art`), and 10 bespoke interactive simulators.

---

## Causal Dependency Map

```
Ch 1: Foundations of Concurrency, Parallelism & Formal Correctness (01-foundations-linearizability)
  └─▶ Ch 2: Language Memory Models & Data Races (02-memory-models-data-races)
        ├─▶ Ch 3: Lock-Based Design, Contention & Composable Synchronization (03-locks-contention-composable)
        │     ├─▶ Ch 4: Transactional Memory (STM, HTM) & Opacity (09-transactional-memory-stm-htm)
        │     └─▶ Ch 5: Lock-Free Data Structures & Safe Memory Reclamation (04-lock-free-smr)
        │           ├─▶ Ch 6: Elimination, Wait-Free Design & Durable Linearizability (11-elimination-wait-free-durable)
        │           └─▶ Ch 7: Concurrent Hash Tables, SkipLists & Optimistic Ordered Indexes (10-concurrent-maps-skiplists-olc)
        ├─▶ Ch 8: Concurrent Task Schedulers & Language Runtimes (05-work-stealing-runtimes)
        │     └─▶ Ch 9: Asynchronous I/O, Actors, CSP & Reactive Backpressure (06-async-actors-csp-backpressure)
        └─▶ Ch 10: Concurrency Verification, Sanitizers & Testing at Scale (08-verification-sanitizers-dst)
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

## Chapter 4: Transactional Memory (`STM`, `HTM`) & Opacity
- **Directory:** `src/content/conc/09-transactional-memory-stm-htm`
- **Export:** `concModule09TransactionalMemory`
- **Prerequisites:** Chapters 1–3 (Linearizability, Consensus Hierarchy, Happens-Before, store buffers, cache-line RFO bouncing, and `AB–BA` lock composition failures).
- **Topic 4.1 — Transactional Memory, Opacity & STM Version-Clocks (`Concept` → `Mechanism`):**
  - Why fine-grained locks fail to compose (`AB–BA` bank transfer & multi-key invariant races) + optimistic atomicity intuition (redo vs. undo buffering).
  - **Opacity** (Guerraoui & Kapalka, PPoPP 2008 — forbidding inconsistent zombie reads even in transactions that eventually abort) & **Privatization / Publication Safety** proofs; **`TL2`** (`GVC` + striped `vlock` commit-time locking) & **`TinySTM`** (encounter-time locking + timestamp extension) (**Interactive Lab: `TransactionalMemoryLab`**).
- **Topic 4.2 — Hardware TM (`TSX` / `TME`), Aborts, `TAA` & Production Matrix (`Internals` → `SOTA`):**
  - Hardware Transactional Memory (`Intel TSX` `RTM`/`HLE`, `ARM TME` L1d 64 B `R`/`W` tracking & snoop conflict invalidation); capacity/set-associativity/syscall/timer aborts, the fallback global-lock **lemming effect**, and **Hybrid TM (`HyTM` / `NOrec-HyTM`)**.
  - **TSX Asynchronous Abort (`TAA`, `CVE-2019-11135`)** & silicon disabling (`tsx=off`), modern C++ (SG5 TS 19841) & Rust (`stm` crate) status, architectural matrix (Sharded Locks vs. `OLC` vs. `STM` vs. `RCU`), and `perf stat -e tx-start,tx-abort,tx-capacity,tx-conflict` diagnostics.

## Chapter 5: Lock-Free Data Structures & Safe Memory Reclamation (SMR)
- **Directory:** `src/content/conc/04-lock-free-smr`
- **Export:** `concModule04LockFreeSmr`
- **Prerequisites:** Chapters 1–4 (Linearizability, lock-free vs. wait-free progress, CAS Consensus Number ∞, `acq_rel` ordering, cache-line bouncing, and Transactional Memory).
- **Topic 5.1 — Fundamental Lock-Free Structures & The ABA Hazard (`Concept` → `Mechanism`):**
  - Treiber Lock-Free Stack, **Michael–Scott Lock-Free Queue** (PODC 1996 — two-step tail-lag helping invariant), **Harris Lock-Free Linked List** (PODC 2001 — LSB pointer mark bit preventing unlink-insert race).
  - **Wait-Free SPSC & Bounded MPMC Ring Buffers** (cached `head`/`tail` reducing RFO traffic); the **ABA Problem** step-by-step corruption trace and why 64-bit tagged pointers / double-wide `CMPXCHG16B` only partially solve it (**Interactive Lab: `AbaAndReclamationLab`**).
- **Topic 5.2 — Safe Memory Reclamation (SMR): HP, EBR, IBR & Bounded Queues (`Internals` → `SOTA`):**
  - Why you cannot `free()` an unlinked node while another thread holds a pointer; comparing **Hazard Pointers** (Michael 2004, C++26 `std::hazard_pointer` — bounded garbage, read-side `seq_cst` store-load fence cost), **Epoch-Based Reclamation (EBR)** (`crossbeam-epoch` — zero read-side fences, unbounded-memory stalled-reader hazard), and **Interval-Based Reclamation / DEBRA+** (hybrid wait-free signaling).
  - **LCRQ / FAAArrayQueue** (`Fetch-and-Add` replacing contended `CAS` loops) + production allocator/reclamation verification (`jemalloc`/`tcmalloc` + `perf stat` `LLC-load-misses`).

## Chapter 6: Elimination, Wait-Free Design & Durable Linearizability
- **Directory:** `src/content/conc/11-elimination-wait-free-durable`
- **Export:** `concModule11EliminationWaitFreeDurable`
- **Prerequisites:** Chapters 1–5 (Linearizability, Wait-Free vs. Lock-Free progress, CAS Consensus Number ∞, x86-TSO/ARM64 memory orders, 64 B cache-line RFO bouncing, Transactional Memory, Treiber Stack, Harris Lists, and Hazard Pointers / EBR).
- **Topic 6.1 — Elimination Symmetry, Multi-Word CAS & Wait-Free Helping (`Concept` → `Mechanism`):**
  - Single-CAS hotspot contention collapse (`Treiber` top) & Combining Trees vs. **Elimination Symmetry** (`push` + `pop` colliding on a side array `collision[]` without touching `top`).
  - **Elimination Backoff Stack** (Hendler, Shavit, Yerushalmi — SPAA 2004), **Multi-Word `K-CAS` (`MCAS`)** (Harris, Fraser, Pratt — DISC 2002: address-sorted descriptors, `CCAS` & LSB tagging), **Fast-Path/Slow-Path Wait-Free Constructions** (Kogan–Petrank PPoPP 2012, Timnat–Petrank helping invariants), and eliminating global helping-array cache-line thrashing (`alignas(64)` + periodic helping).
- **Topic 6.2 — Crash Consistency, Durable Linearizability & `CXL.mem` SOTA (`Internals` → `SOTA`):**
  - Volatile L1/L2/L3 caches vs. NVRAM / `CXL.mem` persistence domain; **Durable Linearizability** vs. **Buffered Durable Linearizability** (Izraelevitz, Mendes, Scott — DISC 2016); **Link-and-Persist** & **Flush-on-Read** (David et al., PLDI 2018); `clwb`/`sfence` ordering and detectable vs. undetectable torn durable pointers.
  - 2024–2026 SOTA: **`SOFT`** (OOPSLA 2019), **`Recipe`** (SOSP 2019 converting `ART-OLC`/`B+Tree-OLC` to crash-consistent structures), **`CXL.mem`** persistency & Global Persistent Flush (GPF), `perf stat` RFO vs. elimination hit diagnostics, **`PMTest`/`Witcher`** crash verification, and (**Interactive Lab: `EliminationWaitFreeDurableLab`**).

## Chapter 7: Concurrent Hash Tables, SkipLists & Optimistic Ordered Indexes
- **Directory:** `src/content/conc/10-concurrent-maps-skiplists-olc`
- **Export:** `concModule10ConcurrentIndexes`
- **Prerequisites:** Chapters 1–6 (Linearizability, Happens-Before, 64 B cache-line RFO bouncing, sharded locks, TL2 version-clocks, Harris mark-bit lists, Hazard Pointers / EBR, and elimination / wait-free / durable linearizability).
- **Topic 7.1 — Concurrent Hash Tables, Cooperative Resizing & Split-Ordered Lists (`Concept` → `Mechanism`):**
  - Why coarse-locked maps & linked lists collapse under 95/5 read-heavy multicore workloads; lock-striped & cooperative resizing (**Java `ConcurrentHashMap`** `ForwardingNode` `MOVED=-1`), shared `size()` cache-line bouncing (**`LongAdder`** / `@Contended` `CounterCell[]`), and false sharing in bucket arrays.
  - Linearizable lock-free resizing invariants & **Shalev & Shavit (JACM 2006) Split-Ordered Lists** (monotonic reverse-bit order + lazy sentinel initialization + Harris mark bits) vs. lock-free open addressing (Cliff Click / `papaya`).
- **Topic 7.2 — Lock-Free SkipLists, Optimistic Lock Coupling (`OLC`) & 2024–2026 Engines (`Internals` → `SOTA`):**
  - **Lock-Free SkipLists** (Fraser / Herlihy–Shavit bottom-up linking linearized at Level 0, top-down mark deletion), range-scan linearizability traps under SMR, and **Optimistic Lock Coupling (`OLC`)** versioned nodes (`ART-OLC`, `B+Tree-OLC` — 0 read-side RFOs + `OBSOLETE` bit + EBR) (**Interactive Lab: `ConcurrentIndexLab`**).
  - **`Bw-Tree`** delta-chain CAS & pointer-chasing regressions (Wang et al., SIGMOD 2018), 2024–2026 engines (`Dash`, `folly::ConcurrentHashMap`, Rust `scc::HashMap` / `papaya`, `crossbeam-skiplist`, `LeanStore`/`ART-OLC`), resizing tail stalls, and benchmarking 95/5 vs. 50/50 skew with `perf c2c` HITM attribution.

## Chapter 8: Concurrent Task Schedulers & Language Runtimes
- **Directory:** `src/content/conc/05-work-stealing-runtimes`
- **Export:** `concModule05WorkStealing`
- **Prerequisites:** Chapters 1–6 (locks, deque concurrency, `acq_rel` memory barriers, OS thread scheduling vs. M:N runtime scheduling, Safe Memory Reclamation, and Elimination/Wait-Free Helping).
- **Topic 8.1 — Fork-Join DAGs, Brent's Theorem & Chase–Lev Deques (`Concept` → `Mechanism`):**
  - Computational DAG model: **Work ($T_1$)**, **Span / Critical Path ($T_\infty$)**, **Greedy Scheduler / Brent's Theorem** ($T_P \le T_1/P + T_\infty$), and why OS 1:1 thread pools thrash on microsecond tasks.
  - **Chase–Lev Work-Stealing Deque** (SPAA 2005): owner LIFO `push`/`pop` at bottom (`relaxed`/fast-path) vs. thief FIFO `steal` at top (`CAS` + `SeqCst` empty-check fence); (**Interactive Lab: `WorkStealingDequeLab`**).
- **Topic 8.2 — Production Runtimes: Go GMP, Rust Tokio & Java Virtual Threads (`Internals` → `SOTA`):**
  - **Go GMP Scheduler**: `G` (goroutine ~2 KiB growable stack), `M` (OS thread), `P` (logical processor / local runq + global queue + `netpoller` epoll integration), asynchronous signal-based preemption (Go 1.14+), `sysmon` syscall handoff, and the container **`GOMAXPROCS` CFS throttling cliff** (`uber-go/automaxprocs` & Go 1.25 container awareness).
  - **Rust Tokio** (`multi_thread` work-stealing + LIFO slot optimization) vs. **Java Project Loom Virtual Threads** (stack-chunk heap continuations & `synchronized` carrier-pinning fixed in JDK 24 JEP 491); live tooling (`GODEBUG=schedtrace=1000`, `go tool trace`, `tokio-console`, JFR `jdk.VirtualThreadPinned`).

## Chapter 9: Asynchronous I/O, Actors, CSP & Reactive Backpressure
- **Directory:** `src/content/conc/06-async-actors-csp-backpressure`
- **Export:** `concModule06AsyncActors`
- **Prerequisites:** Chapters 1–8 (event loops, M:N runtimes, channels/queues, non-blocking progress).
- **Topic 9.1 — CSP, Actors, Futures & Stackless State Machines (`Concept` → `Mechanism`):**
  - **Communicating Sequential Processes (CSP)** (Hoare 1978: synchronous/buffered Go channels, `select` multiplexing) vs. **Actor Model** (Hewitt/Erlang OTP isolation, mailbox + supervision trees, "Let It Crash").
  - Why Futures compile down into zero-allocation **stackless state-machine `enum`s** in Rust (`Future::poll`, `Waker`), how **`Pin<P>` / `!Unpin`** protects self-referential coroutine frames across `.await` yield points, and **Cancellation Safety** bugs (`tokio::select!` dropping partially drained futures!) (**Interactive Lab: `AsyncStateMachineLab`**).
- **Topic 9.2 — Structured Concurrency, Backpressure & Thread-per-Core Engines (`Internals` → `SOTA`):**
  - **Structured Concurrency** (nurseries / `JoinSet` / Java `StructuredTaskScope` — eliminating leaked detached tasks & orphaned errors); Little's Law & bounded channel **Backpressure** (`try_send` drop/shed vs. async wait vs. deadlock cycles).
  - **Blocking-on-Executor Starvation** (`spawn_blocking` / Rayon offloads), **Thread-per-Core Shared-Nothing** architectures (**Seastar / ScyllaDB / Redpanda / Glommio** — pinning 1 shard/core + `io_uring` + SPSC inter-core message queues to eliminate cross-core cache bouncing and locks).

## Chapter 10: Concurrency Verification, Sanitizers & Testing at Scale
- **Directory:** `src/content/conc/08-verification-sanitizers-dst`
- **Export:** `concModule08VerificationDst`
- **Prerequisites:** Chapters 1–9 (Linearizability, Happens-Before memory orders, AB–BA deadlocks, Transactional Memory Opacity, lock-free ABA & SMR, Elimination/Wait-Free/Durable structures, concurrent indexes, async/runtime bugs).
- **Topic 10.1 — Dynamic Race Detection, Static Deadlocks & Historic Failures (`Concept` → `Mechanism`):**
  - Iconic concurrency disasters: **Therac-25 (1985)** (UI editing race + 8-bit overflow safety collapse), **Knight Capital (2012)** (concurrency/flag reuse + dead-code deployment), **Linux RCU/futex subtle memory-ordering CVEs**.
  - **Vector Clocks & FastTrack (Flanagan & Freund, PLDI 2009)** — optimizing `O(T)` ThreadSanitizer epoch checks vs. happens-before false negatives (unobserved schedules!); static lock-graph cycle detectors (Linux `lockdep`).
- **Topic 10.2 — Systematic Model Checking, TLA+ & Deterministic Simulation Testing (`Internals` → `SOTA`):**
  - **Dynamic Partial Order Reduction (DPOR)** & Stateless Model Checking: **Rust `loom`** & **`shuttle`** exhaustively exploring every valid `C++11/Rust` atomic permutation in unit tests (**Interactive Lab: `ConcurrencyModelCheckLab`**).
  - **Formal Temporal Specs (`TLA+` / PlusCal)** catching multi-step ABA / Lost-Wakeup / Spurious-Signal invariants before code; **Deterministic Simulation Testing (DST)** (`Turmoil` / `MadSim` / Antithesis/FoundationDB virtualizing clocks, RNG, and task scheduling for reproducible 1000× chaos runs); `-fsanitize=thread`, `go test -race`, and `MIRI` (`Tree Borrows` + UB checks).
