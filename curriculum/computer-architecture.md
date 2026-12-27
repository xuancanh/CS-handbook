# Computer Architecture — Dependency-Ordered Course Blueprint

**Golden Rule (Strict Prerequisite Closure):** Every chapter builds strictly on concepts already introduced in earlier chapters. Chapter 1 begins cleanly from basic programming (instructions, variables, RAM) with zero unexplained hardware jargon; later chapters progress cleanly into Graduate & Staff/Principal microarchitecture, GPU/AI silicon, and hardware security.

---

## Chapter 1: How a Computer Executes Instructions *(Foundations — Zero Jargon Leaks)*
*Prerequisites: Basic programming (C/Python/assembly intuition) and binary/hex numbers.*

- **Topic 1.1: The Stored-Program Computer & Fetch–Decode–Execute** — CPU, registers, ALU, PC, RAM, why registers are ~100× faster than RAM, interactive Fetch–Decode–Execute stepper.
- **Topic 1.2: Quantitative Performance — Iron Law, Amdahl's Law & the Power Wall** — `Time = IC × CPI × Cycle`, Amdahl's Law parallel ceiling, Dennard scaling collapse & dark silicon (`P = C·V²·f`).
- **Topic 1.3: ISA Design — RISC vs. CISC** — Fixed-width RISC (ARM64/RISC-V) vs. variable-length CISC (x86-64 µop decode), ABI calling conventions, endianness.

---

## Chapter 2: Pipelining and Hazards
*Prerequisites: Chapter 1.*

- **Topic 2.1: Classic 5-Stage Pipeline** — `IF → ID → EX → MEM → WB`, throughput vs. latency, ideal CPI = 1.
- **Topic 2.2: Structural, Data & Control Hazards** — RAW/WAR/WAW, forwarding/bypassing paths, load-use bubbles, interactive 5-Stage Pipeline & Forwarding Lab.
- **Topic 2.3: Precise Exceptions in Pipelined CPUs** — Synchronous traps vs. asynchronous interrupts mid-pipeline, why retiring in program order matters.

---

## Chapter 3: Branch Prediction and Speculative Execution
*Prerequisites: Chapters 1 & 2.*

- **Topic 3.1: The Branch Penalty & Branchless Code** — Why 15–20 stage pipelines lose ~15–20 cycles per mispredict, `CMOV`/predication in HFT & tight loops.
- **Topic 3.2: Dynamic Predictors — 2-Bit, BTB, RAS, Gshare & TAGE** — Local vs. global history, Return Address Stack, TAGE (Seznec & Michaud 2006), Perceptron predictors, interactive Branch Predictor Simulator.
- **Topic 3.3: Speculative Execution Security** — Spectre v1/v2, Meltdown, Retbleed, Retpoline / eIBRS / IBPB / STIBP & production overhead.

---

## Chapter 4: Out-of-Order Execution & Superscalar Microarchitecture
*Prerequisites: Chapters 2 & 3.*

- **Topic 4.1: Instruction-Level Parallelism & Register Renaming** — Eliminating WAR/WAW false dependencies via physical register file (PRF) & Rename Map Table (RAT).
- **Topic 4.2: Tomasulo's Algorithm & the Reorder Buffer (ROB)** — Issue, Reservation Stations, Common Data Bus (CDB), speculative out-of-order execute + in-order commit, interactive Tomasulo/ROB Simulator.
- **Topic 4.3: Load/Store Queues & Modern Wide Cores** — Memory disambiguation, store-to-load forwarding (and 4K aliasing stalls), µop caches, wide-issue cores (Apple M-series, AMD Zen 5, Intel Lion Cove).

---

## Chapter 5: Memory Hierarchy, CPU Caches & DRAM
*Prerequisites: Chapters 1 & 4.*

- **Topic 5.1: Locality & Set-Associative Cache Geometry** — `Tag | Index | Offset` bitfield, 3Cs misses, write-back vs. write-through, LRU/PLRU/SRRIP, interactive Set-Associative Cache Simulator (including power-of-2 stride thrashing).
- **Topic 5.2: Advanced Cache Microarchitecture** — Non-blocking MSHRs, VIPT L1 indexing, stride/stream prefetchers, inclusive vs. non-inclusive vs. exclusive LLCs.
- **Topic 5.3: DRAM Internals & Cache-Aware Optimization** — Banks/rows/row-buffer hits vs. conflicts, DDR5/HBM3e, AoS vs. SoA, loop tiling, HFT cache warming & Rowhammer security.

---

## Chapter 6: Multicore Coherence & Memory Consistency Models
*Prerequisites: Chapter 5.*

