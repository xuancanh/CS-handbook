import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { PosetLatticeHasseLab } from './labs/PosetLatticeHasseLab';

function TotalVsPartialOrderSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a Total Order chain on {1,2,3,4} versus a Partial Order on subsets of {a,b} with incomparable elements {a} and {b}"
    >
      {/* Left: Total Order */}
      <rect x="14" y="10" width="380" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Total (Linear) Order: (&#123;1, 2, 3, 4&#125;, ≤)
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        Comparability axiom: ∀x, y ∈ S, either x ≤ y or y ≤ x
      </text>

      {[
        { lbl: '1', x: 52 },
        { lbl: '2', x: 138 },
        { lbl: '3', x: 224 },
        { lbl: '4', x: 310 },
      ].map((n, idx) => (
        <g key={n.lbl}>
          <rect x={n.x} y="88" width="52" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x={n.x + 26} y="110" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
          {idx < 3 && (
            <text x={n.x + 69} y="110" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              ≤
            </text>
          )}
        </g>
      ))}

      <text x="204" y="168" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 single chain · 0 incomparable pairs
      </text>

      {/* Right: Partial Order */}
      <rect x="412" y="10" width="394" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="428" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Partially Ordered Set (Poset): (P(&#123;a, b&#125;), ⊆)
      </text>
      <text x="428" y="49" fontSize="9.8" fill="var(--text-muted)">
        Reflexive + Antisymmetric + Transitive; allows incomparable pairs!
      </text>

      {/* Edges */}
      <line x1="609" y1="148" x2="518" y2="120" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="609" y1="148" x2="700" y2="120" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="518" y1="90" x2="609" y2="70" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="700" y1="90" x2="609" y2="70" stroke="var(--ok)" strokeWidth="1.8" />

      <rect x="564" y="48" width="90" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="609" y="66" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &#123;a, b&#125;
      </text>

      <rect x="473" y="92" width="90" height="28" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="518" y="110" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &#123;a&#125;
      </text>

      <rect x="655" y="92" width="90" height="28" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="700" y="110" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &#123;b&#125;
      </text>

      <text x="609" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ∥
      </text>

      <rect x="564" y="144" width="90" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="609" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ∅
      </text>

      <text x="609" y="189" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        &#123;a&#125; ⊈ &#123;b&#125; and &#123;b&#125; ⊈ &#123;a&#125; ⇒ incomparable (&#123;a&#125; ∥ &#123;b&#125;)
      </text>
    </svg>
  );
}

function HasseReductionStepsSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three-step construction of a Hasse diagram on {1, 2, 4}: start with full digraph, remove self-loops and transitive shortcuts, and orient covering edges upward"
    >
      <defs>
        <marker id="has-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Step 1 */}
      <rect x="14" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
        1. Full Relation Digraph
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        Includes self-loops + 1→4 shortcut
      </text>

      {/* Self loops */}
      <circle cx="105" cy="70" r="10" fill="none" stroke="var(--danger)" strokeWidth="1.3" strokeDasharray="3 2" />
      <circle cx="105" cy="116" r="10" fill="none" stroke="var(--danger)" strokeWidth="1.3" strokeDasharray="3 2" />
      <circle cx="105" cy="162" r="10" fill="none" stroke="var(--danger)" strokeWidth="1.3" strokeDasharray="3 2" />

      <line x1="130" y1="150" x2="130" y2="132" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#has-arr)" />
      <line x1="130" y1="104" x2="130" y2="86" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#has-arr)" />
      <path d="M 152 162 Q 214 116 152 70" fill="none" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#has-arr)" />
      <text x="196" y="119" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1→4
      </text>

      {[
        { lbl: '4', y: 70 },
        { lbl: '2', y: 116 },
        { lbl: '1', y: 162 },
      ].map((n) => (
        <g key={`s1-${n.lbl}`}>
          <circle cx="130" cy={n.y} r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="130" y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      {/* Step 2 */}
      <rect x="284" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="300" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Prune Loops &amp; Shortcuts
      </text>
      <text x="300" y="48" fontSize="9.2" fill="var(--text-muted)">
        Keep ONLY covering edges x ⋖ y
      </text>

      <line x1="410" y1="148" x2="410" y2="132" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#has-arr)" />
      <line x1="410" y1="102" x2="410" y2="86" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#has-arr)" />

      {[
        { lbl: '4', y: 70 },
        { lbl: '2', y: 116 },
        { lbl: '1', y: 162 },
      ].map((n) => (
        <g key={`s2-${n.lbl}`}>
          <circle cx="410" cy={n.y} r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="410" y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      {/* Step 3 */}
      <rect x="554" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="570" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Final Hasse Diagram
      </text>
      <text x="570" y="48" fontSize="9.2" fill="var(--text-muted)">
        Orient y strictly above x (no arrows)
      </text>

      <line x1="680" y1="148" x2="680" y2="130" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="680" y1="102" x2="680" y2="84" stroke="var(--ok)" strokeWidth="2.2" />

      {[
        { lbl: '4', y: 70 },
        { lbl: '2', y: 116 },
        { lbl: '1', y: 162 },
      ].map((n) => (
        <g key={`s3-${n.lbl}`}>
          <circle cx="680" cy={n.y} r="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
          <text x="680" y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      <text x="680" y="188" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Transitive Reduction of finite Poset
      </text>
    </svg>
  );
}

function ExtremaDistinctionSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Poset with two minimal elements 2 and 3 and no least element versus bounded poset with unique least element 1 and greatest element 6"
    >
      {/* Left: Multiple Minimal, No Least */}
      <rect x="14" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.6" fontWeight="700" fill="var(--warn)">
        A. Minimal Elements ≠ Least Element (&#123;2, 3, 6&#125;, |)
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Both 2 and 3 have nothing strictly below them, yet neither divides the other!
      </text>

      <line x1="140" y1="126" x2="207" y2="88" stroke="var(--warn)" strokeWidth="2" />
      <line x1="274" y1="126" x2="207" y2="88" stroke="var(--warn)" strokeWidth="2" />

      <rect x="165" y="64" width="84" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="207" y="82" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        6 (Greatest ⊤)
      </text>

      <rect x="92" y="124" width="96" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="140" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        2 (Minimal)
      </text>

      <rect x="226" y="124" width="96" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="274" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        3 (Minimal)
      </text>

      <text x="207" y="175" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        2 minimal elements &#123;2, 3&#125; ⇒ NO Least Element (⊥)
      </text>

      {/* Right: Bounded Poset */}
      <rect x="420" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. Bounded Poset: Unique Least (⊥) &amp; Greatest (⊤)
      </text>
      <text x="436" y="49" fontSize="9.6" fill="var(--text-muted)">
        Adding 1 creates a universal floor: ∀x, 1 | x and x | 6
      </text>

      <line x1="550" y1="108" x2="613" y2="80" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="676" y1="108" x2="613" y2="80" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="613" y1="142" x2="550" y2="118" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="613" y1="142" x2="676" y2="118" stroke="var(--ok)" strokeWidth="1.8" />

      <rect x="571" y="60" width="84" height="24" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="613" y="76" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        6 (⊤)
      </text>

      <rect x="520" y="102" width="60" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="550" y="117" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2
      </text>

      <rect x="646" y="102" width="60" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="676" y="117" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        3
      </text>

      <rect x="571" y="138" width="84" height="24" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="613" y="154" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1 (⊥)
      </text>

      <text x="613" y="177" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Least (⊥) &amp; Greatest (⊤) are ALWAYS unique if they exist
      </text>
    </svg>
  );
}

function LinearExtensionsSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="A Directed Acyclic Graph (DAG) of build tasks {A, B, C, D} yielding multiple distinct topological sort linear extensions"
    >
      <defs>
        <marker id="lin-ext-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Build DAG */}
      <rect x="14" y="10" width="320" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Dependency Directed Acyclic Graph (DAG)
      </text>
      <text x="30" y="49" fontSize="9.4" fill="var(--text-muted)">
        A → B, A → C, B → D, C → D (B ∥ C)
      </text>

      <line x1="92" y1="112" x2="150" y2="86" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lin-ext-arr)" />
      <line x1="92" y1="118" x2="150" y2="144" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lin-ext-arr)" />
      <line x1="204" y1="86" x2="256" y2="112" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lin-ext-arr)" />
      <line x1="204" y1="144" x2="256" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lin-ext-arr)" />

      {[
        { lbl: 'A', x: 40, y: 99 },
        { lbl: 'B', x: 154, y: 68 },
        { lbl: 'C', x: 154, y: 130 },
        { lbl: 'D', x: 260, y: 99 },
      ].map((n) => (
        <g key={n.lbl}>
          <rect x={n.x} y={n.y} width="50" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x={n.x + 25} y={n.y + 19} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      {/* Right: Multiple Linear Extensions */}
      <rect x="352" y="10" width="454" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="368" y="33" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Valid Topological Linear Extensions (Total Orders Extending ≤)
      </text>
      <text x="368" y="49" fontSize="9.4" fill="var(--text-muted)">
        Every edge u → v obeys pos(u) &lt; pos(v); incomparable nodes B, C may appear in either order
      </text>

      <rect x="372" y="68" width="414" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="388" y="95" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Extension 1: [ A → B → C → D ]
      </text>
      <text x="770" y="95" textAnchor="end" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Valid ✓
      </text>

      <rect x="372" y="124" width="414" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="388" y="151" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Extension 2: [ A → C → B → D ]
      </text>
      <text x="770" y="151" textAnchor="end" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Valid ✓ (Not unique!)
      </text>
    </svg>
  );
}

function LatticeVsNonLatticeSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Boolean Lattice Hasse diagram for subsets of {a,b,c} contrasted against the Bowtie non-lattice poset where {2,3} lack a Least Upper Bound"
    >
      {/* Left: Boolean Lattice Cube */}
      <rect x="14" y="10" width="424" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        A. Boolean Lattice (P(&#123;a, b, c&#125;), ⊆): Join = ∪, Meet = ∩
      </text>

      {/* Level lines */}
      {/* Bottom to L1 */}
      <line x1="226" y1="170" x2="112" y2="140" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="226" y1="170" x2="226" y2="140" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="226" y1="170" x2="340" y2="140" stroke="var(--ok)" strokeWidth="1.5" />
      {/* L1 to L2 */}
      <line x1="112" y1="120" x2="112" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="112" y1="120" x2="226" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="226" y1="120" x2="112" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="226" y1="120" x2="340" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="340" y1="120" x2="226" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="340" y1="120" x2="340" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      {/* L2 to Top */}
      <line x1="112" y1="76" x2="226" y2="54" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="226" y1="76" x2="226" y2="54" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="340" y1="76" x2="226" y2="54" stroke="var(--ok)" strokeWidth="1.5" />

      {[
        { lbl: '{a,b,c}', x: 226, y: 48 },
        { lbl: '{a,b}', x: 112, y: 86 },
        { lbl: '{a,c}', x: 226, y: 86 },
        { lbl: '{b,c}', x: 340, y: 86 },
        { lbl: '{a}', x: 112, y: 130 },
        { lbl: '{b}', x: 226, y: 130 },
        { lbl: '{c}', x: 340, y: 130 },
        { lbl: '∅', x: 226, y: 174 },
      ].map((n) => (
        <g key={n.lbl}>
          <rect x={n.x - 34} y={n.y - 11} width="68" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      {/* Right: Bowtie Non-Lattice */}
      <rect x="454" y="10" width="352" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="470" y="33" fontSize="11.6" fontWeight="700" fill="var(--danger)">
        B. Bowtie Poset (NOT a Lattice)
      </text>
      <text x="470" y="49" fontSize="9.4" fill="var(--text-muted)">
        Two minimal upper bounds c, d for &#123;a, b&#125; → no unique a ⊔ b
      </text>

      <line x1="556" y1="142" x2="556" y2="86" stroke="var(--danger)" strokeWidth="1.8" />
      <line x1="556" y1="142" x2="704" y2="86" stroke="var(--danger)" strokeWidth="1.8" />
      <line x1="704" y1="142" x2="556" y2="86" stroke="var(--danger)" strokeWidth="1.8" />
      <line x1="704" y1="142" x2="704" y2="86" stroke="var(--danger)" strokeWidth="1.8" />

      {[
        { lbl: 'c', x: 556, y: 78, tone: 'danger' },
        { lbl: 'd', x: 704, y: 78, tone: 'danger' },
        { lbl: 'a', x: 556, y: 150, tone: 'accent' },
        { lbl: 'b', x: 704, y: 150, tone: 'accent' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle
            cx={n.x}
            cy={n.y}
            r="16"
            fill={n.tone === 'danger' ? 'var(--danger-soft)' : 'var(--accent-soft)'}
            stroke={n.tone === 'danger' ? 'var(--danger)' : 'var(--accent)'}
            strokeWidth="1.7"
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      <text x="630" y="186" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        c ∥ d ⇒ a ⊔ b undefined (and c ⊓ d undefined)!
      </text>
    </svg>
  );
}

function DataflowCfgLatticeSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Compiler Control-Flow Graph (CFG) diamond merge joining branch facts x=5 and x=7 via the Constant Propagation lattice join to Overdefined top"
    >
      <defs>
        <marker id="df-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: CFG Merge */}
      <rect x="14" y="10" width="424" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Control-Flow Graph (CFG) Join Point
      </text>

      <line x1="226" y1="68" x2="128" y2="96" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#df-arr)" />
      <line x1="226" y1="68" x2="324" y2="96" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#df-arr)" />
      <line x1="128" y1="126" x2="226" y2="152" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#df-arr)" />
      <line x1="324" y1="126" x2="226" y2="152" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#df-arr)" />

      <rect x="156" y="44" width="140" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="226" y="60" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        if (cond) ...
      </text>

      <rect x="64" y="96" width="128" height="28" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="128" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        B1: x := 5
      </text>

      <rect x="260" y="96" width="128" height="28" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="324" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        B2: x := 7
      </text>

      <rect x="92" y="150" width="268" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="226" y="168" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Join: 5 ⊔ 7 = ⊤ (Not Constant)
      </text>

      {/* Right: Flat Constant Propagation Lattice */}
      <rect x="454" y="10" width="352" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="470" y="33" fontSize="11.4" fontWeight="700" fill="var(--purple)">
        B. Constant Propagation Lattice (Height h = 2)
      </text>

      <line x1="630" y1="68" x2="532" y2="96" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="630" y1="68" x2="630" y2="96" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="630" y1="68" x2="728" y2="96" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="532" y1="120" x2="630" y2="148" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="630" y1="120" x2="630" y2="148" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="728" y1="120" x2="630" y2="148" stroke="var(--purple)" strokeWidth="1.5" />

      <rect x="546" y="44" width="168" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="630" y="60" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ⊤ (Overdefined / Non-Const)
      </text>

      {[
        { lbl: '5', x: 506 },
        { lbl: '6', x: 604 },
        { lbl: '7', x: 702 },
      ].map((c) => (
        <g key={c.lbl}>
          <rect x={c.x} y="96" width="52" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
          <text x={c.x + 26} y="112" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {c.lbl}
          </text>
        </g>
      ))}

      <rect x="546" y="148" width="168" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="630" y="164" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ⊥ (Unvisited / Undef)
      </text>
    </svg>
  );
}

const KAHN_TOPOSORT_PYTHON = `from collections import deque

def kahn_toposort(nodes: list[str], edges: list[tuple[str, str]]) -> list[str]:
    """Compute a linear extension of a DAG in O(V + E), or raise on cycle."""
    adj = {u: [] for u in nodes}
    in_deg = {u: 0 for u in nodes}
    for u, v in edges:
        adj[u].append(v)
        in_deg[v] += 1

    queue = deque([u for u in nodes if in_deg[u] == 0])  # Minimal elements
    order: list[str] = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in adj[u]:
            in_deg[v] -= 1
            if in_deg[v] == 0:
                queue.append(v)

    if len(order) != len(nodes):
        raise ValueError("Cycle detected: relation violates antisymmetry!")
    return order`;

export const posetsTopoSortLatticesTopic: Topic = {
  id: 'posets-toposort-lattices',
  number: '3.2',
  title: 'Partial Orders (Posets), Topological Sort & Lattices',
  summary:
    'Partially Ordered Sets (Posets) and transitive-reduction Hasse diagrams, linear extensions via Kahn’s and Depth-First Search topological sorting, algebraic Lattices (Join ⊔ and Meet ⊓), Knaster–Tarski fixed points for compiler dataflow, and state-based Conflict-Free Replicated Data Types (CRDTs).',
  status: 'ready',
  sections: [
    {
      id: 'posets-hasse-extrema',
      number: '3.2.1',
      title: 'Partial Orders (Posets), Hasse Diagrams & Extrema',
      depth: 'concept',
      summary:
        'Contrast Total Orders with Partially Ordered Sets (Posets), construct Hasse diagrams via transitive reduction, and separate Minimal/Maximal elements from Least/Greatest elements.',
      prerequisites: ['Section 3.1.2 (Reflexive, Antisymmetric & Transitive Relations)'],
      terms: [
        'Partially Ordered Set (Poset)',
        'Incomparable Elements (a ∥ b)',
        'Hasse Diagram (Covering Relation ⋖)',
        'Minimal / Maximal vs. Least (⊥) / Greatest (⊤)',
      ],
      slides: [
        {
          id: 'posets-definition-examples',
          title: 'Partial Orders (Posets): Modeling Dependencies & Hierarchies',
          subtitle: 'Reflexive, Antisymmetric, and Transitive relations where not every pair must be comparable',
          tag: 'Concept · Partial Orders',
          fragments: 3,
          takeaway:
            'A Partially Ordered Set (Poset) (S, ≤) is reflexive, antisymmetric, and transitive; unlike a Total Order, a Poset permits incomparable pairs (a ∥ b) such as {a} and {b} under subset inclusion ⊆.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TotalVsPartialOrderSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Three Poset Axioms</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      (1) <strong>Reflexive</strong> (<MathFormula tex="a \le a" />), (2) <strong>Antisymmetric</strong>{' '}
                      (<MathFormula tex="a \le b \land b \le a \Rightarrow a = b" />—no cycles!), and (3){' '}
                      <strong>Transitive</strong> (<MathFormula tex="a \le b \land b \le c \Rightarrow a \le c" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Strict (&lt;) vs. Non-Strict (≤)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Dropping the diagonal <MathFormula tex="(a, a)" /> turns <MathFormula tex="\le" /> into a{' '}
                      <strong>strict partial order</strong> (<MathFormula tex="&lt;" />): irreflexive, asymmetric, and
                      transitive (e.g., <MathFormula tex="\subsetneq" /> or happens-before <MathFormula tex="\to" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Chains vs. Antichains
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>chain</strong> is a totally ordered subset (sequential bottleneck / critical path); an{' '}
                      <strong>antichain</strong> is a pairwise incomparable subset (tasks eligible to run in parallel!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the immediate systems payoff: in parallel task scheduling, the longest chain bounds parallel
                execution time (span), while the maximum antichain width bounds peak concurrency!
              </p>
            </>
          ),
          terms: ['Partially Ordered Set (Poset)', 'Incomparable Elements (a ∥ b)'],
          references: [
            {
              label: 'Lattice Theory (3rd ed.)',
              authors: 'Birkhoff, G.',
              venue: 'American Mathematical Society Colloquium Publications, Vol. 25',
              year: 1967,
            },
            {
              label: 'Introduction to Lattices and Order (2nd ed.)',
              authors: 'Davey, B. A. & Priestley, H. A.',
              venue: 'Cambridge University Press',
              year: 2002,
            },
          ],
        },
        {
          id: 'hasse-diagrams-transitive-reduction',
          title: 'Hasse Diagrams: Transitive Reduction of Finite Posets',
          subtitle: 'Stripping self-loops and implied shortcuts to expose the irreducible covering relation (⋖)',
          tag: 'Concept · Hasse Diagrams',
          fragments: 2,
          takeaway:
            'A Hasse diagram draws ONLY the covering relation x ⋖ y (x < y with no intermediate z satisfying x < z < y) oriented strictly upward, removing self-loops and transitive shortcuts without losing any order information.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <HasseReductionStepsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Covering Relation Definition</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="y" /> <strong>covers</strong> <MathFormula tex="x" /> (<MathFormula tex="x \lessdot y" />)
                      iff <MathFormula tex="x &lt; y" /> and{' '}
                      <MathFormula tex="\neg \exists z \in S \text{ such that } x &lt; z &lt; y" />. In{' '}
                      <MathFormula tex="(\{1, 2, 4\}, \mid)" />, <MathFormula tex="1 \lessdot 2" /> and{' '}
                      <MathFormula tex="2 \lessdot 4" />, so <MathFormula tex="1 \to 4" /> is pruned!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Reconstructing ≤ from Hasse
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Because finite posets have no cycles (antisymmetry), taking the reflexive–transitive closure of
                      upward paths recovers the exact original relation <MathFormula tex="\le" /> uniquely!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Hasse diagrams are the <em>unique minimal transitive reduction</em> of any finite DAG/Poset—an essential
                visualization tool in version-control commit graphs and package dependency analyzers.
              </p>
            </>
          ),
          terms: ['Hasse Diagram (Covering Relation ⋖)'],
        },
        {
          id: 'extrema-chains-dilworth',
          title: 'Extrema in Posets: Minimal vs. Least & Maximal vs. Greatest',
          subtitle: 'Why a Poset can have many minimal elements yet zero least element (⊥), and Dilworth’s Chain Theorem',
          tag: 'Concept · Extrema & Bounds',
          fragments: 2,
          takeaway:
            'A minimal element simply has nothing strictly below it, whereas a least element (⊥) sits below EVERY element in the poset; least/greatest elements are unique if they exist, while minimal/maximal elements need not be.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ExtremaDistinctionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Quantifier Contrast (Ch. 1 Payoff!)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Minimal <MathFormula tex="m" />:</strong>{' '}
                        <MathFormula tex="\forall x, x \le m \Rightarrow x = m" /> (no one below me).
                      </li>
                      <li>
                        <strong>Least <MathFormula tex="\bot" />:</strong>{' '}
                        <MathFormula tex="\forall x, \bot \le x" /> (below everyone!).
                      </li>
                      <li>
                        <strong>Least <MathFormula tex="\Rightarrow" /> Unique Minimal:</strong> If{' '}
                        <MathFormula tex="\bot_1, \bot_2" /> are both least, <MathFormula tex="\bot_1 \le \bot_2" /> and{' '}
                        <MathFormula tex="\bot_2 \le \bot_1 \Rightarrow \bot_1 = \bot_2" /> by antisymmetry.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Upper/Lower Bounds &amp; Dilworth’s Theorem
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For a subset <MathFormula tex="A \subseteq S" />, the <strong>Least Upper Bound (LUB)</strong>{' '}
                      <MathFormula tex="\sup A" /> is the <em>least</em> element among all upper bounds of{' '}
                      <MathFormula tex="A" />; the <strong>Greatest Lower Bound (GLB)</strong>{' '}
                      <MathFormula tex="\inf A" /> is the <em>greatest</em> lower bound. By{' '}
                      <strong>Dilworth’s Theorem (1950)</strong>, the max antichain size equals the min number of
                      chains partitioning <MathFormula tex="S" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <code>Least</code> vs. <code>Minimal</code> mirrors quantifier alternation from Chapter 1:{' '}
                <code>Least</code> requires a single element <MathFormula tex="\bot" /> comparable with all{' '}
                <MathFormula tex="x" />, whereas <code>Minimal</code> only forbids elements strictly below{' '}
                <MathFormula tex="m" />.
              </p>
            </>
          ),
          terms: ['Minimal / Maximal vs. Least (⊥) / Greatest (⊤)'],
          references: [
            {
              label: 'A Decomposition Theorem for Partially Ordered Sets',
              authors: 'Dilworth, R. P.',
              venue: 'Annals of Mathematics, 51(1), pp. 161–166',
              year: 1950,
            },
          ],
        },
        {
          id: 'check-posets-hasse',
          title: 'Diagnostic Check: Minimal vs. Least & Hasse Covering Edges',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          takeaway:
            'In any finite Poset, maximal/minimal elements can be multiple and incomparable, whereas Greatest (⊤) and Least (⊥) elements are unique and comparable to every element.',
          visual: (
            <CheckQuestion
              scenario="Consider the Poset (S, |) where S = {2, 3, 4, 6, 12} ordered by divisibility (a ≤ b iff a | b)."
              prompt="Which statement accurately describes the minimal/least elements and the Hasse covering edges of (S, |)?"
              options={[
                {
                  id: 'a',
                  label: '2 and 3 are both minimal elements (so there is NO least element ⊥), 12 is the greatest element (⊤), and 2 → 12 is omitted from the Hasse diagram because 2 | 4 | 12 and 2 | 6 | 12',
                  detail: 'Covering edges retain only 2⋖4, 2⋖6, 3⋖6, 4⋖12, and 6⋖12.',
                },
                {
                  id: 'b',
                  label: '2 is the unique least element because 2 < 3 in standard integer ordering',
                  detail: 'Integer magnitude order supersedes divisibility.',
                },
                {
                  id: 'c',
                  label: 'The Hasse diagram includes 2 → 12 as an edge because 2 divides 12 directly',
                  detail: 'All divisibility pairs become edges in a Hasse diagram.',
                },
                {
                  id: 'd',
                  label: '(S, |) fails antisymmetry because 4 and 6 both divide 12',
                  detail: 'Sharing an upper bound violates antisymmetry.',
                },
              ]}
              correctId="a"
              explanation="Because 1 is not in S, neither 2 nor 3 has a proper divisor in S, making both minimal—and since 2 ∤ 3 and 3 ∤ 2, S has NO least element. Meanwhile every element divides 12 (unique greatest ⊤), and 2 → 12 is a transitive shortcut through 4 (and 6), so it is omitted from the Hasse diagram."
            />
          ),
          notes: (
            <>
              <p>
                Always verify whether the order relation is divisibility <MathFormula tex="\mid" /> or standard{' '}
                <MathFormula tex="\le" />! Confusing numerical magnitude with poset order is the classic exam trap.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'topological-sort-linear-extensions',
      number: '3.2.2',
      title: 'Topological Sort & Linear Extensions of Posets',
      depth: 'mechanism',
      summary:
        'Extend Partial Orders to Total Orders via Szpilrajn’s Theorem, implement Kahn’s O(V + E) in-degree algorithm and Depth-First Search (DFS) post-order reversal, and detect antisymmetry-breaking cycles.',
      prerequisites: ['Section 3.2.1 (Posets, Minimal Elements & Hasse Diagrams)'],
      terms: [
        'Linear Extension',
        'Szpilrajn’s Extension Theorem',
        'Kahn’s Algorithm (In-Degree Queue)',
        'Depth-First Search (DFS) Post-Order Reversal',
      ],
      slides: [
        {
          id: 'linear-extensions-toposort',
          title: 'Linear Extensions & Szpilrajn’s Theorem: From Poset to Total Order',
          subtitle: 'Every finite Poset / Directed Acyclic Graph (DAG) admits at least one valid Topological Sort',
          tag: 'Mechanism · Linear Extensions',
          fragments: 2,
          takeaway:
            'A topological sort of a finite Poset (S, ≤) is a Total Order (linear extension) preserving every x ≤ y constraint; by Szpilrajn’s Theorem one always exists, and it is unique iff the Poset has no incomparable pairs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LinearExtensionsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Constructive Proof by Induction</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Every non-empty finite Poset has at least one <strong>minimal element</strong>{' '}
                      <MathFormula tex="m" /> (proved via Well-Ordering / finite no-cycle walk). Output{' '}
                      <MathFormula tex="m" /> first, delete it from <MathFormula tex="S" />, and invoke Strong Induction
                      on <MathFormula tex="S \setminus \{m\}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Uniqueness Criterion (Hamiltonian Path)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A topological sort is <strong>unique</strong> iff the Poset is already a Total Order (i.e., the
                      Hasse diagram is a single chain <MathFormula tex="v_1 \lessdot v_2 \lessdot \dots \lessdot v_n" />
                      ). Any pair <MathFormula tex="x \parallel y" /> creates at least 2 valid linearizations!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Kahn’s algorithm, choosing a priority queue (min-heap) instead of a First-In, First-Out (FIFO) queue
                deterministically produces the <em>lexicographically smallest</em> linear extension!
              </p>
            </>
          ),
          terms: ['Linear Extension', 'Szpilrajn’s Extension Theorem'],
          references: [
            {
              label: 'Sur l’extension de l’ordre partiel',
              authors: 'Szpilrajn, E.',
              venue: 'Fundamenta Mathematicae, 16, pp. 386–389',
              year: 1930,
            },
            {
              label: 'Topological Sorting of Large Networks',
              authors: 'Kahn, A. B.',
              venue: 'Communications of the ACM, 5(11), pp. 558–562',
              year: 1962,
            },
          ],
        },
        {
          id: 'kahn-vs-dfs-toposort',
          title: 'Kahn’s Algorithm vs. Depth-First Search (DFS) Post-Order Reversal',
          subtitle: 'Two O(V + E) topological sorters: greedy minimal-element peeling vs. reversed finishing times',
          tag: 'Mechanism · Algorithms',
          takeaway:
            'Kahn’s algorithm iteratively emits nodes with in-degree 0 (minimal elements) and detects cycles via leftover nodes; Depth-First Search (DFS) emits reversed post-order finishing times and detects cycles via back-edges to gray active nodes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Kahn’s O(V + E) Topological Sort with Antisymmetry Cycle Check"
                filename="kahn_toposort.py"
                language="python"
                code={KAHN_TOPOSORT_PYTHON}
                steps={[
                  {
                    title: 'Build Adjacency List & In-Degrees',
                    lines: [5, 6, 7, 8, 9],
                    tag: 'O(V + E)',
                    explanation:
                      'Count incoming dependency edges in_deg[v] for each node. A node with in_deg[u] == 0 has zero unmet prerequisites—it is minimal in the remaining Poset.',
                  },
                  {
                    title: 'Peel Minimal Elements & Decrement Successors',
                    lines: [11, 12, 13, 14, 15, 16, 17, 18, 19],
                    tag: 'Greedy Step',
                    explanation:
                      'Pop a zero-in-degree node u, append to order, and delete u by decrementing in_deg[v] for each outgoing edge u → v. Newly unblocked nodes (in_deg[v] == 0) enter the queue.',
                  },
                  {
                    title: 'Cycle Witness via Unsorted Remainder',
                    lines: [21, 22, 23],
                    tag: 'Antisymmetry Check',
                    explanation:
                      'If a directed cycle exists, every vertex in or downstream of the cycle keeps in_deg ≥ 1 forever, so len(order) < len(nodes) proves the graph is NOT a DAG/Poset!',
                  },
                ]}
              />
              <Callout kind="invariant" title="Depth-First Search (DFS) Three-Color Alternative">
                <p style={{ margin: 0, fontSize: '0.81rem' }}>
                  In <strong>Depth-First Search (DFS)</strong> topological sort, a vertex finishes (turns{' '}
                  <code>BLACK</code>) only after all reachable descendants finish, so reversing post-order places every{' '}
                  <code>u</code> before <code>v</code>; hitting a <code>GRAY</code> (in-stack) vertex flags a cycle
                  immediately in <MathFormula tex="O(V + E)" />.
                </p>
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Use Kahn’s algorithm when you want parallel wave scheduling (all nodes simultaneously at{' '}
                <code>in_deg == 0</code> form a parallel batch!) or lexicographic tie-breaking; use DFS when you already
                need Strongly Connected Components (`SCCs`) via Tarjan/Kosaraju.
              </p>
            </>
          ),
          terms: [
            'Kahn’s Algorithm (In-Degree Queue)',
            'Depth-First Search (DFS) Post-Order Reversal',
          ],
        },
        {
          id: 'toposort-cycle-trace',
          title: 'Execution Trace: Kahn’s Algorithm on a Build Graph',
          subtitle: 'Stepping through minimal-element peeling on edges: libc → runtime, libc → net, runtime → app, net → app',
          tag: 'Mechanism · State Trace',
          takeaway:
            'Each dequeue step in Kahn’s algorithm deletes one minimal element from the remaining Poset and unlocks newly minimal successors until either all V nodes are emitted or a cycle stalls the queue.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Kahn’s Algorithm Execution on Build DAG {libc, runtime, net, app}"
                columns={['State Field', 'Current Value', 'Change']}
                steps={[
                  {
                    label: 'Init',
                    summary: 'Compute initial in-degrees; only libc has in_deg = 0 (unique minimal element).',
                    state: {
                      'in_deg': 'libc:0, runtime:1, net:1, app:2',
                      'ready_queue': '[libc]',
                      'linear_order': '[]',
                    },
                  },
                  {
                    label: 'Emit libc',
                    summary: 'Pop libc; decrement runtime and net to in_deg = 0, unlocking both in parallel.',
                    state: {
                      'in_deg': 'libc:done, runtime:0, net:0, app:2',
                      'ready_queue': '[runtime, net]',
                      'linear_order': '[libc]',
                    },
                  },
                  {
                    label: 'Emit runtime',
                    summary: 'Pop runtime; decrement app (in_deg 2 → 1). app still waits on net.',
                    state: {
                      'in_deg': 'libc:done, runtime:done, net:0, app:1',
                      'ready_queue': '[net]',
                      'linear_order': '[libc, runtime]',
                    },
                  },
                  {
                    label: 'Emit net',
                    summary: 'Pop net; decrement app (in_deg 1 → 0), pushing app into ready_queue.',
                    state: {
                      'in_deg': 'libc:done, runtime:done, net:done, app:0',
                      'ready_queue': '[app]',
                      'linear_order': '[libc, runtime, net]',
                    },
                  },
                  {
                    label: 'Emit app (Done)',
                    summary: 'All 4 nodes emitted (len == 4): valid linear extension [libc, runtime, net, app].',
                    status: 'ok',
                    state: {
                      'in_deg': 'libc:done, runtime:done, net:done, app:done',
                      'ready_queue': '[]',
                      'linear_order': '[libc, runtime, net, app]',
                    },
                  },
                ]}
              />
              <Callout kind="production" title="Build Systems & Package Managers">
                <p style={{ margin: 0, fontSize: '0.81rem' }}>
                  <strong>Cargo</strong>, <strong>Bazel</strong>, <strong>Make</strong>, and <code>npm</code> build
                  and verify package DAGs with topological sorting; cyclic imports trigger an immediate error because
                  cycles violate antisymmetry!
                </p>
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice step 2 (`ready_queue = [runtime, net]`): because <code>runtime</code> and <code>net</code> form
                an antichain, Bazel or Cargo can compile both crates simultaneously on separate CPU cores!
              </p>
            </>
          ),
        },
        {
          id: 'check-toposort-linearization',
          title: 'Diagnostic Check: Topological Sort Uniqueness & Cycle Detection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          takeaway:
            'Kahn’s algorithm stalls with len(order) < |V| iff the directed graph contains a cycle; a DAG has a unique topological sort iff it forms a single total-order chain.',
          visual: (
            <CheckQuestion
              scenario="A build tool runs Kahn’s topological sort on a 6-crate workspace. After emitting 2 leaf crates [core, utils], the ready queue becomes empty even though 4 crates remain unbuilt with positive in-degrees."
              prompt="What mathematical property of the remaining 4-crate dependency subgraph does this empty queue prove?"
              options={[
                {
                  id: 'a',
                  label: 'The 4 remaining crates have a unique topological ordering that requires Depth-First Search (DFS) instead',
                  detail: 'Kahn’s algorithm misses certain valid DAG orderings.',
                },
                {
                  id: 'b',
                  label: 'The workspace contains a valid Poset with two distinct minimal elements',
                  detail: 'Multiple minimal elements block Kahn’s queue.',
                },
                {
                  id: 'c',
                  label: 'The remaining subgraph has NO minimal element—therefore it contains at least one directed cycle violating Poset antisymmetry',
                  detail: 'In any finite acyclic graph, a non-empty subgraph always has a node of in-degree 0; having every remaining node at in-degree ≥ 1 forces a cycle.',
                },
                {
                  id: 'd',
                  label: 'The workspace forms a complete Boolean Lattice whose top element ⊤ has in-degree 0',
                  detail: 'Lattices cause Kahn’s queue to stall before ⊤.',
                },
              ]}
              correctId="c"
              explanation="Suppose the remaining non-empty subgraph had no cycle. Walking backward along incoming edges could never repeat a vertex and would terminate at a node with in-degree 0—contradicting an empty ready queue! Thus an early stall in Kahn’s algorithm is an exact witness of a directed cycle (violating antisymmetry)."
            />
          ),
          notes: (
            <>
              <p>
                In fact, extracting the exact cycle takes only a few lines: follow any remaining node’s incoming
                dependency pointers inside the unvisited set until a vertex repeats!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lattices-semilattices-dataflow',
      number: '3.2.3',
      title: 'Lattices (⊔, ⊓), Semilattices & Dataflow Fixed Points',
      depth: 'internals',
      summary:
        'Define Join (⊔) and Meet (⊓) algebraically, distinguish Full Lattices and Join-Semilattices from non-lattice Posets, and prove termination of compiler dataflow analysis via finite-height Knaster–Tarski fixed points.',
      prerequisites: ['Section 3.2.1 (LUB & GLB in Posets)'],
      terms: [
        'Lattice (Join ⊔ & Meet ⊓)',
        'Join-Semilattice',
        'Associative / Commutative / Idempotent / Absorption Laws',
        'Knaster–Tarski & Kleene Fixed-Point Theorem',
      ],
      slides: [
        {
          id: 'lattices-join-meet-axioms',
          title: 'Lattices & Semilattices: Algebra of Join (⊔) and Meet (⊓)',
          subtitle: 'Posets where every pair {x, y} has a unique Least Upper Bound (LUB = x ⊔ y) and Greatest Lower Bound (GLB = x ⊓ y)',
          tag: 'Internals · Lattice Algebra',
          fragments: 3,
          takeaway:
            'A Lattice equips a Poset with binary Join (x ⊔ y = LUB) and Meet (x ⊓ y = GLB) obeying Associativity, Commutativity, Idempotence (x ⊔ x = x), and Absorption (x ⊔ (x ⊓ y) = x).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LatticeVsNonLatticeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Algebraic Laws of ⊔ and ⊓</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Both <MathFormula tex="\sqcup" /> and <MathFormula tex="\sqcap" /> are{' '}
                      <strong>Associative</strong>, <strong>Commutative</strong>, and <strong>Idempotent</strong> (
                      <MathFormula tex="x \sqcup x = x" />), linked by <strong>Absorption</strong>:{' '}
                      <MathFormula tex="x \sqcup (x \sqcap y) = x" /> and <MathFormula tex="x \le y \iff x \sqcup y = y" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Semilattices (Half a Lattice)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>Join-Semilattice</strong> requires ONLY a unique <MathFormula tex="x \sqcup y" /> for
                      every pair (e.g., <MathFormula tex="\mathcal{P}(S) \setminus \{\emptyset\}" /> under{' '}
                      <MathFormula tex="\cup" />). A <strong>Meet-Semilattice</strong> requires only{' '}
                      <MathFormula tex="x \sqcap y" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Finite Bounded Lattice Theorem
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Every finite lattice automatically has a unique bottom <MathFormula tex="\bot = \bigsqcap L" />{' '}
                      and top <MathFormula tex="\top = \bigsqcup L" />. Conversely, a Poset with{' '}
                      <MathFormula tex="\bot, \top" /> can STILL fail to be a lattice if an internal bowtie exists!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two equivalent views of a lattice exist: <em>order-theoretic</em> (every pair has unique LUB &amp; GLB)
                and <em>algebraic</em> (operations <MathFormula tex="\sqcup, \sqcap" /> satisfying ACI + Absorption).
                They are mathematically isomorphic—recover <MathFormula tex="\le" /> via{' '}
                <MathFormula tex="x \le y \iff x \sqcup y = y" />!
              </p>
            </>
          ),
          terms: [
            'Lattice (Join ⊔ & Meet ⊓)',
            'Join-Semilattice',
            'Associative / Commutative / Idempotent / Absorption Laws',
          ],
          references: [
            {
              label: 'Lattice Theory (3rd ed.)',
              authors: 'Birkhoff, G.',
              venue: 'AMS Colloquium Publications, Vol. 25',
              year: 1967,
            },
          ],
        },
        {
          id: 'knaster-tarski-dataflow',
          title: 'Compiler Dataflow Analysis: Monotone Lattices & Fixed Points',
          subtitle: 'Why Control-Flow Graph (CFG) loops converge deterministically in O(h · |V|) lattice steps',
          tag: 'Internals · Compiler Dataflow',
          fragments: 2,
          takeaway:
            'In Kildall’s monotone dataflow framework, CFG branch merges join facts with ⊔ on a finite-height lattice L; monotonicity x ≤ y ⇒ f(x) ≤ f(y) guarantees convergence to the least fixed point in ≤ h · |V| updates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DataflowCfgLatticeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Kleene / Finite-Height Convergence Bound"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Initialize at Bottom ⊥',
                        tex: 'X^{(0)} = \\bot \\in L^{|V|}',
                        note: 'Every Control-Flow Graph (CFG) node starts at the least informative fact ⊥.',
                      },
                      {
                        label: 'Monotone Transfer + Join',
                        tex: 'X^{(t+1)}[v] = \\bigsqcup_{u \\to v} f_{u,v}\\!\\left(X^{(t)}[u]\\right) \\ge X^{(t)}[v]',
                        note: 'Because transfer functions f and join ⊔ are monotone, state only climbs upward along ≤.',
                      },
                      {
                        label: 'Finite-Height Ascending Chain Bound',
                        tex: '\\bot &lt; x_1 &lt; \\dots &lt; x_k \\le \\top \\implies k \\le h(L)',
                        note: 'Each node can strictly advance at most height h(L) times, halting at the least fixed point F(X*) = X* in ≤ h · |V| steps!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="invariant" title="Knaster–Tarski Fixed-Point Theorem (1955)">
                    <p style={{ margin: 0, fontSize: '0.81rem' }}>
                      For any monotone function <MathFormula tex="F: L \to L" /> on a <strong>complete lattice</strong>{' '}
                      <MathFormula tex="L" />, the set of fixed points is non-empty and itself forms a complete lattice—with
                      a unique <strong>least fixed point</strong>{' '}
                      <MathFormula tex="\text{lfp}(F) = \bigsqcap \{x \in L \mid F(x) \le x\}" />! That theorem underpins
                      live-variable analysis, reaching definitions, abstract interpretation, and Datalog recursion.
                    </p>
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why a <em>lattice</em> (not an arbitrary poset!) is mandatory for compilers: at any{' '}
                <code>if/else</code> merge or loop header, two incoming Control-Flow Graph edges must combine into a
                single unambiguous dataflow summary via <MathFormula tex="\sqcup" /> (or <MathFormula tex="\sqcap" />).
              </p>
            </>
          ),
          terms: ['Knaster–Tarski & Kleene Fixed-Point Theorem'],
          references: [
            {
              label: 'A Unified Approach to Global Program Optimization',
              authors: 'Kildall, G. A.',
              venue: 'Proceedings of the 1st ACM Symposium on Principles of Programming Languages (POPL), pp. 194–206',
              year: 1973,
            },
            {
              label: 'A Lattice-Theoretical Fixpoint Theorem and Its Applications',
              authors: 'Tarski, A.',
              venue: 'Pacific Journal of Mathematics, 5(2), pp. 285–309',
              year: 1955,
            },
            {
              label: 'Monotone Data Flow Analysis Frameworks',
              authors: 'Kam, J. B. & Ullman, J. D.',
              venue: 'Acta Informatica, 7(3), pp. 305–317',
              year: 1977,
            },
          ],
        },
        {
          id: 'check-lattices-dataflow',
          title: 'Diagnostic Check: Lattices & Monotone Dataflow Convergence',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.3',
          takeaway:
            'Dataflow worklist iteration requires a monotone transfer function over a finite-height (semi)lattice so facts climb strictly upward at most h times per vertex and merge uniquely at CFG join points.',
          visual: (
            <CheckQuestion
              scenario="A compiler engineer designs a custom dataflow analysis over a Poset L of size 1,000 whose Hasse diagram has maximum chain length (height) h = 4, and runs worklist fixed-point iteration on a Control-Flow Graph (CFG) with 50 basic blocks."
              prompt="Which issue would IMMEDIATELY break soundness or deterministic convergence of this worklist solver?"
              options={[
                {
                  id: 'a',
                  label: 'The Control-Flow Graph (CFG) contains a back-edge forming a while-loop',
                  detail: 'Fixed-point iteration cannot execute on cyclic CFGs.',
                },
                {
                  id: 'b',
                  label: 'Two elements x, y ∈ L have two incomparable minimal upper bounds c, d (L is NOT a join-semilattice), OR a transfer function is non-monotone (causing oscillation)',
                  detail: 'Without a unique Join x ⊔ y, branch merges are ambiguous; without monotonicity, facts can drop downward and loop forever.',
                },
                {
                  id: 'c',
                  label: 'Because |L| = 1,000 is much larger than h = 4, the solver must visit all 1,000 elements per block',
                  detail: 'Iteration count scales with |L| rather than chain height h.',
                },
                {
                  id: 'd',
                  label: 'Reaching Definitions uses set union (∪), which fails idempotence',
                  detail: 'A ∪ A ≠ A in standard set theory.',
                },
              ]}
              correctId="b"
              explanation="Worklist iteration handles cyclic CFGs cleanly because each block’s state climbs at most h = 4 times along a monotone chain (bounded by 4 × 50 = 200 updates, independent of |L| = 1,000!). However, if L lacks a unique Join (not a semilattice) or if a transfer function violates monotonicity, merging fails or facts oscillate indefinitely."
            />
          ),
          notes: (
            <>
              <p>
                Notice how flat lattices like Constant Propagation can have millions of constant values (infinite{' '}
                <MathFormula tex="|L|" /> in theory!) yet height <MathFormula tex="h = 2" />, guaranteeing{' '}
                <MathFormula tex="\le 2 \cdot |V|" /> lattice updates per variable!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'crdt-lattices-and-lab',
      number: '3.2.4',
      title: 'Distributed Convergence (CRDTs), Compiler SOTA & PosetLatticeHasseLab',
      depth: 'sota',
      summary:
        'Connect Join-Semilattices to State-Based Conflict-Free Replicated Data Types (CRDTs), the CALM Theorem, and production Static Single Assignment (SSA) compiler optimization, then verify structures interactively in PosetLatticeHasseLab.',
      prerequisites: [
        'Section 3.2.1 (Posets & Hasse Diagrams)',
        'Section 3.2.2 (Topological Sort)',
        'Section 3.2.3 (Lattices & Fixed Points)',
      ],
      terms: [
        'Conflict-Free Replicated Data Type (CRDT)',
        'Associative, Commutative, Idempotent (ACI) Merge',
        'CALM Theorem (Consistency As Logical Monotonicity)',
        'Sparse Conditional Constant Propagation (SCCP)',
      ],
      slides: [
        {
          id: 'crdt-join-semilattices-sota',
          title: 'State of the Art: Conflict-Free Replicated Data Types (CRDTs) & SSA Lattices',
          subtitle: 'How Associative, Commutative, Idempotent (ACI) Join-Semilattices power geo-replicated databases and Static Single Assignment (SSA) compilers',
          tag: 'SOTA · Distributed Systems & Compilers',
          fragments: 3,
          takeaway:
            'State-based Conflict-Free Replicated Data Types (CRDTs) embed replica states in a Join-Semilattice (S, ⊔) so replicas converge with zero coordination; production compilers (LLVM/Rust) run Sparse Conditional Constant Propagation (SCCP) over finite-height SSA lattices.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.75rem', fontSize: '0.82rem' }}>
                <strong>One Algebraic Abstraction, Two Pillars of Systems:</strong> Whether merging diverged replicas
                across continents or optimizing Static Single Assignment (<strong>SSA</strong>) Intermediate
                Representation (<strong>IR</strong>) inside a compiler, convergence rests on{' '}
                <strong>Join-Semilattices</strong> <MathFormula tex="(S, \sqcup)" />.
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. State-Based CRDTs (CvRDTs)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Shapiro et al. (2011) proved Strong Eventual Consistency whenever replica states form a{' '}
                      <strong>Join-Semilattice</strong> <MathFormula tex="(S, \sqcup)" /> and updates only climb upward.
                      Because <MathFormula tex="\sqcup" /> is <strong>Associative, Commutative, and Idempotent (ACI)</strong>,
                      out-of-order or duplicate packets merge to the exact same Least Upper Bound (<code>LUB</code>): e.g.,{' '}
                      <strong>Grow-Only Counter (G-Counter)</strong> takes elementwise <code>max</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Production DBs &amp; CALM Theorem
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Redis Enterprise</strong>, <strong>Riak</strong>, <strong>Automerge</strong>, and{' '}
                      <strong>Yjs</strong> execute local-first and multi-region replication via CRDT lattices without
                      consensus locks. The <strong>CALM Theorem</strong> (Consistency As Logical Monotonicity; Hellerstein
                      &amp; Alvaro, 2020) proves monotone programs over lattices need zero distributed coordination!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Compiler SSA Lattices (SCCP)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Wegman &amp; Zadeck’s (1991) <strong>Sparse Conditional Constant Propagation (SCCP)</strong>—used
                      in Low-Level Virtual Machine (LLVM) and Java Virtual Machine (JVM) HotSpot—joins SSA{' '}
                      <MathFormula tex="\phi" />-nodes over the height-2 constant lattice, while Rust’s borrow checker
                      solves liveness fixed points over subset lattices!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>CRDT</code>s require a <em>Join-Semilattice</em> rather than a full lattice: replicas
                only <code>merge</code> (join <MathFormula tex="\sqcup" />) states upward—they never need a meet
                (<MathFormula tex="\sqcap" />)! Every ACI property directly neutralizes a real network hazard:
                Associativity handles arbitrary grouping, Commutativity handles packet reordering, and Idempotence
                handles duplicate retries!
              </p>
            </>
          ),
          terms: [
            'Conflict-Free Replicated Data Type (CRDT)',
            'Associative, Commutative, Idempotent (ACI) Merge',
            'CALM Theorem (Consistency As Logical Monotonicity)',
            'Sparse Conditional Constant Propagation (SCCP)',
          ],
          references: [
            {
              label: 'Conflict-Free Replicated Data Types',
              authors: 'Shapiro, M., Preguiça, N., Baquero, C., & Zawirski, M.',
              venue: 'Stabilization, Safety, and Security of Distributed Systems (SSS), Springer LNCS 6976, pp. 386–400',
              year: 2011,
            },
            {
              label: 'Keeping CALM: When Distributed Consistency Is Easy',
              authors: 'Hellerstein, J. M. & Alvaro, P.',
              venue: 'Communications of the ACM, 63(9), pp. 72–81',
              year: 2020,
            },
            {
              label: 'Constant Propagation with Conditional Branches',
              authors: 'Wegman, M. N. & Zadeck, F. K.',
              venue: 'ACM Transactions on Programming Languages and Systems (TOPLAS), 13(2), pp. 181–210',
              year: 1991,
            },
          ],
        },
        {
          id: 'poset-lattice-hasse-lab',
          title: 'Interactive Lab: Poset, Hasse Diagram & Lattice Verifier',
          subtitle: 'Predict the order-theoretic structure at Step 0, then inspect Hasse reduction, topological linearizations, and Join/Meet bounds',
          tag: 'Interactive Lab · Posets & Lattices',
          takeaway:
            'A cyclic graph violates antisymmetry (no Poset or topological sort); a Bowtie Poset can be topologically sorted yet fails Lattice Join/Meet uniqueness; a Join-Semilattice supports CRDT merges even without a Meet ⊓.',
          visual: <PosetLatticeHasseLab />,
          notes: (
            <>
              <p>
                Step through all four presets using the <strong>Predict–Observe–Explain (POE)</strong> workflow:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (Divisors D₁₂):</strong> Watch transitive edges like <MathFormula tex="1 \to 4" />{' '}
                  prune into the 7-edge Hasse diagram, then confirm <MathFormula tex="4 \sqcup 6 = 12" /> and{' '}
                  <MathFormula tex="4 \sqcap 6 = 2" />.
                </li>
                <li>
                  <strong>Preset 2 (Bowtie &#123;2, 3, 12, 18&#125;):</strong> Valid Poset with linear extension{' '}
                  <code>[2, 3, 12, 18]</code>, yet <MathFormula tex="2 \sqcup 3" /> fails uniqueness between incomparable
                  12 and 18!
                </li>
                <li>
                  <strong>Preset 3 (Non-Empty Subsets):</strong> Forms a <strong>Join-Semilattice</strong> sufficient
                  for <code>CRDT</code> state union, even though excluding <MathFormula tex="\emptyset" /> removes{' '}
                  <MathFormula tex="\{A\} \sqcap \{B\}" />.
                </li>
                <li>
                  <strong>Preset 4 (Cyclic Deps):</strong> Cycle <MathFormula tex="A \to B \to C \to A" /> breaks
                  antisymmetry and stalls Kahn’s topological sort.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-final-crdt-lattice-synthesis',
          title: 'Diagnostic Check: Synthesizing CRDT Semilattices, Posets & Topological Sort',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.4',
          takeaway:
            'Safe coordination-free CRDT replication requires replica merge to be a Join-Semilattice operation (Associative, Commutative, Idempotent) with monotone updates; non-lattice Bowtie posets cause ambiguous merges.',
          visual: (
            <CheckQuestion
              scenario="A distributed systems team builds a replicated set using a custom merge(A, B) function over an order (S, ≤) that happens to be a Bowtie Poset (like {2, 3, 12, 18} under divisibility): two replicas hold states 2 and 3, while states 12 and 18 are both incomparable minimal upper bounds of {2, 3}. Another team asks why they cannot just tie-break by picking 12 on US-East and 18 on EU-West."
              prompt="Why does the Bowtie Poset break Conflict-Free Replicated Data Type (CRDT) convergence, and which property must S satisfy instead?"
              options={[
                {
                  id: 'a',
                  label: 'Because a Bowtie Poset contains a directed cycle that breaks antisymmetry and prevents topological sorting',
                  detail: 'Bowtie posets are cyclic and have no linear extensions.',
                },
                {
                  id: 'b',
                  label: 'Because CRDTs require a Total Order where every pair of replica states is strictly comparable (a ≤ b or b ≤ a)',
                  detail: 'Concurrent incomparable states are forbidden in CRDTs.',
                },
                {
                  id: 'c',
                  label: 'Because CRDTs require the state space to be uncountable (|S| = 2^ℵ₀) via Cantor’s diagonalization',
                  detail: 'Finite lattices cannot achieve Strong Eventual Consistency.',
                },
                {
                  id: 'd',
                  label: 'Because inconsistent tie-breaking (picking 12 vs. 18) violates commutativity/associativity and causes permanent divergence; S must be a Join-Semilattice so every pair {x, y} has a UNIQUE Least Upper Bound x ⊔ y',
                  detail: 'With a unique LUB x ⊔ y obeying ACI (Associative, Commutative, Idempotent), all replicas deterministically converge to the exact same state regardless of message order or duplicates.',
                },
              ]}
              correctId="d"
              explanation="A Bowtie Poset is completely acyclic (valid Poset with linear extension [2, 3, 12, 18]), yet {2, 3} lacks a unique Least Upper Bound. If replicas tie-break inconsistently or lose associativity/commutativity across 3-way merges, states diverge permanently. Requiring (S, ⊔) to be a Join-Semilattice guarantees a unique, ACI Least Upper Bound for every merge!"
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing Chapter 3! From Set Algebra and Cantor’s Diagonalization to Equivalence
                Relations, Posets, Hasse Diagrams, Topological Sort, and Lattices, you now hold the foundational order
                and relation toolkit used across algorithms, compilers, and distributed systems.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
