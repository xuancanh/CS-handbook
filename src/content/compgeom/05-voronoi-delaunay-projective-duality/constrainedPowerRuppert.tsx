import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function PowerAlphaSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of weighted Power Diagram shifting bisectors and Alpha Shape removing large empty triangles"
    >
      {/* Left: Power Diagram */}
      <rect x="14" y="12" width="356" height="200" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="192" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Power Diagram (Laguerre Voronoi)
      </text>
      {/* Big weighted disk */}
      <circle cx="132" cy="118" r="44" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="132" cy="118" r="3" fill="var(--accent)" />
      <text x="132" y="108" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">w1 = 44²</text>
      {/* Small weighted disk */}
      <circle cx="242" cy="118" r="18" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <circle cx="242" cy="118" r="3" fill="var(--purple)" />
      <text x="242" y="92" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">w2 = 18²</text>
      {/* Ordinary midpoint bisector (dashed) */}
      <line x1="187" y1="50" x2="187" y2="186" stroke="var(--text-faint)" strokeWidth="1.2" strokeDasharray="4 4" />
      <text x="183" y="64" textAnchor="end" fontSize="9.5" fill="var(--text-faint)">Voronoi</text>
      {/* Shifted power bisector (radical axis) */}
      <line x1="208" y1="50" x2="208" y2="186" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="214" y="64" fontSize="9.5" fontWeight="700" fill="var(--ok)">Radical axis</text>
      <text x="192" y="200" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Larger weight pushes straight linear boundary toward smaller site
      </text>

      {/* Right: Alpha Shape */}
      <rect x="390" y="12" width="356" height="200" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="568" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Alpha Shape (α-ball carving of DT)
      </text>
      {/* Concave C-shape points */}
      <polygon
        points="472,62 630,62 630,92 518,92 518,144 630,144 630,174 472,174"
        fill="var(--ok-soft)"
        fillOpacity="0.45"
        stroke="var(--ok)"
        strokeWidth="2.2"
      />
      {/* Removed DT bridge inside concavity */}
      <line x1="630" y1="92" x2="630" y2="144" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 4" />
      {/* Alpha probe disk carving it out */}
      <circle cx="614" cy="118" r="24" fill="var(--danger-soft)" fillOpacity="0.35" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="650" y="122" fontSize="10" fontWeight="700" fill="var(--danger)">r = α</text>
      <text x="568" y="200" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Triangles with circumradius R &gt; α are erased, revealing concavities!
      </text>
    </svg>
  );
}

