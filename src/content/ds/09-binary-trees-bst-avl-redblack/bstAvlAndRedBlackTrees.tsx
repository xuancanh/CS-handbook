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
import { BstAvlRedBlackRotationLab } from './labs/BstAvlRedBlackRotationLab';

function BstInvariantPitfallSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a valid Binary Search Tree obeying global subtree bounds versus an invalid tree that passes naive local parent-child checks"
    >
      {/* Left: Valid BST with global [min, max] intervals */}
      <rect x="12" y="8" width="390" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="26" y="29" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        A. Valid BST: Global Interval Invariant Holds
      </text>
      <text x="26" y="45" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        In-order [2, 8, 10, 14, 20] is strictly sorted
      </text>

      <line x1="175" y1="74" x2="105" y2="122" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="175" y1="74" x2="245" y2="122" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="105" y1="122" x2="65" y2="172" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="245" y1="122" x2="205" y2="172" stroke="var(--ok)" strokeWidth="2.1" />

      {[
        { x: 175, y: 74, k: '10', rng: '(-inf,+inf)' },
        { x: 105, y: 122, k: '8', rng: '(-inf,10)' },
        { x: 245, y: 122, k: '20', rng: '(10,+inf)' },
        { x: 65, y: 172, k: '2', rng: '(-inf,8)' },
        { x: 205, y: 172, k: '14', rng: '(10,20)' },
      ].map((n) => (
        <g key={`v-${n.k}`}>
          <circle cx={n.x} cy={n.y} r="15" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.k}
          </text>
          <text x={n.x + 20} y={n.y + 3} fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
            {n.rng}
          </text>
        </g>
      ))}

      {/* Right: Classic Invalid BST Bug */}
      <rect x="418" y="8" width="390" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="432" y="29" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        B. Broken BST: Passes Local Check, Fails Global!
      </text>
      <text x="432" y="45" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Local check 5 &lt; 20 passes, but 5 &lt; 10 violates right subtree!
      </text>

      <line x1="585" y1="74" x2="515" y2="122" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="585" y1="74" x2="655" y2="122" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="655" y1="122" x2="615" y2="172" stroke="var(--danger)" strokeWidth="2.3" />

      {[
        { x: 585, y: 74, k: '10', bad: false, note: 'root' },
        { x: 515, y: 122, k: '8', bad: false, note: '8 < 10' },
        { x: 655, y: 122, k: '20', bad: false, note: '20 > 10' },
        { x: 615, y: 172, k: '5', bad: true, note: '5 !> 10!' },
      ].map((n) => (
        <g key={`inv-${n.k}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r="15"
            fill={n.bad ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={n.bad ? 'var(--danger)' : 'var(--border-strong)'}
            strokeWidth="1.9"
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.bad ? 'var(--danger)' : 'var(--text)'}
          >
            {n.k}
          </text>
          <text
            x={n.x + 20}
            y={n.y + 3}
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.bad ? 'var(--danger)' : 'var(--text-muted)'}
          >
            {n.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

function AvlFourRotationsSvg() {
  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four AVL tree rotation cases: LL single right, RR single left, LR left-then-right double rotation, and RL right-then-left double rotation"
    >
      <defs>
        <marker id="ds9-avl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Panel 1: LL -> Right Rotation */}
      <rect x="12" y="6" width="390" height="114" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="24" y="24" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Left-Left (LL): Single rotateRight(z)
      </text>
      {/* Before LL */}
      <line x1="108" y1="42" x2="78" y2="68" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="78" y1="68" x2="48" y2="96" stroke="var(--border-strong)" strokeWidth="1.6" />
      {[
        { x: 108, y: 42, k: 'z' },
        { x: 78, y: 68, k: 'y' },
        { x: 48, y: 96, k: 'x' },
      ].map((n) => (
        <g key={`ll1-${n.k}`}>
          <circle cx={n.x} cy={n.y} r="11" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.k}
          </text>
        </g>
      ))}
      <line x1="142" y1="70" x2="188" y2="70" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ds9-avl-arr)" />
      <text x="165" y="62" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        R(z)
      </text>
      {/* After LL */}
      <line x1="274" y1="48" x2="232" y2="88" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="274" y1="48" x2="316" y2="88" stroke="var(--ok)" strokeWidth="1.8" />
      {[
        { x: 274, y: 48, k: 'y' },
        { x: 232, y: 88, k: 'x' },
        { x: 316, y: 88, k: 'z' },
      ].map((n) => (
        <g key={`ll2-${n.k}`}>
          <circle cx={n.x} cy={n.y} r="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.k}
          </text>
        </g>
      ))}
      <text x="348" y="88" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        y.R -&gt; z.L
      </text>

      {/* Panel 2: RR -> Left Rotation */}
      <rect x="418" y="6" width="390" height="114" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="430" y="24" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        2. Right-Right (RR): Single rotateLeft(z)
      </text>
      <line x1="454" y1="42" x2="484" y2="68" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="484" y1="68" x2="514" y2="96" stroke="var(--border-strong)" strokeWidth="1.6" />
      {[
        { x: 454, y: 42, k: 'z' },
        { x: 484, y: 68, k: 'y' },
        { x: 514, y: 96, k: 'x' },
      ].map((n) => (
        <g key={`rr1-${n.k}`}>
          <circle cx={n.x} cy={n.y} r="11" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.k}
          </text>
        </g>
      ))}
      <line x1="548" y1="70" x2="594" y2="70" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ds9-avl-arr)" />
      <text x="571" y="62" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        L(z)
      </text>
      <line x1="680" y1="48" x2="638" y2="88" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="680" y1="48" x2="722" y2="88" stroke="var(--ok)" strokeWidth="1.8" />
      {[
        { x: 680, y: 48, k: 'y' },
        { x: 638, y: 88, k: 'z' },
        { x: 722, y: 88, k: 'x' },
      ].map((n) => (
        <g key={`rr2-${n.k}`}>
          <circle cx={n.x} cy={n.y} r="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.k}
          </text>
        </g>
      ))}
      <text x="752" y="88" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        y.L -&gt; z.R
      </text>

      {/* Panel 3: LR -> Left(y) then Right(z) */}
      <rect x="12" y="128" width="390" height="114" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="24" y="146" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        3. Left-Right (LR): L(y) then R(z) [x rises]
      </text>
      <line x1="108" y1="164" x2="66" y2="190" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="66" y1="190" x2="96" y2="218" stroke="var(--border-strong)" strokeWidth="1.6" />
      {[
        { x: 108, y: 164, k: 'z' },
        { x: 66, y: 190, k: 'y' },
        { x: 96, y: 218, k: 'x' },
      ].map((n) => (
        <g key={`lr1-${n.k}`}>
          <circle cx={n.x} cy={n.y} r="11" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.k}
          </text>
        </g>
      ))}
      <line x1="142" y1="192" x2="188" y2="192" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ds9-avl-arr)" />
      <text x="165" y="184" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        L(y)+R(z)
      </text>
      <line x1="274" y1="170" x2="232" y2="210" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="274" y1="170" x2="316" y2="210" stroke="var(--ok)" strokeWidth="1.8" />
      {[
        { x: 274, y: 170, k: 'x' },
        { x: 232, y: 210, k: 'y' },
        { x: 316, y: 210, k: 'z' },
      ].map((n) => (
        <g key={`lr2-${n.k}`}>
          <circle cx={n.x} cy={n.y} r="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.k}
          </text>
        </g>
      ))}
      <text x="348" y="210" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        y &lt; x &lt; z
      </text>

      {/* Panel 4: RL -> Right(y) then Left(z) */}
      <rect x="418" y="128" width="390" height="114" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="430" y="146" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        4. Right-Left (RL): R(y) then L(z) [x rises]
      </text>
      <line x1="454" y1="164" x2="496" y2="190" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="496" y1="190" x2="466" y2="218" stroke="var(--border-strong)" strokeWidth="1.6" />
      {[
        { x: 454, y: 164, k: 'z' },
        { x: 496, y: 190, k: 'y' },
        { x: 466, y: 218, k: 'x' },
      ].map((n) => (
        <g key={`rl1-${n.k}`}>
          <circle cx={n.x} cy={n.y} r="11" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.k}
          </text>
        </g>
      ))}
      <line x1="548" y1="192" x2="594" y2="192" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ds9-avl-arr)" />
      <text x="571" y="184" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        R(y)+L(z)
      </text>
      <line x1="680" y1="170" x2="638" y2="210" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="680" y1="170" x2="722" y2="210" stroke="var(--ok)" strokeWidth="1.8" />
      {[
        { x: 680, y: 170, k: 'x' },
        { x: 638, y: 210, k: 'z' },
        { x: 722, y: 210, k: 'y' },
      ].map((n) => (
        <g key={`rl2-${n.k}`}>
          <circle cx={n.x} cy={n.y} r="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.k}
          </text>
        </g>
      ))}
      <text x="752" y="210" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        z &lt; x &lt; y
      </text>
    </svg>
  );
}

function RbtInvariantsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Valid Red-Black Tree showing Black-Height bh = 2 on every root-to-NIL path alongside the 5 Red-Black Tree invariants"
    >
      {/* Left Panel: Sample Valid RBT */}
      <rect x="12" y="8" width="388" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="26" y="29" fontSize="11.2" fontWeight="700" fill="var(--text)">
        A. Valid RBT (Every Root-to-NIL Path Has bh = 2)
      </text>
      <text x="26" y="45" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Counting Black nodes strictly below root (or down to NIL)
      </text>

      {/* Edges */}
      <line x1="205" y1="74" x2="115" y2="120" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="205" y1="74" x2="295" y2="120" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="115" y1="120" x2="72" y2="168" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="115" y1="120" x2="158" y2="168" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="295" y1="120" x2="252" y2="168" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="295" y1="120" x2="338" y2="168" stroke="var(--border-strong)" strokeWidth="1.6" />

      {/* Root 20 (B) */}
      <circle cx="205" cy="74" r="15" fill="var(--bg-muted)" stroke="var(--text)" strokeWidth="2" />
      <text x="205" y="78" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">20</text>
      <text x="228" y="77" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">bh=2</text>

      {/* 10 (R) */}
      <circle cx="115" cy="120" r="15" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="115" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">10</text>

      {/* 30 (B) */}
      <circle cx="295" cy="120" r="15" fill="var(--bg-muted)" stroke="var(--text)" strokeWidth="2" />
      <text x="295" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">30</text>

      {/* Children at depth 2: 5(B), 15(B), 25(R), NIL(B) */}
      <circle cx="72" cy="168" r="14" fill="var(--bg-muted)" stroke="var(--text)" strokeWidth="1.8" />
      <text x="72" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">5</text>

      <circle cx="158" cy="168" r="14" fill="var(--bg-muted)" stroke="var(--text)" strokeWidth="1.8" />
      <text x="158" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">15</text>

      <circle cx="252" cy="168" r="14" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="252" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">25</text>

      <rect x="320" y="156" width="36" height="24" rx="4" fill="var(--bg-muted)" stroke="var(--text)" strokeWidth="1.6" />
      <text x="338" y="172" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">NIL</text>

      <text x="205" y="201" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        All simple paths to NIL leaves cross exactly 2 Black nodes below root
      </text>

      {/* Right Panel: The 5 Formal Invariants */}
      <rect x="414" y="8" width="394" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="428" y="29" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        B. The 5 Red-Black Tree Invariants (Cormen et al.)
      </text>

      {[
        { n: '1', t: 'Node Color: Every node is strictly Red or Black.', c: 'var(--text-secondary)' },
        { n: '2', t: 'Root Rule: The root node is always Black.', c: 'var(--text-secondary)' },
        { n: '3', t: 'Leaf Sentinel: Every NIL leaf pointer is Black.', c: 'var(--text-secondary)' },
        { n: '4', t: 'No Red-Red: A Red node has only Black children.', c: 'var(--danger)' },
        { n: '5', t: 'Equal Black-Height (bh): All paths to NIL match.', c: 'var(--ok)' },
      ].map((item, idx) => (
        <g key={item.n}>
          <rect
            x="428"
            y={42 + idx * 32}
            width="366"
            height="26"
            rx="5"
            fill="var(--bg-subtle)"
            stroke="var(--border)"
          />
          <text
            x="438"
            y={59 + idx * 32}
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={item.c}
          >
            {item.n}. {item.t}
          </text>
        </g>
      ))}
    </svg>
  );
}

const AVL_ROTATE_CODE = `typedef struct AvlNode {
    int64_t key;
    int height;                  // height(leaf) = 0, height(NULL) = -1
    struct AvlNode *left, *right;
} AvlNode;

static inline int h(AvlNode *n) { return n ? n->height : -1; }
static inline void update_h(AvlNode *n) {
    int hl = h(n->left), hr = h(n->right);
    n->height = 1 + (hl > hr ? hl : hr);
}

AvlNode *rotate_right(AvlNode *z) {
    AvlNode *y = z->left;
    AvlNode *T3 = y->right;      // subtree between y and z
    y->right = z;                // elevate y, drop z to right
    z->left = T3;                // preserve order: y < T3 < z
    update_h(z);                 // MUST update child z BEFORE parent y!
    update_h(y);
    return y;
}

AvlNode *avl_rebalance(AvlNode *z) {
    update_h(z);
    int bf = h(z->left) - h(z->right);
    if (bf > 1) {
        if (h(z->left->left) < h(z->left->right))
            z->left = rotate_left(z->left);   // LR -> convert to LL
        return rotate_right(z);               // LL single right
    }
    if (bf < -1) {
        if (h(z->right->right) < h(z->right->left))
            z->right = rotate_right(z->right); // RL -> convert to RR
        return rotate_left(z);                 // RR single left
    }
    return z;
}`;

export const bstAvlAndRedBlackTreesTopic: Topic = {
  id: 'bst-avl-and-redblack-trees',
  number: '5.2',
  title: 'Binary Search Trees, AVL Rotations & Red-Black Trees',
  summary:
    'Global BST invariants, Hibbard deletion and O(n) sorted skew collapse, AVL balance factors and LL/RR/LR/RL rotations, Red-Black 5 invariants and O(1)-rotation repair, Linux kernel rb_node internals, and the interactive POE simulator.',
  status: 'ready',
  sections: [
    {
      id: 'bst-operations-hibbard-skew',
      number: '5.2.1',
      title: 'Binary Search Trees (BST), Hibbard Deletion & Sorted Skew Collapse',
      summary:
        'Global BST interval ordering, Hibbard in-order successor deletion, and worst-case O(n) sorted-input chain collapse.',
      depth: 'mechanism',
      prerequisites: ['Topic 5.1 (Rooted binary trees, In-order DFS)'],
      terms: [
        'Binary Search Tree (BST)',
        'Hibbard Deletion',
        'In-order Successor',
        'Sorted-Input Skew',
      ],
      slides: [
        {
          id: 'bst-global-invariant-and-ops',
          title: 'Binary Search Tree (BST): Global Interval Invariant & Operations',
          subtitle:
            'Why local child comparisons are insufficient, and how search, insert, min/max, and successor follow sorted order',
          tag: 'Mechanism · BST Invariant',
          fragments: 2,
          takeaway:
            'A Binary Search Tree requires every key in u.left to be strictly smaller than u.key and every key in u.right to be strictly larger—enabling O(h) lookup, insert, and ordered successor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BstInvariantPitfallSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Search, Insert &amp; Extremes in O(h)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <code>search(k)</code> compares <code>k</code> against <code>u-&gt;key</code>{' '}
                      and discards one entire subtree per hop. <code>min(u)</code> walks left until{' '}
                      <code>NULL</code>; <code>successor(u)</code> is <code>min(u-&gt;right)</code>{' '}
                      if <code>u-&gt;right</code> exists, else the lowest ancestor where{' '}
                      <code>u</code> sits in its left subtree.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Classic Validation Bug: Local Check Only
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Checking only <code>u-&gt;left-&gt;key &lt; u-&gt;key &lt; u-&gt;right-&gt;key</code>{' '}
                      accepts invalid trees (like <code>5</code> in <code>10</code>’s right
                      subtree!). Correct recursive validation passes explicit interval bounds{' '}
                      <code>(low, high)</code> down every edge.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Binary Search Tree (BST)</strong> turns a rooted binary tree into a
                dynamic ordered dictionary supporting <code>search</code>, <code>insert</code>,{' '}
                <code>delete</code>, <code>min</code>, <code>max</code>, and range queries{' '}
                <code>[a, b]</code> in <MathFormula tex="O(h)" /> time.
              </p>
              <p>
                Every node <MathFormula tex="u" /> enforces a <strong>global</strong> partition over
                its entire subtrees:
              </p>
              <MathFormula
                tex="\forall x \in \text{subtree}(u.\text{left}),\; \forall y \in \text{subtree}(u.\text{right}): x.\text{key} < u.\text{key} < y.\text{key}"
                display
              />
              <Callout kind="invariant" title="Two Equivalent Ways to Validate a BST in O(n)">
                (1) Pass narrowing range bounds <code>validate(u, min_k, max_k)</code> top-down,
                or (2) execute an In-order Depth-First Search (DFS) and assert every emitted key is
                strictly greater than the previously visited key (<code>prev &lt; u-&gt;key</code>).
              </Callout>
            </>
          ),
          terms: ['Binary Search Tree (BST)', 'In-order Successor'],
        },
        {
          id: 'bst-hibbard-deletion-and-skew',
          title: 'Hibbard Deletion & Sorted-Input O(n) Skew Degeneracy',
          subtitle:
            'Tracing the 3 deletion cases, asymmetric O(sqrt(n)) height drift, and why plain BSTs collapse to linked lists on ordered inserts',
          tag: 'Mechanism · Failure Modes',
          fragments: 1,
          takeaway:
            'Hibbard deletion handles 2-child nodes by swapping with the in-order successor (min of right subtree), while sorted inserts collapse an unbalanced BST from O(log n) to O(n) height.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Hibbard Deletion Trace: delete(20) on BST [10, 20, 5, 15, 25, 22, 30]"
                columns={['Node / Link', 'State', 'Action']}
                steps={[
                  {
                    label: 'Case 0 & 1 (Leaf / 1-Child)',
                    status: 'normal',
                    summary:
                      'Deleting leaf 5 simply frees it and sets parent->left = NULL; deleting a 1-child node splices parent directly to its single child.',
                    state: {
                      'Target u': '20 (has BOTH children: 15 and 25)',
                      'u->left': '15 (and 10 -> 5)',
                      'u->right': '25 (with left=22, right=30)',
                      'Next step': 'Cannot splice directly -> find successor!',
                    },
                  },
                  {
                    label: 'Case 2a (Locate Successor)',
                    status: 'normal',
                    summary:
                      'Walk to u->right (25), then walk left as far as possible: successor s = 22 (guaranteed to have NO left child!).',
                    state: {
                      'Target u': '20',
                      'Candidate s': '22 = min(20->right)',
                      's->left': 'NULL (always true for min!)',
                      's->right': 'NULL (or right subtree if present)',
                    },
                  },
                  {
                    label: 'Case 2b (Replace & Splice)',
                    status: 'ok',
                    summary:
                      'Overwrite u->key = 22 (or re-link node 22 into 20’s slot if iterator stability matters), then Case-1 splice s->right into s’s old parent.',
                    state: {
                      'Target slot': '22 (preserves 15 < 22 < 25)',
                      '25->left': 'NULL (22 unlinked and freed)',
                      'BST invariant': 'Valid sorted in-order [5,10,15,22,25,30]',
                      'Cost': 'O(h) single downward pass',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <MetricChart
                  title="Search Pointer Hops at n = 1,000,000 Keys (Log vs. Linear Collapse)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Balanced BST (AVL / RBT)',
                      sublabel: 'Worst-case h <= 1.44..2.0 log2(n)',
                      value: 20,
                      displayValue: '~20–39 hops',
                      tone: 'ok',
                    },
                    {
                      label: 'Random BST + Asymmetric Hibbard Delete',
                      sublabel: 'Culberson-Munro drift after n^2 ops',
                      value: 1000,
                      displayValue: '~O(sqrt(n)) ~ 1,000 hops',
                      tone: 'warn',
                    },
                    {
                      label: 'Sorted-Input Skewed BST (1, 2, ..., n)',
                      sublabel: 'Timestamp / auto-increment ID inserts',
                      value: 1000000,
                      displayValue: '1,000,000 hops (O(n)!)',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Even random insertions only average 1.39 log2 n initially, but repeated asymmetric successor-only Hibbard deletions drift average path length toward Theta(sqrt(n))."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Hibbard’s 1962 deletion algorithm</strong> works in three clean cases:
              </p>
              <ul>
                <li>
                  <strong>0 children (leaf):</strong> Unlink from parent and free.
                </li>
                <li>
                  <strong>1 child:</strong> Splice parent pointer directly to the lone child.
                </li>
                <li>
                  <strong>2 children:</strong> Replace <code>u</code> with its{' '}
                  <strong>in-order successor</strong> <code>s = min(u-&gt;right)</code> (or
                  predecessor <code>max(u-&gt;left)</code>). Because <code>s</code> is the minimum
                  of a subtree, <code>s-&gt;left</code> is guaranteed <code>NULL</code>, reducing
                  removal of <code>s</code> to Case 0 or Case 1!
                </li>
              </ul>
              <Callout kind="pitfall" title="Two Production Disasters of Unbalanced BSTs">
                (1) <strong>Sorted-Input Collapse:</strong> Inserting monotonic keys (UUIDv7,
                timestamps, auto-increment IDs) turns an unbalanced BST into a linked list of
                height <MathFormula tex="n - 1" />. (2){' '}
                <strong>Culberson–Munro Hibbard Drift:</strong> Always picking the right successor
                without alternating predecessor/successor makes trees progressively left-skewed
                under heavy churn, degrading average lookup from <MathFormula tex="\Theta(\log n)" />{' '}
                toward <MathFormula tex="\Theta(\sqrt{n})" />!
              </Callout>
            </>
          ),
          terms: ['Hibbard Deletion', 'Sorted-Input Skew'],
          references: [
            {
              label: 'Analysis of the standard deletion algorithms in exact fit domain binary search trees',
              authors: 'Joseph C. Culberson & J. Ian Munro',
              venue: 'Algorithmica',
              year: 1990,
              note: 'Proves asymmetric Hibbard deletion degrades expected path length toward Theta(sqrt(n)); builds on Culberson’s 1986 Waterloo PhD thesis, "The Effect of Asymmetric Deletions on Binary Search Trees".',
            },
          ],
        },
        {
          id: 'check-bst-invariant-hibbard',
          title: 'Diagnostic Check: BST Invariants & Hibbard Deletion',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Two-child Hibbard deletion swaps with the in-order successor (minimum of the right subtree, which never has a left child) or predecessor, and valid BSTs must hold global subtree bounds.',
          visual: (
            <CheckQuestion
              scenario="A Binary Search Tree has root 40, left child 20 (with children 10, 30), and right child 60 (with children 50, 70, and 50 has right child 55). You call delete(40) using Hibbard successor replacement."
              prompt="Which key replaces root 40, and what happens to key 55?"
              options={[
                {
                  id: 'a',
                  label: 'Key 30 replaces 40, and 55 becomes the left child of 60',
                  detail: 'Predecessor moves up while right subtree shifts left.',
                },
                {
                  id: 'b',
                  label: 'Key 60 replaces 40 directly, and 50 is attached under 20->right',
                  detail: 'Right child promotes to root and merges left subtrees.',
                },
                {
                  id: 'c',
                  label: 'Key 50 replaces 40, and 55 splices into 60->left (replacing 50’s old slot)',
                  detail: '50 = min(40->right) has no left child, so its right child 55 takes its place.',
                },
                {
                  id: 'd',
                  label: 'Key 55 replaces 40 because it is the deepest leaf in the right subtree',
                  detail: 'Leaf promotion avoids splicing any intermediate child pointers.',
                },
              ]}
              correctId="c"
              explanation="The in-order successor of 40 is min(40->right): start at 60, walk left to 50 (50->left is NULL, so 50 is the minimum). Replacing 40 with 50 preserves 30 < 50 < 55 < 60, and because 50 has no left child, its single right child 55 splices cleanly into 60->left."
            />
          ),
          notes: (
            <p>
              Note also why in C++ <code>std::set</code> / <code>std::map</code>, implementations
              re-link node pointers rather than overwriting <code>u-&gt;key = s-&gt;key</code>:{' '}
              that way, external pointers and iterators to <code>50</code> remain valid across{' '}
              <code>erase(40)</code>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'avl-trees-and-rotations',
      number: '5.2.2',
      title: 'AVL Trees: Balance Factors, Fibonacci Bound & LL/RR/LR/RL Rotations',
      summary:
        'AVL balance factors, tight Fibonacci worst-case height bound, and LL/RR/LR/RL single and double tree rotations.',
      depth: 'mechanism',
      prerequisites: ['Section 5.2.1 (BST ordering invariant & pointer manipulation)'],
      terms: [
        'Adelson-Velsky and Landis (AVL) Tree',
        'Balance Factor (BF)',
        'Tree Rotation (LL/RR/LR/RL)',
      ],
      slides: [
        {
          id: 'avl-balance-factor-fibonacci',
          title: 'Adelson-Velsky and Landis (AVL) Trees: Balance Factor & Tight Height',
          subtitle:
            'Bounding subtree height skew at every node via Balance Factor (BF) in {-1, 0, +1} to prove h < 1.44 log2(n + 2)',
          tag: 'Theory · AVL Bound',
          fragments: 1,
          takeaway:
            'Enforcing |BF(u)| = |h(u.left) - h(u.right)| <= 1 forces minimum node counts to follow shifted Fibonacci numbers F_{h+3} - 1, capping height strictly below 1.4404 log2(n + 2).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    AVL Balance Factor (BF) Invariant
                  </div>
                  <MathFormula
                    tex="\text{BF}(u) = h(u.\text{left}) - h(u.\text{right}) \in \{-1,\, 0,\, +1\}"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Left-heavy:</strong> <code>BF = +1</code> (or <code>+2</code> when
                    violated). <strong>Right-heavy:</strong> <code>BF = -1</code> (or <code>-2</code>{' '}
                    when violated). Storing a cached 2-bit balance factor or 4-byte <code>height</code>{' '}
                    lets each node evaluate <code>BF(u)</code> in <MathFormula tex="O(1)" />!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Worst-Case AVL Tree (Minimum Nodes N(h))
                  </div>
                  <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    To build the sparsest legal AVL tree of height <MathFormula tex="h" />, give
                    the root one child of height <MathFormula tex="h - 1" /> and the other child of
                    height <MathFormula tex="h - 2" /> (both minimally packed):
                  </p>
                  <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ok)' }}>
                    N(0) = 1, N(1) = 2, N(2) = 4, N(3) = 7, N(4) = 12, ...
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Derivation
                  title="Proof of AVL Logarithmic Height Bound via Fibonacci Growth"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Minimal AVL Node Recurrence',
                      tex: 'N(h) = 1 + N(h - 1) + N(h - 2), \\quad N(-1) = 0,\\; N(0) = 1',
                      note: 'Adding 1 to both sides reveals N(h) + 1 = (N(h-1) + 1) + (N(h-2) + 1), matching Fibonacci F_{h+3}.',
                    },
                    {
                      label: 'Golden-Ratio Exponential Lower Bound',
                      tex: 'n \\ge N(h) = F_{h+3} - 1 > \\frac{\\varphi^{h+3}}{\\sqrt{5}} - 1 \\quad (\\varphi = \\tfrac{1+\\sqrt{5}}{2} \\approx 1.618)',
                      note: 'Even the most lopsided legal AVL tree grows exponentially with height at base phi = 1.618.',
                    },
                    {
                      label: 'Exact Worst-Case Height Bound',
                      tex: 'h < \\log_\\varphi(n + 2) - 1 \\approx 1.4404\\,\\log_2(n + 2) - 0.328',
                      note: 'At n = 1,000,000, AVL height is at most ~28 (vs. 20 optimal, or ~39 in a worst-case Red-Black tree).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Invented in 1962 by Georgy Adelson-Velsky and Evgenii Landis, the{' '}
                <strong>AVL tree</strong> was the world’s first self-balancing Binary Search Tree.
              </p>
              <p>
                By bounding the <strong>Balance Factor (BF)</strong> of every node to{' '}
                <MathFormula tex="\{-1, 0, +1\}" />, AVL trees maintain a height strictly tighter
                than Red-Black trees (<MathFormula tex="1.44 \log_2 n" /> vs.{' '}
                <MathFormula tex="2 \log_2 n" />), making AVL faster for{' '}
                <strong>read-dominated</strong> in-memory indexes where fewer pointer hops cut
                cache misses.
              </p>
              <Callout kind="invariant" title="Local Check, Global Balance">
                Notice the magic: unlike global BST key range checks, an AVL tree’s height balance
                is maintained purely by checking <code>|BF(u)| &lt;= 1</code> along the single
                root-to-node insertion/deletion ancestor path!
              </Callout>
            </>
          ),
          terms: ['Adelson-Velsky and Landis (AVL) Tree', 'Balance Factor (BF)'],
          references: [
            {
              label: 'An Algorithm for the Organization of Information',
              authors: 'G. M. Adelson-Velsky and E. M. Landis',
              venue: 'Soviet Mathematics Doklady, 3, pp. 1259–1263',
              year: 1962,
              note: 'Original paper introducing AVL trees, balance factors, and O(log n) rotations.',
            },
          ],
        },
        {
          id: 'avl-four-rotation-cases',
          title: 'AVL Rebalancing: Left-Left (LL), Right-Right (RR), Left-Right (LR) & Right-Left (RL)',
          subtitle:
            'Pointer-preserving single and double rotations, height update ordering, and insert O(1) vs. delete O(log n) rotations',
          tag: 'Mechanism · Rotations',
          fragments: 2,
          takeaway:
            'All four AVL imbalance shapes reduce to one or two O(1) pointer rotations that preserve the exact in-order sequence T1 < x < T2 < y < T3 < z < T4; insert needs at most 1 single/double rotation while delete may trigger O(log n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AvlFourRotationsSvg />
              <CodeWalkthrough
                title="C AVL Right Rotation & 4-Case Rebalancer"
                filename="avl_rebalance.c"
                language="c"
                code={AVL_ROTATE_CODE}
                steps={[
                  {
                    title: 'Swap Pointers Preserving Middle Subtree T3',
                    lines: [13, 14, 15, 16, 17],
                    tag: 'O(1) Pointer Swap',
                    explanation:
                      'y rises to replace z; z drops to y->right; y’s former right subtree T3 satisfies y < T3 < z, so T3 reattaches cleanly at z->left.',
                  },
                  {
                    title: 'Bottom-Up Height Recompute Order',
                    lines: [18, 19, 20],
                    tag: 'Critical Ordering',
                    explanation:
                      'Because z is now a child of y, update_h(z) MUST execute before update_h(y)—reversing them leaves y->height stale!',
                  },
                  {
                    title: 'Left-Heavy Dispatch (LL vs. LR)',
                    lines: [25, 26, 27, 28, 29, 30],
                    tag: 'BF > +1',
                    explanation:
                      'When BF(z) = +2, inspect z->left: if inner child is taller (LR zig-zag), rotateLeft(z->left) straightens it to LL before rotateRight(z).',
                  },
                  {
                    title: 'Right-Heavy Dispatch (RR vs. RL)',
                    lines: [31, 32, 33, 34, 35],
                    tag: 'BF < -1',
                    explanation:
                      'Symmetric mirror: when BF(z) = -2, RL zig-zag runs rotateRight(z->right) first, then rotateLeft(z).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Insert: At Most 1 Single/Double Rotation</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Inserting 1 node increases a subtree height by at most 1. Once the lowest
                      unbalanced ancestor <code>z</code> is rotated, its subtree height returns to
                      its pre-insert height—so every ancestor above <code>z</code> stays balanced!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Delete: Up to O(log n) Cascading Rotations
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Rotating at <code>z</code> during deletion can shrink <code>z</code>’s subtree
                      height by 1, triggering imbalances up the ancestor chain all the way to the
                      root—requiring up to <MathFormula tex="\Theta(\log n)" /> rotations on delete.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every BST rotation is an <MathFormula tex="O(1)" /> local pointer reassignment that
                changes subtree depths while leaving the <strong>In-order traversal</strong>{' '}
                completely untouched:
              </p>
              <ul>
                <li>
                  <strong>LL / RR (Single Rotation):</strong> Outer grandchild is deepest; 2 pointer
                  writes fix imbalance.
                </li>
                <li>
                  <strong>LR / RL (Double Rotation):</strong> Inner grandchild <code>x</code> is
                  deepest; first rotate child to align <code>x</code> into the outer lane, then
                  rotate grandparent so <code>x</code> rises to the local root.
                </li>
              </ul>
              <Callout kind="pitfall" title="Stale Height After Rotation">
                In <code>rotate_right(z)</code>, forgetting to recompute <code>z-&gt;height</code>{' '}
                <em>before</em> <code>y-&gt;height</code> leaves parent <code>y</code> holding a
                height computed from the old <code>z</code>—corrupting every upstream balance factor.
              </Callout>
            </>
          ),
          terms: ['Tree Rotation (LL/RR/LR/RL)'],
        },
      ],
    },
    {
      id: 'red-black-invariants-and-repair',
      number: '5.2.3',
      title: 'Red-Black Trees (RBT): 5 Invariants, 2 log2(n + 1) Proof & Repair Cases',
      summary:
        'Five Red-Black invariants, Black-Height h <= 2 log2(n + 1) proof, Red-Uncle recoloring vs. Black-Uncle rotations, and LLRB equivalence.',
      depth: 'internals',
      prerequisites: ['Section 5.2.2 (Tree rotations)'],
      terms: [
        'Red-Black Tree (RBT)',
        'Black-Height (bh)',
        'Red-Uncle Recolor vs. Black-Uncle Rotation',
        'Left-Leaning Red-Black Tree (LLRB)',
      ],
      slides: [
        {
          id: 'rbt-five-invariants-height-proof',
          title: 'Red-Black Tree (RBT): 5 Invariants & 2 log2(n + 1) Height Proof',
          subtitle:
            'Relaxing strict AVL balance with 1-bit Red/Black coloring and Black-Height (bh) to guarantee O(1) rotations on insert and delete',
          tag: 'Internals · RBT Theory',
          fragments: 1,
          takeaway:
            'Because no path has two consecutive Red nodes and every root-to-NIL path shares the exact same Black-Height (bh), the longest path is at most 2x the shortest—proving h <= 2 log2(n + 1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RbtInvariantsSvg />
              <Fragment index={1}>
                <Derivation
                  title="Proof That a Red-Black Tree Has Height h <= 2 log2(n + 1)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Subtree Size Lower Bound by Black-Height (bh)',
                      tex: '\\text{size}(x) \\ge 2^{\\text{bh}(x)} - 1',
                      note: 'By induction: contracting Red edges leaves a tree where every internal node has two children of black-height >= bh(x) - 1.',
                    },
                    {
                      label: 'Red-Black Path Ratio (Invariant 4)',
                      tex: '\\text{bh}(\\text{root}) \\ge \\frac{h}{2}',
                      note: 'Since no two consecutive nodes on a simple path can be Red, at least half of the nodes below the root on any path are Black.',
                    },
                    {
                      label: 'Logarithmic Height Upper Bound',
                      tex: 'n \\ge 2^{h/2} - 1 \\implies h \\le 2\\log_2(n + 1)',
                      note: 'Height is guaranteed O(log n)—within 2x of a perfect tree, with only 1 bit of color metadata per node!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Red-Black Tree (RBT)</strong> (Bayer 1972 symmetric binary B-trees;
                formalized by Guibas &amp; Sedgewick 1978) encodes a <strong>2-3-4 B-Tree</strong>{' '}
                inside a binary tree: Black nodes act as 2-3-4 node roots, while Red children act as
                keys packed horizontally into the same 2-3-4 node!
              </p>
              <p>
                Why did standard libraries (C++ <code>std::map</code>, Java <code>TreeMap</code>,
                Linux kernel <code>rbtree</code>) standardize on Red-Black trees over AVL? Because
                relaxing <MathFormula tex="1.44 \log_2 n" /> to <MathFormula tex="2 \log_2 n" />{' '}
                cuts structural rotations to <strong>at most 2 on insert and at most 3 on delete</strong>{' '}
                (versus <MathFormula tex="O(\log n)" /> rotations on AVL delete)!
              </p>
              <Callout kind="invariant" title="Left-Leaning Red-Black (LLRB) Trade-off">
                Sedgewick’s 2008 <strong>Left-Leaning Red-Black (LLRB)</strong> variant adds a 6th
                rule forbidding right-leaning Red edges (modeling 2-3 trees instead of 2-3-4),
                halving code size at the cost of extra rotations under mixed workloads.
              </Callout>
            </>
          ),
          terms: ['Red-Black Tree (RBT)', 'Black-Height (bh)', 'Left-Leaning Red-Black Tree (LLRB)'],
          references: [
            {
              label: 'A Dichromatic Framework for Balanced Trees',
              authors: 'Leo J. Guibas and Robert Sedgewick',
              venue: 'IEEE FOCS, pp. 8–21',
              year: 1978,
              note: 'Introduces the Red-Black color formulation and unified rotation/recolor framework.',
            },
            {
              label: 'Left-Leaning Red-Black Trees',
              authors: 'Robert Sedgewick',
              venue: 'Princeton University Technical Report / Dagstuhl Seminar',
              year: 2008,
              note: '2-3 tree isomorphism simplifying RBT implementation via left-leaning invariant.',
            },
          ],
        },
        {
          id: 'rbt-insert-repair-cases',
          title: 'Red-Black Insertion Repair: Red Uncle vs. Black Uncle (Triangle & Line)',
          subtitle:
            'Always inserting a Red node to preserve Black-Height (bh), then eliminating any Red-Red violation in <= 2 rotations',
          tag: 'Internals · Repair Machine',
          fragments: 2,
          takeaway:
            'Inserting z as Red preserves Invariant 5 (bh); Case 1 (Red Uncle) pushes blackness down via O(log n) recolors, while Cases 2 & 3 (Black Uncle) resolve the violation with at most 2 rotations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="RBT Insertion Fix-Up State Machine (New Node z Colored RED)"
                columns={['Repair Case', 'Precondition & Action', 'Invariant Effect']}
                steps={[
                  {
                    label: 'Case 0: Parent is Black',
                    status: 'ok',
                    summary:
                      'Insert z as RED. Parent p is BLACK (or z is root -> paint BLACK). Zero violations!',
                    state: {
                      'z color': 'RED (preserves bh on all paths)',
                      'Parent p': 'BLACK',
                      'Rotations': '0',
                      'Loop status': 'Terminate immediately ✓',
                    },
                  },
                  {
                    label: 'Case 1: Uncle u is RED',
                    status: 'normal',
                    summary:
                      'Both Parent p and Uncle u are RED (Grandparent g must be BLACK). Flip p->BLACK, u->BLACK, g->RED; advance z = g.',
                    state: {
                      'Colors changed': 'p -> B, u -> B, g -> R',
                      'Grandparent bh': 'Unchanged (1 B split to 2 children)',
                      'Rotations': '0 (recolor only!)',
                      'Loop status': 'Continue upward check at z = g',
                    },
                  },
                  {
                    label: 'Case 2: Uncle u is BLACK (Triangle LR/RL)',
                    status: 'normal',
                    summary:
                      'z is inner child (e.g. p = g->left, z = p->right). Rotate p away from z (rotateLeft(p)) and set z = p to enter Case 3.',
                    state: {
                      'Geometry': 'Triangle (LR or RL zig-zag)',
                      'Action': 'Single rotation on Parent p',
                      'Rotations': '1 (transforms Triangle -> Line)',
                      'Loop status': 'Falls directly into Case 3',
                    },
                  },
                  {
                    label: 'Case 3: Uncle u is BLACK (Line LL/RR)',
                    status: 'ok',
                    summary:
                      'z is outer child (LL or RR). Rotate Grandparent g toward Uncle (rotateRight(g)), swap p->BLACK and g->RED.',
                    state: {
                      'Geometry': 'Line (LL or RR)',
                      'Colors changed': 'p -> B (new subtree root), g -> R',
                      'Rotations': '1 (total <= 2 rotations for whole insert!)',
                      'Loop status': 'p is BLACK -> terminates immediately ✓',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why New Nodes Must Start Red</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Painting a newly inserted leaf <strong>Black</strong> would immediately add{' '}
                      <code>+1</code> to its path’s Black-Height, breaking Invariant 5 globally.
                      Painting it <strong>Red</strong> keeps <code>bh</code> intact so at most
                      local Invariant 4 (Red-Red) needs repair!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Delete Fix-Up: Double-Black Token &amp; &lt;= 3 Rotations
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Removing a Red node changes nothing; removing a Black node leaves a virtual{' '}
                      <strong>double-black</strong> deficit on its replacement. Four sibling cases
                      resolve it in <MathFormula tex="O(\log n)" /> recolors and{' '}
                      <strong>at most 3 rotations</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the symmetry carefully: Case 1 can repeat up to{' '}
                <MathFormula tex="O(\log n)" /> times up the tree, but it executes{' '}
                <strong>zero rotations</strong> (just bit flips!). The instant it hits a{' '}
                <strong>Black Uncle</strong> (Cases 2 and 3), at most two rotations settle the
                subtree root as Black and the loop terminates permanently.
              </p>
              <Callout kind="production" title="Amortized O(1) Rebalance Work">
                In fact, over any sequence of <MathFormula tex="m" /> insertions and deletions on an
                initially empty Red-Black tree, the <em>amortized</em> number of structural fixes
                (recolors + rotations) is <MathFormula tex="O(1)" /> per operation—why Linux and C++
                standard libraries favor Red-Black trees under heavy mutation.
              </Callout>
            </>
          ),
          terms: ['Red-Uncle Recolor vs. Black-Uncle Rotation'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 13 Red-Black Trees)',
              authors: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein',
              venue: 'MIT Press',
              year: 2022,
              note: 'Canonical 5-invariant proof and Case 1–3 insert / Case 1–4 delete state machines.',
            },
          ],
        },
        {
          id: 'check-avl-vs-rbt-rotations',
          title: 'Diagnostic Check: AVL vs. Red-Black Bounds & Rotations',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.3',
          fragments: 0,
          takeaway:
            'AVL trees provide tighter worst-case height (1.44 log2 n) for faster lookups, while Red-Black trees cap delete rotations at 3 (O(1)) vs. AVL’s O(log n) cascading delete rotations.',
          visual: (
            <CheckQuestion
              scenario="An in-memory order-book engine performs 85% inserts/deletes and 15% lookups across 2,000,000 price levels, and wants minimal worst-case structural rotations during deletions."
              prompt="How do AVL Trees and Red-Black Trees compare on worst-case height and deletion rotation counts?"
              options={[
                {
                  id: 'a',
                  label: 'AVL has tighter height (< 1.44 log2 n) but up to O(log n) delete rotations; RBT allows up to 2 log2(n+1) height with <= 3 delete rotations',
                  detail: 'AVL favors read-heavy trees; RBT bounds pointer mutations to O(1) on both insert and delete.',
                },
                {
                  id: 'b',
                  label: 'Red-Black Trees have tighter height (< 1.44 log2 n) and require O(log n) delete rotations',
                  detail: 'Black-Height enforces stricter balancing than AVL balance factors.',
                },
                {
                  id: 'c',
                  label: 'Both AVL and Red-Black Trees guarantee at most 1 rotation on both insert and delete',
                  detail: 'Double rotations reset subtree heights identically for insert and delete.',
                },
                {
                  id: 'd',
                  label: 'AVL requires 0 rotations on delete, whereas Red-Black Trees re-rotate every ancestor',
                  detail: 'Deleting a node never changes an AVL node’s balance factor above the parent.',
                },
              ]}
              correctId="a"
              explanation="AVL trees strictly enforce |BF| <= 1, yielding height < 1.4404 log2(n+2) (faster read path), but deleting a node can shrink subtrees and force O(log n) cascading rotations up to the root. Red-Black trees allow height up to 2 log2(n+1), trading slightly deeper worst-case paths for at most 2 insert rotations and at most 3 delete rotations."
            />
          ),
          notes: (
            <p>
              Both structures are <MathFormula tex="O(\log n)" /> in time; the difference is
              write-amplification (fewer pointer rotations in RBT, also cleaner under lock coupling)
              versus read depth (fewer tree levels in AVL).
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-kernel-rbt-and-rotation-lab',
      number: '5.2.4',
      title: 'Production Kernel RBTs, Hardware Walls & Interactive Rotation Lab',
      summary:
        'Linux struct rb_node bit-packing, EEVDF rb_leftmost caching, VMA Maple Trees, LLC pointer-chasing cliffs, and interactive POE rotation lab.',
      depth: 'sota',
      prerequisites: ['Section 5.2.2 (AVL)', 'Section 5.2.3 (Red-Black Trees)'],
      terms: [
        'Linux struct rb_node',
        'Earliest Eligible Virtual Deadline First (EEVDF)',
        'Virtual Memory Area (VMA)',
        'Strict Weak Ordering',
      ],
      slides: [
        {
          id: 'production-rbt-kernel-and-pitfalls',
          title: 'Production Internals & State of the Art (SOTA): Linux rb_node, EEVDF & Cache Walls',
          subtitle:
            'Least Significant Bit (LSB) color packing inside 64-bit Linux (LP64) pointers, O(1) rb_leftmost caching in Earliest Eligible Virtual Deadline First (EEVDF), strict-weak-ordering Undefined Behavior (UB), and Virtual Memory Area (VMA) Maple Trees',
          tag: 'SOTA · Kernel & Production',
          fragments: 2,
          takeaway:
            'Linux packs Red-Black color into bit 0 of __rb_parent_color (24 B node) and caches rb_leftmost for O(1) minimum dispatch in EEVDF, while memory-bound lookups hit pointer-chasing LLC walls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  1. Linux Intrusive struct rb_node (24 B) vs. C++ std::map _Rb_tree_node (48 B, LP64) — Level-1 Data Cache (L1D) &amp; Last-Level Cache (LLC)
                </div>
                <pre
                  style={{
                    margin: '0.35rem 0 0',
                    padding: '0.55rem',
                    background: 'var(--bg-code)',
                    borderRadius: 6,
                    fontSize: '0.74rem',
                    overflowX: 'auto',
                  }}
                >
                  <code>{`// Linux <linux/rbtree_types.h>: 24 B intrusive node (zero separate malloc!)
struct rb_node {
    unsigned long __rb_parent_color; // bit 0 = color (0=RED,1=BLK), bits[63:2] = parent*
    struct rb_node *rb_right;
    struct rb_node *rb_left;
} __attribute__((aligned(sizeof(long)))); // 8-byte alignment guarantees LSB == 0!

// Linux 6.6+ EEVDF CPU Scheduler: O(1) next-task lookup via cached leftmost pointer
struct rb_root_cached { struct rb_root rb_root; struct rb_node *rb_leftmost; };

// Diagnose pointer-chasing L1D/LLC cache misses & branch mispredictions on binary trees:
// perf stat -e cycles,instructions,L1-dcache-load-misses,LLC-load-misses,branch-misses ./bench`}</code>
                </pre>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Failure Mode: Comparator Strict Weak Ordering UB
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Using <code>&lt;=</code> instead of <code>&lt;</code> (violating
                      irreflexivity <code>comp(x, x) == false</code>) in C++ <code>std::map</code>{' '}
                      or <code>std::set</code> triggers <strong>Undefined Behavior (UB)</strong>—
                      corrupting tree rotation invariants, causing infinite lookup loops or segfaults!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Hardware Wall &amp; 2024–2026 SOTA Migration (Ch 7)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every binary tree hop touches a new 64 B cache line with ~50% branch
                      misprediction—stalling at <strong>Last-Level Cache (LLC)</strong> / DRAM
                      latency (~400–900 ns at <MathFormula tex="10^6" /> keys). That is why Linux
                      6.1+ replaced <strong>Virtual Memory Area (VMA)</strong> RBTs with{' '}
                      <strong>Read-Copy-Update (RCU)</strong> Maple Trees (Chapter 7)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every detail of Chapter 5 connects directly to production kernels and
                Chapter 7:
              </p>
              <ul>
                <li>
                  <strong>Least Significant Bit (LSB) Color Packing:</strong> Because pointers on
                  64-bit Linux (<code>LP64</code>) are 8-byte aligned, their bottom 3 bits are
                  always zero. Linux stores the 1-bit Red/Black flag in bit 0 of{' '}
                  <code>__rb_parent_color</code>, shrinking <code>struct rb_node</code> from 32 B to{' '}
                  <strong>24 B</strong> and embedding it directly inside <code>task_struct</code>{' '}
                  or <code>sched_entity</code> without extra heap allocations.
                </li>
                <li>
                  <strong>Augmented RBTs in Linux 6.6+ EEVDF:</strong> Linux replaced CFS with the{' '}
                  <strong>Earliest Eligible Virtual Deadline First (EEVDF)</strong> scheduler in
                  v6.6—which still uses an <em>augmented</em> Red-Black tree (storing subtree{' '}
                  <code>min_vruntime</code> in each node!) plus <code>rb_leftmost</code> caching for{' '}
                  <MathFormula tex="O(1)" /> next-task dispatch.
                </li>
                <li>
                  <strong>When NOT to use a Binary Tree:</strong> In user-space databases or large{' '}
                  <code>10^6</code>-key maps, pointer-chasing 1-key-per-node RBTs waste ~75–87.5% of
                  each 64 B cache line and suffer <strong>Level-1 Data Cache (L1D)</strong> and{' '}
                  <strong>LLC</strong> misses—solved by Rust <code>BTreeMap</code>,{' '}
                  <code>absl::btree_map</code>, and Adaptive Radix Trees in Chapter 7!
                </li>
              </ul>
              <Callout kind="production" title="C++ std::map Memory & Iterator Sizing">
                On 64-bit Linux, a single <code>std::map&lt;int64_t, int64_t&gt;</code> entry
                allocates a 48 B <code>_Rb_tree_node</code> (color + 3 pointers + key + value) plus
                ~16 B malloc header = <strong>64 B per entry</strong> (4× raw array size!). Keep{' '}
                <code>std::map</code> only when you genuinely need guaranteed iterator/reference
                stability across inserts and erases.
              </Callout>
            </>
          ),
          terms: [
            'Linux struct rb_node',
            'Earliest Eligible Virtual Deadline First (EEVDF)',
            'Virtual Memory Area (VMA)',
            'Strict Weak Ordering',
          ],
          references: [
            {
              label: 'Red-Black Trees (rbtree) in Linux Kernel Documentation',
              authors: 'Rob Landley, Michel Lespinasse, and Linux Kernel Contributors',
              venue: 'Linux Kernel Documentation (Documentation/core-api/rbtree.rst)',
              year: 2024,
              note: 'Documents __rb_parent_color bit packing, rb_root_cached, and augmented RBTs.',
            },
            {
              label: 'An EEVDF CPU Scheduler for Linux (Linux 6.6+)',
              authors: 'Peter Zijlstra and Jonathan Corbet',
              venue: 'Linux Kernel / LWN.net',
              year: 2023,
              note: 'Uses an augmented Red-Black tree tracking min_vruntime and eligible deadlines.',
            },
          ],
        },
        {
          id: 'bst-avl-redblack-rotation-lab',
          title: 'Interactive Lab: BST Skew, AVL Rotations & Red-Black Repair',
          subtitle:
            'Predict → Observe → Explain (POE) across sorted-input BST skew, AVL LR double rotation, RBT Case 1 Red-Uncle recolor, and RBT Case 3 Black-Uncle rotation',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Stepping through BST skew, AVL zig-zag straightening, and Red-Black uncle checks turns pointer-rotation and invariant preservation into visual muscle memory.',
          visual: <BstAvlRedBlackRotationLab />,
          notes: (
            <p>
              Start every preset at <strong>Step 1 (Predict)</strong> before advancing: compare why
              plain BSTs collapse on sorted input, why AVL <code>LR</code> requires two rotations,
              and how Red-Black repair uses Uncle color to decide between 0-rotation recoloring
              (Case 1) and <MathFormula tex="O(1)" /> rotation + color swap (Case 3).
            </p>
          ),
        },
        {
          id: 'check-sota-trees-synthesis',
          title: 'Diagnostic Check: Production Tree Internals & Cache Trade-offs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.4',
          fragments: 0,
          takeaway:
            'Linux shrinks struct rb_node to 24 B via LSB color packing, relies on rb_leftmost for O(1) min-key dispatch, and moved VMA tracking to Maple Trees to escape binary pointer-chasing cache misses.',
          visual: (
            <CheckQuestion
              scenario="A high-throughput scheduler needs an ordered map supporting frequent insertions, deletions, and O(1) minimum-key pop, while minimizing per-node heap overhead on 64-bit Linux."
              prompt="Which engineering technique reduces per-node metadata and achieves O(1) minimum-key lookup in Linux’s Red-Black Tree implementation?"
              options={[
                {
                  id: 'a',
                  label: 'Switching to an unbalanced BST so deletion uses Hibbard splicing with zero color bits',
                  detail: 'Dropping balancing metadata avoids skew checks during monotonic inserts.',
                },
                {
                  id: 'b',
                  label: 'Replacing pointers with a BFS queue so every minimum-key pop scans level 0 only',
                  detail: 'Level-order queuing preserves minimum keys without maintaining sorted links.',
                },
                {
                  id: 'c',
                  label: 'Using <= in the C++ comparator so duplicate deadlines collapse into a single AVL node',
                  detail: 'Non-strict comparison merges equal-priority tasks automatically.',
                },
                {
                  id: 'd',
                  label: 'Embedding an intrusive struct rb_node with LSB color bit-packing in __rb_parent_color plus rb_root_cached (rb_leftmost)',
                  detail: '8-byte alignment leaves bit 0 free for Red/Black, while rb_leftmost caches the minimum node.',
                },
              ]}
              correctId="d"
              explanation="Because 64-bit aligned pointers always have bit 0 = 0, Linux packs the Red/Black flag into the least significant bit of __rb_parent_color, shrinking struct rb_node to 24 bytes and embedding it intrusively inside task structs (zero extra malloc). Pairing this with rb_root_cached (tracking rb_leftmost) yields O(1) minimum-key lookup—used by Linux’s EEVDF CPU scheduler."
            />
          ),
          notes: (
            <p>
              With Binary Trees, Traversals, BSTs, AVL Trees, and Red-Black Trees mastered, you are
              ready for <strong>Chapter 6</strong> (Skip Lists, Treaps &amp; Splay Trees) and{' '}
              <strong>Chapter 7</strong>—where cache-conscious in-RAM B-Trees, branchless
              Eytzinger arrays, and Adaptive Radix Trees eliminate pointer-chasing cache misses!
            </p>
          ),
        },
      ],
    },
  ],
};
