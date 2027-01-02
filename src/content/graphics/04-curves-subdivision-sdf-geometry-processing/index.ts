import type { Module } from '@/types/content';
import { curvesSplinesAndHalfEdgeTopic } from './curvesSplinesAndHalfEdge';
import { subdivisionSdfAndNaniteTopic } from './subdivisionSdfAndNanite';

export const gfxModule04GeometrySubdiv: Module = {
  id: '04-curves-subdivision-sdf-geometry-processing',
  number: 4,
  title: 'Curves, Subdivision, SDFs & Geometry Processing',
  subtitle:
    'Bézier (De Casteljau) & Bernstein basis, B-splines/NURBS, manifold half-edge topology, Catmull–Clark & Loop subdivision, QEM decimation, Lipschitz-1 SDF sphere tracing, and Nanite-style micro-polygon cluster DAGs.',
  prerequisites: 'Chapters 1–3 (linear interpolation, homogeneous coordinates, and 2×2 pixel quads).',
  status: 'ready',
  topics: [curvesSplinesAndHalfEdgeTopic, subdivisionSdfAndNaniteTopic],
};
