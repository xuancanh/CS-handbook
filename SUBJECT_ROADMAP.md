# CS Handbook — 10-Area Master Subject Catalog & Staff/Principal Roadmap

Organized into **10 canonical Computer Science Subject Areas (54 Handbooks)** while holding our **6-Stage Full-Spectrum Coverage Standard** (Basics → Formal Theory → Core Mechanisms/Internals → Advanced → 2024–2026 SOTA → Real-Life Staff/Principal Production Applications), bespoke interactive GSAP/React labs, famous real-world CVEs/outages, and zero 3-chapter stubs (see [CURRICULUM_DEPTH_AND_BASICS_AUDIT.md](CURRICULUM_DEPTH_AND_BASICS_AUDIT.md)).

---

## Active Subjects Overview (27 Live · 209 Chapters Across 10 Areas — P1 + P2 Complete)

All 15 flagship & expanded books plus all 12 Tier-1 books (including Milestone 1 & Milestone 2 Priority-2 expansions and all 4-Persona audits) are live active in `src/content/registry.ts` (`Discrete Math 7`, `Linear Algebra 6`, `Prob & Stat 7`, `Optimization 5`, `Info Theory 5`, `Data Structures 10`, `Algorithms 12`, `Formal Methods 5`, `PL Semantics 5`, `Compilers 7`, `Computer Architecture 10`, `Operating Systems 11`, `Concurrency 8`, `Parallel Computing 6`, `Computer Networks 10`, `Distributed Systems 10`, `System Design 8`, `Cloud Computing 8`, `Databases 10`, `Information Retrieval 6`, `Software Testing 6`, `Performance Engineering 6`, `Web Development 7`, `Cryptography 8`, `Computer Security 8`, `ML & Systems for AI 12`, `Quantum Computing 6`).

