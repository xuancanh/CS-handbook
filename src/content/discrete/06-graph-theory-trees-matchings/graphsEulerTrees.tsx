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

function HandshakingGraphSvg() {
  const nodes = [
    { id: 'A', x: 110, y: 66, deg: 3 },
    { id: 'B', x: 265, y: 66, deg: 2 },
    { id: 'C', x: 265, y: 170, deg: 3 },
    { id: 'D', x: 110, y: 170, deg: 2 },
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
            <rect x={mx - 12} y={my - 9} width="24" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={mx} y={my + 3} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {e.label}
            </text>
          </g>
        );
      })}

      {nodes.map((n) => {
        const isOdd = n.deg % 2 === 1;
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
              x={n.x < 190 ? n.x - 66 : n.x + 24}
              y={n.y - 10}
              width="42"
              height="20"
              rx="5"
              fill="var(--bg-subtle)"
              stroke={isOdd ? 'var(--warn)' : 'var(--teal)'}
            />
            <text
              x={n.x < 190 ? n.x - 45 : n.x + 45}
              y={n.y + 3.5}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isOdd ? 'var(--warn)' : 'var(--teal)'}
            >
              d={n.deg}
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
      <text x="434" y="65" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ∑ deg(v) = 3 + 2 + 3 + 2 = 10 = 2 × |E|
      </text>
      <text x="434" y="81" fontSize="10" fill="var(--text-secondary)">
        Every edge e = {'{u, v}'} contributes +1 to deg(u) and +1 to deg(v).
      </text>

      <rect x="420" y="102" width="372" height="46" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="434" y="121" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Odd-Degree Vertices: {'{A, C}'} → Count = 2 (Even!)
      </text>
      <text x="434" y="138" fontSize="10" fill="var(--text-secondary)">
        Total sum 2|E| is even ⇒ odd terms must cancel in pairs.
      </text>

      <rect x="420" y="158" width="372" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="434" y="177" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Adjacency List O(|V|+|E|) vs. Matrix O(|V|²)
      </text>
      <text x="434" y="193" fontSize="9.8" fill="var(--text-muted)">
        Directed graphs satisfy ∑ outdeg(v) = ∑ indeg(v) = |E|.
      </text>
    </svg>
  );
}

