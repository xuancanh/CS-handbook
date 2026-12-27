# CS Handbook — 10-Area Master Subject Catalog & Staff/Principal Roadmap

Organized into **10 canonical Computer Science Subject Areas (54 Handbooks)** while holding our **6-Stage Full-Spectrum Coverage Standard** (Basics → Formal Theory → Core Mechanisms/Internals → Advanced → 2024–2026 SOTA → Real-Life Staff/Principal Production Applications), bespoke interactive GSAP/React labs, famous real-world CVEs/outages, and **zero artificial chapter-count limits** (see [CURRICULUM_DEPTH_AND_BASICS_AUDIT.md](CURRICULUM_DEPTH_AND_BASICS_AUDIT.md) and [CURRICULUM_MISSING_CHAPTERS_AUDIT.md](CURRICULUM_MISSING_CHAPTERS_AUDIT.md)).

---

## Active Subjects Overview (27 Live · 237 Chapters Across 10 Areas · 29/29 `P0`s Closed)

All 27 active handbooks (including Milestone A housekeeping + Wave-1 `P0`s, Concurrency dedup, and Milestone B Wave-2 `P0` expansions) are live in `src/content/registry.ts` (`Discrete Math 8`, `Linear Algebra 7`, `Prob & Stat 8`, `Optimization 7`, `Info Theory 6`, `Data Structures 11`, `Algorithms 14`, `Formal Methods 7`, `PL Semantics 7`, `Compilers 8`, `Computer Architecture 11`, `Operating Systems 11`, `Concurrency 9`, `Parallel Computing 8`, `Computer Networks 10`, `Distributed Systems 10`, `System Design 8`, `Cloud Computing 8`, `Databases 11`, `Information Retrieval 7`, `Software Testing 6`, `Performance Engineering 6`, `Web Development 7`, `Cryptography 10`, `Computer Security 10`, `ML & Systems for AI 13`, `Quantum Computing 9`).

