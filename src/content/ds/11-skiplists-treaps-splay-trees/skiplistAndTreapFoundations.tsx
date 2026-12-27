import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function SkipListExpressLaneSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Multi-level Skip List express lanes over an 8-key sorted linked list showing O(log n) search path to key 40"
    >
      <defs>
        <marker id="ds11-sl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ds11-sl-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="796" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="29" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Skip List Express Lanes: 8 Sorted Keys [3, 7, 12, 18, 25, 31, 40, 52] — Searching for Key 40
      </text>
      <text x="28" y="45" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Search starts top-left at H[L2]; steps right while next.key &lt;= 40, drops down when next.key &gt; 40
      </text>

      {/* Level Labels */}
      {[
        { lvl: 'L2 (p^2)', y: 74 },
        { lvl: 'L1 (p^1)', y: 122 },
        { lvl: 'L0 (all)', y: 170 },
      ].map((r) => (
        <text key={r.lvl} x="26" y={r.y + 4} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {r.lvl}
        </text>
      ))}

      {/* Sentinel H Tower */}
      {[74, 122, 170].map((y, idx) => (
        <g key={`h-${idx}`}>
          <rect x="86" y={y - 13} width="34" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="103" y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            H
          </text>
        </g>
      ))}

      {/* L2 Express pointer H -> 12 -> NIL */}
      <line x1="120" y1="74" x2="296" y2="74" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#ds11-sl-arr)" />
      <line x1="342" y1="74" x2="736" y2="74" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 3" />
      <text x="210" y="67" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. step H-&gt;12
      </text>

      {/* L1 Express pointers H -> 12 -> 31 -> 52 -> NIL */}
      <line x1="120" y1="122" x2="296" y2="122" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="342" y1="122" x2="518" y2="122" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#ds11-sl-arr)" />
      <line x1="564" y1="122" x2="668" y2="122" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="430" y="115" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        3. step 12-&gt;31
      </text>
      <text x="616" y="115" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        52 &gt; 40!
      </text>

      {/* L0 Base linked list */}
      {[120, 200, 274, 342, 414, 488, 564, 638].map((x1, i) => {
        const isHit = i === 6;
        return (
          <line
            key={`l0e-${i}`}
            x1={x1}
            y1="170"
            x2={x1 + 32}
            y2="170"
            stroke={isHit ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={isHit ? '2.2' : '1.4'}
            markerEnd={isHit ? 'url(#ds11-sl-ok)' : undefined}
          />
        );
      })}

      {/* Drop arrows inside 12 and 31 */}
      <line x1="321" y1="88" x2="321" y2="108" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ds11-sl-arr)" />
      <text x="352" y="101" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        2. drop
      </text>
      <line x1="543" y1="136" x2="543" y2="156" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ds11-sl-ok)" />
      <text x="574" y="149" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. drop
      </text>

      {/* Towers */}
      {[
        { k: '3', x: 154, h: 1, tone: 'neutral' },
        { k: '7', x: 228, h: 1, tone: 'neutral' },
        { k: '12', x: 302, h: 3, tone: 'accent' },
        { k: '18', x: 376, h: 1, tone: 'neutral' },
        { k: '25', x: 450, h: 1, tone: 'neutral' },
        { k: '31', x: 524, h: 2, tone: 'accent' },
        { k: '40', x: 598, h: 1, tone: 'ok' },
        { k: '52', x: 672, h: 2, tone: 'neutral' },
      ].map((n) => {
        const fill =
          n.tone === 'ok' ? 'var(--ok-soft)' : n.tone === 'accent' ? 'var(--accent-soft)' : 'var(--bg-subtle)';
        const stroke =
          n.tone === 'ok' ? 'var(--ok)' : n.tone === 'accent' ? 'var(--accent)' : 'var(--border-strong)';
        const textFill = n.tone === 'ok' ? 'var(--ok)' : n.tone === 'accent' ? 'var(--accent)' : 'var(--text)';
        const ys = n.h === 3 ? [74, 122, 170] : n.h === 2 ? [122, 170] : [170];
        return (
          <g key={`t-${n.k}`}>
            {ys.map((y, idx) => (
              <g key={`c-${n.k}-${idx}`}>
                <rect x={n.x} y={y - 13} width="38" height="26" rx="4" fill={fill} stroke={stroke} strokeWidth="1.5" />
                <text x={n.x + 19} y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={textFill}>
                  {n.k}
                </text>
              </g>
            ))}
          </g>
        );
      })}

      {/* NIL markers */}
      {[74, 122, 170].map((y, i) => (
        <text key={`nil-${i}`} x="752" y={y + 4} fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
          NIL
        </text>
      ))}
      <text x="410" y="206" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        5. L0 step 31 -&gt; 40 (Found in 5 comparisons instead of 7 linear hops!)
      </text>
    </svg>
  );
}

function TreapCartesianDualitySvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Cartesian Treap duality showing simultaneous BST ordering by key and Min-Heap ordering by random priority"
    >
      {/* Left: Input Pairs Table */}
      <rect x="12" y="8" width="330" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        A. Fixed (Key, Random Priority) Pairs
      </text>
      <text x="26" y="45" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sorted by key =&gt; unique Cartesian Tree shape!
      </text>

      {[
        { k: '10', p: '42', role: 'Left leaf of 20' },
        { k: '20', p: '11', role: 'Left child of 35 (p=11 < 42,27)' },
        { k: '25', p: '27', role: 'Right child of 20' },
        { k: '35', p: '04', role: 'GLOBAL ROOT (min prio = 4)' },
        { k: '45', p: '18', role: 'Right child of 35 (min > 35)' },
        { k: '60', p: '63', role: 'Right child of 45' },
      ].map((row, idx) => (
        <g key={row.k}>
          <rect
            x="26"
            y={56 + idx * 25}
            width="302"
            height="21"
            rx="4"
            fill={row.k === '35' ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={row.k === '35' ? 'var(--ok)' : 'var(--border)'}
          />
          <text
            x="36"
            y={70 + idx * 25}
            fontSize="8.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={row.k === '35' ? 'var(--ok)' : 'var(--text)'}
          >
            ({row.k}, p={row.p})
          </text>
          <text x="116" y={70 + idx * 25} fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {row.role}
          </text>
        </g>
      ))}

      {/* Right: Resulting Treap */}
      <rect x="358" y="8" width="450" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="374" y="29" fontSize="11" fontWeight="700" fill="var(--accent)">
        B. Treap = BST(key) + Min-Heap(priority)
      </text>
      <text x="374" y="45" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Left keys &lt; node &lt; Right keys AND parent.p &lt; child.p everywhere
      </text>

      {/* Edges */}
      <line x1="580" y1="74" x2="475" y2="122" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="580" y1="74" x2="685" y2="122" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="475" y1="122" x2="420" y2="174" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="475" y1="122" x2="530" y2="174" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="685" y1="122" x2="740" y2="174" stroke="var(--border-strong)" strokeWidth="1.7" />

      {[
        { k: '35', p: 'p=4', x: 580, y: 74, ok: true },
        { k: '20', p: 'p=11', x: 475, y: 122, ok: false },
        { k: '45', p: 'p=18', x: 685, y: 122, ok: false },
        { k: '10', p: 'p=42', x: 420, y: 174, ok: false },
        { k: '25', p: 'p=27', x: 530, y: 174, ok: false },
        { k: '60', p: 'p=63', x: 740, y: 174, ok: false },
      ].map((n) => (
        <g key={`tr-${n.k}`}>
          <rect
            x={n.x - 32}
            y={n.y - 16}
            width="64"
            height="32"
            rx="7"
            fill={n.ok ? 'var(--ok-soft)' : 'var(--accent-soft)'}
            stroke={n.ok ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth="1.6"
          />
          <text
            x={n.x}
            y={n.y - 1}
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.ok ? 'var(--ok)' : 'var(--text)'}
          >
            k={n.k}
          </text>
          <text
            x={n.x}
            y={n.y + 11}
            textAnchor="middle"
            fontSize="8.2"
            fontFamily="var(--font-mono)"
            fill={n.ok ? 'var(--ok)' : 'var(--accent)'}
          >
            {n.p}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ArenaSkipListPackingSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of fragmented per-level malloc Skip List nodes versus single-allocation Arena-Packed Tower node"
    >
      <rect x="12" y="8" width="388" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Naive Separate-Level Nodes (3-4 mallocs / key)
      </text>
      <text x="26" y="45" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Separate key+down+right ptrs at every tower tier!
      </text>
      {[68, 114, 160].map((y, idx) => (
        <g key={`nv-${idx}`}>
          <rect x="30" y={y - 12} width="260" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
          <text x="42" y={y + 3.5} fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
            malloc #{idx + 1}: key | right* | down* (32 B + 16 B hdr)
          </text>
          {idx < 2 && <line x1="160" y1={y + 12} x2="160" y2={y + 34} stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 2" />}
        </g>
      ))}

      <rect x="416" y="8" width="392" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="29" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Arena-Packed Tower Node (1 Bump Allocation)
      </text>
      <text x="430" y="45" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Flexible array member next[height] inline inside 1 CL!
      </text>
      <rect x="432" y="64" width="360" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="444" y="84" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        struct Node &#123; key_t key; val_t val; uint8_t h; Node* next[h]; &#125;
      </text>
      {[
        { lbl: 'key (8B)', x: 444, w: 66 },
        { lbl: 'val (8B)', x: 514, w: 66 },
        { lbl: 'h', x: 584, w: 28 },
        { lbl: 'next[0]', x: 616, w: 54 },
        { lbl: 'next[1]', x: 674, w: 54 },
        { lbl: 'next[2]', x: 732, w: 52 },
      ].map((f) => (
        <g key={f.lbl}>
          <rect x={f.x} y="95" width={f.w} height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
          <text x={f.x + f.w / 2} y="112" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {f.lbl}
          </text>
        </g>
      ))}
      <text x="612" y="156" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero down* pointers! Dropping L2 -&gt; L1 -&gt; L0 is just idx-- in L1D!
      </text>
      <text x="612" y="174" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        p=1/4 averages 1.33 next[] slots (only 10.6 B ptrs/key on 64-bit)
      </text>
    </svg>
  );
}

const TREAP_SPLIT_MERGE_CODE = `typedef struct Node {
    int key, prio, size;
    struct Node *left, *right;
} Node;
typedef struct { Node *l, *r; } Pair;

// 1. split(t, k): partitions t into L (keys <= k) and R (keys > k)
Pair split(Node *t, int k) {
    if (!t) return (Pair){NULL, NULL};
    if (t->key <= k) {
        Pair p = split(t->right, k);
        t->right = p.l;                     // Hang <= k subtree on t->right
        pull(t);                            // Recompute t->size
        return (Pair){t, p.r};
    } else {
        Pair p = split(t->left, k);
        t->left = p.r;                      // Hang > k subtree on t->left
        pull(t);
        return (Pair){p.l, t};
    }
}

// 2. merge(L, R): preconditions max(L.key) <= min(R.key)
Node *merge(Node *L, Node *R) {
    if (!L || !R) return L ? L : R;
    if (L->prio < R->prio) {                // Min-heap winner stays root!
        L->right = merge(L->right, R);
        pull(L);
        return L;
    } else {
        R->left = merge(L, R->left);
        pull(R);
        return R;
    }
}`;

const TREAP_CODE_STEPS = [
  {
    title: 'Invariant: Split Base Case',
    lines: [8, 9],
    explanation: 'An empty Treap splits cleanly into two null subtrees with zero allocations.',
  },
  {
    title: 'Key <= Pivot Goes Left',
    lines: [10, 11, 12, 13, 14],
    explanation:
      't and t->left stay in L. We recursively split t->right at k; its <= k piece (p.l) re-attaches as t->right without changing any heap priority order.',
  },
  {
    title: 'Key > Pivot Goes Right',
    lines: [15, 16, 17, 18, 19],
    explanation:
      'Symmetric cut: t and t->right stay in R, while the > k piece (p.r) from t->left re-attaches as t->left.',
  },
  {
    title: 'Merge by Min-Heap Priority',
    lines: [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34],
    explanation:
      'Since all keys in L <= all keys in R, whichever root has the smaller random priority becomes the new parent and recurses into its inner child.',
  },
];

export const skiplistAndTreapFoundationsTopic: Topic = {
  id: 'skiplists-and-treaps-foundations',
  number: '6.1',
  title: 'Randomized Ordered Structures: Skip Lists & Treaps',
  summary:
    'Probabilistic express-lane Skip Lists, Cartesian BST+Heap Treaps, Chernoff/Harmonic O(log n) bounds, single-allocation arena tower layouts, and rotation-free split/merge sequence ops.',
  status: 'ready',
  sections: [
    {
      id: 'skiplist-treap-first-principles',
      number: '6.1.1',
      title: 'Express Lanes & Cartesian Duality: Skip Lists and Treaps',
      depth: 'concept',
      summary:
        'Replacing rigid AVL balance factors and Red-Black uncle rotations with coin-flip express lanes (Skip Lists) and random-priority Cartesian duality (Treaps).',
      prerequisites: [
        'Ch 1 (ds-07-linear-basics: linked lists & sentinels)',
        'Ch 5 (ds-09-trees-basics: BST ordering, AVL & Red-Black rotations)',
      ],
      terms: [
        'Skip List',
        'Express Lane Tower',
        'Treap',
        'Cartesian Tree',
      ],
      slides: [
        {
          id: 'skiplist-intuition-express-lanes',
          title: 'First-Principles Intuition: Skip List Express Lanes Over Linked Lists',
          subtitle:
            'How probabilistic multi-level express pointers turn an O(n) sorted singly linked list into an O(log n) search structure with zero rotations',
          tag: 'Basics · First Principles',
          fragments: 2,
          takeaway:
            'Skip Lists layer randomized express-lane linked lists above a sorted base list, achieving O(log n) search without global rebalancing invariants.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SkipListExpressLaneSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Rigid Trees Struggle Under Concurrency
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      AVL and Red-Black trees (Ch 5) require multi-node structural rotations and parent
                      recoloring across 3–4 nodes at once. Locking those subtrees blocks concurrent
                      writers. A <strong>Skip List</strong> (Pugh, 1990) builds sorted express lanes
                      where each node picks its tower height locally via independent coin flips!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Top-Down Express Search Rule
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every element lives on level <code>L0</code>. An element promotes to level{' '}
                      <code>L1</code> with probability <MathFormula tex="p" />, level{' '}
                      <code>L2</code> with <MathFormula tex="p^2" />, and so on. To find key{' '}
                      <code>40</code>, start at sentinel <code>H</code> on the highest level: step
                      right while <code>next.key &lt;= 40</code>; otherwise drop down one level.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of a Skip List as a subway map over a sorted street grid. Every station sits
                on the local line (<code>L0</code>), roughly half (or a quarter) connect to the
                regional line (<code>L1</code>), and a sparse backbone connects major hubs (
                <code>L2</code>, <code>L3</code>, ...).
              </p>
              <Callout kind="invariant" title="Local Insertion Without Global Rebalancing">
                Inserting a new key into a Skip List only updates the predecessor pointers in{' '}
                <code>update[0..h-1]</code> recorded along the search path—it never rotates existing
                neighbors or triggers cascading tree-wide repairs!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Skip Lists: A Probabilistic Alternative to Balanced Trees',
              authors: 'William Pugh',
              venue: 'Communications of the ACM (CACM), 33(6):668–676',
              year: 1990,
              note: 'Introduces randomized multi-level express lists with O(log n) expected search.',
            },
          ],
        },
        {
          id: 'treap-cartesian-duality',
          title: 'Treaps: Tree + Heap Duality Without Balance Factors',
          subtitle:
            'Assigning each key an independent random priority makes a BST isomorphic to a unique Cartesian Tree',
          tag: 'Basics · Randomized BST',
          fragments: 2,
          takeaway:
            'A Treap enforces BST order on keys and Heap order on independent random priorities—uniquely fixing tree shape regardless of insertion order.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <TreapCartesianDualitySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Two Simultaneous Invariants
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every node stores <code>(key, prio)</code>: (a) <strong>BST invariant</strong>{' '}
                      on <code>key</code> (all left keys &lt; <code>x.key</code> &lt; all right
                      keys), and (b) <strong>Min-Heap invariant</strong> on random{' '}
                      <code>prio</code> (<code>parent.prio &lt;= child.prio</code>). The smallest
                      priority key (<MathFormula tex="k=35, p=4" />) is always the root!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. History Independence (Unique Cartesian Tree)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Insert keys <code>[10, 20, 25, 35, 45, 60]</code> in ascending order, descending
                      order, or random order: as long as priorities are distinct, the resulting Treap
                      is <strong>100% identical</strong>! Sorted inputs cannot force the{' '}
                      <MathFormula tex="O(n)" /> skew collapse of plain BSTs (Ch 5).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does a Treap never need AVL balance factors or Red-Black colors? Because sorting
                keys by random priority is probabilistically equivalent to inserting those keys into
                a plain BST in a uniformly random permutation!
              </p>
              <Callout kind="pitfall" title="Priority Collisions & Weak PRNGs">
                If priorities are generated from a tiny 16-bit integer space or a predictable key-hash
                with a known seed, equal or adversarial priorities break history independence. Use
                64-bit cryptographic/keyed random priorities (or SplitMix64 seeded per structure).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Randomized Search Trees (Treaps)',
              authors: 'Raimund Seidel and Cecilia R. Aragon',
              venue: 'Algorithmica, 16(4/5):464–497',
              year: 1996,
              note: 'Formalizes Treaps as randomized Cartesian trees with O(log n) expected depth.',
            },
          ],
        },
        {
          id: 'check-skiplist-treap-intuition',
          title: 'Diagnostic Check: Skip List Search & Treap Uniqueness',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Treap structure depends solely on (key, priority) pairs—never on insertion order—because the minimum priority in every key interval uniquely fixes that subtree root.',
          visual: (
            <CheckQuestion
              scenario="An engineer inserts strictly ascending keys [1, 2, 3, ..., 100000] into a Treap using independent 64-bit random priorities, while another team inserts the exact same (key, prio) pairs in reverse order."
              prompt="How do the two resulting Treaps compare in shape and lookup depth?"
              options={[
                {
                  id: 'a',
                  label: 'Ascending inserts collapse into a right-spine chain of depth 100,000 while descending inserts form a left spine',
                  detail: 'Insertion order dictates spine direction just like an unbalanced Binary Search Tree.',
                },
                {
                  id: 'b',
                  label: 'Both produce the exact same unique Cartesian Tree shape with O(log n) expected depth',
                  detail: 'The minimum-priority element in any contiguous key interval uniquely determines each subtree root.',
                },
                {
                  id: 'c',
                  label: 'Both trees stay identical only if the engineer manually runs AVL LR double rotations after every 100 inserts',
                  detail: 'Treaps require explicit balance factors to defend against sorted key sequences.',
                },
                {
                  id: 'd',
                  label: 'Descending inserts fail because Min-Heap priorities cannot support keys inserted from largest to smallest',
                  detail: 'Min-Heap invariants conflict with descending BST key comparisons.',
                },
              ]}
              correctId="b"
              explanation="With distinct priorities, a Treap is a Cartesian Tree: the node with the globally smallest priority must be the root, keys smaller than the root go left, keys larger go right, and the same rule applies recursively to every interval. Therefore insertion order has zero effect on the final tree shape—both ascending and descending sequences produce the identical balanced tree."
            />
          ),
          notes: (
            <p>
              History independence is one of the strongest properties of Treaps (and Skip Lists): an
              observer looking at the final pointer structure cannot deduce the order in which
              records arrived.
            </p>
          ),
        },
      ],
    },
    {
      id: 'randomized-probabilistic-bounds',
      number: '6.1.2',
      title: 'Formal Theory: Chernoff Skip-List Bounds & Harmonic Treap Depth',
      depth: 'mechanism',
      summary:
        'Deriving high-probability O(log n) Skip List height via geometric tails and Chernoff bounds, plus exact 2*H_n expected Treap depth via Seidel-Aragon indicator variables.',
      prerequisites: ['Section 6.1.1 (Skip Lists & Treaps)'],
      terms: [
        'Geometric Tail Bound',
        'Chernoff Bound',
        'With High Probability (w.h.p.)',
        'Harmonic Number H_n',
      ],
      slides: [
        {
          id: 'skiplist-chernoff-whp-proof',
          title: 'Skip List Formal Bounds: Geometric Tails, Union Bound & Chernoff Search',
          subtitle:
            'Proving that both maximum tower height and search path length stay O(log n) With High Probability (w.h.p.)',
          tag: 'Theory · Probabilistic Proof',
          fragments: 0,
          takeaway:
            'For p = 1/2, Pr[height > c log_2 n] <= n^(1-c) by union bound, and Chernoff tails on backward coin-flip steps guarantee O(log n) search work with probability >= 1 - n^-c.',
          visual: (
            <Derivation
              title="Skip List High-Probability Height & Search Complexity Proof"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Tower Height Distribution (Geometric)',
                  tex: '\\Pr[L_i \\ge k] = p^{k}, \\quad \\mathbb{E}[\\text{ptrs/node}] = \\sum_{k=0}^{\\infty} p^k = \\frac{1}{1 - p}',
                  note: 'Each node starts at level 0 (1 pointer) and advances to level k iff k independent Bernoulli(p) flips succeed. At p=1/2 -> 2 ptrs/node; at p=1/4 -> 4/3 = 1.33 ptrs/node.',
                },
                {
                  label: '2. Union Bound on Maximum Height H_max',
                  tex: '\\Pr\\!\\left[\\max_{1 \\le i \\le n} L_i \\ge c \\log_{1/p} n\\right] \\le \\sum_{i=1}^{n} p^{c \\log_{1/p} n} = n \\cdot n^{-c} = \\frac{1}{n^{c-1}}',
                  note: 'Setting c = 3 for n = 10^6 gives probability <= 10^-12 that any tower exceeds 3 log_{1/p} n levels!',
                },
                {
                  label: '3. Backward Search Walk as Coin Flips',
                  tex: '\\text{Steps from } L_0 \\text{ up to } L_k \\le k \\text{ drops (heads)} + \\text{left steps (tails)}',
                  note: 'Tracing the search path in reverse: every node on the path promotes up with probability p (stopping left steps) or stays at the same level with probability 1-p.',
                },
                {
                  label: '4. Chernoff Tail Bound on Search Work',
                  tex: 'S \\sim \\text{NegBin}(k, p), \\; \\mathbb{E}[S] = \\frac{k}{p} \\implies \\Pr[S > 4 \\mathbb{E}[S]] \\le \\exp\\!\\left(-\\Omega(\\log n)\\right) = n^{-\\Omega(1)}',
                  note: 'Because total drops k <= c log_{1/p} n w.h.p., multiplicative Chernoff bounds guarantee O(log n) search time with probability >= 1 - n^-c.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In algorithms, <strong>Expected <MathFormula tex="O(\log n)" /></strong> alone only
                bounds the average; an adversarial sequence of coin flips could theoretically have
                high variance. Applying the <strong>Union Bound</strong> and{' '}
                <strong>Chernoff Bound</strong> proves something much stronger:{' '}
                <strong>With High Probability (w.h.p.)</strong>, every single lookup across a billion
                operations stays <MathFormula tex="O(\log n)" />.
              </p>
              <Callout kind="invariant" title="Capping MaxLevel in Production">
                If you pick <MathFormula tex="p = 1/4" /> and cap <code>MAX_LEVEL = 32</code> (as
                Redis does), <MathFormula tex="4^{32} = 2^{64}" />—enough to index every 64-bit
                address without ever resizing the sentinel header tower!
              </Callout>
            </>
          ),
        },
        {
          id: 'treap-harmonic-depth-proof',
          title: 'Treap Expected Depth Proof: Ancestor Indicators & Harmonic Numbers',
          subtitle:
            'Seidel & Aragon (1996) backward-looking proof that expected node depth is <= 2 ln n and expected rotations per update is <= 2',
          tag: 'Theory · Expected Depth Proof',
          fragments: 0,
          takeaway:
            'Node i is an ancestor of node j iff i has the strictly smallest random priority among all keys between i and j, occurring with probability 1 / (|j - i| + 1).',
          visual: (
            <Derivation
              title="Seidel–Aragon Exact Expected Depth Proof for Treaps"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Sort Keys by Rank 1..n & Define Indicator A_{i,j}',
                  tex: 'A_{i,j} = \\mathbf{1}[x_i \\text{ is an ancestor of } x_j], \\quad \\text{depth}(x_j) = \\sum_{i \\ne j} A_{i,j}',
                  note: 'Consider the sorted order x_1 < x_2 < ... < x_n regardless of priorities.',
                },
                {
                  label: '2. Cartesian Ancestor Lemma',
                  tex: 'A_{i,j} = 1 \\iff \\text{prio}(x_i) = \\min\\{\\text{prio}(x_m) : m \\text{ between } i \\text{ and } j\\}',
                  note: 'If any key between x_i and x_j had a smaller priority, it would become root of their LCA first and split x_i and x_j into opposite subtrees!',
                },
                {
                  label: '3. Exact Ancestor Probability',
                  tex: '\\Pr[A_{i,j} = 1] = \\frac{1}{|j - i| + 1}',
                  note: 'Every element in the contiguous interval of length |j - i| + 1 is equally likely to hold the minimum independent random priority.',
                },
                {
                  label: '4. Sum Over Left and Right Neighbors -> Harmonic Bound',
                  tex: '\\mathbb{E}[\\text{depth}(x_j)] = \\sum_{i=1}^{j-1} \\frac{1}{j - i + 1} + \\sum_{i=j+1}^{n} \\frac{1}{i - j + 1} = (H_j - 1) + (H_{n-j+1} - 1) < 2 \\ln n',
                  note: 'Since H_n <= ln(n) + 1, expected depth is ~1.386 log_2 n—tighter than Red-Black worst-case 2 log_2 n! Expected rotations per insert/delete is < 2.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how remarkably tight <MathFormula tex="2 \ln n \approx 1.386 \log_2 n" /> is:
                in expectation, a Treap is actually <em>shallower</em> than a worst-case Red-Black
                tree (<MathFormula tex="2 \log_2 n" />) and nearly matches AVL&apos;s{' '}
                <MathFormula tex="1.44 \log_2 n" /> bound!
              </p>
              <Callout kind="research" title="Expected O(1) Rotations Per Update">
                Seidel &amp; Aragon (1996) also prove that inserting or deleting a node in a Treap
                performs <strong>fewer than 2 rotations on average</strong>—because the expected
                length of the right spine of the left subtree plus the left spine of the right
                subtree is bounded by <MathFormula tex="2" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Randomized Search Trees',
              authors: 'Raimund Seidel and Cecilia R. Aragon',
              venue: 'Algorithmica, 16(4/5):464–497',
              year: 1996,
              note: 'Proves 2*ln(n) expected depth and <2 expected rotations per update.',
            },
          ],
        },
        {
          id: 'check-theory-bounds',
          title: 'Diagnostic Check: Skip List Pointer Ratios & Treap Ancestor Probability',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Lowering Skip List promotion probability p from 1/2 to 1/4 cuts average pointers per node from 2.0 to 1.33 at the cost of ~4 comparisons per level.',
          visual: (
            <CheckQuestion
              scenario="A storage engine engineer compares two Skip List promotion probabilities: p = 1/2 versus p = 1/4 across 10 million keys."
              prompt="What is the exact expected number of forward pointers per node for p = 1/4, and how does tower memory compare to p = 1/2?"
              options={[
                {
                  id: 'a',
                  label: '4 pointers/node (2x more pointer RAM than p = 1/2)',
                  detail: 'Higher promotion threshold multiplies allocated level pointers by 1/p.',
                },
                {
                  id: 'b',
                  label: '0.25 pointers/node (cannot even store the L0 base linked list)',
                  detail: 'Only 25% of keys receive a forward pointer on the base level.',
                },
                {
                  id: 'c',
                  label: '4/3 = 1.333 pointers/node (33% fewer pointers than p = 1/2\'s 2.0 pointers/node)',
                  detail: 'Geometric series sum_{k>=0} (1/4)^k = 1 / (1 - 1/4) = 4/3 pointers per node.',
                },
                {
                  id: 'd',
                  label: 'log_4(n) pointers/node (every single node allocates the maximum height array)',
                  detail: 'Every tower pre-allocates log_4(n) pointers regardless of coin flips.',
                },
              ]}
              correctId="c"
              explanation="Every node has at least 1 pointer at L0, plus 1 at L1 with probability p, 1 at L2 with p^2, and so on: E[ptrs] = sum_{k>=0} p^k = 1/(1 - p). At p = 1/2, E[ptrs] = 2.0; at p = 1/4, E[ptrs] = 1/(3/4) = 4/3 = 1.333—saving 33% of all pointer RAM while keeping expected comparisons around 4 * log_4(n) = 2 * log_2(n)."
            />
          ),
          notes: (
            <p>
              This exact geometric sum <MathFormula tex="1/(1-p)" /> explains why production systems
              almost universally pick <MathFormula tex="p = 1/4" /> (Redis, LevelDB, RocksDB) rather
              than textbook <MathFormula tex="p = 1/2" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'skiplist-arena-and-treap-split-merge',
      number: '6.1.3',
      title: 'Internals: Arena-Packed Skip Lists & Treap Split/Merge Sequences',
      depth: 'internals',
      summary:
        'Single-allocation arena tower layout, p=1/4 vs. p=1/2 cache trade-offs, rotation-free split(k)/merge(L,R) Treaps, and Implicit Treaps for O(log n) sequence editing.',
      prerequisites: [
        'Ch 2 (ds-01-memory-layout: 64 B cache lines & contiguous arenas)',
        'Section 6.1.2 (Geometric tower height bounds)',
      ],
      terms: [
        'Arena Allocation',
        'Flexible Array Member (FAM)',
        'Treap split / merge',
        'Implicit Treap',
      ],
      slides: [
        {
          id: 'arena-skiplist-p14-vs-p12',
          title: 'Single-Allocation Arena Skip Lists & p=1/4 vs. p=1/2 Trade-Offs',
          subtitle:
            'Eliminating per-level heap allocations with variable-sized tower nodes and quantifying pointer overhead vs. level-scan comparisons',
          tag: 'Internals · Memory Layout',
          fragments: 1,
          takeaway:
            'Packing next[0..h-1] into a single arena-allocated tower removes down* pointers completely and cuts L0-only nodes to a single 64 B cache-line slice.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ArenaSkipListPackingSvg />
              <Fragment index={1}>
                <MetricChart
                  title="Skip List Promotion Factor p: Pointers/Node vs. Expected Comparisons (N = 10^6)"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'p = 1/2 (Textbook Default)',
                      sublabel: '2.00 ptrs/node (16 B ptrs/key) · avg ~20 levels · ~29.9 key comparisons',
                      value: 200,
                      displayValue: '2.00 ptrs/node · ~30 cmp',
                      tone: 'accent',
                    },
                    {
                      label: 'p = 1/4 (Redis zskiplist, LevelDB, RocksDB)',
                      sublabel: '1.33 ptrs/node (10.7 B ptrs/key) · avg ~10 levels · ~34.9 key comparisons',
                      value: 133,
                      displayValue: '1.33 ptrs/node · ~35 cmp',
                      tone: 'ok',
                    },
                    {
                      label: 'p = 1/8 (Ultra-Thin Memory Mode)',
                      sublabel: '1.14 ptrs/node (9.1 B ptrs/key) · avg ~7 levels · ~46.5 key comparisons',
                      value: 114,
                      displayValue: '1.14 ptrs/node · ~47 cmp',
                      tone: 'warn',
                    },
                  ]}
                  footnote="Optimal theoretical p minimizes comparisons at 1/e ≈ 0.368, but p = 1/4 uses exact 2-bit bitmasks (rand & 3 == 0) with 33% less pointer RAM than p = 1/2."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two classic engineering tricks separate a textbook Skip List from a production engine:
              </p>
              <ul>
                <li>
                  <strong>Zero <code>down*</code> Pointers:</strong> A naive implementation allocates a
                  node struct per level with <code>(key, right*, down*)</code>. In production, a
                  tower is a single contiguous allocation with flexible trailing array{' '}
                  <code>Node* next[h]</code>. Dropping a level is literally{' '}
                  <code>level--</code> on the same pointer!
                </li>
                <li>
                  <strong>Arena Bump Allocation + <code>p = 1/4</code>:</strong> LevelDB/RocksDB
                  carve tower nodes from 4 KiB arena blocks via atomic pointer bump—giving zero{' '}
                  <code>malloc</code> headers, zero heap fragmentation, and fast bitwise level
                  generation (<code>(rnd &amp; 3) == 0</code>).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'treap-split-merge-and-implicit',
          title: 'Treap split(k) / merge(L, R) & Implicit Treap Sequences',
          subtitle:
            'Implementing insert, delete, range split, and persistent version branching in ~30 lines—plus O(log n) array cut/reverse via Implicit Treaps',
          tag: 'Internals · Code & Sequences',
          fragments: 1,
          takeaway:
            'Treap split(k) and merge(L, R) unify insertion, deletion, bulk range extraction, and copy-on-write persistence—and replacing keys with subtree sizes yields an O(log n) Implicit Rope.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Rotation-Free Treap: split(t, k) and merge(L, R)"
                filename="treap_split_merge.c"
                language="c"
                code={TREAP_SPLIT_MERGE_CODE}
                steps={TREAP_CODE_STEPS}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Universal Primitives: Insert, Delete &amp; Range Cut
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>insert(x)</code> = <code>split(root, x.key)</code> +{' '}
                      <code>merge(merge(L, x), R)</code>. Extracting an entire range{' '}
                      <code>[a, b]</code> in <MathFormula tex="O(\log n)" /> is just two{' '}
                      <code>split</code> calls! Adding path-copying inside <code>split/merge</code>{' '}
                      makes the Treap <strong>fully persistent</strong> (Ch 10)!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Implicit Treap (Key = Subtree Rank)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Drop <code>key</code> completely and use <code>size(left)</code> as the
                      implicit 0-based index! Now <code>split(t, pos)</code> +{' '}
                      <code>merge(L, R)</code> supports <MathFormula tex="O(\log n)" /> middle-of-array
                      insertion, deletion, block cut-and-paste, and lazy range reversal (like an
                      Editor Rope in Ch 10).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In competitive systems and text-buffer engines, <code>split</code>/<code>merge</code>{' '}
                Treaps eliminate the hardest bug source in balanced trees: multi-case deletion
                rotations. Even better, augmenting each node with lazy flags (e.g.,{' '}
                <code>bool rev</code> or <code>int64_t add_delta</code>) turns an Implicit Treap into
                a dynamic segment tree that can cut, move, or reverse entire array slices in{' '}
                <MathFormula tex="O(\log n)" />!
              </p>
              <Callout kind="production" title="Watch the Recursion Stack on C++ Treaps">
                With expected depth <MathFormula tex="\approx 1.39 \log_2 n" />, a{' '}
                <MathFormula tex="10^7" />-node Treap has depth ~32–45 (safe for a thread stack),
                though production systems either write iterative <code>split</code>/<code>merge</code>{' '}
                loops or verify priority uniqueness to guarantee stack safety.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-arena-split-merge',
          title: 'Diagnostic Check: Implicit Treap Sequence Splitting',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 6.1.3',
          fragments: 0,
          takeaway:
            'An Implicit Treap tracks subtree sizes instead of explicit keys so split(t, pos) cuts any sequence at index pos in O(log n) expected time.',
          visual: (
            <CheckQuestion
              scenario="You need an in-memory sequence buffer of 1,000,000 items supporting O(log n) middle-of-array insert, delete, and moving a contiguous slice [l..r] to the front of the buffer."
              prompt="How does an Implicit Treap execute move_to_front(l, r) in O(log n) expected time without storing explicit array indices?"
              options={[
                {
                  id: 'a',
                  label: 'Use split(root, r) and split(L, l-1) via left subtree sizes to isolate slice M, then merge(M, merge(A, B))',
                  detail: 'Subtree size acts as an implicit positional key during split, and merge reorders slices in O(log n).',
                },
                {
                  id: 'b',
                  label: 'Re-index every element in slice [l..r] by adding -l to each node key and running Floyd heapify',
                  detail: 'Updating explicit keys restores min-heap order across the slice.',
                },
                {
                  id: 'c',
                  label: 'Promote every node in [l..r] to Skip List level L31 so forward pointers jump directly to index 0',
                  detail: 'Max-level towers bypass prefix scanning during slice moves.',
                },
                {
                  id: 'd',
                  label: 'Perform r - l + 1 single rotations so every element in [l..r] moves past index 0 one by one',
                  detail: 'Individual swaps preserve BST invariants without splitting.',
                },
              ]}
              correctId="a"
              explanation="In an Implicit Treap, each node stores its subtree size sz; the implicit index of node t within its subtree is sz(t->left). Splitting at index r + 1 gives [0..r] and [r+1..n-1]; splitting [0..r] at l isolates A=[0..l-1] and M=[l..r]. Calling merge(M, merge(A, B)) places M at index 0 in just 2 splits + 2 merges = O(log n) expected time!"
            />
          ),
          notes: (
            <p>
              This exact 3-way split-and-remerge pattern is why Implicit Treaps are a staple for
              persistent sequence buffers and dynamic order-statistic structures.
            </p>
          ),
        },
      ],
    },
  ],
};
