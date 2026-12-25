import type { Module } from '@/types/content';
import { transformersAndAttentionTopic } from './transformersAndAttention';
import { prefillDecodeAndKvCacheTopic } from './prefillDecodeAndKvCache';

export const mlModule02TransformersKvCache: Module = {
  id: '02-transformers-kv-cache',
  number: 2,
  title: 'Transformer Architecture, Attention & KV-Cache Physics',
  subtitle:
    'BPE subword tokenization, Scaled Dot-Product Attention worked by hand, Causal Masking, Pre-RMSNorm + SwiGLU blocks, RoPE & YaRN context extension, Grouped-Query Attention (GQA), Chinchilla vs. inference-optimal over-training, and Prefill-vs-Decode HBM Roofline physics.',
  prerequisites:
    'ML Chapter 1 (Tensors, strides, GEMM 2MNK FLOPs, softmax, cross-entropy, residual connections, RMSNorm, BF16). Every Transformer, Attention, RoPE, GQA, and KV-cache concept is derived from first principles.',
  status: 'ready',
  topics: [transformersAndAttentionTopic, prefillDecodeAndKvCacheTopic],
};
