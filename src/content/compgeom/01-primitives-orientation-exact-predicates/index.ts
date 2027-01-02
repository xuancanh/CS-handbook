import type { Module } from '@/types/content';
import { orientationAndInCircleTopic } from './orientationAndInCircle';
import { exactPredicatesSosSnapTopic } from './exactPredicatesSosSnap';

export const geomModule01ExactPredicates: Module = {
  id: 'geom-01-exact-predicates',
  number: 1,
  title: 'Primitives, Orientation & Exact Predicates',
  subtitle:
    'Vector cross/dot orientation (CCW), InCircle determinant & paraboloid lifting, why naive IEEE 754 float64 corrupts topological invariants, Shewchuk adaptive exact predicates (orient2d, incircle), Simulation of Simplicity (SoS), snap rounding, and ShewchukOrient2dLab.',
  prerequisites:
    'High-school algebra and basic 2D coordinates (points, lines, vectors, and 2×2/3×3 determinants). Zero prior computational geometry required.',
  status: 'ready',
  topics: [orientationAndInCircleTopic, exactPredicatesSosSnapTopic],
};
