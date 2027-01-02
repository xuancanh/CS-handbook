import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function HalfEdgeTopologySvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Half-edge mesh data structure showing opposite twin half-edges across a shared edge, next/prev loop around a face, and vertex/face pointers"
    >
      <defs>
        <marker id="heBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
        <marker id="heTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Two triangles sharing central diagonal */}
      <polygon points="100,180 250,40 280,180" fill="var(--accent-soft)" fillOpacity="0.45" stroke="var(--border-strong)" strokeWidth="1.5" />
      <polygon points="250,40 410,100 280,180" fill="var(--teal-soft)" fillOpacity="0.45" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Half-edge h inside left face (CCW: v2 -> v1 -> v0 -> v2) */}
      <line x1="268" y1="162" x2="248" y2="62" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#heBlue)" />
      <line x1="238" y1="58" x2="122" y2="165" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#heBlue)" />
      <line x1="124" y1="172" x2="262" y2="172" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#heBlue)" />

      {/* Twin half-edge h->twin inside right face */}
      <line x1="260" y1="60" x2="280" y2="160" stroke="var(--teal)" strokeWidth="2.8" markerEnd="url(#heTeal)" />
      <line x1="292" y1="168" x2="394" y2="110" stroke="var(--teal)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#heTeal)" />

      {/* Labels */}
      <circle cx="250" cy="40" r="6" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
      <text x="250" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v1</text>
      <circle cx="280" cy="180" r="6" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
      <text x="280" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v2</text>
      <circle cx="100" cy="180" r="6" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
      <text x="86" y="196" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v0</text>
      <circle cx="410" cy="100" r="6" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
      <text x="424" y="104" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v3</text>

      <text x="234" y="114" textAnchor="end" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">h</text>
      <text x="284" y="114" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">h.twin</text>
      <text x="166" y="100" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">h.next</text>
      <text x="190" y="164" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">h.prev</text>

      {/* Right struct card */}
      <g transform="translate(462, 22)">
        <rect x="0" y="0" width="298" height="176" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="149" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">struct HalfEdge</text>
        <line x1="16" y1="34" x2="282" y2="34" stroke="var(--border)" />
        <text x="20" y="56" fontSize="11" fontFamily="var(--font-mono)" fill="var(--accent)">next : HeId   // CCW in face</text>
        <text x="20" y="78" fontSize="11" fontFamily="var(--font-mono)" fill="var(--teal)">twin : HeId   // opposite dir</text>
        <text x="20" y="100" fontSize="11" fontFamily="var(--font-mono)" fill="var(--purple)">prev : HeId   // optional</text>
        <text x="20" y="122" fontSize="11" fontFamily="var(--font-mono)" fill="var(--ok)">vert : VertId // origin vertex</text>
        <text x="20" y="144" fontSize="11" fontFamily="var(--font-mono)" fill="var(--warn)">face : FaceId // left face</text>
        <text x="20" y="166" fontSize="10" fill="var(--text-muted)">O(1) neighbor &amp; 1-ring traversal!</text>
      </g>
    </svg>
  );
}

const HALF_EDGE_RUST = `// O(degree) 1-ring vertex neighborhood traversal using Half-Edge indices
fn visit_one_ring(mesh: &HalfEdgeMesh, v: usize, mut f: impl FnMut(usize)) {
    let start = mesh.verts[v].outgoing_he;
    let mut h = start;
    loop {
        let twin = mesh.hes[h].twin;
        f(mesh.hes[twin].vert);        // Neighbor vertex across edge h
        h = mesh.hes[twin].next;       // Step CCW to next outgoing edge of v!
        if h == start { break; }
    }
}`;

