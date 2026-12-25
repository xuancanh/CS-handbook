# CS Handbook — Frontier Gaps Audit & 10-Subject Curriculum Expansion Plan

> **Audit Role:** Principal Systems Engineer & Graduate CS Curriculum Architect  
> **Scope:** Full audit of all **10 CS subjects** (5 active/in-flight + 5 upcoming Phase 3 subjects) grounded in the exact repository state (`src/content/*`, `src/content/registry.ts`, and `curriculum/*.md`).  
> **Mandate:** Identify missing **canonical/classic depth**, missing **2024–2026 frontier & AI-era industry developments**, **famous real-world incidents & CVEs**, and **cross-subject boundary ownership** — without duplicating work already shipped or blueprinted (including `db` Ch 9–10 and `arch` Ch 9–10).

---

## 1. Executive Summary & Cross-Subject Gap Matrix

### Current Baseline Assessment
The existing four active subjects (**OS**, **Arch**, **Dist**, **DB**) plus the active **Networks** blueprint already exceed typical university curricula in systems rigor — notably including `io_uring`, EEVDF/`sched_ext`, Maple Tree/MGLRU, user-space allocators (`jemalloc`/`mimalloc`), OverlayFS/Cilium, Arch Ch 9–10 (AI Accelerators, Quantum QEC, Heartbleed/ROP/CET/MTE/CHERI), DB Ch 9–10 (NewSQL, Iceberg, Flink, Vector Indexes), and Net Ch 7–8 (RoCEv2/UEC, QUIC, Post-Quantum TLS, eBPF DDoS).

However, a rigorous Staff/Principal & PhD-qual audit reveals **five systemic gaps** across the handbook:

