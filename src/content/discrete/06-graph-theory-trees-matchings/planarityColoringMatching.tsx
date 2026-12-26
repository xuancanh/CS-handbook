import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { GraphColorMatchingLab } from './labs/GraphColorMatchingLab';

function PlanarK4FacesSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of non-planar crossing drawing of K4 versus planar embedding of K4 showing 4 vertices, 6 edges, and 4 faces satisfying V - E + F = 2"
    >
      {/* Left: Crossing drawing of K4 */}
      <rect x="12" y="10" width="374" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        A. Crossing Drawing of K₄ (Not Yet Planar)
      </text>
      <rect x="120" y="64" width="150" height="106" fill="none" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="120" y1="64" x2="270" y2="170" stroke="var(--danger)" strokeWidth="2.2" />
      <line x1="270" y1="64" x2="120" y2="170" stroke="var(--danger)" strokeWidth="2.2" />
      <circle cx="195" cy="117" r="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="195" y="121" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--danger)">
        ×
      </text>
      {[
        { id: '1', x: 120, y: 64 },
        { id: '2', x: 270, y: 64 },
        { id: '3', x: 270, y: 170 },
        { id: '4', x: 120, y: 170 },
      ].map((n) => (
        <g key={`c-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="195" y="196" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Crossing ≠ non-planar! Can we re-route edge (2, 4)?
      </text>

      {/* Right: Planar Embedding of K4 */}
      <rect x="404" y="10" width="404" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="420" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Planar Embedding of K₄: V = 4, E = 6, F = 4
      </text>

      {/* Outer triangle */}
      <polygon points="555,54 458,176 652,176" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="555" y1="54" x2="555" y2="136" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="458" y1="176" x2="555" y2="136" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="652" y1="176" x2="555" y2="136" stroke="var(--ok)" strokeWidth="2.2" />

      {/* Face labels */}
      <text x="524" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        F₁
      </text>
      <text x="586" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        F₂
      </text>
      <text x="555" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        F₃
      </text>
      <text x="652" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        F₄ (outer)
      </text>

      {[
        { id: '1', x: 555, y: 54 },
        { id: '2', x: 652, y: 176 },
        { id: '3', x: 458, y: 176 },
        { id: '4', x: 555, y: 136 },
      ].map((n) => (
        <g key={`p-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="13" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}

      <rect x="688" y="84" width="106" height="66" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="741" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        V − E + F
      </text>
      <text x="741" y="124" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text)">
        4 − 6 + 4 = 2
      </text>
      <text x="741" y="140" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Outer face counts!
      </text>
    </svg>
  );
}