| Area | Expanded Flagship Subject | Chapters | 6-Stage Coverage Summary |
|---|---|---:|---|
| **02 · Algorithms & Theory** | **Data Structures** | 11 | Linear/Linked/LRU + Cache lines & AoS/SoA/Roaring Bitmaps, Core Hashing + SIMD SwissTable & XOR/Ribbon Filters, BST/AVL/RB + In-RAM B-Trees/Eytzinger & ART, **SkipLists/Treaps/Splay Trees**, Heaps/Tries/Graphs/DSU + Timing Wheels/Fenwick/Lazy Segment Trees, HAMTs & Prolly Trees, Jacobson Rank/Select/Wavelet Trees/CSR/HyperLogLog++ |
| **02 · Algorithms & Theory** | **Algorithms** | 14 | Sorting/Linear Sort/Binary Search/DFS-BFS/Topo/Tarjan SCCs, Amortized/potential & Union–Find, FFT/NTT & Introselect, DP state opt, Matroids, A* & Contraction Hierarchies, Dinic max-flow, Suffix Arrays/zstd/RE2, **Online Algorithms & Competitive Analysis**, Streaming sketches, External-Memory/vEB, **LP Relaxations/Primal-Dual & Randomized Rounding**, NP-completeness + HNSW/DiskANN, and Formal Complexity Theory (Hierarchies/Savitch/PH/IP=PSPACE/PCP/`ETH`/`SETH`) |
| **03 · Programming Languages** | **Compilers** | 8 | Formal grammars/CFG/PDA & automata basics, Zero-copy/SIMD lexing & Pratt/LR parsing + Rowan CSTs, Semantic analysis/HM inference/ABI layouts, SSA Dominance Frontiers & GVN/SCCP/SROA, **Loop Transformations/Dependence/Polyhedral (`ISL`/MLIR affine)**, SelectionDAG/Chaitin–Briggs Graph Coloring/ThinLTO/BOLT, Tiered JITs/Inline Caches/OSR & ZGC colored pointers, MLIR/XLA/TorchInductor/Triton & Wasm Cranelift |
| **04 · Systems** | **Operating Systems** | 11 | LDE, ELF/IFUNC/IPC, EEVDF/`sched_ext`, VM/TLB/Allocators, RCU/Futex, VFS/`blk-mq`, Networking/`io_uring`, Kernel Arch/Containers/Cilium, **Virtualization & Hypervisors (Popek–Goldberg, VT-x/VMCS/KVM, 2D EPT/VPID, virtio/VFIO/SR-IOV, Live Migration & SEV-SNP/TDX)**, eBPF/Observability, Heterogeneous GPU/CXL & Cross-OS Integrity |
| **04 · Systems** | **Computer Architecture** | 11 | Data Rep/IEEE 754/Digital Logic, Pipelining, TAGE/Spectre, Tomasulo/ROB, Caches/DRAM/Rowhammer, MESI/Consistency, **I/O Fabrics (PCIe/CXL/AXI, MSI-X, DDIO, IOMMU)**, SIMD/GPU/Roofline, TMA/Chiplets/CXL, AI Accelerators & Quantum QEC, Heartbleed/ROP & Silicon Security (CET/PAC/MTE/CHERI/SEV-SNP) |
| **04 · Systems** | **Concurrency** | 9 | Linearizability & Herlihy Consensus Hierarchy, SC-DRF/x86-TSO/ARM64 `LDAPR`, NUMA locks, **STM/HTM & Opacity**, Lock-Free/SMR, **Concurrent Hash Tables/SkipLists/OLC**, Concurrent Task Schedulers (Chase–Lev, Go GMP, Tokio, Java VT), CSP/Actors/Rust `Pin`/`io_uring`, FastTrack/Loom/TLA+/DST |
| **05 · Networks & Distribution** | **Computer Networks** | 10 | Packet Switching/BDP, Physical Layer L1 (NRZ/PAM4/QAM/OFDM/Shannon–Hartley/DWDM/FEC), Ethernet/ARP/VLAN/LACP/Wi-Fi 7, IP/CIDR/IPv6/OSPF/BGP/RPKI/ASPA, UDP/TCP/SACK/RACK/Sockets, AIMD/Bufferbloat/CUBIC/BBR/DCTCP/AccECN, DNS/TLS 1.3 (PKI/ECH/PQ)/HTTP/2/QUIC/MP-QUIC, Clos/DSR/VXLAN-EVPN/AI RoCEv2 & UEC, **SDN & Programmable Data Planes (OpenFlow, ONOS/OVN, OVS, B4/SWAN, Andromeda/Nitro, P4/INT & Formal Verification)**, eBPF/XDP DDoS & Outages, gRPC/SBE, WebRTC/MoQ, CDN Edge & 5G/Starlink LEO/SRv6 |
| **05 · Networks & Distribution** | **Distributed Systems** | 10 | Partial Failure/Idempotency, Clocks/HLC/TrueTime, Quorums/Linearizability/CAP, Broadcast Hierarchy (Total-Order ≡ Consensus), Raft/Paxos, 2PC/Sagas/Spanner/Calvin, Sharding/SWIM/Fencing, Kafka/Dynamo/S3/FDB, Tail Latency & Metastable Failures, Durable Execution/CRDTs/BFT (HotStuff/DAG-BFT), Control Planes/Reconcilers/Chandy–Lamport/OTel & Outage Forensics |
| **05 · Networks & Distribution** | **System Design** | 8 | Design Framework & Storage Engine Selection Matrix, BOE/Little's Law & Tail-at-Scale Hedging, gRPC/Expand–Contract/Idempotency/Outbox CDC, Cache Stampedes/Hot Keys & Multi-Region Active-Active, Async Queues vs Event Logs/Sagas/Temporal, Rate Limiting/Adaptive Load Shedding & Shuffle-Sharded Cells, and 8 Worked End-to-End Staff Case Studies |
| **05 · Networks & Distribution** | **Cloud Computing** | 8 | Cloud Foundations/Regions/AZs, AWS Nitro/VPCs, EBS/S3/EFS Storage Tiers, L4/L7 LBs/Anycast/CDN/Service Mesh, Serverless FaaS/V8 Isolates/GPU Batch, Kubernetes Control Plane (API/etcd/scheduler/CNI/CSI), IaC/GitOps/IAM/OTel, Autoscaling/Karpenter/FinOps/DR |
| **06 · Data Management** | **Databases & Storage Engines** | 11 | **Relational Modeling/SQL Mastery/Windows/Bitemporal Schemas**, Slotted Pages/Buffer Pool, B+Trees/B-Link, LSM/Bloom/Parquet, 2PL/MVCC/SSI, WAL/ARIES/Aurora, Vectorized/JIT/Morsel Joins, Optimizer/EXPLAIN/Security, NewSQL (Spanner/CockroachDB/TiDB/FDB/Calvin), Lakehouses & AI Vector DBs |
| **06 · Data Management** | **Information Retrieval** | 7 | Boolean/TF-IDF & Cranfield/NDCG eval, Text analysis/FSTs/Roaring Bitmaps, BM25/WAND/BMW, **`SPIMI`/`BSBI` Index Construction, Merging & Distributed Search**, Crawling/SimHash/PageRank, Query Intent/SymSpell/LambdaMART LTR, Hybrid Vector/RRF/ColBERT |
| **08 · Security & Privacy** | **Cryptography** | 10 | Perfect Secrecy & IND-CPA/CCA2, SHA-3/AES-GCM/Argon2id, RSA-OAEP & X25519, Signatures/CT, TLS 1.3/Noise/Double Ratchet, NIST PQC, **Dedicated ZKP (Pairings/SNARKs/STARKs/zkVMs)**, **Dedicated MPC/Threshold/`PSI`/`PIR`/`ORAM`**, **Dedicated FHE (RLWE/`TFHE` Blind Rotation)**, Side-Channels/KMS |
| **08 · Security & Privacy** | **Computer Security** | 10 | STRIDE/BeyondCorp, WebAuthn/OAuth 2.1/SPIFFE, Capabilities/Zanzibar, Memory Safety/CET/PAC/MTE, Web Sec (SOP/SSRF/Smuggling), **API Security/Deserialization/`SSTI`/`TOCTOU` Races**, Cloud IAM/K8s/Nitro, SLSA/Sigstore/XZ, Detection & IR, **Dedicated AI/LLM/Agentic Security (`CaMeL`)** |
| **09 · Artificial Intelligence** | **ML & Systems for AI** | 13 | **Classical ML/Linear/GBDTs (`XGBoost`/`LightGBM`)/Unsupervised & Statistical Learning/PAC-VC/Double Descent/Feature Stores/MLOps**, Tensors/Autodiff/AdamW, Transformers/RoPE/GQA/KV-Cache Roofline, FlashAttention-1/2/3 & Triton/CUDA Graphs, FP8/FP4/AWQ/GPTQ/QLoRA, 3D/4D Distributed Training, Sparse MoE & DeepSeek MLA/SSMs, vLLM PagedAttention & Disaggregated Serving, Speculative Decoding (EAGLE) & RadixAttention, **Multimodal VLM EPD / Diffusion (`DiT`) / Sparse RecSys (`DLRM`) Serving**, RLHF/DPO/GRPO, Agentic Infra/MCP/Evals |

