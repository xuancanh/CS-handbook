import type { Module } from '@/types/content';
import { clippingAndRasterizationTopic } from './clippingAndRasterization';
import { depthCullingAndAntialiasingTopic } from './depthCullingAndAntialiasing';

export const gfxModule03RasterizationAa: Module = {
  id: '03-rasterization-clipping-zbuffer-antialiasing',
  number: 3,
  title: 'Rasterization, Clipping, Z-Buffer & Anti-Aliasing',
  subtitle:
    'Homogeneous clipping & guard bands, edge functions & top-left fill rule, perspective-correct barycentric interpolation, Early-Z/Hi-Z occlusion culling, and MSAA vs. TAA ghosting & motion vectors.',
  prerequisites: 'Chapters 1–2 (homogeneous clip space, w divide, and Reverse-Z depth).',
  status: 'ready',
  topics: [clippingAndRasterizationTopic, depthCullingAndAntialiasingTopic],
};
