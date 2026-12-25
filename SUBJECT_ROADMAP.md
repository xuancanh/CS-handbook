# CS Handbook — 10-Area Master Subject Catalog & Staff/Principal Roadmap

Organized into **10 canonical Computer Science Subject Areas (54 Handbooks)** while holding our **6-Stage Full-Spectrum Coverage Standard** (Basics → Formal Theory → Core Mechanisms/Internals → Advanced → 2024–2026 SOTA → Real-Life Staff/Principal Production Applications), bespoke interactive GSAP/React labs, famous real-world CVEs/outages, and zero 3-chapter stubs (see [CURRICULUM_DEPTH_AND_BASICS_AUDIT.md](CURRICULUM_DEPTH_AND_BASICS_AUDIT.md)).

---

## Active Subjects Overview (27 Live Across 10 Areas — Priority-1 + Tier-1 Complete)

All 15 flagship & expanded books plus all 12 Tier-1 launch books are active live in `src/content/registry.ts` (`Discrete Math 7`, `Linear Algebra 4`, `Prob & Stat 5`, `Optimization 3`, `Info Theory 3`, `Data Structures 10`, `Algorithms 12`, `Formal Methods 3`, `PL Semantics 3`, `Compilers 5`, `Computer Architecture 10`, `Operating Systems 11`, `Concurrency 8`, `Parallel Computing 3`, `Computer Networks 10`, `Distributed Systems 10`, `System Design 8`, `Cloud Computing 8`, `Databases 10`, `Information Retrieval 3`, `Software Testing 3`, `Performance Engineering 3`, `Web Development 4`, `Cryptography 8`, `Computer Security 8`, `ML & Systems for AI 12`, `Quantum Computing 4`).

