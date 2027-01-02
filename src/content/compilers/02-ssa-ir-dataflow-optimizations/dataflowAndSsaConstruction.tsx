import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';

function MotivatingDataflowCfgSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="A tiny 4-block Control-Flow Graph asking two concrete compiler questions: which assignment to x can reach return x, and is y = 9 ever read again"
    >
      <defs>
        <marker
          id="comp02-mot-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left panel: 4-block CFG */}
      <rect
        x="14"
        y="10"
        width="438"
        height="222"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="28" y="31" fontSize="11.2" fontWeight="700" fill="var(--text)">
        A. Tiny 4-Block Control-Flow Graph (CFG)
      </text>

      {/* Edges */}
      <line x1="196" y1="84" x2="124" y2="114" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-mot-arr)" />
      <line x1="270" y1="84" x2="342" y2="114" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-mot-arr)" />
      <line x1="124" y1="158" x2="196" y2="180" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-mot-arr)" />
      <line x1="342" y1="158" x2="270" y2="180" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-mot-arr)" />

      {/* Edge labels */}
      <rect x="114" y="88" width="42" height="16" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="135" y="99.5" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">true</text>
      <rect x="310" y="88" width="44" height="16" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="332" y="99.5" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">false</text>

      {/* B0 */}
      <rect x="150" y="42" width="166" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="233" y="59" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B0: d1: x = 0
      </text>
      <text x="233" y="75" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        if (flag) goto B1 else B2
      </text>

      {/* B1 */}
      <rect x="36" y="116" width="162" height="42" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="117" y="133" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B1: d2: x = 1
      </text>
      <text x="117" y="149" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        overwrites x (kills d1!)
      </text>

      {/* B2 */}
      <rect x="268" y="116" width="162" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="349" y="133" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B2: d3: y = 9
      </text>
      <text x="349" y="149" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        y is never read below!
      </text>

      {/* B3 */}
      <rect x="150" y="180" width="166" height="40" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="233" y="197" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B3 (Join Block)
      </text>
      <text x="233" y="212" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        return x;
      </text>

      {/* Right panel: Two everyday compiler questions */}
      <rect
        x="468"
        y="10"
        width="358"
        height="222"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="484" y="31" fontSize="11.2" fontWeight="700" fill="var(--text)">
        B. Two Questions the Compiler Must Answer
      </text>

      <rect x="484" y="46" width="326" height="80" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="498" y="66" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        Q1 (Forward): Which writes reach return x?
      </text>
      <text x="498" y="84" fontSize="9.5" fill="var(--text)">
        • If flag is true: B1 runs, so d2 (x=1) arrives.
      </text>
      <text x="498" y="100" fontSize="9.5" fill="var(--text)">
        • If flag is false: B2 runs, so d1 (x=0) survives.
      </text>
      <text x="498" y="116" fontSize="9.3" fontWeight="700" fill="var(--teal)">
        → Answer: {'{d1, d2}'} (cannot fold x to 1 constant!)
      </text>

      <rect x="484" y="138" width="326" height="80" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="498" y="158" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Q2 (Backward): Is y = 9 still needed at B2?
      </text>
      <text x="498" y="176" fontSize="9.5" fill="var(--text)">
        • Look forward from B2 into B3: only x is read.
      </text>
      <text x="498" y="192" fontSize="9.5" fill="var(--text)">
        • Variable y is dead on EVERY path leaving B2.
      </text>
      <text x="498" y="208" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        → Answer: Dead store! Compiler safely deletes y=9.
      </text>
    </svg>
  );
}

function DataflowLatticeSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Dataflow analysis semilattice Hasse diagram on the left showing Top, singleton constants or definitions, and Bottom, paired with a comparison of Forward May union versus Forward Must intersection confluence on the right"
    >
      <defs>
        <marker
          id="comp02-lat-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left panel: Flat Constant / Set Semilattice */}
      <rect
        x="14"
        y="10"
        width="392"
        height="216"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        A. Monotone Meet Semilattice (Height = 2)
      </text>
      <text x="28" y="48" fontSize="9.6" fill="var(--text-muted)">
        Values move monotonically downward (x ⊓ y ⊑ x, y) until fixed point
      </text>

      {/* Top node */}
      <rect x="115" y="60" width="190" height="32" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="210" y="80" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊤ (Undef / All Exprs)
      </text>

      {/* Middle nodes */}
      <line x1="175" y1="92" x2="96" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />
      <line x1="210" y1="92" x2="210" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />
      <line x1="245" y1="92" x2="324" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />

      <rect x="44" y="120" width="98" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="93" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Const(1)
      </text>

      <rect x="161" y="120" width="98" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="210" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Const(2)
      </text>

      <rect x="278" y="120" width="98" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="327" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Const(k)
      </text>

      {/* Bottom node */}
      <line x1="96" y1="150" x2="175" y2="176" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />
      <line x1="210" y1="150" x2="210" y2="176" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />
      <line x1="324" y1="150" x2="245" y2="176" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />

      <rect x="100" y="178" width="220" height="32" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="210" y="198" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊥ (Overdefined / Non-Const)
      </text>

      {/* Right panel: May vs Must Confluence */}
      <rect
        x="422"
        y="10"
        width="404"
        height="216"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        B. Control-Flow Join Operator (May ∪ vs. Must ∩)
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        Finite lattice height h guarantees termination in O(h · |E|) visits
      </text>

      <rect x="440" y="64" width="368" height="66" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="454" y="84" fontSize="10.6" fontWeight="700" fill="var(--purple)">
        MAY Analysis (Meet = ∪, Top ⊤ = ∅)
      </text>
      <text x="454" y="102" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        IN[B] = ⋃ OUT[P]  (true on AT LEAST ONE path)
      </text>
      <text x="454" y="118" fontSize="9.2" fill="var(--text-secondary)">
        Examples: Reaching Definitions (Forward), Live Variables (Backward)
      </text>

      <rect x="440" y="142" width="368" height="68" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="454" y="162" fontSize="10.6" fontWeight="700" fill="var(--teal)">
        MUST Analysis (Meet = ∩, Top ⊤ = Universal Set U)
      </text>
      <text x="454" y="180" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        IN[B] = ⋂ OUT[P]  (true on ALL incoming paths)
      </text>
      <text x="454" y="196" fontSize="9.2" fill="var(--text-secondary)">
        Examples: Available Expressions, Dominators, Very Busy Exprs
      </text>
    </svg>
  );
}

export function DominanceFrontierPhiSvg() {
  return (
    <svg
      viewBox="0 0 840 316"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three-panel diagram showing a diamond Control-Flow Graph on the left, its Immediate Dominator Tree in the center, and Dominance Frontier DF(B1) equals B3 with minimal phi-node insertion on the right"
    >
      <defs>
        <marker id="comp02-cfg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="comp02-dom-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="comp02-df-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Panel A: CFG */}
      <rect x="12" y="10" width="268" height="296" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        A. Control-Flow Graph (CFG)
      </text>
      <text x="26" y="48" fontSize="9.4" fill="var(--text-muted)">
        x assigned in B0 &amp; B1; B2 reads only
      </text>

      {/* CFG Edges */}
      <line x1="120" y1="100" x2="78" y2="146" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-cfg-arr)" />
      <line x1="172" y1="100" x2="214" y2="146" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-cfg-arr)" />
      <line x1="78" y1="192" x2="120" y2="236" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-cfg-arr)" />
      <line x1="214" y1="192" x2="172" y2="236" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-cfg-arr)" />

      {/* Edge labels clearly outside boxes */}
      <rect x="52" y="114" width="38" height="16" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="71" y="125.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">true</text>
      <rect x="202" y="114" width="40" height="16" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="222" y="125.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">false</text>

      {/* CFG Nodes */}
      <rect x="90" y="60" width="112" height="40" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="146" y="77" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B0: x = 0</text>
      <text x="146" y="92" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">br cond, B1, B2</text>

      <rect x="22" y="148" width="112" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="78" y="166" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B1: x = 1</text>
      <text x="78" y="182" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--warn)">def x (jmp B3)</text>

      <rect x="158" y="148" width="112" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="214" y="166" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B2: y = 9</text>
      <text x="214" y="182" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">no def x (jmp B3)</text>

      <rect x="90" y="238" width="112" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="146" y="256" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B3 (Join)</text>
      <text x="146" y="272" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">ret x</text>

      {/* Panel B: Dominator Tree */}
      <rect x="292" y="10" width="256" height="296" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="306" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Dominator Tree (idom)
      </text>
      <text x="306" y="48" fontSize="9.4" fill="var(--text-muted)">
        d dom n: every entry path hits d before n
      </text>

      <line x1="386" y1="106" x2="344" y2="176" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp02-dom-arr)" />
      <line x1="420" y1="106" x2="420" y2="176" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp02-dom-arr)" />
      <line x1="454" y1="106" x2="496" y2="176" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp02-dom-arr)" />

      <rect x="370" y="66" width="100" height="40" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="420" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B0</text>
      <text x="420" y="99" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">root idom</text>

      <rect x="306" y="178" width="66" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="339" y="196" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B1</text>
      <text x="339" y="210" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">idom:B0</text>

      <rect x="387" y="178" width="66" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="420" y="196" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B2</text>
      <text x="420" y="210" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">idom:B0</text>

      <rect x="468" y="178" width="66" height="40" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="501" y="196" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B3</text>
      <text x="501" y="210" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--purple)">idom:B0</text>

      <rect x="306" y="238" width="228" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="257" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B1 !dom B3  and  B2 !dom B3
      </text>
      <text x="420" y="274" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        B3 sits right where B1&apos;s dominance ends!
      </text>

      {/* Panel C: Dominance Frontier & Minimal Phi */}
      <rect x="560" y="10" width="268" height="296" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="574" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        C. Dominance Frontier &amp; φ-Node
      </text>
      <text x="574" y="48" fontSize="9.4" fill="var(--text-muted)">
        DF(X) = first nodes where X stops dominating
      </text>

      <rect x="574" y="62" width="240" height="82" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="586" y="81" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        DF(B0) = ∅   (dominates all)
      </text>
      <text x="586" y="99" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        DF(B1) = &#123; B3 &#125;
      </text>
      <text x="586" y="114" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (B1 dom pred B3, but B1 !sdom B3)
      </text>
      <text x="586" y="132" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        DF(B2) = &#123; B3 &#125;,  DF(B3) = ∅
      </text>

      <line x1="694" y1="144" x2="694" y2="164" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#comp02-df-arr)" />

      <rect x="574" y="166" width="240" height="124" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="586" y="186" fontSize="10.0" fontWeight="700" fill="var(--ok)">
        Minimal SSA Renaming Result:
      </text>
      <text x="586" y="206" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        B0: x0 = 0; br cond, B1, B2
      </text>
      <text x="586" y="224" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        B1: x1 = 1; jmp B3
      </text>
      <text x="586" y="242" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        B2: y0 = 9; jmp B3
      </text>
      <text x="586" y="260" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        B3: x2 = φ(B1: x1, B2: x0)
      </text>
      <text x="586" y="278" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        &nbsp;&nbsp;&nbsp;&nbsp;ret x2
      </text>
    </svg>
  );
}

function NestedDiamondIdfSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="5-block nested diamond Control-Flow Graph illustrating two-wave Iterated Dominance Frontier phi placement from B2 to B3 and then from B3 to B4"
    >
      <defs>
        <marker id="comp02-idf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="comp02-idf-hi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="816" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
        5-Block Nested Diamond: Why One Pass of DF Is Not Enough (Iterated DF = DF⁺)
      </text>

      {/* Edges */}
      {/* B0 -> B1 (top path) */}
      <line x1="138" y1="86" x2="196" y2="70" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-idf-arr)" />
      {/* B0 -> B4 (bottom outer bypass) */}
      <path d="M 86 114 L 86 164 L 690 164 L 690 116" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#comp02-idf-arr)" />
      <rect x="332" y="154" width="116" height="18" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="166.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">outer skip edge</text>

      {/* B1 -> B2 */}
      <line x1="306" y1="68" x2="362" y2="56" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-idf-arr)" />
      {/* B1 -> B3 (inner bypass) */}
      <line x1="306" y1="82" x2="498" y2="108" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#comp02-idf-arr)" />
      {/* B2 -> B3 (Wave 1 DF!) */}
      <line x1="468" y1="64" x2="508" y2="86" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#comp02-idf-hi)" />
      {/* B3 -> B4 (Wave 2 DF!) */}
      <line x1="604" y1="100" x2="646" y2="100" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#comp02-idf-hi)" />

      {/* Nodes */}
      <rect x="28" y="72" width="110" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="83" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B0: x = 0</text>
      <text x="83" y="105" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--ok)">idom root</text>

      <rect x="198" y="48" width="108" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="252" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B1: test c2</text>
      <text x="252" y="81" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">idom: B0</text>

      <rect x="364" y="36" width="104" height="42" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="416" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B2: x = 5</text>
      <text x="416" y="69" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--warn)">def x (idom:B1)</text>

      <rect x="500" y="78" width="104" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="552" y="96" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B3: φ₁(x)</text>
      <text x="552" y="112" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">Wave 1 (idom:B1)</text>

      <rect x="648" y="72" width="154" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="725" y="90" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B4: φ₂(x); ret x</text>
      <text x="725" y="106" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--purple)">Wave 2 (idom:B0)</text>

      {/* Small callout badges */}
      <text x="498" y="62" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">DF(B2)=&#123;B3&#125;</text>
      <text x="606" y="68" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">DF(B3)=&#123;B4&#125;</text>
    </svg>
  );
}

