import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function HalfPlaneSvg() {
  return (
    <svg
      viewBox="0 0 760 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Four directed half-planes whose intersection forms a convex feasible polygon and polar-angle deque order"
    >
      {/* Left: Feasible polygon */}
      <rect x="14" y="12" width="356" height="206" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="192" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Directed Half-Planes (keep LEFT side)
      </text>
      {/* Feasible convex quad */}
      <polygon points="122,74 268,66 286,158 140,174" fill="var(--ok-soft)" fillOpacity="0.65" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="202" y="126" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Feasible</text>
      <text x="202" y="142" textAnchor="middle" fontSize="10.5" fill="var(--ok)">∩ H_i</text>

      {/* Half-plane lines extending beyond */}
      <line x1="88" y1="76" x2="320" y2="62" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="322" y="64" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">H1</text>

      <line x1="258" y1="42" x2="300" y2="196" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="304" y="192" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">H2</text>

      <line x1="322" y1="154" x2="88" y2="180" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="72" y="182" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">H3</text>

      <line x1="148" y1="196" x2="112" y2="48" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="106" y="48" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--teal)">H4</text>

      {/* Redundant half-plane */}
      <line x1="56" y1="48" x2="328" y2="48" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="192" y="46" textAnchor="middle" fontSize="9.5" fill="var(--danger)">redundant H5 (never touches ∩ H_i)</text>

      {/* Right: Three outcome cases */}
      <rect x="390" y="12" width="356" height="206" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="568" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Three Possible Intersection Outcomes
      </text>
      <rect x="410" y="54" width="96" height="126" rx="6" fill="var(--bg-stage)" stroke="var(--ok-border)" />
      <polygon points="434,88 482,82 486,126 442,134" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="458" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Bounded</text>
      <text x="458" y="173" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">convex k-gon</text>

      <rect x="520" y="54" width="96" height="126" rx="6" fill="var(--bg-stage)" stroke="var(--warn-border)" />
      <path d="M 542 64 L 542 128 L 594 128 L 594 64" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="568" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Unbounded</text>
      <text x="568" y="173" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">add big BBox</text>

      <rect x="630" y="54" width="96" height="126" rx="6" fill="var(--bg-stage)" stroke="var(--danger-border)" />
      <line x1="646" y1="86" x2="710" y2="86" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="678" y="79" textAnchor="middle" fontSize="9" fill="var(--danger)">keep above ↑</text>
      <line x1="646" y1="126" x2="710" y2="126" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="678" y="139" textAnchor="middle" fontSize="9" fill="var(--danger)">keep below ↓</text>
      <text x="678" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">Empty</text>
      <text x="678" y="173" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">infeasible LP</text>

      <text x="568" y="202" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Sort directed normals by polar angle θ ∈ (-π, π], sweep with a deque in O(n)
      </text>
    </svg>
  );
}

