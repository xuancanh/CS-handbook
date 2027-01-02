import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { TrapezoidalPointLocLab } from './labs/TrapezoidalPointLocLab';

function TrapezoidalDagSvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Trapezoidal map on the left with vertical extensions and its corresponding history DAG with X-nodes, Y-nodes, and trapezoid leaf nodes on the right"
    >
      {/* Left: Trapezoidal Map */}
      <rect x="16" y="16" width="336" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="184" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Trapezoidal Map T(S) (Vertical Extensions)
      </text>
      {/* Extensions */}
      <line x1="94" y1="54" x2="94" y2="216" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="276" y1="54" x2="276" y2="216" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
      {/* Segment s1 */}
      <line x1="94" y1="158" x2="276" y2="112" stroke="var(--text)" strokeWidth="3" />
      <circle cx="94" cy="158" r="5" fill="var(--accent)" />
      <circle cx="276" cy="112" r="5" fill="var(--accent)" />
      <text x="82" y="162" textAnchor="end" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">p₁</text>
      <text x="286" y="116" textAnchor="start" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">q₁</text>
      <text x="184" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">s₁</text>
      {/* Labels */}
      <text x="54" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-muted)">Δ_L</text>
      <text x="184" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Δ_top</text>
      <text x="184" y="186" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">Δ_bot</text>
      <text x="314" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-muted)">Δ_R</text>

      {/* Right: Search DAG */}
      <rect x="372" y="16" width="372" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="558" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Search History DAG D (X-Nodes &amp; Y-Nodes)
      </text>
      {/* Edges */}
      <line x1="504" y1="78" x2="432" y2="118" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="504" y1="78" x2="576" y2="118" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="576" y1="138" x2="668" y2="178" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="576" y1="138" x2="532" y2="178" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="532" y1="198" x2="478" y2="212" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="532" y1="198" x2="594" y2="212" stroke="var(--border-strong)" strokeWidth="1.8" />
      {/* X-node p1 */}
      <circle cx="504" cy="72" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="504" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">p₁</text>
      {/* X-node q1 */}
      <circle cx="576" cy="128" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="576" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">q₁</text>
      {/* Y-node s1 */}
      <rect x="498" y="170" width="68" height="28" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <text x="532" y="188" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">s₁ (Y)</text>
      {/* Leaves */}
      <rect x="404" y="114" width="56" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="432" y="131" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">Δ_L</text>
      <rect x="640" y="168" width="56" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="668" y="185" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">Δ_R</text>
      <rect x="442" y="202" width="62" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="473" y="218" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Δ_top</text>
      <rect x="562" y="202" width="62" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="593" y="218" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">Δ_bot</text>
    </svg>
  );
}

function MinkowskiSumSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Minkowski sum of a square obstacle P and a triangle robot Q produces a dilated pentagon representing the forbidden C-space obstacle"
    >
      <rect x="16" y="14" width="728" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="380" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Minkowski Sum for Robotics C-Space: Obstacle P ⊕ (−Robot R)
      </text>
      {/* Square P */}
      <rect x="78" y="96" width="90" height="72" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.4" />
      <text x="123" y="137" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">P (4 edges)</text>
      {/* Plus symbol */}
      <text x="218" y="139" textAnchor="middle" fontSize="24" fontWeight="700" fill="var(--text-muted)">⊕</text>
      {/* Triangle -R */}
      <polygon points="274,158 342,158 308,92" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2.4" />
      <text x="308" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">−R (3)</text>
      {/* Equals */}
      <text x="394" y="139" textAnchor="middle" fontSize="24" fontWeight="700" fill="var(--text-muted)">=</text>
      {/* Resulting Minkowski sum (7-edge / 6-edge convex hull inflated shape) */}
      <polygon
        points="456,168 584,168 624,102 584,66 496,66 456,102"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="2.6"
      />
      <rect x="496" y="102" width="88" height="66" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="540" y="140" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Original P</text>
      <text x="646" y="128" fontSize="11" fontWeight="700" fill="var(--ok)">Inflated C-space</text>
      <text x="646" y="144" fontSize="10.5" fill="var(--text-muted)">≤ n + m edges!</text>
      <text x="380" y="194" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Plan a path for a 1-pixel POINT robot avoiding P ⊕ (−R) instead of a full polygon robot!
      </text>
    </svg>
  );
}

