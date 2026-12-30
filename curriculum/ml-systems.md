# Machine Learning & Systems for AI — Graduate & Staff/Principal Curriculum Blueprint

> **Design Bar:** Built across all **6 Full-Spectrum Stages** (Basics → Formal Theory → Core Mechanisms/Internals → Advanced → 2024–2026 SOTA → Staff/Principal Production). Bridges **Classical Machine Learning & Statistical Learning Theory/MLOps** (Regression, Regularization, Bias–Variance, Trees, Random Forests, XGBoost/LightGBM, SVMs, Clustering, PAC/VC/Rademacher generalization bounds, Double Descent, Feature Stores & Drift) smoothly into **2024–2026 Frontier AI Systems** (Autodiff, Transformers, FlashAttention-3, Triton/CUDA, 3D/4D Parallelism, Cluster Orchestration/Data I/O/Profiling/MLPerf, MoE/DeepSeek MLA, vLLM/PagedAttention, Disaggregated Prefill/Decode, Speculative Decoding, Multimodal VLM EPD / DiT Video / Sparse RecSys Serving, RLHF/GRPO, and Agentic Infra/Evals). Strict prerequisite closure and bespoke interactive labs in every chapter.

---

## Causal Dependency Map

```
Ch 1: Classical ML Foundations — Linear Models, Ensembles & Unsupervised Learning (Basics & Mechanism)
  └─▶ Ch 2: Statistical Learning Theory, Evaluation & Production MLOps (PAC/VC, Calibration, Feature Stores, Drift)
        └─▶ Ch 3: Tensors, Autodiff & Optimization Foundations (Compute graphs, backprop, AdamW, precision)
              └─▶ Ch 4: Transformer Architecture, Attention & KV-Cache Physics (SDPA, RoPE, GQA, memory math)
                    ├─▶ Ch 5: GPU Memory Hierarchy, FlashAttention & Custom Kernels (SRAM tiling, Triton, CUDA Graphs)
                    └─▶ Ch 6: LLM Quantization & Low-Precision Numerics (BF16, FP8, FP4, AWQ, GPTQ, KV quantization)
                          └─▶ Ch 7: Distributed Training: Data, Tensor, Pipeline & Context Parallelism (ZeRO/FSDP, 3D/4D)
                                └─▶ Ch 8: AI Cluster Orchestration, Data/Checkpoint I/O, Profiling & MLPerf (DALI/GDS, Young–Daly DCP, Slurm/Kueue, nsys/ncu, DCGM/XID)
                                      └─▶ Ch 9: Mixture-of-Experts (MoE) & Frontier Architectures (Routing, EP, DeepSeek MLA, SSMs)
                                            └─▶ Ch 10: LLM Inference Engines: vLLM, PagedAttention & Scheduling (Prefill vs. Decode, Chunked, Disaggregated)
                                                  └─▶ Ch 11: Speculative Decoding, Caching & Production Serving Economics (Prefix Cache, EAGLE/Medusa, SLA/SLO)
                                                        └─▶ Ch 12: Multimodal (VLM EPD), Diffusion/Video (DiT) & RecSys/Embedding Serving (AnyRes, xDiT, TeaCache, DLRM All-to-All)
                                                              └─▶ Ch 13: Post-Training, Alignment & Reasoning Scaling (SFT, RLHF/PPO, DPO, GRPO, Test-Time Compute)
                                                                    └─▶ Ch 14: Agentic Infrastructure, RAG, Guardrails & Production Evals (Sandboxes, MCP, Security, Monitoring)
```

---

## Chapter 1: Classical ML Foundations — Linear Models, Ensembles & Unsupervised Learning (`src/content/ml/11-classical-ml-linear-trees-ensembles`)
- **Prerequisites:** Basic programming and high-school algebra/calculus intuition. Zero ML jargon assumed.
- **Topic 1.1 — Supervised Learning, Linear/Logistic Regression & Regularization (`Concept` → `Mechanism`):** Features, labels, loss surfaces, OLS closed-form & gradient descent, Logistic Regression & log-loss, L1 Lasso sparsity vs. L2 Ridge shrinkage, feature scaling, train/val/test splits & data leakage traps.
- **Topic 1.2 — Decision Trees, Bagging, GBDTs (`XGBoost`/`LightGBM`) & Unsupervised Learning (`Mechanism` → `SOTA` → `Staff App`):** Gini/Entropy impurity splits, CART overfit pruning, Bagging & Random Forests, Gradient Boosted Decision Trees (`XGBoost` second-order Taylor gain + `LightGBM` histogram binning), why GBDTs still dominate tabular data over Transformers, SVMs & RBF kernels, $k$-Means, GMMs & PCA; **Interactive Lab: `ClassicalMlBiasVarianceGbdtLab`**.

