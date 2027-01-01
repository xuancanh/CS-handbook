import type { Module } from '@/types/content';
import { opticsAndSensorPipelineTopic } from './opticsAndSensorPipeline';
import { colorSpacesAndPerceptualDistanceTopic } from './colorSpacesAndPerceptualDistance';
import { convolutionPyramidsBilateralTopic } from './convolutionPyramidsBilateral';

export const cvModule01ImageFormation: Module = {
  id: '01-image-formation-color-filtering',
  number: 1,
  title: 'Image Formation, Color Spaces & Spatial Filtering',
  subtitle:
    'Light, thin lenses, CMOS Bayer RGGB demosaicing, HDR fusion & gamma non-linearity, RGB/HSV/CIE Lab/YCbCr color spaces, 2D discrete convolution & separable kernels, Gaussian/Laplacian pyramids, and edge-preserving Bilateral Filtering.',
  prerequisites:
    'None — Chapter 1 is completely self-contained (basic high-school algebra, coordinates, and small 3x3 matrices).',
  status: 'ready',
  topics: [
    opticsAndSensorPipelineTopic,
    colorSpacesAndPerceptualDistanceTopic,
    convolutionPyramidsBilateralTopic,
  ],
};
