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

function VectorDotTransposeSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Concrete 2D vector addition, dot product arithmetic, and 2x3 matrix transpose A to A transpose"
    >
      <defs>
        <marker id="vdt-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="vdt-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="vdt-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Panel 1: Vector addition & scaling */}
      <rect x="14" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="142" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. Vectors as Arrows &amp; Lists
      </text>
      <line x1="44" y1="142" x2="236" y2="142" stroke="var(--border-strong)" strokeWidth="1.1" />
      <line x1="78" y1="50" x2="78" y2="162" stroke="var(--border-strong)" strokeWidth="1.1" />
      {/* u = [2, 1] scale 30 -> (138, 112), v = [1, 2] -> (108, 82), u+v = [3, 3] -> (168, 52) */}
      <line x1="138" y1="112" x2="168" y2="52" stroke="var(--teal)" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="108" y1="82" x2="168" y2="52" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="78" y1="142" x2="138" y2="112" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#vdt-arr-acc)" />
      <text x="144" y="122" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">u=[2,1]</text>
      <line x1="78" y1="142" x2="108" y2="82" stroke="var(--teal)" strokeWidth="2.4" markerEnd="url(#vdt-arr-teal)" />
      <text x="72" y="79" textAnchor="end" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">v=[1,2]</text>
      <line x1="78" y1="142" x2="168" y2="52" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#vdt-arr-ok)" />
      <text x="174" y="59" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">u+v=[3,3]</text>
      <rect x="28" y="164" width="228" height="20" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="142" y="177" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2·u = [4, 2] · scale each entry
      </text>

      {/* Panel 2: Dot Product */}
      <rect x="282" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="410" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        2. Dot Product: One Number
      </text>
      <text x="410" y="52" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Multiply matching slots, then sum
      </text>
      <rect x="298" y="64" width="224" height="58" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="410" y="83" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u · v = uᵀv = (2)(1) + (1)(2)
      </text>
      <text x="410" y="101" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        = 2 + 2 = 4
      </text>
      <text x="410" y="116" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Measures alignment (0 ⇒ right angle ⊥)
      </text>
      <rect x="298" y="132" width="224" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="151" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Length: ‖u‖₂ = √(2² + 1²) = √5
      </text>
      <text x="410" y="169" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        e.g. [2,1] · [−1,2] = −2 + 2 = 0 (⊥)
      </text>

      {/* Panel 3: Transpose */}
      <rect x="550" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="678" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        3. Transpose Aᵀ: Flip Rows/Cols
      </text>
      <text x="678" y="52" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Row i of A becomes column i of Aᵀ
      </text>
      <rect x="566" y="68" width="96" height="62" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="614" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">A (2×3)</text>
      <text x="614" y="101" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[ 1  2  3 ]</text>
      <text x="614" y="119" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[ 4  5  6 ]</text>

      <text x="678" y="104" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ok)">→</text>

      <rect x="694" y="64" width="96" height="78" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="742" y="79" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">Aᵀ (3×2)</text>
      <text x="742" y="96" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[ 1  4 ]</text>
      <text x="742" y="113" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[ 2  5 ]</text>
      <text x="742" y="130" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[ 3  6 ]</text>

      <rect x="566" y="152" width="224" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="678" y="170" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (Aᵀ)ᵢⱼ = Aⱼᵢ · column uᵀ = row
      </text>
    </svg>
  );
}

function MatrixMultiplyAnd2x2ElimSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Worked 2x2 times 2x3 matrix multiplication and hand-solved 2x2 Gaussian elimination"
    >
      {/* Left: 2x2 * 2x3 matrix multiplication */}
      <rect x="14" y="10" width="398" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="213" y="31" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Matrix Multiplication AB (2×2) × (2×3) = (2×3)
      </text>
      <text x="213" y="47" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Inner dims match (2 = 2); entry (i, j) = (row i of A) · (col j of B)
      </text>

      <rect x="28" y="62" width="84" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="70" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">A (2×2)</text>
      <text x="70" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[ 2  −1 ]</text>
      <text x="70" y="112" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[ 1   3 ]</text>

      <text x="122" y="95" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-muted)">×</text>

      <rect x="132" y="62" width="112" height="58" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="188" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">B (2×3)</text>
      <text x="188" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[ 1   0   2 ]</text>
      <text x="188" y="112" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[ 4   1  −1 ]</text>

      <text x="255" y="95" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-muted)">=</text>

      <rect x="266" y="62" width="132" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="332" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">AB (2×3)</text>
      <text x="332" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[ −2  −1   5 ]</text>
      <text x="332" y="112" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[ 13   3  −1 ]</text>

      <rect x="28" y="132" width="370" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="150" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        (AB)₁₁ = 2(1) + (−1)(4) = −2   ·   (AB)₁₃ = 2(2) + (−1)(−1) = 5
      </text>
      <text x="42" y="169" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (AB)₂₁ = 1(1) + 3(4) = 13      ·   Shape rule: (m×k)(k×n) → (m×n)
      </text>

      {/* Right: 2x2 Elimination by hand */}
      <rect x="426" y="10" width="380" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="616" y="31" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Hand-Solved 2×2 Elimination
      </text>
      <text x="616" y="47" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Kill x₁ in Row 2 by adding ½ × Row 1
      </text>

      <rect x="442" y="60" width="348" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="616" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Start:  2x₁ − x₂ = 0   |   −x₁ + 2x₂ = 3
      </text>
      <text x="616" y="89" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        R₂ ← R₂ + (1/2) R₁   (eliminates −x₁ because −1 + ½·2 = 0)
      </text>

      <rect x="442" y="102" width="348" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="616" y="118" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Triangular:  2x₁ − x₂ = 0   |   (3/2)x₂ = 3
      </text>
      <text x="616" y="131" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Solve bottom-up: x₂ = 3 ÷ (3/2) = 2
      </text>

      <rect x="442" y="144" width="348" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="616" y="162" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Back-substitute: 2x₁ − 2 = 0 ⇒ x₁ = 1, x₂ = 2 ✓
      </text>
      <text x="616" y="177" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Check: 2(1) − 2 = 0 ✓ and −1 + 2(2) = 3 ✓
      </text>
    </svg>
  );
}

function RowVsColumnPictureSvg() {
  // System: 2*x1 - x2 = 0, -x1 + 2*x2 = 3 -> solution x = [1, 2]^T
  // Left origin (145, 158), scale 22 px/unit
  // Right origin (545, 156), scale 20 px/unit
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of the Row Picture showing two intersecting lines versus the Column Picture showing linear combination 1*a1 + 2*a2 = b"
    >
      <defs>
        <marker id="rc-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="rc-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="rc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Row Picture */}
      <rect x="14" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="30" y="32" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Row Picture (Intersecting Lines / Hyperplanes)
      </text>
      <text x="30" y="48" fontSize="10" fill="var(--text-muted)">
        Each row defines one constraint line; solution lies on ALL rows
      </text>

      {/* Axes */}
      <line x1="56" y1="158" x2="310" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="145" y1="64" x2="145" y2="184" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Line 1: 2x1 - x2 = 0 -> (-0.5,-1) to (2,4) => (134,180) to (189,70) */}
      <line x1="134" y1="180" x2="189" y2="70" stroke="var(--accent)" strokeWidth="2.3" />
      <text x="195" y="78" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        2x₁ − x₂ = 0
      </text>

      {/* Line 2: -x1 + 2x2 = 3 -> (-2,0.5) to (4,3.5) => (101,147) to (233,81) */}
      <line x1="101" y1="147" x2="233" y2="81" stroke="var(--teal)" strokeWidth="2.3" />
      <text x="238" y="96" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        −x₁ + 2x₂ = 3
      </text>

      {/* Intersection (1, 2) => (167, 114) */}
      <circle cx="167" cy="114" r="5" fill="var(--ok)" />
      <rect x="174" y="108" width="96" height="20" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="222" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x = (1, 2)
      </text>

      <rect x="30" y="186" width="354" height="22" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="201" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hard to draw in ℝⁿ for n &gt; 3 (n hyperplanes)
      </text>

      {/* Right: Column Picture */}
      <rect x="420" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Column Picture (Linear Combination Ax = b)
      </text>
      <text x="436" y="48" fontSize="10" fill="var(--text-muted)">
        Mix columns x₁a₁ + x₂a₂ to synthesize Right-Hand Side (RHS) b
      </text>

      {/* Axes */}
      <line x1="452" y1="156" x2="778" y2="156" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="545" y1="64" x2="545" y2="184" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Parallelogram guides: a1=[2,-1], 2*a2=[-2,4], sum=[0,3] */}
      <line x1="585" y1="176" x2="545" y2="96" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="505" y1="76" x2="545" y2="96" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 3" />

      {/* Vector a1 */}
      <line x1="545" y1="156" x2="585" y2="176" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#rc-arr-acc)" />
      <text x="592" y="177" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1·a₁ = [2,−1]ᵀ
      </text>

      {/* Vector 2*a2 */}
      <line x1="545" y1="156" x2="505" y2="76" stroke="var(--teal)" strokeWidth="2.4" markerEnd="url(#rc-arr-teal)" />
      <text x="498" y="80" textAnchor="end" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2·a₂
      </text>

      {/* Target b = [0, 3]^T */}
      <line x1="545" y1="156" x2="545" y2="96" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#rc-arr-ok)" />
      <rect x="556" y="84" width="120" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="616" y="99" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        b = [0, 3]ᵀ ✓
      </text>

      <rect x="436" y="186" width="354" height="22" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="201" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Solvable iff b ∈ Span&#123;a₁, …, aₙ&#125; = C(A)
      </text>
    </svg>
  );
}

function SolutionRegimesSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three solution outcomes for square linear system Ax = b: unique solution, infinitely many solutions, and zero solutions"
    >
      <defs>
        <marker id="reg-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="reg-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="reg-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Panel 1: Unique */}
      <rect x="14" y="10" width="252" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="140" y="32" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        1. Unique Solution (1)
      </text>
      <text x="140" y="48" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Columns independent · Full rank
      </text>
      <circle cx="80" cy="126" r="3.5" fill="var(--text)" />
      <line x1="80" y1="126" x2="156" y2="126" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#reg-arr-ok)" />
      <text x="162" y="130" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">a₁</text>
      <line x1="80" y1="126" x2="104" y2="72" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#reg-arr-ok)" />
      <text x="110" y="76" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">a₂</text>
      <circle cx="176" cy="88" r="4.2" fill="var(--accent)" />
      <text x="184" y="92" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">b ∈ ℝ²</text>
      <text x="140" y="168" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        N(A) = &#123;0&#125; ⇒ exactly 1 x
      </text>

      {/* Panel 2: Infinitely Many */}
      <rect x="284" y="10" width="252" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        2. Infinitely Many (∞)
      </text>
      <text x="410" y="48" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Dependent cols · b inside Span
      </text>
      <line x1="316" y1="138" x2="504" y2="74" stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="348" cy="127" r="3.5" fill="var(--text)" />
      <line x1="348" y1="127" x2="410" y2="106" stroke="var(--warn)" strokeWidth="2.4" markerEnd="url(#reg-arr-warn)" />
      <text x="394" y="100" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">a₁, a₂</text>
      <circle cx="468" cy="86" r="4.2" fill="var(--accent)" />
      <text x="476" y="102" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">b ∈ C(A)</text>
      <text x="410" y="168" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        dim N(A) ≥ 1 ⇒ xₚ + c·xₙ
      </text>

      {/* Panel 3: Zero Solutions */}
      <rect x="554" y="10" width="252" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="680" y="32" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        3. Zero Solutions (0)
      </text>
      <text x="680" y="48" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Dependent cols · b outside Span
      </text>
      <line x1="586" y1="138" x2="774" y2="74" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="618" cy="127" r="3.5" fill="var(--text)" />
      <line x1="618" y1="127" x2="680" y2="106" stroke="var(--accent)" strokeWidth="2.3" markerEnd="url(#reg-arr-acc)" />
      <circle cx="722" cy="134" r="4.5" fill="var(--danger)" />
      <text x="728" y="148" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">b ∉ C(A)</text>
      <text x="680" y="168" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Contradiction: 0 = nonzero
      </text>
    </svg>
  );
}

function LuMultiplierAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Exact Lower-Upper (LU) matrix factorization of 3x3 matrix A into unit lower-triangular L storing elimination multipliers and upper-triangular U storing pivots"
    >
      <rect x="14" y="10" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="12" fontWeight="700" fill="var(--text)">
        Lower–Upper (LU) Factorization: Elimination Multipliers Slot Directly Into L
      </text>
      <text x="30" y="48" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        E₃₂ E₃₁ E₂₁ A = U  ⇒  A = (E₂₁⁻¹ E₃₁⁻¹ E₃₂⁻¹) U = L U  (no fill-in interference top-to-bottom!)
      </text>

      {/* Matrix A */}
      <rect x="30" y="64" width="184" height="96" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="122" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Original A
      </text>
      <text x="122" y="104" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [  1   2   1 ]
      </text>
      <text x="122" y="124" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [  2   5   4 ]
      </text>
      <text x="122" y="144" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [ −1   0   5 ]
      </text>

      <text x="232" y="118" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-muted)">=</text>

      {/* Matrix L */}
      <rect x="250" y="64" width="234" height="96" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="367" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Unit Lower L (Multipliers ℓᵢⱼ)
      </text>
      <text x="367" y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [  1    0   0 ]
      </text>
      <text x="367" y="124" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        [  2    1   0 ]  (ℓ₂₁=2)
      </text>
      <text x="367" y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        [ −1    2   1 ]  (ℓ₃₁,ℓ₃₂)
      </text>

      <text x="502" y="118" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-muted)">·</text>

      {/* Matrix U */}
      <rect x="520" y="64" width="270" height="96" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="655" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Upper Echelon U (Pivots d₁,d₂,d₃)
      </text>
      <text x="655" y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        [  1    2    1 ]  (d₁ = 1)
      </text>
      <text x="655" y="124" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        [  0    1    2 ]  (d₂ = 1)
      </text>
      <text x="655" y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        [  0    0    2 ]  (d₃ = 2)
      </text>

      {/* Footer note */}
      <rect x="30" y="170" width="760" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="185" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Factor A = LU once in (2/3)n³ FLOPs; then solve any new b via Ly = b and Ux = y in just 2n² FLOPs!
      </text>
    </svg>
  );
}

