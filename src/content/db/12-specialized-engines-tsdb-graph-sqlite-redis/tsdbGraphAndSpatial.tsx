import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

/* =========================
   Inline SVG Diagrams (12.1)
   ========================= */

function BTreeWallsForSpecializedSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three specialized workloads where general B+Trees fail: append-only multi-series telemetry page thrashing, multi-hop graph index lookups, and 2D spatial MBR loss"
    >
      {/* Card 1: TSDB */}
      <rect x="8" y="8" width="260" height="190" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="138" y="28" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--accent)">
        1. Telemetry (1M+ writes/s)
      </text>
      <text x="138" y="42" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Composite PK: (series_id, timestamp)
      </text>
      <rect x="22" y="52" width="232" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="138" y="70" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        100k series × random leaf splits
      </text>
      <text x="138" y="86" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        16 B raw sample vs 1.4 B Gorilla
      </text>
      <text x="138" y="100" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        4–8 KiB B+Tree pages stay half-full!
      </text>
      <rect x="22" y="118" width="232" height="68" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="138" y="136" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--accent)">
        Fix: Inverted Index + Time Chunks
      </text>
      <text x="138" y="152" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Roaring bitmaps resolve label filters
      </text>
      <text x="138" y="167" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Sequential XOR/DoD blocks beat B+Tree 10×
      </text>

      {/* Card 2: Graph */}
      <rect x="280" y="8" width="260" height="190" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="410" y="28" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--purple)">
        2. Multi-Hop Graphs (4+ hops)
      </text>
      <text x="410" y="42" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        SQL Edge Join: Edges(src, dst)
      </text>
      <rect x="294" y="52" width="232" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="70" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        4 hops = 4× B+Tree O(log N) probes
      </text>
      <text x="410" y="86" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        At d=50: 50⁴ = 6.25M index lookups!
      </text>
      <text x="410" y="100" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Latency scales with global table size N
      </text>
      <rect x="294" y="118" width="232" height="68" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="410" y="136" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--purple)">
        Fix: Index-Free Adjacency / CSR
      </text>
      <text x="410" y="152" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Direct record ptr or CSR offset slice
      </text>
      <text x="410" y="167" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        O(1) per traversed edge (independent of N)
      </text>

      {/* Card 3: Spatial */}
      <rect x="552" y="8" width="260" height="190" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="682" y="28" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--ok)">
        3. 2D/3D Polygons &amp; Geo-Joins
      </text>
      <text x="682" y="42" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        B+Tree requires a 1D total order
      </text>
      <rect x="566" y="52" width="232" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="682" y="70" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        No total order on (lat, lon) 2D box
      </text>
      <text x="682" y="86" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        lat ∈ [37,38] scans entire lon band!
      </text>
      <text x="682" y="100" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Polygons cannot be sorted as scalars
      </text>
      <rect x="566" y="118" width="232" height="68" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="682" y="136" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        Fix: R-Tree / GiST + S2 / H3
      </text>
      <text x="682" y="152" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Filter overlapping MBR bounding boxes
      </text>
      <text x="682" y="167" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Refine exact geometry via GEOS test
      </text>
    </svg>
  );
}

function TsdbInvertedIndexAndChunksSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="TSDB two-plane storage architecture: Inverted label index using roaring bitmaps intersecting to Series IDs, pointing into compressed Gorilla/Chimp time-series chunks and TSM/block compaction"
    >
      <defs>
        <marker id="ts12_arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Inverted Index */}
      <rect x="8" y="8" width="322" height="186" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="169" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--accent)">
        Plane 1: Inverted Label Index (Postings)
      </text>
      <text x="169" y="41" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Query: http_requests&#123;env=&quot;prod&quot;, code=&quot;500&quot;&#125;
      </text>

      {[
        { y: 52, k: 'env="prod"', v: 'Bitmap {1, 2, 4, 7, 9}', bg: 'var(--bg-elevated)' },
        { y: 84, k: 'code="500"', v: 'Bitmap {2, 5, 7, 12}', bg: 'var(--bg-elevated)' },
        { y: 118, k: 'AND Intersect', v: 'Series IDs = {2, 7}', bg: 'var(--accent-soft)' },
      ].map((row) => (
        <g key={row.k}>
          <rect x="22" y={row.y} width="294" height="25" rx="4" fill={row.bg} stroke="var(--border)" />
          <text x="34" y={row.y + 16} fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            {row.k}
          </text>
          <text x="304" y={row.y + 16} textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
            {row.v}
          </text>
        </g>
      ))}
      <text x="169" y="164" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Zero full-table scans: bitmap AND resolves matching
      </text>
      <text x="169" y="178" textAnchor="middle" fontSize="7.8" fill="var(--danger)" fontWeight="650">
        Warning: high-cardinality labels bloat postings RAM!
      </text>

      {/* Arrow */}
      <line x1="330" y1="101" x2="366" y2="101" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ts12_arr)" />

      {/* Right: Chunk / TSM Storage */}
      <rect x="370" y="8" width="442" height="186" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="591" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        Plane 2: Time-Partitioned Blocks &amp; Gorilla/Chimp Chunks
      </text>
      <text x="591" y="41" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        2-Hour Immutable Blocks (Prometheus) / LSM-Style TSM Files (InfluxDB)
      </text>

      {/* Head Block */}
      <rect x="384" y="52" width="194" height="72" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="481" y="69" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--warn)">
        In-Memory Head + WAL
      </text>
      <text x="481" y="85" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Active XOR chunks (last 2h)
      </text>
      <text x="481" y="100" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1.37 B/sample · WAL replay
      </text>
      <text x="481" y="114" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Flushed sequentially every 2h
      </text>

      {/* Compacted Blocks */}
      <rect x="592" y="52" width="206" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="695" y="69" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        Compacted Disk / S3 Blocks
      </text>
      <text x="695" y="85" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        [t0..t1] [t1..t2] [Parquet]
      </text>
      <text x="695" y="100" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Series #2 → [chunk offset]
      </text>
      <text x="695" y="114" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Retention DROP = O(1) dir unlink!
      </text>

      <rect x="384" y="134" width="414" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="591" y="152" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
        Gorilla Timestamp: DoD = (t₂−t₁)−(t₁−t₀) = 0 → 1 bit!
      </text>
      <text x="591" y="168" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Chimp128 Float XOR: 128-history ring buffer cuts mantissa bits ~15–20% vs Gorilla
      </text>
    </svg>
  );
}

function GraphStorageAndSpatialSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Graph storage comparing Neo4j fixed-size record Index-Free Adjacency linked pointers versus Kuzu Compressed Sparse Row offsets, alongside PostGIS GiST Filter-and-Refine MBR spatial query"
    >
      {/* Left: Index-Free Adjacency vs CSR */}
      <rect x="8" y="8" width="424" height="186" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="220" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--purple)">
        Graph Layouts: Index-Free Adjacency vs. Columnar CSR
      </text>

      <rect x="22" y="38" width="396" height="66" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="34" y="54" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        Neo4j OLTP (Fixed-Size Records · Doubly-Linked Chains)
      </text>
      <text x="34" y="70" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Node[42] (15 B): nextRel=801 ──▶ Rel[801] (34 B): src=42, dst=99, next=804
      </text>
      <text x="34" y="86" fontSize="7.6" fill="var(--text-secondary)">
        1-hop seek = direct offset = id × record_size (zero B+Tree lookup, random I/O!)
      </text>

      <rect x="22" y="112" width="396" height="70" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="34" y="128" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        Kùzu / OLAP Graph (Compressed Sparse Row · CSR)
      </text>
      <text x="34" y="144" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        offsets[]: [0, 3, 5, 11, ...]   edges[3..5]: [v99, v104] (contiguous!)
      </text>
      <text x="34" y="160" fontSize="7.6" fill="var(--text-secondary)">
        Contiguous neighbor slices → SIMD vectorized scans &amp; WCOJ triangle joins
      </text>
      <text x="34" y="174" fontSize="7.5" fill="var(--text-muted)">
        Trade-off: CSR reads 5–20× faster; OLTP mutations batch via delta buffers
      </text>

      {/* Right: Spatial GiST Filter-and-Refine */}
      <rect x="446" y="8" width="366" height="186" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="629" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        Spatial PostGIS GiST: Filter-and-Refine
      </text>

      <rect x="460" y="38" width="338" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="629" y="55" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        Step 1: FILTER (Lossy GiST R-Tree MBR Index)
      </text>
      <text x="629" y="71" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ST_Intersects(boxA, boxB): 4 float comparisons!
      </text>

      <rect x="460" y="92" width="338" height="46" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="629" y="109" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        Step 2: REFINE (Exact GEOS Polygon Kernel)
      </text>
      <text x="629" y="125" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Ray-casting / topology test on surviving 0.1% rows
      </text>

      <rect x="460" y="146" width="338" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="629" y="162" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Global Grids: S2 (Hilbert Cube) vs H3 (Hexagons)
      </text>
      <text x="629" y="175" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        64-bit integer cell IDs turn 2D joins into B+Tree lookups!
      </text>
    </svg>
  );
}