| Area | Expanded Flagship Subject | Chapters | 6-Stage Coverage Summary |
|---|---|---:|---|
| **02 · Algorithms & Theory** | **Data Structures** | 10 | Linear/Linked/LRU + Cache lines & AoS/SoA/Roaring Bitmaps, Core Hashing + SIMD SwissTable & XOR/Ribbon Filters, BST/AVL/RB + In-RAM B-Trees/Eytzinger & ART, Heaps/Tries/Graphs/DSU + Timing Wheels/Fenwick/Lazy Segment Trees, HAMTs & Prolly Trees, Jacobson Rank/Select/Wavelet Trees/CSR/HyperLogLog++ |
| **02 · Algorithms & Theory** | **Algorithms** | 12 | Sorting/Linear Sort/Binary Search/DFS-BFS/Topo/Tarjan SCCs, Amortized/potential & Union–Find, FFT/NTT & Introselect, DP state opt, Matroids, A* & Contraction Hierarchies, Dinic max-flow, Suffix Arrays/zstd/RE2, Streaming sketches, External-Memory/vEB, NP-completeness + HNSW/DiskANN, and Formal Complexity Theory (Hierarchies/Savitch/PH/IP=PSPACE/PCP/`ETH`/`SETH`) |
| **03 · Programming Languages** | **Compilers** | 7 | Formal grammars/CFG/PDA & automata basics, Zero-copy/SIMD lexing & Pratt/LR parsing + Rowan CSTs, Semantic analysis/HM inference/ABI layouts, SSA Dominance Frontiers & GVN/SCCP/SROA, SelectionDAG/Chaitin–Briggs Graph Coloring/ThinLTO/BOLT, Tiered JITs/Inline Caches/OSR & ZGC colored pointers, MLIR/XLA/TorchInductor/Triton & Wasm Cranelift |
| **04 · Systems** | **Operating Systems** | 11 | LDE, ELF/IFUNC/IPC, EEVDF/`sched_ext`, VM/TLB/Allocators, RCU/Futex, VFS/`blk-mq`, Networking/`io_uring`, Kernel Arch/Containers/Cilium, **Virtualization & Hypervisors (Popek–Goldberg, VT-x/VMCS/KVM, 2D EPT/VPID, virtio/VFIO/SR-IOV, Live Migration & SEV-SNP/TDX)**, eBPF/Observability, Heterogeneous GPU/CXL & Cross-OS Integrity |
| **04 · Systems** | **Computer Architecture** | 10 | Data Rep/IEEE 754/Digital Logic, Pipelining, TAGE/Spectre, Tomasulo/ROB, Caches/DRAM/Rowhammer, MESI/Consistency, SIMD/GPU/Roofline, TMA/Chiplets/CXL, AI Accelerators & Quantum QEC, Heartbleed/ROP & Silicon Security (CET/PAC/MTE/CHERI/SEV-SNP) |
| **04 · Systems** | **Concurrency & Parallel Computing** | 8 | Linearizability & Herlihy Consensus Hierarchy, SC-DRF/x86-TSO/ARM64 `LDAPR`, NUMA Cohort/CNA locks & Flat Combining, Lock-Free + Hazard Pointers/EBR, Chase–Lev Work-Stealing (Go GMP/Tokio/Java Virtual Threads), CSP/Actors/Rust `Pin`/Seastar, Blelloch Scan & GPU Warp Shuffles, FastTrack/Loom/TLA+/Deterministic Simulation Testing |
| **05 · Networks & Distribution** | **Computer Networks** | 10 | Packet Switching/BDP, Physical Layer L1 (NRZ/PAM4/QAM/OFDM/Shannon–Hartley/DWDM/FEC), Ethernet/ARP/VLAN/LACP/Wi-Fi 7, IP/CIDR/IPv6/OSPF/BGP/RPKI/ASPA, UDP/TCP/SACK/RACK/Sockets, AIMD/Bufferbloat/CUBIC/BBR/DCTCP/AccECN, DNS/TLS 1.3 (PKI/ECH/PQ)/HTTP/2/QUIC/MP-QUIC, Clos/DSR/VXLAN-EVPN/AI RoCEv2 & UEC, **SDN & Programmable Data Planes (OpenFlow, ONOS/OVN, OVS, B4/SWAN, Andromeda/Nitro, P4/INT & Formal Verification)**, eBPF/XDP DDoS & Outages, gRPC/SBE, WebRTC/MoQ, CDN Edge & 5G/Starlink LEO/SRv6 |
| **05 · Networks & Distribution** | **Distributed Systems** | 10 | Partial Failure/Idempotency, Clocks/HLC/TrueTime, Quorums/Linearizability/CAP, Broadcast Hierarchy (Total-Order ≡ Consensus), Raft/Paxos, 2PC/Sagas/Spanner/Calvin, Sharding/SWIM/Fencing, Kafka/Dynamo/S3/FDB, Tail Latency & Metastable Failures, Durable Execution/CRDTs/BFT (HotStuff/DAG-BFT), Control Planes/Reconcilers/Chandy–Lamport/OTel & Outage Forensics |
| **05 · Networks & Distribution** | **System Design** | 8 | Design Framework & Storage Engine Selection Matrix, BOE/Little's Law & Tail-at-Scale Hedging, gRPC/Expand–Contract/Idempotency/Outbox CDC, Cache Stampedes/Hot Keys & Multi-Region Active-Active, Async Queues vs Event Logs/Sagas/Temporal, Rate Limiting/Adaptive Load Shedding & Shuffle-Sharded Cells, and 8 Worked End-to-End Staff Case Studies |
| **05 · Networks & Distribution** | **Cloud Computing** | 8 | Cloud Foundations/Regions/AZs, AWS Nitro/VPCs, EBS/S3/EFS Storage Tiers, L4/L7 LBs/Anycast/CDN/Service Mesh, Serverless FaaS/V8 Isolates/GPU Batch, Kubernetes Control Plane (API/etcd/scheduler/CNI/CSI), IaC/GitOps/IAM/OTel, Autoscaling/Karpenter/FinOps/DR |
| **06 · Data Management** | **Databases & Storage Engines** | 10 | Slotted Pages/Buffer Pool, B+Trees/B-Link, LSM/Bloom/Parquet, 2PL/MVCC/SSI, WAL/ARIES/Aurora, Vectorized/JIT/Morsel Joins, Optimizer/EXPLAIN/Security, NewSQL (Spanner/CockroachDB/TiDB/FDB/Calvin), Data Warehouses, Lakehouses (Iceberg/Spark/Flink) & AI Vector DBs (HNSW/DiskANN) |
| **06 · Data Management** | **Information Retrieval** | 6 | Boolean/TF-IDF & Cranfield/NDCG eval, Text analysis/FSTs/Roaring Bitmaps inverted indexes, BM25/WAND/BMW pruning, Crawling/SimHash/PageRank, Query Intent/SymSpell/LambdaMART LTR, Hybrid dense vector + RRF/ColBERT retrieval |
| **08 · Security & Privacy** | **Cryptography** | 8 | Perfect Secrecy & IND-CPA/CCA2, SHA-3 Sponge/AES-GCM Forbidden Attack/Argon2id, RSA-OAEP & X25519 Montgomery Ladder, Ed25519/ECDSA Sony PS3/CT Merkle Trees, TLS 1.3/Noise/Signal Double Ratchet/MLS, NIST PQC (FIPS 203 ML-KEM/204 ML-DSA/205 SLH-DSA/KyberSlash), zk-SNARKs/STARKs/Shamir MPC/FHE Bootstrapping, Constant-Time/Heartbleed/Lucky 13/`dudect`/KMS & HSM |
| **08 · Security & Privacy** | **Computer Security** | 8 | STRIDE/BeyondCorp/Confused Deputy, WebAuthn/OAuth 2.1 PKCE/JWT/SPIFFE, Capabilities vs ACLs & Google Zanzibar (Leopard/Zookies), Memory Corruption & Intel CET/ARM PAC+MTE/Dirty Pipe, SOP/CORS/XSS/IMDSv2 SSRF/Smuggling/Log4Shell, Cloud IAM/`seccomp-bpf`/K8s/Firecracker/Nitro, SLSA/Sigstore/SolarWinds/XZ `CVE-2024-3094`, eBPF Falco/PICERL & CaMeL AI Agent Security |
| **09 · Artificial Intelligence** | **ML & Systems for AI** | 12 | **Classical ML/Linear/GBDTs (`XGBoost`/`LightGBM`)/Unsupervised & Statistical Learning/PAC-VC/Double Descent/Feature Stores/MLOps**, Tensors/Autodiff/AdamW, Transformers/RoPE/GQA/KV-Cache Roofline, FlashAttention-1/2/3 & Triton/CUDA Graphs, FP8/FP4/AWQ/GPTQ/QLoRA, 3D/4D Distributed Training, Sparse MoE & DeepSeek MLA/SSMs, vLLM PagedAttention & Disaggregated Serving, Speculative Decoding (EAGLE) & RadixAttention, RLHF/DPO/GRPO, Agentic Infra/MCP/Evals |