export const systemsAndGaussianEliminationTopic: Topic = {
  id: 'systems-and-gaussian-elimination',
  number: '1.1',
  title: 'Systems of Equations, Column Geometry & Gaussian Elimination',
  summary:
    'Row vs. Column geometry of Ax = b, exact 3×3 forward elimination, Reduced Row Echelon Form (RREF), pivots, free variables, rank, and Partial Pivoting Lower–Upper (PA = LU) stability.',
  status: 'ready',
  sections: [
    {
      id: 'row-vs-column-picture',
      number: '1.1.1',
      title: 'Two Pictures of Ax = b: Intersecting Hyperplanes vs. Column Combinations',
      depth: 'concept',
      summary:
        'Contrast the Row Picture (intersecting hyperplanes) with the Column Picture (Ax = b as a linear combination of columns), establishing existence and uniqueness through Column Span and Nullspace.',
      prerequisites: [],
      terms: [
        'Vector & ℝⁿ',
        'Dot Product & Transpose Aᵀ',
        'Matrix Multiplication',
        'Row Picture',
        'Column Picture',
        'Linear Combination',
        'Column Space C(A)',
        'Nullspace N(A) / ker(A)',
      ],
      slides: [
        {
          id: 'vectors-dot-transpose-primer',
          title: 'Zero-Jargon On-Ramp: Vectors, Dot Products & Matrix Transpose (Aᵀ)',
          subtitle:
            'Every concrete building block defined on-canvas with small 2D/2×3 arithmetic—zero assumed prior linear algebra',
          tag: 'Basics · First Principles',
          fragments: 2,
          takeaway:
            'A vector in ℝⁿ is an ordered list of n numbers; the dot product u·v = uᵀv multiplies matching entries and sums them to one scalar, and transpose Aᵀ flips rows into columns.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <VectorDotTransposeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Plain-English Notation Primer
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\mathbb{R}^n" /> means the set of all lists of <MathFormula tex="n" /> real
                      numbers (e.g., <MathFormula tex="u = [2, 1]^T \in \mathbb{R}^2" />). Writing{' '}
                      <MathFormula tex="u^T" /> (<strong>transpose</strong>) turns a tall column into a flat row so we
                      can save space on the page—and for a matrix <MathFormula tex="A" />,{' '}
                      <MathFormula tex="A^T" /> swaps row <MathFormula tex="i" /> with column <MathFormula tex="i" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Dot Product, Length &amp; Perpendicularity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The <strong>dot product</strong> <MathFormula tex="u \cdot v = u^T v = \sum_i u_i v_i" /> yields
                      one number: zero means perpendicular (<MathFormula tex="u \perp v" />), positive means roughly
                      same direction. The Euclidean length is{' '}
                      <MathFormula tex="\|u\|_2 = \sqrt{u^T u}" />—just the Pythagorean theorem!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to <strong>Linear Algebra</strong>! If you are studying cold with no other tabs open, pause on
                the three panels above—every single symbol in the rest of this 8-chapter handbook builds directly from
                them:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (Vectors as Arrows &amp; Lists):</strong> Picture <MathFormula tex="u = [2, 1]^T" />{' '}
                  as walking 2 steps right and 1 step up. Adding <MathFormula tex="u + v" /> simply adds matching
                  coordinates (<MathFormula tex="[2+1, 1+2] = [3, 3]" />), which places the arrows tip-to-tail along a
                  parallelogram. Scaling by 2 (<MathFormula tex="2u = [4, 2]" />) doubles the arrow’s length.
                </li>
                <li>
                  <strong>Panel 2 (Dot Product):</strong> Multiply matching positions and sum them up:{' '}
                  <MathFormula tex="u \cdot v = (2)(1) + (1)(2) = 4" />. Try testing{' '}
                  <MathFormula tex="[2, 1] \cdot [-1, 2] = -2 + 2 = 0" />—those two arrows meet at an exact 90° right
                  angle! That single test (<MathFormula tex="u^T v = 0" />) powers orthogonality in Chapter 3,
                  Fourier transforms, and Transformer query-key attention scores.
                </li>
                <li>
                  <strong>Panel 3 (Transpose <MathFormula tex="A^T" />):</strong> A <MathFormula tex="2 \times 3" />{' '}
                  matrix has 2 rows and 3 columns. Transposing flips its shape to <MathFormula tex="3 \times 2" /> so
                  row 1 (<MathFormula tex="[1, 2, 3]" />) becomes column 1. Memorize the shape flip:{' '}
                  <MathFormula tex="(m \times n)^T = (n \times m)" />.
                </li>
              </ul>
              <Callout kind="invariant" title="Vocabulary Preview: What We Solve Next">
                Two shorthand sets appear constantly across this book: the <strong>Column Space</strong>{' '}
                <MathFormula tex="\mathcal{C}(A)" /> (all vectors reachable by mixing the columns of{' '}
                <MathFormula tex="A" />) and the <strong>Nullspace / Kernel</strong>{' '}
                <MathFormula tex="\mathcal{N}(A) = \ker(A)" /> (all inputs <MathFormula tex="x" /> that{' '}
                <MathFormula tex="A" /> crushes to <MathFormula tex="0" />: <MathFormula tex="Ax = 0" />). Both are
                just plain English names for solution sets!
              </Callout>
            </>
          ),
          terms: ['Vector & ℝⁿ', 'Dot Product & Transpose Aᵀ'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Chapter 1: Vectors and Dot Products)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'matrix-multiply-and-2x2-elim-primer',
          title: 'Worked Arithmetic: Matrix Multiplication (AB) & 2×2 Elimination by Hand',
          subtitle:
            'Tracing a (2×2)×(2×3) matrix product entry-by-entry and solving our first linear system 2x₁ − x₂ = 0, −x₁ + 2x₂ = 3 before generalizing',
          tag: 'Basics · Worked Arithmetic',
          fragments: 2,
          takeaway:
            'Matrix multiplication computes (AB)ᵢⱼ as the dot product of row i of A with column j of B, and 2×2 elimination adds a multiple of Row 1 to Row 2 to create a zero and solve bottom-up.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MatrixMultiplyAnd2x2ElimSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Shape Rule for Matrix Multiplication
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      You can multiply <MathFormula tex="A_{m \times k} B_{k \times n}" /> only when the{' '}
                      <strong>inner dimensions match</strong> (<MathFormula tex="k = k" />). Each output entry is one
                      dot product of length <MathFormula tex="k" />, producing an <MathFormula tex="m \times n" />{' '}
                      matrix. Order matters: in general <MathFormula tex="AB \neq BA" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Writing Equations as Ax = b
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The system <MathFormula tex="2x_1 - x_2 = 0,\; -x_1 + 2x_2 = 3" /> packs coefficients into{' '}
                      <MathFormula tex="A = [[2, -1], [-1, 2]]" />, unknowns into <MathFormula tex="x = [x_1, x_2]^T" />,
                      and targets into <MathFormula tex="b = [0, 3]^T" />—a single compact product{' '}
                      <MathFormula tex="Ax = b" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels of the diagram above with pencil and paper once—doing a single{' '}
                <MathFormula tex="2 \times 3" /> multiply and a single <MathFormula tex="2 \times 2" /> elimination by
                hand locks in the mechanics for the entire course:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Verify Every Remaining Entry of <MathFormula tex="AB" />):</strong> We already showed{' '}
                  <MathFormula tex="(AB)_{11} = -2" />, <MathFormula tex="(AB)_{13} = 5" />, and{' '}
                  <MathFormula tex="(AB)_{21} = 13" />. Check the other three:{' '}
                  <MathFormula tex="(AB)_{12} = 2(0) + (-1)(1) = -1" />,{' '}
                  <MathFormula tex="(AB)_{22} = 1(0) + 3(1) = 3" />, and{' '}
                  <MathFormula tex="(AB)_{23} = 1(2) + 3(-1) = -1" />. Notice also that <MathFormula tex="BA" /> is
                  <em>undefined</em> here because <MathFormula tex="(2\times 3)(2\times 2)" /> has mismatched inner
                  dimensions (<MathFormula tex="3 \neq 2" />)!
                </li>
                <li>
                  <strong>Panel B (Why Elimination Doesn’t Change the Answer):</strong> Adding{' '}
                  <MathFormula tex="\frac{1}{2}" /> of a true equation (<MathFormula tex="2x_1 - x_2 = 0" />) to
                  another true equation (<MathFormula tex="-x_1 + 2x_2 = 3" />) produces a third true equation:{' '}
                  <MathFormula tex="(-1 + 1)x_1 + (2 - \frac{1}{2})x_2 = 3 + 0 \implies \frac{3}{2}x_2 = 3" />.
                  Dividing by <MathFormula tex="\frac{3}{2}" /> gives <MathFormula tex="x_2 = 2" />, and plugging back
                  into Row 1 gives <MathFormula tex="2x_1 - 2 = 0 \implies x_1 = 1" />.
                </li>
              </ul>
              <p>
                Next slide, we look at this <em>exact same</em> system <MathFormula tex="Ax = b" /> through two
                geometric lenses—intersecting lines (Row Picture) versus adding arrows (Column Picture).
              </p>
            </>
          ),
          terms: ['Matrix Multiplication', 'Gaussian Elimination'],
        },
        {
          id: 'row-vs-column-geometry',
          title: 'Row Picture vs. Column Picture: Why Linear Algebra Lives in Columns',
          subtitle: 'Every linear system Ax = b simultaneously asks where n hyperplanes intersect AND how to mix columns of A to hit Right-Hand Side (RHS) b',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'The Row Picture intersects n hyperplanes (impossible to visualize past 3D), whereas the Column Picture expresses Ax = Σ xⱼaⱼ = b directly as mixing columns of A.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RowVsColumnPictureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Row Picture: Dot Products With Rows
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Row <MathFormula tex="i" /> enforces <MathFormula tex="a_{i,\cdot}^T x = b_i" />—a line in{' '}
                      <MathFormula tex="\mathbb{R}^2" />, plane in <MathFormula tex="\mathbb{R}^3" />, or hyperplane in{' '}
                      <MathFormula tex="\mathbb{R}^n" />. Useful for geometric constraints, awkward once{' '}
                      <MathFormula tex="n &gt; 3" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Column Picture: Linear Combinations
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="Ax = x_1 \mathbf{a}_1 + \dots + x_n \mathbf{a}_n = \mathbf{b}" /> asks whether{' '}
                      <MathFormula tex="\mathbf{b}" /> lies in the <strong>Column Space</strong>{' '}
                      <MathFormula tex="\mathcal{C}(A) = \operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}" />—scaling
                      effortlessly to million-dimensional data!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look side-by-side at Panels A and B in the diagram above—both draw the <em>exact same</em>{' '}
                <MathFormula tex="2 \times 2" /> system we just solved by hand (<MathFormula tex="2x_1 - x_2 = 0" />,{' '}
                <MathFormula tex="-x_1 + 2x_2 = 3" />):
              </p>
              <MathFormula
                tex="\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = x_1 \begin{bmatrix} 2 \\ -1 \end{bmatrix} + x_2 \begin{bmatrix} -1 \\ 2 \end{bmatrix} = \begin{bmatrix} 0 \\ 3 \end{bmatrix}."
                display
              />
              <ul>
                <li>
                  <strong>Reading Panel A (Row Picture):</strong> The blue line draws all points{' '}
                  <MathFormula tex="(x_1, x_2)" /> where <MathFormula tex="2x_1 - x_2 = 0" />; the teal line draws
                  where <MathFormula tex="-x_1 + 2x_2 = 3" />. They cross at the single green dot{' '}
                  <MathFormula tex="x = (1, 2)" />. That works great in 2D, gets messy with planes in 3D, and becomes
                  impossible to draw for 1,000 equations.
                </li>
                <li>
                  <strong>Reading Panel B (Column Picture):</strong> Instead of slicing the matrix horizontally, grab
                  its two vertical columns: <MathFormula tex="\mathbf{a}_1 = [2, -1]^T" /> (blue arrow) and{' '}
                  <MathFormula tex="\mathbf{a}_2 = [-1, 2]^T" /> (teal arrow, doubled). Taking{' '}
                  <MathFormula tex="x_1 = 1" /> copy of <MathFormula tex="\mathbf{a}_1" /> plus{' '}
                  <MathFormula tex="x_2 = 2" /> copies of <MathFormula tex="\mathbf{a}_2" /> lands right on the green
                  target arrow <MathFormula tex="\mathbf{b} = [2-2, -1+4]^T = [0, 3]^T" />!
                </li>
              </ul>
              <p>
                Shifting to the <strong>Column Picture</strong> turns solving any size linear system into one clean
                geometric question: can we reach target <MathFormula tex="\mathbf{b}" /> by scaling and adding the
                columns of <MathFormula tex="A" />?
              </p>
            </>
          ),
          terms: ['Row Picture', 'Column Picture', 'Linear Combination', 'Column Space C(A)'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 2.1: Vectors and Linear Equations)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'three-solution-regimes-columns',
          title: 'Existence & Uniqueness Through Column Span: 1, ∞, or 0 Solutions',
          subtitle: 'Formalizing when Ax = b has a unique solution, infinitely many solutions, or zero solutions via Column Space C(A) and Nullspace N(A)',
          tag: 'Concept · Formal Theory',
          fragments: 3,
          takeaway:
            'Existence asks whether b ∈ C(A); uniqueness asks whether the homogeneous Nullspace N(A) = {x : Ax = 0} contains only 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SolutionRegimesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Existence: b ∈ C(A)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="Ax = b" /> has at least one solution iff (if and only if){' '}
                      <MathFormula tex="b" /> is a linear combination of the columns of <MathFormula tex="A" />. If
                      dependent columns span only a line/plane and <MathFormula tex="b" /> sits off it, zero solutions
                      exist!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      2. Uniqueness: N(A) = ker(A) = &#123;0&#125;
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="x_p" /> solves <MathFormula tex="Ax_p = b" /> and any nonzero{' '}
                      <MathFormula tex="x_n \neq 0" /> satisfies <MathFormula tex="Ax_n = 0" />, then{' '}
                      <MathFormula tex="A(x_p + c x_n) = b" /> for every scalar <MathFormula tex="c \in \mathbb{R}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Linear Independence
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Columns <MathFormula tex="\mathbf{a}_1, \dots, \mathbf{a}_n" /> are{' '}
                      <strong>linearly independent</strong> iff{' '}
                      <MathFormula tex="\sum x_j \mathbf{a}_j = \mathbf{0} \implies x = \mathbf{0}" />—guaranteeing at
                      most one solution!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the three panels in the SVG above from left to right—these are the <strong>only three
                possible outcomes</strong> for any linear system <MathFormula tex="Ax = b" /> (you can never have
                exactly 2 or 17 solutions!):
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (Unique = 1 solution):</strong> Columns <MathFormula tex="a_1, a_2" /> point in
                  different directions, so their combinations cover the whole plane <MathFormula tex="\mathbb{R}^2" />.
                  Every target <MathFormula tex="b" /> has one unique recipe <MathFormula tex="x" />, and the only way
                  to get <MathFormula tex="0" /> is <MathFormula tex="x = 0" /> (<MathFormula tex="\mathcal{N}(A) = \ker(A) = \{0\}" />).
                </li>
                <li>
                  <strong>Panel 2 (Infinitely many = ∞ solutions):</strong> Here <MathFormula tex="a_2" /> lies on the
                  same dashed line as <MathFormula tex="a_1" /> (redundant!). Luckily <MathFormula tex="b" /> also sits
                  on that line, so you can reach <MathFormula tex="b" /> in infinitely many ways by trading copies of{' '}
                  <MathFormula tex="a_1" /> for copies of <MathFormula tex="a_2" />.
                </li>
                <li>
                  <strong>Panel 3 (Zero solutions):</strong> Columns still collapse onto one dashed line, but target{' '}
                  <MathFormula tex="b" /> sits off the line—no scaling and adding can ever leave that line!
                </li>
              </ul>
              <MathFormula
                tex="x_{\text{complete}} = x_p + x_n, \quad \text{where } A x_p = b \text{ and } A x_n = 0."
                display
              />
              <Callout kind="invariant" title="Square Invertible Trichotomy">
                Note that mathematicians write <strong>kernel</strong> <MathFormula tex="\ker(A)" /> and engineers
                often write <strong>nullspace</strong> <MathFormula tex="\mathcal{N}(A)" />—they mean the exact same
                set <MathFormula tex="\{x : Ax = 0\}" />. When <MathFormula tex="A" /> is square (
                <MathFormula tex="n \times n" />) with linearly independent columns,{' '}
                <MathFormula tex="\mathcal{C}(A) = \mathbb{R}^n" /> AND <MathFormula tex="\ker(A) = \{0\}" />, so{' '}
                <MathFormula tex="Ax = b" /> has a <strong>unique</strong> solution for <em>every</em>{' '}
                <MathFormula tex="b \in \mathbb{R}^n" />.
              </Callout>
            </>
          ),
          terms: ['Column Space C(A)', 'Nullspace N(A)', 'Linear Independence'],
          references: [
            {
              label: 'Linear Algebra Done Right (4th ed., Chapter 2–3: Finite-Dimensional Vector Spaces & Linear Maps)',
              authors: 'Axler, S.',
              venue: 'Springer',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-column-picture',
          title: 'Diagnostic Check: Column Dependence & Complete Solutions',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'Linearly dependent columns create a nontrivial Nullspace N(A) ≠ {0}; whether Ax = b has 0 or ∞ solutions depends on whether b ∈ C(A).',
          visual: (
            <CheckQuestion
              scenario="A 3×3 matrix A = [a₁, a₂, a₃] has linearly independent columns a₁, a₂, while a₃ = 2a₁ − a₂. Let b = 3a₁ + a₂."
              prompt="How many solutions does Ax = b have, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Zero solutions, because dependent columns make A singular',
                  detail: 'Any singular matrix has det(A) = 0 and therefore cannot be solved.',
                },
                {
                  id: 'b',
                  label: 'Infinitely many solutions: x = [3, 1, 0]ᵀ + c·[−2, 1, 1]ᵀ',
                  detail: 'b = 3a₁ + a₂ lies inside C(A), and 2a₁ − a₂ − a₃ = 0 yields a 1D Nullspace.',
                },
                {
                  id: 'c',
                  label: 'A unique solution x = [3, 1, 0]ᵀ, since a₁ and a₂ are independent',
                  detail: 'Setting x₃ = 0 leaves one unique combination of a₁ and a₂.',
                },
                {
                  id: 'd',
                  label: 'Two solutions: x = [3, 1, 0]ᵀ and x = [1, 2, 1]ᵀ only',
                  detail: 'Replacing a₁, a₂ with a₃ yields one discrete alternative vector.',
                },
              ]}
              correctId="b"
              explanation="Because b = 3a₁ + 1a₂ + 0a₃, xₚ = [3, 1, 0]ᵀ is a valid particular solution (b ∈ C(A)). Furthermore, a₃ = 2a₁ − a₂ rearranges to −2a₁ + 1a₂ + 1a₃ = 0, meaning xₙ = [−2, 1, 1]ᵀ lies in N(A). Adding any scalar multiple c·xₙ gives A(xₚ + c·xₙ) = b + c·0 = b—infinitely many solutions!"
            />
          ),
          notes: (
            <>
              <p>
                Let’s check why <strong>Option B</strong> wins and why each distractor reflects a classic misconception:
              </p>
              <ul>
                <li>
                  <strong>Why Option A is wrong:</strong> A singular matrix (<MathFormula tex="\det A = 0" />) fails to
                  have a <em>unique</em> solution—that splits into 0 solutions (if <MathFormula tex="b \notin \mathcal{C}(A)" />)
                  OR infinitely many solutions (if <MathFormula tex="b \in \mathcal{C}(A)" />). Here{' '}
                  <MathFormula tex="b = 3a_1 + a_2" /> is explicitly built from the columns!
                </li>
                <li>
                  <strong>Why Option C is wrong:</strong> <MathFormula tex="[3, 1, 0]^T" /> is a valid{' '}
                  <em>particular</em> solution <MathFormula tex="x_p" />, not the only one, because{' '}
                  <MathFormula tex="a_3 = 2a_1 - a_2" /> rearranges to <MathFormula tex="-2a_1 + a_2 + a_3 = 0" />.
                  Adding any multiple <MathFormula tex="c \cdot [-2, 1, 1]^T" /> leaves <MathFormula tex="Ax" />{' '}
                  unchanged.
                </li>
                <li>
                  <strong>Why Option D is wrong:</strong> Linear combinations allow <em>any</em> real scalar{' '}
                  <MathFormula tex="c \in \mathbb{R}" />, not just 0 or 1—so you get an entire continuous line of
                  solutions, never just two discrete points.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'forward-elimination-rref-rank',
      number: '1.1.2',
      title: 'Forward Elimination, Reduced Row Echelon Form (RREF) & Rank',
      depth: 'mechanism',
      summary:
        'Execute exact 3×3 Gaussian forward elimination and back-substitution, then reduce any rectangular matrix to its unique Reduced Row Echelon Form (RREF) to read off pivots, free variables, and rank.',
      prerequisites: ['Section 1.1.1 (Row vs. Column Picture)'],
      terms: [
        'Gaussian Elimination',
        'Pivot',
        'Back-Substitution',
        'Reduced Row Echelon Form (RREF)',
        'Free Variable',
        'Rank',
      ],
      slides: [
        {
          id: 'worked-3x3-forward-elimination',
          title: 'Exact 3×3 Forward Elimination & Back-Substitution',
          subtitle: 'Hand-traceable worked example: eliminating entries below each diagonal pivot to turn a coupled 3×3 system into upper-triangular [U | y]',
          tag: 'Mechanism · Worked Example',
          fragments: 0,
          takeaway:
            'Forward elimination subtracts multiples ℓᵢⱼ = Aᵢⱼ / pivotⱼ of upper rows to zero out below the diagonal; back-substitution then solves bottom-up from xₙ to x₁.',
          visual: (
            <StateTrace
              title="3×3 Forward Elimination & Back-Substitution: A = [[1,2,1],[2,5,4],[-1,0,5]], b = [4,11,4]ᵀ"
              columns={['Augmented Row / Phase', 'State', 'Transition']}
              steps={[
                {
                  label: 'Initial [A | b]',
                  summary:
                    'Select pivot d₁ = A₁₁ = 1 in row 1, col 1. Compute column-1 multipliers ℓ₂₁ = 2/1 = 2 and ℓ₃₁ = (−1)/1 = −1.',
                  state: {
                    'Row 1': '[  1,  2,  1  |   4 ]  ← pivot d₁ = 1',
                    'Row 2': '[  2,  5,  4  |  11 ]  (ℓ₂₁ = 2)',
                    'Row 3': '[ −1,  0,  5  |   4 ]  (ℓ₃₁ = −1)',
                    'Phase': 'Column 1 setup',
                  },
                },
                {
                  label: 'Eliminate Col 1',
                  summary:
                    'Apply R₂ ← R₂ − 2R₁ and R₃ ← R₃ − (−1)R₁ = R₃ + R₁. Both entries below d₁ become 0; new pivot d₂ = 1 appears at (2, 2).',
                  state: {
                    'Row 1': '[  1,  2,  1  |   4 ]  ← pivot d₁ = 1',
                    'Row 2': '[  0,  1,  2  |   3 ]  ← pivot d₂ = 1',
                    'Row 3': '[  0,  2,  6  |   8 ]  (ℓ₃₂ = 2/1 = 2)',
                    'Phase': 'Column 1 eliminated; pivot d₂ = 1',
                  },
                },
                {
                  label: 'Upper Echelon [U | y]',
                  summary:
                    'Apply R₃ ← R₃ − 2R₂: [0, 2, 6 | 8] − 2·[0, 1, 2 | 3] = [0, 0, 2 | 2]. All 3 diagonal pivots are nonzero: (1, 1, 2)!',
                  state: {
                    'Row 1': '[  1,  2,  1  |   4 ]  (d₁ = 1)',
                    'Row 2': '[  0,  1,  2  |   3 ]  (d₂ = 1)',
                    'Row 3': '[  0,  0,  2  |   2 ]  ← pivot d₃ = 2',
                    'Phase': 'U x = y ready for back-substitution',
                  },
                },
                {
                  label: 'Back-Substitution',
                  status: 'ok',
                  summary:
                    'Solve row 3: 2x₃ = 2 ⇒ x₃ = 1. Row 2: x₂ + 2(1) = 3 ⇒ x₂ = 1. Row 1: x₁ + 2(1) + 1(1) = 4 ⇒ x₁ = 1.',
                  state: {
                    'Row 1': 'x₁ = 4 − 2(1) − 1(1) = 1',
                    'Row 2': 'x₂ = 3 − 2(1) = 1',
                    'Row 3': 'x₃ = 2 / 2 = 1',
                    'Phase': 'Exact solution x = [1, 1, 1]ᵀ (Ax = b ✓)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Look at the multiplier formula <MathFormula tex="\ell_{ij} = A_{ij} / \text{pivot}_j" /> in Step 1 of
                the state trace above. That ratio is chosen specifically so that{' '}
                <MathFormula tex="A_{ij} - \ell_{ij} \cdot \text{pivot}_j = 0" />. Walk through the trace line by line:
              </p>
              <ul>
                <li>
                  <strong>Column 1:</strong> Pivot is <MathFormula tex="d_1 = 1" />. Row 2 has entry{' '}
                  <MathFormula tex="2" />, so <MathFormula tex="\ell_{21} = 2/1 = 2" />; subtracting{' '}
                  <MathFormula tex="2R_1" /> updates the whole row, including RHS <MathFormula tex="11 - 2(4) = 3" />.
                  Row 3 has <MathFormula tex="-1" />, so <MathFormula tex="\ell_{31} = -1" /> and subtracting{' '}
                  <MathFormula tex="-R_1" /> means <em>adding</em> <MathFormula tex="R_1" />, giving RHS{' '}
                  <MathFormula tex="4 + 4 = 8" />.
                </li>
                <li>
                  <strong>Column 2 &amp; Back-Substitution:</strong> Subtracting <MathFormula tex="2R_2" /> from Row 3
                  leaves a single equation in one unknown (<MathFormula tex="2x_3 = 2" />). Solving bottom-up gives{' '}
                  <MathFormula tex="x = [1, 1, 1]^T" />—verify against Row 2 of the original matrix:{' '}
                  <MathFormula tex="2(1) + 5(1) + 4(1) = 11" /> ✓.
                </li>
              </ul>
              <Callout kind="invariant" title="Zero Pivots Trigger Row Exchanges (or Singularity)">
                If the current diagonal entry <MathFormula tex="A_{jj} = 0" />, you <strong>cannot divide by zero</strong>{' '}
                to form <MathFormula tex="\ell_{ij}" />. Look down column <MathFormula tex="j" /> for a nonzero entry in
                rows <MathFormula tex="i &gt; j" /> and swap rows! If every entry at or below <MathFormula tex="(j, j)" />{' '}
                is <MathFormula tex="0" />, column <MathFormula tex="j" /> is a <strong>free column</strong> and{' '}
                <MathFormula tex="A" /> has no pivot there.
              </Callout>
            </>
          ),
          terms: ['Gaussian Elimination', 'Pivot', 'Back-Substitution'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 2.2: The Idea of Elimination)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'rref-pivots-free-rank',
          title: 'Reduced Row Echelon Form (RREF), Pivots, Free Variables & Rank',
          subtitle: 'Extending Row Echelon Form (REF) upward with Gauss–Jordan sweeps yields the canonical RREF—exposing exact rank r and Nullspace basis',
          tag: 'Mechanism · Canonical Structure',
          fragments: 2,
          takeaway:
            'Every matrix A has one unique RREF R: the number of leading 1-pivots equals rank(A), and the n − r non-pivot columns parameterize the free variables of Ax = 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="From Matrix A (3×4) to Row Echelon Form (REF) and Reduced Row Echelon Form (RREF)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Original 3×4 Matrix A',
                    tex: 'A = \\begin{bmatrix} 1 & 2 & 1 & 4 \\\\ 2 & 4 & 3 & 10 \\\\ 1 & 2 & 2 & 6 \\end{bmatrix}',
                    note: 'Notice Col 2 = 2·Col 1, and Col 4 = 2·Col 1 + 2·Col 3 (expect rank r = 2 & 2 free variables).',
                  },
                  {
                    label: 'Forward Sweep → Row Echelon Form (REF)',
                    tex: 'U = \\begin{bmatrix} \\mathbf{1} & 2 & 1 & 4 \\\\ 0 & 0 & \\mathbf{1} & 2 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}',
                    note: 'R₂ ← R₂ − 2R₁ = [0,0,1,2]; R₃ ← R₃ − R₁ = [0,0,1,2]; R₃ ← R₃ − R₂ = [0,0,0,0]. Pivots sit in cols 1 & 3 (rank r = 2).',
                  },
                  {
                    label: 'Backward Upward Sweep → Reduced Row Echelon Form (RREF)',
                    tex: 'R = \\begin{bmatrix} \\mathbf{1} & 2 & 0 & 2 \\\\ 0 & 0 & \\mathbf{1} & 2 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}',
                    note: 'R₁ ← R₁ − R₂ clears above pivot 2! Every pivot is 1 with 0s BOTH above and below it.',
                  },
                  {
                    label: 'Special Solutions (Nullspace N(A) from Free Variables x₂, x₄)',
                    tex: 'x_1 = -2x_2 - 2x_4,\\; x_3 = -2x_4 \\implies \\mathcal{N}(A) = \\operatorname{Span}\\left\\{ \\begin{bmatrix} -2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix},\\; \\begin{bmatrix} -2 \\\\ 0 \\\\ -2 \\\\ 1 \\end{bmatrix} \\right\\}',
                    note: 'Set one free variable to 1 and the others to 0: dim N(A) = n − r = 4 − 2 = 2!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Uniqueness of RREF &amp; Rank r
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Different row-swap choices produce different Upper Echelon forms <MathFormula tex="U" />, yet{' '}
                      <strong>every valid sequence of row operations lands on the exact same RREF</strong>{' '}
                      <MathFormula tex="R" />. Its nonzero row count equals pivot column count:{' '}
                      <MathFormula tex="\operatorname{rank}(A) = r" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Rank–Nullity Partition: r + (n − r) = n
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every one of the <MathFormula tex="n" /> columns is either a <strong>pivot column</strong> (
                      <MathFormula tex="r" /> of them) or a <strong>free column</strong> (<MathFormula tex="n - r" /> of
                      them). Hence <MathFormula tex="\operatorname{rank}(A) + \dim \mathcal{N}(A) = n" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the four strict conditions defining <strong>Reduced Row Echelon Form (RREF)</strong>:
              </p>
              <ol>
                <li>All zero rows sit at the bottom of the matrix.</li>
                <li>The first nonzero entry (<strong>pivot</strong>) in each nonzero row is strictly <MathFormula tex="1" />.</li>
                <li>Each pivot sits strictly to the right of the pivot in the row above it.</li>
                <li>Every entry <strong>above and below</strong> a pivot is <MathFormula tex="0" />.</li>
              </ol>
              <p>
                Double-check both special solutions in Step 4 against original <MathFormula tex="A" />:
                <MathFormula tex="A[-2, 1, 0, 0]^T = [-2+2, -4+4, -2+2]^T = 0" /> and{' '}
                <MathFormula tex="A[-2, 0, -2, 1]^T = [-2-2+4, -4-6+10, -2-4+6]^T = 0" />.
              </p>
            </>
          ),
          terms: ['Reduced Row Echelon Form (RREF)', 'Row Echelon Form (REF)', 'Free Variable', 'Rank'],
          references: [
            {
              label: 'Linear Algebra and Its Applications (6th ed., Section 1.2: Row Reduction and Echelon Forms)',
              authors: 'Lay, D. C., Lay, S. R., & McDonald, J. J.',
              venue: 'Pearson',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-rref-free-vars',
          title: 'Diagnostic Check: Reading Rank, Free Variables & Nullspace From RREF',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            'In RREF, pivot columns carry leading 1s and fix dependent variables; free columns lack pivots and generate the n − r special solutions of N(A).',
          visual: (
            <CheckQuestion
              scenario="After row reduction, a 3×4 matrix A has Reduced Row Echelon Form (RREF): Row 1 = [1, −3, 0, 2], Row 2 = [0, 0, 1, −1], Row 3 = [0, 0, 0, 0]."
              prompt="What are rank(A), the free variables, and a basis for the Nullspace N(A)?"
              options={[
                {
                  id: 'a',
                  label: 'rank = 2; free vars x₂, x₄; basis {[3, 1, 0, 0]ᵀ, [−2, 0, 1, 1]ᵀ}',
                  detail: 'Pivots sit in cols 1 & 3; x₁ = 3x₂ − 2x₄ and x₃ = x₄.',
                },
                {
                  id: 'b',
                  label: 'rank = 2; free vars x₁, x₃; basis {[1, 0, 0, 0]ᵀ, [0, 0, 1, 0]ᵀ}',
                  detail: 'Columns with leading 1s correspond to free coordinates.',
                },
                {
                  id: 'c',
                  label: 'rank = 2; free vars x₂, x₄; basis {[−3, 1, 0, 0]ᵀ, [2, 0, −1, 1]ᵀ}',
                  detail: 'Copy the RREF entries directly without negating when moving to RHS.',
                },
                {
                  id: 'd',
                  label: 'rank = 3; free var x₄ only; basis {[−2, 0, 1, 1]ᵀ}',
                  detail: 'A 3-row matrix with 4 columns always has rank 3 unless all rows are zero.',
                },
              ]}
              correctId="a"
              explanation="Leading 1s sit in column 1 (row 1) and column 3 (row 2), so rank(A) = 2 and the remaining columns {2, 4} are free variables (x₂, x₄). Solving Rx = 0 gives x₁ − 3x₂ + 2x₄ = 0 ⇒ x₁ = 3x₂ − 2x₄, and x₃ − x₄ = 0 ⇒ x₃ = x₄. Setting (x₂=1, x₄=0) yields [3, 1, 0, 0]ᵀ and setting (x₂=0, x₄=1) yields [−2, 0, 1, 1]ᵀ."
            />
          ),
          notes: (
            <>
              <p>
                The sign flip in Step 1 of reading off <MathFormula tex="\mathcal{N}(A)" /> trips up almost everyone
                once, so trace it carefully:
              </p>
              <ul>
                <li>
                  <strong>Option A (correct):</strong> Pivot columns (leading 1s) are 1 and 3, so{' '}
                  <MathFormula tex="\operatorname{rank}(A) = 2" /> and free columns are 2 and 4 (<MathFormula tex="x_2, x_4" />).
                  Row 1 reads <MathFormula tex="x_1 - 3x_2 + 2x_4 = 0 \implies x_1 = +3x_2 - 2x_4" />. Row 2 reads{' '}
                  <MathFormula tex="x_3 - x_4 = 0 \implies x_3 = +x_4" />. Setting <MathFormula tex="(x_2, x_4) = (1, 0)" />{' '}
                  yields <MathFormula tex="[3, 1, 0, 0]^T" />; setting <MathFormula tex="(0, 1)" /> yields{' '}
                  <MathFormula tex="[-2, 0, 1, 1]^T" />.
                </li>
                <li>
                  <strong>Why Options B, C, D fail:</strong> Option B swaps pivot and free variables; Option C forgets
                  to negate entries when moving them to the right-hand side (check: <MathFormula tex="1(-3) - 3(1) = -6 \neq 0" />!);
                  Option D confuses the number of rows (3) with the number of <em>nonzero</em> pivot rows (2). Always
                  confirm <MathFormula tex="R s_j = 0" /> with a quick dot product!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'lu-factorization-partial-pivoting',
      number: '1.1.3',
      title: 'Lower–Upper (LU) Factorization, Partial Pivoting (PA = LU) & IEEE 754 Stability',
      depth: 'internals',
      summary:
        'Encode Gaussian elimination as A = LU to reuse O(n³) factorization across O(n²) triangular solves, prevent 10⁻¹⁶ IEEE 754 swamping with Partial Pivoting PA = LU, and explore blocked LAPACK/GPU execution.',
      prerequisites: ['Section 1.1.2 (Forward Elimination & RREF)'],
      terms: [
        'Lower–Upper (LU) Factorization',
        'Partial Pivoting (PA = LU)',
        'Forward Substitution',
        'Backward Substitution',
        'IEEE 754 Floating-Point',
        'Basic Linear Algebra Subprograms (BLAS)',
        'Linear Algebra Package (LAPACK)',
      ],
      slides: [
        {
          id: 'lu-elimination-matrices',
          title: 'Gaussian Elimination as A = LU: Storing Multipliers in Place',
          subtitle: 'Why recording multipliers ℓᵢⱼ in unit lower-triangular L lets us factor once in O(n³) Floating-Point Operations (FLOPs) and solve new RHS vectors in O(n²)',
          tag: 'Internals · LU Mechanics',
          fragments: 2,
          takeaway:
            'Elimination multipliers slot directly into unit lower-triangular L without cross-term interference, turning subsequent solves Ax = b into fast O(n²) forward/back triangular sweeps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LuMultiplierAnatomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Factor Once: ≈ (2/3)n³ FLOPs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      At step <MathFormula tex="k" />, updating the <MathFormula tex="(n-k)\times(n-k)" /> trailing
                      submatrix takes <MathFormula tex="2(n-k)^2" /> FLOPs. Summing{' '}
                      <MathFormula tex="\sum_{k=1}^{n-1} 2k^2 \approx \frac{2}{3}n^3" /> FLOPs—and{' '}
                      <MathFormula tex="L, U" /> pack in-place inside <MathFormula tex="A" />’s memory!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Solve Many Times: 2n² FLOPs per RHS b
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      To solve <MathFormula tex="LUx = b" /> for any new <MathFormula tex="b" />, first solve{' '}
                      <MathFormula tex="Ly = b" /> (top-down <strong>forward substitution</strong>,{' '}
                      <MathFormula tex="n^2" /> FLOPs), then <MathFormula tex="Ux = y" /> (bottom-up{' '}
                      <strong>backward substitution</strong>, <MathFormula tex="n^2" /> FLOPs)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the three boxes of the diagram above from left to right. In the middle box{' '}
                <MathFormula tex="L" /> (<strong>unit lower-triangular</strong>: 1s on the main diagonal, 0s above it),
                we simply parked the three row-elimination multipliers from Section 1.1.2:{' '}
                <MathFormula tex="\ell_{21} = 2" /> (we subtracted <MathFormula tex="2 R_1" /> from <MathFormula tex="R_2" />),{' '}
                <MathFormula tex="\ell_{31} = -1" /> (we subtracted <MathFormula tex="-1 R_1" /> from{' '}
                <MathFormula tex="R_3" />), and <MathFormula tex="\ell_{32} = 2" /> (we subtracted{' '}
                <MathFormula tex="2 R_2" /> from <MathFormula tex="R_3" />). The right box <MathFormula tex="U" /> holds
                the finished upper-triangular echelon matrix with pivots <MathFormula tex="d_1 = 1, d_2 = 1, d_3 = 2" />.
              </p>
              <p>
                Why do those multipliers slot straight into <MathFormula tex="L" /> without scrambling one another?
                Look at the order of matrix inversion written in the subtitle of the diagram:
              </p>
              <MathFormula
                tex="E_{32} E_{31} E_{21} A = U \implies A = E_{21}^{-1} E_{31}^{-1} E_{32}^{-1} U = L U."
                display
              />
              <p>
                Each inverse <MathFormula tex="E_{ij}^{-1}" /> adds <MathFormula tex="+\ell_{ij}" /> strictly{' '}
                <strong>below</strong> the diagonal in column <MathFormula tex="j" />. Multiplying them left-to-right
                from column 1 to column <MathFormula tex="n-1" /> writes each multiplier into a fresh zero slot with
                zero cross-term interference! (By contrast, the forward elimination product{' '}
                <MathFormula tex="E_{32}E_{31}E_{21}" /> <em>does</em> mix earlier multipliers into later entries.)
                Verify row 3 of <MathFormula tex="LU = A" /> by hand: row 3 of <MathFormula tex="L" /> is{' '}
                <MathFormula tex="[-1, 2, 1]" />, and multiplying by <MathFormula tex="U" /> gives{' '}
                <MathFormula tex="[-1(1)+0+0,\; -1(2)+2(1)+0,\; -1(1)+2(2)+1(2)] = [-1, 0, 5]" />—exact match!
              </p>
              <p>
                Finally, Panels 1 and 2 below the diagram explain why <MathFormula tex="A = LU" /> dominates real
                solvers: factoring costs <MathFormula tex="\approx \frac{2}{3}n^3" /> FLOPs once, and both triangular
                factors pack into <MathFormula tex="A" />’s original array (since <MathFormula tex="L" />’s diagonal is
                implicitly all 1s). Whenever a new target vector <MathFormula tex="b" /> arrives, you skip elimination
                completely and run two tiny triangular sweeps—top-down <MathFormula tex="Ly = b" /> then bottom-up{' '}
                <MathFormula tex="Ux = y" />—for only <MathFormula tex="2n^2" /> FLOPs total.
              </p>
            </>
          ),
          terms: ['Lower–Upper (LU) Factorization', 'Forward Substitution', 'Backward Substitution'],
          references: [
            {
              label: 'Numerical Linear Algebra (Lectures 20–21: Gaussian Elimination & Pivoting)',
              authors: 'Trefethen, L. N. & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'partial-pivoting-ieee754',
          title: 'Partial Pivoting (PA = LU): Stopping Tiny-Pivot IEEE 754 Blowup',
          subtitle: 'Why even a nonzero pivot ε = 10⁻¹⁶ ruins 64-bit Institute of Electrical and Electronics Engineers (IEEE) 754 Floating-Point (FP64) accuracy—and how row swaps keep |ℓᵢⱼ| ≤ 1',
          tag: 'Internals · Numerical Stability',
          fragments: 2,
          takeaway:
            'Tiny pivots generate giant multipliers ℓᵢⱼ = O(1/ε) that swamp trailing digits beyond FP64’s 53-bit significand; Partial Pivoting (PA = LU) swaps the largest |Aᵢⱼ| into the pivot slot so |ℓᵢⱼ| ≤ 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Catastrophic Swamping at ε = 10⁻¹⁶ vs. Partial Pivoting (PA = LU) in IEEE 754 FP64"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Well-Conditioned 2×2 System With Tiny Top-Left Entry ε = 10⁻¹⁶',
                    tex: 'A = \\begin{bmatrix} 10^{-16} & 1 \\\\ 1 & 1 \\end{bmatrix}, \\quad \\mathbf{b} = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} \\quad (\\text{true } x \\approx [1.0,\\; 1.0]^T)',
                    note: 'Machine epsilon in FP64 (53-bit significand) is ε_mach ≈ 2.22×10⁻¹⁶, so fl(1 + 10¹⁶) drops +1 completely!',
                  },
                  {
                    label: 'Naive A = LU (No Pivoting): Giant Multiplier ℓ₂₁ = 10¹⁶ Swamps Data',
                    tex: 'U_{22} = \\operatorname{fl}(1 - 10^{16}) = -10^{16}, \\quad y_2 = \\operatorname{fl}(2 - 10^{16}) = -10^{16}',
                    note: 'Back-substitution gives x₂ = (−10¹⁶)/(−10¹⁶) = 1.0, then x₁ = (1 − 1·1.0)/10⁻¹⁶ = 0.0  →  100% relative error!',
                  },
                  {
                    label: 'Partial Pivoting (PA = LU): Swap R₁ ↔ R₂ So |A₂₁| = 1 Is Pivot',
                    tex: 'P A = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 10^{-16} & 1 \\\\ 1 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 1 \\\\ 10^{-16} & 1 \\end{bmatrix}, \\quad \\ell_{21} = 10^{-16}',
                    note: 'Multiplier |ℓ₂₁| = 10⁻¹⁶ ≤ 1! Updating row 2 gives U₂₂ = fl(1 − 10⁻¹⁶) = 1.0 and y₂ = fl(1 − 2·10⁻¹⁶) = 1.0.',
                  },
                  {
                    label: 'Recovered Full 16-Digit FP64 Precision',
                    tex: 'x_2 = 1.0 / 1.0 = 1.0, \\quad x_1 = (2.0 - 1.0) / 1.0 = 1.0 \\quad (\\text{exact to } 10^{-16}!)',
                    note: 'By always swapping the largest |Aᵢⱼ| (i ≥ j) into row j, Partial Pivoting guarantees every multiplier satisfies |ℓᵢⱼ| ≤ 1.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Swamping Beyond 1 Unit in the Last Place (ULP)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Dividing by <MathFormula tex="10^{-16}" /> amplifies row 1 by <MathFormula tex="10^{16}" />,
                      pushing the original coefficients of row 2 below 1 Unit in the Last Place (ULP) of{' '}
                      <MathFormula tex="10^{16}" /> so IEEE 754 rounds them straight to zero!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Backward Stability &amp; Growth Factor ρ
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Backward error scales with Wilkinson’s growth factor{' '}
                      <MathFormula tex="\rho = \max|U_{ij}| / \max|A_{ij}|" />. Partial Pivoting keeps{' '}
                      <MathFormula tex="|\ell_{ij}| \le 1" /> (practically <MathFormula tex="\rho = O(1)" /> on real
                      matrices, though pathological matrices can hit <MathFormula tex="2^{n-1}" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the IEEE 754 failure in Steps 1–4 above: computer double-precision floats (FP64) keep only
                about <strong>15–17 decimal digits</strong> (53 binary bits of significand). When you add{' '}
                <MathFormula tex="1" /> to <MathFormula tex="-10^{16}" />, the smaller <MathFormula tex="1" /> falls off
                the right end of the 53-bit significand and vanishes completely—called <strong>swamping</strong>!
              </p>
              <p>
                Partial Pivoting fixes this by searching only <strong>column <MathFormula tex="j" /></strong> (rows{' '}
                <MathFormula tex="i \ge j" />, <MathFormula tex="O(n^2)" /> comparisons total) rather than Complete
                Pivoting (searching the whole <MathFormula tex="(n-j)\times(n-j)" /> submatrix, <MathFormula tex="O(n^3)" />{' '}
                comparisons). That guarantees every multiplier satisfies <MathFormula tex="|\ell_{ij}| \le 1" /> while
                keeping memory access column-local—making it the universal default in Linear Algebra Package (LAPACK){' '}
                <code>dgetrf</code>.
              </p>
            </>
          ),
          terms: [
            'Partial Pivoting (PA = LU)',
            'IEEE 754 Floating-Point',
            '64-bit Floating-Point (FP64)',
            'Unit in the Last Place (ULP)',
          ],
          references: [
            {
              label: 'Accuracy and Stability of Numerical Algorithms (2nd ed., Chapter 9: LU Factorization)',
              authors: 'Higham, N. J.',
              venue: 'SIAM',
              year: 2002,
            },
            {
              label: 'IEEE Standard for Floating-Point Arithmetic (IEEE Std 754-2019)',
              authors: 'IEEE Computer Society',
              venue: 'IEEE',
              year: 2019,
            },
          ],
        },
        {
          id: 'lu-code-and-complexity',
          title: 'Production Internals: Blocked LAPACK, Batched GPU Solves & Amortized O(n²)',
          subtitle: 'How Basic Linear Algebra Subprograms (BLAS) Level-3 General Matrix Multiply (GEMM) accelerates Linear Algebra Package (LAPACK) LU factorization on Central Processing Units (CPUs) & Graphics Processing Units (GPUs)',
          tag: 'SOTA · Production Systems',
          fragments: 0,
          takeaway:
            'Factoring PA = LU once and reusing lu_solve cuts multi-step simulation cost from O(k·n³) to O(n³ + k·n²), while panel blocking turns trailing updates into cache-resident BLAS GEMM.',
          visual: (
            <CodeWalkthrough
              title="Amortized LU Factorization (SciPy / LAPACK dgetrf & PyTorch Batched GPU LU)"
              filename="lu_production_solve.py"
              language="python"
              code={`import numpy as np
from scipy.linalg import lu_factor, lu_solve
import torch

# 1. ANTI-PATTERN: Re-factoring A at every time step (k * 2/3 * n^3 FLOPs!)
# for b_t in rhs_steps:
#     x_t = np.linalg.solve(A, b_t)  # wastes ~330x compute for k=500!

# 2. PRODUCTION PATTERN: Factor PA = LU once via LAPACK dgetrf (~2/3 n^3 FLOPs)
lu, piv = lu_factor(A)               # stores L, U in-place + pivot vector piv
solutions = [
    lu_solve((lu, piv), b_t)         # O(2n^2) forward/back solve per step!
    for b_t in rhs_steps             # or lu_solve((lu, piv), B_matrix) in one BLAS call
]

# 3. 2024-2026 GPU BATCHED SOLVE (e.g., Partial Differential Equation (PDE) / Neural ODEs):
# torch.linalg.lu_factor batches thousands of small/medium systems on GPU Tensor Cores
LU_batch, pivots = torch.linalg.lu_factor(A_batch)      # shape: (B, n, n)
X_batch = torch.linalg.lu_solve(LU_batch, pivots, B_batch)`}
              steps={[
                {
                  title: '1. Never Re-Factor Constant A Inside a Time-Step Loop',
                  lines: [5, 6, 7],
                  tag: 'O(k·n³) Trap',
                  explanation:
                    'Calling np.linalg.solve(A, b_t) inside a 500-step implicit solver or Finite Element Method (FEM) loop repeats the (2/3)n³ PA = LU decomposition 500 times—even though A never changed!',
                },
                {
                  title: '2. Factor Once With lu_factor, Solve Many With lu_solve',
                  lines: [9, 10, 11, 12, 13, 14],
                  tag: 'Amortized O(n²)',
                  explanation:
                    'scipy.linalg.lu_factor calls LAPACK dgetrf (General Triangular Factorization), packing L and U into one array plus an integer pivot index array piv. Each lu_solve call runs forward/back substitution in 2n² FLOPs—or packs all RHS columns into a matrix B so triangular solve runs as BLAS Level-3 dtrsm!',
                },
                {
                  title: '3. Panel Blocking & 2024–2026 Batched GPU Solvers',
                  lines: [16, 17, 18, 19],
                  tag: 'GPU / BLAS-3',
                  explanation:
                    'Inside LAPACK dgetrf and cuSOLVER, columns are factored in narrow panels of width nb (e.g., 64–256), and the remaining trailing matrix is updated via one cache-resident BLAS General Matrix Multiply (GEMM) call on CPU Single Instruction, Multiple Data (SIMD) or GPU Tensor Cores. PyTorch’s batched lu_factor / lu_solve executes thousands of PDE or robotics Jacobian solves concurrently on GPU.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how <strong>panel blocking</strong> bridges pure mathematics and hardware memory hierarchies:
                scalar elimination (<MathFormula tex="A_{ij} \leftarrow A_{ij} - \ell_{ik} A_{kj}" />) is bandwidth-bound
                on Dynamic Random-Access Memory (DRAM), whereas updating an <MathFormula tex="(n-k)\times(n-k)" />{' '}
                trailing block using a <MathFormula tex="n_b" />-column panel runs as a single matrix-matrix multiply (
                <MathFormula tex="A_{\text{trail}} \leftarrow A_{\text{trail}} - L_{21} U_{12}" />) at near-peak
                Arithmetic Intensity!
              </p>
              <Callout kind="production" title="Mixed-Precision Iterative Refinement (FP16/BF16 LU → FP64 Accuracy)">
                Modern High-Performance Computing (HPC) solvers (e.g., HPL-MxP / MAGMA) factor <MathFormula tex="PA = LU" />{' '}
                in fast 16-bit or 32-bit Floating-Point (<MathFormula tex="\text{FP16}/\text{FP32}" />) on GPU Tensor
                Cores, compute the residual <MathFormula tex="r = b - Ax" /> in FP64, and run a few{' '}
                <MathFormula tex="O(n^2)" /> LU solves on <MathFormula tex="r" />—achieving full 64-bit accuracy at
                multi-× Tensor Core speed!
              </Callout>
            </>
          ),
          terms: [
            'Basic Linear Algebra Subprograms (BLAS)',
            'Linear Algebra Package (LAPACK)',
            'General Matrix Multiply (GEMM)',
          ],
          references: [
            {
              label: 'LAPACK Users’ Guide (3rd ed., Panel-Blocked LU Factorization xGETRF)',
              authors: 'Anderson, E., Bai, Z., Bischof, C., Blackford, S., Demmel, J., Dongarra, J., et al.',
              venue: 'SIAM',
              year: 1999,
            },
            {
              label: 'A Set of Level 3 Basic Linear Algebra Subprograms',
              authors: 'Dongarra, J. J., Du Croz, J., Hammarling, S., & Duff, I. S.',
              venue: 'ACM Transactions on Mathematical Software (TOMS), 16(1), pp. 1–17',
              year: 1990,
            },
          ],
        },
        {
          id: 'check-pa-lu-pivoting',
          title: 'Diagnostic Check: Partial Pivoting & Multi-RHS Amortization',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.3',
          fragments: 0,
          takeaway:
            'Factoring PA = LU once with Partial Pivoting protects against tiny-pivot swamping and drops k subsequent solves from O(k·n³) to O(k·n²).',
          visual: (
            <CheckQuestion
              scenario="An implicit physics simulator solves Ax⁽ᵗ⁾ = b⁽ᵗ⁾ at k = 500 consecutive time steps with a fixed dense 4000 × 4000 matrix A whose diagonal entries can be as small as 10⁻¹⁵."
              prompt="Which numerical strategy is both backward-stable against tiny pivots and asymptotically fastest?"
              options={[
                {
                  id: 'a',
                  label: 'Call np.linalg.solve(A, b_t) independently inside the 500-step loop',
                  detail: 'Partial Pivoting protects every solve, and re-running keeps roundoff fresh.',
                },
                {
                  id: 'b',
                  label: 'Compute unpivoted A = LU once, then run 500 forward/back solves',
                  detail: 'Avoids row swaps and saves time because A is already square.',
                },
                {
                  id: 'c',
                  label: 'Compute PA = LU once via Partial Pivoting, then run 500 lu_solve sweeps',
                  detail: 'One (2/3)n³ factorization keeps |ℓᵢⱼ| ≤ 1, followed by 500 fast 2n² triangular solves.',
                },
                {
                  id: 'd',
                  label: 'Compute RREF of [A | I] once and multiply x_t = A⁻¹ b_t each step',
                  detail: 'Matrix-vector multiply costs 2n² per step, matching triangular substitution.',
                },
              ]}
              correctId="c"
              explanation="Computing PA = LU once with Partial Pivoting pays the (2/3)n³ cost only once while bounding multipliers |ℓᵢⱼ| ≤ 1 so 10⁻¹⁵ pivots cannot swamp FP64 digits. Then each of the 500 solves runs Ly = Pb and Ux = y in just 2n² FLOPs (~500× faster than calling solve 500 times!). Option B risks catastrophic swamping on 10⁻¹⁵ diagonals, and Option D pays 2n³ (3× LU cost) upfront and loses backward stability."
            />
          ),
          notes: (
            <>
              <p>
                Compare all four options quantitatively for <MathFormula tex="n = 4000, k = 500" />:
              </p>
              <ul>
                <li>
                  <strong>Option C (correct):</strong> Factor <MathFormula tex="PA = LU" /> once (
                  <MathFormula tex="\frac{2}{3}(4000)^3 \approx 4.3 \times 10^{10}" /> FLOPs) with Partial Pivoting so{' '}
                  <MathFormula tex="|\ell_{ij}| \le 1" />, then run 500 triangular solves (
                  <MathFormula tex="500 \times 2(4000)^2 \approx 1.6 \times 10^{10}" /> FLOPs). Total:{' '}
                  <MathFormula tex="\approx 5.9 \times 10^{10}" /> FLOPs, full stability!
                </li>
                <li>
                  <strong>Why A, B, D lose:</strong> Option A repeats the factorization 500 times (
                  <MathFormula tex="\approx 2.1 \times 10^{13}" /> FLOPs—~360× slower!). Option B skips pivoting, so a{' '}
                  <MathFormula tex="10^{-15}" /> pivot produces a <MathFormula tex="10^{15}" /> multiplier that wipes
                  out nearly all 16 digits of FP64 precision. Option D pays <MathFormula tex="2n^3" /> upfront to form{' '}
                  <MathFormula tex="A^{-1}" /> (3× slower factorization AND weaker residual accuracy, proven in Topic 1.2!).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
