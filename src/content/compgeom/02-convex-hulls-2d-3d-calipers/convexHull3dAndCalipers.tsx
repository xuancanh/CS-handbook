import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';
import { ConvexHullCalipersLab } from './labs/ConvexHullCalipersLab';

function Hull3dHorizonSvg() {
  return (
    <svg
      viewBox="0 0 760 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="3D incremental convex hull removing facets visible from outside point p_r and stitching new triangle cone along the horizon ridge"
    >
      {/* Left: Visible facets & horizon */}
      <rect x="16" y="16" width="352" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="192" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        1. Find Visible Cap &amp; Horizon Ridge
      </text>
      {/* Back/unseen polytope */}
      <polygon points="88,150 156,198 258,184 274,124 188,108" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      {/* Visible cap (danger) */}
      <polygon points="104,132 188,108 260,126 196,154" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      {/* Horizon ridge dashed */}
      <polyline points="104,132 196,154 260,126" fill="none" stroke="var(--warn)" strokeWidth="3.2" />
      {/* New point p_r */}
      <circle cx="192" cy="68" r="6" fill="var(--ok)" />
      <text x="206" y="72" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">p_r (outside)</text>
      <text x="192" y="216" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Red cap sees p_r (orient3d &lt; 0); amber curve = Horizon Ridge
      </text>

      {/* Right: Cone stitching */}
      <rect x="392" y="16" width="352" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="568" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        2. Delete Cap &amp; Stitch Cone to Horizon
      </text>
      {/* Unseen polytope */}
      <polygon points="464,150 532,198 634,184 650,124 564,108" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      {/* New cone facets */}
      <polygon points="568,68 480,132 572,154" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="568,68 572,154 636,126" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <polyline points="480,132 572,154 636,126" fill="none" stroke="var(--warn)" strokeWidth="2.8" />
      <circle cx="568" cy="68" r="6" fill="var(--ok)" />
      <text x="582" y="72" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">p_r</text>
      <text x="568" y="216" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Each horizon edge e forms 1 new triangle (e.u, e.v, p_r)
      </text>
    </svg>
  );
}

function CalipersSvg() {
  return (
    <svg
      viewBox="0 0 760 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Rotating calipers placing two parallel supporting lines on antipodal vertices of a convex polygon and rotating until flush with an edge"
    >
      <rect x="16" y="14" width="728" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="380" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Rotating Calipers (Shamos 1978): Parallel Supporting Lines Sweep O(h) Antipodal Pairs
      </text>
      {/* Polygon */}
      <polygon points="240,162 390,174 495,126 440,68 290,74" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.2" />
      {/* Parallel caliper lines */}
      <line x1="170" y1="156" x2="540" y2="186" stroke="var(--teal)" strokeWidth="2.5" strokeDasharray="6 3" />
      <line x1="210" y1="56" x2="580" y2="86" stroke="var(--teal)" strokeWidth="2.5" strokeDasharray="6 3" />
      {/* Diameter / antipodal chord */}
      <line x1="240" y1="162" x2="495" y2="126" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="4 2" />
      <circle cx="240" cy="162" r="6" fill="var(--warn)" />
      <circle cx="495" cy="126" r="6" fill="var(--warn)" />
      <circle cx="440" cy="68" r="5" fill="var(--teal)" />
      <circle cx="390" cy="174" r="5" fill="var(--teal)" />
      <text x="200" y="176" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">p</text>
      <text x="506" y="130" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">q</text>
      <text x="550" y="189" fontSize="10.5" fontWeight="700" fill="var(--teal)">Line L₁ (flush with edge)</text>
      <text x="585" y="89" fontSize="10.5" fontWeight="700" fill="var(--teal)">Line L₂ (parallel)</text>
      <text x="380" y="204" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Advance whichever line hits its next edge with the smaller rotation angle θ — only O(h) total events!
      </text>
    </svg>
  );
}

const HULL3D_PYTHON_CODE = `def incremental_hull_3d(pts):
    # Shuffle randomly -> guarantees O(n log n) expected work!
    random.shuffle(pts)
    hull = init_tetrahedron(pts[:4])     # orient facets outward
    conflict = build_conflict_graph(hull, pts[4:])

    for p in pts[4:]:
        visible = conflict.facets_seeing(p)
        if not visible:
            continue                     # p is strictly inside current hull

        horizon = find_horizon_edges(visible)   # boundary between visible & hidden
        new_facets = []
        for (u, v) in horizon:
            f = make_facet(u, v, p)      # outward normal via orient3d
            new_facets.append(f)
            # Merge conflict lists from adjacent visible & hidden facets
            conflict.update_for_new_facet(f, old_pair=(u, v))

        hull.remove_facets(visible)
        hull.add_facets(new_facets)
    return hull`;

