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
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Contiguous int32_t array in RAM showing O(1) base plus index offset addressing versus O(n) right-shift on middle insertion"
    >
      {/* Top Box: O(1) Direct Addressing */}
      <rect x="12" y="8" width="816" height="106" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="28" y="29" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        A. O(1) Direct Access: addr(a[i]) = base + i × elemSize = 0x1000 + 3 × 4 = 0x100C (4108)
      </text>
      <text x="812" y="29" textAnchor="end" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 multiply-add + 1 read
      </text>

      {arr.map((val, idx) => {
        const x = 28 + idx * 131;
        const isTarget = idx === 3;
        const isBase = idx === 0;
        return (
          <g key={`static-${idx}`}>
            <text
              x={x + 58}
              y="50"
              textAnchor="middle"
              fontSize="9.2"
              fontFamily="var(--font-mono)"
              fill={isTarget ? 'var(--ok)' : isBase ? 'var(--accent)' : 'var(--text-muted)'}
            >
              a[{idx}] · 0x{(0x1000 + idx * 4).toString(16).toUpperCase()}
            </text>
            <rect
              x={x}
              y="57"
              width="116"
              height="36"
              rx="6"
              fill={isTarget ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isTarget ? 'var(--ok)' : isBase ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={isTarget || isBase ? '1.8' : '1.3'}
            />
            <text x={x + 58} y="79" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {val}
            </text>
            <text x={x + 58} y="106" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill={isTarget ? 'var(--ok)' : isBase ? 'var(--accent)' : 'var(--text-muted)'}>
              {isBase ? 'base = 0x1000' : isTarget ? 'base + 12 B' : `+${idx * 4} B`}
            </text>
          </g>
        );
      })}

      {/* Bottom Box: O(n) Mid-Insert Shift */}
      <rect x="12" y="122" width="816" height="102" rx="9" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="28" y="143" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        B. O(n) Middle Insert: insert(idx = 1, 99) shifts a[1..5] right by 1 slot (bulk copy: memmove)
      </text>
      <text x="812" y="143" textAnchor="end" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        n - idx slots moved
      </text>

      {[
        { lbl: '14', role: 'stay', tone: 'normal' as const },
        { lbl: '99', role: 'NEW', tone: 'ok' as const },
        { lbl: '27 →', role: 'shift +1', tone: 'warn' as const },
        { lbl: '42 →', role: 'shift +1', tone: 'warn' as const },
        { lbl: '65 →', role: 'shift +1', tone: 'warn' as const },
        { lbl: '88 →', role: 'shift +1', tone: 'warn' as const },
      ].map((cell, idx) => {
        const x = 28 + idx * 131;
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
            <rect x={x} y="158" width="116" height="36" rx="6" fill={fill} stroke={stroke} strokeWidth="1.4" />
            <text x={x + 58} y="180" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {cell.lbl}
            </text>
            <text x={x + 58} y="210" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="var(--font-mono)" fill={stroke}>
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
    { label: 'Push 1 (cap 1)', slots: ['A'], movedCount: 0, copies: '0 copies', tone: 'accent' as const },
    { label: 'Push 2 (cap 2)', slots: ['A', 'B'], movedCount: 1, copies: 'copy 1', tone: 'accent' as const },
    { label: 'Push 3..4 (cap 4)', slots: ['A', 'B', 'C', 'D'], movedCount: 2, copies: 'copy 2', tone: 'teal' as const },
    {
      label: 'Push 5..8 (cap 8)',
      slots: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
      movedCount: 4,
      copies: 'copy 4',
      tone: 'ok' as const,
    },
  ];
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Dynamic array geometric doubling from capacity 1 to 2 to 4 to 8 showing exact copy counts and amortized O(1) cost"
    >
      <rect x="12" y="8" width="816" height="216" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Geometric Doubling (cap 1 → 2 → 4 → 8): Total Copies = 0 + 1 + 2 + 4 = 7 &lt; n (8)
      </text>
      <text x="812" y="30" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Amber = copied · Color = new write
      </text>

      {stages.map((st, rowIdx) => {
        const y = 44 + rowIdx * 43;
        const color =
          st.tone === 'ok' ? 'var(--ok)' : st.tone === 'teal' ? 'var(--teal)' : 'var(--accent)';
        const fill =
          st.tone === 'ok' ? 'var(--ok-soft)' : st.tone === 'teal' ? 'var(--teal-soft)' : 'var(--accent-soft)';
        return (
          <g key={st.label}>
            <text x="28" y={y + 21} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {st.label}
            </text>
            {st.slots.map((s, sIdx) => {
              const sx = 196 + sIdx * 64;
              const isMoved = sIdx < st.movedCount;
              return (
                <g key={`${st.label}-${sIdx}`}>
                  <rect
                    x={sx}
                    y={y + 2}
                    width="58"
                    height="29"
                    rx="5"
                    fill={isMoved ? 'var(--warn-soft)' : fill}
                    stroke={isMoved ? 'var(--warn)' : color}
                    strokeWidth="1.4"
                  />
                  <text x={sx + 29} y={y + 20} textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {s}
                  </text>
                </g>
              );
            })}
            <text x="812" y={y + 20} textAnchor="end" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={st.movedCount === 0 ? 'var(--text-muted)' : 'var(--warn)'}>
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
      viewBox="0 0 840 240"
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
      <rect x="12" y="8" width="816" height="65" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="27" fontSize="10.8" fontWeight="700" fill="var(--text)">
        1. Singly Linked List (SLL · 16 B/node on 64-bit) — O(1) push_front, O(n) arbitrary delete
      </text>
      <text x="812" y="27" textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        No prev ptr → must scan from head
      </text>
      {[10, 20, 30].map((v, idx) => {
        const x = 96 + idx * 188;
        return (
          <g key={`sll-${v}`}>
            <rect x={x} y="36" width="130" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x={x + 65} y="54" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              val:{v} | next
            </text>
            <line x1={x + 130} y1="50" x2={x + 184} y2="50" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ll-fwd)" />
          </g>
        );
      })}
      <text x="54" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        head →
      </text>
      <text x="688" y="54" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        NULL
      </text>

      {/* Row 2: Doubly Linked List */}
      <rect x="12" y="81" width="816" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="100" fontSize="10.8" fontWeight="700" fill="var(--text)">
        2. Doubly Linked List (DLL · 24 B/node on 64-bit) — O(1) unlink(node) given node pointer
      </text>
      <text x="812" y="100" textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        node.prev &amp; node.next enable O(1) splice
      </text>
      {[10, 20, 30].map((v, idx) => {
        const x = 96 + idx * 188;
        return (
          <g key={`dll-${v}`}>
            <rect x={x} y="109" width="136" height="30" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
            <text x={x + 68} y="128" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              prev | {v} | next
            </text>
            {idx < 2 && (
              <>
                <line x1={x + 136} y1="118" x2={x + 184} y2="118" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ll-fwd)" />
                <line x1={x + 188} y1="131" x2={x + 140} y2="131" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#ll-bwd)" />
              </>
            )}
          </g>
        );
      })}
      <text x="54" y="128" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        NULL ←
      </text>
      <text x="678" y="128" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        → NULL
      </text>

      {/* Row 3: Circular DLL with Dummy Sentinel */}
      <rect x="12" y="157" width="816" height="75" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="26" y="176" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. Circular DLL with Dummy Sentinel (0 NULL pointers!) — Empty state: sentinel.next == sentinel
      </text>
      <rect x="28" y="185" width="118" height="29" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="87" y="203" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SENTINEL
      </text>
      {[10, 20, 30].map((v, idx) => {
        const x = 196 + idx * 170;
        const prevEnd = idx === 0 ? 146 : 196 + (idx - 1) * 170 + 124;
        return (
          <g key={`cdll-${v}`}>
            <line x1={prevEnd} y1="194" x2={x - 3} y2="194" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ll-fwd)" />
            <line x1={x} y1="206" x2={prevEnd + 3} y2="206" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#ll-bwd)" />
            <rect x={x} y="185" width="124" height="29" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <text x={x + 62} y="203" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              prev | {v} | next
            </text>
          </g>
        );
      })}
      <path d="M 660 200 L 784 200 L 784 223 L 87 223 L 87 217" fill="none" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#ll-circ)" />
      <text x="722" y="193" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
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

const DOUBLING_TRACE_ROWS = [
  { push: '1 (A)', capBefore: 0, capAfter: 1, copied: 0, totalCopied: 0, free: 0, phi: '2(1)-1 = 1' },
  { push: '2 (B)', capBefore: 1, capAfter: 2, copied: 1, totalCopied: 1, free: 0, phi: '2(2)-2 = 2' },
  { push: '3 (C)', capBefore: 2, capAfter: 4, copied: 2, totalCopied: 3, free: 1, phi: '2(3)-4 = 2' },
  { push: '4 (D)', capBefore: 4, capAfter: 4, copied: 0, totalCopied: 3, free: 0, phi: '2(4)-4 = 4' },
  { push: '5 (E)', capBefore: 4, capAfter: 8, copied: 4, totalCopied: 7, free: 3, phi: '2(5)-8 = 2' },
  { push: '6..8', capBefore: 8, capAfter: 8, copied: 0, totalCopied: 7, free: 0, phi: '2(8)-8 = 8' },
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
        'Byte Address',
        'Pointer',
        'Contiguous Array',
        'Big-O Notation',
        'Amortized O(1)',
        'Potential Method',
        'Small Buffer Optimization (SBO)',
      ],
      slides: [
        {
          id: 'array-addressing-and-static-bounds',
          title: 'Contiguous Arrays: O(1) Indexing vs. O(n) Mid-Shift',
          subtitle: 'Every slot in Random-Access Memory (RAM) has a numbered byte address—packing equal-sized elements side by side makes reads instant and middle edits expensive',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Contiguous arrays compute any element address in one multiply-add (O(1)), but preserving zero gaps forces O(n) shifts when inserting or deleting before the end.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', borderColor: 'var(--accent-border)', background: 'var(--bg-subtle)' }}
              >
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong style={{ color: 'var(--accent)' }}>Zero-Jargon Primer:</strong>{' '}
                  <strong>Byte address</strong> = numbered locker position in RAM (e.g., <code>0x1000</code> in hex = 4096 decimal).{' '}
                  <strong>elemSize</strong> = bytes per item (one 32-bit integer <code>int32_t</code> = 4 B).{' '}
                  <strong>Pointer</strong> = a variable holding a byte address.{' '}
                  <strong>Big-O</strong> = how work grows with count <code>n</code> (<code>O(1)</code> constant steps; <code>O(n)</code> scales linearly with <code>n</code>).
                </div>
              </div>
              <ArrayAddressingAndShiftSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Worked Formula: Why Indexing Is Strictly O(1)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>addr(a[i]) = base + i × elemSize</code>, where <code>base</code> is the address of{' '}
                      <code>a[0]</code> (<code>0x1000</code>), <code>i</code> is the 0-based index (<code>3</code>), and{' '}
                      <code>elemSize</code> is bytes per slot (<code>4 B</code>). Reading <code>a[3]</code> jumps straight
                      to <code>0x1000 + 3 × 4 = 0x100C</code> in one step whether <code>n = 10</code> or <code>n = 10⁹</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Middle Insert/Delete Is O(n)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Inserting at index <code>idx</code> cannot leave a hole without breaking{' '}
                      <code>base + i × elemSize</code>. The runtime must slide all <code>n - idx</code> trailing items
                      right using a bulk byte copy (<code>memmove</code>)—taking worst-case <code>Θ(n)</code> (tight
                      linear) work when inserting at the very front (<code>idx = 0</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of Random-Access Memory (RAM) as a giant row of numbered lockers, each holding exactly one byte
                (8 bits). Suppose you want to store six 32-bit integers, each taking <code>elemSize = 4</code> bytes. A{' '}
                <strong>static array</strong> asks the runtime for one unbroken block of <code>6 × 4 = 24</code> bytes
                starting at byte address <code>base = 0x1000</code> (4096 in decimal). Notice the rule in Panel A of
                the diagram above: because there are zero gaps between elements, the CPU never has to walk past{' '}
                <code>a[0]</code>, <code>a[1]</code>, and <code>a[2]</code> to find <code>a[3]</code>. It computes{' '}
                <code>0x1000 + 3 × 4 = 0x100C</code> (4108) with a single multiply-add and reads that address directly.
              </p>
              <p>
                That exact same no-gaps rule creates the opposite cost on edits. In Panel B, inserting{' '}
                <code>99</code> at <code>idx = 1</code> forces the existing five elements <code>[27, 42, 65, 88, 91]</code>{' '}
                to shift one slot to the right (<code>memmove</code> copies the overlapping range safely). In Big-O
                terms, reading any slot is <code>O(1)</code> constant time, while inserting at the front shifts all{' '}
                <code>n</code> elements—so worst-case insertion time is <code>O(n)</code> linear time (and specifically{' '}
                <code>Θ(n)</code> when exact growth matches <code>n</code>).
              </p>
              <p>
                Contiguous packing also unlocks a huge hardware bonus: CPUs fetch RAM in 64-byte chunks called cache
                lines, so scanning <code>a[0..n-1]</code> loads 16 integers per fetch and lets the CPU prefetch ahead
                (covered in detail in Chapter 2, which examines CPU cache lines, memory layouts, and hardware locality).
                A fixed-size static array, however, cannot grow past its initial capacity—which motivates the{' '}
                <strong>dynamic array</strong> on the very next slide.
              </p>
              <Callout kind="invariant" title="Static Array Contract">
                An array supports <code>get(i)</code> and <code>set(i, x)</code> in <code>O(1)</code> worst-case time
                if and only if every slot <code>0 &le; i &lt; n</code> lives at physical offset{' '}
                <code>base + i * elemSize</code> with zero gaps.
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
          subtitle: 'Doubling capacity (1 → 2 → 4 → 8) turns rare O(n) buffer copies into an O(1) average cost per append',
          tag: 'Theory · Amortized Proof',
          fragments: 2,
          takeaway:
            'Doubling capacity keeps total copies across n appends strictly below n (1 + 2 + 4 + ... < n), proving amortized O(1) push_back—whereas fixed +k growth collapses to Θ(n²).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <DynamicArrayGrowthSvg />
              <div
                className="panel-box"
                style={{ padding: '0.4rem 0.65rem', overflowX: 'auto' }}
              >
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.73rem', fontFamily: 'var(--font-mono)' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)', textAlign: 'left' }}>
                      <th style={{ padding: '0.2rem 0.35rem' }}>Push</th>
                      <th style={{ padding: '0.2rem 0.35rem' }}>cap (old→new)</th>
                      <th style={{ padding: '0.2rem 0.35rem' }}>Copied</th>
                      <th style={{ padding: '0.2rem 0.35rem' }}>Total Copied</th>
                      <th style={{ padding: '0.2rem 0.35rem' }}>Free Slots</th>
                      <th style={{ padding: '0.2rem 0.35rem' }}>Credits Φ = 2·size − cap</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DOUBLING_TRACE_ROWS.map((r) => (
                      <tr key={r.push} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.18rem 0.35rem', fontWeight: 700, color: 'var(--text)' }}>{r.push}</td>
                        <td style={{ padding: '0.18rem 0.35rem', color: r.copied > 0 ? 'var(--warn)' : 'var(--text-secondary)' }}>
                          {r.capBefore} → {r.capAfter}
                        </td>
                        <td style={{ padding: '0.18rem 0.35rem', color: r.copied > 0 ? 'var(--warn)' : 'var(--ok)' }}>
                          {r.copied}
                        </td>
                        <td style={{ padding: '0.18rem 0.35rem', color: 'var(--text-secondary)' }}>{r.totalCopied}</td>
                        <td style={{ padding: '0.18rem 0.35rem', color: 'var(--text-muted)' }}>{r.free}</td>
                        <td style={{ padding: '0.18rem 0.35rem', color: 'var(--accent)' }}>{r.phi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Credit / Potential Proof: 2× Doubling ⇒ Amortized Cost = 3"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Potential Function (Banked Credits)',
                        tex: '\\Phi(D_i) = 2 \\cdot \\text{size}_i - \\text{cap}_i \\ge 0',
                        note: 'Starts at 0 right after doubling (size = cap/2) and grows to cap just before the next resize—enough to pay for every copy.',
                      },
                      {
                        label: 'Fast Push (size < cap)',
                        tex: '\\hat{c}_i = c_i + \\Phi(D_i) - \\Phi(D_{i-1}) = 1 + 2 = 3',
                        note: '1 actual write into the free tail slot, plus 2 credits saved in the bank for the future resize.',
                      },
                      {
                        label: 'Resize Push (size = m → cap = 2m)',
                        tex: '\\hat{c}_i = (m + 1) + (2(m+1) - 2m) - (2m - m) = 3',
                        note: 'The banked m credits pay for copying all m items; amortized (average) cost stays exactly 3 = O(1).',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why +k Linear Growth Collapses to Θ(n²)</div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Growing by a constant step <code>+k</code> (e.g., <code>+16</code>) instead of multiplying by{' '}
                      <code>c &gt; 1</code> copies <code>k + 2k + 3k + ... + n = Θ(n² / k)</code> items across{' '}
                      <code>n</code> appends—quadratically slower!
                    </p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>2× vs. 1.5× Growth:</strong> C++ <code>std::vector</code> and Rust <code>Vec</code> double
                      (<code>2×</code>), wasting at most half the buffer. Meta <code>folly::fbvector</code> and Java{' '}
                      <code>ArrayList</code> use <code>1.5×</code> (below the golden ratio <code>φ ≈ 1.618</code>) so
                      earlier freed blocks can eventually combine to fit the next allocation.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A dynamic array (C++ <code>std::vector</code>, Rust <code>Vec</code>, Go <code>slice</code>, Python{' '}
                <code>list</code>) hides the fixed-size limit by tracking two numbers: <strong>size</strong> (items
                currently stored) and <strong>capacity (cap)</strong> (allocated slots in RAM). Walk through the table
                row by row from capacity <code>1 → 2 → 4 → 8</code>. Pushing <code>A</code> allocates 1 slot with 0
                copies. Pushing <code>B</code> overflows capacity 1, allocates 2 slots, and copies <code>A</code> (1
                copy). Pushing <code>C</code> overflows capacity 2 and copies <code>A, B</code> (2 copies), leaving 1
                free slot that <code>D</code> claims for free. Pushing <code>E</code> overflows capacity 4 and copies 4
                items, leaving 3 free slots for <code>F, G, H</code>.
              </p>
              <p>
                <strong>Amortized cost</strong> is the guaranteed average cost per operation over any sequence of{' '}
                <code>n</code> operations, even though an individual resize is expensive. Think of the potential
                function <code>Φ = 2·size − cap</code> as a savings account: every push deposits 2 extra credits in the
                bank, paying a fixed flat fee of 3 credits per push. When the array fills up at <code>size = m</code>,
                the bank holds <code>m</code> credits—exactly enough to pay for copying all <code>m</code> old items
                into the new <code>2m</code> buffer without going negative!
              </p>
              <p>
                Total copies across all 8 pushes sum to <code>0 + 1 + 2 + 4 = 7 &lt; 8</code>—and in general, copying{' '}
                <code>1 + 2 + 4 + ... + n/2 = n - 1</code> always stays below <code>n</code>. Crucially, the next slide
                shows why amortized <code>O(1)</code> does <em>not</em> mean every single push is fast: a single resize
                on a large array still pauses the caller for an entire bulk copy.
              </p>
              <Callout kind="pitfall" title="Amortized O(1) Is NOT Worst-Case O(1)">
                A single <code>push_back</code> on a 64 MiB vector triggers a synchronous 64 MiB <code>memcpy</code>{' '}
                plus OS page-fault zeroing—causing a multi-millisecond latency spike at the tail (<code>p99</code>, the
                99th-percentile slowest request). In latency-sensitive services, pre-size with <code>reserve(n)</code>{' '}
                or use chunked buffers.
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
          subtitle: 'Avoiding reallocation storms, dangling pointers, and unnecessary heap allocations in hot paths',
          tag: 'Mechanism · Production Sizing',
          fragments: 2,
          takeaway:
            'Use reserve(n) to eliminate growth copies, swap_remove for O(1) unordered deletes, and Small Buffer Optimization (SBO) when typical vectors stay small.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Element Copies Across int32_t Workloads (Analytical Exact Counts)"
                defaultScale="log"
                items={[
                  {
                    label: '1M push_back with reserve(1M)',
                    sublabel: 'Single upfront heap allocation (malloc) + 0 growth reallocations',
                    value: 1,
                    displayValue: '0 realloc copies',
                    tone: 'ok',
                  },
                  {
                    label: '1M push_back (2× doubling, no reserve)',
                    sublabel: '20 doublings (2^0 .. 2^19): total copies = 2^20 - 1',
                    value: 1048575,
                    displayValue: '1,048,575 copies',
                    tone: 'accent',
                  },
                  {
                    label: '10,000 front inserts (index 0)',
                    sublabel: 'Each insert(0, x) shifts i elements: 10k × 9999 / 2',
                    value: 49995000,
                    displayValue: '50.0M shifts (O(n²))',
                    tone: 'danger',
                  },
                ]}
                footnote="Even 10,000 front-inserts into a contiguous vector perform ~47× more element copies than 1,000,000 amortized tail pushes."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Dangling Pointers &amp; Memory Shrink Traps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Reallocation moves the backing buffer to a brand-new RAM address—instantly turning any saved{' '}
                      <code>&amp;vec[i]</code> pointer into a <strong>dangling pointer</strong> (pointing at freed
                      memory). That is why Rust&apos;s borrow checker forbids holding <code>&amp;v[0]</code> across{' '}
                      <code>v.push()</code>. Conversely, <code>clear()</code> or <code>pop_back()</code> leaves{' '}
                      <code>cap</code> allocated until you explicitly call <code>shrink_to_fit()</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. O(1) swap_remove &amp; Small Buffer Optimization (SBO)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When element order does not matter, <code>swap_remove(i)</code> overwrites <code>a[i]</code> with{' '}
                      <code>a[n-1]</code> and pops the tail in <code>O(1)</code>. For short vectors (e.g.,{' '}
                      <code>&le; 8</code> items), <strong>Small Buffer Optimization (SBO)</strong> (used in{' '}
                      <code>llvm::SmallVector</code> and Rust <code>smallvec::SmallVec</code>) embeds a few inline slots
                      directly inside the header—skipping heap allocation (<code>malloc</code>) completely!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three bars in the chart above: they turn asymptotic Big-O formulas into concrete element
                copies. Calling <code>reserve(1_000_000)</code> upfront makes one heap request and zero growth copies.
                Even without <code>reserve()</code>, geometric 2× doubling copies roughly 1 million elements across 1
                million appends—still linear. By contrast, just 10,000 front insertions at index <code>0</code> trigger{' '}
                <code>50.0 million</code> element shifts because every insert moves all previous items right, doing 47×
                more work on an input that is 100× smaller!
              </p>
              <p>
                Beyond raw copy count, reallocation breaks address stability. When a vector doubles, it allocates a new
                block, moves elements there, and frees the old block. Any pointer or iterator saved to the old slot now
                points at freed memory (a classic use-after-free bug in C++). Similarly, removing elements with{' '}
                <code>clear()</code> resets <code>size</code> to <code>0</code> without releasing RAM; only{' '}
                <code>shrink_to_fit()</code> (or swapping with an empty vector) hands the buffer back to the allocator.
              </p>
              <p>
                Two pragmatic tricks save huge amounts of latency in real engines. When order does not matter (such as
                an active game-entity list or timer set), <code>swap_remove(i)</code> deletes in <code>O(1)</code> by
                plugging the hole with the last item. And when 95% of vectors hold only a handful of elements (common
                in compilers, query planners, and HTTP headers), Small Buffer Optimization stores those slots inline
                inside the struct header—eliminating both a heap allocator call and a pointer hop on every read.
              </p>
              <Callout kind="production" title="C++ std::vector Exception Safety & move_if_noexcept">
                If a C++ element type&apos;s move constructor is not marked <code>noexcept</code> (promising it cannot
                throw an exception), <code>std::vector::push_back</code> falls back to <em>copying</em> all{' '}
                <code>n</code> elements during reallocation to guarantee rollback safety—silently multiplying resize
                latency on complex objects.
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
            <>
              <p>
                Notice the distinction between <em>average over a sequence</em> (amortized <code>O(1)</code>) and{' '}
                <em>single-operation worst case</em> (<code>O(n)</code> copy). Even though 16 million earlier pushes
                were cheap, that single overflow push must allocate a brand-new 32M block, move every event, and free the
                old block—invalidating every pointer aimed into the old address range.
              </p>
              <p>
                In production C++ or Rust, you prevent the spike by calling <code>reserve()</code> when the size bound
                is known. When callers truly need raw pointers to remain valid across growth, switch to a segmented
                container (like <code>std::deque</code>, introduced in Section 1.2.2) or a linked node structure—which
                we build next in Section 1.1.2.
              </p>
            </>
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
        'Heap Node',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.42rem 0.7rem', borderColor: 'var(--teal-border)', background: 'var(--bg-subtle)' }}
              >
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong style={{ color: 'var(--teal)' }}>Vocabulary Primer:</strong>{' '}
                  <strong>Heap node</strong> = a small separately allocated struct holding a value plus neighbor{' '}
                  <strong>pointers</strong> (byte addresses). <code>head</code> = first node; <code>tail</code> = last
                  node; <code>NULL</code> = special &ldquo;points nowhere&rdquo; marker. A{' '}
                  <strong>dummy sentinel</strong> is a permanent empty placeholder node that stores no user data.
                </div>
              </div>
              <LinkedListTopologiesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Singly Linked List (SLL)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Each node holds <code>(val, next)</code>. <code>push_front</code> and <code>pop_front</code> run
                      in <code>O(1)</code>, but deleting a given node <code>x</code> needs the node <em>before</em> it,
                      forcing an <code>O(n)</code> walk from <code>head</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Doubly Linked List (DLL)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Adds <code>prev</code> (24 B per node on 64-bit: 8 B <code>prev</code> + 8 B <code>next</code> +
                      value). Given a direct pointer <code>node*</code>, <code>unlink(node)</code> rewires both
                      neighbors in <code>O(1)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Circular &amp; Sentinel Variant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Connecting <code>tail→next = head</code> (and <code>head→prev = tail</code>) forms a ring—ideal
                      for round-robin (equal-turn) schedulers. Anchoring it with a dummy sentinel eliminates every{' '}
                      <code>NULL</code> pointer!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A linked list solves the dynamic array&apos;s biggest weakness—shifting elements on edits—by giving up
                contiguity altogether. Instead of one packed slab in RAM, every item lives in its own{' '}
                <strong>heap node</strong> containing its value plus one or two <strong>pointers</strong> (8-byte
                addresses on 64-bit CPUs) naming its neighbors. You can no longer jump to index <code>i</code> with{' '}
                <code>base + i × elemSize</code>; finding the <code>i</code>-th element requires chasing{' '}
                <code>i</code> pointers in <code>O(n)</code> time. In exchange, splicing a node in or out only updates
                a couple of neighbor pointers—and existing nodes never move in memory.
              </p>
              <p>
                Compare the three rows in the diagram above. Row 1 (<strong>SLL</strong>) stores only <code>next</code>,
                which is fine for a front-only stack or queue, but breaks down if you must unlink a known interior node{' '}
                <code>x</code>: without knowing who points to <code>x</code>, you have to scan from <code>head</code>.
                (A common textbook trick copies <code>x→next→val</code> into <code>x</code> and deletes{' '}
                <code>x→next</code>, but that fails when <code>x</code> is the tail node and silently corrupts any
                external lookup table holding a pointer to <code>x→next</code>!)
              </p>
              <p>
                Row 2 (<strong>DLL</strong>) spends one extra pointer (<code>prev</code>) so any node can detach itself
                in <code>O(1)</code> without touching other nodes&apos; identities. Row 3 closes both ends into a ring
                anchored by a permanent <strong>dummy sentinel</strong>—turning <code>NULL</code> edge cases into
                ordinary pointer rewires, which we trace line by line in C on the next slide.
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
                title="Trace: Empty → Insert A → Insert B → Unlink A → Unlink B (0 Null Branches)"
                columns={['Pointer / Metric', 'Current Value', 'Transition']}
                steps={SENTINEL_STATE_STEPS}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Ask any experienced C engineer what causes the most bugs in hand-rolled linked lists, and the answer is
                never the middle case—it is the four boundary cases: empty list, single-node list, removing the head,
                and removing the tail. Without a sentinel, every splice must guard against <code>NULL</code> with
                branches like <code>if (node-&gt;prev != NULL)</code> and <code>if (node == tail)</code>. Forgetting
                even one branch crashes a production server with a <code>SIGSEGV</code> (segmentation fault: invalid
                memory dereference) the first time a cache shrinks to capacity 1 or drains to empty.
              </p>
              <p>
                Walk through the C implementation and trace table above to see how one permanent dummy node{' '}
                <code>H</code> erases every single branch. In Step 1 (<code>Empty Init</code>), <code>H.next</code>{' '}
                and <code>H.prev</code> both point to <code>H</code> itself. When <code>A</code> is inserted after{' '}
                <code>H</code>, those four unconditional assignments place <code>A</code> cleanly into the ring{' '}
                <code>H ↔ A ↔ H</code>. Inserting <code>B</code> at the back calls the exact same helper on{' '}
                <code>H.prev</code> (which is <code>A</code>), yielding <code>H ↔ A ↔ B ↔ H</code>.
              </p>
              <p>
                Unlinking follows the same elegance: even when removing the sole remaining node <code>B</code> in the
                final step, <code>B.prev</code> and <code>B.next</code> are both <code>H</code>—never <code>NULL</code>
                —so the two-line <code>list_unlink</code> function restores the exact empty ring state with zero{' '}
                <code>if</code> statements. Production systems use either this single-sentinel ring (like the Linux
                kernel&apos;s <code>list_head</code>) or a pair of permanent <code>HEAD</code> and <code>TAIL</code>{' '}
                sentinels (common in LRU caches, which we build in Section 1.2.3). Next, let us look at why heap
                linked lists still lose badly to arrays in modern CPU speed.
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
                    sublabel: '16 ints per 64 B cache line (fast on-CPU block) · ~0.3–0.5 ns per element',
                    value: 0.4,
                    displayValue: '~0.4 ms total',
                    tone: 'ok',
                  },
                  {
                    label: 'Heap Linked List (Shuffled malloc nodes)',
                    sublabel: 'Dependent pointer hop → cache miss (~60–100 ns wait for main memory / DRAM)',
                    value: 75,
                    displayValue: '~75 ms total (~180× slower)',
                    tone: 'danger',
                  },
                ]}
                footnote="Both scans are O(n) in Big-O theory, yet pointer chasing (each load waiting for the previous address) stalls the CPU on every node."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Heap Allocator Tax &amp; Pointer Chasing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Storing a 4-byte <code>int32_t</code> in a 64-bit <code>std::list&lt;int&gt;</code> allocates a
                      24-byte node (<code>prev, next, val, padding</code>) plus 8–16 B of allocator metadata—8–10×
                      memory bloat! Worse, the CPU cannot even request <code>node→next→next</code> until{' '}
                      <code>node→next</code> returns from slow main memory (<strong>DRAM</strong>), missing the tiny
                      fast on-CPU Level-1 Data Cache (<strong>L1D</strong>) on every hop.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Intrusive Circular Lists (Linux struct list_head)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of allocating wrapper nodes, an <strong>intrusive linked list</strong> embeds{' '}
                      <code>struct list_head &#123; prev, next &#125;</code> <em>directly inside</em> kernel structs
                      like <code>task_struct</code> (process record) and <code>inode</code> (file record), recovering
                      the outer struct with <code>container_of(ptr, type, member)</code> (pointer subtraction). Zero
                      extra <code>kmalloc</code>, impossible to run Out of Memory (OOM) on unlink, and one object can
                      join multiple lists!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is one of the most important gaps between classroom Big-O and real hardware: both scanning an array
                and scanning a linked list are <code>O(n)</code>, yet on a typical x86-64 processor the contiguous scan
                finishes in roughly <code>0.4 ms</code> while the shuffled heap linked list takes <code>~75 ms</code>—a
                180× slowdown! The culprit is <strong>pointer chasing</strong>. Every element in the array sits right
                next to the previous one, so fetching 64 bytes pulls in 16 integers at once and the CPU&apos;s hardware
                prefetcher streams future lines ahead of time. In a heap-allocated linked list, nodes are scattered
                across RAM; the CPU stalls for 60–100 nanoseconds on every single node waiting for DRAM to return the
                address of the next node.
              </p>
              <p>
                Add memory bloat on top of stalls: wrapping a 4-byte integer inside a 64-bit DLL node consumes 24 bytes
                plus allocator bookkeeping, wasting nearly 90% of RAM on metadata. That is why Staff engineers avoid
                non-intrusive linked lists (like C++ <code>std::list</code> or Java <code>LinkedList</code>) for general
                sequences. When you <em>do</em> need guaranteed <code>O(1)</code> splice on objects you already own,
                follow the Linux kernel&apos;s pattern in Panel 2: embed <code>struct list_head</code> directly inside
                the object itself so linking and unlinking perform zero memory allocations and cannot fail with OOM.
              </p>
              <p>
                Chapter 2 dives deep into why 64-byte cache lines and memory layout dominate performance (explaining
                cache-line alignment, false sharing, and Array-of-Structs vs. Structure-of-Arrays). First, let us check
                your understanding of SLL vs. DLL invariants, then move into restricted linear structures—stacks and
                queues—in Topic 1.2.
              </p>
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
            <>
              <p>
                Even when a Singly Linked List keeps a <code>tail</code> pointer, both arbitrary deletion and{' '}
                <code>pop_back()</code> remain <code>O(n)</code> because <code>tail</code> never exposes the node{' '}
                <em>before</em> <code>tail</code>. Option (b)&apos;s value-copying trick is equally dangerous: besides
                failing outright at the tail, it silently moves the next key&apos;s data into a different node address,
                leaving the external hash table pointing at freed memory!
              </p>
              <p>
                A Doubly Linked List with dummy sentinels handles both requirements cleanly: stable node addresses and
                branch-free <code>O(1)</code> unlinking—the exact backbone we will pair with a hash table to build an{' '}
                <code>O(1)</code> LRU cache at the end of Topic 1.2.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
