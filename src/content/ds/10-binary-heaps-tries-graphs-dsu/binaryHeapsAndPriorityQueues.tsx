import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function BinaryHeapImplicitArraySvg() {
  const treeNodes = [
    { idx: 0, val: '3', x: 185, y: 72, tone: 'ok' },
    { idx: 1, val: '7', x: 105, y: 126, tone: 'accent' },
    { idx: 2, val: '5', x: 265, y: 126, tone: 'accent' },
    { idx: 3, val: '12', x: 65, y: 182, tone: 'neutral' },
    { idx: 4, val: '9', x: 145, y: 182, tone: 'neutral' },
    { idx: 5, val: '10', x: 225, y: 182, tone: 'neutral' },
    { idx: 6, val: '8', x: 305, y: 182, tone: 'neutral' },
  ] as const;

  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
  ];

  const arrValues = ['3', '7', '5', '12', '9', '10', '8'];

  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Binary Min-Heap stored as a complete binary tree on the left and a zero-pointer contiguous array A[0..6] on the right with 2i+1 and 2i+2 index links"
    >
      {/* Left panel: Complete Binary Tree view */}
      <rect
        x="12"
        y="8"
        width="346"
        height="220"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Logical Complete Binary Tree (CBT)
      </text>
      <text x="28" y="46" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Heap-Order: A[parent(i)] &lt;= A[i] (min at root [0])
      </text>

      {edges.map(([p, c]) => (
        <line
          key={`${p}-${c}`}
          x1={treeNodes[p].x}
          y1={treeNodes[p].y}
          x2={treeNodes[c].x}
          y2={treeNodes[c].y}
          stroke="var(--border-strong)"
          strokeWidth="1.6"
        />
      ))}

      {treeNodes.map((n) => {
        const fill =
          n.tone === 'ok'
            ? 'var(--ok-soft)'
            : n.tone === 'accent'
            ? 'var(--accent-soft)'
            : 'var(--bg-subtle)';
        const stroke =
          n.tone === 'ok'
            ? 'var(--ok)'
            : n.tone === 'accent'
            ? 'var(--accent)'
            : 'var(--border-strong)';
        const txt =
          n.tone === 'ok' ? 'var(--ok)' : n.tone === 'accent' ? 'var(--accent)' : 'var(--text)';
        return (
          <g key={n.idx}>
            <circle cx={n.x} cy={n.y} r="17" fill={fill} stroke={stroke} strokeWidth="1.7" />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={txt}
            >
              {n.val}
            </text>
            <text
              x={n.x + 21}
              y={n.y - 8}
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text-faint)"
            >
              [{n.idx}]
            </text>
          </g>
        );
      })}

      {/* Right panel: Physical Contiguous Array */}
      <rect
        x="374"
        y="8"
        width="434"
        height="220"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="390" y="30" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Physical Contiguous Array A[0..6] (0 Pointers!)
      </text>
      <text x="390" y="46" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Level-order Breadth-First Search (BFS): 0 mallocs/node
      </text>

      {arrValues.map((v, i) => {
        const bx = 392 + i * 56;
        const isRoot = i === 0;
        const isChildOf1 = i === 3 || i === 4;
        const isNode1 = i === 1;
        return (
          <g key={i}>
            <rect
              x={bx}
              y="90"
              width="50"
              height="38"
              rx="6"
              fill={
                isRoot
                  ? 'var(--ok-soft)'
                  : isNode1
                  ? 'var(--accent-soft)'
                  : isChildOf1
                  ? 'var(--purple-soft)'
                  : 'var(--bg-subtle)'
              }
              stroke={
                isRoot
                  ? 'var(--ok)'
                  : isNode1
                  ? 'var(--accent)'
                  : isChildOf1
                  ? 'var(--purple)'
                  : 'var(--border-strong)'
              }
              strokeWidth="1.5"
            />
            <text
              x={bx + 25}
              y="114"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isRoot ? 'var(--ok)' : isNode1 ? 'var(--accent)' : 'var(--text)'}
            >
              {v}
            </text>
            <text
              x={bx + 25}
              y="82"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              fill="var(--text-muted)"
            >
              [{i}]
            </text>
          </g>
        );
      })}

      {/* Index link arcs from i=1 -> 2(1)+1=3 and 2(1)+2=4 */}
      <path
        d="M 473 128 Q 529 162 585 128"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
      <path
        d="M 473 128 Q 557 180 641 128"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
      <text x="562" y="172" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        i=1 -&gt; left = 2(1)+1 = 3, right = 2(1)+2 = 4
      </text>

      <rect x="392" y="186" width="398" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="591" y="205" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        parent(i)=floor((i-1)/2) · left(i)=2i+1 · right(i)=2i+2
      </text>
    </svg>
  );
}