- **Topic 6.1: Cache Coherence & MESI/MOESI Protocols** — Write-invalidate snooping, MSI → MESI → MOESI/MESIF, true vs. false sharing, interactive MESI Coherence Lab.
- **Topic 6.2: Scalable Interconnects & NUMA** — Directory protocols, ring/2D-mesh NoCs (UPI, Infinity Fabric), NUMA latency & bandwidth cliffs.
- **Topic 6.3: Hardware Memory Consistency Models** — SC vs. x86-TSO vs. ARM64/RISC-V weak ordering, store buffers, invalidation queues, Store-Buffering / Message-Passing / IRIW litmus tests, `MFENCE`/`DMB`.

---

## Chapter 7: I/O Architecture, High-Speed Fabrics (PCIe / CXL / AXI), Interrupt Routing & DMA/IOMMU
*Prerequisites: Chapters 1–6.*

- **Topic 7.1: I/O Foundations, Ordering Invariants & On-Chip / PCIe Fabrics** — MMIO (`UC`/`WC`) vs. Port I/O & bus bottlenecks, polling vs. interrupts vs. DMA cycle math; formal producer–consumer posted-write ordering invariants (`dma_wmb()` before MMIO doorbell writes + `readl()` flush); SoC AMBA AXI4/ACE/CHI meshes and PCIe TLP/DLLP credit flow control (`P`/`NP`/`Cpl`) across Gen3–Gen6 lanes.
- **Topic 7.2: Interrupt Routing, DMA Ring Engines & IOMMU Hardware Isolation** — Legacy IO-APIC pins vs. x86 Local APIC & ARM GICv3 `ITS`/`MSI-X` per-core vectors, lockless scatter-gather (`SGL`/NVMe `PRP`/`SQ`/`CQ`) rings; formal IOMMU (`VT-d`/`AMD-Vi`/`SMMU`) & Interrupt Remapping proofs + PCIe `ACS` P2P containment; non-coherent DMA vs. coherent **Intel DDIO** ("Leaky DMA" LLC thrashing & `CAT` mitigation); 2-level `IOTLB` thrashing & `ATS`/`PRI`/`PASID` Shared Virtual Addressing.
- **Topic 7.3: 2024–2026 SOTA Fabrics & Staff Production I/O Forensics** — PCIe Gen6 PAM4 signaling + fixed 256-byte Flit mode + lightweight FEC, `CXL 3.x` (`.io`/`.cache`/`.mem`) Back-Invalidation coherency & `CXL IDE`, `NVLink-C2C` / `NVLink 5` & `UALink 1.0` scale-up fabrics; Staff production triage (`lspci -vvv` `LnkSta`/MPS/`AER`, `/sys/kernel/iommu_groups`, `ethtool -C` coalescing vs. HFT latency, `vfio-pci`/DPDK hugepage pinning), and interactive **PCIe Ordering, IOMMU & DDIO Lab (`PciDmaIommuLab`)**.

---

## Chapter 8: Data-Level Parallelism — SIMD, Vectors & GPU Architecture
*Prerequisites: Chapters 4, 5, and 6.*

- **Topic 8.1: SIMD & Vector ISAs** — AVX2 / AVX-512 / ARM NEON vs. vector-length-agnostic ARM SVE / RISC-V RVV, predication masks, SIMD downclocking pitfalls, database & JSON vectorization (simdjson).
- **Topic 8.2: GPU SIMT Microarchitecture** — SMs, Warps/Wavefronts, warp divergence, zero-overhead latency hiding, global memory coalescing, shared-memory bank conflicts, interactive GPU Warp & Coalescing Lab.
- **Topic 8.3: Tensor Cores, Systolic Arrays & the Roofline Model** — Matrix-multiply systolic arrays (Google TPU, NVIDIA Tensor Cores), Williams et al. (2009) Roofline Model (`Arithmetic Intensity` vs. Compute/HBM ceiling) interactive calculator, FlashAttention memory-hierarchy intuition.

---

## Chapter 9: Hardware Security, Top-Down Profiling & Modern Silicon *(Staff / Principal Capstone)*
*Prerequisites: Chapters 1–8.*

