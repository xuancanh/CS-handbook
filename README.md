# CS Handbook — Graduate & Staff / Principal Computer Science Reference

Live deployment: **[https://handbook.xuancanh.dev](https://handbook.xuancanh.dev)**

An interactive, progressive-depth technical slide deck and reference web application built for **Graduate CS students and Staff / Principal engineers**. Combines strict prerequisite closure, mathematical derivations, custom diagrams, and interactive simulators across a **10-Area, 54-Handbook CS taxonomy**.

---

## Live Complete Handbooks

| Area | Subject | Chapters | Highlights |
|---|---|---:|---|
| `02 · Algorithms & Theory` | **Data Structures** | 6 | Cache lines & AoS/SoA/Roaring Bitmaps, SIMD SwissTable & XOR/Ribbon Filters, In-RAM B-Trees/Eytzinger & ART, Timing Wheels/Fenwick/Lazy Segment Trees, HAMTs & Prolly Trees, Jacobson Rank/Select/Wavelet Trees/CSR/HyperLogLog++ |
| `03 · Programming Languages` | **Compilers** | 5 | Zero-copy/SIMD lexing & Pratt/LR parsing + Rowan CSTs, SSA Dominance Frontiers & GVN/SCCP/SROA, SelectionDAG/Chaitin–Briggs Graph Coloring/ThinLTO/BOLT, Tiered JITs/OSR & ZGC colored pointers, MLIR/XLA/TorchInductor/Triton & Wasm Cranelift |
| `04 · Systems` | **Operating Systems** | 10 | LDE, ELF/IFUNC, EEVDF/`sched_ext`, 4-level x86-64 VM/SLUB/MGLRU, RCU/Futex, VFS/`blk-mq`, `io_uring`/NAPI, VT-x/EPT/Containers, eBPF, GPU HMM/CXL & CrowdStrike/XZ forensics |
| `04 · Systems` | **Computer Architecture** | 10 | Data rep/logic, Pipelining, TAGE/Spectre, Tomasulo/ROB, Caches/Rowhammer, MESI/SC-DRF, SIMD/GPU Roofline, Chiplets/CXL, AI Accelerators & Quantum QEC, Heartbleed/ROP & CET/PAC/MTE/CHERI |
| `04 · Systems` | **Concurrency & Parallel Computing** | 8 | Linearizability & Herlihy Hierarchy, SC-DRF/x86-TSO/ARM64 `LDAPR`, NUMA locks/Flat Combining, Lock-Free + Hazard Pointers/EBR, Work-Stealing (Go GMP/Tokio/Loom), Async/Actors/Seastar, Blelloch Scan/GPU Warps, FastTrack/Loom/TLA+/DST |
| `05 · Networks & Distribution` | **Computer Networks** | 9 | Packet Switching/BDP, Physical Layer L1 (PAM4/QAM/Shannon/FEC) & Ethernet/Wi-Fi 7, IP/OSPF/BGP/RPKI, UDP/TCP/RACK-TLP, CUBIC/BBRv3/L4S, DNS/TLS 1.3/PQC/QUIC, Clos/Maglev/VXLAN-EVPN/AI RoCEv2 & UEC, eBPF/XDP DDoS & Outages, gRPC/SBE/WebRTC/Edge/5G/Starlink LEO |
| `05 · Networks & Distribution` | **Distributed Systems** | 10 | Partial Failure, HLC/TrueTime, CAP/PACELC/Linearizability, Broadcast Hierarchy, Raft/Paxos, 2PC/Spanner/Calvin, Consistent Hashing/SWIM, Kafka/Dynamo/S3/FDB, Tail Latency, Durable Execution/CRDTs/HotStuff/DAG-BFT, Control Planes/OTel & Postmortems |
| `05 · Networks & Distribution` | **System Design** | 4 | SLOs/Error Budgets/Little's Law & Tail-at-Scale Hedging, gRPC/Expand–Contract/Idempotency/Outbox CDC, Cache Stampedes/Hot Keys & Multi-Region Active-Active, Rate Limiting/Adaptive Load Shedding & AWS Shuffle-Sharded Cells |
| `06 · Data Management` | **Databases & Storage Engines** | 10 | Slotted Pages/Buffer Pool, B+Trees/B-Link/ART, LSM/Bloom/Ribbon/Parquet, 2PL/MVCC/SSI, WAL/ARIES/Aurora, Vectorized/JIT Execution, Cascades/`EXPLAIN`/Security, NewSQL (Spanner/CockroachDB/TiDB/FDB/Calvin), Data Warehouses, Iceberg/Spark/Flink & AI Vector DBs |
| `08 · Security & Privacy` | **Cryptography** | 8 | Perfect Secrecy & IND-CPA/CCA2, SHA-3/AES-GCM Forbidden Attack/Argon2id, RSA-OAEP & X25519 Montgomery Ladder, Ed25519/ECDSA PS3/CT Merkle Trees, TLS 1.3/Noise/Signal Double Ratchet/MLS, NIST PQC (ML-KEM/ML-DSA/SLH-DSA), zk-SNARKs/STARKs/MPC/FHE, Constant-Time/Heartbleed/`dudect`/KMS & HSM |
| `08 · Security & Privacy` | **Computer Security** | 8 | STRIDE/BeyondCorp/Confused Deputy, WebAuthn/OAuth 2.1 PKCE/JWT/SPIFFE, Capabilities & Google Zanzibar ReBAC, CET/PAC/MTE & Dirty Pipe, SOP/CORS/SSRF/Request Smuggling/Log4Shell, Cloud IAM/K8s/Firecracker, SLSA/Sigstore/SolarWinds/XZ `CVE-2024-3094`, eBPF Falco/PICERL & CaMeL AI Agent Security |
| `09 · Artificial Intelligence` | **ML & Systems for AI** | 10 | Autodiff/AdamW, Transformers/RoPE/GQA/KV-Cache, FlashAttention-1/2/3 & Triton/CUDA Graphs, FP8/FP4/AWQ/GPTQ/QLoRA, 3D/4D Training & DataLoaders, MoE & DeepSeek MLA, vLLM V1 PagedAttention & Disaggregated Serving, SpecDec EAGLE/RadixAttention, RLHF/DPO/GRPO, Agentic Infra/MCP/Evals |

---

## Core Architecture & Features

- **Dual-Mode Deck Engine:**
  - **Slide Mode:** Single `1440×900` visual canvas with progressive `<Fragment>` beats (`Space` / `→` / `←`), Study Notes drawer (`N`), Visual Overview Grid (`O`), and Present Mode (`F`).
  - **Reference Mode:** Continuous zero-animation view exposing all fragments, labs, full notes, and references for `Ctrl+F` lookup and clean `@media print` export.
  - **Persistent 3-Column UI:** Collapsible Course Navigation Rail (Left), Stage (Center), Collapsible "On This Page" TOC Rail (Right), plus `Cmd+K` instant search and `localStorage` persistence.
- **4-Persona Quality Bar ([REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md)):** Every subject undergoes independent reviews across Academic Rigor (Tenured CS Prof / PhD Chair), Principal Consumer Readability, Instructional & Slide Design, and Production Systems Theory-to-Practice Links.

---

## Local Development, Build & Deploy

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm run build     # tsc --noEmit && vite build (zero errors, zero >500 kB chunk warnings)
npm run deploy    # builds ./dist and deploys SPA assets via Wrangler
```

Governance & methodology docs: [GUIDANCE.md](GUIDANCE.md) · [REQUIREMENTS.md](REQUIREMENTS.md) · [REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md) · [SUBJECT_ROADMAP.md](SUBJECT_ROADMAP.md)
