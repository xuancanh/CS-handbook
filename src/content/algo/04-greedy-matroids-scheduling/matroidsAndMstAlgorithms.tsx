import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { GreedyMatroidLab } from './labs/GreedyMatroidLab';

function MatroidPrimerSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Tiny 4-edge graph (triangle u-v-w with tail w-z) introducing ground set E, independent acyclic subsets I, cycle dependence, and the exchange rule"
    >
      {/* Left: Tiny 4-edge graph */}
      <rect x="12" y="10" width="396" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Ground Set E = &#123;e1, e2, e3, e4&#125; (4 Edges)
      </text>
      <text x="28" y="49" fontSize="10" fill="var(--text-muted)">
        Graphic Matroid rule: subset is independent iff it has NO cycle
      </text>

      {/* Triangle + tail */}
      <line x1="88" y1="88" x2="196" y2="74" stroke="var(--ok)" strokeWidth="2.8" />
      <line x1="196" y1="74" x2="196" y2="140" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" />
      <line x1="88" y1="88" x2="196" y2="140" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="196" y1="140" x2="322" y2="112" stroke="var(--ok)" strokeWidth="2.8" />

      {/* Edge labels with clear rects */}
      <rect x="116" y="54" width="42" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="137" y="67" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">e1</text>

      <rect x="206" y="96" width="42" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="227" y="109" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">e2</text>

      <rect x="108" y="118" width="42" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="129" y="131" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">e3</text>

      <rect x="248" y="132" width="42" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="269" y="145" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">e4</text>

      {/* Vertices */}
      <circle cx="88" cy="88" r="13" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="88" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">u</text>
      <circle cx="196" cy="74" r="13" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="196" y="78" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v</text>
      <circle cx="196" cy="140" r="13" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="196" y="144" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">w</text>
      <circle cx="322" cy="112" r="13" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="322" y="116" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">z</text>

      <rect x="28" y="166" width="364" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="210" y="186" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cycle &#123;e1,e2,e3&#125; ∉ I  |  Forest &#123;e1,e4&#125; ∈ I
      </text>

      {/* Right: Concrete rules on this graph */}
      <rect x="432" y="10" width="396" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="448" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Three Plain Rules on Our 4-Edge Graph
      </text>
      <text x="448" y="49" fontSize="10" fill="var(--text-muted)">
        Why greedy can never get trapped in a small dead-end
      </text>

      <rect x="448" y="64" width="364" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="464" y="80" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Hereditary: drop an edge → still acyclic
      </text>
      <text x="464" y="95" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        &#123;e1, e3, e4&#125; ∈ I  ⇒  &#123;e1, e4&#125; ∈ I  ⇒  &#123;e1&#125; ∈ I
      </text>

      <rect x="448" y="110" width="364" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="464" y="126" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Exchange: smaller set borrows from larger
      </text>
      <text x="464" y="141" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        A=&#123;e1&#125;, B=&#123;e2,e3,e4&#125; → A ∪ &#123;e4&#125; = &#123;e1,e4&#125; ∈ I
      </text>

      <rect x="448" y="156" width="364" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="464" y="173" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Basis: maximal independent set (size = 3)
      </text>
      <text x="464" y="189" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Every basis here is a spanning tree (e.g. &#123;e1,e3,e4&#125;)
      </text>
    </svg>
  );
}

function MatroidVsNonMatroidSvg() {
  return (
    <svg
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Graphic Matroid spanning forests satisfying both hereditary and exchange axioms versus Graph Matchings failing the exchange axiom"
    >
      {/* Left: Graphic Matroid */}
      <rect x="12" y="10" width="396" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Graphic Matroid M(G) = (E, I_forest)
      </text>
      <text x="28" y="49" fontSize="10" fill="var(--text-muted)">
        Independent sets I = acyclic edge subsets (forests)
      </text>

      {/* Triangle + tail graph */}
      <circle cx="96" cy="96" r="14" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="96" y="100" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">u</text>
      <circle cx="206" cy="78" r="14" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="206" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v</text>
      <circle cx="206" cy="134" r="14" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="206" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">w</text>
      <circle cx="326" cy="106" r="14" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="326" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">z</text>

      <line x1="110" y1="93" x2="192" y2="80" stroke="var(--ok)" strokeWidth="2.8" />
      <line x1="110" y1="101" x2="192" y2="131" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="206" y1="92" x2="206" y2="120" stroke="var(--accent)" strokeWidth="2.6" />
      <line x1="220" y1="81" x2="312" y2="103" stroke="var(--accent)" strokeWidth="2.6" />

      <rect x="28" y="162" width="364" height="38" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="210" y="185" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ok)">
        |A| &lt; |B| ⇒ ∃ e ∈ B \ A extending A cleanly
      </text>

      {/* Right: Non-Matroid (Graph Matching) */}
      <rect x="432" y="10" width="396" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="448" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Graph Matchings (Hereditary, NOT a Matroid!)
      </text>
      <text x="448" y="49" fontSize="10" fill="var(--text-muted)">
        Exchange fails on 4-vertex path v0—v1—v2—v3
      </text>

      {[
        { id: 'v0', x: 486 },
        { id: 'v1', x: 582 },
        { id: 'v2', x: 678 },
        { id: 'v3', x: 774 },
      ].map((v) => (
        <g key={v.id}>
          <circle cx={v.x} cy="108" r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
          <text x={v.x} y="112" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {v.id}
          </text>
        </g>
      ))}

      <line x1="500" y1="108" x2="568" y2="108" stroke="var(--accent)" strokeWidth="2.8" />
      <line x1="596" y1="108" x2="664" y2="108" stroke="var(--danger)" strokeWidth="3.2" />
      <line x1="692" y1="108" x2="760" y2="108" stroke="var(--accent)" strokeWidth="2.8" />

      <rect x="498" y="68" width="72" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="534" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">e1 ∈ B</text>

      <rect x="594" y="68" width="72" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="630" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">e2 ∈ A</text>

      <rect x="690" y="68" width="72" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="726" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">e3 ∈ B</text>

      <rect x="448" y="162" width="364" height="38" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="630" y="185" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--danger)">
        |A|=1 &lt; |B|=2, yet A ∪ &#123;e1&#125; and A ∪ &#123;e3&#125; collide!
      </text>
    </svg>
  );
}

