import type { Module } from '@/types/content';
import { dhPoeAndJacobiansTopic } from './dhPoeAndJacobians';
import { inverseKinematicsRedundancyTopic } from './inverseKinematicsRedundancy';

export const roboModule02KinematicsIk: Module = {
  id: '02-forward-inverse-kinematics-jacobians',
  number: 2,
  title: 'Forward & Inverse Kinematics, Jacobians & Redundancy',
  subtitle:
    'Denavit–Hartenberg vs. Product of Exponentials (PoE), geometric & spatial Jacobians, virtual-work torque duality, manipulability ellipsoids, analytical vs. Damped Least Squares (LM) IK, singularities, and null-space redundancy.',
  prerequisites:
    'Chapter 1 (SE(3) transforms, screw axes, exp/log maps, and adjoint transforms).',
  status: 'ready',
  topics: [dhPoeAndJacobiansTopic, inverseKinematicsRedundancyTopic],
};
