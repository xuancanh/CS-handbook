import type { Module } from '@/types/content';
import { sparseMoeAndExpertParallelismTopic } from './sparseMoeAndExpertParallelism';
import { mlaAndFrontierArchitecturesTopic } from './mlaAndFrontierArchitectures';

export const mlModule06MoeFrontier: Module = {
  id: '06-moe-frontier-architectures',
  number: 9,
  title: 'Mixture-of-Experts (MoE) & Frontier Architectures',
  subtitle:
    'Sparse Mixture-of-Experts conditional computation, Top-k gating & routing collapse, Auxiliary-Loss-Free Dynamic Bias Routing, MegaBlocks Dropless Grouped GEMM, Fine-Grained + Shared Experts, Expert Parallelism All-to-All stragglers & DualPipe/DeepEP, DeepSeek Multi-Head Latent Attention (MLA) with Weight Absorption & Decoupled RoPE, Multi-Token Prediction (MTP), and Mamba/Mamba-2 Hybrid SSMs.',
  prerequisites:
    'ML Chapters 3–8 (Transformers, SwiGLU FFN, RoPE, GQA, KV-cache Roofline, FlashAttention SRAM tiling, FP8, All-to-All collectives, 3D Parallelism, and Cluster Profiling/Straggler Forensics). Every MoE, Expert Parallelism, MLA, MTP, and SSM concept is derived from first principles.',
  status: 'ready',
  topics: [sparseMoeAndExpertParallelismTopic, mlaAndFrontierArchitecturesTopic],
};
