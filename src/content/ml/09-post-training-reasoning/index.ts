import type { Module } from '@/types/content';
import { sftRlhfDpoGrpoTopic } from './sftRlhfDpoGrpo';
import { testTimeComputeAndSyntheticDataTopic } from './testTimeComputeAndSyntheticData';

export const mlModule09PostTrainingReasoning: Module = {
  id: '09-post-training-reasoning',
  number: 13,
  title: 'Post-Training, Alignment & Reasoning Scaling',
  subtitle:
    'Transforming a raw next-token document completer into an aligned, reasoning model: Supervised Fine-Tuning (SFT) with assistant-only loss masking & LoRA/QLoRA, RLHF with Bradley–Terry Reward Models & PPO + KL anchors, offline DPO, Critic-free GRPO & deterministic RLVR (DeepSeek-R1), veRL/OpenRLHF distributed RL engines, Test-Time Compute scaling (Best-of-N, PRMs, Long-CoT) & Synthetic Data / Model Collapse.',
  prerequisites:
    'Chapters 3–12 (Cross-Entropy Loss, AdamW 16 B/param State, Transformers, LoRA/QLoRA, Distributed Training 3D/FSDP, Cluster I/O & DCP Checkpointing, Autoregressive Decoding, KV-Cache Physics, Disaggregated Inference Serving, Speculative Decoding & Multimodal EPD Serving).',
  status: 'ready',
  topics: [
    sftRlhfDpoGrpoTopic,
    testTimeComputeAndSyntheticDataTopic,
  ],
};