export const tsdbGraphAndSpatialTopic: Topic = {
  id: 'tsdb-graph-spatial-engines',
  number: '12.1',
  title: 'Time-Series, Graph & Spatial Engines',
  summary:
    'Why general B+Trees fracture on telemetry streams, multi-hop graphs, and 2D polygons; TSDB inverted indexes + Gorilla/Chimp XOR compression; Neo4j Index-Free Adjacency vs. Kùzu CSR & ISO GQL; PostGIS GiST Filter-and-Refine + S2/H3; cardinality & supernode sizing.',
  status: 'ready',
  sections: [
    {
      id: 'specialized-workloads-foundations',
      number: '12.1.1',
      title: 'Why General B+Trees Break: Telemetry, Graphs & Spatial Invariants',
      depth: 'concept',
      summary:
        'First-principles breakdown and formal bounds explaining why append-only metrics, multi-hop graph traversals, and 2D/3D polygons defeat classic 1D B+Trees.',
      prerequisites: [
        'Chapters 4–5 (B+Tree fanout & random page splits, LSM-Tree sequential writes, Gorilla preview)',
        'Chapter 11 (HNSW vector search vs. low-dimensional spatial trees)',
      ],
      terms: [
        'Time-Series Cardinality',
        'Index-Free Adjacency',
        'Property Graph',
        'RDF Triple',
        'Minimum Bounding Rectangle',
        'Filter-and-Refine',
      ],
      slides: [
        {
          id: 'why-btrees-break-overview',
          title: 'Why One Storage Engine Cannot Rule Every Data Shape',
          subtitle:
            'Chapters 3–11 built world-class OLTP B+Trees and OLAP Lakehouses. Yet three workloads still break general engines by 10×–1000×.',
          tag: 'First Principles',
          fragments: 3,
          takeaway:
            'General B+Trees optimize 1D scalar point/range lookups; telemetry streams, multi-hop graph traversals, and 2D spatial polygons violate 1D locality and blow up page splits, join lookups, or scan widths.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BTreeWallsForSpecializedSvg />
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.62rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Telemetry (TSDB)</div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      1,000,000 metrics/sec across 100k series scatter writes across 100k B+Tree leaves—thrashing buffer pools with dirty 8 KiB pages.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.62rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Graphs (Neo4j / Kùzu)</div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      4-hop fraud rings multiply B+Tree <MathFormula tex="O(\log N)" /> lookups by degree <MathFormula tex="d^4" />; pointer/CSR adjacency stays <MathFormula tex="O(1)" /> per edge!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.62rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Spatial (PostGIS / H3)</div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      2D bounding boxes have no 1D total order; R-Trees (GiST) and space-filling grids (S2/H3) preserve 2D locality before exact polygon math.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['B+Tree Thrashing', 'Index-Free Adjacency', 'Filter-and-Refine'],
          notes: (
            <>
              <p>
                Throughout Chapters 3–11, we saw how general-purpose B+Trees and columnar Parquet files solve 90% of
                OLTP and OLAP workloads. Why does Chapter 12 introduce <strong>specialized engines</strong>? Because
                three core mathematical assumptions of relational B+Trees fail simultaneously on specialized workloads:
              </p>
              <ol>
                <li>
                  <strong>Append-Only Time Streams:</strong> Telemetry writes arrive strictly advancing in time per
                  series, are rarely updated, and expire in bulk (e.g., 30-day TTL). Deleting old rows from a B+Tree
                  leaves fragmented 50%-empty pages requiring expensive <code>VACUUM</code>.
                </li>
                <li>
                  <strong>Topology Traversal vs. Set Joins:</strong> Relational joins pay <MathFormula tex="O(\log N)" />{' '}
                  per index probe (Ch. 4 &amp; Ch. 8) on every hop. At depth 4–6 in a dense graph, pointer-chasing
                  locality beats B+Tree probing by orders of magnitude.
                </li>
                <li>
                  <strong>Multi-Dimensional Geometry:</strong> A B+Tree requires a <em>total order</em>{' '}
                  (<MathFormula tex="a \le b" />). In 2D <MathFormula tex="(x, y)" /> space, no continuous total order
                  exists that keeps all nearby 2D neighbors adjacent in 1D!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'tsdb-monotonicity-and-cardinality-bounds',
          title: 'Time-Series Formal Foundations: Monotonicity & Cardinality Bounds',
          subtitle:
            'A tiny 3-series worked trace reveals why time-monotonic appends enable 12× bit-packing while unbounded labels explode series count combinatorially.',
          tag: 'Foundations · TSDB',
          fragments: 2,
          takeaway:
            'Active time-series count grows as the Cartesian product |S| ≤ ∏ |V_i| of observed label combinations; bounding label domains keeps per-series Head buffers in RAM and enables O(1) time-window pruning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.72rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Worked Example: 1 Metric × 3 Labels
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', lineHeight: 1.48, background: 'var(--bg-subtle)', padding: '0.4rem 0.55rem', borderRadius: 6, marginBottom: '0.35rem' }}>
                      metric: http_req_total<br />
                      env ∈ &#123;prod, staging&#125; (2)<br />
                      method ∈ &#123;GET, POST&#125; (2)<br />
                      status ∈ &#123;200, 404, 500&#125; (3)<br />
                      → Safe |S| = 2 × 2 × 3 = 12 series
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Now add <code>request_id</code> or <code>user_id</code> (1,000,000 values):{' '}
                      <strong>|S| jumps to 12,000,000 distinct series</strong>, each demanding an in-memory chunk buffer
                      and inverted-index postings entry!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.72rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Formal Series &amp; Cardinality Invariants
                    </div>
                    <MathFormula tex="|S_{\text{active}}| \le \prod_{i=1}^{k} |V_i|" display />
                    <MathFormula tex="t_0 \le t_1 \le t_2 \le \dots \le t_n \implies \Delta^2 t_i \approx 0" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      <strong>Monotonicity Invariant:</strong> Within a single series <MathFormula tex="s" />, timestamps
                      advance monotonically, bounding any time-range query <MathFormula tex="[T_a, T_b]" /> to only the
                      blocks whose header interval <MathFormula tex="[\min t, \max t]" /> overlaps{' '}
                      <MathFormula tex="[T_a, T_b]" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Time-Series', 'Metric Cardinality', 'Cartesian Label Product', 'Monotonic Timestamps'],
          notes: (
            <>
              <p>
                A <strong>time series</strong> is formally a stream of timestamp-value pairs{' '}
                <MathFormula tex="\{(t_i, v_i)\}_{i=0}^n" /> uniquely identified by a metric name plus a finite set of
                key-value <strong>labels</strong> (tags), e.g.,{' '}
                <code>cpu_busy&#123;host=&quot;web-01&quot;, region=&quot;us-east&quot;&#125;</code>.
              </p>
              <Callout kind="invariant" title="Two Fundamental TSDB Laws">
                <strong>1. Time-Interval Partitioning:</strong> Partitioning storage into immutable time blocks (e.g.,
                2-hour or 1-day directories) turns GDPR/TTL expiration from millions of expensive B+Tree{' '}
                <code>DELETE</code>s into an instantaneous <MathFormula tex="O(1)" /> directory unlink.<br />
                <strong>2. Bounded Label Cardinality:</strong> Because every unique label tuple allocates an independent
                append stream, inverted index entries scale with <MathFormula tex="|S_{\text{active}}|" />, never with
                raw sample count <MathFormula tex="N" />—unless unbounded IDs leak into labels!
              </Callout>
            </>
          ),
        },
        {
          id: 'property-graph-vs-rdf-and-adjacency',
          title: 'Graph Data Models: Property Graph vs. RDF & Adjacency Bounds',
          subtitle:
            'Compare a 4-node social/fraud network across SQL Edge Tables, RDF Triples, and Labeled Property Graphs—and prove why O(1) adjacency beats O(log N) B+Tree hops.',
          tag: 'Foundations · Graphs',
          fragments: 2,
          takeaway:
            'Labeled Property Graphs attach k-v attributes directly onto nodes and edges (compact multi-hop OLTP/analytics), whereas RDF decomposes every attribute into (subject, predicate, object) triples optimized for semantic web ontologies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Labeled Property Graph (LPG: Neo4j / Kùzu / GQL)
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', lineHeight: 1.46, background: 'var(--bg-subtle)', padding: '0.4rem 0.55rem', borderRadius: 6, marginBottom: '0.32rem' }}>
                      (:User &#123;id:1, name:&quot;Ada&quot;&#125;)<br />
                      &nbsp;&nbsp;-[:SENT &#123;usd:450, ts:1700&#125;]-&gt;<br />
                      (:User &#123;id:2, name:&quot;Bob&quot;&#125;)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Edge properties live right on the edge record. Traversing 1 edge reads 1 relationship record + 1
                      target node record directly.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem', borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      RDF Triples (SPARQL · Knowledge Graphs)
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', lineHeight: 1.46, background: 'var(--bg-subtle)', padding: '0.4rem 0.55rem', borderRadius: 6, marginBottom: '0.32rem' }}>
                      (&lt;u:1&gt;, rdf:type, :User)<br />
                      (&lt;u:1&gt;, :name, &quot;Ada&quot;)<br />
                      (&lt;tx:9&gt;, :from, &lt;u:1&gt;), (:to, &lt;u:2&gt;), (:usd, 450)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      No native edge attributes without <em>reification</em> or RDF-star! Excels at URI federation and
                      OWL ontology inference, but explodes triple joins on weighted edges.
                    </p>
                  </div>
                </Fragment>
              </div>

              <Derivation
                title="Hop Complexity: Relational B+Tree Index Join vs. Index-Free Adjacency"
                steps={[
                  {
                    label: 'Relational B+Tree Traversal Cost (k hops, avg degree d)',
                    tex: 'T_{\\text{B+Tree}}(k) = \\Theta\\left(d^k \\cdot \\log_F |E|\\right)',
                    note: 'Every expanded frontier vertex must binary-search a global B+Tree of all |E| edges (depth log_F |E| ≈ 4–5 levels).',
                  },
                  {
                    label: 'Index-Free Adjacency / CSR Traversal Cost',
                    tex: 'T_{\\text{Graph}}(k) = \\Theta\\left(d^k \\cdot 1\\right)',
                    note: 'Each node directly stores the physical pointer or CSR offset slice to its own d neighbors—independent of total graph size |E|!',
                  },
                ]}
              />
            </div>
          ),
          terms: ['Labeled Property Graph', 'RDF Triple', 'Reification', 'ISO GQL', 'Index-Free Adjacency'],
          notes: (
            <>
              <p>
                Notice the subtle distinction: SQL can always model graphs via an edge table{' '}
                <code>edges(src_id, dst_id, ...)</code> (as we saw with <code>WITH RECURSIVE</code> in Ch. 2). For 1–2
                hops with selective filters, PostgreSQL B+Tree index nested-loop joins perform well. At{' '}
                <strong>4–6+ hops</strong> (fraud rings, supply-chain dependencies, permission RBAC trees), re-probing a
                global B+Tree on millions of intermediate frontier vertices pays <MathFormula tex="\log_F |E|" /> cache
                misses per vertex, whereas graph engines chase direct neighbor offsets.
              </p>
            </>
          ),
        },
        {
          id: 'spatial-mbr-filter-and-refine',
          title: '2D/3D Spatial Invariants: Minimum Bounding Rectangles & Filter-and-Refine',
          subtitle:
            'Exact polygon intersection is O(V log V) geometry math; R-Trees and GiST collapse 99.9% of candidates in 4 float comparisons using MBR overlap invariants.',
          tag: 'Foundations · Spatial',
          fragments: 2,
          takeaway:
            'Filter-and-Refine guarantees zero false negatives because any two intersecting polygons must have intersecting axis-aligned Minimum Bounding Rectangles (MBRs).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.72rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      MBR Overlap Invariant (Separating Axis)
                    </div>
                    <MathFormula tex="\text{MBR}(P) = [x_{\min}, x_{\max}] \times [y_{\min}, y_{\max}]" display />
                    <MathFormula tex="P \cap Q \neq \emptyset \implies \text{MBR}(P) \cap \text{MBR}(Q) \neq \emptyset" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Contrapositive: if <MathFormula tex="x_{\max}^P < x_{\min}^Q" /> or{' '}
                      <MathFormula tex="y_{\max}^P < y_{\min}^Q" />, polygons <MathFormula tex="P" /> and{' '}
                      <MathFormula tex="Q" /> are <strong>provably disjoint</strong> in 4 float comparisons—zero false
                      negatives!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.72rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Z-Order / Hilbert Alone Needs Post-Filtering
                    </div>
                    <div className="mono" style={{ fontSize: '0.72rem', lineHeight: 1.48, background: 'var(--bg-subtle)', padding: '0.4rem 0.55rem', borderRadius: 6, marginBottom: '0.32rem' }}>
                      Point A (3, 3) → Z = 15 (0b1111)<br />
                      Point B (4, 3) → Z = 23 (0b10111)<br />
                      Euclidean dist = 1.0, yet Z-gap jumps across quadrant!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Space-filling curves map 2D points to 1D integers, but every curve has boundary jumps where
                      physically adjacent points sit far apart in 1D. R-Trees handle <em>rectangles with extent</em>{' '}
                      directly without splitting polygons across curve cells.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Minimum Bounding Rectangle', 'MBR', 'Separating Axis Theorem', 'Z-Order Curve', 'Hilbert Curve'],
          notes: (
            <>
              <p>
                A complex city boundary polygon (e.g., San Francisco coastline) can have 15,000 vertices. Running exact
                point-in-polygon ray casting against 10 million taxi dropoffs would take minutes. By wrapping every
                polygon in a tiny 16–32 byte <strong>Minimum Bounding Rectangle (MBR)</strong> inside a balanced tree
                (Guttman&apos;s R-Tree, SIGMOD 1984), the index prunes 99.9% of geometries using pure box overlap tests
                (<strong>Filter</strong>), then invokes the exact GEOS computational geometry kernel only on the tiny
                candidate set (<strong>Refine</strong>)—eliminating false positives where MBRs overlap even though the
                concave polygons do not.
              </p>
            </>
          ),
          references: [
            {
              label: 'R-Trees: A Dynamic Index Structure for Spatial Searching',
              authors: 'Antonin Guttman',
              venue: 'ACM SIGMOD',
              year: 1984,
            },
          ],
        },
        {
          id: 'check-12-1-1',
          title: 'Retrieval Check: Why Specialized Invariants Matter',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An IoT telemetry table in standard PostgreSQL uses a composite B+Tree index (device_id, created_at) for 500,000 sensors reporting every 10 seconds (50k inserts/sec). Write throughput collapses after 12 hours when the index outgrows shared_buffers."
              prompt="What is the exact storage-level cause of the collapse?"
              options={[
                {
                  id: 'a',
                  label: 'Each incoming batch touches 500,000 distinct leaf pages keyed by device_id, causing random read-modify-write page I/O and frequent 50%-empty leaf page splits once the working set exceeds RAM',
                  detail: 'Interleaving 500k streams breaks sequential B+Tree leaf locality',
                },
                {
                  id: 'b',
                  label: 'B+Trees cannot store 64-bit IEEE-754 floating-point values without converting them to RDF triples',
                  detail: 'B+Trees store floats natively; the issue is random leaf access across 500k series',
                },
                {
                  id: 'c',
                  label: 'PostgreSQL GiST Filter-and-Refine runs exact GEOS polygon math on every scalar timestamp insert',
                  detail: 'B+Trees do not use GiST or GEOS polygon refinement',
                },
                {
                  id: 'd',
                  label: 'Delta-of-delta timestamp compression forces the B+Tree to lock the root page for 60 seconds on each sample',
                  detail: 'Standard B+Tree pages do not use Gorilla delta-of-delta compression',
                },
              ]}
              correctId="a"
              explanation="When device_id leads the B+Tree key, samples from 500,000 devices land on 500,000 separate B+Tree leaf pages (~4 GB of active leaves alone!). Once those leaves exceed RAM, every write triggers random SSD reads and dirty 8 KiB page evictions (write amplification >100×). Time-partitioned TSDBs invert this: keep active chunks compact in RAM (~1.4 B/sample via Gorilla/Chimp) and flush immutable time blocks sequentially!"
            />
          ),
          notes: (
            <p>
              Even inverting the composite B+Tree key to <code>(created_at, device_id)</code> fixes write locality only
              at the cost of making single-device queries scan huge time slices—which is why real TSDBs separate the{' '}
              <strong>Inverted Label Index</strong> (resolving which series IDs match) from{' '}
              <strong>time-partitioned compressed chunk blocks</strong>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'tsdb-graph-spatial-internals',
      number: '12.1.2',
      title: 'Core Internals & Scaling Cliffs: TSDBs, Graphs & Spatial Joins',
      depth: 'internals',
      summary:
        'Deep dive into TSDB inverted roaring-bitmap indexes + Gorilla/Chimp bit encoding, Neo4j vs. CSR/ISO GQL graph execution, PostGIS GiST/S2/H3 spatial joins, and cardinality/supernode cliffs.',
      terms: [
        'Gorilla XOR',
        'Chimp128',
        'TSM',
        'Roaring Bitmap',
        'CSR',
        'ISO GQL',
        'PostGIS GiST',
        'Google S2',
        'Uber H3',
        'Supernode Skew',
      ],
      slides: [
        {
          id: 'tsdb-internals-gorilla-chimp-tsm',
          title: 'TSDB Internals: Inverted Label Indexes, TSM & Gorilla/Chimp Encoding',
          subtitle:
            'Trace how Prometheus TSDB and InfluxDB TSM turn 16-byte raw (ts, float64) samples into ~1.2–1.4 bytes while answering regex/label filters in microseconds.',
          tag: 'Internals · TSDB',
          fragments: 2,
          takeaway:
            'Two storage planes work together: Roaring-bitmap inverted postings map arbitrary label predicates to compact Series IDs, while Gorilla/Chimp128 bit-streams compress regular timestamps to 1 bit and low-entropy floats via XOR.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <TsdbInvertedIndexAndChunksSvg />
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Gorilla (PVLDB 2015) vs. Chimp128 (PVLDB 2022)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Gorilla XORs each <code>float64</code> only against the <em>immediately preceding</em> sample
                      (<MathFormula tex="v_i \oplus v_{i-1}" />). <strong>Chimp128</strong> (Liakos et al., PVLDB 2022)
                      keeps a 128-entry ring buffer and XORs against the best matching previous value (maximizing trailing
                      zeros)—cutting storage ~15–20% on noisy/oscillating metrics!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Prometheus Blocks vs. InfluxDB TSM
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <strong>Prometheus TSDB</strong> buffers active chunks in a 2-hour Head + WAL, then flushes
                      immutable 2h blocks compacted into larger windows. <strong>InfluxDB TSM</strong> (Time-Structured
                      Merge Tree) works like an LSM-Tree keyed by <code>(seriesKey, timeRange)</code> with tombstones for
                      out-of-order backfills.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Gorilla Compression', 'Chimp128', 'Delta-of-Delta', 'TSM', 'Roaring Bitmap'],
          notes: (
            <>
              <p>
                Notice how cleanly the Gorilla timestamp encoder exploits scrape regularity: given{' '}
                <MathFormula tex="D = (t_n - t_{n-1}) - (t_{n-1} - t_{n-2})" />:
              </p>
              <ul>
                <li><code>D = 0</code> → emit 1 bit: <code>0</code>.</li>
                <li><code>D ∈ [-63, 64]</code> → emit <code>10</code> + 7-bit signed integer (9 bits total).</li>
                <li><code>D ∈ [-255, 256]</code> → emit <code>110</code> + 9-bit signed integer (12 bits total).</li>
                <li><code>D ∈ [-2047, 2048]</code> → emit <code>1110</code> + 12-bit signed integer (16 bits).</li>
                <li>Otherwise → emit <code>1111</code> + full 32/64-bit delta.</li>
              </ul>
              <Callout kind="production" title="Why Prometheus Uses Roaring Bitmaps (Not Plain Arrays)">
                Inside each 2-hour block&apos;s <code>index</code> file, every <code>label=value</code> posting list is
                encoded or intersected using dense/run-length compressed bitmaps or sorted 32-bit varints so{' '}
                <code>AND</code>/<code>OR</code> across millions of series executes in CPU L2/L3 cache with zero disk
                touch until the final matching Series IDs fetch their chunks.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Chimp: Efficient Lossless Floating Point Compression for Time Series Databases',
              authors: 'Panagiotis Liakos, Katia Papakonstantinou, Yannis Kotidis',
              venue: 'PVLDB (VLDB)',
              year: 2022,
            },
          ],
        },
        {
          id: 'graph-internals-ifa-csr-gql',
          title: 'Graph Internals: Index-Free Adjacency, Columnar CSR & ISO GQL',
          subtitle:
            'Compare Neo4j fixed-size physical pointer chains against Kùzu Compressed Sparse Row arrays, and see ISO/IEC 39075 GQL standardize graph pattern queries.',
          tag: 'Internals · Graphs',
          fragments: 2,
          takeaway:
            'Index-Free Adjacency (Neo4j) optimizes single-record OLTP updates via doubly-linked fixed records; Compressed Sparse Row (CSR) packs neighbors contiguously for SIMD vectorized OLAP & multi-way WCOJ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <GraphStorageAndSpatialSvg />
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <CodeWalkthrough
                    title="ISO GQL / Cypher Pattern Query"
                    filename="fraud_ring.gql"
                    language="sql"
                    code={`MATCH (a:Account {id: 42})-[:SENT*2..4]->(b:Account)
WHERE b.risk_score > 0.85
RETURN b.id, count(*) AS paths
ORDER BY paths DESC LIMIT 10;`}
                    steps={[
                      {
                        title: 'Anchor Lookup',
                        lines: [1],
                        tag: 'Index Probe',
                        explanation: 'Only the starting node (:Account {id: 42}) uses a B+Tree/hash index once.',
                      },
                      {
                        title: '2..4 Hop Expansion',
                        lines: [1],
                        tag: 'Adjacency',
                        explanation: 'Follows :SENT pointers (Neo4j) or CSR edge slices (Kùzu) directly—zero B+Tree probes!',
                      },
                      {
                        title: 'Filter & Aggregate',
                        lines: [2, 3, 4],
                        tag: 'Vectorized',
                        explanation: 'Filters terminal accounts and aggregates path counts across surviving endpoints.',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.55rem 0.7rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      ISO/IEC 39075:2024 GQL + SQL/PGQ Convergence
                    </div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Published in April 2024, <strong>ISO GQL</strong> is the first standalone international ISO graph
                      query standard since SQL (1987), unifying Cypher, PGQL, and G-CORE syntax—and sharing the exact
                      ASCII-art pattern syntax <code>(a)-[e]-&gt;(b)</code> with <strong>SQL:2023 SQL/PGQ</strong>!
                    </p>
                    <div className="mono" style={{ fontSize: '0.71rem', padding: '0.35rem 0.45rem', background: 'var(--bg-subtle)', borderRadius: 5 }}>
                      CSR Memory Math (100M nodes, 1B edges):<br />
                      offsets[]: 100M × 8B = 0.8 GB<br />
                      edges[]:   1B × 4B   = 4.0 GB (uint32 IDs!)
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Index-Free Adjacency', 'Compressed Sparse Row', 'CSR', 'ISO GQL', 'Cypher'],
          notes: (
            <>
              <p>
                Notice why <strong>Compressed Sparse Row (CSR)</strong> dominates analytical graph workloads: storing a
                doubly-linked list of 34-byte relationship records across disk pages (Neo4j style) causes pointer-chasing
                CPU cache misses whenever a node&apos;s edges were inserted over weeks. CSR lays out all outgoing
                neighbors of vertex <MathFormula tex="u" /> in a single contiguous slice{' '}
                <code>edges[offsets[u] .. offsets[u+1]]</code>—enabling hardware prefetchers, SIMD intersections, and
                morsel-driven parallelism (Ch. 8).
              </p>
            </>
          ),
        },
        {
          id: 'spatial-postgis-gist-s2-h3',
          title: 'Spatial Internals: PostGIS GiST R-Tree, Google S2 & Uber H3',
          subtitle:
            'How PostgreSQL GiST generalizes R-Tree Penalty/PickSplit over 2D boxes, and when global discrete grids (S2 Hilbert cells vs. H3 hexagons) beat R-Trees at billion-row scale.',
          tag: 'Internals · Spatial',
          fragments: 2,
          takeaway:
            'Use PostGIS GiST R-Trees for arbitrary polygons and exact topological joins; use discrete hierarchical cell IDs (S2 squares or H3 hexagons) when sharding or aggregating millions of moving points in standard B+Trees/Parquet.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      PostGIS GiST R-Tree Core Callbacks
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <code>Consistent(E, q)</code>: Does child MBR <MathFormula tex="E" /> overlap query box{' '}
                        <MathFormula tex="q" />? (Prunes non-overlapping subtrees.)
                      </li>
                      <li>
                        <code>Penalty(E, new)</code>: Area expansion if <code>new</code> is inserted into subtree{' '}
                        <MathFormula tex="E" /> (minimizes dead space!).
                      </li>
                      <li>
                        <code>PickSplit</code>: Splits an overflowing 8 KiB GiST page into two tightly bounded MBRs.
                      </li>
                      <li>
                        <code>Distance</code> (k-NN <code>&lt;-&gt;</code>): Best-first priority queue using exact
                        min-dist to MBR!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem', borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Discrete Global Grids: Google S2 vs. Uber H3
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', lineHeight: 1.45, background: 'var(--bg-subtle)', padding: '0.38rem 0.5rem', borderRadius: 6, marginBottom: '0.32rem' }}>
                      S2: Cube-projected sphere + Hilbert curve (64b CellID)<br />
                      &nbsp;&nbsp;→ Exact parent-child containment; range scans!<br />
                      H3: Icosahedron + Hexagons (64b H3Index, res 0..15)<br />
                      &nbsp;&nbsp;→ All 6 neighbors equidistant (no corner skew!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <strong>Surge Pricing &amp; Sharding:</strong> H3 eliminates square corner-vs-edge distance skew
                      for smooth ride-share heatmaps and k-ring smoothing, while S2 supports exact hierarchical bitmask
                      prefix queries in KV/Bigtable!
                    </p>
                  </div>
                </Fragment>
              </div>
              <CodeWalkthrough
                title="Production PostGIS Spatial Join with Index-Accelerated k-NN"
                filename="postgis_spatial_join.sql"
                language="sql"
                code={`-- 1. GiST R-Tree index on geometry MBRs
CREATE INDEX idx_zones_geom ON delivery_zones USING GIST (geom);

-- 2. Filter-and-Refine join (uses GiST MBR overlap, then exact GEOS)
SELECT o.order_id, z.zone_name
FROM orders o
JOIN delivery_zones z ON ST_Intersects(z.geom, o.dropoff_pt);

-- 3. Index-only k-NN nearest driver via <-> operator
SELECT driver_id FROM drivers ORDER BY loc <-> ST_MakePoint(-122.4, 37.7) LIMIT 5;`}
                steps={[
                  {
                    title: 'Build GiST R-Tree',
                    lines: [2],
                    tag: 'DDL',
                    explanation: 'Stores only 2D bounding boxes (float4/float8 MBRs) inside 8 KiB GiST index pages.',
                  },
                  {
                    title: 'Filter-and-Refine Join',
                    lines: [5, 6, 7],
                    tag: 'ST_Intersects',
                    explanation: 'PostGIS automatically injects the && (MBR overlap) GiST index filter before running exact GEOS polygon math.',
                  },
                  {
                    title: 'GiST Priority-Queue k-NN',
                    lines: [10],
                    tag: '<-> Operator',
                    explanation: 'Ordering by <-> traverses the GiST tree in min-distance order without scanning the whole table!',
                  },
                ]}
              />
            </div>
          ),
          terms: ['PostGIS', 'GiST', 'Penalty', 'PickSplit', 'Google S2', 'Uber H3'],
          notes: (
            <>
              <p>
                A classic production pitfall with PostGIS is wrapping the indexed column in a transformation function,
                e.g., <code>ST_Intersects(ST_Transform(z.geom, 4326), pt)</code> without an expression index—which
                disables the GiST index completely and triggers a full-table GEOS scan! Similarly, remember that{' '}
                <code>H3</code> hexagons are <em>not</em> strictly contained inside their parent hexagon (7 children form
                an approximate rosette), whereas <code>S2</code> squares cleanly subdivide 1-into-4.
              </p>
            </>
          ),
          references: [
            {
              label: 'Generalized Search Trees for Database Systems (GiST)',
              authors: 'Joseph M. Hellerstein, Jeffrey F. Naughton, Avi Pfeffer',
              venue: 'VLDB',
              year: 1995,
            },
          ],
        },
        {
          id: 'tsdb-cardinality-and-graph-supernodes',
          title: 'Scaling Walls: TSDB Cardinality Explosions & Graph Supernode Skew',
          subtitle:
            'Trace step-by-step how one ephemeral Kubernetes pod label crashes Prometheus OOM and how one celebrity vertex with 10M edges breaks naive BFS.',
          tag: 'Failure Modes',
          fragments: 2,
          takeaway:
            'High-cardinality labels blow up TSDB Head RAM and inverted-index postings; celebrity supernodes blow up graph frontier expansion unless queries use bidirectional BFS or degree-aware pruning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <StateTrace
                title="Incident Trace: TSDB Cardinality Bomb vs. Graph Supernode Skew"
                columns={['Subsystem', 'Live Metric / Structure', 'Effect']}
                steps={[
                  {
                    label: 'Healthy Baseline',
                    summary: '50k active Prometheus series; Graph median degree d=18.',
                    status: 'ok',
                    state: {
                      'TSDB Active Series': '50,000',
                      'Head + Index RAM': '380 MB',
                      'Graph 3-Hop Frontier': '~5,800 edges (1.4 ms)',
                    },
                  },
                  {
                    label: 'Fault 1: Unbounded Label Deployed',
                    summary: 'App adds label trace_id=... to http_requests_total histogram (10 buckets!).',
                    status: 'fault',
                    state: {
                      'TSDB Active Series': '4,500,000 (+90× in 15 min!)',
                      'Head + Index RAM': '29.4 GB → OOMKilled (Exit 137)',
                      'Graph 3-Hop Frontier': '~5,800 edges (1.4 ms)',
                    },
                  },
                  {
                    label: 'Fault 2: Supernode in Path Query',
                    summary: 'Shortest-path query hits celebrity node @mega_brand (12,000,000 followers).',
                    status: 'fault',
                    state: {
                      'TSDB Active Series': '50,000 (after relabel drop)',
                      'Head + Index RAM': '380 MB',
                      'Graph 3-Hop Frontier': '12M × 18 = 216M edges → 42s OOM!',
                    },
                  },
                  {
                    label: 'Mitigation: Relabeling + Bidirectional BFS',
                    summary: 'Drop trace_id via metric_relabel_configs; expand graph from lower-degree endpoint first.',
                    status: 'ok',
                    state: {
                      'TSDB Active Series': '50,000 (cardinality capped)',
                      'Head + Index RAM': '380 MB',
                      'Graph 3-Hop Frontier': '~320 edges via Bidirectional BFS (0.4 ms)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.62rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>TSDB Cardinality Multipliers</div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Prometheus <code>Histogram</code> metrics multiply series by <code>#buckets + 2</code> (e.g., 12×)!
                      Never attach <code>user_id</code>, <code>email</code>, <code>URL path</code> with IDs, or{' '}
                      <code>trace_id</code> as metric labels—put those in logs or traces (or OpenTelemetry Exemplars).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.62rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Taming Graph Supernodes</div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Power-law graphs always have hub vertices. Mitigations: <strong>Bidirectional BFS</strong>{' '}
                      (always expand the smaller frontier), <strong>degree-ordered WCOJ</strong> (leapfrog triejoin), and
                      splitting supernode adjacency lists by edge type/time bucket.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Cardinality Explosion', 'Supernode Skew', 'Bidirectional BFS', 'Histogram Multiplier'],
          notes: (
            <p>
              Both failures share a deep structural similarity: a single unguarded high-fanout dimension (an unbounded
              label or a 10M-edge hub vertex) destroys the assumption of bounded per-entity state. In Prometheus, even
              after traffic stops, <em>churned</em> series stay in the 2-hour Head block and index postings until the
              block compacts and ages past retention.
            </p>
          ),
        },
        {
          id: 'check-12-1-2',
          title: 'Retrieval Check: Choosing Spatial & Graph Internals',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A rideshare platform needs two distinct queries: (Q1) Find the exact county polygon containing a driver's GPS coordinate across 3,000 irregular county boundaries; (Q2) Compute real-time supply-demand heatmaps every 5 seconds across 50M GPS pings/minute using uniform-area cells with equidistant neighbors."
              prompt="Which combination of spatial primitives is architecturally optimal for Q1 and Q2?"
              options={[
                {
                  id: 'a',
                  label: 'Use Uber H3 for Q1 exact county boundaries (with zero refinement) and a 1D B+Tree on (lat, lon) for Q2',
                  detail: 'Hexagons cannot represent exact arbitrary county polygons without jagged errors',
                },
                {
                  id: 'b',
                  label: 'Use RDF Triples with SPARQL for both Q1 and Q2',
                  detail: 'RDF triple joins have no 2D spatial MBR or discrete grid locality',
                },
                {
                  id: 'c',
                  label: 'Use PostGIS GiST R-Tree Filter-and-Refine (ST_Intersects) for Q1 exact polygons, and Uber H3 discrete hexagonal cell IDs for Q2 high-throughput spatial aggregation',
                  detail: 'Exact MBR+GEOS for irregular geometry; 64-bit equidistant H3 cell integers for streaming aggregation',
                },
                {
                  id: 'd',
                  label: 'Use Gorilla XOR compression on latitude/longitude floats inside Prometheus TSDB for Q1 and Q2',
                  detail: 'Prometheus inverted label indexes cannot evaluate 2D point-in-polygon tests',
                },
              ]}
              correctId="c"
              explanation="Q1 demands exact topological containment against arbitrary multi-vertex polygons—PostGIS GiST R-Tree prunes via MBR overlap and refines via GEOS. Q2 aggregates 50M GPS pings/minute into uniform spatial buckets where every cell has 6 equidistant neighbors for smooth spatial interpolation—exactly what Uber H3 64-bit integer cell IDs were invented for (turning 2D spatial GROUP BY into a fast integer hash aggregation)!"
            />
          ),
          notes: (
            <p>
              Notice how production teams often combine them: stamp incoming pings with an H3 index at edge ingest for
              fast streaming aggregation, while retaining PostGIS GiST for legal/geofence polygon boundaries.
            </p>
          ),
        },
      ],
    },
    {
      id: 'tsdb-graph-sota-and-ops',
      number: '12.1.3',
      title: '2024–2026 SOTA & Staff Ops: Kùzu, Parquet TSDBs & Sizing Math',
      depth: 'sota',
      summary:
        'Explore Kùzu columnar CSR + WCOJ, object-first Parquet TSDBs (InfluxDB 3 & VictoriaMetrics), and Staff sizing playbooks for Prometheus/TimescaleDB and Neo4j vs. Kùzu.',
      terms: ['Kùzu', 'WCOJ', 'InfluxDB 3', 'VictoriaMetrics', 'TimescaleDB Hypertable', 'shared_buffers'],
      slides: [
        {
          id: 'sota-kuzu-and-parquet-tsdbs',
          title: '2024–2026 SOTA: Kùzu Columnar Graph & Object-First Parquet TSDBs',
          subtitle:
            'Just as DuckDB transformed embedded analytics (Ch. 8/11), Kùzu brings embedded vectorized CSR graphs and InfluxDB 3 / VictoriaMetrics fuse TSDBs with S3 Parquet.',
          tag: 'SOTA · 2024–2026',
          fragments: 2,
          takeaway:
            'Modern TSDBs decouple compute onto Parquet/object storage (InfluxDB 3, VictoriaMetrics) to kill local disk scaling limits, while Kùzu combines embedded columnar CSR storage with Factorized & Worst-Case Optimal Joins (WCOJ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.72rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Kùzu (CIDR 2023+): The &ldquo;DuckDB of Graph DBs&rdquo;
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>Embedded In-Process C++ Engine:</strong> Zero server daemon; queries Parquet/CSV/Arrow
                        directly and speaks Cypher.
                      </li>
                      <li>
                        <strong>Columnar Node Tables + Disk-Based CSR:</strong> Node properties sit in compressed
                        columnar pages while edges pack into partitioned CSR adjacency lists.
                      </li>
                      <li>
                        <strong>Factorized Execution + WCOJ:</strong> Avoids Cartesian blowup on many-to-many paths and
                        uses Worst-Case Optimal Joins (multi-way intersection) for triangle/clique patterns!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.72rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Object-First TSDBs: InfluxDB 3 &amp; VictoriaMetrics
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>InfluxDB 3 (FDAP Stack):</strong> Replaced custom TSM with <strong>Apache Arrow</strong>{' '}
                        in-memory ingestion, <strong>Apache DataFusion</strong> vectorized SQL/InfluxQL execution, and{' '}
                        <strong>Parquet files on S3</strong>—handling high-cardinality events natively!
                      </li>
                      <li>
                        <strong>VictoriaMetrics:</strong> High-efficiency MergeTree-inspired LSM parts + optimized
                        inverted index &amp; block cache, delivering ~5×–7× lower RAM than Prometheus on high churn.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <MetricChart
                title="Typical Storage & RAM Efficiency Across Telemetry Engines (1M Samples/sec, 100k Series)"
                defaultScale="linear"
                items={[
                  { label: 'Uncompressed Row OLTP', sublabel: '16 B row + 40 B tuple header + B+Tree', value: 64, displayValue: '~64 B/sample', tone: 'danger' },
                  { label: 'InfluxDB TSM / Timescale Chunk', sublabel: 'Delta + Gorilla + compression', value: 2.2, displayValue: '~2.2 B/sample', tone: 'warn' },
                  { label: 'Prometheus TSDB (Gorilla)', sublabel: '2h blocks + Roaring postings', value: 1.37, displayValue: '~1.37 B/sample', tone: 'accent' },
                  { label: 'VictoriaMetrics / Chimp128', sublabel: 'Zstd block + tuned bit-packing', value: 0.9, displayValue: '~0.8–1.0 B/sample', tone: 'ok' },
                ]}
              />
            </div>
          ),
          terms: ['Kùzu', 'WCOJ', 'Factorized Execution', 'InfluxDB 3', 'Apache DataFusion', 'VictoriaMetrics'],
          notes: (
            <p>
              Why did InfluxDB 3 abandon its own TSM engine for Apache Arrow + Parquet? Because high-cardinality
              observability (traces, events, pod IDs) blurs the boundary between metrics and analytical wide tables!
              Parquet on S3 gives infinite cheap retention and lets Spark/DuckDB/Trino read the exact same telemetry
              files without ETL pipelines.
            </p>
          ),
          references: [
            {
              label: 'Kùzu Graph Database Management System',
              authors: 'Xiyang Feng, Guodong Jin, Semih Salihoglu',
              venue: 'CIDR',
              year: 2023,
            },
          ],
        },
        {
          id: 'prod-tsdb-graph-sizing-math',
          title: 'Production Sizing & Ops: TSDB Cardinality Math & Neo4j vs. Kùzu',
          subtitle:
            'Exact back-of-the-envelope capacity formulas for Prometheus RAM, TimescaleDB hypertable chunk intervals, and operational selection between Neo4j and Kùzu.',
          tag: 'Staff Ops',
          fragments: 2,
          takeaway:
            'Size Prometheus RAM at ~6–10 KB per active series; size TimescaleDB chunk_time_interval so the active chunk B+Tree indexes stay strictly ≤ 25% of shared_buffers; pick Neo4j for concurrent OLTP mutations and Kùzu for embedded analytical graph scans.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Prometheus &amp; TimescaleDB Sizing Rules
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', lineHeight: 1.46, background: 'var(--bg-subtle)', padding: '0.38rem 0.5rem', borderRadius: 6, marginBottom: '0.32rem' }}>
                      Prometheus RAM ≈ |S_active| × 8 KB + query headroom<br />
                      &nbsp;&nbsp;1M active series → ~8–12 GB RAM minimum!<br />
                      TimescaleDB Hypertable Chunk Interval:<br />
                      &nbsp;&nbsp;active_chunk_indexes ≤ 0.25 × shared_buffers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      If your Postgres box has 64 GB RAM (<code>shared_buffers = 16 GB</code>), keep the hot
                      hypertable chunk&apos;s B+Tree indexes under ~4 GB (e.g., 1-day or 6-hour chunks instead of
                      default 7-day chunks on high-ingest tables) so inserts stay 100% RAM-cached!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Neo4j vs. Kùzu Operational Matrix
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <li>
                        <strong>Choose Neo4j</strong> when you need a multi-client Raft-replicated server with
                        concurrent OLTP graph writes, RBAC, and transactional point-updates.
                      </li>
                      <li>
                        <strong>Choose Kùzu</strong> when you run batch/embedded analytical traversals, GraphRAG
                        knowledge-graph pipelines, or triangle/cycle analytics inside Python/Rust/Node at DuckDB-like
                        speed.
                      </li>
                      <li>
                        <strong>Avoid dedicated graph DBs</strong> for simple 1–2 hop lookups: PostgreSQL{' '}
                        <code>WITH RECURSIVE</code> + covering indexes saves an entire distributed system!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="3 AM TSDB Triage Command (Prometheus TSDB Status)">
                Query <code>/api/v1/status/tsdb</code> or PromQL <code>topk(10, count by (__name__) (&#123;__name__=~&quot;.+&quot;&#125;))</code>{' '}
                to instantly pinpoint which metric and label exploded active series—then drop offending labels via{' '}
                <code>metric_relabel_configs</code> before the next 2-hour block triggers OOM.
              </Callout>
            </div>
          ),
          terms: ['TimescaleDB', 'Hypertable Chunk', 'shared_buffers', 'Prometheus TSDB Status', 'GraphRAG'],
          notes: (
            <p>
              Notice how TimescaleDB solves the B+Tree thrashing problem inside PostgreSQL itself: by partitioning a
              table into time-bounded child B+Tree <em>chunks</em>, only the <em>current</em> chunk&apos;s indexes must
              stay hot in <code>shared_buffers</code>, while older closed chunks are compressed into columnar arrays
              (Gorilla/Delta-of-Delta/Dictionary) saving 90%+ disk space!
            </p>
          ),
        },
      ],
    },
  ],
};