1. **Non-Linux & Heterogeneous OS Blind Spots:** OS is Linux-centric and CPU-centric — missing **GPU/CXL/heterogeneous OS resource management** (HMM, DRM/KFD, MIG/MPS, CXL memory tiering), **kernel-driver safety & crash blast-radius** (CrowdStrike BSOD, BPF LSM, Wasm/WASI sandboxing), **Windows NT / macOS XNU comparative internals**, and **OS integrity/supply-chain verification** (`dm-verity`, `fs-verity`, IMA, Secure Boot, XZ Utils IFUNC).
2. **Distributed Systems Missing Coordination & Modern Execution Planes:** Dist stops at classic Raft/Paxos/Kafka/S3 — missing **Durable Execution / Workflow Engines** (Temporal/Cadence), **Active-Active Geo-Replication & CRDTs** (Local-First, causal+ convergence), **Byzantine Fault Tolerance (BFT)** (PBFT → HotStuff → Tendermint → DAG-BFT/Mysticeti), **Control Planes & Service Discovery** (Kubernetes reconciler/informer loops, Envoy xDS, Consul/CoreDNS, Chandy–Lamport snapshots), and **Distributed Tracing / OpenTelemetry**.
3. **Database Specialized Engines & Modern Developer-Data Workflows:** Even with Ch 9–10, DB omits **Full-Text Search Engines** (Lucene inverted indexes, BM25, FSTs, Roaring Bitmaps, Hybrid BM25+Vector RRF), **Graph & Time-Series Storage Engines** (Gorilla/XOR compression, Prometheus TSDB, adjacency/CSR vs. index-free adjacency), **Change Data Capture (Debezium/WAL logical decoding) & Outbox internals**, **Embedded In-Process Engines** (SQLite WAL/B-tree, DuckDB out-of-core execution, RocksDB tuning), and **Database Branching / Copy-on-Write DevOps** (Neon/Dolt/PlanetScale Vitess online schema migrations).
4. **Networking Edge, Wireless/Satellite, Real-Time Media & RPC Serialization:** Net omits **BGP EVPN + Segment Routing (SRv6)**, **5G Core/RAN & Starlink LEO Satellite physics** (handover, Doppler, dynamic RTT BBR/QUIC), **Real-Time Media (WebRTC, ICE/STUN/TURN, SRTP/DTLS, SFU vs. MCU, GCC congestion control)**, **CDN & Edge Compute Routing** (Anycast + GeoDNS + V8 Isolates/Wasm edge), and **Wire Protocols & Zero-Copy Serialization** (gRPC over HTTP/2, Protobuf varints vs. FlatBuffers/Cap'n Proto).
5. **Phase 3 Subjects (Subjects 6–10) Have Zero Blueprints Yet:** Without day-one frontier design, Subjects 6–10 risk shipping as textbook-only undergrad courses instead of Staff/Principal handbooks covering **AI-era systems (vLLM, MLA, FP4/FP8, RLHF/Post-Training, Agentic sandboxes)**, **Post-Quantum Crypto & Supply Chain (SLSA/Sigstore/Passkeys)**, **MLIR/Triton/Rust formalisms**, **Lock-free memory reclamation & Async Rust/Go runtimes**, and **Cache-oblivious/probabilistic/vector algorithms**.

### Cross-Subject Gap Matrix (All 10 Subjects)

| # | Subject | Current State (Implemented / Blueprinted) | Top Missing Classic Depth | Top Missing 2024–2026 Frontier | Proposed Expansion | Priority |
|---|---|---|---|---|---|---|
| **1** | **Operating Systems** | 9 Ch active (`os/01`–`09`, incl. `userspaceAllocators` & `containerStorageAndNetworking`) | Cross-OS (NT IOCP/XNU Mach), Signals/POSIX edge cases, OS integrity (`dm-verity`/IMA), formal capability OSs | Heterogeneous OS (GPU/DRM/HMM/CXL tiering), Wasm/WASI & gVisor/Kata sandboxing, BPF LSM & CrowdStrike-class driver isolation, XZ IFUNC | **+1 Ch (Ch 10)** + 3 targeted topic insertions | **P0** |
| **2** | **Computer Architecture** | 8 Ch active + Ch 9–10 blueprinted (`arch/01`–`08` active; `09` AI/Quantum, `10` MemSafety/CET/MTE/CHERI in blueprint) | Formal HW verification (SMT/equivalence/RTL-to-GDSII), DSP/FPGA/ASIC trade-offs, Real-time/WCET/automotive lockstep cores | CXL 3.0/3.1 fabric coherence, UCIe 2.0/CoWoS-L packaging, LPDDR5X/CAMM2/HBM4 thermal & HBF, NPU/Edge AI (Apple ANE/Qualcomm Hexagon) | **+1 Ch (Ch 11)** or expand Ch 8.3 & Ch 9.1 | **P2** |
| **3** | **Distributed Systems** | 8 Ch active (`dist/01`–`08`) | BFT consensus (PBFT/HotStuff), CRDTs & multi-region active-active, Chandy–Lamport snapshots, Control Planes & Reconcilers | Durable Execution (Temporal/Cadence), DAG-BFT (Narwhal/Mysticeti), Service Mesh/xDS & K8s controller internals, OTel distributed tracing | **+2 Ch (Ch 9–10)** | **P0** |
| **4** | **Databases & Storage** | 8 Ch active + Ch 9–10 in-flight (`db/09` NewSQL, `db/10` Lakehouse/Flink/Vector) | Full-text search (Lucene/BM25/Roaring), Graph & Time-Series engines (Gorilla/TSDB), Embedded DBs (SQLite/DuckDB), Online DDL | Hybrid BM25+Vector RRF, CDC/Debezium logical replication, CoW DB Branching (Neon/Dolt), Iceberg v3 / DuckLake / S3 Tables, Zero-ETL | **+1 Ch (Ch 11)** + 2 topic insertions | **P1** |
| **5** | **Computer Networks** | 8 Ch blueprinted (`net/01`–`04` in-flight) | BGP EVPN/MPLS/SRv6, WebRTC/SRTP/ICE/SFU, gRPC/Protobuf vs. Cap'n Proto/FlatBuffers, Multicast/IGMP/PIM | 5G Standalone + Starlink LEO satellite transport physics, CDN Edge Compute (Anycast/Isolates), HTTP/2 Rapid Reset & L7 Bot/QUIC attacks | **+1 Ch (Ch 9)** + 3 topic insertions into Ch 6–8 | **P1** |
| **6** | **Algorithms & Data Structures** | 0 Ch (Planned) | Amortized/potential analysis, Max-Flow/Min-Cut, String (Suffix Arrays/Aho-Corasick), External-Memory/Cache-Oblivious, LP/Approximation | Probabilistic sketches (HLL++, Ribbon/Xor filters), SIMD-accelerated algos, ANN graph search (HNSW/DiskANN theory), Streaming & Differential Privacy | **9-Ch Blueprint** (Section 4.1) | **P1** |
| **7** | **Concurrency & Parallel Computing** | 0 Ch (Planned) | Linearizability/Progress guarantees, C++11/20 memory model, Lock-free queues/maps, Hazard Pointers/EBR, Work-stealing, STM | Async runtimes (Tokio/Go GMP/Java Virtual Threads), Structured Concurrency, GPU parallel primitives (scan/reduce/warp-level), TLA+/Loom verification | **8-Ch Blueprint** (Section 4.2) | **P0** |
| **8** | **Cryptography & Security** | 0 Ch (Planned) | Authenticated Encryption (AES-GCM/ChaCha20), Signatures/PKI/CT, Web/AppSec (XSS/CSRF/SSRF/OAuth2/OIDC), AuthZ (Zanzibar ReBAC) | Post-Quantum (NIST FIPS 203/204/205, PQXDH), Passkeys/WebAuthn, Supply Chain (SLSA/Sigstore/XZ/SolarWinds), ZKPs (zk-SNARKs), LLM/AI Security | **10-Ch Blueprint** (Section 4.3) | **P0** |
| **9** | **Compilers & Programming Languages** | 0 Ch (Planned) | Lexing/Parsing, Hindley–Milner/Subtyping, SSA & Dataflow, Register Allocation (Chaitin/Linear Scan), Tiered JITs, Tracing/Concurrent GC | MLIR multi-level IR, GPU/AI compilers (Triton, XLA, torch.compile/Inductor), Rust Borrow Checker & Polonius/Stacked Borrows, Wasm/WASI compilation | **9-Ch Blueprint** (Section 4.4) | **P1** |
| **10** | **ML & Systems for AI** | 0 Ch (Planned) | Autodiff/Backprop compute graphs, Transformer math & KV-cache memory, Distributed training (DP/TP/PP/CP/ZeRO/FSDP), Quantization | FlashAttention-3, vLLM/PagedAttention, Prefill/Decode Disaggregation, Speculative Decoding, MoE/DeepSeek MLA+FP8/FP4, RLHF/GRPO, Agentic Infra & Evals | **10-Ch Blueprint** (Section 4.5) | **P0** |

---

## 2. Cross-Subject Boundary Map (Single Source of Truth)

To avoid redundant slides and conflicting depth across 10 subjects, every overlapping frontier topic has **one Primary Deep Home** (full `Concept → Mechanism → Internals → State of the Art` + interactive lab) and **lightweight cross-references** elsewhere:

| Cross-Cutting Topic | Primary Deep Home (Full Internals + Lab) | Secondary Light Cross-References (1–2 Slides / Callouts) |
|---|---|---|
| **Memory Corruption (Heartbleed, ROP, UAF) & HW Defenses (CET, MTE, CHERI)** | **Arch Ch 10** (byte-level stack/heap, ROP gadgets, CET/PAC/MTE/CHERI silicon) | **Security Ch 6** (exploitation lifecycle, fuzzing, ASan/MSan, exploit mitigations in SDLC); **OS Ch 2.4 & 4.1.4** (ELF RELRO/PIE/ASLR, MTE PTE bits) |
| **Microarchitectural Side Channels & Confidential Compute (Spectre, Zenbleed, Downfall, Hertzbleed, SEV-SNP/TDX)** | **Arch Ch 3.3, 8.1, 10.3** (microarchitectural root causes, cache/register/DVFS leaks, SEV-SNP/TDX HW) | **OS Ch 8.2** (hypervisor/KVM guest attestation & TCB); **Security Ch 8** (constant-time crypto & attestation protocols) |
| **eBPF & Kernel Programmability** | **OS Ch 9.2 & 10.1** (verifier, JIT, CO-RE, ringbuf, `sched_ext`, BPF LSM) | **Net Ch 7.2 & 8.1** (XDP/TC datapath, Cilium DSR, DDoS scrubbing); **Security Ch 7** (runtime detection & Falco/Tetragon) |
| **Post-Quantum Cryptography (ML-KEM / ML-DSA / SLH-DSA)** | **Security Ch 4** (lattice math intuition, FIPS 203/204/205, harvest-now-decrypt-later, PQXDH) | **Arch Ch 9.3** (Shor's algorithm motivation); **Net Ch 6.1** (TLS 1.3 `X25519MLKEM768` handshake fragmentation & MTU impact) |
| **Consensus: CFT (Raft/Paxos) vs. BFT (PBFT/HotStuff/Mysticeti)** | **Dist Ch 4 & Ch 9** (Raft, Paxos, Flexible Quorums, PBFT, HotStuff, DAG-BFT) | **DB Ch 9.2** (Multi-Raft/Multi-Paxos applied to Spanner/CockroachDB/TiKV); **Security** (threshold signatures / DKG) |
| **Memory Models & Lock-Free Synchronization** | **Concurrency Ch 2–4** (C++11/20 acquire-release, SC-DRF, Hazard Pointers, EBR, Michael-Scott/LCRQ) | **Arch Ch 6.3** (hardware TSO/ARM64/store buffers/litmus tests); **OS Ch 5** (kernel `qspinlock`, futex, RCU) |
| **GPU Microarchitecture vs. AI Systems vs. AI Compilers** | **Arch Ch 7 & 9** (SIMT, Tensor Cores, Systolic Arrays, Blackwell/TPU/Groq silicon); **ML Systems Ch 1–10** (FlashAttention, vLLM, 3D Parallelism, MoE/MLA, RLHF); **Compilers Ch 8** (MLIR, Triton, XLA/Inductor lowering) | **OS Ch 10.2** (GPU driver/DRM/HMM/MIG scheduling & CXL tiering); **Net Ch 7.2** (RoCEv2, InfiniBand, UEC packet spraying) |
| **Vector Search & Full-Text Search** | **DB Ch 10.2 & 11.1** (HNSW/DiskANN storage layout, Lucene inverted index/BM25, hybrid RRF) | **Algorithms Ch 8** (approximate nearest neighbor graph theory, LSH, Johnson–Lindenstrauss); **ML Systems Ch 9** (RAG/embeddings) |
| **Supply Chain Security (XZ Utils, SolarWinds, SLSA, Sigstore)** | **Security Ch 9** (build-system threat model, SLSA levels, Sigstore/Rekor, SBOMs, XZ & SolarWinds forensics) | **OS Ch 2.4** (ELF IFUNC & `ld-linux.so` hijack mechanics in XZ Utils); **Compilers Ch 9** (Thompson "Trusting Trust" & reproducible builds) |

---

## 3. Deep Audit & Expansion Plan: Subjects 1–5 (Active & In-Flight)

### Subject 1: Operating Systems (`src/content/os/`, 9 Chapters Active)

**Audit Verdict:** Chapters 1–9 are remarkably strong (including already-implemented `userspaceAllocators` in Ch 4, `blockLayerAndIoSchedulers` in Ch 6, `osNetworkingStack` in Ch 7, `containerStorageAndNetworking` in Ch 8, and `ebpfAndDynamicTracing` in Ch 9). The main gaps are **2024–2026 kernel isolation/heterogeneous hardware realities** and **non-Linux blind spots**.

#### Missing Canonical & Frontier Gaps
1. **[P0] Kernel Driver Safety, Sandboxed Extensions & Wasm/WASI Isolation:**
   - Why a single null/OOB read in a ring-0 security agent crashed 8.5M machines (**CrowdStrike Falcon BSOD, July 2024**).
   - Linux **BPF LSM** (programmable MAC hooks verified before load) vs. legacy kernel modules, **Rust-for-Linux** driver ABI boundaries (expanding Ch 8.1), and the **4-tier Cloud Isolation Spectrum**: Containers (`namespaces`/cgroups) → Userspace Kernels (**gVisor** Sentry) → MicroVMs (**Firecracker** / Kata) → **WebAssembly / WASI Component Model** (software fault isolation, sub-millisecond cold starts, linear memory guard pages).
2. **[P0] Heterogeneous OS Resource Management — GPUs, CXL Memory Tiering & Confidential I/O:**
   - Modern AI servers break the "CPU + flat DRAM" OS assumption. Missing: Linux **HMM (Heterogeneous Memory Management)** & unified virtual memory (`cudaMallocManaged` page-fault migration), **DRM/KFD** GPU command submission & **GPUDirect RDMA/Storage** bypassing host page cache, GPU multi-tenancy (**NVIDIA MIG vs. MPS vs. time-slicing** & Kubernetes DRA — Dynamic Resource Allocation), and **CXL.mem OS memory tiering** (`DAMON`, NUMA promotion/demotion via `numa_balancing` for far CXL memory).
3. **[P1] OS Integrity, Verified Boot & Executable Supply Chain:**
   - **UEFI Secure Boot → Measured Boot (TPM PCRs) → `dm-verity` / `fs-verity` → IMA/EVM** (used in Android, ChromeOS, immutable container hosts like Bottlerocket/Talos).
   - **Landlock** unprivileged self-sandboxing (currently mentioned in Ch 6.4 diagram, needs concrete syscall/ruleset internals alongside `seccomp-unotify`).
4. **[P2] Cross-OS Architectural Comparison (Windows NT & macOS XNU) + POSIX Signal Forensics:**
   - Staff engineers working across fleets or desktop/mobile need to map Linux concepts to **Windows NT** (Object Manager, IRPs, DPCs, **I/O Completion Ports [IOCP]** vs. `epoll`/`io_uring`, NTFS vs. ext4) and **macOS XNU** (Mach ports/IPC + BSD layer + `kqueue`/Grand Central Dispatch + Apple Silicon PAC/PPL).
   - **POSIX Signal hazards** (`async-signal-safe` functions, signal masks in multithreaded processes, `pidfd_open` eliminating PID reuse races).

#### Concrete Proposed Additions (Operating Systems)
- **NEW Chapter 10 (`src/content/os/10-modern-isolation-heterogeneous-os/`): Heterogeneous OS, Sandboxing & Fleet Integrity** `[P0]`
  - **Topic 10.1 (`Mechanism` → `SOTA`): Kernel Extension Safety, BPF LSM & Wasm/gVisor Sandboxing** — Ring-0 blast radius (**CrowdStrike BSOD 2024**), BPF LSM + `seccomp-unotify` + Landlock rulesets, gVisor Sentry syscall interception vs. Firecracker vs. **Wasmtime/WASI 0.2** SFI guard-page sandboxes; **Interactive Lab: `IsolationBoundaryCostLab`** (compare syscall latency, memory overhead, cold-start time, and escape surface across Docker, gVisor, Firecracker, and Wasm).
  - **Topic 10.2 (`Internals` → `SOTA`): OS Management of GPUs, Accelerators & CXL Tiered Memory** — PCIe BARs/MMIO, DRM/KFD queues, HMM unified-memory page migration, GPUDirect Storage/RDMA, MIG vs. MPS vs. Kubernetes DRA, and Linux CXL memory tiering (`DAMON` + hot-page promotion).
  - **Topic 10.3 (`Internals` → `SOTA`): Verified Boot, Immutable OSs & Cross-OS Synthesis (NT / XNU)** — Secure Boot → `dm-verity`/`fs-verity` → IMA, immutable container OSs (Talos/Bottlerocket), plus a concise architectural Rosetta Stone mapping Linux ↔ Windows NT (IOCP/DPCs) ↔ macOS XNU (Mach/`kqueue`).
- **Targeted Topic Insertions into Existing Chapters:**
  - **Ch 2.4 (`elfAndDynamicLinking.tsx`) `[P0]`:** Add 2-slide forensics case study on **XZ Utils Backdoor (CVE-2024-3094)** showing glibc **IFUNC** (`STT_GNU_IFUNC`) dynamic-linker hijacking of OpenSSH `RSA_public_decrypt`.
  - **Ch 4.2 (`demandPagingAndCow.tsx`) & Ch 6.2 (`pageCacheAndWriteback.tsx`) `[P1]`:** Add **Dirty COW (CVE-2016-5195)** and **Dirty Pipe (CVE-2022-0847)** kernel race/flag-initialization case studies showing how subtle VM/pipe-buffer invariants break root isolation.
  - **Ch 2.2 (`statesAndContextSwitch.tsx`) `[P2]`:** Add concise slide on POSIX signal masks, `async-signal-safe` deadlocks, and `pidfd_open()` solving PID-reuse races.

---

### Subject 2: Computer Architecture (`src/content/arch/`, 8 Chapters Active + Ch 9–10 Blueprinted)

**Audit Verdict:** Once **Ch 9** (AI Accelerators: TPU/Blackwell/Cerebras/Groq/PIM/CPO + Quantum Computing & Willow QEC) and **Ch 10** (Heartbleed/ROP/CET/MTE/CHERI + Downfall/Zenbleed/Hertzbleed + SEV-SNP/TDX) land from `curriculum/computer-architecture.md`, Arch will be extraordinarily comprehensive. Only **specialized/non-server hardware domains** and **hardware verification/packaging economics** remain missing.

#### Missing Canonical & Frontier Gaps
1. **[P1] Hardware Design Flow, RTL-to-GDSII & Formal Hardware Verification:**
   - Why a single CPU bug costs $475M (**Intel Pentium FDIV bug, 1994**) or triggers silent data corruption (**Google/Meta "Silent Data Corruptions at Scale" — Dixit et al., HotOS 2021 / Hochschild et al., HotOS 2021**).
   - RTL (Verilog/SystemVerilog/Chisel) → Synthesis → Place & Route → Tape-out; **Formal Verification** (Model Checking, SMT Equivalence Checking, SymbiYosys) vs. RTL simulation vs. FPGA prototyping.
2. **[P1] Domain-Specific Silicon Outside Datacenters — FPGAs, DSPs, Edge NPUs & Safety-Critical Real-Time:**
   - **FPGA architecture** (LUTs, flip-flops, routing fabric, DSP slices, BRAM/URAM, High-Level Synthesis) — critical for HFT (<200 ns tick-to-trade), SmartNICs, and Microsoft Catapult.
   - **Edge NPUs & Mobile SoCs** (Apple Neural Engine, Qualcomm Hexagon, unified LPDDR5X memory vs. discrete GPU PCIe bottleneck, INT4/INT8 power budgets).
   - **Real-Time & Automotive Safety Silicon** (Deterministic WCET — why OOO & caches hurt hard real-time, scratchpad SRAMs, ARM Cortex-R **Dual-Core Lockstep [DCLS]**, ECC + ISO 26262 ASIL-D).
3. **[P2] 2025–2026 Memory & Packaging Frontier (HBM4, CXL 3.1 Coherence, CoWoS-L & Thermal Walls):**
   - **HBM3e → HBM4** (2048-bit wide bus, logic base-die integration), **CXL 3.0/3.1** back-invalidation hardware coherence across pooled memory, **2.5D/3D packaging** (TSMC CoWoS-S/L, SoIC hybrid bonding), and liquid cooling / TDP power-delivery physics (backside power delivery — Intel PowerVia / TSMC A16).

#### Concrete Proposed Additions (Computer Architecture)
- **NEW Chapter 11 (`src/content/arch/11-fpgas-verification-packaging/`): FPGAs, Formal Hardware Verification & Fleet Silicon Reliability** `[P2]`
  - **Topic 11.1 (`Concept` → `Internals`): FPGAs, DSPs, Edge NPUs & Safety-Critical Real-Time Cores** — LUT/routing fabric vs. ASIC vs. GPU trade-offs (HFT tick-to-trade & Catapult), ARM Cortex-R Dual-Core Lockstep & deterministic WCET; **Interactive Lab: `AcceleratorTradeoffRooflineLab`** (compare CPU, GPU, FPGA, ASIC, and Edge NPU across latency, throughput, power, and NRE cost).
  - **Topic 11.2 (`Mechanism` → `SOTA`): Formal Hardware Verification, Silent Data Corruption (SDC) & 3D Packaging** — Pentium FDIV (1994), formal equivalence & model checking, fleet-scale **Silent Data Corruption** (Google/Meta HotOS 2021 mercurial cores, fleet-wide scrubbing), plus HBM4 / CXL 3.1 hardware coherence / CoWoS-L & backside power delivery.

---

### Subject 3: Distributed Systems (`src/content/dist/`, 8 Chapters Active)

**Audit Verdict:** Chapters 1–8 cover classic crash-fault-tolerant (CFT) theory and storage/resilience superbly. However, **five major Staff/Principal distributed systems pillars are completely missing**: **Durable Execution / Workflow Engines**, **CRDTs & Multi-Region Active-Active**, **Byzantine Fault Tolerance (BFT)**, **Control Planes / Reconcilers / Service Discovery**, and **Distributed Snapshots & Observability**.

#### Missing Canonical & Frontier Gaps
1. **[P0] Durable Execution & Workflow Engines (Temporal, Cadence, Restate, DBOS):**
   - Today's #1 production pattern for replacing fragile hand-rolled Sagas, cron queues, and retry state machines (and now the backbone of long-running **AI Agent workflows**).
   - Internals: Event-sourced execution history log, **Deterministic Replay** (why `time.Now()` / `rand()` / raw HTTP calls break replay and require side-effect Activities), sticky worker caches, workflow versioning/patching, timers, and signals.
2. **[P0] Multi-Region Active-Active, Conflict-Free Replicated Data Types (CRDTs) & Local-First Systems:**
   - Currently Ch 3 stops at LWW/Vector Clocks without showing how real systems converge without coordination.
   - **State-based (CvRDT) vs. Operation-based (CmRDT)** semilattice math (associative, commutative, idempotent merge $\sqcup$); G-Counter, PN-Counter, OR-Set (Observed-Remove Set), LWW-Element-Set, and **Text CRDTs (RGA / Yjs / Automerge)** vs. Operational Transformation (OT — Google Docs).
   - **Multi-region Active-Active** architectures (DynamoDB Global Tables, Cassandra multi-DC, CRDT geo-caches) and **CALM Theorem** (Hellerstein et al., CACM 2020 — *Consistency As Logical Monotonicity*: exactly which distributed programs need zero coordination).
3. **[P0] Control Planes, Level-Triggered Reconciliation & Service Discovery:**
   - How Kubernetes, Borg, AWS VPCs, and Envoy service meshes actually work at scale.
   - **Edge-triggered vs. Level-triggered reconciliation** (why dropped events self-heal under level-triggered Watch + Informer caches + optimistic concurrency `resourceVersion`), **Control Plane vs. Data Plane static stability** (AWS Builder's Library: data plane keeps serving when control plane dies — e.g., Route 53, EC2 Nitro), **Service Discovery & Health Checking** (Envoy xDS, Consul, DNS TTL pitfalls, gray-failure detection — Huang et al., HotOS 2017).
4. **[P1] Byzantine Fault Tolerance (BFT) & Modern Consensus Variants:**
   - Ch 1.2 mentions Byzantine faults, but Ch 4 only covers CFT (Raft/Paxos).
   - Classic **PBFT** (Castro & Liskov, OSDI 1999: $3f+1$ quorum intersection math, $O(n^2)$ view change); modern linear-communication BFT (**Tendermint**, **HotStuff** — Yin et al., PODC 2019: threshold signatures & pipelined 3-chain commit); **DAG-based BFT** (**Narwhal & Tusk** EuroSys 2022, **Mysticeti** 2024 separating data dissemination from zero-overhead ordering); and **Leaderless CFT** (**EPaxos** — Moraru et al., SOSP 2013, 1-RTT WAN commits).
5. **[P1] Global Snapshots, Distributed Tracing & Real-World Postmortem Forensics:**
   - **Chandy–Lamport Distributed Snapshot Algorithm** (TOCS 1985 — consistent cuts & marker messages, foundational for Flink/distributed debuggers).
   - **Distributed Tracing** (Google Dapper 2010, W3C Trace Context, OpenTelemetry spans, head-based vs. tail-based sampling).
   - **Famous Distributed Outages Mapped:** **Knight Capital (2012)** deployment skew / dead flag; **AWS S3 (2017)** cascading subsystem restart; **GitHub MySQL (2018)** 43s partition split-brain; **AWS Kinesis (2020)** fleet thread-exhaustion metastable loop; **Kafka / ZooKeeper unclean leader election** data loss; **Jepsen** real-world linearizability/stale-read findings.

#### Concrete Proposed Additions (Distributed Systems)
- **NEW Chapter 9 (`src/content/dist/09-crdts-workflows-bft/`): CRDTs, Durable Execution & Byzantine Consensus** `[P0]`
  - **Topic 9.1 (`Concept` → `Internals` → `SOTA`): CRDTs, CALM Theorem & Local-First Geo-Replication** — Join-semilattices, CvRDT vs. CmRDT, OR-Set, Yjs/Automerge collaborative editing vs. OT, CALM theorem, multi-region active-active; **Interactive Lab: `CrdtMergeConvergenceLab`** (partition two replicas, apply concurrent inserts/deletes/increments, observe LWW data loss vs. OR-Set/PN-Counter deterministic convergence).
  - **Topic 9.2 (`Mechanism` → `Internals` → `SOTA`): Durable Execution & Workflow Engines (Temporal / Cadence)** — Event-sourced history, deterministic replay & non-determinism traps, Activities vs. Workflows, sticky execution queues, Sagas & AI agent orchestration; **Interactive Lab: `DurableReplayLab`** (kill a worker mid-workflow, replay event history, inject a non-deterministic bug to trigger replay divergence).
  - **Topic 9.3 (`Mechanism` → `SOTA`): Byzantine Fault Tolerance (PBFT, HotStuff, DAG-BFT) & Leaderless EPaxos** — Why $3f+1$ is required, PBFT 3-phase commit & $O(n^2)$ bottleneck, HotStuff linear view change, DAG-BFT (Narwhal/Mysticeti), and EPaxos 1-RTT geo-consensus.
- **NEW Chapter 10 (`src/content/dist/10-control-planes-tracing-forensics/`): Control Planes, Reconcilers, Distributed Tracing & Outage Forensics** `[P0]`
  - **Topic 10.1 (`Concept` → `Internals`): Control Planes, Level-Triggered Reconciliation & Static Stability** — Edge vs. level triggers, Kubernetes API server Watch/Informer/Workqueue pattern, Envoy xDS eventual consistency, AWS Static Stability, gray failures (Huang et al., HotOS 2017), and fleet deployment safety (**Knight Capital 2012**).
  - **Topic 10.2 (`Mechanism` → `SOTA`): Consistent Cuts (Chandy–Lamport), Distributed Tracing & Production Postmortems** — Chandy–Lamport consistent global state, Dapper/OpenTelemetry context propagation & tail sampling, plus structured forensics of **AWS S3 (2017)**, **GitHub MySQL (2018)**, **AWS Kinesis (2020)**, and **Jepsen** split-brain/isolation bugs.

---

### Subject 4: Databases & Storage Engines (`src/content/db/`, 8 Ch Active + Ch 9–10 In-Flight)

**Audit Verdict:** Adding **Ch 9 (NewSQL)** and **Ch 10 (Data Warehouses, Lakehouses, Iceberg, Spark, Flink & Vector Indexes)** closes the single biggest historical gap in Databases. Beyond Ch 1–10, a Staff/Principal engineer still hits **five high-frequency specialized storage & data-engineering domains** not yet covered.

#### Missing Canonical & Frontier Gaps
1. **[P1] Full-Text Search Engines & Hybrid Search (Lucene, BM25, FSTs, Roaring Bitmaps):**
   - Vector search alone fails on exact SKUs, error codes, and names; 2024–2026 production AI/RAG uses **Hybrid Search (BM25 + Dense Vector + Reciprocal Rank Fusion [RRF])**.
   - Internals: Inverted indexes, posting lists with delta/Frame-of-Reference (FOR/PFOR) compression, skip lists, **Finite State Transducers (FST)** for term dictionaries, **Roaring Bitmaps** (Chambi et al., 2016) for fast filter intersections, BM25 scoring math, and Elasticsearch/Lucene immutable segment merges + `refresh_interval`.
2. **[P1] Time-Series & Graph Storage Engines:**
   - **Time-Series DBs** (Prometheus TSDB, InfluxDB, VictoriaMetrics, TimescaleDB): High-cardinality label-index blowup, **Facebook Gorilla** (Pelkonen et al., VLDB 2015) delta-of-delta timestamp + XOR floating-point compression (1.37 bytes/point), chunk compaction & out-of-order ingestion.
   - **Graph DBs** (Neo4j, Amazon Neptune, Kuzu): **Index-Free Adjacency** vs. Relational recursive CTEs vs. **Compressed Sparse Row (CSR)** analytics graphs, supernode traversal explosions, worst-case optimal joins (WCOJ / Leapfrog Triejoin).
3. **[P1] Change Data Capture (CDC), Logical Replication & Online Schema Migrations:**
   - **Debezium & WAL Logical Decoding** (PostgreSQL `pgoutput`/replication slots — and the classic **abandoned replication slot disk-full outage**!, MySQL Binlog row-based replication), **Transactional Outbox** vs. Dual-Write bugs.
   - **Zero-Downtime Online DDL:** Why `ALTER TABLE ... ADD COLUMN ... DEFAULT` / `ACCESS EXCLUSIVE` lock queues kill production PostgreSQL fleets (lock-queue starvation); shadow-table online migrations (**gh-ost**, **pt-online-schema-change**, Vitess VReplication).
4. **[P1] Embedded & In-Process Engines + Copy-on-Write Database Branching (2024–2026 Frontier):**
   - **Embedded Engines:** **SQLite** (single-file B-tree, WAL mode vs. rollback journal, `SQLITE_BUSY` single-writer lock, **Litestream / Turso libSQL**), **DuckDB** (in-process vectorized OLAP, out-of-core spilling, zero-copy Apache Arrow & direct S3 Parquet/Iceberg querying), and **RocksDB** embedded production tuning (block cache, write stalls, BlobDB).
   - **Copy-on-Write Database Branching & Ephemeral Environments:** **Neon** (Pageserver multi-version storage LSN branching), **Dolt** (Prolly Trees — Merkle B-trees enabling Git-style `diff`/`merge` on SQL tables), and **DuckLake / Iceberg v3 / AWS S3 Tables** managed catalog metadata evolution (2024–2025).
5. **[P2] Real-World Database Outage Forensics:**
   - **PostgreSQL Transaction ID (XID) Wraparound** (Sentry/Mailchimp/GitLab style emergency vacuum freezes), **GitLab Jan 2017** primary data-directory deletion + broken backup verification, **Jepsen** database isolation bug taxonomy (CockroachDB/MongoDB/PostgreSQL SSI).

#### Concrete Proposed Additions (Databases & Storage Engines)
- **NEW Chapter 11 (`src/content/db/11-specialized-engines-cdc-embedded/`): Search, Time-Series, Graph, CDC & Modern Embedded Engines** `[P1]`
  - **Topic 11.1 (`Concept` → `Internals` → `SOTA`): Full-Text Search Engines (Lucene/BM25) & Hybrid Vector+Lexical Retrieval** — Inverted indexes, FSTs, delta/PFOR posting compression, Roaring Bitmaps, BM25 math, and Hybrid BM25+HNSW Reciprocal Rank Fusion (RRF); **Interactive Lab: `HybridSearchInvertedVectorLab`** (inspect posting-list intersection + BM25 score vs. HNSW cosine rank and RRF fusion).
  - **Topic 11.2 (`Mechanism` → `Internals`): Time-Series (Gorilla/TSDB) & Graph Storage Engines (CSR / Index-Free Adjacency)** — Delta-of-delta + XOR compression, Prometheus cardinality explosions, graph supernodes, CSR vs. index-free adjacency, and WCOJ.
  - **Topic 11.3 (`Internals` → `SOTA`): CDC (Debezium), Zero-Downtime Online DDL, Embedded Engines (SQLite/DuckDB) & CoW DB Branching (Neon/Dolt)** — Logical WAL decoding & replication-slot hazards, PostgreSQL lock-queue outages & `gh-ost` online migrations, SQLite WAL / DuckDB Arrow / Prolly-Tree branching.
- **Targeted Insertion into Ch 5.2 (`concurrencyControlProtocols.tsx`) & Ch 8.2 (`productionExplainAndSecurity.tsx`) `[P2]`:** Add concise production postmortem callouts for **XID Wraparound**, **GitLab 2017 backup/replication failure**, and **Jepsen isolation test failures**.

---

### Subject 5: Computer Networks (`curriculum/computer-networks.md`, 8 Ch Blueprinted, Ch 1–4 In-Flight)

**Audit Verdict:** The 8-chapter blueprint is very modern (covering BBR v1–v3, QUIC/HTTP/3, ECH, Post-Quantum TLS `X25519MLKEM768`, Clos/Maglev/Envoy, RoCEv2/UEC AI fabrics, WireGuard, and eBPF/XDP DDoS). Still, **five critical real-world networking domains** are absent or only touched lightly.

#### Missing Canonical & Frontier Gaps
1. **[P1] Real-Time Media Transport (WebRTC, ICE/STUN/TURN, SRTP/DTLS, SFU/MCU & GCC):**
   - Ch 3.1 mentions STUN/TURN/ICE for NAT traversal, but Staff engineers building video/audio/voice-AI (Zoom, Meet, LiveKit, OpenAI Realtime) need the full **WebRTC stack**: SDP offer/answer, ICE candidate prioritization, **SRTP/DTLS** media encryption, **RTCP** feedback (`NACK`, `PLI`, `TWCC`), **Google Congestion Control (GCC)** delay-gradient estimation for real-time sub-150ms media (vs. TCP/BBR), and **SFU vs. MCU** topology scaling (Simulcast / SVC).
2. **[P1] Wire Protocols & Zero-Copy RPC Serialization (gRPC, Protobuf, FlatBuffers, Cap'n Proto):**
   - The bridge between L4–L7 transport and distributed microservices.
   - **gRPC over HTTP/2** (streaming RPCs, flow-control window traps, keepalives, why L4 load balancers break HTTP/2 multiplexing and require L7/client-side LB), **Protobuf** wire encoding (tag-wire-type, ZigZag varints, schema evolution rules) vs. **FlatBuffers / Cap'n Proto** zero-copy memory-mapped deserialization and **SBE (Simple Binary Encoding)** in HFT.
3. **[P1] Enterprise & Carrier Core Routing — BGP EVPN, MPLS & Segment Routing (SRv6) + Multicast:**
   - Modern datacenter VXLAN fabrics run **BGP EVPN** (RFC 7432/8365) as the control plane (eliminating L2 flood-and-learn ARP storms!).
   - WAN backbones use **MPLS / Segment Routing (SR-MPLS & SRv6)** for deterministic Traffic Engineering (TE) and TI-LFA sub-50ms fast reroute.
   - **IP Multicast (IGMP/PIM-SM)** — foundational for HFT exchange market-data feeds (ITCH/OUCH) and IPTV.
4. **[P1] 2024–2026 Wireless & Non-Terrestrial Networks — 5G Standalone (5G SA) & Starlink LEO Satellite Physics:**
   - **5G NR & 5G Core** (mmWave vs. sub-6 GHz propagation, Massive MIMO, Network Slicing, MEC edge, UPF user-plane separation).
   - **LEO Satellite Networks (Starlink / Kuiper):** Orbital physics (~550 km altitude → ~25–40 ms RTT vs. GEO 600 ms), **15-second beam/satellite handovers**, inter-satellite optical laser links (ISLs), and how rapid RTT step-changes break classic TCP CUBIC and require **QUIC Connection Migration + BBRv3**.
5. **[P1] CDN & Edge Compute Routing + Famous Internet Outages:**
   - **CDN Architecture:** BGP Anycast vs. GeoDNS routing, tiered caching / origin shielding, **Edge Compute** (Cloudflare Workers V8 Isolates / Fastly Compute@Edge Wasm) terminating TLS & running logic <10 ms from eyeballs.
   - **Famous Network Incidents & CVEs Mapped:** **Facebook/Meta Oct 4, 2021** BGP withdrawal + DNS self-lockout; **Cloudflare July 2019** WAF ReDoS & **June 2022** BGP route-policy outage; **HTTP/2 Rapid Reset (CVE-2023-44487)** 398M RPS DDoS; **Pakistan Telecom / YouTube (2008)** & **Verizon (2019)** BGP route leaks; **Mirai Botnet (2016)** Dyn DNS amplification outage.

#### Concrete Proposed Additions (Computer Networks)
- **NEW Chapter 9 (`src/content/net/09-realtime-rpc-edge-satellite/`): RPC Wire Protocols, Real-Time WebRTC, CDN Edge & 5G/LEO Networks** `[P1]`
  - **Topic 9.1 (`Mechanism` → `Internals`): gRPC, HTTP/2 Multiplexing Traps & Zero-Copy Wire Formats** — gRPC framing over HTTP/2, L4 vs. L7 load-balancing skew, Protobuf varints/ZigZag vs. FlatBuffers/Cap'n Proto/SBE; **Interactive Lab: `WireEncodingRpcLab`** (encode a live struct in JSON vs. Protobuf vs. FlatBuffers, inspect byte/CPU/allocation cost and HTTP/2 L4 LB pinning).
  - **Topic 9.2 (`Mechanism` → `SOTA`): WebRTC Real-Time Media, SFU Architecture & CDN Edge Compute** — ICE/STUN/TURN, DTLS-SRTP, GCC delay-based congestion control, Simulcast/SVC SFUs (for video & real-time Voice AI), plus Global Anycast CDN & Edge Compute (V8 Isolates/Wasm).
  - **Topic 9.3 (`Mechanism` → `SOTA`): 5G Standalone, LEO Satellite Networks (Starlink) & WAN Segment Routing (SRv6)** — LEO orbital propagation & 15s handover physics (CUBIC collapse vs. BBRv3/QUIC), 5G SA architecture, and BGP EVPN + SRv6 traffic engineering.
- **Targeted Insertions into Planned Chapters 6–8 (Before They Ship!) `[P0]`:**
  - **Ch 7.2:** Add **BGP EVPN** control plane alongside VXLAN/Geneve overlays and **IP Multicast (IGMP/PIM)** note for HFT.
  - **Ch 8.1:** Add **HTTP/2 Rapid Reset (CVE-2023-44487)** & **QUIC Amplification / Initial-packet attacks** alongside SYN floods and DNS amplification.
  - **Ch 8.2:** Add a dedicated **Internet Outage Postmortem Deck** dissecting **Meta Oct 2021 (BGP+DNS)**, **Cloudflare June 2022 (BGP policy)**, **Mirai/Dyn 2016**, and **Verizon 2019 BGP Leak**.

---

## 4. Frontier-Ready Blueprints: Subjects 6–10 (Upcoming Phase 3)

Every Phase 3 blueprint below follows the handbook's strict **Prerequisite Closure**, **4-Altitude Progression (`Concept → Mechanism → Internals → State of the Art`)**, **Interactive Labs**, **2024–2026 Frontier**, and **Real-World Incidents/CVEs** from Day 1.

---

### 4.1 Subject 6: Algorithms & Data Structures (`curriculum/algorithms.md`) — 9 Chapters

*Design thesis: Move beyond LeetCode interviews to **hardware-conscious, randomized, external-memory, streaming, and AI-era production algorithms**.*

| Ch | Title | Classic Foundations | 2024–2026 Frontier & Production Systems | Interactive Lab / Incidents |
|---|---|---|---|---|
| **1** | **Asymptotic Analysis, Recurrences & Real Hardware Cost Models** | Big-O/$\Theta$/$\Omega$, Master Theorem, Akra–Bazzi, RAM model vs. **Real CPU Cache/Branch Cost Model** | Why $O(N)$ linear scan beats $O(\log N)$ binary search at small $N$; **Eytzinger cache-friendly binary search**; branchless sorting networks | `CacheVsAsymptoticsLab` (compare Big-O vs. L1/L2 cache misses) |
| **2** | **Amortized Analysis & Advanced Trees** | Aggregate/Accounting/Potential methods; Red-Black, AVL, Treaps, Splay Trees, Skip Lists, **Segment Trees & Fenwick (BIT)** | **B-Trees in RAM** (Abseil `btree_map`, Rust `BTreeMap`), **Adaptive Radix Trees (ART)**, **Immutable Persistent Trees** (Clojure/Git/Dolt Prolly Trees) | `AmortizedPotentialLab` (dynamic array, splay rotations, potential $\Phi$) |
| **3** | **Hashing, Open Addressing & SIMD Hash Tables** | Universal hashing, Chaining vs. Linear Probing, Robin Hood, **Cuckoo Hashing**, Consistent Hashing bridge | **SwissTable** (`absl::flat_hash_map` / Rust `hashbrown` SIMD 16-byte control-byte group probing), **SipHash** defending against **HashDoS CVEs** | `SwissTableSimdProbeLab` + **HashDoS (CVE-2011-4885)** algorithmic complexity DoS |
| **4** | **Heaps, Sorting & Selection at Hardware Speed** | Quicksort/3-way partition, Heapsort, Counting/Radix Sort, Quickselect/Introselect, Lower bound $\Omega(n \log n)$ | **TimSort / Powersort** (Python 3.11+ & PyPy), **pdqsort** (Rust/Go), **vqsort / x86-simd-sort** (AVX-512 vectorized sorting networks, Google Highway) | `SortingBranchMispredictLab` (Quicksort vs. pdqsort vs. Radix) |
| **5** | **Graph Algorithms: Shortest Paths, MST & Dynamic Connectivity** | BFS/DFS, Tarjan SCC, Dijkstra (Fibonacci/Pairing/4-ary heaps), Bellman–Ford, A\*, Kruskal/Prim/Union-Find ($\alpha(n)$) | **Contraction Hierarchies & Hub Labeling** (Google Maps/OSRM millisecond continental routing), **Dynamic Graph Connectivity** | `ContractionHierarchyLab` (Dijkstra flood vs. A\* vs. CH) |
| **6** | **Network Flows, Matchings & Linear Programming** | Max-Flow / Min-Cut, Ford–Fulkerson, Edmonds–Karp, **Dinic's Algorithm**, Push-Relabel, Bipartite Matching (Hopcroft–Karp, Hungarian) | **Min-Cost Max-Flow** in datacenter job scheduling (Firmament/Quincy), **Almost-Linear Max-Flow** breakthrough (Chen et al., FOCS 2022), LP/Simplex/Interior Point intuition | `DinicLevelGraphLab` (augmenting paths & min-cut duality) |
| **7** | **String Algorithms, Compression & Automata** | KMP, Rabin–Karp, **Aho–Corasick**, Suffix Arrays & LCP, Burrows–Wheeler Transform (BWT) + FM-Index, Huffman & LZ77 | **Zstandard (zstd)** (FSE/ANS Asymmetric Numeral Systems), **Finite State Transducers (FST)**, **ReDoS catastrophic backtracking** (**Cloudflare July 2019 outage**, RE2 linear-time NFA/Thompson vs. backtracking regex) | `RegexBacktrackNfaLab` + **Cloudflare 2019 ReDoS** |
| **8** | **Probabilistic, Streaming, Succinct & Cache-Oblivious Structures** | **Bloom Filters**, **Count-Min Sketch**, **HyperLogLog**, Reservoir Sampling, **External-Memory (DAM) & Cache-Oblivious** (Frigo et al., FOCS 1999) | **Xor Filters / Ribbon Filters** (RocksDB, Dillinger & Walzer 2021), **Cuckoo Filters**, **DDSketch / T-Digest** (p99 telemetry quantiles), **Succinct Bitvectors** (rank/select), **Differential Privacy** noise mechanisms | `ProbabilisticSketchLab` (Bloom vs. Ribbon vs. HLL vs. CMS accuracy/memory) |
| **9** | **NP-Completeness, Approximation, Randomized & High-Dimensional Search** | P vs. NP, Reductions, Greedy/LP-rounding Approximation, Randomized (Las Vegas/Monte Carlo, MinHash/SimHash), Online/Competitive Algorithms (Ski Rental, LRU) | **Curse of Dimensionality**, **Johnson–Lindenstrauss Lemma**, **LSH** vs. **Navigable Small-World Graphs (HNSW / Vamana)** theoretical foundation, **Submodular Optimization** | `HighDimDistanceCollapseLab` (visualize concentration of measure & HNSW hops) |

---

### 4.2 Subject 7: Concurrency & Parallel Computing (`curriculum/concurrency.md`) — 8 Chapters

*Design thesis: Bridge **formal concurrent semantics**, **hardware/language memory models**, **lock-free data structures**, **modern async/green-thread runtimes**, and **GPU/parallel algorithms**.*

| Ch | Title | Classic Foundations | 2024–2026 Frontier & Production Systems | Interactive Lab / Incidents |
|---|---|---|---|---|
| **1** | **Foundations of Concurrency, Parallelism & Formal Correctness** | Concurrency vs. Parallelism, Mutual Exclusion (Peterson/Bakery), **Linearizability** (Herlihy & Wing 1990), Sequential Consistency, **Consensus Number Hierarchy** (Herlihy 1991: why CAS = $\infty$, Read/Write = 1) | Progress guarantees (**Wait-Free > Lock-Free > Obstruction-Free**), Universal Construction, why `volatile` in C/C++ is NOT for threads | `LinearizabilityHistoryLab` (find valid linearization points or prove violation) |
| **2** | **Language Memory Models (C++11/20, Rust, Java JMM) & Data Races** | Boehm (PLDI 2005) *"Threads Cannot Be Implemented as a Library"*, **SC-DRF**, `relaxed` / `acquire` / `release` / `acq_rel` / `seq_cst`, Happens-Before & Synchronizes-With | **Out-of-Thin-Air (OOTA)** formal open problem, **ARM64 LDAPR / C++20 atomic ref**, compiling language atomics to x86-TSO vs. ARM64/RISC-V fences | `CppMemoryOrderLitmusLab` (step through SB/MP/Dekker under `relaxed` vs. `acq_rel` vs. `seq_cst`) |
| **3** | **Lock-Based Design, Contention & Composable Synchronization** | Mutexes, RW-locks, Condition Variables, Semaphores, Barriers, **Deadlock/Livelock/Starvation**, Lock Striping & Fine-Grained Hand-over-Hand Locking | **NUMA-Aware Locks** (Cohort Locks, CNA — Compact NUMA-Aware Locks in Linux), **Flat Combining**, **Left-Right** wait-free readers | `ContentionThroughputLab` (compare coarse mutex, RWLock, sharded locks, and flat combining across 1–64 cores) |
| **4** | **Lock-Free Data Structures & Safe Memory Reclamation (SMR)** | **ABA Problem** (tagged pointers), Treiber Stack, **Michael–Scott Queue**, **Harris Lock-Free Linked List** (logical deletion bit), **Wait-Free SPSC Ring Buffer** | **Safe Memory Reclamation**: **Hazard Pointers** (Michael 2004, C++26 `std::hazard_pointer`), **Epoch-Based Reclamation (EBR)** (`crossbeam-epoch`), **Interval-Based Reclamation (IBR)**, **LCRQ / FAAArrayQueue** | `AbaAndReclamationLab` (trigger ABA corruption, then fix via Hazard Pointers / EBR) |
| **5** | **Work-Stealing Schedulers & Modern Language Runtimes** | Fork-Join Parallelism (**Work $T_1$ & Span $T_\infty$**, Brent's Theorem), **Chase–Lev Work-Stealing Deque** (SPAA 2005) | **Go GMP Scheduler** (netpoller, sysmon, preemption, `GOMAXPROCS` in containers), **Rust Tokio** multi-threaded work-stealing runtime, **Java Project Loom Virtual Threads** (continuations & carrier pinning), **Structured Concurrency** | `WorkStealingDequeLab` (watch local LIFO push/pop vs. remote FIFO steals & work/span balance) |
| **6** | **Asynchronous I/O, Actors, CSP & Reactive Backpressure** | **CSP** (Hoare 1978 — Go channels) vs. **Actor Model** (Hewitt/Erlang OTP supervision trees, "Let It Crash"), Callbacks → Futures → `async/await` stackless state machines | **Rust `Pin`/`Unpin` & zero-allocation Futures**, **Cancellation Safety** (the #1 subtle `tokio::select!` production bug!), **Thread-per-Core Shared-Nothing** architectures (**Seastar / ScyllaDB / Redpanda / Glommio**) | `AsyncStateMachineLab` (step through compiled `async fn` enum state machine & cancellation drop) |
| **7** | **Data-Parallel & GPU Parallel Algorithms** | **Parallel Prefix Sum (Blelloch Scan)**, Parallel Reduce, Parallel Radix Sort, Filter/Compaction, Cache-aware Parallel Merge | **GPU Cooperative Groups**, Warp Shuffle (`__shfl_down_sync`) reductions, **Persistent Kernels**, **CUB / Thrust** primitives, CPU **Rayon / oneTBB** parallel iterators | `BlellochScanWarpLab` (visualize up-sweep/down-sweep & shared-memory bank conflict elimination) |
| **8** | **Concurrency Verification, Sanitizers & Testing at Scale** | Race detection (Vector-clock **FastTrack / ThreadSanitizer**), Deadlock detectors, Model Checking | **Systematic Concurrency Testing**: **Rust Loom** (CDSChecker/DStateless model checking), **Shuttle**, **TLA+ / PlusCal** temporal safety specs, **Deterministic Simulation Testing** (Turmoil / MadSim) | `ConcurrencyModelCheckLab` + **Therac-25 (1985)** & **Knight Capital / Linux RCU race** forensics |

---

### 4.3 Subject 8: Cryptography & Computer Security (`curriculum/security.md`) — 10 Chapters

*Design thesis: Combine **provable cryptographic engineering**, **systems & web security**, **Zero-Trust identity**, **2024–2026 Post-Quantum & Supply Chain defense**, and **AI/LLM security**.*

| Ch | Title | Classic Foundations | 2024–2026 Frontier & Production Systems | Interactive Lab / Incidents |
|---|---|---|---|---|
| **1** | **Threat Modeling, Security Principles & Symmetric Cryptography** | Kerckhoffs's Principle, IND-CPA / IND-CCA, Block Ciphers (AES), Stream Ciphers (ChaCha20), **Why ECB/CBC-without-MAC fail**, Padding Oracle attacks | **AEAD** (**AES-256-GCM**, **ChaCha20-Poly1305**, **AES-GCM-SIV** nonce-misuse resistance), KDFs (**HKDF**, **Argon2id** memory-hard password hashing), BLAKE3 | `NonceReuseAndPaddingOracleLab` (recover plaintext under GCM nonce reuse & CBC padding oracle) |
| **2** | **Public-Key Cryptography, Signatures, PKI & Certificate Transparency** | Diffie–Hellman / **X25519**, RSA (OAEP/PSS — why textbook RSA is broken), ECDSA (nonce reuse breaks key — **Sony PS3 2010**!) vs. **Ed25519** | **PKI & X.509** trust chains, **ACME / Let's Encrypt**, **Certificate Transparency (CT)** Merkle logs, **OCSP Stapling & CRLite** (why revocation is hard) | `PkcsAndNonceReuseLab` + **DigiNotar (2011)** & **Sony PS3 ECDSA** |
| **3** | **Secure Protocols: TLS 1.3, Noise Framework & End-to-End Messaging** | Needham–Schroeder, TLS 1.2 flaws (BEAST/CRIME/POODLE/ROBOT) → **TLS 1.3** key schedule & Forward Secrecy, Kerberos | **Noise Protocol Framework** (WireGuard/WhatsApp), **Signal Double Ratchet** (Forward Secrecy + Post-Compromise Security), **MLS (RFC 9420)** scalable group E2EE | `DoubleRatchetKeyLab` (simulate key compromise & self-healing after one ratchet step) |
| **4** | **Post-Quantum Cryptography (PQC) & Zero-Knowledge Proofs** | Quantum threat (**Shor's** vs. **Grover's**), **Harvest-Now, Decrypt-Later**, LWE / Module-LWE lattice intuition, Interactive Proofs | **NIST 2024 PQC Standards**: **FIPS 203 (ML-KEM / Kyber)**, **FIPS 204 (ML-DSA / Dilithium)**, **FIPS 205 (SLH-DSA / SPHINCS+)**; Hybrid TLS (`X25519MLKEM768`) & Signal **PQXDH**; **zk-SNARKs / zk-STARKs** (R1CS, Groth16, PLONK, zkVMs) | `PqcHandshakeBudgetLab` (compare RSA/X25519 vs. ML-KEM/ML-DSA key/sig sizes & TLS packet fragmentation) |
| **5** | **Authentication, Federation & Fine-Grained Authorization** | Password storage & credential stuffing, **OAuth 2.0 + PKCE**, **OIDC**, **JWT** pitfalls (`alg: none`, key confusion, revocation), RBAC vs. ABAC | **Passkeys / WebAuthn / FIDO2** (phishing-resistant origin-bound public-key auth), **SPIFFE/SPIRE** workload identity, **Google Zanzibar** (ATC 2019) ReBAC authorization graphs (SpiceDB/OpenFGA) | `OauthPkceWebauthnLab` (step through phishing failure on OTP vs. origin-bound WebAuthn defense) |
| **6** | **Software Vulnerability Classes, Fuzzing & Memory-Safety Engineering** | Cross-ref **Arch Ch 10** (Heartbleed/ROP/CET/MTE/CHERI); Integer overflows, Format strings, Deserialization RCE, **Command/JNDI Injection** | **Coverage-Guided Fuzzing** (**AFL++**, **libFuzzer**, **OSS-Fuzz**), Sanitizers (ASan/UBSan/MSan), **Memory-Safe Language Migration** (CISA/NSA guidance: Rust/Swift/Go/Safe C++), **Log4Shell (CVE-2021-44228)** forensics | `FuzzingCoverageLab` + **Log4Shell (2021)** & **Equifax Struts (2017)** |
| **7** | **Web & Cloud Security Architecture** | Same-Origin Policy (SOP), CORS, **XSS** (Stored/Reflected/DOM), **CSP**, **CSRF** (`SameSite`), **SSRF** (cloud metadata `169.254.169.254` → **Capital One 2019** → IMDSv2), SQLi | **Cloud IAM Least Privilege & Confused Deputy**, **Kubernetes Security** (RBAC, Pod Security Standards, Admission Controllers, eBPF Runtime Enforcement — Falco/Tetragon), **API Rate-Limiting & Secrets Management** (KMS Envelope Encryption, Vault dynamic creds) | `SsrfAndCspDefenseLab` + **Capital One SSRF (2019)** |
| **8** | **Hardware Roots of Trust, Side Channels & Confidential Computing** | Timing attacks, Power/EM DPA, **Constant-Time Crypto Programming** (no secret-dependent branches or table lookups), HSMs | Cross-ref **Arch Ch 10.3** (Spectre/Hertzbleed/SEV-SNP/TDX); **Remote Attestation Protocols** (DCAP/RATS), **Passkey Hardware Enclaves**, **Secure Multi-Party Computation (MPC)** & Threshold Signing | `ConstantTimeLeakLab` (detect secret bit leakage via non-constant-time `memcmp` timing histograms) |
| **9** | **Software Supply Chain Security & Incident Response** | Ken Thompson's *"Reflections on Trusting Trust"* (1984), Package-manager dependency confusion, CI/CD runner compromise | **SLSA** (Supply-chain Levels for Software Artifacts), **Sigstore** (Fulcio keyless signing + Rekor transparency log), **SBOMs** (SPDX/CycloneDX), **Reproducible Builds**; full forensics of **SolarWinds SUNBURST (2020)** & **XZ Utils (CVE-2024-3094)** | `SupplyChainProvenanceLab` (verify Sigstore/SLSA attestation chain & catch tampered build artifact) |
| **10** | **AI & LLM Security, Privacy & Adversarial ML *(2025–2026 Frontier)*** | Adversarial examples, Model Extraction, Membership Inference, Data Poisoning | **Direct & Indirect Prompt Injection** (control-plane vs. data-plane confusion — **CaMeL / Dual-LLM capability separation**), **Agentic Tool-Use Sandboxing** (confused-deputy exfiltration), **Jailbreaks & Guardrails**, **Differential Privacy & Federated Learning** | `IndirectPromptInjectionLab` (trace untrusted RAG doc hijacking an agent tool call & block via capability policy) |

---

### 4.4 Subject 9: Compilers & Programming Languages (`curriculum/compilers.md`) — 9 Chapters

*Design thesis: Move past toy recursive-descent parsers into **SSA/LLVM optimization**, **JIT & GC runtimes**, **Rust ownership/type theory**, and **MLIR/Triton AI compilers**.*

| Ch | Title | Classic Foundations | 2024–2026 Frontier & Production Systems | Interactive Lab / Incidents |
|---|---|---|---|---|
| **1** | **Compilation Pipeline, Frontends & Incremental Parsing** | Lexing (DFAs), LL(k) / LR(1) / LALR / **Pratt Precedence Parsing**, ASTs, Error Recovery | **Incremental & IDE-First Parsing**: **Tree-sitter** (GLR incremental), **rust-analyzer / Salsa** query-based demand-driven compilation, **LSP** architecture | `PrattParserAstLab` (step through Pratt binding powers & live AST construction) |
| **2** | **Type Systems, Polymorphism & Ownership Semantics** | Simply-Typed $\lambda$-calculus, **Hindley–Milner** (Algorithm W / Unification), Subtyping & Variance (co/contra/invariance), Algebraic Data Types & Pattern Exhaustiveness | **Affine/Linear Types & Rust Borrow Checker**: NLL (Non-Lexical Lifetimes), **Polonius**, **Stacked Borrows / Tree Borrows** & **RustBelt** (POPL 2018), **Effect Systems** (Koka/OCaml 5), **Gradual Typing** (TypeScript/Pyright) | `BorrowCheckerLifetimeLab` (step through MIR regions, shared vs. exclusive loans, and conflicting mutation errors) |
| **3** | **Intermediate Representations (IR) & Static Single Assignment (SSA)** | Three-Address Code, Control-Flow Graphs (CFGs), **Dominators & Dominance Frontiers**, **SSA Form** ($\phi$-nodes, Cytron et al. 1991), Basic Block Arguments | **Sea-of-Nodes** (Click 1995 — HotSpot C2, V8 TurboFan) vs. **CFG-based SSA** (LLVM IR, Cranelift, V8 Maglev/Turboshaft), **E-Graphs & Equality Saturation** (`egg` — Willsey et al., POPL 2021) | `SsaDominancePhiLab` (compute dominator tree, insert minimal $\phi$-nodes, propagate constants) |
| **4** | **Dataflow Analysis & Scalar/Loop Optimizations** | Lattice theory & Fixpoint iteration, Reaching Definitions, Liveness, **GVN / SCCP / LICM / DCE**, Alias Analysis, Inlining heuristics | **Undefined Behavior (UB) & Compiler Miscompilations** (why signed overflow & strict aliasing delete null checks — **Linux `tun_chr_poll` CVE-2009-1897**), **Alive2** SMT translation validation for LLVM, **PGO / AutoFDO / BOLT** post-link binary optimization | `DataflowFixpointLab` + **UB Null-Check Elimination CVE** |
| **5** | **Code Generation, Instruction Selection & Register Allocation** | Maximal Munch, Tree/DAG pattern matching, **Graph Coloring Register Allocation** (Chaitin–Briggs) vs. **Linear Scan** (Poletto & Sarkar 1999), Instruction Scheduling | **LLVM GlobalISel**, **Cranelift** fast single-pass/SSA regalloc (`regalloc2`), **Auto-Vectorization** (SLP & Loop Vectorizer) & why pointer aliasing blocks SIMD (`restrict`) | `InterferenceGraphColorLab` (build liveness interference graph, simplify/spill with $K$ registers) |
| **6** | **Virtual Machines, Bytecode Interpreters & Tiered JIT Compilers** | Stack vs. Register bytecode VMs, Dispatch loops (switch vs. computed-goto / threaded code), **Inline Caching (IC)** & **Hidden Classes / Shapes**, Deoptimization & OSR | **Multi-Tier JIT Pipelines**: **V8** (Ignition → Sparkplug → Maglev → TurboFan/Turboshaft), **HotSpot** (C1/C2/Graal), **Python 3.13+ Copy-and-Patch JIT** (Xu & Kjolstad, OOPSLA 2021 — zero-cost stencil compilation), **LuaJIT** trace compilation | `InlineCacheDeoptLab` (watch monomorphic → polymorphic → megamorphic IC transition & bailout deopt) |
| **7** | **Garbage Collection & Runtime Memory Management** | Reference Counting (and cycles), Mark-Sweep, Copying (Cheney), **Generational Hypothesis**, Write Barriers (Card Tables), Tri-Color Marking invariants | **Modern Sub-Millisecond Concurrent GCs**: **Java ZGC (Generational)** & **Shenandoah** (colored pointers / load barriers), **Go Concurrent Mark-Sweep** (pacing & write-barrier hybrid), **Orca/Perceus** Reference Counting (Koka/Swift/Lean) | `TriColorGcBarrierLab` (inject concurrent mutator pointer swap without barrier → lost object bug, then enable Dijkstra/Yuasa barrier) |
| **8** | **MLIR, Tensor Compilers & GPU Code Generation *(2024–2026 Frontier)*** | Polyhedral loop transformations (tiling, fusion, interchange), Operator Fusion (memory-bound → compute-bound) | **MLIR** (Lattner et al., CGO 2021 — multi-level dialects), **OpenAI Triton** (block-level GPU DSL lowering to PTX/AMDGPU), **PyTorch 2 `torch.compile` (TorchDynamo + AOTAutograd + TorchInductor)**, **XLA / OpenXLA**, **Mojo / Halide / TVM** | `OperatorFusionTileLab` (compare unfused HBM round-trips vs. fused SRAM-tiled Triton kernel) |
| **9** | **WebAssembly, Linkers & Reproducible Build Toolchains** | Static/Dynamic Linking, LTO / **ThinLTO**, Debug Info (DWARF), Cross-Compilation | **WebAssembly (Wasm)** bytecode validation & **WASI Component Model** (WIT interfaces), Ultra-fast parallel linkers (**mold**, **lld**, **wild**), **Bazel / Buck2** content-addressed hermetic builds & Reproducible Builds | `WasmStackValidationLab` |

---

### 4.5 Subject 10: Machine Learning & Systems for AI (`curriculum/ml-systems.md`) — 10 Chapters

*Design thesis: The definitive **Staff/Principal AI Infrastructure & ML Systems** curriculum — from first-principles autograd & Transformer arithmetic intensity through **2024–2026 frontier training (MoE, MLA, FP8/FP4, 3D/4D Parallelism)**, **LLM inference serving (vLLM, Disaggregated Prefill/Decode, Speculative Decoding)**, **Post-Training (RLHF/GRPO)**, and **Agentic Production Systems**.*

| Ch | Title | Classic Foundations | 2024–2026 Frontier & Production Systems | Interactive Lab / Failure Modes |
|---|---|---|---|---|
| **1** | **Computational Graphs, Autodiff & ML Hardware Roofline** | Tensors, Reverse-Mode Autodiff (Backprop), **PyTorch Dispatcher & Strided Views**, Operator FLOPs vs. Bytes (`Arithmetic Intensity`) | **Activation Checkpointing (Rematerialization)** memory-vs-compute math, **Mixed Precision Training** (FP32 master weights, BF16 dynamic range vs. FP16 loss scaling, **FP8** delayed/blockwise scaling, **NVFP4 / MXFP4**) | `MemoryBudgetAutogradLab` (calculate exact GB for weights, gradients, Adam states, and activations across BF16/FP8/checkpointing) |
| **2** | **Transformer Architecture Through a Systems Lens** | Attention ($Q K^T / \sqrt{d_k}$), $O(N^2)$ memory/compute wall, Pre-LN RMSNorm, SwiGLU, **RoPE** positional embeddings | **KV-Cache Memory Math** & Evolution: **MHA → MQA → GQA → DeepSeek Multi-Head Latent Attention (MLA)** (low-rank KV compression cutting cache >90%), **Sliding-Window / Hybrid State-Space Models (Mamba-2 / Jamba)** | `KvCacheAttentionLab` (sweep context length 4K→1M and compare MHA vs. GQA vs. MLA KV-cache GB & decode tok/s) |
| **3** | **GPU Kernel Optimization & FlashAttention** | GEMM tiling (shared memory, register blocking, Tensor Core MMA), Memory Coalescing, Warp Occupancy vs. Register Spilling | **FlashAttention 1 → 2 → 3** (Dao et al. 2022–2024: online Softmax tiling avoiding $O(N^2)$ HBM materialization, Hopper TMA async copy & WGMMA warp-specialization, FP8), **Ring Attention** (1M+ context across GPUs), **CUDA Graphs** eliminating Python launch overhead | `FlashAttentionTilingLab` (visualize standard $N\times N$ HBM traffic vs. tiled SRAM online-softmax blocks) |
| **4** | **Collective Communication & GPU Cluster Fabrics** | **AllReduce, AllGather, ReduceScatter, All-to-All**; Ring vs. Tree vs. Recursive Halving-Doubling bandwidth/latency formulas | **NCCL** internals, **NVLink / NVSwitch** scale-up vs. **InfiniBand / RoCEv2 / UEC** scale-out topologies, **Overlap of Compute & Comm** (Async Tensor Parallel, **DeepSeek DualPipe** bidirectional pipeline overlap) | `CollectiveCommTopologyLab` (simulate Ring vs. Tree AllReduce latency & NVLink vs. IB bottleneck) |
| **5** | **Distributed Pre-Training at 10,000+ GPU Scale** | Data Parallelism (DDP), **ZeRO-1/2/3 & PyTorch FSDP2**, **Tensor Parallelism (Megatron-LM)**, **Pipeline Parallelism** (GPipe, 1F1B, Interleaved) | **Context Parallelism (CP)**, **Expert Parallelism (EP)** for **Sparse Mixture-of-Experts (MoE)** (router load balancing, token dropping vs. DeepSeek auxiliary-loss-free balancing, All-to-All dispatch), **Scaling Laws** (Kaplan → **Chinchilla** compute-optimal → inference-aware overtraining), **Cluster Fault Tolerance** (stragglers, **Meta Llama-3 16K H100 outage/checkpointing lessons**, async in-memory checkpointing) | `Parallelism3dSimulatorLab` (configure DP×TP×PP×EP on 1,024 GPUs; inspect MFU, bubble fraction, and comm overhead) |
| **6** | **LLM Inference Serving: Prefill, Decode & Scheduling** | **Prefill (Compute-Bound)** vs. **Decode (HBM-Bandwidth-Bound)** physics, **TTFT**, **ITL/TPOT**, **Goodput** | **Continuous (Iteration-Level) Batching** (Orca, OSDI 2022), **PagedAttention / vLLM** (SOSP 2023 — virtual-memory block tables eliminating KV fragmentation), **Prefix Caching (RadixAttention / SGLang)**, **Chunked Prefill**, **Prefill/Decode Disaggregation** (**DistServe**, OSDI 2024; Mooncake KV-transfer pools) | `LlmServingSchedulerLab` (inject long-prefill + short-decode requests; observe head-of-line ITL spikes fixed by Chunked Prefill & P/D Disaggregation) |
| **7** | **Inference Acceleration: Quantization, Speculative Decoding & Pruning** | Post-Training Quantization (PTQ) vs. QAT, Per-Tensor vs. Per-Channel/Group quantization, Weight-Only (`W4A16`) vs. Weight+Activation (`W8A8`) | **AWQ / GPTQ / SmoothQuant / FP8 / FP4** (outlier channel handling), **Speculative Decoding** (draft model + parallel target verification preserving exact distribution — Leviathan et al. 2023), **Medusa / EAGLE / Multi-Token Prediction (MTP)**, **KV-Cache Quantization & Compression** | `SpeculativeDecodingLab` (tune draft acceptance rate $\alpha$ and lookahead $k$ to see exact speedup vs. wasted FLOPs) |
| **8** | **Post-Training, Alignment, Reasoning & RL Infrastructure** | Supervised Fine-Tuning (SFT), **LoRA / QLoRA / DoRA** parameter-efficient tuning, Reward Modeling | **RLHF (PPO)** vs. **DPO** vs. **GRPO / Verifiable-Reward RL (DeepSeek-R1 / o1-style reasoning)**, **Test-Time Compute Scaling**, **RL Systems Architecture** (Actor/Rollout inference engine + Trainer weight-sync bottleneck, async off-policy RL — OpenRLHF/veRL) | `RlPostTrainingPipelineLab` (trace GPU allocation split between rollout generation & policy updates) |
| **9** | **Retrieval (RAG), Structured Generation & Agentic Systems Infrastructure** | Embedding pipelines, Bi-Encoder vs. Cross-Encoder reranking, Hybrid Search bridge (DB Ch 11) | **Constrained / Structured Decoding** (FSM/CFG token masking — **XGrammar / Outlines / llguidance** zero-overhead jump-forward), **MCP (Model Context Protocol)** tool execution, **Sandboxed Code Execution** (Firecracker/Wasm/gVisor for coding agents), **Durable Agent Loops** (Temporal bridge), **Context Engineering & Compaction** | `ConstrainedDecodingMaskLab` (watch JSON-schema FSM mask logits step-by-step with zero invalid tokens) |
| **10** | **Production ML Ops, Evaluation, Observability & Failure Modes *(Capstone)*** | Offline vs. Online metrics, Data/Concept Drift, Feature Stores, A/B & Interleaving Experiments, Shadow Deployments | **LLM-as-a-Judge & Contamination-Resistant Evals**, **Silent Model Degradation** (quantization/kernel nondeterminism, tokenizer/chat-template bugs), **GPU Fleet Telemetry** (DCGM, MFU, XID hardware errors, silent NaN/grad-norm spikes), **Cost/Token Unit Economics** | `AiFleetUnitEconomicsLab` + **Real-World AI Failures** (silent chat-template drift, Llama-3 H100 failure taxonomy, KV-cache OOM cascades) |

---

## 5. Master Map of Famous Real-World Incidents & CVEs

Every incident below is verified and mapped to **one exact primary chapter** so it anchors theory in memorable production reality:

| Incident / CVE | Year | Primary Home | Core Technical Lesson |
|---|---|---|---|
| **Intel Pentium FDIV Bug** | 1994 | **Arch Ch 11.2** | SRT division lookup-table omission; catalyst for formal RTL equivalence verification |
| **Mars Pathfinder Priority Inversion** | 1997 | **OS Ch 3.2** *(already covered)* | Unbounded priority inversion fixed by Priority Inheritance Protocol (PIP) |
| **Linux `tun_chr_poll` Null-Check UB (CVE-2009-1897)** | 2009 | **Compilers Ch 4** | GCC eliminated null check after pointer dereference under C Undefined Behavior → kernel priv-esc |
| **Sony PS3 ECDSA Nonce Reuse** | 2010 | **Security Ch 2** | Constant $k$ in ECDSA signatures allowed trivial algebraic extraction of Sony's private signing key |
| **HashDoS (CVE-2011-4885)** | 2011 | **Algorithms Ch 3** | Predictable hash seeds turned $O(1)$ hash tables into $O(N^2)$ CPU DoS → SipHash keyed hashing |
| **Knight Capital $440M Deployment Skew** | 2012 | **Dist Ch 10.1** | 1 of 8 servers missed rollout, re-activating dead flag `Power Peg`; config consistency & kill switches |
| **Heartbleed (CVE-2014-0160)** | 2014 | **Arch Ch 10.1** *(blueprinted)* | Missing length check in OpenSSL Heartbeat `memcpy` leaking 64 KiB heap; fixed by bounds/MTE/CHERI |
| **Mirai Botnet → Dyn DNS Outage** | 2016 | **Net Ch 8.2** | IoT botnet DNS amplification + reflection taking down major US websites; Anycast + rate-limiting |
| **Dirty COW (CVE-2016-5195)** | 2016 | **OS Ch 4.2** | Kernel `get_user_pages` / COW race allowing unprivileged writes to read-only `mmap` files |
| **GitLab Primary DB Deletion** | 2017 | **DB Ch 8.2 / 11.3** | Accidental `rm -rf` on primary + unverified backups & broken replication lag recovery |
| **AWS S3 US-EAST-1 Outage** | 2017 | **Dist Ch 10.2** | Typo removed index/placement subsystems; slow cold-start recovery & blast-radius cell isolation |
| **Spectre / Meltdown (CVE-2017-5753/5715/5754)** | 2018 | **Arch Ch 3.3 & 10.3** *(covered)* | Speculative out-of-order execution leaking kernel/cross-process memory via cache side channels |
| **GitHub MySQL 43-Second Partition** | 2018 | **Dist Ch 10.2** | Brief WAN partition triggered automated failover & split-brain write reconciliation |
| **Cloudflare WAF ReDoS Outage** | 2019 | **Algorithms Ch 7** | Single regex with `.*.*` caused catastrophic backtracking exhausting 100% CPU globally |
| **Capital One Cloud SSRF Breach** | 2019 | **Security Ch 7** | Reverse-proxy SSRF queried AWS IMDSv1 (`169.254.169.254`) stealing IAM credentials → IMDSv2 |
| **AWS Kinesis Thread-Limit Outage** | 2020 | **Dist Ch 10.2** | Fleet OS thread-limit exhaustion triggered a classic metastable retry & cache-miss feedback loop |
| **SolarWinds SUNBURST** | 2020 | **Security Ch 9** | Compromised build server injected backdoor into legitimately signed DLLs → SLSA & Sigstore |
| **Meta / Facebook Global BGP + DNS Outage** | 2021 | **Net Ch 8.2** | Backbone command withdrew BGP routes to authoritative DNS, locking engineers out of recovery tools |
| **Log4Shell (CVE-2021-44228)** | 2021 | **Security Ch 6** | Untrusted log input evaluated JNDI LDAP lookups → universal RCE; data-vs-code separation |
| **Dirty Pipe (CVE-2022-0847)** | 2022 | **OS Ch 6.2** | Uninitialized `PIPE_BUF_FLAG_CAN_MERGE` flag let unprivileged users overwrite read-only page cache |
| **Hertzbleed (CVE-2022-24436)** | 2022 | **Arch Ch 10.3** *(blueprinted)* | DVFS power throttling turned constant-time crypto into frequency-measurable key-recovery attack |
| **Downfall (CVE-2022-40982) & Zenbleed (CVE-2023-20593)** | 2023 | **Arch Ch 10.3** *(blueprinted)* | Vector register file speculative/microarchitectural leaks across privilege/SMT boundaries |
| **HTTP/2 Rapid Reset DDoS (CVE-2023-44487)** | 2023 | **Net Ch 8.1** | `HEADERS` + immediate `RST_STREAM` bypassed concurrency limits at 398M RPS |
| **XZ Utils Backdoor (CVE-2024-3094)** | 2024 | **Security Ch 9** + **OS Ch 2.4** | Multi-year maintainer takeover + build-time test-fixture injection hijacking `sshd` via glibc IFUNC |
| **CrowdStrike Falcon Kernel BSOD** | 2024 | **OS Ch 10.1** | OOB read in ring-0 Windows driver (`csagent.sys`) crashed ~8.5M hosts → eBPF/verifier/staged rollout |
| **Meta Llama-3 16K H100 Training Failures** | 2024 | **ML Systems Ch 5** | Empirical taxonomy (419 unexpected interruptions in 54 days: 30% GPU HBM3, 17% GPU SRAM, NVLink/NIC) |

---

## 6. Recommended Execution Sequence (Maximum Staff/Principal ROI)

Build in **four disciplined waves** so every release delivers immediate, high-leverage value without blocking on lower-priority niche topics:

### Wave 1 — Complete Current Active Wave & High-ROI Existing Subject Upgrades (`P0`)
1. **Finish In-Flight Work:** Land **DB Ch 9–10**, **Arch Ch 9–10**, and **Computer Networks Ch 5–8** (incorporating the Ch 7–8 insertions for BGP EVPN, HTTP/2 Rapid Reset, and Meta/Cloudflare/Mirai postmortems *before* Ch 7–8 are authored).
2. **Distributed Systems Ch 9–10 (`P0`):** CRDTs/CALM, Durable Execution (Temporal), BFT (PBFT/HotStuff/Mysticeti), Control Planes/Reconcilers, Chandy–Lamport & OTel Tracing. *(Biggest missing Staff/Principal system-design topics in the active 4 subjects.)*
3. **Operating Systems Ch 10 + 3 Insertions (`P0`):** Heterogeneous GPU/CXL OS management, Kernel Extension Safety (CrowdStrike BSOD + BPF LSM + Wasm/gVisor), Verified Boot, plus XZ Utils IFUNC (Ch 2.4) & Dirty COW/Dirty Pipe (Ch 4.2/6.2).

### Wave 2 — Highest-Demand Frontier Phase 3 Subjects (`P0`)
4. **Subject 10: Machine Learning & Systems for AI (10 Chapters):** Immediate 2025–2026 Principal-engineer differentiator (FlashAttention-3, vLLM/PagedAttention, Disaggregated Prefill/Decode, MoE/MLA/FP8/FP4, RLHF/GRPO, Agentic Infra). Directly leverages Arch Ch 7 & 9 and Net Ch 7.2.
5. **Subject 8: Cryptography & Computer Security (10 Chapters):** Post-Quantum (NIST FIPS 203/204/205), Passkeys/WebAuthn, Zanzibar, Supply Chain (SLSA/Sigstore/XZ/SolarWinds), and AI/LLM Security. Directly leverages Arch Ch 10 and Net Ch 6 & 8.
6. **Subject 7: Concurrency & Parallel Computing (8 Chapters):** C++11/20 memory models, Hazard Pointers/EBR, Go GMP / Tokio / Java Loom, Thread-per-Core, GPU parallel primitives, and Loom/TLA+. Directly leverages Arch Ch 6 and OS Ch 5.

### Wave 3 — Remaining Specialized Upgrades to Subjects 4–5 (`P1`)
7. **Databases Ch 11 (`P1`):** Lucene/BM25 + Hybrid Vector RRF, Gorilla/Prometheus TSDB, Graph engines, Debezium CDC / Online DDL, SQLite/DuckDB & Neon/Dolt CoW branching.
8. **Computer Networks Ch 9 (`P1`):** gRPC/Protobuf/FlatBuffers, WebRTC/SRTP/SFU/GCC, CDN Edge Compute, and 5G SA / Starlink LEO satellite physics.

### Wave 4 — Remaining Phase 3 Subjects & Hardware Polish (`P1` → `P2`)
9. **Subject 9: Compilers & Programming Languages (9 Chapters, `P1`):** SSA/LLVM, Rust Borrow Checker/Polonius, Tiered JITs/Copy-and-Patch, Concurrent GCs (ZGC/Shenandoah), and **MLIR/Triton/torch.compile** (tying together Arch + ML Systems).
10. **Subject 6: Algorithms & Data Structures (9 Chapters, `P1`):** Hardware-aware SwissTable/pdqsort, Contraction Hierarchies, Max-Flow/Dinic, Zstd/ReDoS, Ribbon/HLL/DDSketch probabilistic structures, and HNSW/high-dimensional theory.
11. **Computer Architecture Ch 11 (`P2`):** FPGAs/DSPs/Edge NPUs, Real-Time DCLS/WCET, Formal HW Verification (Pentium FDIV), Fleet Silent Data Corruption (SDC), and HBM4/CXL 3.1/CoWoS-L packaging.
