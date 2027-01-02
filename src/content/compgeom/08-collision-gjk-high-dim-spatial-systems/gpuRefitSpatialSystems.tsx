import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function SpatialEnginesSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Architecture comparison of PostGIS GiST, DuckDB Spatial vectorized columnar engine, and Apache Sedona distributed spatial joins"
    >
      {/* PostGIS */}
      <rect x="14" y="12" width="232" height="196" rx="10" fill="var(--bg-code)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="130" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">PostGIS (Row + GiST)</text>
      <rect x="30" y="48" width="200" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="130" y="70" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">8 KB GiST R-Tree (box2df)</text>
      <rect x="30" y="96" width="200" height="36" rx="6" fill="var(--bg-stage)" stroke="var(--border-strong)" />
      <text x="130" y="118" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Heap Fetch + Lossy Recheck</text>
      <rect x="30" y="144" width="200" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="130" y="166" textAnchor="middle" fontSize="10.5" fill="var(--ok)">GEOS Exact Predicate + WAL</text>
      <text x="130" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Best: OLTP transactional GIS</text>

      {/* DuckDB Spatial */}
      <rect x="264" y="12" width="232" height="196" rx="10" fill="var(--bg-code)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="380" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">DuckDB Spatial (Vectorized)</text>
      <rect x="280" y="48" width="200" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="380" y="70" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">Columnar GeoParquet + BBox</text>
      <rect x="280" y="96" width="200" height="36" rx="6" fill="var(--bg-stage)" stroke="var(--border-strong)" />
      <text x="380" y="118" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">2048-Row Vector Batch Filter</text>
      <rect x="280" y="144" width="200" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="380" y="166" textAnchor="middle" fontSize="10.5" fill="var(--ok)">In-Memory R-Tree Join / H3</text>
      <text x="380" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Best: Single-node OLAP / Parquet</text>

      {/* Apache Sedona */}
      <rect x="514" y="12" width="232" height="196" rx="10" fill="var(--bg-code)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="630" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">Apache Sedona (Distributed)</text>
      <rect x="530" y="48" width="200" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="630" y="70" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Sample → Quadtree / KDB Grid</text>
      <rect x="530" y="96" width="200" height="36" rx="6" fill="var(--bg-stage)" stroke="var(--border-strong)" />
      <text x="630" y="118" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Shuffle + Duplicate Crossers</text>
      <rect x="530" y="144" width="200" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="630" y="166" textAnchor="middle" fontSize="10.5" fill="var(--warn)">Local STRtree + Deduplicate</text>
      <text x="630" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Best: TB-scale Spark / Flink joins</text>
    </svg>
  );
}