export const pointLocationAndMinkowskiTopic: Topic = {
  id: 'geom-04-pointloc-minkowski',
  number: '4.2',
  title: 'Trapezoidal Maps, Kirkpatrick DAG, Minkowski Sums & Lab',
  summary:
    'Answer planar point-in-polygon queries in O(log n) time and O(n) space, compare randomized DAG vs deterministic Kirkpatrick hierarchies, and compute Minkowski sums.',
  status: 'ready',
  sections: [
    {
      id: 'geom-04-s3-trapezoidal-dag',
      number: '4.2.1',
      title: 'Trapezoidal Maps & Randomized Search DAG',
      depth: 'internals',
      summary:
        'Decompose any planar subdivision into vertical trapezoids and maintain a history DAG supporting O(log n) expected queries in O(n) expected space.',
      terms: ['Trapezoidal Map', 'X-Node', 'Y-Node', 'History DAG', 'Point Location'],
      slides: [
        {
          id: 'geom-04-s3-1',
          title: 'The GPS Point-Location Problem & Vocabulary Primer',
          subtitle: 'Given a map with 100,000 non-crossing edges, answer "which country contains click q(x, y)?" in microseconds!',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Vertical walls from every endpoint turn arbitrary planar regions into simple trapezoids indexed by a shallow DAG.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Trapezoidal Map T(S)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      From every segment endpoint, shoot vertical rays <strong>up and down</strong> until hitting another segment (or bounding box). Maximum size: <strong>≤ 3n + 1</strong> trapezoids!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">X-Node &amp; Y-Node</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>X-node</strong> compares <code>q.x</code> left/right of an endpoint. <strong>Y-node</strong> uses <code>orient2d</code> to test whether <code>q</code> lies above or below a segment!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">History DAG D</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A rooted Directed Acyclic Graph (NOT a tree — leaves can have 2+ parents!) recording every split created during randomized insertion.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Expected Complexity Bounds (Mulmuley 1990 / Seidel 1991)">
                  For a <strong>random permutation</strong> of <code>n</code> non-crossing segments:
                  Expected Build = <strong>O(n log n)</strong> &nbsp;|&nbsp; Expected Space = <strong>O(n)</strong> &nbsp;|&nbsp; Expected Query = <strong>O(log n)</strong>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why not just use a vertical slab decomposition (one vertical wall across the entire map at every vertex)? Because <code>n</code> segments crossing <code>n</code> vertical slabs creates <strong>Θ(n²)</strong> regions — blowing up memory!
              </p>
              <p>
                A <strong>Trapezoidal Map</strong> stops each vertical wall at the <em>very first</em> segment it hits, keeping the total number of trapezoids strictly <strong>linear: ≤ 3n + 1</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'geom-04-s3-2',
          title: 'Visualizing T(S) and Its History DAG After Inserting Segment s₁',
          subtitle: 'Inserting one segment splits a single trapezoid leaf into a mini 3-node sub-DAG.',
          tag: 'Visual Mental Model',
          visual: <TrapezoidalDagSvg />,
          notes: (
            <>
              <p>
                Trace a query click <code>q = (180, 75)</code> down the DAG on the right:
              </p>
              <ol>
                <li>At X-node <code>p₁</code>: <code>q.x ≥ p₁.x</code> → branch right to <code>q₁</code>.</li>
                <li>At X-node <code>q₁</code>: <code>q.x ≤ q₁.x</code> → branch left to Y-node <code>s₁</code>.</li>
                <li>At Y-node <code>s₁</code>: <code>orient2d(p₁, q₁, q) &gt; 0</code> (above <code>s₁</code>) → land on leaf <strong>Δ_top</strong>!</li>
              </ol>
              <p>
                <strong>Why is it a DAG and not a tree?</strong> When a later segment cuts across multiple adjacent trapezoids, the surviving top/bottom trapezoid merges across the cut — so <em>two</em> old Y-nodes can point to the exact same new merged trapezoid leaf!
              </p>
            </>
          ),
        },
        {
          id: 'geom-04-s3-3',
          title: 'Backwards Analysis: Why Expected Query Depth Is O(log n)',
          subtitle: 'Bound the probability that segment s_r changed the trapezoid containing a fixed query point q.',
          tag: 'Proof & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Expected Search Path Length for Query Point q"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Max path increase when inserting segment s_r',
                    tex: '\\Delta \\text{depth}(q) \\le 3 \\cdot \\mathbf{1}[\\Delta_r(q) \\ne \\Delta_{r-1}(q)]',
                    note: 'A single segment adds at most 3 new internal nodes along q’s path (p_r, q_r, s_r).',
                  },
                  {
                    label: 'Probability s_r defines the boundary of trapezoid Δ_r(q)',
                    tex: '\\Pr[\\Delta_r(q) \\ne \\Delta_{r-1}(q)] \\le \\frac{4}{r}',
                    note: 'Every trapezoid Δ_r(q) is uniquely determined by at most 4 segments (top, bottom, left-endpoint, right-endpoint)!',
                  },
                  {
                    label: 'Linearity of expectation over r = 1 … n',
                    tex: '\\mathbb{E}[\\text{depth}(q)] \\le \\sum_{r=1}^{n} 3 \\cdot \\frac{4}{r} = 12 H_n = O(\\log n)',
                    note: 'Even for the worst-case query point q, the expected depth is O(log n) — and with high probability O(log n) over ALL possible queries simultaneously!',
                  },
                ]}
              />
              <CheckQuestion
                prompt="In a randomized incremental trapezoidal map, why can inserting segments in their natural LEFT-TO-RIGHT sorted order be catastrophic?"
                options={[
                  { id: 'a', label: 'Sorted order can create a skewed O(n)-deep DAG chain, degrading queries to O(n)', detail: 'Just like inserting sorted keys into an unbalanced BST!' },
                  { id: 'b', label: 'Left-to-right order causes vertical walls to disappear', detail: 'False — the final map geometry is order-independent.' },
                  { id: 'c', label: 'Y-nodes stop working on sorted segments', detail: 'orient2d works in any insertion order.' },
                  { id: 'd', label: 'The DAG stops being acyclic', detail: 'DAG only ever points from older nodes to newer nodes.' },
                ]}
                correctId="a"
                explanation="Randomizing the insertion permutation is mandatory! Deterministic sorted order acts like an unbalanced BST, building a linear chain of depth Θ(n) and Θ(n²) total space. If depth exceeds c·log n during build, simply reshuffle and rebuild."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <strong>trapezoidal decomposition</strong> connects back to Section 4.1: Seidel&apos;s famous <code>O(n log* n)</code> polygon triangulation algorithm builds a trapezoidal map directly on the polygon&apos;s edges!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'geom-04-s4-kirkpatrick-minkowski',
      number: '4.2.2',
      title: 'Kirkpatrick DAG, Minkowski Sums & Interactive Lab',
      depth: 'sota',
      summary:
        'Achieve worst-case deterministic O(log n) point location with Kirkpatrick’s triangle hierarchy, compute C-space obstacles via Minkowski sums, and explore both live.',
      terms: ['Kirkpatrick Hierarchy', 'Independent Set', 'Minkowski Sum', 'C-Space', 'GJK / EPA'],
      slides: [
        {
          id: 'geom-04-s4-1',
          title: 'Kirkpatrick’s Deterministic Hierarchy (1983)',
          subtitle: 'Worst-case O(log n) query, O(n) space, zero randomization — peel off low-degree vertices layer by layer!',
          tag: 'Deterministic Optimum',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">How Kirkpatrick Builds O(log n) Layers</div>
                <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  <li>Triangulate the planar subdivision inside one huge bounding triangle <code>T₀</code>.</li>
                  <li>Find an <strong>independent set</strong> <code>I</code> of non-adjacent interior vertices with degree <strong>≤ 8</strong>. By Euler&apos;s formula (average degree &lt; 6), at least a constant fraction <code>|I| ≥ n/18</code> of vertices qualify!</li>
                  <li>Delete every vertex in <code>I</code> and <strong>retriangulate</strong> each tiny constant-size hole (≤ 8 edges → ≤ 6 new triangles).</li>
                  <li>Connect each new coarser triangle as a DAG <strong>parent</strong> of only the old triangles it overlaps (constant out-degree!). Repeat until only <code>T₀</code> remains — <strong>O(log n) layers!</strong></li>
                </ol>
              </div>
              <Callout kind="invariant" title="Query vs Constant-Factor Trade-Off">
                Kirkpatrick achieves <em>strict worst-case</em> <code>O(log n)</code> queries and <code>O(n)</code> space, though its constant factor (~45 log n) is higher than randomized trapezoidal maps (~12 log n), making trapezoidal DAGs and R-trees more popular in practice.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why we demand <strong>degree ≤ 8</strong> and <strong>non-adjacency</strong>: deleting an independent set means no two holes touch, and retriangulating each hole touches only <code>≤ 6</code> old triangles — giving every DAG node constant branching factor!
              </p>
            </>
          ),
        },
        {
          id: 'geom-04-s4-2',
          title: 'Minkowski Sums: Shrinking a Robot to a Single Point!',
          subtitle: 'Define P ⊕ Q = { p + q : p ∈ P, q ∈ Q } — the fundamental primitive of robotics motion planning and collision detection.',
          tag: 'Visual Mental Model',
          visual: <MinkowskiSumSvg />,
          notes: (
            <>
              <p>
                Suppose a triangular robot <code>R</code> must navigate around a square obstacle <code>P</code> without colliding. Testing if translated robot <code>R + t</code> touches <code>P</code> is mathematically equivalent to asking whether the single point <code>t</code> lies inside the inflated obstacle <strong>P ⊕ (−R)</strong>!
              </p>
              <p>
                For two <strong>convex</strong> polygons with <code>n</code> and <code>m</code> edges, computing <code>P ⊕ Q</code> takes strictly <strong>O(n + m)</strong> time: simply take the CCW edge vectors of <code>P</code> and <code>Q</code>, merge them sorted by polar angle (just like mergesort!), and chain them head-to-tail!
              </p>
            </>
          ),
        },
        {
          id: 'geom-04-s4-3',
          title: 'Hand-Worked Convex Minkowski Sum & 2024–2026 SOTA',
          subtitle: 'Edge-vector merge example plus how modern physics engines bypass explicit Minkowski sums with GJK.',
          tag: 'Worked Example & SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Hand-Worked Edge Merge: Unit Square P ⊕ Right Triangle Q</div>
                <MathFormula
                  display
                  tex="E(P) = \{(1,0),\,(0,1),\,(-1,0),\,(0,-1)\}, \quad E(Q) = \{(1,0),\,(-1,1),\,(0,-1)\}"
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55, textAlign: 'center' }}>
                  Merge by CCW angle (combining parallel vectors!): <code>(2,0) → (0,1) → (−1,1) → (−1,0) → (0,−2)</code>.<br />
                  Starting from bottom-most sum vertex <code>p₀ + q₀</code>, walking those 5 vectors produces the exact <strong>pentagon P ⊕ Q</strong>!
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Non-Convex Warning</div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    If <code>P</code> or <code>Q</code> is <em>non-convex</em>, <code>P ⊕ Q</code> can have <strong>Θ(n²m²)</strong> complexity! Standard recipe: decompose both into convex pieces/triangles, compute pairwise <code>O(n+m)</code> sums, and take their <strong>Boolean Union</strong> (Chapter 3!).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2024–2026 SOTA Landscape</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li><strong><code>parry</code> / <code>rapier</code> / Jolt Physics</strong>: Never materialize <code>P ⊕ (−Q)</code> — query extreme support points on demand via <strong>GJK/EPA</strong>!</li>
                    <li><strong>CGAL <code>Trapezoidal_map_2</code></strong>: Exact Ric-based point location with dynamic insert/delete.</li>
                    <li><strong>H3 / S2 / Flatbush R-trees</strong>: Spatial grids + packed BVHs beating pointer-heavy DAGs via L1 cache locality.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>GJK</strong> (Gilbert–Johnson–Keerthi) avoids building the Minkowski difference explicitly: testing whether <code>P</code> intersects <code>Q</code> is just testing whether the origin <code>(0, 0)</code> lies inside <code>P ⊕ (−Q)</code>!
              </p>
            </>
          ),
        },
        {
          id: 'geom-04-s4-4',
          title: 'Quick Check: Convex Minkowski Sum Complexity',
          subtitle: 'Verify the tight edge-count bound for summing two convex polygons.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You compute the Minkowski sum P ⊕ Q of a convex n-gon P and a convex m-gon Q in 2D using CCW edge-vector merging. What is the maximum number of vertices of P ⊕ Q and the optimal runtime?"
              options={[
                { id: 'a', label: 'At most n + m vertices in O(n + m) time', detail: 'Every edge of P ⊕ Q is a vector from E(P) or E(Q) (merged if parallel)!' },
                { id: 'b', label: 'At most n · m vertices in O(n · m) time', detail: 'Only happens for non-convex polygons (up to Θ(n²m²))!' },
                { id: 'c', label: 'At most max(n, m) vertices in O(log n) time', detail: 'Impossible — must output all non-parallel edges.' },
                { id: 'd', label: 'Always exactly n + m + 1 vertices', detail: 'Parallel edges merge, so vertex count is ≤ n + m.' },
              ]}
              correctId="a"
              explanation="For convex polygons P and Q, the edges of P ⊕ Q are simply the sorted union of the CCW edge vectors of P and Q (with parallel vectors summed). Merging two already-sorted cyclic lists takes O(n + m) time and produces at most n + m edges."
            />
          ),
          notes: (
            <>
              <p>
                Notice the contrast between 2D convex Minkowski sums (<code>O(n+m)</code>) and 3D convex Minkowski sums, which can still have <code>O(nm)</code> faces!
              </p>
            </>
          ),
        },
        {
          id: 'geom-04-s4-5',
          title: 'Interactive Lab: Trapezoidal Point Location DAG & Art Gallery',
          subtitle: 'Click anywhere on the map to trace live X/Y DAG decisions, or switch tabs to step through Fisk 3-coloring.',
          tag: 'Interactive Lab',
          visual: <TrapezoidalPointLocLab />,
          notes: (
            <>
              <p>
                Try both modes above:
              </p>
              <ol>
                <li>In <strong>Trapezoidal DAG</strong> mode, click across regions <code>Δ₀</code> through <code>Δ₅</code> — watch how the live X-node and Y-node comparisons isolate your exact trapezoid in at most 5 checks!</li>
                <li>Switch to <strong>Art Gallery</strong> mode, step through diagonals one by one, and watch the 3-coloring reveal the minimum guard set <code>≤ ⌊n/3⌋</code> on both the 9-vertex Comb and 6-vertex L-Shape!</li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
