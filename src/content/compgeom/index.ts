import type { Subject } from '@/types/content';
import { geomModule01ExactPredicates } from './01-primitives-orientation-exact-predicates';
import { geomModule02ConvexHulls } from './02-convex-hulls-2d-3d-calipers';
import { geomModule03SweepDcel } from './03-segment-intersection-sweep-dcel';
import { geomModule04TriangulationPointLoc } from './04-triangulation-art-gallery-point-location';
import { geomModule05VoronoiDelaunay } from './05-voronoi-delaunay-projective-duality';
import { geomModule06LpRangeTrees } from './06-halfplanes-low-dim-lp-range-trees';
import { geomModule07SpatialIndexing } from './07-spatial-indexing-kd-rtree-bvh-s2-h3';
import { geomModule08CollisionSpatialSys } from './08-collision-gjk-high-dim-spatial-systems';

export const computationalGeometrySubject: Subject = {
  id: 'computational-geometry',
  title: 'Computational Geometry',
  shortTitle: 'Comp Geometry',
  description:
    'Complete 8-chapter Computational Geometry course: Primitives, Orientation & Exact Predicates (CCW, InCircle & paraboloid lifting, IEEE 754 float64 robustness failures, Shewchuk adaptive exact predicates, Simulation of Simplicity & snap rounding); Convex Hulls in 2D/3D & Rotating Calipers (Graham Scan, Andrew Monotone Chain, Jarvis March, Quickhull, Chan O(n log h), 3D Incremental Hull & Euler formula); Sweep-Line Intersection, DCEL & Map Overlay (Shamos-Hoey, Bentley-Ottmann, half-edge invariants & Boolean polygon overlay); Triangulation, Art Gallery, Point Location & Minkowski Sums (Fisk 3-coloring, Ear Clipping, y-monotone partitioning, Trapezoidal Maps, Kirkpatrick DAG & Minkowski sums); Voronoi Diagrams, Delaunay Triangulations & Projective Duality (Fortune sweep-line beachline, Lawson flips vs. Bowyer-Watson, CDT, Power Diagrams, Alpha Shapes & Ruppert refinement); Half-Planes, Low-Dim LP & Orthogonal Range Trees (polar-angle deque HPI, Seidel randomized LP, Welzl smallest enclosing disk, fractional cascading, quadtrees, interval trees & priority search trees); Spatial Indexing (k-d & ball trees, R-Tree/R*-Tree with STR/Hilbert bulk loading, SAH BVH, GPU Karras LBVH, Google S2 Hilbert & Uber H3 hexagonal grids); and Collision Detection, High-Dim Geometry & Spatial Systems (SAT, GJK & EPA, Johnson-Lindenstrauss Lemma, GPU BVH refit, PostGIS GiST, DuckDB Spatial, Apache Sedona & spherical vs. planar GIS postmortems).',
  status: 'active',
  modules: [
    { ...geomModule01ExactPredicates, number: 1 },
    { ...geomModule02ConvexHulls, number: 2 },
    { ...geomModule03SweepDcel, number: 3 },
    { ...geomModule04TriangulationPointLoc, number: 4 },
    { ...geomModule05VoronoiDelaunay, number: 5 },
    { ...geomModule06LpRangeTrees, number: 6 },
    { ...geomModule07SpatialIndexing, number: 7 },
    { ...geomModule08CollisionSpatialSys, number: 8 },
  ],
};
