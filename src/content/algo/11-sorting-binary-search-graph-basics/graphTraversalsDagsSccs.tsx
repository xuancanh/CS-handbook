import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { SortingAndGraphTraversalLab } from './labs/SortingAndGraphTraversalLab';

function GraphRepresentationsSvg() {
  const layouts = [
    {
      title: '1. Adjacency Matrix',
      space: 'Theta(V^2) space',
      tone: 'warn' as const,
      line1: 'O(1) edge lookup A[u][v],',
      line2: 'but Theta(V^2) scan & RAM;',
      line3: '1M nodes = 1 TB bit/byte grid.',
    },
    {
      title: '2. Adjacency List (Vec/Ptr)',
      space: 'Theta(V + E) space',
      tone: 'accent' as const,
      line1: 'Compact for sparse graphs,',
      line2: 'O(deg(u)) neighbor walk; each',
      line3: 'vertex list is a heap pointer.',
    },
    {
      title: '3. Compressed Sparse Row (CSR)',
      space: 'Theta(V + E) · Contiguous',
      tone: 'ok' as const,
      line1: 'offsets[V+1] slices flat',
      line2: 'edges[E] array: zero pointer',
      line3: 'chasing, CPU cache-line fast.',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Adjacency Matrix, Adjacency List, and Compressed Sparse Row (CSR) graph memory layouts"
    >
      <rect x="10" y="8" width="820" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Graph Memory Layouts: Sparse Asymptotics vs. Central Processing Unit (CPU) Cache Locality
      </text>

      {layouts.map((l, idx) => {
        const x = 24 + idx * 268;
        const color = `var(--${l.tone})`;
        const soft = `var(--${l.tone}-soft)`;
        const border = `var(--${l.tone}-border)`;
        return (
          <g key={l.title} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="256" height="122" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x="14" y="22" fontSize="11" fontWeight="700" fill={color}>
              {l.title}
            </text>
            <rect x="12" y="32" width="232" height="22" rx="4" fill="var(--bg-elevated)" stroke={border} />
            <text x="128" y="47" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              {l.space}
            </text>
            <text x="14" y="74" fontSize="9.8" fill="var(--text-secondary)">
              {l.line1}
            </text>
            <text x="14" y="90" fontSize="9.8" fill="var(--text-secondary)">
              {l.line2}
            </text>
            <text x="14" y="106" fontSize="9.8" fill="var(--text-secondary)">
              {l.line3}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function BfsLayersSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Breadth-First Search expanding concentric shortest-hop distance layers d = 0, 1, 2 from source S using a First-In First-Out (FIFO) queue"
    >
      <defs>
        <marker id="bfs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Breadth-First Search (BFS): First-In, First-Out (FIFO) Queue &amp; Concentric Distance Waves
      </text>

      {/* Layer bands */}
      <rect x="28" y="46" width="120" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="88" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Layer d = 0
      </text>

      <rect x="176" y="46" width="150" height="122" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="251" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Layer d = 1
      </text>

      <rect x="354" y="46" width="160" height="122" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="434" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Layer d = 2
      </text>

      {/* Edges */}
      <line x1="108" y1="114" x2="225" y2="90" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bfs-arr)" />
      <line x1="108" y1="114" x2="225" y2="140" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bfs-arr)" />
      <line x1="271" y1="90" x2="408" y2="90" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bfs-arr)" />
      <line x1="271" y1="140" x2="408" y2="140" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bfs-arr)" />

      {/* Nodes */}
      <circle cx="88" cy="114" r="20" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="88" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">S</text>

      <circle cx="251" cy="90" r="18" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="251" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">A</text>

      <circle cx="251" cy="140" r="18" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="251" y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B</text>

      <circle cx="434" cy="90" r="18" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="2" />
      <text x="434" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">C</text>

      <circle cx="434" cy="140" r="18" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="2" />
      <text x="434" y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">D</text>

      {/* Queue Invariant Panel */}
      <rect x="536" y="46" width="276" height="122" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="550" y="68" fontSize="11" fontWeight="700" fill="var(--text)">
        FIFO Queue Monotonicity
      </text>
      <text x="550" y="88" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Q = [d=k ... | d=k+1 ...]
      </text>
      <text x="550" y="108" fontSize="9.6" fill="var(--text-secondary)">
        1. Distances in Q never decrease
      </text>
      <text x="550" y="126" fontSize="9.6" fill="var(--text-secondary)">
        2. At most 2 adjacent levels coexist
      </text>
      <text x="550" y="144" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        3. Mark visited ON ENQUEUE!
      </text>
    </svg>
  );
}

function BipartiteColoringSvg() {
  return (
    <svg
      viewBox="0 0 840 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a 2-colorable bipartite even cycle versus a non-bipartite odd cycle with a same-color edge conflict"
    >
      <rect x="10" y="8" width="820" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        BFS 2-Coloring Theorem: Bipartite Graph &lt;=&gt; Zero Odd-Length Cycles
      </text>

      {/* Left: Bipartite */}
      <rect x="24" y="44" width="386" height="126" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="40" y="64" fontSize="11" fontWeight="700" fill="var(--ok)">
        A. Bipartite Even Cycle (2-Colorable)
      </text>
      <line x1="120" y1="90" x2="270" y2="90" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="270" y1="90" x2="270" y2="140" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="270" y1="140" x2="120" y2="140" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="120" y1="140" x2="120" y2="90" stroke="var(--border-strong)" strokeWidth="1.8" />

      <circle cx="120" cy="90" r="16" fill="var(--accent)" />
      <text x="120" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">0</text>
      <circle cx="270" cy="90" r="16" fill="var(--teal)" />
      <text x="270" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">1</text>
      <circle cx="270" cy="140" r="16" fill="var(--accent)" />
      <text x="270" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">0</text>
      <circle cx="120" cy="140" r="16" fill="var(--teal)" />
      <text x="120" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">1</text>

      <text x="342" y="118" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        No conflict!
      </text>

      {/* Right: Odd cycle */}
      <rect x="430" y="44" width="386" height="126" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="446" y="64" fontSize="11" fontWeight="700" fill="var(--danger)">
        B. Odd Cycle Conflict (color[u] == color[v])
      </text>
      <line x1="560" y1="86" x2="500" y2="144" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="560" y1="86" x2="620" y2="144" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="500" y1="144" x2="620" y2="144" stroke="var(--danger)" strokeWidth="2.8" />

      <circle cx="560" cy="86" r="16" fill="var(--accent)" />
      <text x="560" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">0</text>
      <circle cx="500" cy="144" r="16" fill="var(--teal)" />
      <text x="500" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">1</text>
      <circle cx="620" cy="144" r="16" fill="var(--teal)" />
      <text x="620" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">1</text>

      <text x="720" y="118" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1 == 1 =&gt; Odd Cycle!
      </text>
    </svg>
  );
}

function DfsParenthesisSvg() {
  return (
    <svg
      viewBox="0 0 840 188"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="DFS discovery and finish intervals [d[u], f[u]] forming properly nested parentheses without partial overlap"
    >
      <rect x="10" y="8" width="820" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Depth-First Search (DFS) Parenthesis Theorem: [d[u], f[u]] Intervals Never Partially Overlap
      </text>

      {/* Time axis 1..10 */}
      {Array.from({ length: 10 }, (_, idx) => {
        const t = idx + 1;
        const x = 60 + idx * 78;
        return (
          <g key={t}>
            <line x1={x} y1="44" x2={x} y2="152" stroke="var(--border)" strokeDasharray="2 3" />
            <text x={x} y="168" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              t={t}
            </text>
          </g>
        );
      })}

      {/* Interval A [1, 10] */}
      <rect x="60" y="50" width="702" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="411" y="66" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        (A  d[A]=1 ... f[A]=10  A)  — ancestor of B, D, E, C
      </text>

      {/* Interval B [2, 7] and C [8, 9] */}
      <rect x="138" y="82" width="390" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="333" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        (B  [2, 7]  B)
      </text>
      <rect x="606" y="82" width="78" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="645" y="98" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        (C [8,9])
      </text>

      {/* Interval D [3, 6] and E [4, 5] */}
      <rect x="216" y="114" width="234" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="255" y="130" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        (D [3..6])
      </text>
      <rect x="294" y="118" width="78" height="16" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="333" y="129" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        E [4,5]
      </text>
    </svg>
  );
}

function TopoSortCompareSvg() {
  return (
    <svg
      viewBox="0 0 840 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Kahn's in-degree queue topological sort versus DFS reverse post-order finish times on a Directed Acyclic Graph (DAG)"
    >
      <rect x="10" y="8" width="820" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Topological Sort on Directed Acyclic Graphs (DAGs): Two Linear O(V + E) Duals
      </text>

      {/* Left: Kahn's Algorithm */}
      <rect x="24" y="46" width="386" height="124" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="40" y="68" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. Kahn’s Algorithm (In-Degree Queue)
      </text>
      <text x="40" y="88" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Push all u with in_deg[u] == 0 into FIFO / min-heap
      </text>
      <text x="40" y="108" fontSize="9.8" fill="var(--text-secondary)">
        Pop u -&gt; append u -&gt; decrement in_deg[v] for u-&gt;v
      </text>
      <text x="40" y="128" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        + Detects cycle automatically if emitted &lt; |V|
      </text>
      <text x="40" y="148" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        + Min-heap gives lexicographically smallest order / parallel waves!
      </text>

      {/* Right: DFS Reverse Post-Order */}
      <rect x="430" y="46" width="386" height="124" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="446" y="68" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2. DFS Reverse Post-Order (Finish Time f[u])
      </text>
      <text x="446" y="88" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Every DAG edge u -&gt; v satisfies f[u] &gt; f[v]
      </text>
      <text x="446" y="108" fontSize="9.8" fill="var(--text-secondary)">
        Push u onto result list when turning BLACK, then reverse()
      </text>
      <text x="446" y="128" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        ! Must explicitly reject GRAY back-edges during DFS
      </text>
      <text x="446" y="148" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        + Foundation of Kosaraju’s 2-pass SCC ordering
      </text>
    </svg>
  );
}

function CondensationDagSvg() {
  return (
    <svg
      viewBox="0 0 840 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Collapsing Strongly Connected Components (SCCs) of a directed graph into a Condensed Directed Acyclic Graph (DAG)"
    >
      <defs>
        <marker id="cond-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Strongly Connected Components (SCCs): Every Directed Graph Collapses to a Condensation DAG
      </text>

      {/* Left: Cyclic Graph */}
      <rect x="24" y="46" width="376" height="124" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="66" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Original Directed Graph G (Mutually Reachable Clusters)
      </text>
      <rect x="44" y="82" width="136" height="68" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="4 2" />
      <text x="112" y="108" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        C1: 0 -&gt; 1 -&gt; 2 -&gt; 0
      </text>
      <text x="112" y="128" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        (3-node SCC)
      </text>

      <line x1="180" y1="116" x2="228" y2="116" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#cond-arr)" />

      <rect x="234" y="82" width="146" height="68" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeDasharray="4 2" />
      <text x="307" y="108" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        C2: 3 -&gt; 4 -&gt; 5 -&gt; 3
      </text>
      <text x="307" y="128" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        (sink SCC)
      </text>

      {/* Right: Kosaraju vs Tarjan */}
      <rect x="420" y="46" width="396" height="124" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="436" y="68" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Kosaraju (2 Passes) vs. Tarjan (1 Pass) — Both O(V + E)
      </text>
      <text x="436" y="90" fontSize="9.8" fill="var(--text-secondary)">
        1. Kosaraju: DFS on G records finish order; DFS on transpose G^T in
      </text>
      <text x="436" y="105" fontSize="9.8" fill="var(--text-secondary)">
        decreasing finish order peels off source SCCs of G^T (topological!).
      </text>
      <text x="436" y="127" fontSize="9.8" fill="var(--text-secondary)">
        2. Tarjan: Single DFS tracks low[u] on an active stack; pops SCC
      </text>
      <text x="436" y="142" fontSize="9.8" fill="var(--text-secondary)">
        when low[u] == disc[u] (outputs SCCs in reverse topological order).
      </text>
    </svg>
  );
}

function BridgesAndArticulationSvg() {
  return (
    <svg
      viewBox="0 0 840 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Undirected Bridges (low[v] > disc[u]) and Articulation Points (low[v] >= disc[u]) marking Single Points of Failure (SPOFs)"
    >
      <rect x="10" y="8" width="820" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Undirected Bridges &amp; Articulation Points: Single Point of Failure (SPOF) Rules
      </text>

      {/* Diagram */}
      <line x1="80" y1="84" x2="170" y2="114" stroke="var(--accent)" strokeWidth="2" />
      <line x1="80" y1="144" x2="170" y2="114" stroke="var(--accent)" strokeWidth="2" />
      <line x1="80" y1="84" x2="80" y2="144" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 2" />

      <line x1="170" y1="114" x2="310" y2="114" stroke="var(--danger)" strokeWidth="3.2" />

      <line x1="310" y1="114" x2="395" y2="84" stroke="var(--accent)" strokeWidth="2" />
      <line x1="310" y1="114" x2="395" y2="144" stroke="var(--accent)" strokeWidth="2" />
      <line x1="395" y1="84" x2="395" y2="144" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 2" />

      <rect x="200" y="84" width="80" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="240" y="98" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        BRIDGE (u, v)
      </text>

      {[
        { x: 80, y: 84, lbl: '1' },
        { x: 80, y: 144, lbl: '2' },
        { x: 170, y: 114, lbl: 'u', ap: true },
        { x: 310, y: 114, lbl: 'v', ap: true },
        { x: 395, y: 84, lbl: '4' },
        { x: 395, y: 144, lbl: '5' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle
            cx={n.x}
            cy={n.y}
            r="16"
            fill={n.ap ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
            stroke={n.ap ? 'var(--warn)' : 'var(--accent)'}
            strokeWidth={n.ap ? 2.4 : 1.7}
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      {/* Rules panel */}
      <rect x="444" y="46" width="372" height="124" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="460" y="68" fontSize="10.8" fontWeight="700" fill="var(--text)">
        DFS Tree Edge (u -&gt; v) Lowlink Thresholds
      </text>
      <text x="460" y="92" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Bridge: low[v] &gt; disc[u]
      </text>
      <text x="460" y="108" fontSize="9.5" fill="var(--text-secondary)">
        Subtree of v cannot reach u or any ancestor of u without (u, v).
      </text>
      <text x="460" y="132" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Articulation Point: low[v] &gt;= disc[u] (non-root)
      </text>
      <text x="460" y="148" fontSize="9.5" fill="var(--text-secondary)">
        Or DFS root u has &gt;= 2 distinct DFS tree children.
      </text>
    </svg>
  );
}

const TARJAN_SCC_PYTHON = `def tarjan_scc(adj: list[list[int]]) -> list[list[int]]:
    n = len(adj)
    disc, low = [-1] * n, [0] * n
    on_stack = [False] * n
    stack, sccs, timer = [], [], 0

    def dfs(u: int) -> None:
        nonlocal timer
        disc[u] = low[u] = timer
        timer += 1
        stack.append(u)
        on_stack[u] = True

        for v in adj[u]:
            if disc[v] == -1:          # Tree edge
                dfs(v)
                low[u] = min(low[u], low[v])
            elif on_stack[v]:          # Back/cross edge INSIDE active SCC stack
                low[u] = min(low[u], disc[v])

        if low[u] == disc[u]:          # u is the root of a complete SCC
            comp = []
            while True:
                w = stack.pop()
                on_stack[w] = False
                comp.append(w)
                if w == u:
                    break
            sccs.append(comp)

    for i in range(n):
        if disc[i] == -1:
            dfs(i)
    return sccs`;

export const graphTraversalsDagsSccsTopic: Topic = {
  id: 'graph-traversals-dags-sccs',
  number: '1.2',
  title: 'Fundamental Graph Traversals, DAGs, SCCs & Connectivity',
  summary:
    'Master graph memory layouts (Matrix, Adjacency List, CSR), Breadth-First Search (BFS) shortest hops and bipartiteness, Depth-First Search (DFS) timestamps and edge classification, DAG Topological Sort (Kahn vs. DFS), Tarjan vs. Kosaraju Strongly Connected Components (SCCs), undirected Bridges & Articulation Points, and production applications.',
  status: 'ready',
  sections: [
    {
      id: 'graph-representations-bfs-bipartite',
      number: '1.2.1',
      title: 'Graph Representations, Breadth-First Search (BFS) & Bipartiteness',
      depth: 'concept',
      summary:
        'Compare Adjacency Matrix, Adjacency List, and Compressed Sparse Row (CSR) layouts; trace Breadth-First Search (BFS) shortest-hop waves and 2-coloring bipartiteness tests.',
      prerequisites: ['Topic 1.1 (Asymptotics & Word-RAM)'],
      terms: ['Compressed Sparse Row (CSR)', 'Breadth-First Search (BFS)', 'Bipartite 2-Coloring'],
      slides: [
        {
          id: 'graph-memory-layouts',
          title: 'Graph Memory Layouts: Matrix, Adjacency List & Compressed Sparse Row (CSR)',
          subtitle: 'Choosing Theta(V^2) lookup vs. Theta(V + E) pointer lists vs. flat cache-friendly CSR offsets',
          tag: 'Concept · Graph Storage',
          fragments: 2,
          takeaway:
            'Sparse real-world graphs (E << V^2) require Theta(V + E) Adjacency Lists or flat Compressed Sparse Row (CSR) arrays to avoid quadratic memory blowup and pointer-chasing cache misses.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <GraphRepresentationsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Real Graphs Are Sparse</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Social networks, dependency graphs, and road maps have average degree{' '}
                      <MathFormula tex="d \in [3, 50]" /> even when <MathFormula tex="V = 10^8" />. An Adjacency Matrix
                      wastes <MathFormula tex="99.999\%" /> of memory on zeros, whereas Adjacency Lists and CSR store
                      only present edges in <MathFormula tex="\Theta(V + E)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Compressed Sparse Row (CSR) Mechanics
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Static engines pack all neighbors contiguously in <code>edges[0..E)</code> and index vertex{' '}
                      <code>u</code>’s slice via <code>edges[offsets[u] .. offsets[u + 1])</code>. Iterating{' '}
                      <code>u</code>’s neighbors hits sequential 64-byte cache lines with zero allocator overhead.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Rule of thumb: use dynamic vector-of-vectors (<code>Vec&lt;Vec&lt;usize&gt;&gt;</code>) while building
                or mutating a graph, and convert to CSR when running read-heavy traversals or parallel analytics.
              </p>
            </>
          ),
          terms: ['Compressed Sparse Row (CSR)'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.), Ch. 20.1: Representations of Graphs',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'bfs-fifo-shortest-hops',
          title: 'Breadth-First Search (BFS): FIFO Frontier & Unweighted Shortest Hops',
          subtitle: 'Expanding vertices strictly by hop distance d[v] in O(V + E) time',
          tag: 'Concept · Shortest Hops',
          fragments: 2,
          takeaway:
            'BFS discovers every reachable vertex at its exact minimum hop count d[v] = delta(s, v) in O(V + E), provided vertices are marked visited when enqueued—not when dequeued.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BfsLayersSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Shortest-Path Invariant</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because the First-In, First-Out (<strong>FIFO</strong>) queue processes all distance-
                      <MathFormula tex="k" /> vertices before any distance-<MathFormula tex="(k+1)" /> vertex, the first
                      time edge <MathFormula tex="(u, v)" /> discovers an unvisited vertex <code>v</code>, its distance{' '}
                      <code>d[v] = d[u] + 1</code> is provably minimal across all unweighted paths from{' '}
                      <code>s</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="Marking Visited on Dequeue (Classic Bug)">
                    If you set <code>visited[v] = true</code> when popping <code>v</code> instead of when pushing{' '}
                    <code>v</code>, multiple neighbors at layer <MathFormula tex="k" /> push <code>v</code> repeatedly—causing{' '}
                    <MathFormula tex="O(E)" /> duplicate queue entries or exponential blowup in grid/DAG searches!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Tracking <code>parent[v] = u</code> on discovery yields a shortest-path BFS tree in{' '}
                <MathFormula tex="O(V)" /> space so you can reconstruct any minimum-hop path backward from destination
                to source.
              </p>
            </>
          ),
          terms: ['Breadth-First Search (BFS)'],
          references: [
            {
              label: 'The Shortest Path Through a Maze',
              authors: 'Moore, E. F.',
              venue: 'Proceedings of an International Symposium on the Theory of Switching, Harvard University Press',
              year: 1959,
            },
          ],
        },
        {
          id: 'bfs-bipartite-2-coloring',
          title: 'BFS Bipartite 2-Coloring & Odd-Cycle Witnessing',
          subtitle: 'Partitioning vertices into two independent sets with zero intra-set edges in O(V + E)',
          tag: 'Concept · Bipartiteness',
          fragments: 2,
          takeaway:
            'A graph is bipartite (2-colorable) if and only if it contains no odd-length cycle; BFS verifies this in O(V + E) by alternating colors 0/1 across layers and flagging same-color edges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BipartiteColoringSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Alternating Layer Parity</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Assign <code>color[u] = d[u] % 2</code> on every connected component (remembering disconnected
                      components!). Every tree edge connects parity <code>0</code> to parity <code>1</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Odd-Cycle Certificate
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If an already-colored neighbor <code>v</code> satisfies <code>color[u] == color[v]</code>, walking
                      up their BFS tree ancestors to their Lowest Common Ancestor (LCA) yields an explicit odd cycle
                      witness!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Bipartiteness is the prerequisite test for worker-to-task matching, conflict-free 2-partitioning (e.g.,
                two-group graph coloring), and Hopcroft–Karp maximum bipartite matching.
              </p>
            </>
          ),
          terms: ['Bipartite 2-Coloring'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.), Ch. 20.2: Breadth-First Search',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-bfs-bipartite',
          title: 'Diagnostic Check: BFS Queue Invariant & Visited Timing',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.1',
          takeaway:
            'Marking visited at enqueue time guarantees every vertex enters the FIFO queue at most once, preserving O(V + E) time and O(V) queue memory.',
          visual: (
            <CheckQuestion
              scenario="An engineer writes a Breadth-First Search (BFS) over a 10,000-node layered diamond graph (each layer has 100 nodes connected all-to-all to the next layer) and places `visited[u] = true` right after `u = queue.pop()` instead of right before `queue.push(v)`."
              prompt="What is the direct consequence on correctness and runtime?"
              options={[
                {
                  id: 'a',
                  label: 'No effect: both placements visit each vertex once and take O(V + E)',
                  detail: 'The FIFO queue deduplicates identical vertex IDs automatically.',
                },
                {
                  id: 'b',
                  label: 'BFS computes wrong shortest-hop distances on all unweighted graphs',
                  detail: 'Distances become non-monotonic across layers.',
                },
                {
                  id: 'c',
                  label: 'The same unvisited vertex gets pushed repeatedly by multiple parents, inflating queue work',
                  detail: 'Wait until pop leaves visited[v] == false while all layer-k parents scan v.',
                },
                {
                  id: 'd',
                  label: 'BFS turns into Depth-First Search (DFS) and loses layer order',
                  detail: 'Late marking reverses FIFO into LIFO ordering.',
                },
              ]}
              correctId="c"
              explanation="While layer k is processed, node v in layer k+1 has not been popped yet, so visited[v] remains false. Every parent in layer k pushes another copy of v into the queue (100 copies per node here, or O(E) overall—and worse if adjacency checks aren't deduplicated). Marking visited[v] = true at enqueue time bounds queue pushes to <= V."
            />
          ),
          notes: (
            <>
              <p>
                Always set <code>visited[v] = true</code> (or <code>dist[v] = dist[u] + 1</code> from sentinel{' '}
                <code>-1</code>) immediately before <code>queue.push(v)</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dfs-timestamps-edge-classification-toposort',
      number: '1.2.2',
      title: 'Depth-First Search (DFS) Timestamps, Edge Classification & DAG Topological Sort',
      depth: 'mechanism',
      summary:
        'Master Depth-First Search (DFS) discovery/finish timestamps (d[u], f[u]) and the Parenthesis Theorem, classify Tree/Back/Forward/Cross edges via StateTrace, and compare Kahn’s in-degree queue against DFS reverse post-order Topological Sort on Directed Acyclic Graphs (DAGs).',
      prerequisites: ['Section 1.2.1 (Graph Representations & BFS)'],
      terms: ['DFS Discovery/Finish Timestamps', 'Back Edge (Cycle)', 'Kahn’s Topological Sort', 'Directed Acyclic Graph (DAG)'],
      slides: [
        {
          id: 'dfs-timestamps-parenthesis',
          title: 'Depth-First Search (DFS): Discovery/Finish Timestamps & Parenthesis Theorem',
          subtitle: 'Every vertex interval [d[u], f[u]] nests cleanly like balanced parentheses',
          tag: 'Mechanism · DFS Structure',
          fragments: 2,
          takeaway:
            'DFS assigns each vertex discovery time d[u] (turning GRAY) and finish time f[u] (turning BLACK) in [1..2V]; intervals [d[u], f[u]] and [d[v], f[v]] are either strictly disjoint or one nests inside the other.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DfsParenthesisSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Three-Color LIFO State Machine</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Following a Last-In, First-Out (<strong>LIFO</strong>) call stack: <code>WHITE</code> =
                      unvisited; <code>GRAY</code> = discovered at <code>d[u]</code> and currently active on the
                      recursion stack; <code>BLACK</code> = all outgoing edges finished at <code>f[u]</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Descendant Nesting Invariant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Vertex <code>v</code> is a proper descendant of <code>u</code> in the DFS forest{' '}
                      <strong>if and only if</strong>{' '}
                      <MathFormula tex="d[u] < d[v] < f[v] < f[u]" />. Time ranges never partially overlap!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In production code on deep graphs (<MathFormula tex="|V| = 10^6" /> linear chain), recursive DFS risks
                a C/Rust/Python stack overflow! Convert DFS to an explicit heap-allocated stack storing{' '}
                <code>(node, next_edge_idx)</code> frames to preserve exact discovery and finish timestamps safely.
              </p>
            </>
          ),
          terms: ['DFS Discovery/Finish Timestamps'],
          references: [
            {
              label: 'Depth-First Search and Linear Graph Algorithms',
              authors: 'Tarjan, R. E.',
              venue: 'SIAM Journal on Computing, 1(2), 146–160',
              year: 1972,
            },
          ],
        },
        {
          id: 'dfs-edge-classification-trace',
          title: 'DFS Edge Classification: Tree, Back (⇔ Cycle), Forward & Cross Edges',
          subtitle: 'Inspecting target color and (d, f) intervals classifies every directed edge in O(1)',
          tag: 'Mechanism · Edge Classification',
          fragments: 0,
          takeaway:
            'In a directed DFS, target color classifies every edge (u -> v): WHITE = Tree edge, GRAY = Back edge (if and only if a cycle exists!), BLACK with d[u] < d[v] = Forward edge, and BLACK with d[v] < d[u] = Cross edge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="DFS Edge Classification Trace from A (Neighbors: A:[B,C,D], B:[D], C:[E], D:[A,E], E:[])"
                columns={['DFS Event / Edge', 'Timestamp & Stack State', 'Transition']}
                steps={[
                  {
                    label: 'Tree A->B->D',
                    summary: 'A discovers B (WHITE -> Tree), B discovers D (WHITE -> Tree). Stack: [A, B, D].',
                    state: {
                      timestamps: 'A:[1,_]  B:[2,_]  D:[3,_]',
                      activeGrayStack: '[A, B, D]',
                      edgeClassified: 'A->B (Tree), B->D (Tree)',
                    },
                  },
                  {
                    label: 'Back D->A',
                    summary: 'From D, neighbor A is GRAY (on active stack) -> BACK EDGE! Proves cycle A->B->D->A.',
                    status: 'fault',
                    state: {
                      timestamps: 'A:[1,_]  B:[2,_]  D:[3,_]',
                      activeGrayStack: '[A, B, D]',
                      edgeClassified: 'D->A = BACK EDGE (GRAY target => cycle!)',
                    },
                  },
                  {
                    label: 'Tree D->E & Unwind',
                    summary: 'D explores E [4,5], then D finishes [3,6] and B finishes [2,7].',
                    state: {
                      timestamps: 'A:[1,_]  B:[2,7]  D:[3,6]  E:[4,5]',
                      activeGrayStack: '[A]',
                      edgeClassified: 'D->E (Tree)',
                    },
                  },
                  {
                    label: 'Cross C->E',
                    summary: 'A discovers C (d[C]=8). Edge C->E hits BLACK E with f[E]=5 < d[C]=8 -> CROSS EDGE!',
                    state: {
                      timestamps: 'A:[1,_]  C:[8,9]  E:[4,5]',
                      activeGrayStack: '[A]',
                      edgeClassified: 'C->E = CROSS EDGE (disjoint [4,5] < [8,9])',
                    },
                  },
                  {
                    label: 'Forward A->D',
                    summary: 'A inspects A->D: D is BLACK and d[A]=1 < d[D]=3 < f[D]=6 < f[A]=10 -> FORWARD EDGE!',
                    status: 'ok',
                    state: {
                      timestamps: 'A:[1,10]  B:[2,7]  C:[8,9]  D:[3,6]  E:[4,5]',
                      activeGrayStack: '[] (done)',
                      edgeClassified: 'A->D = FORWARD EDGE (nested descendant)',
                    },
                  },
                ]}
              />
              <Callout kind="invariant" title="Cycle Characterization Theorem">
                A directed graph <MathFormula tex="G" /> contains a directed cycle <strong>if and only if</strong> a DFS
                of <MathFormula tex="G" /> produces at least one <strong>Back edge</strong> (an edge to a{' '}
                <code>GRAY</code> ancestor). In undirected graphs, every non-tree edge to a visited node is a Back
                edge—there are no Forward or Cross edges!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how crucial the 3-color distinction (<code>GRAY</code> vs. <code>BLACK</code>) is for directed
                cycle detection: checking only a boolean <code>visited[]</code> would falsely treat the Cross edge{' '}
                <code>C → E</code> or Forward edge <code>A → D</code> as a cycle!
              </p>
            </>
          ),
          terms: ['Back Edge (Cycle)'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.), Ch. 20.3: Depth-First Search',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'topological-sort-kahn-vs-dfs',
          title: 'Topological Sort on DAGs: Kahn’s O(V + E) In-Degree Queue vs. DFS Post-Order',
          subtitle: 'Ordering all directed edges u → v left-to-right across dependency graphs',
          tag: 'Mechanism · DAG Ordering',
          fragments: 2,
          takeaway:
            'A directed graph has a topological ordering iff it is a Directed Acyclic Graph (DAG); Kahn’s in-degree queue exposes parallel execution waves and rejects cycles via count < V, while DFS reverse post-order orders vertices by decreasing finish time f[u].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TopoSortCompareSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Kahn Wins for Schedulers</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every batch popped from Kahn’s queue at the same wave has zero unresolved prerequisites, so build
                      systems and task runners execute all wave-<code>k</code> jobs in parallel. Replacing the FIFO
                      queue with a min-heap yields the unique lexicographically smallest valid order in{' '}
                      <MathFormula tex="O((V + E)\log V)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why DFS Reverse Post-Order Is Valid
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a Directed Acyclic Graph (<strong>DAG</strong>), there are zero Back edges. For every edge{' '}
                      <code>u → v</code>, whether <code>v</code> is discovered via Tree edge inside <code>u</code> or was
                      already <code>BLACK</code> before <code>u</code> reached it, <code>v</code> always finishes before{' '}
                      <code>u</code>: <MathFormula tex="f[u] &gt; f[v]" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Once a DAG is topologically sorted, longest paths, shortest paths (even with negative edge weights!), and
                path counting can all be solved in linear <MathFormula tex="O(V + E)" /> dynamic programming time by
                scanning vertices left-to-right.
              </p>
            </>
          ),
          terms: ['Kahn’s Topological Sort', 'Directed Acyclic Graph (DAG)'],
          references: [
            {
              label: 'Topological Sorting of Large Networks',
              authors: 'Kahn, A. B.',
              venue: 'Communications of the ACM, 5(11), 558–562',
              year: 1962,
            },
          ],
        },
        {
          id: 'check-dfs-toposort',
          title: 'Diagnostic Check: Directed DFS Edge Classification & Cycle Detection',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.2',
          takeaway:
            'Only an edge to a GRAY (currently active on stack) vertex indicates a directed cycle; edges to BLACK vertices are Forward (nested intervals) or Cross (disjoint intervals).',
          visual: (
            <CheckQuestion
              scenario="During a Depth-First Search (DFS) on a directed software package dependency graph, exploring edge u -> v finds vertex v already finished with discovery/finish timestamps [d[v], f[v]] = [4, 7], while the current vertex u was discovered at d[u] = 9."
              prompt="How must DFS classify edge u -> v, and does it prove a dependency cycle?"
              options={[
                {
                  id: 'a',
                  label: 'Back edge: v was visited earlier than u, proving a directed cycle',
                  detail: 'Any edge pointing to an earlier timestamp creates a cycle.',
                },
                {
                  id: 'b',
                  label: 'Cross edge: v is already BLACK with disjoint interval [4, 7] < d[u] = 9 (no cycle)',
                  detail: 'v finished before u even started, so v is not an ancestor of u.',
                },
                {
                  id: 'c',
                  label: 'Forward edge: u is an ancestor of v in the DFS tree',
                  detail: 'd[v] < d[u] implies v sits inside u’s subtree.',
                },
                {
                  id: 'd',
                  label: 'Tree edge: u becomes the new parent of v',
                  detail: 'DFS updates v’s discovery time to 10.',
                },
              ]}
              correctId="b"
              explanation="Because f[v] = 7 < d[u] = 9, vertex v turned BLACK completely before u was even discovered! Thus v is neither an ancestor nor a descendant of u—making u -> v a Cross edge (e.g., two modules sharing a common already-built utility library) with zero cycle."
            />
          ),
          notes: (
            <>
              <p>
                Contrast this with a Back edge where <code>v</code> is still <code>GRAY</code> (<code>d[v] &lt; d[u]</code>{' '}
                and <code>f[v]</code> is not yet assigned), and a Forward edge where <code>v</code> is{' '}
                <code>BLACK</code> with <code>d[u] &lt; d[v] &lt; f[v]</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sccs-bridges-spof-production',
      number: '1.2.3',
      title: 'Strongly Connected Components (SCCs), Bridges, SPOFs & Interactive Lab',
      depth: 'sota',
      summary:
        'Master Kosaraju’s 2-pass vs. Tarjan’s single-pass lowlink Strongly Connected Components (SCCs), undirected Bridges & Articulation Points for Single Point of Failure (SPOF) detection, Staff production applications, the Step-0 POE Lab, and concluding check.',
      prerequisites: ['Section 1.2.2 (DFS Timestamps, Edge Classification & DAGs)'],
      terms: ['Strongly Connected Component (SCC)', 'Tarjan Lowlink', 'Bridge & Articulation Point', 'Condensation DAG'],
      slides: [
        {
          id: 'scc-condensation-kosaraju',
          title: 'Strongly Connected Components (SCCs): Condensation DAG & Kosaraju’s 2-Pass',
          subtitle: 'Partitioning any directed graph into maximal mutually reachable subgraphs in O(V + E)',
          tag: 'SOTA · Graph Decomposition',
          fragments: 2,
          takeaway:
            'Contracting each Strongly Connected Component (SCC) into a super-vertex turns any directed graph into an acyclic Condensation DAG; Kosaraju’s 2-pass DFS extracts SCCs in topological order in O(V + E).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CondensationDagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Equivalence Relation &amp; Condensation</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Mutual reachability (<MathFormula tex="u \leadsto v \land v \leadsto u" />) partitions{' '}
                      <MathFormula tex="V" /> into disjoint Strongly Connected Components (<strong>SCCs</strong>). If
                      two SCCs had edges in both directions, they would merge into one—guaranteeing the collapsed{' '}
                      <strong>Condensation Graph</strong> is always a DAG!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Kosaraju Reverses the Graph
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Pass 1 on <MathFormula tex="G" /> guarantees a vertex in a <em>source</em> SCC finishes last
                      (highest <MathFormula tex="f[u]" />). In the transpose <MathFormula tex="G^T" />, that source SCC
                      becomes a <em>sink</em> SCC—so Pass 2 DFS from highest <MathFormula tex="f[u]" /> cannot escape
                      into any other SCC!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Kosaraju–Sharir is conceptually clean (~25 lines) when you already maintain both <MathFormula tex="G" />{' '}
                and <MathFormula tex="G^T" />. When building <MathFormula tex="G^T" /> costs too much memory on huge CSR
                graphs, Tarjan’s single-pass algorithm wins.
              </p>
            </>
          ),
          terms: ['Strongly Connected Component (SCC)', 'Condensation DAG'],
          references: [
            {
              label: 'A Strong-Connectivity Algorithm and Its Applications in Data Flow Analysis',
              authors: 'Sharir, M.',
              venue: 'Computers & Mathematics with Applications, 7(1), 67–72',
              year: 1981,
            },
          ],
        },
        {
          id: 'tarjan-single-pass-lowlink',
          title: 'Tarjan’s Single-Pass SCC Algorithm: Lowlink & On-Stack Invariant',
          subtitle: 'Finding all SCCs in one DFS traversal without constructing the transpose graph G^T',
          tag: 'SOTA · Tarjan Single-Pass',
          fragments: 0,
          takeaway:
            'Tarjan maintains disc[u] and low[u] (smallest discovery time reachable via subtree + one back/cross edge to an active stack node); whenever low[u] == disc[u], popping the stack down to u emits one complete SCC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Tarjan’s Single-Pass O(V + E) SCC Algorithm"
                filename="tarjan_scc.py"
                language="python"
                code={TARJAN_SCC_PYTHON}
                steps={[
                  {
                    title: 'Initialize discovery time & push stack',
                    lines: [9, 10, 11, 12],
                    tag: 'Entry',
                    explanation:
                      'Each vertex receives a monotonic discovery timestamp disc[u] and starts with low[u] = disc[u], pushed onto the active stack with on_stack[u] = True.',
                  },
                  {
                    title: 'Tree edge: propagate child lowlink',
                    lines: [15, 16, 17],
                    tag: 'Subtree Return',
                    explanation:
                      'For unvisited child v, recurse first and pull low[u] = min(low[u], low[v]). Any ancestor reachable from v’s subtree is also reachable from u.',
                  },
                  {
                    title: 'Critical on_stack[v] guard!',
                    lines: [18, 19],
                    tag: 'Key Invariant',
                    explanation:
                      'If v was already visited, ONLY update low[u] = min(low[u], disc[v]) when on_stack[v] is True! Ignoring already-popped SCCs prevents cross edges from corrupting low[u].',
                  },
                  {
                    title: 'Root check & SCC stack pop',
                    lines: [21, 22, 23, 24, 25, 26, 27, 28, 29],
                    tag: 'SCC Output',
                    explanation:
                      'When low[u] == disc[u], no node in u’s remaining stack subtree can reach higher than u. Popping down to u isolates one SCC in reverse topological order.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice line 19 uses <code>disc[v]</code> (not <code>low[v]</code>) on back edges: while both work for
                directed SCCs when <code>on_stack[v]</code> is checked, using <code>disc[v]</code> is mandatory for
                Articulation Points in undirected graphs so a vertex doesn’t transitively piggyback past a cut vertex!
              </p>
            </>
          ),
          terms: ['Tarjan Lowlink'],
          references: [
            {
              label: 'Depth-First Search and Linear Graph Algorithms',
              authors: 'Tarjan, R. E.',
              venue: 'SIAM Journal on Computing, 1(2), 146–160',
              year: 1972,
            },
          ],
        },
        {
          id: 'undirected-bridges-articulation-spof',
          title: 'Undirected Bridges & Articulation Points: Network SPOF Detection',
          subtitle: 'Identifying single links or routers whose failure partitions a connected topology',
          tag: 'SOTA · Connectivity & SPOFs',
          fragments: 2,
          takeaway:
            'In an undirected DFS (ignoring the immediate parent edge), tree edge (u, v) is a Bridge iff low[v] > disc[u], while non-root u is an Articulation Point iff some child v has low[v] >= disc[u].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BridgesAndArticulationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Strict &gt; vs. Non-Strict &gt;=</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For a <strong>Bridge</strong>, child <code>v</code> cannot even reach <code>u</code> itself via an
                      alternate path (<code>low[v] &gt; disc[u]</code>). For an <strong>Articulation Point</strong>{' '}
                      <code>u</code>, removing <code>u</code> disconnects <code>v</code>’s subtree even if a back edge
                      lands right on <code>u</code> (<code>low[v] &gt;= disc[u]</code>), with the special case that DFS
                      root needs <MathFormula tex="\ge 2" /> tree children.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="Parallel Multi-Edges Bug">
                    Never skip the parent using only <code>if v == parent: continue</code> on networks with redundant
                    dual fiber links between the same two routers! Track the incoming <strong>edge ID</strong> (
                    <code>if edge_id == parent_edge_id: continue</code>) so a parallel link is recognized as a valid
                    backup path (<MathFormula tex="\text{low}[v] \le \text{disc}[u]" />), not a false Single Point of
                    Failure (SPOF).
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Removing all bridges partitions an undirected graph into 2-edge-connected components (every pair of
                nodes has at least 2 edge-disjoint paths); removing articulation points decomposes it into biconnected
                components (blocks).
              </p>
            </>
          ),
          terms: ['Bridge & Articulation Point'],
          references: [
            {
              label: 'A Note on Finding the Bridges of a Graph',
              authors: 'Tarjan, R. E.',
              venue: 'Information Processing Letters, 2(6), 160–161',
              year: 1974,
            },
            {
              label: 'Algorithm 447: Efficient Algorithms for Graph Manipulation',
              authors: 'Hopcroft, J., & Tarjan, R.',
              venue: 'Communications of the ACM, 16(6), 372–378',
              year: 1973,
            },
          ],
        },
        {
          id: 'staff-applications-sota-graphs',
          title: 'Staff Applications: Build DAGs, 2-SAT Solvers, Direction-Optimizing BFS & SPOFs',
          subtitle: 'Directed Acyclic Graph (DAG) schedulers, Boolean 2-Satisfiability (2-SAT), direction-optimizing Breadth-First Search (BFS) & Single Points of Failure (SPOFs)',
          tag: 'SOTA · Production Systems',
          fragments: 3,
          takeaway:
            'Kahn’s wave scheduling powers Bazel/Cargo build graphs, Tarjan SCCs solve 2-SAT and dependency cycles in linear time, and direction-optimizing CSR BFS scales to billion-edge graphs.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Build &amp; Package DAGs (CI/CD)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Continuous Integration and Continuous Deployment (<strong>CI/CD</strong>) runners (Bazel, Cargo,
                    Nix) execute Kahn’s topological sort to maximize parallel build waves across worker pools. When a
                    developer introduces a circular crate/module dependency, Tarjan’s SCC algorithm pinpoints the exact
                    minimal cycle instead of failing generically.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2. Linear-Time 2-SAT via SCCs
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Boolean 2-Satisfiability (<strong>2-SAT</strong>) encodes every clause{' '}
                    <MathFormula tex="(a \lor b)" /> as implications <MathFormula tex="\neg a \to b" /> and{' '}
                    <MathFormula tex="\neg b \to a" />. A formula is satisfiable iff no variable <MathFormula tex="x" />{' '}
                    shares an SCC with <MathFormula tex="\neg x" />—giving an <MathFormula tex="O(V + E)" /> solver
                    used in compiler register/layout constraints.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Direction-Optimizing BFS &amp; SPOFs
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Modern graph frameworks (Ligra, GraphBLAS) switch BFS from <em>top-down</em> frontier push to{' '}
                    <em>bottom-up</em> unvisited pull once the active frontier grows large—cutting edge checks on
                    scale-free graphs by ~10x. Datacenter control planes run periodic Tarjan bridge sweeps to flag fiber
                    Single Points of Failure (<strong>SPOFs</strong>) before maintenance.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly 2-SAT uses Tarjan’s reverse-topological SCC output: assigning{' '}
                <code>val[x] = (scc_id[x] &lt; scc_id[!x])</code> (choosing whichever literal appears later in the
                condensation DAG, i.e., popped earlier by Tarjan) satisfies every implication in one linear pass!
              </p>
            </>
          ),
          references: [
            {
              label: 'Direction-Optimizing Breadth-First Search',
              authors: 'Beamer, S., Asanović, K., & Patterson, D.',
              venue: 'SC ’12: Proceedings of the International Conference on High Performance Computing',
              year: 2012,
            },
            {
              label: 'Ligra: A Lightweight Graph Processing Framework for Shared Memory',
              authors: 'Shun, J., & Blelloch, G. E.',
              venue: 'ACM PPoPP ’13, 135–146',
              year: 2013,
            },
          ],
        },
        {
          id: 'sorting-and-graph-lab-slide',
          title: 'Interactive Lab: Sorting Partitions, Radix Passes, DFS & Tarjan Lowlink',
          subtitle: 'Predict at Step 0 before stepping through 3-way Dutch National Flag (DNF), Least Significant Digit (LSD) Radix, Depth-First Search (DFS) Edge Types, and Tarjan Strongly Connected Component (SCC) / Bridges',
          tag: 'Interactive Lab · Chapter 1 Synthesis',
          takeaway:
            '3-way partitioning and byte-wise LSD Radix Sort bypass comparison bottlenecks on structured keys, while DFS timestamps and Tarjan lowlink invariants classify cycles, SCCs, and network SPOFs in linear O(V + E) time.',
          visual: <SortingAndGraphTraversalLab />,
          notes: (
            <>
              <p>
                Use the Step-0 Predict → Observe → Explain (POE) workflow across all four presets:
              </p>
              <ol>
                <li>
                  <strong>Quicksort 3-Way DNF:</strong> Verify how equal keys collapse into <code>[2..5]</code> with 0
                  recursive calls.
                </li>
                <li>
                  <strong>LSD Radix (Base 10):</strong> Observe why Counting Sort stability preserves Pass 1 order
                  between <code>457</code> and <code>657</code> during Pass 2.
                </li>
                <li>
                  <strong>DFS Timestamps &amp; Edges:</strong> Contrast Back (<code>GRAY</code>), Cross (
                  <code>BLACK</code>, disjoint), and Forward (<code>BLACK</code>, nested) edges.
                </li>
                <li>
                  <strong>Tarjan Lowlink (SCC / Bridge):</strong> Toggle between Directed SCC popping (
                  <code>low[u] == disc[u]</code>) and Undirected Bridge SPOF detection (<code>low[v] &gt; disc[u]</code>).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sota-tarjan-spof',
          title: 'Diagnostic Check: Tarjan On-Stack Guard & Undirected Bridge Condition',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.3',
          takeaway:
            'Omission of on_stack[v] lets cross edges pull low[u] into already-popped SCCs, while undirected bridges require strict low[v] > disc[u] (no redundant backup path reaching u or higher).',
          visual: (
            <CheckQuestion
              scenario="An engineer writes Tarjan’s Strongly Connected Component (SCC) algorithm on a directed graph containing edge u -> v where v belongs to a previously popped sink SCC (disc[v] = 1, disc[u] = 5), and accidentally writes `elif disc[v] != -1: low[u] = min(low[u], disc[v])` WITHOUT checking `on_stack[v]`."
              prompt="What failure does omitting `on_stack[v]` cause on u?"
              options={[
                {
                  id: 'a',
                  label: 'It still computes exact SCCs, only visiting v a second time',
                  detail: 'Cross edges to finished components cannot alter low[u] <= disc[u].',
                },
                {
                  id: 'b',
                  label: 'It causes an infinite recursion loop between u and v',
                  detail: 'disc[v] != -1 triggers repeated DFS calls on v.',
                },
                {
                  id: 'c',
                  label: 'It falsely splits a single SCC into singleton components',
                  detail: 'low[u] becomes larger than disc[u], popping u early.',
                },
                {
                  id: 'd',
                  label: 'low[u] drops to 1 (< disc[u] = 5), preventing u from recognizing low[u] == disc[u] and merging separate SCCs',
                  detail: 'u fails to pop its own SCC root and gets fused with an ancestor’s component.',
                },
              ]}
              correctId="d"
              explanation="Because v is already in a finished, popped SCC with disc[v] = 1 < disc[u] = 5, there is NO path from v back to u. Dropping the on_stack[v] guard lowers low[u] to 1, violating low[u] == disc[u] so u fails to pop its SCC—corrupting the partition by merging u’s SCC upward into an ancestor’s SCC!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the <code>on_stack[v]</code> check mirrors the <code>GRAY</code> vs.{' '}
                <code>BLACK</code> distinction in standard DFS cycle detection: only vertices still on the active stack
                can potentially return to <code>u</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