| Area | Expanded Flagship Subject | Chapters | 6-Stage Coverage Summary |
|---|---|---:|---|
| **02 · Algorithms & Theory** | **Data Structures** | 10 | Linear/Linked/LRU + Cache lines & AoS/SoA/Roaring Bitmaps, Core Hashing + SIMD SwissTable & XOR/Ribbon Filters, BST/AVL/RB + In-RAM B-Trees/Eytzinger & ART, Heaps/Tries/Graphs/DSU + Timing Wheels/Fenwick/Lazy Segment Trees, HAMTs & Prolly Trees, Jacobson Rank/Select/Wavelet Trees/CSR/HyperLogLog++ |
| **02 · Algorithms & Theory** | **Algorithms** | 12 | Sorting/Linear Sort/Binary Search/DFS-BFS/Topo/Tarjan SCCs, Amortized/potential & Union–Find, FFT/NTT & Introselect, DP state opt, Matroids, A* & Contraction Hierarchies, Dinic max-flow, Suffix Arrays/zstd/RE2, Streaming sketches, External-Memory/vEB, NP-completeness + HNSW/DiskANN, and Formal Complexity Theory (Hierarchies/Savitch/PH/IP=PSPACE/PCP/`ETH`/`SETH`) |
| **03 · Programming Languages** | **Compilers** | 5 (7 P2) | Zero-copy/SIMD lexing & Pratt/LR parsing + Rowan CSTs, SSA Dominance Frontiers & GVN/SCCP/SROA, SelectionDAG/Chaitin–Briggs Graph Coloring/ThinLTO/BOLT, Tiered JITs/Inline Caches/OSR & ZGC colored pointers, MLIR/XLA/TorchInductor/Triton & Wasm Cranelift (+ formal grammars & semantics in P2) |
| **04 · Systems** | **Operating Systems** | 11 | LDE, ELF/IFUNC/IPC, EEVDF/`sched_ext`, VM/TLB/Allocators, RCU/Futex, VFS/`blk-mq`, Networking/`io_uring`, Kernel Arch/Containers/Cilium, **Virtualization & Hypervisors (Popek–Goldberg, VT-x/VMCS/KVM, 2D EPT/VPID, virtio/VFIO/SR-IOV, Live Migration & SEV-SNP/TDX)**, eBPF/Observability, Heterogeneous GPU/CXL & Cross-OS Integrity |
| **04 · Systems** | **Computer Architecture** | 10 | Data Rep/IEEE 754/Digital Logic, Pipelining, TAGE/Spectre, Tomasulo/ROB, Caches/DRAM/Rowhammer, MESI/Consistency, SIMD/GPU/Roofline, TMA/Chiplets/CXL, AI Accelerators & Quantum QEC, Heartbleed/ROP & Silicon Security (CET/PAC/MTE/CHERI/SEV-SNP) |
| **04 · Systems** | **Concurrency & Parallel Computing** | 8 | Linearizability & Herlihy Consensus Hierarchy, SC-DRF/x86-TSO/ARM64 `LDAPR`, NUMA Cohort/CNA locks & Flat Combining, Lock-Free + Hazard Pointers/EBR, Chase–Lev Work-Stealing (Go GMP/Tokio/Java Virtual Threads), CSP/Actors/Rust `Pin`/Seastar, Blelloch Scan & GPU Warp Shuffles, FastTrack/Loom/TLA+/Deterministic Simulation Testing |
| **05 · Networks & Distribution** | **Computer Networks** | 10 | Packet Switching/BDP, Physical Layer L1 (NRZ/PAM4/QAM/OFDM/Shannon–Hartley/DWDM/FEC), Ethernet/ARP/VLAN/LACP/Wi-Fi 7, IP/CIDR/IPv6/OSPF/BGP/RPKI/ASPA, UDP/TCP/SACK/RACK/Sockets, AIMD/Bufferbloat/CUBIC/BBR/DCTCP/AccECN, DNS/TLS 1.3 (PKI/ECH/PQ)/HTTP/2/QUIC/MP-QUIC, Clos/DSR/VXLAN-EVPN/AI RoCEv2 & UEC, **SDN & Programmable Data Planes (OpenFlow, ONOS/OVN, OVS, B4/SWAN, Andromeda/Nitro, P4/INT & Formal Verification)**, eBPF/XDP DDoS & Outages, gRPC/SBE, WebRTC/MoQ, CDN Edge & 5G/Starlink LEO/SRv6 |
| **05 · Networks & Distribution** | **Distributed Systems** | 10 | Partial Failure/Idempotency, Clocks/HLC/TrueTime, Quorums/Linearizability/CAP, Broadcast Hierarchy (Total-Order ≡ Consensus), Raft/Paxos, 2PC/Sagas/Spanner/Calvin, Sharding/SWIM/Fencing, Kafka/Dynamo/S3/FDB, Tail Latency & Metastable Failures, Durable Execution/CRDTs/BFT (HotStuff/DAG-BFT), Control Planes/Reconcilers/Chandy–Lamport/OTel & Outage Forensics |
| **05 · Networks & Distribution** | **System Design** | 8 | Design Framework & Storage Engine Selection Matrix, BOE/Little's Law & Tail-at-Scale Hedging, gRPC/Expand–Contract/Idempotency/Outbox CDC, Cache Stampedes/Hot Keys & Multi-Region Active-Active, Async Queues vs Event Logs/Sagas/Temporal, Rate Limiting/Adaptive Load Shedding & Shuffle-Sharded Cells, and 8 Worked End-to-End Staff Case Studies |
| **05 · Networks & Distribution** | **Cloud Computing** | 8 | Cloud Foundations/Regions/AZs, AWS Nitro/VPCs, EBS/S3/EFS Storage Tiers, L4/L7 LBs/Anycast/CDN/Service Mesh, Serverless FaaS/V8 Isolates/GPU Batch, Kubernetes Control Plane (API/etcd/scheduler/CNI/CSI), IaC/GitOps/IAM/OTel, Autoscaling/Karpenter/FinOps/DR |
| **06 · Data Management** | **Databases & Storage Engines** | 10 | Slotted Pages/Buffer Pool, B+Trees/B-Link, LSM/Bloom/Parquet, 2PL/MVCC/SSI, WAL/ARIES/Aurora, Vectorized/JIT/Morsel Joins, Optimizer/EXPLAIN/Security, NewSQL (Spanner/CockroachDB/TiDB/FDB/Calvin), Data Warehouses, Lakehouses (Iceberg/Spark/Flink) & AI Vector DBs (HNSW/DiskANN) |
| **06 · Data Management** | **Information Retrieval** | 3 (6 P2) | Text analysis/FSTs/Roaring Bitmaps inverted indexes, BM25/WAND pruning, Hybrid dense vector + RRF retrieval & NDCG (+ Boolean IR, Crawling/PageRank/SimHash & LTR in P2) |
| **08 · Security & Privacy** | **Cryptography** | 8 | Perfect Secrecy & IND-CPA/CCA2, SHA-3 Sponge/AES-GCM Forbidden Attack/Argon2id, RSA-OAEP & X25519 Montgomery Ladder, Ed25519/ECDSA Sony PS3/CT Merkle Trees, TLS 1.3/Noise/Signal Double Ratchet/MLS, NIST PQC (FIPS 203 ML-KEM/204 ML-DSA/205 SLH-DSA/KyberSlash), zk-SNARKs/STARKs/Shamir MPC/FHE Bootstrapping, Constant-Time/Heartbleed/Lucky 13/`dudect`/KMS & HSM |
| **08 · Security & Privacy** | **Computer Security** | 8 | STRIDE/BeyondCorp/Confused Deputy, WebAuthn/OAuth 2.1 PKCE/JWT/SPIFFE, Capabilities vs ACLs & Google Zanzibar (Leopard/Zookies), Memory Corruption & Intel CET/ARM PAC+MTE/Dirty Pipe, SOP/CORS/XSS/IMDSv2 SSRF/Smuggling/Log4Shell, Cloud IAM/`seccomp-bpf`/K8s/Firecracker/Nitro, SLSA/Sigstore/SolarWinds/XZ `CVE-2024-3094`, eBPF Falco/PICERL & CaMeL AI Agent Security |
| **09 · Artificial Intelligence** | **ML & Systems for AI** | 12 | **Classical ML/Linear/GBDTs (`XGBoost`/`LightGBM`)/Unsupervised & Statistical Learning/PAC-VC/Double Descent/Feature Stores/MLOps**, Tensors/Autodiff/AdamW, Transformers/RoPE/GQA/KV-Cache Roofline, FlashAttention-1/2/3 & Triton/CUDA Graphs, FP8/FP4/AWQ/GPTQ/QLoRA, 3D/4D Distributed Training, Sparse MoE & DeepSeek MLA/SSMs, vLLM PagedAttention & Disaggregated Serving, Speculative Decoding (EAGLE) & RadixAttention, RLHF/DPO/GRPO, Agentic Infra/MCP/Evals |

