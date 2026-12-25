# CS Handbook — 10-Area Master Subject Catalog & Staff/Principal Roadmap

Organized into **10 canonical Computer Science Subject Areas (54 Handbooks)** while holding our **Graduate CS & Staff/Principal Systems depth bar** (`Concept → Mechanism → Internals → State of the Art`, bespoke interactive GSAP/React labs, famous real-world CVEs/outages, and 2024–2026 frontier coverage).

---

## Active Subjects Today (12 Complete — 98 Chapters)

| Area | Subject | Chapters | Depth vs. Standard Survey |
|---|---|---:|---|
| **02 · Algorithms & Theory** | **Data Structures** | 6 | Cache lines & AoS/SoA/Roaring Bitmaps, SipHash/SIMD SwissTable & XOR/Ribbon Filters, In-RAM B-Trees/Eytzinger & ART, $d$-ary/Timing Wheels/Fenwick/Lazy Segment Trees, HAMTs & Prolly Trees, Jacobson Rank/Select/Wavelet Trees/CSR/HyperLogLog++ |
| **03 · Programming Languages** | **Compilers** | 5 | Zero-copy/SIMD lexing & Pratt/LR parsing + Rowan CSTs, SSA Dominance Frontiers & GVN/SCCP/SROA, SelectionDAG/Chaitin–Briggs Graph Coloring/ThinLTO/BOLT, Tiered JITs/Inline Caches/OSR & ZGC colored pointers, MLIR/XLA/TorchInductor/Triton & Wasm Cranelift |
| **04 · Systems** | **Operating Systems** | 10 | 2× standard depth: LDE, ELF/IFUNC/IPC, EEVDF/`sched_ext`, VM/TLB/Allocators, RCU/Futex, VFS/`blk-mq`, Networking/`io_uring`, Virtualization/Cilium, eBPF/Observability, Heterogeneous GPU/CXL & Wasm/gVisor Isolation |
| **04 · Systems** | **Computer Architecture** | 10 | 2× standard depth: Data Rep/IEEE 754/Digital Logic, Pipelining, TAGE/Spectre, Tomasulo/ROB, Caches/DRAM/Rowhammer, MESI/Consistency, SIMD/GPU/Roofline, TMA/Chiplets/CXL, AI Accelerators & Quantum QEC, Heartbleed/ROP & Silicon Security (CET/PAC/MTE/CHERI/SEV-SNP) |
| **04 · Systems** | **Concurrency & Parallel Computing** | 8 | Linearizability & Herlihy Consensus Hierarchy, SC-DRF/x86-TSO/ARM64 `LDAPR`, NUMA Cohort/CNA locks & Flat Combining, Lock-Free + Hazard Pointers/EBR, Chase–Lev Work-Stealing (Go GMP/Tokio/Java Virtual Threads), CSP/Actors/Rust `Pin`/Seastar, Blelloch Scan & GPU Warp Shuffles, FastTrack/Loom/TLA+/Deterministic Simulation Testing |
| **05 · Networks & Distribution** | **Computer Networks** | 9 | Packet Switching/BDP, Physical Layer L1 (NRZ/PAM4/QAM/OFDM/Shannon–Hartley/DWDM/FEC), Ethernet/ARP/VLAN/LACP/Wi-Fi 7, IP/CIDR/IPv6/OSPF/BGP/RPKI/ASPA, UDP/TCP/SACK/RACK/Sockets, AIMD/Bufferbloat/CUBIC/BBR/DCTCP/AccECN, DNS/TLS 1.3 (PKI/ECH/PQ)/HTTP/2/QUIC/MP-QUIC, Clos/DSR/VXLAN-EVPN/NVMe-TCP/AI RoCEv2 & UEC, eBPF/XDP DDoS, WireGuard & Outages, gRPC/SBE, WebRTC/MoQ, CDN Edge & 5G/Starlink LEO/SRv6 |
| **05 · Networks & Distribution** | **Distributed Systems** | 10 | Partial Failure/Idempotency, Clocks/HLC/TrueTime, Quorums/Linearizability/CAP, Broadcast Hierarchy (Total-Order ≡ Consensus), Raft/Paxos, 2PC/Sagas/Spanner/Calvin, Sharding/SWIM/Fencing, Kafka/Dynamo/S3/FDB, Tail Latency & Metastable Failures, Durable Execution/CRDTs/BFT (HotStuff/DAG-BFT), Control Planes/Reconcilers/Chandy–Lamport/OTel & Outage Forensics |
| **05 · Networks & Distribution** | **System Design** | 4 | SLOs/Error Budgets/Little's Law & Tail-at-Scale Hedging, gRPC/Protobuf Schema Compatibility/Expand–Contract/Idempotency Keys/Outbox CDC, Cache Stampedes (Singleflight/XFetch/Memcache Leases)/Hot Keys & Multi-Region Active-Active, Rate Limiting/Adaptive Load Shedding & AWS Shuffle-Sharded Cells |
| **06 · Data Management** | **Databases & Storage Engines** | 10 | 2× standard depth: Slotted Pages/Buffer Pool, B+Trees/B-Link, LSM/Bloom/Parquet, 2PL/MVCC/SSI, WAL/ARIES/Aurora, Vectorized/JIT/Morsel Joins, Optimizer/EXPLAIN/Security, NewSQL (Spanner/CockroachDB/TiDB/FDB/Calvin), Data Warehouses, Lakehouses (Iceberg/Spark/Flink) & AI Vector DBs (HNSW/DiskANN) |
| **08 · Security & Privacy** | **Cryptography** | 8 | Perfect Secrecy & IND-CPA/CCA2, SHA-3 Sponge/AES-GCM Forbidden Attack/Argon2id, RSA-OAEP & X25519 Montgomery Ladder, Ed25519/ECDSA Sony PS3/CT Merkle Trees, TLS 1.3/Noise/Signal Double Ratchet/MLS, NIST PQC (FIPS 203 ML-KEM/204 ML-DSA/205 SLH-DSA/KyberSlash), zk-SNARKs/STARKs/Shamir MPC/FHE Bootstrapping, Constant-Time/Heartbleed/Lucky 13/`dudect`/KMS & HSM |
| **08 · Security & Privacy** | **Computer Security** | 8 | STRIDE/BeyondCorp/Confused Deputy, WebAuthn/OAuth 2.1 PKCE/JWT/SPIFFE, Capabilities vs ACLs & Google Zanzibar (Leopard/Zookies), Memory Corruption & Intel CET/ARM PAC+MTE/Dirty Pipe, SOP/CORS/XSS/IMDSv2 SSRF/Smuggling/Log4Shell, Cloud IAM/`seccomp-bpf`/K8s/Firecracker/Nitro, SLSA/Sigstore/SolarWinds/XZ `CVE-2024-3094`, eBPF Falco/PICERL & CaMeL AI Agent Security |
| **09 · Artificial Intelligence** | **ML & Systems for AI** | 10 | Tensors/Autodiff/AdamW, Transformers/RoPE/GQA/KV-Cache Roofline, FlashAttention-1/2/3 & Triton/CUDA Graphs, FP8/FP4/AWQ/GPTQ/QLoRA, 3D/4D Distributed Training (ZeRO/FSDP/Megatron/Ring), Sparse MoE & DeepSeek MLA/SSMs, vLLM PagedAttention & Disaggregated Serving, Speculative Decoding (EAGLE) & RadixAttention, RLHF/DPO/GRPO & Test-Time Compute, Agentic Infra, MCP, AI Security & Production Evals |