## Chapter 2: Statistical Learning Theory, Generalization & Production MLOps (`src/content/ml/12-statistical-learning-generalization-mlops`)
- **Prerequisites:** Chapter 1 (linear models, regularization, bias–variance, ensembles).
- **Topic 2.1 — ERM, PAC Learning, VC Dimension, Rademacher Bounds & Double Descent (`Concept` → `Theory`):** Empirical Risk Minimization, Hoeffding uniform convergence, PAC ($\epsilon, \delta$) sample complexity, VC Dimension, Rademacher complexity, classical U-curve vs. modern interpolation **Double Descent** & implicit bias of SGD.
- **Topic 2.2 — Imbalanced Metrics, Feature Stores, Drift & Production MLOps (`Internals` → `Staff App`):** ROC-AUC vs. PR-AUC under 0.1% class imbalance, Expected Calibration Error (Platt/Isotonic scaling), offline/online **Feature Stores & Point-in-Time (`ASOF`) joins** preventing training-serving skew, Covariate vs. Label vs. Concept Drift (`PSI`/`KS`), Shadow/Canary rollouts & continuous retraining; **Interactive Lab: `GeneralizationAndMlopsDriftLab`**.

## Chapter 3: Tensors, Autodiff & Optimization Foundations (`src/content/ml/01-autodiff-optimization`)
- **Prerequisites:** Chapters 1–2 (linear models, gradients, empirical risk, regularization).
- **Topic 3.1 — Tensors, Compute Graphs & Reverse-Mode Autodiff (`Concept` → `Mechanism`):** Forward vs. backward pass on a concrete 4-node scalar/matrix graph; why reverse-mode autodiff computes millions of gradients in $O(1)$ backward passes; activation memory vs. recomputation (activation checkpointing); **Interactive Lab: `AutodiffComputeGraphLab`**.
- **Topic 3.2 — Loss Landscapes, Optimizers & Mixed-Precision Training (`Concept` → `Mechanism` → `Internals`):** Cross-entropy & perplexity; SGD → Momentum → Adam / AdamW (16 bytes/param optimizer state memory derivation!); vanishing/exploding gradients, LayerNorm/RMSNorm, residual connections; FP32 vs. FP16 loss scaling vs. BF16.

## Chapter 4: Transformer Architecture, Attention & KV-Cache Physics (`src/content/ml/02-transformers-kv-cache`)
- **Prerequisites:** Chapter 3 (tensors, matmul, softmax, backprop, BF16 bytes).
- **Topic 4.1 — Tokenization, Self-Attention & Modern Transformer Blocks (`Concept` → `Mechanism`):** BPE tokenization; Scaled Dot-Product Attention ($\text{softmax}(QK^T/\sqrt{d_k})V$) worked $3\times 4$ matrix example; causal masking; Multi-Head Attention (MHA) → MQA → **Grouped-Query Attention (GQA)**; RoPE (Rotary Positional Embeddings), SwiGLU & Pre-RMSNorm; Chinchilla scaling laws.
- **Topic 4.2 — Prefill vs. Decode & KV-Cache Memory Physics (`Mechanism` → `Internals`):** Autoregressive decode loop; exact KV-cache memory formula ($2 \cdot L \cdot n_{\text{kv}} \cdot d_h \cdot S \cdot B \cdot \text{bytes}$); why **Prefill is Compute-Bound** ($O(S^2)$ GEMM) while **Decode is HBM Bandwidth-Bound** (arithmetic intensity $\approx 1$ GEMV); **Interactive Lab: `KvCacheRooflineLab`**.

## Chapter 5: GPU Memory Hierarchy, FlashAttention & Custom Kernels (`src/content/ml/03-flashattention-kernels`)
- **Prerequisites:** Chapters 3–4 (attention matrix $QK^T$, HBM vs. SRAM bandwidth intuition).
- **Topic 5.1 — Why Standard Attention Hits the HBM Wall & FlashAttention (`Concept` → `Mechanism` → `Internals`):** Materializing $N\times N$ attention in HBM ($O(N^2)$ memory/I/O); **Online Softmax** (Milakov & Gimelshein 2018) worked 2-block numerical rescaling; **FlashAttention-1/2/3** (Dao et al. NeurIPS 2022, ICLR 2024, 2024 Hopper TMA/WGMMA async overlap & FP8); **Interactive Lab: `FlashAttentionTilingLab`**.
- **Topic 5.2 — Kernel Fusion, Triton, `torch.compile` & CUDA Graphs (`Internals` → `SOTA`):** Memory-bound elementwise fusion; Python overhead & **CUDA Graphs** eliminating host launch latency; OpenAI **Triton** block-level programming walkthrough & PyTorch `torch.compile` (TorchDynamo + TorchInductor).

