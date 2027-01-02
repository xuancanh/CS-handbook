import type { Module } from '@/types/content';
import { skeletalSkinningAndBlendshapesTopic } from './skeletalSkinningAndBlendshapes';
import { timeIntegrationAndXpbdTopic } from './timeIntegrationAndXpbd';
import { gpuClothAndParticlesTopic } from './gpuClothAndParticles';

export const gfxModule10SkinningXpbd: Module = {
  id: '10-animation-skinning-xpbd-physics',
  number: 10,
  title: 'Animation, Skinning & XPBD Physics',
  subtitle:
    'Skeletal hierarchies, Linear Blend Skinning candy-wrapper collapse vs. Dual Quaternion Skinning, facial blendshapes & PSD, Explicit/Symplectic Euler & Verlet, XPBD compliance constraints, and GPU cloth with spatial hashing.',
  prerequisites:
    '3D transformation matrices, quaternions, basic vertex shaders, and first-year Newtonian mechanics (F = ma).',
  status: 'ready',
  topics: [
    skeletalSkinningAndBlendshapesTopic,
    timeIntegrationAndXpbdTopic,
    gpuClothAndParticlesTopic,
  ],
};