---

## Full 10-Area Catalog (All 54 Handbooks — Registry & Roadmap)

### 01 · Mathematics *(7 Handbooks)*
- **Tier 1:**
  - **Discrete Mathematics** *(7 Ch)* — Logic, induction/structural proofs, combinatorics, modular number theory (crypto), graph theory.
  - **Linear Algebra** *(4 Ch)* — Vector spaces, linear maps, SVD/eigendecomposition, LoRA/KV-cache factorizations, conditioning.
  - **Probability & Statistics** *(5 Ch)* — Tail distributions, Markov chains, M/M/1 & M/G/1 queueing bounds, Bayesian inference, sequential testing & A/B pitfalls.
  - **Optimization** *(3 Ch)* — Convexity, KKT optimality, linear/integer programs, SGD/AdamW/Muon convergence bounds.
  - **Information Theory** *(3 Ch)* — Shannon entropy, KL divergence, ANS/LZ source coding, channel capacity & RS/LDPC FEC.
- **Tier 2:** *Calculus* *(3 Ch)*, *Numerical Computing* *(3 Ch — IEEE 754, BF16/FP8/FP4 error, online softmax stability)*.

### 02 · Algorithms and Theory *(5 Handbooks — 1 Active)*
- **Active Today:** **Data Structures (6 Ch)** *(Memory layout/AoS-SoA/Roaring Bitmaps, SIMD SwissTable & XOR/Ribbon Filters, In-RAM B-Trees/Eytzinger & ART, Timing Wheels/Fenwick/Lazy Segment Trees, HAMTs & Prolly Trees, Jacobson Rank/Select/Wavelet Trees/CSR/HyperLogLog++)*.
- **Tier 1:**
  - **Algorithms** *(10 Ch · P1)* — Amortized/potential analysis, max-flow (Dinic/almost-linear), FST/zstd/ReDoS strings, HLL++/Ribbon sketches, external-memory/cache-oblivious, HNSW/DiskANN theory.
  - **Formal Methods** *(3 Ch · Tier 1)* — **TLA+**, Alloy, SMT/Z3 solvers, temporal logic, inductive verification.
