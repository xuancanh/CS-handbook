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

function PlanarSubdivisionPrimerSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English primer defining planar embedding, faces including the outer infinite face, and edge subdivision"
    >
      {/* Panel 1: Planar Embedding */}
      <rect x="12" y="10" width="256" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        1. Planar Graph &amp; Embedding
      </text>
      <text x="26" y="46" fontSize="9.1" fill="var(--text-muted)">
        Can be drawn flat with ZERO edge crossings
      </text>
      {/* Square with curved outer diagonal */}
      <rect x="74" y="84" width="96" height="72" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <line x1="74" y1="84" x2="170" y2="156" stroke="var(--ok)" strokeWidth="2" />
      <path d="M 170 84 C 216 48 232 192 74 156" fill="none" stroke="var(--accent)" strokeWidth="2.1" />
      {[
        { x: 74, y: 84 },
        { x: 170, y: 84 },
        { x: 170, y: 156 },
        { x: 74, y: 156 },
      ].map((n, i) => (
        <circle key={`pp-${i}`} cx={n.x} cy={n.y} r="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      ))}
      <text x="140" y="191" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Re-routing the blue edge avoids
      </text>
      <text x="140" y="205" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        crossing — one valid embedding!
      </text>

      {/* Panel 2: Faces F (including outer!) */}
      <rect x="282" y="10" width="256" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="296" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Faces F (Regions Cut by Edges)
      </text>
      <text x="296" y="46" fontSize="9.1" fill="var(--text-muted)">
        Count BOTH inner &amp; outer infinite region!
      </text>
      <polygon points="348,80 472,80 472,158 348,158" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <line x1="348" y1="80" x2="472" y2="158" stroke="var(--accent)" strokeWidth="2" />
      <text x="430" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        F₁
      </text>
      <text x="386" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        F₂
      </text>
      <rect x="304" y="166" width="96" height="20" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="352" y="179.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        F₃ = outer ∞
      </text>
      {[
        { x: 348, y: 80 },
        { x: 472, y: 80 },
        { x: 472, y: 158 },
        { x: 348, y: 158 },
      ].map((n, i) => (
        <circle key={`pf-${i}`} cx={n.x} cy={n.y} r="6.5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      ))}
      <text x="410" y="205" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        V = 4, E = 5, F = 3 → 4 − 5 + 3 = 2
      </text>

      {/* Panel 3: Subdivision */}
      <rect x="552" y="10" width="256" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="566" y="31" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. Edge Subdivision
      </text>
      <text x="566" y="46" fontSize="9.1" fill="var(--text-muted)">
        Insert degree-2 dot(s) along an edge
      </text>
      {/* Before */}
      <text x="606" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
        Before
      </text>
      <line x1="606" y1="90" x2="606" y2="152" stroke="var(--purple)" strokeWidth="2.4" />
      <circle cx="606" cy="90" r="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <circle cx="606" cy="152" r="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      {/* Arrow */}
      <text x="670" y="125" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--purple)">
        →
      </text>
      {/* After */}
      <text x="734" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
        Subdivided
      </text>
      <line x1="734" y1="90" x2="734" y2="152" stroke="var(--purple)" strokeWidth="2.4" />
      <circle cx="734" cy="90" r="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <circle cx="734" cy="121" r="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <circle cx="734" cy="152" r="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="760" y="125" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        deg 2
      </text>
      <text x="680" y="191" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Same wire shape — planarity
      </text>
      <text x="680" y="205" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        cannot change by adding bends!
      </text>
    </svg>
  );
}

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

      <polygon points="550,54 452,176 648,176" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="550" y1="54" x2="550" y2="136" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="452" y1="176" x2="550" y2="136" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="648" y1="176" x2="550" y2="136" stroke="var(--ok)" strokeWidth="2.2" />

      <text x="519" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        F₁
      </text>
      <text x="581" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        F₂
      </text>
      <text x="550" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        F₃
      </text>
      <text x="646" y="64" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        F₄ (outer ∞)
      </text>

      {[
        { id: '1', x: 550, y: 54 },
        { id: '2', x: 648, y: 176 },
        { id: '3', x: 452, y: 176 },
        { id: '4', x: 550, y: 136 },
      ].map((n) => (
        <g key={`p-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="13" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}

      <rect x="680" y="84" width="116" height="66" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="738" y="106" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        V − E + F
      </text>
      <text x="738" y="124" textAnchor="middle" fontSize="10.8" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text)">
        4 − 6 + 4 = 2
      </text>
      <text x="738" y="140" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Outer face counts!
      </text>
    </svg>
  );
}

function KuratowskiObstructionsSvg() {
  const k5 = [
    { id: '1', x: 195, y: 58 },
    { id: '2', x: 280, y: 112 },
    { id: '3', x: 248, y: 190 },
    { id: '4', x: 142, y: 190 },
    { id: '5', x: 110, y: 112 },
  ];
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

function ColoringPrimerSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English primer showing proper vertex coloring and chromatic number chi(G) on C4 (2 colors), K3 (3 colors), and a conflict graph of three variables"
    >
      {/* Left: Proper Coloring Rule */}
      <rect x="12" y="10" width="256" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        1. Proper Coloring &amp; χ(C₄) = 2
      </text>
      <text x="26" y="46" fontSize="9.1" fill="var(--text-muted)">
        Rule: connected neighbors differ in color
      </text>
      <rect x="92" y="76" width="96" height="72" fill="none" stroke="var(--border-strong)" strokeWidth="2.2" />
      {[
        { id: 'C1', x: 92, y: 76, fill: 'var(--accent-soft)', stroke: 'var(--accent)', txt: 'var(--accent)' },
        { id: 'C2', x: 188, y: 76, fill: 'var(--teal-soft)', stroke: 'var(--teal)', txt: 'var(--teal)' },
        { id: 'C1', x: 188, y: 148, fill: 'var(--accent-soft)', stroke: 'var(--accent)', txt: 'var(--accent)' },
        { id: 'C2', x: 92, y: 148, fill: 'var(--teal-soft)', stroke: 'var(--teal)', txt: 'var(--teal)' },
      ].map((n, i) => (
        <g key={`c4-${i}`}>
          <circle cx={n.x} cy={n.y} r="15" fill={n.fill} stroke={n.stroke} strokeWidth="2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={n.txt}>
            {n.id}
          </text>
        </g>
      ))}
      <text x="140" y="182" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Same-color group = independent set
      </text>
      <text x="140" y="196" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        χ(G) = minimum colors needed
      </text>

      {/* Middle: Clique Lower Bound */}
      <rect x="282" y="10" width="256" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="296" y="31" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Clique ω(G): χ(K₃) = 3
      </text>
      <text x="296" y="46" fontSize="9.1" fill="var(--text-muted)">
        Clique = subset all wired to each other
      </text>
      <polygon points="410,72 356,152 464,152" fill="none" stroke="var(--border-strong)" strokeWidth="2.2" />
      {[
        { id: 'C1', x: 410, y: 72, fill: 'var(--accent-soft)', stroke: 'var(--accent)', txt: 'var(--accent)' },
        { id: 'C2', x: 356, y: 152, fill: 'var(--teal-soft)', stroke: 'var(--teal)', txt: 'var(--teal)' },
        { id: 'C3', x: 464, y: 152, fill: 'var(--warn-soft)', stroke: 'var(--warn)', txt: 'var(--warn)' },
      ].map((n, i) => (
        <g key={`k3c-${i}`}>
          <circle cx={n.x} cy={n.y} r="15" fill={n.fill} stroke={n.stroke} strokeWidth="2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={n.txt}>
            {n.id}
          </text>
        </g>
      ))}
      <text x="410" y="182" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All 3 touch ⇒ need 3 distinct colors
      </text>
      <text x="410" y="196" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Always: χ(G) ≥ ω(G) (max clique)
      </text>

      {/* Right: Key Symbols & CS Meaning */}
      <rect x="552" y="10" width="256" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="566" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        3. Symbol Cheat-Sheet (CS View)
      </text>
      <text x="566" y="46" fontSize="9.1" fill="var(--text-muted)">
        Colors = CPU registers or exam time slots
      </text>
      {[
        { y: 60, sym: 'χ(G)', desc: 'Chromatic #: fewest colors' },
        { y: 95, sym: 'Δ(G)', desc: 'Max degree of any vertex' },
        { y: 130, sym: 'ω(G)', desc: 'Largest clique size in G' },
        { y: 165, sym: 'Edge', desc: 'Conflict (live at same time)' },
      ].map((row) => (
        <g key={row.sym}>
          <rect x="566" y={row.y} width="228" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
          <rect x="573" y={row.y + 4} width="52" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="599" y={row.y + 17.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            {row.sym}
          </text>
          <text x="634" y={row.y + 17.5} fontSize="9.4" fill="var(--text-secondary)">
            {row.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function KempeChainSvg() {
  const neighbors = [
    { id: 'v₁', angle: -90, fill: 'var(--accent-soft)', stroke: 'var(--accent)', txt: 'var(--accent)' },
    { id: 'v₂', angle: -18, fill: 'var(--teal-soft)', stroke: 'var(--teal)', txt: 'var(--teal)' },
    { id: 'v₃', angle: 54, fill: 'var(--warn-soft)', stroke: 'var(--warn)', txt: 'var(--warn)' },
    { id: 'v₄', angle: 126, fill: 'var(--purple-soft)', stroke: 'var(--purple)', txt: 'var(--purple)' },
    { id: 'v₅', angle: 198, fill: 'var(--danger-soft)', stroke: 'var(--danger)', txt: 'var(--danger)' },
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

      <circle cx={cx} cy={cy} r="18" fill="var(--bg-subtle)" stroke="var(--text)" strokeWidth="2.2" strokeDasharray="4 2" />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text)">
        v (?)
      </text>

      <path
        d="M 168 60 Q 294 114 205 174"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="5 3"
      />
      <rect x="260" y="92" width="122" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="321" y="108" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        C1–C3 chain?
      </text>
      <text x="321" y="121" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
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

function MatchingPrimerSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English primer defining matching M, vertex cover C, Hall neighborhood N(S), and Berge augmenting path on small bipartite worker-task examples"
    >
      {/* Panel 1: Matching M & Vertex Cover C */}
      <rect x="12" y="10" width="256" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--teal)">
        1. Matching M &amp; Vertex Cover C
      </text>
      <text x="26" y="46" fontSize="9.1" fill="var(--text-muted)">
        M = disjoint edges · C = touches every edge
      </text>
      <line x1="78" y1="78" x2="198" y2="78" stroke="var(--teal)" strokeWidth="3.2" />
      <line x1="78" y1="126" x2="198" y2="78" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="78" y1="126" x2="198" y2="126" stroke="var(--teal)" strokeWidth="3.2" />
      <line x1="78" y1="170" x2="198" y2="126" stroke="var(--border-strong)" strokeWidth="1.7" />
      {[
        { id: 'u₁', x: 78, y: 78, matched: true, cover: false },
        { id: 'u₂', x: 78, y: 126, matched: true, cover: false },
        { id: 'u₃', x: 78, y: 170, matched: false, cover: false },
        { id: 'w₁', x: 198, y: 78, matched: true, cover: true },
        { id: 'w₂', x: 198, y: 126, matched: true, cover: true },
      ].map((n) => (
        <g key={`mp-${n.id}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r="13"
            fill={n.cover ? 'var(--purple-soft)' : n.matched ? 'var(--teal-soft)' : 'var(--danger-soft)'}
            stroke={n.cover ? 'var(--purple)' : n.matched ? 'var(--teal)' : 'var(--danger)'}
            strokeWidth="2"
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="140" y="196" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Teal edges = M (size 2) · u₃ = exposed
      </text>
      <text x="140" y="210" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        C = {'{w₁, w₂}'} covers all 4 edges (size 2)
      </text>

      {/* Panel 2: Hall's Neighborhood N(S) */}
      <rect x="282" y="10" width="256" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="296" y="31" fontSize="11" fontWeight="700" fill="var(--danger)">
        2. Hall’s Neighborhood N(S)
      </text>
      <text x="296" y="46" fontSize="9.1" fill="var(--text-muted)">
        All nodes in R linked to a team S ⊆ L
      </text>
      <rect x="326" y="60" width="44" height="122" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 3" />
      <rect x="448" y="64" width="44" height="84" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="4 3" />
      <line x1="348" y1="78" x2="470" y2="84" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="348" y1="122" x2="470" y2="84" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="348" y1="164" x2="470" y2="128" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="348" y1="122" x2="470" y2="128" stroke="var(--border-strong)" strokeWidth="1.7" />
      {[
        { id: 'u₁', x: 348, y: 78 },
        { id: 'u₂', x: 348, y: 122 },
        { id: 'u₃', x: 348, y: 164 },
      ].map((n) => (
        <g key={`hs-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="12" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            {n.id}
          </text>
        </g>
      ))}
      {[
        { id: 'w₁', x: 470, y: 84 },
        { id: 'w₂', x: 470, y: 128 },
      ].map((n) => (
        <g key={`hn-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="12" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="410" y="196" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        S = {'{u₁,u₂,u₃}'} has |S| = 3
      </text>
      <text x="410" y="210" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        N(S) = {'{w₁,w₂}'} has |N(S)| = 2 &lt; 3!
      </text>

      {/* Panel 3: Augmenting Path */}
      <rect x="552" y="10" width="256" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="566" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        3. Berge Augmenting Path P
      </text>
      <text x="566" y="46" fontSize="9.1" fill="var(--text-muted)">
        Alternates free / matched edges (free ends)
      </text>
      {/* Top: before flip */}
      <text x="680" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
        Before (1 matched edge, 2 free ends)
      </text>
      <line x1="594" y1="98" x2="652" y2="98" stroke="var(--accent)" strokeWidth="2.4" strokeDasharray="5 3" />
      <line x1="652" y1="98" x2="710" y2="98" stroke="var(--teal)" strokeWidth="3.4" />
      <line x1="710" y1="98" x2="768" y2="98" stroke="var(--accent)" strokeWidth="2.4" strokeDasharray="5 3" />
      {[
        { id: 'u₂', x: 594, fill: 'var(--danger-soft)', stroke: 'var(--danger)' },
        { id: 'w₁', x: 652, fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
        { id: 'u₁', x: 710, fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
        { id: 'w₂', x: 768, fill: 'var(--danger-soft)', stroke: 'var(--danger)' },
      ].map((n) => (
        <g key={`ap1-${n.id}`}>
          <circle cx={n.x} cy="98" r="12" fill={n.fill} stroke={n.stroke} strokeWidth="1.8" />
          <text x={n.x} y="102" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="680" y="131" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ↓ Flip M′ = M ⊕ P (gain +1!) ↓
      </text>
      {/* Bottom: after flip */}
      <line x1="594" y1="158" x2="652" y2="158" stroke="var(--teal)" strokeWidth="3.4" />
      <line x1="652" y1="158" x2="710" y2="158" stroke="var(--border)" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.55" />
      <line x1="710" y1="158" x2="768" y2="158" stroke="var(--teal)" strokeWidth="3.4" />
      {[
        { id: 'u₂', x: 594 },
        { id: 'w₁', x: 652 },
        { id: 'u₁', x: 710 },
        { id: 'w₂', x: 768 },
      ].map((n) => (
        <g key={`ap2-${n.id}`}>
          <circle cx={n.x} cy="158" r="12" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
          <text x={n.x} y="162" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="680" y="196" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">
        ν(G) = max matching size (here 2)
      </text>
      <text x="680" y="210" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        τ(G) = min vertex cover size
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
  number: '7.2',
  title: 'Planarity, Graph Coloring & Bipartite Matchings',
  summary:
    'Plain-English primers for planarity, coloring, and matchings; Euler’s V − E + F = 2 planar invariant; Kuratowski K₅/K₃,₃ obstructions; Brooks’ & 4-Color Kempe-chain coloring; Chaitin register allocation; Hall’s Marriage Theorem; König duality; and GraphColorMatchingLab.',
  status: 'ready',
  sections: [
    {
      id: 'planar-graphs-euler-kuratowski',
      number: '7.2.1',
      title: 'Planar Graphs, Euler’s Formula (V − E + F = 2) & Kuratowski Obstructions',
      depth: 'concept',
      summary:
        'Define planar embeddings, faces (including the outer infinite face), and edge subdivisions; prove Euler’s polyhedral formula V − E + F = 2 and its edge bounds E ≤ 3V − 6 and E ≤ 2V − 4 to certify K₅ and K₃,₃ non-planarity.',
      terms: [
        'Planar Graph',
        'Planar Embedding',
        'Edge Subdivision',
        'Euler Polyhedral Formula',
        'Kuratowski Theorem',
        'Graph Minor',
      ],
      slides: [
        {
          id: 'planar-vocabulary-primer',
          title: 'Planarity Primer: Flat Drawings, Faces & Edge Subdivisions',
          subtitle: 'Before counting V − E + F, learn what counts as a face—including the giant region outside the drawing',
          tag: 'Foundations · Topic 7.2 Start',
          fragments: 2,
          takeaway:
            'Planarity is a property of the graph, not a messy sketch: if you can re-route edges on a flat sheet with zero crossings, it is planar—and the infinite outer region always counts as one face.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PlanarSubdivisionPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Three Big Questions in Topic 7.2</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Planarity (7.2.1):</strong> Can we lay wires flat without short-circuits?{' '}
                      <strong>Coloring (7.2.2):</strong> How few registers or time slots avoid conflicts?{' '}
                      <strong>Matching (7.2.3):</strong> How many workers can we pair with eligible tasks at once?
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why the Outer Infinite Region Counts
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Imagine drawing the graph on a balloon (a sphere) instead of a flat page. Every region—including
                      the area “outside” the graph—is just an ordinary closed patch on the sphere! Punching a tiny hole
                      inside any patch and stretching it flat turns that patch into the unbounded outer face.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In this second half of Graph Theory, we answer three wildly practical engineering questions: laying
                copper traces flat on a circuit board (<strong>planarity</strong>), assigning conflict-free resources
                (<strong>graph coloring</strong>), and pairing workers with tasks (<strong>bipartite matching</strong>).
                Before diving into theorems, let’s lock down the three exact words we need for planarity using the
                visual strip above.
              </p>
              <p>
                First, a graph is <strong>planar</strong> if <em>at least one</em> way of drawing it on a flat sheet
                produces zero edge crossings (edges may curve around freely—only touching at their shared endpoint
                vertices). That specific crossing-free drawing is called a <strong>planar embedding</strong>. Notice in
                Card 1 that a square with both diagonals initially looks crossed, yet simply sweeping the blue diagonal
                around the outside untangles it cleanly! Second, once a graph is drawn flat without crossings, its edges
                slice the plane into connected empty regions called <strong>faces</strong> (<MathFormula tex="F" />).
                In Card 2, the square with one diagonal slices the plane into two triangles (<MathFormula tex="F_1, F_2" />)
                <em>plus</em> the giant unbounded region stretching out to infinity (<MathFormula tex="F_3" />). Never
                skip that outer face—thinking of the graph drawn on a sphere makes it obvious that the “outside” is
                just as real a face as any inside triangle.
              </p>
              <p>
                Third, Card 3 defines an <strong>edge subdivision</strong>: simply dropping one or more extra degree-2
                dots in the middle of an existing edge (like adding gentle waypoints along a single road). Subdividing
                an edge changes vertex and edge counts (<MathFormula tex="V" /> and <MathFormula tex="E" /> both rise
                by 1), yet it never changes whether the drawing can sit flat without crossings! That simple intuition
                is the exact key to Kuratowski’s famous classification two slides from now.
              </p>
            </>
          ),
          references: [
            {
              label: 'Graph Theory (5th ed.) — Chapter 4: Planar Graphs',
              authors: 'Diestel, R.',
              venue: 'Springer Graduate Texts in Mathematics, Vol. 173',
              year: 2017,
            },
          ],
        },
        {
          id: 'planar-euler-formula',
          title: 'Planar Embeddings & Euler’s Formula (V − E + F = 2)',
          subtitle: 'Every connected plane drawing obeys V − E + F = 2, capping planar density at O(V) edges',
          tag: 'Concept · Section 7.2.1',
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
                  Because <MathFormula tex="E \le 3V - 6" />, planar graphs can never be dense (
                  <MathFormula tex="\Theta(V^2)" />): average degree{' '}
                  <MathFormula tex="\frac{2E}{V} \le 6 - \frac{12}{V} &lt; 6" />! Every simple planar graph therefore
                  contains at least one vertex of degree <MathFormula tex="\le 5" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at Panel A and Panel B above: both draw the exact same complete graph <MathFormula tex="K_4" />.
                Panel A looks non-planar only because two straight diagonals happen to cross—remember, a single messy
                drawing never proves non-planarity! Panel B pulls vertex <code>4</code> neatly inside the triangle{' '}
                <code>1–2–3</code> with zero crossings, slicing the plane into three inner triangles plus one outer
                unbounded face: <MathFormula tex="V = 4,\; E = 6,\; F = 4" />, and{' '}
                <MathFormula tex="4 - 6 + 4 = 2" />.
              </p>
              <p>
                Leonhard Euler discovered that <strong>every</strong> connected planar graph hits the exact same magic
                constant <MathFormula tex="V - E + F = 2" />. Why? Start with a spanning tree of your graph: it has no
                cycles, so there is only 1 giant face around it, and we already proved{' '}
                <MathFormula tex="E = V - 1" />, giving <MathFormula tex="V - (V - 1) + 1 = 2" />. Now draw the
                remaining edges one at a time. Each new edge joins two already-connected vertices, slicing an existing
                face cleanly into two pieces: <MathFormula tex="E" /> goes up by 1, <MathFormula tex="F" /> goes up by
                1, and <MathFormula tex="V - E + F" /> stays locked at 2! (Quick sanity note: if a planar graph has{' '}
                <MathFormula tex="k" /> disconnected components sharing the outer face, the formula generalizes to{' '}
                <MathFormula tex="V - E + F = k + 1" />.)
              </p>
              <p>
                The derivation below unlocks Euler’s real superpower: proving graphs are <em>impossible</em> to draw
                flat! Just like vertices handshaking with edges, every face walks around some number of boundary edges{' '}
                <MathFormula tex="\text{len}(f)" />, and each edge sits between two faces (or borders the same face on
                both sides if it is a bridge), so <MathFormula tex="\sum \text{len}(f) = 2E" />. In a simple graph with{' '}
                <MathFormula tex="V \ge 3" />, every face uses at least <MathFormula tex="g = 3" /> edges—or at least{' '}
                <MathFormula tex="g = 4" /> edges if the graph has no triangles (like every bipartite graph). Plugging{' '}
                <MathFormula tex="F \le 2E/g" /> into Euler’s formula gives <MathFormula tex="E \le 3V - 6" /> in
                general and <MathFormula tex="E \le 2V - 4" /> when triangle-free. That also forces the average degree
                strictly below 6—meaning <em>every</em> simple planar graph has at least one vertex of degree{' '}
                <MathFormula tex="\le 5" />!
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
          tag: 'Concept · Section 7.2.1',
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
                      deleting edges, and <strong>contracting edges</strong> (gluing an edge’s two endpoints into one
                      node).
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
                Euler’s edge bounds catch graphs that are simply too crowded to lie flat—but what about a sparse graph
                that still refuses to untangle? Look at the two iconic culprits above. On the left,{' '}
                <MathFormula tex="K_5" /> (5 vertices, all <MathFormula tex="\binom{5}{2} = 10" /> edges) breaks the
                general planar cap immediately: <MathFormula tex="10 &gt; 3(5) - 6 = 9" />. On the right sits the
                famous “three houses, three utilities” puzzle, <MathFormula tex="K_{3,3}" /> (connect 3 houses to
                water, gas, and electricity without crossing pipes). Notice a subtle trap! If you carelessly plug{' '}
                <MathFormula tex="K_{3,3}" /> into the naive bound <MathFormula tex="3V - 6" />, you get{' '}
                <MathFormula tex="9 \le 3(6) - 6 = 12" />, which looks fine! Only because <MathFormula tex="K_{3,3}" />{' '}
                is bipartite—and therefore contains <strong>no triangles</strong> (girth <MathFormula tex="\ge 4" />
                )—can you apply the tighter bound <MathFormula tex="E \le 2V - 4 = 2(6) - 4 = 8" />. Since{' '}
                <MathFormula tex="9 &gt; 8" />, <MathFormula tex="K_{3,3}" /> is provably non-planar!
              </p>
              <p>
                In 1930, Kazimierz Kuratowski proved something astonishing: <MathFormula tex="K_5" /> and{' '}
                <MathFormula tex="K_{3,3}" /> aren’t merely two examples of non-planarity—they are the{' '}
                <em>entire root cause</em> of all non-planarity in the universe! Every non-planar graph, no matter how
                huge, secretly hides a subgraph shaped like a <strong>subdivision</strong> of <MathFormula tex="K_5" />{' '}
                or <MathFormula tex="K_{3,3}" /> (meaning its edges may be stretched out with extra degree-2 dots).
              </p>
              <p>
                Seven years later, Klaus Wagner restated the same characterization using{' '}
                <strong>edge contraction</strong>—imagine shrinking an edge down to zero length and fusing its two
                endpoints into a single combined vertex. A graph you can reach by deleting vertices, deleting edges, and
                contracting edges is called a <strong>minor</strong>. For example, the 10-vertex Petersen graph
                contains no tiny <MathFormula tex="K_5" /> directly, yet contracting its 5 spoke edges collapses it
                straight into <MathFormula tex="K_5" />—proving instantly that it cannot be routed on a single circuit
                board layer without vias!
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
          tag: 'Retrieval Check · Section 7.2.1',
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
                Always ask two questions when running Euler’s edge test: first, is the graph <em>simple</em> with{' '}
                <MathFormula tex="V \ge 3" />? Second, does it have any <em>triangles</em>? If it is bipartite or
                otherwise triangle-free (girth <MathFormula tex="g \ge 4" />), immediately switch from{' '}
                <MathFormula tex="3V - 6" /> to the sharper cap <MathFormula tex="2V - 4" />. Also remember that passing
                the edge bound only means “maybe planar”—it is a necessary test, not a guarantee!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'graph-coloring-four-color',
      number: '7.2.2',
      title: 'Graph Coloring, Chromatic Number & the 4-Color Theorem',
      depth: 'mechanism',
      summary:
        'Define proper colorings, chromatic number χ(G), clique size ω(G), and max degree Δ(G); bound chromatic numbers via Brooks’ Theorem and Breadth-First Search (BFS) 2-coloring; implement Chaitin’s register allocation heuristic; and trace Kempe chains up to the 4-Color Theorem.',
      terms: [
        'Proper Coloring',
        'Chromatic Number χ(G)',
        'Brooks Theorem',
        'Register Allocation',
        'Kempe Chain',
        'Four-Color Theorem',
      ],
      slides: [
        {
          id: 'coloring-vocabulary-primer',
          title: 'Graph Coloring Primer: Proper Colorings, χ(G) & Cliques',
          subtitle: 'Every coloring problem boils down to separating conflicting items into as few buckets as possible',
          tag: 'Foundations · Coloring Vocabulary',
          fragments: 2,
          takeaway:
            'A proper vertex coloring gives adjacent vertices different colors; the chromatic number χ(G) is the smallest number of colors that works—always at least the largest clique size ω(G).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ColoringPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Everyday Meaning of “Colors”</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Colors aren’t just paint on a map! In CS, vertices are <strong>variables</strong> and colors are{' '}
                      <strong>CPU registers</strong> (an edge means two variables are alive simultaneously). In
                      scheduling, vertices are <strong>final exams</strong> and colors are <strong>time slots</strong>{' '}
                      (an edge means some student takes both exams).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Simple Sandwich Bound on χ(G)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because a <strong>clique</strong> of size <MathFormula tex="\omega(G)" /> wires every vertex in
                      that group together, no two can share a color, so <MathFormula tex="\chi(G) \ge \omega(G)" />.
                      Going the other way, coloring greedily one vertex at a time never sees more than{' '}
                      <MathFormula tex="\Delta(G)" /> already-colored neighbors, so{' '}
                      <MathFormula tex="\chi(G) \le \Delta(G) + 1" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever you need to assign limited resources—CPU registers, radio frequencies, or exam time slots—so
                that conflicting pairs never collide, you are solving a <strong>graph coloring</strong> problem. Each
                vertex represents one item, each edge represents a conflict, and each “color” represents one resource
                bucket. A <strong>proper coloring</strong> obeys one simple rule: if two vertices share an edge, they
                must receive <em>different</em> colors. Notice what that implies for every group of vertices sharing the
                same color (called a <strong>color class</strong>): no two of them have an edge between them, forming an{' '}
                <strong>independent set</strong>.
              </p>
              <p>
                The <strong>chromatic number</strong> <MathFormula tex="\chi(G)" /> (using the Greek letter <em>chi</em>)
                is simply the <em>minimum</em> number of colors needed for a proper coloring. Test that on the first two
                panels above: the 4-cycle <MathFormula tex="C_4" /> alternates cleanly between blue (<code>C1</code>)
                and teal (<code>C2</code>), so <MathFormula tex="\chi(C_4) = 2" />. (In fact, every bipartite graph with
                at least one edge has <MathFormula tex="\chi(G) = 2" />!) By contrast, the triangle{' '}
                <MathFormula tex="K_3" /> connects all three vertices pairwise—a <strong>clique</strong> of size 3—so
                trying 2 colors is hopeless and <MathFormula tex="\chi(K_3) = 3" />.
              </p>
              <p>
                Before touching any deep theorem, Card 3 hands you three symbols that appear everywhere from compiler
                papers to proofs: <MathFormula tex="\chi(G)" /> (fewest colors), <MathFormula tex="\Delta(G)" /> (the
                largest degree of any single vertex in the graph), and <MathFormula tex="\omega(G)" /> (the size of the
                largest clique). Together they immediately sandwich the chromatic number:{' '}
                <MathFormula tex="\omega(G) \le \chi(G) \le \Delta(G) + 1" />. On the next slide, we tighten that
                upper bound by 1 with Brooks’ Theorem and turn greedy coloring into a real compiler register allocator!
              </p>
            </>
          ),
          references: [
            {
              label: 'Graph Theory (5th ed.) — Chapter 5: Colouring',
              authors: 'Diestel, R.',
              venue: 'Springer Graduate Texts in Mathematics, Vol. 173',
              year: 2017,
            },
          ],
        },
        {
          id: 'chromatic-coloring-brooks',
          title: 'Chromatic Number χ(G), Brooks’ Theorem & Register Allocation',
          subtitle: 'Partition vertices into conflict-free color classes using greedy degree bounds and Chaitin spilling',
          tag: 'Mechanism · Section 7.2.2',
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
                  deciding <MathFormula tex="\chi(G) \le 3" /> is{' '}
                  <strong>Non-deterministic Polynomial-time Complete (NP-complete)</strong>—even when restricted to planar
                  graphs of maximum degree 4!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is one of the cleanest bridges between pure discrete math and real production software: your CPU
                has only a tiny budget of <MathFormula tex="k" /> fast hardware registers (say 16 or 32), while a
                function might juggle hundreds of temporary variables. Compilers like GCC and LLVM build an{' '}
                <strong>interference graph</strong> connecting two variables whenever both must stay alive at the same
                instruction, then try to <MathFormula tex="k" />-color it!
              </p>
              <p>
                Walk through the 17-line Python implementation of <strong>Chaitin’s algorithm</strong> above. Its core
                insight is wonderfully simple: if any remaining variable has strictly fewer than <MathFormula tex="k" />{' '}
                neighbors, pull it out and push it onto a stack! Why is that safe? Because when you pop it back during
                the assignment phase, at most <MathFormula tex="k - 1" /> of its neighbors have colors—guaranteeing at
                least 1 free register left over no matter what! If the algorithm gets stuck with every remaining node
                having degree <MathFormula tex="\ge k" />, it optimistically pushes the highest-degree node anyway and
                checks during the pop phase whether two neighbors happened to share a color (saving a spill) or whether
                the variable must spill to RAM.
              </p>
              <p>
                Look at the two theoretical panels below the code for the exact complexity cliff. Testing{' '}
                <strong>2-colorability</strong> (<MathFormula tex="\chi(G) \le 2" />) takes linear time{' '}
                <MathFormula tex="O(|V| + |E|)" /> using Breadth-First Search (BFS): color level 0 blue, level 1 teal,
                level 2 blue, and watch for any same-color edge (which immediately exposes an odd cycle!). Yet bumping
                the question from 2 colors to <strong>3 colors</strong> flips straight into NP-completeness—even on
                planar graphs of maximum degree 4! Meanwhile, <strong>Brooks’ Theorem</strong> sharpens the greedy{' '}
                <MathFormula tex="\Delta(G) + 1" /> bound down to <MathFormula tex="\Delta(G)" /> for every connected
                graph except the two obvious families that truly need that extra color: complete graphs{' '}
                <MathFormula tex="K_n" /> (every node touches all <MathFormula tex="n-1" /> others) and odd cycles{' '}
                <MathFormula tex="C_{2k+1}" /> (degree 2, yet needs 3 colors).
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
          tag: 'Mechanism · Section 7.2.2',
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
                Every step of the famous planar coloring ladder—6 colors, then 5, then 4—starts with Euler’s gift from
                Section 7.2.1: because <MathFormula tex="E \le 3V - 6" />, every simple planar graph has a vertex{' '}
                <MathFormula tex="v" /> with <strong>at most 5 neighbors</strong>. That makes the{' '}
                <strong>6-Color Theorem</strong> a three-line proof: peel off <MathFormula tex="v" />, 6-color the
                smaller planar graph <MathFormula tex="G - v" /> by induction, and put <MathFormula tex="v" /> back! At
                most 5 colors touch <MathFormula tex="v" />, leaving at least 1 of the 6 colors free.
              </p>
              <p>
                Now try shrinking the budget from 6 colors down to <strong>5</strong>. Everything works smoothly unless{' '}
                <MathFormula tex="v" /> has degree 5 and its five neighbors{' '}
                <MathFormula tex="v_1, v_2, v_3, v_4, v_5" /> (drawn clockwise on the left above) happen to use all 5
                distinct colors <code>C1..C5</code>. Enter the <strong>Kempe chain</strong>: keep <em>only</em> the
                blue (<code>C1</code>) and amber (<code>C3</code>) vertices of <MathFormula tex="G - v" />, and grab the
                connected component containing <MathFormula tex="v_1" />. Swapping <code>C1 ↔ C3</code> throughout that
                entire component stays a valid coloring! If <MathFormula tex="v_3" /> is <em>not</em> in that component,
                <MathFormula tex="v_1" /> turns amber while <MathFormula tex="v_3" /> stays amber—freeing blue for{' '}
                <MathFormula tex="v" />! What if <MathFormula tex="v_3" /> <em>is</em> connected to <MathFormula tex="v_1" />{' '}
                by a blue–amber path? Then together with <MathFormula tex="v" />, that path forms a closed loop on the
                flat plane separating teal <MathFormula tex="v_2" /> (inside) from purple <MathFormula tex="v_4" />{' '}
                (outside)! By the <strong>Jordan Curve Theorem</strong> (a simple closed loop splits the plane into
                inside and outside), no teal–purple path can jump across that blue–amber fence—so swapping{' '}
                <code>C2 ↔ C4</code> on <MathFormula tex="v_2" />’s component is guaranteed to miss <MathFormula tex="v_4" />{' '}
                and free teal for <MathFormula tex="v" />!
              </p>
              <p>
                For <strong>4 colors</strong>, Alfred Kempe thought he could pull the same double-swap trick in 1879,
                until Percy Heawood caught a sneaky bug 11 years later: two simultaneous swaps can collide and ruin a
                neighbor’s color. It took until 1976 (Appel &amp; Haken) for the first computer-assisted proof, later
                streamlined to 633 unavoidable reducible configurations (1997) and formally verified line by line in the
                Coq proof assistant by Georges Gonthier (2008).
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
      number: '7.2.3',
      title: 'Bipartite Matching, Hall’s Marriage Theorem & König Duality',
      depth: 'sota',
      summary:
        'Define matchings, exposed vertices, minimum vertex covers, Hall neighborhoods N(S), and Berge augmenting paths; prove Hall’s |N(S)| ≥ |S| condition and König’s ν(G) = τ(G) duality; and test predictions in GraphColorMatchingLab.',
      terms: [
        'Bipartite Matching',
        'Minimum Vertex Cover',
        'Hall Marriage Theorem',
        'Berge Augmenting Path',
        'König Duality Theorem',
      ],
      slides: [
        {
          id: 'matching-vocabulary-primer',
          title: 'Matching Primer: Matchings, Covers, N(S) & Augmenting Paths',
          subtitle: 'Pair workers on side L with eligible tasks on side R—every theorem uses these four crisp pictures',
          tag: 'Foundations · Matching Vocabulary',
          fragments: 2,
          takeaway:
            'A matching M pairs vertices with no shared endpoints; a vertex cover C hits every edge; Hall’s N(S) collects all R-neighbors of S ⊆ L; flipping a Berge augmenting path grows |M| by +1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MatchingPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Weak Duality Is Instant: |M| ≤ |C|</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because edges in a matching <MathFormula tex="M" /> share <strong>no vertices</strong>, any vertex
                      cover <MathFormula tex="C" /> must spend at least one <em>distinct</em> vertex to touch each edge
                      of <MathFormula tex="M" />! So <MathFormula tex="\nu(G) \le \tau(G)" /> holds in every graph
                      (where <MathFormula tex="\nu" /> = max matching size, <MathFormula tex="\tau" /> = min cover size).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. L-Saturating vs. Perfect Matching &amp; ⊕
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An <strong>L-saturating matching</strong> leaves zero exposed vertices on side{' '}
                      <MathFormula tex="L" /> (a <strong>perfect matching</strong> covers both <MathFormula tex="L" />{' '}
                      and <MathFormula tex="R" />). The <strong>symmetric difference</strong>{' '}
                      <MathFormula tex="M \oplus P" /> simply keeps edges in <em>exactly one</em> of{' '}
                      <MathFormula tex="M" /> or <MathFormula tex="P" />—dropping old matched edges on{' '}
                      <MathFormula tex="P" /> and adding the free ones!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you run a team of workers on the left (<MathFormula tex="L" />) and a list of tasks on the right
                (<MathFormula tex="R" />), with edges connecting each worker to the tasks they are qualified to do.
                Before proving Hall’s and König’s famous theorems on the next slide, read the three panels above as your
                plain-English dictionary.
              </p>
              <p>
                In Panel 1, a <strong>matching</strong> <MathFormula tex="M" /> (drawn as thick teal edges) is any valid
                assignment where no worker gets two tasks and no task gets two workers—in other words, no two edges in{' '}
                <MathFormula tex="M" /> share an endpoint. Any vertex left without a partner (like <code>u₃</code>) is
                called <strong>exposed</strong> or <strong>unmatched</strong>. Right alongside it sits the dual idea: a{' '}
                <strong>vertex cover</strong> <MathFormula tex="C" /> (purple nodes <code>{'{w₁, w₂}'}</code>) is a set
                of vertices big enough to touch <em>every single edge</em> in the graph. Because matched edges never
                share endpoints, no single vertex can cover two matched edges at once—immediately proving the “easy half”
                of König’s duality: <MathFormula tex="|M| \le |C|" /> always!
              </p>
              <p>
                Panel 2 defines <strong>Hall’s neighborhood</strong> <MathFormula tex="N(S)" />: pick any subset of
                workers <MathFormula tex="S \subseteq L" />, and gather every task in <MathFormula tex="R" /> reachable
                by a single edge from anyone in <MathFormula tex="S" />. Here 3 workers share only 2 eligible tasks (
                <MathFormula tex="|N(S)| = 2 &lt; 3 = |S|" />), creating an instant Pigeonhole bottleneck! Finally, Panel
                3 shows how to rescue a suboptimal matching using a <strong>Berge augmenting path</strong>{' '}
                <MathFormula tex="P" />: start at an exposed worker (<code>u₂</code>), alternate free edge → matched
                edge → free edge, and finish at an exposed task (<code>w₂</code>). Flipping the edges along{' '}
                <MathFormula tex="P" /> via symmetric difference <MathFormula tex="M' = M \oplus P" /> replaces 1
                matched edge with 2 matched edges—increasing your matching size by exactly +1!
              </p>
            </>
          ),
          references: [
            {
              label: 'Introduction to Graph Theory (2nd ed.) — Chapter 3: Matchings and Factors',
              authors: 'West, D. B.',
              venue: 'Pearson',
              year: 2001,
            },
          ],
        },
        {
          id: 'halls-marriage-konig',
          title: 'Hall’s Marriage Theorem, Augmenting Paths & König Duality',
          subtitle: 'Neighborhood expansion |N(S)| ≥ |S| is necessary and sufficient to match every node in L',
          tag: 'State of the Art · Section 7.2.3',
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
                    note: 'Here L \\ S means "all vertices in L except those in S" (set difference). Grow alternating BFS simultaneously from all unmatched vertices U₀ = L \\ V(M). Every vertex in T_R = N(S) must be matched into S (else an augmenting path exists, contradicting maximality of M!).',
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
                  <MathFormula tex="(L \setminus S) \cup N(S)" /> are literally the dual{' '}
                  <MathFormula tex="s\text{–}t" /> min-cut!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                One of the most rewarding moments in discrete mathematics is watching <em>three</em> landmark theorems
                pop out of a single Breadth-First Search (BFS) proof! Walk carefully through the three derivation steps
                above. First, why is Hall’s condition <MathFormula tex="|N(S)| \ge |S|" /> necessary? Pure Pigeonhole
                common sense: if a matching pairs every worker in <MathFormula tex="L" /> with a distinct task in{' '}
                <MathFormula tex="R" />, then any group <MathFormula tex="S" /> of workers consumes{' '}
                <MathFormula tex="|S|" /> distinct eligible tasks—so there must be at least <MathFormula tex="|S|" /> of
                them available in <MathFormula tex="N(S)" />.
              </p>
              <p>
                The magic is the reverse direction: suppose you already found a <strong>maximum</strong> matching{' '}
                <MathFormula tex="M" /> (size <MathFormula tex="\nu(G)" />), and some unlucky set of workers{' '}
                <MathFormula tex="U_0 = L \setminus V(M)" /> are still unmatched (the backslash{' '}
                <MathFormula tex="\setminus" /> means set subtraction: “all of <MathFormula tex="L" /> except vertices
                already touched by <MathFormula tex="M" />”). Launch an alternating BFS simultaneously from every
                unmatched worker in <MathFormula tex="U_0" />: step from <MathFormula tex="L" /> to{' '}
                <MathFormula tex="R" /> only along <em>free</em> edges, and step back from <MathFormula tex="R" /> to{' '}
                <MathFormula tex="L" /> only along <em>matched</em> edges. Let <MathFormula tex="S \subseteq L" /> and{' '}
                <MathFormula tex="T_R \subseteq R" /> be the vertices you reach. Could any vertex in{' '}
                <MathFormula tex="T_R" /> be unmatched? No—because that would give a Berge augmenting path from{' '}
                <MathFormula tex="U_0" /> to an exposed task, contradicting maximality of <MathFormula tex="M" />!
              </p>
              <p>
                Therefore every vertex in <MathFormula tex="T_R = N(S)" /> is matched to a unique partner inside{' '}
                <MathFormula tex="S \setminus U_0" />—meaning <MathFormula tex="|S| = |U_0| + |T_R| &gt; |N(S)|" />,
                handing you a concrete <strong>Hall violation witness</strong>! At the very same time, pick the vertex
                set <MathFormula tex="C = (L \setminus S) \cup T_R" />. No edge can sneak from <MathFormula tex="S" /> to{' '}
                <MathFormula tex="R \setminus T_R" /> (since <MathFormula tex="T_R = N(S)" />), so <MathFormula tex="C" />{' '}
                covers every single edge in the graph—and each matched edge has <em>exactly one</em> endpoint in{' '}
                <MathFormula tex="C" />, giving <MathFormula tex="|C| = |M|" /> and proving König’s exact min–max
                duality <MathFormula tex="\nu(G) = \tau(G)" />!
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
          tag: 'Interactive Lab · Section 7.2.3',
          fragments: 0,
          takeaway:
            'Odd cycles force χ = 3, planar K₄ saturates the tight 4-color bound, Berge augmenting paths escape greedy stalls, and Hall witnesses certify matching bottlenecks via König duality.',
          visual: <GraphColorMatchingLab />,
          notes: (
            <>
              <p>
                Pause at Step 0 on each preset, lock in a prediction, and then step forward to test your mental model
                against the exact algorithm:
              </p>
              <ol>
                <li>
                  <strong>Odd Cycle C₅:</strong> Watch BFS 2-coloring break at <MathFormula tex="v_5" />, forcing{' '}
                  <MathFormula tex="\chi(C_5) = 3" /> (Brooks’ Theorem exception where maximum degree{' '}
                  <MathFormula tex="\Delta = 2" /> isn’t enough).
                </li>
                <li>
                  <strong>Planar K₄:</strong> Verify Euler’s formula <MathFormula tex="V - E + F = 4 - 6 + 4 = 2" />{' '}
                  and see why <MathFormula tex="K_4" /> makes the 4-Color Theorem upper bound exact and tight.
                </li>
                <li>
                  <strong>Augmenting Path:</strong> Watch alternating BFS turn a greedy size-2 matching into a size-3
                  perfect matching via <MathFormula tex="M' = M_0 \oplus P" />.
                </li>
                <li>
                  <strong>Hall Failure &amp; König Cut:</strong> Observe why having degree 2 on the left side{' '}
                  <MathFormula tex="L" /> alone isn’t enough: <MathFormula tex="S = \{u_1, u_2, u_3\}" /> hits only{' '}
                  <MathFormula tex="|N(S)| = 2 &lt; 3" />, certified by König cover{' '}
                  <MathFormula tex="\{w_1, w_2, u_4\}" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-coloring-matching',
          title: 'Diagnostic Check: Hall’s Condition, Regularity & Chromatic Bounds',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.3',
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
                Contrast this carefully with Preset 4 in the interactive lab! In Preset 4, only the <em>left</em> side{' '}
                <MathFormula tex="L" /> had degree 2, while the right side had uneven degrees (3, 3, 1, 1)—letting
                three workers pile onto just two tasks. When <em>both</em> sides have the exact same degree{' '}
                <MathFormula tex="k \ge 1" />, that pile-up is impossible because edges leaving{' '}
                <MathFormula tex="S" /> (<MathFormula tex="k|S|" />) can never exceed the total capacity entering{' '}
                <MathFormula tex="N(S)" /> (<MathFormula tex="k|N(S)|" />).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
