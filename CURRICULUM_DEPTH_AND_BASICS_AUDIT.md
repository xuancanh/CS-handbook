# CS Handbook — All-54-Books Full-Spectrum (6-Stage) Curriculum Audit

> **Purpose:** Enforce the **6-Stage Full-Spectrum Coverage Standard** across ALL 54 handbooks (existing, finishing, and future) so zero subjects skip Basics/Formal Theory (*Bottom-Missing*), compress major subfields into 2 slides (*Middle-Compressed*), or omit 2024–2026 SOTA & Staff/Principal real-life production applications (*Top-Missing*).

---

## The Binding 6-Stage Full-Spectrum Bar (Every Subject)

| Stage | Required Scope | Failure Mode If Omitted |
|---|---|---|
| **1. Basics & First-Principles Intuition** | Core definitions, small hand-traceable worked examples, zero skipped undergrad fundamentals | *Bottom-Missing* (rusty reader lost in Ch 1) |
| **2. Foundations & Formal Theory** | Mathematical models, invariants, proofs, lower bounds, impossibility results, canonical taxonomies | *Theory-Light* (fails PhD/grad rigor) |
| **3. Core Mechanisms & Internals** | Algorithms, data structures, wire/on-disk/silicon layouts, state machines, kernel/engine paths | *Conceptual Only* (no engineering depth) |
| **4. Advanced Concepts & Deep Trade-Offs** | Concurrency, scaling cliffs, cross-layer interactions, adversarial/security edge cases | *Shallow Survey* (breaks under real complexity) |
| **5. Latest Developments & SOTA (2024–2026)** | Landmark-to-frontier papers, modern OSS engines, protocols, hardware capabilities | *Dated Syllabus* |
| **6. Real-Life Staff/Principal Applications** | End-to-end case studies, sizing math, CLI observability, tuning cliffs, CVEs & postmortems | *Top-Missing* (academic only, unusable at 3 AM) |

**Minimum Chapter Floors:** Core CS & engineering books target **6–12 chapters**; math, focused theory, and specialized books target **5–7 chapters**. Zero 3-chapter stubs; zero 2-slide compressions of major subfields.

---

## Section A — Audit of All 15 Existing Active Books