export const halfPlaneIntersectionTopic: Topic = {
  id: 'half-plane-intersection',
  number: '6.1',
  title: 'Half-Plane Intersection: Divide & Conquer vs. Sort-and-Deque',
  summary:
    'Intersecting n linear inequalities in O(n log n) time, duality to convex hulls, polygon kernels, and handling unbounded/degenerate inputs.',
  status: 'ready',
  sections: [
    {
      id: 'hpi-foundations',
      number: '6.1.1',
      title: 'Half-Planes, Feasible Convex Regions & D&C Intersection',
      depth: 'concept',
      summary: 'Why every feasible region of 2D linear constraints is convex, and how splitting in half merges in linear time.',
      terms: ['Half-plane', 'Feasible region', 'Polygon kernel', 'Star-shaped polygon', 'Angular deque'],
      slides: [
        {
          id: 'hpi-vocab',
          title: 'What Is Half-Plane Intersection?',
          subtitle: 'Every linear inequality ax + by <= c slices the entire plane in half — keep the surviving region',
          tag: 'Vocabulary Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Core Terms</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 6, fontSize: 13 }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>Half-plane <MathFormula tex="H_i" />:</strong> Represented by a directed line <MathFormula tex="p_i \to p_i + d_i" /> keeping everything to its <strong>left</strong> (cross product <MathFormula tex="\ge 0" />).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Intersection <MathFormula tex="\bigcap H_i" />:</strong> Always convex (intersection of convex sets is convex), with at most <MathFormula tex="n" /> edges.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Polygon kernel:</strong> All interior points that can &ldquo;see&rdquo; every edge of a simple polygon — computed by intersecting its inward-facing edge half-planes!
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Bounding box trick:</strong> Pre-insert 4 huge box half-planes (<MathFormula tex="\pm M" />) so unbounded rays become clean finite polygon vertices.
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Dual Connection to Chapter 5">
                  Split half-planes into <em>upper</em> (<MathFormula tex="y \le m_i x + b_i" />) and <em>lower</em> (<MathFormula tex="y \ge m_i x + b_i" />). By point-line duality, the upper boundary of <MathFormula tex="\bigcap H_i" /> is just the <strong>lower convex hull</strong> of the dual points!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)', fontSize: 13 }}>
                  <strong>Classic O(n log n) D&amp;C Recurrence:</strong> Split <MathFormula tex="n" /> half-planes into two halves of <MathFormula tex="n/2" />, recursively compute convex regions <MathFormula tex="C_1, C_2" />, and intersect two convex polygons in <MathFormula tex="O(n)" /> time (via vertical slab scan or rotating calipers): <MathFormula tex="T(n) = 2T(n/2) + O(n) = O(n \log n)" />.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Half-plane intersection is the exact geometric backbone of 2D robotics visibility, camera frustum clipping, linear programming feasibility, and Voronoi cell construction (each Voronoi cell is the intersection of <MathFormula tex="n-1" /> bisector half-planes).
              </p>
              <p>
                While <strong>Divide &amp; Conquer</strong> gives a clean theoretical <MathFormula tex="O(n \log n)" /> bound with zero assumptions on polar angles, most competitive-programming and production 2D engines use the <strong>polar-angle sort + double-ended queue (deque)</strong> algorithm because it is ~25 lines of branch-light code and runs with tiny cache overhead!
              </p>
            </div>
          ),
          takeaway: 'Intersecting n half-planes produces a convex region with <= n edges in O(n log n) via D&C or polar-angle deque.',
        },
        {
          id: 'hpi-visual',
          title: 'Visualizing Redundant Constraints & Outcome Cases',
          subtitle: 'Parallel half-planes with opposite directions produce empty feasibility — always guard the deque pop order',
          tag: 'Visual Diagram',
          visual: <HalfPlaneSvg />,
          notes: (
            <div>
              <p>
                Look at the dashed red line <MathFormula tex="H_5" /> on the left. Because <MathFormula tex="H_1" /> sits strictly closer to the feasible interior with a similar angle, <MathFormula tex="H_5" /> is <strong>redundant</strong> — it never appears on the boundary of the final convex polygon.
              </p>
              <p>
                On the right, notice the three possible outcomes: a bounded convex <MathFormula tex="k" />-gon, an unbounded region (which a finite bounding box turns into a polygon clipped against <MathFormula tex="\pm M" />), or the <strong>empty set</strong> when constraints contradict each other.
              </p>
            </div>
          ),
          takeaway: 'Pre-inserting 4 bounding-box half-planes cleanly eliminates unbounded-ray special cases.',
        },
        {
          id: 'hpi-worked-trace',
          title: 'Worked Deque Trace: Intersecting 5 Half-Planes',
          subtitle: 'Watch the double-ended queue pop obsolete back and front lines in amortized O(1) each',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="Polar-Angle Deque Trace (keep LEFT of each directed line)"
              columns={['Queue State', 'Action / Intersection Check', 'Status']}
              steps={[
                {
                  label: '1. Sort by angle θ',
                  summary: 'Sort half-planes by direction vector angle in (-π, π]. Deduplicate parallel same-direction lines keeping the tightest (innermost) one.',
                  status: 'normal',
                  state: {
                    'Order': 'H1 (0°), H2 (90°), H3 (180°), H4 (225°), H5 (-90°)',
                    'Parallel dedup': 'Keep innermost line if direction vectors match',
                    'Deque': '[ ]',
                  },
                },
                {
                  label: '2. Push H1, H2, H3',
                  summary: 'First three lines form corners p12 = H1∩H2 and p23 = H2∩H3.',
                  status: 'normal',
                  state: {
                    'Deque': '[ H1, H2, H3 ]',
                    'Check p12 in H3?': 'YES (p12 is left of H3)',
                    'Corners': 'p12, p23',
                  },
                },
                {
                  label: '3. Insert H4 (cuts off p23!)',
                  summary: 'Intersection p23 lies strictly RIGHT (outside) of H4, so pop H3 from back!',
                  status: 'fault',
                  state: {
                    'Check p23 in H4?': 'NO — outside! Pop H3 from back',
                    'New back corner': 'p24 = H2 ∩ H4',
                    'Deque': '[ H1, H2, H4 ]',
                  },
                },
                {
                  label: '4. Final wrap cleanup',
                  summary: 'After pushing H5, verify back corner against front line H1 AND front corner against back line H5.',
                  status: 'ok',
                  state: {
                    'Loop 1 (back vs front)': 'while len>=3 and outside(back_pt, front): pop_back()',
                    'Loop 2 (front vs back)': 'while len>=3 and outside(front_pt, back): pop_front()',
                    'Result': 'Closed CCW convex polygon (or empty if len < 3)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice Step 4! Skipping the final <strong>wrap-around cleanup</strong> (checking the back against the front <em>and</em> the front against the back) is the #1 bug in half-plane intersection implementations. Because the lines sweep in a full <MathFormula tex="360^\circ" /> circle, the very last lines can invalidate the very first lines pushed at the beginning!
              </p>
            </div>
          ),
          takeaway: 'Every line is pushed once and popped at most once, so the deque phase runs in strictly O(n) after the O(n log n) sort.',
        },
        {
          id: 'hpi-code',
          title: 'Production Sort-and-Deque Implementation in Rust',
          subtitle: 'Clean, zero-allocation inner loop using cross-product orientation tests',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Half-Plane Intersection Deque Pass (O(n) after angle sort)"
              filename="halfplane.rs"
              language="rust"
              code={`fn intersect_halfplanes(mut hp: Vec<HalfPlane>) -> Vec<Pt> {
    hp.sort_by(|a, b| a.angle.total_cmp(&b.angle));
    let mut dq: VecDeque<HalfPlane> = VecDeque::new();
    for h in hp {
        while dq.len() >= 2 && h.excludes(intersect(dq[dq.len()-2], dq[dq.len()-1])) {
            dq.pop_back();
        }
        while dq.len() >= 2 && h.excludes(intersect(dq[0], dq[1])) {
            dq.pop_front();
        }
        if let Some(last) = dq.back_mut() {
            if same_dir(last, &h) {
                if h.excludes(last.p) { *last = h; }
                continue;
            }
        }
        dq.push_back(h);
    }
    while dq.len() >= 3 && dq[0].excludes(intersect(dq[dq.len()-2], dq[dq.len()-1])) {
        dq.pop_back();
    }
    if dq.len() < 3 { return vec![]; }
    (0..dq.len()).map(|i| intersect(dq[i], dq[(i + 1) % dq.len()])).collect()
}`}
              steps={[
                {
                  title: 'Pop obsolete back & front edges',
                  lines: [5, 10],
                  explanation: 'Before pushing h, remove any existing corner strictly outside h. Because normals rotate CCW, excluded corners are contiguous at both ends.',
                  tag: 'Deque',
                },
                {
                  title: 'Merge parallel same-direction lines',
                  lines: [11, 16],
                  explanation: 'Two lines with identical angle never intersect; keep only the strictly tighter (innermost) half-plane to prevent division by zero!',
                  tag: 'Degeneracy',
                },
                {
                  title: 'Close the 360-degree loop',
                  lines: [19, 23],
                  explanation: 'Final wrap check eliminates stale tail edges clipped by dq[0]. If fewer than 3 edges remain, the intersection is empty.',
                  tag: 'Finalize',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Watch out for one subtle bug when two opposite-direction parallel lines (<MathFormula tex="\theta" /> and <MathFormula tex="\theta + \pi" />) have zero gap: checking <code className="mono">h.excludes</code> with a strict tolerance <code className="mono">&lt; -eps</code> decides whether zero-area slivers count as empty or degenerate segments!
              </p>
            </div>
          ),
          takeaway: 'Merging same-direction parallel lines prevents division by zero during intersection computation.',
        },
        {
          id: 'hpi-check',
          title: 'Concept Check: Half-Plane Intersection',
          subtitle: 'Verify complexity and wrap-around correctness',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Why does the polar-angle deque algorithm for half-plane intersection run in O(n) time after sorting, despite containing nested while loops?"
              options={[
                { id: 'a', label: 'The inner while loops never execute more than 2 iterations total' },
                { id: 'b', label: 'Each half-plane is pushed once and popped at most once, bounding total pops by n' },
                { id: 'c', label: 'Convex polygons in 2D can have at most sqrt(n) vertices' },
                { id: 'd', label: 'Floating-point rounding merges adjacent lines into a constant set' },
              ]}
              correctId="b"
              explanation="Classic amortized accounting: there are n pushes into the deque, and each pop permanently discards one half-plane from the deque. Therefore the total number of while-loop pop iterations across the entire algorithm is strictly at most n, making the sweep O(n) after the O(n log n) sort."
            />
          ),
          notes: (
            <div>
              <p>
                The exact same amortized push/pop bound proves Graham scan / Andrew&apos;s monotone chain convex hull runs in <MathFormula tex="O(n)" /> after sorting!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'hpi-dc-proof',
      number: '6.1.2',
      title: 'D&C Merge Proof & Complexity Comparison',
      depth: 'mechanism',
      summary: 'Vertical-slab O(n) intersection of two convex polygons completes the Divide & Conquer algorithm.',
      terms: ['Divide and conquer', 'Slab merge', 'Vertical trapezoid scan', 'Polygon kernel'],
      slides: [
        {
          id: 'hpi-dc-derivation',
          title: 'D&C Half-Plane Intersection: Recurrence & Proof',
          subtitle: 'Merging two convex polygons takes linear time with a simple left-to-right sweep',
          tag: 'Proof',
          visual: (
            <Derivation
              title="D&C Convex Polygon Intersection Complexity"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Base case',
                  tex: 'T(1) = O(1)',
                  note: 'A single half-plane clipped to a huge bounding box has 4 boundary edges.',
                },
                {
                  label: 'Split half-planes arbitrarily',
                  tex: 'H = H_1 \\cup H_2, \\quad |H_1| = \\lfloor n/2 \\rfloor,\\; |H_2| = \\lceil n/2 \\rceil',
                  note: 'No angle sorting required for the split!',
                },
                {
                  label: 'Linear-time convex polygon merge',
                  tex: 'C = C_1 \\cap C_2 \\quad \\text{in } O(|C_1| + |C_2|) = O(n)',
                  note: 'Split both convex polygons into upper & lower x-monotone chains; merge x-intervals in one left-to-right sweep keeping max(lower) <= min(upper).',
                },
                {
                  label: 'Master Theorem solution',
                  tex: 'T(n) = 2T(n/2) + O(n) = O(n \\log n)',
                  note: 'Matches the Omega(n log n) reduction lower bound from sorting!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the D&amp;C merge works: inside each vertical slab between consecutive x-coordinates of <MathFormula tex="C_1" /> and <MathFormula tex="C_2" />, both polygons are just two linear segments (an upper floor/ceiling pair). Finding where <MathFormula tex="\max(\text{lower}_1, \text{lower}_2) \le \min(\text{upper}_1, \text{upper}_2)" /> is a single 1D line-intersection test!
              </p>
            </div>
          ),
          takeaway: 'Splitting convex polygons into upper/lower x-monotone chains lets two polygons intersect in strictly linear O(n) time.',
        },
      ],
    },
  ],
};
