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
      <text x="30" y="33" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Total (Linear) Order: (&#123;1, 2, 3, 4&#125;, ≤)
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Every pair is comparable: ∀x, y ∈ S, x ≤ y or y ≤ x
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

      <text x="204" y="168" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 single chain · 0 incomparable pairs
      </text>

      {/* Right: Partial Order */}
      <rect x="412" y="10" width="394" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="428" y="33" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Poset Example: (𝒫(&#123;a, b&#125;), ⊆)
      </text>
      <text x="428" y="49" fontSize="9.6" fill="var(--text-muted)">
        Reflexive + Antisymmetric + Transitive; allows ties/gaps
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

      <text x="609" y="189" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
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
        Self-loops + 1→4 shortcut included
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
        Draw y strictly above x (no arrows)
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

      <text x="680" y="186" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Unique minimal edges for finite Poset
      </text>
    </svg>
  );
}

function ExtremaDistinctionSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three divisibility posets comparing Minimal vs Least, Maximal vs Greatest, and a Bounded Poset with both Least bottom and Greatest top"
    >
      {/* Panel A: Minimal != Least */}
      <rect x="14" y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="142" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        A. Minimal ≠ Least (&#123;2, 3, 6&#125;, |)
      </text>
      <text x="142" y="46" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        2 and 3 both minimal; no ⊥
      </text>

      <line x1="88" y1="126" x2="142" y2="90" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="196" y1="126" x2="142" y2="90" stroke="var(--warn)" strokeWidth="1.8" />

      <rect x="78" y="64" width="128" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="142" y="82" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        6 (Greatest ⊤)
      </text>

      <rect x="34" y="124" width="102" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="85" y="142" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        2 (Minimal)
      </text>

      <rect x="148" y="124" width="102" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="199" y="142" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        3 (Minimal)
      </text>

      <text x="142" y="178" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        2 minimal ⇒ NO Least (⊥)
      </text>

      {/* Panel B: Maximal != Greatest */}
      <rect x="282" y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="410" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        B. Maximal ≠ Greatest (&#123;1, 2, 3&#125;, |)
      </text>
      <text x="410" y="46" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        2 and 3 both maximal; no ⊤
      </text>

      <line x1="355" y1="92" x2="410" y2="128" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="465" y1="92" x2="410" y2="128" stroke="var(--purple)" strokeWidth="1.8" />

      <rect x="302" y="64" width="102" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="353" y="82" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2 (Maximal)
      </text>

      <rect x="416" y="64" width="102" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="467" y="82" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        3 (Maximal)
      </text>

      <rect x="352" y="124" width="116" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="410" y="142" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1 (Least ⊥)
      </text>

      <text x="410" y="178" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        2 maximal ⇒ NO Greatest (⊤)
      </text>

      {/* Panel C: Bounded Poset */}
      <rect x="550" y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="678" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        C. Bounded: (&#123;1, 2, 3, 6&#125;, |)
      </text>
      <text x="678" y="46" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Unique ⊥ = 1 and unique ⊤ = 6
      </text>

      <line x1="628" y1="112" x2="678" y2="82" stroke="var(--ok)" strokeWidth="1.7" />
      <line x1="728" y1="112" x2="678" y2="82" stroke="var(--ok)" strokeWidth="1.7" />
      <line x1="678" y1="146" x2="628" y2="122" stroke="var(--ok)" strokeWidth="1.7" />
      <line x1="678" y1="146" x2="728" y2="122" stroke="var(--ok)" strokeWidth="1.7" />

      <rect x="630" y="60" width="96" height="24" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="678" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        6 (⊤)
      </text>

      <rect x="598" y="102" width="60" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="628" y="117" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2
      </text>

      <rect x="698" y="102" width="60" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="728" y="117" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        3
      </text>

      <rect x="630" y="140" width="96" height="24" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="678" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1 (⊥)
      </text>

      <text x="678" y="182" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        ⊥ &amp; ⊤ always unique if present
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
      <text x="30" y="33" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Dependency DAG (A→B, C→D)
      </text>
      <text x="30" y="49" fontSize="9.4" fill="var(--text-muted)">
        Directed Acyclic Graph: A→B, A→C, B→D, C→D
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
      <text x="368" y="33" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Valid Linear Extensions (Topological Sorts)
      </text>
      <text x="368" y="49" fontSize="9.4" fill="var(--text-muted)">
        Every u → v obeys pos(u) &lt; pos(v); incomparable B, C can swap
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
      aria-label="Boolean Lattice Hasse diagram for subsets of {a,b,c} contrasted against the Bowtie non-lattice poset where {a,b} lack a Least Upper Bound"
    >
      {/* Left: Boolean Lattice Cube */}
      <rect x="14" y="10" width="424" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        A. Boolean Lattice (𝒫(&#123;a,b,c&#125;), ⊆): ⊔=∪, ⊓=∩
      </text>

      {/* Level lines */}
      <line x1="226" y1="170" x2="112" y2="140" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="226" y1="170" x2="226" y2="140" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="226" y1="170" x2="340" y2="140" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="112" y1="120" x2="112" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="112" y1="120" x2="226" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="226" y1="120" x2="112" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="226" y1="120" x2="340" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="340" y1="120" x2="226" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="340" y1="120" x2="340" y2="96" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="112" y1="76" x2="226" y2="54" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="226" y1="76" x2="226" y2="54" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="340" y1="76" x2="226" y2="54" stroke="var(--ok)" strokeWidth="1.5" />

      {[
        { lbl: '{a,b,c}', x: 226, y: 49 },
        { lbl: '{a,b}', x: 112, y: 86 },
        { lbl: '{a,c}', x: 226, y: 86 },
        { lbl: '{b,c}', x: 340, y: 86 },
        { lbl: '{a}', x: 112, y: 130 },
        { lbl: '{b}', x: 226, y: 130 },
        { lbl: '{c}', x: 340, y: 130 },
        { lbl: '∅', x: 226, y: 174 },
      ].map((n) => (
        <g key={n.lbl}>
          <rect x={n.x - 38} y={n.y - 11} width="76" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      {/* Right: Bowtie Non-Lattice */}
      <rect x="454" y="10" width="352" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="470" y="33" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        B. Bowtie Poset (NOT a Lattice)
      </text>
      <text x="470" y="49" fontSize="9.2" fill="var(--text-muted)">
        Incomparable ceilings c, d for &#123;a, b&#125; → no unique a ⊔ b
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

      <text x="630" y="186" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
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
      <text x="30" y="33" fontSize="11.2" fontWeight="700" fill="var(--accent)">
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

      <rect x="88" y="150" width="276" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="226" y="168" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Join: 5 ⊔ 7 = ⊤ (Not Constant)
      </text>

      {/* Right: Flat Constant Propagation Lattice */}
      <rect x="454" y="10" width="352" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="470" y="33" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. Constant Propagation Lattice (Height h = 2)
      </text>

      <line x1="630" y1="68" x2="532" y2="96" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="630" y1="68" x2="630" y2="96" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="630" y1="68" x2="728" y2="96" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="532" y1="120" x2="630" y2="148" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="630" y1="120" x2="630" y2="148" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="728" y1="120" x2="630" y2="148" stroke="var(--purple)" strokeWidth="1.5" />

      <rect x="518" y="44" width="224" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="630" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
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

      <rect x="518" y="148" width="224" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="630" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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

const CRDT_EXAMPLES = [
  {
    name: 'G-Set (Grow-Only Set)',
    state: 'Set of added items S',
    merge: 'A ⊔ B = A ∪ B (union)',
    example: '{a, b} ⊔ {b, c} = {a, b, c} (items cannot be deleted)',
  },
  {
    name: 'PN-Counter (+/− Counter)',
    state: 'Two per-replica maps (P, N)',
    merge: 'Elementwise max on P & N; value = ΣP − ΣN',
    example: '(P:{A:2}, N:{A:1}) ⊔ (P:{A:1,B:3}, N:{}) = (P:{A:2,B:3}, N:{A:1}) → 4',
  },
  {
    name: 'OR-Set (Observed-Remove Set)',
    state: 'Tagged adds (x, id) minus observed removed tags',
    merge: 'Union of add-tags & tombstone tags',
    example: 'Concurrent add(x, t₂) beats remove(x, {t₁}) because t₂ was unseen',
  },
  {
    name: 'LWW-Register (Last-Write-Wins)',
    state: 'Triple (value, timestamp, nodeId)',
    merge: 'Keep pair with largest (timestamp, nodeId)',
    example: '("ok", 10, A) ⊔ ("err", 10, B) = ("err", 10, B) (tie-break by nodeId)',
  },
];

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
                    <div className="panel-box-title">1. What Is a Poset?</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Plain English: a set with a “comes before or equals” rule that has <strong>no cycles</strong>.
                      Formally: (1) <strong>Reflexive</strong> (<MathFormula tex="a \le a" />), (2){' '}
                      <strong>Antisymmetric</strong> (<MathFormula tex="a \le b \land b \le a \Rightarrow a = b" />), and
                      (3) <strong>Transitive</strong> (<MathFormula tex="a \le b \land b \le c \Rightarrow a \le c" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Strict (&lt;) vs. Non-Strict (≤)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Dropping self-pairs <MathFormula tex="(a, a)" /> turns <MathFormula tex="\le" /> into a{' '}
                      <strong>strict partial order</strong> (<MathFormula tex="&lt;" />): irreflexive, asymmetric, and
                      transitive (e.g., proper subset <MathFormula tex="\subset" /> or happens-before{' '}
                      <MathFormula tex="\to" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Chains vs. Antichains
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In Panel B, <MathFormula tex="\{\emptyset, \{a\}, \{a, b\}\}" /> is a <strong>chain</strong>{' '}
                      (every pair comparable—a sequential path). Meanwhile <MathFormula tex="\{\{a\}, \{b\}\}" /> is an{' '}
                      <strong>antichain</strong> (no two items comparable—eligible to run in parallel!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Up to now, “ordering” probably meant a single straight line like Panel A: given any two numbers, one is
                always smaller than the other. A <strong>Partially Ordered Set</strong> (<strong>Poset</strong>) relaxes
                that rule—it allows some pairs to be <strong>incomparable</strong> (written{' '}
                <MathFormula tex="a \parallel b" />), meaning neither comes before the other.
              </p>
              <p>
                Look at Panel B, the subsets of <MathFormula tex="\{a, b\}" /> ordered by subset inclusion{' '}
                <MathFormula tex="\subseteq" />. Clearly <MathFormula tex="\emptyset \subseteq \{a\} \subseteq \{a, b\}" />,
                so those three form a straight <strong>chain</strong>. But compare <MathFormula tex="\{a\}" /> and{' '}
                <MathFormula tex="\{b\}" />: neither is a subset of the other! So <MathFormula tex="\{a\} \parallel \{b\}" />,
                and the pair <MathFormula tex="\{\{a\}, \{b\}\}" /> forms an <strong>antichain</strong>.
              </p>
              <p>
                Think of real build tasks or college prerequisites: Calculus I comes before Calculus II (a chain), while
                History and Art can be taken in either order or at the same time (an antichain). In parallel computing,
                the longest chain sets the minimum runtime (critical path), while the largest antichain sets peak
                parallelism!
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
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Covering Edge (No Stepping Stone)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Plain English: <MathFormula tex="x \lessdot y" /> (“<MathFormula tex="y" /> covers{' '}
                      <MathFormula tex="x" />”) means <MathFormula tex="y" /> sits <em>immediately</em> above{' '}
                      <MathFormula tex="x" /> with no stepping stone <MathFormula tex="z" /> strictly between them (
                      <MathFormula tex="\neg \exists z,\, x &lt; z &lt; y" />). On{' '}
                      <MathFormula tex="(\{1, 2, 4\}, \mid)" />, <MathFormula tex="1 \lessdot 2" /> and{' '}
                      <MathFormula tex="2 \lessdot 4" />, so <MathFormula tex="1 \to 4" /> is pruned!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Reconstructing ≤ from Hasse
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Because finite posets have no cycles (antisymmetry), you lose zero information by deleting
                      shortcuts and arrowheads: <MathFormula tex="a \le b" /> holds iff <MathFormula tex="a = b" /> or
                      there is a strictly upward path from <MathFormula tex="a" /> to <MathFormula tex="b" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Drawing every single pair in a Poset gets messy fast—even a tiny 4-element Poset can have 10 arrows! A{' '}
                <strong>Hasse diagram</strong> cleans up the drawing in three mechanical steps, shown left to right on{' '}
                <MathFormula tex="(\{1, 2, 4\}, \mid)" /> where <MathFormula tex="a \mid b" /> means “
                <MathFormula tex="a" /> divides <MathFormula tex="b" /> evenly.”
              </p>
              <p>
                In Step 1, we start with all arrows: three dashed self-loops (because every number divides itself), the
                chain <MathFormula tex="1 \to 2 \to 4" />, and the dashed shortcut <MathFormula tex="1 \to 4" />. In
                Step 2, we erase all self-loops (reflexivity is always assumed) and erase every shortcut implied by
                transitivity—keeping only the direct <strong>covering edges</strong> <MathFormula tex="1 \lessdot 2" />{' '}
                and <MathFormula tex="2 \lessdot 4" /> because no element in <MathFormula tex="\{1, 2, 4\}" /> sits
                between 1 and 2, or between 2 and 4.
              </p>
              <p>
                In Step 3, we place bigger elements strictly higher on the page and drop the arrowheads altogether.
                Reading upward instantly tells you <MathFormula tex="1 \mid 4" /> because you can climb from{' '}
                <code>1</code> to <code>2</code> to <code>4</code>. That cleaned-up skeleton is the unique minimal
                transitive reduction of any finite Poset!
              </p>
            </>
          ),
          terms: ['Hasse Diagram (Covering Relation ⋖)'],
        },
        {
          id: 'extrema-chains-dilworth',
          title: 'Extrema in Posets: Minimal vs. Least & Maximal vs. Greatest',
          subtitle: 'Why a Poset can have multiple minimal or maximal elements yet zero ⊥ or ⊤, plus Dilworth’s Theorem',
          tag: 'Concept · Extrema & Bounds',
          fragments: 2,
          takeaway:
            'Minimal/maximal elements simply have nothing strictly below/above them (and can be multiple), whereas least (⊥) and greatest (⊤) elements are comparable to EVERY element and are always unique if they exist.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ExtremaDistinctionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Quantifier Contrast (Ch. 1 Payoff!)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Minimal <MathFormula tex="m" />:</strong> nothing strictly below{' '}
                        <MathFormula tex="m" /> (<MathFormula tex="\forall x, x \le m \Rightarrow x = m" />).
                      </li>
                      <li>
                        <strong>Least <MathFormula tex="\bot" /> (“bottom”):</strong> below <em>everyone</em> (
                        <MathFormula tex="\forall x, \bot \le x" />).
                      </li>
                      <li>
                        <strong>Maximal <MathFormula tex="M" />:</strong> nothing strictly above{' '}
                        <MathFormula tex="M" />. <strong>Greatest <MathFormula tex="\top" /> (“top”):</strong> above{' '}
                        <em>everyone</em> (<MathFormula tex="\forall x, x \le \top" />).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Upper/Lower Bounds &amp; Dilworth’s Theorem
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For a subset <MathFormula tex="A \subseteq S" />, its <strong>Least Upper Bound (LUB)</strong> is
                      the lowest ceiling above all of <MathFormula tex="A" />; its{' '}
                      <strong>Greatest Lower Bound (GLB)</strong> is the highest floor below all of{' '}
                      <MathFormula tex="A" />. <strong>Dilworth’s Theorem (1950):</strong> max antichain size = min
                      number of chains covering <MathFormula tex="S" />. In Panel C: max antichain{' '}
                      <MathFormula tex="\{2, 3\}" /> (size 2) = min chains{' '}
                      <MathFormula tex="\{1, 2, 6\}" /> and <MathFormula tex="\{3\}" /> (2 chains)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                People mix up <em>minimal</em> vs. <em>least</em> (and <em>maximal</em> vs. <em>greatest</em>) all the
                time because in ordinary numbers they mean the same thing. In a Poset with incomparable items, they
                split apart! Look across the three panels using divisibility <MathFormula tex="a \mid b" />:
              </p>
              <p>
                In <strong>Panel A</strong> (<MathFormula tex="\{2, 3, 6\}" />), both <code>2</code> and <code>3</code>{' '}
                have no divisor strictly below them in the set, so both are <strong>minimal</strong>. Yet neither
                divides the other, so there is NO single <strong>least element</strong> (<MathFormula tex="\bot" />,
                pronounced “bottom”) sitting below everyone! Flip it upside down in <strong>Panel B</strong> (
                <MathFormula tex="\{1, 2, 3\}" />): <code>1</code> is the unique least element{' '}
                <MathFormula tex="\bot" />, while both <code>2</code> and <code>3</code> are <strong>maximal</strong>{' '}
                with NO <strong>greatest element</strong> (<MathFormula tex="\top" />, pronounced “top”).
              </p>
              <p>
                <strong>Panel C</strong> puts both <code>1</code> and <code>6</code> together, forming a{' '}
                <strong>bounded Poset</strong>. Notice the Ch. 1 quantifier lesson: “below everyone” (
                <MathFormula tex="\bot" />) is much stronger than “no one below me” (minimal)—and by antisymmetry,{' '}
                <MathFormula tex="\bot" /> and <MathFormula tex="\top" /> are always unique whenever they exist!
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
                  label: '2 and 3 are minimal (no least ⊥), 12 is ⊤, and 2 → 12 is omitted',
                  detail: 'Because 2 | 4 | 12 and 2 | 6 | 12, Hasse covering edges retain only 2⋖4, 2⋖6, 3⋖6, 4⋖12, and 6⋖12.',
                },
                {
                  id: 'b',
                  label: '2 is the unique least element (⊥) since 2 < 3 in integer ordering',
                  detail: 'Integer magnitude order supersedes divisibility.',
                },
                {
                  id: 'c',
                  label: 'Hasse edges include 2 → 12 directly because 2 divides 12 cleanly',
                  detail: 'All divisibility pairs become edges in a Hasse diagram.',
                },
                {
                  id: 'd',
                  label: '(S, |) fails antisymmetry because 4 and 6 share 12 as a multiple',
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
                Always double-check <em>which</em> relation defines the Poset before reading off minimal elements or
                edges! Here the symbol is divisibility <MathFormula tex="\mid" />, not ordinary less-than{' '}
                <MathFormula tex="\le" />. Ask two quick questions: (1) is there a number in{' '}
                <MathFormula tex="\{2, 3, 4, 6, 12\}" /> that evenly divides <em>every</em> other number? (2) Does{' '}
                <code>2 → 12</code> have a stepping stone strictly in between (like <code>4</code> or <code>6</code>)?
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
            'A topological sort (linear extension) of a finite Poset (S, ≤) is a Total Order preserving every x ≤ y constraint; by Szpilrajn’s Theorem one always exists, and it is unique iff the Poset has no incomparable pairs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LinearExtensionsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Plain Meaning &amp; Induction Proof</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>linear extension</strong> flattens a Poset into a single line without breaking any
                      arrow: if <MathFormula tex="u \to v" />, then <MathFormula tex="u" /> appears before{' '}
                      <MathFormula tex="v" />. Every non-empty finite Poset has a minimal element{' '}
                      <MathFormula tex="m" />—put <MathFormula tex="m" /> first, delete it, and repeat via Chapter 2{' '}
                      <strong>Strong Induction</strong> on <MathFormula tex="S \setminus \{m\}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Uniqueness Criterion (Single Chain)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Szpilrajn’s Theorem (1930)</strong> guarantees at least one linear extension always
                      exists. It is <strong>unique</strong> iff the Poset is already a Total Order (a single chain{' '}
                      <MathFormula tex="v_1 \lessdot v_2 \lessdot \dots \lessdot v_n" />). Any incomparable pair{' '}
                      <MathFormula tex="x \parallel y" /> yields at least 2 valid orders!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you have a single CPU core and need to run the four build tasks in Panel A one after another.
                Task <code>A</code> must finish before <code>B</code> and <code>C</code>; both <code>B</code> and{' '}
                <code>C</code> must finish before <code>D</code>. A <strong>linear extension</strong> (called a{' '}
                <strong>topological sort</strong> in algorithms) is simply a valid single-file schedule that obeys every
                dependency arrow.
              </p>
              <p>
                Look at Panel B: because <code>B</code> and <code>C</code> are incomparable (<MathFormula tex="B \parallel C" />),
                you can run <code>B</code> before <code>C</code> <em>or</em> <code>C</code> before <code>B</code>—so
                this Poset has two valid linear extensions! Wait: why can we always find at least one valid schedule for
                any finite Poset? That is <strong>Szpilrajn’s Theorem</strong>, and on finite sets its proof is a
                one-paragraph Chapter 2 Strong Induction: pick any minimal element (zero unmet prerequisites), emit it
                first, erase it from the graph, and sort the smaller leftover Poset!
              </p>
              <p>
                Tip for coding interviews: swapping a plain FIFO queue for a min-heap in Kahn’s algorithm
                deterministically outputs the <em>lexicographically smallest</em> linear extension.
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
                  In <strong>Depth-First Search (DFS)</strong> topological sort, unvisited nodes are <code>WHITE</code>,
                  active call-stack nodes are <code>GRAY</code>, and finished nodes are <code>BLACK</code>. A node
                  turns <code>BLACK</code> only after all its dependents finish—so reversing finishing order puts every{' '}
                  <code>u</code> before <code>v</code>; seeing an edge to a <code>GRAY</code> node flags a cycle
                  immediately in <MathFormula tex="O(V + E)" />.
                </p>
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <code>kahn_toposort</code> implements the induction proof from the previous slide! In
                Step 1, <code>in_deg[u] == 0</code> identifies every current minimal element—tasks with zero unmet
                prerequisites. In Step 2, popping <code>u</code> and subtracting 1 from every neighbor’s{' '}
                <code>in_deg</code> is the code equivalent of deleting <code>u</code> from the Poset. Whenever a
                neighbor hits <code>0</code>, it just became minimal and enters the ready queue.
              </p>
              <p>
                Step 3 is the built-in antisymmetry alarm: if a cycle exists (say <code>A → B → A</code>), neither node
                ever drops to <code>in_deg == 0</code>, so the loop terminates early with{' '}
                <code>len(order) &lt; len(nodes)</code> and raises a clear error.
              </p>
              <p>
                When should you pick Kahn vs. the three-color DFS alternative? Use <strong>Kahn</strong> when you want
                parallel build waves (all nodes currently in the queue can run simultaneously!) or lexicographic ordering
                with a heap. Use <strong>DFS</strong> when you are already running recursion to compute Strongly
                Connected Components (<code>SCCs</code>) via Tarjan or Kosaraju.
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
                      in_deg: 'libc:0, runtime:1, net:1, app:2',
                      ready_queue: '[libc]',
                      linear_order: '[]',
                    },
                  },
                  {
                    label: 'Emit libc',
                    summary: 'Pop libc; decrement runtime and net to in_deg = 0, unlocking both in parallel.',
                    state: {
                      in_deg: 'libc:done, runtime:0, net:0, app:2',
                      ready_queue: '[runtime, net]',
                      linear_order: '[libc]',
                    },
                  },
                  {
                    label: 'Emit runtime',
                    summary: 'Pop runtime; decrement app (in_deg 2 → 1). app still waits on net.',
                    state: {
                      in_deg: 'libc:done, runtime:done, net:0, app:1',
                      ready_queue: '[net]',
                      linear_order: '[libc, runtime]',
                    },
                  },
                  {
                    label: 'Emit net',
                    summary: 'Pop net; decrement app (in_deg 1 → 0), pushing app into ready_queue.',
                    state: {
                      in_deg: 'libc:done, runtime:done, net:done, app:0',
                      ready_queue: '[app]',
                      linear_order: '[libc, runtime, net]',
                    },
                  },
                  {
                    label: 'Emit app (Done)',
                    summary: 'All 4 nodes emitted (len == 4): valid linear extension [libc, runtime, net, app].',
                    status: 'ok',
                    state: {
                      in_deg: 'libc:done, runtime:done, net:done, app:done',
                      ready_queue: '[]',
                      linear_order: '[libc, runtime, net, app]',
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
                Step through this five-row trace slowly and watch <code>in_deg</code> act like a live countdown of unmet
                prerequisites. In step 0 (<code>Init</code>), only <code>libc</code> has zero dependencies, so it is the
                lone entry in <code>ready_queue</code>.
              </p>
              <p>
                Now watch step 1 (<code>Emit libc</code>): popping <code>libc</code> satisfies the sole prerequisite for
                both <code>runtime</code> and <code>net</code> at the same instant, producing{' '}
                <code>ready_queue = [runtime, net]</code>. Because those two crates form an antichain with no edge
                between them, real tools like Cargo and Bazel compile them in parallel on separate CPU cores!
              </p>
              <p>
                Notice why <code>app</code> does NOT enter the queue in step 2: decrementing from <code>2 → 1</code>{' '}
                leaves <code>net</code> still pending. Only in step 3, after <code>net</code> finishes, does{' '}
                <code>app</code> hit <code>0</code> and enter the queue, producing the complete valid ordering{' '}
                <code>[libc, runtime, net, app]</code>.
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
                Try the quick Chapter 2 Proof by Contradiction in your head: pretend those 4 leftover crates had NO
                cycle. Pick any one of them and step backward to a crate it depends on, and keep stepping backward. With
                only 4 crates, you cannot keep finding fresh nodes forever—so either you hit a crate with{' '}
                <code>in_deg == 0</code> (impossible, since the queue is empty!) or you revisit a crate, exposing the
                exact circular dependency!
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
          subtitle: 'Posets where every pair {x, y} has a unique Least Upper Bound (x ⊔ y) and Greatest Lower Bound (x ⊓ y)',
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
                    <div className="panel-box-title">1. Join (⊔) &amp; Meet (⊓) Plainly</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Join</strong> <MathFormula tex="x \sqcup y" /> = “smallest common ceiling” (LUB): in Panel
                      A, <MathFormula tex="\{a\} \sqcup \{b\} = \{a, b\}" />; under divisibility,{' '}
                      <MathFormula tex="4 \sqcup 6 = \text{lcm}(4, 6) = 12" />. <strong>Meet</strong>{' '}
                      <MathFormula tex="x \sqcap y" /> = “largest common floor” (GLB):{' '}
                      <MathFormula tex="\{a\} \sqcap \{b\} = \emptyset" />; <MathFormula tex="4 \sqcap 6 = \text{gcd}(4, 6) = 2" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Semilattices (Half a Lattice)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>Join-Semilattice</strong> requires ONLY a unique <MathFormula tex="x \sqcup y" /> for
                      every pair (e.g., <MathFormula tex="\mathcal{P}(\{a, b\}) \setminus \{\emptyset\}" /> under{' '}
                      <MathFormula tex="\cup" />: join works, but <MathFormula tex="\{a\} \sqcap \{b\}" /> is missing!).
                      A <strong>Meet-Semilattice</strong> requires only <MathFormula tex="x \sqcap y" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Algebraic Laws (ACI + Absorption)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Both <MathFormula tex="\sqcup, \sqcap" /> are <strong>Associative</strong>,{' '}
                      <strong>Commutative</strong>, and <strong>Idempotent</strong> (<MathFormula tex="x \sqcup x = x" />),
                      linked by <strong>Absorption</strong>: <MathFormula tex="x \sqcup (x \sqcap y) = x" />. Every
                      finite lattice automatically has unique <MathFormula tex="\bot" /> and <MathFormula tex="\top" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Lattice</strong> is a special Poset where you can always merge any two items cleanly—both
                upward and downward. Picture climbing up from <code>x</code> and <code>y</code>: their{' '}
                <strong>Join</strong> (<MathFormula tex="x \sqcup y" />, cup-like flat-bottom symbol reminding you of
                union <MathFormula tex="\cup" />) is the <em>lowest unique meeting point above both</em>. Climbing down,
                their <strong>Meet</strong> (<MathFormula tex="x \sqcap y" />, cap-like symbol reminding you of{' '}
                <MathFormula tex="\cap" />) is the <em>highest unique meeting point below both</em>.
              </p>
              <p>
                Check Panel A: pick any two subsets of <MathFormula tex="\{a, b, c\}" />. Their union always sits cleanly
                above both, and their intersection always sits cleanly below both—so it is a full lattice (a{' '}
                <strong>Boolean Lattice</strong>) with <MathFormula tex="\bot = \emptyset" /> and{' '}
                <MathFormula tex="\top = \{a, b, c\}" />. Now contrast Panel B, the infamous <strong>Bowtie Poset</strong>.
                Try finding <MathFormula tex="a \sqcup b" />: both <code>c</code> and <code>d</code> sit above{' '}
                <code>a</code> and <code>b</code>, yet neither lies below the other! Because there is no single unique
                ceiling, the Bowtie is a valid Poset, NOT a lattice.
              </p>
              <p>
                One more subtle point: a finite lattice always has <MathFormula tex="\bot" /> and{' '}
                <MathFormula tex="\top" />, but simply adding <MathFormula tex="\bot" /> and <MathFormula tex="\top" />{' '}
                around a Bowtie does NOT fix the missing <MathFormula tex="a \sqcup b" /> inside!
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <DataflowCfgLatticeSvg />
              {/* Plain-English definitions BEFORE Knaster-Tarski */}
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  padding: '0.5rem 0.75rem',
                  fontSize: '0.8rem',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.6rem',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <strong style={{ color: 'var(--accent)' }}>Monotone function:</strong>{' '}
                  <MathFormula tex="x \le y \Rightarrow f(x) \le f(y)" /> (“bigger input never produces smaller output”).
                  YES: <MathFormula tex="f(S) = S \cup \{c\}" />. NO: complement <MathFormula tex="f(S) = U \setminus S" />.
                </div>
                <div style={{ minWidth: 0 }}>
                  <strong style={{ color: 'var(--ok)' }}>Fixed point:</strong> a value where{' '}
                  <MathFormula tex="f(x) = x" /> (“running one more pass changes nothing”). Example: adding reachable
                  nodes stops once every neighbor is already in the set!
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div style={{ minWidth: 0 }}>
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
                          tex: '\\bot < x_1 < \\dots < x_k \\le \\top \\implies k \\le h(L)',
                          note: 'Each node can strictly advance at most height h(L) times, halting at the least fixed point F(X*) = X* in ≤ h · |V| steps!',
                        },
                      ]}
                    />
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div style={{ minWidth: 0 }}>
                    <Callout kind="invariant" title="Knaster–Tarski Fixed-Point Theorem (1955)">
                      <p style={{ margin: 0, fontSize: '0.81rem' }}>
                        For any monotone function <MathFormula tex="F: L \to L" /> on a <strong>complete lattice</strong>{' '}
                        <MathFormula tex="L" />, the set of fixed points is non-empty and itself forms a complete
                        lattice—with a unique <strong>least fixed point</strong>{' '}
                        <MathFormula tex="\text{lfp}(F) = \bigsqcap \{x \in L \mid F(x) \le x\}" />! That theorem
                        underpins live-variable analysis, reaching definitions, abstract interpretation, and Datalog
                        recursion.
                      </p>
                    </Callout>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is why compilers LOVE lattices! Look at Panel A: an <code>if/else</code> statement sets{' '}
                <code>x := 5</code> on one branch and <code>x := 7</code> on the other. When those two branches rejoin,
                what does the compiler know about <code>x</code>? Look at Panel B, the flat{' '}
                <strong>Constant Propagation Lattice</strong>. At the bottom sits <MathFormula tex="\bot" /> (“we have
                not visited this code yet”). In the middle sit every possible integer constant (<code>5, 6, 7, ...</code>).
                At the top sits <MathFormula tex="\top" /> (“overdefined—could be multiple values, NOT a constant”).
              </p>
              <p>
                Joining the two branches computes <MathFormula tex="5 \sqcup 7 = \top" />—safely telling the optimizer
                not to hard-code <code>x</code>! Now read the two plain-English definitions right below the diagram:{' '}
                <strong>monotone</strong> means facts only ever climb upward (never forgetting what we proved), and a{' '}
                <strong>fixed point</strong> means running another pass over loops changes nothing.
              </p>
              <p>
                Even though there are billions of integers, every single path from <MathFormula tex="\bot" /> to{' '}
                <MathFormula tex="\top" /> has <strong>height 2</strong>! That is why the Derivation guarantees the
                solver halts after at most <MathFormula tex="2 \cdot |V|" /> updates per variable—and{' '}
                <strong>Knaster–Tarski</strong> proves it lands on the single most precise answer possible!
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
                  label: 'L lacks a unique Join (x ⊔ y), or a transfer function is non-monotone',
                  detail: 'If two elements x, y ∈ L have incomparable minimal upper bounds c, d (not a join-semilattice), branch merges are ambiguous; without monotonicity, facts can drop and loop forever.',
                },
                {
                  id: 'c',
                  label: 'Because |L| = 1,000 > h = 4, each block visits all 1,000 states',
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
                Notice the clever distractor here: the total number of elements <MathFormula tex="|L| = 1{,}000" /> looks
                scary, but worklist termination depends ONLY on the <strong>height</strong> <MathFormula tex="h = 4" />{' '}
                (because monotone updates strictly climb upward, never wandering sideways across incomparable elements!).
                The two real show-stoppers are a missing unique join (like a Bowtie Poset) or a non-monotone step that
                pushes a fact back downward and causes an infinite loop.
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
          subtitle: 'How ACI Join-Semilattices power geo-replicated databases (G-Set, PN-Counter, OR-Set, LWW-Register) and SSA compilers',
          tag: 'SOTA · Distributed Systems & Compilers',
          fragments: 3,
          takeaway:
            'State-based Conflict-Free Replicated Data Types (CRDTs) embed replica states in a Join-Semilattice (S, ⊔) so replicas converge with zero coordination; production compilers (LLVM/Rust) run Sparse Conditional Constant Propagation (SCCP) over finite-height SSA lattices.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {/* Plain-English 4 CRDTs table */}
              <div className="panel-box" style={{ padding: '0.45rem 0.7rem', overflowX: 'auto' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.25rem' }}>
                  Four Everyday CRDTs — All Merge via a Join-Semilattice (⊔)
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                      <th style={{ textAlign: 'left', padding: '0.22rem 0.4rem' }}>CRDT Type</th>
                      <th style={{ textAlign: 'left', padding: '0.22rem 0.4rem' }}>State Stored</th>
                      <th style={{ textAlign: 'left', padding: '0.22rem 0.4rem' }}>Join Merge (⊔)</th>
                      <th style={{ textAlign: 'left', padding: '0.22rem 0.4rem' }}>Concrete Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CRDT_EXAMPLES.map((c, idx) => (
                      <tr
                        key={c.name}
                        style={{
                          borderBottom: idx < CRDT_EXAMPLES.length - 1 ? '1px solid var(--border)' : 'none',
                        }}
                      >
                        <td className="mono" style={{ padding: '0.24rem 0.4rem', fontWeight: 700, color: 'var(--text)' }}>
                          {c.name}
                        </td>
                        <td style={{ padding: '0.24rem 0.4rem', color: 'var(--text-secondary)' }}>{c.state}</td>
                        <td style={{ padding: '0.24rem 0.4rem', color: 'var(--ok)' }}>{c.merge}</td>
                        <td className="mono" style={{ padding: '0.24rem 0.4rem', fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                          {c.example}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why ACI Neutralizes Networks</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Shapiro et al. (2011) proved Strong Eventual Consistency when states form a{' '}
                      <strong>Join-Semilattice</strong> <MathFormula tex="(S, \sqcup)" />: <strong>Associativity</strong>{' '}
                      handles arbitrary grouping, <strong>Commutativity</strong> handles packet reordering, and{' '}
                      <strong>Idempotence</strong> (<MathFormula tex="x \sqcup x = x" />) handles duplicate retries!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Production DBs &amp; CALM Theorem
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Redis Enterprise</strong>, <strong>Riak</strong>, <strong>Automerge</strong>, and{' '}
                      <strong>Yjs</strong> replicate collaborative docs and counters via CRDT lattices without locks.
                      The <strong>CALM Theorem</strong> (Hellerstein &amp; Alvaro, 2020) proves monotone programs over
                      lattices need zero distributed coordination!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Compiler SSA Lattices (SCCP)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Wegman &amp; Zadeck’s (1991) <strong>Sparse Conditional Constant Propagation (SCCP)</strong>—used
                      in LLVM and JVM HotSpot—joins Static Single Assignment (SSA) <MathFormula tex="\phi" />-nodes over
                      the height-2 constant lattice, while Rust’s borrow checker solves liveness over subset lattices!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Conflict-Free Replicated Data Type (CRDT)</strong> is a data structure copied across multiple
                servers that can accept edits independently—even offline!—and later merge automatically with zero
                conflicts. Notice why a <em>Join-Semilattice</em> is enough: replicas only ever merge upward using{' '}
                <MathFormula tex="\sqcup" />; they never need a meet <MathFormula tex="\sqcap" />.
              </p>
              <p>
                Walk through the four classic CRDTs in the table. A <strong>G-Set</strong> simply unions two sets. A{' '}
                <strong>PN-Counter</strong> lets counts go both up <em>and</em> down without losing monotonicity by
                keeping two separate grow-only maps: <code>P</code> for increments and <code>N</code> for decrements,
                merging each replica slot with <code>max</code> and subtracting at read time. An <strong>OR-Set</strong>{' '}
                supports deleting and re-adding items by attaching a unique tag to each add so deletes only cancel tags
                they actually saw. And an <strong>LWW-Register</strong> stores one value with a timestamp (plus node ID
                for deterministic tie-breaking).
              </p>
              <p>
                Every single one obeys the three <strong>ACI</strong> laws—directly neutralizing real network chaos:
                arbitrary batching, out-of-order delivery, and duplicate retries!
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
                Time to put every concept from Chapter 3 to work hands-on! For each preset, commit to your prediction on
                Step 0 <em>before</em> clicking Next so your brain actively tests what it knows:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (Divisors D₁₂):</strong> Watch the dashed transitive shortcuts (like{' '}
                  <MathFormula tex="1 \to 4" />) disappear into the clean 7-edge Hasse diagram, then confirm{' '}
                  <MathFormula tex="4 \sqcup 6 = \text{lcm}(4, 6) = 12" /> and{' '}
                  <MathFormula tex="4 \sqcap 6 = \text{gcd}(4, 6) = 2" />.
                </li>
                <li>
                  <strong>Preset 2 (Bowtie &#123;2, 3, 12, 18&#125;):</strong> Notice it IS a valid Poset with linear
                  extension <code>[2, 3, 12, 18]</code>, yet <MathFormula tex="2 \sqcup 3" /> gets stuck between
                  incomparable ceilings <code>12</code> and <code>18</code>!
                </li>
                <li>
                  <strong>Preset 3 (Non-Empty Subsets):</strong> Removing <MathFormula tex="\emptyset" /> breaks the
                  meet <MathFormula tex="\{A\} \sqcap \{B\}" />, leaving a <strong>Join-Semilattice</strong>—still
                  plenty for a G-Set CRDT!
                </li>
                <li>
                  <strong>Preset 4 (Cyclic Deps):</strong> The loop <MathFormula tex="A \to B \to C \to A" /> breaks
                  antisymmetry and stalls Kahn’s queue on step 0.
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
                  label: 'Because tie-breaking breaks associativity/commutativity; S must be a Join-Semilattice with unique x ⊔ y',
                  detail: 'Picking 12 vs. 18 causes permanent divergence; with a unique LUB x ⊔ y obeying ACI (Associative, Commutative, Idempotent), all replicas deterministically converge.',
                },
              ]}
              correctId="d"
              explanation="A Bowtie Poset is completely acyclic (valid Poset with linear extension [2, 3, 12, 18]), yet {2, 3} lacks a unique Least Upper Bound. If replicas tie-break inconsistently or lose associativity/commutativity across 3-way merges, states diverge permanently. Requiring (S, ⊔) to be a Join-Semilattice guarantees a unique, ACI Least Upper Bound for every merge!"
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on finishing Chapter 3! This final check connects all four layers you just built:
                Posets (is the Bowtie acyclic? Yes!), topological sort (can it be linearized? Yes!), lattices (does{' '}
                <MathFormula tex="2 \sqcup 3" /> have a unique ceiling? No!), and CRDTs (why does missing uniqueness
                cause permanent divergence across regions?). You now carry the core set, relation, and order toolkit
                behind databases, compilers, and distributed systems!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
