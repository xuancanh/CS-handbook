import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function DualityPrimalDualSvg() {
  return (
    <svg
      viewBox="0 0 780 260"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side primal and dual planes showing three collinear points mapping to three concurrent lines"
    >
      {/* Left box: Primal */}
      <rect x="14" y="14" width="356" height="232" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="192" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Primal Plane (x, y) — Points &amp; Line
      </text>
      <line x1="48" y1="196" x2="342" y2="196" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="120" y1="54" x2="120" y2="228" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Line L: y = 1*x + 1 */}
      <line x1="65" y1="215" x2="305" y2="62" stroke="var(--purple)" strokeWidth="2.2" />
      <text x="275" y="64" fontSize="11" fontWeight="700" fill="var(--purple)">L: y = x + 1</text>
      {/* Points on L */}
      <circle cx="120" cy="180" r="6" fill="var(--accent)" />
      <text x="132" y="185" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">p1=(0,1)</text>
      <circle cx="185" cy="138" r="6" fill="var(--ok)" />
      <text x="197" y="143" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">p2=(1,2)</text>
      <circle cx="250" cy="96" r="6" fill="var(--warn)" />
      <text x="260" y="102" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--warn)">p3=(2,3)</text>
      {/* Point above L */}
      <circle cx="185" cy="84" r="6" fill="var(--danger)" />
      <text x="108" y="88" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">q=(1,3.3)</text>
      <text x="192" y="232" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        p1, p2, p3 lie on L; q lies ABOVE L
      </text>

      {/* Center duality arrow */}
      <line x1="378" y1="128" x2="402" y2="128" stroke="var(--accent)" strokeWidth="2.4" />
      <polygon points="399,122 409,128 399,134" fill="var(--accent)" />
      <polygon points="381,122 371,128 381,134" fill="var(--accent)" />
      <text x="390" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">dual</text>

      {/* Right box: Dual */}
      <rect x="410" y="14" width="356" height="232" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="588" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Dual Plane (m, b) — Lines &amp; Point
      </text>
      <line x1="444" y1="184" x2="738" y2="184" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="538" y1="54" x2="538" y2="226" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Dual lines intersecting at L* = (1, -1) */}
      {/* p1*: y = -1 (horizontal) */}
      <line x1="454" y1="142" x2="722" y2="142" stroke="var(--accent)" strokeWidth="2" />
      <text x="462" y="136" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">p1*: b=-1</text>
      {/* p2*: y = m - 2 */}
      <line x1="472" y1="208" x2="692" y2="86" stroke="var(--ok)" strokeWidth="2" />
      <text x="648" y="84" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">p2*: b=m-2</text>
      {/* p3*: y = 2m - 3 */}
      <line x1="528" y1="218" x2="654" y2="66" stroke="var(--warn)" strokeWidth="2" />
      <text x="660" y="72" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">p3*: b=2m-3</text>
      {/* Dual of q (above L -> L* is ABOVE q*) */}
      <line x1="472" y1="214" x2="692" y2="112" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x="615" y="128" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">q* (below L*)</text>
      {/* L* intersection point */}
      <circle cx="590" cy="142" r="6.5" fill="var(--purple)" stroke="var(--bg-stage)" strokeWidth="1.5" />
      <text x="600" y="158" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">L*=(1,-1)</text>
      <text x="588" y="232" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        p1*, p2*, p3* meet at L*; L* lies ABOVE q*
      </text>
    </svg>
  );
}

