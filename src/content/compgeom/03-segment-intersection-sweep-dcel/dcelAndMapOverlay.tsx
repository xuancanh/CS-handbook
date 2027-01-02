import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart, StateTrace } from '@/primitives';
import { SweepLineDcelOverlayLab } from './labs/SweepLineDcelOverlayLab';

function DcelHalfEdgeSvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Doubly-Connected Edge List showing twin opposite half-edges bounding two adjacent faces, CCW interior cycle, and CW outer face boundary"
    >
      <defs>
        <marker id="dcelA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dcelP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>
      <rect x="16" y="14" width="728" height="222" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="380" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        DCEL Half-Edge Pair: Every Undirected Edge Splits Into Two Opposite Twin Half-Edges
      </text>
      {/* Two adjacent faces */}
      <rect x="118" y="68" width="212" height="128" fill="var(--accent-soft)" stroke="var(--border-strong)" strokeWidth="1" />
      <rect x="330" y="68" width="212" height="128" fill="var(--purple-soft)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="220" y="136" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">Face f₁ (CCW loop)</text>
      <text x="440" y="136" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">Face f₂ (CCW loop)</text>
      {/* Twin half-edges on shared middle wall */}
      <line x1="322" y1="184" x2="322" y2="80" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#dcelA)" />
      <line x1="338" y1="80" x2="338" y2="184" stroke="var(--purple)" strokeWidth="2.8" markerEnd="url(#dcelP)" />
      {/* Next arrows inside f1 */}
      <line x1="312" y1="76" x2="132" y2="76" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dcelA)" />
      <line x1="126" y1="84" x2="126" y2="182" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dcelA)" />
      <line x1="136" y1="190" x2="314" y2="190" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dcelA)" />
      {/* Vertices */}
      <circle cx="330" cy="68" r="5.5" fill="var(--text)" />
      <circle cx="330" cy="196" r="5.5" fill="var(--text)" />
      <text x="330" y="59" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v_top</text>
      <text x="330" y="213" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v_bot</text>
      {/* Labels for twin pair */}
      <text x="292" y="102" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">e (left=f₁)</text>
      <text x="364" y="102" textAnchor="start" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">twin(e) (left=f₂)</text>
      {/* Legend box */}
      <text x="640" y="105" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-secondary)">Half-Edge Fields</text>
      <text x="640" y="126" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">origin → Vertex</text>
      <text x="640" y="143" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">twin → HalfEdge</text>
      <text x="640" y="160" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">next / prev → Loop</text>
      <text x="640" y="177" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">incidentFace → Face</text>
    </svg>
  );
}