export const gpuRefitSpatialSystemsTopic: Topic = {
  id: 'gpu-refit-spatial-systems',
  number: '8.4',
  title: 'GPU BVH Refit, Spatial Databases & GIS Production Postmortems',
  summary:
    'Bottom-up atomic GPU BVH refits for deformable meshes, PostGIS GiST / DuckDB Spatial / Apache Sedona internals, and real-world spherical vs. planar GIS incidents.',
  status: 'ready',
  sections: [
    {
      id: 'gpu-refit-and-dbs',
      number: '8.4.1',
      title: 'GPU BVH Refit & Modern Spatial Database Engines',
      depth: 'sota',
      summary: 'Updating million-triangle bounding boxes in microseconds and scaling spatial joins from one node to clusters.',
      terms: ['BVH refit', 'Atomic counter', 'PostGIS GiST', 'SP-GiST', 'BRIN', 'DuckDB Spatial', 'Apache Sedona', 'SRID 4326 vs 3857'],
      slides: [
        {
          id: 'gpu-bvh-refit',
          title: 'GPU-Parallel BVH Refit: Updating Animated Meshes in < 0.2 ms',
          subtitle: 'When topology stays fixed, recompute AABBs bottom-up with a single atomic counter per internal node',
          tag: 'GPU Systems',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box" style={{ fontSize: 13 }}>
                <div className="panel-box-title">Lock-Free Bottom-Up Atomic Refit Algorithm</div>
                <ol style={{ margin: '4px 0 0', paddingLeft: 18 }}>
                  <li>Zero out an `atomic&lt;int&gt; visited[numInternalNodes]` array.</li>
                  <li>Launch one GPU thread per <strong>leaf</strong>: compute tight updated AABB of the moved triangle, then walk `node = parent[node]`.</li>
                  <li>At each internal node execute <strong>`if (atomicAdd(&amp;visited[node], 1) == 0) return;`</strong> — the FIRST child thread exits immediately; the SECOND child thread knows <em>both</em> children are updated, unions their AABBs, and continues up to the root!</li>
                </ol>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, fontSize: 12.5 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>When Refit Wins</div>
                    Coherent motion (skinning, cloth, soft bodies, slight camera zoom): 5×–20× faster than rebuilding from scratch!
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>When Refit Decays (Rebuild!)</div>
                    Explosions, particle scattering, or objects swapping sides cause bloated overlapping AABBs. Track <strong>total SAH / surface-area inflation ratio</strong> — trigger async LBVH/SAH rebuild above ~1.35×!
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Memory Fence Warning on GPUs">
                  In CUDA/HLSL/Metal, the exiting first thread MUST issue a release/acquire store (`__threadfence()` or `memory_order_release`/`acquire`) before incrementing `visited[node]` so the second thread never reads a stale child AABB from L1 cache!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the exact same `atomicAdd == 0 → return` bottom-up pattern builds AABBs inside Karras LBVH (Chapter 7.3) AND updates deformable meshes every frame in Chapter 8!
              </p>
            </div>
          ),
          takeaway: 'Lock-free bottom-up atomic counters refit dynamic BVHs in one GPU kernel — just watch for SAH bloat and memory fences.',
        },
        {
          id: 'spatial-db-engines',
          title: 'Inside PostGIS GiST, DuckDB Spatial & Apache Sedona',
          subtitle: 'Three architectures covering OLTP transactions, single-node Parquet analytics, and TB-scale cluster joins',
          tag: 'Systems Architecture',
          visual: <SpatialEnginesSvg />,
          notes: (
            <div>
              <p>
                Compare how each engine solves the exact same `ST_Intersects(a.geom, b.geom)` query:
              </p>
              <ul>
                <li><strong>PostGIS (PostgreSQL):</strong> Uses `box2df` (float32, rounded outward) inside an 8 KB GiST R-Tree (or `SP-GiST` quadtree for points, `BRIN` min/max blocks for append-only telemetry sorted by Hilbert/lat-lon), then rechecks heap tuples with exact `GEOS` predicates.</li>
                <li><strong>DuckDB Spatial:</strong> Streams GeoParquet row groups using **bounding-box zone maps**, evaluates vectorized batches of 2048 geometries per CPU cache pass, and executes spatial joins via in-memory R-tree/STR indexing (`SPATIAL_JOIN` operator in DuckDB 1.2+!).</li>
                <li><strong>Apache Sedona (Spark/Flink):</strong> Samples data to build a global **Quadtree or KDB-tree partitioner**, shuffles records (duplicating geometries that straddle partition borders!), builds local `STRtree` per executor, runs exact tests, and deduplicates pairs via **reference-point rule** (emit pair only if intersection centroid lies inside current partition!).</li>
              </ul>
            </div>
          ),
          takeaway: 'Match the engine to scale & workload: PostGIS (OLTP), DuckDB Spatial (columnar OLAP / GeoParquet), Sedona (distributed TB joins).',
        },
        {
          id: 'postgis-sql-walkthrough',
          title: 'Production Spatial Query Hygiene (PostGIS / SQL)',
          subtitle: 'Avoid the classic silent seq-scan bugs that turn 10 ms queries into 40-minute outages',
          tag: 'Production SQL',
          visual: (
            <CodeWalkthrough
              title="Fast vs. Broken Spatial Queries in PostGIS"
              filename="spatial_triage.sql"
              language="sql"
              code={`-- BAD: Function wraps indexed column -> GiST index SKIPPED (full seq scan)!
SELECT id FROM rides
WHERE ST_Distance(ST_Transform(geom, 3857), :pt_3857) < 500;

-- GOOD: Indexed column unwrapped + ST_DWithin pushes bbox filter into GiST!
SELECT id FROM rides
WHERE ST_DWithin(geom::geography, :pt_4326::geography, 500);

-- GOOD (Large polygons): Subdivide giant country/ocean polygons once!
CREATE TABLE regions_sub AS
SELECT id, ST_Subdivide(geom, 256) AS geom FROM regions;
CREATE INDEX ON regions_sub USING gist (geom);`}
              steps={[
                {
                  title: 'Never wrap indexed geom in ST_Transform()',
                  lines: [1, 3],
                  explanation: 'Wrapping geom in a runtime projection defeats the GiST index completely AND uses distorted Web Mercator meters! (At Oslo 60 deg N, 500 Mercator meters is only 250 real meters!)',
                  tag: 'Bug',
                },
                {
                  title: 'Use ST_DWithin with geography',
                  lines: [5, 7],
                  explanation: 'ST_DWithin internally injects a bounding-box && operator that hits the GiST index directly, then runs exact ellipsoidal meters on candidates.',
                  tag: 'Fix',
                },
                {
                  title: 'Subdivide giant polygons',
                  lines: [9, 12],
                  explanation: 'A single Russia/ocean polygon with 500k vertices has a globe-spanning MBR that ruins GiST selectivity. ST_Subdivide splits it into tiny <= 256-vertex tiles!',
                  tag: '100x Speedup',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how `ST_Subdivide` solves the exact MBR dead-space pathology from Chapter 7.2 at the SQL layer!
              </p>
            </div>
          ),
          takeaway: 'Use ST_DWithin (not ST_Distance < R) and ST_Subdivide on giant polygons to keep GiST index selectivity crisp.',
        },
        {
          id: 'gis-postmortems',
          title: 'Classic Spherical vs. Planar GIS Production Postmortems',
          subtitle: 'Four real-world outages that catch engineers who treat Earth like a flat sheet of graph paper',
          tag: 'Staff Postmortems',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, fontSize: 12.5 }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>1. Web Mercator Distance Disaster (SRID 3857)</div>
                  Scale stretches by <MathFormula tex="1 / \cos(\text{lat})" />! At latitude <MathFormula tex="60^\circ" /> (Stockholm/Anchorage), lengths double and areas quadruple (making Greenland look larger than Africa!). Always compute distances on <strong>WGS84 ellipsoid (`geography`)</strong> or local UTM zones.
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>2. Antimeridian Wraparound (±180° Lon)</div>
                  A bounding box from <MathFormula tex="179^\circ" />E to <MathFormula tex="-179^\circ" />W stretches <strong>358° backward around the entire planet</strong> in planar SQL! Fix by splitting boxes at <MathFormula tex="\pm 180^\circ" /> or switching to <strong>S2 / H3 / `geography`</strong>.
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, fontSize: 12.5 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>3. Inverted Ring Winding Order</div>
                    On a sphere, every closed loop defines <em>two</em> valid polygons (inside vs. the entire rest of the planet!). BigQuery GIS &amp; RFC 7946 GeoJSON mandate strict CCW exterior orientation — flipping two vertices accidentally turns a city park into &ldquo;all of Earth except the park&rdquo;!
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>4. Planar Straight Line vs. Great Circle</div>
                    A flight path from London to Seattle curves far north near Greenland along the shortest spherical <strong>geodesic (great circle)</strong>. Planar `geometry` interpolates straight across the mid-Atlantic, causing airspace geofence false negatives!
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Book #43 Final Production Checklist">
                  Before shipping any geometric system: (1) check exact vs. floating-point predicate robustness, (2) verify planar vs. spherical coordinates + winding order, (3) profile broadphase/index MBR dead space, and (4) cap iterative solvers (EPA, Ruppert) against degenerate inputs!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every one of those four incidents has caused real multi-hour Sev-1 outages at mapping, logistics, and fintech companies (wrong delivery ETAs in Oslo, wrong geofences in Fiji crossing ±180°, massive queries scanning the whole planet because of reversed polygon winding!).
              </p>
            </div>
          ),
          takeaway: 'Never compute real-world distances in SRID 3857, always guard ±180° antimeridian splits, and enforce spherical CCW ring orientation.',
        },
        {
          id: 'ch8-check',
          title: 'Concept Check: Spatial Systems & GIS Incidents',
          subtitle: 'Final synthesis check for Chapters 5–8',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="A geospatial analytics job runs a planar SQL query over SRID 3857 (Web Mercator) coordinates to find all stores within '500 meters' of a customer in Oslo (60° North). What is the real-world ground radius actually returned?"
              options={[
                { id: 'a', label: 'Exactly 500 meters, because Web Mercator is equal-area' },
                { id: 'b', label: 'Roughly 1,000 meters (2× too large)' },
                { id: 'c', label: 'Roughly 250 meters (half as large), because Web Mercator inflates map distances by 1 / cos(60°) = 2×' },
                { id: 'd', label: '0 meters, because SRID 3857 is undefined north of 45°' },
              ]}
              correctId="c"
              explanation="Web Mercator (SRID 3857) stretches linear scale by 1 / cos(lat). At 60° North, cos(60°) = 0.5, so 1 real ground meter becomes 2 Web Mercator map units. Therefore, a planar search radius of 500 map units only covers ~250 real meters on the ground!"
            />
          ),
          notes: (
            <div>
              <p>
                Congratulations on completing Chapters 5–8 of Book #43 Computational Geometry — covering duality, Voronoi/Delaunay, LP &amp; Range Trees, Spatial Indexing (k-d, R*-Tree, SAH/LBVH, S2, H3), Collision Detection (SAT, GJK, EPA), High-Dimensional JL Theory, and Production Spatial Systems!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