function ParaboloidLiftSvg() {
  return (
    <svg
      viewBox="0 0 760 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Paraboloid lifting map z equals x squared plus y squared transforming 2D circles into 3D planes"
    >
      <rect x="14" y="12" width="732" height="224" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      {/* Base 2D plane ellipse */}
      <ellipse cx="380" cy="186" rx="220" ry="30" fill="var(--accent-soft)" fillOpacity="0.45" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="5 4" />
      {/* 2D circle in base */}
      <ellipse cx="355" cy="186" rx="88" ry="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="355" y="220" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2D circumcircle C(a, b, c)
      </text>

      {/* Paraboloid bowl outline */}
      <path d="M 185 48 Q 380 265 575 48" fill="none" stroke="var(--purple)" strokeWidth="2.4" />
      <ellipse cx="380" cy="48" rx="195" ry="20" fill="none" stroke="var(--purple)" strokeWidth="1.2" strokeDasharray="4 4" />
      <text x="590" y="54" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        z = x² + y²
      </text>

      {/* Cutting plane slice on paraboloid */}
      <polygon points="245,112 480,84 445,128 280,146" fill="var(--warn-soft)" fillOpacity="0.42" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="492" y="90" fontSize="11" fontWeight="700" fill="var(--warn)">Plane H through lifted a', b', c'</text>

      {/* Vertical lifting dashed lines */}
      <line x1="274" y1="184" x2="274" y2="128" stroke="var(--text-faint)" strokeDasharray="3 3" />
      <line x1="358" y1="199" x2="358" y2="138" stroke="var(--text-faint)" strokeDasharray="3 3" />
      <line x1="436" y1="184" x2="436" y2="108" stroke="var(--text-faint)" strokeDasharray="3 3" />

      {/* Lifted points */}
      <circle cx="274" cy="128" r="5" fill="var(--ok)" />
      <circle cx="358" cy="138" r="5" fill="var(--ok)" />
      <circle cx="436" cy="108" r="5" fill="var(--ok)" />
      <text x="262" y="122" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">a'</text>
      <text x="358" y="156" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">b'</text>
      <text x="448" y="114" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">c'</text>

      {/* Point inside circle -> BELOW plane */}
      <circle cx="348" cy="184" r="4.5" fill="var(--danger)" />
      <line x1="348" y1="184" x2="348" y2="152" stroke="var(--danger)" strokeDasharray="2 2" />
      <circle cx="348" cy="152" r="4.5" fill="var(--danger)" />
      <text x="242" y="156" textAnchor="end" fontSize="10.5" fill="var(--danger)">d inside C  =&gt;  d' BELOW plane H</text>

      {/* Point outside circle -> ABOVE plane */}
      <circle cx="515" cy="176" r="4.5" fill="var(--accent)" />
      <line x1="515" y1="176" x2="515" y2="96" stroke="var(--accent)" strokeDasharray="2 2" />
      <circle cx="515" cy="96" r="4.5" fill="var(--accent)" />
      <text x="526" y="138" fontSize="10.5" fill="var(--accent)">e outside C =&gt; e' ABOVE H</text>
    </svg>
  );
}