---

## Full 10-Area Catalog (All 54 Handbooks — Registry & Full-Spectrum Budgets)

### 01 · Mathematics *(7 Handbooks — 5 Launching in Active Tier-1 Wave)*
- **Tier 1 (Launching at Initial Budget · P2 Upgrades Planned):**
  - **Discrete Mathematics** *(7 Ch · 6-Stage Target Met)* — Logic, induction/structural proofs, sets/posets/lattices, combinatorics, modular number theory (crypto), graph theory, recurrences & asymptotics.
  - **Linear Algebra** *(4 Ch · 6 Ch P2)* — Vector spaces, orthogonality, eigendecomposition, SVD/low-rank LoRA & KV-cache factorizations, matrix conditioning (+ Gaussian elimination/rank-nullity & iterative solvers in P2).
  - **Probability & Statistics** *(5 Ch · 7 Ch P2)* — Combinatorics/PDF/CDF, heavy-tail distributions, Markov chains, M/M/1 & M/G/1 queueing bounds, Bayesian inference, sequential testing & A/B pitfalls.
  - **Optimization** *(3 Ch · 5 Ch P2)* — Convexity, KKT optimality, linear/integer programs, SGD/AdamW/Muon convergence bounds (+ multivariable line search, SVRG & Mirror Descent in P2).
  - **Information Theory** *(3 Ch · 5 Ch P2)* — Shannon entropy, KL divergence, ANS/LZ source coding, channel capacity & RS/LDPC FEC (+ Rate–Distortion & differential entropy in P2).
