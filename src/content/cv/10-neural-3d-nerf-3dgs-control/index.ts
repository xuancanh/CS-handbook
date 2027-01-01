import type { Module } from '@/types/content';
import { nerfVolumeRenderingTopic } from './nerfVolumeRendering';
import { gaussianSplattingAndControlTopic } from './gaussianSplattingAndControl';

export const cvModule10Nerf3dgs: Module = {
  id: '10-neural-3d-nerf-3dgs-control',
  number: 10,
  title: 'Neural 3D Reconstruction (NeRF & 3DGS), ControlNet & Metric Depth',
  subtitle:
    'Classical volume rendering & NeRF ray marching; Fourier positional encoding vs. NTK spectral bias and mip-NeRF 360; 3D Gaussian Splatting (3DGS) EWA covariance projection and 100+ FPS tile rasterization; 4D dynamic scenes; ControlNet spatial conditioning; and Depth Anything V2.',
  prerequisites:
    'Pinhole Camera Calibration, Epipolar Geometry / SfM (COLMAP), and Diffusion Models.',
  status: 'ready',
  topics: [nerfVolumeRenderingTopic, gaussianSplattingAndControlTopic],
};
