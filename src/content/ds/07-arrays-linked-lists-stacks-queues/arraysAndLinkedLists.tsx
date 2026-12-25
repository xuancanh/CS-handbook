import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function ArrayAddressingAndShiftSvg() {
  const arr = [14, 27, 42, 65, 88, 91];
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Contiguous int32_t array in Random-Access Memory showing O(1) base plus index offset addressing versus O(n) right-shift on middle insertion"
    >
      <defs>
        <marker id="ds07-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ds07-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Top Box: O(1) Direct Addressing */}
      <rect x="12" y="8" width="816" height="98" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="26" y="28" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        A. O(1) Random Access: addr(a[i]) = base + i × sizeof(int32_t) = 0x1000 + 3 × 4 = 0x100C
      </text>
      <text x="814" y="28" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 arithmetic op + 1 load
      </text>

      {arr.map((val, idx) => {
        const x = 28 + idx * 130;
        const isTarget = idx === 3;
        return (
          <g key={`static-${idx}`}>
            <text x={x + 58} y="48" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={isTarget ? 'var(--ok)' : 'var(--text-muted)'}>
              a[{idx}] · 0x{(0x1000 + idx * 4).toString(16).toUpperCase()}
            </text>
            <rect
              x={x}
              y="55"
              width="116"
              height="38"
              rx="6"
              fill={isTarget ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isTarget ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={isTarget ? '1.8' : '1.3'}
            />
            <text x={x + 58} y="78" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {val}
            </text>
          </g>
        );
      })}

      {/* Bottom Box: O(n) Mid-Insert Shift */}
      <rect x="12" y="114" width="816" height="96" rx="9" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="26" y="134" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        B. O(n) Middle Insertion: insert(idx = 1, 99) must shift a[1..5] right by 1 slot (memmove)
      </text>
      <text x="814" y="134" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        n - idx elements copied
      </text>

      {[
        { lbl: '14', role: 'stay', tone: 'normal' as const },
        { lbl: '99', role: 'NEW', tone: 'ok' as const },
        { lbl: '27 ->', role: 'shift +1', tone: 'warn' as const },
        { lbl: '42 ->', role: 'shift +1', tone: 'warn' as const },
        { lbl: '65 ->', role: 'shift +1', tone: 'warn' as const },
        { lbl: '88 ->', role: 'shift +1', tone: 'warn' as const },
      ].map((cell, idx) => {
        const x = 28 + idx * 130;
        const fill =
          cell.tone === 'ok'
            ? 'var(--ok-soft)'
            : cell.tone === 'warn'
            ? 'var(--warn-soft)'
            : 'var(--bg-subtle)';
        const stroke =
          cell.tone === 'ok'
            ? 'var(--ok)'
            : cell.tone === 'warn'
            ? 'var(--warn)'
            : 'var(--border-strong)';
        return (
          <g key={`shift-${idx}`}>
            <rect x={x} y="150" width="116" height="36" rx="6" fill={fill} stroke={stroke} strokeWidth="1.4" />
            <text x={x + 58} y="172" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {cell.lbl}
            </text>
            <text x={x + 58} y="200" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="var(--font-mono)" fill={stroke}>
              {cell.role}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function DynamicArrayGrowthSvg() {
  const stages = [
    { label: 'Push 1..2 (cap 2)', slots: ['A', 'B'], copies: 'copy 1', tone: 'accent' as const },
    { label: 'Push 3..4 (cap 4)', slots: ['A', 'B', 'C', 'D'], copies: 'copy 2', tone: 'teal' as const },
    {
      label: 'Push 5..8 (cap 8)',
      slots: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
      copies: 'copy 4',
      tone: 'ok' as const,
    },
  ];
  return (
    <svg
      viewBox="0 0 840 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Dynamic array geometric doubling from capacity 2 to 4 to 8 showing amortized O(1) copy cost"
    >
      <rect x="12" y="8" width="816" height="186" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Geometric Capacity Doubling (size 1 -&gt; 8): Total Copies = 1 + 2 + 4 = 7 &lt; n
      </text>
      <text x="814" y="30" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        Amortized push = O(1)
      </text>

      {stages.map((st, rowIdx) => {
        const y = 46 + rowIdx * 48;
        const color =
          st.tone === 'ok' ? 'var(--ok)' : st.tone === 'teal' ? 'var(--teal)' : 'var(--accent)';
        const fill =
          st.tone === 'ok' ? 'var(--ok-soft)' : st.tone === 'teal' ? 'var(--teal-soft)' : 'var(--accent-soft)';
        return (
          <g key={st.label}>
            <text x="26" y={y + 22} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {st.label}
            </text>
            {st.slots.map((s, sIdx) => {
              const sx = 196 + sIdx * 64;
              const isMoved = sIdx < st.slots.length / 2;
              return (
                <g key={`${st.label}-${sIdx}`}>
                  <rect
                    x={sx}
                    y={y + 2}
                    width="58"
                    height="30"
                    rx="5"
                    fill={isMoved ? 'var(--warn-soft)' : fill}
                    stroke={isMoved ? 'var(--warn)' : color}
                    strokeWidth="1.4"
                  />
                  <text x={sx + 29} y={y + 21} textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {s}
                  </text>
                </g>
              );
            })}
            <text x="814" y={y + 21} textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
              {st.copies}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function LinkedListTopologiesSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Singly Linked List, Doubly Linked List, and Circular Doubly Linked List with dummy sentinel node"
    >
      <defs>
        <marker id="ll-fwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ll-bwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="ll-circ" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Row 1: Singly Linked List */}
      <rect x="12" y="8" width="816" height="64" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="27" fontSize="10.8" fontWeight="700" fill="var(--text)">
        1. Singly Linked List (SLL · 16 B/node on 64-bit) — O(1) push_front, O(n) arbitrary delete
      </text>
      <text x="814" y="27" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        No prev ptr -&gt; must scan from head
      </text>
      {[10, 20, 30].map((v, idx) => {
        const x = 96 + idx * 188;
        return (
          <g key={`sll-${v}`}>
            <rect x={x} y="35" width="130" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x={x + 65} y="53" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              val:{v} | next
            </text>
            <line x1={x + 130} y1="49" x2={x + 184} y2="49" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ll-fwd)" />
          </g>
        );
      })}
      <text x="48" y="53" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        head -&gt;
      </text>
      <text x="688" y="53" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        NULL
      </text>

      {/* Row 2: Doubly Linked List */}
      <rect x="12" y="79" width="816" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="98" fontSize="10.8" fontWeight="700" fill="var(--text)">
        2. Doubly Linked List (DLL · 24 B/node on 64-bit) — O(1) unlink(node) given node pointer
      </text>
      <text x="814" y="98" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        node.prev &amp; node.next enable O(1) splice
      </text>
      {[10, 20, 30].map((v, idx) => {
        const x = 96 + idx * 188;
        return (
          <g key={`dll-${v}`}>
            <rect x={x} y="106" width="136" height="31" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
            <text x={x + 68} y="125" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              prev | {v} | next
            </text>
            {idx < 2 && (
              <>
                <line x1={x + 136} y1="115" x2={x + 184} y2="115" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ll-fwd)" />
                <line x1={x + 188} y1="129" x2={x + 140} y2="129" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#ll-bwd)" />
              </>
            )}
          </g>
        );
      })}
      <text x="48" y="125" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        NULL &lt;-
      </text>
      <text x="678" y="125" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        -&gt; NULL
      </text>

      {/* Row 3: Circular DLL with Dummy Sentinel */}
      <rect x="12" y="154" width="816" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="26" y="172" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. Circular DLL with Dummy Sentinel (0 NULL pointers!) — Empty state: sentinel.next == sentinel
      </text>
      <rect x="28" y="182" width="118" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="87" y="201" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SENTINEL
      </text>
      {[10, 20, 30].map((v, idx) => {
        const x = 196 + idx * 170;
        const prevEnd = idx === 0 ? 146 : 196 + (idx - 1) * 170 + 124;
        return (
          <g key={`cdll-${v}`}>
            <line x1={prevEnd} y1="192" x2={x - 3} y2="192" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ll-fwd)" />
            <line x1={x} y1="204" x2={prevEnd + 3} y2="204" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#ll-bwd)" />
            <rect x={x} y="182" width="124" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <text x={x + 62} y="201" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              prev | {v} | next
            </text>
          </g>
        );
      })}
      <path d="M 660 197 L 774 197 L 774 216 L 87 216 L 87 213" fill="none" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#ll-circ)" />
      <text x="724" y="191" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        wraps to SENTINEL
      </text>
    </svg>
  );
}

const SENTINEL_DLL_CODE = `typedef struct Node {
    int key, val;
    struct Node *prev, *next;
} Node;

typedef struct {
    Node head; // permanent dummy sentinel (sentinel ring)
} SentinelList;

void list_init(SentinelList *L) {
    L->head.next = &L->head;
    L->head.prev = &L->head;
}

// Splice node immediately after pos (0 null checks!)
void list_insert_after(Node *pos, Node *node) {
    node->next = pos->next;
    node->prev = pos;
    pos->next->prev = node;
    pos->next = node;
}

// Unlink any non-sentinel node in O(1) (0 null checks!)
void list_unlink(Node *node) {
    node->prev->next = node->next;
    node->next->prev = node->prev;
}`;

const SENTINEL_DLL_STEPS = [
  {
    title: 'Permanent Dummy Sentinel',
    lines: [6, 7, 8, 10, 11, 12, 13],
    tag: 'Invariant',
    explanation:
      'list_init points L->head.next and L->head.prev to L->head itself. Even when the list contains 0 real nodes, every prev and next pointer is a valid non-null address.',
  },
  {
    title: 'Branch-Free Insertion (Front or Back)',
    lines: [16, 17, 18, 19, 20, 21],
    tag: 'O(1) Splice',
    explanation:
      'Calling list_insert_after(&L->head, node) pushes to the front; calling list_insert_after(L->head.prev, node) pushes to the back. Both execute 4 unconditional pointer stores.',
  },
  {
    title: 'Branch-Free Arbitrary Unlink',
    lines: [24, 25, 26, 27],
    tag: 'O(1) Delete',
    explanation:
      'Because dummy head precedes the first real node and follows the last real node, node->prev and node->next are guaranteed non-null even when unlinking the sole element.',
  },
];

const SENTINEL_STATE_STEPS = [
  {
    label: 'Empty Init',
    summary: 'list_init(&L): sentinel H points to itself in both directions.',
    status: 'normal' as const,
    state: {
      'H.next': 'H (empty)',
      'H.prev': 'H (empty)',
      'Real Nodes': '0',
      'Null Checks Executed': '0',
    },
  },
  {
    label: 'Push Front A',
    summary: 'list_insert_after(&H, A): A sits between H and H.',
    status: 'ok' as const,
    state: {
      'H.next': 'A',
      'H.prev': 'A',
      'Real Nodes': '1  [H <-> A <-> H]',
      'Null Checks Executed': '0',
    },
  },
  {
    label: 'Push Back B',
    summary: 'list_insert_after(H.prev, B) inserts B after A without traversing.',
    status: 'ok' as const,
    state: {
      'H.next': 'A',
      'H.prev': 'B',
      'Real Nodes': '2  [H <-> A <-> B <-> H]',
      'Null Checks Executed': '0',
    },
  },
  {
    label: 'Unlink Head A',
    summary: 'list_unlink(A) sets H.next = B and B.prev = H directly.',
    status: 'normal' as const,
    state: {
      'H.next': 'B',
      'H.prev': 'B',
      'Real Nodes': '1  [H <-> B <-> H]',
      'Null Checks Executed': '0',
    },
  },
  {
    label: 'Unlink Sole B',
    summary: 'list_unlink(B) restores H.next = H and H.prev = H with zero special-case branches.',
    status: 'ok' as const,
    state: {
      'H.next': 'H (empty)',
      'H.prev': 'H (empty)',
      'Real Nodes': '0',
      'Null Checks Executed': '0',
    },
  },
];

export const arraysAndLinkedListsTopic: Topic = {
  id: 'arrays-and-linked-lists',
  number: '1.1',
  title: 'Contiguous Arrays & Pointer-Linked Lists',
  summary:
    'Static vs. dynamic contiguous arrays (O(1) base+offset math, amortized O(1) geometric growth, O(n) mid-shifts) and singly, doubly, and circular linked lists with dummy sentinel nodes.',
  status: 'ready',
  sections: [
    {
      id: 'static-vs-dynamic-arrays',
      number: '1.1.1',
      title: 'Static vs. Dynamic Contiguous Arrays',
      depth: 'concept',
      summary:
        'Derive O(1) index addressing in Random-Access Memory (RAM), O(n) middle shift costs, amortized O(1) geometric resizing via potential analysis, and production tail-latency mitigations.',
      prerequisites: [],
      terms: [
        'Contiguous Array',
        'Random Access',
        'Amortized O(1)',
        'Potential Method',
        'Small Buffer Optimization (SBO)',
      ],
      slides: [
        {
          id: 'array-addressing-and-static-bounds',
          title: 'Contiguous Arrays: O(1) Indexing vs. O(n) Mid-Shift',
          subtitle: 'Random-Access Memory (RAM) address arithmetic gives constant-time reads, while contiguous packing forces linear shifts on middle edits',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Contiguous arrays compute any element address in one multiply-add (O(1)), but preserving contiguity forces O(n) shifts when inserting or deleting outside the tail.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ArrayAddressingAndShiftSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Why Indexing Is Strictly O(1)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because all <code>n</code> elements of byte width <code>w</code> sit back-to-back in
                      Random-Access Memory (RAM), the Central Processing Unit (CPU) computes{' '}
                      <code>addr(a[i]) = base + i * w</code> in a single addressing instruction—independent of whether{' '}
                      <code>n = 10</code> or <code>n = 10⁹</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Middle Insert/Delete Is O(n)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Inserting or deleting at index <code>k</code> cannot leave a hole without breaking the{' '}
                      <code>base + i * w</code> invariant. The runtime must move <code>n - k</code> elements via{' '}
                      <code>memmove</code>, giving worst-case <code>Θ(n)</code> work at <code>k = 0</code> (front).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>static array</strong> reserves a fixed block of <code>cap * w</code> bytes at allocation time
                (on the stack, in static data, or on the heap). Because every element has identical size <code>w</code>,
                the hardware Memory Management Unit (MMU) and CPU address generation unit resolve{' '}
                <code>a[i]</code> with zero pointer dereferences.
              </p>
              <ul>
                <li>
                  <strong>Cache Bonus:</strong> Sequential elements share 64-byte Level-1 Data Cache (L1D) lines, so
                  scanning <code>a[0..n-1]</code> triggers hardware stride prefetching (explored in depth in Chapter 2).
                </li>
                <li>
                  <strong>Static Limitation:</strong> A fixed-size buffer overflows if <code>size &gt; cap</code> and
                  wastes memory if <code>cap</code> is over-provisioned for the worst-case input.
                </li>
              </ul>
              <Callout kind="invariant" title="Static Array Contract">
                An array supports <code>get(i)</code> and <code>set(i, x)</code> in <code>O(1)</code> worst-case time
                if and only if every slot <code>0 &le; i &lt; n</code> lives at physical offset{' '}
                <code>base + i * sizeof(T)</code> with zero gaps.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press, Ch. 10.1 (Stacks, Queues, and Arrays)',
              year: 2022,
            },
            {
              label: 'The Art of Computer Programming, Vol. 1: Fundamental Algorithms (3rd ed.)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley, Sec. 2.2.2 (Sequential Allocation)',
              year: 1997,
            },
          ],
        },
        {
          id: 'dynamic-array-doubling-amortized',
          title: 'Dynamic Arrays: Geometric Growth & Amortized O(1) Append',
          subtitle: 'Doubling capacity on overflow turns occasional O(n) buffer copies into an O(1) average cost per push',
          tag: 'Theory · Amortized Proof',
          fragments: 2,
          takeaway:
            'Growing capacity by a constant factor c > 1 (such as 2× or 1.5×) bounds total copies across n appends to O(n), proving push_back is O(1) amortized—whereas fixed +k growth degrades to Θ(n²).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DynamicArrayGrowthSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Potential Proof: Why 2× Doubling Gives Amortized Cost <= 3"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Define Potential Function',
                        tex: '\\Phi(D_i) = 2 \\cdot \\text{size}_i - \\text{cap}_i \\ge 0',
                        note: 'Tracks banked credits: 0 right after doubling (size = cap/2), rising to cap just before the next overflow.',
                      },
                      {
                        label: 'Non-Resizing Push (size < cap)',
                        tex: '\\hat{c}_i = c_i + \\Phi(D_i) - \\Phi(D_{i-1}) = 1 + 2 = 3',
                        note: '1 actual write into the free tail slot, plus +2 units stored in the potential bank.',
                      },
                      {
                        label: 'Resizing Push (size = m -> cap = 2m)',
                        tex: '\\hat{c}_i = (m + 1) + (2(m+1) - 2m) - (2m - m) = (m+1) + 2 - m = 3',
                        note: 'Banked potential m pays for copying all m existing elements; amortized cost stays exactly 3 = O(1)!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why +k Linear Growth Collapses to Θ(n²)</div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If you grow by a constant step <code>+k</code> (say <code>+16</code> elements) instead of
                      multiplying by <code>c &gt; 1</code>, appending <code>n</code> items triggers{' '}
                      <code>n/k</code> reallocations copying <code>k + 2k + 3k + ... + n = Θ(n² / k)</code> elements!
                    </p>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>2× vs. 1.5× (φ ≈ 1.618) Growth:</strong> <code>std::vector</code> (GCC/Clang libstdc++) and
                      Rust <code>Vec</code> double (<code>2×</code>), guaranteeing at most 1× unused slack. Meta{' '}
                      <code>folly::fbvector</code> uses <code>1.5×</code> so previously freed buffers sum to{' '}
                      <code>&ge;</code> the next allocation, allowing allocator memory reuse!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every production dynamic array—C++ <code>std::vector</code>, Rust <code>Vec&lt;T&gt;</code>, Go{' '}
                <code>slice</code>, Java <code>ArrayList</code> (<code>1.5×</code>), Python <code>list</code>{' '}
                (<code>~1.125×</code> over-allocation)—relies on the exact same theorem: geometric growth keeps total
                reallocation work proportional to <code>n</code>.
              </p>
              <Callout kind="pitfall" title="Amortized O(1) Is NOT Worst-Case O(1)">
                A single <code>push_back</code> on a 64 MiB vector triggers a synchronous 64 MiB <code>memcpy</code>{' '}
                plus page-fault zeroing—causing a multi-millisecond tail-latency spike! In real-time or{' '}
                <code>p99</code>-sensitive services, pre-size with <code>reserve(n)</code> or use chunked arrays.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Amortized Computational Complexity',
              authors: 'Tarjan, R. E.',
              venue: 'SIAM Journal on Algebraic and Discrete Methods, 6(2), pp. 306–318',
              year: 1985,
              note: 'Formalizes the Potential Method used to prove geometric array doubling.',
            },
            {
              label: 'Introduction to Algorithms (4th ed.)',
              authors: 'Cormen, T. H. et al.',
              venue: 'MIT Press, Ch. 16.4 (Dynamic Tables)',
              year: 2022,
            },
          ],
        },
        {
          id: 'array-shift-and-prod-pitfalls',
          title: 'Production Sizing: reserve(), swap_remove & Small Buffer Optimization',
          subtitle: 'Avoiding reallocation storms, dangling iterators, and unnecessary heap allocations in hot paths',
          tag: 'Mechanism · Production Sizing',
          fragments: 2,
          takeaway:
            'Use reserve(n) to eliminate growth copies, swap_remove for O(1) unordered deletes, and Small Buffer Optimization (SBO) when typical vectors stay small.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Element Copies Across 1,000,000 int32_t Operations (Analytical Exact Counts)"
                defaultScale="log"
                items={[
                  {
                    label: 'push_back with reserve(1M)',
                    sublabel: 'Single upfront malloc + 0 growth reallocations',
                    value: 1,
                    displayValue: '0 realloc copies',
                    tone: 'ok',
                  },
                  {
                    label: 'push_back (2× doubling, no reserve)',
                    sublabel: '20 doublings (2^0 .. 2^19): total copies = 2^20 - 1',
                    value: 1048575,
                    displayValue: '1,048,575 copies',
                    tone: 'accent',
                  },
                  {
                    label: '10,000 front inserts (index 0)',
                    sublabel: 'Each insert(0, x) shifts i elements: 10k * 9999 / 2',
                    value: 49995000,
                    displayValue: '50.0M shifts (O(n^2))',
                    tone: 'danger',
                  },
                ]}
                footnote="Even 10,000 front-inserts into a contiguous vector perform ~47× more element copies than 1,000,000 amortized tail pushes."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Pointer Invalidation &amp; Memory Shrink Traps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Reallocation moves the entire backing buffer to a new virtual address—instantly dangling any saved{' '}
                      <code>&amp;vec[i]</code> pointer or iterator (why Rust’s borrow checker forbids holding{' '}
                      <code>&amp;v[0]</code> across <code>v.push()</code>). Conversely, calling <code>clear()</code> or{' '}
                      <code>pop_back()</code> leaves <code>cap</code> unchanged unless you explicitly{' '}
                      <code>shrink_to_fit()</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. O(1) swap_remove &amp; Small Buffer Optimization (SBO)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When element order does not matter, <code>swap_remove(i)</code> overwrites <code>a[i]</code> with{' '}
                      <code>a[n-1]</code> and pops the tail in <code>O(1)</code>. For tiny lists (e.g., <code>&le; 8</code>{' '}
                      items), <strong>Small Buffer Optimization (SBO)</strong> (<code>llvm::SmallVector</code>,{' '}
                      <code>smallvec::SmallVec</code>) embeds inline stack slots right inside the header—eliminating{' '}
                      <code>malloc</code> altogether!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Small Buffer Optimization (SBO) changes the latency profile of short-lived arrays in
                compilers, query planners, and network packet parsers: if 95% of vectors hold &le; 4 elements, storing
                those 4 elements inline avoids both a heap allocator call and a pointer indirection on read.
              </p>
              <Callout kind="production" title="C++ std::vector Exception Safety & move_if_noexcept">
                If a C++ element type’s move constructor is not marked <code>noexcept</code>,{' '}
                <code>std::vector::push_back</code> falls back to <em>copying</em> all <code>n</code> elements during
                reallocation to preserve strong exception safety—silently multiplying resize latency on complex types.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-dynamic-array-amortized',
          title: 'Diagnostic Check: Dynamic Array Resizing & Memory Safety',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'Geometric resizing keeps n appends O(n) total, but each reallocation allocates a new buffer—invalidating raw pointers/iterators and causing single-op worst-case O(n) latency spikes.',
          visual: (
            <CheckQuestion
              scenario="A high-frequency telemetry service appends events to a C++ std::vector<Event> (cap = 16M) without calling reserve(). A worker saves Event* ptr = &events[0]; before calling events.push_back(e) at size == cap."
              prompt="What happens immediately during that 16,777,217th push_back—and what is the asymptotic worst-case vs. amortized cost?"
              options={[
                {
                  id: 'a',
                  label: 'Amortized O(n) cost; ptr stays valid because realloc extends virtual pages in place',
                  detail: 'Operating System pages always append contiguously after the existing heap block.',
                },
                {
                  id: 'b',
                  label: 'Worst-case O(n) single-step copy (amortized O(1)); ptr becomes a dangling pointer',
                  detail: 'Doubling allocates a new 32M buffer, moves/copies 16M elements, and frees the old block.',
                },
                {
                  id: 'c',
                  label: 'Worst-case O(1) cost; only elements from index cap/2 onward are relocated',
                  detail: 'Geometric growth splits the array into two discontiguous 16M heap segments.',
                },
                {
                  id: 'd',
                  label: 'Amortized O(log n) cost; ptr points to a dummy sentinel header instead of Event[0]',
                  detail: 'Dynamic arrays chain resized slabs via next pointers like a segmented list.',
                },
              ]}
              correctId="b"
              explanation="Doubling capacity from 16M to 32M preserves amortized O(1) cost across all appends, but that individual push_back pays worst-case O(n) time to allocate the new buffer, copy/move all 16M elements, and free the old buffer—immediately turning ptr into a dangling pointer (Undefined Behavior in C++, statically prevented in Rust)."
            />
          ),
          notes: (
            <p>
              Pre-allocating with <code>reserve()</code> (or switching to a segmented structure such as{' '}
              <code>std::deque</code> when pointer stability is required) eliminates both the spike and pointer
              invalidation.
            </p>
          ),
        },
      ],
    },
    {
      id: 'linked-lists-and-sentinels',
      number: '1.1.2',
      title: 'Singly, Doubly & Circular Linked Lists with Dummy Sentinels',
      depth: 'mechanism',
      summary:
        'Master node pointer topologies, O(1) splicing vs. O(n) linear traversal, dummy sentinel invariants that eliminate head/tail null branches, and intrusive kernel lists.',
      prerequisites: ['1.1.1 Static vs. Dynamic Contiguous Arrays'],
      terms: [
        'Singly Linked List (SLL)',
        'Doubly Linked List (DLL)',
        'Circular Linked List',
        'Dummy Sentinel Node',
        'Intrusive Linked List',
      ],
      slides: [
        {
          id: 'sll-vs-dll-vs-circular',
          title: 'Pointer-Linked Topologies: Singly, Doubly & Circular Lists',
          subtitle: 'Trading contiguous index arithmetic for O(1) structural splicing—at the cost of pointer memory and linear search',
          tag: 'Mechanism · Topologies',
          fragments: 3,
          takeaway:
            'Singly Linked Lists (SLL) save 1 pointer per node but require O(n) predecessor lookup to delete an arbitrary node; Doubly Linked Lists (DLL) pay 1 extra pointer for O(1) known-node removal.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LinkedListTopologiesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Singly Linked List (SLL)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Each node holds <code>(val, next)</code>. <code>push_front</code> and <code>pop_front</code> run
                      in <code>O(1)</code>, but deleting a given node <code>x</code> needs its predecessor, forcing{' '}
                      <code>O(n)</code> scan from <code>head</code> unless you store a parent pointer.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Doubly Linked List (DLL)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Adds <code>prev</code> (24 B metadata + payload on 64-bit). Given a direct pointer{' '}
                      <code>node*</code> (for example from a hash map!), <code>unlink(node)</code> rewires{' '}
                      <code>node-&gt;prev</code> and <code>node-&gt;next</code> in <code>O(1)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Circular &amp; Sentinel Variant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Connecting <code>tail-&gt;next = head</code> (and <code>head-&gt;prev = tail</code>) forms a
                      ring—ideal for round-robin schedulers and, when anchored by a permanent dummy sentinel, removes
                      every <code>NULL</code> pointer!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the classic interview trick on SLL deletion: if you are given only a pointer to an interior node{' '}
                <code>x</code> (not the tail) in an SLL and want <code>O(1)</code> deletion, you can overwrite{' '}
                <code>x-&gt;val = x-&gt;next-&gt;val</code> and bypass <code>x-&gt;next</code>—<strong>except</strong>{' '}
                that breaks if external callers hold pointers to <code>x-&gt;next</code> (invalidating handles in an LRU
                cache!) or if <code>x</code> is the tail node. A real DLL solves arbitrary removal cleanly without
                mutating neighbors&apos; identities.
              </p>
              <Callout kind="invariant" title="Pointer-Validity vs. Contiguity">
                Linked list nodes never move in memory when other nodes are inserted or deleted—so node pointers stay
                valid for the lifetime of the node, the exact property needed by <code>HashMap + DLL</code> caches.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press, Ch. 10.2 (Linked Lists & Sentinels)',
              year: 2022,
            },
            {
              label: 'The Art of Computer Programming, Vol. 1 (3rd ed.)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley, Sec. 2.2.3–2.2.5 (Linked Allocation & Circular Lists)',
              year: 1997,
            },
          ],
        },
        {
          id: 'dummy-sentinel-elimination',
          title: 'Dummy Sentinel Nodes: Eliminating Head/Tail Null-Branch Bugs',
          subtitle: 'One circular sentinel (or permanent HEAD/TAIL pair) collapses 4 error-prone edge cases into 4 unconditional pointer writes',
          tag: 'Internals · Branch-Free Splice',
          fragments: 0,
          takeaway:
            'Dummy sentinel nodes ensure node->prev and node->next are never NULL, turning empty-list, single-node, head, and tail updates into one universal branch-free splice.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Branch-Free Circular Sentinel Doubly Linked List (C)"
                filename="sentinel_dll.c"
                language="c"
                code={SENTINEL_DLL_CODE}
                steps={SENTINEL_DLL_STEPS}
              />
              <StateTrace
                title="Trace: Empty -> Insert A -> Insert B -> Unlink A -> Unlink B (0 Null Branches)"
                columns={['Pointer / Metric', 'Current Value', 'Transition']}
                steps={SENTINEL_STATE_STEPS}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Without dummy sentinels, removing a node from a DLL requires four defensive branches:{' '}
                <code>if (node == head)</code>, <code>if (node == tail)</code>, <code>if (node-&gt;prev != NULL)</code>,
                and <code>if (node-&gt;next != NULL)</code>—and forgetting just one triggers a production{' '}
                <code>SIGSEGV</code> null-pointer dereference when the cache capacity is <code>1</code> or drops to{' '}
                <code>0</code>.
              </p>
              <p>
                Two equivalent sentinel designs exist: (1) a single circular sentinel <code>head</code> where{' '}
                <code>head.next</code> is first and <code>head.prev</code> is last (used in Linux <code>list_head</code>{' '}
                and CLRS), or (2) a pair of permanent <code>HEAD</code> and <code>TAIL</code> dummy nodes (common in LRU
                caches). Both obey the exact same branch-free invariant.
              </p>
            </>
          ),
        },
        {
          id: 'linked-list-internals-and-linux-list',
          title: 'Production Reality: Cache-Miss Penalties vs. Linux Intrusive list_head',
          subtitle: 'Why heap-allocated std::list loses to arrays in throughput—and why Operating System (OS) kernels embed intrusive Doubly Linked Lists (DLLs)',
          tag: 'Internals · Systems Trade-Off',
          fragments: 2,
          takeaway:
            'Heap-allocated linked lists suffer one DRAM/L1D cache miss per node (~60–100 ns) and allocator overhead, whereas intrusive circular lists (Linux list_head) avoid separate mallocs for O(1) scheduler queues.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Scanning 1,000,000 int32_t Values: Contiguous Array vs. Heap Linked List (Typical x86-64)"
                defaultScale="log"
                items={[
                  {
                    label: 'Contiguous int32_t[] (Stride Prefetched)',
                    sublabel: '16 ints per 64 B cache line · ~0.3–0.5 ns per element',
                    value: 0.4,
                    displayValue: '~0.4 ms total',
                    tone: 'ok',
                  },
                  {
                    label: 'Heap Linked List (Shuffled malloc nodes)',
                    sublabel: 'Dependent pointer load -> ~60–100 ns Dynamic Random-Access Memory (DRAM) / Level-1 Data Cache (L1D) miss per hop',
                    value: 75,
                    displayValue: '~75 ms total (~180× slower)',
                    tone: 'danger',
                  },
                ]}
                footnote="Even though both scans have identical O(n) asymptotic complexity, pointer-chasing stalls the CPU out-of-order engine on every hop."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Heap Allocator Tax &amp; Pointer Chasing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A 4-byte <code>int32_t</code> in a 64-bit <code>std::list&lt;int&gt;</code> allocates a 24-byte
                      node (<code>prev, next, val, pad</code>) plus 8–16 bytes of <code>malloc</code> metadata—8–10×
                      memory bloat! Worse, the CPU cannot load <code>node-&gt;next-&gt;next</code> until{' '}
                      <code>node-&gt;next</code> arrives from Dynamic Random-Access Memory (DRAM).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Intrusive Circular Lists (Linux struct list_head)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The Linux kernel embeds <code>struct list_head &#123; prev, next &#125;</code>{' '}
                      <em>directly inside</em> <code>task_struct</code>, <code>inode</code>, and slab descriptors, and
                      recovers the parent struct via <code>container_of(ptr, type, member)</code>. Zero extra{' '}
                      <code>kmalloc</code>, impossible to run Out of Memory (OOM) on link/unlink, and one object can
                      belong to multiple lists simultaneously!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this explains when to reject vs. adopt linked lists in Staff-level system design:
              </p>
              <ul>
                <li>
                  <strong>Avoid</strong> non-intrusive linked lists (<code>std::list</code>, Java{' '}
                  <code>LinkedList</code>) for general sequences or frequent middle scans—a contiguous array or
                  chunked unrolled list wins by 10–100× even with occasional shifts.
                </li>
                <li>
                  <strong>Use</strong> intrusive doubly-linked lists (or arena-backed index DLLs) when you already own
                  the object pointer (via a timer wheel slot, hash bucket, or free-list) and require deterministic{' '}
                  <code>O(1)</code> unlink with zero allocation during mutation.
                </li>
              </ul>
              <Callout kind="production" title="Arena Index Links: 32-bit Handles Instead of 64-bit Pointers">
                High-performance C++/Rust engines often store nodes inside a flat <code>Vec&lt;Node&gt;</code> arena and
                link <code>prev_idx: u32, next_idx: u32</code> (8 bytes total instead of 16 bytes), halving pointer
                footprint while preserving <code>O(1)</code> DLL unlink.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Development (3rd ed.)',
              authors: 'Love, R.',
              venue: 'Addison-Wesley, Ch. 6 (Kernel Data Structures: Linked Lists)',
              year: 2010,
            },
          ],
        },
        {
          id: 'check-sentinel-and-sll-vs-dll',
          title: 'Diagnostic Check: Sentinel Lists & SLL vs. DLL Deletion',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            'Deleting a known node in O(1) without mutating neighbor identities requires a prev pointer (DLL), while dummy sentinels keep prev/next non-null even at size 0 or 1.',
          visual: (
            <CheckQuestion
              scenario="You are implementing a timer wheel / LRU eviction queue where a hash table maps each active key directly to its list node pointer, and expired/evicted keys must be unlinked from anywhere in the list in O(1) time without invalidating other nodes' pointers."
              prompt="Which list design satisfies O(1) arbitrary removal with zero null-pointer edge branches?"
              options={[
                {
                  id: 'a',
                  label: 'Doubly Linked List (DLL) with permanent dummy sentinel node(s)',
                  detail: 'node->prev gives O(1) predecessor access; sentinels keep prev/next non-null.',
                },
                {
                  id: 'b',
                  label: 'Singly Linked List (SLL) copying next->val into node and deleting next',
                  detail: 'Copying breaks when node is the tail and corrupts hash pointers to next.',
                },
                {
                  id: 'c',
                  label: 'Singly Linked List (SLL) with a single tail pointer and no sentinels',
                  detail: 'Tail pointer accelerates push_back to O(1) and arbitrary unlink to O(1).',
                },
                {
                  id: 'd',
                  label: 'Contiguous dynamic array storing keys in insertion order',
                  detail: 'Hash map index lookup enables O(1) middle deletion without element shifts.',
                },
              ]}
              correctId="a"
              explanation="Only a Doubly Linked List (DLL) provides node->prev in O(1) without scanning from head or copying neighbor payloads (which fails on the tail and breaks external HashMap->node pointers!). Adding permanent dummy sentinels guarantees node->prev and node->next are always valid, eliminating head/tail/empty null branches."
            />
          ),
          notes: (
            <p>
              Even with a <code>tail</code> pointer in an SLL, <code>pop_back()</code> is still <code>O(n)</code>{' '}
              because <code>tail</code> does not expose the node <em>before</em> <code>tail</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
