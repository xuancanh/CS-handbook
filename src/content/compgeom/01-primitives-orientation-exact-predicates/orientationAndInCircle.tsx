import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function OrientationPrimerSvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Three orientations of point c relative to directed segment a to b: counter-clockwise left turn, collinear, and clockwise right turn"
    >
      <defs>
        <marker id="g1Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="g1Ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="g1Danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Panel 1: CCW */}
      <rect x="14" y="16" width="232" height="218" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="130" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        CCW / Left Turn (+1)
      </text>
      <polygon points="56,162 198,162 130,74" fill="var(--bg-elevated)" opacity="0.55" />
      <line x1="56" y1="162" x2="194" y2="162" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#g1Arrow)" />
      <line x1="198" y1="162" x2="134" y2="80" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#g1Ok)" />
      <circle cx="56" cy="162" r="5" fill="var(--accent)" />
      <circle cx="198" cy="162" r="5" fill="var(--accent)" />
      <circle cx="130" cy="74" r="5.5" fill="var(--ok)" />
      <text x="44" y="182" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">a</text>
      <text x="200" y="182" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">b</text>
      <text x="139" y="72" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">c</text>
      <text x="130" y="212" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        det(a, b, c) &gt; 0
      </text>

      {/* Panel 2: Collinear */}
      <rect x="264" y="16" width="232" height="218" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="380" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--warn)">
        Collinear / On Line (0)
      </text>
      <line x1="292" y1="130" x2="466" y2="130" stroke="var(--warn)" strokeWidth="2" strokeDasharray="5 3" />
      <line x1="298" y1="130" x2="394" y2="130" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#g1Arrow)" />
      <circle cx="298" cy="130" r="5" fill="var(--accent)" />
      <circle cx="398" cy="130" r="5" fill="var(--accent)" />
      <circle cx="458" cy="130" r="5.5" fill="var(--warn)" />
      <text x="294" y="154" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">a</text>
      <text x="394" y="154" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">b</text>
      <text x="454" y="154" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">c</text>
      <text x="380" y="185" textAnchor="middle" fontSize="11" fill="var(--text-muted)">Zero signed area (degenerate)</text>
      <text x="380" y="212" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        det(a, b, c) = 0
      </text>

      {/* Panel 3: CW */}
      <rect x="514" y="16" width="232" height="218" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="630" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">
        CW / Right Turn (−1)
      </text>
      <polygon points="556,92 698,92 630,178" fill="var(--bg-elevated)" opacity="0.55" />
      <line x1="556" y1="92" x2="694" y2="92" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#g1Arrow)" />
      <line x1="698" y1="92" x2="634" y2="172" stroke="var(--danger)" strokeWidth="2.5" markerEnd="url(#g1Danger)" />
      <circle cx="556" cy="92" r="5" fill="var(--accent)" />
      <circle cx="698" cy="92" r="5" fill="var(--accent)" />
      <circle cx="630" cy="178" r="5.5" fill="var(--danger)" />
      <text x="544" y="82" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">a</text>
      <text x="700" y="82" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">b</text>
      <text x="640" y="184" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">c</text>
      <text x="630" y="212" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        det(a, b, c) &lt; 0
      </text>
    </svg>
  );
}

