import type { Module } from '@/types/content';
import { sweepLineIntersectionTopic } from './sweepLineIntersection';
import { dcelAndMapOverlayTopic } from './dcelAndMapOverlay';

export const geomModule03SweepDcel: Module = {
  id: 'geom-03-sweep-dcel',
  number: 3,
  title: 'Sweep-Line Intersection, DCEL & Map Overlay',
  subtitle:
    'Shamos–Hoey O(n log n) detection, Bentley–Ottmann O((n+k) log n) reporting, degenerate overlap & float64 BST robustness, Doubly-Connected Edge List (DCEL) half-edge invariants, Boolean polygon Map Overlay, and SweepLineDcelOverlayLab.',
  prerequisites:
    'Chapter 1 (orient2d & exact segment intersection tests) and balanced binary search trees.',
  status: 'ready',
  topics: [sweepLineIntersectionTopic, dcelAndMapOverlayTopic],
};