const HEAP_TRACE_STEPS = [
  {
    label: 'Initial Heap',
    summary: 'Valid 7-element Min-Heap A[0..6] = [3, 7, 5, 12, 9, 10, 8]. Root A[0] = 3 is global minimum.',
    status: 'normal' as const,
    state: {
      'n (size)': '7',
      'A[0..6]': '[3, 7, 5, 12, 9, 10, 8]',
      'A[7]': '—',
      'Active Op': 'Ready (min = 3)',
      'Heap Invariant': 'Valid: A[parent(i)] <= A[i]',
    },
  },
  {
    label: 'push(2): Append',
    summary: 'Append new key 2 at next open CBT slot A[7] (parent is floor((7-1)/2) = 3, A[3] = 12).',
    status: 'fault' as const,
    state: {
      'n (size)': '8',
      'A[0..6]': '[3, 7, 5, 12, 9, 10, 8]',
      'A[7]': '2 (NEW)',
      'Active Op': 'sift_up(i=7): 2 < A[3]=12!',
      'Heap Invariant': 'Violated at edge (3 -> 7)',
    },
  },
  {
    label: 'sift_up: 7->3->1',
    summary: 'Swap A[7]=2 with A[3]=12, then A[3]=2 with parent A[1]=7. Now at i=1 vs parent A[0]=3.',
    status: 'normal' as const,
    state: {
      'n (size)': '8',
      'A[0..6]': '[3, 2, 5, 7, 9, 10, 8]',
      'A[7]': '12',
      'Active Op': 'sift_up(i=1): 2 < A[0]=3!',
      'Heap Invariant': 'Violated at edge (0 -> 1)',
    },
  },
  {
    label: 'sift_up: Root 2',
    summary: 'Swap A[1]=2 with A[0]=3. Reached i=0 -> stop! New global minimum is 2.',
    status: 'ok' as const,
    state: {
      'n (size)': '8',
      'A[0..6]': '[2, 3, 5, 7, 9, 10, 8]',
      'A[7]': '12',
      'Active Op': 'push(2) complete (3 swaps)',
      'Heap Invariant': 'Restored ✓',
    },
  },
  {
    label: 'pop_min(): Move Last',
    summary: 'Return A[0]=2, overwrite A[0] with last leaf A[7]=12, decrement n to 7.',
    status: 'fault' as const,
    state: {
      'n (size)': '7',
      'A[0..6]': '[12, 3, 5, 7, 9, 10, 8]',
      'A[7]': 'popped (returned 2)',
      'Active Op': 'sift_down(i=0): min(3, 5) = A[1]=3',
      'Heap Invariant': 'Violated at root i=0 (12 > 3)',
    },
  },
  {
    label: 'sift_down: 0->1->3',
    summary: 'Swap A[0]=12 with smaller child A[1]=3, then swap A[1]=12 with smaller child A[3]=7. At i=3, 2*3+1=7 >= n -> stop!',
    status: 'ok' as const,
    state: {
      'n (size)': '7',
      'A[0..6]': '[3, 7, 5, 12, 9, 10, 8]',
      'A[7]': '—',
      'Active Op': 'pop_min() complete (2 swaps)',
      'Heap Invariant': 'Restored ✓',
    },
  },
];

const HEAP_C_CODE = `// 0-indexed contiguous Min-Heap over array a[0..n-1]
static inline void sift_up(int *a, size_t i) {
    int key = a[i]; // hole-method avoids 3 writes per level
    while (i > 0) {
        size_t p = (i - 1) >> 1; // safe: i > 0 prevents underflow
        if (a[p] <= key) break;
        a[i] = a[p];
        i = p;
    }
    a[i] = key;
}

static inline void sift_down(int *a, size_t n, size_t i) {
    int key = a[i];
    size_t half = n >> 1; // indices >= half have 0 children
    while (i < half) {
        size_t c = (i << 1) + 1;
        size_t r = c + 1;
        if (r < n && a[r] < a[c]) c = r; // pick smaller child
        if (key <= a[c]) break;
        a[i] = a[c];
        i = c;
    }
    a[i] = key;
}

void build_min_heap(int *a, size_t n) {
    if (n < 2) return;
    for (size_t i = n >> 1; i > 0; ) {
        sift_down(a, n, --i); // Floyd's bottom-up O(n) pass
    }
}`;

const HEAP_CODE_STEPS = [
  {
    title: 'Hole-Method sift_up & Unsigned Guard',
    lines: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    tag: 'O(log n) · 1 write/level',
    explanation:
      'Saving key = a[i] before the loop performs 1 assignment per climbed level instead of 3 swaps. Checking while (i > 0) guarantees (i - 1) >> 1 never underflows unsigned size_t.',
  },
  {
    title: 'Leaf Boundary half = n >> 1',
    lines: [13, 14, 15, 16, 17, 18],
    tag: 'Zero out-of-bounds checks on left',
    explanation:
      'Every index i < (n >> 1) is guaranteed to have a valid left child c = 2i + 1 < n. Only the right child r = c + 1 needs the r < n bounds check before selecting min(a[c], a[r]).',
  },
  {
    title: 'Stop Early When Heap-Order Holds',
    lines: [19, 20, 21, 22, 23],
    tag: 'O(1) average push',
    explanation:
      'As soon as key <= a[c], both children are >= key by induction, so the loop exits immediately and drops key into its final resting hole a[i].',
  },
  {
    title: 'Floyd Bottom-Up O(n) Build Pass',
    lines: [26, 27, 28, 29, 30],
    tag: 'O(n) worst-case',
    explanation:
      'Indices n/2 .. n-1 are leaves (trivial 1-node heaps). Walking backwards from i = (n >> 1) - 1 down to 0 restores the entire heap in at most 2n comparisons.',
  },
];