function ParaboloidLiftSvg() {
  return (
    <svg
      viewBox="0 0 760 255"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Lifting points from the 2D xy-plane onto the 3D paraboloid z = x^2 + y^2 turns the InCircle test into a 3D orientation test against a tilted plane"
    >
      {/* Left: 2D plane circumcircle */}
      <rect x="18" y="18" width="290" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="163" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        2D Plane: Circumcircle of (a, b, c)
      </text>
      <circle cx="163" cy="134" r="66" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="109,170 221,165 156,69" fill="none" stroke="var(--text-secondary)" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="109" cy="170" r="5" fill="var(--accent)" />
      <circle cx="221" cy="165" r="5" fill="var(--accent)" />
      <circle cx="156" cy="69" r="5" fill="var(--accent)" />
      <circle cx="163" cy="134" r="5.5" fill="var(--ok)" />
      <circle cx="255" cy="108" r="5.5" fill="var(--danger)" />
      <text x="95" y="184" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">a</text>
      <text x="228" y="178" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">b</text>
      <text x="150" y="60" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">c</text>
      <text x="172" y="138" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">d_in</text>
      <text x="263" y="112" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">d_out</text>
      <text x="163" y="220" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Is d inside the unique circle through a, b, c?
      </text>

      {/* Mapping arrow */}
      <line x1="318" y1="126" x2="394" y2="126" stroke="var(--purple)" strokeWidth="2.5" />
      <polygon points="394,120 406,126 394,132" fill="var(--purple)" />
      <text x="360" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Lift(x, y)
      </text>
      <text x="360" y="146" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        z = x² + y²
      </text>

      {/* Right: 3D paraboloid slice */}
      <rect x="414" y="18" width="328" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="578" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        3D Paraboloid: Plane Through Lifted a, b, c
      </text>
      {/* Parabola curve */}
      <path d="M 454 68 Q 578 272 702 68" fill="none" stroke="var(--text-faint)" strokeWidth="2.2" />
      {/* Tilted plane slice line */}
      <line x1="468" y1="118" x2="684" y2="86" stroke="var(--accent)" strokeWidth="2.4" />
      {/* Lifted points */}
      <circle cx="496" cy="114" r="5" fill="var(--accent)" />
      <circle cx="654" cy="90" r="5" fill="var(--accent)" />
      <circle cx="578" cy="170" r="5.5" fill="var(--ok)" />
      <circle cx="676" cy="70" r="5.5" fill="var(--danger)" />
      {/* Vertical arrows showing below/above plane */}
      <line x1="578" y1="102" x2="578" y2="162" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="504" y="132" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">a&apos;</text>
      <text x="646" y="110" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">b&apos;, c&apos;</text>
      <text x="588" y="174" fontSize="11" fontWeight="700" fill="var(--ok)">d_in&apos; (BELOW plane)</text>
      <text x="615" y="64" fontSize="11" fontWeight="700" fill="var(--danger)">d_out&apos; (ABOVE)</text>
      <text x="578" y="220" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        InCircle(a,b,c,d) ⇔ Orient3D(a&apos;,b&apos;,c&apos;,d&apos;)
      </text>
    </svg>
  );
}