| Area | Subject | Current | Target | 6-Stage Audit & Priority Status |
|---|---|---:|---:|---|
| 02 | **Data Structures** | 6 ch | **10 ch (P1 Wave A)** | *Bottom-Missing*: Jumped straight to `AoS/SoA`, `SwissTable`, `ART`, `Prolly`. **Adding Ch 1, 3, 5, 7** (`07` Arrays/Linked Lists/Stacks/Queues/LRU, `08` Core Hash Tables/Chaining/Probing, `09` Trees/BST/AVL/Red-Black, `10` Heaps/Tries/Graphs/DSU). |
| 02 | **Algorithms** | 10 ch | **12 ch (P1 Wave B)** | *Bottom-Missing + Complexity-Light*: Skipped foundational Sorting/Binary Search/DFS-BFS/Topological Sort/SCCs and compressed `P/NP/Cook–Levin` into 2 slides inside `algo/10`. **Adding Ch 1** (`11-sorting-binary-search-graph-basics`) + **Ch 12** (`12-complexity-theory-hierarchies-pcp`: DTM/NTM, Time/Space Hierarchy, Savitch, `TQBF`, `L/NL/co-NL`, `BPP/RP`, `PH`, Barriers, `IP=PSPACE`, `PCP`, `#P`, `ETH/SETH`). |
| 03 | **Compilers** | 7 ch | **7 ch (Done)** | Full 6-stage coverage: Grammars/Automata Basics (`06`), SIMD Lexing/Pratt/LR (`01`), Semantic Types/ABIs (`07`), SSA (`02`), Codegen (`03`), Tiered JIT/ZGC (`04`), MLIR/Triton/Wasm (`05`). |
| 04 | **Operating Systems** | 10 ch | **11 ch (P1 Wave B)** | *Middle-Compressed*: Virtualization squeezed into 1 file (`os/08`) alongside Kernel Architectures & Containers. **Adding Ch 9** (`11-virtualization-hypervisors-internals`: Popek–Goldberg, VT-x/VMCS/`KVM_RUN`, Shadow vs 24-access 2D EPT/VPID, `virtio`/`vhost-user`/IOMMU/`VFIO`/`SR-IOV`, Pre/Post-copy Live Migration, Firecracker snapshots, SEV-SNP/TDX). |
| 04 | **Computer Architecture** | 10 ch | **10 ch (Pass)** | Verified 6/6: Ch 1 Data Rep/Logic/ISA through Speculation, Caches, MESI, GPU/TPU/Quantum, Heartbleed/Spectre/Silicon Security. |
| 04 | **Concurrency & Parallel Computing** | 8 ch | **8 ch (Pass)** | Verified 6/6: Linearizability → SC-DRF → Locks → Lock-Free/SMR → Work-Stealing → Async/Actors → GPU → Sanitizers/TLA+/DST. |
| 05 | **Computer Networks** | 9 ch | **10 ch (P1 Wave B)** | *Middle-Compressed*: **SDN** received only 2 slides inside `net/07`. **Adding Ch 8** (`10-sdn-programmable-dataplanes`: Control/Data split, OpenFlow/P4Runtime/gNMI, ONOS/OVN Raft controllers, OVS Megaflow vs DPDK/offload, B4/SWAN WAN TE, Andromeda/Nitro, RMT/PISA/P4 + INT, HSA/VeriFlow/Batfish). |
| 05 | **Distributed Systems** | 10 ch | **10 ch (Pass)** | Verified 6/6: Partial Failure → Clocks → Quorums/Broadcast Hierarchy → Raft/Paxos → 2PC/Spanner → Sharding → Kafka/Dynamo → Tail Latency → Durable Exec/CRDT/BFT → Control Planes/Postmortems. |
| 05 | **System Design** | 4 ch | **8 ch (P1 Wave A)** | *Bottom-Missing + Top-Missing*: Missing design framework, Storage Selection Matrix, Async Queues vs Event Logs/Sagas, and End-to-End Case Studies. **Adding Ch 1, 5, 7, 8** (`05` Framework + Storage Matrix, `06` Queues/Logs/Sagas/Temporal, `07` URL Shortener/Dynamo KV/Cron/News Feed, `08` Chat/Geo Ride-Hailing/Video CDN/Double-Entry Payments Ledger). |
| 05 | **Cloud Computing** | 3 ch | **8 ch (P1 Wave A)** | *Bottom-Missing + Middle-Missing*: Only had Nitro/VPC, K8s Control Plane, Autoscaling/DR. **Adding Ch 1, 3, 4, 5, 7** (`04` Cloud Foundations/Regions/AZs/Compute Spectrum, `05` EBS/S3/EFS Storage, `06` L4/L7 LBs/Anycast/CDN/Service Mesh, `07` Serverless/Isolates/GPU Batch, `08` IaC/GitOps/IAM/OTel). |
| 06 | **Databases & Storage Engines** | 10 ch | **10 ch (Pass; 11 P2 opt)** | Verified 6/6 across storage/indexes/MVCC/ARIES/NewSQL/Lakehouse/Vectors; optional P2 adds applied SQL patterns (CTEs, Window Functions, Temporal/Ledger Schema design). |
| 06 | **Information Retrieval** | 6 ch | **6 ch (Done)** | Full 6-stage coverage: Boolean/TF-IDF/Cranfield Eval (`04`), Inverted Indexes/FST/Roaring (`01`), BM25/BMW (`02`), Crawling/SimHash/PageRank (`05`), Query Intent/SymSpell/LambdaMART (`06`), Hybrid Vector/RRF/ColBERT (`03`). |
| 08 | **Cryptography** | 8 ch | **8 ch (Pass)** | Verified 6/6 (`A-/B+/A-/A-`): Perfect Secrecy → AEAD/KDF → X25519/RSA → Signatures/CT → TLS 1.3/Double Ratchet → PQC → ZK/MPC/FHE → Side Channels/KMS. |
| 08 | **Computer Security** | 8 ch | **8 ch (Pass)** | Verified 6/6 (`A-/A-/A-/A-`): Threat Modeling → Passkeys/OAuth → Zanzibar → Memory Corruption/CET/MTE → Web Sec → Cloud/K8s → SLSA/XZ → eBPF/PICERL/CaMeL. |
| 09 | **ML & Systems for AI** | 10 ch | **12 ch (P1 Wave B)** | *Bottom-Missing*: Jumped straight to Autodiff/Transformers/vLLM with zero coverage of Classical ML & Statistical Learning Theory/MLOps. **Adding Ch 1** (`11-classical-ml-linear-trees-ensembles`: Linear/Logistic Reg, Regularization, Bias–Variance, CV/Leakage, Decision Trees, Random Forests, XGBoost/LightGBM, SVM/Kernels, k-Means/PCA) + **Ch 2** (`12-statistical-learning-generalization-mlops`: ERM, PAC/VC/Rademacher bounds, Double Descent, ROC-PR/Calibration, Feature Stores/PIT Joins, Drift & Shadow Deployments). |

