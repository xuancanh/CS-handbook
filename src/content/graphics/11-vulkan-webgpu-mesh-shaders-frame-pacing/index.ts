import type { Module } from '@/types/content';
import { explicitApisAndRenderGraphsTopic } from './explicitApisAndRenderGraphs';
import { meshShadersWorkGraphsTbdrTopic } from './meshShadersWorkGraphsTbdr';
import { upscalingAndFramePacingTopic } from './upscalingAndFramePacing';

export const gfxModule11VulkanWorkGraphs: Module = {
  id: '11-vulkan-webgpu-mesh-shaders-frame-pacing',
  number: 11,
  title: 'Vulkan, WebGPU, Mesh Shaders & Frame Pacing',
  subtitle:
    'Explicit pipeline barriers & image layouts, declarative Render Graphs with VRAM aliasing, bindless descriptors, Task/Mesh Shaders & GPU Work Graphs, mobile TBDR memoryless tiles, DLSS/FSR upscaling, and RenderDoc/Nsight frame-pacing debugging.',
  prerequisites:
    'Chapters 7–10 (G-Buffers, Shadows, Compute Shaders, and Skinning/Motion Vectors).',
  status: 'ready',
  topics: [
    explicitApisAndRenderGraphsTopic,
    meshShadersWorkGraphsTbdrTopic,
    upscalingAndFramePacingTopic,
  ],
};
