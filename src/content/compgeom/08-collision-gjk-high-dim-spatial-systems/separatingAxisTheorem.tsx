import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, StateTrace } from '@/primitives';

function SatProjectionSvg() {
  return (
    <svg
      viewBox="0 0 760 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Separating Axis Theorem projecting two convex polygons onto a candidate axis showing a clear gap versus overlap"
    >
      {/* Left: Separating axis found */}
      <rect x="14" y="12" width="356" height="204" rx="10" fill="var(--bg-code)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="192" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Gap Found =&gt; DEFINITELY Separated
      </text>
      <polygon points="68,84 148,72 158,128 78,140" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="112" y="110" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">A</text>
      <polygon points="222,74 302,94 274,142" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="266" y="112" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">B</text>
      {/* Separation line */}
      <line x1="190" y1="48" x2="190" y2="162" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />
      {/* Projection axis */}
      <line x1="48" y1="172" x2="334" y2="172" stroke="var(--text-muted)" strokeWidth="1.4" />
      <line x1="68" y1="172" x2="158" y2="172" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" />
      <line x1="222" y1="172" x2="302" y2="172" stroke="var(--purple)" strokeWidth="5" strokeLinecap="round" />
      <text x="190" y="190" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">gap &gt; 0 (early exit!)</text>
      <text x="192" y="206" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        One separating axis proves zero collision — stop immediately!
      </text>

      {/* Right: All axes overlap */}
      <rect x="390" y="12" width="356" height="204" rx="10" fill="var(--bg-code)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="568" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        All Axes Overlap =&gt; Colliding (MTV = min overlap)
      </text>
      <polygon points="468,78 564,68 572,130 476,140" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="514" y="110" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">A</text>
      <polygon points="540,86 648,74 622,140" fill="var(--danger-soft)" fillOpacity="0.65" stroke="var(--danger)" strokeWidth="2" />
      <text x="598" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">B</text>
      {/* Projection axis */}
      <line x1="424" y1="172" x2="710" y2="172" stroke="var(--text-muted)" strokeWidth="1.4" />
      <line x1="468" y1="172" x2="572" y2="172" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" />
      <line x1="540" y1="178" x2="648" y2="178" stroke="var(--danger)" strokeWidth="5" strokeLinecap="round" />
      <text x="556" y="164" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">overlap = 32</text>
      <text x="568" y="206" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Must test EVERY candidate normal; smallest overlap gives MTV
      </text>
    </svg>
  );
}