- **Tier 2 (Full-Spectrum 5-Ch Budgets):** *Calculus* *(5 Ch)*, *Numerical Computing* *(5 Ch — IEEE 754, BF16/FP8/FP4 error, conditioning, LU/QR, online softmax stability)*.

### 02 · Algorithms and Theory *(5 Handbooks — 2 Live, 1 Launching)*
- **Active Today / P1 Expanding:** **Data Structures (6 → 10 Ch P1)**, **Algorithms (10 → 12 Ch P1)**.
- **Tier 1 (Launching):** **Formal Methods** *(3 Ch · 5 Ch P2)* — TLA+, Alloy, SMT/Z3 solvers, temporal logic, inductive verification.
- **Tier 2 (Full-Spectrum Budgets):** *Theory of Computation* *(6 Ch — finite automata/CFG/TM/decidability/complexity/IP & PCP)*, *Computational Geometry* *(5 Ch — robust predicates, Delaunay/Voronoi, R-trees, BVH/PostGIS/H3)*.

### 03 · Programming Languages *(5 Handbooks — 1 Live, 1 Launching)*
- **Active Today:** **Compilers** *(5 Ch · 7 Ch P2)*.
- **Tier 1 (Launching):** **Programming Language Semantics** *(3 Ch · 5 Ch P2)* — Operational semantics, scoping/closures, Hindley–Milner type systems, dynamic dispatch, Rust borrow checker / Polonius / Stacked Borrows.
- **Tier 2 (Full-Spectrum Budgets):** *Programming Fundamentals* *(6 Ch)*, *Functional Programming* *(5 Ch — ADTs, laziness, monads, HAMTs, effects)*, *Object-Oriented Design* *(5 Ch — SOLID, GoF, DDD, evolvable APIs)*.

### 04 · Systems *(7 Handbooks — 3 Live, 1 Launching)*
- **Active Today / P1 Expanding:** **Operating Systems (10 → 11 Ch P1)**, **Computer Architecture (10 Ch)**, **Concurrency & Parallel Computing (8 Ch)**.
- **Tier 1 (Launching):** **Parallel Computing** *(3 Ch · 6 Ch P2)* — Amdahl/Gustafson & Gunther USL scaling, work-stealing, parallel scan/reduce, SIMT GPU primitives (+ MPI & stencils in P2).
- **Tier 2 (Full-Spectrum Budgets):** *Digital Logic* *(5 Ch)*, *Systems Programming* *(6 Ch — ELF, POSIX signals/FDs, `io_uring`, zero-copy IPC, `gdb`/`strace`)*, *Storage Systems* *(6 Ch — Flash FTL, NVMe/ZNS, RAID/EC, CoW FS, Ceph/S3)*.

### 05 · Networks and Distribution *(5 Handbooks — 4 Live)*
- **Active Today / P1 Expanding:** **Computer Networks (9 → 10 Ch P1)**, **Distributed Systems (10 Ch)**, **System Design (4 → 8 Ch P1)**, **Cloud Computing (3 → 8 Ch P1)**.
- **Tier 2 (Full-Spectrum Budgets):** *Blockchain Systems* *(6 Ch — Merkle/UTXO, Nakamoto vs Tendermint/HotStuff, EVM/Move, ZK/Optimistic rollups, MEV & contract security)*.

