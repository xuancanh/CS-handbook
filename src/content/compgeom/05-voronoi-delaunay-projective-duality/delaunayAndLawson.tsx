import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';
import { DelaunayFlipVoronoiLab } from './labs/DelaunayFlipVoronoiLab';

function LawsonFlipSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Lawson edge flip converting an illegal diagonal with vertex d inside the circumcircle into a legal Delaunay diagonal"
    >
      {/* Left: Illegal */}
      <rect x="14" y="12" width="330" height="196" rx="10" fill="var(--bg-code)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="179" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Before Flip: Illegal Edge (a, c)
      </text>
      <circle cx="179" cy="112" r="68" fill="var(--danger-soft)" fillOpacity="0.3" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="5 3" />
      <polygon points="104,116 179,60 254,116 179,166" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="179" y1="60" x2="179" y2="166" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="5 3" />
      <circle cx="104" cy="116" r="5" fill="var(--text)" />
      <text x="90" y="120" textAnchor="end" fontSize="11" fontWeight="700">b</text>
      <circle cx="179" cy="60" r="5" fill="var(--text)" />
      <text x="179" y="51" textAnchor="middle" fontSize="11" fontWeight="700">a</text>
      <circle cx="254" cy="116" r="5" fill="var(--text)" />
      <text x="266" y="120" fontSize="11" fontWeight="700">d</text>
      <circle cx="179" cy="166" r="5" fill="var(--text)" />
      <text x="179" y="182" textAnchor="middle" fontSize="11" fontWeight="700">c</text>
      <text x="179" y="198" textAnchor="middle" fontSize="10.5" fill="var(--danger)">
        d lies strictly inside circle(a, b, c) — tiny angle!
      </text>

      {/* Arrow */}
      <line x1="354" y1="110" x2="404" y2="110" stroke="var(--accent)" strokeWidth="2.6" />
      <polygon points="399,103 411,110 399,117" fill="var(--accent)" />
      <text x="380" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Lawson</text>
      <text x="380" y="128" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Flip</text>

      {/* Right: Legal */}
      <rect x="416" y="12" width="330" height="196" rx="10" fill="var(--bg-code)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="581" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        After Flip: Legal Edge (b, d)
      </text>
      <polygon points="506,116 581,60 656,116 581,166" fill="var(--ok-soft)" fillOpacity="0.25" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="506" y1="116" x2="656" y2="116" stroke="var(--ok)" strokeWidth="2.6" />
      <circle cx="506" cy="116" r="5" fill="var(--text)" />
      <text x="492" y="120" textAnchor="end" fontSize="11" fontWeight="700">b</text>
      <circle cx="581" cy="60" r="5" fill="var(--text)" />
      <text x="581" y="51" textAnchor="middle" fontSize="11" fontWeight="700">a</text>
      <circle cx="656" cy="116" r="5" fill="var(--text)" />
      <text x="668" y="120" fontSize="11" fontWeight="700">d</text>
      <circle cx="581" cy="166" r="5" fill="var(--text)" />
      <text x="581" y="182" textAnchor="middle" fontSize="11" fontWeight="700">c</text>
      <text x="581" y="198" textAnchor="middle" fontSize="10.5" fill="var(--ok)">
        Circumcircles are empty — min angle strictly increases!
      </text>
    </svg>
  );
}