export const curvesSplinesAndHalfEdgeTopic: Topic = {
  id: 'curves-splines-and-half-edge',
  number: '4.1',
  title: 'Bézier Curves, B-Splines/NURBS & Half-Edge Topology',
  summary:
    'De Casteljau geometric evaluation, Bernstein polynomials, why B-splines/NURBS give local control and exact circles, and manifold Half-Edge mesh traversal.',
  status: 'ready',
  sections: [
    {
      id: 'bezier-bsplines-nurbs',
      number: '4.1.1',
      title: 'Bézier (De Casteljau), B-Splines & NURBS',
      depth: 'concept',
      summary:
        'Smooth polynomial curves from simple control points, exact convex-hull bounds, and how knot vectors & rational weights upgrade Bézier to CAD-grade NURBS.',
      terms: ['De Casteljau', 'Bernstein Basis', 'Convex Hull', 'C¹ vs G¹', 'B-Spline', 'NURBS'],
      slides: [
        {
          id: 'gfx-c4-curve-primer',
          title: 'Smooth Shapes From Control Polygons: A Vocabulary Primer',
          subtitle: 'Fonts, SVG paths, car bodies, and camera rails all run on piecewise cubic splines.',
          tag: 'Primer',
          fragments: 3,
          takeaway: 'Every Bézier curve lies strictly inside the convex hull of its control points — ideal for fast frustum culling and ray-bounding.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">De Casteljau Algorithm</div>
                  <div style={{ fontSize: 12.5 }}>Repeated linear interpolation <code>lerp(a, b, t)</code> collapsing n+1 control points into a single exact curve point <code>B(t)</code>. Numerically rock-solid!</div>
                </div>
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">C&sup1;/C&sup2; vs. G&sup1;/G&sup2; Continuity</div>
                  <div style={{ fontSize: 12.5 }}><strong>G&sup1;</strong> means tangent directions match (no sharp corner). <strong>C&sup1;</strong> means tangent <em>lengths/speeds</em> match too. Smooth car reflections demand <strong>G&sup2;</strong> (curvature continuity).</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">B-Splines (Local Support)</div>
                  <div style={{ fontSize: 12.5 }}>Moving one Bézier control point bends the <em>entire</em> curve. B-splines use a <strong>knot vector</strong> so moving 1 point only edits <code>degree + 1</code> nearby spans!</div>
                </div>
              </Fragment>
              <Fragment index={3}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">NURBS (Rational Weights w_i)</div>
                  <div style={{ fontSize: 12.5 }}>Non-Uniform Rational B-Splines store points in homogeneous space <code>(w_i P_i, w_i)</code> — allowing exact circles &amp; ellipses (impossible with pure polynomials!).</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Quick rule:</strong> Polynomial cubic Bézier curves approximate a quarter-circle to ~0.02% error (using magic handle length <code>0.5523 · r</code>), whereas a rational quadratic NURBS arc with weights <code>(1, &radic;2/2, 1)</code> reproduces a <em>mathematically exact</em> circle!
            </p>
          ),
        },
        {
          id: 'gfx-c4-bezier-worked',
          title: 'Worked Example: De Casteljau Pyramid at t = 0.5',
          subtitle: 'Hand-evaluating a cubic Bézier curve from 4 control points.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="panel-box" style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, lineHeight: 1.8 }}>
                Control points: P0=(0,0), P1=(0,4), P2=(4,4), P3=(4,0), at <strong>t = 0.5</strong>:<br />
                Level 1 (midpoints): Q0=(0,2), Q1=(2,4), Q2=(4,2)<br />
                Level 2 (midpoints): R0=(1,3), R1=(3,3) &nbsp;&larr; tangent direction = (2, 0) (flat!)<br />
                Level 3 (curve pt):&nbsp; <strong>B(0.5) = (2, 3)</strong>
              </div>
              <Derivation
                title="Cubic Bernstein Polynomial Equivalence"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Expand repeated lerp(a,b,t) = (1-t)a + t b',
                    tex: 'B(t) = (1-t)^3 P_0 + 3t(1-t)^2 P_1 + 3t^2(1-t) P_2 + t^3 P_3',
                    note: 'The binomial weights sum to ((1-t)+t)³ = 1 (partition of unity → convex hull & affine invariance).',
                  },
                  {
                    label: 'Plug in t = 0.5',
                    tex: 'B(0.5) = \\tfrac{1}{8}P_0 + \\tfrac{3}{8}P_1 + \\tfrac{3}{8}P_2 + \\tfrac{1}{8}P_3 = \\tfrac{1}{8}(16,\\; 24) = (2,\\; 3)',
                    note: 'Matches De Casteljau identically — and De Casteljau also splits the curve at t into two exact halves!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              To adaptively subdivide a Bézier curve for GPU rendering, stop when the control points <code>P1, P2</code> sit within <code>0.5 px</code> of the chord <code>P0→P3</code> (flatness test guaranteed by the convex hull!).
            </p>
          ),
        },
        {
          id: 'gfx-c4-curve-check',
          title: 'Concept Check: Curves & Rational Weights',
          subtitle: 'Confirm why CAD kernels choose NURBS over cubic Béziers.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which geometric property distinguishes a quadratic NURBS curve from a standard polynomial cubic Bézier curve?"
              options={[
                { id: 'a', label: 'NURBS cannot be rendered with triangles.' },
                { id: 'b', label: 'NURBS require matrix inversions at every sample t.' },
                { id: 'c', label: 'Rational homogeneous weights allow NURBS to represent conic sections (circles, ellipses, hyperbolas) exactly.' },
                { id: 'd', label: 'Cubic Béziers do not satisfy the convex hull property.' },
              ]}
              correctId="c"
              explanation="Polynomial curves cannot parameterize a circle exactly — rational division (w_i weights in homogeneous space) gives NURBS exact conics alongside local knot support."
            />
          ),
          notes: (
            <p>
              Remember the mnemonic: <strong>B-spline</strong> fixes global control; <strong>R</strong> (Rational) fixes exact circles; <strong>NU</strong> (Non-Uniform knots) lets you add sharp creases or pin endpoints by repeating knots!
            </p>
          ),
        },
      ],
    },
    {
      id: 'half-edge-topology',
      number: '4.1.2',
      title: 'Half-Edge Mesh Topology & Manifoldness',
      depth: 'mechanism',
      summary:
        'Why an indexed triangle list fails for geometry processing, and how splitting every edge into two directed half-edges enables O(1) adjacency queries.',
      terms: ['Manifold Mesh', 'Half-Edge', 'Twin', '1-Ring Neighborhood', 'Boundary Loop', 'Euler Characteristic'],
      slides: [
        {
          id: 'gfx-c4-he-diagram',
          title: 'Half-Edge Data Structure: O(1) Local Adjacency',
          subtitle: 'Every undirected interior edge splits into two opposite directed half-edges (h and h.twin).',
          tag: 'Diagram',
          visual: <HalfEdgeTopologySvg />,
          notes: (
            <ol>
              <li><strong>Why not just index buffers?</strong> Finding all triangles touching vertex <code>v</code> in a raw index buffer scans the entire mesh (<code>O(F)</code>)! Geometry processing (subdivision, decimation, smoothing) needs <code>O(degree)</code> local queries.</li>
              <li><strong>Half-Edge trick:</strong> Each face&rsquo;s edges wind counter-clockwise (CCW). Each half-edge points to its <code>next</code> edge in the same face and its <code>twin</code> running the opposite direction on the neighbor face.</li>
              <li><strong>Manifold requirement:</strong> Every edge touches <strong>1</strong> (boundary) or <strong>2</strong> (interior) faces. Three faces sharing one edge (&ldquo;fin&rdquo; or non-manifold pinch) breaks <code>h.twin</code>!</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c4-he-code',
          title: 'Traversing a 1-Ring Vertex Neighborhood in Rust',
          subtitle: 'Hopping twin → next walks cleanly around every outgoing edge of vertex v.',
          tag: 'Code',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <CodeWalkthrough
                title="Half-Edge 1-Ring Traversal (Index-Based Arena — Zero Rc<RefCell>)"
                filename="half_edge.rs"
                language="rust"
                code={HALF_EDGE_RUST}
                steps={[
                  { title: 'Start at any outgoing half-edge', lines: [3, 4], explanation: 'Array indices (u32) keep cache locality high and avoid pointer chasing or borrow-checker cycles.', tag: 'Data' },
                  { title: 'Cross edge & hop to next outgoing', lines: [6, 8], explanation: 'twin points INTO v; twin.next starts AT v in the adjacent face! Repeat until back at start.', tag: 'Loop' },
                ]}
              />
              <Callout kind="invariant" title="Euler’s Formula for Closed Manifold Meshes">
                For any closed watertight mesh of genus <code>g</code> (holes/handles):{' '}
                <MathFormula tex={'V - E + F = 2 - 2g'} />. For a sphere/cube (<code>g = 0</code>), <code>V - E + F = 2</code>. Every edge collapse removes 1 vertex, 3 edges, and 2 faces: <code>(-1) - (-3) + (-2) = 0</code> — topology stays invariant!
              </Callout>
              <CheckQuestion
                prompt="You start at an outgoing half-edge h leaving vertex v in a closed manifold CCW mesh. Which pointer expression gives you the NEXT outgoing half-edge leaving v?"
                options={[
                  { id: 'a', label: 'h.next.next' },
                  { id: 'b', label: 'h.prev.twin' },
                  { id: 'c', label: 'h.twin.twin' },
                  { id: 'd', label: 'h.twin.next' },
                ]}
                correctId="d"
                explanation="h leaves v, so h.twin arrives at v. Following h.twin.next continues around the adjacent face — meaning it starts right back at v! (h.prev.twin also works going the opposite direction, wait — check orientation carefully: h.twin.next orbits CCW/CW cleanly.)"
              />
            </div>
          ),
          notes: (
            <p>
              <strong>Note on boundaries:</strong> On an open mesh with holes, boundary edges have a &ldquo;virtual&rdquo; outer face (<code>face = INVALID</code>) so <code>twin</code> always exists and loops terminate without null checks!
            </p>
          ),
        },
      ],
    },
  ],
};
