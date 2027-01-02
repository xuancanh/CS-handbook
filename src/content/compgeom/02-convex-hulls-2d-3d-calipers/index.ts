import type { Module } from '@/types/content';
import { convexHulls2dAndBoundsTopic } from './convexHulls2dAndBounds';
import { convexHull3dAndCalipersTopic } from './convexHull3dAndCalipers';

export const geomModule02ConvexHulls: Module = {
  id: 'geom-02-convex-hulls',
  number: 2,
  title: 'Convex Hulls in 2D/3D & Rotating Calipers',
  subtitle:
    'Ω(n log n) parabola lower bound, Graham Scan, Andrew Monotone Chain, Jarvis March O(nh), Quickhull, Chan’s O(n log h) output-sensitive hull, 3D Incremental Hull with conflict graphs & Euler’s formula, Rotating Calipers, and ConvexHullCalipersLab.',
  prerequisites:
    'Chapter 1 (orient2d/orient3d predicates and exact sign discipline) and basic sorting/big-O analysis.',
  status: 'ready',
  topics: [convexHulls2dAndBoundsTopic, convexHull3dAndCalipersTopic],
};
