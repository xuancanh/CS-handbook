import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function CheckingVsFindingSvg() {
  return (
    <svg
      viewBox="0 0 840 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Everyday contrast between finding a Sudoku or 3-SAT solution by searching many guesses versus quickly checking one proposed solution"
    >
      <defs>
        <marker
          id="algo10-check-arr"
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
        height="176"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        The Core Mystery of Chapter 12: Is Finding a Solution as Easy as Checking One?
      </text>

      {/* Left: Finding */}
      <rect x="24" y="46" width="356" height="122" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="202" y="68" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Finding a Solution from Scratch (Slow?)
      </text>
      <rect x="42" y="80" width="320" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="202" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sudoku / 3-SAT: φ = (x₁ ∨ ¬x₂) ∧ (¬x₁ ∨ x₂ ∨ x₃)
      </text>
      <text x="202" y="136" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        n = 100 variables ⇒ 2¹⁰⁰ ≈ 10³⁰ guesses!
      </text>
      <text x="202" y="154" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        No known fast (polynomial-time) solver in general
      </text>

      {/* Middle arrow */}
      <line x1="382" y1="107" x2="452" y2="107" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#algo10-check-arr)" />
      <rect x="386" y="72" width="62" height="24" rx="12" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="417" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Hint y
      </text>

      {/* Right: Checking */}
      <rect x="460" y="46" width="356" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="638" y="68" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Checking a Proposed Hint (Super Fast!)
      </text>
      <rect x="478" y="80" width="320" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="638" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Plug in y = (x₁=T, x₂=T, x₃=F) → Both True!
      </text>
      <text x="638" y="136" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Verify rows/cols or clauses in one quick pass
      </text>
      <text x="638" y="154" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fast to verify (NP) — even if hard to discover!
      </text>
    </svg>
  );
}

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

      <rect x="148" y="106" width="170" height="86" rx="14" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="268" y="124" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        co-NP
      </text>
      <text x="268" y="137" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--warn)">
        (No-Proofs)
      </text>

      <rect x="158" y="142" width="60" height="40" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="188" y="166" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P
      </text>

      <rect x="44" y="112" width="96" height="36" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="92" y="134" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        NP-Complete
      </text>

      <rect x="328" y="84" width="104" height="98" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="380" y="108" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        NP-Hard
      </text>
      <text x="380" y="128" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All NP reduce
      </text>
      <text x="380" y="144" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        here (need not
      </text>
      <text x="380" y="160" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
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
      <rect x="250" y="64" width="112" height="28" rx="14" fill="var(--accent-soft)" stroke="var(--accent-border)" />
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
  number: '12.1',
  title: 'P vs. NP, Cook–Levin & Polynomial-Time Reductions',
  summary:
    'Formalizing tractable decision problems (P), efficiently verifiable certificates (NP), the Cook–Levin SAT tableau theorem, and polynomial-time Karp reductions (3-SAT → IS → VC and Hamiltonian Cycle → TSP).',
  status: 'ready',
  sections: [
    {
      id: 'p-np-and-cook-levin',
      number: '12.1.1',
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
          id: 'p-np-zero-jargon-primer',
          title: 'Checking vs. Finding: Sudoku, 3-SAT & Complexity Vocabulary',
          subtitle:
            'A plain-English on-ramp separating fast solution checking from slow search before formal definitions',
          tag: 'Primer · Zero-Jargon On-Ramp',
          fragments: 2,
          takeaway:
            'Complexity theory asks one deceptively simple question: whenever a proposed solution can be checked quickly, can we always find it quickly too?',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CheckingVsFindingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Everyday Classes: Decision, P, NP &amp; co-NP
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Decision Problem:</strong> A pure Yes/No question (e.g., &ldquo;Does this formula have a working assignment?&rdquo;).
                      </li>
                      <li>
                        <strong>P (Fast to Solve):</strong> Solvable from scratch in polynomial time, like <MathFormula tex="O(n)" /> or <MathFormula tex="O(n^3)" /> (sorting, shortest path).
                      </li>
                      <li>
                        <strong>NP (Fast to Check &ldquo;YES&rdquo;):</strong> Given a proposed answer (a <em>certificate</em>), you can verify it is right in polynomial time.
                      </li>
                      <li>
                        <strong>co-NP (Fast to Check &ldquo;NO&rdquo;):</strong> Given a proof that <em>no</em> answer exists, you can verify it in polynomial time.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Hardness Terms: Reduction, NP-Hard &amp; NP-Complete
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Polynomial Reduction (<MathFormula tex="A \le_p B" />):</strong> A fast translator turning any question of problem <MathFormula tex="A" /> into a question of problem <MathFormula tex="B" /> with the exact same Yes/No answer.
                      </li>
                      <li>
                        <strong>NP-Hard:</strong> At least as hard as <em>every</em> problem in NP—even if the problem itself has no fast verifier (like optimization TSP).
                      </li>
                      <li>
                        <strong>NP-Complete:</strong> The sweet spot of hardness—both <strong>NP-Hard</strong> <em>and</em> inside <strong>NP</strong>. Solving just one fast solves all of NP fast!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose a friend hands you a completed Sudoku grid or a truth assignment for a messy Boolean formula.
                Checking whether every row has 1–9—or checking our tiny formula{' '}
                <MathFormula tex="(x_1 \lor \neg x_2) \land (\neg x_1 \lor x_2 \lor x_3)" /> with{' '}
                <MathFormula tex="x_1 = T, x_2 = T, x_3 = F" />—takes seconds because you only scan the clues once.
                Finding that answer from a blank sheet of paper is a completely different story: with{' '}
                <MathFormula tex="n = 100" /> Boolean variables, blind guessing faces{' '}
                <MathFormula tex="2^{100} \approx 10^{30}" /> combinations.
              </p>
              <p>
                That everyday gap between <em>checking</em> and <em>finding</em> motivates every term on this slide.
                Read the two cards as a glossary before moving on: <strong>P</strong> collects problems we can solve
                fast from scratch; <strong>NP</strong> collects Yes/No problems where a helpful hint (a{' '}
                <em>certificate</em>) lets us check a YES answer fast; and <strong>co-NP</strong> flips the coin to
                check NO proofs fast.
              </p>
              <p>
                Finally, <strong>reductions</strong> (<MathFormula tex="A \le_p B" />) let us compare hardness without
                knowing whether <MathFormula tex="\mathrm{P} = \mathrm{NP}" />. Problems that every NP problem can
                translate into are <strong>NP-Hard</strong>; the ones still simple enough to verify inside NP are{' '}
                <strong>NP-Complete</strong>. Next, we turn these plain-English labels into a precise diagram and a
                formal verifier machine.
              </p>
            </>
          ),
        },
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
                Look first at Panel A on the left, which maps how our vocabulary fits together assuming{' '}
                <MathFormula tex="\mathrm{P} \neq \mathrm{NP}" />. Notice where <strong>P</strong> sits: squarely
                inside the overlap of <strong>NP</strong> and <strong>co-NP</strong>. Why? Because if you can already
                solve a question quickly from scratch, you can ignore any hint <MathFormula tex="y" /> and just run
                your fast solver—verifying both YES answers and NO answers effortlessly. Interestingly, a few famous
                problems such as integer factoring also sit in <MathFormula tex="\mathrm{NP} \cap \mathrm{co\text{-}NP}" />{' '}
                even though no classical polynomial-time solver is known for them.
              </p>
              <p>
                Panel B translates the informal phrase &ldquo;fast to check&rdquo; into the textbook verifier machine{' '}
                <MathFormula tex="V(x, y)" />. The machine takes two inputs: the problem instance{' '}
                <MathFormula tex="x" /> (like a 3-SAT formula) and a polynomial-sized certificate{' '}
                <MathFormula tex="y" /> (like a candidate assignment). Crucially, <MathFormula tex="V" /> must run in
                time <MathFormula tex="O(|x|^c)" /> and obey two rules: for every YES instance, <em>some</em> valid
                hint <MathFormula tex="y" /> makes <MathFormula tex="V" /> accept; for every NO instance, <em>no</em>{' '}
                cleverly forged hint can fool <MathFormula tex="V" /> into accepting.
              </p>
              <p>
                At the far right sits <strong>NP-Hard</strong>, which intentionally juts outside <strong>NP</strong>{' '}
                to remind you that optimization tasks (&ldquo;find the <em>shortest</em> tour&rdquo;) and even
                undecidable problems can be NP-Hard without being decision problems inside NP. Next, we ask the
                historic 1971 question: how do you prove the <em>very first</em> problem is NP-Complete before you have
                any reduction starting point?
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
            <>
              <p>
                Before 1971, theorists faced a chicken-and-egg dilemma: to prove a problem is NP-Complete via a
                reduction, you need an <em>existing</em> NP-Complete problem to reduce from. Stephen Cook and Leonid
                Levin broke that deadlock by proving that Boolean Satisfiability (<strong>SAT</strong>) can directly
                simulate <em>any</em> polynomial-time nondeterministic Turing machine (NTM). Instead of translating
                one puzzle into another, they compiled computation itself into Boolean logic.
              </p>
              <p>
                Walk through the <MathFormula tex="T(n) \times T(n)" /> tableau in Panel A from top to bottom. Row{' '}
                <MathFormula tex="t = 0" /> records the starting tape, and each later row records the machine one step
                later. Because a Turing machine head moves at most one square left or right per tick, whether row{' '}
                <MathFormula tex="i+1" /> is legal around column <MathFormula tex="j" /> depends only on the six cells
                inside that highlighted <MathFormula tex="2 \times 3" /> green window! That locality keeps the formula
                compact—just four clean families of Conjunctive Normal Form (CNF) clauses and{' '}
                <MathFormula tex="O(T(n)^2)" /> total size.
              </p>
              <p>
                Step through the derivation below to see how long clauses are then chopped into 3-literal clauses
                (<strong>3-SAT</strong>). That jump from 2 to 3 literals is a famous complexity cliff: 2-SAT reduces to
                linear-time graph reachability, while 3-SAT stays NP-Complete. Even so, modern Conflict-Driven Clause
                Learning (CDCL) SAT solvers routinely crack huge real-world 3-SAT instances by exploiting modular
                structure. Next, let us check your intuition with a quick diagnostic.
              </p>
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
          tag: 'Retrieval Check · Section 12.1.1',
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
              Focus on the quantifier flip before choosing an option: <code>NP</code> asks whether there{' '}
              <em>exists</em> (<MathFormula tex="\exists y" />) a single valid witness, whereas the complement{' '}
              <code>UNSAT</code> asks whether <em>every</em> (<MathFormula tex="\forall y" />) assignment fails. Does
              negating one verifier run rule out all other assignments?
            </p>
          ),
        },
      ],
    },
    {
      id: 'polynomial-time-karp-reductions',
      number: '12.1.2',
      title: 'Polynomial-Time Karp Reductions (3-SAT → IS → VC & Ham-Cycle → TSP)',
      depth: 'mechanism',
      summary:
        'Direction discipline for polynomial-time many-one reductions, gadget constructions from 3-SAT to Independent Set and Vertex Cover, and gap amplification from Hamiltonian Cycle to Traveling Salesperson Problem (TSP).',
      prerequisites: ['Section 12.1.1 (P, NP, Cook–Levin SAT & 3-SAT)'],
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
              <div
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: 8,
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--accent-border)',
                  fontSize: '0.79rem',
                  color: 'var(--text)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Plain-English Rule:</strong> Read{' '}
                <MathFormula tex="3\text{-SAT} \le_p B" /> as &ldquo;<code>3-SAT</code> is <em>no harder than</em>{' '}
                <MathFormula tex="B" />.&rdquo; Example: feed any tiny 2-clause formula{' '}
                <MathFormula tex="\phi = (x_1 \lor \neg x_2 \lor x_3) \land (\neg x_1 \lor x_2 \lor x_4)" /> into{' '}
                <MathFormula tex="f" /> to produce an instance <MathFormula tex="f(\phi)" /> of target problem{' '}
                <MathFormula tex="B" /> that says YES iff <MathFormula tex="\phi" /> is satisfiable.
              </div>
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
            <>
              <p>
                The single most common mistake in NP-completeness proofs is writing the reduction arrow backwards. Read{' '}
                <MathFormula tex="A \le_p B" /> as an inequality about difficulty: &ldquo;<MathFormula tex="A" /> is no
                harder than <MathFormula tex="B" />.&rdquo; Because we want to prove our new candidate problem{' '}
                <MathFormula tex="B" /> is <em>hard</em>, the known NP-Complete problem <MathFormula tex="A" /> (such
                as <code>3-SAT</code>) must sit on the <strong>left</strong>, and our target <MathFormula tex="B" />{' '}
                must sit on the <strong>right</strong>.
              </p>
              <p>
                Trace both horizontal lanes in the diagram above. Our polynomial-time translator{' '}
                <MathFormula tex="f(x)" /> does <em>not</em> solve <MathFormula tex="A" />—it merely disguises any
                instance of <MathFormula tex="A" /> as an instance of <MathFormula tex="B" />. Every YES instance must
                land in the YES region of <MathFormula tex="B" />, and every NO instance must land in the NO region of{' '}
                <MathFormula tex="B" />. If someone later invented a fast solver for <MathFormula tex="B" />, chaining{' '}
                <MathFormula tex="f" /> in front of it would instantly solve <MathFormula tex="A" /> in polynomial
                time, collapsing <MathFormula tex="\mathrm{P} = \mathrm{NP}" />.
              </p>
              <p>
                Why does the reverse direction <MathFormula tex="B \le_p A" /> fail? Because even trivial problems like
                sorting can be encoded inside 3-SAT—that only shows <MathFormula tex="B" /> is no harder than{' '}
                <code>3-SAT</code>, never that it is hard. Next, we put this exact rule to work by translating the
                2-clause formula <MathFormula tex="\phi" /> into Independent Set and Vertex Cover gadgets.
              </p>
            </>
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
              <div
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: 8,
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Tiny 2-Clause Numeric Trace:</strong>{' '}
                <MathFormula tex="m = 2" /> clauses give <MathFormula tex="3m = 6" /> vertices. Assignment{' '}
                <MathFormula tex="x_1 = T,\ x_2 = T,\ x_3 = F,\ x_4 = F" /> satisfies both clauses, selects{' '}
                <MathFormula tex="S = \{x_1, x_2\}" /> (<strong>Independent Set</strong>, size{' '}
                <MathFormula tex="|S| = m = 2" />, zero edges between <MathFormula tex="x_1" /> and{' '}
                <MathFormula tex="x_2" />), and its complement{' '}
                <MathFormula tex="V \setminus S = \{x_3, \neg x_2, \neg x_1, x_4\}" /> is a{' '}
                <strong>Vertex Cover</strong> of size <MathFormula tex="6 - 2 = 4 = 2m" /> touching every triangle and
                conflict edge!
              </div>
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
            <>
              <p>
                Here we build a real gadget reduction from left to right: starting from a known hard problem (
                <code>3-SAT</code>), we construct a graph so that solving Independent Set (<strong>IS</strong>) solves
                the formula. Each 3-literal clause becomes one triangle of three vertices. Because every pair inside a
                triangle is connected, an Independent Set can pick <em>at most one</em> vertex per clause. Dashed red
                edges then link every literal to its negation—here <MathFormula tex="x_1" /> to{' '}
                <MathFormula tex="\neg x_1" /> and <MathFormula tex="\neg x_2" /> to <MathFormula tex="x_2" />—making
                contradictions illegal.
              </p>
              <p>
                Now check the 2-clause trace directly under the diagram in <em>both</em> directions. Forward: if{' '}
                <MathFormula tex="x_1 = T, x_2 = T" /> satisfies both clauses, pick one true literal per triangle to
                get <MathFormula tex="S = \{x_1, x_2\}" /> of size <MathFormula tex="m = 2" /> with no touching edges.
                Backward: if <em>any</em> Independent Set has size <MathFormula tex="m = 2" />, it must grab one
                vertex from each triangle (making both clauses true) without ever grabbing both a variable and its
                negation (guaranteeing a consistent assignment).
              </p>
              <p>
                The right panel extends the chain one step further to <strong>Vertex Cover (VC)</strong> with zero new
                edges: <MathFormula tex="S" /> avoids every edge iff its complement <MathFormula tex="V \setminus S" />{' '}
                touches every edge. Yet beware the subtle pitfall below—exact optimality transfers cleanly across
                complements, while approximate quality does not. Next, we use gap weights to connect Hamiltonian Cycle
                to TSP.
              </p>
              <Callout kind="pitfall" title="Exact Reductions Do Not Preserve Approximation Ratios">
                Although <MathFormula tex="S" /> is an optimal Independent Set iff <MathFormula tex="V \setminus S" /> is an
                optimal Vertex Cover, a <strong>2-approximation for Vertex Cover</strong> does NOT yield a constant-factor
                approximation for Independent Set (when <MathFormula tex="|VC| \approx n/2" />,{' '}
                <MathFormula tex="2|VC| = n" /> leaves <MathFormula tex="|IS| = 0" />!).
              </Callout>
            </>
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
              <div
                style={{
                  padding: '0.45rem 0.75rem',
                  borderRadius: 8,
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Concrete Gap Check (n = 4, ρ = 2):</strong> Real edges get
                weight <MathFormula tex="1" />; missing diagonals get weight <MathFormula tex="2 \cdot 4 + 1 = 9" />.
                If <MathFormula tex="G" /> has a Hamiltonian cycle, the best tour costs <MathFormula tex="4" />. If not,
                any tour must use a missing diagonal and costs at least <MathFormula tex="3 + 9 = 12 > 8 = \rho n" />!
              </div>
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
                      and Christofides’ 1.5-approximation in Topic 12.2.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                So far, reductions showed that finding <em>exact</em> optimal answers is NP-Hard. This slide goes a
                dramatic step further: by choosing a huge penalty weight for missing edges, we prove that for general
                (non-metric) graphs, even getting within <em>any</em> factor <MathFormula tex="\rho" /> of the best
                Traveling Salesperson tour is NP-Hard!
              </p>
              <p>
                Plug in the tiny <MathFormula tex="n = 4, \rho = 2" /> numbers from the strip above to watch the gap
                open. Every original edge in <MathFormula tex="G" /> costs <MathFormula tex="1" />, while every absent
                edge becomes a massive detour costing <MathFormula tex="\rho n + 1 = 9" />. If a Hamiltonian cycle
                exists, the optimal tour costs just <MathFormula tex="4" />, so a 2-approximation algorithm must
                return a tour of length at most <MathFormula tex="8" />. If no cycle exists, <em>every</em> tour pays
                at least one missing-edge penalty and costs at least <MathFormula tex="12" />. Checking whether the
                returned tour is <MathFormula tex="\le 8" /> would therefore solve Hamiltonian Cycle!
              </p>
              <p>
                What saved us in real-world mapping and logistics? Notice that setting a diagonal to cost 9 while going
                around the square costs 2 breaks the <strong>triangle inequality</strong>. When edge costs represent
                genuine distances (<strong>Metric TSP</strong>), shortcuts never hurt—unlocking the 1.5-approximation
                we derive in Section 12.2. Even Euclidean TSP stays NP-Hard, yet admits a PTAS when geometry holds.
              </p>
            </>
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
          tag: 'Retrieval Check · Section 12.1.2',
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
              Double-check both claims carefully: first, which direction does the oracle reduction arrow need to point
              to prove <code>SCHED</code> is <em>hard</em>? Second, plug in a concrete value like{' '}
              <MathFormula tex="\mathrm{OPT}_{\mathrm{VC}} = n/2" /> and see what happens when a 2-approximation
              doubles the cover size.
            </p>
          ),
        },
      ],
    },
  ],
};