## Chapter 6: Quantization & Low-Precision Numerics (`src/content/ml/04-quantization-numerics`)
- **Prerequisites:** Chapters 3–5 (BF16/FP16, GEMM/GEMV Roofline, KV-cache).
- **Topic 6.1 — IEEE 754, BF16, FP8 & FP4 Formats (`Concept` → `Mechanism`):** Sign/exponent/mantissa bitfields (`FP32`, `FP16`, `BF16`, `FP8 E4M3/E5M2`, `MXFP4/NVFP4`); symmetric vs. asymmetric affine quantization; per-tensor vs. per-channel vs. group-wise scaling; **Interactive Lab: `QuantizationBitfieldLab`**.
- **Topic 6.2 — Production Weight, Activation & KV Quantization (`Internals` → `SOTA`):** Why LLM activation outliers break naive INT8 (LLM.int8 / SmoothQuant); Weight-only W4A16 (**GPTQ**, **AWQ** activation-aware channel scaling) vs. W8A8/W4A4 FP8/FP4; KV-cache FP8/INT4 quantization; QLoRA NF4 fine-tuning.

## Chapter 7: Distributed Training — 3D/4D Parallelism & Collectives (`src/content/ml/05-distributed-training`)
- **Prerequisites:** Chapters 3–6 (AdamW 16 B/param state, activation memory, NVLink vs. RoCEv2 intuition).
- **Topic 7.1 — Collectives & Data Parallelism (DDP, ZeRO, FSDP) (`Concept` → `Mechanism`):** Ring AllReduce, ReduceScatter, AllGather, All-to-All bandwidth math; DDP → **ZeRO Stages 1/2/3** & PyTorch **FSDP2** sharding optimizer/gradients/weights; communication-computation overlap.
- **Topic 7.2 — Tensor, Pipeline, Sequence & Context Parallelism (`Internals` → `SOTA`):** **Megatron-LM Tensor Parallelism** (column/row split, 2 AllReduces/layer over NVLink); **Pipeline Parallelism** (GPipe → 1F1B → Interleaved 1F1B → Zero-Bubble); **Ring Attention / Context Parallelism** for 1M+ token contexts; fault-tolerant elastic training & async checkpointing (Llama 3 16,384-GPU failure stats); **Interactive Lab: `ParallelismMemoryLab`**.

## Chapter 8: AI Cluster Orchestration, Data/Checkpoint I/O, GPU Profiling & MLPerf Benchmarking (`src/content/ml/14-cluster-orchestration-data-io-profiling-mlperf`)
- **Prerequisites:** Chapters 3–7 (Tensors, AdamW 16 B/param state, Roofline, CUDA/Triton, FP8, 3D/4D Distributed Training & NCCL collectives).
- **Topic 8.1 — Data/Checkpoint I/O, Reliability Math & Cluster Orchestration (`Concept` → `Mechanism`):** Storage-to-HBM I/O Roofline (989-TFLOPS H100 idling on S3/Lustre JPEG decoding), gang-scheduling vs. elastic queuing; Young–Daly checkpoint-restart Markov reliability math ($\sqrt{2\delta \cdot \text{MTBF}}$) & Goodput ($\text{MFU}_{\text{effective}}$); DataLoader / DALI / Ray Data pipelines, `WebDataset` / MosaicML `MDS` / `Lance` shard compaction, Python `fork()` + CUDA context deadlocks, GPUDirect Storage `cuFile`; PyTorch Distributed Checkpoint (`DCP`) sharded async saves, zero-copy `safetensors` `mmap`, & 100K-GPU flush storms; topology-aware **Slurm vs. Kubernetes `Kueue` / `Volcano`** gang scheduling & NVLink/IB rack affinity.
- **Topic 8.2 — Stragglers, GPU Profiling (`Kineto`/`nsys`/`ncu`) & MLPerf (`Internals` → `SOTA` → `Staff App`):** Straggler rank amplification, XID hardware faults / ECC row-remapping silent degradation, PCIe vs. NVLink thermal throttling; PyTorch Kineto / `nsys` timeline bubble forensics & `ncu` warp stall counters (`Long Scoreboard`, `Barrier`, `Pipe Throttle`); automated DCGM/XID straggler quarantine; **MLPerf Training & Inference** (Offline vs. Server TTFT/TPOT SLOs, 99%/99.9% accuracy parity, benchmark gaming traps); sizing Lustre/NVMe bandwidth vs. 1,000-GPU training + checkpoint recovery budgets; **Interactive Lab: `ClusterIoProfilingMlperfLab`**.