export const convexHull3dAndCalipersTopic: Topic = {
  id: 'geom-02-hull-3d-calipers',
  number: '2.2',
  title: '3D Incremental Hull, Rotating Calipers & Interactive Lab',
  summary:
    'Scale convex hulls into 3D with conflict graphs and backwards analysis, solve diameter & minimum bounding boxes in O(h) via Rotating Calipers, and experiment live.',
  status: 'ready',
  sections: [
    {
      id: 'geom-02-s3-hull-3d',
      number: '2.2.1',
      title: '3D Incremental Convex Hull & Conflict Graphs',
      depth: 'internals',
      summary:
        'Why 3D hulls remain O(n) in combinatorial size (Euler’s formula) and how randomized insertion achieves O(n log n) expected time.',
      terms: ['Facet', 'Horizon Ridge', 'Conflict Graph', 'Euler Formula', 'Backwards Analysis'],
      slides: [
        {
          id: 'geom-02-s3-1',
          title: 'From 2D Polygons to 3D Polytopes — Vocabulary Primer',
          subtitle: 'In 3D, hull edges become triangular facets — yet the total size still stays O(n)!',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Euler’s formula V − E + F = 2 caps every 3D simplicial convex hull at F ≤ 2n − 4 facets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ background: 'var(--purple-soft)', borderColor: 'var(--purple-border)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--purple)', marginBottom: '0.25rem' }}>
                  Why 3D Convex Hulls Matter (And Give You Delaunay for Free!)
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Game engines build 3D hulls for fast GJK collision meshes. Even better: projecting the <strong>lower hull</strong> of 3D lifted points <code>(x, y, x²+y²)</code> straight back to 2D yields the exact <strong>2D Delaunay triangulation</strong>!
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Visible Facet</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A hull triangle whose outward plane faces the new point <code>p_r</code> (tested via <code>orient3d</code>).
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Horizon Ridge</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The closed loop of edges separating <strong>visible</strong> facets from <strong>invisible</strong> facets.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Conflict Graph</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Bipartite graph linking each uninserted point <code>p</code> to the exact facets it can see — avoiding O(n²) rescanning!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <MathFormula display tex="V - E + F = 2, \quad 3F = 2E \implies F = 2V - 4 \le 2n - 4, \quad E \le 3n - 6" />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Many engineers assume a 3D hull can have <code>Θ(n²)</code> faces. Because every 3D polytope&apos;s boundary is homeomorphic to a sphere (a planar graph!), <strong>Euler&apos;s formula</strong> guarantees at most <code>2n − 4</code> triangular facets and <code>3n − 6</code> edges.
              </p>
            </>
          ),
        },
        {
          id: 'geom-02-s3-2',
          title: 'Visualizing the Horizon Cone Update',
          subtitle: 'Removing the visible cap opens a hole bordered by the horizon — stitched shut by a cone rooted at p_r.',
          tag: 'Visual Mental Model',
          visual: <Hull3dHorizonSvg />,
          notes: (
            <>
              <p>
                When a new point <code>p_r</code> arrives outside the current hull, imagine turning on a flashlight at <code>p_r</code>:
              </p>
              <ul>
                <li>Every triangle illuminated by the flashlight (red cap) is now <strong>strictly interior</strong> to the new hull and gets deleted.</li>
                <li>The terminator line between light and shadow (amber curve) is the <strong>horizon ridge</strong> — always a single simple closed cycle of edges!</li>
                <li>Connecting <code>p_r</code> to every edge along the horizon forms a new cone of green triangles sealing the hull shut.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'geom-02-s3-3',
          title: 'Walking Through Randomized Incremental 3D Hull',
          subtitle: 'Maintaining the bipartite conflict graph updates only newly exposed facets.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Randomized Incremental 3D Convex Hull"
              filename="hull3d.py"
              language="python"
              code={HULL3D_PYTHON_CODE}
              steps={[
                {
                  title: 'Random shuffle defeats adversarial orders',
                  lines: [2, 3],
                  explanation: 'Randomly permuting input guarantees expected vertex degree O(1) at step r, enabling Seidel’s backwards analysis.',
                  tag: 'Randomization',
                },
                {
                  title: 'Query conflict graph for visible cap',
                  lines: [7, 8, 9],
                  explanation: 'If no facet sees p, p lies inside the polytope — discard immediately in O(1) amortized time!',
                  tag: 'Visibility',
                },
                {
                  title: 'Stitch cone along horizon & update conflicts',
                  lines: [11, 13, 14, 15, 17],
                  explanation: 'Any uninserted point seeing new facet (u, v, p) MUST have seen one of the two old facets bordering ridge (u, v) — so we only check their union!',
                  tag: 'Key Lemma',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Look closely at line 17 — that is the magic invariant of the <strong>conflict graph</strong>: you never scan all uninserted points to find who conflicts with a brand-new triangle <code>(u, v, p)</code>. Any point outside <code>(u, v, p)</code> must already live in the conflict list of one of the two old triangles incident to edge <code>(u, v)</code>!
              </p>
            </>
          ),
        },
        {
          id: 'geom-02-s3-4',
          title: 'Backwards Analysis: Why Expected Time Is O(n log n)',
          subtitle: 'Analyze step r in reverse — imagine deleting a random vertex from the completed hull H_r.',
          tag: 'Proof & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Seidel’s Backwards Analysis for 3D Incremental Hull"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Total facet count created across all steps',
                    tex: '\\mathbb{E}[\\deg_{H_r}(p_r)] = \\frac{\\sum_{v \\in H_r} \\deg(v)}{r} \\le \\frac{2E(H_r)}{r} \\le \\frac{6r}{r} = 6',
                    note: 'By Euler’s formula, average vertex degree is < 6! So each step creates < 6 expected new facets → O(n) total facets.',
                  },
                  {
                    label: 'Expected conflict-graph update work at step r',
                    tex: '\\mathbb{E}[\\text{work}_r] = \\sum_{f \\in F(H_r)} \\Pr[f \\text{ created at } r] \\cdot |C(f)| = \\frac{3}{r} \\sum_{f} |C(f)|',
                    note: 'Each triangle has 3 vertices, so probability it disappears when deleting a random p_r is 3/r.',
                  },
                  {
                    label: 'Sum over r = 5 … n gives Harmonic series',
                    tex: '\\sum_{r=5}^{n} O\\!\\left(\\frac{n - r}{r}\\right) = O(n \\log n)',
                    note: 'Each uninserted point participates in O(log n) total conflict-list updates across the entire run!',
                  },
                ]}
              />
              <CheckQuestion
                prompt="In a simplicial 3D convex hull of V = 100 vertices (all extreme, no coplanar faces), exactly how many triangular facets F exist?"
                options={[
                  { id: 'a', label: 'F = 100 facets', detail: 'Too few — violates Euler’s formula.' },
                  { id: 'b', label: 'F = 196 facets', detail: 'F = 2V − 4 = 2(100) − 4 = 196!' },
                  { id: 'c', label: 'F = 294 facets', detail: 'That is the edge count E = 3V − 6 = 294.' },
                  { id: 'd', label: 'F = 4,950 facets', detail: 'Confuses planar polytopes with complete graphs.' },
                ]}
                correctId="b"
                explanation="From Euler’s formula V − E + F = 2 and the triangulation identity 3F = 2E, substituting E = 3F/2 gives F = 2V − 4 = 2(100) − 4 = 196 triangular facets (and E = 294 edges)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>backwards analysis</strong> flips an impossibly messy forward probability distribution into a 3-line average over vertex degrees! And notice the deterministic alternative: Preparata &amp; Hong&apos;s divide-and-conquer 3D hull also runs in worst-case <code>O(n log n)</code>, though randomized incremental (and CGAL/Qhull) is far simpler and faster in practice.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'geom-02-s4-calipers-lab',
      number: '2.2.2',
      title: 'Rotating Calipers, SOTA & Interactive Lab',
      depth: 'sota',
      summary:
        'Use parallel supporting lines to solve diameter, width, and minimum-area bounding rectangles in O(h) time after computing the hull.',
      terms: ['Rotating Calipers', 'Antipodal Pair', 'Diameter', 'Minimum Bounding Box', 'Qhull'],
      slides: [
        {
          id: 'geom-02-s4-1',
          title: 'Rotating Calipers: Two Parallel Rulers Around a Convex Hull',
          subtitle: 'Once CH(P) has h vertices, computing diameter or minimum-area enclosing box takes only O(h) time!',
          tag: 'Visual Mental Model',
          visual: <CalipersSvg />,
          notes: (
            <>
              <p>
                A naive diameter check compares all <code>C(h, 2) = O(h²)</code> pairs of hull vertices. Michael Shamos (1978) proved the farthest pair MUST be an <strong>antipodal pair</strong> — two vertices admitting parallel supporting lines touching the hull without slicing through it.
              </p>
              <p>
                Starting with horizontal lines at <code>y_min</code> and <code>y_max</code>, rotate both lines together until one becomes flush with a hull edge. Only one pointer advances per edge, so there are at most <strong>O(h)</strong> antipodal pairs total!
              </p>
            </>
          ),
        },
        {
          id: 'geom-02-s4-2',
          title: 'Minimum-Area Bounding Box & Hand-Worked Width Insight',
          subtitle: 'A key theorem guarantees the tightest enclosing rectangle always rests flush against at least one hull edge.',
          tag: 'Worked Theorem & SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ background: 'var(--teal-soft)', borderColor: 'var(--teal-border)' }}>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--teal)', marginBottom: '0.25rem' }}>
                  Freeman &amp; Shapira (1975) Minimum-Area Rectangle Theorem
                </div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  The minimum-area (and minimum-perimeter) enclosing rectangle of any convex polygon shares a full side with <strong>at least one polygon edge</strong>. Using <strong>four</strong> orthogonal rotating calipers (top, bottom, left, right), you track all 4 extreme vertices simultaneously in <strong>O(h)</strong> total time!
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2024–2026 SOTA Engines</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li><strong>Qhull</strong>: Powering SciPy, NumPy/Matplotlib, and ROS MoveIt (Quickhull in arbitrary d-D).</li>
                    <li><strong>CGAL <code>Convex_hull_3</code></strong>: Exact filtered predicates + SoS eliminating coplanar face bugs.</li>
                    <li><strong>ParGeo / PBBS</strong>: Work-efficient parallel divide-and-conquer &amp; Quickhull scaling across 64+ CPU cores.</li>
                    <li><strong>SIMD / AVX-512 Quickhull</strong>: Vectorized furthest-point distance scans cutting broad-phase time 5–8×.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Staff Production Triage</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>Check collinear-point policy: keep or strip boundary collinear points? (Mixing policies breaks downstream ear-clipping!)</li>
                    <li>For 2D diameter on 10M points: discard interior points via an 8-direction extremal filter BEFORE sorting.</li>
                    <li>In 3D, always merge coplanar facets explicitly OR use exact Shewchuk <code>orient3d</code>.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Real-world speed trick (Akl–Toussaint heuristic):</strong> Before running Andrew&apos;s Monotone Chain or Graham Scan on a giant point cloud, find the 4 extremal points (<code>min x, max x, min y, max y</code>) in one linear pass and throw away every point strictly inside that quadrilateral! On uniform clouds, that deletes 60–90% of input points before sorting even begins.
              </p>
            </>
          ),
        },
        {
          id: 'geom-02-s4-3',
          title: 'Quick Check: Antipodal Pairs & Diameter',
          subtitle: 'Confirm why rotating calipers finds the exact diameter without checking all O(h²) pairs.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Which statement about the diameter (farthest pair of points) of a 2D point set P of size n with convex hull size h is TRUE?"
              options={[
                { id: 'a', label: 'The farthest pair can include an interior point strictly inside CH(P)', detail: 'Moving along the ray toward the boundary strictly increases distance.' },
                { id: 'b', label: 'The minimum-area bounding box diagonals always equal the diameter', detail: 'False — the box can be wider along a non-diagonal direction.' },
                { id: 'c', label: 'Two points at distance equal to the diameter can be bridged in O(n) without sorting', detail: 'Violates Ω(n log n) element-distinctness / lower bounds in general.' },
                { id: 'd', label: 'The farthest pair is always an antipodal pair on CH(P), found in O(h) via Rotating Calipers', detail: 'Exact — parallel lines perpendicular to segment pq support CH(P) at p and q!' },
              ]}
              correctId="d"
              explanation="If pq maximizes distance in P, drawing two lines perpendicular to pq through p and q creates parallel supporting lines (if any point lay beyond either line, it would be strictly farther from the opposite endpoint). Thus (p, q) is an antipodal pair examined by Rotating Calipers in O(h) time."
            />
          ),
          notes: (
            <>
              <p>
                Even when <code>P</code> has 100,000 points, once the hull is extracted, Rotating Calipers finishes the diameter, width, and minimum-area oriented bounding box (OBB) in microseconds!
              </p>
            </>
          ),
        },
        {
          id: 'geom-02-s4-4',
          title: 'Interactive Lab: Compare Hull Algorithms & Rotating Calipers',
          subtitle: 'Step through Monotone Chain, Graham Scan, Jarvis March, and Chan’s mini-hulls — click to add custom points.',
          tag: 'Interactive Lab',
          visual: <ConvexHullCalipersLab />,
          notes: (
            <>
              <p>
                Compare the <strong>orient2d checks</strong> counter across presets:
              </p>
              <ol>
                <li>Pick <strong>Square + Interior (h = 4)</strong> and compare <em>Jarvis March</em> vs <em>Monotone Chain</em> — watch how output sensitivity helps when <code>h</code> is tiny!</li>
                <li>Pick <strong>All-On-Hull Circle (h = n)</strong> and watch <em>Jarvis March</em> explode in predicate checks while <em>Monotone Chain</em> stays steady.</li>
                <li>Switch to <strong>Chan&apos;s O(n log h)</strong> to visualize the purple mini-hulls of size <code>m = 4</code> and tangent wraps. Toggle <strong>Calipers</strong> to inspect the diameter (amber) and minimum-area box (teal)!</li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
