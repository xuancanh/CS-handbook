import type { Module } from '@/types/content';
import { shadowMapsAndCascadesTopic } from './shadowMapsAndCascades';
import { deferredAndClusteredShadingTopic } from './deferredAndClusteredShading';
import { ambientOcclusionAndGiTopic } from './ambientOcclusionAndGi';

export const gfxModule07ShadowsDeferredGi: Module = {
  id: '07-shadows-deferred-clustered-global-illum',
  number: 7,
  title: 'Shadows, Deferred, Clustered & Global Illumination',
  subtitle:
    'Depth shadow maps, acne vs. Peter Panning, PCF/PCSS contact hardening, Cascaded & Virtual Shadow Maps, Forward vs. Deferred G-Buffer vs. Clustered Forward+ shading, SSAO/GTAO, DDGI, and Radiance Cascades GI.',
  prerequisites:
    'Chapters 1–6 (Pinhole Camera, Projection Matrices, Rasterization, Depth Buffering, PBR BRDFs, and Compute Shaders).',
  status: 'ready',
  topics: [
    shadowMapsAndCascadesTopic,
    deferredAndClusteredShadingTopic,
    ambientOcclusionAndGiTopic,
  ],
};
