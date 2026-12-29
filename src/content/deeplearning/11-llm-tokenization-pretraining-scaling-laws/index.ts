import type { Module } from '@/types/content';
import { tokenizationAndDataPipelinesTopic } from './tokenizationAndDataPipelines';
import { scalingLawsAndTrainingStabilityTopic } from './scalingLawsAndTrainingStability';

export const dlModule11LlmPretrainingScaling: Module = {
  id: 'dl-11-llm-pretraining-scaling',
  number: 11,
  title: 'LLM Pre-Training Science: Tokenization, Data Mixing, Scaling Laws & Training Stability',
  subtitle:
    'Byte-level BPE & Unigram SentencePiece, fertility skew, arithmetic & glitch-token pathologies, tokenizer-free Byte Latent Transformers, MinHash LSH & exact-substring deduplication, DoReMi/RegMix mixing & synthetic data, Kaplan vs. Chinchilla compute-optimal scaling (L(N,D) = E + A/N^α + B/D^β) vs. inference-optimal over-training (Llama 3/Qwen3), Warmup–Stable–Decay vs. cosine schedules, loss-spike forensics (z-loss, QK-Norm, logit drift), and ScalingLawsPretrainingLab.',
  prerequisites: 'Chapters 3 & 6 (AdamW/Muon, μP Transfer & Transformer Attention/MoE).',
  status: 'ready',
  topics: [tokenizationAndDataPipelinesTopic, scalingLawsAndTrainingStabilityTopic],
};
