import type { Module } from '@/types/content';
import { projectiveDualityTopic } from './projectiveDuality';
import { fortunesSweepLineTopic } from './fortunesSweepLine';
import { delaunayAndLawsonTopic } from './delaunayAndLawson';
import { constrainedPowerRuppertTopic } from './constrainedPowerRuppert';

export const geomModule05VoronoiDelaunay: Module = {
  id: '05-voronoi-delaunay-projective-duality',
  number: 5,
  title: 'Voronoi Diagrams, Delaunay Triangulations & Projective Duality',
  subtitle:
    'Point-line projective duality, paraboloid lifting z = x² + y², Fortune O(n log n) sweep-line beachline, Delaunay empty-circle optimality, Lawson flips vs. randomized incremental Bowyer-Watson, CDT (Triangle), Power Diagrams, Alpha Shapes, and Ruppert refinement.',
  prerequisites:
    'Chapters 1–4 (orient2d predicates, convex hulls, sweep-line invariants, DCEL planar subdivisions, and randomized incremental analysis).',
  status: 'ready',
  topics: [
    projectiveDualityTopic,
    fortunesSweepLineTopic,
    delaunayAndLawsonTopic,
    constrainedPowerRuppertTopic,
  ],
};