export const delaunayAndLawsonTopic: Topic = {
  id: 'delaunay-and-lawson',
  number: '5.3',
  title: 'Delaunay Triangulation, Lawson Flips & Randomized Incremental Construction',
  summary:
    'The empty-circle rule, max-min angle optimality, Lawson edge flips vs. Bowyer-Watson O(n log n) incremental insertion, and interactive sandbox.',
  status: 'ready',
  sections: [
    {
      id: 'delaunay-empty-circle',
      number: '5.3.1',
      title: 'Empty-Circle Rule & Max-Min Angle Optimality',
      depth: 'mechanism',
      summary: 'Why Delaunay triangulations are the gold standard for finite-element simulation, terrain TINs, and interpolation.',
      terms: ['Delaunay triangulation', 'Empty-circle property', 'Angle vector', 'Lawson flip', 'Gabriel graph'],
      slides: [
        {
          id: 'delaunay-primer',
          title: 'What Makes One Triangulation Better Than Another?',
          subtitle: 'Sliver triangles explode simulation error — Delaunay maximizes the smallest angle globally',
          tag: 'Motivation',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Two Equivalent Definitions of Delaunay (DT)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginTop: 6, fontSize: 13 }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>1. Empty-circle property:</strong> A triangulation <MathFormula tex="T" /> is Delaunay iff the circumcircle of every triangle contains <em>no other input site strictly inside it</em>.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>2. Dual of Voronoi:</strong> Connect two sites <MathFormula tex="p_i, p_j" /> iff their Voronoi cells <MathFormula tex="V(p_i), V(p_j)" /> share a non-empty edge.
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Global Angle Optimality</div>
                  <p style={{ margin: 0, fontSize: 13 }}>
                    Sort all <MathFormula tex="3T" /> interior angles of a triangulation in ascending order: <MathFormula tex="A(T) = (\alpha_1, \alpha_2, \dots, \alpha_{3T})" />. Among all possible triangulations of <MathFormula tex="S" />, the Delaunay triangulation <strong>lexicographically maximizes</strong> <MathFormula tex="A(T)" />!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Cocircular Uniqueness Caveat">
                  When no 4 points lie on a common circle (<em>general position</em>), the Delaunay triangulation is <strong>unique</strong>. When 4 points form a rectangle/square on one circle, either diagonal gives a valid Delaunay triangulation.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                If you triangulate a set of elevation samples to render a mountain terrain or solve a heat-diffusion PDE, long skinny &ldquo;sliver&rdquo; triangles cause huge numerical errors and ugly shading creases. Delaunay avoids skinny triangles automatically without ever measuring angles globally — simply enforcing the local empty-circle rule achieves the global max-min angle optimum!
              </p>
            </div>
          ),
          takeaway: 'Local empty-circle legality automatically implies the globally lexicographically largest minimum angle.',
        },
        {
          id: 'lawson-flip-visual',
          title: 'Lawson Edge Flips: Local Repair Always Terminates',
          subtitle: 'Flipping an illegal diagonal strictly increases the 6-angle vector — and matches raising the lifted 3D hull',
          tag: 'Visual Mechanism',
          visual: <LawsonFlipSvg />,
          notes: (
            <div>
              <p>
                Look at the convex quadrilateral <MathFormula tex="(a, b, c, d)" />. On the left, diagonal <MathFormula tex="(a, c)" /> creates two skinny triangles, and vertex <MathFormula tex="d" /> falls strictly inside <MathFormula tex="\text{circle}(a, b, c)" />.
              </p>
              <p>
                Flipping <MathFormula tex="(a, c) \to (b, d)" /> strictly increases the minimum of the 6 interior angles (by the inscribed-angle theorem!). Because there are only finitely many triangulations, flipping illegal edges can <strong>never cycle</strong> and always converges to the unique Delaunay triangulation.
              </p>
              <p>
                Even better: in the 3D paraboloid picture, an illegal edge corresponds to a <em>reflex</em> (valley) crease between two lifted triangles. Flipping it pushes the crease downward, strictly lowering the lifted surface toward the lower convex hull!
              </p>
            </div>
          ),
          takeaway: 'Every Lawson flip strictly lowers the lifted 3D surface and strictly raises the sorted angle vector — guaranteeing termination.',
        },
        {
          id: 'lawson-vs-bowyer',
          title: 'Lawson Edge Flips vs. Randomized Incremental Insertion',
          subtitle: 'Worst-case O(n²) flip cascades drop to O(n log n) expected time when points arrive in random order',
          tag: 'Algorithm Comparison',
          visual: (
            <Derivation
              title="Backwards Analysis: Expected Work of Incremental Delaunay"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Expected degree of last inserted site',
                  tex: '\\mathbb{E}[\\deg(p_i)] \\le \\frac{2(3i - 6)}{i} < 6',
                  note: 'Here i is the number of sites inserted so far; by Euler formula, average vertex degree in a planar graph is strictly below 6.',
                },
                {
                  label: 'Expected flips caused by inserting p_i',
                  tex: '\\mathbb{E}[\\text{flips}_i] = O(\\mathbb{E}[\\deg(p_i)]) = O(1)',
                  note: 'Because p_i is uniformly random among the first i sites, it creates only O(1) expected new triangles and flips!',
                },
                {
                  label: 'Point location cost via history DAG',
                  tex: '\\sum_{i=1}^{n} O(\\log i) = O(n \\log n)',
                  note: 'Every split (1->3) and flip (2->2) appends child pointers to a DAG. Expected search depth is O(log n).',
                },
                {
                  label: 'Lawson from arbitrary triangulation (worst case)',
                  tex: 'T_{\\text{worst}}(\\text{Lawson}) = \\Theta(n^2)',
                  note: 'An adversarial initial triangulation can require Theta(n²) flips — though random insertion avoids this in expectation.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Compare the two classic builders: starting from an arbitrary triangulation and running Lawson flips can take <MathFormula tex="\Theta(n^2)" /> flips in the worst case. Instead, shuffling the input and running <strong>randomized incremental insertion</strong> (either Lawson flip-stack or Bowyer-Watson cavity deletion/retriangulation) uses <strong>expected <MathFormula tex="O(n \log n)" /> time</strong> and <MathFormula tex="O(n)" /> expected memory!
              </p>
            </div>
          ),
          takeaway: 'Randomized incremental Delaunay (Bowyer-Watson or flip-based) runs in O(n log n) expected time with O(1) expected flips per insert.',
        },
        {
          id: 'bowyer-code',
          title: 'Bowyer-Watson Incremental Cavity Insertion',
          subtitle: 'Delete every triangle whose circumcircle contains p, then stitch p to the star-shaped cavity boundary',
          tag: 'Implementation',
          visual: (
            <CodeWalkthrough
              title="Bowyer-Watson Incremental Delaunay (Core Loop)"
              filename="bowyer_watson.py"
              language="python"
              code={`def insert_site(tris, p):
    bad = [t for t in tris if in_circle(t.a, t.b, t.c, p)]
    # Boundary edges of the polygonal hole appear in EXACTLY ONE bad triangle:
    edge_count = Counter()
    for t in bad:
        for e in (norm(t.a, t.b), norm(t.b, t.c), norm(t.c, t.a)):
            edge_count[e] += 1
    hole = [e for e, cnt in edge_count.items() if cnt == 1]
    tris = [t for t in tris if t not in bad]
    for (u, v) in hole:
        tris.append(make_ccw_tri(u, v, p))
    return tris`}
              steps={[
                {
                  title: 'Collect invalidated triangles',
                  lines: [2, 2],
                  explanation: 'In production, replace this linear scan with a BFS walk starting from the triangle containing p (located via history DAG or jump-and-walk).',
                  tag: 'Cavity',
                },
                {
                  title: 'Extract hole boundary',
                  lines: [4, 8],
                  explanation: 'Shared interior edges of the cavity appear twice and cancel out; only edges with count == 1 form the star-shaped polygon boundary.',
                  tag: 'Topology',
                },
                {
                  title: 'Star-connect new point p',
                  lines: [9, 12],
                  explanation: 'Delete bad triangles and connect p to every boundary edge (u, v). Every resulting triangle is immediately Delaunay!',
                  tag: 'Rebuild',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how <strong>Bowyer-Watson</strong> generalizes effortlessly to 3D tetrahedralization! In 3D, `in_circle` becomes `in_sphere` (<MathFormula tex="5\times 5" /> determinant), hole boundary edges become boundary triangular faces with count == 1, and you connect <MathFormula tex="p" /> to each face to form tetrahedra.
              </p>
            </div>
          ),
          takeaway: 'Bowyer-Watson generalizes cleanly from 2D triangles to 3D tetrahedra simply by changing inCircle to inSphere.',
        },
        {
          id: 'delaunay-lab-slide',
          title: 'Interactive Lab: Lawson Flips & Live Voronoi Dual',
          subtitle: 'Step through illegal diagonals, watch min-angle rise, toggle circumcircles, and click to insert new sites',
          tag: 'Hands-On Lab',
          visual: <DelaunayFlipVoronoiLab />,
          notes: (
            <div>
              <p>
                Try this three-step experiment in the sandbox:
              </p>
              <ol>
                <li>Start on <strong>Skewed Slivers</strong> and note the red dashed illegal diagonals and low minimum angle. Click <strong>Flip 1 Illegal Edge</strong> repeatedly and watch both the minimum angle climb and the purple Voronoi dual become clean convex cells!</li>
                <li>Switch to <strong>Cocircular Square + Center</strong> and click any interior triangle to observe its green circumcircle touching four points at once.</li>
                <li>Click an empty spot near the center to add a new site — notice how the dual Voronoi cells reorganize locally around the insertion.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'delaunay-check',
          title: 'Concept Check: Delaunay & Flips',
          subtitle: 'Verify the angle-optimality & complexity properties',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You insert points one by one in random order using incremental Delaunay triangulation with a point-location DAG. What is the expected number of edge flips per inserted point?"
              options={[
                { id: 'a', label: 'O(1) expected flips per insertion' },
                { id: 'b', label: 'O(log n) expected flips per insertion' },
                { id: 'c', label: 'O(sqrt(n)) expected flips per insertion' },
                { id: 'd', label: 'O(n) expected flips per insertion' },
              ]}
              correctId="a"
              explanation="By backwards analysis and Euler's formula, the average vertex degree in a planar triangulation is strictly less than 6. Since the latest random point is equally likely to be any of the i points inserted so far, its expected degree — and therefore expected flip count — is O(1)."
            />
          ),
          notes: (
            <div>
              <p>
                The <MathFormula tex="O(\log n)" /> factor comes strictly from <em>locating</em> which triangle contains the new point, not from repairing the mesh!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