export const separatingAxisTheoremTopic: Topic = {
  id: 'separating-axis-theorem',
  number: '8.1',
  title: 'Broadphase Pipelines & Separating Axis Theorem (SAT)',
  summary:
    'From broadphase pruning (SAP/BVH/spatial hash) to exact convex polygon & 3D polyhedron narrowphase tests with Minimum Translation Vector (MTV).',
  status: 'ready',
  sections: [
    {
      id: 'sat-foundations',
      number: '8.1.1',
      title: 'Separating Axes, Edge Cross Products & Continuous Collision',
      depth: 'concept',
      summary: 'Two convex shapes are disjoint iff there exists a straight line (or plane in 3D) that casts non-overlapping shadows.',
      terms: ['Broadphase', 'Narrowphase', 'Sweep-and-Prune', 'SAT', 'MTV', 'Contact manifold', 'CCD'],
      slides: [
        {
          id: 'sat-primer',
          title: 'Two-Stage Collision Architecture: Broadphase → Narrowphase',
          subtitle: 'Never run O(n²) polygon tests when a frame has 16.6 ms to simulate 50,000 rigid bodies',
          tag: 'Pipeline Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>1. Broadphase (Find Candidate Pairs)</div>
                  <p style={{ margin: '4px 0 0', fontSize: 13 }}>
                    Replace every complex mesh with a cheap AABB. Use <strong>Sweep-and-Prune (SAP)</strong>, <strong>Dynamic BVH</strong>, or a <strong>Spatial Hash Grid</strong> to discard 99.9% of distant pairs quickly.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>2. Narrowphase (Exact Contact)</div>
                  <p style={{ margin: '4px 0 0', fontSize: 13 }}>
                    Test only overlapping AABB pairs using <strong>SAT</strong> (fast for boxes/low-poly meshes) or <strong>GJK + EPA</strong> (works for arbitrary convex shapes including capsules and spheres!).
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Separating Axis Theorem (Exact Statement)</div>
                  <p style={{ margin: 0, fontSize: 13 }}>
                    Two closed convex sets <MathFormula tex="A, B" /> are disjoint <strong>if and only if</strong> there exists a unit axis <MathFormula tex="\mathbf{u}" /> whose 1D projected intervals <MathFormula tex="[\min A\cdot\mathbf{u}, \max A\cdot\mathbf{u}]" /> and <MathFormula tex="[\min B\cdot\mathbf{u}, \max B\cdot\mathbf{u}]" /> do not overlap.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Finite Candidate Axes (2D vs. 3D!)">
                  In <strong>2D</strong>, test only the edge normals of <MathFormula tex="A" /> and <MathFormula tex="B" /> (<MathFormula tex="|E_A| + |E_B|" /> axes). In <strong>3D</strong>, face normals alone are <strong>NOT ENOUGH</strong>! You must also test every pairwise <strong>edge-edge cross product</strong> <MathFormula tex="\mathbf{e}_A \times \mathbf{e}_B" /> (for two boxes: <MathFormula tex="3 + 3 + 3 \times 3 = 15" /> unique axes!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of shining a flashlight behind two convex shapes onto a flat wall: if you can walk around them and spot <em>even one angle</em> where a strip of light separates their two shadows, they are guaranteed NOT touching!
              </p>
              <p>
                Why does 3D need the extra edge-edge cross products? Imagine two tilted bars crossing in mid-air like an `X` — every face normal projection overlaps, yet the axis perpendicular to both bars (<MathFormula tex="\mathbf{e}_A \times \mathbf{e}_B" />) reveals the vertical air gap between them!
              </p>
            </div>
          ),
          takeaway: 'In 2D, test |E_A|+|E_B| edge normals; in 3D, test face normals PLUS all edge-edge cross products e_A × e_B.',
        },
        {
          id: 'sat-visual',
          title: 'Visualizing 1D Interval Projections & Minimum Translation Vector',
          subtitle: 'Early-exit on the first gap; otherwise track the smallest overlap to push shapes cleanly apart',
          tag: 'Visual Diagram',
          visual: <SatProjectionSvg />,
          notes: (
            <div>
              <p>
                Notice how cleanly SAT serves physics engines like Box2D, Jolt, and PhysX: when two boxes collide, the axis with the <strong>smallest positive overlap</strong> immediately yields the <strong>Minimum Translation Vector (MTV)</strong> — the shortest push needed to resolve interpenetration!
              </p>
              <p>
                In 3D engines, engineers store the <strong>cached separating axis</strong> from the previous frame (`temporal coherence`): because objects move slightly each tick, checking the last frame&apos;s separating axis first rejects 90%+ of separated pairs in <strong>one dot-product loop</strong>!
              </p>
            </div>
          ),
          takeaway: 'Caching last frame’s separating axis makes SAT O(1) expected for temporally coherent non-colliding pairs.',
        },
        {
          id: 'sat-code',
          title: '2D SAT Test with MTV Extraction in Rust',
          subtitle: 'Watch for parallel/zero-length normals and degenerate shapes',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="2D Convex Polygon SAT Narrowphase"
              filename="sat2d.rs"
              language="rust"
              code={`fn sat_overlap(a: &[Vec2], b: &[Vec2]) -> Option<Vec2> {
    let mut min_overlap = f32::INFINITY;
    let mut best_axis = Vec2::ZERO;
    for poly in [a, b] {
        for i in 0..poly.len() {
            let e = poly[(i + 1) % poly.len()] - poly[i];
            let axis = Vec2::new(-e.y, e.x).normalize_or_zero();
            if axis == Vec2::ZERO { continue; }
            let (a0, a1) = project(a, axis);
            let (b0, b1) = project(b, axis);
            let overlap = a1.min(b1) - a0.max(b0);
            if overlap <= 0.0 {
                return None; // Separating axis found — early exit!
            }
            if overlap < min_overlap {
                min_overlap = overlap;
                best_axis = axis;
            }
        }
    }
    // Orient MTV to push B away from A's centroid:
    let dir = if (centroid(b) - centroid(a)).dot(best_axis) < 0.0 { -best_axis } else { best_axis };
    Some(dir * min_overlap)
}`}
              steps={[
                {
                  title: 'Compute outward edge normal',
                  lines: [4, 8],
                  explanation: 'Rotate edge vector (dx, dy) by 90 degrees to (-dy, dx) and normalize so overlap values compare on true Euclidean distance!',
                  tag: 'Axis',
                },
                {
                  title: 'Project intervals & early exit',
                  lines: [9, 14],
                  explanation: 'If a1.min(b1) - a0.max(b0) <= 0, the shadows have a gap (or barely kiss) and we immediately return None.',
                  tag: 'Early Exit',
                },
                {
                  title: 'Track MTV & fix sign',
                  lines: [15, 23],
                  explanation: 'Keep the smallest overlap axis and orient it from A toward B so applying MTV pushes shapes apart rather than deeper together!',
                  tag: 'MTV',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <Callout kind="pitfall" title="Bullet-Through-Paper Tunneling">
                Discrete SAT only checks positions at tick <MathFormula tex="t" /> and <MathFormula tex="t + \Delta t" />. A fast bullet can skip completely past a thin wall between frames! Fix with <strong>Continuous Collision Detection (CCD)</strong> — sweeping shapes over <MathFormula tex="[0, \Delta t]" /> or conservative advancement.
              </Callout>
            </div>
          ),
          takeaway: 'Always normalize candidate axes before comparing overlaps — otherwise longer edges bias the MTV direction.',
        },
        {
          id: 'sat-trace',
          title: 'Worked Projection Check: Two Axis-Aligned / Tilted Boxes',
          subtitle: 'Hand-compute projection intervals and exact overlap on candidate axes',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="2D SAT Hand Check: A = [0..4]×[0..3], B = [3..6]×[1..4]"
              columns={['Candidate Axis', 'Proj(A) / Proj(B)', 'Overlap Result']}
              steps={[
                {
                  label: '1. X-axis (1, 0)',
                  summary: 'Horizontal shadows overlap between x = 3 and x = 4.',
                  status: 'normal',
                  state: {
                    'Proj(A)': '[0, 4]',
                    'Proj(B)': '[3, 6]',
                    'Overlap': 'min(4, 6) - max(0, 3) = 4 - 3 = 1.0',
                  },
                },
                {
                  label: '2. Y-axis (0, 1)',
                  summary: 'Vertical shadows overlap between y = 1 and y = 3.',
                  status: 'normal',
                  state: {
                    'Proj(A)': '[0, 3]',
                    'Proj(B)': '[1, 4]',
                    'Overlap': 'min(3, 4) - max(0, 1) = 3 - 1 = 2.0',
                  },
                },
                {
                  label: '3. Select MTV',
                  summary: 'All unique axes overlap => collision! Choose minimum overlap (1.0 along +X).',
                  status: 'ok',
                  state: {
                    'Min overlap': '1.0 (axis (1, 0))',
                    'Sign check': 'centroid(B).x - centroid(A).x = 4.5 - 2.0 > 0 -> +X',
                    'MTV': '(+1.0, 0.0) pushes B cleanly out to x = 4!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how shifting <MathFormula tex="B" /> by `(+1.0, 0.0)` turns `B.x` into `[4..7]`, kissing `A.x = [0..4]` along a clean vertical contact edge with minimal displacement!
              </p>
            </div>
          ),
        },
        {
          id: 'sat-check',
          title: 'Concept Check: 3D SAT Axes',
          subtitle: 'Verify the exact number of unique axes for two 3D oriented bounding boxes',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="How many candidate separating axes must you test in the worst case for two arbitrary 3D Oriented Bounding Boxes (OBBs) using the Separating Axis Theorem?"
              options={[
                { id: 'a', label: '6 axes (the 3 face normals of A and 3 face normals of B)' },
                { id: 'b', label: '15 axes (3 face normals of A + 3 face normals of B + 3×3 edge-edge cross products)' },
                { id: 'c', label: '12 axes (one per edge of each box)' },
                { id: 'd', label: '36 axes (every face normal paired with every face normal)' },
              ]}
              correctId="b"
              explanation="Each 3D box has 3 unique face-normal directions (and 3 unique edge directions). SAT in 3D requires testing the 3 face normals of A, the 3 face normals of B, AND the 3 × 3 = 9 cross products between unique edge directions of A and B — totaling 15 axes."
            />
          ),
          notes: (
            <div>
              <p>
                For high-vertex-count convex hulls (e.g. 120 vertices), testing <MathFormula tex="O(E_A E_B)" /> edge-edge pairs explodes into thousands of checks — which is exactly why physics engines switch to <strong>GJK + EPA</strong> next!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
