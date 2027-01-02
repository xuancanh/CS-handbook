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
      <line x1="340" y1="74" x2="736" y2="74" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="210" y="67" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. step H-&gt;12
      </text>
      <text x="538" y="67" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        NIL &gt; 40!
      </text>

      {/* L1 Express pointers H -> 12 -> 31 -> 52 -> NIL */}
      <line x1="120" y1="122" x2="302" y2="122" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="340" y1="122" x2="518" y2="122" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#ds11-sl-arr)" />
      <line x1="562" y1="122" x2="672" y2="122" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="710" y1="122" x2="736" y2="122" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 3" />
      <text x="430" y="115" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        3. step 12-&gt;31
      </text>
      <text x="617" y="115" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        52 &gt; 40!
      </text>

      {/* L0 Base linked list */}
      {[
        { x1: 120, x2: 154 },
        { x1: 192, x2: 228 },
        { x1: 266, x2: 302 },
        { x1: 340, x2: 376 },
        { x1: 414, x2: 450 },
        { x1: 488, x2: 524 },
        { x1: 562, x2: 592 },
        { x1: 636, x2: 672 },
      ].map((seg, i) => {
        const isHit = i === 6;
        return (
          <line
            key={`l0e-${i}`}
            x1={seg.x1}
            y1="170"
            x2={seg.x2}
            y2="170"
            stroke={isHit ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={isHit ? '2.2' : '1.4'}
            markerEnd={isHit ? 'url(#ds11-sl-ok)' : undefined}
          />
        );
      })}
      <line x1="710" y1="170" x2="736" y2="170" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 3" />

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
        5. L0 step 31 -&gt; 40 (3 forward hops + 2 drops = 5 moves vs. 7 linear hops!)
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
          <rect x="34" y={y - 12} width="344" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
          <text x="206" y={y + 3.5} textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
            malloc #{idx + 1}: key | right* | down* (32 B + 16 B hdr)
          </text>
          {idx < 2 && <line x1="206" y1={y + 12} x2="206" y2={y + 34} stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 2" />}
        </g>
      ))}

      <rect x="416" y="8" width="392" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="29" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Arena-Packed Tower Node (1 Bump Allocation)
      </text>
      <text x="430" y="45" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Flexible array member next[height] inline inside 1 CL!
      </text>
      <rect x="430" y="64" width="364" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="612" y="84" textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        struct Node &#123; key_t key; val_t val; uint8_t h; Node* next[h]; &#125;
      </text>
      {[
        { lbl: 'key (8B)', x: 444, w: 62 },
        { lbl: 'val (8B)', x: 510, w: 62 },
        { lbl: 'h', x: 576, w: 26 },
        { lbl: 'next[0]', x: 606, w: 54 },
        { lbl: 'next[1]', x: 664, w: 54 },
        { lbl: 'next[2]', x: 722, w: 54 },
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

// Helper: pull(t) recomputes t->size = 1 + sz(t->left) + sz(t->right)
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
    lines: [9, 10],
    explanation: 'An empty Treap splits cleanly into two null subtrees with zero allocations.',
  },
  {
    title: 'Key <= Pivot Goes Left',
    lines: [11, 12, 13, 14, 15],
    explanation:
      't and t->left stay in L. We recursively split t->right at k; its <= k piece (p.l) re-attaches as t->right without changing any heap priority order.',
  },
  {
    title: 'Key > Pivot Goes Right',
    lines: [16, 17, 18, 19, 20, 21],
    explanation:
      'Symmetric cut: t and t->right stay in R, while the > k piece (p.r) from t->left re-attaches as t->left.',
  },
  {
    title: 'Merge by Min-Heap Priority',
    lines: [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Rigid Balanced Trees Are Hard to Lock
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      AVL and Red-Black trees (self-balancing binary search trees that store exact
                      heights or red/black colors) keep depth strict by executing multi-node
                      rotations and recoloring cascades across 3–4 nodes at once. Locking those
                      subtrees stalls concurrent writers. A <strong>Skip List</strong> (Pugh, 1990)
                      avoids global repairs entirely: every inserted key picks its own{' '}
                      <strong>express-lane tower height</strong> by flipping an independent coin
                      with promotion probability <MathFormula tex="p" /> (heads = promote up one
                      level, tails = stop).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Worked Trace: Express Search for Key 40
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every key sits on <code>L0</code>; roughly fraction <MathFormula tex="p" />{' '}
                      reach <code>L1</code> and <MathFormula tex="p^2" /> reach <code>L2</code>.
                      Rule: move right while <code>next.key &lt;= target</code>; else drop down one
                      level. Starting at sentinel <code>H[L2]</code>: (1) peek <code>12 &lt;= 40</code>{' '}
                      &rarr; step to <code>12</code>; (2) peek <code>NIL</code> &rarr; drop to{' '}
                      <code>12[L1]</code>; (3) peek <code>31 &lt;= 40</code> &rarr; step to{' '}
                      <code>31</code>; (4) peek <code>52 &gt; 40</code> &rarr; drop to{' '}
                      <code>31[L0]</code>; (5) step to <code>40</code>. Found in 5 moves!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of a Skip List as a commuter rail map layered above a sorted street line.
                Every key sits on the base list (<code>L0</code>) so sorted scans always work, while
                each node flips a biased coin with probability <MathFormula tex="p" />: each heads
                promotes it into a taller express lane (<code>L1</code>, <code>L2</code>, ...) that
                jumps over whole clusters of keys.
              </p>
              <p>
                Tracing <code>40</code> above: start at sentinel <code>H[L2]</code>, hop to{' '}
                <code>12</code> (skipping <code>3, 7</code>), drop on <code>NIL</code> to{' '}
                <code>12[L1]</code>, hop to <code>31</code> (skipping <code>18, 25</code>), drop
                on <code>52 &gt; 40</code> to <code>L0</code>, and step onto <code>40</code>.
              </p>
              <Callout kind="invariant" title="Local Insertion Without Global Rebalancing">
                Inserting a key only updates the predecessor pointers in{' '}
                <code>update[0..h-1]</code> along the search path—never rotating neighbors or
                triggering cascading tree-wide repairs.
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. BST Key Order + Min-Heap Priority Order
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every node stores <code>(key, prio)</code>: (a) <strong>BST order</strong> on{' '}
                      <code>key</code> (all left keys &lt; <code>x.key</code> &lt; all right keys),
                      and (b) <strong>Min-Heap order</strong> on an independent random integer{' '}
                      <code>prio</code> (<code>parent.prio &lt;= child.prio</code>). A{' '}
                      <strong>Cartesian Tree</strong> fixes the root to the smallest priority in the
                      whole range—here <MathFormula tex="(35, p=4)" />—then puts smaller keys left
                      (root <code>20, p=11</code>) and larger keys right (root <code>45, p=18</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. History Independence (Defeats Sorted Skew)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Unlike plain unbalanced binary search trees (where inserting sorted keys
                      builds a degenerate chain of height <MathFormula tex="n" />), inserting{' '}
                      <code>[10, 20, 25, 35, 45, 60]</code> ascending, descending, or shuffled
                      always builds the <strong>exact same</strong> Treap as long as priorities are
                      distinct!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Treap</strong> glues together a Binary Search Tree (sorted by key) and a
                Min-Heap (ordered by a fresh random priority). Look at the six pairs above:{' '}
                <code>35 (p=4)</code> has the smallest priority overall, so it is forced to be the
                global root. Smaller keys fall left (winner <code>20, p=11</code>); larger keys fall
                right (winner <code>45, p=18</code>).
              </p>
              <p>
                Because every key interval has one unique minimum-priority winner, the finished tree
                shape ignores arrival order completely—it matches an ordinary BST built from a
                uniformly random shuffle of those keys, with zero balance factors or color bits.
              </p>
              <Callout kind="pitfall" title="Priority Collisions & Weak PRNGs">
                Tiny 16-bit priorities or predictable key hashes break history independence. Use
                64-bit keyed random priorities (or SplitMix64 seeded freshly per structure).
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
            <>
              <p>
                History independence guarantees that an observer inspecting a finished Treap cannot
                tell whether keys arrived sorted, reversed, or shuffled—the minimum priority inside
                each interval pins down every subtree root uniquely.
              </p>
              <p>
                That rules out the classic sorted-input BST skew attack, provided priorities come
                from a fresh random generator. Next, we prove exact depth and height bounds.
              </p>
            </>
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
                  note: 'L_i = random tower level of node i; p = coin-flip promotion probability. Each node starts at level 0 (1 pointer) and reaches level k iff k independent flips land heads. At p=1/2 -> 2.0 ptrs/node; at p=1/4 -> 4/3 = 1.33 ptrs/node.',
                },
                {
                  label: '2. Union Bound on Maximum Height H_max',
                  tex: '\\Pr\\!\\left[\\max_{1 \\le i \\le n} L_i \\ge c \\log_{1/p} n\\right] \\le \\sum_{i=1}^{n} p^{c \\log_{1/p} n} = n \\cdot n^{-c} = \\frac{1}{n^{c-1}}',
                  note: 'Here c > 1 is a chosen safety constant. Concrete check: for n = 1,000,000, p = 1/2, and c = 3, the chance that ANY tower exceeds 3 * 20 = 60 levels is at most 1 / (10^6)^2 = 10^-12!',
                },
                {
                  label: '3. Backward Search Walk as Coin Flips',
                  tex: '\\text{Steps from } L_0 \\text{ up to } L_k \\le k \\text{ drops (heads)} + \\text{left steps (tails)}',
                  note: 'Reversing the search path from the target back to H[top]: every step up happened iff that node flipped heads (probability p), and every step left stayed on the same level (tails, probability 1 - p).',
                },
                {
                  label: '4. Chernoff Tail Bound on Search Work',
                  tex: 'S \\sim \\text{NegBin}(k, p), \\; \\mathbb{E}[S] = \\frac{k}{p} \\implies \\Pr[S > 4 \\mathbb{E}[S]] \\le \\exp\\!\\left(-\\Omega(\\log n)\\right) = n^{-\\Omega(1)}',
                  note: 'S = total steps before observing k heads (a Negative Binomial count). Because k <= c log_{1/p} n with high probability (w.h.p.), multiplicative Chernoff bounds guarantee O(log n) search time with probability >= 1 - n^-c.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Saying search takes <strong>expected</strong> <MathFormula tex="O(\log n)" /> time
                only describes the average. Steps 1 and 2 upgrade that to{' '}
                <strong>With High Probability (w.h.p.)</strong>: summing the geometric failure tail{' '}
                <MathFormula tex="n^{-c}" /> across all <MathFormula tex="n" /> keys gives at most{' '}
                <MathFormula tex="1/n^{c-1}" />. At one million keys and <MathFormula tex="c = 3" />,
                the odds of any tower exceeding level 60 are below one in a trillion.
              </p>
              <p>
                Steps 3 and 4 walk the search path backwards: going up happens on heads (probability{' '}
                <MathFormula tex="p" />), stepping left on tails (<MathFormula tex="1-p" />). The
                resulting negative binomial tail decays exponentially past its mean, bounding lookup
                work to <MathFormula tex="O(\log n)" /> w.h.p.
              </p>
              <Callout kind="invariant" title="Capping MaxLevel in Production">
                With <MathFormula tex="p = 1/4" /> and <code>MAX_LEVEL = 32</code> (as Redis uses),{' '}
                <MathFormula tex="4^{32} = 2^{64}" />—enough for 64-bit scale without resizing the
                sentinel header.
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
                  note: 'Sort keys as x_1 < x_2 < ... < x_n regardless of priorities. Indicator A_{i,j} equals 1 if x_i sits strictly above x_j on the search path, and 0 otherwise.',
                },
                {
                  label: '2. Cartesian Ancestor Lemma',
                  tex: 'A_{i,j} = 1 \\iff \\text{prio}(x_i) = \\min\\{\\text{prio}(x_m) : m \\text{ between } i \\text{ and } j\\}',
                  note: 'If any key between x_i and x_j held a smaller priority, it would become root of their lowest common ancestor (LCA) first and split x_i and x_j into opposite subtrees!',
                },
                {
                  label: '3. Exact Ancestor Probability',
                  tex: '\\Pr[A_{i,j} = 1] = \\frac{1}{|j - i| + 1}',
                  note: 'Example: if x_i and x_j have 2 keys between them (|j - i| = 3), the closed interval has 4 keys; each is equally likely (prob 1/4) to hold the minimum random priority.',
                },
                {
                  label: '4. Sum Over Left and Right Neighbors -> Harmonic Bound',
                  tex: '\\mathbb{E}[\\text{depth}(x_j)] = \\sum_{i=1}^{j-1} \\frac{1}{j - i + 1} + \\sum_{i=j+1}^{n} \\frac{1}{i - j + 1} = (H_j - 1) + (H_{n-j+1} - 1) < 2 \\ln n',
                  note: 'Here H_n = 1 + 1/2 + 1/3 + ... + 1/n is the n-th Harmonic Number (<= ln n + 1). So expected depth is ~1.386 log_2 n—shallower than Red-Black worst-case 2 log_2 n!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Seidel and Aragon (1996) line the keys up in sorted order and ask whether{' '}
                <MathFormula tex="x_i" /> is an ancestor of <MathFormula tex="x_j" />. If two keys
                sit between them, the block has 4 keys total; any middle key with the smallest
                priority separates them forever, so <MathFormula tex="x_i" /> wins with exact
                probability <MathFormula tex="1/4" />.
              </p>
              <p>
                Summing those probabilities left and right yields two Harmonic Numbers, capping
                expected depth below <MathFormula tex="2 \ln n \approx 1.386 \log_2 n" />—shallower
                on average than worst-case Red-Black trees (<MathFormula tex="2 \log_2 n" />).
              </p>
              <Callout kind="research" title="Expected O(1) Rotations Per Update">
                Inserting or deleting in a Treap averages <strong>fewer than 2 rotations</strong>,
                because the expected combined length of the two stitched spines is bounded by 2.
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
            <>
              <p>
                Lowering <MathFormula tex="p" /> from <MathFormula tex="1/2" /> to{' '}
                <MathFormula tex="1/4" /> trims expected forward pointers from 2.0 to 1.33 per
                node—saving a third of pointer RAM for only a few extra comparisons.
              </p>
              <p>
                That memory-to-speed sweet spot explains why Redis, LevelDB, and RocksDB all pick{' '}
                <MathFormula tex="p = 1/4" /> over textbook <MathFormula tex="p = 1/2" />.
              </p>
            </>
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
                Two layout upgrades separate production Skip Lists from naive textbook code. First,
                instead of calling <code>malloc</code> once per tower tier with duplicate keys and{' '}
                <code>down*</code> pointers (panel A), pack the entire tower into one allocation
                using a flexible array member <code>Node* next[h]</code> (panel B). Dropping levels
                becomes a simple integer decrement (<code>level--</code>) right inside L1D cache.
              </p>
              <p>
                Second, carve nodes sequentially from 4 KiB bump-pointer arenas with{' '}
                <MathFormula tex="p = 1/4" />: generating random tower heights reduces to a fast
                two-bit mask test (<code>(rnd &amp; 3) == 0</code>), allocator metadata headers
                vanish, heap fragmentation drops dramatically, and average pointer overhead shrinks
                to 10.7 bytes per key on 64-bit CPUs.
              </p>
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Universal Primitives: Insert, Delete &amp; Range Cut
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>insert(x)</code> = <code>split(root, x.key)</code> +{' '}
                      <code>merge(merge(L, x), R)</code>. Extracting an entire range{' '}
                      <code>[a, b]</code> in <MathFormula tex="O(\log n)" /> is just two{' '}
                      <code>split</code> calls! Cloning only the modified nodes along the{' '}
                      <MathFormula tex="O(\log n)" /> recursion path makes the Treap{' '}
                      <strong>fully persistent</strong> (preserving every prior snapshot untouched).
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Implicit Treap (Key = Subtree Rank)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Drop <code>key</code> completely and use <code>size(left)</code> as the
                      implicit 0-based index! Now <code>split(t, pos)</code> +{' '}
                      <code>merge(L, R)</code> supports <MathFormula tex="O(\log n)" /> middle-of-array
                      insertion, deletion, block cut-and-paste, and lazy range reversal—acting just
                      like an <strong>Editor Rope</strong> (a tree-backed text buffer that edits
                      large documents without shifting contiguous arrays).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice what is <em>missing</em> from the C code above: zero rotate helpers and zero
                two-child deletion cases. Two recursive primitives—<code>split</code> and{' '}
                <code>merge</code>—cover insert, delete, and range extraction in ~30 lines.
              </p>
              <p>
                During <code>split(t, k)</code>, each node stays in the left or right half and
                re-attaches the matching recursive piece underneath. Heap priority order survives
                automatically because subtrees only move downward beneath smaller-priority roots.
              </p>
              <p>
                Dropping explicit keys and indexing by <code>size(t-&gt;left)</code> yields an{' '}
                <strong>Implicit Treap</strong> capable of <MathFormula tex="O(\log n)" /> slice
                moves and lazy reversals.
              </p>
              <Callout kind="production" title="Watch the Recursion Stack">
                At <MathFormula tex="10^7" /> nodes, expected depth is ~32–45 (thread-stack safe),
                though production engines prefer iterative loops or verified random priorities.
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
            <>
              <p>
                That three-piece split-and-remerge recipe is the signature superpower of Implicit
                Treaps. Because every node tracks its own subtree size, cutting a sequence at any
                boundary behaves just like cutting a deck of cards—even when a million items sit
                in the buffer.
              </p>
              <p>
                When coding this in practice, pay close attention to 0-based inclusive versus
                exclusive indices: splitting at <code>r</code> (inclusive) followed by{' '}
                <code>l - 1</code> cleanly isolates <code>[l..r]</code> with zero element shifting.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