---

## Section B — Audit of All 12 Tier-1 Books Finishing in Current Batch (`task-1890`)

| Area | Subject | Launching At | P2 Target | Missing Foundations / Theory / Staff Applications for P2 + 4-Persona Audit |
|---|---|---:|---:|---|
| 01 | **Discrete Mathematics** | **7 ch** | **7 ch (Audited)** | Audited by 4 personas (`REVIEW_DISCRETE_MATH_4PERSONAS.md`); P0 fixes applied (König, Pigeonhole, `cake_lpr`, Miller–Rabin slide, Hierholzer $O(\|V\|+\|E\|)$, Ch 7 production bridges, SVGs & balanced checks). |
| 01 | **Linear Algebra** | 4 ch | **6 ch** | Prepend Gaussian Elimination/Rank-Nullity/Determinants Basics + append Matrix Calculus/Kronecker/Sparse Iterative Solvers (`CG`/`GMRES`). |
| 01 | **Probability & Statistics** | 5 ch | **7 ch** | Prepend Combinatorial Probability/PDF/CDF/Joint Basics + append Bayesian Conjugate Inference/MCMC/Regression Diagnostics. |
| 01 | **Optimization** | 3 ch | **5 ch** | Prepend Multivariate Gradients/Hessians/Line Search + append Stochastic Variance Reduction (`SVRG`), Mirror Descent & Escaping Saddles. |
| 01 | **Information Theory** | 3 ch | **5 ch** | Prepend Discrete Entropy Warmup & Log-Sum Bounds + append Rate–Distortion Lossy Compression (`JPEG`/`Opus`) & Differential Entropy. |
| 02 | **Formal Methods** | 3 ch | **5 ch** | Prepend Propositional/Predicate Proofs & Transition Modeling + append Alloy/TLA+ Staff Case Studies (Locks, Lease, 2PC). |
| 03 | **PL Semantics** | 3 ch | **5 ch** | Prepend BNF Syntax/Free-Bound Variables/Substitution + append Effect Systems, Gradual Typing & Algebraic Effects/Coroutines. |
| 04 | **Parallel Computing** | 6 ch | **6 ch (Done · Wave 2 Audit)** | Added Threads/SIMD/False Sharing Basics, OpenMP/Rayon/NUMA First-Touch/Stencils/SpMV, and Distributed MPI/Collectives Topology. |
| 07 | **Performance Engineering** | 6 ch | **6 ch (Done · Wave 2 Audit)** | Added Latency/Throughput/Amdahl/USE/RED Basics, Allocators (`jemalloc`/ZGC)/Disk I/O Profiling, and Open-Loop Load Testing/Continuous Fleet Profiling. |
| 07 | **Software Testing** | 6 ch | **6 ch (Done · Wave 2 Audit)** | Added EP/BVA/Unit Anatomy Basics, Integration `Testcontainers`/`Pact`/Playwright E2E, and Concurrency `TSan`/`Loom`/Security/CI Merge Queues. |
| 07 | **Web Development** | 7 ch | **7 ch (Done · Wave 2 Audit)** | Added Semantic HTML/CSS Cascade/Box/Flex/Grid/DOM Events Basics, JS Closures/Prototypes/Signals/React Compiler, and WCAG 2.2 AA/Uploads/SSE/WebSockets/WebRTC. |
| 10 | **Quantum Computing** | 4 ch | **6 ch** | Prepend Complex Linear Algebra/Tensor Product Refresher + append NISQ Variational (`VQE`/`QAOA`) & Physical Qubit Hardware Modalities. |

---

## Section C — Audit & Upgraded Budgets for All 27 Future (Tier-2) Books

No future book may launch as a 2–4 chapter survey. Every blueprint MUST satisfy the upgraded **5–8 chapter** full-spectrum allocation below before authoring starts:

