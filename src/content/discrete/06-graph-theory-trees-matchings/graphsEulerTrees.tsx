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

function EverydayGraphPrimerSvg() {
  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English primer of graph notation G equals (V, E), undirected vs directed graphs, simple vs multigraphs, degree deg(v), connected components, bipartite graphs, and complete graphs K4 and K2,3"
    >
      {/* Top-Left: Simple Undirected Graph & Degree */}
      <rect x="12" y="10" width="256" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Simple Undirected G = (V, E)
      </text>
      <text x="26" y="45" fontSize="9.2" fill="var(--text-muted)">
        Nodes V, two-way links E (no loops/doubles)
      </text>
      <line x1="70" y1="74" x2="142" y2="74" stroke="var(--accent)" strokeWidth="2" />
      <line x1="142" y1="74" x2="210" y2="96" stroke="var(--accent)" strokeWidth="2" />
      <line x1="70" y1="74" x2="112" y2="110" stroke="var(--accent)" strokeWidth="2" />
      {[
        { id: 'A', x: 70, y: 74 },
        { id: 'B', x: 142, y: 74 },
        { id: 'C', x: 210, y: 96 },
        { id: 'D', x: 112, y: 110 },
      ].map((n) => (
        <g key={`eg-u-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="140" y="125" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        deg(A)=2 neighbors · deg(C)=1 leaf
      </text>

      {/* Top-Middle: Directed Graph */}
      <rect x="282" y="10" width="256" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="296" y="30" fontSize="11" fontWeight="700" fill="var(--teal)">
        2. Directed Graph (Digraph / DAG)
      </text>
      <text x="296" y="45" fontSize="9.2" fill="var(--text-muted)">
        One-way arrows (u → v): indeg &amp; outdeg
      </text>
      <defs>
        <marker id="eg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>
      <line x1="342" y1="74" x2="396" y2="74" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#eg-arrow)" />
      <line x1="424" y1="74" x2="478" y2="74" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#eg-arrow)" />
      <line x1="336" y1="86" x2="402" y2="104" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#eg-arrow)" />
      <line x1="422" y1="104" x2="480" y2="83" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#eg-arrow)" />
      {[
        { id: 's', x: 330, y: 74 },
        { id: 't₁', x: 410, y: 74 },
        { id: 't₂', x: 410, y: 108 },
        { id: 'e', x: 492, y: 74 },
      ].map((n) => (
        <g key={`eg-d-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="12" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="410" y="125" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        outdeg(s)=2 · indeg(e)=2 (no cycles → DAG)
      </text>

      {/* Top-Right: Multigraph */}
      <rect x="552" y="10" width="256" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="566" y="30" fontSize="11" fontWeight="700" fill="var(--warn)">
        3. Multigraph (Parallel / Self-Loop)
      </text>
      <text x="566" y="45" fontSize="9.2" fill="var(--text-muted)">
        Allows duplicate bridges &amp; self-loops
      </text>
      <path d="M 622 76 Q 664 52 706 76" fill="none" stroke="var(--warn)" strokeWidth="2" />
      <path d="M 622 92 Q 664 114 706 92" fill="none" stroke="var(--warn)" strokeWidth="2" />
      <path d="M 720 72 C 756 46 764 104 720 96" fill="none" stroke="var(--warn)" strokeWidth="1.9" />
      <circle cx="614" cy="84" r="13" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="614" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u
      </text>
      <circle cx="714" cy="84" r="13" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="714" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        v
      </text>
      <text x="680" y="125" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Loop adds +2 to deg(v) (two ends!)
      </text>

      {/* Bottom-Left: Connected Components */}
      <rect x="12" y="144" width="256" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="164" fontSize="11" fontWeight="700" fill="var(--text)">
        4. Connected Components
      </text>
      <text x="26" y="179" fontSize="9.2" fill="var(--text-muted)">
        Separate islands with no bridge between them
      </text>
      <rect x="30" y="189" width="102" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeDasharray="4 3" />
      <line x1="56" y1="210" x2="106" y2="210" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="81" y1="234" x2="56" y2="210" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="56" cy="210" r="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <circle cx="106" cy="210" r="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <circle cx="81" cy="234" r="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="150" y="189" width="98" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeDasharray="4 3" />
      <line x1="176" y1="218" x2="222" y2="218" stroke="var(--warn)" strokeWidth="1.8" />
      <circle cx="176" cy="218" r="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <circle cx="222" cy="218" r="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="140" y="259" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2 components ⇒ graph is disconnected
      </text>

      {/* Bottom-Middle: Bipartite & K_{2,3} */}
      <rect x="282" y="144" width="256" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="296" y="164" fontSize="11" fontWeight="700" fill="var(--purple)">
        5. Bipartite &amp; Complete K₂,₃
      </text>
      <text x="296" y="179" fontSize="9.2" fill="var(--text-muted)">
        Two sides L, R; edges ONLY cross L ↔ R
      </text>
      {[
        { x: 356, y: 202 },
        { x: 356, y: 234 },
      ].map((l, li) =>
        [
          { x: 462, y: 194 },
          { x: 462, y: 218 },
          { x: 462, y: 242 },
        ].map((r, ri) => (
          <line key={`k23-${li}-${ri}`} x1={l.x} y1={l.y} x2={r.x} y2={r.y} stroke="var(--purple)" strokeWidth="1.4" opacity="0.78" />
        ))
      )}
      <circle cx="356" cy="202" r="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <circle cx="356" cy="234" r="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <circle cx="462" cy="194" r="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <circle cx="462" cy="218" r="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <circle cx="462" cy="242" r="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="325" y="222" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        L
      </text>
      <text x="492" y="222" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        R
      </text>
      <text x="410" y="259" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Kₘ,ₙ connects every node in L to R
      </text>

      {/* Bottom-Right: Complete Graph K4 */}
      <rect x="552" y="144" width="256" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="566" y="164" fontSize="11" fontWeight="700" fill="var(--ok)">
        6. Complete Graph K₄ (All Pairs)
      </text>
      <text x="566" y="179" fontSize="9.2" fill="var(--text-muted)">
        Every distinct pair shares an edge: n(n−1)/2
      </text>
      {[
        { x: 648, y: 194 },
        { x: 712, y: 194 },
        { x: 712, y: 240 },
        { x: 648, y: 240 },
      ].map((u, i, arr) =>
        arr.slice(i + 1).map((v, j) => (
          <line key={`k4p-${i}-${j}`} x1={u.x} y1={u.y} x2={v.x} y2={v.y} stroke="var(--ok)" strokeWidth="1.7" />
        ))
      )}
      {[
        { x: 648, y: 194 },
        { x: 712, y: 194 },
        { x: 712, y: 240 },
        { x: 648, y: 240 },
      ].map((n, i) => (
        <circle key={`k4n-${i}`} cx={n.x} cy={n.y} r="8.5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      ))}
      <text x="680" y="259" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        K₄: 4 nodes, C(4,2) = 6 edges (3-regular)
      </text>
    </svg>
  );
}

function WalkTrailPathCycleSvg() {
  const nodes = [
    { id: 'A', x: 76, y: 92 },
    { id: 'B', x: 168, y: 58 },
    { id: 'C', x: 260, y: 92 },
    { id: 'D', x: 168, y: 126 },
  ];
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Visual comparison of Walk, Trail, Simple Path, and Cycle on a 4-vertex diamond graph, plus definitions of girth, regular graph, cut vertex, and bridge edge"
    >
      {/* Left: Reference 4-vertex diamond */}
      <rect x="12" y="10" width="320" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Reference 4-Vertex Graph
      </text>
      <line x1="76" y1="92" x2="168" y2="58" stroke="var(--border-strong)" strokeWidth="2.2" />
      <line x1="168" y1="58" x2="260" y2="92" stroke="var(--border-strong)" strokeWidth="2.2" />
      <line x1="260" y1="92" x2="168" y2="126" stroke="var(--border-strong)" strokeWidth="2.2" />
      <line x1="168" y1="126" x2="76" y2="92" stroke="var(--border-strong)" strokeWidth="2.2" />
      <line x1="168" y1="58" x2="168" y2="126" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="5 3" />
      {nodes.map((n) => (
        <g key={`wt-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="15" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <rect x="26" y="150" width="292" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="169" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Key Extra Words Used Throughout Chapter 7:
      </text>
      <text x="40" y="184" fontSize="9.1" fill="var(--text-secondary)">
        • Girth = length of shortest cycle (here 3: A–B–D–A)
      </text>
      <text x="40" y="198" fontSize="9.1" fill="var(--text-secondary)">
        • k-Regular = every vertex has exact same degree k
      </text>

      {/* Right: 4-row ladder */}
      <rect x="348" y="10" width="460" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="364" y="31" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Walk → Trail → Path → Cycle (Tighter Rules Each Row)
      </text>

      {[
        {
          y: 44,
          badge: 'Walk',
          fill: 'var(--bg-subtle)',
          stroke: 'var(--border-strong)',
          color: 'var(--text)',
          rule: 'Repeats vertices & edges freely',
          ex: 'Ex: A → B → A → D (edge A–B reused)',
        },
        {
          y: 86,
          badge: 'Trail',
          fill: 'var(--teal-soft)',
          stroke: 'var(--teal)',
          color: 'var(--teal)',
          rule: 'No repeated edges (vertices may repeat)',
          ex: 'Ex: A → B → C → D → B (B visited twice)',
        },
        {
          y: 128,
          badge: 'Path',
          fill: 'var(--accent-soft)',
          stroke: 'var(--accent)',
          color: 'var(--accent)',
          rule: 'No repeated vertices (so no repeated edges)',
          ex: 'Ex: A → B → D → C (simple route)',
        },
        {
          y: 170,
          badge: 'Cycle',
          fill: 'var(--purple-soft)',
          stroke: 'var(--purple)',
          color: 'var(--purple)',
          rule: 'Closed path: start = end, ≥ 3 distinct edges',
          ex: 'Ex: A → B → C → D → A (length 4)',
        },
      ].map((row) => (
        <g key={row.badge}>
          <rect x="364" y={row.y} width="428" height="36" rx="7" fill={row.fill} stroke={row.stroke} strokeWidth="1.3" />
          <rect x="374" y={row.y + 8} width="60" height="20" rx="5" fill="var(--bg-elevated)" stroke={row.stroke} />
          <text x="404" y={row.y + 21.5} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={row.color}>
            {row.badge}
          </text>
          <text x="446" y={row.y + 15.5} fontSize="9.8" fontWeight="700" fill="var(--text)">
            {row.rule}
          </text>
          <text x="446" y={row.y + 29} fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {row.ex}
          </text>
        </g>
      ))}
    </svg>
  );
}

function HandshakingGraphSvg() {
  const nodes = [
    { id: 'A', x: 118, y: 68, deg: 3 },
    { id: 'B', x: 268, y: 68, deg: 2 },
    { id: 'C', x: 268, y: 170, deg: 3 },
    { id: 'D', x: 118, y: 170, deg: 2 },
  ];
  const edges = [
    { from: nodes[0], to: nodes[1], label: 'e₁' },
    { from: nodes[1], to: nodes[2], label: 'e₂' },
    { from: nodes[2], to: nodes[3], label: 'e₃' },
    { from: nodes[3], to: nodes[0], label: 'e₄' },
    { from: nodes[0], to: nodes[2], label: 'e₅' },
  ];

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Graph with 4 vertices and 5 edges illustrating the Handshaking Lemma: degree sum 3 + 2 + 3 + 2 equals 10 which is twice 5 edges, and 2 odd-degree vertices"
    >
      {/* Left panel: Undirected Graph */}
      <rect x="12" y="10" width="372" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Graph G = (V, E): |V| = 4, |E| = 5
      </text>

      {edges.map((e, i) => {
        const mx = (e.from.x + e.to.x) / 2;
        const my = (e.from.y + e.to.y) / 2;
        return (
          <g key={`he-${i}`}>
            <line
              x1={e.from.x}
              y1={e.from.y}
              x2={e.to.x}
              y2={e.to.y}
              stroke="var(--border-strong)"
              strokeWidth="2.2"
            />
            <rect x={mx - 18} y={my - 9} width="36" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={mx} y={my + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {e.label}
            </text>
          </g>
        );
      })}

      {nodes.map((n) => {
        const isOdd = n.deg % 2 === 1;
        const pillX = n.x < 190 ? n.x - 82 : n.x + 28;
        return (
          <g key={n.id}>
            <circle
              cx={n.x}
              cy={n.y}
              r="20"
              fill={isOdd ? 'var(--warn-soft)' : 'var(--teal-soft)'}
              stroke={isOdd ? 'var(--warn)' : 'var(--teal)'}
              strokeWidth="2"
            />
            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {n.id}
            </text>
            <rect
              x={pillX}
              y={n.y - 10}
              width="54"
              height="20"
              rx="5"
              fill="var(--bg-subtle)"
              stroke={isOdd ? 'var(--warn)' : 'var(--teal)'}
            />
            <text
              x={pillX + 27}
              y={n.y + 3.5}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isOdd ? 'var(--warn)' : 'var(--teal)'}
            >
              deg={n.deg}
            </text>
          </g>
        );
      })}

      {/* Right panel: Incidence Matrix & Parity */}
      <rect x="404" y="10" width="404" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="420" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Double-Counting Endpoints (Incidence Sum)
      </text>

      <rect x="420" y="46" width="372" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="434" y="65" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ∑ deg(v) = 3 + 2 + 3 + 2 = 10 = 2 × |E|
      </text>
      <text x="434" y="81" fontSize="9.8" fill="var(--text-secondary)">
        Every edge e = {'{u, v}'} adds +1 to deg(u) and +1 to deg(v).
      </text>

      <rect x="420" y="102" width="372" height="46" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="434" y="121" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Odd-Degree Vertices: {'{A, C}'} → Count = 2 (Even!)
      </text>
      <text x="434" y="138" fontSize="9.8" fill="var(--text-secondary)">
        Total sum 2|E| is even ⇒ odd terms must cancel in pairs.
      </text>

      <rect x="420" y="158" width="372" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="434" y="177" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Adjacency List O(|V|+|E|) vs. Matrix O(|V|²)
      </text>
      <text x="434" y="193" fontSize="9.6" fill="var(--text-muted)">
        Directed graphs satisfy ∑ outdeg(v) = ∑ indeg(v) = |E|.
      </text>
    </svg>
  );
}

function IsomorphismTrapSvg() {
  const c6 = [
    { id: '1', x: 130, y: 66 },
    { id: '2', x: 245, y: 66 },
    { id: '3', x: 295, y: 122 },
    { id: '4', x: 245, y: 178 },
    { id: '5', x: 130, y: 178 },
    { id: '6', x: 80, y: 122 },
  ];
  const t1 = [
    { id: 'a', x: 485, y: 74 },
    { id: 'b', x: 550, y: 172 },
    { id: 'c', x: 420, y: 172 },
  ];
  const t2 = [
    { id: 'd', x: 675, y: 74 },
    { id: 'e', x: 740, y: 172 },
    { id: 'f', x: 610, y: 172 },
  ];

  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of non-isomorphic graphs C6 and K3 disjoint union K3 that share identical vertex count 6, edge count 6, and degree sequence 2,2,2,2,2,2"
    >
      {/* Left: C6 */}
      <rect x="12" y="10" width="376" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        G₁ = C₆ (Single 6-Cycle, Connected)
      </text>
      {c6.map((n, i) => {
        const next = c6[(i + 1) % c6.length];
        return <line key={`c6e-${i}`} x1={n.x} y1={n.y} x2={next.x} y2={next.y} stroke="var(--accent)" strokeWidth="2.2" />;
      })}
      {c6.map((n) => (
        <g key={`c6n-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="15" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="195" y="201" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        deg-seq = (2,2,2,2,2,2) · Girth (shortest cycle) = 6
      </text>

      {/* Center non-isomorphic badge */}
      <rect x="362" y="92" width="78" height="32" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="401" y="113" textAnchor="middle" fontSize="12.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--danger)">
        G₁ ≇ G₂
      </text>

      {/* Right: K3 + K3 */}
      <rect x="414" y="10" width="394" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="430" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        G₂ = K₃ ⊔ K₃ (Two Disjoint Triangles)
      </text>

      {[t1, t2].map((tri, ti) =>
        tri.map((n, i) => {
          const next = tri[(i + 1) % 3];
          return <line key={`tri-${ti}-${i}`} x1={n.x} y1={n.y} x2={next.x} y2={next.y} stroke="var(--warn)" strokeWidth="2.2" />;
        })
      )}
      {[...t1, ...t2].map((n) => (
        <g key={`tn-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="15" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="610" y="201" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
        deg-seq = (2,2,2,2,2,2) · Girth = 3 &amp; Disconnected!
      </text>
    </svg>
  );
}

function EulerVsHamiltonSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of Königsberg multigraph failing Eulerian degree parity and a bowtie graph with a cut vertex that is Eulerian but not Hamiltonian"
    >
      {/* Left: Eulerian Circuit Obstruction */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Eulerian Fail: Königsberg (4 Odd Vertices)
      </text>
      <path d="M 105 108 Q 105 68 155 56" fill="none" stroke="var(--border-strong)" strokeWidth="2" />
      <path d="M 122 114 Q 145 86 160 66" fill="none" stroke="var(--border-strong)" strokeWidth="2" />
      <path d="M 105 124 Q 105 156 155 162" fill="none" stroke="var(--border-strong)" strokeWidth="2" />
      <path d="M 122 118 Q 145 142 160 156" fill="none" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="125" y1="114" x2="275" y2="114" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="175" y1="62" x2="275" y2="108" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="175" y1="162" x2="275" y2="120" stroke="var(--border-strong)" strokeWidth="2" />

      {[
        { id: 'A (5)', x: 108, y: 114 },
        { id: 'B (3)', x: 165, y: 58 },
        { id: 'C (3)', x: 165, y: 164 },
        { id: 'D (3)', x: 288, y: 114 },
      ].map((n) => (
        <g key={n.id}>
          <rect x={n.x - 32} y={n.y - 14} width="64" height="28" rx="14" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="206" y="196" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Intermediate visits pair edges (in + out) ⇒ ≤ 2 odd nodes
      </text>

      {/* Right: Bowtie Graph (Eulerian YES, Hamiltonian NO) */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Bowtie Graph: Eulerian YES, Hamiltonian NO
      </text>
      <polygon points="485,68 485,156 614,112" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
      <polygon points="743,68 743,156 614,112" fill="none" stroke="var(--teal)" strokeWidth="2.2" />

      {[
        { id: 'u₁ (2)', x: 485, y: 68, cut: false },
        { id: 'u₂ (2)', x: 485, y: 156, cut: false },
        { id: 'c (4)', x: 614, y: 112, cut: true },
        { id: 'v₁ (2)', x: 743, y: 68, cut: false },
        { id: 'v₂ (2)', x: 743, y: 156, cut: false },
      ].map((n) => (
        <g key={n.id}>
          <rect
            x={n.x - 32}
            y={n.y - 14}
            width="64"
            height="28"
            rx="14"
            fill={n.cut ? 'var(--warn-soft)' : 'var(--teal-soft)'}
            stroke={n.cut ? 'var(--warn)' : 'var(--teal)'}
            strokeWidth="1.8"
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.cut ? 'var(--warn)' : 'var(--teal)'}
          >
            {n.id}
          </text>
        </g>
      ))}
      <text x="614" y="196" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        All degrees even (Eulerian), yet cut vertex c blocks cycle
      </text>
    </svg>
  );
}

function TreeLeafPeelingSvg() {
  return (
    <svg
      viewBox="0 0 820 182"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Illustration of a 6-node tree with longest path highlighted and a degree-1 leaf peeled off to reduce |V| and |E| both by 1"
    >
      {/* Left: Full tree T */}
      <rect x="12" y="10" width="388" height="162" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Tree T: |V| = 6, |E| = 5 (Longest Path Highlighted)
      </text>
      {/* Longest path: 2 - 3 - 1 - 5 - 6 */}
      <line x1="72" y1="68" x2="152" y2="96" stroke="var(--accent)" strokeWidth="3" />
      <line x1="152" y1="96" x2="232" y2="96" stroke="var(--accent)" strokeWidth="3" />
      <line x1="232" y1="96" x2="310" y2="96" stroke="var(--accent)" strokeWidth="3" />
      <line x1="310" y1="96" x2="356" y2="140" stroke="var(--accent)" strokeWidth="3" />
      {/* Branch 4 - 3 */}
      <line x1="72" y1="138" x2="152" y2="96" stroke="var(--border-strong)" strokeWidth="2.2" />

      {[
        { id: '2', x: 72, y: 68, leaf: true, peel: true },
        { id: '4', x: 72, y: 138, leaf: true, peel: false },
        { id: '3', x: 152, y: 96, leaf: false, peel: false },
        { id: '1', x: 232, y: 96, leaf: false, peel: false },
        { id: '5', x: 310, y: 96, leaf: false, peel: false },
        { id: '6', x: 356, y: 140, leaf: true, peel: false },
      ].map((n) => (
        <g key={`tl-${n.id}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r="15"
            fill={n.peel ? 'var(--danger-soft)' : n.leaf ? 'var(--teal-soft)' : 'var(--accent-soft)'}
            stroke={n.peel ? 'var(--danger)' : n.leaf ? 'var(--teal)' : 'var(--accent)'}
            strokeWidth="2"
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="206" y="162" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Teal/red = leaves (deg = 1). Same 6-node tree used in Prüfer trace next!
      </text>

      {/* Right: After peeling leaf 2 */}
      <rect x="420" y="10" width="388" height="162" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="30" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Peel Leaf 2 → Smaller Tree T′: |V| = 5, |E| = 4
      </text>
      <line x1="480" y1="68" x2="560" y2="96" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.55" />
      <line x1="480" y1="138" x2="560" y2="96" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="560" y1="96" x2="640" y2="96" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="640" y1="96" x2="718" y2="96" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="718" y1="96" x2="764" y2="140" stroke="var(--ok)" strokeWidth="2.4" />

      <circle cx="480" cy="68" r="14" fill="none" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.65" />
      <text x="480" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)" opacity="0.75">
        2
      </text>
      {[
        { id: '4', x: 480, y: 138 },
        { id: '3', x: 560, y: 96 },
        { id: '1', x: 640, y: 96 },
        { id: '5', x: 718, y: 96 },
        { id: '6', x: 764, y: 140 },
      ].map((n) => (
        <g key={`tr-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="15" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="614" y="162" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Removing 1 vertex &amp; 1 edge keeps T′ connected, acyclic, and |E| = |V| − 1!
      </text>
    </svg>
  );
}

const HIERHOLZER_CODE = `def eulerian_circuit(n: int, edges: list[tuple[int, int]], start: int) -> list[int]:
    # Precondition: connected (non-zero degs) & every vertex has even degree
    adj: list[list[tuple[int, int]]] = [[] for _ in range(n)]
    for eid, (u, v) in enumerate(edges):
        adj[u].append((v, eid))
        adj[v].append((u, eid))
    used = [False] * len(edges)
    idx = [0] * n
    stack, circuit = [start], []
    while stack:
        u = stack[-1]
        while idx[u] < len(adj[u]) and used[adj[u][idx[u]][1]]:
            idx[u] += 1
        if idx[u] < len(adj[u]):
            v, eid = adj[u][idx[u]]
            idx[u] += 1
            used[eid] = True
            stack.append(v)
        else:
            circuit.append(stack.pop())  # dead end => splice vertex
    return circuit[::-1]                 # reverse post-order = valid tour`;

export const graphsEulerTreesTopic: Topic = {
  id: 'graphs-euler-trees',
  number: '7.1',
  title: 'Graph Foundations, Eulerian/Hamiltonian Tours & Trees',
  summary:
    'Plain-English graph vocabulary, adjacency representations, the Handshaking Lemma, isomorphism invariants, Hierholzer’s Eulerian circuit algorithm, Hamiltonian NP-completeness, Tree |E| = |V| − 1 induction, and Prüfer sequence bijections.',
  status: 'ready',
  sections: [
    {
      id: 'graph-models-handshaking',
      number: '7.1.1',
      title: 'Graph Models, Isomorphism & the Handshaking Lemma',
      depth: 'concept',
      summary:
        'Start from everyday CS networks and plain-English graph vocabulary; distinguish walks, trails, paths, and cycles; prove the Handshaking Lemma by double-counting edge endpoints; and spot isomorphism traps beyond matching degree sequences.',
      terms: [
        'Simple Graph',
        'Directed Acyclic Graph (DAG)',
        'Bipartite Graph',
        'Handshaking Lemma',
        'Graph Isomorphism',
        'Degree Sequence',
      ],
      slides: [
        {
          id: 'graph-everyday-primer',
          title: 'Why Graphs? Everyday Networks & Vocabulary Primer',
          subtitle: 'From social feeds, road maps, and build dependencies to G = (V, E), degrees, and special graph families',
          tag: 'Foundations · Zero-Jargon Start',
          fragments: 2,
          takeaway:
            'A graph G = (V, E) simply strips a problem down to "things" (vertices V) and "connections" (edges E)—letting one shared toolbox solve routing, scheduling, and compiler problems.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EverydayGraphPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Five Everyday CS Graphs</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Social graphs</strong> (mutual friends = undirected), <strong>routing networks</strong>{' '}
                      (one-way links or latencies = directed/weighted), <strong>dependency DAGs</strong> (build tasks
                      with no circular waits), <strong>register interference</strong> (variables live at the same time),
                      and <strong>bipartite job scheduling</strong> (workers ↔ eligible tasks).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Reading Special Graph Names Aloud
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="K_n" /> means the <strong>complete graph</strong> on <MathFormula tex="n" />{' '}
                      vertices where every pair is connected (<MathFormula tex="\binom{n}{2}" /> edges).{' '}
                      <MathFormula tex="K_{m,n}" /> means a <strong>complete bipartite graph</strong> with{' '}
                      <MathFormula tex="m" /> nodes on side <MathFormula tex="L" />, <MathFormula tex="n" /> on side{' '}
                      <MathFormula tex="R" />, and all <MathFormula tex="m \cdot n" /> cross-edges.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to Graph Theory! Whenever a problem talks about <em>things connected to other things</em>—people
                following accounts, servers linked by fiber, build targets depending on earlier targets, or variables
                competing for CPU registers—you can draw it as a graph <MathFormula tex="G = (V, E)" />. Here{' '}
                <MathFormula tex="V" /> is the finite set of <strong>vertices</strong> (dots/nodes) and{' '}
                <MathFormula tex="E" /> is the set of <strong>edges</strong> (lines/links joining them).
              </p>
              <p>
                Read the six mini-cards in the visual above like a visual dictionary. Card 1 shows a{' '}
                <strong>simple undirected graph</strong>: edges have no arrowheads, you cannot connect a vertex to
                itself (no self-loops), and two vertices share at most one edge. A vertex’s <strong>degree</strong>{' '}
                <MathFormula tex="\deg(v)" /> simply counts how many edge ends touch it—so in Card 1, node{' '}
                <code>A</code> touches two edges (<MathFormula tex="\deg(A)=2" />) while <code>C</code> touches just
                one (<MathFormula tex="\deg(C)=1" />). Card 2 adds one-way arrowheads to form a{' '}
                <strong>directed graph</strong>, splitting degree into incoming arrows (<code>indeg</code>) and
                outgoing arrows (<code>outdeg</code>). When a directed graph has no circular loops, it is a{' '}
                <strong>Directed Acyclic Graph (DAG)</strong>—the exact shape of Git history, spreadsheets, and build
                pipelines.
              </p>
              <p>
                Card 3 shows a <strong>multigraph</strong>, which relaxes simple-graph rules to allow parallel edges
                between the same two nodes (think multiple bridges crossing the same river!) and self-loops (which
                contribute 2 to degree because both ends of the loop touch that same node). Finally, the bottom row
                introduces three structural shapes we will use constantly: a <strong>connected component</strong> is a
                self-contained island of reachable vertices (if there are 2+ islands, the graph is{' '}
                <em>disconnected</em>); a <strong>bipartite graph</strong> splits vertices into two teams{' '}
                <MathFormula tex="L" /> and <MathFormula tex="R" /> with edges crossing <em>only</em> between teams; and{' '}
                <MathFormula tex="K_n" /> / <MathFormula tex="K_{m,n}" /> denote the maximally wired versions of general
                and bipartite graphs.
              </p>
            </>
          ),
          references: [
            {
              label: 'Graph Theory (5th ed.) — Chapter 1: The Basics',
              authors: 'Diestel, R.',
              venue: 'Springer Graduate Texts in Mathematics, Vol. 173',
              year: 2017,
            },
          ],
        },
        {
          id: 'graph-walks-paths-cycles',
          title: 'Walk vs. Trail vs. Path vs. Cycle (and Key Terms)',
          subtitle: 'Four nested ways to move through a graph—each rule tightens what you are forbidden to repeat',
          tag: 'Foundations · Route Vocabulary',
          fragments: 2,
          takeaway:
            'Every cycle is a closed trail, every path is a trail, and every trail is a walk—keeping repeats straight eliminates 90% of Euler vs. Hamilton confusion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <WalkTrailPathCycleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Open vs. Closed Routes</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A walk or trail is <strong>closed</strong> when it starts and ends at the exact same vertex (like
                      a round trip), and <strong>open</strong> when it finishes somewhere else. A{' '}
                      <strong>circuit</strong> is a closed trail (no repeated edges); a <strong>cycle</strong> is a
                      closed path (no repeated vertices except start = end).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Cut Vertices &amp; Bridges (Single Points of Failure)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>cut vertex</strong> is a single node whose deletion splits a connected graph into two or
                      more disconnected pieces (like the middle hub of a bowtie). A <strong>bridge</strong> is a single
                      edge whose deletion disconnects the graph—every edge in a tree is a bridge!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                People casually say “path” in everyday speech for any sequence of hops, yet graph theory carefully
                separates four ideas because later theorems hinge on <em>what you are allowed to repeat</em>. Use the
                four-row ladder on the right side of the diagram and trace every example directly on the diamond graph
                to the left.
              </p>
              <p>
                At the top, a <strong>walk</strong> is the most relaxed: jump from neighbor to neighbor however you
                like, repeating both vertices and edges freely (<code>A → B → A → D</code> crosses edge <code>A–B</code>{' '}
                twice). One rung down, a <strong>trail</strong> forbids repeating any <em>edge</em>, though you may
                revisit a vertex through different streets (<code>A → B → C → D → B</code> crosses node <code>B</code>{' '}
                twice using four distinct edges). Next, a <strong>path</strong> (often called a <em>simple path</em>)
                forbids repeating any <em>vertex</em>—which automatically prevents repeating edges too. Finally, a{' '}
                <strong>cycle</strong> takes a simple path of at least 3 edges and closes the loop right back at its
                starting node (<code>A → B → C → D → A</code>).
              </p>
              <p>
                Keep two bonus words in your pocket as well: a graph’s <strong>girth</strong> is the length of its
                shortest cycle (in our diamond, <code>A–B–D–A</code> gives girth 3; a tree has no cycles so its girth is
                considered <MathFormula tex="\infty" />), and a graph is <strong>k-regular</strong> when every vertex
                has the exact same degree <MathFormula tex="k" /> (for example, any cycle <MathFormula tex="C_n" /> is
                2-regular, and <MathFormula tex="K_4" /> is 3-regular). Spotting a <strong>cut vertex</strong> or{' '}
                <strong>bridge</strong> gives you instant intuition for network fragility—and immediately explains why
                some graphs cannot have a single-pass cycle visiting every node!
              </p>
            </>
          ),
          references: [
            {
              label: 'Introduction to Graph Theory (2nd ed.) — Chapter 1: Fundamental Concepts',
              authors: 'West, D. B.',
              venue: 'Pearson',
              year: 2001,
            },
          ],
        },
        {
          id: 'graph-models-handshaking-lemma',
          title: 'Degrees & the Handshaking Lemma',
          subtitle: 'Every edge contributes two endpoint degrees, forcing an even count of odd-degree vertices',
          tag: 'Concept · Section 7.1.1',
          fragments: 2,
          takeaway:
            'In any finite graph G = (V, E), ∑_{v ∈ V} deg(v) = 2|E|; consequently, the number of odd-degree vertices is always even.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HandshakingGraphSvg />

              <Fragment index={1}>
                <Derivation
                  title="Double-Counting Proof of the Handshaking Lemma & Parity Corollary"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Define Degree & Incidence Relation',
                      tex: String.raw`\deg(v) = |\{e \in E : v \in e\}|, \quad I = \{(v, e) \in V \times E : v \in e\}`,
                      note: 'Count pairs (vertex, incident edge) in two ways over the vertex–edge incidence table.',
                    },
                    {
                      label: 'Sum by Vertices vs. Sum by Edges',
                      tex: String.raw`\sum_{v \in V} \deg(v) = |I| = \sum_{e \in E} 2 = 2|E|`,
                      note: 'Every undirected edge e = {u, v} (even a self-loop, counted twice) adds 2 to the total degree sum.',
                    },
                    {
                      label: 'Partition V into Even (E_V) and Odd (O_V) Degrees',
                      tex: String.raw`\sum_{v \in E_V} \deg(v) + \sum_{v \in O_V} \deg(v) = 2|E| \implies \sum_{v \in O_V} \deg(v) \equiv 0 \pmod{2}`,
                      note: 'Since 2|E| and every even-degree term are ≡ 0 (mod 2), the sum of odd degrees is even, so |O_V| must be even.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Directed Acyclic Graph (DAG) & Adjacency List Storage">
                  In software graphs (dependency managers, compiler control-flow graphs, and{' '}
                  <strong>Directed Acyclic Graphs (DAGs)</strong>), sparse graphs with{' '}
                  <MathFormula tex="|E| = O(|V|)" /> use an <strong>Adjacency List (Adj)</strong> in{' '}
                  <MathFormula tex="\Theta(|V| + |E|)" /> space—using the Handshaking Lemma directly to bound total
                  list entries at <MathFormula tex="2|E|" /> rather than the{' '}
                  <MathFormula tex="\Theta(|V|^2)" /> matrix!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine people at a meetup shaking hands. Every single handshake joins <strong>two</strong> hands—so if
                you ask each person “how many hands did you shake?” and add all their answers together, you get twice
                the total number of handshakes. That everyday sanity check is the entire{' '}
                <strong>Handshaking Lemma</strong>.
              </p>
              <p>
                Trace it right on the 4-vertex graph on the left: it has 5 edges (<MathFormula tex="e_1" /> through{' '}
                <MathFormula tex="e_5" />), including diagonal <MathFormula tex="e_5" /> joining <code>A</code> and{' '}
                <code>C</code>. Reading off the colored degree badges gives <MathFormula tex="\deg(A)=3" />,{' '}
                <MathFormula tex="\deg(B)=2" />, <MathFormula tex="\deg(C)=3" />, and <MathFormula tex="\deg(D)=2" />.
                Add them up: <MathFormula tex="3 + 2 + 3 + 2 = 10 = 2 \times 5" />. Notice that even if you erase any
                edge, two vertices each drop by 1, so the sum always drops by 2 and stays even.
              </p>
              <p>
                Look at the amber callout box on the right for the surprising corollary: the number of{' '}
                <strong>odd-degree vertices</strong> must <em>always</em> be even! (Here <code>A</code> and{' '}
                <code>C</code> give count 2.) You can never build a graph with, say, 3 people who each shook an odd
                number of hands, because three odd numbers add up to an odd total—contradicting{' '}
                <MathFormula tex="2|E|" />. In the derivation below, notice how the proof uses{' '}
                <strong>double counting</strong>: we build a checklist of all <code>(vertex, touching edge)</code>{' '}
                pairs and total it once by vertex (getting <MathFormula tex="\sum \deg(v)" />) and once by edge
                (getting <MathFormula tex="2|E|" />). Finally, the exact same counting idea tells software engineers
                why an <strong>Adjacency List</strong> stores a sparse undirected graph in exactly{' '}
                <MathFormula tex="|V| + 2|E|" /> slots—tiny compared to an <MathFormula tex="|V| \times |V|" />{' '}
                matrix! For directed graphs, each arrow contributes 1 to one node’s out-degree and 1 to another’s
                in-degree, giving <MathFormula tex="\sum \text{outdeg}(v) = \sum \text{indeg}(v) = |E|" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Graph Theory (5th ed.) — Chapter 1: The Basics',
              authors: 'Diestel, R.',
              venue: 'Springer Graduate Texts in Mathematics, Vol. 173',
              year: 2017,
            },
          ],
        },
        {
          id: 'graph-isomorphism-invariants',
          title: 'Graph Isomorphism & Structural Invariants',
          subtitle: 'Two drawings are the same graph iff an edge-preserving vertex bijection φ: V₁ → V₂ exists',
          tag: 'Concept · Section 7.1.1',
          fragments: 2,
          takeaway:
            'Matching |V|, |E|, and degree sequence is necessary but NOT sufficient for isomorphism—disprove with invariants like connectivity or girth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <IsomorphismTrapSvg />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Formal Definition: G₁ ≅ G₂</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Graphs <MathFormula tex="G_1 = (V_1, E_1)" /> and <MathFormula tex="G_2 = (V_2, E_2)" /> are{' '}
                      <strong>isomorphic</strong> iff there exists a bijection{' '}
                      <MathFormula tex="\varphi: V_1 \to V_2" /> such that{' '}
                      <MathFormula tex="\{u, v\} \in E_1 \iff \{\varphi(u), \varphi(v)\} \in E_2" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Isomorphism Invariants (Fast Rejectors)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Any isomorphism preserves: (1) <MathFormula tex="|V|" /> and <MathFormula tex="|E|" />, (2) sorted
                      degree sequence, (3) connected component sizes, and (4) <strong>girth</strong> (shortest cycle
                      length) / subgraph counts.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Degree-Sequence Trap & Complexity Frontier">
                  Both <MathFormula tex="C_6" /> and <MathFormula tex="K_3 \sqcup K_3" /> are 2-regular on 6 vertices,
                  yet <MathFormula tex="C_6 \not\cong K_3 \sqcup K_3" /> because <MathFormula tex="C_6" /> is connected
                  with girth 6 whereas <MathFormula tex="K_3 \sqcup K_3" /> has two components of girth 3. In general,
                  Graph Isomorphism sits in quasipolynomial time{' '}
                  <MathFormula tex="2^{O((\log n)^3)}" /> (Babai 2016) and is not known to be{' '}
                  <strong>Non-deterministic Polynomial-time Complete (NP-complete)</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A graph is defined by <em>who connects to whom</em>—not by where you drop the dots on paper. Two
                different-looking drawings represent the exact same underlying structure (written{' '}
                <MathFormula tex="G_1 \cong G_2" />, read “isomorphic”) when you can simply rename the vertices of{' '}
                <MathFormula tex="G_1" /> using a one-to-one, onto mapping (a <strong>bijection</strong>{' '}
                <MathFormula tex="\varphi: V_1 \to V_2" />) so that every edge becomes an edge and every non-edge stays
                a non-edge.
              </p>
              <p>
                Because testing all <MathFormula tex="n!" /> possible renamings is hopelessly slow even for moderate{' '}
                <MathFormula tex="n" />, graph theorists rely on a smart shortcut called an{' '}
                <strong>isomorphism invariant</strong>—any structural property that renaming cannot change. Think of
                invariants like fingerprints: if two graphs disagree on even <em>one</em> invariant, they cannot possibly
                be isomorphic! Check the dramatic trap drawn above. Both <MathFormula tex="G_1 = C_6" /> (one big
                hexagon) and <MathFormula tex="G_2 = K_3 \sqcup K_3" /> (two separate triangles, where{' '}
                <MathFormula tex="\sqcup" /> means disjoint union) have 6 vertices, 6 edges, and the exact same sorted{' '}
                <strong>degree sequence</strong> <code>(2, 2, 2, 2, 2, 2)</code>. Someone who stops checking there
                would be fooled! Yet the moment you check <strong>connectivity</strong> (1 component vs. 2 components)
                or <strong>girth</strong> (shortest cycle length 6 vs. 3), the disguise collapses instantly:{' '}
                <MathFormula tex="G_1 \not\cong G_2" />.
              </p>
              <p>
                Keep the asymmetry crisp in your mind: to <strong>disprove</strong> isomorphism, you only need{' '}
                <em>one</em> mismatching invariant. To <strong>prove</strong> isomorphism, matching invariants are never
                enough—you must actually write down the explicit renaming table <MathFormula tex="\varphi" /> and
                confirm every single edge matches. Intriguingly, Graph Isomorphism lives in a rare complexity middle
                ground: no polynomial-time algorithm is known, yet László Babai proved in 2016 that it runs in
                quasipolynomial time <MathFormula tex="2^{O((\log n)^3)}" />—far faster than brute-force search and
                widely believed <em>not</em> to be NP-complete.
              </p>
            </>
          ),
          references: [
            {
              label: 'Graph Isomorphism in Quasipolynomial Time',
              authors: 'Babai, L.',
              venue: 'Proceedings of the 48th Annual ACM Symposium on Theory of Computing (STOC), pp. 684–697',
              year: 2016,
            },
          ],
        },
      ],
    },
    {
      id: 'eulerian-hamiltonian-tours',
      number: '7.1.2',
      title: 'Eulerian Circuits vs. Hamiltonian Cycles',
      depth: 'mechanism',
      summary:
        'Contrast edge-covering Eulerian walks (linear-time O(|V|+|E|) via local even-degree parity and Hierholzer splicing) with vertex-covering Hamiltonian cycles (global NP-complete search).',
      terms: [
        'Eulerian Circuit',
        'Eulerian Trail',
        'Hierholzer Algorithm',
        'Hamiltonian Cycle',
        'Dirac Theorem',
      ],
      slides: [
        {
          id: 'eulerian-circuits-hierholzer',
          title: 'Eulerian Circuits & Hierholzer’s O(|V| + |E|) Algorithm',
          subtitle: 'Traverse every edge exactly once: local degree parity is both necessary and sufficient',
          tag: 'Mechanism · Section 7.1.2',
          fragments: 2,
          takeaway:
            'A connected multigraph has an Eulerian circuit iff every vertex has even degree (and an open Eulerian trail iff 0 or 2 vertices have odd degree).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <EulerVsHamiltonSvg />

              <Fragment index={1}>
                <CodeWalkthrough
                  title="Hierholzer’s Linear-Time Eulerian Circuit Splicing"
                  filename="hierholzer.py"
                  language="python"
                  code={HIERHOLZER_CODE}
                  steps={[
                    {
                      title: 'Build Edge-ID Adjacency & Next-Edge Cursor',
                      lines: [2, 3, 4, 5, 6, 7, 8, 9],
                      tag: 'O(|V| + |E|) Setup',
                      explanation:
                        'Assign each undirected edge an integer eid so used[eid] marks deletion in O(1), and idx[u] tracks the next unexamined neighbor—avoiding O(deg v) list.remove() scans.',
                    },
                    {
                      title: 'Skip Used Edges & Walk Greedily',
                      lines: [10, 11, 12, 13, 14, 15, 16, 17, 18],
                      tag: 'Amortized O(1)',
                      explanation:
                        'Advance idx[u] monotonically past already-used edges (at most deg(u) total steps across the entire run), mark used[eid] = True, and push v.',
                    },
                    {
                      title: 'Backtrack & Splice Nested Cycles',
                      lines: [19, 20, 21],
                      tag: 'Splicing',
                      explanation:
                        'When idx[u] reaches len(adj[u]), pop u into circuit. Earlier stack vertices with remaining unused edges automatically launch sub-tours spliced cleanly into the reverse post-order tour.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="De Bruijn Graphs & Genome Assembly">
                  Modern short-read genome assemblers (Velvet, SPAdes) construct a <strong>De Bruijn graph</strong>{' '}
                  whose edges are overlapping sequencing <MathFormula tex="k" />-mers and reconstruct chromosomes as{' '}
                  <strong>Eulerian trails</strong> in <MathFormula tex="O(|V| + |E|)" /> time—avoiding the intractable
                  Hamiltonian formulation!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In 1736, Leonhard Euler launched all of graph theory while solving a puzzle from the city of
                Königsberg: could you stroll across all seven river bridges exactly once and return home? In graph
                language, that asks for an <strong>Eulerian circuit</strong>—a closed trail that uses every{' '}
                <em>edge</em> exactly once (revisiting vertices is completely fine). Look at Panel A above: Königsberg
                becomes a 4-vertex multigraph whose degrees are <code>5, 3, 3, 3</code>.
              </p>
              <p>
                Here is the clean invariant that settles every Eulerian question instantly: whenever your walk passes
                through an intermediate vertex, it arrives on <em>one</em> unused edge and leaves on <em>another</em>{' '}
                unused edge—consuming edges in pairs! Therefore, in a closed circuit (where the start vertex pairs its
                very first exit with its very last return), <strong>every single vertex must have even degree</strong>.
                In an open <strong>Eulerian trail</strong> (different start and end), only the start and end nodes may
                have odd degree—so at most 2 odd vertices are allowed. Königsberg has 4 odd vertices, so no bridge tour
                can exist! (Check the Handshaking Lemma: you can never have exactly 1 odd vertex either.)
              </p>
              <p>
                Even better, knowing an Eulerian circuit exists makes constructing it blazingly fast with{' '}
                <strong>Hierholzer’s algorithm</strong>. Walk through the Python code step by step: because every
                degree is even, if you walk greedily along unused edges from <code>start</code>, the only place you can
                ever run out of fresh edges is right back at <code>start</code>, closing a loop. If any vertex along
                that loop still has unused edges left over, you simply detour into a sub-loop and splice it back in!
                The stack + <code>idx[u]</code> cursor pattern automates that splicing in a single linear pass: each
                edge is inspected and pushed onto the stack once, then popped into <code>circuit</code> once when its
                vertex has no unused edges left. Reversing <code>circuit</code> at the end outputs the complete tour in{' '}
                <MathFormula tex="O(|V| + |E|)" /> time—the exact trick that lets bioinformatics assemblers stitch
                millions of DNA fragments together in minutes instead of centuries.
              </p>
            </>
          ),
          references: [
            {
              label: 'Solutio problematis ad geometriam situs pertinentis (Seven Bridges of Königsberg)',
              authors: 'Euler, L.',
              venue: 'Commentarii Academiae Scientiarum Imperialis Petropolitanae, 8, pp. 128–140',
              year: 1736,
            },
            {
              label: 'Über die Möglichkeit, einen Linienzug ohne Wiederholung und ohne Unterbrechung zu umfahren',
              authors: 'Hierholzer, C.',
              venue: 'Mathematische Annalen, 6(1), pp. 30–32',
              year: 1873,
            },
          ],
        },
        {
          id: 'hamiltonian-cycles-complexity',
          title: 'Hamiltonian Cycles, Dirac’s Theorem & the P vs. NP Chasm',
          subtitle:
            'Visiting every vertex once flips tractability from linear Polynomial Time (P) to Non-deterministic Polynomial-time Complete (NP-complete)',
          tag: 'Mechanism · Section 7.1.2',
          fragments: 2,
          takeaway:
            'Unlike Eulerian circuits, no local degree-parity characterization exists for Hamiltonian cycles: the decision problem is NP-complete, though Dirac’s bound deg(v) ≥ n/2 suffices.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Exact Tour Verification / Search Cost at n = 20 Vertices"
                defaultScale="log"
                items={[
                  {
                    label: 'Eulerian Circuit (Hierholzer)',
                    sublabel: 'O(|V| + |E|), assuming E = 60 edges',
                    value: 80,
                    displayValue: '80 ops (Linear)',
                    tone: 'ok',
                  },
                  {
                    label: 'Hamiltonian Dynamic Programming (Held–Karp)',
                    sublabel: 'O(n² · 2ⁿ) subset bitmask DP',
                    value: 419430400,
                    displayValue: '4.19 × 10⁸ ops',
                    tone: 'warn',
                  },
                  {
                    label: 'Naive Hamiltonian Permutation Search',
                    sublabel: '(n − 1)! / 2 candidate vertex cycles',
                    value: 60822550204416000,
                    displayValue: '6.08 × 10¹⁶ cycles',
                    tone: 'danger',
                  },
                ]}
                footnote="Even with Held–Karp Dynamic Programming (DP), exact Hamiltonian Cycle / Traveling Salesperson Problem (TSP) grows exponentially in n."
              />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Sufficient Condition: Dirac’s Theorem (1952)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="G" /> is a simple graph with <MathFormula tex="n \ge 3" /> vertices and{' '}
                      <MathFormula tex="\deg(v) \ge n/2" /> for <em>every</em> vertex <MathFormula tex="v" />, then{' '}
                      <MathFormula tex="G" /> is guaranteed to contain a Hamiltonian cycle (not necessary: e.g.{' '}
                      <MathFormula tex="C_{100}" /> has <MathFormula tex="\deg = 2 &lt; 50" /> yet is Hamiltonian).
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Proving a Graph is Non-Hamiltonian
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Three standard witnesses: (1) a cut vertex or bridge (cannot enter &amp; leave a component twice
                      without repeating the cut vertex), (2) a vertex <MathFormula tex="v" /> with{' '}
                      <MathFormula tex="\deg(v) \le 1" />, or (3) a bipartite graph{' '}
                      <MathFormula tex="(L \cup R, E)" /> with <MathFormula tex="|L| \ne |R|" />!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Bipartite Parity Obstruction">
                  Every cycle in a bipartite graph alternates between <MathFormula tex="L" /> and{' '}
                  <MathFormula tex="R" />, so any Hamiltonian cycle must visit the same number of vertices in both
                  parts. If <MathFormula tex="|L| \ne |R|" />, no Hamiltonian cycle can exist—even when every vertex has
                  high degree!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Now change just <em>one word</em> in Euler’s question: instead of crossing every <strong>edge</strong>{' '}
                exactly once, ask for a cycle that visits every <strong>vertex</strong> exactly once. That is a{' '}
                <strong>Hamiltonian cycle</strong>—and that tiny wording tweak opens one of the widest chasms in all of
                computer science.
              </p>
              <p>
                Look at the log-scale chart at <MathFormula tex="n = 20" /> vertices. Checking for an Eulerian circuit
                with Hierholzer’s algorithm takes around 80 operations. By contrast, even the clever Held–Karp dynamic
                programming algorithm for Hamiltonian Cycle jumps past 400 million operations (<MathFormula tex="O(n^2 2^n)" />
                ), and naive cycle enumeration explodes past <MathFormula tex="6 \times 10^{16}" /> candidates! Why the
                dramatic jump? Because Eulerian existence reduces to a purely <em>local</em> check (is every vertex’s
                degree even?), whereas Hamiltonian existence depends on the <em>global</em> wiring of the whole graph.
                In fact, Richard Karp proved in 1972 that Hamiltonian Cycle is <strong>NP-complete</strong>: if someone
                hands you a candidate cycle, you can verify it in linear time, yet no polynomial-time algorithm is known
                to find one in general.
              </p>
              <p>
                Because we lack a simple “if and only if” rule, mathematicians use one-way shortcuts. To prove a graph{' '}
                <em>is</em> Hamiltonian without searching, check <strong>Dirac’s Theorem</strong>: if every vertex in a
                simple graph (<MathFormula tex="n \ge 3" />) connects to at least half the graph (
                <MathFormula tex="\deg(v) \ge n/2" />), a Hamiltonian cycle is guaranteed. (Ore’s Theorem generalizes
                this to <MathFormula tex="\deg(u) + \deg(v) \ge n" /> for every non-adjacent pair.) Remember that Dirac
                is <em>sufficient, not necessary</em>—a giant ring <MathFormula tex="C_{100}" /> has degree 2 everywhere
                and is obviously Hamiltonian. On the flip side, to prove a graph is <em>not</em> Hamiltonian, look for
                one of the three structural witnesses on the right: a cut vertex or bridge (like the bowtie graph on the
                previous slide—crossing between the two triangles forces you to repeat hub <code>c</code>), a degree-1
                dead end, or an imbalanced bipartite split <MathFormula tex="|L| \ne |R|" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Some Theorems on Abstract Graphs',
              authors: 'Dirac, G. A.',
              venue: 'Proceedings of the London Mathematical Society, s3-2(1), pp. 69–81',
              year: 1952,
            },
            {
              label: 'Reducibility Among Combinatorial Problems',
              authors: 'Karp, R. M.',
              venue: 'Complexity of Computer Computations, Plenum Press, pp. 85–103',
              year: 1972,
            },
          ],
        },
        {
          id: 'check-euler-hamilton',
          title: 'Diagnostic Check: Eulerian vs. Hamiltonian Obstructions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'A connected graph with all even degrees is always Eulerian, yet imbalanced bipartite sides |L| ≠ |R| immediately forbid a Hamiltonian cycle.',
          visual: (
            <CheckQuestion
              scenario="Consider the complete bipartite graph K_{2,4} (partition sizes |L| = 2 and |R| = 4, with all 2 × 4 = 8 edges between L and R)."
              prompt="Which statement accurately classifies K_{2,4} for Eulerian circuits and Hamiltonian cycles?"
              options={[
                {
                  id: 'a',
                  label: 'Neither Eulerian nor Hamiltonian (because it has no odd cycles)',
                  detail: 'Bipartite graphs cannot possess Eulerian circuits.',
                },
                {
                  id: 'b',
                  label: 'Both Eulerian and Hamiltonian (every vertex has degree ≥ 2)',
                  detail: 'Minimum degree 2 guarantees both an Eulerian circuit and a Hamiltonian cycle.',
                },
                {
                  id: 'c',
                  label: 'Hamiltonian but NOT Eulerian (vertices in L have degree 4, vertices in R have degree 2)',
                  detail: 'Unequal degrees between L and R forbid Eulerian tours.',
                },
                {
                  id: 'd',
                  label: 'Eulerian (all degrees are even: 4 and 2) but NOT Hamiltonian (|L| = 2 ≠ |R| = 4)',
                  detail: 'Every cycle alternates L–R, so any spanning cycle must cover equal counts from L and R.',
                },
              ]}
              correctId="d"
              explanation="In K_{2,4}, the 2 vertices in L each have degree 4 and the 4 vertices in R each have degree 2. Since K_{2,4} is connected and every degree is even, it has an Eulerian circuit! However, any cycle in a bipartite graph alternates between L and R, visiting |L| and |R| vertices equally—so |L| = 2 ≠ |R| = 4 makes a Hamiltonian cycle impossible."
            />
          ),
          notes: (
            <>
              <p>
                Keep the two tests completely separate in your head! For an <strong>Eulerian circuit</strong>, only
                ask: is the graph connected (ignoring isolated vertices) and is <em>every</em> vertex degree even? Unequal
                degrees like 4 and 2 are completely fine. For a <strong>Hamiltonian cycle</strong> in a bipartite graph,
                check <MathFormula tex="|L| = |R|" /> first: because every step crosses from one side to the other,
                returning to your starting side after visiting all vertices forces equal team sizes.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'trees-prufer-codes',
      number: '7.1.3',
      title: 'Trees, |E| = |V| − 1 Invariants & Prüfer Bijections',
      depth: 'internals',
      summary:
        'Prove the characterizing invariants of trees via leaf-peeling induction, and construct the bijective Prüfer sequence encoding yielding Cayley’s n^(n−2) labeled tree count.',
      terms: [
        'Tree',
        'Leaf',
        'Bridge Edge',
        'Spanning Tree',
        'Prüfer Sequence',
        'Cayley Formula',
      ],
      slides: [
        {
          id: 'trees-characterizations',
          title: 'Tree Equivalences & Leaf-Peeling Proof of |E| = |V| − 1',
          subtitle: 'Any two of {connected, acyclic, |E| = |V| − 1} automatically imply the third',
          tag: 'Internals · Section 7.1.3',
          fragments: 2,
          takeaway:
            'Every finite tree on n ≥ 2 vertices has at least two leaves (degree-1 vertices); peeling a leaf proves |E| = |V| − 1 by induction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TreeLeafPeelingSvg />
              <Derivation
                title="Inductive Proof of |E| = |V| − 1 via Maximal-Path Leaf Existence"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Lemma: Every Tree with n ≥ 2 Vertices Has ≥ 2 Leaves',
                    tex: String.raw`P = (v_0, v_1, \dots, v_k) \text{ longest simple path in } T \implies \deg(v_0) = \deg(v_k) = 1`,
                    note: 'If v₀ had a second neighbor u ≠ v₁, either u ∈ P (creating a cycle!) or u ∉ P (extending P, contradicting maximality).',
                  },
                  {
                    label: 'Base Case (n = 1)',
                    tex: String.raw`|V| = 1,\; |E| = 0 = 1 - 1`,
                    note: 'A single isolated vertex is connected, acyclic, and satisfies |E| = |V| − 1.',
                  },
                  {
                    label: 'Inductive Step (Peel a Leaf v₀)',
                    tex: String.raw`T' = T \setminus \{v_0\} \text{ is connected & acyclic on } n - 1 \text{ vertices} \implies |E(T)| = |E(T')| + 1 = (n - 2) + 1 = n - 1`,
                    note: 'Deleting a degree-1 vertex cannot disconnect any remaining pair nor introduce a cycle.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Four Equivalent Definitions of a Tree T</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      (1) Connected &amp; acyclic · (2) Connected with <MathFormula tex="|E| = |V| - 1" /> · (3)
                      Acyclic with <MathFormula tex="|E| = |V| - 1" /> · (4) Unique simple path between every pair{' '}
                      <MathFormula tex="u, v \in V" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Minimally Connected &amp; Maximally Acyclic
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Removing any edge splits <MathFormula tex="T" /> into two components (every edge is a{' '}
                      <strong>bridge</strong>); adding any edge creates a unique cycle—the foundation of Kruskal and
                      Prim <strong>Minimum Spanning Tree (MST)</strong> exchange proofs!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Forest Formula (k Components)">
                  If an acyclic graph (a <strong>forest</strong>) has <MathFormula tex="k" /> connected components,
                  summing <MathFormula tex="|V_i| - 1" /> across all <MathFormula tex="k" /> tree components yields{' '}
                  <MathFormula tex="|E| = |V| - k" />. Equivalently, every step of Kruskal’s MST algorithm merges two
                  components, reducing <MathFormula tex="k" /> by 1 until <MathFormula tex="k = 1" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>tree</strong> is the leanest possible connected network: enough edges to reach every node,
                with zero redundant cycles. In the illustration above, our 6-node tree has 5 edges—and a{' '}
                <strong>leaf</strong> is simply a degree-1 endpoint (nodes <code>2</code>, <code>4</code>, and{' '}
                <code>6</code>).
              </p>
              <p>
                Before proving <MathFormula tex="|E| = |V| - 1" /> by induction, we must prove a subtle helper lemma:
                does every finite tree with at least 2 vertices <em>even have</em> a leaf? The{' '}
                <strong>longest simple path</strong> argument nails this cleanly without circularity. Highlight the
                longest simple path in the tree—in our drawing, <code>2 → 3 → 1 → 5 → 6</code> has 4 edges. Look at
                its left endpoint <code>2</code>: it already connects to <code>3</code>. Could it have a{' '}
                <em>second</em> neighbor <code>u</code>? Only two possibilities exist: either <code>u</code> already
                sits somewhere on the path (closing a cycle, impossible in a tree!) or <code>u</code> is brand new
                (giving an even longer path, contradicting maximality!). Therefore both endpoints of{' '}
                <MathFormula tex="P" /> must have degree 1—guaranteeing at least two leaves!
              </p>
              <p>
                Once a leaf exists, induction is effortless. On the right side of the diagram, peel off leaf{' '}
                <code>2</code> along with its single incident edge. Because no route between other vertices can pass
                through a degree-1 dead end, the remaining graph <MathFormula tex="T'" /> is still connected and still
                acyclic on <MathFormula tex="n - 1" /> vertices. By the inductive hypothesis,{' '}
                <MathFormula tex="|E(T')| = n - 2" />, so putting leaf <code>2</code> and its edge back yields{' '}
                <MathFormula tex="|E(T)| = n - 1" />. As a bonus, notice how this scales to a{' '}
                <strong>forest</strong> (a collection of <MathFormula tex="k" /> disjoint trees): summing{' '}
                <MathFormula tex="|V_i| - 1" /> across all <MathFormula tex="k" /> components gives{' '}
                <MathFormula tex="|E| = |V| - k" />, which explains why Kruskal’s Minimum Spanning Tree algorithm starts
                with <MathFormula tex="n" /> isolated components and always halts after adding exactly{' '}
                <MathFormula tex="n - 1" /> edges!
              </p>
            </>
          ),
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.) — Appendix B.5: Trees',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'prufer-codes-cayley',
          title: 'Prüfer Sequence Bijection & Cayley’s Formula (nⁿ⁻²)',
          subtitle: 'Compress any labeled n-node tree into a unique sequence of n − 2 vertex labels',
          tag: 'Internals · Section 7.1.3',
          fragments: 2,
          takeaway:
            'Prüfer encoding establishes a bijection between labeled trees on {1, …, n} and {1, …, n}^{n−2}, proving Cayley’s Formula |Tₙ| = n^{n−2}; each vertex v appears deg(v) − 1 times.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Prüfer Encoding Trace on 6-Node Tree {2–3, 4–3, 3–1, 1–5, 6–5} (Same Tree as Above)"
                columns={['State Field', 'Current Value', 'Step Change']}
                steps={[
                  {
                    label: 'Initial Tree',
                    summary: '6 vertices {1..6}, 5 edges. Leaves (degree 1) are {2, 4, 6}. Repeat until 2 vertices remain.',
                    state: {
                      'Remaining Edges': '{2-3, 4-3, 3-1, 1-5, 6-5}',
                      'Current Leaves': '{2, 4, 6}',
                      'Smallest Leaf → Neighbor': 'pending',
                      'Prüfer Code': '[]',
                    },
                  },
                  {
                    label: 'Peel Leaf 2',
                    summary: 'Smallest leaf is 2; record its neighbor 3 and delete 2.',
                    state: {
                      'Remaining Edges': '{4-3, 3-1, 1-5, 6-5}',
                      'Current Leaves': '{4, 6}',
                      'Smallest Leaf → Neighbor': '2 → 3',
                      'Prüfer Code': '[3]',
                    },
                  },
                  {
                    label: 'Peel Leaf 4',
                    summary: 'Smallest leaf is 4; record its neighbor 3. Deleting 4 drops deg(3) to 1, making 3 a new leaf!',
                    state: {
                      'Remaining Edges': '{3-1, 1-5, 6-5}',
                      'Current Leaves': '{3, 6}',
                      'Smallest Leaf → Neighbor': '4 → 3',
                      'Prüfer Code': '[3, 3]',
                    },
                  },
                  {
                    label: 'Peel Leaf 3',
                    summary: 'Smallest leaf is now 3; record its neighbor 1 and delete 3. Vertex 1 becomes a leaf.',
                    state: {
                      'Remaining Edges': '{1-5, 6-5}',
                      'Current Leaves': '{1, 6}',
                      'Smallest Leaf → Neighbor': '3 → 1',
                      'Prüfer Code': '[3, 3, 1]',
                    },
                  },
                  {
                    label: 'Peel Leaf 1 → Done',
                    status: 'ok',
                    summary: 'Smallest leaf is 1; record neighbor 5. Only 2 vertices {5, 6} remain (edge 6-5), so encoding halts!',
                    state: {
                      'Remaining Edges': '{6-5} (2 vertices left)',
                      'Current Leaves': '{5, 6}',
                      'Smallest Leaf → Neighbor': '1 → 5',
                      'Prüfer Code': '[3, 3, 1, 5]',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Degree Invariant &amp; Bijective Decoding
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Each vertex <MathFormula tex="v \in \{1,\dots,n\}" /> enters the Prüfer code once for every{' '}
                    <em>non-final</em> incident edge deleted from a neighbor, so{' '}
                    <MathFormula tex="\deg_T(v) = 1 + \text{count}(v \text{ in code})" />! Here{' '}
                    <code>[3, 3, 1, 5]</code> immediately recovers degrees{' '}
                    <MathFormula tex="(2,1,3,1,2,1)" /> and reconstructs the exact 5 edges in{' '}
                    <MathFormula tex="O(n)" /> time.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Cayley’s Formula via Product Rule">
                  Because every sequence of length <MathFormula tex="n - 2" /> over <MathFormula tex="\{1,\dots,n\}" />{' '}
                  decodes to a unique labeled tree, the exact number of labeled trees on <MathFormula tex="n" />{' '}
                  vertices (and spanning trees of <MathFormula tex="K_n" />) is{' '}
                  <MathFormula tex="n^{n-2}" /> (for <MathFormula tex="n = 6" />, <MathFormula tex="6^4 = 1{,}296" />{' '}
                  labeled trees).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                How many distinct labeled trees can you build on <MathFormula tex="n" /> numbered vertices{' '}
                <MathFormula tex="\{1, 2, \dots, n\}" />? For <MathFormula tex="n = 2" />, just 1. For{' '}
                <MathFormula tex="n = 3" />, 3 (pick which vertex sits in the middle). For <MathFormula tex="n = 4" />,
                16 (12 paths + 4 stars). Arthur Cayley spotted the astonishing pattern{' '}
                <MathFormula tex="n^{n-2}" /> in 1889, and Heinz Prüfer proved it in 1918 using a brilliantly simple{' '}
                <strong>bijection</strong>—turning every tree into a unique list of <MathFormula tex="n - 2" /> numbers,
                like serializing a data structure to disk!
              </p>
              <p>
                Step through the trace table right above (it encodes the exact 6-node tree drawn on the previous slide).
                The rule is always the same: find the <strong>smallest-numbered leaf</strong>, write down its lone
                neighbor, and delete that leaf from the tree. First, among leaves <code>{'{2, 4, 6}'}</code>,{' '}
                <code>2</code> is smallest, so we write down neighbor <code>3</code> and delete <code>2</code>. Next,{' '}
                <code>4</code> is smallest, so we write down <code>3</code> again and delete <code>4</code>—which drops{' '}
                <code>3</code>’s degree from 3 down to 1, making <code>3</code> a fresh leaf! Next, <code>3</code> is
                smallest (write <code>1</code>), then <code>1</code> is smallest (write <code>5</code>). Only the pair{' '}
                <code>{'{5, 6}'}</code> remains, so we stop with code <code>[3, 3, 1, 5]</code>.
              </p>
              <p>
                Why is this encoding completely reversible? Because a vertex’s label gets written down each time one of
                its neighbors is peeled away, <em>except</em> for its very last remaining edge—so{' '}
                <MathFormula tex="\deg(v) = 1 + \text{count}(v \text{ in code})" />! To decode{' '}
                <code>[3, 3, 1, 5]</code> back into edges, initialize each label’s degree from that count (leaves have
                count 0), repeatedly pair the <em>smallest current leaf</em> with the <em>next code entry</em>,
                decrement both degrees, and finish by connecting the final two surviving nodes. Since there are{' '}
                <MathFormula tex="n" /> independent choices for each of the <MathFormula tex="n - 2" /> slots in a Prüfer
                code, the Product Rule gives exactly <MathFormula tex="n^{n-2}" /> labeled trees! (That beautifully
                connects enumerative bijective counting with tree invariants.)
              </p>
            </>
          ),
          references: [
            {
              label: 'A Theorem on Trees',
              authors: 'Cayley, A.',
              venue: 'Quarterly Journal of Pure and Applied Mathematics, 23, pp. 376–378',
              year: 1889,
            },
            {
              label: 'Neuer Beweis eines Satzes über Permutationen',
              authors: 'Prüfer, H.',
              venue: 'Archiv der Mathematik und Physik, 27, pp. 742–744',
              year: 1918,
            },
          ],
        },
        {
          id: 'check-trees-prufer',
          title: 'Diagnostic Check: Prüfer Code Degree Reconstruction',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.3',
          fragments: 0,
          takeaway:
            'A length-(n − 2) Prüfer sequence fixes every vertex’s degree as deg(v) = 1 + occurrences(v), allowing instant degree-distribution counting.',
          visual: (
            <CheckQuestion
              scenario="A labeled tree T on vertex set {1, 2, 3, 4, 5, 6, 7} has Prüfer sequence P = [4, 4, 1, 4, 2]."
              prompt="How many leaves (vertices of degree 1) does T have, and what is the degree of vertex 4?"
              options={[
                {
                  id: 'a',
                  label: '3 leaves; deg(4) = 3',
                  detail: 'Only labels {3, 5, 6} are leaves, and 4 appears 3 times.',
                },
                {
                  id: 'b',
                  label: '4 leaves ({3, 5, 6, 7}); deg(4) = 4',
                  detail: 'Vertices absent from P have degree 1, and deg(4) = 1 + 3 = 4.',
                },
                {
                  id: 'c',
                  label: '2 leaves ({1, 2}); deg(4) = 3',
                  detail: 'Leaves are the labels appearing once in P.',
                },
                {
                  id: 'd',
                  label: '5 leaves; deg(4) = 5',
                  detail: 'Since P has length 5, 5 vertices must be leaves.',
                },
              ]}
              correctId="b"
              explanation="For n = 7, the Prüfer code has length n − 2 = 5, and deg(v) = 1 + count(v in P). Vertex 4 appears 3 times in [4, 4, 1, 4, 2], so deg(4) = 1 + 3 = 4. The four labels absent from P are {3, 5, 6, 7}, each having degree 1 + 0 = 1 (4 leaves total)."
            />
          ),
          notes: (
            <>
              <p>
                Always sanity-check your answer with the Handshaking Lemma! Here{' '}
                <MathFormula tex="\deg(1)=2,\; \deg(2)=2,\; \deg(4)=4" />, plus four leaves of degree 1 gives{' '}
                <MathFormula tex="2 + 2 + 4 + 4(1) = 12 = 2(7 - 1)" /> edges. Remember that the labels missing from the
                Prüfer code are always the initial leaves of the tree.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