function MstPrimerSvg() {
  return (
    <svg
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Four-vertex network showing a spanning tree, a vertex cut with crossing edges and its light edge, alongside a visual reminder of Disjoint-Set Union parent pointers"
    >
      {/* Left: Spanning Tree + Cut + Light Edge */}
      <rect x="12" y="10" width="396" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        A. Cut, Crossing Edges &amp; Light Edge
      </text>
      <text x="28" y="49" fontSize="10" fill="var(--text-muted)">
        Splitting vertices into S = &#123;A,B&#125; and V \ S = &#123;C,D&#125;
      </text>

      {/* Cut boxes */}
      <rect x="30" y="64" width="124" height="92" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="4 3" />
      <text x="92" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">Set S</text>
      <rect x="266" y="64" width="124" height="92" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="328" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">V \ S</text>

      {/* Inside S & V\S edges */}
      <line x1="92" y1="100" x2="92" y2="136" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="328" y1="100" x2="328" y2="136" stroke="var(--accent)" strokeWidth="2.4" />

      {/* Crossing edges */}
      <line x1="105" y1="100" x2="315" y2="100" stroke="var(--ok)" strokeWidth="3.2" />
      <line x1="105" y1="136" x2="315" y2="136" stroke="var(--border-strong)" strokeWidth="1.8" strokeDasharray="4 3" />

      {/* Crossing edge labels */}
      <rect x="166" y="75" width="88" height="19" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="210" y="88" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">light: w=2</text>
      <rect x="174" y="140" width="72" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="210" y="153" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">w=6</text>

      {/* Nodes */}
      {[
        { id: 'A', x: 92, y: 100 },
        { id: 'B', x: 92, y: 136 },
        { id: 'C', x: 328, y: 100 },
        { id: 'D', x: 328, y: 136 },
      ].map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="13" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{n.id}</text>
        </g>
      ))}

      <rect x="28" y="168" width="364" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="210" y="188" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--ok)">
        Spanning tree: all 4 vertices, 3 edges, 0 cycles
      </text>

      {/* Right: Inline DSU / Union-Find Reminder */}
      <rect x="432" y="10" width="396" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="448" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        B. Quick Reminder: Union–Find (DSU)
      </text>
      <text x="448" y="49" fontSize="10" fill="var(--text-muted)">
        Tracks which vertices already share a connected component
      </text>

      {/* Two mini trees representing parent[] */}
      <circle cx="516" cy="84" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="516" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">A</text>
      <line x1="516" y1="98" x2="516" y2="120" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="516" cy="134" r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="516" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B</text>

      <circle cx="628" cy="84" r="14" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="628" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">C</text>
      <line x1="628" y1="98" x2="628" y2="120" stroke="var(--border-strong)" strokeWidth="1.8" />
      <circle cx="628" cy="134" r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="628" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">D</text>

      {/* parent array box */}
      <rect x="684" y="68" width="126" height="86" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="747" y="86" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">parent[ ]</text>
      <text x="747" y="104" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">A → A (root)</text>
      <text x="747" y="118" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">B → A</text>
      <text x="747" y="132" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">C → C (root)</text>
      <text x="747" y="146" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">D → C</text>

      <rect x="448" y="168" width="364" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="630" y="188" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--accent)">
        find(u) == find(v) ⇒ adding (u,v) makes a cycle!
      </text>
    </svg>
  );
}

function MstCutCycleSvg() {
  return (
    <svg
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cut Property showing the lightest edge crossing a vertex partition is safe for a Minimum Spanning Tree, and Cycle Property showing the heaviest edge on any cycle is excluded"
    >
      {/* Left: Cut Property */}
      <rect x="12" y="10" width="396" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Cut Property (Blue Rule) — Safe Inclusion
      </text>
      <text x="28" y="49" fontSize="10" fill="var(--text-muted)">
        Lightest edge crossing cut (S, V \ S) joins some MST
      </text>

      <rect x="34" y="64" width="128" height="90" rx="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="4 3" />
      <text x="98" y="82" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">Partition S</text>
      <circle cx="76" cy="112" r="13" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="76" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">u</text>
      <circle cx="126" cy="134" r="13" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="126" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x</text>

      <rect x="258" y="64" width="128" height="90" rx="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="322" y="82" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">V \ S</text>
      <circle cx="294" cy="112" r="13" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="294" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v</text>
      <circle cx="344" cy="134" r="13" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="344" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">y</text>

      <line x1="89" y1="112" x2="281" y2="112" stroke="var(--ok)" strokeWidth="3.2" />
      <rect x="166" y="84" width="88" height="20" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="210" y="98" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        e* (w = 2)
      </text>

      <line x1="139" y1="134" x2="331" y2="134" stroke="var(--border-strong)" strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x="176" y="140" width="68" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="210" y="153" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        w = 7
      </text>

      <rect x="28" y="166" width="364" height="34" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="210" y="187" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ok)">
        Swap heavier cut-edge in T for e* (cost ≤ OPT)
      </text>

      {/* Right: Cycle Property */}
      <rect x="432" y="10" width="396" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="448" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Cycle Property (Red Rule) — Safe Exclusion
      </text>
      <text x="448" y="49" fontSize="10" fill="var(--text-muted)">
        Strictly heaviest edge on any cycle C is never in any MST
      </text>

      <circle cx="520" cy="112" r="14" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="520" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">a</text>
      <circle cx="630" cy="74" r="14" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="630" y="78" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">b</text>
      <circle cx="740" cy="112" r="14" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="740" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">c</text>

      <line x1="533" y1="107" x2="617" y2="79" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="643" y1="79" x2="727" y2="107" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="534" y1="114" x2="726" y2="114" stroke="var(--danger)" strokeWidth="3.2" strokeDasharray="6 3" />

      <rect x="536" y="66" width="52" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="562" y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">w=3</text>
      <rect x="674" y="66" width="52" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="700" y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">w=4</text>
      <rect x="577" y="124" width="106" height="20" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="630" y="138" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">e_max (w = 9)</text>

      <rect x="448" y="166" width="364" height="34" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="630" y="187" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--danger)">
        Drop e_max from T: cut is bridged by w ≤ 4
      </text>
    </svg>
  );
}

