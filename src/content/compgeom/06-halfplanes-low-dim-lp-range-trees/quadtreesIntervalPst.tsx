import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function TreeFamilySvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side diagrams of Quadtree adaptive 4-way split, Interval Tree stabbing query, and Priority Search Tree 3-sided query"
    >
      {/* Quadtree */}
      <rect x="14" y="12" width="232" height="196" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="130" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Quadtree (4-way split)</text>
      <rect x="52" y="48" width="156" height="128" fill="var(--bg-stage)" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="130" y1="48" x2="130" y2="176" stroke="var(--accent)" strokeWidth="1.3" />
      <line x1="52" y1="112" x2="208" y2="112" stroke="var(--accent)" strokeWidth="1.3" />
      {/* Subdivided NW */}
      <line x1="91" y1="48" x2="91" y2="112" stroke="var(--purple)" strokeWidth="1.2" />
      <line x1="52" y1="80" x2="130" y2="80" stroke="var(--purple)" strokeWidth="1.2" />
      <circle cx="70" cy="64" r="3" fill="var(--danger)" />
      <circle cx="110" cy="64" r="3" fill="var(--danger)" />
      <circle cx="72" cy="96" r="3" fill="var(--danger)" />
      <circle cx="170" cy="144" r="3" fill="var(--ok)" />
      <text x="130" y="196" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Depth ~ log(Δ/δ) (aspect ratio!)</text>

      {/* Interval Tree */}
      <rect x="264" y="12" width="232" height="196" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="380" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">Interval Tree (Stabbing)</text>
      <line x1="380" y1="48" x2="380" y2="172" stroke="var(--purple)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="380" y="182" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">x_mid</text>
      <line x1="312" y1="68" x2="432" y2="68" stroke="var(--ok)" strokeWidth="4" strokeLinecap="round" />
      <line x1="340" y1="90" x2="458" y2="90" stroke="var(--ok)" strokeWidth="4" strokeLinecap="round" />
      <line x1="296" y1="112" x2="358" y2="112" stroke="var(--text-faint)" strokeWidth="4" strokeLinecap="round" />
      <line x1="406" y1="134" x2="472" y2="134" stroke="var(--text-faint)" strokeWidth="4" strokeLinecap="round" />
      <line x1="354" y1="154" x2="418" y2="154" stroke="var(--ok)" strokeWidth="4" strokeLinecap="round" />
      <text x="380" y="196" textAnchor="middle" fontSize="10" fill="var(--text-muted)">O(n) space, O(log n + k) stab</text>

      {/* Priority Search Tree */}
      <rect x="514" y="12" width="232" height="196" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="630" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Priority Search Tree</text>
      <rect x="564" y="50" width="128" height="106" fill="var(--ok-soft)" fillOpacity="0.45" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 2" />
      <line x1="564" y1="50" x2="564" y2="156" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="564" y1="156" x2="692" y2="156" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="692" y1="50" x2="692" y2="156" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="628" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">3-sided query</text>
      <text x="628" y="117" textAnchor="middle" fontSize="9.5" fill="var(--ok)">[x1, x2] × [y1, +∞)</text>
      <circle cx="595" cy="136" r="4" fill="var(--ok)" />
      <circle cx="655" cy="84" r="4" fill="var(--ok)" />
      <circle cx="622" cy="169" r="3.5" fill="var(--text-faint)" />
      <text x="630" y="196" textAnchor="middle" fontSize="10" fill="var(--text-muted)">O(n) space, O(log n + k) query!</text>
    </svg>
  );
}