export const binaryHeapsAndPriorityQueuesTopic: Topic = {
  id: 'binary-heaps-and-priority-queues',
  number: '8.1',
  title: 'Binary Heaps, Floyd Build-Heap & Priority Applications',
  summary:
    'Implicit contiguous-array Binary Heaps (2i+1, 2i+2), sift_up/sift_down invariants, Floyd O(n) bottom-up build_heap proof, Heapsort, Top-K, and Merge-K Sorted Lists.',
  status: 'ready',
  sections: [
    {
      id: 'heap-contract-implicit-array',
      number: '8.1.1',
      title: 'Priority Queue Contract & Implicit Complete Binary Tree Array',
      summary:
        'Priority Queue (PQ) Abstract Data Type (ADT), Heap-Order partial order vs. Binary Search Tree total order, Complete Binary Tree shape invariant, and 0-indexed contiguous array layout.',
      depth: 'concept',
      prerequisites: ['ds-07-linear-basics (Contiguous Arrays)', 'ds-09-trees-basics (Complete Binary Trees)'],
      terms: [
        'Priority Queue (PQ)',
        'Abstract Data Type (ADT)',
        'Binary Heap',
        'Heap-Order Property',
        'Complete Binary Tree (CBT)',
      ],
      slides: [
        {
          id: 'heap-priority-queue-and-implicit-array',
          title: 'Priority Queues & Implicit Binary Heap Array Layout',
          subtitle:
            'Why a Priority Queue (PQ) Abstract Data Type (ADT) beats First-In, First-Out (FIFO) queues and Binary Search Trees (BSTs) for extremum dispatch using a Complete Binary Tree (CBT)',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'A Binary Heap packs a Complete Binary Tree into a flat contiguous array via parent(i) = floor((i-1)/2) and children 2i+1, 2i+2 with zero pointer overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--border-strong)', padding: '0.55rem 0.78rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--text)' }}>
                  Why Start Here? Urgency Over Arrival Order
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Imagine an operating-system scheduler or emergency-room desk: you do not want the
                  oldest waiting item—you always want the <em>most urgent</em> one next. A{' '}
                  <strong>priority queue</strong> solves this exact problem: inserting{' '}
                  <code>push(7), push(3), push(5)</code> lets <code>peek_min()</code> read{' '}
                  <code>3</code> immediately and <code>pop_min()</code> remove <code>3</code> first.
                </p>
              </div>
              <BinaryHeapImplicitArraySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Heap-Order Property (Partial Order Only)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a <strong>Min-Heap</strong>, every node obeys{' '}
                      <MathFormula tex="A[\text{parent}(i)] \le A[i]" /> (flip to{' '}
                      <MathFormula tex="\ge" /> for a Max-Heap). Unlike a BST, siblings have{' '}
                      <strong>no left-to-right order</strong>—so <code>A[1]=7 &gt; A[2]=5</code> is
                      completely valid—making repair <MathFormula tex="O(\log n)" /> with no
                      rotations.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Complete Binary Tree (CBT) Shape Invariant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every level <MathFormula tex="0 \dots h-1" /> is full and the bottom level{' '}
                      <MathFormula tex="h" /> fills strictly left-to-right with zero gaps. That caps
                      height at <MathFormula tex="\lfloor \log_2 n \rfloor" /> and lets the tree
                      live in a flat array with zero child pointers—saving{' '}
                      <strong>16–24 B per node</strong> vs. a balanced BST.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of a <strong>Priority Queue (PQ)</strong> as the simplest possible contract
                for urgency-based dispatch: peek at the smallest key in{' '}
                <MathFormula tex="O(1)" />, insert a new key in <MathFormula tex="O(\log n)" />,
                and remove the smallest key in <MathFormula tex="O(\log n)" />. If you try to fake
                that with a sorted array, one of those two updates has to shift all{' '}
                <MathFormula tex="n" /> elements. If you use a balanced Binary Search Tree like a
                Red-Black tree, you pay for full sorted order, left/right/parent pointers, and
                allocator fragmentation even though you only ever ask for the single minimum key.
              </p>
              <p>
                Look at the diagram above to see how a Binary Heap cheats both drawbacks. Panel A
                draws the logical tree of seven numbers, where the only rule is vertical:{' '}
                <code>3</code> sits above <code>7</code> and <code>5</code>, <code>7</code> sits
                above <code>12</code> and <code>9</code>, and so on. Because there are no holes in
                any row before the last, Panel B can lay those exact seven values side by side in{' '}
                <code>A[0..6]</code> in breadth-first order. When you step from node{' '}
                <code>i = 1</code> (value <code>7</code>) to its children, you never chase a memory
                address—you simply jump to index <code>2(1) + 1 = 3</code> (<code>12</code>) and{' '}
                <code>2(1) + 2 = 4</code> (<code>9</code>).
              </p>
              <Callout kind="invariant" title="Partial vs. Total Order">
                Because a Binary Heap enforces <em>parent &lt;= child</em> without ordering left vs.
                right siblings, searching for an arbitrary non-minimum key requires{' '}
                <MathFormula tex="O(n)" /> linear scan, not <MathFormula tex="O(\log n)" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Algorithm 232: Heapsort',
              authors: 'J. W. J. Williams',
              venue: 'Communications of the ACM (CACM)',
              year: 1964,
              note: 'Introduced the binary heap implicit array representation and O(n log n) in-place heapsort.',
            },
          ],
        },
        {
          id: 'heap-index-math-and-boundaries',
          title: '0-Indexed vs. 1-Indexed Arithmetic, Leaf Bounds & Underflow Traps',
          subtitle:
            'Exact index formulas, internal-node boundary floor(n/2), and unsigned size_t underflow bugs in C and Rust',
          tag: 'Concept · Index Arithmetic',
          fragments: 2,
          takeaway:
            'Leaves always occupy indices floor(n/2) through n-1; in 0-indexed arrays, guard i > 0 before computing (i - 1) >> 1 to avoid unsigned size_t wraparound.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    0-Indexed Layout (C / C++ / Rust / Python)
                  </div>
                  <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.7 }}>
                    <div>Root: <strong>0</strong> · Last element: <strong>n - 1</strong></div>
                    <div>Left child: <strong>2*i + 1</strong> = (i &lt;&lt; 1) + 1</div>
                    <div>Right child: <strong>2*i + 2</strong> = (i &lt;&lt; 1) + 2</div>
                    <div>Parent (i &gt; 0): <strong>(i - 1) &gt;&gt; 1</strong></div>
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    1-Indexed Layout (Dummy A[0] Sentinel)
                  </div>
                  <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.7 }}>
                    <div>Root: <strong>1</strong> · Last element: <strong>n</strong></div>
                    <div>Left child: <strong>2*i</strong> = i &lt;&lt; 1</div>
                    <div>Right child: <strong>2*i + 1</strong> = (i &lt;&lt; 1) | 1</div>
                    <div>Parent (i &gt; 1): <strong>i &gt;&gt; 1</strong> (1 instruction!)</div>
                  </div>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Leaf Range Invariant: i &gt;= floor(n / 2)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In a 0-indexed heap of size <MathFormula tex="n" />, node{' '}
                      <MathFormula tex="i" /> has a left child iff{' '}
                      <MathFormula tex="2i + 1 < n \iff i < \lfloor n/2 \rfloor" />. Thus all{' '}
                      <MathFormula tex="\lceil n/2 \rceil" /> indices{' '}
                      <code>[floor(n/2) .. n-1]</code> are <strong>leaves</strong> with zero children.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Pitfall: Unsigned (i - 1) / 2 Underflow at i == 0
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If <code>i</code> is unsigned (<code>size_t</code> / <code>usize</code>) and
                      you evaluate <code>(i - 1) / 2</code> before testing <code>i &gt; 0</code>,
                      at <code>i = 0</code> it wraps to <code>SIZE_MAX / 2</code>—triggering an
                      out-of-bounds read or panic!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two cards side by side: 1-indexed heaps leave slot <code>A[0]</code>{' '}
                empty so that parent lookup shrinks to a single right-shift <code>i &gt;&gt; 1</code>,
                which makes pseudocode look tidy on a whiteboard. Production libraries—including
                C++ <code>std::priority_queue</code>, Rust <code>BinaryHeap</code>, Python{' '}
                <code>heapq</code>, and Go <code>container/heap</code>—almost always choose the
                0-indexed formulas on the left because they sit directly on top of a caller&apos;s
                existing slice or vector without wasting an element at index zero.
              </p>
              <p>
                The two highlighted boxes below the formulas prevent the two most common heap
                bugs. First, the leaf-range rule tells you that as soon as an index reaches{' '}
                <code>floor(n / 2)</code>, its left child <code>2i + 1</code> lands at or past{' '}
                <code>n</code>, meaning it has zero children and never needs sifting. Second, in
                unsigned languages like C and Rust, always guard <code>while (i &gt; 0)</code>{' '}
                before computing <code>(i - 1) &gt;&gt; 1</code>; subtracting one from zero wraps
                straight around to <code>SIZE_MAX</code> and crashes on the very next array read.
              </p>
              <Callout kind="pitfall" title="2*i + 1 Integer Overflow on Huge 32-Bit Indices">
                On 32-bit signed <code>int</code> indexes near <MathFormula tex="2^{30}" />,{' '}
                <code>2 * i + 1</code> overflows to a negative index. Always use{' '}
                <code>size_t</code> / <code>usize</code> (or <code>int64_t</code>) for heap indices.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-heap-implicit-array',
          title: 'Diagnostic Check: Implicit Heap Array & Invariants',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'In a 0-indexed Binary Min-Heap of n elements, parent(i) = floor((i-1)/2) and leaves occupy indices floor(n/2) through n-1.',
          visual: (
            <CheckQuestion
              scenario="A 0-indexed Binary Min-Heap holds n = 15 elements in array A[0..14]. You inspect index i = 7 and index i = 6."
              prompt="Which statement accurately describes their positions and parent-child relationships in A?"
              options={[
                {
                  id: 'a',
                  label: 'A[6] is a leaf, while A[7] has left child A[14]',
                  detail: 'Left child of A[6] would be out of bounds since 2*6+1 = 13.',
                },
                {
                  id: 'b',
                  label: 'A[6] is the last internal node (children A[13], A[14]), and A[7]..A[14] are all leaves',
                  detail: 'floor(15/2) = 7, so A[6] has 2*6+1 = 13 and 2*6+2 = 14, whereas 2*7+1 = 15 >= n.',
                },
                {
                  id: 'c',
                  label: 'A[7] has parent A[4] and must satisfy A[7] <= A[8]',
                  detail: 'Sibling indices in a heap must be sorted left-to-right.',
                },
                {
                  id: 'd',
                  label: 'A[0] is a dummy sentinel; the minimum key resides at A[1]',
                  detail: '0-indexed binary heaps leave A[0] unused.',
                },
              ]}
              correctId="b"
              explanation="With n = 15 in 0-indexed storage, floor(n/2) = 7. Indices 0..6 are internal nodes (A[6] has children 2*6+1 = 13 and 2*6+2 = 14), and indices 7..14 have left child >= 15 (out of bounds), making all 8 of them leaves. Parent of A[7] is floor((7-1)/2) = 3, and siblings A[7] vs A[8] have no ordering invariant."
            />
          ),
          notes: (
            <>
              <p>
                Work out the boundary formula <code>floor(n / 2)</code> on small numbers first: for
                15 elements indexed <code>0..14</code>, half rounded down is <code>7</code>. Double
                check both neighbors: <code>A[6]</code> has children at <code>13</code> and{' '}
                <code>14</code> (both in bounds), while <code>A[7]</code> would need{' '}
                <code>15</code> (one slot past the end).
              </p>
              <p>
                Keep that exact split in mind as you move to the next section. Floyd&apos;s linear
                time <code>build_heap</code> loop starts at <code>floor(n / 2) - 1</code> so it
                never wastes an iteration visiting a leaf that already satisfies heap order on its
                own.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'heap-sift-floyd-and-applications',
      number: '8.1.2',
      title: "Sift-Up, Sift-Down, Floyd's O(n) Build-Heap & Priority Applications",
      summary:
        'Step-by-step push/pop traces, hole-method C implementation, Floyd O(n) geometric-series proof, Heapsort, Streaming Top-K, and Merge-K Sorted Lists.',
      depth: 'mechanism',
      prerequisites: ['Section 8.1.1 (Binary Heap Implicit Array)'],
      terms: [
        'sift_up',
        'sift_down',
        "Floyd's Build-Heap",
        'Heapsort',
        'Merge-K Sorted Lists',
      ],
      slides: [
        {
          id: 'heap-sift-up-and-sift-down-trace',
          title: 'Worked Trace: push(2) via sift_up & pop_min() via sift_down',
          subtitle:
            'Tracing concrete array transitions on [3, 7, 5, 12, 9, 10, 8] while preserving both completeness and heap-order invariants',
          tag: 'Mechanism · State Trace',
          fragments: 0,
          takeaway:
            'push(x) appends at A[n] and sifts UP toward the root; pop_min() moves A[n-1] to A[0] and sifts DOWN toward the smaller child.',
          visual: (
            <StateTrace
              title="Min-Heap Mutation Trace: push(2) followed by pop_min()"
              columns={['Heap Field', 'State', 'Transition']}
              steps={HEAP_TRACE_STEPS}
            />
          ),
          notes: (
            <>
              <p>
                Step through the trace from top to bottom and watch how both heap invariants take
                turns doing the work. On <code>push(2)</code>, we first protect the Complete Binary
                Tree shape by dropping <code>2</code> into the very next open slot{' '}
                <code>A[7]</code>. That momentarily breaks heap order against parent{' '}
                <code>A[3] = 12</code>, so <code>sift_up</code> walks upward—swapping past{' '}
                <code>12</code>, then <code>7</code>, then <code>3</code>—until <code>2</code>{' '}
                reaches the root at index <code>0</code>.
              </p>
              <p>
                On <code>pop_min()</code>, we reverse the choreography. We cannot simply erase{' '}
                <code>A[0]</code> and leave a hole at the top, so we immediately overwrite the root
                with the final leaf <code>A[7] = 12</code> and shrink <code>n</code> back to{' '}
                <code>7</code>. Now the shape is perfect again, and only the root violates heap
                order. <code>sift_down</code> compares children <code>A[1] = 3</code> and{' '}
                <code>A[2] = 5</code>, and must promote the <em>smaller</em> one (<code>3</code>):
                promoting <code>5</code> would leave <code>5 &gt; 3</code> and break the heap right
                at the new root!
              </p>
              <p>
                After one more hop past <code>A[3] = 7</code>, <code>12</code> lands at index{' '}
                <code>3</code>. Checking <code>2 * 3 + 1 = 7 &gt;= n</code> tells us we hit a
                leaf, so <code>pop_min()</code> finishes in just two swaps and returns the exact
                starting array we began with.
              </p>
            </>
          ),
        },
        {
          id: 'heap-c-code-walkthrough',
          title: 'Production Implementation: Hole-Method sift_up, sift_down & build_min_heap',
          subtitle:
            'Replacing 3-move swaps with 1-move hole shifts and bounding internal nodes via half = n >> 1',
          tag: 'Mechanism · C Walkthrough',
          fragments: 0,
          takeaway:
            'The hole-method cuts array writes by 3x during sift_up and sift_down, while looping i from (n >> 1) - 1 down to 0 builds the heap in O(n).',
          visual: (
            <CodeWalkthrough
              title="Zero-Pointer Contiguous Binary Min-Heap"
              filename="min_heap.c"
              language="c"
              code={HEAP_C_CODE}
              steps={HEAP_CODE_STEPS}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the code steps to see why this small C file feels much faster than a
                textbook swap loop. Naive <code>sift_up</code> and <code>sift_down</code> call a
                three-assignment <code>swap(a[i], a[c])</code> on every level. Here, hoisting{' '}
                <code>int key = a[i]</code> into a local register creates an empty hole at index{' '}
                <code>i</code>: each loop iteration pulls one parent or child into the hole with a
                single write, cutting total writes from <MathFormula tex="3h" /> down to{' '}
                <MathFormula tex="h + 2" /> before dropping <code>key</code> into its final home.
              </p>
              <p>
                Also notice how clean the bounds check is in <code>sift_down</code>. Computing{' '}
                <code>half = n &gt;&gt; 1</code> upfront guarantees that every loop iteration has a
                valid left child <code>c = (i &lt;&lt; 1) + 1 &lt; n</code>, so only the right
                child <code>r = c + 1</code> needs a branch to check <code>r &lt; n</code>. Then{' '}
                <code>build_min_heap</code> simply counts backward from <code>n &gt;&gt; 1</code>{' '}
                using <code>--i</code>, calling <code>sift_down</code> on every internal node while
                never touching a single leaf or underflowing <code>size_t</code>.
              </p>
              <Callout kind="production" title="Rust BinaryHeap PeekMut & Hole RAII">
                Rust&apos;s <code>alloc::collections::BinaryHeap</code> implements this exact
                hole-method inside a drop-guard <code>Hole&lt;&apos;a, T&gt;</code> so that even if
                a user&apos;s <code>Ord</code> comparison panics mid-sift, the destructor drops the
                saved element back into the hole without leaking or duplicating values.
              </Callout>
            </>
          ),
        },
        {
          id: 'floyd-build-heap-proof',
          title: "Floyd's Bottom-Up build_heap: Exact O(n) Tight Bound Proof",
          subtitle:
            'Why n calls to sift_down from floor(n/2) - 1 down to 0 takes O(n) worst-case time instead of O(n log n)',
          tag: 'Mechanism · Formal Proof',
          fragments: 0,
          takeaway:
            'Over half the nodes are leaves (height 0 = 0 work), and summing h / 2^h across all heights converges to 2, yielding at most 2n comparisons.',
          visual: (
            <Derivation
              title="Proof: Bottom-Up Floyd Heapify Runs in O(n) Time"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Node Count at Height h',
                  tex: 'N(h) \\le \\left\\lceil \\frac{n}{2^{h+1}} \\right\\rceil \\quad (0 \\le h \\le \\lfloor \\log_2 n \\rfloor)',
                  note: 'A Complete Binary Tree of n nodes has at most ceil(n / 2^(h+1)) nodes of height h (h=0 leaves are >= n/2; h=log2(n) root has 1 node).',
                },
                {
                  label: 'Work per Node at Height h',
                  tex: 'W_{\\text{node}}(h) \\le h \\text{ swaps} \\; (2h \\text{ comparisons})',
                  note: 'sift_down(i) only descends toward leaves: a node at height h can travel at most h edges downward.',
                },
                {
                  label: 'Sum Over All Heights',
                  tex: 'T(n) = \\sum_{h=0}^{\\lfloor \\log_2 n \\rfloor} N(h) \\cdot h \\le \\sum_{h=0}^{\\lfloor \\log_2 n \\rfloor} \\frac{n}{2^{h+1}} \\cdot h = \\frac{n}{2} \\sum_{h=0}^{\\lfloor \\log_2 n \\rfloor} \\frac{h}{2^h}',
                  note: 'Unlike top-down sift_up (where the n/2 leaves each climb up to log2(n) edges = Theta(n log n)), bottom-up gives leaves ZERO work!',
                },
                {
                  label: 'Differentiate Geometric Series at x = 1/2',
                  tex: '\\sum_{h=0}^{\\infty} x^h = \\frac{1}{1-x} \\implies \\sum_{h=0}^{\\infty} h x^h = \\frac{x}{(1-x)^2} \\xrightarrow{x=1/2} \\frac{1/2}{(1/2)^2} = 2',
                  note: 'Plugging the convergent sum 2 into (n/2) * 2 gives T(n) <= n swaps (<= 2n comparisons) = Theta(n) worst-case!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                At first glance, calling an <MathFormula tex="O(\log n)" /> function{' '}
                <code>sift_down</code> roughly <MathFormula tex="n / 2" /> times sounds like{' '}
                <MathFormula tex="O(n \log n)" />. Reveal the derivation step by step to watch the
                worst-case cost shrink to linear time. The secret is that work depends on a
                node&apos;s <em>height above the leaves</em>, not its depth below the root: over
                half the nodes are leaves (height 0, zero swaps), a quarter sit one edge above the
                leaves (at most 1 swap), an eighth sit two edges up (at most 2 swaps), and only the
                single root can travel all <MathFormula tex="\lfloor \log_2 n \rfloor" /> edges.
              </p>
              <p>
                When you multiply each layer&apos;s node count by its maximum height and factor out{' '}
                <MathFormula tex="n / 2" />, you are left with the series{' '}
                <MathFormula tex="\sum h / 2^h" />, which converges neatly to <code>2</code>—even
                if the tree grew infinitely tall. That leaves at most <code>n</code> swaps (and{' '}
                <code>2n</code> comparisons) in the worst case.
              </p>
              <p>
                In practice, whenever you already hold an array of keys, reach for Floyd&apos;s
                bottom-up builder instead of calling <code>push()</code> in a loop. C++{' '}
                <code>std::make_heap</code> runs 3–5× faster than repeated pushes at{' '}
                <MathFormula tex="n = 10^6" />, and Python&apos;s <code>heapq.heapify(arr)</code>{' '}
                converts a list into a valid min-heap in-place in <MathFormula tex="O(n)" /> time
                with zero extra memory.
              </p>
            </>
          ),
          references: [
            {
              label: 'Algorithm 245: Treesort 3 (Bottom-Up Heap Construction)',
              authors: 'Robert W. Floyd',
              venue: 'Communications of the ACM (CACM)',
              year: 1964,
              note: 'Proved that building a heap bottom-up requires at most 2n comparisons.',
            },
          ],
        },
        {
          id: 'heap-applications-heapsort-topk-mergek',
          title: 'Canonical Applications: Heapsort, Top-K & Merge-K Sorted Lists',
          subtitle:
            'In-place sorting, streaming Top-K gatekeeping, and Log-Structured Merge (LSM) Sorted String Table (SSTable) multi-way merging',
          tag: 'Mechanism · Applications',
          fragments: 3,
          takeaway:
            'Heapsort guarantees O(n log n) in O(1) space; Top-K largest uses a size-K Min-Heap in O(n log K); Merge-K merges N items across K sorted streams in O(N log K).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--border-strong)' }}>
                <div className="panel-box-title">
                  Three Workload Archetypes Powered by Binary Heaps
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Choosing Max-Heap vs. Min-Heap and bounding heap capacity to{' '}
                  <MathFormula tex="K \ll N" /> transforms <MathFormula tex="O(N \log N)" /> full
                  sorts into <MathFormula tex="O(N \log K)" /> streaming pipelines—such as
                  compacting <strong>Sorted String Tables (SSTables)</strong> in a{' '}
                  <strong>Log-Structured Merge (LSM)</strong> storage engine.
                </p>
              </div>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. In-Place Heapsort
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Build a <strong>Max-Heap</strong> in <MathFormula tex="O(n)" />, then repeat{' '}
                      <MathFormula tex="n-1" /> times: swap <code>A[0]</code> with{' '}
                      <code>A[last]</code>, shrink heap size, and <code>sift_down(0)</code>.
                      <br />
                      <strong>Bounds:</strong> <MathFormula tex="O(n \log n)" /> worst-case,{' '}
                      <MathFormula tex="O(1)" /> space, <em>not stable</em>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Streaming Top-K Largest
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Maintain a <strong>Min-Heap of size K</strong>! Root <code>A[0]</code> is the{' '}
                      <em>weakest</em> of the current top K. For incoming <code>x</code>: if{' '}
                      <code>x &gt; A[0]</code>, replace root &amp; <code>sift_down</code>.
                      <br />
                      <strong>Bounds:</strong> <MathFormula tex="O(n \log K)" /> time,{' '}
                      <MathFormula tex="O(K)" /> memory.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Merge-K Sorted Lists
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Seed a <strong>Min-Heap of size K</strong> with the head of each of the{' '}
                      <MathFormula tex="K" /> sorted streams. Pop min, emit, and push its list
                      successor.
                      <br />
                      <strong>Bounds:</strong> <MathFormula tex="O(N \log K)" /> time for{' '}
                      <MathFormula tex="N" /> total items (LSM compaction).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three cards left to right as a progression in how tightly you bound the
                heap&apos;s capacity. Heapsort puts all <code>n</code> items inside a Max-Heap to
                guarantee worst-case <MathFormula tex="O(n \log n)" /> in{' '}
                <MathFormula tex="O(1)" /> extra space. In everyday benchmarks, Quicksort beats it
                because scanning contiguous slices pleases the CPU prefetcher, while{' '}
                <code>sift_down</code> jumps exponentially from <code>i</code> to{' '}
                <code>2i + 1</code> across cold cache lines. Even so, C++{' '}
                <code>std::sort</code> (Introsort) keeps Heapsort in its pocket as a fallback
                whenever recursion exceeds <MathFormula tex="2 \lfloor \log_2 n \rfloor" />.
              </p>
              <p>
                Streaming Top-K and Merge-K unlock the real speedup by shrinking the heap to size{' '}
                <code>K</code>. For Top-K largest, a <em>Min-Heap</em> of size <code>K</code> keeps
                the weakest winner at root <code>A[0]</code>, letting you discard most incoming
                values in one comparison. For Merge-K sorted streams—such as merging sorted SSTable
                files during LSM database compaction—a size-<code>K</code> Min-Heap always holds
                one head item per file and yields the globally next record in{' '}
                <MathFormula tex="O(\log K)" />.
              </p>
              <Callout kind="production" title="Common Interview & Production Bug in Top-K">
                Do not use a Max-Heap of size <MathFormula tex="n" /> for streaming Top-K! That takes{' '}
                <MathFormula tex="O(n)" /> RAM and <MathFormula tex="O(n + K \log n)" /> time. A{' '}
                <strong>Min-Heap of size K</strong> bounds RAM to <MathFormula tex="O(K)" /> for
                infinite streams (and if <MathFormula tex="x \le A[0]" />, you skip the heap in{' '}
                <MathFormula tex="O(1)" />!).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Introspective Sorting and Selection Algorithms',
              authors: 'David R. Musser',
              venue: 'Software: Practice and Experience',
              year: 1997,
              note: 'Combines Quicksort with Heapsort fallback (Introsort) to guarantee O(n log n) worst-case.',
            },
          ],
        },
        {
          id: 'check-floyd-topk-mechanism',
          title: 'Diagnostic Check: Floyd Build-Heap & Top-K Heap Selection',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Streaming Top-K largest requires a size-K Min-Heap (evicting the smallest of the top K in O(log K)) while Floyd bottom-up construction prepares initial runs in O(K).',
          visual: (
            <CheckQuestion
              scenario="A telemetry pipeline receives n = 100,000,000 latency samples per minute and must maintain the K = 1,000 largest tail latencies in bounded memory."
              prompt="Which heap design achieves O(K) memory and minimal per-sample overhead?"
              options={[
                {
                  id: 'a',
                  label: 'A Max-Heap of all n = 10^8 samples built with repeated push()',
                  detail: 'Repeated push keeps the maximum at A[0] for O(1) lookup.',
                },
                {
                  id: 'b',
                  label: 'A Max-Heap capped at size K = 1,000',
                  detail: 'Whenever a new sample arrives, pop the root if larger.',
                },
                {
                  id: 'c',
                  label: 'A Min-Heap of size K = 1,000 seeded via Floyd build_heap in O(K), replacing A[0] only when sample > A[0]',
                  detail: 'A[0] acts as the 1,000th-largest cutoff; samples <= A[0] are rejected in O(1).',
                },
                {
                  id: 'd',
                  label: 'Building a new Floyd Max-Heap over all n samples every second',
                  detail: 'Floyd build_heap is O(n) so keeping all samples fits in O(K) RAM.',
                },
              ]}
              correctId="c"
              explanation="A Min-Heap of capacity K = 1,000 stores the K largest samples seen so far, keeping the smallest of those K at root A[0]. Most incoming samples are <= A[0] and are discarded in O(1) with zero heap mutation; only samples > A[0] replace A[0] and run sift_down in O(log K). Options A/D consume O(n) RAM, and B (Max-Heap of size K) cannot inspect or evict the K-th largest element at the root."
            />
          ),
          notes: (
            <>
              <p>
                If you caught yourself reaching for a Max-Heap here, that is the classic trap this
                question tests. Think of root <code>A[0]</code> of a size-<code>K</code> Min-Heap
                as the <strong>bouncer at the door</strong>: it holds the smallest member currently
                inside the top-1,000 club.
              </p>
              <p>
                Whenever a new latency sample arrives and is smaller than or equal to{' '}
                <code>A[0]</code>, it cannot possibly beat the 1,000th-largest value, so you ignore
                it in <MathFormula tex="O(1)" /> without touching the rest of the heap. Only rare
                outliers larger than <code>A[0]</code> replace the root and sift down.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
