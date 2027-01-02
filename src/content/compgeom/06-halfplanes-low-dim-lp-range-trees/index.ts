import type { Module } from '@/types/content';
import { halfPlaneIntersectionTopic } from './halfPlaneIntersection';
import { seidelLowDimLpTopic } from './seidelLowDimLp';
import { rangeTreesAndCascadingTopic } from './rangeTreesAndCascading';
import { quadtreesIntervalPstTopic } from './quadtreesIntervalPst';

export const geomModule06LpRangeTrees: Module = {
  id: '06-halfplanes-low-dim-lp-range-trees',
  number: 6,
  title: 'Half-Planes, Low-Dim LP & Orthogonal Range Trees',
  subtitle:
    'O(n log n) D&C and polar-angle deque half-plane intersection, Seidel randomized O(d! n) low-dim LP and Welzl smallest enclosing disk, 1D/2D range trees with fractional cascading O(log^(d-1) n + k), quadtrees/octrees, interval trees, and priority search trees.',
  prerequisites:
    'Chapters 1–5 (convex hulls, point-line duality, randomized incremental backwards analysis, balanced BSTs, and sweep-line invariants).',
  status: 'ready',
  topics: [
    halfPlaneIntersectionTopic,
    seidelLowDimLpTopic,
    rangeTreesAndCascadingTopic,
    quadtreesIntervalPstTopic,
  ],
};
