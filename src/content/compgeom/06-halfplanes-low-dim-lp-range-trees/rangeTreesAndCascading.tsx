import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { FractionalCascadingRangeLab } from './labs/FractionalCascadingRangeLab';

function RangeTreeCascadingSvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="2D range tree with primary x-tree nodes pointing to y-sorted auxiliary arrays linked by fractional cascading bridge pointers"
    >
      <defs>
        <marker id="fcArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--purple)" />
        </marker>
      </defs>
      <rect x="14" y="12" width="732" height="226" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="380" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Fractional Cascading Bridges Between Parent &amp; Child y-Sorted Arrays
      </text>

      {/* Parent y-sorted array */}
      <text x="48" y="76" fontSize="11" fontWeight="700" fill="var(--accent)">Parent A(v)</text>
      <text x="48" y="92" fontSize="9.5" fill="var(--text-muted)">1 binary search</text>
      {[11, 22, 33, 47, 58, 69, 81, 92].map((val, i) => (
        <g key={`p-${i}`}>
          <rect
            x={150 + i * 68}
            y={56}
            width={62}
            height={36}
            rx={6}
            fill={val >= 33 && val <= 81 ? 'var(--accent-soft)' : 'var(--bg-stage)'}
            stroke={val >= 33 && val <= 81 ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth={val === 33 ? 2.4 : 1.3}
          />
          <text
            x={181 + i * 68}
            y={79}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={val >= 33 && val <= 81 ? 'var(--accent)' : 'var(--text-secondary)'}
          >
            y={val}
          </text>
        </g>
      ))}

      {/* Bridge arrows from y=33 (idx 2) */}
      <path d="M 317 92 C 317 125 256 118 256 148" fill="none" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#fcArrow)" />
      <text x="234" y="126" fontSize="9.5" fontWeight="700" fill="var(--purple)">O(1) L-bridge</text>

      <path d="M 317 92 C 317 125 546 118 546 148" fill="none" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#fcArrow)" />
      <text x="458" y="126" fontSize="9.5" fontWeight="700" fill="var(--purple)">O(1) R-bridge</text>

      {/* Left Child y-sorted array */}
      <text x="48" y="170" fontSize="11" fontWeight="700" fill="var(--ok)">Left A(v_L)</text>
      <text x="48" y="186" fontSize="9.5" fill="var(--text-muted)">0 bin searches!</text>
      {[22, 47, 58, 81].map((val, i) => (
        <g key={`l-${i}`}>
          <rect
            x={150 + i * 68}
            y={152}
            width={62}
            height={36}
            rx={6}
            fill={val >= 33 ? 'var(--ok-soft)' : 'var(--bg-stage)'}
            stroke={val === 47 ? 'var(--purple)' : val >= 33 ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={val === 47 ? 2.4 : 1.3}
          />
          <text x={181 + i * 68} y={175} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill={val >= 33 ? 'var(--ok)' : 'var(--text-muted)'}>
            y={val}
          </text>
        </g>
      ))}

      {/* Right Child y-sorted array */}
      <text x="456" y="216" fontSize="11" fontWeight="700" fill="var(--warn)">Right A(v_R) — jump straight to y=33</text>
      {[11, 33, 69, 92].map((val, i) => (
        <g key={`r-${i}`}>
          <rect
            x={448 + i * 68}
            y={152}
            width={62}
            height={36}
            rx={6}
            fill={val >= 33 ? 'var(--warn-soft)' : 'var(--bg-stage)'}
            stroke={val === 33 ? 'var(--purple)' : val >= 33 ? 'var(--warn)' : 'var(--border-strong)'}
            strokeWidth={val === 33 ? 2.4 : 1.3}
          />
          <text x={479 + i * 68} y={175} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill={val >= 33 ? 'var(--warn)' : 'var(--text-muted)'}>
            y={val}
          </text>
        </g>
      ))}

      <text x="181" y="216" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Query y1 = 30 lands on y=33 at root, then follows bridges down!
      </text>
    </svg>
  );
}

