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
      <text x="432" y="45" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Merges unary chains (&quot;ca&quot;, &quot;dog&quot;) · &lt;= 2N nodes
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
      <text x="300" y="205" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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
  number: '8.2',
  title: 'Prefix Tries, Graph Representations & Disjoint-Set Union',
  summary:
    'Prefix Tries & Radix Trie edge compression, Adjacency Matrix vs. Adjacency List vs. Edge List trade-offs, Disjoint-Set Union (Union-Find) rank + path compression, and production sizing with interactive POE lab.',
  status: 'ready',
  sections: [
    {
      id: 'prefix-tries-and-radix-compression',
      number: '8.2.1',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--border-strong)', padding: '0.55rem 0.78rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--text)' }}>
                  Why Start Here? Autocomplete &amp; Prefix Routing
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Think of typing <code>&quot;ca&quot;</code> into a search bar or matching packet{' '}
                  <code>10.42.9.1</code> against router rules <code>10.0.0.0/8</code> and{' '}
                  <code>10.42.0.0/16</code>. A <strong>prefix trie</strong> stores strings one
                  shared prefix path at a time; <strong>radix compression</strong> collapses
                  single-child chains (<code>c→a</code> becomes <code>&quot;ca&quot;</code>) to save
                  nodes; and <strong>Longest Prefix Match (LPM)</strong> picks the deepest matching
                  rule along that walk (<code>10.42.0.0/16</code>).
                </p>
              </div>
              <TrieVsRadixSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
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
                Look at the two trees in the diagram above and trace the key{' '}
                <code>&quot;card&quot;</code>. In a Hash Table, you could confirm{' '}
                <code>&quot;card&quot;</code> exists in <MathFormula tex="O(L)" /> expected time,
                but asking for every word starting with <code>&quot;ca&quot;</code> would force you
                to scan every single bucket in memory. In a Balanced BST, every comparison re-reads
                shared prefixes from byte zero, costing <MathFormula tex="O(L \log N)" />.
              </p>
              <p>
                A Prefix Trie flips that trade-off: Panel A consumes one character per edge, so both
                exact lookup and <code>starts_with(&quot;ca&quot;)</code> take{' '}
                <MathFormula tex="O(L)" /> regardless of how many millions of keys you store. The
                hidden catch is memory. Every single circle in Panel A might carry a fixed array of
                26 or 256 child pointers—mostly empty <code>NULL</code>s. Panel B previews the cure:
                merging non-branching chains like <code>c → a</code> into a single edge{' '}
                <code>&quot;ca&quot;</code> cuts node count from 9 down to 6 while preserving exact
                prefix semantics.
              </p>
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
                Trace the two cards above to see how a Radix Trie stays compact even when keys grow
                huge. Whenever a new key like <code>&quot;cargo&quot;</code> diverges midway through
                an existing compressed label <code>&quot;cart&quot;</code>, you split only at the
                first mismatching byte (<code>&quot;car&quot;</code>) and hang two short leaf edges
                (<code>&quot;t&quot;</code> and <code>&quot;go&quot;</code>) off the new branch
                point. Because every non-terminal internal node now has at least two children, a
                tree of <code>N</code> keys can never hold more than <code>2N</code> nodes—even for
                1,000-byte URLs.
              </p>
              <p>
                That exact walk powers router forwarding tables: walking the bits of an incoming IP
                address and remembering the last <code>is_terminal</code> route you passed gives
                you <strong>Longest Prefix Match (LPM)</strong> in one pass. And notice how this
                bridges directly to <strong>Chapter 7</strong>: an{' '}
                <strong>Adaptive Radix Tree (ART)</strong> keeps the exact same compressed-edge
                logic while dynamically resizing each node between <code>Node4</code>,{' '}
                <code>Node16</code>, <code>Node48</code>, and <code>Node256</code> so a node with
                three children occupies ~48 bytes instead of a wasteful 2,048-byte pointer array.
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
          tag: 'Retrieval Check · Section 8.2.1',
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
            <>
              <p>
                Whenever you evaluate a trie problem, separate its cost into two independent axes:{' '}
                <strong>time</strong> (<MathFormula tex="O(L)" />, determined by key length rather
                than total key count <MathFormula tex="N" />) and <strong>space</strong> (driven by
                how many pointers each node allocates across alphabet size{' '}
                <MathFormula tex="|\Sigma|" />).
              </p>
              <p>
                A Hash Table cannot match arbitrary prefixes without probing every cut point, while
                an uncompressed 256-way Trie explodes on long shared segments. Radix edge
                compression collapses those unary segments so total nodes stay bounded by{' '}
                <code>2N</code>, solving both axes cleanly at once.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'graph-representations-tradeoffs',
      number: '8.2.2',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--border-strong)', padding: '0.55rem 0.78rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--text)' }}>
                  Why Start Here? Modeling Networks, Maps &amp; Dependencies
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Road maps, social graphs, and build pipelines are all graphs{' '}
                  <MathFormula tex="G = (V, E)" />, where <strong>V</strong> is the set of vertices
                  (nodes like intersections or packages) and <strong>E</strong> is the set of edges
                  (directed or undirected links). A graph is <strong>sparse</strong> when most
                  vertices have only a few neighbors (e.g., 1M intersections with ~4 roads each), and{' '}
                  <strong>dense</strong> when nearly every pair connects (
                  <MathFormula tex="|E| \approx |V|^2" />).
                </p>
              </div>
              <GraphRepresentationsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Edge List (MST) &amp; Compressed Sparse Row (CSR) Bridge
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Kruskal&apos;s MST</strong> sorts all edges by weight, and{' '}
                      <strong>Bellman-Ford</strong> relaxes all edges—both prefer a flat{' '}
                      <strong>Edge List</strong> (<MathFormula tex="O(E)" />). For static read-heavy
                      graphs, <strong>Compressed Sparse Row (CSR)</strong> (Ch 12) packs all
                      neighbor IDs into one flat <code>col_idx[E]</code> array indexed by{' '}
                      <code>row_ptr[V+1]</code>—removing <MathFormula tex="V" /> heap allocations.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the exact same 4-vertex, 5-edge graph across all four columns above to see
                why no single memory layout wins every workload. Column 2 (Adjacency Matrix) gives
                you instant <MathFormula tex="O(1)" /> edge checks—just read cell{' '}
                <code>M[u][v]</code>—so it shines for small dense graphs (roughly{' '}
                <MathFormula tex="V \le 5{,}000" />), Floyd-Warshall, or SIMD bitset operations. Its
                weakness shows up the moment a graph is sparse: asking for vertex <code>3</code>&apos;s
                neighbors forces you to scan an entire row of infinity cells.
              </p>
              <p>
                Column 3 (Adjacency List) fixes that waste by storing only the edges that actually
                exist, dropping space to <MathFormula tex="O(V + E)" /> and neighbor iteration to{' '}
                <MathFormula tex="O(\deg(u))" />—the natural home for BFS, DFS, and Dijkstra.
                Finally, Column 4 (Edge List) drops even the per-vertex grouping and stores a flat
                list of <code>(u, v, w)</code> tuples in <MathFormula tex="O(E)" /> space, which is
                ideal when an algorithm like Kruskal&apos;s Minimum Spanning Tree wants to sort
                every edge globally by weight or when Bellman-Ford sweeps through every edge in
                turn.
              </p>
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
            <>
              <p>
                Because the chart above uses a logarithmic scale, every equal step to the right
                represents a <strong>tenfold</strong> jump in memory—so do not let the bars fool
                your eye. The green Edge List bar stores 4 million compact 12-byte tuples in a
                single flat array for 48 MB, and the blue Adjacency List adds per-vertex headers and
                small allocation slack to land around 88 MB. Both fit effortlessly inside a modest
                laptop&apos;s RAM.
              </p>
              <p>
                Now look at the bottom two bars. Even if you strip away edge weights and pack a
                single bit per possible pair of vertices, a million squared bits still adds up to{' '}
                <MathFormula tex="(10^6)^2 / 8 = 125\text{ GB}" />—and 99.9996% of those bits are
                zeros! Switching to 4-byte <code>i32</code> weights pushes the matrix straight to
                4 TB, causing an instant out-of-memory crash. Always multiply{' '}
                <MathFormula tex="|V|^2 \times \text{cell\_bytes}" /> in your head before ever
                allocating an Adjacency Matrix.
              </p>
            </>
          ),
        },
        {
          id: 'check-graph-representations',
          title: 'Diagnostic Check: Choosing a Graph Representation',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.2.2',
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
            <>
              <p>
                Road networks are classic sparse graphs: two million intersections with only about
                2.5 outgoing segments each make an Adjacency Matrix hopelessly huge, while an Edge
                List would force Dijkstra to rescan millions of unrelated streets on every pop. An
                Adjacency List hits the sweet spot at <MathFormula tex="O(V + E)" /> space.
              </p>
              <p>
                When the map is loaded once as a static snapshot, you can take this one step
                further with <strong>Compressed Sparse Row (CSR)</strong> (covered in{' '}
                <strong>Chapter 12</strong>): two flat arrays—<code>row_ptr[V+1]</code> marking
                where each vertex&apos;s slice begins and <code>col_idx[E]</code> packing all
                neighbor IDs contiguously—eliminate millions of separate heap allocations.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'disjoint-set-union-find',
      number: '8.2.3',
      title: 'Disjoint-Set Union (Union-Find): Rank & Path Compression',
      summary:
        'Dynamic equivalence classes under find and union, naive O(n) skew chains, Union by Rank/Size, iterative Path Compression, and Tarjan O(alpha(n)) inverse Ackermann bound.',
      depth: 'internals',
      prerequisites: ['Section 8.2.2 (Graph Connectivity)'],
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Why Start Here? Dynamic Groups &amp; Equivalence Classes
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Suppose you wire servers together one cable at a time and ask: <em>are A and B
                  already in the same network, or will this cable create a redundant loop?</em> A{' '}
                  <strong>Disjoint-Set Union (DSU / Union-Find)</strong> partitions{' '}
                  <MathFormula tex="\{0, \dots, n-1\}" /> into non-overlapping{' '}
                  <strong>equivalence classes</strong> (groups where every member counts as
                  connected, such as <code>&#123;0, 1, 2&#125;</code> and{' '}
                  <code>&#123;3, 4&#125;</code>). Each group is one parent-pointer tree:
                  <code>find(x)</code> returns its group&apos;s canonical root, and{' '}
                  <code>union(u, v)</code> merges two groups (or flags a cycle if they already share
                  a root).
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Union by Rank/Size + Path Compression: O(α(n))
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Union by Rank/Size</strong> hangs the shallower/smaller tree under the
                      deeper/larger root (keeping height <MathFormula tex="\le \log_2 n" />).{' '}
                      <strong>Path Compression</strong> rewires every visited node straight to the
                      root during <code>find</code>. Together, Tarjan (1975) proved{' '}
                      <MathFormula tex="O(\alpha(n))" /> amortized time, where the{' '}
                      <strong>inverse Ackermann function</strong> <MathFormula tex="\alpha(n)" />{' '}
                      grows so absurdly slowly that <MathFormula tex="\alpha(n) \le 4" /> for every{' '}
                      <MathFormula tex="n \le 2^{65536}" /> (vastly larger than atoms in the
                      universe).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how little machinery DSU needs to answer dynamic connectivity queries in
                effectively constant time. Every element starts as its own singleton group, pointing
                to itself as root. Whenever two elements merge, the only danger is creating a tall
                skewed stick like the red warning box describes—where walking upward to the root
                turns into a linked-list scan.
              </p>
              <p>
                Combining two three-line rules eliminates that stick permanently. First,{' '}
                <strong>union by rank</strong> (or size) ensures trees grow shallow by always
                attaching the smaller tree under the larger one. Note why it is called{' '}
                <em>rank</em> and not <em>height</em>: once path compression starts flattening
                branches underneath, the true height drops, so <code>rank</code> remains an upper
                bound that only increments by 1 when two equal-rank roots merge.
              </p>
              <p>
                Second, <strong>path compression</strong> flattens every path you walk during{' '}
                <code>find(x)</code> so future lookups jump straight to the root in one hop.
                Skipping union by rank and keeping only compression still works, though Tarjan and
                van Leeuwen (1984) proved its worst case softens to{' '}
                <MathFormula tex="\Theta(m \log_{1 + m/n} n)" />—keeping both rules costs just three
                lines and locks in <MathFormula tex="O(\alpha(n))" />.
              </p>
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
                Step through the Rust implementation above with an eye on cache behavior. Standard
                textbooks allocate two separate arrays—one for <code>parent</code> and one for{' '}
                <code>size</code> or <code>rank</code>—meaning every <code>union</code> touches two
                different cache lines. By storing <code>-size</code> at every root and a
                non-negative parent index at every non-root, this single <code>Vec&lt;isize&gt;</code>{' '}
                cuts memory in half and keeps the entire lookup hot in L1D cache. Just watch the
                flipped sign in <code>union</code>: because <code>-4 &lt; -2</code>, the comparison{' '}
                <code>parent[ra] &gt; parent[rb]</code> detects when <code>ra</code> is the{' '}
                <em>smaller</em> set and swaps it into <code>rb</code>.
              </p>
              <p>
                Also look at the two-pass iterative loop inside <code>find()</code>. First it walks
                to the root; second it walks the same path again rewriting every pointer straight to{' '}
                <code>root</code>. An even tighter single-pass variant called{' '}
                <strong>path halving</strong> rewires every node to its grandparent in one loop,
                achieving the exact same <MathFormula tex="O(\alpha(n))" /> bound with fewer memory
                writes.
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
          tag: 'Retrieval Check · Section 8.2.3',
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
            <>
              <p>
                Read negative entries as your signposts: <code>parent[0] = -4</code> marks a root
                holding 4 nodes, and <code>parent[4] = -2</code> marks a second root holding 2
                nodes. Follow <code>find(2)</code> step by step from <code>2 → 1 → 0</code>, and
                notice how path compression flattens <code>parent[2]</code> directly to{' '}
                <code>0</code> on the way back.
              </p>
              <p>
                Then double-check the negative-size comparison during <code>union</code>: a larger
                component stores a <em>more negative</em> number (<code>-4 &lt; -2</code>), so root{' '}
                <code>4</code> attaches beneath root <code>0</code>, never the other way around.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-production-sizing-and-lab',
      number: '8.2.4',
      title: 'Production Internals, Hardware Walls & Interactive POE Lab',
      summary:
        'Hardware cache-line walls (L1D/LLC misses), 2024-2026 concurrent/wait-free DSU & d-ary heap/ART/CSR bridges, production perf diagnostics, and Step-0 POE Interactive Lab.',
      depth: 'sota',
      prerequisites: ['Section 8.1.2', 'Section 8.2.1', 'Section 8.2.2', 'Section 8.2.3'],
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
                  <code>{`// 1. Binary Heap (2 children) -> 4-ary / 8-ary Heap (Ch 9): packs 8 children in 1x 64 B line (2x fewer LLC misses!)
// 2. Pointer Prefix Trie -> Adaptive Radix Tree (ART, Ch 7): Node4/16/48/256 + SIMD 16-byte compare
// 3. Vec<Vec<Edge>> -> Compressed Sparse Row (CSR, Ch 12): 2 flat arrays row_ptr[V+1] + col_idx[E]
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
                Every foundational structure you mastered in Chapter 8 hits the same physical wall
                in production: modern CPUs fetch memory in 64-byte cache lines, not individual
                fields. Read the three-line bridge in the code block as your roadmap forward. First,{' '}
                <strong>Chapter 9</strong> widens the Binary Heap into <strong>4-ary and 8-ary
                heaps</strong>—packing all children of a node into one 64-byte line to halve tree
                height and slash <strong>Last-Level Cache (LLC)</strong> misses—alongside{' '}
                <strong>timing wheels</strong> that bucket future timer events for{' '}
                <MathFormula tex="O(1)" /> timer ticks.
              </p>
              <p>
                Second, <strong>Chapter 7</strong> upgrades Pointer and Radix Tries into{' '}
                <strong>Adaptive Radix Trees (ART)</strong>, sizing each node dynamically across{' '}
                <code>Node4</code>, <code>Node16</code> (with <strong>SIMD</strong> 16-byte
                scans), <code>Node48</code>, and <code>Node256</code> so nodes stay compact inside{' '}
                <strong>Level-1 Data Cache (L1D)</strong>. Third, <strong>Chapter 12</strong>{' '}
                flattens nested adjacency lists into <strong>Compressed Sparse Row (CSR)</strong>—two
                contiguous arrays, <code>row_ptr[V+1]</code> for vertex offsets and{' '}
                <code>col_idx[E]</code> for packed neighbor IDs—ready for zero-copy memory-mapped
                analytics.
              </p>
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
            <>
              <p>
                Work through all four presets in order and resist peeking ahead: commit to a{' '}
                <strong>Step 1 (Predict)</strong> button before clicking <strong>Next</strong> to
                reveal <strong>Observe</strong> and <strong>Explain</strong>. Making a concrete
                prediction first—even when you guess wrong—forces your brain to update the exact
                mental rule that slipped.
              </p>
              <p>
                Pay special attention to the array strips underneath Presets 1, 2, and 4: watch why
                Floyd&apos;s <code>build_heap</code> skips every leaf and begins at{' '}
                <code>floor(n/2) - 1</code>, how Radix compression collapses <code>o → o → n</code>{' '}
                into one edge label <code>&quot;oon&quot;</code>, and how <code>find(3)</code>{' '}
                flattens <code>parent[3]</code> straight to <code>0</code>.
              </p>
            </>
          ),
        },
        {
          id: 'check-sota-synthesis-ch7',
          title: 'Diagnostic Check: Hardware Cache Walls & Concurrent SOTA Trade-offs',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.2.4',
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
            <>
              <p>
                Nice work finishing Chapter 8! You now hold the complete foundational toolkit—from
                implicit array heaps and Floyd&apos;s linear-time proof through Radix Tries, graph
                memory trade-offs, and near-constant Disjoint-Set Union.
              </p>
              <p>
                Next up, <strong>Chapter 9</strong> tunes heaps for 64-byte cache lines with{' '}
                <MathFormula tex="d" />-ary heaps and adds Fenwick/Segment trees for range queries,
                while <strong>Chapter 12</strong> introduces <strong>Compressed Sparse Row (CSR)</strong>{' '}
                graphs—packing vertex offsets into <code>row_ptr[V+1]</code> and contiguous neighbor
                IDs into <code>col_idx[E]</code>—for large-scale static analytics.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