---

## Full 10-Area Catalog (All 54 Handbooks — Registry & Unconstrained Syllabi)

> See [CURRICULUM_MISSING_CHAPTERS_AUDIT.md](CURRICULUM_MISSING_CHAPTERS_AUDIT.md) for identified missing chapters across all 27 active handbooks and full unconstrained chapter outlines for all 27 planned Tier-2 handbooks.

### 01 · Mathematics *(7 Handbooks — 5 Active)*
- **Active Today:**
  - **Discrete Mathematics** *(8 Ch)* — Logic, induction/structural proofs, sets/posets/lattices, combinatorics, modular number theory (crypto), **algebraic structures, polynomial rings & finite fields ($\mathbb{F}_p, \mathbb{F}_{2^k}$)**, graph theory, recurrences & asymptotics.
  - **Linear Algebra** *(7 Ch)* — Gaussian elimination/rank-nullity/determinants, vector spaces, orthogonality, eigendecomposition, **complex spaces/Schur/Jordan canonical forms & matrix functions ($e^{At}$)**, SVD/low-rank LoRA & KV-cache factorizations, matrix calculus/Kronecker/sparse iterative solvers (`CG`/`GMRES`).
  - **Probability & Statistics** *(8 Ch)* — Combinatorial probability/PDF/CDF/joint basics, heavy-tail distributions, Markov chains, M/M/1 & M/G/1 queueing bounds, **parametric estimation theory, exponential families & GLMs**, Bayesian conjugate inference/MCMC, sequential testing & A/B pitfalls, regression diagnostics.
  - **Optimization** *(7 Ch)* — Multivariate gradients/Hessians/line search, convexity, KKT optimality, linear/integer programs, **conic optimization (`QP`/`SOCP`/`SDP`/`DCP`)**, **operator splitting, `ADMM`, `FISTA` & Frank–Wolfe**, SGD/AdamW/Muon, `SVRG`, Mirror Descent & escaping saddles.
  - **Information Theory** *(6 Ch)* — Discrete entropy & log-sum bounds, Shannon entropy, KL divergence, ANS/LZ source coding, **entropy rates, Markov sources & universal coding (`LZ`/`LLM`)**, channel capacity & RS/LDPC FEC, Rate–Distortion lossy compression (`JPEG`/`Opus`) & differential entropy.
