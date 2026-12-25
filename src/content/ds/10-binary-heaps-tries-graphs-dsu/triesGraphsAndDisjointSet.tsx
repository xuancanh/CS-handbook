import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { HeapTrieDsuBasicsLab } from './labs/HeapTrieDsuBasicsLab';

function TrieVsRadixSvg() {
  const trieNodes = [
    { id: 'r', x: 48, y: 112, label: 'root', term: '' },
    { id: 'c', x: 106, y: 78, label: 'c', term: '' },
    { id: 'a', x: 164, y: 78, label: 'a', term: '' },
    { id: 'r2', x: 226, y: 62, label: 'r', term: 'car*' },
    { id: 'd1', x: 294, y: 62, label: 'd', term: 'card*' },
    { id: 't', x: 226, y: 114, label: 't', term: 'cat*' },
    { id: 'd2', x: 106, y: 162, label: 'd', term: '' },
    { id: 'o', x: 164, y: 162, label: 'o', term: '' },
    { id: 'g', x: 226, y: 162, label: 'g', term: 'dog*' },
  ];
  const trieEdges: [number, number, string][] = [
    [0, 1, 'c'],
    [1, 2, 'a'],
    [2, 3, 'r'],
    [3, 4, 'd'],
    [2, 5, 't'],
    [0, 6, 'd'],
    [6, 7, 'o'],
    [7, 8, 'g'],
  ];

  const radixNodes = [
    { id: 'rr', x: 456, y: 112, label: 'root', term: '' },
    { id: 'ca', x: 548, y: 80, label: 'ca', term: '' },
    { id: 'rcar', x: 644, y: 62, label: 'car', term: 'car*' },
    { id: 'rcard', x: 742, y: 62, label: 'card', term: 'card*' },
    { id: 'rcat', x: 644, y: 118, label: 'cat', term: 'cat*' },
    { id: 'rdog', x: 590, y: 166, label: 'dog', term: 'dog*' },
  ];
  const radixEdges: [number, number, string][] = [
    [0, 1, '"ca"'],
    [1, 2, '"r"'],
    [2, 3, '"d"'],
    [1, 4, '"t"'],
    [0, 5, '"dog"'],
  ];

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an uncompressed 9-node Prefix Trie versus a 6-node edge-compressed Radix Trie storing car, card, cat, and dog"
    >
      {/* Left: Uncompressed Prefix Trie */}
      <rect
        x="12"
        y="8"
        width="390"
        height="204"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="26" y="29" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Standard Prefix Trie (9 nodes, 1 char/edge)
      </text>
      <text x="26" y="45" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Keys: [&quot;car&quot;, &quot;card&quot;, &quot;cat&quot;, &quot;dog&quot;] · * = is_terminal
      </text>

      {trieEdges.map(([a, b, ch]) => {
        const u = trieNodes[a];
        const v = trieNodes[b];
        return (
          <g key={`${u.id}-${v.id}`}>
            <line x1={u.x} y1={u.y} x2={v.x} y2={v.y} stroke="var(--border-strong)" strokeWidth="1.6" />
            <text
              x={(u.x + v.x) / 2}
              y={(u.y + v.y) / 2 - 7}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--accent)"
            >
              {ch}
            </text>
          </g>
        );
      })}

      {trieNodes.map((n) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r={n.id === 'r' ? 15 : 13}
            fill={n.term ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={n.term ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={n.term ? 2 : 1.5}
          />
          <text
            x={n.x}
            y={n.y + 3.5}
            textAnchor="middle"
            fontSize={n.label.length > 2 ? '8.8' : '10.5'}
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.term ? 'var(--ok)' : 'var(--text)'}
          >
            {n.label}
          </text>
          {n.term && (
            <text
              x={n.x}
              y={n.y + 24}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--ok)"
            >
              {n.term}
            </text>
          )}
        </g>
      ))}

      {/* Right: Compressed Radix Trie */}
      <rect
        x="418"
        y="8"
        width="390"
        height="204"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="432" y="29" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Radix Trie (6 nodes, path-compressed edges)
      </text>
      <text x="432" y="45" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Collapses single-child chains (&quot;ca&quot;, &quot;dog&quot;) -&gt; &lt;= 2N nodes
      </text>

      {radixEdges.map(([a, b, str]) => {
        const u = radixNodes[a];
        const v = radixNodes[b];
        return (
          <g key={`${u.id}-${v.id}`}>
            <line x1={u.x} y1={u.y} x2={v.x} y2={v.y} stroke="var(--ok)" strokeWidth="1.8" />
            <text
              x={(u.x + v.x) / 2}
              y={(u.y + v.y) / 2 - 8}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--ok)"
            >
              {str}
            </text>
          </g>
        );
      })}

      {radixNodes.map((n) => (
        <g key={n.id}>
          <rect
            x={n.x - 19}
            y={n.y - 13}
            width="38"
            height="26"
            rx="13"
            fill={n.term ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={n.term ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={n.term ? 2 : 1.5}
          />
          <text
            x={n.x}
            y={n.y + 3.5}
            textAnchor="middle"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.term ? 'var(--ok)' : 'var(--text)'}
          >
            {n.label}
          </text>
          {n.term && (
            <text
              x={n.x}
              y={n.y + 24}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--ok)"
            >
              {n.term}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function GraphRepresentationsSvg() {
  const matRows = [
    ['0', '4', '1', '∞'],
    ['∞', '0', '∞', '5'],
    ['∞', '2', '0', '8'],
    ['∞', '∞', '∞', '0'],
  ];

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="A 4-vertex 5-edge weighted directed graph represented side by side as an Adjacency Matrix, Adjacency List, and Edge List"
    >
      <defs>
        <marker id="ds10-g-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Col 1: Graph Topology */}
      <rect x="8" y="8" width="184" height="212" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="20" y="28" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Graph G=(V,E)
      </text>
      <text x="20" y="43" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        |V|=4, |E|=5 weighted
      </text>

      {/* Directed edges */}
      <line x1="68" y1="84" x2="130" y2="84" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ds10-g-arr)" />
      <text x="100" y="76" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">4</text>

      <line x1="52" y1="100" x2="52" y2="152" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ds10-g-arr)" />
      <text x="41" y="130" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">1</text>

      <line x1="66" y1="158" x2="134" y2="96" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ds10-g-arr)" />
      <text x="93" y="121" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">2</text>

      <line x1="148" y1="100" x2="148" y2="152" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ds10-g-arr)" />
      <text x="160" y="130" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">5</text>

      <line x1="68" y1="170" x2="130" y2="170" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ds10-g-arr)" />
      <text x="100" y="186" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">8</text>

      {[
        { id: '0', x: 52, y: 84 },
        { id: '1', x: 148, y: 84 },
        { id: '2', x: 52, y: 170 },
        { id: '3', x: 148, y: 170 },
      ].map((v) => (
        <g key={v.id}>
          <circle cx={v.x} cy={v.y} r="15" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            {v.id}
          </text>
        </g>
      ))}

      {/* Col 2: Adjacency Matrix */}
      <rect x="202" y="8" width="196" height="212" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="214" y="28" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        1. Adjacency Matrix
      </text>
      <text x="214" y="43" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Space O(V²) · Edge check O(1)
      </text>

      {['0', '1', '2', '3'].map((col, j) => (
        <text key={`ch-${col}`} x={254 + j * 34} y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {col}
        </text>
      ))}
      {matRows.map((row, i) => (
        <g key={`mr-${i}`}>
          <text x="224" y={90 + i * 28} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {i}
          </text>
          {row.map((cell, j) => {
            const hasEdge = cell !== '∞' && cell !== '0';
            return (
              <g key={`mc-${i}-${j}`}>
                <rect
                  x={238 + j * 34}
                  y={73 + i * 28}
                  width="30"
                  height="23"
                  rx="4"
                  fill={hasEdge ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                  stroke={hasEdge ? 'var(--warn)' : 'var(--border)'}
                />
                <text
                  x={253 + j * 34}
                  y={89 + i * 28}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight={hasEdge ? '700' : '500'}
                  fontFamily="var(--font-mono)"
                  fill={hasEdge ? 'var(--warn)' : 'var(--text-muted)'}
                >
                  {cell}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <text x="300" y="205" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Scan row u: O(V) even if deg(u)=1
      </text>

      {/* Col 3: Adjacency List */}
      <rect x="408" y="8" width="212" height="212" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="420" y="28" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. Adjacency List
      </text>
      <text x="420" y="43" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Space O(V+E) · Neighbors O(deg)
      </text>

      {[
        { u: '0', list: '[(1, w=4), (2, w=1)]' },
        { u: '1', list: '[(3, w=5)]' },
        { u: '2', list: '[(1, w=2), (3, w=8)]' },
        { u: '3', list: '[]' },
      ].map((entry, idx) => (
        <g key={entry.u}>
          <rect x="420" y={62 + idx * 33} width="26" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x="433" y={78 + idx * 33} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {entry.u}
          </text>
          <rect x="452" y={62 + idx * 33} width="156" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="460" y={78 + idx * 33} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
            {entry.list}
          </text>
        </g>
      ))}
      <text x="514" y="205" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Standard for BFS / DFS / Dijkstra
      </text>

      {/* Col 4: Edge List */}
      <rect x="630" y="8" width="180" height="212" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="642" y="28" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        3. Edge List
      </text>
      <text x="642" y="43" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Space O(E) · Flat (u,v,w)
      </text>

      {[
        '[0]: (0, 1, w=4)',
        '[1]: (0, 2, w=1)',
        '[2]: (2, 1, w=2)',
        '[3]: (1, 3, w=5)',
        '[4]: (2, 3, w=8)',
      ].map((edge, idx) => (
        <g key={edge}>
          <rect x="642" y={58 + idx * 27} width="156" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
          <text x="650" y={73 + idx * 27} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
            {edge}
          </text>
        </g>
      ))}
      <text x="720" y="205" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Ideal for Kruskal MST sort
      </text>
    </svg>
  );
}

const DSU_RUST_CODE = `// Single-array Disjoint-Set Union (DSU): negative = -size of root
pub struct Dsu {
    parent: Vec<isize>,
}

impl Dsu {
    pub fn new(n: usize) -> Self {
        Self { parent: vec![-1; n] } // every node is root of size 1
    }

    pub fn find(&mut self, mut x: usize) -> usize {
        let mut root = x;
        while self.parent[root] >= 0 {
            root = self.parent[root] as usize;
        }
        // Iterative path compression (prevents stack overflow at large n)
        while self.parent[x] >= 0 {
            let next = self.parent[x] as usize;
            self.parent[x] = root as isize;
            x = next;
        }
        root
    }

    pub fn union(&mut self, a: usize, b: usize) -> bool {
        let (mut ra, mut rb) = (self.find(a), self.find(b));
        if ra == rb { return false; } // already connected -> cycle!
        // Union by size: parent[root] is negative (-size)
        if self.parent[ra] > self.parent[rb] {
            std::mem::swap(&mut ra, &mut rb);
        }
        self.parent[ra] += self.parent[rb]; // combine sizes
        self.parent[rb] = ra as isize;      // attach smaller under larger
        true
    }
}`;

const DSU_CODE_STEPS = [
  {
    title: 'Single-Array Negative-Size Encoding',
    lines: [2, 3, 7, 8, 9],
    tag: 'Half the RAM · 1 cache line',
    explanation:
      'Instead of storing separate parent[] and rank[] arrays, roots hold negative component sizes (-1 initially) and non-roots hold non-negative parent indices. That halves memory and keeps find() inside one array.',
  },
  {
    title: 'Iterative Two-Pass Path Compression',
    lines: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
    tag: 'O(alpha(n)) · Stack-safe',
    explanation:
      'Pass 1 walks to the root; Pass 2 rewires every visited node along the path directly to root. Iterative compression avoids recursive call-stack overflow even on pathological pre-compression chains.',
  },
  {
    title: 'Union by Size & Cycle Detection',
    lines: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34],
    tag: 'Kruskal MST & Connectivity',
    explanation:
      'If find(a) == find(b), adding edge (a, b) closes a cycle so union returns false. Otherwise, because parent[r] = -size, parent[ra] > parent[rb] means ra is SMALLER, so we swap and attach smaller rb under larger ra.',
  },
];

export const triesGraphsAndDisjointSetTopic: Topic = {
  id: 'tries-graphs-and-disjoint-set',
  number: '7.2',
  title: 'Prefix Tries, Graph Representations & Disjoint-Set Union',
  summary:
    'Prefix Tries & Radix Trie edge compression, Adjacency Matrix vs. Adjacency List vs. Edge List trade-offs, Disjoint-Set Union (Union-Find) rank + path compression, and production sizing with interactive POE lab.',
  status: 'ready',
  sections: [
    {
      id: 'prefix-tries-and-radix-compression',
      number: '7.2.1',
      title: 'Prefix Tries, Radix Edge Compression & String/IP Routing',
      summary:
        'O(L) prefix-indexed lookup independent of key count N, node child-array memory traps, Radix (Patricia) edge compression, and Internet Protocol Longest Prefix Match.',
      depth: 'mechanism',
      prerequisites: ['ds-08-hash-basics (Hash Tables)', 'ds-09-trees-basics (Rooted Trees)'],
      terms: [
        'Prefix Trie',
        'Radix Trie',
        'Patricia Tree',
        'Longest Prefix Match (LPM)',
        'Classless Inter-Domain Routing (CIDR)',
      ],
      slides: [
        {
          id: 'prefix-trie-node-layout-and-search',
          title: 'Prefix Tries: O(L) Lookup & Node Memory Anatomy',
          subtitle:
            'Why Prefix Tries beat hash tables for prefix queries and Binary Search Trees (BSTs) on shared prefixes—and why American Standard Code for Information Interchange (ASCII) arrays explode RAM',
          tag: 'Mechanism · Digital Trees',
          fragments: 2,
          takeaway:
            'A Prefix Trie resolves lookups and prefix checks in O(L) time independent of N keys, but fixed 256-pointer byte arrays blow up memory without edge compression.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TrieVsRadixSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. O(L) Search, Prefix Check &amp; Lexicographic Order
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Lookup of key length <MathFormula tex="L" /> steps down at most{' '}
                      <MathFormula tex="L" /> transitions—completely independent of{' '}
                      <MathFormula tex="N" /> stored keys! Stopping before checking{' '}
                      <code>is_terminal</code> gives <code>starts_with(prefix)</code> in{' '}
                      <MathFormula tex="O(L)" />, and Depth-First Search (DFS) emits sorted matches.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Node Child-Table Blowup (|Σ| × 8 B)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A fixed 26-pointer lowercase ASCII array takes <strong>208 B/node</strong>;
                      a 256-pointer raw byte node takes <strong>2,048 B/node</strong> (99% null
                      pointers!). Sparse tries replace fixed arrays with sorted small vectors or{' '}
                      <strong>Radix Trie</strong> edge compression.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare searching for a length-<MathFormula tex="L" /> string among{' '}
                <MathFormula tex="N" /> strings across three core structures:
              </p>
              <ul>
                <li>
                  <strong>Hash Table:</strong> <MathFormula tex="O(L)" /> expected exact match, but{' '}
                  <em>zero</em> prefix support—<code>starts_with(&quot;tcp_&quot;)</code> forces a
                  full <MathFormula tex="O(N \cdot L)" /> table scan.
                </li>
                <li>
                  <strong>Balanced BST (Red-Black):</strong> <MathFormula tex="O(L \log N)" />{' '}
                  because each of the <MathFormula tex="\log N" /> node comparisons re-compares
                  shared prefixes from byte 0.
                </li>
                <li>
                  <strong>Prefix Trie:</strong> <MathFormula tex="O(L)" /> worst-case lookup and{' '}
                  <MathFormula tex="O(L + \text{output})" /> prefix enumeration, because every edge
                  consumes one character/byte without ever re-reading earlier bytes.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Trie Memory',
              authors: 'Edward Fredkin',
              venue: 'Communications of the ACM (CACM)',
              year: 1960,
              note: 'Coined the term "trie" (from retrieval) for prefix-indexed character trees.',
            },
            {
              label: 'PATRICIA—Practical Algorithm To Retrieve Information Coded in Alphanumeric',
              authors: 'Donald R. Morrison',
              venue: 'Journal of the ACM (JACM)',
              year: 1968,
              note: 'Introduced path-compressed radix tries collapsing unary chains into single edges.',
            },
          ],
        },
        {
          id: 'radix-trie-and-ip-lpm',
          title: 'Radix Trie Splits & Longest Prefix Match (LPM) Routing',
          subtitle:
            'Splitting compressed edges mid-label and matching Internet Protocol (IP) Classless Inter-Domain Routing (CIDR) prefixes in routers',
          tag: 'Mechanism · Radix & LPM',
          fragments: 2,
          takeaway:
            'Radix Tries bound total nodes to <= 2N regardless of key length by compressing unary chains and splitting edges only where keys diverge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Why Path Compression Bounds Node Count to &lt;= 2N
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  In a compressed <strong>Radix Trie</strong> (Patricia tree), every internal
                  non-terminal node must have <MathFormula tex="\ge 2" /> children. Because a tree
                  with <MathFormula tex="N" /> leaves where every internal node branches at least
                  2-way has at most <MathFormula tex="N - 1" /> internal nodes, total nodes never
                  exceed <MathFormula tex="2N" />—even for 1,000-byte URLs!
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Mid-Edge Split Rule (Insert &quot;cargo&quot; over &quot;cart&quot;)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose an edge holds <code>&quot;cart&quot;</code>. Inserting{' '}
                      <code>&quot;cargo&quot;</code> finds common prefix <code>&quot;car&quot;</code>{' '}
                      (length 3), splits the edge into internal node <code>&quot;car&quot;</code>,
                      and attaches two short leaf edges <code>&quot;t&quot;</code> and{' '}
                      <code>&quot;go&quot;</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      IPv4 / IPv6 Longest Prefix Match (LPM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Core <strong>Internet Protocol (IP)</strong> routers and HTTP proxies store{' '}
                      <strong>Classless Inter-Domain Routing (CIDR)</strong> masks (e.g.,{' '}
                      <code>10.0.0.0/8</code> vs. <code>10.42.0.0/16</code>) in binary/multi-bit
                      Radix Tries: walking the packet&apos;s bits records the deepest{' '}
                      <code>is_terminal</code> route seen along the path!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly Radix Tries bridge to <strong>Chapter 6</strong>: a Radix Trie
                still wastes space if every node holds a 256-entry pointer table for bytes.{' '}
                <strong>Adaptive Radix Trees (ART)</strong> (Leis et al. 2013) keep Radix path
                compression while dynamically sizing each node&apos;s fanout across{' '}
                <code>Node4</code>, <code>Node16</code>, <code>Node48</code>, and{' '}
                <code>Node256</code>!
              </p>
              <Callout kind="production" title="Linux Kernel & Envoy Routing Tries">
                Linux IPv4 FIB (Forwarding Information Base) uses an <strong>LPC-trie</strong>{' '}
                (Level- and Path-Compressed trie) to resolve Longest Prefix Match in a handful of
                cache hits at multi-million packets/sec line rates.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-trie-radix-complexity',
          title: 'Diagnostic Check: Prefix Trie vs. Radix Trie & Hash Table',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Radix Tries preserve O(L) prefix-query latency independent of N while collapsing unary chains so total nodes stay <= 2N.',
          visual: (
            <CheckQuestion
              scenario="An API gateway stores N = 500,000 long URL route prefixes (average length L = 80 ASCII bytes, many sharing 40-byte tenant prefixes) and needs Longest Prefix Match per request."
              prompt="Why does a Radix Trie outperform both a Hash Table and an uncompressed 256-way Prefix Trie here?"
              options={[
                {
                  id: 'a',
                  label: 'A Hash Table supports O(1) Longest Prefix Match without walking prefix lengths',
                  detail: 'Hashing the full URL automatically matches any prefix CIDR or route rule.',
                },
                {
                  id: 'b',
                  label: 'An uncompressed 256-way Trie uses less memory because 256-pointer nodes are cache-aligned',
                  detail: 'Allocating 2,048 B per character hop avoids splitting edges.',
                },
                {
                  id: 'c',
                  label: 'A Radix Trie guarantees O(log N) lookup by sorting full strings in a balanced binary tree',
                  detail: 'Comparing full 80-byte keys at each node beats byte-by-byte traversal.',
                },
                {
                  id: 'd',
                  label: 'A Radix Trie resolves prefixes in O(L) independent of N while collapsing shared 40-byte unary chains into single edges (<= 2N nodes)',
                  detail: 'Unlike hash tables, tries natively track deepest terminal prefixes; unlike uncompressed tries, edge compression avoids 256-slot node blowup on unary chains.',
                },
              ]}
              correctId="d"
              explanation="Hash tables require probing every possible prefix length O(L^2) or hashing each slash boundary; uncompressed 256-way Tries allocate up to ~40 nodes per 40-byte unique suffix (tens of gigabytes of mostly-null pointers). A Radix Trie collapses unary chains into single edge labels (capping nodes at <= 2N) while finding the longest matching prefix in a single O(L) walk."
            />
          ),
          notes: (
            <p>
              Always watch the two dimensions of Trie cost: <strong>lookup time</strong>{' '}
              (<MathFormula tex="O(L)" />, independent of <MathFormula tex="N" />) and{' '}
              <strong>alphabet/node overhead</strong> (<MathFormula tex="|\Sigma|" /> pointers per
              node), which Radix + adaptive node sizing directly solves.
            </p>
          ),
        },
      ],
    },
    {
      id: 'graph-representations-tradeoffs',
      number: '7.2.2',
      title: 'Core Graph Representations: Adjacency Matrix, List & Edge List',
      summary:
        'Space, edge-query, and neighbor-iteration trade-offs across Adjacency Matrix O(V^2), Adjacency List O(V+E), and Edge List O(E) for sparse vs. dense graphs.',
      depth: 'mechanism',
      prerequisites: ['ds-07-linear-basics (Dynamic Arrays)'],
      terms: ['Adjacency Matrix', 'Adjacency List', 'Edge List', 'Sparse vs. Dense Graph'],
      slides: [
        {
          id: 'graph-matrix-list-edgelist-comparison',
          title: 'Adjacency Matrix vs. Adjacency List vs. Edge List',
          subtitle:
            'Representing G = (V, E) across dense, sparse, Breadth-First Search (BFS), Depth-First Search (DFS), and Minimum Spanning Tree (MST) workloads—and bridging to Compressed Sparse Row (CSR)',
          tag: 'Mechanism · Graph Layouts',
          fragments: 2,
          takeaway:
            'Adjacency Matrix trades O(V^2) space for O(1) edge checks; Adjacency List hits O(V+E) space and O(deg(u)) traversal; Edge List stores flat (u,v,w) tuples in O(E) for Kruskal/Bellman-Ford.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GraphRepresentationsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Sparse (|E| = O(|V|)) vs. Dense (|E| = Θ(|V|²)) Rule
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Real-world road, web, and dependency graphs are <strong>sparse</strong> (mean
                      degree ~3–20). <strong>BFS</strong>, <strong>DFS</strong>, and{' '}
                      <strong>Dijkstra</strong> iterate outgoing neighbors per vertex—requiring{' '}
                      <strong>Adjacency List</strong> (<MathFormula tex="O(V+E)" />) instead of
                      scanning <MathFormula tex="V" /> matrix entries per node (<MathFormula tex="O(V^2)" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Edge List (MST) &amp; Compressed Sparse Row (CSR) Bridge
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Kruskal&apos;s MST</strong> sorts all edges by weight, and{' '}
                      <strong>Bellman-Ford</strong> relaxes all edges—both prefer a flat{' '}
                      <strong>Edge List</strong> (<MathFormula tex="O(E)" />). For static read-heavy
                      graphs, flattening <code>Vec&lt;Vec&lt;u32&gt;&gt;</code> into{' '}
                      <strong>Compressed Sparse Row (CSR)</strong> (Ch 10) eliminates{' '}
                      <MathFormula tex="V" /> separate heap allocations!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Keep this exact complexity table memorized for any graph algorithm design:
              </p>
              <ul>
                <li>
                  <strong>Adjacency Matrix:</strong> Space <MathFormula tex="O(V^2)" />, edge test{' '}
                  <code>has_edge(u, v)</code> in <MathFormula tex="O(1)" />, enumerate neighbors of{' '}
                  <MathFormula tex="u" /> in <MathFormula tex="O(V)" />. Best when{' '}
                  <MathFormula tex="V \le 5{,}000" /> dense, or for Floyd-Warshall / bitset-SIMD
                  reachability.
                </li>
                <li>
                  <strong>Adjacency List:</strong> Space <MathFormula tex="O(V + E)" />,{' '}
                  <code>has_edge(u, v)</code> in <MathFormula tex="O(\deg(u))" /> (or{' '}
                  <MathFormula tex="O(\log \deg(u))" /> if neighbor list sorted), enumerate neighbors
                  in <MathFormula tex="O(\deg(u))" />.
                </li>
                <li>
                  <strong>Edge List:</strong> Space <MathFormula tex="O(E)" />,{' '}
                  <code>has_edge(u, v)</code> in <MathFormula tex="O(E)" />, linear scan over all
                  edges in <MathFormula tex="O(E)" />.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'graph-memory-sizing-chart',
          title: 'Memory Sizing at Scale: 1M Vertices, 4M Sparse Directed Edges',
          subtitle:
            'Why an Adjacency Matrix causes immediate Out-Of-Memory (OOM) on sparse million-node graphs while Edge List and Adjacency List fit inside Level-3 / Random-Access Memory (RAM)',
          tag: 'Mechanism · Footprint Sizing',
          fragments: 0,
          takeaway:
            'At V = 10^6 and E = 4*10^6, an int32 Adjacency Matrix consumes 4 TB (OOM) vs. 48 MB for an Edge List and ~88 MB for an Adjacency List.',
          visual: (
            <MetricChart
              title="Memory Footprint at |V| = 1,000,000, |E| = 4,000,000 (Log10 Scale, MB)"
              defaultScale="log"
              items={[
                {
                  label: 'Edge List (u32, u32, i32)',
                  sublabel: '12 B * 4M edges (flat Vec)',
                  value: 48,
                  displayValue: '48 MB',
                  tone: 'ok',
                },
                {
                  label: 'Adjacency List (Vec<Vec<(u32, i32)>>)',
                  sublabel: '24 B*1M headers + 8 B*4M edges + heap slack',
                  value: 88,
                  displayValue: '~88 MB',
                  tone: 'accent',
                },
                {
                  label: 'Adjacency Matrix (1-bit bitset)',
                  sublabel: '(10^6)^2 bits / 8 (unweighted only)',
                  value: 125000,
                  displayValue: '125 GB',
                  tone: 'warn',
                },
                {
                  label: 'Adjacency Matrix (i32 weights)',
                  sublabel: '4 B * 10^12 cells (instant OOM)',
                  value: 4000000,
                  displayValue: '4,000 GB (4 TB)',
                  tone: 'danger',
                },
              ]}
              footnote="Notice the 45,000x gap between an Adjacency List (~88 MB) and a weighted Adjacency Matrix (4 TB) on a sparse graph with average out-degree 4."
            />
          ),
          notes: (
            <p>
              Even on an unweighted graph where you pack 1 bit per potential edge,{' '}
              <MathFormula tex="(10^6)^2 / 8 = 125\text{ GB}" /> exceeds typical single-machine RAM,
              and 99.9996% of those bits are zero! Always check <MathFormula tex="|V|^2" /> before
              allocating a matrix.
            </p>
          ),
        },
        {
          id: 'check-graph-representations',
          title: 'Diagnostic Check: Choosing a Graph Representation',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Kruskal MST sorts flat edges in O(E log E) (Edge List), while BFS/Dijkstra traverses per-vertex neighbors in O(V+E) (Adjacency List).',
          visual: (
            <CheckQuestion
              scenario="You are building a road-network routing service with |V| = 2,000,000 intersections and |E| = 5,000,000 directed road segments, running Dijkstra shortest paths from arbitrary sources."
              prompt="Which graph representation gives the optimal time and space complexity for Dijkstra on this road network?"
              options={[
                {
                  id: 'a',
                  label: 'Adjacency List (or flattened CSR), taking O(V + E) space and relaxing only O(deg(u)) neighbors per popped vertex',
                  detail: 'Total memory is ~88–120 MB and Dijkstra runs in O((V + E) log V).',
                },
                {
                  id: 'b',
                  label: 'Adjacency Matrix (i32 weights), enabling O(1) neighbor lookup without scanning',
                  detail: 'Checking all outgoing roads from intersection u takes O(1) instead of O(deg(u)).',
                },
                {
                  id: 'c',
                  label: 'Edge List sorted by source vertex u, scanned sequentially on every Dijkstra pop',
                  detail: 'Scanning all 5,000,000 edges per vertex pop guarantees minimal pointer overhead.',
                },
                {
                  id: 'd',
                  label: 'Binary Search Tree of edges keyed by destination vertex v',
                  detail: 'Keying by destination allows O(log E) outward neighbor iteration from source u.',
                },
              ]}
              correctId="a"
              explanation="A road network is sparse (avg degree 2.5). An Adjacency List stores O(V + E) entries (~100 MB) and iterates only the ~2.5 neighbors of each popped vertex u, giving O((V+E) log V) Dijkstra time. An Adjacency Matrix would allocate 4 B * (2*10^6)^2 = 16 TB (OOM) and force O(V^2) neighbor scans; an unsorted/source-scanned Edge List would cost O(V*E) = 10^13 ops."
            />
          ),
          notes: (
            <p>
              If the graph is static (road map snapshots loaded once), flattening the Adjacency List
              into a <strong>Compressed Sparse Row (CSR)</strong> array cuts allocator overhead even
              further—explored in depth in Chapter 10!
            </p>
          ),
        },
      ],
    },
    {
      id: 'disjoint-set-union-find',
      number: '7.2.3',
      title: 'Disjoint-Set Union (Union-Find): Rank & Path Compression',
      summary:
        'Dynamic equivalence classes under find and union, naive O(n) skew chains, Union by Rank/Size, iterative Path Compression, and Tarjan O(alpha(n)) inverse Ackermann bound.',
      depth: 'internals',
      prerequisites: ['Section 7.2.2 (Graph Connectivity)'],
      terms: [
        'Disjoint-Set Union (DSU)',
        'Union by Rank',
        'Path Compression',
        'Inverse Ackermann Function alpha(n)',
      ],
      slides: [
        {
          id: 'dsu-connectivity-and-collapse',
          title: 'Disjoint-Set Union (DSU): Equivalence Classes & O(alpha(n)) Repair',
          subtitle:
            'Maintaining dynamic connected components with find(x) and union(u, v) in nearly O(1) amortized time using one parent array',
          tag: 'Internals · Union-Find',
          fragments: 2,
          takeaway:
            'Combining Union by Rank/Size with Path Compression collapses tree depth so m operations on n elements run in O(m * alpha(n)), where alpha(n) <= 4 in practice.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Disjoint-Set Union (DSU / Union-Find) Contract
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Partition <MathFormula tex="\{0, \dots, n-1\}" /> into disjoint equivalence
                  classes, each represented by a rooted parent-pointer tree: <code>find(x)</code>{' '}
                  returns the canonical root ID of <code>x</code>&apos;s component, and{' '}
                  <code>union(u, v)</code> merges the two trees (or detects a cycle if{' '}
                  <code>find(u) == find(v)</code>).
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Naive Quick-Union Collapse: O(n) Chain
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Always attaching root(u) under root(v) without comparing heights turns{' '}
                      <code>union(0,1), union(1,2), ..., union(n-2,n-1)</code> into a linear chain of
                      depth <MathFormula tex="n-1" />—degrading <code>find(0)</code> to{' '}
                      <MathFormula tex="O(n)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Union by Rank/Size + Path Compression: O(alpha(n))
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Union by Rank/Size</strong> attaches the shallower/smaller tree under
                      the deeper/larger root (bounding height to <MathFormula tex="\le \log_2 n" />
                      ). <strong>Path Compression</strong> rewires visited nodes directly to the
                      root during <code>find</code>. Together, Tarjan (1975) proved{' '}
                      <MathFormula tex="O(\alpha(n))" /> amortized time (<MathFormula tex="\alpha(n) \le 4" />{' '}
                      for <MathFormula tex="n \le 2^{65536}" />!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two subtleties frequently tested in Staff/Systems interviews:
              </p>
              <ul>
                <li>
                  <strong>Why is it called &quot;rank&quot; and not &quot;height&quot;?</strong>{' '}
                  Because path compression shrinks the true height of a subtree without updating{' '}
                  <code>rank[root]</code>! Thus <code>rank</code> is an <em>upper bound</em> on
                  height that only increments by +1 when merging two roots of equal rank.
                </li>
                <li>
                  <strong>Can we skip Union by Rank and use Path Compression alone?</strong> Tarjan
                  &amp; van Leeuwen (1984) showed Path Compression alone degrades worst-case to{' '}
                  <MathFormula tex="\Theta(m \log_{1 + m/n} n)" />—still fast, but strictly slower
                  than <MathFormula tex="O(\alpha(n))" />! Keeping both costs 3 lines of code.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Efficiency of a Good But Not Linear Set Union Algorithm',
              authors: 'Robert Endre Tarjan',
              venue: 'Journal of the ACM (JACM)',
              year: 1975,
              note: 'Proved the tight Theta(m * alpha(m, n)) inverse-Ackermann bound for DSU.',
            },
            {
              label: 'Worst-Case Analysis of Set Union Algorithms',
              authors: 'Robert E. Tarjan and Jan van Leeuwen',
              venue: 'Journal of the ACM (JACM)',
              year: 1984,
              note: 'Analyzed path halving, path splitting, and compression-only bounds.',
            },
          ],
        },
        {
          id: 'dsu-state-trace-and-code',
          title: 'Production DSU: Single-Array Negative-Size & Iterative Compression',
          subtitle:
            'Packing parent pointers and component sizes into one isize[] array to cut Level-1 Data Cache (L1D) footprint in half',
          tag: 'Internals · Rust Walkthrough',
          fragments: 0,
          takeaway:
            'Encoding root size as negative integers in parent[] halves cache footprint and iterative two-pass compression avoids call-stack overflow.',
          visual: (
            <CodeWalkthrough
              title="Cache-Compact Disjoint-Set Union (Union-Find)"
              filename="dsu.rs"
              language="rust"
              code={DSU_RUST_CODE}
              steps={DSU_CODE_STEPS}
            />
          ),
          notes: (
            <>
              <p>
                Notice an even faster single-pass variant called <strong>Path Halving</strong>:{' '}
                <code>while parent[x] &gt;= 0 &#123; parent[x] = grandparent; x = grandparent; &#125;</code>{' '}
                (when using a separate <code>rank[]</code> or sentinel). Tarjan &amp; van Leeuwen
                (1984) proved that single-pass path halving and path splitting achieve the exact
                same <MathFormula tex="O(\alpha(n))" /> asymptotic bound as two-pass full
                compression, with fewer memory writes!
              </p>
              <Callout kind="pitfall" title="Recursive find() Stack Overflow">
                In C/Rust/Python, writing recursive <code>return parent[x] = find(parent[x])</code>{' '}
                can blow the stack on an uncompressed chain of length <MathFormula tex="10^5" />{' '}
                (especially in Python&apos;s 1,000-frame recursion limit!). Always write iterative{' '}
                <code>find()</code> in production code.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-dsu-bounds',
          title: 'Diagnostic Check: DSU Rank, Size & Path Compression',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 7.2.3',
          fragments: 0,
          takeaway:
            'Attaching the smaller/lower-rank root under the larger/higher-rank root plus iterative path compression keeps find/union at O(alpha(n)) amortized.',
          visual: (
            <CheckQuestion
              scenario="A single-array DSU uses negative sizes (parent[r] = -size). After several unions, parent = [-4, 0, 1, 0, -2, 4] for nodes 0..5."
              prompt="Which components exist, and what happens when union(2, 5) executes?"
              options={[
                {
                  id: 'a',
                  label: 'Three components exist; union(2, 5) attaches root 0 under root 4 so parent[0] = 4',
                  detail: 'Smaller index 0 is always attached under larger index 4.',
                },
                {
                  id: 'b',
                  label: 'Two components {0,1,2,3} (size 4) and {4,5} (size 2); find(2) compresses parent[2] = 0 and union attaches root 4 under root 0 (parent[4] = 0, parent[0] = -6)',
                  detail: 'Root 0 has size 4 > root 4 size 2, so 4 becomes child of 0 and find(2) flattens 2->1->0.',
                },
                {
                  id: 'c',
                  label: 'find(2) returns 1 because parent[2] = 1, and union(2, 5) sets parent[1] = 4',
                  detail: 'find() stops after one parent hop.',
                },
                {
                  id: 'd',
                  label: 'union(2, 5) returns false because both trees have negative root entries',
                  detail: 'Negative values indicate cycle conflict.',
                },
              ]}
              correctId="b"
              explanation="Negative entries identify roots: index 0 has parent[0] = -4 (root of size 4 for {0,1,2,3}) and index 4 has parent[4] = -2 (root of size 2 for {4,5}). Calling find(2) walks 2 -> 1 -> 0 and compresses parent[2] = 0. Calling find(5) returns 4. Since size(0) = 4 > size(4) = 2 (parent[0] = -4 < parent[4] = -2), union attaches smaller root 4 under 0: parent[4] = 0 and parent[0] = -6."
            />
          ),
          notes: (
            <p>
              Watch the sign convention carefully: when roots store <code>-size</code>, a{' '}
              <em>larger</em> set has a <em>more negative</em> integer (<code>-5 &lt; -2</code>).
              Reversing the inequality attaches the big tree under the small tree, destroying the
              balance invariant!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-production-sizing-and-lab',
      number: '7.2.4',
      title: 'Production Internals, Hardware Walls & Interactive POE Lab',
      summary:
        'Hardware cache-line walls (L1D/LLC misses), 2024-2026 concurrent/wait-free DSU & d-ary heap/ART/CSR bridges, production perf diagnostics, and Step-0 POE Interactive Lab.',
      depth: 'sota',
      prerequisites: ['Section 7.1.2', 'Section 7.2.1', 'Section 7.2.2', 'Section 7.2.3'],
      terms: [
        'Level-1 Data Cache (L1D)',
        'Last-Level Cache (LLC)',
        'Adaptive Radix Tree (ART)',
        'Compressed Sparse Row (CSR)',
        'Compare-And-Swap (CAS)',
      ],
      slides: [
        {
          id: 'sota-heaps-tries-graphs-dsu-production',
          title: 'State of the Art (SOTA) & Hardware Reality: Cache Lines, Lock-Free DSU & Diagnostics',
          subtitle:
            'Why textbook structures hit Level-1 Data Cache (L1D) and Last-Level Cache (LLC) walls—bridging to d-ary heaps, Adaptive Radix Trees (ART), Compressed Sparse Row (CSR), and wait-free Compare-And-Swap (CAS) DSU',
          tag: 'SOTA · Production & Sizing',
          fragments: 2,
          takeaway:
            'Textbook 2-ary heaps, pointer Tries, and Vec<Vec<Edge>> lists underutilize 64 B cache lines; production engines pack d-ary heaps, ART nodes, CSR arrays, and single-word CAS DSU.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Hardware Reality &amp; Chapter Bridges (64 B Cache Lines)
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
                  <code>{`// 1. Binary Heap (2 children) -> 4-ary / 8-ary Heap (Ch 8): packs 8 children in 1x 64 B line (2x fewer LLC misses!)
// 2. Pointer Prefix Trie -> Adaptive Radix Tree (ART, Ch 6): Node4/16/48/256 + SIMD 16-byte compare
// 3. Vec<Vec<Edge>> -> Compressed Sparse Row (CSR, Ch 10): 2 flat arrays row_ptr[V+1] + col_idx[E]
//
// Measure cache & branch bottlenecks on heapify / trie / BFS benchmarks:
// perf stat -e cycles,instructions,L1-dcache-load-misses,LLC-load-misses,branch-misses ./bench`}</code>
                </pre>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Multi-Core SOTA: Wait-Free DSU &amp; Contention Walls
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Anderson &amp; Woll (1991) pack <code>(parent, rank)</code> into one 64-bit
                      atomic word and update via <strong>Compare-And-Swap (CAS)</strong> + path
                      halving for lock-free parallel connected components. Meanwhile, global
                      heaps serialize on root <code>A[0]</code>—solved by sharded heaps or
                      relaxed <em>MultiQueues</em> in parallel Dijkstra!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Production Failure Modes &amp; Sizing Rules
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>(a) Unbounded Trie OOM:</strong> User-controlled long keys without
                      Radix compression or max-depth quotas trigger allocator exhaustion.{' '}
                      <strong>(b) Heap Tail Latency:</strong> Calling <code>push()</code>{' '}
                      <MathFormula tex="n" /> times instead of Floyd <code>make_heap</code> adds
                      2–5× startup latency and triggers branch-misprediction spikes in{' '}
                      <code>sift_down</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every structure in Chapter 7 evolves cleanly into the specialized
                SOTA chapters:
              </p>
              <ul>
                <li>
                  <strong>Binary Heap → <MathFormula tex="d" />-ary Heap &amp; Timing Wheels (Ch 8):</strong>{' '}
                  In a 4-ary or 8-ary heap of 64-bit keys, all children of a node sit inside a
                  single 64-byte cache line—halving tree height (<MathFormula tex="\log_4 n" /> vs.{' '}
                  <MathFormula tex="\log_2 n" />) and reducing <strong>Last-Level Cache (LLC)</strong>{' '}
                  misses during <code>sift_down</code>.
                </li>
                <li>
                  <strong>Prefix/Radix Trie → Adaptive Radix Tree (Ch 6):</strong> Replaces
                  256-entry arrays with <strong>Single Instruction, Multiple Data (SIMD)</strong>{' '}
                  16-way <code>Node16</code> scans so byte-level tries stay inside{' '}
                  <strong>Level-1 Data Cache (L1D)</strong>.
                </li>
                <li>
                  <strong>Adjacency List → Compressed Sparse Row (Ch 10):</strong> Eliminates{' '}
                  <MathFormula tex="V" /> heap allocations and enables zero-copy memory-mapped
                  graph analytics.
                </li>
              </ul>
              <Callout kind="research" title="Parallel Priority Queues: MultiQueues">
                Because every <code>pop_min()</code> mutates root <code>A[0]</code>, a single mutex
                around a Binary Heap caps multi-core throughput. Modern parallel graph engines
                (like Galois / Julienne) use <em>k-ary MultiQueues</em>—each worker pushes to a
                random heap among <MathFormula tex="c \cdot P" /> independent heaps and pops the
                better of 2 random heap roots, scaling linearly to 64+ cores!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Wait-Free Parallel Algorithms for the Union-Find Problem',
              authors: 'Richard J. Anderson and Heather Woll',
              venue: 'ACM Symposium on Principles of Distributed Computing (PODC)',
              year: 1991,
              note: 'Wait-free CAS-based concurrent Union-Find with path halving.',
            },
            {
              label: 'The Adaptive Radix Tree: ARTful Indexing for Main-Memory Databases',
              authors: 'Viktor Leis, Alfons Kemper, and Thomas Neumann',
              venue: 'IEEE International Conference on Data Engineering (ICDE)',
              year: 2013,
              note: 'Adaptive Node4/16/48/256 layouts solving Radix Trie space blowup and cache misses.',
            },
          ],
        },
        {
          id: 'heap-trie-dsu-basics-lab',
          title: 'Interactive Lab: Binary Heap, Prefix/Radix Trie & Disjoint-Set Union (DSU)',
          subtitle:
            'Predict → Observe → Explain (POE) across sift_down, Floyd O(n) build_heap, Radix edge compression, and DSU rank + path compression',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Stepping through heap sifting, Floyd bottom-up pass boundaries, Radix chain collapse, and DSU path compression builds exact array-and-pointer intuition.',
          visual: <HeapTrieDsuBasicsLab />,
          notes: (
            <p>
              For every preset, lock in your <strong>Step 1 (Predict)</strong> choice before advancing
              to <strong>Observe</strong> and <strong>Explain</strong>: pay special attention to why
              Floyd <code>build_heap</code> starts at <code>floor(n/2) - 1</code> and why DSU
              path compression rewires <code>parent[3] = 0</code> directly during{' '}
              <code>find(3)</code>.
            </p>
          ),
        },
        {
          id: 'check-sota-synthesis-ch7',
          title: 'Diagnostic Check: Hardware Cache Walls & Concurrent SOTA Trade-offs',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 7.2.4',
          fragments: 0,
          takeaway:
            'Replacing binary fanout with 4-ary/8-ary heaps reduces LLC misses, ART solves sparse trie memory blowup, CSR removes Adjacency List heap fragmentation, and wait-free CAS DSU scales multi-core connectivity.',
          visual: (
            <CheckQuestion
              scenario="A high-concurrency graph analytics engine runs parallel Dijkstra and connected-components over a static 50M-vertex, 300M-edge graph on a 64-core server and profiles high LLC-load-misses and heap lock contention."
              prompt="Which combination of structural upgrades directly addresses both memory layout and multi-core scaling?"
              options={[
                {
                  id: 'a',
                  label: 'Switch from Adjacency List to an uncompressed Adjacency Matrix and serialize DSU behind a global mutex',
                  detail: 'Matrices eliminate indirection and a global mutex prevents CAS retries.',
                },
                {
                  id: 'b',
                  label: 'Replace the heap with an unbalanced BST and allocate 256-pointer Trie nodes per vertex ID',
                  detail: 'BSTs avoid 2i+1 index math while 256-way tries allow O(1) array indexing.',
                },
                {
                  id: 'c',
                  label: 'Use top-down repeated push() for Floyd build_heap and disable path compression in DSU',
                  detail: 'Disabling path compression avoids memory writes during parallel find() calls.',
                },
                {
                  id: 'd',
                  label: 'Flatten the graph to Compressed Sparse Row (CSR), use cache-aligned d-ary heaps or MultiQueues, and run wait-free CAS DSU with path halving',
                  detail: 'CSR packs edges into 2 contiguous arrays, d-ary/MultiQueues cut LLC misses and root contention, and CAS path halving scales union-find lock-free.',
                },
              ]}
              correctId="d"
              explanation="An Adjacency Matrix for 50M vertices requires petabytes of RAM (A is instant OOM), unbalanced BSTs and 256-way Tries amplify LLC pointer-chasing and memory waste (B), and disabling path compression leaves DSU vulnerable to O(log n)/O(n) paths while top-down push is O(n log n) (C). CSR eliminates V heap allocations, cache-aligned d-ary / MultiQueue heaps cut LLC misses and root contention, and Anderson-Woll CAS DSU with path halving scales connected components wait-free."
            />
          ),
          notes: (
            <p>
              You now have the complete foundational toolkit—from implicit array heaps and Floyd&apos;s
              proof through Radix Tries, Graph representations, and DSU—ready for hardware-tuned{' '}
              <MathFormula tex="d" />-ary heaps, Fenwick/Segment trees (Chapter 8), and CSR graphs
              (Chapter 10).
            </p>
          ),
        },
      ],
    },
  ],
};
