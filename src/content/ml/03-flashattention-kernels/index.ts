import type { Module } from '@/types/content';
import { flashAttentionAndOnlineSoftmaxTopic } from './flashAttentionAndOnlineSoftmax';
import { tritonFusionAndCudaGraphsTopic } from './tritonFusionAndCudaGraphs';

export const mlModule03FlashAttentionKernels: Module = {
  id: '03-flashattention-kernels',
  number: 3,
  title: 'GPU Memory Hierarchy, FlashAttention & Custom Kernels',
  subtitle:
    'On-chip SRAM vs. off-chip HBM3 bandwidth cliff, why Standard Attention OOMs on O(N²) HBM spills, exact single-pass Online Softmax, FlashAttention-1/2/3 (Hopper TMA/WGMMA & FP8 Hadamard), FlashDecoding, FlexAttention, kernel fusion, CUDA Graphs, OpenAI Triton & PyTorch 2 torch.compile.',
  prerequisites:
    'Chapters 1–2 (Tensors, GEMM/GEMV, Softmax, BF16/FP32 bytes, Scaled Dot-Product Attention QKᵀ/√d, Prefill vs. Decode Roofline & HBM Bandwidth Bottleneck).',
  status: 'ready',
  topics: [
    flashAttentionAndOnlineSoftmaxTopic,
    tritonFusionAndCudaGraphsTopic,
  ],
};
