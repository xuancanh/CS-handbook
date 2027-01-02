import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function WhyBinaryTreesSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing why sorted arrays and linked lists from Chapter 1 cannot simultaneously offer fast search and fast insert, next to a 5-node rooted binary tree with plain-English labels for root, parent, child, leaf, edge, and subtree"
    >
      {/* Left panel: Ch 1 Trade-off */}
      <rect x="12" y="8" width="330" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        A. The Chapter 1 Trade-off
      </text>
      <text x="26" y="46" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Flat layouts force one slow operation
      </text>

      {/* Sorted Array */}
      <rect x="26" y="60" width="302" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="38" y="79" fontSize="10.0" fontWeight="700" fill="var(--text)">
        Sorted Array (contiguous memory)
      </text>
      <text x="38" y="96" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Search: O(log n)
      </text>
      <text x="160" y="96" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Insert: O(n) shifts
      </text>

      {/* Linked List */}
      <rect x="26" y="114" width="302" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="38" y="133" fontSize="10.0" fontWeight="700" fill="var(--text)">
        Linked List (one next pointer)
      </text>
      <text x="38" y="150" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Search: O(n) walk
      </text>
      <text x="160" y="150" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Splice: O(1) link
      </text>

      {/* Branching Tree */}
      <rect x="26" y="168" width="302" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="38" y="187" fontSize="10.0" fontWeight="700" fill="var(--accent)">
        Binary Tree (left + right branches)
      </text>
      <text x="38" y="204" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        No shifts; discard half per hop (if balanced)
      </text>

      {/* Right panel: 5-node concrete example */}
      <rect x="358" y="8" width="450" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="374" y="30" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        B. Concrete 5-Node Lookup Tree (Plain-English Map)
      </text>
      <text x="374" y="46" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Search for 12: compare 15 (go left) -&gt; 10 (go right) -&gt; found!
      </text>

      {/* Subtree dashed region */}
      <rect
        x="384"
        y="102"
        width="180"
        height="112"
        rx="10"
        fill="var(--accent-soft)"
        fillOpacity="0.45"
        stroke="var(--accent)"
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      <text x="474" y="207" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        left subtree of 15
      </text>

      {/* Edges */}
      <line x1="568" y1="74" x2="474" y2="126" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="568" y1="74" x2="662" y2="126" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="474" y1="126" x2="424" y2="176" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="474" y1="126" x2="524" y2="176" stroke="var(--border-strong)" strokeWidth="1.8" />

      {/* Edge label */}
      <text x="628" y="96" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        edge (link)
      </text>

      {/* Nodes */}
      {[
        { x: 568, y: 74, k: '15', leaf: false },
        { x: 474, y: 126, k: '10', leaf: false },
        { x: 662, y: 126, k: '22', leaf: true },
        { x: 424, y: 176, k: '8', leaf: true },
        { x: 524, y: 176, k: '12', leaf: true },
      ].map((n) => (
        <g key={`intro-${n.k}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r="16"
            fill={n.leaf ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
            stroke={n.leaf ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth="2"
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.leaf ? 'var(--ok)' : 'var(--accent)'}
          >
            {n.k}
          </text>
        </g>
      ))}

      {/* Plain-English labels */}
      <text x="592" y="72" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        root (d=0, h=2)
      </text>
      <text x="592" y="83" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        no parent above
      </text>

      <text x="394" y="128" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        parent
      </text>
      <text x="394" y="139" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        of 8 &amp; 12
      </text>

      <text x="686" y="125" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        leaf (d=1, h=0)
      </text>
      <text x="686" y="136" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        child of 15;
      </text>
      <text x="686" y="147" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        no children
      </text>

      <text x="576" y="182" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        green = leaves (h=0)
      </text>
      <text x="576" y="195" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        depth(8) = 2 edges down
      </text>
      <text x="576" y="208" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        height(15) = 2 edges to leaf
      </text>
    </svg>
  );
}

function RootedTreeDepthHeightSvg() {
  const nodes = [
    { id: 'A', label: 'A', x: 215, y: 66, d: 'd=0', h: 'h=3', tone: 'accent' as const },
    { id: 'B', label: 'B', x: 120, y: 122, d: 'd=1', h: 'h=2', tone: 'accent' as const },
    { id: 'C', label: 'C', x: 310, y: 122, d: 'd=1', h: 'h=0', tone: 'ok' as const },
    { id: 'D', label: 'D', x: 65, y: 178, d: 'd=2', h: 'h=0', tone: 'ok' as const },
    { id: 'E', label: 'E', x: 175, y: 178, d: 'd=2', h: 'h=1', tone: 'accent' as const },
    { id: 'F', label: 'F', x: 135, y: 224, d: 'd=3', h: 'h=0', tone: 'ok' as const },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [4, 5],
  ];

  return (
    <svg
      viewBox="0 0 820 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Rooted binary tree showing depth measured downward from the root and height measured upward from the deepest descendant leaf, alongside node memory layout"
    >
      {/* Left panel: Depth vs Height */}
      <rect x="12" y="8" width="404" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Rooted Binary Tree: Depth (Down) vs. Height (Up)
      </text>
      <text x="28" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        V = 6 nodes, E = V - 1 = 5 edges | Root A has d=0, h=3
      </text>

      {edges.map(([i, j]) => (
        <line
          key={`${i}-${j}`}
          x1={nodes[i].x}
          y1={nodes[i].y}
          x2={nodes[j].x}
          y2={nodes[j].y}
          stroke="var(--border-strong)"
          strokeWidth="1.8"
        />
      ))}

      {nodes.map((n) => {
        const isLeaf = n.tone === 'ok';
        return (
          <g key={n.id}>
            <circle
              cx={n.x}
              cy={n.y}
              r="16"
              fill={isLeaf ? 'var(--ok-soft)' : 'var(--accent-soft)'}
              stroke={isLeaf ? 'var(--ok)' : 'var(--accent)'}
              strokeWidth="1.9"
            />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isLeaf ? 'var(--ok)' : 'var(--accent)'}
            >
              {n.label}
            </text>
            <rect
              x={n.x + 20}
              y={n.y - 11}
              width="58"
              height="18"
              rx="4"
              fill="var(--bg-subtle)"
              stroke="var(--border)"
            />
            <text
              x={n.x + 49}
              y={n.y + 1.5}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text-secondary)"
            >
              {n.d},{n.h}
            </text>
          </g>
        );
      })}

      {/* Right panel: Pointer Anatomy & Base Conventions */}
      <rect x="430" y="8" width="378" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="446" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        B. Node Anatomy &amp; Structural Invariants
      </text>
      <text x="446" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Ordered (left != right) even when only 1 child exists
      </text>

      <rect x="446" y="62" width="346" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="458" y="81" fontSize="9.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        struct Node &#123; int64_t key; Node *left, *right; &#125;
      </text>
      <text x="458" y="101" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        24 B (+8 B parent* = 32 B) | 0, 1, or 2 children
      </text>

      <rect x="446" y="128" width="346" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="458" y="147" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Base Case Conventions (Edge-Count Definition)
      </text>
      <text x="458" y="164" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        height(NULL) = -1 | height(leaf) = 0 | depth(root) = 0
      </text>

      <rect x="446" y="190" width="346" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="458" y="209" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Tree Property: Unique Root-to-Node Simple Path
      </text>
      <text x="458" y="224" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Acyclic + connected =&gt; exactly E = n - 1 directed edges
      </text>
    </svg>
  );
}

function TreeClassesSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of Full Binary Tree, Complete Binary Tree, and Perfect Binary Tree"
    >
      {/* 1. Full Binary Tree */}
      <rect x="12" y="10" width="256" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Full (Strict): 0 or 2 Children
      </text>
      <text x="26" y="46" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        I = 2 internal, L = 3 leaves (L = I + 1)
      </text>
      <line x1="140" y1="74" x2="90" y2="118" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="140" y1="74" x2="190" y2="118" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="190" y1="118" x2="152" y2="164" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="190" y1="118" x2="228" y2="164" stroke="var(--border-strong)" strokeWidth="1.7" />
      {[
        { x: 140, y: 74, t: '1', leaf: false },
        { x: 90, y: 118, t: '2', leaf: true },
        { x: 190, y: 118, t: '3', leaf: false },
        { x: 152, y: 164, t: '4', leaf: true },
        { x: 228, y: 164, t: '5', leaf: true },
      ].map((n) => (
        <g key={`full-${n.t}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r="14"
            fill={n.leaf ? 'var(--ok-soft)' : 'var(--accent-soft)'}
            stroke={n.leaf ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth="1.8"
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.t}
          </text>
        </g>
      ))}
      <text x="140" y="196" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        No 1-child nodes allowed
      </text>

      {/* 2. Complete Binary Tree */}
      <rect x="282" y="10" width="256" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="296" y="31" fontSize="11" fontWeight="700" fill="var(--teal)">
        2. Complete: Left-Packed Levels
      </text>
      <text x="296" y="46" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Array indices 0..5 (zero gaps!)
      </text>
      <line x1="410" y1="74" x2="355" y2="118" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="410" y1="74" x2="465" y2="118" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="355" y1="118" x2="325" y2="164" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="355" y1="118" x2="385" y2="164" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="465" y1="118" x2="435" y2="164" stroke="var(--border-strong)" strokeWidth="1.7" />
      {[
        { x: 410, y: 74, t: '0' },
        { x: 355, y: 118, t: '1' },
        { x: 465, y: 118, t: '2' },
        { x: 325, y: 164, t: '3' },
        { x: 385, y: 164, t: '4' },
        { x: 435, y: 164, t: '5' },
      ].map((n) => (
        <g key={`comp-${n.t}`}>
          <circle cx={n.x} cy={n.y} r="14" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.t}
          </text>
        </g>
      ))}
      <text x="410" y="196" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        h = floor(log2 n) | Heap foundation
      </text>

      {/* 3. Perfect Binary Tree */}
      <rect x="552" y="10" width="256" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="566" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Perfect: Full + All Leaves at h
      </text>
      <text x="566" y="46" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        h = 2 =&gt; n = 2^(2+1) - 1 = 7 nodes
      </text>
      <line x1="680" y1="74" x2="625" y2="118" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="680" y1="74" x2="735" y2="118" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="625" y1="118" x2="595" y2="164" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="625" y1="118" x2="655" y2="164" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="735" y1="118" x2="705" y2="164" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="735" y1="118" x2="765" y2="164" stroke="var(--border-strong)" strokeWidth="1.7" />
      {[
        { x: 680, y: 74, t: 'A' },
        { x: 625, y: 118, t: 'B' },
        { x: 735, y: 118, t: 'C' },
        { x: 595, y: 164, t: 'D' },
        { x: 655, y: 164, t: 'E' },
        { x: 705, y: 164, t: 'F' },
        { x: 765, y: 164, t: 'G' },
      ].map((n) => (
        <g key={`perf-${n.t}`}>
          <circle cx={n.x} cy={n.y} r="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.t}
          </text>
        </g>
      ))}
      <text x="680" y="196" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (n + 1)/2 = 4 leaves on bottom level
      </text>
    </svg>
  );
}