- **Tier 2:** *Theory of Computation* *(4 Ch)*, *Computational Geometry* *(3 Ch — robust predicates, R-trees, BVH/Voronoi)*.

### 03 · Programming Languages *(5 Handbooks — 1 Active)*
- **Active Today:** **Compilers (5 Ch)** *(Pratt/LR parsing + Rowan CSTs, SSA Dominance Frontiers & GVN/SCCP/SROA, Chaitin–Briggs Graph Coloring/ThinLTO/BOLT, Tiered JITs/OSR & ZGC colored pointers, MLIR/XLA/TorchInductor/Triton & Wasm Cranelift)*.
- **Tier 1:**
  - **Programming Language Semantics** *(3 Ch · Tier 1)* — Scoping/closures, Hindley–Milner type systems, dynamic dispatch, **Rust borrow checker / Polonius / Stacked Borrows**.
- **Tier 2:** *Programming Fundamentals* *(4 Ch)*, *Functional Programming* *(3 Ch — ADTs, persistence, HAMTs)*, *Object-Oriented Design* *(3 Ch)*.

### 04 · Systems *(7 Handbooks — 3 Active)*
- **Active Today:** **Operating Systems (10 Ch)**, **Computer Architecture (10 Ch)**, **Concurrency & Parallel Computing (8 Ch)** *(Linearizability, SC-DRF/ARM64 `LDAPR`, NUMA Cohort/CNA locks, Lock-Free + Hazard Pointers/EBR, Chase–Lev Work-Stealing Go GMP/Tokio/Virtual Threads, CSP/Actors/`Pin`/Seastar, Blelloch Scan & GPU Warps, FastTrack/Loom/TLA+/DST)*.
- **Tier 1:**
  - **Parallel Computing** *(3 Ch · Tier 1)* — Amdahl/Gustafson & Gunther USL scaling, work-stealing, parallel scan/reduce, SIMT GPU primitives.
- **Tier 2:** *Digital Logic* *(3 Ch)*, *Systems Programming* *(3 Ch)*, *Storage Systems* *(3 Ch — NVMe/ZNS, RAID, erasure coding, Ceph)*.