export const rangeTreesAndCascadingTopic: Topic = {
  id: 'range-trees-and-cascading',
  number: '6.3',
  title: '1D/2D Range Trees & Fractional Cascading',
  summary:
    'Orthogonal rectangle reporting in O(log^(d-1) n + k) time using canonical subsets and O(1) bridge pointers.',
  status: 'ready',
  sections: [
    {
      id: 'range-trees-cascading',
      number: '6.3.1',
      title: 'Canonical Subsets & Cutting a Full Log Factor',
      depth: 'mechanism',
      summary: 'How nested sorted trees answer axis-aligned box queries — and how fractional cascading replaces repeated binary searches with O(1) pointers.',
      terms: ['Range tree', 'Canonical subset', 'Fractional cascading', 'Bridge pointer', 'Orthogonal range reporting'],
      slides: [
        {
          id: 'range-tree-primer',
          title: 'Orthogonal Range Reporting: Find All Points Inside a Box',
          subtitle: 'k-d trees hit O(sqrt(n) + k) worst case; Range Trees guarantee polylogarithmic O(log n + k)!',
          tag: 'Vocabulary Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Building From 1D to 2D</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 6, fontSize: 13 }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>1D Range Tree:</strong> A balanced BST storing points at leaves. Query <MathFormula tex="[x_1, x_2]" /> finds the split node <MathFormula tex="v_{\text{split}}" /> and collects <MathFormula tex="O(\log n)" /> <strong>canonical subtrees</strong> wholly inside <MathFormula tex="[x_1, x_2]" />. Time: <MathFormula tex="O(\log n + k)" />.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>2D Range Tree:</strong> Same primary BST on <MathFormula tex="x" />, except every internal node <MathFormula tex="v" /> also stores an auxiliary array <MathFormula tex="A(v)" /> of its subtree&apos;s points sorted by <MathFormula tex="y" />!
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--warn-soft)', borderColor: 'var(--warn-border)', fontSize: 13 }}>
                  <strong>Standard 2D Query Bottleneck:</strong> You hit <MathFormula tex="O(\log n)" /> canonical nodes along the search paths to <MathFormula tex="x_1" /> and <MathFormula tex="x_2" />. Running a fresh binary search for <MathFormula tex="y_1" /> inside each canonical array costs <MathFormula tex="O(\log n) \times O(\log n) = O(\log^2 n + k)" />.
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Fractional Cascading Breakthrough">
                  Because every point in <MathFormula tex="A(v_L)" /> and <MathFormula tex="A(v_R)" /> also appears in the parent array <MathFormula tex="A(v)" />, store 2 integer bridge indices per slot. Binary search <strong>once</strong> at the root (<MathFormula tex="O(\log n)" />), then step down both paths in <strong><MathFormula tex="O(1)" /> per node</strong> — achieving <strong><MathFormula tex="O(\log n + k)" /></strong>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the trade-off immediately: space rises from <MathFormula tex="O(n)" /> (for a k-d tree) to <MathFormula tex="O(n \log n)" /> in 2D (<MathFormula tex="O(n \log^{d-1} n)" /> in <MathFormula tex="d" /> dimensions) because every point lives in one auxiliary array per tree level.
              </p>
              <p>
                In return, you get a rock-solid <strong>worst-case guarantee</strong> — even for adversarial thin horizontal or vertical query strips that force a k-d tree to scan <MathFormula tex="\Theta(\sqrt{n})" /> points!
              </p>
            </div>
          ),
          takeaway: '2D Range Trees trade O(n log n) space for guaranteed O(log n + k) query time via fractional cascading.',
        },
        {
          id: 'fc-visual',
          title: 'How Fractional Cascading Bridge Pointers Work',
          subtitle: 'Every element in parent A(v) precomputes the first element >= y in both left and right child arrays',
          tag: 'Visual Diagram',
          visual: <RangeTreeCascadingSvg />,
          notes: (
            <div>
              <p>
                Follow the query <MathFormula tex="y_1 = 30" /> at the root array <MathFormula tex="A(v)" />. One binary search lands at index `2` (<MathFormula tex="y = 33" />).
              </p>
              <p>
                Now suppose the search needs to descend into both children! Without touching binary search again, slot `2` holds two precomputed integer indices:
              </p>
              <ul>
                <li><strong>Left bridge</strong> points to index `1` (<MathFormula tex="y = 47" />), the smallest element <MathFormula tex="\ge 33" /> inside <MathFormula tex="A(v_L)" />.</li>
                <li><strong>Right bridge</strong> points to index `1` (<MathFormula tex="y = 33" />), the smallest element <MathFormula tex="\ge 33" /> inside <MathFormula tex="A(v_R)" />.</li>
              </ul>
              <p>
                Wait — check if anything between <MathFormula tex="y_1 = 30" /> and <MathFormula tex="33" /> could hide in a child! Since <MathFormula tex="A(v_L) \cup A(v_R) = A(v)" />, no element strictly between <MathFormula tex="22" /> and <MathFormula tex="33" /> exists in either child! That guarantee is exact.
              </p>
            </div>
          ),
          takeaway: 'Since child arrays are subsets of the parent array, the first element >= y_1 is preserved identically by bridge pointers.',
        },
        {
          id: 'fc-derivation',
          title: 'd-Dimensional Space & Query Bounds',
          subtitle: 'Fractional cascading shaves one full log n factor off the final dimension',
          tag: 'Complexity Bounds',
          visual: (
            <Derivation
              title="Range Tree Asymptotics (Standard vs. Fractional Cascading)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '2D Space (every point replicated across log n levels)',
                  tex: 'S_2(n) = \\sum_{\\text{level}=0}^{\\log n} n \\cdot O(1) = O(n \\log n)',
                  note: 'Here n is point count. Each bridge adds only 2 integers per slot — constant overhead!',
                },
                {
                  label: '2D Query WITH Fractional Cascading',
                  tex: 'Q_2(n, k) = \\underbrace{O(\\log n)}_{\\text{root bin search}} + \\underbrace{O(\\log n)}_{\\text{O(1) bridge hops}} + \\underbrace{O(k)}_{\\text{scan <= y2}} = O(\\log n + k)',
                  note: 'Here k is the number of reported points inside [x1, x2] x [y1, y2].',
                },
                {
                  label: 'General d-dimensional Query (d >= 2)',
                  tex: 'Q_d(n, k) = O(\\log^{d-1} n + k), \\qquad S_d(n) = O(n \\log^{d-1} n)',
                  note: 'Cascading eliminates one log factor on the innermost two coordinates (d-1 and d).',
                },
                {
                  label: 'Dynamic update trade-off',
                  tex: 'T_{\\text{update}} = O(\\log^d n) \\text{ amortized (rebuild / scapegoat)}',
                  note: 'Static read-heavy analytics love range trees; write-heavy GIS workloads prefer R-Trees!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice why range trees rarely appear past <MathFormula tex="d = 3" /> in production memory budgets: <MathFormula tex="n \log^3 n" /> pointers explode RAM quickly at <MathFormula tex="n = 10^7" />! In 2D and 3D analytics (e.g., timestamp + geo-band or price + rating filters), they are blazing fast and worst-case immune to skewed query rectangles.
              </p>
            </div>
          ),
          takeaway: 'Fractional cascading gives O(log^(d-1) n + k) queries, best suited for static or batch-updated 2D/3D datasets.',
        },
        {
          id: 'fc-lab-slide',
          title: 'Interactive Lab: 2D Range Tree & Fractional Cascading',
          subtitle: 'Adjust the query box and compare binary search counts vs. O(1) bridge hops live',
          tag: 'Hands-On Lab',
          visual: <FractionalCascadingRangeLab />,
          notes: (
            <div>
              <p>
                Slide <strong>x1, x2, y1, y2</strong> (or try the <strong>Tall X-Strip</strong> preset). Notice how the purple canonical slabs tile the x-interval without overlapping — and watch how Standard 2D Range Tree executes a brand-new binary search in every single canonical slab while Fractional Cascading runs <strong>strictly 1 binary search total</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'fc-check',
          title: 'Concept Check: Range Trees & Cascading',
          subtitle: 'Verify the exact asymptotic improvement and data invariant',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Why can a fractional cascading bridge from parent array A(v) to child array A(v_L) jump straight to the correct y1 lower bound in O(1) without missing any point in A(v_L)?"
              options={[
                { id: 'a', label: 'A(v_L) is a strict subset of A(v), so no value between A(v)[i-1] and A(v)[i] can exist in A(v_L)' },
                { id: 'b', label: 'All y-coordinates are hashed into uniform buckets of size 1' },
                { id: 'c', label: 'Child arrays only store points whose y-value is even' },
                { id: 'd', label: 'The query box is expanded by 50% on each level down the tree' },
              ]}
              correctId="a"
              explanation="Every point stored in a child's sorted array A(v_L) also resides in its parent's sorted array A(v). Therefore, if index i is the smallest element in A(v) with y >= y1, following the precomputed pointer to the first element in A(v_L) with y >= A(v)[i].y yields the exact lower bound for y1 in A(v_L) in O(1) time."
            />
          ),
          notes: (
            <div>
              <p>
                That exact subset property also makes general Chazelle–Guibas fractional cascading work on arbitrary DAGs by sampling every second element upward!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
