import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function ComplexityLandscapeSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Complexity class landscape showing P inside the intersection of NP and co-NP, NP-Complete at the top of NP, and NP-Hard above NP, alongside the polynomial-time verifier machine"
    >
      <defs>
        <marker
          id="algo10-comp-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="212"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Decision Complexity Classes (Assuming P ≠ NP) &amp; Polynomial-Time Verifier Model
      </text>

      {/* Left: Class Hierarchy */}
      <rect x="24" y="46" width="420" height="158" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="234" y="66" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Structural Map: P, NP, co-NP, NP-Hard &amp; NP-Complete
      </text>

      <rect x="44" y="78" width="180" height="114" rx="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="134" y="96" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        NP (Yes-Certificates)
      </text>

      <rect x="148" y="106" width="160" height="86" rx="14" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="266" y="124" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        co-NP (No-Proofs)
      </text>

      <rect x="158" y="142" width="60" height="40" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="188" y="166" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P
      </text>

      <rect x="44" y="112" width="96" height="36" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="92" y="134" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        NP-Complete
      </text>

      <rect x="322" y="84" width="108" height="98" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="376" y="108" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        NP-Hard
      </text>
      <text x="376" y="128" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All NP reduce
      </text>
      <text x="376" y="144" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        here (need not
      </text>
      <text x="376" y="160" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        be inside NP!)
      </text>

      {/* Right: Verifier */}
      <rect x="460" y="46" width="354" height="158" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="637" y="66" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Polynomial-Time Verifier Definition of NP
      </text>

      <rect x="478" y="82" width="126" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="541" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Input x (|x| = n)
      </text>
      <text x="541" y="116" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e.g., 3-SAT formula
      </text>

      <rect x="478" y="136" width="126" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="541" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Certificate y
      </text>
      <text x="541" y="172" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        |y| ≤ poly(|x|)
      </text>

      <line x1="604" y1="103" x2="646" y2="122" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo10-comp-arr)" />
      <line x1="604" y1="160" x2="646" y2="140" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo10-comp-arr)" />

      <rect x="652" y="96" width="146" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="725" y="118" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Verifier V(x, y)
      </text>
      <text x="725" y="136" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Runs in O(|x|^c)
      </text>
      <text x="725" y="154" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Accepts iff valid
      </text>
    </svg>
  );
}

function CookLevinTableauSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cook-Levin computation tableau encoding T(n) by T(n) Nondeterministic Turing Machine configurations into 2x3 local Conjunctive Normal Form window clauses"
    >
      <defs>
        <marker
          id="algo10-cl-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="210"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Cook–Levin Theorem: Compiling Any Nondeterministic Turing Machine (NTM) Tableau into SAT
      </text>

      {/* Left: T(n) x T(n) Tableau */}
      <rect x="26" y="46" width="384" height="156" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="218" y="66" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        A. T(n) × T(n) Space–Time Tableau (T(n) = n^k)
      </text>

      {[
        { row: 't = 0 (Start)', cells: ['#', 'q₀', 'x₁', 'x₂', '␣', '#'], y: 78, highlight: false },
        { row: 't = 1', cells: ['#', 'a', 'q₁', 'x₂', '␣', '#'], y: 112, highlight: true },
        { row: 't = 2', cells: ['#', 'a', 'b', 'q₂', '␣', '#'], y: 146, highlight: true },
      ].map((r, rIdx) => (
        <g key={r.row}>
          <text x="40" y={r.y + 18} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {r.row}
          </text>
          {r.cells.map((c, cIdx) => {
            const cx = 148 + cIdx * 38;
            const inWindow = rIdx >= 1 && cIdx >= 1 && cIdx <= 3;
            return (
              <g key={`${r.row}-${cIdx}`}>
                <rect
                  x={cx}
                  y={r.y}
                  width="34"
                  height="26"
                  rx="4"
                  fill={inWindow ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                  stroke={inWindow ? 'var(--ok)' : 'var(--border)'}
                  strokeWidth={inWindow ? 1.8 : 1.1}
                />
                <text x={cx + 17} y={r.y + 17} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {c}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <text x="218" y="191" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Highlighted 2 × 3 window enforces local NTM transition δ!
      </text>

      {/* Arrow */}
      <line x1="410" y1="124" x2="452" y2="124" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#algo10-cl-arr)" />
      <text x="431" y="112" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        O(T²)
      </text>

      {/* Right: 4 CNF clause families */}
      <rect x="458" y="46" width="356" height="156" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="636" y="66" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        B. Four Conjunctive Normal Form (CNF) Clause Families
      </text>
      {[
        { lbl: '1. φ_cell: Exactly 1 symbol per cell (i, j)', y: 78 },
        { lbl: '2. φ_start: Row 0 encodes input (q₀, x₁..x_n)', y: 108 },
        { lbl: '3. φ_move: Every 2 × 3 window obeys NTM δ', y: 138 },
        { lbl: '4. φ_accept: q_accept appears in ≥ 1 cell', y: 168 },
      ].map((item) => (
        <g key={item.lbl}>
          <rect x="474" y={item.y} width="324" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="486" y={item.y + 16} fontSize="9.3" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
            {item.lbl}
          </text>
        </g>
      ))}
    </svg>
  );
}

function KarpReductionDirectionSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Polynomial-time Karp reduction mapping from a known NP-Complete problem A to a target problem B preserving Yes and No instances"
    >
      <defs>
        <marker
          id="algo10-karp-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="190"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Polynomial-Time Karp Reduction (A ≤_p B): Proving B is at Least as Hard as Known NP-Complete A
      </text>

      <rect x="28" y="52" width="214" height="122" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="135" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Known NP-Complete A
      </text>
      <rect x="48" y="90" width="174" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="135" y="110" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x ∈ A (YES instance)
      </text>
      <rect x="48" y="130" width="174" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="135" y="150" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        x ∉ A (NO instance)
      </text>

      {/* Mapping f */}
      <line x1="242" y1="106" x2="366" y2="106" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#algo10-karp-arr)" />
      <line x1="242" y1="146" x2="366" y2="146" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#algo10-karp-arr)" />
      <rect x="258" y="64" width="96" height="28" rx="14" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="306" y="82" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        f(x) in O(n^c)
      </text>

      <rect x="372" y="52" width="214" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="479" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Candidate Problem B
      </text>
      <rect x="392" y="90" width="174" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="479" y="110" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        f(x) ∈ B (YES!)
      </text>
      <rect x="392" y="130" width="174" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="479" y="150" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        f(x) ∉ B (NO!)
      </text>

      {/* Pitfall box */}
      <rect x="606" y="52" width="208" height="122" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="710" y="76" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Direction Trap!
      </text>
      <text x="710" y="100" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        A ≤_p B + B ∈ P
      </text>
      <text x="710" y="118" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        ⇒ A ∈ P (Contradiction)
      </text>
      <text x="710" y="144" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        NEVER reduce B ≤_p A
      </text>
      <text x="710" y="160" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (That only shows B ≤ A!)
      </text>
    </svg>
  );
}

function ThreeSatToIsVcSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Gadget reduction from 3-SAT clauses to triangle gadgets in Independent Set with complementary conflict edges, and complement duality to Vertex Cover"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="210"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Reduction Chain: 3-SAT ≤_p Independent Set (IS) ≤_p Vertex Cover (VC)
      </text>

      {/* Left: Clause Triangles */}
      <rect x="24" y="46" width="496" height="158" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="272" y="66" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        Clause 1: (x₁ ∨ ¬x₂ ∨ x₃) ∧ Clause 2: (¬x₁ ∨ x₂ ∨ x₄) — Pick 1 True Literal/Triangle
      </text>

      {/* Triangle 1 */}
      <line x1="120" y1="88" x2="72" y2="164" stroke="var(--accent)" strokeWidth="1.7" />
      <line x1="120" y1="88" x2="168" y2="164" stroke="var(--accent)" strokeWidth="1.7" />
      <line x1="72" y1="164" x2="168" y2="164" stroke="var(--accent)" strokeWidth="1.7" />

      {/* Triangle 2 */}
      <line x1="390" y1="88" x2="342" y2="164" stroke="var(--accent)" strokeWidth="1.7" />
      <line x1="390" y1="88" x2="438" y2="164" stroke="var(--accent)" strokeWidth="1.7" />
      <line x1="342" y1="164" x2="438" y2="164" stroke="var(--accent)" strokeWidth="1.7" />

      {/* Conflict edges */}
      <line x1="120" y1="88" x2="390" y2="88" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
      <line x1="168" y1="164" x2="342" y2="164" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
      <rect x="208" y="75" width="96" height="22" rx="11" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="256" y="90" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        x₁ vs ¬x₁
      </text>
      <rect x="208" y="153" width="96" height="22" rx="11" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="256" y="168" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ¬x₂ vs x₂
      </text>

      {[
        { lbl: 'x₁', x: 120, y: 88, chosen: true },
        { lbl: 'x₃', x: 72, y: 164, chosen: false },
        { lbl: '¬x₂', x: 168, y: 164, chosen: false },
        { lbl: '¬x₁', x: 390, y: 88, chosen: false },
        { lbl: 'x₂', x: 342, y: 164, chosen: true },
        { lbl: 'x₄', x: 438, y: 164, chosen: false },
      ].map((n) => (
        <g key={`${n.lbl}-${n.x}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r="16"
            fill={n.chosen ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
            stroke={n.chosen ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth={n.chosen ? 2 : 1.4}
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}
      <text x="272" y="194" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Independent Set S = {'{x₁, x₂}'} (size m = 2) ⇔ φ satisfiable!
      </text>

      {/* Right: IS <-> VC Duality */}
      <rect x="534" y="46" width="280" height="158" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="674" y="68" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        IS ≤_p VC Complement Duality
      </text>
      <rect x="550" y="84" width="248" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="674" y="104" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        S is an Independent Set
      </text>
      <text x="674" y="121" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        ⇔ No edge has both ends in S
      </text>
      <rect x="550" y="142" width="248" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="674" y="162" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ⇔ Every edge touches V \ S
      </text>
      <text x="674" y="179" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        |S| ≥ k ⇔ |V \ S| ≤ |V| − k
      </text>
    </svg>
  );
}

function HamCycleToTspSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Reduction from Hamiltonian Cycle on graph G to Traveling Salesperson Problem on complete graph Kn with gap weights 1 for existing edges and rho*n+1 for missing edges"
    >
      <defs>
        <marker
          id="algo10-tsp-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="190"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Hamiltonian Cycle ≤_p Traveling Salesperson Problem (TSP): Gap Weight Amplification
      </text>

      {/* Left: Graph G */}
      <rect x="26" y="48" width="236" height="134" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="144" y="68" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Input Graph G = (V, E)
      </text>
      <line x1="86" y1="96" x2="202" y2="96" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="202" y1="96" x2="202" y2="154" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="202" y1="154" x2="86" y2="154" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="86" y1="154" x2="86" y2="96" stroke="var(--ok)" strokeWidth="2.2" />
      {[
        { lbl: '1', x: 86, y: 96 },
        { lbl: '2', x: 202, y: 96 },
        { lbl: '3', x: 202, y: 154 },
        { lbl: '4', x: 86, y: 154 },
      ].map((v) => (
        <g key={v.lbl}>
          <circle cx={v.x} cy={v.y} r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
          <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {v.lbl}
          </text>
        </g>
      ))}

      <line x1="262" y1="115" x2="314" y2="115" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#algo10-tsp-arr)" />
      <text x="288" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        K_n
      </text>

      {/* Middle: Complete Graph K_n */}
      <rect x="320" y="48" width="256" height="134" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="448" y="68" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Complete Weighted Graph K_n
      </text>
      <line x1="380" y1="96" x2="516" y2="96" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="516" y1="96" x2="516" y2="154" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="516" y1="154" x2="380" y2="154" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="380" y1="154" x2="380" y2="96" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="380" y1="96" x2="516" y2="154" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="516" y1="96" x2="380" y2="154" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      {[
        { lbl: '1', x: 380, y: 96 },
        { lbl: '2', x: 516, y: 96 },
        { lbl: '3', x: 516, y: 154 },
        { lbl: '4', x: 380, y: 154 },
      ].map((v) => (
        <g key={`k-${v.lbl}`}>
          <circle cx={v.x} cy={v.y} r="13" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {v.lbl}
          </text>
        </g>
      ))}
      <text x="448" y="88" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        e ∈ E: w = 1
      </text>
      <text x="448" y="172" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        e ∉ E: w = ρ·n + 1
      </text>

      {/* Right: Gap Theorem */}
      <rect x="594" y="48" width="220" height="134" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="704" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Inapproximability Gap
      </text>
      <text x="704" y="96" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        G has Ham-Cycle ⇒ Tour = n
      </text>
      <text x="704" y="118" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        No Ham-Cycle ⇒ Tour &gt; ρ·n
      </text>
      <text x="704" y="146" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Any ρ-approx decides Ham-Cycle!
      </text>
      <text x="704" y="164" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (Needs Triangle Inequality!)
      </text>
    </svg>
  );
}

export const npCompletenessAndReductionsTopic: Topic = {
  id: 'np-completeness-and-reductions',
  number: '11.1',
  title: 'P vs. NP, Cook–Levin & Polynomial-Time Reductions',
  summary:
    'Formalizing tractable decision problems (P), efficiently verifiable certificates (NP), the Cook–Levin SAT tableau theorem, and polynomial-time Karp reductions (3-SAT → IS → VC and Hamiltonian Cycle → TSP).',
  status: 'ready',
  sections: [
    {
      id: 'p-np-and-cook-levin',
      number: '11.1.1',
      title: 'P, NP, co-NP & The Cook–Levin Theorem',
      depth: 'concept',
      summary:
        'Decision problems vs. polynomial-time verifiers, structural asymmetry between NP and co-NP, and how Cook–Levin compiles any nondeterministic Turing machine computation into Boolean Satisfiability (SAT).',
      prerequisites: ['Chapter 2 (algo-01-amortized — Asymptotic worst-case polynomial vs. exponential bounds)'],
      terms: [
        'Polynomial Time (P)',
        'Nondeterministic Polynomial Time (NP)',
        'Complement NP (co-NP)',
        'Boolean Satisfiability (SAT)',
        'Conjunctive Normal Form (CNF)',
      ],
      slides: [
        {
          id: 'p-vs-np-decision-verifiers',
          title: 'Polynomial Time (P) vs. Nondeterministic Polynomial Time (NP)',
          subtitle:
            'Deciding in polynomial time vs. verifying a polynomial-length witness, Complement NP (co-NP), NP-Hard, and NP-Complete',
          tag: 'Concept · Complexity Classes',
          fragments: 2,
          takeaway:
            'NP is the class of decision problems whose Yes-answers admit polynomial-time verification; NP-Complete problems sit in NP and act as universal bottlenecks for all of NP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ComplexityLandscapeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Solver (P) vs. Verifier (NP)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A language <MathFormula tex="L \in \mathrm{P}" /> can be decided from scratch in{' '}
                      <MathFormula tex="O(n^c)" /> time. A language <MathFormula tex="L \in \mathrm{NP}" /> has a
                      deterministic verifier <MathFormula tex="V(x, y)" /> running in <MathFormula tex="O(|x|^c)" />{' '}
                      such that <MathFormula tex="x \in L \iff \exists y,\ |y| \le p(|x|),\ V(x,y)=1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. co-NP Asymmetry &amp; NP-Hard vs. NP-Complete
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Complement NP (co-NP)</strong> certifies <em>No</em>-instances (e.g., Tautology). A
                      problem is <strong>NP-Hard</strong> if every <MathFormula tex="A \in \mathrm{NP}" /> reduces to
                      it (even undecidable Halting or optimization TSP!); it is <strong>NP-Complete</strong> only if
                      it is both NP-Hard and inside <MathFormula tex="\mathrm{NP}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every <MathFormula tex="L \in \mathrm{P}" /> lies in <MathFormula tex="\mathrm{NP} \cap \mathrm{co\text{-}NP}" />:
                ignore the certificate <MathFormula tex="y" /> and run the polynomial decider directly. Integer
                factoring lies in <MathFormula tex="\mathrm{NP} \cap \mathrm{co\text{-}NP}" /> (via primality certificates)
                yet has no known classical polynomial algorithm.
              </p>
              <Callout kind="pitfall" title="NP Does Not Mean Non-Polynomial">
                <strong>NP</strong> stands for <em>Nondeterministic Polynomial Time</em>, never &ldquo;Not
                Polynomial.&rdquo; In fact, <MathFormula tex="\mathrm{P} \subseteq \mathrm{NP}" />—every polynomial-time
                problem is trivially in NP.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The complexity of theorem-proving procedures',
              authors: 'Cook, S. A.',
              venue: 'Proceedings of the 3rd Annual ACM Symposium on Theory of Computing (STOC), pp. 151–158',
              year: 1971,
            },
            {
              label: 'Reducibility among combinatorial problems',
              authors: 'Karp, R. M.',
              venue: 'Complexity of Computer Computations, Plenum Press, pp. 85–103',
              year: 1972,
            },
          ],
        },
        {
          id: 'cook-levin-theorem-intuition',
          title: 'The Cook–Levin Theorem: Boolean Satisfiability (SAT) as Universal NP Bottleneck',
          subtitle:
            'Encoding any T(n)-step Nondeterministic Turing Machine (NTM) tableau as Conjunctive Normal Form (CNF) and 3-SAT clauses',
          tag: 'Mechanism · First NP-Complete Problem',
          fragments: 2,
          takeaway:
            'Because Turing machine transitions act strictly on local tape cells, an entire T(n) × T(n) nondeterministic computation compiles into O(T(n)²) local 2 × 3 Boolean clauses—making SAT and 3-SAT NP-Complete.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CookLevinTableauSvg />
              <Derivation
                title="Cook–Levin Reduction: Any L ∈ NP Reduces to SAT and 3-SAT"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Allocate Boolean variables for a T(n) × T(n) tableau',
                    tex: 'x_{i,j,s} = 1 \\iff \\text{cell }(i, j)\\text{ holds symbol/state }s \\quad (0 \\le i, j \\le n^k)',
                    note: 'An NTM running in T(n) = n^k steps uses at most T(n) tape cells. Total variables = O(T(n)²), polynomial in n.',
                  },
                  {
                    label: 'Enforce single-symbol cells, initial tape, and accepting state',
                    tex: '\\phi_{\\text{cell}} \\land \\phi_{\\text{start}} \\land \\phi_{\\text{accept}}',
                    note: 'Row 0 encodes (q₀, input x, blanks); at least one cell holds q_accept; every cell (i,j) gets ≥1 and ≤1 symbol.',
                  },
                  {
                    label: 'Enforce local 2 × 3 transition windows',
                    tex: '\\phi_{\\text{move}} = \\bigwedge_{i,j} \\bigvee_{\\text{valid } 2\\times 3\\text{ window }W} \\text{Match}(i,j,W)',
                    note: 'A tape head moves at most 1 cell per step, so row i+1 around column j depends ONLY on cells (i, j−1), (i, j), (i, j+1)!',
                  },
                  {
                    label: 'Convert each fixed-size window into 3-CNF (3-SAT)',
                    tex: '\\text{SAT} \\le_p \\text{3-SAT} \\quad (\\text{split } k\\text{-clauses via auxiliary variables } z_1, z_2, \\dots)',
                    note: 'Each 2 × 3 window involves 6 cells (constant size), producing O(1) clauses per cell; introducing fresh variables splits long clauses into 3 literals each.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Locality Is the Magic Ingredient
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Without reductions, we would need to prove NP-hardness separately for thousands of problems.
                      Cook (1971) and Levin (1973) used one universal machine-to-logic compiler: an NTM accepts{' '}
                      <MathFormula tex="x" /> iff <MathFormula tex="\phi(x)" /> is satisfiable.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why 2-SAT Is in P While 3-SAT Is NP-Complete
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A 2-literal clause <MathFormula tex="(a \lor b)" /> equals implications{' '}
                      <MathFormula tex="(\neg a \to b) \land (\neg b \to a)" />, solvable in{' '}
                      <MathFormula tex="O(V + E)" /> via Strongly Connected Components. Three literals{' '}
                      <MathFormula tex="(a \lor b \lor c)" /> create non-binary branching that breaks linear implication graphs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Modern Conflict-Driven Clause Learning (CDCL) SAT solvers routinely solve industrial{' '}
              <code>3-SAT</code> instances with millions of variables because real hardware/verification instances have
              structured modular subgraphs rather than worst-case cryptographic hardness.
            </p>
          ),
          references: [
            {
              label: 'The complexity of theorem-proving procedures',
              authors: 'Cook, S. A.',
              venue: 'Proceedings of the 3rd Annual ACM Symposium on Theory of Computing (STOC), pp. 151–158',
              year: 1971,
            },
            {
              label: 'Universal sequential search problems',
              authors: 'Levin, L. A.',
              venue: 'Problems of Information Transmission (Problemy Peredachi Informatsii), 9(3):115–116',
              year: 1973,
            },
          ],
        },
        {
          id: 'check-p-np-cook-levin',
          title: 'Diagnostic Check: NP Verifiers, co-NP & Cook–Levin Locality',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 11.1.1',
          fragments: 0,
          takeaway:
            'Proving a problem is NP-Complete requires both membership in NP (a polynomial-time verifier) and a polynomial-time reduction from an already known NP-Complete problem.',
          visual: (
            <CheckQuestion
              scenario="A candidate decision problem L asks whether a given Boolean formula φ in Conjunctive Normal Form (CNF) is UNSATISFIABLE (has zero satisfying assignments). You know SAT is NP-Complete."
              prompt="Which complexity classification best describes UNSAT under standard assumptions (NP ≠ co-NP)?"
              options={[
                {
                  id: 'a',
                  label: 'UNSAT is in P because negating a SAT verifier runs in polynomial time',
                  detail: 'Flipping accept/reject on a single assignment proves unsatisfiability directly.',
                },
                {
                  id: 'b',
                  label: 'UNSAT is co-NP-Complete and cannot lie in NP unless NP = co-NP',
                  detail: 'A satisfying assignment witnesses SAT (Yes), whereas UNSAT requires ruling out all 2^n assignments.',
                },
                {
                  id: 'c',
                  label: 'UNSAT is NP-Complete because every SAT instance reduces directly to UNSAT',
                  detail: 'Karp reductions preserve complement classes automatically without changing quantifier polarity.',
                },
                {
                  id: 'd',
                  label: 'UNSAT is outside PSPACE because Cook–Levin tableaux only encode Yes-paths',
                  detail: 'Turing machine tableaux cannot represent universal quantification over assignments.',
                },
              ]}
              correctId="b"
              explanation="SAT is NP-Complete, so its complement UNSAT is co-NP-Complete. Note why flipping the output of a verifier V(x, y) does NOT invert NP into NP: x ∈ SAT requires ∃y such that V(x, y) = 1, whereas x ∈ UNSAT requires ∀y, V(x, y) = 0. If any co-NP-Complete problem belonged to NP, then NP = co-NP."
            />
          ),
          notes: (
            <p>
              Keep the quantifier flip crystal clear: <code>NP</code> is existential (<MathFormula tex="\exists y" />), while{' '}
              <code>co-NP</code> is universal (<MathFormula tex="\forall y" />).
            </p>
          ),
        },
      ],
    },
    {
      id: 'polynomial-time-karp-reductions',
      number: '11.1.2',
      title: 'Polynomial-Time Karp Reductions (3-SAT → IS → VC & Ham-Cycle → TSP)',
      depth: 'mechanism',
      summary:
        'Direction discipline for polynomial-time many-one reductions, gadget constructions from 3-SAT to Independent Set and Vertex Cover, and gap amplification from Hamiltonian Cycle to Traveling Salesperson Problem (TSP).',
      prerequisites: ['Section 11.1.1 (P, NP, Cook–Levin SAT & 3-SAT)'],
      terms: [
        'Polynomial-Time Karp Reduction (≤_p)',
        'Independent Set (IS)',
        'Vertex Cover (VC)',
        'Hamiltonian Cycle (HAM-CYCLE)',
        'Traveling Salesperson Problem (TSP)',
      ],
      slides: [
        {
          id: 'karp-reduction-mechanics',
          title: 'Polynomial-Time Karp Reductions (A ≤_p B) & Direction Discipline',
          subtitle:
            'Always reduce FROM a known NP-Complete problem A TO candidate B, proving both Yes-preservation and No-preservation',
          tag: 'Mechanism · Reduction Proofs',
          fragments: 2,
          takeaway:
            'To prove B is NP-Hard, transform any instance x of a known NP-Complete problem A into f(x) in polynomial time such that x ∈ A ⇔ f(x) ∈ B.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <KarpReductionDirectionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Four Mandatory Checklist Items
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      (1) Show <MathFormula tex="B \in \mathrm{NP}" /> (polynomial verifier); (2) Pick known NP-Complete{' '}
                      <MathFormula tex="A" />; (3) Build <MathFormula tex="f(x)" /> in <MathFormula tex="O(|x|^c)" />{' '}
                      time; (4) Prove <strong>both</strong> directions: <MathFormula tex="x \in A \implies f(x) \in B" />{' '}
                      and <MathFormula tex="f(x) \in B \implies x \in A" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Reverse Reduction (B ≤_p A) Fails
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every problem in <MathFormula tex="\mathrm{P}" /> (such as sorting or shortest path) trivially
                      reduces <em>to</em> <code>3-SAT</code>! Showing <MathFormula tex="B \le_p A" /> only proves{' '}
                      <MathFormula tex="B" /> is <em>no harder</em> than <MathFormula tex="A" />—to prove{' '}
                      <MathFormula tex="B" /> is hard, you must embed <MathFormula tex="A" /> inside <MathFormula tex="B" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of <MathFormula tex="A \le_p B" /> as &ldquo;assuming an oracle for <MathFormula tex="B" />, I can
              solve <MathFormula tex="A" /> in polynomial time.&rdquo; Thus <MathFormula tex="B" /> must be at least as
              hard as <MathFormula tex="A" />.
            </p>
          ),
          references: [
            {
              label: 'Reducibility among combinatorial problems',
              authors: 'Karp, R. M.',
              venue: 'Complexity of Computer Computations, Plenum Press, pp. 85–103',
              year: 1972,
            },
          ],
        },
        {
          id: 'three-sat-to-independent-set-to-vc',
          title: 'Gadget Reduction: 3-SAT ≤_p Independent Set ≤_p Vertex Cover',
          subtitle:
            'Clause triangles + complementary conflict edges map Boolean satisfiability into graph independence and cover duality',
          tag: 'Mechanism · Classic Karp Chain',
          fragments: 2,
          takeaway:
            'A 3-SAT formula with m clauses is satisfiable iff its 3m-vertex clause-triangle graph has an Independent Set of size m, iff it has a Vertex Cover of size 2m.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ThreeSatToIsVcSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Forward &amp; Backward Proof (3-SAT ↔ IS)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Within each 3-vertex clause triangle, at most 1 vertex can join an{' '}
                      <strong>Independent Set (IS)</strong> <MathFormula tex="S" />. Achieving <MathFormula tex="|S| = m" />{' '}
                      forces exactly 1 vertex per clause, while conflict edges forbid choosing both{' '}
                      <MathFormula tex="x_i" /> and <MathFormula tex="\neg x_i" />—inducing a consistent satisfying
                      assignment!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Complement Reduction (IS ≤_p Vertex Cover)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In any graph <MathFormula tex="G=(V,E)" />, <MathFormula tex="S" /> has no internal edge iff{' '}
                      <MathFormula tex="V \setminus S" /> touches every edge of <MathFormula tex="E" />. Setting{' '}
                      <MathFormula tex="k_{\mathrm{VC}} = |V| - k_{\mathrm{IS}} = 2m" /> preserves optimality exactly,
                      though <em>approximation ratios do NOT transfer</em> across complements!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <Callout kind="pitfall" title="Exact Reductions Do Not Preserve Approximation Ratios">
              Although <MathFormula tex="S" /> is an optimal Independent Set iff <MathFormula tex="V \setminus S" /> is an
              optimal Vertex Cover, a <strong>2-approximation for Vertex Cover</strong> does NOT yield a constant-factor
              approximation for Independent Set (when <MathFormula tex="|VC| \approx n/2" />,{' '}
              <MathFormula tex="2|VC| = n" /> leaves <MathFormula tex="|IS| = 0" />!).
            </Callout>
          ),
          references: [
            {
              label: 'Reducibility among combinatorial problems',
              authors: 'Karp, R. M.',
              venue: 'Complexity of Computer Computations, Plenum Press, pp. 85–103',
              year: 1972,
            },
          ],
        },
        {
          id: 'ham-cycle-to-tsp',
          title: 'Hamiltonian Cycle ≤_p Traveling Salesperson Problem (TSP) & Gap Inapproximability',
          subtitle:
            'Why unrestricted TSP cannot be approximated within any polynomial factor ρ(n) unless P = NP—motivating Metric TSP',
          tag: 'Mechanism · Gap Reduction',
          fragments: 2,
          takeaway:
            'Mapping graph edges to cost 1 and missing edges to cost ρ·n + 1 proves that even approximating general TSP within any factor ρ is NP-Hard unless we enforce the triangle inequality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <HamCycleToTspSvg />
              <Derivation
                title="Gap Amplification: Non-Metric TSP Cannot Be ρ-Approximated Unless P = NP"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Construct complete graph K_n from Hamiltonian Cycle instance G = (V, E)',
                    tex: 'w(u, v) = \\begin{cases} 1 & \\text{if } (u,v) \\in E \\\\ \\rho n + 1 & \\text{if } (u,v) \\notin E \\end{cases}',
                    note: 'The weight encoding uses O(log(ρn)) bits per edge—polynomial in n for any polynomial-time computable ρ(n) ≥ 1.',
                  },
                  {
                    label: 'Case 1: G contains a Hamiltonian Cycle',
                    tex: '\\mathrm{OPT}_{\\mathrm{TSP}}(K_n) = n \\implies \\text{any } \\rho\\text{-approx outputs tour } \\le \\rho n',
                    note: 'Using only weight-1 edges from E produces a tour of exact length n.',
                  },
                  {
                    label: 'Case 2: G has NO Hamiltonian Cycle',
                    tex: '\\text{Every tour uses } \\ge 1 \\text{ non-edge} \\implies \\mathrm{OPT}_{\\mathrm{TSP}}(K_n) \\ge (n-1) + (\\rho n + 1) > \\rho n',
                    note: 'A strict gap opens between ≤ ρn (Yes) and > ρn (No), so any ρ-approximation decides HAM-CYCLE in polynomial time!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why Metric TSP Escapes the Gap Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Notice <MathFormula tex="w(u,v) = \rho n + 1" /> breaks the <strong>Triangle Inequality</strong>{' '}
                      (<MathFormula tex="w(u,v) \le w(u,x) + w(x,v)" />): detouring through intermediate cities costs{' '}
                      <MathFormula tex="\le n" />, far below <MathFormula tex="\rho n + 1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Physical Geometry Enables Approximations
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Once edge costs obey the triangle inequality (<strong>Metric TSP</strong>), shortcutting repeated
                      vertices never increases tour length—unlocking a 2-approximation via Minimum Spanning Tree (MST)
                      and Christofides’ 1.5-approximation in Topic 11.2.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Even Euclidean TSP remains NP-Hard (Papadimitriou 1977), yet admits a Polynomial-Time Approximation Scheme
              (PTAS) by Arora (1998) and Mitchell (1999)—a dramatic contrast with general non-metric TSP!
            </p>
          ),
          references: [
            {
              label: 'Computers and Intractability: A Guide to the Theory of NP-Completeness',
              authors: 'Garey, M. R., & Johnson, D. S.',
              venue: 'W. H. Freeman',
              year: 1979,
            },
          ],
        },
        {
          id: 'check-karp-reductions',
          title: 'Diagnostic Check: Reduction Direction, Complement Duality & Gap TSP',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 11.1.2',
          fragments: 0,
          takeaway:
            'Proving NP-hardness requires reducing from a known NP-Complete problem to the target problem, and gap reductions show non-metric TSP is inapproximable for any constant factor ρ.',
          visual: (
            <CheckQuestion
              scenario="An engineer tries to prove a new scheduling problem SCHED is NP-Hard by giving a polynomial-time algorithm f that converts every SCHED instance into an equivalent 3-SAT formula, and separately claims a 2-approx for Vertex Cover gives a 2-approx for Independent Set via V \\ S."
              prompt="Which diagnosis accurately identifies both flaws in the engineer’s reasoning?"
              options={[
                {
                  id: 'a',
                  label: '3-SAT cannot express scheduling constraints, and Vertex Cover is not in NP',
                  detail: 'Only graph problems reduce to 3-SAT, whereas scheduling requires integer programming.',
                },
                {
                  id: 'b',
                  label: 'The reduction must run in exponential time, and Independent Set equals OPT / 2',
                  detail: 'Polynomial mappings preserve exact complexity only when graphs are bipartite.',
                },
                {
                  id: 'c',
                  label: 'Reducing SCHED ≤_p 3-SAT only shows SCHED ∈ NP, and V \\ S fails to preserve ratios',
                  detail: 'NP-hardness requires 3-SAT ≤_p SCHED, and doubling |VC| can shrink |V \\ C| to zero.',
                },
                {
                  id: 'd',
                  label: 'Both claims are valid because Karp reductions are symmetric on NP-Complete sets',
                  detail: 'Whenever A and B are in NP, A ≤_p B implies B ≤_p A and preserves approximations.',
                },
              ]}
              correctId="c"
              explanation="First, reducing SCHED ≤_p 3-SAT only places SCHED in NP (no harder than 3-SAT); to prove SCHED is NP-Hard you must reduce 3-SAT ≤_p SCHED. Second, although S is an optimal Independent Set iff V \\ S is an optimal Vertex Cover, a factor-2 cover C with |C| = 2·OPT can cover all n vertices when OPT = n/2, leaving an empty Independent Set V \\ C = ∅ (unbounded error ratio)."
            />
          ),
          notes: (
            <p>
              Always test boundary values like <MathFormula tex="\mathrm{OPT}_{\mathrm{VC}} = n/2" /> to catch bogus
              approximation-transfer arguments immediately.
            </p>
          ),
        },
      ],
    },
  ],
};
