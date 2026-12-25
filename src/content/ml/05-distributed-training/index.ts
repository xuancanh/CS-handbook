import type { Module } from '@/types/content';
import { collectivesAndZeroFsdpTopic } from './collectivesAndZeroFsdp';
import { tensorPipelineContextParallelismTopic } from './tensorPipelineContextParallelism';

export const mlModule05DistributedTraining: Module = {
  id: '05-distributed-training',
  number: 5,
  title: 'Distributed Training — 3D/4D Parallelism & Collectives',
  subtitle:
    'The 9–18× NVLink-to-InfiniBand bandwidth cliff, NCCL collectives & Ring AllReduce bandwidth optimality, DDP gradient bucketing, DeepSpeed ZeRO Stages 1–3, PyTorch FSDP2 & HSDP, petabyte streaming DataLoaders & GDS, Megatron-LM SwiGLU TP + Sequence Parallelism, GPipe → 1F1B → Interleaved → Zero-Bubble Pipeline Parallelism, Context Parallelism (Ring / Ulysses / AllGather-CP), Blackwell NVL72 & SHARP, the 16,384-GPU Llama 3 405B 4D blueprint, and fleet-scale async checkpointing & 3 AM triage.',
  prerequisites:
    'ML Chapters 1–4 (Tensors, GEMM, backprop, activation checkpointing, AdamW 16 B/param static state, Transformer block, FlashAttention, BF16/FP8). No prior networking chapter assumed—NVLink, InfiniBand/RoCEv2, RDMA, ToR/Spine switches, and every collective primitive are defined from first principles.',
  status: 'ready',
  topics: [collectivesAndZeroFsdpTopic, tensorPipelineContextParallelismTopic],
};