| Area | Subject | Old | New Target | Mandatory 6-Stage Scope (Basics → Theory → Internals → Adv → SOTA → Staff Production) |
|---|---|---:|---:|---|
| 01 | **Calculus** | 3 ch | **5 ch** | Limits/Continuity → Derivatives/Integrals (1D) → Multivariable Gradients/Jacobians/Hessians → Vector Calculus/Stokes/ODEs → Reverse-Mode AD, Neural ODEs & Physics/Graphics Sims |
| 01 | **Numerical Computing** | 3 ch | **5 ch** | IEEE 754/BF16/FP8 Arithmetic → Conditioning & Stability → LU/QR/Cholesky & Eigen Solvers → Root Finding, Splines & Quadrature → Online Softmax, FlashAttention Numerics & Sparse Solvers |
| 02 | **Theory of Computation** | 4 ch | **6 ch** | Sets/Languages/DFA/NFA → Regular Pumping/CFG/PDA → Turing Machines & Decidability (Rice) → Time/Space Complexity (`P/NP/PSPACE/L`) → Interactive Proofs/PCP/Quantum (`BQP`) → Compilers/Regex ReDoS/Protocol Verification |
| 02 | **Computational Geometry** | 3 ch | **5 ch** | Predicates/Orientation/Robust Float Arith → Convex Hulls & Line Sweep → Triangulation/Delaunay/Voronoi → Spatial Trees (`k-d`, `R-tree`, `BVH`) → GIS PostGIS/H3, Game Collision & Ray Tracing |
| 03 | **Programming Fundamentals** | 4 ch | **6 ch** | Values/Types/Control Flow → Functions/Stack Frames/Recursion → Pointers/Heap/Ownership Basics → Modularity/Errors/Testing → I/O, Files, Async Basics & Debugging → Production CLI/Memory Leak Triage |
| 03 | **Functional Programming** | 3 ch | **5 ch** | Pure Functions/Immutability/Recursion → ADTs & Pattern Matching → Laziness, Monads & Functor Laws → Persistent Data Structures (HAMTs/Ropes) → Effect Systems (`ZIO`/Cats), Compilers & Immutable Infra |
| 03 | **Object-Oriented Design** | 3 ch | **5 ch** | Encapsulation/Classes/Interfaces → SOLID, Liskov & Composition vs Inheritance → Core GoF Patterns → Domain-Driven Design (Aggregates/Ports) → Modular Monoliths, Evolvable SDKs & Microservice Boundaries |
| 04 | **Digital Logic** | 3 ch | **5 ch** | Boolean Algebra/Gates/Karnaugh → Combinational Adders/MUX/ALUs → Sequential Flip-Flops/FSMs & Timing Setup/Hold → Verilog/SystemVerilog & FPGA Synthesis → Out-of-Order Control, Systolic Arrays & Formal Equivalence |
| 04 | **Systems Programming** | 3 ch | **6 ch** | ELF/Toolchain/Virtual Memory Layout → POSIX Processes, Signals & Pipe/Fork/Exec → Buffered vs Unbuffered File/Socket FDs → Non-Blocking `epoll`/`kqueue` & `io_uring` → Zero-Copy IPC/MMAP & Static Analysis → Production Daemons, Graceful Shutdown & `strace`/`gdb` |
| 04 | **Storage Systems** | 3 ch | **6 ch** | HDD Physics vs NAND Flash FTL/Wear Leveling → Block Protocols (`NVMe`, `ZNS`, `FDP`) → RAID, Checksums & Reed–Solomon Erasure Coding → Local/CoW Filesystems (`ext4`/`ZFS`) → Distributed Object/Block (`S3`, `Ceph`, `Longhorn`) → Disaggregated Cloud Storage, Silent Corruption & Tail Recovery |
| 05 | **Blockchain Systems** | 3 ch | **6 ch** | Hash Chains, Merkle Trees & Signatures → UTXO vs Account State Machines → Nakamoto PoW vs BFT/PoS Finality (`Casper`/`Tendermint`) → Deterministic Execution (`EVM`/`Move`/Gas Metering) → L2 Rollups (`Optimistic` vs `ZK-Rollup`), MEV & Light Clients → Formal Contract Security, Bridge Exploits & Node Pruning |
| 06 | **Data Engineering** | 4 ch | **7 ch** | Schemas, Serialization (`Avro`/`Protobuf`/`Parquet`) & Ingestion → Batch Engines (`Spark`/`DuckDB`) → CDC (`Debezium`) & Streaming (`Flink` Watermarks/State) → Data Warehouses vs Lakehouses (`Iceberg`/`Delta`) → Orchestration (`Dagster`/`Airflow`), Quality & Lineage → Zero-Copy Arrow, DuckLake & Petabyte Backfills/Skew |
| 06 | **Data Science** | 3 ch | **5 ch** | Sampling, Cleaning & EDA Pitfalls → Hypothesis Testing, Power & Multiple Comparisons → Observational Causal Inference (DID, IV, Propensity) → Experimentation Platforms (A/B, CUPED, Network Spillover) → Reproducible Notebooks, Uplift & Exec Decision Memos |
| 06 | **Data Visualization** | 2 ch | **5 ch** | Visual Perception & Marks/Channels → Distributions, Uncertainty & Multi-Dim Views → Scales, Log/TailPlots (Latency `HdrHistogram`) & Maps → High-Volume Canvas/WebGL Rendering (`Vega`/Observable) → Production Observability Dashboards (Golden Signals, Heatmaps, Flamegraphs) |
| 07 | **Developer Tools** | 3 ch | **6 ch** | POSIX Shell, Pipelines & Process Control → Git DAG Internals, Rebase, Bisect & Monorepos → Dependency SAT Solving, Lockfiles & Hermeticity → Build Graphs (`Bazel`/`Buck2`/Remote Cache) → Profilers, `rr` Time-Travel Debuggers & LSPs → Devcontainers, Fast CI & Fleet Artifact Signing |
| 07 | **Software Engineering** | 3 ch | **6 ch** | Requirements, RFCs & Architecture Decision Records → Modularity, Coupling & Evolutionary Design → Backwards-Compatible APIs & Contract Versioning → Code Review, Trunk-Based Dev & Feature Flags → Technical Debt, Large-Scale Migrations & Strangler Fig → Production Incidents, Postmortems & Org Scaling |
| 07 | **Human–Computer Interaction** | 3 ch | **5 ch** | Human Perception, Fitts'/Hick's Laws & Mental Models → Task Analysis, Wireframing & State Feedback → Accessibility (`WCAG AA`, ARIA, Keyboard Focus) → Usability Evaluation & Latency Perception (<100 ms) → Design Systems, Streaming AI UX & Generative UI Trust |
| 07 | **Mobile Development** | 3 ch | **6 ch** | iOS/Android Lifecycles & Sandboxed Storage → Declarative UI (SwiftUI/Compose) & Unidirectional State → 120 Hz Rendering, Frame Drops & Memory Limits → Offline-First SQLite Sync, CRDTs & Optimistic UI → Background Work, Battery Wakeups & Push/Keychain → App Size, Crashlytics, Store Rollouts & Deep Links |
| 08 | **Ethics and Privacy** | 3 ch | **5 ch** | Computing Ethics & Dual-Use Governance → Formal Privacy: `k`-Anonymity vs $(\epsilon, \delta)$-Differential Privacy → `DP-SGD`, PATE & Federated Analytics → Algorithmic Fairness Impossibility Theorems (Chouldechova) → Provenance/Watermarking, AI Alignment Governance & Datacenter Energy/Water |
| 09 | **Artificial Intelligence** | 4 ch | **6 ch** | Rational Agents & Uninformed Search (BFS/DFS/IDS) → Informed Heuristic Search (`A*`, `IDA*`, Admissibility) → Constraint Satisfaction (`CSP`) & `SAT`/`CDCL` → Adversarial Games, Minimax, Alpha-Beta & `MCTS`/`AlphaZero` → Sequential Decisions (`MDP`, `POMDP`, Bellman Optimality) → Symbolic + LLM Planning (`PDDL`, Tool Search) & Game/Robotics Solvers |
| 09 | **Deep Learning** | 3 ch | **6 ch** | Perceptrons, MLPs & Universal Approximation → Backprop, Initialization, ResNets & Norm Geometry → Optimization Dynamics (`AdamW`/`Muon`), Regularization & Double Descent → Architectures (`CNN`, `Transformer`, `SSM`/`Mamba`) → Generative Models (`VAE`, `GAN`, `Diffusion`, `Flow Matching`) → Chinchilla Scaling Laws, Emergent Capabilities & Prod Training Stability |
| 09 | **Natural Language Processing** | 4 ch | **6 ch** | N-grams, Smoothing & Linguistic Structure → Word Vectors & Byte-Level `BPE`/SentencePiece → Sequence Modeling (`RNN`/`LSTM` → Cross/Self-Attention) → Positional Encoding (`RoPE`/`ALiBi`) & Context Generalization → Decoding (`Greedy`/`Beam`/`Top-p`/`Min-p`) & Multilingual IR → Long-Context Benchmarks, Grounding & Real-Time Conversational NLP |
| 09 | **Computer Vision** | 3 ch | **6 ch** | Digital Image Formation, Color Spaces & Filtering → Classical Features (`Sobel`, `SIFT`, Optical Flow) → Pinhole/Epipolar Geometry, Homography & Calibration → Spatial CNNs, ViTs & Modern Object Detection (`DETR`/`YOLO`) → Segmentation (`SAM`), Multimodal (`CLIP`/VLMs) & Video → 3D Reconstruction (`NeRF`, `3D Gaussian Splatting`) & Edge Inference |
| 10 | **Signal Processing** | 3 ch | **5 ch** | Continuous vs Discrete Signals, Nyquist–Shannon & Aliasing → LTI Systems, Convolution & Impulse Response → `Z`-Transform, `DFT`/`FFT` & Spectral Leakage/Windows → `FIR`/`IIR` Filter Design & Fixed-Point Quantization SNR → Wavelets, `OFDM`, Audio Codecs (`Opus`) & SDR/Radar Pipelines |
| 10 | **Computer Graphics** | 3 ch | **6 ch** | 2D/3D Homogeneous Transforms & Quaternions → Rasterization, Barycentric Interpolation & Z-Buffer → Programmable Shaders, Textures & Mipmapping → Physically Based Rendering (`PBR`, Microfacet BRDF) → Ray/Path Tracing, `BVH` Acceleration & Monte Carlo Denoising → Vulkan/WebGPU Tile Renderers, Mesh Shaders & Real-Time Frame Pacing |
| 10 | **Embedded Systems** | 4 ch | **6 ch** | MCU Memory Maps, `MMIO` & `volatile`/Linkers → Clocks, Timers, Interrupts & DMA Ring Buffers → Serial Buses (`UART`, `SPI`, `I2C`, `CAN`) & ADC/DAC → RTOS Scheduling, Priority Inheritance & `WCET` → Firmware Over-the-Air, Watchdogs & Secure Boot → Automotive/Drone/Edge Telemetry & Hardware-in-the-Loop Debugging |
| 10 | **Robotics** | 3 ch | **6 ch** | Rigid Transforms (`SO(3)`/`SE(3)`), Quaternions & Frames → Forward/Inverse Kinematics & Jacobians → State Estimation (`Kalman`/`EKF`, Particle Filters, `Factor-Graph SLAM`) → Motion Planning (`Dijkstra`, `A*`, `RRT*`, `PRM`, Trajectory Opt) → Control Theory (`PID`, `LQR`, Model Predictive Control `MPC`) → Sim-to-Real, VLA/Policy Execution & Safety Envelopes |

