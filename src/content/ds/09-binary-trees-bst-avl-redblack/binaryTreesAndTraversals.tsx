import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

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
      <text x="458" y="81" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        struct Node &#123; int64_t key; Node *left; Node *right; &#125;
      </text>
      <text x="458" y="101" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        24 B payload (+ 8 B optional parent* = 32 B) | 0, 1, or 2 children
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
      <text x="26" y="29" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Euler-Tour Visit Positions (Left=Pre, Bottom=In, Right=Post)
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
      <text x="452" y="81" fontSize="9.2" fill="var(--text-secondary)">
        Visits parent first: clones tree, serializes prefix Abstract Syntax Tree (AST)
      </text>

      <rect x="440" y="102" width="352" height="50" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="452" y="120" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        In-order (L-N-R): [1, 2, 3, 4, 5, 6, 7]
      </text>
      <text x="452" y="139" fontSize="9.2" fill="var(--text-secondary)">
        Yields sorted ascending keys on any valid Binary Search Tree (BST)
      </text>

      <rect x="440" y="160" width="352" height="50" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="452" y="178" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Post-order (L-R-N): [1, 3, 2, 5, 7, 6, 4]
      </text>
      <text x="452" y="197" fontSize="9.2" fill="var(--text-secondary)">
        Children finish before parent: safe free(node), subtree height/eval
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
                Linear structures (arrays and linked lists from Chapter 1) impose a single total order:
                every node has at most one successor. A <strong>rooted binary tree</strong> relaxes
                this to at most <strong>two ordered children</strong> (<code>left</code> and{' '}
                <code>right</code>) while forbidding cycles and multiple parents.
              </p>
              <ul>
                <li>
                  <strong>Depth of node <MathFormula tex="u" />:</strong> length (edge count) of the
                  unique simple path from <code>root</code> to <MathFormula tex="u" />. Thus{' '}
                  <MathFormula tex="\text{depth}(\text{root}) = 0" />.
                </li>
                <li>
                  <strong>Height of node <MathFormula tex="u" />:</strong> length of the longest
                  downward path from <MathFormula tex="u" /> to a descendant leaf. Thus{' '}
                  <MathFormula tex="\text{height}(\text{leaf}) = 0" /> and{' '}
                  <MathFormula tex="\text{height}(\text{NULL}) = -1" />.
                </li>
                <li>
                  <strong>Tree height:</strong> <MathFormula tex="h = \text{height}(\text{root}) = \max_u \text{depth}(u)" />.
                </li>
              </ul>
              <Callout kind="invariant" title="Edge-Count vs. Node-Count Conventions">
                Some texts define height as the number of <em>nodes</em> on the longest path (so
                leaf height = 1, empty = 0). Always verify which convention a codebase uses before
                writing balance-factor checks—off-by-one bugs here silently break rotations.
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
                Distinguishing the three canonical shapes prevents subtle bugs in heaps, expression
                trees, and segment trees:
              </p>
              <ul>
                <li>
                  <strong>Full (Proper / Strict) Binary Tree:</strong> Every node has either{' '}
                  <code>0</code> or <code>2</code> children. An expression{' '}
                  <strong>Abstract Syntax Tree (AST)</strong> for binary operators (<code>+</code>,{' '}
                  <code>*</code>) is always a Full tree, and its leaf count obeys{' '}
                  <MathFormula tex="L = I + 1" />.
                </li>
                <li>
                  <strong>Complete Binary Tree:</strong> Every level <MathFormula tex="0 \dots h-1" />{' '}
                  is completely filled, and level <MathFormula tex="h" /> is filled contiguously from
                  left to right. Because there are zero gaps, a Complete tree maps bijectively onto
                  a contiguous array (<code>left = 2i + 1</code>, <code>right = 2i + 2</code>), forming
                  the Binary Heap layout (Chapter 7).
                </li>
                <li>
                  <strong>Perfect Binary Tree:</strong> Simultaneously Full and Complete with all{' '}
                  <MathFormula tex="2^h" /> leaves at depth <MathFormula tex="h" />, giving exact
                  node count <MathFormula tex="n = 2^{h+1} - 1" />. Note that more than half of all
                  nodes (<MathFormula tex="(n+1)/2" />) sit on the single bottom level!
                </li>
              </ul>
              <Callout kind="invariant" title="Complete Implies Minimal Height, Not Full">
                A Complete tree can have one node with a single left child on level{' '}
                <MathFormula tex="h-1" /> (when <MathFormula tex="n" /> is even), so Complete does{' '}
                <em>not</em> imply Full; and a Full tree can be deeply lopsided (one long zig-zag
                spine with single leaves), so Full does <em>not</em> imply logarithmic height.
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
                Every recursive <strong>Depth-First Search (DFS)</strong> visits each node{' '}
                <MathFormula tex="u" /> three times during an Euler tour around the tree perimeter:
              </p>
              <ol>
                <li>
                  <strong>Pre-order (Node → Left → Right):</strong> Processes <MathFormula tex="u" />{' '}
                  on arrival. Used for top-down tree duplication, prefix notation of an Abstract
                  Syntax Tree (AST), and structural serialization (paired with sentinel{' '}
                  <code>#</code> markers for NULLs, Pre-order alone reconstructs the tree).
                </li>
                <li>
                  <strong>In-order (Left → Node → Right):</strong> Processes <MathFormula tex="u" />{' '}
                  after its entire left subtree finishes. On any valid Binary Search Tree (BST),
                  In-order emits keys in <strong>strictly sorted ascending order</strong> in{' '}
                  <MathFormula tex="\Theta(n)" /> time.
                </li>
                <li>
                  <strong>Post-order (Left → Right → Node):</strong> Processes <MathFormula tex="u" />{' '}
                  only after both subtrees complete. Mandatory whenever parent computation depends
                  on children: bottom-up <code>free(u)</code> destructors (otherwise freeing{' '}
                  <code>u</code> leaks or causes use-after-free on <code>u-&gt;left</code>), subtree
                  size/height aggregation, and Reverse Polish Notation (RPN) AST evaluation.
                </li>
              </ol>
              <Callout kind="pitfall" title="Drop/Destructor Stack Overflow in Rust & C++">
                In C++ or Rust, naive recursive <code>Drop</code> on a singly-linked spine of{' '}
                <MathFormula tex="10^6" /> tree nodes overflows the default 8 MiB call stack.
                Production compilers and tree libraries write an explicit heap-stack loop or
                day-stout-warren / pointer-rotation unwind in their destructor.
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
                Staff engineers pick between <strong>Depth-First Search (DFS)</strong> and{' '}
                <strong>Breadth-First Search (BFS)</strong> by examining tree shape and early-exit
                criteria:
              </p>
              <ul>
                <li>
                  <strong>Use BFS</strong> when you need the <em>shallowest</em> node satisfying a
                  condition (minimum depth to a leaf, unweighted shortest path in a tree/graph) or
                  level-by-level grouping (right-side view, zigzag level dump).
                </li>
                <li>
                  <strong>Use DFS</strong> when exploring deep paths with low memory overhead on
                  wide balanced trees (<MathFormula tex="O(\log n)" /> vs.{' '}
                  <MathFormula tex="O(n)" />), evaluating bottom-up subtree aggregates, or freeing
                  nodes.
                </li>
                <li>
                  <strong>Morris Traversal (<MathFormula tex="O(1)" /> auxiliary space):</strong>{' '}
                  Temporarily links each node’s in-order predecessor’s empty <code>right</code>{' '}
                  pointer back to the node, then restores <code>NULL</code> on the second visit—zero
                  stack needed, though mutating pointers temporarily makes it unsafe under
                  concurrent readers!
                </li>
              </ul>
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
              Opposite extremes flip the winner: on a skewed chain of <MathFormula tex="10^6" />{' '}
              nodes, BFS holds only <strong>1</strong> node in its queue at a time (width{' '}
              <MathFormula tex="w = 1" />), while DFS holds all <MathFormula tex="10^6" /> nodes on
              its stack!
            </p>
          ),
        },
      ],
    },
  ],
};