- **Tier 2 (Planned · Unconstrained Syllabus):** *Calculus*, *Numerical Computing* (IEEE 754, BF16/FP8/FP4 error, conditioning, LU/QR, online softmax stability).

### 02 · Algorithms and Theory *(5 Handbooks — 3 Active)*
- **Active Today:** **Data Structures (11 Ch)**, **Algorithms (14 Ch)**, **Formal Methods (7 Ch)** — propositional/predicate proofs, TLA+, Alloy, SMT/Z3 solvers, temporal logic, inductive verification, **Separation Logic & Iris CSL**, **Lean 4 / Rocq interactive theorem proving**, and Staff distributed verification case studies.
- **Tier 2 (Planned · Unconstrained Syllabus):** *Theory of Computation* (finite automata/CFG/TM/decidability/complexity/IP & PCP), *Computational Geometry* (robust predicates, Delaunay/Voronoi, R-trees, BVH/PostGIS/H3).

### 03 · Programming Languages *(5 Handbooks — 2 Active)*
- **Active Today:** **Compilers (8 Ch)**, **Programming Language Semantics (7 Ch)** — BNF syntax/substitution, operational semantics, **denotational semantics & domain theory**, Hindley–Milner type systems, **System F, recursive/existential & dependent/refinement types (`Verus`/`F*`)**, dynamic dispatch/Rust borrow checker/Stacked Borrows, effect systems & gradual typing.
- **Tier 2 (Planned · Unconstrained Syllabus):** *Programming Fundamentals*, *Functional Programming* (ADTs, laziness, monads, HAMTs, effects), *Object-Oriented Design* (SOLID, GoF, DDD, evolvable APIs).

### 04 · Systems *(7 Handbooks — 4 Active)*
- **Active Today:** **Operating Systems (11 Ch)**, **Computer Architecture (11 Ch)**, **Concurrency (9 Ch)**, **Parallel Computing (8 Ch)** — Threads/SIMD/false sharing, Work–Span/USL, `PRAM`/`BSP`/`LogP`, Primitives/Work-Stealing, OpenMP/Rayon/NUMA/stencils, Parallel Graph Engines, GPU SIMT/Roofline, Distributed MPI & collectives.
- **Tier 2 (Planned · Unconstrained Syllabus):** *Digital Logic*, *Systems Programming* (ELF, POSIX signals/FDs, `io_uring`, zero-copy IPC, `gdb`/`strace`), *Storage Systems* (Flash FTL, NVMe/ZNS, RAID/EC, CoW FS, Ceph/S3).

### 05 · Networks and Distribution *(5 Handbooks — 4 Active)*
- **Active Today:** **Computer Networks (10 Ch)**, **Distributed Systems (10 Ch)**, **System Design (8 Ch)**, **Cloud Computing (8 Ch)**.
- **Tier 2 (Planned · Unconstrained Syllabus):** *Blockchain Systems* (Merkle/UTXO, Nakamoto vs Tendermint/HotStuff, EVM/Move, ZK/Optimistic rollups, MEV & contract security).

