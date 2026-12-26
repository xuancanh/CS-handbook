import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { SegmentAndFenwickLab } from './labs/SegmentAndFenwickLab';

function FenwickLsbTreeSvg() {
  const spans = [
    { i: 1, bin: '0001', l: 1, r: 1, row: 0 },
    { i: 2, bin: '0010', l: 1, r: 2, row: 1 },
    { i: 3, bin: '0011', l: 3, r: 3, row: 0 },
    { i: 4, bin: '0100', l: 1, r: 4, row: 2 },
    { i: 5, bin: '0101', l: 5, r: 5, row: 0 },
    { i: 6, bin: '0110', l: 5, r: 6, row: 1 },
    { i: 7, bin: '0111', l: 7, r: 7, row: 0 },
    { i: 8, bin: '1000', l: 1, r: 8, row: 3 },
  ];

  const colX = (idx: number) => 42 + (idx - 1) * 96;

  return (
    <svg
      viewBox="0 0 840 286"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Fenwick Binary Indexed Tree responsibility intervals bit[1..8] partitioned by LSB(i) = i & -i, showing prefix query 7 -> 6 -> 4 and point update 3 -> 4 -> 8"
    >
      <defs>
        <marker id="ds4-fw-q" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ds4-fw-u" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top banner */}
      <text x="24" y="24" fontSize="11.5" fontWeight="700" fill="var(--text)">
        bit[i] stores sum over [ i - LSB(i) + 1 .. i ], where LSB(i) = i &amp; -i
      </text>
      <text x="816" y="24" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        Query(7): 7 -&gt; 6 -&gt; 4 · Update(3): 3 -&gt; 4 -&gt; 8
      </text>

      {/* Responsibility Bars (4 rows: row 3 at y=44 .. row 0 at y=164) */}
      {spans.map((s) => {
        const y = 166 - s.row * 40;
        const xLeft = colX(s.l);
        const xRight = colX(s.r) + 84;
        const width = xRight - xLeft;
        const isSingle = s.l === s.r;
        const isQueryNode = s.i === 7 || s.i === 6 || s.i === 4;
        const isUpdateNode = s.i === 3 || s.i === 4 || s.i === 8;
        const strokeCol =
          s.i === 4
            ? 'var(--purple)'
            : isQueryNode
            ? 'var(--accent)'
            : isUpdateNode
            ? 'var(--ok)'
            : 'var(--border-strong)';
        const fillCol =
          s.i === 4
            ? 'var(--purple-soft)'
            : isQueryNode
            ? 'var(--accent-soft)'
            : isUpdateNode
            ? 'var(--ok-soft)'
            : 'var(--bg-elevated)';

        return (
          <g key={`fw-bar-${s.i}`}>
            <rect
              x={xLeft}
              y={y}
              width={width}
              height={isSingle ? 32 : 30}
              rx="6"
              fill={fillCol}
              stroke={strokeCol}
              strokeWidth={isQueryNode || isUpdateNode ? '1.8' : '1.2'}
            />
            {isSingle ? (
              <>
                <text
                  x={xLeft + width / 2}
                  y={y + 13}
                  textAnchor="middle"
                  fontSize="9.2"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--text)"
                >
                  bit[{s.i}] [{s.l}]
                </text>
                <text
                  x={xLeft + width / 2}
                  y={y + 25}
                  textAnchor="middle"
                  fontSize="8.4"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  ({s.bin}₂)
                </text>
              </>
            ) : (
              <text
                x={xLeft + width / 2}
                y={y + 19}
                textAnchor="middle"
                fontSize="10.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
              >
                bit[{s.i}] ({s.bin}₂) [{s.l}..{s.r}]
              </text>
            )}
          </g>
        );
      })}

      {/* Base index markers */}
      {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
        <g key={`fw-idx-${idx}`}>
          <rect
            x={colX(idx)}
            y="208"
            width="84"
            height="24"
            rx="4"
            fill="var(--bg-subtle)"
            stroke="var(--border)"
          />
          <text
            x={colX(idx) + 42}
            y="224"
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text-secondary)"
          >
            a[{idx}]
          </text>
        </g>
      ))}

      {/* Bottom Legend Boxes (Zero overlap with spans) */}
      <rect x="42" y="244" width="368" height="34" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="226" y="265" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Query sum(7): bit[7][7..7] + bit[6][5..6] + bit[4][1..4]
      </text>

      <rect x="430" y="244" width="368" height="34" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="265" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Update add(3): bit[3] (+1)-&gt; bit[4] (+4)-&gt; bit[8]
      </text>
    </svg>
  );
}

function SparseTableOverlapSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Sparse Table O(1) Range Minimum Query covering interval [l, r) with two overlapping power-of-two blocks of length 2^k"
    >
      <rect x="16" y="12" width="808" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="34" y="36" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        Sparse Table O(1) Query: Cover Arbitrary [l, r) with Two Overlapping 2^k Blocks
      </text>
      <text x="34" y="54" fontSize="10" fill="var(--text-muted)">
        Example: Query [1, 7) (length = 6), k = floor(log2(6)) = 2 via __builtin_clz, so 2^k = 4
      </text>

      {/* Array indices 0..7 */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const inQuery = i >= 1 && i < 7;
        const inOverlap = i >= 3 && i < 5;
        return (
          <g key={`st-cell-${i}`}>
            <rect
              x={64 + i * 90}
              y="72"
              width="82"
              height="36"
              rx="6"
              fill={inOverlap ? 'var(--purple-soft)' : inQuery ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={inOverlap ? 'var(--purple)' : inQuery ? 'var(--accent)' : 'var(--border)'}
              strokeWidth={inQuery ? '1.6' : '1'}
            />
            <text
              x={105 + i * 90}
              y="94"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              A[{i}]
            </text>
          </g>
        );
      })}

      {/* Block 1: st[2][1] covers [1..4] */}
      <rect x="154" y="120" width="352" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="330" y="138" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        st[k][l] = st[2][1] covers A[1..4] (length 4)
      </text>

      {/* Block 2: st[2][3] covers [3..6] */}
      <rect x="334" y="156" width="352" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="510" y="174" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        st[k][r - 2^k] = st[2][3] covers A[3..6] (length 4)
      </text>

      {/* Overlap label pill in bottom right clear of blocks */}
      <rect x="698" y="126" width="110" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="753" y="147" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Overlap A[3..4]
      </text>
      <text x="753" y="164" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Safe iff idempotent!
      </text>
    </svg>
  );
}

function SpatialTreesSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an Augmented Interval Tree storing max_high per subtree for 1D overlap queries versus a 2D k-dimensional (KD) Tree partitioning points with alternating X and Y hyperplanes"
    >
      {/* Left: Augmented Interval Tree */}
      <rect x="12" y="10" width="398" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="28" y="33" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Augmented Interval Tree (key = low, aug = max_high)
      </text>
      <text x="28" y="50" fontSize="9.8" fill="var(--text-muted)">
        Query [12, 17] prunes left subtree if left.max_high &lt; q.low
      </text>

      <line x1="211" y1="98" x2="115" y2="128" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="211" y1="98" x2="307" y2="128" stroke="var(--border-strong)" strokeWidth="1.5" />

      <rect x="131" y="64" width="160" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="211" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [15, 20] max=30
      </text>
      <text x="211" y="93" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        OVERLAP! Check children
      </text>

      <rect x="34" y="128" width="156" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="112" y="144" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [5, 8] max=10
      </text>
      <text x="112" y="157" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        PRUNED (10 &lt; 12)
      </text>

      <rect x="232" y="128" width="156" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="310" y="144" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [16, 25] max=30
      </text>
      <text x="310" y="157" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        DESCEND (16 &lt;= 17)
      </text>

      <rect x="28" y="176" width="366" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="211" y="194" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        O(log N + k) overlap reporting · Used in Virtual Memory Areas (VMA)
      </text>

      {/* Right: 2D KD-Tree */}
      <rect x="430" y="10" width="398" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="446" y="33" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. 2D k-dimensional (KD) Tree — Alternating X / Y Splits
      </text>
      <text x="446" y="50" fontSize="9.8" fill="var(--text-muted)">
        Axis-Aligned Bounding Box (AABB) bounds prune non-overlapping subtrees
      </text>

      {/* 2D space box */}
      <rect x="454" y="62" width="196" height="110" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      {/* Vertical X split */}
      <line x1="552" y1="62" x2="552" y2="172" stroke="var(--accent)" strokeWidth="2" />
      {/* Horizontal Y splits */}
      <line x1="454" y1="116" x2="552" y2="116" stroke="var(--teal)" strokeWidth="1.8" />
      <line x1="552" y1="102" x2="650" y2="102" stroke="var(--teal)" strokeWidth="1.8" />
      {/* Query AABB */}
      <rect x="524" y="84" width="66" height="46" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 2" strokeWidth="1.6" />
      <text x="557" y="111" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Query Box
      </text>

      {/* Legend panel on right */}
      <rect x="664" y="62" width="148" height="110" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="738" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Depth 0: Split X
      </text>
      <text x="738" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Depth 1: Split Y
      </text>
      <text x="738" y="124" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        2D Range:
      </text>
      <text x="738" y="139" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        O(sqrt(N) + k)
      </text>
      <text x="738" y="158" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Static median build
      </text>

      <rect x="446" y="176" width="366" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="629" y="194" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Low-D spatial nearest-neighbor &amp; ray-tracing Bounding Volume Hierarchies
      </text>
    </svg>
  );
}

const ITERATIVE_SEGTREE_CODE = `// Iterative 2N Segment Tree (Al.Cash bottom-up layout, zero recursion)
// Leaves at tree[n .. 2*n - 1], root at tree[1], interval [l, r) half-open
void build(int64_t *tree, int n) {
    for (int i = n - 1; i > 0; --i)
        tree[i] = tree[i << 1] + tree[i << 1 | 1];
}

void point_update(int64_t *tree, int n, int pos, int64_t val) {
    int i = pos + n;
    for (tree[i] = val; i > 1; i >>= 1)
        tree[i >> 1] = tree[i] + tree[i ^ 1]; // i ^ 1 is sibling
}

int64_t range_query(const int64_t *tree, int n, int l, int r) {
    int64_t res = 0;
    for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
        if (l & 1) res += tree[l++]; // l is right child: include & step right
        if (r & 1) res += tree[--r]; // r is right boundary: step left & include
    }
    return res;
}`;

