import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, StateTrace } from '@/primitives';

function KdVsBallSvg() {
  return (
    <svg
      viewBox="0 0 760 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of axis-aligned k-d tree splits and nested hyperspheres of a Ball Tree"
    >
      {/* k-d Tree */}
      <rect x="14" y="12" width="356" height="206" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="192" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">k-d Tree (Axis-Aligned Splits)</text>
      <rect x="48" y="48" width="288" height="142" fill="var(--bg-stage)" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Root X split */}
      <line x1="196" y1="48" x2="196" y2="190" stroke="var(--accent)" strokeWidth="2.2" />
      {/* Left Y split */}
      <line x1="48" y1="118" x2="196" y2="118" stroke="var(--purple)" strokeWidth="1.8" />
      {/* Right Y split */}
      <line x1="196" y1="102" x2="336" y2="102" stroke="var(--purple)" strokeWidth="1.8" />
      {/* Query + radius circle crossing split */}
      <circle cx="184" cy="112" r="34" fill="var(--danger-soft)" fillOpacity="0.32" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="184" cy="112" r="4" fill="var(--danger)" />
      <text x="172" y="106" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--danger)">q</text>
      {/* Candidate best */}
      <circle cx="155" cy="96" r="4.5" fill="var(--ok)" />
      <text x="192" y="206" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Must backtrack into right half if |q.x - split.x| &lt; best_dist!
      </text>

      {/* Ball Tree */}
      <rect x="390" y="12" width="356" height="206" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="568" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">Ball Tree (Nested Hyperspheres)</text>
      <circle cx="514" cy="122" r="66" fill="var(--accent-soft)" fillOpacity="0.35" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="496" cy="108" r="28" fill="var(--bg-stage)" fillOpacity="0.6" stroke="var(--purple)" strokeWidth="1.5" />
      <circle cx="536" cy="144" r="24" fill="var(--bg-stage)" fillOpacity="0.6" stroke="var(--purple)" strokeWidth="1.5" />
      <circle cx="642" cy="112" r="56" fill="var(--ok-soft)" fillOpacity="0.35" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="628" cy="100" r="22" fill="var(--bg-stage)" fillOpacity="0.6" stroke="var(--teal)" strokeWidth="1.5" />
      <circle cx="660" cy="134" r="18" fill="var(--bg-stage)" fillOpacity="0.6" stroke="var(--teal)" strokeWidth="1.5" />
      {/* Sample points */}
      <circle cx="492" cy="102" r="3" fill="var(--text)" />
      <circle cx="504" cy="116" r="3" fill="var(--text)" />
      <circle cx="536" cy="144" r="3" fill="var(--text)" />
      <circle cx="628" cy="96" r="3" fill="var(--text)" />
      <circle cx="662" cy="136" r="3" fill="var(--text)" />
      <text x="568" y="206" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Prune sphere B(c, r) when dist(q, c) - r &gt;= best_dist (works for any metric!)
      </text>
    </svg>
  );
}

