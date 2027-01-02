import type { Module } from '@/types/content';
import { kdAndBallTreesTopic } from './kdAndBallTrees';
import { rtreeAndBulkLoadingTopic } from './rtreeAndBulkLoading';
import { bvhSahAndLbvhTopic } from './bvhSahAndLbvh';
import { s2HilbertAndH3HexTopic } from './s2HilbertAndH3Hex';

export const geomModule07SpatialIndexing: Module = {
  id: '07-spatial-indexing-kd-rtree-bvh-s2-h3',
  number: 7,
  title: 'Spatial Indexing: k-d, R-Tree, SAH/LBVH, S2 & H3',
  subtitle:
    'Balanced k-d and metric ball trees, disk-aligned R-Trees and R*-Trees with STR/Hilbert bulk loading, Surface Area Heuristic (SAH) BVH and GPU Karras LBVH with Morton codes, and Google S2 Hilbert vs. Uber H3 hexagonal global grids.',
  prerequisites:
    'Chapters 1–6 (bounding boxes, range queries, disk pages/B-trees, bit manipulation, and balanced tree analysis).',
  status: 'ready',
  topics: [
    kdAndBallTreesTopic,
    rtreeAndBulkLoadingTopic,
    bvhSahAndLbvhTopic,
    s2HilbertAndH3HexTopic,
  ],
};
