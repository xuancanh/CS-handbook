import type { Module } from '@/types/content';
import { cornersAndStructureTensorTopic } from './cornersAndStructureTensor';
import { scaleSpaceSiftAndOrbTopic } from './scaleSpaceSiftAndOrb';
import { matchingRansacHomographyTopic } from './matchingRansacHomography';

export const cvModule02FeaturesHomography: Module = {
  id: '02-local-features-matching-homography',
  number: 2,
  title: 'Local Features, Matching & Homography',
  subtitle:
    'Aperture problem intuition, Harris & Shi-Tomasi structure tensor eigenvalues, DoG scale-space extrema, SIFT orientation histograms vs. binary ORB, Lowe ratio test, RANSAC outlier-rejection bound, and normalized DLT Homography stitching.',
  prerequisites:
    'Chapter 1 (2D convolution, Gaussian smoothing, Sobel image gradients, and image pyramids).',
  status: 'ready',
  topics: [
    cornersAndStructureTensorTopic,
    scaleSpaceSiftAndOrbTopic,
    matchingRansacHomographyTopic,
  ],
};