export const fenwickSegmentAndRangeTopic: Topic = {
  id: 'fenwick-segment-range-engines',
  number: '8.2',
  title: 'Fenwick Trees, Segment Trees, Sparse Tables & Spatial Ranges',
  summary:
    'Bitwise Fenwick Trees (i & -i), bottom-up 2N Iterative and Lazy-Propagation Segment Trees, O(1) idempotent Sparse Tables, and Interval / KD-Trees.',
  status: 'ready',
  sections: [
    {
      id: 'fenwick-binary-indexed-trees',
      number: '8.2.1',
      title: 'Fenwick (Binary Indexed) Trees & i & -i LSB Bitwalk',
      depth: 'mechanism',
      summary:
        'Using two’s complement Least Significant Bit isolation to maintain prefix sums in a single compact 1N array.',
      prerequisites: ['d-ary-heaps-cache-lines'],
      terms: ['Fenwick Tree', 'Binary Indexed Tree (BIT)', 'Least Significant Bit (LSB)', 'Two’s Complement'],
      slides: [
        {
          id: 'fenwick-lsb-intuition-svg',
          title: 'Fenwick (Binary Indexed) Trees: i & -i Bitwalk',
          subtitle:
            'Maintaining prefix sums in a 1D Binary Indexed Tree (BIT) using Least Significant Bit (LSB) block widths',
          tag: 'Mechanism · Bit-Parallel Prefix Sums',
          fragments: 2,
          takeaway:
            'Each slot bit[i] aggregates exactly LSB(i) = i & -i elements ending at i, giving O(log N) updates and prefix queries in a compact 1N array.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FenwickLsbTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Prefix Query: Strip LSB (i -= i &amp; -i)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Each step drops the lowest <code>1</code>-bit of <code>i</code>, decomposing{' '}
                      <code>[1..i]</code> into at most <code>popcount(i) &lt;= log2(N)</code>{' '}
                      disjoint power-of-two blocks. Range sum <code>[l..r]</code> is simply{' '}
                      <code>prefix(r) - prefix(l - 1)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Point Update: Add LSB (i += i &amp; -i)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Adding <code>i &amp; -i</code> carries across trailing <code>1</code>-bits to
                      jump directly to the smallest enclosing block above <code>i</code>—touching at
                      most <code>ceil(log2 N)</code> contiguous array slots with zero pointers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Peter Fenwick (1994) originally invented the <strong>Binary Indexed Tree</strong>{' '}
                to maintain cumulative symbol frequencies for adaptive arithmetic coding—not for
                competitive programming!
              </p>
              <ul>
                <li>
                  <strong>Why it beats a Segment Tree for invertible ops:</strong> A Fenwick Tree
                  uses exactly <code>N</code> elements (half of an iterative <code>2N</code> Segment
                  Tree and one-quarter of a <code>4N</code> lazy tree), fits in half the CPU cache
                  lines, and compiles each loop body into 3–4 register instructions (<code>neg</code>,{' '}
                  <code>and</code>, <code>add</code>/<code>sub</code>).
                </li>
                <li>
                  <strong>Limitation (Invertibility):</strong> Because{' '}
                  <code>range_sum(l, r) = prefix(r) - prefix(l - 1)</code> subtracts the left
                  prefix, standard Fenwick Trees require an invertible group operator (<code>+</code>
                  , <code>XOR</code>), not <code>min</code>/<code>max</code>.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A new data structure for cumulative frequency tables',
              authors: 'Peter M. Fenwick',
              venue: 'Software: Practice and Experience, 24(3):327–336',
              year: 1994,
              note: 'Original derivation of the Binary Indexed Tree using i & -i bit manipulation.',
            },
          ],
        },
        {
          id: 'fenwick-lsb-derivation',
          title: 'Two’s Complement Proof of i & -i Disjoint Partitions',
          subtitle:
            'Why negating an integer in two’s complement isolates its lowest set bit and tiles [1..N]',
          tag: 'Mechanism · Formal Bit Arithmetic',
          fragments: 1,
          takeaway:
            'In two’s complement, -i = (~i) + 1 flips all bits below the lowest 1-bit back to 0 and keeps only that single lowest 1-bit matching i.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Deriving LSB Isolation and Disjoint Interval Coverage"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Write i by its lowest 1-bit at position k',
                    tex: 'i = (b_{w-1}\\dots b_{k+1}\\, 1\\, \\underbrace{0\\dots 0}_{k\\text{ zeros}})_2',
                    note: 'Every positive 1-based index i >= 1 has at least one 1-bit; let position k >= 0 be the rightmost 1-bit.',
                  },
                  {
                    label: 'Compute two’s complement -i = (~i) + 1',
                    tex: '-i = (\\overline{b_{w-1}}\\dots \\overline{b_{k+1}}\\, 0\\, \\underbrace{1\\dots 1}_{k\\text{ ones}})_2 + 1 = (\\overline{b_{w-1}}\\dots \\overline{b_{k+1}}\\, 1\\, \\underbrace{0\\dots 0}_{k\\text{ zeros}})_2',
                    note: 'Adding 1 ripples carry across the k trailing 1s, flipping bit k back to 1 and stopping before bit k+1.',
                  },
                  {
                    label: 'Intersect i & (-i) to isolate 2^k',
                    tex: '\\operatorname{LSB}(i) = i \\mathbin{\\&} (-i) = 2^k',
                    note: 'All bits above k are exact complements (x & ~x = 0); all bits below k are 0; only bit k is 1 in both.',
                  },
                  {
                    label: 'Verify disjoint tiling under i -= LSB(i)',
                    tex: '\\text{Span}(i) = [i - 2^k + 1,\\, i], \\quad \\text{next index } i\' = i - 2^k',
                    note: 'Each step strips the lowest 1-bit, jumping straight to the end of the preceding disjoint block until i reaches 0.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Never Index a Fenwick Tree at 0">
                  Index <code>0</code> has <code>0 &amp; -0 == 0</code>. Entering{' '}
                  <code>point_add(0, delta)</code> causes an infinite loop{' '}
                  <code>for (i = 0; i &lt;= n; i += i &amp; -i)</code>! Always store elements at
                  1-based indices <code>bit[1..N]</code> and leave <code>bit[0]</code> unused.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              If your application uses 0-based indices <code>0..N-1</code>, wrap every Fenwick call
              at the boundary with <code>i + 1</code> inside <code>point_add</code> and{' '}
              <code>prefix_sum</code>. Also note <strong>O(N) linear-time construction</strong>:
              initializing <code>bit[i] = a[i]</code> and running one pass{' '}
              <code>for (i = 1..n) &#123; p = i + (i &amp; -i); if (p &lt;= n) bit[p] += bit[i]; &#125;</code>{' '}
              builds the entire table in <code>O(N)</code> instead of <code>O(N log N)</code>.
            </p>
          ),
        },
        {
          id: 'fenwick-statetrace-bitwalk',
          title: 'State Trace: Fenwick point_add(3, +5) & prefix_sum(7)',
          subtitle:
            'Tracing exact 1-indexed bit[1..8] mutations and accumulator steps across binary bitwalks',
          tag: 'Mechanism · Step-by-Step Trace',
          fragments: 0,
          takeaway:
            'An update at index 3 updates only bit[3], bit[4], bit[8]; a subsequent prefix_sum(7) reads bit[7], bit[6], bit[4] and catches the +5 update via bit[4].',
          visual: (
            <StateTrace
              title="Fenwick Tree Bitwalk Trace on bit[1..8] (Initial a = [3, 1, 4, 2, 5, 2, 6, 1])"
              columns={['Slot / Variable', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Initial BIT',
                  summary: 'Pre-built bit[1..8] covering power-of-two blocks of [3, 1, 4, 2, 5, 2, 6, 1].',
                  state: {
                    'i / cursor': 'idle',
                    'bit[3] [3..3]': '4',
                    'bit[4] [1..4]': '10',
                    'bit[6] [5..6]': '7',
                    'bit[7] [7..7]': '6',
                    'bit[8] [1..8]': '24',
                    acc: '0',
                  },
                },
                {
                  label: 'add(3, +5) Step 1',
                  summary: 'i = 3 (0011₂): bit[3] += 5 (4 -> 9). Next i = 3 + (3 & -3) = 4.',
                  status: 'ok',
                  state: {
                    'i / cursor': '3 (0011₂), LSB=1',
                    'bit[3] [3..3]': '9',
                    'bit[4] [1..4]': '10',
                    'bit[6] [5..6]': '7',
                    'bit[7] [7..7]': '6',
                    'bit[8] [1..8]': '24',
                    acc: '0',
                  },
                },
                {
                  label: 'add(3, +5) Step 2',
                  summary: 'i = 4 (0100₂): bit[4] += 5 (10 -> 15). Next i = 4 + (4 & -4) = 8.',
                  status: 'ok',
                  state: {
                    'i / cursor': '4 (0100₂), LSB=4',
                    'bit[3] [3..3]': '9',
                    'bit[4] [1..4]': '15',
                    'bit[6] [5..6]': '7',
                    'bit[7] [7..7]': '6',
                    'bit[8] [1..8]': '24',
                    acc: '0',
                  },
                },
                {
                  label: 'add(3, +5) Step 3',
                  summary: 'i = 8 (1000₂): bit[8] += 5 (24 -> 29). Next i = 16 > 8 stops update.',
                  status: 'ok',
                  state: {
                    'i / cursor': '8 (1000₂), LSB=8',
                    'bit[3] [3..3]': '9',
                    'bit[4] [1..4]': '15',
                    'bit[6] [5..6]': '7',
                    'bit[7] [7..7]': '6',
                    'bit[8] [1..8]': '29',
                    acc: '0',
                  },
                },
                {
                  label: 'sum(7) Step 1',
                  summary: 'Query i = 7 (0111₂): acc += bit[7] (6). Next i = 7 - 1 = 6.',
                  state: {
                    'i / cursor': '7 (0111₂), LSB=1',
                    'bit[3] [3..3]': '9',
                    'bit[4] [1..4]': '15',
                    'bit[6] [5..6]': '7',
                    'bit[7] [7..7]': '6',
                    'bit[8] [1..8]': '29',
                    acc: '6',
                  },
                },
                {
                  label: 'sum(7) Step 2',
                  summary: 'Query i = 6 (0110₂): acc += bit[6] (6 + 7 = 13). Next i = 6 - 2 = 4.',
                  state: {
                    'i / cursor': '6 (0110₂), LSB=2',
                    'bit[3] [3..3]': '9',
                    'bit[4] [1..4]': '15',
                    'bit[6] [5..6]': '7',
                    'bit[7] [7..7]': '6',
                    'bit[8] [1..8]': '29',
                    acc: '13',
                  },
                },
                {
                  label: 'sum(7) Step 3',
                  summary: 'Query i = 4 (0100₂): acc += bit[4] (13 + 15 = 28). Next i = 0 stops!',
                  status: 'ok',
                  state: {
                    'i / cursor': '4 -> 0 (done)',
                    'bit[3] [3..3]': '9',
                    'bit[4] [1..4]': '15',
                    'bit[6] [5..6]': '7',
                    'bit[7] [7..7]': '6',
                    'bit[8] [1..8]': '29',
                    acc: '28',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice the symmetry: <code>point_add(3, +5)</code> and <code>prefix_sum(7)</code>{' '}
              never read or wrote raw elements <code>a[1..8]</code>—their paths intersected at
              exactly one common block, <code>bit[4]</code>, guaranteeing consistency in 3 array
              accesses each.
            </p>
          ),
        },
      ],
    },
    {
      id: 'segment-trees-sparse-tables',
      number: '8.2.2',
      title: 'Iterative & Lazy Segment Trees, Sparse Tables (O(1) RMQ) & Spatial Trees',
      depth: 'internals',
      summary:
        'Bottom-up 2N iterative segment trees, deferred lazy-tag propagation for O(log N) range writes, O(1) idempotent Sparse Tables, and Interval / KD-trees.',
      prerequisites: ['fenwick-binary-indexed-trees'],
      terms: ['Iterative Segment Tree', 'Lazy Propagation', 'Sparse Table', 'Idempotent RMQ', 'Interval Tree', 'KD-Tree'],
      slides: [
        {
          id: 'iterative-segment-tree',
          title: 'Iterative (Bottom-Up) 2N Segment Trees',
          subtitle:
            'Eliminating recursion stacks and halving memory vs. 4N trees via contiguous 2N indexing',
          tag: 'Internals · Zero-Recursion Range Queries',
          fragments: 1,
          takeaway:
            'Placing leaves at tree[N .. 2N-1] and walking half-open [l, r) upward with bitshifts computes any associative monoid query in O(log N) without recursion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Iterative Bottom-Up 2N Segment Tree"
                filename="iter_segtree.c"
                language="c"
                code={ITERATIVE_SEGTREE_CODE}
                steps={[
                  {
                    title: 'Bottom-Up Build in O(N)',
                    lines: [3, 4, 5, 6],
                    tag: '2N Contiguous Layout',
                    explanation:
                      'Leaves occupy tree[n .. 2n-1]. Iterating backward from n-1 down to 1 fills every parent from its left (2i) and right (2i+1) children in 1 sequential pass.',
                  },
                  {
                    title: 'XOR Sibling Point Update',
                    lines: [8, 9, 10, 11, 12],
                    tag: 'O(log N) Loop',
                    explanation:
                      'Starting at leaf pos + n, i ^ 1 toggles the lowest bit to fetch the sibling (even <-> odd), updating parent i >> 1 all the way to root 1.',
                  },
                  {
                    title: 'Half-Open [l, r) Two-Pointer Ascent',
                    lines: [14, 15, 16, 17, 18, 19, 20, 21],
                    tag: 'Zero Recursion',
                    explanation:
                      'If l is odd (right child), include tree[l] and advance l++ past its parent; if r is odd, step --r into the left child and include tree[r]. Then halve both.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      When Iterative 2N Segment Tree Wins
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Supports <strong>non-invertible monoids</strong> (an associative binary op +
                      identity element, no inverse required—e.g. <code>min</code>,{' '}
                      <code>max</code>, <code>gcd</code>, and 2×2 matrix multiplication) with point
                      updates and range queries in <code>16N</code> bytes and zero stack frames.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Order-Sensitive Monoids Need L/R Accumulators
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For non-commutative ops (string hash or matrix product), accumulate{' '}
                      <code>resL = combine(resL, tree[l++])</code> and{' '}
                      <code>resR = combine(tree[--r], resR)</code> separately, then merge at the end!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how clean the <code>2N</code> layout is: unlike top-down recursive trees that
              round up to <code>4N</code> slots to avoid out-of-bounds child checks, bottom-up
              iterative trees work for <em>any</em> <code>N</code> (not even required to be a power
              of two!) in strictly <code>2N</code> elements.
            </p>
          ),
        },
        {
          id: 'lazy-propagation-segment-tree',
          title: 'Lazy Propagation Segment Trees: O(log N) Range Updates',
          subtitle:
            'Deferring bulk updates in O(1) lazy[] tags until a descending query forces push(node)',
          tag: 'Internals · Deferred Range Mutations',
          fragments: 1,
          takeaway:
            'Lazy Propagation keeps tree[v] immediately accurate for v’s span while parking unpushed child debt in lazy[v], bounding both range writes and reads to O(log N).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="Lazy Segment Tree Trace: range_add([0..3], +5) then query_sum([1..2])"
                columns={['Tree Node / Span', 'sum / lazy', 'Transition']}
                steps={[
                  {
                    label: 'Initial 8-Leaf Tree',
                    summary: 'Array [2, 4, 1, 3, 5, 2, 6, 1]: all lazy[] tags start at 0.',
                    state: {
                      'n1 [0..7] (root)': 'sum=24, lazy=0',
                      'n2 [0..3]': 'sum=10, lazy=0',
                      'n4 [0..1]': 'sum=6, lazy=0',
                      'n5 [2..3]': 'sum=4, lazy=0',
                      'n9 [1], n10 [2]': '4, 1',
                    },
                  },
                  {
                    label: 'range_add([0..3], +5)',
                    summary: 'n2 [0..3] matches [0..3] exactly! Update n2.sum += 4*5, set n2.lazy = +5, STOP.',
                    status: 'ok',
                    state: {
                      'n1 [0..7] (root)': 'sum=44, lazy=0',
                      'n2 [0..3]': 'sum=30, lazy=+5',
                      'n4 [0..1]': 'sum=6, lazy=0',
                      'n5 [2..3]': 'sum=4, lazy=0',
                      'n9 [1], n10 [2]': '4, 1',
                    },
                  },
                  {
                    label: 'query([1..2]): push(n2)',
                    summary: 'Partial overlap at n2 forces push(n2): propagate +5 down to n4 & n5, clear n2.lazy.',
                    state: {
                      'n1 [0..7] (root)': 'sum=44, lazy=0',
                      'n2 [0..3]': 'sum=30, lazy=0',
                      'n4 [0..1]': 'sum=16, lazy=+5',
                      'n5 [2..3]': 'sum=14, lazy=+5',
                      'n9 [1], n10 [2]': '4, 1',
                    },
                  },
                  {
                    label: 'push(n4) & push(n5)',
                    summary: 'Descending to [1..2] pushes +5 to leaves n8..n11. Query returns n9 (9) + n10 (6) = 15.',
                    status: 'ok',
                    state: {
                      'n1 [0..7] (root)': 'sum=44, lazy=0',
                      'n2 [0..3]': 'sum=30, lazy=0',
                      'n4 [0..1]': 'sum=16, lazy=0',
                      'n5 [2..3]': 'sum=14, lazy=0',
                      'n9 [1], n10 [2]': '9, 6 (sum=15)',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="The Push-Before-Descend Invariant">
                  Always maintain two rules at node <code>v</code>: (1) <code>tree[v]</code> already
                  reflects all updates including <code>lazy[v]</code>, and (2) before inspecting
                  either child <code>2v</code> or <code>2v+1</code>, call <code>push(v)</code> to
                  transfer <code>lazy[v]</code> to both children and reset <code>lazy[v] = 0</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              For composable operations like <code>range_assign</code> + <code>range_add</code>, tag
              composition order matters (assign wipes prior pending add tags, while add increments
              an existing assign tag). In general, Lazy Segment Trees generalize to any affine map{' '}
              <code>x -&gt; a*x + b</code>!
            </p>
          ),
        },
        {
          id: 'sparse-table-rmq',
          title: 'Sparse Tables: O(1) Idempotent Range Minimum Query (RMQ)',
          subtitle:
            'Precomputing 2^k power blocks so Range Minimum Query (RMQ), Greatest Common Divisor (GCD), and bitwise ops answer in O(1) via hardware Count Leading Zeros (CLZ)',
          tag: 'Internals · Static O(1) Range Queries',
          fragments: 2,
          takeaway:
            'For static arrays and idempotent operators (f(x, x) = x), two overlapping 2^k Sparse Table lookups cover any interval [l, r) in O(1) time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SparseTableOverlapSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      O(1) Query Formula via __builtin_clz
                    </div>
                    <MathFormula
                      tex="k = 31 - \operatorname{clz}(r - l), \quad \operatorname{RMQ}(l, r) = \min\!\left(\mathrm{st}[k][l],\; \mathrm{st}[k][r - 2^k]\right)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Hardware <code>CLZ</code> (<code>LZCNT</code>/<code>BSR</code> on x86) computes{' '}
                      <code>floor(log2(len))</code> in 1 CPU cycle—no lookup table needed.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Idempotent vs. Non-Idempotent Guardrail
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Overlap of <code>A[3..4]</code> is exact for <code>min</code>,{' '}
                      <code>max</code>, <code>gcd</code>, <code>&amp;</code>, and <code>|</code>{' '}
                      because <code>f(x, x) = x</code>. It <strong>fails</strong> for{' '}
                      <code>sum</code> or Exclusive-OR (<code>XOR</code>), which would double-count or cancel the
                      overlapping middle!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Sparse Table Cache Layout Tip:</strong> Always index as{' '}
                <code>st[k][i]</code> (row = power <code>k</code>, column = start index{' '}
                <code>i</code>), NOT <code>st[i][k]</code>! During the <code>O(N log N)</code>{' '}
                build, level <code>k</code> reads sequentially from level <code>k - 1</code>, giving
                100% cache-line prefetcher efficiency.
              </p>
              <Callout kind="research" title="Lowest Common Ancestor (LCA) Reduction">
                Bender &amp; Farach-Colton (2000) proved that any static tree’s{' '}
                <strong>Lowest Common Ancestor (LCA)</strong> reduces in <code>O(N)</code> to an
                Euler tour <code>RMQ</code>, giving <code>O(1)</code> LCA queries after{' '}
                <code>O(N log N)</code> Sparse Table preprocessing (or <code>O(N)</code> with
                Four-Russians (tiny precomputed sub-block lookup tables) ±1 RMQ block compression).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The LCA Problem Revisited',
              authors: 'Michael A. Bender, Martin Farach-Colton',
              venue: 'Proceedings of LATIN 2000, LNCS 1776, pp. 88–94',
              year: 2000,
              note: 'Formalizes Sparse Table O(1) RMQ and O(N)-space ±1 RMQ for tree LCA.',
            },
          ],
        },
        {
          id: 'interval-and-kd-trees',
          title: 'Interval Trees & k-dimensional (KD) Trees for Spatial Ranges',
          subtitle:
            'Bounding overlap queries with Red-Black (RB) max_high augmentation for Virtual Memory Areas (VMA) and Axis-Aligned Bounding Boxes (AABB)',
          tag: 'Internals · Multi-Dimensional & Interval Search',
          fragments: 1,
          takeaway:
            'Interval Trees augment balanced trees with max_high to answer 1D overlap queries in O(log N + k), while KD-Trees alternate axis hyperplanes and AABBs for low-dimensional spatial search.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SpatialTreesSvg />
              <Fragment index={1}>
                <Callout kind="pitfall" title="KD-Tree Skewed Mutation & Curse of Dimensionality">
                  Inserting sorted or streaming points into a dynamic KD-Tree ruins median balance
                  (unlike Red-Black or Adelson-Velsky and Landis (AVL) trees, single rotations break alternating axis invariants), forcing
                  periodic subtree rebuilds. Above ~10–16 dimensions, AABB bounding spheres overlap
                  most of the space, degrading KD-Tree queries toward <code>O(N)</code> linear
                  scans (where Hierarchical Navigable Small World (HNSW) or Inverted File (IVF) vector indexes take over).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <ul>
                <li>
                  <strong>Augmented Interval Trees (CLRS):</strong> Store intervals{' '}
                  <code>[low, high]</code> ordered by <code>low</code> inside an RB or AVL tree,
                  maintaining <code>max_high = max(high, left.max_high, right.max_high)</code> in{' '}
                  <code>O(1)</code> per rotation. Finding one overlapping interval takes{' '}
                  <code>O(log N)</code>; enumerating all <code>k</code> overlaps takes{' '}
                  <code>O(k log N)</code> (or <code>O(log N + k)</code> with centered interval
                  trees). Used in OS kernels (e.g., Linux virtual memory area overlap checks) and
                  genomic BED intersection tools.
                </li>
                <li>
                  <strong>2D/3D KD-Trees:</strong> Best for static point clouds (built via{' '}
                  <code>nth_element</code> median partitioning in <code>O(N log N)</code>) or
                  bounding-volume hierarchies (BVH) in graphics/physics.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 17.3: Interval Trees)',
              authors: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein',
              venue: 'MIT Press',
              year: 2022,
              note: 'Proves the augmented max_high pruning theorem for O(log N) interval overlap search.',
            },
            {
              label: 'Multidimensional binary search trees used for associative searching',
              authors: 'Jon Louis Bentley',
              venue: 'Communications of the ACM (CACM), 18(9):509–517',
              year: 1975,
              note: 'Introduces KD-trees for multidimensional range and nearest-neighbor queries.',
            },
          ],
        },
        {
          id: 'check-segment-sparse-interval',
          title: 'Diagnostic Check: Sparse Tables vs. Segment & Fenwick Trees',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Sparse Tables achieve O(1) static queries ONLY for idempotent operators (min, max, gcd); non-idempotent range sums require Fenwick or Segment Trees.',
          visual: (
            <CheckQuestion
              prompt="You have a static 10-million-element array and need millions of arbitrary range-sum queries sum(l, r) in RAM. Why CANNOT you use the two-overlapping-blocks O(1) Sparse Table trick directly for range sums?"
              scenario="Query: sum(1, 7) covered by st[2][1] = sum(1..4) and st[2][3] = sum(3..6)"
              options={[
                {
                  id: 'a',
                  label: 'Range sum is non-idempotent, so overlapping Sparse Table blocks double-count elements',
                },
                {
                  id: 'b',
                  label: 'Sparse Tables require mutable point updates that invalidate all log2(N) power rows',
                },
                {
                  id: 'c',
                  label: 'Hardware __builtin_clz instructions only support minimum and maximum comparisons',
                },
                {
                  id: 'd',
                  label: 'Fenwick Trees use O(N log N) space while Sparse Tables fit inside one cache line',
                },
              ]}
              correctId="a"
              explanation="For sum(1, 7), overlapping [1..4] and [3..6] counts A[3] and A[4] twice! Overlap is only valid for idempotent ops (min, max, gcd, bitwise AND/OR). For static range sums, a simple O(N) prefix-sum array already answers in O(1); for mutable range sums, use a Fenwick or Segment Tree."
            />
          ),
          notes: (
            <p>
              Note that a <em>Disjoint</em> Sparse Table can answer static non-idempotent queries in{' '}
              <code>O(1)</code> using divide-and-conquer prefix/suffix halves, though for static{' '}
              <code>+</code> or <code>XOR</code> a plain <code>O(N)</code> prefix array already gives{' '}
              <code>O(1)</code> queries in <code>8N</code> bytes!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-range-lab-and-synthesis',
      number: '8.2.3',
      title: 'Hardware-Sympathetic Range Engines & Interactive Lab',
      depth: 'sota',
      summary:
        'Memory-footprint vs. capability trade-offs across range structures, followed by our Step-0 POE Fenwick & Lazy Segment Tree simulator.',
      prerequisites: ['segment-trees-sparse-tables'],
      terms: ['Predict-Observe-Explain (POE)', 'Memory Footprint', 'Range-Engine Selection'],
      slides: [
        {
          id: 'sota-range-footprint-comparison',
          title: 'Choosing the Right Range Engine: Memory & Capability Matrix',
          subtitle:
            'Footprint for N = 1,000,000 64-bit elements (8 B/value) across Fenwick, Segment Trees, and Sparse Tables',
          tag: 'SOTA · Range-Engine Selection',
          fragments: 1,
          takeaway:
            'Pick the leanest contiguous structure that satisfies your operator and mutation invariants: Prefix Array -> Fenwick -> Iterative 2N SegTree -> Lazy 4N SegTree.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="RAM Footprint for N = 1,000,000 64-Bit Values (8 B each)"
                defaultScale="log"
                items={[
                  {
                    label: 'Fenwick Tree (1N array)',
                    sublabel: 'Point update + invertible prefix/range query (+, XOR) in O(log N)',
                    value: 7.6,
                    displayValue: '7.6 MiB',
                    tone: 'ok',
                  },
                  {
                    label: 'Iterative Segment Tree (2N array)',
                    sublabel: 'Point update + non-invertible monoid (min, max, gcd) in O(log N)',
                    value: 15.3,
                    displayValue: '15.3 MiB',
                    tone: 'accent',
                  },
                  {
                    label: 'Lazy Segment Tree (4N sum + 4N lazy)',
                    sublabel: 'Range update + range query in O(log N) via deferred tags',
                    value: 61.0,
                    displayValue: '61.0 MiB',
                    tone: 'warn',
                  },
                  {
                    label: 'Sparse Table (20 × N levels)',
                    sublabel: 'Static-only O(1) idempotent RMQ (min, max, gcd) via CLZ',
                    value: 152.6,
                    displayValue: '152.6 MiB',
                    tone: 'danger',
                  },
                ]}
                footnote="Note: A Fenwick Tree fits cleanly inside a modern 16–32 MiB Last-Level Cache (LLC), whereas a 1M-element Sparse Table spills heavily into DRAM."
              />
              <Fragment index={1}>
                <Callout kind="production" title="SOTA Hardware-Sympathetic Tricks">
                  In latency-critical engines, two small tweaks yield huge wins: (1) adding an
                  empty slot per cache-line group (or 1-offset padding) eliminates Fenwick/tree
                  index conflicts, and (2) using <strong>two Fenwick Trees</strong> handles{' '}
                  <code>range_add</code> + <code>range_sum</code> in <code>16N</code> bytes—4x
                  smaller than a <code>4N</code> Lazy Segment Tree!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Before reaching for a heavy recursive Lazy Segment Tree, always verify whether the
              workload actually needs non-invertible range updates: static RMQ fits Sparse Tables,
              mutable invertible ops fit Fenwick Trees, and mutable non-invertible point-updates fit
              Iterative <code>2N</code> Segment Trees.
            </p>
          ),
        },
        {
          id: 'segment-and-fenwick-lab',
          title: 'Interactive Lab: Fenwick LSB Bitwalk & Lazy Segment Tree',
          subtitle:
            'Predict → Observe → Explain (POE) across i & -i bitwalks and deferred lazy propagation tags',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Tracing the exact indices touched by i +/- (i & -i) and lazy[] push boundaries turns range-engine Big-O guarantees into concrete array and tree steps.',
          visual: <SegmentAndFenwickLab />,
          notes: (
            <p>
              Start both modes at Step 0 and commit to a prediction before revealing the trace. In{' '}
              <strong>Mode A</strong>, watch how <code>add(3, +5)</code> and <code>sum(7)</code>{' '}
              intersect exclusively at <code>bit[4]</code>. In <strong>Mode B</strong>, watch{' '}
              <code>range_add([0..3], +5)</code> stop at <code>n2</code>, and then watch{' '}
              <code>query([1..2])</code> trigger <code>push(n2)</code> downward.
            </p>
          ),
        },
        {
          id: 'check-range-engines-synthesis',
          title: 'Diagnostic Check: Selecting a Range Data Structure',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.3',
          fragments: 0,
          takeaway:
            'Range updates combined with non-invertible range queries (such as range-add + range-min) require a Lazy Propagation Segment Tree.',
          visual: (
            <CheckQuestion
              prompt="An analytics engine must support BOTH range_add(l, r, delta) updates AND range_min(l, r) queries over a mutable 1M-element array in O(log N) per operation. Which structure satisfies both requirements?"
              scenario="Operations: range_add([l, r], +delta) and range_min([l, r]) interleaved dynamically"
              options={[
                {
                  id: 'a',
                  label: 'Fenwick Tree for point updates and range-minimum queries across a mutable array',
                },
                {
                  id: 'b',
                  label: 'Sparse Table for dynamic range-add updates and O(1) prefix-sum queries in RAM',
                },
                {
                  id: 'c',
                  label: 'Iterative 2N Segment Tree for O(log N) lazy range-add and range-assign updates',
                },
                {
                  id: 'd',
                  label: 'Lazy 4N Segment Tree for O(log N) range-add updates and O(log N) range queries',
                },
              ]}
              correctId="d"
              explanation="Minimum is non-invertible (ruling out standard Fenwick Trees), dynamic updates rule out static Sparse Tables, and range updates require top-down deferred lazy tags (push before descending)—making a Lazy Propagation Segment Tree the clean O(log N) choice."
            />
          ),
          notes: (
            <p>
              Notice why option C is subtly tricky: a standard bottom-up Iterative <code>2N</code>{' '}
              Segment Tree handles <em>point</em> updates + range queries, not arbitrary deferred
              top-down lazy pushes without extra ancestor-push machinery.
            </p>
          ),
        },
      ],
    },
  ],
};
