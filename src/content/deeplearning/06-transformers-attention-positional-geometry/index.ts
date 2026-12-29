import type { Module } from '@/types/content';
import { attentionMechanicsAndKvCompressionTopic } from './attentionMechanicsAndKvCompression';
import { positionalGeometryMoeExpressivityTopic } from './positionalGeometryMoeExpressivity';

export const dlModule06TransformersAttention: Module = {
  id: 'dl-06-transformers-attention',
  number: 6,
  title: 'Transformer Architectures, Attention Mechanics (MHA/GQA/MLA) & Positional Geometry',
  subtitle:
    'Scaled dot-product attention (1/√d_k variance proof, Pre-LN stability, attention sinks & QK-Norm), MHA/MQA/GQA vs. DeepSeek Multi-Head Latent Attention (MLA matrix absorption + decoupled RoPE), Sinusoidal/T5/ALiBi/RoPE/YaRN/NoPE positional geometry, Sparse MoE routing loss vs. DeepSeek-V3 auxiliary-loss-free balancing, TC^0 & RASP-L formal expressivity, and AttentionPositionalLab.',
  prerequisites: 'Chapters 2–5 (Normalization, AdamW/μP & Sequence Modeling Bottlenecks).',
  status: 'ready',
  topics: [attentionMechanicsAndKvCompressionTopic, positionalGeometryMoeExpressivityTopic],
};
