import type { Module } from '@/types/content';
import { lowPrecisionFormatsAndAffineQuantTopic } from './lowPrecisionFormatsAndAffineQuant';
import { productionLlmQuantizationTopic } from './productionLlmQuantization';

export const mlModule04QuantizationNumerics: Module = {
  id: '04-quantization-numerics',
  number: 4,
  title: 'Quantization & Low-Precision Numerics',
  subtitle:
    'FP8 (E4M3/E5M2) and Microscaling FP4 (MXFP4/NVFP4) silicon bitfields, worked affine quantization math, per-group scaling, QAT/PTQ & STE, LLM emergent activation outliers, weight-only W4A16 (GPTQ, AWQ, Marlin), W8A8 SmoothQuant, DeepSeek-V3 block-wise FP8, KV-cache quantization (FP8 & KIVI), and QLoRA NF4.',
  prerequisites:
    'ML Chapters 1–3 (Tensors, GEMM, FP32/FP16/BF16 bitfields, Transformer weights & KV-cache, HBM bandwidth-bound decode Roofline, FlashAttention & Hopper Tensor Cores). Every quantization, microscaling, outlier, and QLoRA term is defined from first principles.',
  status: 'ready',
  topics: [lowPrecisionFormatsAndAffineQuantTopic, productionLlmQuantizationTopic],
};