### 05 · Networks and Distribution *(5 Handbooks — 3 Active)*
- **Active Today:** **Computer Networks (9 Ch)**, **Distributed Systems (10 Ch)**, **System Design (4 Ch)** *(BOE/Little's Law & Tail Hedging, gRPC/Expand–Contract/Idempotency/Outbox, Cache Stampedes/Hot Keys & Multi-Region Failover, Rate Limiting/Adaptive Load Shedding & Shuffle-Sharded Cells)*.
- **Tier 1:**
  - **Cloud Computing** *(3 Ch)* — AWS Nitro, Kubernetes internals (API/etcd/scheduler/CNI/CSI), Karpenter autoscaling, FinOps & DR.
- **Tier 2:** *Blockchain Systems* *(3 Ch — UTXO/Merkle tries, deterministic VMs, HotStuff/Mysticeti finality, rollups)*.

### 06 · Data Management *(5 Handbooks — 1 Active)*
- **Active Today:** **Databases & Storage Engines (10 Ch)** *(already covers core Data Engineering: Snowflake, BigQuery, Iceberg, Spark, Flink, Vector DBs)*.
- **Tier 1:**
  - **Information Retrieval** *(3 Ch)* — Lucene inverted indexes, FSTs, Roaring Bitmaps, BM25, dense vector + Hybrid RRF retrieval, NDCG.
- **Tier 2:** *Data Engineering* *(4 Ch — deep CDC/Debezium, orchestration, lineage)*, *Data Science* *(3 Ch)*, *Data Visualization* *(2 Ch)*.

### 07 · Software Engineering *(7 Handbooks)*
- **Tier 1:**
  - **Performance Engineering** *(3 Ch)* — HdrHistogram & coordinated omission, CPU/off-CPU flame graphs, PMU counters, backpressure.
  - **Software Testing** *(3 Ch)* — Property-based testing, fuzzing (AFL++/libFuzzer), Deterministic Simulation Testing (DST), chaos.
  - **Web Development** *(4 Ch)* — Blink/Gecko DOM/layout/compositor, V8 JIT/GC, Core Web Vitals, HTTP caching, CSP, Web Workers.
- **Tier 2:** *Developer Tools* *(3 Ch)*, *Software Engineering* *(3 Ch)*, *Human–Computer Interaction* *(3 Ch)*, *Mobile Development* *(3 Ch)*.

### 08 · Security and Privacy *(3 Handbooks — 2 Active)*
- **Active Today:** **Cryptography (8 Ch)** *(IND-CCA AEAD, Curve25519, Ed25519, TLS 1.3 & Signal Double Ratchet, NIST PQC FIPS 203/204/205, zk-SNARKs/STARKs, MPC/FHE, Constant-Time & KMS/HSM)*, **Computer Security (8 Ch)** *(Threat modeling, Passkeys/WebAuthn & OAuth 2.1, Capabilities & Google Zanzibar ReBAC, CET/PAC/MTE & Dirty Pipe, SOP/CORS/IMDSv2/Log4Shell, Cloud IAM/K8s/Firecracker, SLSA/Sigstore/XZ Utils, eBPF/PICERL & CaMeL AI Security)*.
- **Tier 2:** *Ethics and Privacy* *(3 Ch — differential privacy, fairness impossibility, accountability, datacenter energy)*.

### 09 · Artificial Intelligence *(5 Handbooks — 1 Active)*
- **Active Today:** **Machine Learning & Systems for AI (10 Ch)** *(Autodiff, Transformers/KV-Cache, FlashAttention-3, FP8/FP4/AWQ/QLoRA, 3D/4D Training, MoE/DeepSeek MLA, vLLM PagedAttention, SpecDec EAGLE/RadixAttention, RLHF/GRPO, Agentic Infra/MCP/Evals)*.
- **Tier 2:** *Artificial Intelligence* *(4 Ch — A*, SAT/CSP, MCTS, MDPs)*, *Deep Learning* *(3 Ch — loss landscapes, ViT, Diffusion, Chinchilla)*, *Natural Language Processing* *(4 Ch)*, *Computer Vision* *(3 Ch)*.

### 10 · Specialized Computing *(5 Handbooks)*
- **Tier 1:**
  - **Quantum Computing** *(4 Ch — extends Arch Ch 9)* — Dirac states, Bloch sphere, QFT/Shor/Grover, decoherence noise, Surface & qLDPC codes.
- **Tier 2:** *Signal Processing* *(3 Ch)*, *Computer Graphics* *(3 Ch)*, *Embedded Systems* *(4 Ch)*, *Robotics* *(3 Ch)*.