function EulerTourDfsSvg() {
  const nodes = [
    { key: '4', x: 205, y: 66 },
    { key: '2', x: 120, y: 124 },
    { key: '6', x: 290, y: 124 },
    { key: '1', x: 75, y: 184 },
    { key: '3', x: 165, y: 184 },
    { key: '5', x: 245, y: 184 },
    { key: '7', x: 335, y: 184 },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
  ];

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Euler tour visit dots around a 7-node binary search tree showing Pre-order on the left, In-order underneath, and Post-order on the right"
    >
      <rect x="12" y="8" width="398" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Euler-Tour Visit Dots (Left=Pre, Bottom=In, Right=Post)
      </text>

      {edges.map(([i, j]) => (
        <line
          key={`e-${i}-${j}`}
          x1={nodes[i].x}
          y1={nodes[i].y}
          x2={nodes[j].x}
          y2={nodes[j].y}
          stroke="var(--border-strong)"
          strokeWidth="1.8"
        />
      ))}

      {nodes.map((n) => (
        <g key={`et-${n.key}`}>
          <circle cx={n.x} cy={n.y} r="15" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.key}
          </text>
          {/* Pre-order dot (left) */}
          <circle cx={n.x - 19} cy={n.y} r="3.6" fill="var(--accent)" />
          {/* In-order dot (bottom) */}
          <circle cx={n.x} cy={n.y + 19} r="3.6" fill="var(--ok)" />
          {/* Post-order dot (right) */}
          <circle cx={n.x + 19} cy={n.y} r="3.6" fill="var(--purple)" />
        </g>
      ))}

      {/* Right panel: Exact sequences */}
      <rect x="424" y="8" width="384" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="440" y="29" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Three DFS Orders &amp; Production Roles
      </text>

      <rect x="440" y="44" width="352" height="50" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="452" y="62" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Pre-order (N-L-R): [4, 2, 1, 3, 6, 5, 7]
      </text>
      <text x="452" y="81" fontSize="9.0" fill="var(--text-secondary)">
        Parent first: clones tree, serializes Abstract Syntax Tree (AST)
      </text>

      <rect x="440" y="102" width="352" height="50" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="452" y="120" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        In-order (L-N-R): [1, 2, 3, 4, 5, 6, 7]
      </text>
      <text x="452" y="139" fontSize="9.0" fill="var(--text-secondary)">
        Sorted ascending keys on any Binary Search Tree (BST)
      </text>

      <rect x="440" y="160" width="352" height="50" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="452" y="178" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Post-order (L-R-N): [1, 3, 2, 5, 7, 6, 4]
      </text>
      <text x="452" y="197" fontSize="9.0" fill="var(--text-secondary)">
        Children finish first: safe free(node), subtree eval
      </text>
    </svg>
  );
}