export const dcelAndMapOverlayTopic: Topic = {
  id: 'geom-03-dcel-overlay',
  number: '3.2',
  title: 'DCEL Half-Edges, Boolean Map Overlay & Interactive Lab',
  summary:
    'Master the Doubly-Connected Edge List invariants powering GIS/CAD meshes, compute Boolean polygon overlays via face labeling, and explore both live.',
  status: 'ready',
  sections: [
    {
      id: 'geom-03-s3-dcel',
      number: '3.2.1',
      title: 'Doubly-Connected Edge List (DCEL) Invariants',
      depth: 'internals',
      summary:
        'Why flat lists of edges cannot navigate adjacent faces — and how splitting edges into oriented twin half-edges gives O(1) topological queries.',
      terms: ['DCEL', 'Half-Edge', 'Twin', 'Incident Face', 'Outer Component', 'Inner Component'],
      slides: [
        {
          id: 'geom-03-s3-1',
          title: 'Why Flat Edge Lists Break Down — DCEL Vocabulary',
          subtitle: 'You want to walk around a polygon face, jump to the neighbor sharing an edge, and iterate a vertex’s fan of edges in O(1) per step.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Every half-edge keeps its incident face strictly on its LEFT — yielding CCW outer rings and CW holes automatically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vertex Table</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Stores <code>(x, y)</code> coordinates plus <code>incidentEdge</code> (one arbitrary outgoing half-edge).
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Half-Edge Table</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Five pointers: <code>origin</code>, <code>twin</code>, <code>incidentFace</code>, <code>next</code>, <code>prev</code>. Memory is <code>O(E)</code>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Face Table</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Stores <code>outerComponent</code> (CCW ring, <code>null</code> for unbounded face <code>f₀</code>) + list of <code>innerComponents</code> (CW holes).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="The Four Unbreakable DCEL Invariants">
                  <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.81rem' }}>
                    <li><code>e.twin.twin == e</code> and <code>e.twin != e</code> (no self-twins)</li>
                    <li><code>e.next.prev == e</code> and <code>e.prev.next == e</code> (valid doubly-linked cycles)</li>
                    <li><code>e.next.origin == e.twin.origin</code> (head-to-tail continuity)</li>
                    <li><code>e.next.incidentFace == e.incidentFace</code> (every cycle bounds a single face!)</li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Doubly-Connected Edge List (DCEL)</strong> — also called a <em>half-edge mesh</em> (used in CGAL, OpenMesh, Blender <code>BMesh</code>, and GIS topology engines) — makes every local traversal <strong>O(1) per step</strong>:
              </p>
              <ul>
                <li>Walk a face boundary: <code>e = e.next</code></li>
                <li>Jump to the adjacent face across edge <code>e</code>: <code>e.twin.incidentFace</code></li>
                <li>Rotate CW around vertex <code>v</code> to visit all outgoing edges: <code>e = e.twin.next</code>!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'geom-03-s3-2',
          title: 'Visualizing Twin Half-Edges & Face Loops',
          subtitle: 'Keeping the incident face strictly to the LEFT guarantees consistent orientation everywhere.',
          tag: 'Visual Mental Model',
          visual: <DcelHalfEdgeSvg />,
          notes: (
            <>
              <p>
                Look at the middle edge shared between <code>f₁</code> and <code>f₂</code>: instead of storing one undirected wall, the DCEL splits it into <strong>two directed arrows</strong> pointing in opposite directions:
              </p>
              <ul>
                <li>The blue arrow <code>e</code> runs upward from <code>v_bot</code> to <code>v_top</code>, keeping <code>f₁</code> on its <strong>left</strong>.</li>
                <li>The purple arrow <code>twin(e)</code> runs downward from <code>v_top</code> to <code>v_bot</code>, keeping <code>f₂</code> on its <strong>left</strong>.</li>
                <li>For a <strong>hole</strong> inside a face (an inner component), keeping the face on your left automatically walks the hole boundary <strong>clockwise</strong>!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'geom-03-s3-3',
          title: 'Hand-Worked Pointer Chase: Iterating All Edges Leaving a Vertex',
          subtitle: 'Verify how e = e.twin.next orbits around v_bot without scanning the whole edge list.',
          tag: 'Worked Trace',
          visual: (
            <StateTrace
              title="Vertex Fan Traversal (e ← e.twin.next around v_bot)"
              columns={['Pointer', 'Current Value', 'Meaning']}
              steps={[
                {
                  label: 'Start at e = e_up (v_bot → v_top)',
                  summary: 'e leaves v_bot going north, keeping face f₁ on its left.',
                  status: 'normal',
                  state: { current: 'e_up (f₁)', 'e.twin': 'e_down (f₂)', 'origin': 'v_bot' },
                },
                {
                  label: 'Step 1: e ← e.twin.next',
                  summary: 'e_down arrives at v_bot along face f₂; its next edge leaves v_bot going east along f₂!',
                  status: 'ok',
                  state: { current: 'e_east (f₂)', 'e.twin': 'e_west_f0 (f₀)', 'origin': 'v_bot' },
                },
                {
                  label: 'Step 2: e ← e.twin.next',
                  summary: 'e_west_f0 arrives at v_bot along outer face f₀; its next edge leaves v_bot going west along f₀!',
                  status: 'ok',
                  state: { current: 'e_west (f₀)', 'e.twin': 'e_east_f1 (f₁)', 'origin': 'v_bot' },
                },
                {
                  label: 'Step 3: e ← e.twin.next → back to e_up!',
                  summary: 'Returned to start! All 3 incident outgoing edges visited in O(deg(v_bot)) = O(3) time.',
                  status: 'ok',
                  state: { current: 'e_up (f₁) [CYCLE]', 'e.twin': 'e_down (f₂)', 'origin': 'v_bot' },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Verify that <code>e.twin.next.origin == e.origin</code> mathematically using the DCEL invariants: <code>e.twin</code> enters <code>e.origin</code>, so <code>e.twin.next</code> MUST originate at <code>e.origin</code>!
              </p>
            </>
          ),
        },
        {
          id: 'geom-03-s3-4',
          title: 'Quick Check: DCEL Pointer Arithmetic',
          subtitle: 'Confirm how face cycles and hole orientations behave in a valid DCEL.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="In a planar DCEL where every half-edge keeps its incident face strictly on its LEFT, what is the winding direction of a hole (inner component) cycle inside a polygon face?"
              options={[
                { id: 'a', label: 'Counter-clockwise (CCW)', detail: 'Keeps the hole interior on the left, NOT the enclosing polygon face!' },
                { id: 'b', label: 'Clockwise (CW)', detail: 'Walking CW around a hole keeps the enclosing solid polygon strictly on your left!' },
                { id: 'c', label: 'Alternating by vertex index', detail: 'Breaks face-cycle continuity.' },
                { id: 'd', label: 'Holes have no half-edges in a DCEL', detail: 'Holes are first-class cycles stored in Face.innerComponents.' },
              ]}
              correctId="b"
              explanation="If you stand on the boundary of a lake (hole) inside an island (face) and walk CLOCKWISE around the shoreline, the land (the face) is always on your left — matching the DCEL convention identically!"
            />
          ),
          notes: (
            <>
              <p>
                That single "face-always-on-the-left" rule eliminates special-case direction flags in GeoJSON, Shapefile, PostGIS, and CGAL alike (and matches the standard right-hand rule for signed polygon area: outer ring positive, holes negative!).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'geom-03-s4-overlay-lab',
      number: '3.2.2',
      title: 'Boolean Map Overlay, SOTA & Interactive Lab',
      depth: 'sota',
      summary:
        'Combine two planar subdivisions with sweep-line DCEL merging to compute Union, Intersection, Difference, and XOR — then test both labs live.',
      terms: ['Map Overlay', 'Boolean Operations', 'Ray Left Query', 'OverlayNG', 'Clipper2'],
      slides: [
        {
          id: 'geom-03-s4-1',
          title: 'How Boolean Map Overlay Combines Two Polygons P & Q',
          subtitle: 'Overlay two subdivisions S₁ and S₂ in O((n + k) log n) time to get Union, Intersection, Difference, and XOR simultaneously!',
          tag: 'Algorithm',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.55rem' }}>
                {[
                  { n: '1. Merge & Sweep', d: 'Combine edges of S₁ and S₂; run Bentley–Ottmann to split all crossing segments and stitch vertex fans.' },
                  { n: '2. Build Cycles', d: 'Every closed half-edge loop forms either an outer ring (CCW, positive area) or a hole (CW, negative area).' },
                  { n: '3. Link Holes', d: 'For each CW hole, shoot a horizontal ray left from its leftmost vertex during sweep to find its enclosing face!' },
                  { n: '4. Label Faces', d: 'Propagate (in_P, in_Q) across shared twin edges in BFS/DFS; keep only faces matching the desired Boolean truth table.' },
                ].map((st) => (
                  <div key={st.n} className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">{st.n}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>{st.d}</div>
                  </div>
                ))}
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Boolean Extraction Truth Table over Overlaid Face Labels (in_P, in_Q)</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                      <th style={{ padding: '0.35rem' }}>Operation</th>
                      <th style={{ padding: '0.35rem' }}>(0,0) Outside</th>
                      <th style={{ padding: '0.35rem' }}>(1,0) P only</th>
                      <th style={{ padding: '0.35rem' }}>(0,1) Q only</th>
                      <th style={{ padding: '0.35rem' }}>(1,1) Overlap</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.35rem', fontWeight: 700 }}>Union (P ∪ Q)</td>
                      <td style={{ padding: '0.35rem' }}>drop</td>
                      <td style={{ padding: '0.35rem', color: 'var(--ok)', fontWeight: 700 }}>keep</td>
                      <td style={{ padding: '0.35rem', color: 'var(--ok)', fontWeight: 700 }}>keep</td>
                      <td style={{ padding: '0.35rem', color: 'var(--ok)', fontWeight: 700 }}>keep</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.35rem', fontWeight: 700 }}>Intersection (P ∩ Q)</td>
                      <td style={{ padding: '0.35rem' }}>drop</td>
                      <td style={{ padding: '0.35rem' }}>drop</td>
                      <td style={{ padding: '0.35rem' }}>drop</td>
                      <td style={{ padding: '0.35rem', color: 'var(--ok)', fontWeight: 700 }}>keep</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.35rem', fontWeight: 700 }}>Difference (P \ Q)</td>
                      <td style={{ padding: '0.35rem' }}>drop</td>
                      <td style={{ padding: '0.35rem', color: 'var(--ok)', fontWeight: 700 }}>keep</td>
                      <td style={{ padding: '0.35rem' }}>drop</td>
                      <td style={{ padding: '0.35rem' }}>drop</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.35rem', fontWeight: 700 }}>XOR (P ⊕ Q)</td>
                      <td style={{ padding: '0.35rem' }}>drop</td>
                      <td style={{ padding: '0.35rem', color: 'var(--ok)', fontWeight: 700 }}>keep</td>
                      <td style={{ padding: '0.35rem', color: 'var(--ok)', fontWeight: 700 }}>keep</td>
                      <td style={{ padding: '0.35rem' }}>drop</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice step 4: once you have computed the single overlaid DCEL of <code>P</code> and <code>Q</code>, switching between <strong>Union</strong>, <strong>Intersection</strong>, <strong>Difference</strong>, and <strong>XOR</strong> costs zero extra geometric intersections — just filter faces by the boolean predicate and erase redundant edges separating two &quot;kept&quot; faces!
              </p>
            </>
          ),
        },
        {
          id: 'geom-03-s4-2',
          title: '2024–2026 SOTA Polygon Overlay & Boolean Engines',
          subtitle: 'Exact rational overlays vs fast integer-grid Vatti/sweep engines in production GIS & Rust.',
          tag: 'SOTA Benchmarks',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Relative Throughput on Dense 2D Polygon Boolean Clipping (Illustrative)"
                defaultScale="linear"
                items={[
                  { label: 'iOverlay (Rust, i64 sweep)', sublabel: 'integer grid + SIMD', value: 100, displayValue: '100× baseline', tone: 'ok' },
                  { label: 'Clipper2 (C++, i64 Vatti)', sublabel: 'fixed-point Vatti', value: 65, displayValue: '~65×', tone: 'teal' },
                  { label: 'GEOS OverlayNG (PostGIS)', sublabel: 'snap-rounding float64', value: 28, displayValue: '~28×', tone: 'accent' },
                  { label: 'CGAL Exact_2 (GMP rational)', sublabel: 'zero-rounding exact', value: 5, displayValue: '~5× (100% exact)', tone: 'purple' },
                ]}
                footnote="Illustrative relative speed tier comparing exact rational overlays vs fixed-point integer clipping engines; exact ratios depend on degeneracy density."
              />
              <Callout kind="production" title="Choosing an Overlay Engine in Production">
                Use <strong>CGAL Exact</strong> for CAD/formal proofs requiring zero rounding error; use <strong>Clipper2</strong> or <strong>iOverlay</strong> (integer-scaled <code>int64</code> arithmetic) for games, 3D-printing slicers, and PCB routing; use <strong>GEOS OverlayNG</strong> when you need OGC/PostGIS compliance with automatic snap-rounding recovery.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>Clipper2</code> and Rust&apos;s <code>iOverlay</code> are so dramatically faster than naive exact rational overlays: by scaling coordinates to <code>int64</code> integers, addition/subtraction are exact single-cycle CPU instructions and cross products fit exactly in <code>__int128</code>!
              </p>
            </>
          ),
        },
        {
          id: 'geom-03-s4-3',
          title: 'Quick Check: Map Overlay Cost & Hole Linking',
          subtitle: 'Verify the exact step that links disconnected islands inside enclosing faces.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="After Bentley–Ottmann splits all crossing edges of polygons P and Q into half-edge cycles, a clockwise hole cycle H floats strictly inside a larger face F without sharing any vertex with F. How does the Map Overlay algorithm identify F as H’s enclosing face in O((n+k) log n) total time?"
              options={[
                { id: 'a', label: 'Run a full O(n²) point-in-polygon check for every hole against every face', detail: 'Too slow when there are thousands of lakes/islands.' },
                { id: 'b', label: 'Query the sweep-line status structure T at H’s leftmost vertex to find the segment immediately to its left', detail: 'That segment’s incidentFace is H’s immediate enclosing face (or outer face f₀ if none exists)!' },
                { id: 'c', label: 'Pick the face with the smallest perimeter', detail: 'A small neighboring face could be disjoint from H.' },
                { id: 'd', label: 'Ignore H because holes are never part of Boolean results', detail: 'Union of two C-shapes easily produces a ring with an interior hole!' },
              ]}
              correctId="b"
              explanation="At the leftmost vertex v of any CW hole cycle H, stepping horizontally left hits an edge e already present in the sweep-line status tree T. Because no closer edge lies between v and e, e’s incident face is guaranteed to enclose H directly (and if no segment lies left of v, H sits directly in the unbounded outer face f₀)."
            />
          ),
          notes: (
            <>
              <p>
                Note one more subtlety: two holes can be nested like Russian dolls (an island inside a lake inside an island)! Linking them via left-ray pointers forms a <em>component forest</em> whose connected components correspond 1-to-1 with faces of the overlaid subdivision.
              </p>
            </>
          ),
        },
        {
          id: 'geom-03-s4-4',
          title: 'Interactive Lab: Sweep Line & DCEL Map Overlay',
          subtitle: 'Drag the sweep line across crossing & degenerate segments, then switch to DCEL Overlay to toggle Booleans and inspect half-edges.',
          tag: 'Interactive Lab',
          visual: <SweepLineDcelOverlayLab />,
          notes: (
            <>
              <p>
                Explore both modes in the lab above:
              </p>
              <ol>
                <li>In <strong>Bentley–Ottmann</strong> mode, drag the sweep-line slider slowly past a crossing — watch the two segments swap positions inside Status Structure <code>T</code>!</li>
                <li>Switch to <strong>DCEL Overlay</strong>, toggle between <code>P ∩ Q</code>, <code>P ∪ Q</code>, and <code>P \ Q</code>, and click individual half-edges (<code>e0</code>–<code>e6</code>) to inspect their <code>twin</code>, <code>next</code>, and <code>incidentFace</code> pointers.</li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
