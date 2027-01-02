import type { Module } from '@/types/content';
import { triangulationAndArtGalleryTopic } from './triangulationAndArtGallery';
import { pointLocationAndMinkowskiTopic } from './pointLocationAndMinkowski';

export const geomModule04TriangulationPointLoc: Module = {
  id: 'geom-04-triangulation-point-loc',
  number: 4,
  title: 'Triangulation, Art Gallery, Point Location & Minkowski Sums',
  subtitle:
    'Chvátal’s Art Gallery ⌊n/3⌋ proof via Fisk 3-coloring, Ear Clipping & Two-Ears Theorem, y-monotone partitioning + linear triangulation, Trapezoidal Maps (O(log n) query, O(n) space), Kirkpatrick DAG, Minkowski sums, and TrapezoidalPointLocLab.',
  prerequisites:
    'Chapters 1–3 (orient2d, sweep-line status structure, and DCEL planar faces).',
  status: 'ready',
  topics: [triangulationAndArtGalleryTopic, pointLocationAndMinkowskiTopic],
};
