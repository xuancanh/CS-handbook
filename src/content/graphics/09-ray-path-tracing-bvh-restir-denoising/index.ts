import type { Module } from '@/types/content';
import { rayIntersectionAndBvhTopic } from './rayIntersectionAndBvh';
import { pathTracingAndRestirTopic } from './pathTracingAndRestir';
import { denoisingAndRayReconstructionTopic } from './denoisingAndRayReconstruction';

export const gfxModule09PathTracingRestir: Module = {
  id: '09-ray-path-tracing-bvh-restir-denoising',
  number: 9,
  title: 'Ray/Path Tracing, SAH BVH, ReSTIR & Denoising',
  subtitle:
    'Watertight ray-triangle intersection, SAH BVH & stackless GPU/CWBVH traversal, iterative path tracing with NEE & MIS, ReSTIR DI/GI reservoir resampling, SVGF à-trous filtering, and neural ray reconstruction.',
  prerequisites:
    'Chapter 8 (Rendering Equation, Monte Carlo, Importance Sampling, Veach MIS, and Russian Roulette).',
  status: 'ready',
  topics: [
    rayIntersectionAndBvhTopic,
    pathTracingAndRestirTopic,
    denoisingAndRayReconstructionTopic,
  ],
};
