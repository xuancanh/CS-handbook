import type { Module } from '@/types/content';
import { framesAndRotationsTopic } from './framesAndRotations';
import { se3LieAndTwistsTopic } from './se3LieAndTwists';

export const roboModule01Se3LieAlgebra: Module = {
  id: '01-rigid-body-geometry-so3-se3-lie',
  number: 1,
  title: 'Rigid-Body Geometry, SO(3), SE(3) & Lie Algebras',
  subtitle:
    'REP-105 TF2 frame trees, SO(3) rotation matrices, Euler gimbal lock, unit quaternions & SLERP, SE(3) homogeneous transforms, Lie algebras so(3)/se(3), numerically safe Rodrigues exp/log maps, and 6×6 adjoint twist transforms.',
  prerequisites:
    'Basic vectors, dot/cross products, and 3×3 matrix multiplication (taught self-contained from Slide 1).',
  status: 'ready',
  topics: [framesAndRotationsTopic, se3LieAndTwistsTopic],
};