---

## Full 10-Area Catalog (All 54 Handbooks — Registry & Full-Spectrum Budgets)

### 01 · Mathematics *(7 Handbooks — 5 Active)*
- **Active Today (Full 6-Stage P2 Complete):**
  - **Discrete Mathematics** *(7 Ch)* — Logic, induction/structural proofs, sets/posets/lattices, combinatorics, modular number theory (crypto), graph theory, recurrences & asymptotics.
  - **Linear Algebra** *(6 Ch)* — Gaussian elimination/rank-nullity/determinants, vector spaces, orthogonality, eigendecomposition, SVD/low-rank LoRA & KV-cache factorizations, matrix calculus/Kronecker/sparse iterative solvers (`CG`/`GMRES`).
  - **Probability & Statistics** *(7 Ch)* — Combinatorial probability/PDF/CDF/joint basics, heavy-tail distributions, Markov chains, M/M/1 & M/G/1 queueing bounds, Bayesian conjugate inference/MCMC, sequential testing & A/B pitfalls, regression diagnostics.
  - **Optimization** *(5 Ch)* — Multivariate gradients/Hessians/line search, convexity, KKT optimality, linear/integer programs, SGD/AdamW/Muon, `SVRG`, Mirror Descent & escaping saddles.
  - **Information Theory** *(5 Ch)* — Discrete entropy & log-sum bounds, Shannon entropy, KL divergence, ANS/LZ source coding, channel capacity & RS/LDPC FEC, Rate–Distortion lossy compression (`JPEG`/`Opus`) & differential entropy.