## Chapter 9: Mixture-of-Experts (MoE) & Frontier Architectures (`src/content/ml/06-moe-frontier-architectures`)
- **Prerequisites:** Chapters 3–8 (Transformers, GQA, All-to-All collectives, FP8, cluster profiling & straggler forensics).
- **Topic 9.1 — Sparse Mixture-of-Experts & Expert Parallelism (`Concept` → `Mechanism` → `Internals`):** Dense vs. Sparse MoE (decoupling total parameters from active FLOPs/token); Top-$k$ gating routers, load-balancing auxiliary loss vs. auxiliary-loss-free bias routing, capacity factors & token dropping; **Expert Parallelism (EP)** All-to-All communication & straggler skew; **Interactive Lab: `MoeRoutingLoadLab`**.
- **Topic 9.2 — Frontier Architectural Innovations (`SOTA`):** **DeepSeek Multi-Head Latent Attention (MLA)** (low-rank KV compression cutting KV cache 90%+ with RoPE decoupling & weight absorption); Fine-grained + shared experts + Multi-Token Prediction (MTP); Sub-quadratic alternatives (**Mamba / State Space Models [SSMs]**, hybrid Transformer-SSM architectures like Jamba/Nemotron-H).

## Chapter 10: LLM Inference Engines — vLLM, PagedAttention & Scheduling (`src/content/ml/07-llm-inference-serving`)
- **Prerequisites:** Chapters 3–9 (Prefill vs. Decode, KV-cache memory, FlashAttention, MLPerf Server SLOs, MoE).
- **Topic 10.1 — Continuous Batching & PagedAttention (`Concept` → `Mechanism` → `Internals`):** Static batching GPU bubbles → Iteration-level **Continuous Batching** (Orca, OSDI 2022); KV-cache internal/external fragmentation → **vLLM PagedAttention** (Kwon et al., SOSP 2023: virtual KV blocks + block tables + copy-on-write beam/parallel sampling!); **Interactive Lab: `PagedAttentionSchedulerLab`**.
- **Topic 10.2 — Chunked Prefill & Prefill–Decode Disaggregation (`Internals` → `SOTA`):** TTFT (Time to First Token) vs. TPOT/ITL (Inter-Token Latency) interference; **Sarathi-Serve Chunked Prefill**; **Disaggregated Prefill & Decode Serving** (DistServe OSDI 2024, Splitwise ISCA 2024, Dynamo/Mooncake: separate compute-heavy Prefill pools shipping KV caches over RDMA/NVLink to bandwidth-heavy Decode pools!).

## Chapter 11: Speculative Decoding, Prefix Caching & Serving Economics (`src/content/ml/08-speculative-decoding-caching`)
- **Prerequisites:** Chapters 3–10 (autoregressive decode, continuous batching, PagedAttention).
- **Topic 11.1 — Speculative Decoding (Exact Lossless Speedup) (`Concept` → `Mechanism` → `SOTA`):** Turning memory-bound 1-token decode into compute-bound $K$-token verification; Rejection Sampling mathematical proof proving **exact target distribution equivalence** (Leviathan et al., ICML 2023); Draft Models → **Medusa** multi-head → **EAGLE / EAGLE-2/3** feature-level tree drafting; **Interactive Lab: `SpeculativeDecodingLab`**.
- **Topic 11.2 — Radix Prefix Caching, Structured Outputs & Serving Economics (`Internals` → `SOTA`):** **SGLang RadixAttention** (prefix-tree KV-cache reuse across multi-turn chats & agents + cache-aware routing); Constrained/Structured JSON Decoding via compiled FSM masks (xgrammar / Outlines — zero token overhead); Goodput SLOs, GPU utilization & cost-per-million-tokens math.

