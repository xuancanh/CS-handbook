import type { Module } from '@/types/content';
import { radiometryToCookTorranceTopic } from './radiometryToCookTorrance';
import { metallicIblAndLayeredLobesTopic } from './metallicIblAndLayeredLobes';

export const gfxModule06PbrMicrofacet: Module = {
  id: '06-pbr-microfacet-brdf-ibl',
  number: 6,
  title: 'PBR, Microfacet BRDF & Image-Based Lighting',
  subtitle:
    'The Rendering Equation, energy conservation (Lambert 1/π) & Helmholtz reciprocity, Cook–Torrance GGX/Schlick/Smith correlated microfacet BRDF, metallic-roughness workflows, Kulla–Conty multi-scattering, clearcoat/anisotropy, and Karis Split-Sum IBL.',
  prerequisites: 'Chapters 1 & 5 (radiometry, linear light, TBN normals, and mipmap LOD sampling).',
  status: 'ready',
  topics: [radiometryToCookTorranceTopic, metallicIblAndLayeredLobesTopic],
};