- **Topic 9.1: Microarchitectural Side Channels & Fault Attacks** — Flush+Reload, Prime+Probe, Intel CAT partitioning, Rowhammer/TRR, constant-time cryptography.
- **Topic 9.2: Top-Down Microarchitecture Analysis (TMA)** — Yasin (ISPASS 2014) 4-bucket pipeline slot attribution (Frontend Bound, Backend Bound, Bad Speculation, Retiring) + interactive Top-Down TMA Triage Lab.
- **Topic 9.3: Post-Moore Silicon — Chiplets, CXL & Custom Accelerators** — Die yield economics & UCIe chiplets, CXL.mem memory pooling & tiering, NPU/DPU/SmartNIC offload trade-offs, RISC-V custom ISA extensions.
- **Topic 9.4: Hardware Virtualization & I/O Isolation *(Cross-Chapter Bridge)*** — Architectural summary bridging Popek–Goldberg & 2D SLAT (`EPT`/`NPT`) to *Operating Systems* Ch. 9 (`11-virtualization-hypervisors-internals`) and PCIe/DDIO/IOMMU isolation to *Computer Architecture* Ch. 7 (`11-io-pcie-cxl-dma-iommu`).

---

## Chapter 10: AI Accelerators, Heterogeneous Silicon & Quantum Computing *(Frontier Compute)*
*Prerequisites: Chapters 1–9.*

- **Topic 10.1: Modern AI Accelerators & Beyond-Von-Neumann Silicon** — Google TPU v4/v5p/v6e (Systolic Arrays + Optical Circuit Switches), NVIDIA Blackwell / NVLink-NVSwitch & FP8/FP4 Transformer Engine, Cerebras Wafer-Scale Engine (WSE), Groq LPU (deterministic SRAM-only compiler-scheduled silicon), Processing-in-Memory (PIM), and Co-Packaged Optics (CPO).
- **Topic 10.2: Quantum Computing Architecture from First Principles** — Classical bit vs. Qubit ($\alpha|0\rangle + \beta|1\rangle$), Bloch Sphere, Superposition, Measurement Collapse, Entanglement & Interference; Quantum Gates (`X`, `H`, `Z`, `CNOT`) & worked Bell-State circuit; interactive **Quantum Qubit & Circuit Simulator (`QuantumQubitCircuitLab`)**.
- **Topic 10.3: Physical Qubits, Control Hardware & Fault-Tolerant QEC** — Shor's (breaking RSA/ECC → Post-Quantum Crypto) vs. Grover's algorithm (why quantum is NOT a faster general CPU); Superconducting Transmons (15 mK dilution refrigerators) vs. Trapped Ions vs. Neutral Atoms vs. Photonic; $T_1/T_2$ decoherence & classical FPGA control electronics; NISQ vs. Surface Codes, Stabilizers, Google Willow below-threshold QEC (Nature 2024) & qLDPC codes.

---

## Chapter 11: Memory Corruption Exploits & Hardware Security Mitigations *(Heartbleed, ROP, CET, MTE, CHERI & Confidential Compute)*
*Prerequisites: Chapters 1–9.*

- **Topic 11.1: Memory-Safety Exploits at the Byte Level** — Stack frame anatomy & Classic Stack Buffer Overflow (overwriting saved `%rip`); **Heartbleed (CVE-2014-0160)** byte-level walkthrough (OpenSSL TLS Heartbeat `memcpy(bp, pl, 65535)` leaking adjacent heap RSA keys/cookies); Heap Use-After-Free (UAF) & Out-of-Bounds (OOB); Code-Reuse Attacks (**Return-Oriented Programming [ROP]** & JOP defeating `NX`/`DEP`); interactive **Heartbleed & Hardware Defense Lab (`HeartbleedMemorySafetyLab`)**.
- **Topic 11.2: Silicon Memory-Safety & Control-Flow Defenses** — `NX/XD` (`W^X`), Stack Canaries & ASLR/KASLR bypasses; Hardware Control-Flow Integrity (**Intel CET** Shadow Stack `SHSTK` + Indirect Branch Tracking `IBT`/`ENDBR64`; **ARM PAC** Pointer Authentication + **BTI**); Hardware Memory Tagging (**ARM MTE** 4-bit lock-and-key catching Heartbleed/UAF); **CHERI / Morello** 129-bit unforgeable hardware capabilities mathematically eliminating spatial/temporal memory corruption.
- **Topic 11.3: Modern Microarchitectural Vulnerabilities & Hardware Roots of Trust** — Complete modern CPU vulnerability map: Spectre/Meltdown → Foreshadow (L1TF) → MDS (ZombieLoad/RIDL) → Downfall (AVX Gather) → Zenbleed (Zen 2 register file) → Hertzbleed (DVFS frequency side channel) & Voltage Glitching (Plundervolt); Hardware Roots of Trust (TPM 2.0, Measured Boot, Apple Secure Enclave) & Confidential Compute (Intel SGX vs. TDX, AMD SEV-SNP, ARM CCA).