---

## Execution Status
1. **DONE (`task-1890`):** Completed all 12 Tier-1 launch books (`Discrete Math 7`, `Linear Algebra 4`, `Prob & Stat 5`, `Optimization 3`, `Info Theory 3`, `Formal Methods 3`, `PL Semantics 3`, `Parallel Computing 3`, `Software Testing 3`, `Perf Eng 3`, `Web Dev 4`, `Quantum Computing 4`).
2. **DONE — Wave A (`+13 ch`, `task-2038`):** `Data Structures 6→10`, `Cloud Computing 3→8`, `System Design 4→8`.
3. **DONE — Wave B (`+6 ch`, `task-2043`) + P0 Fixes (`task-2188`):** `Algorithms 10→12`, `Computer Networks 9→10`, `Operating Systems 10→11`, `ML & Systems for AI 10→12`. Wave-1 4-Persona audits finished (`REVIEW_P1_DELTAS_ALGO_NET_OS_ML_4PERSONAS.md`, `REVIEW_P1_EXPANDED_DS_CLOUD_SYSDESIGN_4PERSONAS.md`, `REVIEW_DISCRETE_MATH_4PERSONAS.md`) and all verified P0 fixes applied (`task-2188`).
4. **DONE — Milestone 1 P2 Engineering (`+17 ch`, `task-2158`):** `Compilers 5→7`, `IR 3→6`, `WebDev 4→7`, `Perf 3→6`, `Testing 3→6`, `Parallel 3→6`.
5. **NEXT — Milestone 2 (`+14 ch` + `8` Audits):** `Formal 3→5`, `PLSem 3→5`, `Quantum 4→6`, `Linear Algebra 4→6`, `Prob & Stat 5→7`, `Optimization 3→5`, `Info Theory 3→5` + 4-Persona audits of expanded P2 engineering subjects & theory/math Tier-1 subjects.