- **Tier 2 (Full-Spectrum 5-Ch Budgets):** *Calculus* *(5 Ch)*, *Numerical Computing* *(5 Ch — IEEE 754, BF16/FP8/FP4 error, conditioning, LU/QR, online softmax stability)*.

### 02 · Algorithms and Theory *(5 Handbooks — 3 Active)*
- **Active Today (P1 + P2 Complete):** **Data Structures (10 Ch)**, **Algorithms (12 Ch)**, **Formal Methods (5 Ch)** — propositional/predicate proofs, TLA+, Alloy, SMT/Z3 solvers, temporal logic, inductive verification, and Staff distributed verification case studies.
- **Tier 2 (Full-Spectrum Budgets):** *Theory of Computation* *(6 Ch — finite automata/CFG/TM/decidability/complexity/IP & PCP)*, *Computational Geometry* *(5 Ch — robust predicates, Delaunay/Voronoi, R-trees, BVH/PostGIS/H3)*.

### 03 · Programming Languages *(5 Handbooks — 2 Active)*
- **Active Today (P2 Complete):** **Compilers (7 Ch)**, **Programming Language Semantics (5 Ch)** — BNF syntax/substitution, operational semantics, scoping/closures, Hindley–Milner type systems, dynamic dispatch, Rust borrow checker/Stacked Borrows, effect systems & gradual typing.
- **Tier 2 (Full-Spectrum Budgets):** *Programming Fundamentals* *(6 Ch)*, *Functional Programming* *(5 Ch — ADTs, laziness, monads, HAMTs, effects)*, *Object-Oriented Design* *(5 Ch — SOLID, GoF, DDD, evolvable APIs)*.

### 04 · Systems *(7 Handbooks — 4 Active)*
- **Active Today (P1 + P2 Complete):** **Operating Systems (11 Ch)**, **Computer Architecture (10 Ch)**, **Concurrency & Parallel Computing (8 Ch)**, **Parallel Computing (6 Ch)** — Threads/SIMD/false sharing, OpenMP/Rayon/NUMA/stencils, Amdahl/Gustafson & USL scaling, work-stealing, GPU warp primitives, distributed MPI & collectives.
- **Tier 2 (Full-Spectrum Budgets):** *Digital Logic* *(5 Ch)*, *Systems Programming* *(6 Ch — ELF, POSIX signals/FDs, `io_uring`, zero-copy IPC, `gdb`/`strace`)*, *Storage Systems* *(6 Ch — Flash FTL, NVMe/ZNS, RAID/EC, CoW FS, Ceph/S3)*.

### 05 · Networks and Distribution *(5 Handbooks — 4 Live)*
- **Active Today / P1 Expanding:** **Computer Networks (9 → 10 Ch P1)**, **Distributed Systems (10 Ch)**, **System Design (4 → 8 Ch P1)**, **Cloud Computing (3 → 8 Ch P1)**.
- **Tier 2 (Full-Spectrum Budgets):** *Blockchain Systems* *(6 Ch — Merkle/UTXO, Nakamoto vs Tendermint/HotStuff, EVM/Move, ZK/Optimistic rollups, MEV & contract security)*.

### 06 · Data Management *(5 Handbooks — 2 Active)*
- **Active Today:** **Databases & Storage Engines (10 Ch)**, **Information Retrieval (6 Ch)**.
- **Tier 2 (Full-Spectrum Budgets):** *Data Engineering* *(7 Ch — serialization, Spark/DuckDB, Debezium/Flink streaming, Iceberg, orchestration, Arrow/petabyte ops)*, *Data Science* *(5 Ch — EDA, power, causal DID/IV, CUPED A/B)*, *Data Visualization* *(5 Ch — marks/channels, HdrHistogram/uncertainty, WebGL, SRE dashboards)*.

