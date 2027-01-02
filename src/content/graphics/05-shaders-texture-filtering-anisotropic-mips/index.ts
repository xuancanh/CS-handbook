import type { Module } from '@/types/content';
import { shaderStagesAndDerivativesTopic } from './shaderStagesAndDerivatives';
import { filteringCompressionAndTbnTopic } from './filteringCompressionAndTbn';

export const gfxModule05ShadersMipmaps: Module = {
  id: '05-shaders-texture-filtering-anisotropic-mips',
  number: 5,
  title: 'Shaders, Texture Filtering, Anisotropic Mips & TBN',
  subtitle:
    'Vertex/Fragment/Compute/Mesh stages, SIMD occupancy, ddx/ddy UV derivatives & divergent-branch UB, bilinear/trilinear/anisotropic filtering, BCn/ASTC compression, and tangent-space normal/parallax mapping.',
  prerequisites: 'Chapters 1–3 (linear sRGB samplers, perspective-correct UVs, and 2×2 pixel quads).',
  status: 'ready',
  topics: [shaderStagesAndDerivativesTopic, filteringCompressionAndTbnTopic],
};