export const dataflowAndSsaConstructionTopic: Topic = {
  id: 'dataflow-lattices-and-ssa',
  number: '4.1',
  title: 'Dataflow Lattices, Dominators & Minimal SSA Construction',
  summary:
    'Formulate sound compile-time analyses over finite semilattices with GEN/KILL transfer functions and Reverse Postorder (RPO) worklists, then construct minimal Static Single Assignment (SSA) IR via Dominator Trees, Dominance Frontiers, and Block Arguments.',
  status: 'ready',
  sections: [
    {
      id: 'dataflow-lattices-and-worklists',
      number: '4.1.1',
      title: 'Monotone Dataflow Lattices, GEN/KILL & Fixed-Point Worklists',
      depth: 'concept',
      summary:
        'Start from a tiny 4-block CFG motivating problem, learn every dataflow term in plain English, abstract infinite paths onto finite meet semilattices, classify Reaching Definitions vs. Liveness vs. Available Expressions, and prove rapid fixed-point convergence via Reverse Postorder (RPO) worklists.',
      prerequisites: [
        'Chapter 2 Section 2.2.2 (Basic Blocks & Control-Flow Graphs)',
        'Chapter 3 (comp-07-semantic-types-abi: Typed AST & ABI Layout)',
      ],
      terms: [
        'Meet Semilattice',
        'GEN / KILL Transfer Functions',
        'Reaching Definitions & Liveness',
        'Reverse Postorder (RPO) Worklist',
      ],
      slides: [
        {
          id: 'dataflow-motivating-problem',
          title: 'Warm-Up: Two Questions a Compiler Asks on a 4-Block CFG',
          subtitle:
            'Before formulas or lattices, look at the everyday puzzles of reaching assignments and dead stores',
          tag: 'On-Ramp · Motivating Example',
          fragments: 2,
          takeaway:
            'Dataflow analysis simply propagates facts along CFG arrows — forward to ask what happened before here, and backward to ask what will still be used later.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MotivatingDataflowCfgSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Quick CFG Reading Refresher</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>Basic Block</strong> (<code>B0..B3</code>) is a straight-line run of
                      instructions with one entry at the top and one exit at the bottom. A{' '}
                      <strong>Control-Flow Graph (CFG)</strong> connects blocks with directed arrows:
                      in the diagram, <code>B0</code> is a <strong>predecessor</strong> of{' '}
                      <code>B1</code> and <code>B2</code>, while <code>B3</code> is their shared{' '}
                      <strong>successor</strong> (a join block).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Compilers Must Be Conservative
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      At compile time, the compiler usually does <em>not</em> know whether{' '}
                      <code>flag</code> will be <code>true</code> or <code>false</code> at runtime.
                      So it must answer <strong>soundly</strong>: assume either arrow could execute.
                      That is why <code>return x</code> can receive <code>d1</code> OR{' '}
                      <code>d2</code>, whereas <code>y = 9</code> is unused on <em>both</em> exits
                      and can be safely deleted.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the diagram on the left from top to bottom as if you were the CPU:
              </p>
              <ul>
                <li>
                  Execution enters <strong>B0</strong>, writes <code>x = 0</code> (we label this
                  assignment <code>d1</code>), and tests <code>flag</code>.
                </li>
                <li>
                  If <code>flag</code> is <code>true</code>, control takes the left arrow to{' '}
                  <strong>B1</strong> and writes <code>x = 1</code> (label <code>d2</code>). That
                  overwrites <code>x</code>, so <code>d1</code> can no longer reach <code>B3</code>{' '}
                  along this left path.
                </li>
                <li>
                  If <code>flag</code> is <code>false</code>, control takes the right arrow to{' '}
                  <strong>B2</strong> and writes <code>y = 9</code> (label <code>d3</code>). Because{' '}
                  <code>B2</code> never touches <code>x</code>, <code>d1</code> keeps travelling
                  down into <code>B3</code>.
                </li>
                <li>
                  At join block <strong>B3</strong>, both paths reunite and execute{' '}
                  <code>return x;</code>.
                </li>
              </ul>
              <p>
                Now read the two boxes on the right: <strong>Q1</strong> walks <em>forward</em>{' '}
                (in the direction of arrows) to collect which assignments might reach{' '}
                <code>return x</code> — the answer is <code>{'{d1, d2}'}</code>.{' '}
                <strong>Q2</strong> walks <em>backward</em> (against the arrows) from{' '}
                <code>B3</code> back into <code>B2</code> to ask whether anyone still reads{' '}
                <code>y</code> — nobody does, so <code>y = 9</code> is dead code. Every dataflow
                pass in the rest of this section is just a systematic, loop-safe version of Q1 and
                Q2!
              </p>
            </>
          ),
        },
        {
          id: 'dataflow-vocabulary-primer',
          title: 'Plain-English Vocabulary Primer: Every Dataflow Term Decoded',
          subtitle:
            'Keep this single cheat sheet handy — zero outside math textbooks required',
          tag: 'Primer · Zero-Assumption Terms',
          fragments: 0,
          takeaway:
            'A semilattice is just a finite ladder of facts with a rule for merging two branches; monotonicity guarantees every update moves strictly downward until nothing changes.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.8rem' }}>
                <div className="panel-box-title">Lattice &amp; Ordering Intuition</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <li>
                    <strong>Dataflow Analysis:</strong> Computing a summary fact (like which
                    variables are constant or still needed) at the entry and exit of every Basic
                    Block by passing facts along CFG edges.
                  </li>
                  <li>
                    <strong>Partial Order (⊑):</strong> A "more conservative / weaker than" arrow.
                    In sets, think of <code>A ⊆ B</code> (for growing May sets) or{' '}
                    <code>A ⊇ B</code> (for shrinking Must sets). Two unrelated facts like{' '}
                    <code>Const(1)</code> and <code>Const(2)</code> sit side-by-side rather than
                    one above the other.
                  </li>
                  <li>
                    <strong>Meet Operator (⊓):</strong> The rule for combining two incoming facts
                    at a branch merge — taking the greatest common lower bound on the ladder
                    (<code>∪</code> union for May, <code>∩</code> intersection for Must).
                  </li>
                  <li>
                    <strong>Semilattice:</strong> Simply a set of possible facts paired with a Meet
                    operator (<code>⊓</code>) that is commutative, associative, and idempotent
                    (merging a fact with itself changes nothing: <code>x ⊓ x = x</code>).
                  </li>
                  <li>
                    <strong>Top (⊤) &amp; Bottom (⊥):</strong> <strong>⊤</strong> is the most
                    optimistic / neutral starting fact (<code>x ⊓ ⊤ = x</code>). <strong>⊥</strong>{' '}
                    is the safest "could be anything / give up" floor (<code>x ⊓ ⊥ = ⊥</code>).
                  </li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.8rem', borderColor: 'var(--teal-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Execution, Safety &amp; Termination Terms
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <li>
                    <strong>Transfer Function (f_B):</strong> A block&apos;s local effect — takes
                    the fact entering block <code>B</code> and outputs the fact leaving{' '}
                    <code>B</code>.
                  </li>
                  <li>
                    <strong>GEN / KILL:</strong> <code>GEN[B]</code> is the set of facts newly
                    created inside block <code>B</code>; <code>KILL[B]</code> is the set of old
                    facts invalidated (overwritten) inside <code>B</code>.
                  </li>
                  <li>
                    <strong>May vs. Must:</strong> A <strong>May</strong> fact holds on{' '}
                    <em>at least one</em> path (merge with <code>∪</code>). A <strong>Must</strong>{' '}
                    fact holds on <em>every</em> path (merge with <code>∩</code>).
                  </li>
                  <li>
                    <strong>Monotone:</strong> Stronger inputs always produce stronger-or-equal
                    outputs (<code>x ⊑ y ⇒ f(x) ⊑ f(y)</code>). Facts only march one way down the
                    ladder, so loops can never oscillate forever.
                  </li>
                  <li>
                    <strong>Fixed Point:</strong> The stopping state where re-running every block
                    produces the exact same sets as before.
                  </li>
                  <li>
                    <strong>RPO (Reverse Postorder):</strong> Ordering blocks so that, ignoring
                    loop backedges, every predecessor appears <em>before</em> its successors —
                    letting forward facts sweep through in just a couple of passes.
                  </li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                If any symbol on the next slides ever looks abstract, translate it straight back to
                this card! Two quick analogies help cement the symbols:
              </p>
              <ul>
                <li>
                  <strong>Think of <code>⊑</code> as "less certain / more cautious":</strong> On a
                  constant-propagation ladder, knowing <code>x = 1</code> is <em>more specific</em>{' '}
                  than knowing <code>x = ⊥</code> ("x could be any integer"). So{' '}
                  <code>⊥ ⊑ Const(1) ⊑ ⊤</code>. When two paths arrive carrying{' '}
                  <code>Const(1)</code> and <code>Const(2)</code>, their meet{' '}
                  <code>Const(1) ⊓ Const(2) = ⊥</code> drops cautiously to "not a single constant."
                </li>
                <li>
                  <strong>Why "semi"-lattice?</strong> A full lattice defines both a meet (
                  <code>⊓</code>, stepping down) and a join (<code>⊔</code>, stepping up). Dataflow
                  analysis only needs one combining operator to march downhill from <code>⊤</code>{' '}
                  toward <code>⊥</code>, so a meet semilattice is all the math required!
                </li>
                <li>
                  <strong>Idempotent, commutative, associative</strong> just mean branch merging
                  behaves sensibly: merging <code>A</code> with <code>A</code> yields{' '}
                  <code>A</code>, the order of incoming edges at a join block does not matter, and
                  grouping three predecessors as <code>(A ⊓ B) ⊓ C</code> equals{' '}
                  <code>A ⊓ (B ⊓ C)</code>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'why-dataflow-lattices-exist',
          title: 'Why Dataflow Analysis? Abstracting Infinite Paths onto Finite Lattices',
          subtitle:
            'Turning undecidable path enumeration over Control-Flow Graphs (CFGs) into terminating GEN/KILL fixed-point equations',
          tag: 'Concept · Abstract Interpretation',
          fragments: 2,
          takeaway:
            'Because loops create infinitely many runtime paths, compilers collapse path properties onto a finite meet semilattice where GEN/KILL transfer functions converge in bounded steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DataflowLatticeSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. The Path Explosion Problem</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Even a tiny 20-if Control-Flow Graph (<strong>CFG</strong>) has{' '}
                      <span className="mono">2^20</span> paths, and a single loop has infinitely many.
                      Dataflow analysis merges facts at every join node so each Basic Block summarizes
                      all incoming paths in one lattice element.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Soundness via Top (⊤) &amp; Bottom (⊥)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A meet semilattice orders facts from <strong>Top (⊤)</strong> (optimistic /
                      uninitialized) down to <strong>Bottom (⊥)</strong> (safest / overdefined).
                      When transfer functions are <em>monotone</em> over finite lattice height{' '}
                      <span className="mono">h</span>, iterative updates never oscillate and must halt.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels of the diagram above carefully:
              </p>
              <ul>
                <li>
                  <strong>Panel A (left — the Hasse diagram):</strong> Think of this picture as a
                  map of possible knowledge for one variable. At the very top sits{' '}
                  <code>⊤</code> ("unseen / optimistic — no conflicting value yet"). In the middle
                  row sit concrete constants like <code>Const(1)</code>, <code>Const(2)</code>,{' '}
                  <code>Const(k)</code>. At the bottom sits <code>⊥</code> ("overdefined — more than
                  one concrete value could arrive"). The longest downward chain from <code>⊤</code>{' '}
                  to <code>⊥</code> has length <strong>2</strong> (the <em>height</em>{' '}
                  <code>h = 2</code>), so any single variable can change value at most twice!
                </li>
                <li>
                  <strong>Panel B (right — May ∪ vs. Must ∩):</strong> Whenever multiple CFG arrows
                  enter block <code>B</code>, the formula merges every predecessor&apos;s{' '}
                  <code>OUT[P]</code> into <code>IN[B]</code>. A <strong>May</strong> analysis
                  unions them (<code>⋃</code>) because a fact counts if it happens on <em>any</em>{' '}
                  path; its neutral top element is <code>∅</code> because{' '}
                  <code>S ∪ ∅ = S</code>. A <strong>Must</strong> analysis intersects them (
                  <code>⋂</code>) because a fact counts only if it happens on <em>every</em> path;
                  its neutral top element is the Universal Set <code>U</code> (all expressions/nodes)
                  because <code>S ∩ U = S</code>.
                </li>
              </ul>
              <p>
                Gary Kildall (1973) unified seemingly unrelated compiler passes — dead-store
                detection, constant propagation, and common-subexpression elimination — under this
                one framework: <strong>Monotone Dataflow Frameworks</strong>.
              </p>
              <Callout kind="invariant" title="May vs. Must Initialization Trap">
                Never initialize a <strong>MUST</strong> analysis (like Available Expressions or
                Dominators) to <code>∅</code>! In an intersection lattice (<code>∩</code>),{' '}
                <code>∅ ∩ S = ∅</code> poisons every node forever. Always initialize interior nodes
                to the lattice <strong>Top (⊤)</strong> — which is <code>∅</code> for May (
                <code>∪</code>) and the Universal Set <code>U</code> for Must (<code>∩</code>)!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Unified Approach to Global Program Optimization',
              authors: 'Kildall, G. A.',
              venue: 'ACM POPL, pp. 194–206',
              year: 1973,
              note: 'Introduces meet semilattices, monotone transfer functions, and worklist fixed-point convergence.',
            },
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapter 9 presents bitvector GEN/KILL equations and iterative dataflow.',
            },
          ],
          terms: ['Meet Semilattice'],
        },
        {
          id: 'gen-kill-transfer-equations',
          title: 'GEN / KILL Equations: Reaching Definitions, Liveness & Availability',
          subtitle:
            'Deriving the local bitvector transfer function f_B(x) = GEN[B] ∪ (x \\ KILL[B]) across forward and backward analyses',
          tag: 'Concept · Dataflow Equations',
          fragments: 0,
          takeaway:
            'Every classic bitvector dataflow pass shares the same GEN/KILL form; only the traversal direction (Forward vs. Backward) and join operator (∪ vs. ∩) change.',
          visual: (
            <Derivation
              title="Monotone Dataflow Equations Across Canonical Analyses"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Local Bitvector Transfer Law & Monotonicity',
                  tex: 'f_B(x) = \\text{GEN}[B] \\cup (x \\setminus \\text{KILL}[B]), \\qquad x \\sqsubseteq y \\implies f_B(x) \\sqsubseteq f_B(y)',
                  note: 'GEN[B] adds facts newly created inside block B; KILL[B] removes invalidated facts. Because GEN and KILL are constant per block, f_B is monotone and distributive!',
                },
                {
                  label: 'Reaching Definitions (Forward, May ∪, ⊤ = ∅)',
                  tex: '\\text{IN}[B] = \\bigcup_{P \\in \\text{pred}(B)} \\text{OUT}[P], \\qquad \\text{OUT}[B] = \\text{GEN}[B] \\cup (\\text{IN}[B] \\setminus \\text{KILL}[B])',
                  note: 'A definition d: (x = ...) reaches a point if SOME path from d to that point does not overwrite x. Used before SSA or for copy propagation.',
                },
                {
                  label: 'Live Variables (Backward, May ∪, ⊤ = ∅)',
                  tex: '\\text{OUT}[B] = \\bigcup_{S \\in \\text{succ}(B)} \\text{IN}[S], \\qquad \\text{IN}[B] = \\text{USE}[B] \\cup (\\text{OUT}[B] \\setminus \\text{DEF}[B])',
                  note: 'A variable v is live at a point if SOME future path reads v before redefining it. Drives Dead Code Elimination (DCE) and Ch 7 Register Allocation interference graphs.',
                },
                {
                  label: 'Available Expressions (Forward, Must ∩, ⊤ = U)',
                  tex: '\\text{IN}[B] = \\bigcap_{P \\in \\text{pred}(B)} \\text{OUT}[P], \\qquad \\text{OUT}[B] = \\text{E\\_GEN}[B] \\cup (\\text{IN}[B] \\setminus \\text{E\\_KILL}[B])',
                  note: 'An expression (a + b) is available at B only if ALL paths from Entry evaluate (a + b) without subsequently modifying a or b—enabling Common Subexpression Elimination (CSE).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through all four equations one symbol at a time — you can implement each one as
                a single CPU bitwise operation (<code>GEN | (x &amp; ~KILL)</code>) over bit
                arrays:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (General Transfer Law):</strong> Read{' '}
                  <code>x ∖ KILL[B]</code> as "start with incoming facts <code>x</code>, then erase
                  anything block <code>B</code> invalidates." Then <code>∪ GEN[B]</code> adds the
                  fresh facts created inside <code>B</code>. Notice order matters: erasing happens{' '}
                  <em>before</em> adding, so if block <code>B</code> writes <code>x = 1</code>{' '}
                  (killing old <code>x</code> writes and generating the new one), the new write
                  survives!
                </li>
                <li>
                  <strong>Step 2 (Reaching Definitions — Forward, May):</strong>{' '}
                  <code>pred(B)</code> means all blocks with an arrow pointing <em>into</em>{' '}
                  <code>B</code>. Take the union (<code>⋃</code>) of their <code>OUT</code> sets to
                  get <code>IN[B]</code>, then apply <code>GEN/KILL</code> to produce{' '}
                  <code>OUT[B]</code>.
                </li>
                <li>
                  <strong>Step 3 (Live Variables — Backward, May):</strong> Everything flips
                  direction! <code>succ(B)</code> means all blocks with an arrow pointing{' '}
                  <em>out of</em> <code>B</code>. We union their <code>IN</code> sets to get{' '}
                  <code>OUT[B]</code>, remove variables overwritten by <code>B</code> (
                  <code>DEF[B]</code>), and add variables read inside <code>B</code> before any
                  overwrite (<code>USE[B]</code>). If a write <code>x = ...</code> occurs when{' '}
                  <code>x ∉ OUT[B]</code>, that write is dead.
                </li>
                <li>
                  <strong>Step 4 (Available Expressions — Forward, Must):</strong> Because we want
                  to reuse a previously computed expression like <code>a + b</code> safely, it must
                  have been computed on <strong>every</strong> path entering <code>B</code> (
                  <code>⋂</code>). <code>E_GEN[B]</code> holds expressions computed in{' '}
                  <code>B</code> whose operands are not later modified in <code>B</code>;{' '}
                  <code>E_KILL[B]</code> holds all expressions mentioning any variable modified in{' '}
                  <code>B</code>.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd Edition)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley',
              year: 2006,
              note: 'Chapter 9 gives the formal proofs of distributivity, MFP (Maximal Fixed Point) vs. MOP (Meet Over All Paths) equivalence.',
            },
          ],
          terms: ['GEN / KILL Transfer Functions', 'Reaching Definitions & Liveness'],
        },
        {
          id: 'rpo-worklist-convergence',
          title: 'Worklist Fixed-Point Convergence & Reverse Postorder (RPO)',
          subtitle:
            'Why visiting blocks in Reverse Postorder (RPO) makes forward bitvector analyses converge in (loop_depth + 2) sweeps',
          tag: 'Concept · Worklist Execution',
          fragments: 0,
          takeaway:
            'Scheduling forward worklist items in Reverse Postorder (RPO) visits every acyclic predecessor before its successors, restricting extra iterations strictly to loop backedges.',
          visual: (
            <StateTrace
              title="Forward Reaching Definitions Worklist Trace (CFG: B0 → B1 → B2 → B1 loop, B1 → B3)"
              columns={['Block / Queue', 'IN / OUT Bitvectors', 'Worklist Action']}
              steps={[
                {
                  label: 'Init (RPO Order)',
                  status: 'normal',
                  summary:
                    'Compute RPO = [B0, B1, B2, B3]. Initialize all OUT sets to ⊤ = ∅ and enqueue RPO blocks.',
                  state: {
                    'B0 (d1: x=0)': 'IN=∅  →  OUT={d1}',
                    'B1 (hdr, d2: y=1)': 'IN=∅  →  OUT=∅',
                    'B2 (d3: x=x+1)': 'IN=∅  →  OUT=∅',
                    'B3 (exit: ret x)': 'IN=∅  →  OUT=∅',
                    'Worklist': '[ B0, B1, B2, B3 ]',
                  },
                },
                {
                  label: 'Sweep 1: B1 & B2',
                  status: 'normal',
                  summary:
                    'Pop B1: IN={d1}, OUT={d1,d2}. Pop B2: IN={d1,d2}, KILL(x)={d1}, OUT={d2,d3}. Backedge B2→B1 wakes B1!',
                  state: {
                    'B0 (d1: x=0)': 'IN=∅  →  OUT={d1}',
                    'B1 (hdr, d2: y=1)': 'IN={d1}  →  OUT={d1,d2}',
                    'B2 (d3: x=x+1)': 'IN={d1,d2}  →  OUT={d2,d3}',
                    'B3 (exit: ret x)': 'IN={d1,d2}  →  OUT={d1,d2}',
                    'Worklist': '[ B1 ]  (re-queued by B2→B1)',
                  },
                },
                {
                  label: 'Sweep 2: B1 Backedge',
                  status: 'normal',
                  summary:
                    'Re-pop B1: IN = OUT[B0] ∪ OUT[B2] = {d1,d2,d3}. OUT[B1] expands to {d1,d2,d3}, queuing successors B2 and B3.',
                  state: {
                    'B0 (d1: x=0)': 'IN=∅  →  OUT={d1}',
                    'B1 (hdr, d2: y=1)': 'IN={d1,d2,d3}  →  OUT={d1,d2,d3}',
                    'B2 (d3: x=x+1)': 'IN={d1,d2}  →  OUT={d2,d3}',
                    'B3 (exit: ret x)': 'IN={d1,d2}  →  OUT={d1,d2}',
                    'Worklist': '[ B2, B3 ]',
                  },
                },
                {
                  label: 'Fixed Point Reached',
                  status: 'ok',
                  summary:
                    'B2 recomputes OUT={d2,d3} (unchanged -> stops!). B3 computes IN=OUT={d1,d2,d3}. Worklist empty in 2 sweeps.',
                  state: {
                    'B0 (d1: x=0)': 'IN=∅  →  OUT={d1}',
                    'B1 (hdr, d2: y=1)': 'IN={d1,d2,d3}  →  OUT={d1,d2,d3}',
                    'B2 (d3: x=x+1)': 'IN={d1,d2,d3}  →  OUT={d2,d3}',
                    'B3 (exit: ret x)': 'IN={d1,d2,d3}  →  OUT={d1,d2,d3}',
                    'Worklist': '[]  (CONVERGED)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to compute RPO in 10 seconds:</strong> Run a Depth-First Search (DFS)
                from Entry and record each block only when you <em>finish</em> visiting all of its
                outgoing children (that list is <strong>Postorder</strong>). Here, finishing{' '}
                <code>B2</code> and <code>B3</code> before <code>B1</code> before <code>B0</code>{' '}
                gives Postorder <code>[B2, B3, B1, B0]</code>. Reverse that list to get{' '}
                <strong>Reverse Postorder (RPO)</strong>: <code>[B0, B1, B2, B3]</code>!
              </p>
              <p>
                Now click through the four steps of the trace above and verify every row by hand:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Init):</strong> <code>B0</code> defines <code>d1: x=0</code> with
                  no predecessors, so <code>OUT[B0] = {'{d1}'}</code>. Every other block starts at{' '}
                  <code>∅</code>.
                </li>
                <li>
                  <strong>Step 2 (Sweep 1):</strong> Popping <code>B1</code> sees{' '}
                  <code>IN[B1] = OUT[B0] = {'{d1}'}</code>, adds <code>d2: y=1</code>, and produces{' '}
                  <code>OUT[B1] = {'{d1, d2}'}</code>. Next, <code>B2</code> gets{' '}
                  <code>{'{d1, d2}'}</code>, overwrites <code>x</code> (killing <code>d1</code>),
                  and generates <code>d3</code>, so <code>OUT[B2] = {'{d2, d3}'}</code>. Because{' '}
                  <code>OUT[B2]</code> changed, its successor <code>B1</code> (across the loop
                  backedge) gets pushed back onto the worklist!
                </li>
                <li>
                  <strong>Step 3 (Sweep 2):</strong> Re-popping <code>B1</code> unions both
                  predecessors: <code>OUT[B0] ∪ OUT[B2] = {'{d1}'} ∪ {'{d2, d3}'} = {'{d1, d2, d3}'}</code>.
                  Because <code>OUT[B1]</code> grew, both successors <code>B2</code> and{' '}
                  <code>B3</code> are queued.
                </li>
                <li>
                  <strong>Step 4 (Fixed Point):</strong> <code>B2</code> updates its{' '}
                  <code>IN</code> to <code>{'{d1, d2, d3}'}</code>, still kills <code>d1</code>,
                  and outputs the <em>exact same</em> <code>{'{d2, d3}'}</code> — so it does{' '}
                  <strong>not</strong> re-queue <code>B1</code>! <code>B3</code> receives{' '}
                  <code>{'{d1, d2, d3}'}</code>, the worklist empties, and we have proved a fixed
                  point in just 2 sweeps.
                </li>
              </ul>
              <p>
                Without RPO, a chain of 1,000 blocks visited backward can take 1,000 sweeps just to
                carry one bit from <code>B0</code> to <code>B999</code>. Kam &amp; Ullman (1976)
                proved that RPO bounds reducible CFGs to at most <code>d(G) + 2</code> sweeps, where{' '}
                <code>d(G)</code> is the maximum number of loop backedges on any cycle-free path
                (typically 1–3).
              </p>
            </>
          ),
          references: [
            {
              label: 'Global Data Flow Analysis and Iterative Algorithms',
              authors: 'Kam, J. B. & Ullman, J. D.',
              venue: 'Journal of the ACM, 23(1), pp. 158–171',
              year: 1976,
              note: 'Proves the RPO (d + 2) bound for rapid monotone dataflow frameworks.',
            },
          ],
          terms: ['Reverse Postorder (RPO) Worklist'],
        },
        {
          id: 'check-dataflow-lattices',
          title: 'Diagnostic Check: Monotone Lattices, Must vs. May & RPO',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Available Expressions is a Forward Must (∩) analysis initialized to the universal set U (⊤), whereas backward analyses converge fastest in Postorder (reverse RPO).',
          visual: (
            <CheckQuestion
              scenario="A compiler implements two classic bitvector passes over a reducible CFG with a loop backedge: Pass 1 computes Available Expressions (for CSE), and Pass 2 computes Live Variables (for dead-store elimination)."
              prompt="Which initialization and traversal order pairing guarantees both soundness and fast convergence?"
              options={[
                {
                  id: 'a',
                  label: 'Init Available Exprs = ∅ (RPO); init Live Vars = U (Postorder)',
                  detail: 'Both use union (∪) joins so empty sets accumulate expressions along loops.',
                },
                {
                  id: 'b',
                  label: 'Init Available Exprs = U (RPO); init Live Vars = ∅ (Postorder)',
                  detail: 'Must-intersection starts at top U; backward liveness walks Postorder.',
                },
                {
                  id: 'c',
                  label: 'Init Available Exprs = ∅ (Postorder); init Live Vars = U (RPO)',
                  detail: 'Intersection (∩) starts empty and propagates backward from return blocks.',
                },
                {
                  id: 'd',
                  label: 'Init Available Exprs = U (Postorder); init Live Vars = ∅ (RPO)',
                  detail: 'Backward liveness tracks definitions forward from the entry block.',
                },
              ]}
              correctId="b"
              explanation="Available Expressions is a Forward MUST (∩) analysis: initializing interior blocks to ∅ would cause (∅ ∩ S) = ∅ forever, so it must start at ⊤ = U and walk forward in Reverse Postorder (RPO). Live Variables is a Backward MAY (∪) analysis, so it starts at ⊤ = ∅ and flows backward in Postorder."
            />
          ),
          notes: (
            <>
              <p>
                Check your reasoning against both axes for each pass — <strong>Direction</strong>{' '}
                (determines traversal order) and <strong>May vs. Must</strong> (determines Top{' '}
                <code>⊤</code> initialization):
              </p>
              <ul>
                <li>
                  <strong>Pass 1 (Available Expressions):</strong> Flows <em>forward</em> (use{' '}
                  <strong>RPO</strong>) and requires <em>every</em> path (Must, <code>∩</code>), so
                  Top is <code>U</code>. Options A and C poison every intersection with{' '}
                  <code>∅</code>; Option D walks backward!
                </li>
                <li>
                  <strong>Pass 2 (Live Variables):</strong> Flows <em>backward</em> from uses back
                  to definitions (use <strong>Postorder</strong>, which visits successors before
                  predecessors!) and asks whether <em>some</em> path reads the variable (May,{' '}
                  <code>∪</code>), so Top is <code>∅</code>.
                </li>
              </ul>
              <p>
                Classic bitvector dataflow works wonderfully, yet every pass repeats dense{' '}
                <code>O(|V| · |Vars|)</code> bit-array scans. Next, Section 4.1.2 introduces{' '}
                <strong>Static Single Assignment (SSA)</strong>, which bakes dataflow links right
                into instruction names!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dominance-and-minimal-ssa',
      number: '4.1.2',
      title: 'SSA vs. Sea of Nodes, Dominance Frontiers & Block Arguments',
      depth: 'mechanism',
      summary:
        'Build zero-assumption intuition for SSA, φ-nodes, Dominator Trees, and Dominance Frontiers; trace a 5-block hand-computed DF + IDF example; contrast SSA, CPS, and Sea-of-Nodes graphs; compute Dominators via Cooper–Harvey–Kennedy; and modernize φ-nodes into MLIR/Cranelift block arguments.',
      prerequisites: ['Section 4.1.1 (Dataflow Lattices & RPO Worklists)'],
      terms: [
        'Static Single Assignment (SSA)',
        'Sea of Nodes',
        'Dominator Tree & Dominance Frontier (DF)',
        'Block Arguments (MLIR / Cranelift)',
      ],
      slides: [
        {
          id: 'ssa-and-dominance-primer',
          title: 'Zero-Assumption Primer: SSA, φ-Nodes, Dominance & Modern IRs',
          subtitle:
            'Every term in plain English before we draw trees or write dominance algorithms',
          tag: 'Primer · SSA & Dominance Terms',
          fragments: 0,
          takeaway:
            'Dominance measures which checkpoint every path must pass through; the Dominance Frontier marks the exact first block where a second path can sneak around that checkpoint.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.8rem' }}>
                <div className="panel-box-title">SSA &amp; Value-Flow Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <li>
                    <strong>Def-Use Chain:</strong> Direct links from each assignment (<em>def</em>)
                    to every instruction that reads that value (<em>use</em>). Without SSA, one read
                    can link to many writes across the CFG.
                  </li>
                  <li>
                    <strong>SSA (Static Single Assignment):</strong> IR rule where every variable
                    name is assigned at <em>exactly one</em> line in the program text (we add
                    subscripts like <code>x0, x1, x2</code>). Now every use points to one unique def!
                  </li>
                  <li>
                    <strong>φ (Phi)-Function:</strong> A conceptual selector placed at the top of a
                    join block — e.g. <code>x2 = φ(B1: x1, B2: x0)</code> picks <code>x1</code> if
                    control arrived from <code>B1</code>, or <code>x0</code> if from{' '}
                    <code>B2</code>.
                  </li>
                  <li>
                    <strong>CPS (Continuation-Passing Style):</strong> Functional-compiler IR where
                    branches are tail calls passing values as arguments to the next block&apos;s
                    function.
                  </li>
                  <li>
                    <strong>Sea of Nodes:</strong> Graph IR without rigid Basic Blocks; pure math
                    nodes float freely while memory/control edges form a thin ordering spine.
                  </li>
                  <li>
                    <strong>Block Arguments (MLIR / Cranelift):</strong> Replaces φ-nodes with
                    function-like parameters on blocks: <code>bb3(%x)</code> jumped to via{' '}
                    <code>jmp bb3(%x1)</code>.
                  </li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.8rem', borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Dominance ("Security Checkpoint") Terms
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <li>
                    <strong>Dominator (d dom n):</strong> Every path from the function Entry to
                    block <code>n</code> <em>must</em> pass through block <code>d</code> (like an
                    airport security gate). Every block trivially dominates itself (
                    <code>n dom n</code>).
                  </li>
                  <li>
                    <strong>Strict Dominator (d sdom n):</strong> <code>d dom n</code> AND{' '}
                    <code>d ≠ n</code> (a strictly earlier checkpoint before arriving at{' '}
                    <code>n</code>).
                  </li>
                  <li>
                    <strong>Immediate Dominator (idom(n)):</strong> The single <em>closest</em>{' '}
                    strict dominator of <code>n</code> — the last mandatory checkpoint right before{' '}
                    <code>n</code>. Every non-entry block has a unique <code>idom</code>.
                  </li>
                  <li>
                    <strong>Dominator Tree:</strong> The tree formed by drawing an edge{' '}
                    <code>idom(n) → n</code> for every block. Entry is the root.
                  </li>
                  <li>
                    <strong>Dominance Frontier (DF(X)):</strong> "Where <code>X</code>&apos;s
                    dominance stops!" Block <code>Y</code> is in <code>DF(X)</code> when{' '}
                    <code>X</code> dominates a predecessor of <code>Y</code>, yet <code>X</code>{' '}
                    does <em>not strictly dominate</em> <code>Y</code> (a bypass edge sneaks into{' '}
                    <code>Y</code>).
                  </li>
                  <li>
                    <strong>Iterated DF (IDF / DF⁺):</strong> Repeating DF lookup until no new
                    blocks appear — because inserting a <code>φ</code> for <code>x</code> counts as
                    a <em>new</em> definition of <code>x</code> that can trigger another{' '}
                    <code>φ</code> downstream!
                  </li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of <strong>dominance</strong> as a hallway checkpoint in a building where
                everyone starts at the front door (<code>Entry</code>). If every single walking
                route to Room <code>n</code> forces you through Room <code>d</code> first, then{' '}
                <code>d dom n</code>.
              </p>
              <p>
                Now ask: <em>"Where does Room <code>X</code>&apos;s control stop?"</em> If you can
                stand inside a room guarded by <code>X</code>, step through one doorway into Room{' '}
                <code>Y</code>, and realize somebody else could have walked into <code>Y</code>{' '}
                through a different door without ever passing <code>X</code> — then{' '}
                <code>Y</code> is right on the border: <code>Y ∈ DF(X)</code>! That border room{' '}
                <code>Y</code> is <em>literally</em> where a variable modified inside <code>X</code>{' '}
                collides with an older value from the bypass path, so that is the exact spot where
                a <code>φ</code>-function belongs.
              </p>
            </>
          ),
        },
        {
          id: 'ssa-cps-and-sea-of-nodes',
          title: 'Static Single Assignment (SSA) vs. CPS & Sea of Nodes',
          subtitle:
            'Giving every value exactly one static definition turns quadratic def-use chains into direct pointer edges',
          tag: 'Mechanism · IR Representation',
          fragments: 2,
          takeaway:
            'Static Single Assignment (SSA) encodes Reaching Definitions directly in value names—turning O(V · E) global scans into O(1) def-use pointer lookups, while Sea of Nodes drops rigid Basic Blocks altogether.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="From Mutable CFG Variables to Static Single Assignment (SSA) IR"
                filename="ir_ssa_compare.c"
                language="c"
                code={`// 1. Pre-SSA Mutable CFG: x is reassigned 3 times
B0: x = 1;  y = x + 2;  if (cond) goto B1 else goto B2;
B1: x = 10; goto B3;
B2: x = 20; goto B3;
B3: z = x + y;  return z;

// 2. Static Single Assignment (SSA): 1 def per name!
B0: x0 = 1;  y0 = x0 + 2;  br cond, B1, B2
B1: x1 = 10; jmp B3
B2: x2 = 20; jmp B3
B3: x3 = phi(B1: x1, B2: x2);  z0 = x3 + y0;  ret z0`}
                steps={[
                  {
                    title: 'Mutable CFG Ambiguity',
                    lines: [2, 3, 4, 5],
                    tag: 'Pre-SSA',
                    explanation:
                      'In pre-SSA IR, variable x has three separate assignments. To optimize B3 (z = x + y), every pass must re-run Reaching Definitions across all predecessors.',
                  },
                  {
                    title: 'Single Static Definition Rule',
                    lines: [8, 9, 10],
                    tag: 'SSA Invariant',
                    explanation:
                      'In Static Single Assignment (SSA), every virtual register (x0, x1, x2, y0) has exactly ONE assignment site in the entire function. y0 = x0 + 2 folds to 3 immediately!',
                  },
                  {
                    title: 'The φ (Phi) Merge Node',
                    lines: [11],
                    tag: 'Control Merge',
                    explanation:
                      'At join block B3, a φ-instruction selects x1 if control arrived from B1 or x2 if control arrived from B2—evaluating simultaneously at the top of B3.',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Sea of Nodes (Click &apos;95 / C2 / V8 TurboFan)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Eliminates Basic Blocks during middle-end optimization: arithmetic nodes float
                      freely on pure data edges while memory/control tokens form a thin spine—making
                      Global Code Motion (GCM) automatic, at the cost of complex CFG re-scheduling.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Continuation-Passing Style (CPS) vs. CFG-SSA
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Continuation-Passing Style (CPS)</strong> represents jumps as tail
                      calls passing values as parameters to continuation functions—mathematically
                      isomorphic to SSA with block arguments, though industrial backends (LLVM,
                      Cranelift) favor flat CFG-SSA for fast linear array indexing.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two snippets line by line:
              </p>
              <ul>
                <li>
                  <strong>Lines 2–5 (Pre-SSA):</strong> The name <code>x</code> is recycled three
                  different times (<code>1</code>, <code>10</code>, <code>20</code>). Any pass
                  reading <code>z = x + y</code> in <code>B3</code> has to run a graph search to
                  rediscover which writes to <code>x</code> can reach <code>B3</code>.
                </li>
                <li>
                  <strong>Lines 8–11 (SSA):</strong> Notice that <em>static</em> means "one line in
                  the program text" — inside a loop, a single SSA instruction like{' '}
                  <code>i1 = i0 + 1</code> can still execute millions of times dynamically, producing
                  a fresh value on each iteration. Because <code>x0</code> is defined only once,{' '}
                  <code>y0 = x0 + 2</code> immediately knows <code>x0</code> is <code>1</code> and
                  folds to <code>3</code>!
                </li>
                <li>
                  <strong>Why the two boxes below matter:</strong> Nearly every production compiler
                  uses SSA, yet they organize the graph differently. <strong>Sea of Nodes</strong>{' '}
                  (used in HotSpot C2 and V8 TurboFan) frees pure math instructions from Basic
                  Blocks so they can slide to the least-executed spot automatically — though
                  putting them back into legal Basic Blocks for code generation is tricky.{' '}
                  <strong>CPS</strong> treats every Basic Block as a function that never returns;
                  jumping to <code>B3</code> with <code>x1</code> is literally calling{' '}
                  <code>B3(x1)</code>!
                </li>
              </ul>
              <p>
                Formally, SSA lowers def-use chains from <code>O(V · E)</code> to{' '}
                <code>O(V + E)</code> and enforces one golden invariant: <strong>every definition
                strictly dominates all of its non-φ uses</strong>! (For a <code>φ</code> input{' '}
                <code>B1: x1</code>, the definition only needs to dominate predecessor{' '}
                <code>B1</code>&apos;s exit — not <code>B3</code> itself.)
              </p>
            </>
          ),
          references: [
            {
              label: 'A Simple Graph-Based Intermediate Representation',
              authors: 'Click, C. & Paleczny, M.',
              venue: 'ACM SIGPLAN Notices (IR Workshop), 30(3), pp. 35–49',
              year: 1995,
              note: 'Introduces the Sea-of-Nodes IR used in HotSpot C2 and V8 TurboFan.',
            },
            {
              label: 'Efficiently Computing Static Single Assignment Form and the Control Dependence Graph',
              authors: 'Cytron, R., Ferrante, J., Rosen, B. K., Wegman, M. N., & Zadeck, F. K.',
              venue: 'ACM TOPLAS, 13(4), pp. 451–490',
              year: 1991,
              note: 'Foundational minimal SSA construction via Dominance Frontiers.',
            },
          ],
          terms: ['Static Single Assignment (SSA)', 'Sea of Nodes'],
        },
        {
          id: 'dominator-trees-dominance-frontiers',
          title: 'Dominator Trees & Dominance Frontiers (DF)',
          subtitle:
            'Locating the exact blocks where a definition’s dominance ends and a φ-node becomes mandatory',
          tag: 'Mechanism · Minimal φ Placement',
          fragments: 0,
          takeaway:
            'Block Y lies in Dominance Frontier DF(X) iff X dominates a predecessor of Y without strictly dominating Y—pinpointing the exact minimal set of blocks requiring φ-nodes.',
          visual: <DominanceFrontierPhiSvg />,
          notes: (
            <>
              <p>
                Read all three panels from left to right:
              </p>
              <ul>
                <li>
                  <strong>Panel A (CFG):</strong> <code>B0</code> initializes <code>x = 0</code>,
                  then branches to <code>B1</code> (which redefines <code>x = 1</code>) or{' '}
                  <code>B2</code> (which leaves <code>x</code> alone and only sets{' '}
                  <code>y = 9</code>). Both branches join at <code>B3</code> and return{' '}
                  <code>x</code>.
                </li>
                <li>
                  <strong>Panel B (Dominator Tree):</strong> Every path from Entry reaches{' '}
                  <code>B0</code> before <code>B1</code>, <code>B2</code>, or <code>B3</code>, so{' '}
                  <code>idom(B1) = idom(B2) = idom(B3) = B0</code> — a flat star-shaped tree!
                  Crucially, <code>B1</code> does <em>not</em> dominate <code>B3</code> because
                  execution can bypass <code>B1</code> through <code>B2</code>.
                </li>
                <li>
                  <strong>Panel C (DF &amp; Minimal φ):</strong> Check the DF rule for{' '}
                  <code>X = B1</code> and <code>Y = B3</code>: does <code>B1</code> dominate a
                  predecessor of <code>B3</code>? Yes — <code>B1</code> dominates itself, and{' '}
                  <code>B1</code> is a predecessor of <code>B3</code>! Does <code>B1</code>{' '}
                  <em>strictly</em> dominate <code>B3</code>? No! So <code>B3 ∈ DF(B1)</code>, and
                  we place exactly one <code>φ</code>-node in <code>B3</code>:{' '}
                  <code>x2 = φ(B1: x1, B2: x0)</code>. Notice <code>y</code> gets <em>no</em>{' '}
                  <code>φ</code> because <code>y</code> is not even used in <code>B3</code> (and
                  even in minimal SSA, if <code>y</code> were only assigned in <code>B2</code>,
                  it would only appear in <code>DF(B2) = {'{B3}'}</code>).
                </li>
              </ul>
              <Callout kind="production" title="Minimal vs. Pruned vs. Semi-Pruned SSA">
                Minimal SSA still inserts a <code>φ</code> if <code>x</code> is dead after the
                join. Production compilers compute <strong>Pruned SSA</strong> (skipping{' '}
                <code>φ</code> if <code>x ∉ LiveIn(Y)</code>) or Briggs&apos;s{' '}
                <strong>Semi-Pruned SSA</strong> (only inserting <code>φ</code> for variables live
                across at least one block boundary — avoiding full liveness analysis).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Fast Algorithm for Finding Dominators in a Flowgraph',
              authors: 'Lengauer, T. & Tarjan, R. E.',
              venue: 'ACM TOPLAS, 1(1), pp. 121–141',
              year: 1979,
              note: 'Near-linear O(E α(E)) dominator tree construction via DFS spanning trees and link-eval.',
            },
            {
              label: 'Efficiently Computing Static Single Assignment Form and the Control Dependence Graph',
              authors: 'Cytron, R., Ferrante, J., Rosen, B. K., Wegman, M. N., & Zadeck, F. K.',
              venue: 'ACM TOPLAS, 13(4), pp. 451–490',
              year: 1991,
              note: 'Defines Dominance Frontiers and O(N) minimal φ-placement + DFS variable renaming.',
            },
          ],
          terms: ['Dominator Tree & Dominance Frontier (DF)'],
        },
        {
          id: 'dominance-frontier-worked-example',
          title: 'Worked Hand Calculation: 5-Block DF & Iterated DF (DF⁺)',
          subtitle:
            'Tracing dom(n), idom(n), DF(n), and two-wave φ-placement by hand on a nested diamond CFG',
          tag: 'Worked Trace · Hand Computation',
          fragments: 0,
          takeaway:
            'Inserting a φ-node in B3 creates a brand-new definition of x inside B3, so the IDF worklist must re-check DF(B3) and place a second φ-node in B4!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <NestedDiamondIdfSvg />
              <StateTrace
                title="Hand Trace: Computing dom → idom → DF → Iterated DF (IDF) for x defined in {B0, B2}"
                columns={['Block / Set', 'Computed Result', 'Step Rationale']}
                steps={[
                  {
                    label: '1. Find dom(n)',
                    status: 'normal',
                    summary:
                      'List every block guaranteed to appear on ALL paths from Entry B0 to block n.',
                    state: {
                      'dom(B0)': '{ B0 }',
                      'dom(B1)': '{ B0, B1 }',
                      'dom(B2)': '{ B0, B1, B2 }',
                      'dom(B3)': '{ B0, B1, B3 }  (bypass B1→B3 skips B2)',
                      'dom(B4)': '{ B0, B4 }  (outer skip B0→B4 skips B1,B2,B3)',
                    },
                  },
                  {
                    label: '2. Extract idom(n)',
                    status: 'normal',
                    summary:
                      'Drop n itself from dom(n) and pick the closest remaining dominator.',
                    state: {
                      'idom(B0)': '—  (Entry root)',
                      'idom(B1)': 'B0',
                      'idom(B2)': 'B1',
                      'idom(B3)': 'B1  (NOT B2!)',
                      'idom(B4)': 'B0  (NOT B3!)',
                    },
                  },
                  {
                    label: '3. Compute DF(n)',
                    status: 'normal',
                    summary:
                      'Only join blocks (B3 and B4) have ≥ 2 predecessors. Walk each predecessor up until hitting idom(join).',
                    state: {
                      'Join B3, pred B2': 'B2 ≠ idom(B3)=B1 → DF(B2) ∪= {B3}',
                      'Join B3, pred B1': 'B1 == idom(B3)=B1 → stop!',
                      'Join B4, pred B3': 'B3 ≠ idom(B4)=B0 → DF(B3) ∪= {B4}; step to B1',
                      '  runner hits B1': 'B1 ≠ idom(B4)=B0 → DF(B1) ∪= {B4}; step to B0 (stop)',
                      'Summary DF sets': 'DF(B2)={B3}, DF(B3)={B4}, DF(B1)={B4}',
                    },
                  },
                  {
                    label: '4. Iterated DF Worklist',
                    status: 'ok',
                    summary:
                      'Start worklist with Defs(x)={B0, B2}. Wave 1 places φ₁ in B3; Wave 2 treats B3 as a new def and places φ₂ in B4!',
                    state: {
                      'Init Worklist': '[ B0, B2 ]  (initial defs of x)',
                      'Pop B0': 'DF(B0) = ∅ → nothing added',
                      'Pop B2 (Wave 1)': 'DF(B2) = {B3} → insert φ₁ in B3, push B3!',
                      'Pop B3 (Wave 2)': 'DF(B3) = {B4} → insert φ₂ in B4, push B4!',
                      'Pop B4 (Done)': 'DF(B4) = ∅ → IDF = { B3, B4 }!',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                This 5-block CFG reveals the single most common bug students make when constructing
                SSA by hand: computing <code>DF(B2) = {'{B3}'}</code>, placing a <code>φ</code> in{' '}
                <code>B3</code>, and <em>forgetting</em> about <code>B4</code>!
              </p>
              <ul>
                <li>
                  <strong>Why the outer skip edge matters:</strong> Because <code>B0</code> can jump
                  straight to <code>B4</code>, <code>B3</code> does <em>not</em> dominate{' '}
                  <code>B4</code>. So at <code>B4</code>, the value <code>x = 0</code> from{' '}
                  <code>B0</code> collides with the merged value <code>φ₁(x)</code> coming out of{' '}
                  <code>B3</code>.
                </li>
                <li>
                  <strong>Watch Step 3 closely:</strong> When we examine join block <code>B4</code>{' '}
                  from predecessor <code>B3</code>, we add <code>B4</code> to <code>DF(B3)</code>,
                  then jump up the Dominator Tree to <code>idom(B3) = B1</code>! Since{' '}
                  <code>B1 ≠ idom(B4) = B0</code>, we also add <code>B4</code> to{' '}
                  <code>DF(B1)</code> before finally stopping at <code>B0</code>. (That means if{' '}
                  <code>B1</code> had assigned <code>x</code>, <code>B4</code> would get a{' '}
                  <code>φ</code> directly from <code>DF(B1)</code> even without <code>B2</code>.)
                </li>
                <li>
                  <strong>Watch Step 4 (the IDF worklist):</strong> Placing <code>φ₁</code> in{' '}
                  <code>B3</code> creates a brand-new assignment to <code>x</code> inside{' '}
                  <code>B3</code>, so the algorithm pushes <code>B3</code> onto the worklist (using
                  a <code>hasPhi</code> set so each block is processed at most once). Popping{' '}
                  <code>B3</code> finds <code>DF(B3) = {'{B4}'}</code> and inserts <code>φ₂</code>{' '}
                  in <code>B4</code>!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'cooper-harvey-kennedy-and-block-args',
          title: 'Cooper–Harvey–Kennedy idom() & Block Arguments (MLIR / Cranelift)',
          subtitle:
            'Computing dominators & frontiers cleanly in 20 lines, and why modern IRs replace φ-nodes with explicit Basic Block parameters',
          tag: 'Mechanism · Production SSA Construction',
          fragments: 2,
          takeaway:
            'Cooper–Harvey–Kennedy computes idom via two-finger RPO tree walks faster in practice than Lengauer–Tarjan, while MLIR/Cranelift block arguments eliminate awkward φ-placement invariants.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Cooper–Harvey–Kennedy (2001): Fast Iterative idom & Dominance Frontier"
                filename="dominance_chk.py"
                language="python"
                code={`def intersect(b1, b2, idom, rpo_num):
    while b1 != b2:
        while rpo_num[b1] > rpo_num[b2]: b1 = idom[b1]
        while rpo_num[b2] > rpo_num[b1]: b2 = idom[b2]
    return b1

# 1. Iterative Dominators (in Reverse Postorder)
for b in rpo_blocks_excluding_entry:
    new_idom = first_processed_pred(b)
    for p in preds[b]:
        if idom[p] is not None:
            new_idom = intersect(p, new_idom, idom, rpo_num)
    if idom[b] != new_idom: idom[b] = new_idom; changed = True

# 2. Dominance Frontiers (walk up from each join predecessor)
for b in join_blocks:  # len(preds[b]) >= 2
    for p in preds[b]:
        runner = p
        while runner != idom[b]:
            DF[runner].add(b); runner = idom[runner]`}
                steps={[
                  {
                    title: 'Two-Finger Dominator Intersection',
                    lines: [1, 2, 3, 4, 5],
                    tag: 'LCA in DomTree',
                    explanation:
                      'Because every ancestor in the Dominator Tree has a strictly smaller RPO index, walking the deeper finger upward until b1 == b2 computes their Lowest Common Ancestor (LCA) in O(depth) with zero heap allocations!',
                  },
                  {
                    title: 'Iterative idom Fixed-Point',
                    lines: [8, 9, 10, 11, 12, 13],
                    tag: '2.5x Faster in Practice',
                    explanation:
                      'Despite O(N^2) worst-case theory, Cooper–Harvey–Kennedy beats Lengauer–Tarjan on real CFGs (<30k blocks) because dense array indexing stays inside L1 cache.',
                  },
                  {
                    title: 'Direct Dominance Frontier Walk',
                    lines: [16, 17, 18, 19, 20],
                    tag: 'DF[runner] ∪= {b}',
                    explanation:
                      'At every join block b, start a runner at each predecessor p and walk upward via idom until hitting idom[b]. Every visited runner cannot strictly dominate b, so b ∈ DF[runner]!',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Block Arguments (MLIR / Cranelift / Swift SIL)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Classic <code>φ</code>-nodes awkwardly sit inside block <code>B3</code> while
                      referencing values live on incoming edges. <strong>Multi-Level Intermediate
                      Representation (MLIR)</strong> and Cranelift turn <code>B3</code> into{' '}
                      <code>bb3(%x3: i32)</code> and pass values directly at branch sites:{' '}
                      <code>br cond, bb1, bb2</code> / <code>jmp bb3(%x1)</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      SSA Destruction &amp; Critical Edge Splitting
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      CPUs have no <code>φ</code> instruction! Lowering out of SSA places parallel
                      copies on incoming edges. If edge <code>B0→B3</code> is a{' '}
                      <strong>critical edge</strong> (source has &gt;1 exit and target has &gt;1
                      entry), lowering splits it with an empty trampoline block to hold the copy,
                      and orders cycles (<code>x←y, y←x</code>) using a temporary scratch register.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 20-line Python implementation like a debugger:
              </p>
              <ul>
                <li>
                  <strong>Lines 1–5 (<code>intersect</code>):</strong> Imagine two fingers pointing
                  at blocks <code>b1</code> and <code>b2</code> in the partially built Dominator
                  Tree. Because every parent strictly precedes its children in Reverse Postorder
                  (smaller <code>rpo_num</code>), whichever finger has the <em>larger</em>{' '}
                  <code>rpo_num</code> is lower down in the tree — so we step it upward to its{' '}
                  <code>idom</code>. When both fingers land on the same block, we found their{' '}
                  <strong>Lowest Common Ancestor (LCA)</strong>!
                </li>
                <li>
                  <strong>Lines 8–13 (Outer loop):</strong> Wait — in real code, you wrap lines
                  8–13 in <code>while changed:</code> (starting with <code>idom[entry] = entry</code>
                  and <code>changed = False</code> each sweep) until a full RPO pass makes zero
                  updates.
                </li>
                <li>
                  <strong>Lines 16–20 (Frontier walk):</strong> Only blocks with{' '}
                  <code>len(preds[b]) &gt;= 2</code> can ever sit inside someone&apos;s Dominance
                  Frontier (a single-predecessor block is always strictly dominated by its lone
                  predecessor!). Starting at each <code>p</code> and climbing{' '}
                  <code>runner = idom[runner]</code> until reaching <code>idom[b]</code> visits
                  every node that dominates <code>p</code> without strictly dominating{' '}
                  <code>b</code> — matching the exact 5-block hand trace you just did!
                </li>
              </ul>
              <p>
                And look at the two cards below: <strong>Block Arguments</strong> eliminate the
                classic "φ-nodes aren&apos;t real instructions" quirk because block parameters are
                defined at entry just like function parameters, while parallel copy semantics on{' '}
                <code>jmp bb3(%a, %b)</code> prevent accidentally overwriting <code>%a</code>{' '}
                before reading it (the <em>lost-copy</em> and <em>swap-cycle</em> bugs during SSA
                destruction).
              </p>
            </>
          ),
          references: [
            {
              label: 'A Simple, Fast Dominance Algorithm',
              authors: 'Cooper, K. D., Harvey, T. J., & Kennedy, K.',
              venue: 'Software: Practice and Experience (Rice CS TR-06-33870)',
              year: 2001,
              note: 'Introduces the RPO two-finger intersect() and Dominance Frontier runner walk.',
            },
            {
              label: 'MLIR: Scaling Compiler Infrastructure for Domain Specific Computation',
              authors: 'Lattner, C. et al.',
              venue: 'IEEE/ACM CGO, pp. 2–14',
              year: 2021,
              note: 'Popularizes SSA regions with basic block arguments over traditional φ-instructions.',
            },
          ],
          terms: ['Block Arguments (MLIR / Cranelift)'],
        },
        {
          id: 'check-dominance-frontiers-ssa',
          title: 'Diagnostic Check: Dominance Frontiers, Minimal φ & Block Arguments',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'In Cooper–Harvey–Kennedy, every join predecessor walks upward until idom(join) to populate DF; block arguments push parallel copies onto branch terminators, and critical edges must be split.',
          visual: (
            <CheckQuestion
              scenario="A function has CFG edges Entry -> B1, B1 -> B2, B1 -> B3, B2 -> B3, and a variable x is defined in Entry and B2 (not B1 or B3). Both B1->B3 (if false) and B2->B3 merge at B3."
              prompt="Which block receives a minimal φ-node for x, and what must happen on edge B1 -> B3 if SSA destruction inserts a copy there?"
              options={[
                {
                  id: 'a',
                  label: 'B1 gets the φ-node; B1 -> B3 places the copy inside B1 before its branch',
                  detail: 'Placing the copy in B1 works because B1 only jumps along a single outgoing edge.',
                },
                {
                  id: 'b',
                  label: 'B2 gets the φ-node; B1 -> B3 places the copy at the top of join block B3',
                  detail: 'Join block B3 executes the copy unconditionally regardless of predecessor.',
                },
                {
                  id: 'c',
                  label: 'B3 gets the φ-node; critical edge B1 -> B3 is split to hold the copy safely',
                  detail: 'B1 has 2 successors and B3 has 2 predecessors, so copy placement requires a trampoline.',
                },
                {
                  id: 'd',
                  label: 'Entry gets the φ-node; B1 -> B3 deletes edge B2 -> B3 via Dominance Frontiers',
                  detail: 'Entry dominates all blocks so it merges future redefinitions at function start.',
                },
              ]}
              correctId="c"
              explanation="B1 dominates B2 and both reach B3, so idom(B3) = B1; walking up from B2 to idom(B3)=B1 places B3 in DF(B2), inserting x_phi = φ(B1: x0, B2: x1) in B3. During SSA destruction, edge B1 -> B3 is a critical edge (B1 has 2 outgoing edges; B3 has 2 incoming edges): putting the copy in B1 would corrupt B1->B2, and putting it in B3 would corrupt B2->B3, so the compiler splits B1 -> B3 with a trampoline block."
            />
          ),
          notes: (
            <>
              <p>
                Trace both halves of the question carefully:
              </p>
              <ul>
                <li>
                  <strong>Half 1 (Where does φ go?):</strong> Sketch the arrows:{' '}
                  <code>Entry → B1</code>, then <code>B1</code> splits to <code>B2</code> and{' '}
                  <code>B3</code>, and <code>B2 → B3</code>. That means <code>B1</code> is a
                  checkpoint every path hits before <code>B3</code>, so <code>idom(B3) = B1</code>.
                  Running the frontier walk on join <code>B3</code> from predecessor{' '}
                  <code>B2</code> stops at <code>B1</code>, adding <code>B3</code> to{' '}
                  <code>DF(B2)</code>. Since <code>x</code> is defined in <code>B2</code>,{' '}
                  <strong>B3</strong> gets the single <code>φ</code>-node.
                </li>
                <li>
                  <strong>Half 2 (Why split edge B1 → B3?):</strong> When converting{' '}
                  <code>x_phi = φ(B1: x0, B2: x1)</code> into real machine moves, the compiler
                  needs to execute <code>x_phi = x0</code> <em>only</em> when taking{' '}
                  <code>B1 → B3</code>. Putting it at the end of <code>B1</code> would also run it
                  on <code>B1 → B2</code>; putting it at the top of <code>B3</code> would overwrite{' '}
                  <code>x1</code> arriving from <code>B2 → B3</code>! Inserting an empty trampoline
                  block on the edge <code>B1 → T → B3</code> gives the move a safe home.
                </li>
              </ul>
              <p>
                With CFG blocks converted into minimal SSA form, Topic 4.2 unlocks the powerhouse
                middle-end passes that turn naive IR into tight, vectorized machine-ready code.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