### 07 · Software Engineering *(7 Handbooks — 3 Active)*
- **Active Today (P2 Complete):**
  - **Performance Engineering** *(6 Ch)* — Latency/throughput/USE-RED basics, allocators & disk profiling, HdrHistogram & coordinated omission, CPU/off-CPU flame graphs, TMA/eBPF, open-loop load testing & fleet profiling.
  - **Software Testing** *(6 Ch)* — EP/BVA & unit anatomy, integration/contracts/E2E, mutation & property-based testing, fuzzing (AFL++/libFuzzer), Deterministic Simulation Testing (DST), `TSan`/`Loom` & CI merge queues.
  - **Web Development** *(7 Ch)* — HTML/CSS/DOM basics, JS closures/signals/React Compiler, Blink/Gecko DOM/layout/compositor, event loop & V8 JIT/GC, Core Web Vitals, HTTP caching/SSR, WCAG 2.2 AA/SSE/WebRTC.
- **Tier 2 (Full-Spectrum Budgets):** *Developer Tools* *(6 Ch — Shell, Git DAG, SAT lockfiles, Bazel/Buck2, `rr`/LSP, Hermetic CI)*, *Software Engineering* *(6 Ch — RFCs/ADRs, API compatibility, Trunk/Flags, Strangler migrations, Postmortems)*, *Human–Computer Interaction* *(5 Ch)*, *Mobile Development* *(6 Ch — iOS/Android, Compose/SwiftUI, 120 Hz, offline SQLite, battery)*.

### 08 · Security and Privacy *(3 Handbooks — 2 Live)*
- **Active Today:** **Cryptography (8 Ch)**, **Computer Security (8 Ch)**.
- **Tier 2 (Full-Spectrum Budgets):** *Ethics and Privacy* *(5 Ch — ethics, $(\epsilon,\delta)$-differential privacy, DP-SGD, fairness impossibility, provenance & energy)*.

### 09 · Artificial Intelligence *(5 Handbooks — 1 Live)*
- **Active Today / P1 Expanding:** **Machine Learning & Systems for AI (10 → 12 Ch P1)**.
- **Tier 2 (Full-Spectrum Budgets):** *Artificial Intelligence* *(6 Ch — A*, CSP/SAT, MCTS, MDPs, symbolic planning)*, *Deep Learning* *(6 Ch — MLPs, ResNets, AdamW/Muon, CNN/ViT/SSM, Diffusion/Flow Matching, Chinchilla scaling)*, *Natural Language Processing* *(6 Ch — BPE, embeddings, Attention/RoPE, decoding, long-context)*, *Computer Vision* *(6 Ch — filtering, epipolar geometry, ViT/DETR, SAM/CLIP, NeRF/3DGS)*.

### 10 · Specialized Computing *(5 Handbooks — 1 Active)*
- **Active Today (P2 Complete):** **Quantum Computing** *(6 Ch — extends Arch Ch 9)* — Complex linear algebra/tensor products, Dirac states, Bloch sphere, entanglement/Grover, QFT/Shor, decoherence noise, NISQ (`VQE`/`QAOA`) & physical modalities, Surface & qLDPC codes.
- **Tier 2 (Full-Spectrum Budgets):** *Signal Processing* *(5 Ch — Nyquist, LTI, FFT/windows, FIR/IIR, wavelets/OFDM/Opus)*, *Computer Graphics* *(6 Ch — transforms, rasterization, PBR, ray tracing/BVH, Vulkan/mesh shaders)*, *Embedded Systems* *(6 Ch — MMIO/linkers, DMA, SPI/I2C/CAN, RTOS/WCET, OTA/watchdogs)*, *Robotics* *(6 Ch — SE(3), IK, EKF/factor-graph SLAM, RRT*, LQR/MPC, VLA/sim-to-real)*.