### 06 · Data Management *(5 Handbooks — 2 Active)*
- **Active Today:** **Databases & Storage Engines (11 Ch)**, **Information Retrieval (7 Ch)**.
- **Tier 2 (Planned · Unconstrained Syllabus):** *Data Engineering* (serialization, Spark/DuckDB, Debezium/Flink streaming, Iceberg, orchestration, Arrow/petabyte ops), *Data Science* (EDA, power, causal DID/IV, CUPED A/B), *Data Visualization* (marks/channels, HdrHistogram/uncertainty, WebGL, SRE dashboards).

### 07 · Software Engineering *(7 Handbooks — 3 Active)*
- **Active Today:**
  - **Performance Engineering** *(6 Ch)* — Latency/throughput/USE-RED basics, allocators & disk profiling, HdrHistogram & coordinated omission, CPU/off-CPU flame graphs, TMA/eBPF, open-loop load testing & fleet profiling.
  - **Software Testing** *(6 Ch)* — EP/BVA & unit anatomy, integration/contracts/E2E, mutation & property-based testing, fuzzing (AFL++/libFuzzer), Deterministic Simulation Testing (DST), `TSan`/`Loom` & CI merge queues.
  - **Web Development** *(7 Ch)* — HTML/CSS/DOM basics, JS closures/signals/React Compiler, Blink/Gecko DOM/layout/compositor, event loop & V8 JIT/GC, Core Web Vitals, HTTP caching/SSR, WCAG 2.2 AA/SSE/WebRTC.
- **Tier 2 (Planned · Unconstrained Syllabus):** *Developer Tools* (Shell, Git DAG, SAT lockfiles, Bazel/Buck2, `rr`/LSP, Hermetic CI), *Software Engineering* (RFCs/ADRs, API compatibility, Trunk/Flags, Strangler migrations, Postmortems), *Human–Computer Interaction*, *Mobile Development* (iOS/Android, Compose/SwiftUI, 120 Hz, offline SQLite, battery).

### 08 · Security and Privacy *(3 Handbooks — 2 Active)*
- **Active Today:** **Cryptography (10 Ch)**, **Computer Security (10 Ch)**.
- **Tier 2 (Planned · Unconstrained Syllabus):** *Ethics and Privacy* (ethics, $(\epsilon,\delta)$-differential privacy, DP-SGD, fairness impossibility, provenance & energy).

### 09 · Artificial Intelligence *(5 Handbooks — 1 Active)*
- **Active Today:** **Machine Learning & Systems for AI (13 Ch)**.
- **Tier 2 (Planned · Unconstrained Syllabus):** *Artificial Intelligence* (A*, CSP/SAT, MCTS, MDPs, symbolic planning), *Deep Learning* (MLPs, ResNets, AdamW/Muon, CNN/ViT/SSM, Diffusion/Flow Matching, Chinchilla scaling), *Natural Language Processing* (BPE, embeddings, Attention/RoPE, decoding, long-context), *Computer Vision* (filtering, epipolar geometry, ViT/DETR, SAM/CLIP, NeRF/3DGS).

### 10 · Specialized Computing *(5 Handbooks — 1 Active)*
- **Active Today:** **Quantum Computing** *(9 Ch — extends Arch Ch 9)* — Complex linear algebra/tensor products, Dirac states, Bloch sphere, entanglement/Grover, QFT/Shor, **FTQC Hamiltonian Simulation/QAE/QSVT**, decoherence noise/Surface & qLDPC codes, **Quantum Information/Nonlocality/`QKD`**, NISQ (`VQE`/`QAOA`) & physical modalities, and **Quantum Complexity (`BQP`/`QMA`/Query Bounds)**.
- **Tier 2 (Planned · Unconstrained Syllabus):** *Signal Processing* (Nyquist, LTI, FFT/windows, FIR/IIR, wavelets/OFDM/Opus), *Computer Graphics* (transforms, rasterization, PBR, ray tracing/BVH, Vulkan/mesh shaders), *Embedded Systems* (MMIO/linkers, DMA, SPI/I2C/CAN, RTOS/WCET, OTA/watchdogs), *Robotics* (SE(3), IK, EKF/factor-graph SLAM, RRT*, LQR/MPC, VLA/sim-to-real).