function KuratowskiObstructionsSvg() {
  // K5 pentagon
  const k5 = [
    { id: '1', x: 195, y: 58 },
    { id: '2', x: 280, y: 112 },
    { id: '3', x: 248, y: 190 },
    { id: '4', x: 142, y: 190 },
    { id: '5', x: 110, y: 112 },
  ];
  // K3,3 bipartite
  const left = [
    { id: 'a₁', x: 495, y: 74 },
    { id: 'a₂', x: 495, y: 126 },
    { id: 'a₃', x: 495, y: 178 },
  ];
  const right = [
    { id: 'b₁', x: 705, y: 74 },
    { id: 'b₂', x: 705, y: 126 },
    { id: 'b₃', x: 705, y: 178 },
  ];

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kuratowski minimal non-planar obstructions: K5 with 5 vertices and 10 edges exceeding 3V-6=9, and K3,3 with 6 vertices and 9 edges exceeding triangle-free bound 2V-4=8"
    >
      {/* Left: K5 */}
      <rect x="12" y="10" width="380" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        K₅: V = 5, E = 10 &gt; 3V − 6 = 9 (Non-Planar)
      </text>
      {k5.map((u, i) =>
        k5.slice(i + 1).map((v) => (
          <line
            key={`k5-${u.id}-${v.id}`}
            x1={u.x}
            y1={u.y}
            x2={v.x}
            y2={v.y}
            stroke="var(--danger)"
            strokeWidth="1.6"
            opacity="0.72"
          />
        ))
      )}
      {k5.map((n) => (
        <g key={`k5n-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="13" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="202" y="209" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Crossing number cr(K₅) = 1 (needs ≥ 2 Printed Circuit Board layers)
      </text>

      {/* Right: K3,3 */}
      <rect x="412" y="10" width="396" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="428" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        K₃,₃ (Utilities): V = 6, E = 9 &gt; 2V − 4 = 8 (Triangle-Free!)
      </text>
      {left.map((u) =>
        right.map((v) => (
          <line
            key={`k33-${u.id}-${v.id}`}
            x1={u.x}
            y1={u.y}
            x2={v.x}
            y2={v.y}
            stroke="var(--purple)"
            strokeWidth="1.5"
            opacity="0.7"
          />
        ))
      )}
      {[...left, ...right].map((n) => (
        <g key={`k33n-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="14" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="610" y="209" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bipartite ⇒ no triangles (girth ≥ 4) ⇒ fails tighter 2V − 4 bound
      </text>
    </svg>
  );
}

function KempeChainSvg() {
  const neighbors = [
    { id: 'v₁', angle: -90, color: 'C1 (Blue)', fill: 'var(--accent-soft)', stroke: 'var(--accent)', txt: 'var(--accent)' },
    { id: 'v₂', angle: -18, color: 'C2 (Teal)', fill: 'var(--teal-soft)', stroke: 'var(--teal)', txt: 'var(--teal)' },
    { id: 'v₃', angle: 54, color: 'C3 (Amber)', fill: 'var(--warn-soft)', stroke: 'var(--warn)', txt: 'var(--warn)' },
    { id: 'v₄', angle: 126, color: 'C4 (Purple)', fill: 'var(--purple-soft)', stroke: 'var(--purple)', txt: 'var(--purple)' },
    { id: 'v₅', angle: 198, color: 'C5 (Red)', fill: 'var(--danger-soft)', stroke: 'var(--danger)', txt: 'var(--danger)' },
  ];
  const cx = 152;
  const cy = 128;
  const rad = 64;

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kempe chain argument on a degree-5 vertex v in a planar graph showing how swapping two alternating colors in a disconnected Kempe component frees a color for v"
    >
      {/* Left: Degree-5 neighborhood */}
      <rect x="12" y="10" width="380" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Degree-5 Planar Vertex v Surrounded by 5 Colors
      </text>

      {neighbors.map((nb) => {
        const a = (nb.angle * Math.PI) / 180;
        const nx = cx + rad * Math.cos(a);
        const ny = cy + rad * Math.sin(a);
        return (
          <g key={nb.id}>
            <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="var(--border-strong)" strokeWidth="2" />
            <circle cx={nx} cy={ny} r="16" fill={nb.fill} stroke={nb.stroke} strokeWidth="2" />
            <text x={nx} y={ny + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={nb.txt}>
              {nb.id}
            </text>
          </g>
        );
      })}

      {/* Center uncolored vertex v */}
      <circle cx={cx} cy={cy} r="18" fill="var(--bg-subtle)" stroke="var(--text)" strokeWidth="2.2" strokeDasharray="4 2" />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text)">
        v (?)
      </text>

      {/* Kempe chain indicator between v1 (C1) and v3 (C3) */}
      <path
        d="M 168 60 Q 294 114 205 174"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="5 3"
      />
      <rect x="264" y="92" width="118" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="323" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        No C1–C3 path
      </text>
      <text x="323" y="121" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        (Jordan Curve!)
      </text>

      {/* Right: 6 -> 5 -> 4 ladder */}
      <rect x="412" y="10" width="396" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="428" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Planar Coloring Ladder: 6 → 5 → 4 Colors
      </text>

      <rect x="428" y="46" width="364" height="46" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="442" y="65" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        6-Color (Easy): E ≤ 3V − 6 ⇒ ∃v with deg(v) ≤ 5
      </text>
      <text x="442" y="81" fontSize="9.6" fill="var(--text-secondary)">
        Remove v, 6-color G − v by induction, pick 1 free color out of 6!
      </text>

      <rect x="428" y="102" width="364" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="442" y="121" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        5-Color (Heawood 1890): Kempe C1↔C3 Chain Swap
      </text>
      <text x="442" y="137" fontSize="9.6" fill="var(--text-secondary)">
        If C1–C3 path connects v₁ to v₃, it traps v₂; swap C2↔C4 on v₂!
      </text>

      <rect x="428" y="158" width="364" height="46" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="442" y="177" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        4-Color (Appel–Haken 1976 / Coq 2008): χ(G) ≤ 4
      </text>
      <text x="442" y="193" fontSize="9.6" fill="var(--text-secondary)">
        Single Kempe swaps fail; RSST (1997) uses 633 reducible configs.
      </text>
    </svg>
  );
}

const CHAITIN_CODE = `def chaitin_color(adj: dict[str, set[str]], k: int) -> dict[str, int]:
    stack: list[str] = []
    remaining = {u: set(nbrs) for u, nbrs in adj.items()}
    while remaining:
        # 1. Simplify: peel any node with deg < k (guaranteed colorable!)
        low = next((u for u, nbrs in remaining.items() if len(nbrs) < k), None)
        if low is None:
            # 2. Potential spill: pick highest-degree heuristic node
            low = max(remaining, key=lambda u: len(remaining[u]))
        stack.append(low)
        for nbr in remaining.pop(low):
            remaining[nbr].discard(low)
    colors: dict[str, int] = {}
    while stack:
        u = stack.pop()
        used = {colors[v] for v in adj[u] if v in colors}
        colors[u] = next(c for c in range(k) if c not in used)  # or spill
    return colors`;

export const planarityColoringMatchingTopic: Topic = {
  id: 'planarity-coloring-matching',
  number: '6.2',
  title: 'Planarity, Graph Coloring & Bipartite Matchings',
  summary:
    'Euler’s V − E + F = 2 planar invariant, Kuratowski K₅/K₃,₃ obstructions, Brooks’ & 4-Color Kempe-chain coloring, Chaitin register allocation, Hall’s Marriage Theorem, König duality, and GraphColorMatchingLab.',
  status: 'ready',
  sections: [
    {
      id: 'planar-graphs-euler-kuratowski',
      number: '6.2.1',
      title: 'Planar Graphs, Euler’s Formula (V − E + F = 2) & Kuratowski Obstructions',
      depth: 'concept',
      summary:
        'Prove Euler’s polyhedral formula V − E + F = 2 and its edge bounds E ≤ 3V − 6 (general) and E ≤ 2V − 4 (triangle-free) to certify K₅ and K₃,₃ non-planarity.',
      terms: [
        'Planar Graph',
        'Euler Polyhedral Formula',
        'Kuratowski Theorem',
        'Graph Minor',
        'Printed Circuit Board (PCB)',
      ],
      slides: [
        {
          id: 'planar-euler-formula',
          title: 'Planar Embeddings & Euler’s Formula (V − E + F = 2)',
          subtitle: 'Every connected plane drawing obeys V − E + F = 2, capping planar density at O(V) edges',
          tag: 'Concept · Section 6.2.1',
          fragments: 2,
          takeaway:
            'Any connected simple planar graph with V ≥ 3 satisfies V − E + F = 2 and therefore E ≤ 3V − 6 (or E ≤ 2V − 4 if triangle-free).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PlanarK4FacesSvg />

              <Fragment index={1}>
                <Derivation
                  title="Deriving Planar Edge Density Bounds from Euler’s Formula"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Euler’s Formula (Induction on Cycles / Edges)',
                      tex: String.raw`V - E + F = 2 \quad (\text{connected planar graph, including outer unbounded face})`,
                      note: 'A tree has F = 1 and E = V − 1, so V − (V − 1) + 1 = 2. Each edge closing a cycle adds +1 to E and splits 1 face into 2 (+1 to F), keeping V − E + F = 2 invariant.',
                    },
                    {
                      label: 'Face–Edge Handshaking Lemma',
                      tex: String.raw`\sum_{f \in \text{Faces}} \text{len}(f) = 2E \ge g \cdot F \quad (\text{where } g \ge 3 \text{ is shortest face boundary})`,
                      note: 'Each edge borders at most 2 faces (counted twice if a bridge). For simple graphs with V ≥ 3, every face needs ≥ 3 edges.',
                    },
                    {
                      label: 'Substitute F ≤ 2E / g into V − E + F = 2',
                      tex: String.raw`2 = V - E + F \le V - E + \frac{2E}{g} \implies E \le \frac{g}{g - 2}(V - 2)`,
                      note: 'Setting g = 3 gives E ≤ 3V − 6; for triangle-free graphs (g ≥ 4, e.g. bipartite graphs), E ≤ 2V − 4!',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Linear Sparsity of Planar Networks">
                  Because <MathFormula tex="E \le 3V - 6" />, planar graphs can never be dense (<MathFormula tex="\Theta(V^2)" />
                  ): average degree <MathFormula tex="\frac{2E}{V} \le 6 - \frac{12}{V} &lt; 6" />! Every simple planar
                  graph therefore contains at least one vertex of degree <MathFormula tex="\le 5" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A common mistake is forgetting the <strong>unbounded outer face</strong> when counting{' '}
                <MathFormula tex="F" />. Also note that if a planar graph has <MathFormula tex="k" /> connected
                components, the outer face is shared, giving <MathFormula tex="V - E + F = k + 1" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Elementa doctrinae solidorum (Polyhedral Formula)',
              authors: 'Euler, L.',
              venue: 'Novi Commentarii Academiae Scientiarum Petropolitanae, 4, pp. 109–140',
              year: 1758,
            },
          ],
        },
        {
          id: 'kuratowski-k5-k33',
          title: 'Kuratowski’s Theorem: Why K₅ and K₃,₃ Rule All Non-Planarity',
          subtitle: 'Every non-planar graph hides a topological copy of K₅ or K₃,₃ inside its wiring',
          tag: 'Concept · Section 6.2.1',
          fragments: 2,
          takeaway:
            'K₅ (E = 10 > 3V − 6) and K₃,₃ (E = 9 > 2V − 4) are the exact two minimal forbidden subdivisions (Kuratowski) and minors (Wagner) for planarity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <KuratowskiObstructionsSvg />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Kuratowski’s Theorem (1930) — Subdivisions
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A finite graph <MathFormula tex="G" /> is planar iff it contains no subgraph that is a{' '}
                      <strong>subdivision</strong> of <MathFormula tex="K_5" /> or <MathFormula tex="K_{3,3}" />{' '}
                      (replacing edges by paths of degree-2 vertices).
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Wagner’s Theorem (1937) — Graph Minors
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Equivalently, <MathFormula tex="G" /> is planar iff neither <MathFormula tex="K_5" /> nor{' '}
                      <MathFormula tex="K_{3,3}" /> can be obtained from <MathFormula tex="G" /> by deleting vertices,
                      deleting edges, and contracting edges (e.g., Petersen graph contracts to <MathFormula tex="K_5" />!).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Printed Circuit Board (PCB) & VLSI Layer Routing">
                  Single-layer <strong>Printed Circuit Board (PCB)</strong> and{' '}
                  <strong>Very-Large-Scale Integration (VLSI)</strong> trace routing requires a planar embedding so
                  copper wires do not short-circuit. Whenever a netlist contains a <MathFormula tex="K_5" /> or{' '}
                  <MathFormula tex="K_{3,3}" /> minor, hardware designers must introduce drilled vias onto additional
                  routing layers!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <MathFormula tex="K_{3,3}" /> passes the naive bound <MathFormula tex="9 \le 3(6) - 6 = 12" />:
                only by using the tighter <strong>triangle-free bound</strong>{' '}
                <MathFormula tex="E \le 2V - 4 = 8 &lt; 9" /> does Euler’s formula refute <MathFormula tex="K_{3,3}" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'Sur le problème des courbes gauches en topologie',
              authors: 'Kuratowski, K.',
              venue: 'Fundamenta Mathematicae, 15, pp. 271–283',
              year: 1930,
            },
            {
              label: 'Über eine Eigenschaft der ebenen Komplexe',
              authors: 'Wagner, K.',
              venue: 'Mathematische Annalen, 114, pp. 570–590',
              year: 1937,
            },
          ],
        },
        {
          id: 'check-planarity-euler',
          title: 'Diagnostic Check: Euler’s Planar Bound on Triangle-Free Graphs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'In any connected simple planar graph with girth ≥ 4 (triangle-free, including all bipartite graphs), E ≤ 2V − 4.',
          visual: (
            <CheckQuestion
              scenario="A hardware verification engineer checks a bipartite communication topology with V = 10 nodes and E = 17 links (no odd cycles, hence triangle-free)."
              prompt="Can this graph be embedded on a single planar Printed Circuit Board (PCB) layer without wire crossings?"
              options={[
                {
                  id: 'a',
                  label: 'No — triangle-free planar graphs obey E ≤ 2V − 4 = 16, and 17 > 16',
                  detail: 'Bipartite graphs have girth ≥ 4, tightening the planar cap from 3V − 6 to 2V − 4.',
                },
                {
                  id: 'b',
                  label: 'Yes — Euler’s planar bound allows up to 3V − 6 = 24 edges for V = 10',
                  detail: 'Since 17 ≤ 24, at least one planar embedding must exist.',
                },
                {
                  id: 'c',
                  label: 'Yes — every bipartite graph is automatically planar because it is 2-colorable',
                  detail: 'Only complete graphs K_n for n ≥ 5 fail planarity.',
                },
                {
                  id: 'd',
                  label: 'Cannot tell — V − E + F = 2 requires knowing F before bounding E',
                  detail: 'Face counts can grow arbitrarily large even for fixed V.',
                },
              ]}
              correctId="a"
              explanation="Because the graph is bipartite, it contains no odd cycles and therefore NO triangles (girth g ≥ 4). Substituting g ≥ 4 into the face-edge handshaking inequality yields E ≤ 2V − 4 = 2(10) − 4 = 16. Having 17 > 16 edges proves non-planarity immediately—even though 17 ≤ 3V − 6 = 24!"
            />
          ),
          notes: (
            <>
              <p>
                Checking only <MathFormula tex="E \le 3V - 6" /> is a classic trap on bipartite/triangle-free graphs.
                Always check girth <MathFormula tex="g" /> first!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'graph-coloring-four-color',
      number: '6.2.2',
      title: 'Graph Coloring, Chromatic Number & the 4-Color Theorem',
      depth: 'mechanism',
      summary:
        'Bound chromatic numbers via cliques, Brooks’ Theorem, and Breadth-First Search (BFS) 2-coloring; implement Chaitin’s register allocation heuristic; trace Kempe chains up to the 4-Color Theorem.',
      terms: [
        'Chromatic Number χ(G)',
        'Brooks Theorem',
        'Register Allocation',
        'Kempe Chain',
        'Four-Color Theorem',
      ],
      slides: [
        {
          id: 'chromatic-coloring-brooks',
          title: 'Chromatic Number χ(G), Brooks’ Theorem & Register Allocation',
          subtitle: 'Partition vertices into conflict-free color classes using greedy degree bounds and Chaitin spilling',
          tag: 'Mechanism · Section 6.2.2',
          fragments: 2,
          takeaway:
            'χ(G) ≤ 2 iff G is bipartite (O(|V|+|E|) via BFS); generally χ(G) ≤ Δ(G) + 1, tightened to Δ(G) by Brooks’ Theorem unless G is Kₙ or an odd cycle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Chaitin’s Graph-Coloring Compiler Register Allocator (k Registers)"
                filename="chaitin_regalloc.py"
                language="python"
                code={CHAITIN_CODE}
                steps={[
                  {
                    title: 'Simplify Degree < k Nodes',
                    lines: [5, 6, 10, 11],
                    tag: 'Safe Peel',
                    explanation:
                      'Any variable interfering with fewer than k neighbors is guaranteed to find at least 1 unused register when popped later, regardless of how its neighbors are colored!',
                  },
                  {
                    title: 'Heuristic Spill When All Degrees ≥ k',
                    lines: [7, 8, 9],
                    tag: 'Bottleneck',
                    explanation:
                      'If every remaining node has degree ≥ k, we push an optimistic spill candidate onto the stack hoping its neighbors share colors.',
                  },
                  {
                    title: 'Select Colors in Reverse Stack Order',
                    lines: [12, 13, 14, 15, 16],
                    tag: 'Assign',
                    explanation:
                      'Popping vertices in reverse order assigns the first free register in {0..k−1}; if all k registers appear in N(u), variable u spills to stack memory.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Bipartite 2-Coloring via Breadth-First Search (BFS)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\chi(G) \le 2 \iff G" /> is bipartite <MathFormula tex="\iff G" /> contains no
                      odd cycles. Alternate colors by <strong>Breadth-First Search (BFS)</strong> depth parity in{' '}
                      <MathFormula tex="O(|V| + |E|)" /> time; an edge between same-parity levels witnesses an odd
                      cycle!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Brooks’ Theorem (1941) &amp; Clique Lower Bound
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Always <MathFormula tex="\omega(G) \le \chi(G) \le \Delta(G) + 1" /> (where{' '}
                      <MathFormula tex="\omega" /> is max clique size and <MathFormula tex="\Delta" /> is max degree).
                      Brooks proves <MathFormula tex="\chi(G) \le \Delta(G)" /> for all connected graphs <em>except</em>{' '}
                      complete graphs <MathFormula tex="K_n" /> and odd cycles <MathFormula tex="C_{2k+1}" />.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="3-Coloring Is NP-Complete (Even on Planar Graphs!)">
                  Deciding <MathFormula tex="\chi(G) \le 2" /> takes linear time <MathFormula tex="O(|V|+|E|)" />, yet
                  deciding <MathFormula tex="\chi(G) \le 3" /> is <strong>Non-deterministic Polynomial-time Complete (NP-complete)</strong>—even
                  when restricted to planar graphs of maximum degree 4!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In compiler backends (GCC, LLVM), interference graphs from Static Single Assignment (SSA) programs are
                often <em>chordal</em>, which are optimally colored in linear time via maximum cardinality search—while
                general register allocation uses Chaitin–Briggs simplify/spill heuristics.
              </p>
            </>
          ),
          references: [
            {
              label: 'On Colouring the Nodes of a Network',
              authors: 'Brooks, R. L.',
              venue: 'Mathematical Proceedings of the Cambridge Philosophical Society, 37(2), pp. 194–197',
              year: 1941,
            },
            {
              label: 'Register Allocation via Coloring',
              authors: 'Chaitin, G. J., Auslander, M. A., Chandra, A. K., Cocke, J., Hopkins, M. E., & Markstein, P. W.',
              venue: 'Computer Languages, 6(1), pp. 47–57',
              year: 1981,
            },
          ],
        },
        {
          id: 'four-color-kempe-intuition',
          title: 'Planar Coloring: 6-Color, 5-Color (Kempe Chains) & 4-Color Theorem',
          subtitle: 'How topological Jordan-curve separation shrinks 6 colors to 5—and why 4 required computer proof',
          tag: 'Mechanism · Section 6.2.2',
          fragments: 2,
          takeaway:
            'E ≤ 3V − 6 forces a degree ≤ 5 vertex (instant 6-coloring); Kempe-chain swapping achieves 5-coloring; the 4-Color Theorem reduces all planar graphs to 633 unavoidable configurations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <KempeChainSvg />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Kempe Chains Work for 5 Colors</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="\deg(v) = 5" /> uses all 5 colors <MathFormula tex="C_1 \dots C_5" /> around{' '}
                      <MathFormula tex="v" />, consider the <MathFormula tex="C_1\text{–}C_3" /> Kempe component from{' '}
                      <MathFormula tex="v_1" />. If it misses <MathFormula tex="v_3" />, swap{' '}
                      <MathFormula tex="C_1 \leftrightarrow C_3" /> on that component to free <MathFormula tex="C_1" />. If
                      it reaches <MathFormula tex="v_3" />, the cycle <MathFormula tex="v\text{–}v_1\dots v_3\text{–}v" />{' '}
                      separates <MathFormula tex="v_2" /> from <MathFormula tex="v_4" /> by the Jordan Curve Theorem, so
                      swapping <MathFormula tex="C_2 \leftrightarrow C_4" /> at <MathFormula tex="v_2" /> frees{' '}
                      <MathFormula tex="C_2" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why 4 Colors Needed Unavoidable Reducible Sets
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Kempe’s 1879 “4-color proof” had a subtle bug discovered by Heawood (1890): two independent Kempe
                      swaps on a degree-5 vertex can interfere and break coloring! Appel &amp; Haken (1976) replaced
                      single-vertex swaps with an <strong>unavoidable set</strong> of reducible configurations verified by
                      computer.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="research" title="Machine-Checked Proof in Coq (Gonthier 2008)">
                  Robertson, Sanders, Seymour, and Thomas (1997) streamlined the proof to{' '}
                  <strong>633 reducible configurations</strong> and an <MathFormula tex="O(n^2)" /> 4-coloring algorithm.
                  In 2005/2008, Georges Gonthier completed a 100% formal, machine-checked proof of the 4-Color Theorem
                  inside the <strong>Coq</strong> proof assistant—eliminating human-verification doubt.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every step in the 6 → 5 → 4 ladder builds directly on Euler’s planar sparsity bound{' '}
                <MathFormula tex="E \le 3V - 6" />: without <MathFormula tex="\deg_{\min}(G) \le 5" />, none of the
                inductive peeling arguments can even start!
              </p>
            </>
          ),
          references: [
            {
              label: 'Every Planar Map Is Four Colorable (Part I: Discharging, Part II: Reducibility)',
              authors: 'Appel, K. & Haken, W.',
              venue: 'Illinois Journal of Mathematics, 21(3), pp. 429–567',
              year: 1977,
            },
            {
              label: 'The Four-Colour Theorem',
              authors: 'Robertson, N., Sanders, D., Seymour, P., & Thomas, R.',
              venue: 'Journal of Combinatorial Theory, Series B, 70(1), pp. 2–44',
              year: 1997,
            },
            {
              label: 'Formal Proof—The Four-Color Theorem',
              authors: 'Gonthier, G.',
              venue: 'Notices of the American Mathematical Society, 55(11), pp. 1382–1393',
              year: 2008,
            },
          ],
        },
      ],
    },
    {
      id: 'bipartite-matching-hall-konig',
      number: '6.2.3',
      title: 'Bipartite Matching, Hall’s Marriage Theorem & König Duality',
      depth: 'sota',
      summary:
        'Certify L-saturating bipartite matchings via Hall’s |N(S)| ≥ |S| condition, construct optimal matchings with Berge augmenting paths and König’s ν(G) = τ(G) duality, and test predictions in GraphColorMatchingLab.',
      terms: [
        'Bipartite Matching',
        'Hall Marriage Theorem',
        'Berge Augmenting Path',
        'König Duality Theorem',
        'Minimum Vertex Cover',
      ],
      slides: [
        {
          id: 'halls-marriage-konig',
          title: 'Hall’s Marriage Theorem, Augmenting Paths & König Duality',
          subtitle: 'Neighborhood expansion |N(S)| ≥ |S| is necessary and sufficient to match every node in L',
          tag: 'State of the Art · Section 6.2.3',
          fragments: 2,
          takeaway:
            'In a bipartite graph G = (L ∪ R, E), an L-saturating matching exists iff ∀S ⊆ L, |N(S)| ≥ |S|; more generally, max matching ν(G) equals min vertex cover τ(G).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Constructive Proof of Hall’s Theorem & König’s Min–Max Duality"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Necessity (Pigeonhole Principle)',
                    tex: String.raw`\text{If } M \text{ matches every } u \in L \implies \forall S \subseteq L,\; M(S) \subseteq N(S) \text{ is injective} \implies |N(S)| \ge |S|`,
                    note: 'If |N(S)| < |S| for any subset S ⊆ L, |S| workers cannot injectively match into fewer than |S| tasks.',
                  },
                  {
                    label: 'Sufficiency via Alternating Breadth-First Search (BFS) Forest from All Unmatched U₀',
                    tex: String.raw`M \text{ maximum matching, } U_0 = L \setminus V(M) \implies \text{alternating forest } F = (S \subseteq L,\; T_R = N(S) \subseteq R)`,
                    note: 'Grow alternating BFS simultaneously from all unmatched vertices U₀ = L \\ V(M). Every vertex in T_R = N(S) must be matched into S (otherwise an alternating path from some u₀ ∈ U₀ to w ∈ T_R is a Berge augmenting path, contradicting maximality of M!).',
                  },
                  {
                    label: 'Hall Witness & König Min–Max Cover C = (L \\ S) ∪ T_R',
                    tex: String.raw`|S| = |U_0| + |T_R| > |N(S)| \text{ when } U_0 \neq \emptyset; \quad C = (L \setminus S) \cup T_R \implies |C| = |L \setminus S| + |T_R| = |M|`,
                    note: 'Since N(S) = T_R, C covers every edge! Because U₀ ⊆ S, every vertex in L \\ S is matched (outside T_R) and every vertex in T_R is matched into S \\ U₀—so |C| = |M| and ν(G) = τ(G)!',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Hopcroft–Karp O(|E| √|V|) Layered Augmentation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of augmenting one path at a time in <MathFormula tex="O(|V||E|)" />, Hopcroft–Karp (1973)
                      uses a <strong>Breadth-First Search (BFS)</strong> level graph +{' '}
                      <strong>Depth-First Search (DFS)</strong> blocking flow to flip a maximal set of vertex-disjoint
                      shortest augmenting paths per phase, dropping runtime to <MathFormula tex="O(|E|\sqrt{|V|})" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Weighted &amp; Regular Corollaries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every <MathFormula tex="k" />-regular bipartite graph (<MathFormula tex="k \ge 1" />) satisfies
                      Hall’s condition automatically (<MathFormula tex="k|S| \le k|N(S)| \implies |S| \le |N(S)|" />)
                      and decomposes into <MathFormula tex="k" /> disjoint perfect matchings—used in switch crossbar
                      scheduling!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="From Hall & König to Max-Flow Min-Cut">
                  Adding source <MathFormula tex="s \to L" /> and sink <MathFormula tex="R \to t" /> with unit
                  capacities turns maximum bipartite matching into unit-capacity Max-Flow: Hall’s obstruction{' '}
                  <MathFormula tex="|N(S)| &lt; |S|" /> and König’s minimum vertex cover{' '}
                  <MathFormula tex="(L \setminus S) \cup N(S)" /> are literally the dual <MathFormula tex="s\text{–}t" />{' '}
                  min-cut!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how the alternating BFS proof simultaneously delivers three theorems in one stroke: Berge’s
                augmenting path optimality, Hall’s Marriage condition, and König’s min–max theorem{' '}
                <MathFormula tex="\nu(G) = \tau(G)" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Gráfok és mátrixok (Graphs and Matrices — König’s Theorem)',
              authors: 'König, D.',
              venue: 'Matematikai és Fizikai Lapok, 38, pp. 116–119',
              year: 1931,
            },
            {
              label: 'On Representatives of Subsets',
              authors: 'Hall, P.',
              venue: 'Journal of the London Mathematical Society, s1-10(1), pp. 26–30',
              year: 1935,
            },
            {
              label: 'An n^(5/2) Algorithm for Maximum Matchings in Bipartite Graphs',
              authors: 'Hopcroft, J. E. & Karp, R. M.',
              venue: 'SIAM Journal on Computing, 2(4), pp. 225–231',
              year: 1973,
            },
          ],
        },
        {
          id: 'graph-color-matching-lab',
          title: 'Interactive Lab: Graph Coloring, Planar Bounds & Hall Matching',
          subtitle: 'Predict the chromatic number or matching certificate at Step 0, then trace conflicts and augmenting paths',
          tag: 'Interactive Lab · Section 6.2.3',
          fragments: 0,
          takeaway:
            'Odd cycles force χ = 3, planar K₄ saturates the tight 4-color bound, Berge augmenting paths escape greedy stalls, and Hall witnesses certify matching bottlenecks via König duality.',
          visual: <GraphColorMatchingLab />,
          notes: (
            <>
              <p>
                Work through all four presets using Predict → Observe → Explain:
              </p>
              <ol>
                <li>
                  <strong>Odd Cycle C₅:</strong> Watch BFS 2-coloring break at <MathFormula tex="v_5" />, forcing{' '}
                  <MathFormula tex="\chi(C_5) = 3" /> (Brooks’ Theorem exception).
                </li>
                <li>
                  <strong>Planar K₄:</strong> Verify <MathFormula tex="V - E + F = 4 - 6 + 4 = 2" /> and see why{' '}
                  <MathFormula tex="K_4" /> makes the 4-Color Theorem upper bound tight.
                </li>
                <li>
                  <strong>Augmenting Path:</strong> Watch alternating BFS turn a greedy size-2 matching into a
                  size-3 perfect matching via <MathFormula tex="M' = M_0 \oplus P" />.
                </li>
                <li>
                  <strong>Hall Failure &amp; König Cut:</strong> Observe a 2-regular-looking left partition fail at{' '}
                  <MathFormula tex="|M| = 3" /> due to <MathFormula tex="S = \{u_1, u_2, u_3\}" /> having{' '}
                  <MathFormula tex="|N(S)| = 2 &lt; 3" />, certified by König cover <MathFormula tex="\{w_1, w_2, u_4\}" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-coloring-matching',
          title: 'Diagnostic Check: Hall’s Condition, Regularity & Chromatic Bounds',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.3',
          fragments: 0,
          takeaway:
            'Every k-regular bipartite graph (k ≥ 1) satisfies Hall’s condition and has a perfect matching, whereas equal degrees on one side alone do not suffice.',
          visual: (
            <CheckQuestion
              scenario="A cluster scheduler models eligible worker–task pairs as a bipartite graph G = (L ∪ R, E) with |L| = |R| = 6. Every vertex in BOTH L and R has degree exactly 3 (a 3-regular bipartite graph)."
              prompt="Which theorem guarantees a conflict-free assignment of all 6 workers to distinct tasks, and what is the chromatic number χ(G)?"
              options={[
                {
                  id: 'a',
                  label: 'Cannot guarantee a perfect matching without checking planarity; χ(G) = 3',
                  detail: '3-regular graphs can still violate Hall’s condition on a 4-vertex subset.',
                },
                {
                  id: 'b',
                  label: 'Brooks’ Theorem guarantees χ(G) = 4, which blocks a perfect matching',
                  detail: 'Regular graphs of degree 3 require 4 colors and cannot be bipartite.',
                },
                {
                  id: 'c',
                  label: 'Hall’s Theorem guarantees a perfect matching (3|S| ≤ 3|N(S)| ⇒ |N(S)| ≥ |S|), and χ(G) = 2',
                  detail: 'Counting edges out of S into N(S) proves Hall’s condition for every k-regular bipartite graph (k ≥ 1).',
                },
                {
                  id: 'd',
                  label: 'Dirac’s Theorem guarantees a Hamiltonian cycle, and χ(G) = 3',
                  detail: 'Degree 3 equals 6/2, so Dirac’s condition forces an odd-length cycle.',
                },
              ]}
              correctId="c"
              explanation="For any S ⊆ L in a k-regular bipartite graph (k ≥ 1), the number of edges leaving S is k|S|. Every such edge lands in N(S), and each node in N(S) has degree k, so at most k|N(S)| edges can enter N(S). Hence k|S| ≤ k|N(S)| ⇒ |N(S)| ≥ |S|, satisfying Hall’s Marriage Theorem! Moreover, G is bipartite with edges (k = 3 ≥ 1), so χ(G) = 2."
            />
          ),
          notes: (
            <>
              <p>
                Notice the crucial difference between Preset 4 in the lab (where only <MathFormula tex="L" /> had degree
                2 while <MathFormula tex="w_1, w_2" /> had degree 3 and <MathFormula tex="w_3, w_4" /> had degree 1)
                versus a <em>truly k-regular</em> bipartite graph where both sides have uniform degree{' '}
                <MathFormula tex="k" />!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