const KRUSKAL_RUST = `struct Dsu { parent: Vec<usize>, rank: Vec<u8> }

impl Dsu {
    fn find(&mut self, mut x: usize) -> usize {
        while self.parent[x] != x {
            self.parent[x] = self.parent[self.parent[x]]; // path halving
            x = self.parent[x];
        }
        x
    }
    fn unite(&mut self, a: usize, b: usize) -> bool {
        let (mut ra, mut rb) = (self.find(a), self.find(b));
        if ra == rb { return false; }
        if self.rank[ra] < self.rank[rb] { std::mem::swap(&mut ra, &mut rb); }
        self.parent[rb] = ra;
        if self.rank[ra] == self.rank[rb] { self.rank[ra] += 1; }
        true
    }
}

fn kruskal_mst(n: usize, edges: &mut [(i64, usize, usize)]) -> i64 {
    edges.sort_unstable_by_key(|e| e.0); // O(E log E) = O(E log V)
    let mut dsu = Dsu { parent: (0..n).collect(), rank: vec![0; n] };
    let (mut weight, mut picked) = (0, 0);
    for &(w, u, v) in edges.iter() {
        if dsu.unite(u, v) {
            weight += w;
            picked += 1;
            if picked == n - 1 { break; }
        }
    }
    weight
}`;

