import type { Module } from '@/types/content';
import { separatingAxisTheoremTopic } from './separatingAxisTheorem';
import { gjkAndEpaTopic } from './gjkAndEpa';
import { jlLemmaHighDimTopic } from './jlLemmaHighDim';
import { gpuRefitSpatialSystemsTopic } from './gpuRefitSpatialSystems';

export const geomModule08CollisionSpatialSys: Module = {
  id: '08-collision-gjk-high-dim-spatial-systems',
  number: 8,
  title: 'Collision (SAT/GJK/EPA), High-Dim Geometry & Spatial Systems',
  subtitle:
    'Separating Axis Theorem (2D/3D), GJK & EPA convex collision via Minkowski difference, Johnson–Lindenstrauss Lemma & hypersphere concentration, GPU-parallel BVH refit, PostGIS GiST / DuckDB Spatial / Apache Sedona internals, and spherical vs. planar GIS postmortems.',
  prerequisites:
    'Chapters 1–7 (convex polygons, dot/cross products, BVH/R-Tree/S2/H3 spatial indexing, and vector norms).',
  status: 'ready',
  topics: [
    separatingAxisTheoremTopic,
    gjkAndEpaTopic,
    jlLemmaHighDimTopic,
    gpuRefitSpatialSystemsTopic,
  ],
};
