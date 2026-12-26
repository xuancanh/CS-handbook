import type { Module } from '@/types/content';
import { gpuSimtAndMemoryHierarchyTopic } from './gpuSimtAndMemoryHierarchy';
import { rooflineAndMultiGpuCollectivesTopic } from './rooflineAndMultiGpuCollectives';

export const parallelModule03GpuCollectives: Module = {
  id: 'parallel-03-gpu-collectives',
  number: 5,
  title: 'GPU SIMT Architecture, Roofline Model & Multi-GPU Collectives',
  subtitle:
    'Scale from CPU SIMD lanes to 32-thread GPU SIMT warps, warp divergence replay, 128-byte coalescing and 32-bank shared-memory swizzling, the Roofline Model (HBM3 vs. PCIe Gen5 ridge points and SRAM tiling), and multi-GPU collectives (Ring AllReduce 2(N−1)/N optimality, Double Binary Trees, NVLS, and All-to-All MoE dispatch).',
  prerequisites:
    'parallel-04-threads-simd, parallel-01-work-span, parallel-02-primitives, parallel-05-openmp-stencils: CPU SIMD lanes, Work (T₁), Span (T∞), Amdahl/Gustafson/USL scaling, Blelloch prefix scan, parallel reduction trees, NUMA/cache bandwidth bounds, and stencil Operational Intensity (FLOP/B).',
  status: 'ready',
  topics: [gpuSimtAndMemoryHierarchyTopic, rooflineAndMultiGpuCollectivesTopic],
};
