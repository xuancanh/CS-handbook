import type { Module } from '@/types/content';
import { projectiveTransformsAndReverseZTopic } from './projectiveTransformsAndReverseZ';
import { quaternionsAndNormalMatricesTopic } from './quaternionsAndNormalMatrices';

export const gfxModule02TransformsQuat: Module = {
  id: '02-transforms-projections-reverse-z-quaternions',
  number: 2,
  title: 'Transforms, Projections, Reverse-Z & Quaternions',
  subtitle:
    'Affine vs. projective ℝP³ spaces, view frustums, infinite Reverse-Z FP32 depth precision, Euler gimbal lock, unit quaternion double cover & SLERP, and inverse-transpose normal matrices.',
  prerequisites: 'Chapter 1 and basic 3×3 / 4×4 matrix multiplication & dot/cross products.',
  status: 'ready',
  topics: [projectiveTransformsAndReverseZTopic, quaternionsAndNormalMatricesTopic],
};