### 06 · Data Management *(5 Handbooks — 2 Live)*
- **Active Today:** **Databases & Storage Engines (10 Ch)**, **Information Retrieval (3 Ch · 6 Ch P2)**.
- **Tier 2 (Full-Spectrum Budgets):** *Data Engineering* *(7 Ch — serialization, Spark/DuckDB, Debezium/Flink streaming, Iceberg, orchestration, Arrow/petabyte ops)*, *Data Science* *(5 Ch — EDA, power, causal DID/IV, CUPED A/B)*, *Data Visualization* *(5 Ch — marks/channels, HdrHistogram/uncertainty, WebGL, SRE dashboards)*.

### 07 · Software Engineering *(7 Handbooks — 3 Launching)*
- **Tier 1 (Launching):**
  - **Performance Engineering** *(3 Ch · 6 Ch P2)* — HdrHistogram & coordinated omission, CPU/off-CPU flame graphs, TMA/eBPF, microbenchmarks, backpressure.
  - **Software Testing** *(3 Ch · 6 Ch P2)* — Mutation testing, property-based testing, fuzzing (AFL++/libFuzzer), Deterministic Simulation Testing (DST), chaos.
  - **Web Development** *(4 Ch · 7 Ch P2)* — Blink/Gecko DOM/layout/compositor, event loop & V8 JIT/GC, Core Web Vitals, HTTP caching/SSR, CSP/Workers.
- **Tier 2 (Full-Spectrum Budgets):** *Developer Tools* *(6 Ch — Shell, Git DAG, SAT lockfiles, Bazel/Buck2, `rr`/LSP, Hermetic CI)*, *Software Engineering* *(6 Ch — RFCs/ADRs, API compatibility, Trunk/Flags, Strangler migrations, Postmortems)*, *Human–Computer Interaction* *(5 Ch)*, *Mobile Development* *(6 Ch — iOS/Android, Compose/SwiftUI, 120 Hz, offline SQLite, battery)*.

### 08 · Security and Privacy *(3 Handbooks — 2 Live)*
- **Active Today:** **Cryptography (8 Ch)**, **Computer Security (8 Ch)**.
- **Tier 2 (Full-Spectrum Budgets):** *Ethics and Privacy* *(5 Ch — ethics, $(\epsilon,\delta)$-differential privacy, DP-SGD, fairness impossibility, provenance & energy)*.

### 09 · Artificial Intelligence *(5 Handbooks — 1 Live)*
- **Active Today / P1 Expanding:** **Machine Learning & Systems for AI (10 → 12 Ch P1)**.
- **Tier 2 (Full-Spectrum Budgets):** *Artificial Intelligence* *(6 Ch — A*, CSP/SAT, MCTS, MDPs, symbolic planning)*, *Deep Learning* *(6 Ch — MLPs, ResNets, AdamW/Muon, CNN/ViT/SSM, Diffusion/Flow Matching, Chinchilla scaling)*, *Natural Language Processing* *(6 Ch — BPE, embeddings, Attention/RoPE, decoding, long-context)*, *Computer Vision* *(6 Ch — filtering, epipolar geometry, ViT/DETR, SAM/CLIP, NeRF/3DGS)*.

### 10 · Specialized Computing *(5 Handbooks — 1 Launching)*
- **Tier 1 (Launching):** **Quantum Computing** *(4 Ch · 6 Ch P2 — extends Arch Ch 9)* — Dirac states, Bloch sphere, entanglement/Grover, QFT/Shor, decoherence noise, Surface & qLDPC codes.
- **Tier 2 (Full-Spectrum Budgets):** *Signal Processing* *(5 Ch — Nyquist, LTI, FFT/windows, FIR/IIR, wavelets/OFDM/Opus)*, *Computer Graphics* *(6 Ch — transforms, rasterization, PBR, ray tracing/BVH, Vulkan/mesh shaders)*, *Embedded Systems* *(6 Ch — MMIO/linkers, DMA, SPI/I2C/CAN, RTOS/WCET, OTA/watchdogs)*, *Robotics* *(6 Ch — SE(3), IK, EKF/factor-graph SLAM, RRT*, LQR/MPC, VLA/sim-to-real)*.