export const orientationAndInCircleTopic: Topic = {
  id: 'geom-01-orientation-incircle',
  number: '1.1',
  title: 'Geometric Primitives, Orientation & InCircle',
  summary:
    'Replace fragile slopes and angles with exact algebraic determinants: Orient2D (CCW left/right turn) and InCircle (paraboloid lifting).',
  status: 'ready',
  sections: [
    {
      id: 'geom-01-s1-orientation',
      number: '1.1.1',
      title: 'Geometric Primitives, Dot & Cross Orientation',
      depth: 'concept',
      summary:
        'Why computational geometry bans division and atan2 whenever a polynomial determinant sign answers the same question.',
      terms: ['Orient2D', 'CCW', 'Cross Product', 'Dot Product', 'Signed Area', 'Predicate'],
      slides: [
        {
          id: 'geom-01-s1-1',
          title: 'Why Angles Fail — The Vocabulary of Exact Predicates',
          subtitle: 'Every geometric algorithm asks discrete yes/no questions backed by polynomial signs.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Never compute an angle or slope when a determinant sign gives the exact topological answer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.35rem' }}>
                  Motivating Problem: How do you test if point c lies to the left of road segment a → b?
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  If you compute slopes <code>(b_y − a_y)/(b_x − a_x)</code>, vertical lines divide by zero. If you compute <code>atan2</code>, transcendental rounding drifts across quadrants. Computational geometry solves this using a single <strong>division-free polynomial sign</strong>.
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Geometric Predicate</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      A pure decision function returning a discrete sign in <strong>{'{-1, 0, +1}'}</strong> (e.g., left, on-line, right). Algorithms only branch on predicate signs — never on raw floating coordinates.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">CCW (Counter-Clockwise)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Standing at <strong>a</strong> and facing <strong>b</strong>, turning left toward <strong>c</strong> is counter-clockwise (<strong>+1</strong>). Going straight is <strong>collinear (0)</strong>; turning right is clockwise (<strong>−1</strong>).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2D Cross Product (Det)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      For vectors <code>u = (u_x, u_y)</code> and <code>v = (v_x, v_y)</code>, <code>u × v = u_x v_y − u_y v_x</code> equals the signed area of the parallelogram they span (twice the signed triangle area).
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Dot Product</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <code>u · v = u_x v_x + u_y v_y = |u||v|cos(θ)</code> measures alignment (acute if &gt; 0, perpendicular if 0, obtuse if &lt; 0) and scalar projection length.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Almost every algorithm in this book — convex hulls, segment intersections, triangulations, Delaunay meshes, and Voronoi diagrams — is a <strong>combinatorial graph algorithm</strong> driven by just two geometric questions: <em>which side of a line is a point on?</em> (<strong>Orient2D</strong>) and <em>is a point inside a circle?</em> (<strong>InCircle</strong>).
              </p>
              <p>
                Notice the huge difference between a <strong>construction</strong> (computing new coordinates like an intersection point) and a <strong>predicate</strong> (computing only a sign <code>−1, 0, +1</code>). Because predicates only require a sign, we can avoid division, square roots, and trigonometry completely!
              </p>
            </>
          ),
        },
        {
          id: 'geom-01-s1-2',
          title: 'Visualizing the Three Turn Outcomes of Orient2D',
          subtitle: 'The determinant sign partitions the plane into two open half-planes and one zero-measure line.',
          tag: 'Visual Mental Model',
          visual: <OrientationPrimerSvg />,
          notes: (
            <>
              <p>
                Walk along the blue arrow from <strong>a</strong> to <strong>b</strong>, then pivot toward <strong>c</strong>:
              </p>
              <ul>
                <li><strong>Left panel (CCW, +1):</strong> You swing counter-clockwise to your left. The triangle <code>(a, b, c)</code> has strictly <em>positive</em> signed area, so <code>det(a, b, c) &gt; 0</code>.</li>
                <li><strong>Center panel (Collinear, 0):</strong> All three points lie on a single line. The triangle collapses flat to zero area, so <code>det(a, b, c) = 0</code>. These zero-determinant cases are called <strong>degeneracies</strong> — and they cause the most bugs in production geometry kernels.</li>
                <li><strong>Right panel (CW, −1):</strong> You swing clockwise to your right. The signed area is strictly <em>negative</em>, so <code>det(a, b, c) &lt; 0</code>.</li>
              </ul>
              <p>
                <strong>Warning on screen coordinates:</strong> In SVG/HTML Canvas, the y-axis points <em>downward</em>, which flips the visual appearance of CCW vs CW! Always keep your mathematical convention right-handed (y-up) inside algorithms, and only flip y when rendering.
              </p>
            </>
          ),
        },
        {
          id: 'geom-01-s1-3',
          title: 'Hand-Worked Example: Two Triangles and One Straight Line',
          subtitle: 'Test points c₁ = (2, 3), c₂ = (6, 3), and c₃ = (5, 1) against segment a = (0, 0) → b = (4, 2).',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Formula Used</div>
                <MathFormula
                  display
                  tex="\operatorname{orient2d}(a, b, c) = (b_x - a_x)(c_y - a_y) - (b_y - a_y)(c_x - a_x)"
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  With <code>a = (0, 0)</code> and <code>b = (4, 2)</code>, we have <code>b − a = (4, 2)</code>.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--ok)' }}>Case 1: c₁ = (2, 3)</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', marginTop: '0.35rem', lineHeight: 1.55 }}>
                    = 4(3 − 0) − 2(2 − 0)<br />
                    = 12 − 4 = <strong>+8</strong><br />
                    ⇒ <strong>CCW (Left Turn)</strong><br />
                    Area = 8 / 2 = 4.0
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--warn)' }}>Case 2: c₂ = (6, 3)</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', marginTop: '0.35rem', lineHeight: 1.55 }}>
                    = 4(3 − 0) − 2(6 − 0)<br />
                    = 12 − 12 = <strong>0</strong><br />
                    ⇒ <strong>Collinear!</strong><br />
                    Area = 0.0 (on ray)
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--danger)' }}>Case 3: c₃ = (5, 1)</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', marginTop: '0.35rem', lineHeight: 1.55 }}>
                    = 4(1 − 0) − 2(5 − 0)<br />
                    = 4 − 10 = <strong>−6</strong><br />
                    ⇒ <strong>CW (Right Turn)</strong><br />
                    Area = |−6| / 2 = 3.0
                  </div>
                </div>
              </div>
              <Callout kind="invariant" title="Checking c₂ lies beyond b with Dot Product">
                When <code>orient2d(a, b, c) = 0</code>, the dot product distinguishes <em>between</em> vs <em>beyond</em>: here <code>(c₂ − a) · (b − a) = 6·4 + 3·2 = 30 &gt; |b − a|² = 20</code>, proving <strong>c₂</strong> extends past <strong>b</strong>.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how effortless that arithmetic is: just two subtractions, two multiplications, and one subtraction. No division by zero even when <code>b_x = a_x</code> (a vertical segment)!
              </p>
              <p>
                Also remember the <strong>antisymmetry</strong> property of determinants: swapping any two input points flips the sign (<code>orient2d(a, c, b) = −orient2d(a, b, c)</code>), while cyclically rotating them preserves the sign (<code>orient2d(a, b, c) = orient2d(b, c, a) = orient2d(c, a, b)</code>).
              </p>
            </>
          ),
        },
        {
          id: 'geom-01-s1-4',
          title: 'Formal Determinant & Quick Concept Check',
          subtitle: 'Algebraic equivalence between the 3×3 homogeneous determinant and the 2×2 shifted form.',
          tag: 'Formalism & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Translating the 3×3 Orientation Determinant"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Homogeneous 3×3 form',
                    tex: '\\operatorname{orient2d}(a,b,c) = \\det \\begin{pmatrix} a_x & a_y & 1 \\\\ b_x & b_y & 1 \\\\ c_x & c_y & 1 \\end{pmatrix}',
                    note: 'The column of 1s makes the determinant invariant to shifting all points by a constant vector.',
                  },
                  {
                    label: 'Subtract row 3 from rows 1 & 2',
                    tex: '= \\det \\begin{pmatrix} a_x - c_x & a_y - c_y & 0 \\\\ b_x - c_x & b_y - c_y & 0 \\\\ c_x & c_y & 1 \\end{pmatrix}',
                    note: 'Row operations preserve determinants exactly and zero out two entries in column 3.',
                  },
                  {
                    label: 'Cofactor expand along column 3',
                    tex: '= (a_x - c_x)(b_y - c_y) - (a_y - c_y)(b_x - c_x)',
                    note: 'Shewchuk’s exact canonical formula: anchoring differences at c ensures cyclic symmetry when c is the query point.',
                  },
                ]}
              />
              <CheckQuestion
                prompt="You need to decide whether point p lies strictly on the open segment from a to b (excluding endpoints). Which combination of primitives works even for vertical segments?"
                options={[
                  { id: 'a', label: 'Compare slopes (p.y−a.y)/(p.x−a.x) == (b.y−a.y)/(b.x−a.x)', detail: 'Divides by zero when segment is vertical.' },
                  { id: 'b', label: 'orient2d(a, b, p) == 0 AND 0 < (p−a)·(b−a) < (b−a)·(b−a)', detail: 'Uses only multiplications, additions, and subtractions.' },
                  { id: 'c', label: 'atan2(p.y−a.y, p.x−a.x) == atan2(b.y−a.y, b.x−a.x)', detail: 'Does not bound distance beyond b and suffers trig rounding.' },
                  { id: 'd', label: 'Check dist(a, p) < dist(a, b) only', detail: 'True for points off the line inside a disk around a.' },
                ]}
                correctId="b"
                explanation="orient2d(a, b, p) == 0 guarantees exact collinearity without division, and strictly bounding the dot product projection between 0 and |b−a|² guarantees p lies strictly between endpoints a and b."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Here <code>a = (a_x, a_y)</code>, <code>b = (b_x, b_y)</code>, and <code>c = (c_x, c_y)</code> are 2D Cartesian points. Subtracting <code>c</code> from rows 1 and 2 before taking the 2×2 determinant also improves floating-point accuracy when all three points are clustered far from the origin (like GPS coordinates near <code>(37.77°, −122.42°)</code>) — though as we will prove in Topic 1.2, subtraction alone is <em>not</em> enough to prevent catastrophic cancellation!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'geom-01-s2-incircle',
      number: '1.1.2',
      title: 'InCircle Determinant & Lifting to the Paraboloid',
      depth: 'mechanism',
      summary:
        'Test whether a 4th point lies inside, on, or outside a triangle’s circumcircle by lifting 2D points onto a 3D paraboloid.',
      terms: ['InCircle', 'Circumcircle', 'Empty Circle', 'Paraboloid Lifting', 'Orient3D'],
      slides: [
        {
          id: 'geom-01-s2-1',
          title: 'Why Delaunay Triangulation Needs InCircle',
          subtitle: 'Determining whether point d falls inside the circumcircle of (a, b, c) without computing its center or radius.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Every circle in 2D is the shadow of a plane slicing the paraboloid z = x² + y².',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--purple-soft)', borderColor: 'var(--purple-border)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--purple)', marginBottom: '0.3rem' }}>
                  Motivating Problem: Avoiding "Skinny Sliver" Triangles
                </div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  In finite-element simulations and terrain meshes, long thin triangles blow up numerical errors. <strong>Delaunay triangulation</strong> maximizes the minimum angle by guaranteeing every triangle’s <strong>circumcircle</strong> contains <em>no</em> other input point.
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Circumcircle</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The unique circle passing through three non-collinear vertices <code>a, b, c</code>. Computing its center <code>(u_x, u_y)</code> requires dividing by triangle area — unstable for skinny triangles!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Paraboloid Lifting Map</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Maps any 2D point <code>(x, y)</code> up into 3D space onto the bowl <code>z = x² + y²</code>. Remarkably, points on <em>any</em> 2D circle lift onto a single flat 3D plane!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Orientation Requirement">
                  <code>incircle(a, b, c, d)</code> assumes <code>a, b, c</code> are ordered <strong>CCW</strong> (<code>orient2d(a,b,c) &gt; 0</code>). Under CCW order, positive determinant means <strong>d is strictly inside</strong>, zero means <strong>co-circular</strong>, and negative means <strong>outside</strong>. If <code>(a,b,c)</code> is CW, the sign flips!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                If you tried to answer "is <code>d</code> inside the circle through <code>a, b, c</code>?" naively by solving for the circumcenter <code>O</code> and radius <code>R</code>, then testing <code>dist(O, d) &lt; R</code>, two disasters occur: dividing by near-zero area blows up rounding error, and comparing against <code>R</code> introduces an unnecessary square root.
              </p>
              <p>
                The <strong>paraboloid lifting transform</strong> turns a quadratic circle test into a pure linear 3D half-space test — whose exact algebraic sign is a single division-free degree-4 polynomial!
              </p>
            </>
          ),
        },
        {
          id: 'geom-01-s2-2',
          title: 'Visualizing the Paraboloid Lifting Equivalence',
          subtitle: 'Any point strictly inside a 2D circle lifts strictly BELOW the plane passing through the lifted triangle.',
          tag: 'Visual Mental Model',
          visual: <ParaboloidLiftSvg />,
          notes: (
            <>
              <p>
                Look at the equation of a circle centered at <code>(u_x, u_y)</code> with radius <code>r</code>:
              </p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
                (x − u_x)² + (y − u_y)² = r² &nbsp;⇔&nbsp; (x² + y²) = 2u_x x + 2u_y y + (r² − u_x² − u_y²)
              </p>
              <p>
                Replacing <code>x² + y²</code> with <code>z</code> yields <code>z = Ax + By + C</code> — literally a <strong>flat plane in 3D!</strong>
              </p>
              <ul>
                <li>If <code>d</code> is <strong>inside</strong> the circle, <code>(d_x − u_x)² + (d_y − u_y)² &lt; r²</code>, so its bowl height <code>d_z</code> sits <strong>below</strong> the plane (green dot <code>d_in&apos;</code>).</li>
                <li>If <code>d</code> is <strong>outside</strong> the circle, its bowl height <code>d_z</code> sits <strong>above</strong> the plane (red dot <code>d_out&apos;</code>).</li>
              </ul>
            </>
          ),
        },
        {
          id: 'geom-01-s2-3',
          title: 'Hand-Worked Example: Testing Two Points Against a Right Triangle',
          subtitle: 'Take CCW triangle a=(0,0), b=(2,0), c=(0,2), whose circumcircle has center (1,1) and radius √2.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Reduced 3×3 InCircle Determinant (shifted by d)</div>
                <MathFormula
                  display
                  tex="\operatorname{incircle}(a,b,c,d) = \det \begin{pmatrix} a_x-d_x & a_y-d_y & (a_x-d_x)^2+(a_y-d_y)^2 \\ b_x-d_x & b_y-d_y & (b_x-d_x)^2+(b_y-d_y)^2 \\ c_x-d_x & c_y-d_y & (c_x-d_x)^2+(c_y-d_y)^2 \end{pmatrix}"
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--ok)' }}>Test 1: d₁ = (1, 1) (center of circle)</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginTop: '0.35rem', lineHeight: 1.6 }}>
                    a−d₁ = (−1, −1, <strong>2</strong>)<br />
                    b−d₁ = (+1, −1, <strong>2</strong>)<br />
                    c−d₁ = (−1, +1, <strong>2</strong>)<br />
                    Expand cofactor along column 3:<br />
                    row1: +2·[(1)(1) − (−1)(−1)] = <strong>0</strong><br />
                    row2: −2·[(−1)(1) − (−1)(−1)] = −2·(−2) = <strong>+4</strong><br />
                    row3: +2·[(−1)(−1) − (−1)(1)] = +2·(+2) = <strong>+4</strong><br />
                    Total = 0 + 4 + 4 = <strong>+8 &gt; 0 (INSIDE!)</strong>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--warn-soft)', borderColor: 'var(--warn-border)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--warn)' }}>Test 2: d₂ = (2, 2) (4th corner of square)</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginTop: '0.35rem', lineHeight: 1.6 }}>
                    a−d₂ = (−2, −2, <strong>8</strong>)<br />
                    b−d₂ = (0, −2, <strong>4</strong>)<br />
                    c−d₂ = (−2, 0, <strong>4</strong>)<br />
                    row1 minor: 0·0 − (−2)(−2) = −4 → 8(−4) = −32<br />
                    row2 minor: (−2)(0) − (−2)(−2) = −4 → −4(−4) = +16<br />
                    row3 minor: (−2)(−2) − 0(−2) = +4 → +4(+4) = +16<br />
                    Total = −32 + 16 + 16 = <strong>0 (CO-CIRCULAR!)</strong>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the 4th corner of a square <code>d₂ = (2, 2)</code> evaluates to <strong>exactly 0</strong>, proving all 4 vertices lie on the same circle!
              </p>
              <p>
                Also notice a crucial precision clue for Topic 1.2: <code>orient2d</code> multiplies <strong>2</strong> coordinate differences together (degree 2), whereas <code>incircle</code> multiplies <strong>4</strong> coordinate differences together (degree 4). That means if your input coordinates occupy <em>k</em> bits, exact <code>incircle</code> arithmetic needs up to <strong>4k bits</strong> — overflowing 64-bit integers as soon as coordinates exceed ~16 bits!
              </p>
            </>
          ),
        },
        {
          id: 'geom-01-s2-4',
          title: 'Degree Escalation & InCircle Check',
          subtitle: 'Why exact integer predicates require wider intermediates for higher-degree tests.',
          tag: 'Cost & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Algebraic Degree of Classic Predicates</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                      <th style={{ padding: '0.4rem' }}>Predicate</th>
                      <th style={{ padding: '0.4rem' }}>Dimension</th>
                      <th style={{ padding: '0.4rem' }}>Algebraic Degree</th>
                      <th style={{ padding: '0.4rem' }}>Exact Bits (if input = b bits)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem', fontFamily: 'var(--font-mono)' }}>orient2d</td>
                      <td style={{ padding: '0.4rem' }}>2D (3 pts)</td>
                      <td style={{ padding: '0.4rem' }}>2 (quadratic)</td>
                      <td style={{ padding: '0.4rem' }}>2b + 2</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem', fontFamily: 'var(--font-mono)' }}>orient3d</td>
                      <td style={{ padding: '0.4rem' }}>3D (4 pts)</td>
                      <td style={{ padding: '0.4rem' }}>3 (cubic)</td>
                      <td style={{ padding: '0.4rem' }}>3b + 3</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem', fontFamily: 'var(--font-mono)' }}>incircle</td>
                      <td style={{ padding: '0.4rem' }}>2D (4 pts)</td>
                      <td style={{ padding: '0.4rem' }}>4 (quartic)</td>
                      <td style={{ padding: '0.4rem' }}>4b + 4</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.4rem', fontFamily: 'var(--font-mono)' }}>insphere</td>
                      <td style={{ padding: '0.4rem' }}>3D (5 pts)</td>
                      <td style={{ padding: '0.4rem' }}>5 (quintic)</td>
                      <td style={{ padding: '0.4rem' }}>5b + 6</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <CheckQuestion
                prompt="You evaluate incircle(a, b, c, d) with a, b, c ordered CLOCKWISE (orient2d(a, b, c) < 0) and get a determinant of −24. Where is point d?"
                options={[
                  { id: 'a', label: 'Strictly OUTSIDE the circumcircle', detail: 'Assumes positive = inside regardless of triangle winding.' },
                  { id: 'b', label: 'Strictly ON the circumcircle', detail: 'Only determinant = 0 means co-circular.' },
                  { id: 'c', label: 'Strictly INSIDE the circumcircle', detail: 'CW winding negates the determinant, so −24 flips to +24.' },
                  { id: 'd', label: 'Undefined because InCircle requires a right triangle', detail: 'Works for any three non-collinear points.' },
                ]}
                correctId="c"
                explanation="Swapping two vertices reverses triangle winding from CCW to CW and negates the determinant sign. Since incircle(a,b,c,d) = −24 under CW order, swapping (b, c) restores CCW order and yields +24 > 0, meaning d is strictly inside the circle."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Always verify the winding order of <code>(a, b, c)</code> before calling <code>incircle</code>! In production geometry code (like Delaunay flip loops), passing a CW triangle silently inverts every edge flip and creates self-overlapping meshes or infinite flip cycles.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