export const kdAndBallTreesTopic: Topic = {
  id: 'kd-and-ball-trees',
  number: '7.1',
  title: 'Balanced k-d Trees & Metric Ball Trees',
  summary:
    'Alternating-axis median splits, nearest-neighbor branch-and-bound pruning, Ball Trees for non-axis-aligned metrics, and why exact trees stall above d ~ 20.',
  status: 'ready',
  sections: [
    {
      id: 'kd-ball-foundations',
      number: '7.1.1',
      title: 'k-d Tree Splits, NN Backtracking & Ball Tree Pruning',
      depth: 'concept',
      summary: 'Two compact O(n)-space trees that turn brute-force nearest-neighbor scans into logarithmic lookups in low dimensions.',
      terms: ['k-d tree', 'Median split', 'Branch-and-bound', 'Ball tree', 'Triangle inequality'],
      slides: [
        {
          id: 'kd-primer',
          title: 'What Is a k-d Tree — and When Does It Beat Linear Scan?',
          subtitle: 'Cycle through coordinate axes x, y, z, ... splitting at the median so depth stays strictly ceil(log2 n)',
          tag: 'Vocabulary Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">k-d Tree Construction (Static Bulk Build)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 6, fontSize: 13 }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>Axis selection:</strong> Alternate <MathFormula tex="\text{axis} = \text{depth} \bmod d" /> (or pick the axis with widest spread/variance for better aspect ratios).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Build cost:</strong> Using `nth_element` (quickselect median), partitioning each level takes <MathFormula tex="O(n)" /> — total build is <strong><MathFormula tex="O(n \log n)" /></strong> and space is strictly <strong><MathFormula tex="O(n)" /></strong>.
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)', fontSize: 13 }}>
                  <strong>Range query worst case:</strong> A rectangular query box <MathFormula tex="R" /> intersects at most <MathFormula tex="O(n^{1 - 1/d})" /> subtrees! In 2D that is <MathFormula tex="O(\sqrt{n} + k)" /> — far worse than a Range Tree&apos;s <MathFormula tex="O(\log n + k)" />, yet with zero extra memory overhead.
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Curse of Dimensionality Threshold">
                  For exact nearest-neighbor search in dimension <MathFormula tex="d" />, a query hypersphere in a unit hypercube overlaps nearly <em>every</em> splitting plane once <MathFormula tex="d \gtrsim 16\text{–}20" /> (or <MathFormula tex="n < 2^d" />). That&apos;s when systems switch to approximate graphs like <strong>HNSW</strong> or <strong>IVF-PQ</strong>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how a k-d tree shines in <strong>2D, 3D, and 4D</strong>: robotics LiDAR point clouds (`PCL`, `scipy.spatial.KDTree`), photon mapping, and astronomy star catalogs routinely answer millions of nearest-neighbor queries per second.
              </p>
              <p>
                Why doesn&apos;t `k-d` scale to 768-D LLM embeddings? Even if you split 1 million points 20 times, you only split each of the 768 axes <em>zero</em> times on average — so the query ball touches both children on almost every node!
              </p>
            </div>
          ),
          takeaway: 'k-d trees use O(n) space and O(log n) avg NN in low dimensions, but degenerate toward linear scan above d ~ 16–20.',
        },
        {
          id: 'kd-ball-visual',
          title: 'k-d Tree vs. Ball Tree: Boxes vs. Metric Spheres',
          subtitle: 'Ball Trees handle Haversine earth distances, curved manifolds, and high-aspect correlated clusters cleanly',
          tag: 'Visual Comparison',
          visual: <KdVsBallSvg />,
          notes: (
            <div>
              <p>
                Look at the pruning rule in both trees! On the left (k-d tree), query point <MathFormula tex="q" /> descends into the left subtree first and finds a green candidate at distance `best_dist`. Before skipping the right subtree, it checks the perpendicular gap to the splitting wall: <MathFormula tex="|q_{\text{axis}} - \text{split}_{\text{axis}}| < \text{best\_dist}" />. Because the red dashed circle crosses the blue wall, we <strong>must backtrack</strong>!
              </p>
              <p>
                On the right (Ball Tree), each node stores a centroid <MathFormula tex="c" /> and radius <MathFormula tex="r" /> covering its points. By the <strong>triangle inequality</strong>, no point inside ball <MathFormula tex="B(c, r)" /> can be closer to <MathFormula tex="q" /> than <MathFormula tex="d(q, c) - r" />. That works in <em>any metric space</em> (Euclidean, Manhattan, Haversine, cosine distance)!
              </p>
            </div>
          ),
          takeaway: 'Ball Trees generalize k-d trees to arbitrary metric spaces using the triangle inequality d(q, p) >= d(q, c) - r.',
        },
        {
          id: 'kd-nn-code',
          title: 'Nearest-Neighbor Branch-and-Bound in Python',
          subtitle: 'Visit the closer child FIRST so best_dist shrinks fast and prunes the far branch',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="k-d Tree Exact Nearest-Neighbor Search"
              filename="kdtree_nn.py"
              language="python"
              code={`def nn_search(node, q, best):
    if node is None:
        return best
    d = dist_sq(node.pt, q)
    if d < best[0]:
        best = (d, node.pt)
    diff = q[node.axis] - node.pt[node.axis]
    near, far = (node.left, node.right) if diff < 0 else (node.right, node.left)
    best = nn_search(near, q, best)
    # Compare SQUARED gap to avoid expensive sqrt inside tight inner loop!
    if diff * diff < best[0]:
        best = nn_search(far, q, best)
    return best`}
              steps={[
                {
                  title: 'Visit the near side first',
                  lines: [7, 9],
                  explanation: 'Always descend into the side containing query q first. Tightening best[0] early maximizes pruning of the far subtree.',
                  tag: 'Greedy Order',
                },
                {
                  title: 'Exact squared-distance pruning',
                  lines: [10, 12],
                  explanation: 'Compare diff * diff < best[0] (squared distance) instead of calling sqrt(). Zero precision loss and noticeably faster on hot paths.',
                  tag: 'Prune Test',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the pruning condition handles ties: use <code className="mono">&lt;</code> (strict) when you want any single nearest neighbor, and <code className="mono">&lt;=</code> when you want all tied equidistant points or exact k-NN verification.
              </p>
            </div>
          ),
          takeaway: 'Comparing squared axis-gap against squared best distance eliminates sqrt() while keeping pruning exact.',
        },
        {
          id: 'kd-check',
          title: 'Concept Check: k-d Tree Backtracking',
          subtitle: 'Verify the exact pruning condition for nearest-neighbor search',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="While running exact nearest-neighbor search in a 2D k-d tree, you finish searching the near child of a node split vertically at x = 10. Your query is q = (8, 5), and your current best candidate distance is 3.5. Can you prune the far (right) child?"
              options={[
                { id: 'a', label: 'No — perpendicular distance |8 - 10| = 2.0 < 3.5, so a closer point could lie in the right child' },
                { id: 'b', label: 'Yes — q is strictly left of x = 10, so the right child can never contain a closer point' },
                { id: 'c', label: 'Yes — as long as the node depth is even' },
                { id: 'd', label: 'Only if you divide the best distance by sqrt(2) first' },
              ]}
              correctId="a"
              explanation="The circle centered at q = (8, 5) with radius 3.5 reaches all the way to x = 11.5, crossing the splitting plane at x = 10 (distance 2.0 < 3.5). Therefore we must backtrack into the far child to preserve exactness."
            />
          ),
          notes: (
            <div>
              <p>
                Remember the classic difference between <strong>exact</strong> k-d NN and <strong>BBF (Best-Bin-First)</strong> approximate k-d NN: BBF caps the number of backtracks (e.g. 200 nodes) to trade a tiny recall drop for huge speedups in moderate dimensions!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'kd-backtrack-trace',
      number: '7.1.2',
      title: 'Step-by-Step NN Backtracking Trace',
      depth: 'mechanism',
      summary: 'Watch best_dist shrink on the near branch and either trigger or skip backtracking on the far branch.',
      terms: ['Backtracking', 'Near branch', 'Far branch', 'Pruning plane'],
      slides: [
        {
          id: 'kd-trace',
          title: 'Worked Trace: Exact NN Query on a 2D k-d Tree',
          subtitle: 'Query q = (7, 4) over a balanced 5-point tree',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="k-d Tree NN Backtracking Trace: q = (7, 4)"
              columns={['Node Visited', 'Distance to q', 'Branch Decision']}
              steps={[
                {
                  label: '1. Root (5, 5) [x-split]',
                  summary: 'dist² = (7-5)² + (4-5)² = 5. q.x = 7 >= 5, so go RIGHT first.',
                  status: 'normal',
                  state: {
                    'best_dist²': '5 (point (5,5))',
                    'diff (q.x - 5)': '+2 -> diff² = 4',
                    'Near child': 'Right subtree (x >= 5)',
                  },
                },
                {
                  label: '2. Node (8, 6) [y-split]',
                  summary: 'dist² = (7-8)² + (4-6)² = 5 (tie). q.y = 4 < 6, go LEFT (lower) first.',
                  status: 'normal',
                  state: {
                    'best_dist²': '5',
                    'diff (q.y - 6)': '-2 -> diff² = 4',
                    'Near child': 'Left subtree (y < 6)',
                  },
                },
                {
                  label: '3. Leaf (7.2, 3.8)',
                  summary: 'dist² = 0.04 + 0.04 = 0.08! Massive improvement!',
                  status: 'ok',
                  state: {
                    'best_dist²': '0.08 (point (7.2, 3.8))',
                    'Check parent y=6': 'diff² = 4 >= 0.08 -> PRUNE upper branch!',
                    'Check root x=5': 'diff² = 4 >= 0.08 -> PRUNE entire left tree!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Finding `(7.2, 3.8)` early immediately crushed `best_dist²` from `5` down to `0.08`, allowing both ancestor backtracks to prune cleanly on the way back up the call stack!
              </p>
            </div>
          ),
          takeaway: 'Tightening best_dist on the near branch turns almost every far-branch check into an instant prune in low dimensions.',
        },
      ],
    },
  ],
};