const ITERATIVE_DFS_BFS_CODE = `// 1. Explicit-Stack Post-order DFS: O(h) heap stack (zero call-stack overflow)
void postorder_iterative(Node *root) {
    Node *stack[MAX_H]; int sp = 0;
    Node *curr = root, *prev = NULL;
    while (curr != NULL || sp > 0) {
        while (curr != NULL) { stack[sp++] = curr; curr = curr->left; }
        Node *peek = stack[sp - 1];
        if (peek->right != NULL && prev != peek->right) {
            curr = peek->right;              // descend into unvisited right subtree
        } else {
            visit_or_free(peek);             // both children done -> emit L-R-N
            prev = stack[--sp];
        }
    }
}
// 2. FIFO Queue BFS Level-Order: O(w) queue where peak width w <= ceil(n/2)
void bfs_level_order(Node *root, Queue *q) {
    if (!root) return;
    queue_push(q, root);
    while (!queue_empty(q)) {
        size_t level_len = queue_size(q);    // freeze count for current depth d
        for (size_t i = 0; i < level_len; i++) {
            Node *u = queue_pop(q);
            visit(u);
            if (u->left)  queue_push(q, u->left);
            if (u->right) queue_push(q, u->right);
        }
    }
}`;

export const binaryTreesAndTraversalsTopic: Topic = {
  id: 'binary-trees-and-traversals',
  number: '5.1',
  title: 'Rooted Binary Trees & Traversal Mechanics',
  summary:
    'First-principles definitions of rooted binary trees, depth vs. height invariants, full/complete/perfect structural bounds, recursive and explicit-stack Depth-First Search (DFS), and Breadth-First Search (BFS) level-order queues.',
  status: 'ready',
  sections: [
    {
      id: 'rooted-binary-tree-invariants',
      number: '5.1.1',
      title: 'Rooted Binary Tree Anatomy, Structural Classes & Bounds',
      summary:
        'Rooted binary tree depth vs. height invariants, full/complete/perfect node bounds, and inductive edge derivations.',
      depth: 'concept',
      prerequisites: ['ds-07-linear-basics'],
      terms: [
        'Rooted Binary Tree',
        'Depth vs. Height',
        'Full Binary Tree',
        'Complete Binary Tree',
        'Perfect Binary Tree',
      ],
      slides: [
        {
          id: 'why-binary-trees-first-principles',
          title: 'Why Binary Trees? Breaking the Array vs. Linked List Trade-off',
          subtitle:
            'A zero-jargon on-ramp introducing root, parent, child, leaf, edge, subtree, depth, and height on a 5-node example',
          tag: 'Concept · Motivation',
          fragments: 2,
          takeaway:
            'A rooted binary tree blends branching search with pointer-based inserts, introducing hierarchies where each step narrows the problem down a single root-to-leaf path.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <WhyBinaryTreesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Everyday Tree Vocabulary</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Think of a family tree or org chart. The single top node is the{' '}
                      <strong>root</strong> (15). Connecting lines are <strong>edges</strong>. A
                      node directly above another is its <strong>parent</strong>; nodes below are
                      its <strong>children</strong>. Bottom nodes with zero children are{' '}
                      <strong>leaves</strong> (8, 12, 22).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Subtrees, Depth &amp; Height
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Any node together with all descendants beneath it forms a{' '}
                      <strong>subtree</strong> (the dashed box around 10, 8, 12).{' '}
                      <strong>Depth</strong> counts edges walking down from the root to a node,
                      while <strong>height</strong> counts edges on the longest path downward from a
                      node to a leaf.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before introducing formulas or balancing rules, pause on the simple limitation we
                inherited from Chapter 1. A sorted array lets you jump to the middle with binary
                search, yet inserting one new key forces you to shift up to half the array to make
                room. A linked list splices a new node in constant time once you arrive, yet finding
                where to insert forces a slow linear walk because there are no random-access
                indices.
              </p>
              <p>
                A rooted binary tree breaks that deadlock by letting every node point to up to two
                ordered children instead of just one successor. Look at the five-node lookup tree
                on the right: to find 12, you start at the root (15), notice 12 is smaller and step
                left to 10, then step right to 12 in just two hops. Every node beneath 15 on the
                left side forms its own self-contained subtree, which is why tree algorithms feel so
                naturally recursive.
              </p>
              <p>
                Keep the eight plain-English terms beside the diagram handy as we move forward:
                root, edge, parent, child, leaf, subtree, depth (edges down from the root), and
                height (edges down to the farthest leaf). In the next slide, we tighten these
                intuitive ideas into exact memory layouts and structural invariants.
              </p>
            </>
          ),
          terms: ['Rooted Binary Tree', 'Depth vs. Height'],
        },
        {
          id: 'rooted-binary-tree-anatomy',
          title: 'Rooted Binary Tree Anatomy: Depth, Height & Path Uniqueness',
          subtitle:
            'From linear linked lists (1 next pointer) to branching recursive hierarchies (left and right ordered children)',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'A rooted binary tree of n nodes has exactly n - 1 edges; depth counts edges downward from the root (root = 0), while height counts edges upward from the deepest leaf (leaf = 0, NULL = -1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RootedTreeDepthHeightSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Ordered Children Matter</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unlike an unrooted graph or general tree, a binary tree distinguishes{' '}
                      <code>node-&gt;left</code> from <code>node-&gt;right</code>. A node with only a
                      left child is structurally distinct from a node with only a right child.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why height(NULL) = -1 Matters
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With <code>height(NULL) = -1</code>, the single recursive formula{' '}
                      <code>1 + max(h(left), h(right))</code> gives <code>0</code> for every leaf
                      and yields clean Adelson-Velsky and Landis (AVL) balance arithmetic.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Move from our five-node warm-up to the formal six-node anatomy diagram on the left.
                Unlike a general graph or an unordered family chart, a rooted binary tree enforces
                strict order between its two child slots: a node with only a left child represents a
                different structure than one with only a right child. That distinction is essential
                later when left means smaller keys and right means larger keys.
              </p>
              <p>
                Read the paired badges beside each circle from top to bottom. Node A sits at the top
                with depth zero because zero edges lie between A and itself, while its height is
                three because the longest downward path (A to B to E to F) crosses three edges. Leaf
                nodes C, D, and F each carry height zero because you are already at a leaf.
              </p>
              <p>
                On the right panel, notice the compact node struct: one key plus two child pointers
                (24 bytes on 64-bit systems, or 32 bytes with an optional parent pointer). Because a
                tree is connected and contains zero cycles, every node has exactly one simple path
                from the root, guaranteeing exactly one fewer edge than nodes.
              </p>
              <Callout kind="invariant" title="Edge-Count vs. Node-Count Conventions">
                Setting empty-pointer height to -1 makes the recursive rule 1 + max(h(left),
                h(right)) return 0 automatically for leaves. Some textbooks count nodes instead
                (leaf height = 1, empty = 0), so always check which convention a codebase uses
                before writing balance-factor comparisons.
              </Callout>
            </>
          ),
          terms: ['Rooted Binary Tree', 'Depth vs. Height'],
          references: [
            {
              label: 'The Art of Computer Programming, Vol. 1: Fundamental Algorithms (Ch. 2.3 Trees)',
              authors: 'Donald E. Knuth',
              venue: 'Addison-Wesley, 3rd ed.',
              year: 1997,
              note: 'Formalizes binary trees, path lengths, and traversal representations.',
            },
          ],
        },
        {
          id: 'full-complete-perfect-trees',
          title: 'Full, Complete & Perfect Binary Trees: Structural Bounds',
          subtitle:
            'Deriving the logarithmic height lower bound h >= floor(log2 n) and the Full Binary Tree leaf theorem',
          tag: 'Theory · Bounds',
          fragments: 1,
          takeaway:
            'Packing nodes into a complete or perfect tree achieves the information-theoretic minimum height h = floor(log2 n), whereas skewed trees collapse to h = n - 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TreeClassesSvg />
              <Fragment index={1}>
                <Derivation
                  title="Height & Leaf Bounds for Binary Trees"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Level Capacity Sum (Perfect Upper Bound)',
                      tex: 'n \\le \\sum_{d=0}^{h} 2^d = 2^{h+1} - 1',
                      note: 'At depth d there are at most 2^d nodes; equality holds iff the tree is Perfect.',
                    },
                    {
                      label: 'Logarithmic Height Lower Bound',
                      tex: '2^{h+1} \\ge n + 1 \\implies h \\ge \\lceil \\log_2(n + 1) \\rceil - 1 = \\lfloor \\log_2 n \\rfloor',
                      note: 'Every binary tree of n >= 1 nodes has height at least floor(log2 n) (achieved by Complete trees).',
                    },
                    {
                      label: 'Full Binary Tree Leaf Theorem',
                      tex: 'n = I + L,\\quad E = n - 1 = 2I \\implies L = I + 1',
                      note: 'Each of the I internal nodes contributes exactly 2 outgoing edges, so leaves L always exceed internal nodes I by 1.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The three panels above compare the canonical binary tree shapes you will encounter
                across compilers, databases, and scheduling algorithms. A Full (or Strict) binary
                tree forbids single-child nodes: every internal node splits into exactly two
                branches, which guarantees that leaves outnumber internal nodes by exactly one.
                Binary operator syntax trees always take this shape.
              </p>
              <p>
                A Complete binary tree packs every upper level solidly and fills the bottom level
                strictly from left to right with zero gaps. That gap-free order maps directly onto a
                contiguous array using arithmetic offsets (left at 2i + 1, right at 2i + 2) without
                storing any child pointers. That array-backed layout powers the Binary Heap in
                Chapter 8—a priority queue that keeps the smallest or largest key at index 0 and
                restores order after each insert or pop by swapping along a single logarithmic path.
              </p>
              <p>
                Finally, a Perfect binary tree is both Full and Complete, packing all 2 to the h
                leaves onto the exact same bottom row. Step through the derivation below to verify
                the fundamental logarithmic lower bound: no binary tree of n nodes can ever be
                shorter than floor(log2 n), and more than half of a perfect tree sits on its single
                bottom level.
              </p>
              <Callout kind="invariant" title="Complete Implies Minimal Height, Not Full">
                When n is even, a Complete tree contains one node with only a left child on level
                h - 1, so Complete does not imply Full. Conversely, a Full tree can form a tall,
                lopsided zig-zag spine of single leaves, so Full does not imply logarithmic height.
              </Callout>
            </>
          ),
          terms: ['Full Binary Tree', 'Complete Binary Tree', 'Perfect Binary Tree'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., Appendix B.5 Trees)',
              authors: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein',
              venue: 'MIT Press',
              year: 2022,
              note: 'Definitions and inductive proofs for full, complete, and binary tree bounds.',
            },
          ],
        },
      ],
    },
    {
      id: 'dfs-and-bfs-traversals',
      number: '5.1.2',
      title: 'DFS Traversals (Recursive & Explicit Stack) and BFS Level-Order',
      summary:
        'Pre-order, in-order, and post-order Euler tours, explicit-stack iterative DFS, and FIFO queue BFS level-order traversals.',
      depth: 'mechanism',
      prerequisites: ['Section 5.1.1 (Rooted binary trees, depth, height)'],
      terms: [
        'Depth-First Search (DFS)',
        'Breadth-First Search (BFS)',
        'Pre-order / In-order / Post-order',
        'Iterative Explicit-Stack DFS',
      ],
      slides: [
        {
          id: 'dfs-pre-in-post-order',
          title: 'Depth-First Search (DFS): Pre-order, In-order & Post-order',
          subtitle:
            'Understanding the three Euler-tour visit moments and what each order computes on real trees',
          tag: 'Mechanism · DFS Orders',
          fragments: 2,
          takeaway:
            'Pre-order, In-order, and Post-order execute the exact same Euler tour in O(n) time and O(h) stack space—differing only in whether the node is processed before, between, or after its children.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EulerTourDfsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Uniqueness Theorem (Reconstructing a Tree)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With unique keys, <strong>Pre-order + In-order</strong> (or{' '}
                      <strong>Post-order + In-order</strong>) uniquely reconstructs any binary tree,
                      because Pre/Post identifies the root and In-order splits left vs. right
                      subtrees. Pre + Post alone is ambiguous on 1-child nodes!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Recursion Trap on Deep Skewed Trees
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Each recursive frame consumes ~32–64 bytes on the thread stack (often capped at
                      8 MiB on Linux). A degenerate chain of <MathFormula tex="n = 500{,}000" /> nodes
                      triggers immediate <code>SIGSEGV</code> stack overflow!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of Depth-First Search (DFS) as tracing a finger smoothly around the outside
                perimeter of the tree on the left, starting at root 4 and keeping the tree on your
                left side. Your finger passes every single node three times: once along its left
                edge (the blue dot), once underneath between its children (the green dot), and once
                along its right edge on the way back up (the purple dot).
              </p>
              <p>
                Recording keys at the blue dots yields Pre-order (parent before children), which is
                ideal for cloning a tree or serializing an Abstract Syntax Tree (AST). Recording at
                the green dots yields In-order (left, parent, right), which magically emits strictly
                sorted ascending keys on any valid Binary Search Tree. Recording at the purple dots
                yields Post-order (children before parent), which is mandatory whenever you must
                finish both subtrees first—such as freeing heap nodes safely or evaluating expression
                trees bottom-up.
              </p>
              <p>
                Because all three orders share the same Euler tour, every one runs in O(n) time and
                O(h) stack space. Watch out for the subtle uniqueness rule in Fragment 1: pairing
                In-order with either Pre-order or Post-order uniquely reconstructs a tree with
                distinct keys, whereas Pre-order plus Post-order alone stays ambiguous on nodes with
                only one child.
              </p>
              <Callout kind="pitfall" title="Drop/Destructor Stack Overflow in Rust & C++">
                On a skewed chain of one million nodes, naive recursive destructors or Drop
                implementations overflow the default 8 MiB Linux thread stack and crash with
                SIGSEGV. Production libraries replace recursion with an explicit heap-allocated
                stack loop or pointer-rotation unwind.
              </Callout>
            </>
          ),
          terms: ['Depth-First Search (DFS)', 'Pre-order / In-order / Post-order'],
        },
        {
          id: 'iterative-dfs-and-bfs-queue',
          title: 'Iterative Explicit-Stack DFS vs. Breadth-First Search (BFS) Level-Order Queue',
          subtitle:
            'Trading recursion for a Last-In, First-Out (LIFO) heap stack or a First-In, First-Out (FIFO) queue in Breadth-First Search (BFS)—and comparing O(h) vs. O(w) space',
          tag: 'Mechanism · Stack vs. Queue',
          fragments: 2,
          takeaway:
            'Iterative DFS uses O(h) heap stack space (small on balanced trees, O(n) on chains), whereas BFS uses a FIFO queue of O(w) space—peaking at ceil(n/2) on the bottom level of a perfect tree.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Iterative Post-order DFS (prev Pointer) & Level-Order BFS"
                filename="tree_traversals.c"
                language="c"
                code={ITERATIVE_DFS_BFS_CODE}
                steps={[
                  {
                    title: 'Descend Left Spine onto Explicit LIFO Stack',
                    lines: [5, 6],
                    tag: 'DFS · Push Left',
                    explanation:
                      'Push every left child onto an explicit heap-allocated Last-In, First-Out (LIFO) stack until curr reaches NULL.',
                  },
                  {
                    title: 'Check Right Subtree With prev Guard',
                    lines: [7, 8, 9],
                    tag: 'DFS · Branch Right',
                    explanation:
                      'Peek at stack top: if it has a right child AND we did not just return from that right child (prev != peek->right), descend right.',
                  },
                  {
                    title: 'Emit Node & Update prev After Both Subtrees',
                    lines: [10, 11, 12],
                    tag: 'DFS · Post-order Visit',
                    explanation:
                      'Otherwise both left and right subtrees are finished: pop peek, visit/free it, and record prev = peek so its parent knows this branch completed.',
                  },
                  {
                    title: 'Snapshot level_len for BFS Depth Batches',
                    lines: [19, 20, 21, 22, 23, 24, 25],
                    tag: 'BFS · FIFO Queue',
                    explanation:
                      'In Breadth-First Search (BFS), reading level_len = queue_size(q) before the inner loop isolates all nodes at depth d before depth d+1 children enqueue.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">DFS Space: O(h) Stack</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      On a 1,000,000-node balanced tree (<MathFormula tex="h \approx 20" />),
                      explicit-stack DFS needs only <strong>20 pointers</strong> (160 bytes) of
                      auxiliary memory! (Morris threaded traversal even reaches{' '}
                      <MathFormula tex="O(1)" /> space by temporarily wiring right NULL links.)
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      BFS Space: O(w) Width Peak
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      On that same 1,000,000-node balanced tree, Breadth-First Search (BFS) holds up
                      to <MathFormula tex="w \approx 500{,}000" /> pointers (~4 MiB) in its FIFO
                      queue at the bottom level—25,000× more auxiliary memory than DFS!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two C functions above side by side to see how iterative traversals
                mirror the shape of the tree in memory. In iterative post-order DFS, the explicit
                LIFO stack plunges straight down the left spine, and the single prev pointer solves
                the trickiest bookkeeping question: when you peek back at a parent, did you just
                finish its left subtree (so you still need to explore right), or did you already
                return from its right subtree (so it is safe to visit or free the parent)?
              </p>
              <p>
                In Breadth-First Search (BFS), swapping the stack for a FIFO queue sweeps across
                entire depth levels one band at a time. Capturing level_len before the inner loop
                freezes the boundary between depth d and depth d + 1 so newly enqueued children wait
                for the next round. Choose BFS whenever you want the shallowest match or level
                grouping; choose DFS when working on wide balanced trees where memory stays tiny.
              </p>
              <p>
                If you ever need O(1) auxiliary space without even a heap stack, Morris threaded
                traversal temporarily rewires each in-order predecessor’s empty right pointer back
                to its ancestor and restores NULL on the second visit. Because it mutates pointers
                mid-read, however, never run Morris traversal concurrently across threads sharing
                the same tree.
              </p>
            </>
          ),
          terms: ['Breadth-First Search (BFS)', 'Iterative Explicit-Stack DFS'],
        },
        {
          id: 'check-trees-traversals',
          title: 'Diagnostic Check: Traversal Memory & Order Guarantees',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'DFS auxiliary space scales with tree height O(h), whereas BFS auxiliary space scales with maximum level width O(w)—which reaches (n + 1)/2 on a perfect binary tree.',
          visual: (
            <CheckQuestion
              scenario="You must traverse a Perfect Binary Tree containing n = 1,048,575 nodes (height h = 19) inside a memory-constrained embedded controller."
              prompt="How does peak auxiliary memory compare between Iterative Explicit-Stack Depth-First Search (DFS) and FIFO Queue Breadth-First Search (BFS)?"
              options={[
                {
                  id: 'a',
                  label: 'Both require O(log n) auxiliary pointers because tree height is 19',
                  detail: 'Only one level of pointers is held at any step in either traversal.',
                },
                {
                  id: 'b',
                  label: 'DFS peaks at ~20 pointers (O(h)), while BFS peaks at 524,288 pointers (O(n))',
                  detail: 'DFS tracks only the root-to-node path; BFS buffers the entire bottom leaf level.',
                },
                {
                  id: 'c',
                  label: 'BFS peaks at ~20 pointers, while DFS buffers all 524,288 leaves on the stack',
                  detail: 'Post-order DFS waits until every leaf is stacked before visiting.',
                },
                {
                  id: 'd',
                  label: 'Both buffer all 1,048,575 nodes simultaneously before returning the first node',
                  detail: 'Complete traversal requires pre-allocating a full-size node buffer.',
                },
              ]}
              correctId="b"
              explanation="In a perfect binary tree of n = 2^20 - 1 = 1,048,575 nodes, height is h = 19, so explicit-stack DFS holds at most h + 1 = 20 pointers along a single root-to-leaf path. By contrast, BFS enqueues all children of depth 18 before processing depth 19, peaking at 2^19 = 524,288 pointers in the FIFO queue—over half the entire tree."
            />
          ),
          notes: (
            <p>
              This contrast is worth keeping in muscle memory before choosing a traversal in memory-tight
              code. On a wide, balanced tree, DFS hugs a single thin root-to-leaf path while BFS
              must hold the massive bottom frontier all at once. Flip the shape to a tall skewed
              chain of one million nodes and the winner completely reverses: BFS holds just a single
              node in its queue (width 1), whereas DFS stacks every single node along the chain.
            </p>
          ),
        },
      ],
    },
  ],
};
