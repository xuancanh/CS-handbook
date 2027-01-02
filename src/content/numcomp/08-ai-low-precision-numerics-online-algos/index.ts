import type { Module } from '@/types/content';
import { onlineSoftmaxAndWelfordTopic } from './onlineSoftmaxAndWelford';
import { lowPrecisionAccumAndKahanTopic } from './lowPrecisionAccumAndKahan';
import { denormalsAndReproducibilityTopic } from './denormalsAndReproducibility';

export const numModule08AiNumericsOnline: Module = {
  id: '08-ai-low-precision-numerics-online-algos',
  number: 8,
  title: 'AI Low-Precision Numerics, Online Algorithms & Reproducibility',
  subtitle:
    'Online Softmax & FlashAttention log-sum-exp rescaling, Welford online variance & Chan parallel merge, FP8/FP4 block-scaled accumulation drift, Kahan BF16 optimizer states, denormal CPU stalls via perf, and bitwise GPU reproducibility.',
  prerequisites:
    'Chapter 1 (IEEE 754/BF16/FP8/MXFP8/NVFP4 bit formats, subnormals, Kahan summation) and Chapter 2 (Conditioning & cancellation).',
  status: 'ready',
  topics: [
    onlineSoftmaxAndWelfordTopic,
    lowPrecisionAccumAndKahanTopic,
    denormalsAndReproducibilityTopic,
  ],
};