export const matroidsAndMstAlgorithmsTopic: Topic = {
  id: 'matroids-and-mst-algorithms',
  number: '5.2',
  title: 'Matroid Theory & Minimum Spanning Tree (MST) Algorithms',
  summary:
    'Unify greedy exchange proofs under Matroid axioms (Rado–Edmonds), build MST vocabulary and a self-contained DSU refresher, and contrast Kruskal, Prim, and Borůvka parallel contractions.',
  status: 'ready',
  sections: [
    {
      id: 'matroid-axioms-rado-edmonds',
      number: '5.2.1',
      title: 'Matroid Axioms & the Rado–Edmonds Optimality Theorem',
      depth: 'mechanism',
      summary:
        'Start from a tiny 4-edge graph to define ground set, independent family, basis, and graphic matroids, then prove why weight-sorted greedy is exact if and only if (S, I) forms a matroid.',
      prerequisites: ['Section 5.1.1 (Exchange Arguments)'],
      terms: [
        'Matroid',
        'Ground Set',
        'Independent Family',
        'Hereditary Property',
        'Exchange Property',
        'Matroid Basis',
        'Graphic Matroid',
        'Rado–Edmonds Theorem',
      ],
      slides: [
        {
          id: 'matroid-primer-tiny-graph',
          title: 'What Makes Greedy Always Work? Meet the Matroid',
          subtitle: 'Ground set E, independent family I, basis, and graphic matroid introduced on a 4-edge graph',
          tag: 'Primer · Intuitive On-Ramp',
          fragments: 2,
          takeaway:
            'A matroid packages the exact structure that makes "sort by weight and take every legal item" always find the optimum—just like picking cycle-free edges in a graph.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MatroidPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Ground Set E, Family I &amp; Basis</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The <strong>ground set</strong> <MathFormula tex="E" /> is the menu of items you can pick (here,
                      4 edges). The <strong>independent family</strong> <MathFormula tex="\mathcal{I}" /> lists every
                      valid subset (no cycles). A <strong>basis</strong> is a valid subset that cannot grow any further
                      (here, any 3-edge spanning tree).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Hereditary, Exchange &amp; Graphic Matroid</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Hereditary:</strong> removing an item keeps a valid set valid.{' '}
                      <strong>Exchange:</strong> any smaller valid set can borrow an item from a larger valid set and
                      stay valid. Graphs with cycle-free edge sets form a <strong>graphic matroid</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                So far we have proved greedy algorithms one problem at a time—first intervals, then Huffman codes.
                Matroids ask a bolder question: is there a single blueprint that explains <em>every</em> subset problem
                where sorting items by value and picking them greedily works perfectly?
              </p>
              <p>
                Panel A gives you a tiny playground to see all five matroid terms without heavy abstraction. Our{' '}
                <strong>ground set</strong> <MathFormula tex="E" /> holds four edges around a triangle plus a tail.
                Call an edge subset <em>independent</em> if it contains no cycle—that family is called a{' '}
                <strong>graphic matroid</strong>. So <code>&#123;e1, e4&#125;</code> is independent, while the triangle{' '}
                <code>&#123;e1, e2, e3&#125;</code> is forbidden.
              </p>
              <p>
                Panel B checks the two rules that stop greedy from ever painting itself into a corner. Dropping an edge
                from a cycle-free set never creates a cycle (<strong>hereditary</strong>). And if you have a smaller
                valid set <code>A</code> and a larger one <code>B</code>, you can always borrow some edge from{' '}
                <code>B</code> to grow <code>A</code> without forming a cycle (<strong>exchange</strong>)—forcing
                every maximal set (<strong>basis</strong>) to have the same size of 3. Next, we contrast this with a
                famous problem where exchange breaks.
              </p>
            </>
          ),
          terms: ['Ground Set', 'Independent Family', 'Graphic Matroid', 'Matroid Basis'],
        },
        {
          id: 'matroid-axioms-hereditary-exchange',
          title: 'Matroid Axioms: Ground Set, Hereditary & Exchange Properties',
          subtitle: 'Abstracting linear independence and spanning forests into an algebraic guarantee for greedy optimization',
          tag: 'Mechanism · Matroid Axioms',
          fragments: 2,
          takeaway:
            'A pair M = (S, I) is a matroid iff I is non-empty, downward-closed (hereditary), and satisfies the Exchange Property: any smaller independent set can grow from a larger one.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MatroidVsNonMatroidSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Non-Empty &amp; Hereditary Axiom</div>
                    <MathFormula tex="\emptyset \in \mathcal{I}, \qquad B \in \mathcal{I} \land A \subseteq B \implies A \in \mathcal{I}" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Removing elements from a feasible set preserves feasibility (e.g., subgraphs of forests remain
                      acyclic; subsets of linearly independent vectors remain independent).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Augmentation (Exchange) Axiom</div>
                    <MathFormula tex="A, B \in \mathcal{I} \land |A| &lt; |B| \implies \exists\, x \in B \setminus A : A \cup \{x\} \in \mathcal{I}" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Forces every maximal independent set (<strong>basis</strong>) to share the exact same cardinality{' '}
                      <MathFormula tex="r(M)" />—ruling out dead-end local optima like greedy graph matchings.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Panel A translates our 4-edge intuition into the formal graphic matroid <MathFormula tex="M(G)" />.
                Whenever forest <MathFormula tex="A" /> has fewer edges than forest <MathFormula tex="B" />,{' '}
                <MathFormula tex="A" /> leaves more disconnected components behind, so at least one edge in{' '}
                <MathFormula tex="B" /> must bridge two separate components of <MathFormula tex="A" /> without closing
                a cycle.
              </p>
              <p>
                Panel B shows why the <strong>Exchange Axiom</strong> is not automatically true just because a problem
                is hereditary. In graph matchings, no two chosen edges may share a vertex. Deleting an edge from a
                matching still leaves a matching, so it is hereditary—yet on the 4-vertex path, taking the middle edge{' '}
                <code>e2</code> blocks <em>both</em> <code>e1</code> and <code>e3</code>! Greedy gets stuck at size 1
                while a matching of size 2 exists.
              </p>
              <Callout kind="research" title="Matroid Intersection & Weighted Matching">
                While a single matroid yields to greedy in <MathFormula tex="O(n \log n)" />, optimizing over the{' '}
                <em>intersection of two matroids</em> (such as bipartite matching or arborescences) requires augmenting
                paths (Edmonds 1970), and three matroids becomes NP-hard!
              </Callout>
            </>
          ),
          terms: ['Matroid', 'Hereditary Property', 'Exchange Property', 'Matroid Basis'],
          references: [
            {
              label: 'On the Abstract Properties of Linear Dependence',
              authors: 'Whitney, H.',
              venue: 'American Journal of Mathematics, 57(3), pp. 509–533',
              year: 1935,
            },
            {
              label: 'Matroid Theory (2nd ed.)',
              authors: 'Oxley, J.',
              venue: 'Oxford University Press',
              year: 2011,
            },
          ],
        },
        {
          id: 'rado-edmonds-theorem-proof',
          title: 'Rado–Edmonds Theorem: Greedy Is Exact Iff It Is a Matroid',
          subtitle: 'Proving both sufficiency and necessity of the Matroid Exchange Property for weighted subset maximization',
          tag: 'Mechanism · Rado–Edmonds Proof',
          fragments: 0,
          takeaway:
            'Under any non-negative weights w : S → ℝ≥0, sorting S descending and greedily adding independent elements finds a maximum-weight basis if and only if (S, I) is a matroid.',
          visual: (
            <Derivation
              title="Rado–Edmonds Sufficiency & Necessity Proof"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Greedy algorithm on weighted (S, I, w)',
                  tex: 'w(x_1) \\ge w(x_2) \\ge \\dots \\ge w(x_n) \\ge 0; \\quad A \\leftarrow A \\cup \\{x_i\\} \\text{ if } A \\cup \\{x_i\\} \\in \\mathcal{I}',
                  note: 'Sort ground elements descending; accept each element whenever independence is preserved.',
                },
                {
                  label: 'Sufficiency: Greedy prefix dominates any optimal basis B',
                  tex: '|A_k| = k, \\; |B| = r(M) \\implies \\exists\\, y_k \\in B \\setminus A_{k-1} \\text{ extending } A_{k-1} \\text{ with } w(g_k) \\ge w(y_k)',
                  note: 'Suppose greedy choices g_1..g_r fail to match some basis B at earliest index k where g_k has smaller weight than B\'s k-th heaviest element b_k. By Exchange on A_{k-1} and {b_1..b_k}, some b_j ∉ A_{k-1} extends A_{k-1} with w(b_j) ≥ w(b_k) > w(g_k), contradicting greedy!',
                },
                {
                  label: 'Necessity: Failing Exchange yields an adversarial weight trap',
                  tex: '|A| &lt; |B|, \\; \\forall\\, x \\in B \\setminus A : A \\cup \\{x\\} \\notin \\mathcal{I} \\implies w(a) = 1 + \\epsilon, \\; w(B \\setminus A) = 1',
                  note: 'Assign 1 + ε to every element in A, 1 to B \\ A, and 0 elsewhere. Greedy builds A (weight |A|(1 + ε)) and blocks all of B \\ A, losing to B (weight ≥ |A| + 1) for small ε > 0.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                The Rado–Edmonds Theorem turns our intuition into an exact two-way equivalence: a hereditary family
                guarantees that weight-sorted greedy succeeds for <em>every</em> non-negative weight assignment if and
                only if it satisfies the Exchange Axiom.
              </p>
              <p>
                For the &ldquo;if&rdquo; direction (Step 2), imagine sorting both greedy&apos;s basis{' '}
                <MathFormula tex="G" /> and an arbitrary optimal basis <MathFormula tex="B" /> from heaviest to
                lightest. If <MathFormula tex="B" /> ever had a strictly heavier element at position{' '}
                <MathFormula tex="k" />, apply Exchange between greedy&apos;s first <MathFormula tex="k - 1" /> picks
                and <MathFormula tex="B" />&apos;s first <MathFormula tex="k" /> elements: some heavy element of{' '}
                <MathFormula tex="B" /> must have been legal for greedy to pick, contradicting greedy&apos;s choice!
              </p>
              <p>
                Step 3 proves the &ldquo;only if&rdquo; direction with a surgical trap: whenever Exchange fails
                between a smaller set <MathFormula tex="A" /> and a larger set <MathFormula tex="B" />, assign weight{' '}
                <MathFormula tex="1 + \epsilon" /> to everything in <MathFormula tex="A" /> and weight{' '}
                <MathFormula tex="1" /> to <MathFormula tex="B \setminus A" />. Greedy eagerly grabs all of{' '}
                <MathFormula tex="A" />, gets locked out of <MathFormula tex="B \setminus A" />, and loses to{' '}
                <MathFormula tex="B" /> for any tiny <MathFormula tex="\epsilon &gt; 0" />.
              </p>
            </>
          ),
          terms: ['Rado–Edmonds Theorem'],
          references: [
            {
              label: 'Note on Independence Functions',
              authors: 'Rado, R.',
              venue: 'Proceedings of the London Mathematical Society, s3-7(1), pp. 300–320',
              year: 1957,
            },
            {
              label: 'Matroids and the Greedy Algorithm',
              authors: 'Edmonds, J.',
              venue: 'Mathematical Programming, 1(1), pp. 127–136',
              year: 1971,
            },
          ],
        },
        {
          id: 'greedy-check-matroid',
          title: 'Diagnostic Check: Matroid Exchange & Adversarial Weights',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'A hereditary set system fails weighted greedy whenever two independent sets A, B with |A| < |B| admit no x ∈ B \\ A keeping A ∪ {x} independent.',
          visual: (
            <CheckQuestion
              scenario="A hereditary family (S, I) models feasible Central Processing Unit (CPU) reservations: removing a task keeps a subset feasible, but you find sets A = {t2} and B = {t1, t3} where neither A ∪ {t1} nor A ∪ {t3} lies in I."
              prompt="What does the Rado–Edmonds Theorem conclude about sorting S by weight and picking greedily?"
              options={[
                {
                  id: 'a',
                  label: 'Greedy remains optimal whenever weights are distinct positive integers',
                  detail: 'Distinct weights break ties so hereditary closure suffices for optimality.',
                },
                {
                  id: 'b',
                  label: 'Greedy fails only on negative weights; positive weights stay optimal',
                  detail: 'The Exchange Axiom is only required when ground elements have zero weight.',
                },
                {
                  id: 'c',
                  label: 'Exchange fails, so adversarial positive weights force greedy below OPT',
                  detail: 'Setting w(t2) = 1.2 and w(t1) = w(t3) = 1.0 traps greedy at 1.2 vs. 2.0.',
                },
                {
                  id: 'd',
                  label: 'The system is still a Uniform Matroid because |A| and |B| differ by one',
                  detail: 'A size difference of 1 satisfies the Exchange Axiom up to rank 2.',
                },
              ]}
              correctId="c"
              explanation="Because (S, I) violates the Exchange Property between A = {t2} and B = {t1, t3}, Rado–Edmonds constructs an explicit positive-weight counterexample: give t2 weight 1 + ε (say 1.2), give t1 and t3 weight 1.0, and give all other elements 0. Greedy commits to t2 (total 1.2), blocking both t1 and t3, while B achieves 2.0."
            />
          ),
          notes: (
            <p>
              Test the necessity construction from Step 3 of the previous slide directly on{' '}
              <code>A = &#123;t2&#125;</code> and <code>B = &#123;t1, t3&#125;</code>. What happens if{' '}
              <code>t2</code> looks slightly more valuable than either task in <code>B</code> on its own?
            </p>
          ),
        },
      ],
    },
    {
      id: 'mst-cut-cycle-kruskal-prim',
      number: '5.2.2',
      title: 'Minimum Spanning Trees (MST): Cut/Cycle Invariants, Kruskal & Prim',
      depth: 'internals',
      summary:
        'Introduce spanning trees, cuts, light edges, and a self-contained Union–Find (DSU) refresher; derive Cut and Cycle properties; and compare Kruskal against Prim internals.',
      prerequisites: ['Section 5.2.1 (Graphic Matroids)'],
      terms: [
        'Minimum Spanning Tree (MST)',
        'Spanning Tree',
        'Cut',
        'Crossing Edge',
        'Light Edge',
        'Cut Property',
        'Cycle Property',
        'Kruskal Algorithm',
        'Prim Algorithm',
      ],
      slides: [
        {
          id: 'mst-primer-and-dsu',
          title: 'Spanning Trees, Cuts, Light Edges & a Quick DSU Reminder',
          subtitle: 'Plain-English network vocabulary and a self-contained Union–Find (DSU) refresher before Cut/Cycle proofs',
          tag: 'Primer · Vocabulary & DSU',
          fragments: 2,
          takeaway:
            'A spanning tree connects all V vertices with exactly V − 1 cycle-free edges, and Union–Find (DSU) tracks connected components in near-O(1) time to reject cycle-forming edges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MstPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Spanning Tree, Cut, Crossing &amp; Light Edge</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>spanning tree</strong> reaches every vertex with no cycles (<MathFormula tex="V - 1" />{' '}
                      edges); an MST minimizes total edge weight. A <strong>cut</strong> splits vertices into two
                      non-empty teams <MathFormula tex="(S, V \setminus S)" />. Edges with one endpoint in each team are{' '}
                      <strong>crossing edges</strong>; the cheapest crossing edge is a <strong>light edge</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Cycle Property &amp; Union–Find (DSU)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Cycle property:</strong> the strictly heaviest edge around any loop is never needed. To
                      detect loops fast, a <strong>Disjoint-Set Union (DSU)</strong> stores a{' '}
                      <code>parent[]</code> array: <code>find(x)</code> walks to the component root (flattening paths as
                      it goes), and <code>unite(u, v)</code> merges two roots only when they differ.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine wiring four offices with fiber cable at minimum total cost so every office can talk to every
                other office. Any loop wastes cable, so the cheapest layout is always a <strong>spanning tree</strong>—a
                connected subgraph touching all <MathFormula tex="V" /> vertices with exactly{' '}
                <MathFormula tex="V - 1" /> edges and zero cycles.
              </p>
              <p>
                Panel A names the exact terms MST proofs use. Draw an imaginary line splitting the offices into two
                groups, <MathFormula tex="S" /> and <MathFormula tex="V \setminus S" />; that partition is a{' '}
                <strong>cut</strong>. Every cable crossing the line is a <strong>crossing edge</strong>, and the
                cheapest cable across that divide is the <strong>light edge</strong>. Notice that any spanning tree must
                cross every cut at least once, or the two teams could never communicate.
              </p>
              <p>
                Panel B gives a self-contained refresher of the one data structure Kruskal needs:{' '}
                <strong>Union–Find (DSU)</strong>. Each component is a shallow tree rooted at one representative vertex
                in <code>parent[]</code>. Checking <code>find(u) == find(v)</code> tells you whether adding edge{' '}
                <code>(u, v)</code> would close a cycle, and combining path halving with union-by-rank keeps every
                operation practically constant-time (<MathFormula tex="O(\alpha(V))" /> amortized, where{' '}
                <MathFormula tex="\alpha(V) \le 4" /> for all real inputs).
              </p>
            </>
          ),
          terms: ['Spanning Tree', 'Cut', 'Crossing Edge', 'Light Edge', 'Cycle Property'],
        },
        {
          id: 'mst-cut-cycle-invariants',
          title: 'Cut Property, Cycle Property & Graphic Matroid Duality',
          subtitle: 'The two local exchange invariants underlying every Minimum Spanning Tree (MST) algorithm',
          tag: 'Internals · MST Invariants',
          fragments: 2,
          takeaway:
            'Every Minimum Spanning Tree (MST) algorithm executes Tarjan’s Blue Rule (add lightest crossing edge of any cut) and Red Rule (discard strictly heaviest edge of any cycle).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MstCutCycleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Cut Property (Blue Rule)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For any cut <MathFormula tex="(S, V \setminus S)" /> with no MST edges already crossing it, a
                      lightest crossing edge <MathFormula tex="e^* = (u, v)" /> belongs to some MST: adding{' '}
                      <MathFormula tex="e^*" /> to any MST <MathFormula tex="T" /> forms a cycle containing another
                      cut-edge <MathFormula tex="e'" /> with <MathFormula tex="w(e^*) \le w(e')" />, so swapping saves
                      or preserves cost.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Cycle Property (Red Rule) &amp; Matroids</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On any cycle <MathFormula tex="C" />, a strictly heaviest edge <MathFormula tex="e_{\max}" />{' '}
                      cannot lie in any MST (removing it splits <MathFormula tex="T" /> across a cut bridged by a
                      lighter cycle edge). Minimizing weight on Graphic Matroid <MathFormula tex="M(G)" /> equates to
                      maximizing <MathFormula tex="W - w(e)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                With our vocabulary in place, Panel A gives the single exchange proof that powers Kruskal, Prim, and
                Borůvka alike. Take any optimal MST <MathFormula tex="T" /> and suppose it does not include a light edge{' '}
                <MathFormula tex="e^*" /> crossing cut <MathFormula tex="(S, V \setminus S)" />. Adding{' '}
                <MathFormula tex="e^*" /> to <MathFormula tex="T" /> creates exactly one cycle, and since that cycle
                crosses from <MathFormula tex="S" /> to <MathFormula tex="V \setminus S" /> via{' '}
                <MathFormula tex="e^*" />, it must cross back along some other edge <MathFormula tex="e' \in T" />.
                Because <MathFormula tex="e^*" /> is lightest, replacing <MathFormula tex="e'" /> with{' '}
                <MathFormula tex="e^*" /> yields a spanning tree that is no heavier than <MathFormula tex="T" />!
              </p>
              <p>
                Panel B is the mirror image: if a strictly heaviest edge <MathFormula tex="e_{\max}" /> lies on any
                cycle, deleting it from a supposed MST splits the tree into two components that some lighter edge on
                the same cycle immediately reconnects at lower cost. Together, these two rules imply a wonderful bonus:
                when all edge weights in a connected graph are distinct, the MST is <em>unique</em>.
              </p>
              <Callout kind="invariant" title="Dual Matroid View (Reverse-Delete)">
                Deleting the heaviest edge that does not disconnect <MathFormula tex="G" /> is greedy on the{' '}
                <em>co-graphic (bond) matroid</em> <MathFormula tex="M^*(G)" />—the exact Red Rule!
              </Callout>
            </>
          ),
          terms: ['Minimum Spanning Tree (MST)', 'Cut Property', 'Cycle Property'],
          references: [
            {
              label: 'Data Structures and Network Algorithms (Ch. 6: Minimum Spanning Trees)',
              authors: 'Tarjan, R. E.',
              venue: 'SIAM CBMS-NSF Regional Conference Series in Applied Mathematics',
              year: 1983,
            },
          ],
        },
        {
          id: 'kruskal-vs-prim-internals',
          title: 'Kruskal vs. Prim: Disjoint-Set Union (DSU) vs. Heap Internals',
          subtitle: 'Comparing global edge sorting against cut-growing priority queues across sparse and dense graphs',
          tag: 'Internals · Implementations',
          fragments: 0,
          takeaway:
            'Kruskal sorts a contiguous edge array in O(E log V) with Disjoint-Set Union (DSU) α(V) merges, while Prim grows one component via O(E log V) binary heap, O(E + V log V) Fibonacci heap, or O(V²) array on dense graphs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Kruskal's MST with Path-Halving Disjoint-Set Union (DSU)"
                filename="kruskal_dsu.rs"
                language="rust"
                code={KRUSKAL_RUST}
                steps={[
                  {
                    title: '1. Path-Halving DSU Find',
                    lines: [4, 5, 6, 7, 8, 9, 10],
                    explanation:
                      'Union-by-rank plus path halving (pointing each visited node to its grandparent) achieves O(α(V)) amortized find/unite, keeping connectivity checks practically constant-time.',
                    tag: 'DSU',
                  },
                  {
                    title: '2. Contiguous Edge Sort Bottleneck',
                    lines: [21, 22],
                    explanation:
                      'Sorting a flat slice of (weight, u, v) tuples takes O(E log E) = O(E log V) with sequential memory access—if edges are pre-sorted or radix-sortable, Kruskal drops to O(E α(V)).',
                    tag: 'Sort',
                  },
                  {
                    title: '3. Early Exit at V − 1 Edges',
                    lines: [25, 26, 27, 28, 29, 30],
                    explanation:
                      'Each accepted edge bridges two distinct components (Cut Property on u\'s component) and stops immediately once V − 1 tree edges are collected.',
                    tag: 'Cut Rule',
                  },
                ]}
              />
              <Callout kind="production" title="Prim's Heap Variants & Cache Trade-Offs">
                <strong>Binary-Heap Prim</strong> runs in <MathFormula tex="O(E \log V)" /> (using lazy deletion
                entries to avoid decrease-key pointer tracking). <strong>Fibonacci-Heap Prim</strong> (Fredman &amp;
                Tarjan 1987) hits <MathFormula tex="O(E + V \log V)" /> theoretically, while{' '}
                <strong>Array-Scan Prim</strong> runs in <MathFormula tex="O(V^2)" /> with zero heap overhead—beating
                Kruskal on dense <MathFormula tex="E = \Theta(V^2)" /> graphs.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Both Kruskal and Prim execute the Cut Property, just with opposite data layouts. Kruskal inspects
                every edge globally from cheapest to most expensive, uniting separate forests with the self-contained
                Disjoint-Set Union (DSU) above. Step through the Rust code: sorting the flat slice dominates the runtime
                at <MathFormula tex="O(E \log V)" />, while path halving keeps cycle checks virtually free, and the
                loop exits the moment <MathFormula tex="V - 1" /> edges are accepted.
              </p>
              <p>
                Prim instead grows a <em>single</em> connected tree outward from a starting vertex, always adding the
                lightest edge crossing the cut between visited and unvisited nodes. Its speed depends on how it picks
                that minimum: a binary heap matches Kruskal at <MathFormula tex="O(E \log V)" />, a Fibonacci heap
                improves theory to <MathFormula tex="O(E + V \log V)" /> at higher pointer cost, and a plain array scan
                hits <MathFormula tex="O(V^2)" />—making it the clear winner on dense graphs.
              </p>
              <p>
                On sparse graphs (<MathFormula tex="E = O(V)" />), Kruskal often wins in wall-clock speed because
                sorting a contiguous array plays smoothly with CPU caches. Next, we unlock parallelism with Borůvka.
              </p>
            </>
          ),
          terms: ['Kruskal Algorithm', 'Prim Algorithm'],
          references: [
            {
              label: 'On the Shortest Spanning Subtree of a Graph and the Traveling Salesman Problem',
              authors: 'Kruskal, J. B.',
              venue: 'Proceedings of the American Mathematical Society, 7(1), pp. 48–50',
              year: 1956,
            },
            {
              label: 'Shortest Connection Networks and Some Generalizations',
              authors: 'Prim, R. C.',
              venue: 'Bell System Technical Journal, 36(6), pp. 1389–1401',
              year: 1957,
            },
            {
              label: 'Fibonacci Heaps and Their Uses in Improved Network Optimization Algorithms',
              authors: 'Fredman, M. L. & Tarjan, R. E.',
              venue: 'Journal of the ACM, 34(3), pp. 596–615',
              year: 1987,
            },
          ],
        },
      ],
    },
    {
      id: 'mst-boruvka-sota-and-lab',
      number: '5.2.3',
      title: 'Borůvka Parallel Contractions, Linear Bounds & Interactive Lab',
      depth: 'sota',
      summary:
        'Scale MST computation via Borůvka parallel component contractions, understand expected linear-time Karger–Klein–Tarjan MST, verify traces in the Step-0 POE Lab, and pass the final diagnostic check.',
      prerequisites: ['Section 5.2.2 (Cut/Cycle Properties, Kruskal & Prim)'],
      terms: [
        "Borůvka's Algorithm",
        'Karger–Klein–Tarjan Linear MST',
        'Parallel Contraction Round',
      ],
      slides: [
        {
          id: 'boruvka-parallel-and-sota',
          title: "Borůvka's Algorithm, Parallel Contractions & Linear-Time MST Bounds",
          subtitle: 'Halving active components every parallel round and reaching expected O(E + V) linear time',
          tag: 'SOTA · Parallel & Linear MST',
          fragments: 0,
          takeaway:
            'Borůvka contracts every component along its lightest outgoing edge simultaneously in ≤ ⌈log₂ V⌉ parallel rounds, powering Parallel Random Access Machine (PRAM) / Graphics Processing Unit (GPU) MST and Karger–Klein–Tarjan O(E + V) linear MST.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="MST Complexity on Sparse (V=10⁵, E=4×10⁵) vs. Dense (V=4,000, E=8×10⁶) Graphs"
                defaultScale="log"
                footnote="Log₁₀ scale compares serial edge operations (Kruskal / Prim) against Borůvka parallel rounds and dense O(V²) Prim."
                items={[
                  {
                    label: 'Dense Graph: Kruskal O(E log V)',
                    sublabel: 'E=8×10⁶, log₂(4,000) ≈ 12',
                    value: 96000000,
                    displayValue: '9.6 × 10⁷ ops',
                    tone: 'danger',
                  },
                  {
                    label: 'Dense Graph: Array Prim O(V²)',
                    sublabel: 'No heap, 4,000² array scans',
                    value: 16000000,
                    displayValue: '1.6 × 10⁷ ops',
                    tone: 'ok',
                  },
                  {
                    label: 'Sparse Graph: Kruskal / Heap Prim',
                    sublabel: 'E=4×10⁵, log₂(10⁵) ≈ 17',
                    value: 6800000,
                    displayValue: '6.8 × 10⁶ ops',
                    tone: 'accent',
                  },
                  {
                    label: 'Karger–Klein–Tarjan Expected O(E + V)',
                    sublabel: '2 Borůvka rounds + random sample',
                    value: 800000,
                    displayValue: '~8.0 × 10⁵ ops',
                    tone: 'teal',
                  },
                  {
                    label: 'Borůvka Parallel Depth (PRAM / GPU)',
                    sublabel: 'V=10⁵ ⇒ ≤ ⌈log₂ V⌉ = 17 rounds',
                    value: 17,
                    displayValue: '17 parallel rounds',
                    tone: 'purple',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">1. One Borůvka Contraction Round</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Every active component <em>simultaneously</em> selects its lightest outgoing edge (each is safe by
                    the Cut Property). Merging along all chosen edges cuts the component count by at least{' '}
                    <MathFormula tex="2\times" />—so at most <MathFormula tex="\lceil \log_2 V \rceil" /> rounds ever
                    run, with zero global sorting or sequential heap bottleneck.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">2. Karger–Klein–Tarjan Linear MST</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Run 2 Borůvka rounds to shrink <MathFormula tex="V" /> by <MathFormula tex="4\times" />, keep each
                    remaining edge with probability <MathFormula tex="1/2" /> to find a sample forest{' '}
                    <MathFormula tex="F" />, discard any graph edge heavier than the max edge on its{' '}
                    <MathFormula tex="F" />-path (Cycle Property), and recurse in expected{' '}
                    <MathFormula tex="O(E + V)" /> time!
                  </p>
                </div>
              </div>
              <Callout kind="research" title="Tie-Breaking Prevents Cycles in Parallel Picks">
                When edge weights tie, break ties deterministically (for example, by unique edge ID). Without
                consistent tie-breaking, three unit-weight components in a triangle could form a directed cycle{' '}
                <MathFormula tex="A \to B \to C \to A" />; with unique ID tie-breaking, picks form only trees plus a
                single harmless 2-cycle per component!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Kruskal and Prim add one edge at a time, which is hard to split across thousands of Graphics Processing
                Unit (GPU) cores. <strong>Borůvka&apos;s algorithm</strong> (1926—predating both!) takes a completely
                parallel view: in one round, every component simultaneously looks across its own cut and picks its
                lightest outgoing edge. Because every component merges with at least one neighbor, the number of
                components falls by at least half every round, finishing in at most{' '}
                <MathFormula tex="\lceil \log_2 V \rceil" /> rounds—just 17 rounds for 100,000 vertices.
              </p>
              <p>
                The log-scale chart compares the resulting operation counts across sparse and dense graphs. On a dense
                graph with 8 million edges, plain array-scan Prim avoids sorting overhead and outperforms Kruskal by
                roughly 6×. On parallel hardware, Borůvka&apos;s tiny round depth dominates.
              </p>
              <p>
                Finally, Karger–Klein–Tarjan (1995) combines two Borůvka rounds, random half-sampling, and Cycle
                Property filtering to reach expected linear time <MathFormula tex="O(E + V)" />. Next, step through
                all four algorithms interactively in the lab.
              </p>
            </>
          ),
          terms: ["Borůvka's Algorithm", 'Karger–Klein–Tarjan Linear MST', 'Parallel Contraction Round'],
          references: [
            {
              label: 'O jistém problému minimálním (On a Certain Minimal Problem)',
              authors: 'Borůvka, O.',
              venue: 'Práce Moravské Přírodovědecké Společnosti, 3(3), pp. 37–58',
              year: 1926,
            },
            {
              label: 'A Randomized Linear-Time Algorithm to Find Minimum Spanning Trees',
              authors: 'Karger, D. R., Klein, P. N. & Tarjan, R. E.',
              venue: 'Journal of the ACM, 42(2), pp. 321–328',
              year: 1995,
            },
          ],
        },
        {
          id: 'greedy-matroid-interactive-lab',
          title: 'Interactive Lab: Greedy Exchange, Huffman, Matroids & MST',
          subtitle: 'Step-0 Predict–Observe–Explain (POE) across Interval Scheduling, Huffman Trees, Matroid Exchange, and Borůvka vs. Kruskal',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Every exact greedy algorithm relies on a structural invariant—Earliest Finish Time stays ahead, Huffman swaps lowest-frequency siblings, Matroids preserve exchange augmentation, and Borůvka contracts cuts in parallel.',
          visual: <GreedyMatroidLab />,
          notes: (
            <p>
              Work through all four presets using Predict–Observe–Explain: (1) Stay at Step 0, read the prompt, and
              lock in a prediction before clicking <strong>Next</strong>. (2) On Interval Scheduling, toggle between{' '}
              <strong>EFT (Optimal)</strong> and <strong>EST (Fails)</strong> to see how one long meeting traps the
              schedule. (3) On Huffman, trace bottom-up merges and verify the 224-bit cost. (4) On MST, compare{' '}
              <strong>Borůvka</strong> parallel rounds against <strong>Kruskal</strong> sorted edge ranks.
            </p>
          ),
        },
        {
          id: 'greedy-check-mst-boruvka',
          title: 'Diagnostic Check: Choosing Between Kruskal, Prim & Borůvka',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.3',
          fragments: 0,
          takeaway:
            'Array-scan Prim runs in O(V²) for dense graphs, Kruskal runs in O(E log V) with flat-array cache locality on sparse graphs, and Borůvka shrinks components by ≥ 2× per parallel round.',
          visual: (
            <CheckQuestion
              scenario="You have a dense graph with V = 5,000 vertices and E = 12,000,000 edges in an adjacency matrix, plus a second workload requiring parallel Graphics Processing Unit (GPU) contraction rounds on a sparse road network."
              prompt="Which Minimum Spanning Tree (MST) algorithms best fit the dense matrix graph and the parallel GPU workload respectively?"
              options={[
                {
                  id: 'a',
                  label: 'Kruskal Disjoint-Set Union (DSU) for dense; Fibonacci-Heap Prim for GPU',
                  detail: 'Sorting 12M tuples fits in cache while Fibonacci heaps parallelize.',
                },
                {
                  id: 'b',
                  label: 'Binary-Heap Prim for dense; Kruskal Disjoint-Set Union (DSU) for GPU',
                  detail: 'Binary heaps scan O(V²) edges once while DSU contracts in O(1) rounds.',
                },
                {
                  id: 'c',
                  label: 'Borůvka rounds for dense matrix; Array-Scan Prim for parallel GPU',
                  detail: 'Array-Scan Prim runs in parallel across vertices in O(log V) steps.',
                },
                {
                  id: 'd',
                  label: 'Array-Scan Prim O(V²) for dense matrix; Borůvka for parallel GPU',
                  detail: 'Dense Prim avoids O(E log V) sorting; Borůvka halves components per round.',
                },
              ]}
              correctId="d"
              explanation="On a dense E = Θ(V²) graph, Array-Scan Prim visits all neighbors of each added vertex once without a heap in O(V²) total time—strictly beating Kruskal's O(E log E) sort of 12M edges. On parallel GPUs, Borůvka's simultaneous per-component minimum-edge selection contracts components by >= 2x per round in <= ceil(log2 V) phases."
            />
          ),
          notes: (
            <p>
              Match each workload to its bottleneck: on a dense matrix where <MathFormula tex="E \approx V^2" />, ask
              which algorithm avoids paying an extra <MathFormula tex="\log V" /> factor per edge. On a GPU, ask which
              algorithm lets every component pick an edge independently in the same round.
            </p>
          ),
        },
      ],
    },
  ],
};