## Chapter 12: Multimodal (VLM EPD), Diffusion/Video (`DiT`) & RecSys/Embedding Serving Systems (`src/content/ml/13-multimodal-dit-recsys-serving`)
- **Prerequisites:** Chapters 3–11 (Prefill vs. Decode Roofline, KV-cache math, FlashAttention-3, 3D/4D Collectives, Cluster Profiling/Straggler Forensics, PagedAttention, Disaggregated Serving & RadixAttention).
- **Topic 12.1 — Multimodal Serving Taxonomy, VLM Token Explosion & EPD Disaggregation (`Concept` → `Mechanism` → `SOTA`):** Comparing Text Decode vs. VLM Encode+Prefill vs. $T$-step `DiT` vs. terabyte `DLRM` profiles; M/G/1 Pollaczek–Khinchine queueing interference bounds; **`AnyRes`/`NaViT`** patch token explosion; **3-Tier Encode–Prefill–Decode (`EPD`)** disaggregation over RDMA; **FlashAttention-3 `varlen` unpadding (`cu_seqlens`)** for mixed resolutions & rerankers; mixed HoL blocking vs. **Multimodal Radix `mm_hash`** caching.
- **Topic 12.2 — Diffusion/Video (`DiT`), Sparse RecSys (`DLRM`) & Staff Fleet Production (`Internals` → `SOTA` → `Staff App`):** **`DiT` / Flow Matching** $2\times$ CFG batching, **Ulysses & Ring Sequence Parallelism (`xDiT` / `DistriFusion` stale-KV async)** & 3D VAE spatial-tiling memory cliffs + quantized temporal flicker; **TeaCache** (CVPR 2025) & **FBCache** step-skipping; **`DLRM` Sparse RecSys** hybrid Model-Parallel tables + Data-Parallel MLPs + **`All-to-All`** Zipfian hot-key stragglers; heterogeneous `L40S`→`H100`/`B200` fleet sizing & `nvidia-smi`/NCCL `alltoall_perf` forensics; **Interactive Lab: `MultimodalEpdDitLab`**.

## Chapter 13: Post-Training, Alignment & Reasoning Scaling (`src/content/ml/09-post-training-reasoning`)
- **Prerequisites:** Chapters 3–12 (cross-entropy, distributed training, DCP checkpointing, autoregressive decoding, multimodal & disaggregated serving).
- **Topic 13.1 — SFT, RLHF (PPO), DPO & GRPO (`Concept` → `Mechanism` → `SOTA`):** Pre-training vs. Post-training; Supervised Fine-Tuning (SFT) & LoRA/QLoRA; **RLHF with PPO** (Reward Model + Policy + Reference KL penalty + Critic — 4-model distributed orchestration bottleneck!); **Direct Preference Optimization (DPO)** (eliminating explicit reward model); **GRPO (Group Relative Policy Optimization)** & Verifiable Rewards (**RLVR**) eliminating the Critic model for math/code reasoning (DeepSeek-R1); **Interactive Lab: `RlhfGrpoAlignmentLab`**.
- **Topic 13.2 — Test-Time Compute Scaling & Synthetic Data (`SOTA`):** Shifting scaling from pre-training FLOPs to inference-time reasoning tokens (chain-of-thought, Best-of-$N$, Process Reward Models, self-verification); asynchronous RL rollout-trainer disaggregation; Model Collapse hazards from uncurated synthetic data.

## Chapter 14: Agentic Infrastructure, RAG, Guardrails & Evals (`src/content/ml/10-agentic-infra-evals`)
- **Prerequisites:** Chapters 1–13 (full AI systems stack).
- **Topic 14.1 — Production RAG, Context Engineering & Tool-Use Runtime (`Mechanism` → `Internals`):** Chunking, Hybrid Retrieval (BM25 + Dense Vector + Rerankers), Context-Window Rot / Lost-in-the-Middle & Prompt Caching economics; **Tool Calling & MCP (Model Context Protocol)** architectures; **Code-Execution Sandboxes** (Firecracker/gVisor/Wasm ephemeral execution pools for coding agents); **Interactive Lab: `AgenticRuntimeBudgetLab`**.
- **Topic 14.2 — AI Security, Reliability & Production Evaluation Pipelines (`Internals` → `SOTA`):** **Indirect Prompt Injection & Confused-Deputy Tool Attacks** (OWASP LLM Top 10, dual-LLM / capability-scoped tool isolation, PII redaction); **Offline & Online Eval Harnesses** (deterministic unit evals, LLM-as-a-Judge bias/calibration, trajectory evals, shadow/canary rollouts, cost/latency/hallucination telemetry).
