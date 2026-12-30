import type { Module } from '@/types/content';
import { simdAndVectorsTopic } from './simdAndVectors';
import { gpuSimtMicroarchTopic } from './gpuSimtMicroarch';
import { tensorCoresAndRooflineTopic } from './tensorCoresAndRoofline';

export const archModule07SimdGpus: Module = {
  id: '07-simd-vectors-gpus',
  number: 9,
  title: 'Data-Level Parallelism: SIMD, Vectors & GPU Architecture',
  subtitle:
    'Packed SIMD, auto-vectorization & VLA ISAs (SVE/RVV), AVX-512 downclocking & simdjson, GPU SIMT warps, SM occupancy, coalescing & 32-bank SMEM conflicts, AI number formats, TPU systolic arrays, Tensor Cores, Roofline modeling & FlashAttention.',
  prerequisites:
    'Chapters 1–7 (Arithmetic Hardware, Pipelining, Superscalar OoO, Cache Hierarchy, DRAM/HBM Bandwidth, and Multicore Coherence).',
  status: 'ready',
  topics: [
    simdAndVectorsTopic,
    gpuSimtMicroarchTopic,
    tensorCoresAndRooflineTopic,
  ],
};