function IsomorphismTrapSvg() {
  // Left: C6 (6-cycle connected)
  const c6 = [
    { id: '1', x: 130, y: 66 },
    { id: '2', x: 245, y: 66 },
    { id: '3', x: 295, y: 122 },
    { id: '4', x: 245, y: 178 },
    { id: '5', x: 130, y: 178 },
    { id: '6', x: 80, y: 122 },
  ];
  // Right: K3 U K3 (two disjoint triangles)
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
      <rect x="368" y="92" width="66" height="32" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="401" y="113" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--danger)">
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
      aria-label="Side-by-side comparison of Königsberg multigraph failing Eulerian degree parity and a degree-2 cut-vertex graph that is Eulerian but not Hamiltonian"
    >
      {/* Left: Eulerian Circuit Obstruction */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Eulerian Fail: Königsberg (4 Odd Vertices)
      </text>
      {/* Nodes: A(center=deg 5), B(top=3), C(bottom=3), D(right=3) */}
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
          <rect x={n.x - 24} y={n.y - 14} width="48" height="28" rx="14" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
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
      {/* Left triangle: (485,68), (485,156), (614,112) */}
      <polygon points="485,68 485,156 614,112" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
      {/* Right triangle: (743,68), (743,156), (614,112) */}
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
            x={n.x - 25}
            y={n.y - 14}
            width="50"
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
            fontSize="10"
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
  number: '6.1',
  title: 'Graph Foundations, Eulerian/Hamiltonian Tours & Trees',
  summary:
    'Formal graph models, adjacency representations, the Handshaking Lemma, isomorphism invariants, Hierholzer’s Eulerian circuit algorithm, Hamiltonian NP-completeness, Tree |E| = |V| − 1 induction, and Prüfer sequence bijections.',
  status: 'ready',
  sections: [
    {
      id: 'graph-models-handshaking',
      number: '6.1.1',
      title: 'Graph Models, Isomorphism & the Handshaking Lemma',
      depth: 'concept',
      summary:
        'Model networks, dependencies, and state spaces as graphs G = (V, E); prove the Handshaking Lemma by double-counting edge endpoints and distinguish graph isomorphism from degree-sequence coincidences.',
      terms: [
        'Simple Graph',
        'Directed Acyclic Graph (DAG)',
        'Handshaking Lemma',
        'Graph Isomorphism',
        'Degree Sequence',
      ],
      slides: [
        {
          id: 'graph-models-handshaking-lemma',
          title: 'Graph Models, Degrees & the Handshaking Lemma',
          subtitle: 'Every edge contributes two endpoint degrees, forcing an even count of odd-degree vertices',
          tag: 'Concept · Section 6.1.1',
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
                      note: 'Count pairs (vertex, incident edge) in two ways over the bipartite incidence table.',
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
                A <strong>simple undirected graph</strong> <MathFormula tex="G = (V, E)" /> consists of a vertex set{' '}
                <MathFormula tex="V" /> and an edge set <MathFormula tex="E \subseteq \binom{V}{2}" /> (no self-loops or
                parallel edges). Multigraphs permit parallel edges (crucial for Königsberg bridges), while directed
                graphs orient edges as ordered pairs <MathFormula tex="(u, v)" />.
              </p>
              <p>
                The <strong>Handshaking Lemma</strong> is the canonical double-counting argument in discrete
                mathematics: summing row totals (degrees) equals summing column totals (2 per edge) in the vertex–edge
                incidence matrix.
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
          tag: 'Concept · Section 6.1.1',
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
                To <strong>prove</strong> <MathFormula tex="G_1 \cong G_2" />, exhibit an explicit vertex relabeling{' '}
                <MathFormula tex="\varphi" /> and verify every edge maps to an edge (and non-edges to non-edges). To{' '}
                <strong>disprove</strong> isomorphism, exhibit a single graph invariant on which{' '}
                <MathFormula tex="G_1" /> and <MathFormula tex="G_2" /> disagree.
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
      number: '6.1.2',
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
          tag: 'Mechanism · Section 6.1.2',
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
                Leonhard Euler founded graph theory in 1736 by proving the Seven Bridges of Königsberg admit no walk
                crossing every bridge once: a graph with 4 vertices of odd degrees (5, 3, 3, 3) cannot satisfy the
                intermediate-visit pairing invariant.
              </p>
              <p>
                Using adjacency lists with lazy edge deletion or index pointers, Hierholzer’s algorithm runs in{' '}
                <MathFormula tex="O(|V| + |E|)" /> time.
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
          tag: 'Mechanism · Section 6.1.2',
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
                Hamiltonian Cycle is one of Richard Karp’s original 21 <strong>NP-complete</strong> problems (1972).
                Note that Dirac’s condition (<MathFormula tex="\deg(v) \ge n/2" />) is <em>sufficient</em>, not
                necessary—and Ore’s Theorem generalizes it to <MathFormula tex="\deg(u) + \deg(v) \ge n" /> for all
                non-adjacent pairs <MathFormula tex="u, v" />.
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
          tag: 'Retrieval Check · Section 6.1.2',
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
                Always test Eulerian existence via <strong>connectivity + even degrees</strong>, and test bipartite
                Hamiltonian impossibility via <strong>equal partition sizes</strong> <MathFormula tex="|L| = |R|" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'trees-prufer-codes',
      number: '6.1.3',
      title: 'Trees, |E| = |V| − 1 Invariants & Prüfer Bijections',
      depth: 'internals',
      summary:
        'Prove the characterizing invariants of trees via leaf-peeling induction, and construct the bijective Prüfer sequence encoding yielding Cayley’s n^(n−2) labeled tree count.',
      terms: [
        'Tree',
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
          tag: 'Internals · Section 6.1.3',
          fragments: 2,
          takeaway:
            'Every finite tree on n ≥ 2 vertices has at least two leaves (degree-1 vertices); peeling a leaf proves |E| = |V| − 1 by induction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                Notice how the <strong>longest simple path</strong> argument avoids circularity when proving leaves exist
                in every finite tree with <MathFormula tex="n \ge 2" /> vertices.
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
          tag: 'Internals · Section 6.1.3',
          fragments: 2,
          takeaway:
            'Prüfer encoding establishes a bijection between labeled trees on {1, …, n} and {1, …, n}^{n−2}, proving Cayley’s Formula |Tₙ| = n^{n−2}; each vertex v appears deg(v) − 1 times.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Prüfer Encoding Trace on 6-Node Tree {2–3, 4–3, 3–1, 1–5, 6–5}"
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
                Arthur Cayley stated <MathFormula tex="n^{n-2}" /> in 1889; Heinz Prüfer gave this constructive bijective
                proof in 1918. Notice how it bridges Chapter 4’s <strong>bijective counting</strong> with Chapter 6’s
                tree invariants!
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
          tag: 'Retrieval Check · Section 6.1.3',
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
                Check the degree sum: <MathFormula tex="\deg(1)=2, \deg(2)=2, \deg(4)=4" />, plus four leaves of
                degree 1 gives <MathFormula tex="2 + 2 + 4 + 4(1) = 12 = 2(7 - 1)" /> edges!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