export const quadtreesIntervalPstTopic: Topic = {
  id: 'quadtrees-interval-pst',
  number: '6.4',
  title: 'Quadtrees, Octrees, Interval Trees & Priority Search Trees',
  summary:
    'Adaptive space-partitioning trees for games/AMR, centered interval stabbing in O(log n + k), and McCreight 3-sided linear-space queries.',
  status: 'ready',
  sections: [
    {
      id: 'quad-interval-pst',
      number: '6.4.1',
      title: 'Linear-Space Workhorses Beyond Full Range Trees',
      depth: 'internals',
      summary: 'Choosing the right lightweight geometric tree when O(n log n) space or static rebuilding is too expensive.',
      terms: ['Quadtree', 'Octree', 'Balanced quadtree', 'Interval tree', 'Priority Search Tree', 'Segment tree'],
      slides: [
        {
          id: 'tree-family-visual',
          title: 'Three Classic O(n)-Space Trees at a Glance',
          subtitle: 'Each sacrifices one degree of generality to hit strictly linear memory and blazing cache locality',
          tag: 'Visual Comparison',
          visual: <TreeFamilySvg />,
          notes: (
            <div>
              <p>
                <strong>Quadtrees (2D) / Octrees (3D):</strong> Recursively split square/cubic regions into 4 or 8 equal children whenever a cell holds more than a threshold of points. Dead simple for collision broadphase, 2D game maps, adaptive mesh refinement (AMR), and Barnes-Hut gravity! <em>Watch out:</em> depth depends on the <strong>spread</strong> <MathFormula tex="\Delta / \delta" /> (max distance / min distance), NOT just <MathFormula tex="n" /> — two points a nanometer apart inside a kilometer map cause huge depth!
              </p>
              <p>
                <strong>Interval Tree (Centered):</strong> Pick median endpoint <MathFormula tex="x_{\text{mid}}" />. Store all intervals crossing <MathFormula tex="x_{\text{mid}}" /> in two lists (sorted by left and right endpoint). Stabbing queries find every interval containing <MathFormula tex="q_x" /> in <strong><MathFormula tex="O(\log n + k)" /></strong> time and strictly <strong><MathFormula tex="O(n)" /> space</strong>!
              </p>
              <p>
                <strong>Priority Search Tree (McCreight):</strong> Simultaneously a <strong>max-heap on y</strong> and a <strong>BST on x</strong>! Handles any 3-sided query <MathFormula tex="[x_1, x_2] \times [y_1, +\infty)" /> in <strong><MathFormula tex="O(n)" /> space and <MathFormula tex="O(\log n + k)" /> time</strong> — and supports dynamic inserts/deletes in <MathFormula tex="O(\log n)" />!
              </p>
            </div>
          ),
          takeaway: 'Quadtrees adapt to empty space; Interval Trees answer O(log n + k) stabs; Priority Search Trees solve 3-sided queries in O(n) space.',
        },
        {
          id: 'quadtree-balance-internals',
          title: 'Balanced Quadtrees, Morton Codes & Linear Octrees',
          subtitle: 'How production CFD solvers, point-cloud engines, and GIS tiles avoid pointer chasing',
          tag: 'Internals',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2:1 Balance Invariant</div>
                  <p style={{ margin: '4px 0 0', fontSize: 13 }}>
                    For finite-element meshing and PDE solvers, enforce that any two edge-adjacent leaf squares differ in side length by <strong>at most a factor of 2</strong>. Enforcing balance expands total node count by only a constant factor (<MathFormula tex="O(m)" />)!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Linear (Pointerless) Quadtree</div>
                  <p style={{ margin: '4px 0 0', fontSize: 13 }}>
                    Drop heap pointers completely! Store only leaf cells in a flat sorted array keyed by <strong>Morton Z-order code</strong> (interleaved x,y bits) + depth level. Parent/neighbor lookup becomes bit-shifting!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <MetricChart
                  title="Typical Memory Footprint per 1M 2D Objects (Relative Index Size)"
                  defaultScale="linear"
                  items={[
                    { label: '2D Range Tree + Cascading', sublabel: 'O(n log n) aux arrays + bridges', value: 100, displayValue: '~480 MB', tone: 'danger' },
                    { label: 'Pointer Quadtree / Octree', sublabel: '4 or 8 child pointers/node', value: 36, displayValue: '~170 MB', tone: 'warn' },
                    { label: 'Interval / Priority Search Tree', sublabel: 'O(n) exact nodes', value: 18, displayValue: '~85 MB', tone: 'accent' },
                    { label: 'Linear Morton Quadtree (flat)', sublabel: 'Sorted uint64 leaf array', value: 6, displayValue: '~24 MB', tone: 'ok' },
                  ]}
                  footnote="Approximate order-of-magnitude memory footprint illustrating why linear flat arrays dominate cache-sensitive engines."
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Staff Decision Rule">
                  Need exact <strong>arbitrary 4-sided 2D box</strong> worst-case <MathFormula tex="O(\log n + k)" /> on static data? Use a <strong>Range Tree + Fractional Cascading</strong>. Need <strong>3-sided / skyline / dynamic time-window</strong>? Use a <strong>Priority Search Tree</strong>. Need <strong>overlapping intervals</strong>? Use an <strong>Interval Tree</strong> (or augmented Red-Black Tree for 1-hit overlap).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the huge difference between an <strong>Interval Tree</strong> and a <strong>Segment Tree</strong>:
              </p>
              <ul>
                <li><strong>Interval Tree:</strong> <MathFormula tex="O(n)" /> space, answers stabbing queries in <MathFormula tex="O(\log n + k)" />. (In CLRS, augmented RB-tree storing `max_high` returns one overlap in <MathFormula tex="O(\log n)" /> or all overlaps in <MathFormula tex="O(k \log n)" />.)</li>
                <li><strong>Segment Tree (computational geometry version):</strong> <MathFormula tex="O(n \log n)" /> space, splits every interval into <MathFormula tex="O(\log n)" /> elementary canonical segments — essential for rectangle union area and dynamic range-sum updates.</li>
              </ul>
            </div>
          ),
          takeaway: 'Linear Morton quadtrees slash pointer overhead by 7x while preserving fast neighbor lookup via bit manipulation.',
        },
        {
          id: 'ch6-check',
          title: 'Concept Check: Choosing the Right Tree',
          subtitle: 'Verify the exact query model and space bound for each structure',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You need to store n dynamic 2D points (timestamp x, latency y) and answer queries of the form 'all requests in time window [t1, t2] with latency >= L' in strictly O(n) space and O(log n + k) worst-case time. Which data structure fits EXACTLY?"
              options={[
                { id: 'a', label: 'Standard 2D Range Tree with Fractional Cascading' },
                { id: 'b', label: 'Centered Interval Tree' },
                { id: 'c', label: 'Region Quadtree' },
                { id: 'd', label: 'McCreight Priority Search Tree (BST on x, max-heap on y)' },
              ]}
              correctId="d"
              explanation="The query [t1, t2] x [L, +infinity) is a 3-sided orthogonal range query! A Priority Search Tree combines a BST on x and a max-heap on y in strictly O(n) space, achieving O(log n + k) worst-case queries and O(log n) dynamic insertions/deletions. (A 2D Range Tree takes O(n log n) space.)"
            />
          ),
          notes: (
            <div>
              <p>
                Great finish to Chapter 6! Next, Chapter 7 zooms into production disk-aligned and GPU-accelerated spatial indexing: balanced k-d/ball trees, R-Trees/R*-Trees, SAH/LBVH Morton BVHs, and Google S2 vs. Uber H3 global grids.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