export const constrainedPowerRuppertTopic: Topic = {
  id: 'constrained-power-ruppert',
  number: '5.4',
  title: 'Constrained Delaunay, Power Diagrams, Alpha Shapes & Ruppert Refinement',
  summary:
    'Preserving CAD boundaries in Triangle (CDT), weighted Laguerre cells, concave surface reconstruction, guaranteed-angle refinement, and 2024–2026 SOTA meshing.',
  status: 'ready',
  sections: [
    {
      id: 'cdt-power-alpha',
      number: '5.4.1',
      title: 'CDT, Power Diagrams & Alpha Shapes',
      depth: 'mechanism',
      summary: 'Three industrial generalizations that extend ordinary Delaunay from point clouds to CAD boundaries, molecules, and concave surfaces.',
      terms: ['CDT', 'Constrained Delaunay', 'PSLG', 'Power diagram', 'Radical axis', 'Alpha shape'],
      slides: [
        {
          id: 'cdt-primer',
          title: 'When Ordinary Delaunay Cuts Through a Wall: Constrained Delaunay',
          subtitle: 'CAD models and maps demand that input segments appear intact in the mesh',
          tag: 'Industrial Meshing',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Constrained Delaunay Triangulation (CDT)</div>
                <p style={{ margin: '4px 0 0', fontSize: 13 }}>
                  Given a <strong>Planar Straight-Line Graph (PSLG)</strong> of vertices + mandatory constraint segments (building footprints, roads, airplane wings), a CDT forces every segment to exist as a mesh edge while keeping triangles <em>as Delaunay as visibility allows</em>.
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Modified Empty-Circle Rule (Visibility Criterion)</div>
                  <p style={{ margin: 0, fontSize: 13 }}>
                    A triangle <MathFormula tex="(a,b,c)" /> is valid in a CDT if its circumcircle contains no other site <MathFormula tex="d" /> that is <strong>visible</strong> from the interior of <MathFormula tex="(a,b,c)" /> (i.e., line of sight is not blocked by a mandatory constraint edge).
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Shewchuk's Triangle Library">
                  Jonathan Shewchuk&apos;s C library <strong>Triangle</strong> popularized exact adaptive-precision `orient2d`/`incircle` predicates combined with fast CDT construction — still embedded across GIS, robotics navmeshes, and finite-element preprocessors decades later.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Ordinary Delaunay ignores edges — it only sees points. So if you feed it a map of a river or a concave building wall, Delaunay happily slices right across it!
              </p>
              <p>
                Notice the key distinction: <strong>CDT</strong> adds <em>zero</em> extra vertices (Steiner points) to keep mandatory edges intact, relaxing empty-circle only across walls. If you want both mandatory edges AND good triangle angles, you run <strong>Ruppert refinement</strong> on top!
              </p>
            </div>
          ),
          takeaway: 'CDT forces mandatory boundary edges into the triangulation using visibility-restricted empty circles.',
        },
        {
          id: 'power-alpha-visual',
          title: 'Power Diagrams & Alpha Shapes Side-by-Side',
          subtitle: 'Add per-site weights to model unequal radii, or filter Delaunay simplices by circumradius α',
          tag: 'Generalizations',
          visual: <PowerAlphaSvg />,
          notes: (
            <div>
              <p>
                <strong>Power Diagrams (Laguerre Voronoi):</strong> Replace Euclidean distance <MathFormula tex="\|x - s_i\|^2" /> with <em>power distance</em> <MathFormula tex="\pi_i(x) = \|x - s_i\|^2 - w_i" />, where <MathFormula tex="w_i = r_i^2" /> is site weight. Boundaries stay <strong>perfectly straight lines</strong> (radical axes) — critical in molecular biology (protein solvent surfaces), blue-noise stippling, and optimal transport!
              </p>
              <p>
                <strong>Alpha Shapes:</strong> Roll a disk of radius <MathFormula tex="\alpha" /> around a point cloud. Every triangle from the Delaunay triangulation whose circumradius exceeds <MathFormula tex="\alpha" /> gets carved away. Tuning <MathFormula tex="\alpha" /> smoothly morphs the shape from isolated points (<MathFormula tex="\alpha \to 0" />) through the exact concave boundary to the convex hull (<MathFormula tex="\alpha \to \infty" />).
              </p>
            </div>
          ),
          takeaway: 'Power diagrams replace Euclidean distance with ||x-s||² - w (still linear walls!); alpha shapes carve out DT simplices with R > α.',
        },
      ],
    },
    {
      id: 'ruppert-and-sota',
      number: '5.4.2',
      title: 'Ruppert Refinement, SOTA Meshing & Production Triage',
      depth: 'sota',
      summary: 'Guaranteeing min angle >= 20.7 degrees via Steiner point insertion, 2024–2026 tetrahedral meshing (fTetWild / GPU DT), and failure debugging.',
      terms: ['Ruppert algorithm', 'Encroached subsegment', 'Steiner point', 'Circumradius-to-shortest-edge ratio', 'fTetWild'],
      slides: [
        {
          id: 'ruppert-rules',
          title: 'Ruppert Delaunay Refinement: Guaranteed Quality Meshes',
          subtitle: 'Two simple rules turn any valid PSLG into a mesh where every angle meets a hard lower bound',
          tag: 'Algorithm',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Rule 1 — Split Encroached Subsegments</div>
                  <p style={{ margin: '4px 0 0', fontSize: 13 }}>
                    A constraint segment <MathFormula tex="s" /> is <em>encroached</em> if any other vertex lies inside its diametral circle (circle with <MathFormula tex="s" /> as diameter). <strong>Fix:</strong> split <MathFormula tex="s" /> at its midpoint!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Rule 2 — Split Skinny Triangles</div>
                  <p style={{ margin: '4px 0 0', fontSize: 13 }}>
                    A triangle is <em>skinny</em> if its circumradius-to-shortest-edge ratio satisfies <MathFormula tex="B = R / \ell_{\min} > \sqrt{2}" /> (equivalently <MathFormula tex="\theta_{\min} < 20.7^\circ" />). <strong>Fix:</strong> insert its circumcenter (unless it encroaches a segment!).
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Why Does It Guarantee Termination?</div>
                  <MathFormula display tex="\sin(\theta_{\min}) = \frac{1}{2B}, \qquad B = \frac{R}{\ell_{\min}} \ge \sqrt{2} \;\Longrightarrow\; \theta_{\min} \ge \arcsin\!\left(\frac{1}{2\sqrt{2}}\right) \approx 20.7^\circ" />
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    Here <MathFormula tex="R" /> is circumradius and <MathFormula tex="\ell_{\min}" /> is the shortest edge of the triangle. Every new Steiner point is at least a constant factor times the local feature size away from existing vertices, preventing infinite refinement spirals!
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Sharp Input Corner Hazard">
                  If two input constraint segments meet at an acute angle smaller than <MathFormula tex="60^\circ" />, standard Ruppert refinement can loop endlessly ping-ponging midpoint splits near the corner. Production meshers (<strong>Triangle</strong>, <strong>CGAL</strong>) use concentric circular shell splitting around acute tips.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the priority order: <strong>Rule 1 always beats Rule 2</strong>. If a skinny triangle&apos;s circumcenter would fall inside some boundary segment&apos;s diametral circle, you do <em>not</em> insert the circumcenter — you split that boundary segment instead!
              </p>
              <p>
                In practice, Triangle easily pushes the minimum angle up to <MathFormula tex="28^\circ" />–<MathFormula tex="32^\circ" /> on typical inputs, though the worst-case theoretical termination guarantee is <MathFormula tex="20.7^\circ" />.
              </p>
            </div>
          ),
          takeaway: 'Splitting encroached segments before skinny circumcenters guarantees min angle >= 20.7 deg and size-optimal meshes.',
        },
        {
          id: 'meshing-sota-chart',
          title: '2024–2026 SOTA: Throughput & Robustness Across Mesh Engines',
          subtitle: 'Modern GPU Delaunay builders and envelope-tolerant 3D tetrahedral meshers dominate graphics and CAE',
          tag: 'SOTA Landscape',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MetricChart
                title="Typical Relative 2D/3D Delaunay Construction Speed (higher = faster, n = 1M sites)"
                defaultScale="log"
                items={[
                  { label: 'gDel2D / gDel3D (GPU Flip-Flop)', sublabel: 'Parallel insertion + star-splaying repair', value: 180, displayValue: '~18M pts/s', tone: 'purple' },
                  { label: 'Triangle (Exact C, 2D)', sublabel: 'Shewchuk adaptive predicates + D&C', value: 45, displayValue: '~4.5M pts/s', tone: 'ok' },
                  { label: 'CGAL Delaunay_2 (Exact)', sublabel: 'Filtered kernels + spatial sort', value: 38, displayValue: '~3.8M pts/s', tone: 'accent' },
                  { label: 'scipy.spatial.Delaunay (Qhull)', sublabel: '3D convex hull lifting in double', value: 12, displayValue: '~1.2M pts/s', tone: 'warn' },
                ]}
                footnote="Illustrative relative throughput magnitudes for uniformly random points on modern desktop CPU/GPU hardware; real workloads vary with spatial skew and predicates."
              />
              <Callout kind="research" title="2024–2026 Research Highlights">
                <strong>fTetWild</strong> (SIGGRAPH / ACM TOG) solved dirty real-world CAD meshes by wrapping input triangle soups inside an <MathFormula tex="\varepsilon" />-envelope and running exact rational BSP + Delaunay optimization without requiring watertight input. On GPUs, <strong>parallel power-diagram &amp; restricted Voronoi</strong> solvers drive differentiable physics and neural surface reconstruction (Gaussian splatting / NeuS meshing).
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                When choosing a library in production:
              </p>
              <ul>
                <li><strong>2D exact triangulation + PSLG refinement:</strong> Shewchuk&apos;s <code>Triangle</code> or <code>CGAL</code> / Rust <code>spade</code> (exact adaptive predicates, incremental CDT).</li>
                <li><strong>3D dirty CAD / self-intersecting meshes:</strong> <code>fTetWild</code> (handles non-watertight triangle soups reliably).</li>
                <li><strong>Massive 2D/3D point clouds on GPU:</strong> <code>gDel2D/3D</code> or spatial-hashed parallel builders.</li>
              </ul>
            </div>
          ),
          takeaway: 'Match the engine to the geometry: Triangle/CGAL/spade for exact 2D CDT, fTetWild for dirty 3D CAD, GPU builders for 10M+ clouds.',
        },
        {
          id: 'cdt-check',
          title: 'Concept Check: Refinement & Weighted Voronoi',
          subtitle: 'Verify the exact distinction between CDT, Power Diagrams, and Ruppert refinement',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="In Ruppert's Delaunay refinement algorithm, a skinny triangle's circumcenter happens to fall strictly inside the diametral circle of a boundary constraint segment s. What should the algorithm do next?"
              options={[
                { id: 'a', label: 'Insert the circumcenter anyway and delete segment s' },
                { id: 'b', label: 'Ignore the skinny triangle permanently' },
                { id: 'c', label: 'Do NOT insert the circumcenter; instead split segment s at its midpoint' },
                { id: 'd', label: 'Scale the weight of segment s endpoints in a Power Diagram' },
              ]}
              correctId="c"
              explanation="Rule 1 (splitting encroached subsegments) always takes priority over inserting skinny triangle circumcenters. Splitting s at its midpoint preserves the boundary geometry and clears the encroachment while keeping Steiner points well-spaced for termination."
            />
          ),
          notes: (
            <div>
              <p>
                That concludes Chapter 5! You now have the full geometric duality toolkit — from point-line duality and paraboloid lifting to Fortune&apos;s beachline, Lawson flips, Bowyer-Watson, CDT, Power Diagrams, Alpha Shapes, and Ruppert refinement.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