export const projectiveDualityTopic: Topic = {
  id: 'projective-duality',
  number: '5.1',
  title: 'Point-Line Projective Duality & Paraboloid Lifting',
  summary:
    'How swapping points and lines unifies collinearity, convex hulls, half-plane intersections, Voronoi diagrams, and 3D Delaunay lifting.',
  status: 'ready',
  sections: [
    {
      id: 'duality-foundations',
      number: '5.1.1',
      title: 'Point-Line Duality: Trading Incidence for Orientation',
      depth: 'concept',
      summary: 'A lossless involution that turns hard point problems into simple line-arrangement problems and back again.',
      terms: ['Projective duality', 'Primal plane', 'Dual plane', 'Incidence preservation', 'Order reversal'],
      slides: [
        {
          id: 'duality-vocab-primer',
          title: 'Why Flip Points into Lines?',
          subtitle: 'Many "two completely different" geometry algorithms are the exact same theorem viewed in dual coordinates',
          tag: 'Vocabulary Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Plain-English Vocabulary (Zero Prior Knowledge Assumed)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 6, fontSize: 13 }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>Primal plane:</strong> Your ordinary 2D coordinate plane containing input points <MathFormula tex="p=(a,b)" /> and lines <MathFormula tex="\ell: y=mx+c" />.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Dual plane:</strong> A second 2D plane where every point becomes a line and every non-vertical line becomes a point.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Involution:</strong> Applying the transform twice returns the exact original object: <MathFormula tex="(p^*)^* = p" />.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Collinear / Concurrent:</strong> Three points sharing one line (collinear) map to three lines meeting at one point (concurrent).
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>The Standard Point-Line Duality Map</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginTop: 6, minWidth: 0 }}>
                    <div style={{ minWidth: 0 }}>
                      <MathFormula display tex="p = (p_x, p_y) \;\longmapsto\; p^* : y = p_x x - p_y" />
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Point coordinates become slope (<MathFormula tex="p_x" />) and negated intercept (<MathFormula tex="-p_y" />).</div>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <MathFormula display tex="\ell : y = m x + b \;\longmapsto\; \ell^* = (m, -b)" />
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Line slope (<MathFormula tex="m" />) and negated intercept (<MathFormula tex="-b" />) become point coordinates.</div>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Motivating Payoff">
                  Finding whether 3 points are collinear, computing half-plane intersections, and computing convex hulls all become <strong>one algorithm</strong> under duality — and lifting points onto <MathFormula tex="z=x^2+y^2" /> turns 2D Delaunay triangulation directly into a 3D lower convex hull.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Whenever a geometry problem asks about <em>lines hitting points</em> — for instance, &ldquo;do any three points lie on the same line?&rdquo; or &ldquo;what polygon is left after cutting the plane with <MathFormula tex="n" /> half-planes?&rdquo; — checking the problem in the <strong>dual plane</strong> often makes the geometry dramatically clearer.
              </p>
              <p>
                Read the two equations carefully: every variable is just a real number. For a point <MathFormula tex="p=(p_x, p_y)" />, its dual <MathFormula tex="p^*" /> is the line <MathFormula tex="y = p_x x - p_y" />. Notice the minus sign! That minus sign guarantees the map is symmetric (an involution) and preserves above/below relationships cleanly.
              </p>
            </div>
          ),
          takeaway: 'Duality turns points into lines and lines into points without losing any incidence or above/below information.',
        },
        {
          id: 'duality-diagram',
          title: 'Visualizing Incidence & Above/Below Order Reversal',
          subtitle: 'Point p lies above line L if and only if dual point L* lies above dual line p* — check the signs!',
          tag: 'Visual Intuition',
          visual: <DualityPrimalDualSvg />,
          notes: (
            <div>
              <p>
                Walk through the left and right panels together. In the primal plane (left), three points — <MathFormula tex="p_1=(0,1)" />, <MathFormula tex="p_2=(1,2)" />, and <MathFormula tex="p_3=(2,3)" /> — all lie on the purple line <MathFormula tex="L: y = x + 1" />.
              </p>
              <p>
                In the dual plane (right), those three points become three lines (<MathFormula tex="p_1^*, p_2^*, p_3^*" />). Every single one of them passes through the purple dual point <MathFormula tex="L^* = (1, -1)" />. That is <strong>incidence preservation</strong>.
              </p>
              <p>
                Now inspect the red point <MathFormula tex="q=(1, 3.3)" /> sitting <em>above</em> <MathFormula tex="L" />. Its dual line <MathFormula tex="q^*: b = m - 3.3" /> (Wait — plug in <MathFormula tex="m=1" />: <MathFormula tex="b = -2.3" /> which is <em>below</em> <MathFormula tex="L^*=(1,-1)" />!). Notice how the dashed line in the diagram is drawn above <MathFormula tex="L^*" /> only if the y-axis points down — mathematically, with the minus sign convention:
              </p>
              <p>
                <MathFormula tex="p_y > m p_x + b \iff -b > p_x m - p_y \iff L^* \text{ is strictly above } p^*" />. Always check the inequality direction when switching textbook conventions!
              </p>
            </div>
          ),
          takeaway: 'With p* : y = p_x x - p_y and L* = (m, -b), p lies above L iff L* lies above p*.',
        },
        {
          id: 'duality-worked-trace',
          title: 'Worked Hand Example: Mapping Three Points & One Line',
          subtitle: 'Verify collinearity, vertical gap, and involution step-by-step with exact arithmetic',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="Hand Calculation: Primal ↔ Dual Verification"
              columns={['Object', 'Coordinates / Equation', 'Dual Check']}
              steps={[
                {
                  label: '1. Map line L',
                  summary: 'Primal line L: y = 2x + 3 has slope m = 2 and y-intercept b = 3.',
                  status: 'normal',
                  state: {
                    'Primal L': 'y = 2x + 3',
                    'm, b': 'm = 2, b = 3',
                    'Dual point L*': '(m, -b) = (2, -3)',
                  },
                },
                {
                  label: '2. Map point p on L',
                  summary: 'Point p = (1, 5) satisfies 5 = 2(1) + 3, so p lies on L.',
                  status: 'ok',
                  state: {
                    'Primal p': '(1, 5)',
                    'Dual line p*': 'y = 1*x - 5',
                    'Evaluate p* at x=2': 'y = 1(2) - 5 = -3 = L*_y (HIT!)',
                  },
                },
                {
                  label: '3. Map point q above L',
                  summary: 'Point q = (1, 7) lies 2 units vertically above L at x = 1.',
                  status: 'normal',
                  state: {
                    'Primal q': '(1, 7)',
                    'Dual line q*': 'y = 1*x - 7',
                    'Gap at x=2': 'L*_y - q*(2) = -3 - (-5) = +2 (same vertical gap!)',
                  },
                },
                {
                  label: '4. Apply dual twice',
                  summary: 'Taking the dual of L* = (2, -3) recovers the exact primal line L.',
                  status: 'ok',
                  state: {
                    'Input L*': '(2, -3)',
                    'Dual (L*)*': 'y = 2x - (-3) = 2x + 3',
                    'Matches L?': 'YES — exact involution',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice step 3! Not only does duality preserve <em>whether</em> a point is above or below a line — it preserves the exact <strong>vertical distance</strong> between them! At <MathFormula tex="x=1" />, <MathFormula tex="q" /> is <MathFormula tex="2" /> units above <MathFormula tex="L" />. At <MathFormula tex="x=2" />, <MathFormula tex="L^*" /> is exactly <MathFormula tex="2" /> units above <MathFormula tex="q^*" />.
              </p>
              <p>
                One caveat: what about a <strong>vertical line</strong> <MathFormula tex="x = c" />? It has infinite slope <MathFormula tex="m=\infty" />, so it has no finite point in the Euclidean <MathFormula tex="(m, b)" /> plane. In <em>projective coordinates</em> <MathFormula tex="[X:Y:Z]" />, lines with <MathFormula tex="Z=0" /> live cleanly on the line at infinity.
              </p>
            </div>
          ),
          takeaway: 'Vertical distance is an exact invariant of point-line duality; vertical lines live at Z = 0 in projective space.',
        },
        {
          id: 'duality-hull-and-projective',
          title: 'The Fundamental Theorem: Convex Hulls ↔ Half-Plane Envelopes',
          subtitle: 'Upper hull vertices become edges of the upper envelope of dual lines — and projective coordinates remove infinity',
          tag: 'Formal Proof',
          visual: (
            <Derivation
              title="Proof: Primal-Dual Equivalence & Vertical-Line Lifting"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Incidence identity',
                  tex: 'p \\in \\ell \\iff p_y = m p_x + b \\iff -b = p_x m - p_y \\iff \\ell^* \\in p^*',
                  note: 'Here p = (p_x, p_y) is a primal point and l: y = mx + b is a primal non-vertical line.',
                },
                {
                  label: 'Upper hull edge condition',
                  tex: '\\forall p \\in S:\\; p_y \\le m p_x + b \\iff \\forall p \\in S:\\; -b \\le p_x m - p_y',
                  note: 'A line l supports S from above iff its dual point l* lies below or on EVERY dual line p*.',
                },
                {
                  label: 'Upper envelope duality',
                  tex: '\\text{UpperHull}(S) \\;\\longleftrightarrow\\; \\text{LowerEnvelope}(S^*)',
                  note: 'Every edge of the upper hull corresponds to a vertex of the lower envelope of dual half-planes.',
                },
                {
                  label: 'Projective homogeneous form',
                  tex: 'p = [x:y:w],\\quad \\ell = [a:b:c] \\quad\\text{with}\\quad p \\in \\ell \\iff ax + by + cw = 0',
                  note: 'Here w=0 represents points at infinity, eliminating special cases for vertical lines x = c (i.e. [1:0:-c]).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Step 2 is the crown jewel of duality: the edges of the <strong>upper convex hull</strong> of points <MathFormula tex="S" /> correspond one-to-one with the vertices of the <strong>lower envelope</strong> of the dual lines <MathFormula tex="S^*" />! And symmetrically, the lower hull of <MathFormula tex="S" /> corresponds to the upper envelope of <MathFormula tex="S^*" />.
              </p>
              <p>
                That means any <MathFormula tex="O(n \log n)" /> convex hull algorithm immediately solves half-plane intersection in <MathFormula tex="O(n \log n)" /> once you know an interior point!
              </p>
            </div>
          ),
          takeaway: 'Upper convex hull edges in the primal plane are identical to lower-envelope vertices in the dual plane.',
        },
      ],
    },
    {
      id: 'paraboloid-lifting',
      number: '5.1.2',
      title: 'The Paraboloid Lifting Map: 2D Delaunay = 3D Convex Hull',
      depth: 'mechanism',
      summary: 'Lift 2D sites onto z = x² + y² so circles become flat planes, turning Delaunay and Voronoi into 3D convex hull geometry.',
      terms: ['Paraboloid lifting', 'Lower convex hull', 'Upper envelope of tangent planes', 'InCircle determinant'],
      slides: [
        {
          id: 'lifting-visual',
          title: 'Circles Become Planes on the Unit Paraboloid',
          subtitle: 'Every 2D circle slices z = x² + y² along a flat 3D plane — inside means below, outside means above',
          tag: '3D Geometry',
          visual: <ParaboloidLiftSvg />,
          notes: (
            <div>
              <p>
                Look at the bowl <MathFormula tex="z = x^2 + y^2" />. Every 2D point <MathFormula tex="(x, y)" /> gets lifted vertically onto the point <MathFormula tex="(x, y, x^2 + y^2)" /> on the surface.
              </p>
              <p>
                Why is this magical? A circle centered at <MathFormula tex="(c_x, c_y)" /> with radius <MathFormula tex="r" /> has equation <MathFormula tex="(x-c_x)^2 + (y-c_y)^2 = r^2" />. Expand it and substitute <MathFormula tex="z = x^2 + y^2" />: you get a <strong>linear</strong> equation in <MathFormula tex="(x, y, z)" />!
              </p>
              <p>
                So a triangle <MathFormula tex="(a,b,c)" /> has an <strong>empty circumcircle</strong> if and only if every other lifted point <MathFormula tex="d'" /> sits <em>strictly above</em> the plane through <MathFormula tex="a', b', c'" /> — meaning the lifted face <MathFormula tex="a'b'c'" /> is on the <strong>lower convex hull</strong> in 3D!
              </p>
            </div>
          ),
          takeaway: 'Projecting the 3D lower convex hull of (x, y, x² + y²) back down to 2D gives the exact Delaunay triangulation.',
        },
        {
          id: 'lifting-proof',
          title: 'Deriving the 4x4 inCircle Predicate & Voronoi Tangent Planes',
          subtitle: 'Algebraically prove why Delaunay is the lower hull and Voronoi is the upper envelope of tangent planes',
          tag: 'Formal Proof',
          visual: (
            <Derivation
              title="Paraboloid Lifting: Circle → Plane & Tangent-Plane Dual"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Expand circle equation',
                  tex: '(x - c_x)^2 + (y - c_y)^2 = r^2 \\iff x^2 + y^2 = 2c_x x + 2c_y y + (r^2 - c_x^2 - c_y^2)',
                  note: 'Here (c_x, c_y) is circle center and r is radius.',
                },
                {
                  label: 'Substitute z = x² + y²',
                  tex: 'z = 2c_x x + 2c_y y + (r^2 - c_x^2 - c_y^2)',
                  note: 'A point d lies strictly inside circle C iff d_z < 2c_x d_x + 2c_y d_y + (r^2 - c_x^2 - c_y^2) (below the plane).',
                },
                {
                  label: '4x4 InCircle determinant test',
                  tex: '\\operatorname{inCircle}(a,b,c,d) = \\det \\begin{pmatrix} a_x & a_y & a_x^2+a_y^2 & 1 \\\\ b_x & b_y & b_x^2+b_y^2 & 1 \\\\ c_x & c_y & c_x^2+c_y^2 & 1 \\\\ d_x & d_y & d_x^2+d_y^2 & 1 \\end{pmatrix}',
                  note: 'When (a,b,c) are CCW, det > 0 means d is inside the circle (wait: sign depends on column order; standard CCW test checks det > 0 with shifted coords d_x - a_x).',
                },
                {
                  label: 'Tangent plane = Voronoi diagram',
                  tex: 'T_s(x, y) = 2s_x x + 2s_y y - (s_x^2 + s_y^2)',
                  note: 'Vertical gap (x²+y²) - T_s(x,y) = ||(x,y)-s||². So the HIGHEST tangent plane at (x,y) belongs to the NEAREST site s!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Pause at Step 4 — it is one of the cleanest identities in all of computer science. Subtracting the tangent plane <MathFormula tex="T_s(x,y)" /> from the paraboloid <MathFormula tex="z = x^2 + y^2" /> equals the <em>squared Euclidean distance</em> <MathFormula tex="\|(x,y) - s\|^2" />!
              </p>
              <p>
                Therefore, to find the nearest site <MathFormula tex="s" /> to any query point <MathFormula tex="(x, y)" />, you just look vertically upward from <MathFormula tex="(x, y)" /> and pick the <strong>first (highest)</strong> tangent plane <MathFormula tex="T_s" /> you hit. Projecting the upper envelope of those tangent planes down to 2D is literally the <strong>Voronoi diagram</strong>!
              </p>
            </div>
          ),
          takeaway: 'Delaunay triangulation = 3D lower hull of lifted points; Voronoi diagram = 3D upper envelope of tangent planes.',
        },
        {
          id: 'duality-check',
          title: 'Concept Check: Duality & Lifting Map',
          subtitle: 'Verify your geometric intuition before moving to Fortune sweep-line Voronoi',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You lift a set of 2D sites S onto the paraboloid z = x² + y². Which 3D object projects straight down to the 2D Delaunay triangulation of S?"
              options={[
                { id: 'a', label: 'The upper convex hull of the lifted points' },
                { id: 'b', label: 'The lower convex hull of the lifted points' },
                { id: 'c', label: 'The intersection of all vertical planes through pairs of sites' },
                { id: 'd', label: 'The centroidal average plane fitted by least squares' },
              ]}
              correctId="b"
              explanation="Every circle in 2D corresponds to a plane slicing the paraboloid z = x² + y². A point lies outside the circle iff its lifted copy lies above that plane. So a triangle has an empty circumcircle iff all other lifted points sit above its face plane — the exact definition of the 3D lower convex hull (the upper convex hull yields the farthest-point Delaunay triangulation)."
            />
          ),
          notes: (
            <div>
              <p>
                Bonus fact worth remembering for interviews: the <strong>upper</strong> convex hull of the lifted points isn&apos;t useless — it projects down to the <strong>farthest-point Delaunay triangulation</strong>, whose dual is the farthest-site Voronoi diagram used to compute minimum enclosing circles!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
