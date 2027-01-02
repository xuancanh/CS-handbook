import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function StandardFormConversionSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Transforming a general Linear Program with max objective, inequalities, and free variables into Standard Form min c^T x subject to Ax = b, x >= 0"
    >
      <defs>
        <marker id="std-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: General LP */}
      <rect x="14" y="14" width="248" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="28" y="36" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        General Linear Program (LP)
      </text>
      <text x="28" y="54" fontSize="9.6" fill="var(--text-muted)">
        Mixed directions, bounds &amp; free variables
      </text>
      <rect x="28" y="66" width="220" height="28" rx="5" fill="var(--warn-soft)" />
      <text x="38" y="84" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        max  cᵀx   (or min)
      </text>
      <rect x="28" y="102" width="220" height="44" rx="5" fill="var(--bg-subtle)" />
      <text x="38" y="120" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        a₁ᵀx ≤ b₁   (inequality)
      </text>
      <text x="38" y="137" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        a₂ᵀx ≥ b₂   (lower bound)
      </text>
      <rect x="28" y="154" width="220" height="30" rx="5" fill="var(--bg-subtle)" />
      <text x="38" y="173" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x_j ∈ ℝ     (unconstrained sign)
      </text>

      {/* Middle: 3 Canonical Rules */}
      <rect x="292" y="14" width="236" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="410" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        3 Exact Equivalence Rules
      </text>

      <line x1="264" y1="80" x2="290" y2="80" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#std-arr)" />
      <text x="304" y="75" fontSize="9.4" fontWeight="700" fill="var(--text)">1. Flip objective:</text>
      <text x="304" y="90" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">max cᵀx  ⇔  −min (−c)ᵀx</text>

      <line x1="264" y1="124" x2="290" y2="124" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#std-arr)" />
      <text x="304" y="118" fontSize="9.4" fontWeight="700" fill="var(--text)">2. Add slack / surplus (s ≥ 0):</text>
      <text x="304" y="133" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">a₁ᵀx + s₁ = b₁,  a₂ᵀx − s₂ = b₂</text>

      <line x1="264" y1="169" x2="290" y2="169" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#std-arr)" />
      <text x="304" y="163" fontSize="9.4" fontWeight="700" fill="var(--text)">3. Split free variable:</text>
      <text x="304" y="178" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">x_j = x_j⁺ − x_j⁻,  x_j⁺, x_j⁻ ≥ 0</text>

      {/* Right: Standard Form */}
      <line x1="530" y1="106" x2="556" y2="106" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#std-arr)" />
      <rect x="558" y="14" width="248" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="574" y="36" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Standard Form LP
      </text>
      <text x="574" y="54" fontSize="9.6" fill="var(--text-muted)">
        Universal solver matrix input (A ∈ ℝᵐˣⁿ)
      </text>

      <rect x="574" y="70" width="216" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="682" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        min   cᵀ x
      </text>

      <rect x="574" y="118" width="216" height="32" rx="6" fill="var(--bg-subtle)" />
      <text x="682" y="138" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s.t.  A x = b   (b ≥ 0)
      </text>

      <rect x="574" y="156" width="216" height="28" rx="6" fill="var(--bg-subtle)" />
      <text x="682" y="174" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x ≥ 0   (x ∈ ℝ₊ⁿ)
      </text>
    </svg>
  );
}

function PolytopeBfsCorrespondenceSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Geometric extreme points of a feasible polytope mapped 1-to-1 to algebraic Basic Feasible Solutions (BFS)"
    >
      {/* Left: Geometric Polytope */}
      <rect x="14" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Geometry: Feasible Polytope P = {'{'}x : Ax ≤ b{'}'}
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Extreme points sit at tight intersections of m hyperplanes
      </text>

      <polygon
        points="92,166 72,96 154,62 288,82 326,154 206,178"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="2.2"
      />

      {/* Non-extreme interior point on chord */}
      <line x1="154" y1="62" x2="326" y2="154" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="4 3" />
      <circle cx="240" cy="108" r="4.5" fill="var(--warn)" />
      <text x="240" y="100" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        p = ½v₁ + ½v₂ (Not Extreme)
      </text>

      {/* Vertices */}
      <circle cx="154" cy="62" r="5.5" fill="var(--ok)" />
      <text x="154" y="54" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        v₁ (Extreme Point)
      </text>
      <circle cx="326" cy="154" r="5.5" fill="var(--ok)" />
      <text x="336" y="158" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        v₂
      </text>
      <circle cx="92" cy="166" r="4.5" fill="var(--accent)" />
      <circle cx="72" cy="96" r="4.5" fill="var(--accent)" />
      <circle cx="288" cy="82" r="4.5" fill="var(--accent)" />
      <circle cx="206" cy="178" r="4.5" fill="var(--accent)" />
      <text x="206" y="196" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        v₁, v₂ cannot be midpoint of two other points in P
      </text>

      {/* Right: Algebraic BFS */}
      <rect x="418" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Algebra: Basic Feasible Solution (BFS)
      </text>
      <text x="434" y="48" fontSize="9.6" fill="var(--text-muted)">
        Partition columns A = [A_B | A_N] with |B| = m, |N| = n − m
      </text>

      <rect x="434" y="64" width="174" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="521" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Basic Basis A_B (m×m)
      </text>
      <text x="521" y="102" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        det(A_B) ≠ 0 (Full Rank)
      </text>
      <text x="521" y="116" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x_B = A_B⁻¹ b ≥ 0
      </text>

      <rect x="618" y="64" width="172" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="704" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Non-Basic A_N
      </text>
      <text x="704" y="102" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        n − m variables clamped
      </text>
      <text x="704" y="116" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x_N = 0
      </text>

      <rect x="434" y="134" width="356" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="446" y="154" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Fundamental Equivalence Theorem:
      </text>
      <text x="446" y="172" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x is an extreme point of P  ⇔  x is a BFS of Ax = b, x ≥ 0
      </text>
      <text x="446" y="185" fontSize="8.8" fill="var(--text-muted)">
        At most m positive entries (fewer if degenerate: some x_Bᵢ = 0)
      </text>
    </svg>
  );
}

function FundamentalTheoremOutcomesSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three exact outcomes of a Linear Program: Infeasible, Unbounded Below, or Optimal Vertex"
    >
      {/* Box 1: Infeasible */}
      <rect x="14" y="10" width="252" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="140" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        1. Infeasible (P = ∅)
      </text>
      <line x1="42" y1="86" x2="236" y2="66" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="42,86 236,66 236,48 42,68" fill="var(--danger-soft)" />
      <text x="140" y="64" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        x₁ + x₂ ≥ 6
      </text>
      <line x1="42" y1="138" x2="236" y2="118" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="42,138 236,118 236,148 42,168" fill="var(--accent-soft)" />
      <text x="140" y="148" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₁ + x₂ ≤ 2
      </text>
      <text x="140" y="177" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Contradictory halfspaces;
      </text>
      <text x="140" y="191" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        no x satisfies Ax = b, x ≥ 0
      </text>

      {/* Box 2: Unbounded */}
      <rect x="284" y="10" width="252" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        2. Unbounded (cᵀx → −∞)
      </text>
      <polygon points="334,152 334,82 512,56 512,152" fill="var(--warn-soft)" />
      <polyline points="512,56 334,82 334,152 512,152" fill="none" stroke="var(--warn)" strokeWidth="2" />
      <line x1="364" y1="122" x2="488" y2="104" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="5 3" />
      <circle cx="364" cy="122" r="4" fill="var(--warn)" />
      <text x="430" y="96" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Recession ray d ≥ 0
      </text>
      <text x="410" y="177" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Ad = 0, d ≥ 0, and cᵀd &lt; 0
      </text>
      <text x="410" y="191" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        drives objective to −∞ forever
      </text>

      {/* Box 3: Optimal Vertex */}
      <rect x="554" y="10" width="252" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="680" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        3. Bounded Optimal Vertex
      </text>
      <polygon points="604,148 614,82 706,66 756,120 692,156" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <line x1="654" y1="54" x2="778" y2="112" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="5 3" />
      <circle cx="706" cy="66" r="5.5" fill="var(--ok)" />
      <text x="720" y="60" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x* (BFS)
      </text>
      <text x="680" y="177" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        At least one extreme point
      </text>
      <text x="680" y="191" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        achieves optimal z*
      </text>
    </svg>
  );
}

function SimplexStepGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Simplex vertex pivot geometry showing reduced cost pricing, edge direction d_B, and minimum ratio test blocking constraint"
    >
      <defs>
        <marker id="smx-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Geometric Edge Move */}
      <rect x="14" y="10" width="404" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        One Simplex Pivot = One Polytope Edge Traversal
      </text>

      <polygon points="62,158 62,72 184,54 318,96 292,162" fill="var(--accent-soft)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="62" y1="158" x2="292" y2="162" stroke="var(--ok)" strokeWidth="3" markerEnd="url(#smx-arr)" />
      <circle cx="62" cy="158" r="5.5" fill="var(--warn)" />
      <text x="58" y="178" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Current BFS x(k)
      </text>
      <circle cx="292" cy="162" r="6" fill="var(--ok)" />
      <text x="292" y="180" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Next BFS x(k+1)
      </text>

      {/* Overshoot blocked point */}
      <line x1="292" y1="162" x2="386" y2="163" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="340" y1="62" x2="274" y2="184" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="316" y="76" fontSize="9.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Blocking row r
      </text>
      <text x="178" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Step θ* · d_B (c̄_j &lt; 0)
      </text>

      {/* Right: Algebraic Operations */}
      <rect x="434" y="10" width="372" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="450" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Revised Simplex Algebra (Per Iteration)
      </text>

      <rect x="450" y="46" width="340" height="42" rx="6" fill="var(--bg-subtle)" />
      <text x="462" y="63" fontSize="9.2" fontWeight="700" fill="var(--accent)">1. Pricing (Backward Trans. / BTRAN): A_Bᵀλ = c_B</text>
      <text x="462" y="79" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        c̄_j = c_j − λᵀ A_j   (pick entering j with c̄_j &lt; 0)
      </text>

      <rect x="450" y="96" width="340" height="42" rx="6" fill="var(--bg-subtle)" />
      <text x="462" y="113" fontSize="9.2" fontWeight="700" fill="var(--purple)">2. Direction (Forward Trans. / FTRAN): A_B d = A_j</text>
      <text x="462" y="129" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x_B(θ) = x_B − θ d   (if d ≤ 0, LP is unbounded!)
      </text>

      <rect x="450" y="146" width="340" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="462" y="162" fontSize="9.4" fontWeight="700" fill="var(--ok)">3. Min-Ratio Test &amp; LU Basis Update:</text>
      <text x="462" y="177" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        θ* = min_{'{'}i : d_i &gt; 0{'}'} (x_Bᵢ / d_i)  ⇒  swap r ↔ j
      </text>
    </svg>
  );
}

function InteriorPointCentralPathSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Interior-Point Method (IPM) log-barrier central path inside the strict interior versus boundary Simplex path"
    >
      <defs>
        <marker id="ipm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Left: Central Path Geometry */}
      <rect x="14" y="10" width="396" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        Central Path x*(t) Inside Strict Interior (x &gt; 0)
      </text>

      <polygon points="62,162 56,82 184,50 326,86 300,168" fill="var(--teal-soft)" stroke="var(--border-strong)" strokeWidth="1.8" />

      {/* Analytic center */}
      <circle cx="176" cy="116" r="5" fill="var(--accent)" />
      <text x="164" y="134" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Analytic Center (t ≈ 0)
      </text>

      {/* Central path */}
      <path
        d="M 176 116 Q 238 112 276 98 T 326 86"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="2.8"
        markerEnd="url(#ipm-arr)"
      />
      <circle cx="242" cy="108" r="3.6" fill="var(--teal)" />
      <circle cx="288" cy="96" r="3.6" fill="var(--teal)" />
      <circle cx="326" cy="86" r="6" fill="var(--ok)" />
      <text x="326" y="74" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x* (t → ∞)
      </text>
      <text x="212" y="185" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--teal)">
        Log-barrier walls repel iterates from boundary
      </text>

      {/* Right: Barrier Equation & Newton */}
      <rect x="426" y="10" width="380" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="442" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Log-Barrier Newton Step &amp; Complementarity
      </text>

      <rect x="442" y="48" width="348" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="454" y="66" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        min  cᵀx − (1/t) ∑ ln(x_j)   s.t.  Ax = b
      </text>
      <text x="454" y="82" fontSize="9.1" fill="var(--text-secondary)">
        Smooth objective; barrier → +∞ as any x_j → 0⁺
      </text>

      <rect x="442" y="100" width="348" height="42" rx="6" fill="var(--bg-subtle)" />
      <text x="454" y="117" fontSize="9.1" fontWeight="700" fill="var(--text)">
        Perturbed Karush–Kuhn–Tucker (KKT) (μ = 1/t):
      </text>
      <text x="454" y="133" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x_j · s_j = μ  (duality gap = n·μ → 0)
      </text>

      <rect x="442" y="150" width="348" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="454" y="172" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Worst-Case: O(√n log(1/ε)) Newton solves ✓
      </text>
    </svg>
  );
}

export const linearProgrammingAndSolversTopic: Topic = {
  id: 'linear-programming-and-solvers',
  number: '3.1',
  title: 'Linear Programming, Polytopes & Solver Algorithms',
  summary:
    'Standard-form Linear Programming (LP), Basic Feasible Solutions (BFS) on convex polytopes, the Fundamental Theorem of LP, Revised Simplex pivoting vs. Interior-Point log-barrier central path scaling.',
  status: 'ready',
  sections: [
    {
      id: 'lp-standard-form-polytopes',
      number: '3.1.1',
      title: 'Standard Form, Polytopes & Extreme Points',
      depth: 'concept',
      summary:
        'Convert arbitrary linear programs into standard form Ax = b, x ≥ 0, link geometric extreme points to algebraic Basic Feasible Solutions (BFS), and prove the Fundamental Theorem of Linear Programming.',
      prerequisites: ['Chapter 2 (optim-01-convexity: Convex sets, halfspaces, separating hyperplanes)'],
      terms: [
        'Linear Programming (LP)',
        'Standard Form',
        'Polytope',
        'Extreme Point',
        'Basic Feasible Solution (BFS)',
        'Fundamental Theorem of LP',
      ],
      slides: [
        {
          id: 'lp-canonical-and-standard-form',
          title: 'Linear Programming (LP): Canonical vs. Standard Form',
          subtitle:
            'Transforming arbitrary inequalities, maximization objectives, and free variables into min cᵀx subject to Ax = b, x ≥ 0',
          tag: 'Concept · Canonical Representation',
          fragments: 3,
          takeaway:
            'Every Linear Programming (LP) problem reduces losslessly to Standard Form min cᵀx s.t. Ax = b, x ≥ 0 by flipping objectives, adding slack/surplus variables, and splitting free variables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--accent-border)',
                  background: 'var(--accent-soft)',
                  padding: '0.6rem 0.85rem',
                }}
              >
                <div style={{ fontSize: '0.83rem', color: 'var(--text)', lineHeight: 1.48 }}>
                  <strong>Start with a concrete job-scheduling puzzle:</strong> Suppose you run{' '}
                  <MathFormula tex="x_1" /> small jobs ($3 profit each) and <MathFormula tex="x_2" /> large jobs ($2
                  profit each) using at most <strong>4 CPU slots</strong> (<MathFormula tex="x_1 + x_2 \le 4" />) and{' '}
                  <strong>6 GB RAM</strong> (<MathFormula tex="2x_1 + x_2 \le 6" />), with{' '}
                  <MathFormula tex="x_1, x_2 \ge 0" />. You want to maximize <strong>objective</strong>{' '}
                  <MathFormula tex="3x_1 + 2x_2" /> subject to <strong>linear inequalities</strong> (straight-line
                  budget limits). Unused budget becomes a <strong>slack variable</strong> (e.g.,{' '}
                  <MathFormula tex="x_1 + x_2 + s_1 = 4" />). Geometrically, the allowed{' '}
                  <MathFormula tex="(x_1, x_2)" /> pairs form a flat-sided region called a <strong>polytope</strong>,
                  and the best answer always sits at one of its sharp corners (<strong>vertex / extreme point</strong>).
                </div>
              </div>
              <StandardFormConversionSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Objective &amp; Slack / Surplus
                    </div>
                    <MathFormula tex="a_i^T x \le b_i \iff a_i^T x + s_i = b_i,\; s_i \ge 0" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Flip <MathFormula tex="\max c^T x" /> to <MathFormula tex="-\min (-c)^T x" />. Add nonnegative{' '}
                      <strong>slack</strong> <MathFormula tex="s_i \ge 0" /> to <MathFormula tex="\le" /> rows and subtract{' '}
                      <strong>surplus</strong> <MathFormula tex="s_i \ge 0" /> from <MathFormula tex="\ge" /> rows.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Free Variables &amp; Right-Hand Side (RHS)
                    </div>
                    <MathFormula tex="x_j \in \mathbb{R} \implies x_j = x_j^+ - x_j^-,\;\; x_j^+, x_j^- \ge 0" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Any unrestricted scalar splits into two nonnegative variables. Multiply any row with{' '}
                      <MathFormula tex="b_i &lt; 0" /> by <MathFormula tex="-1" /> so the Right-Hand Side (RHS) obeys{' '}
                      <MathFormula tex="b \ge 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Full Row-Rank Matrix A
                    </div>
                    <MathFormula tex="A \in \mathbb{R}^{m \times n}, \quad \operatorname{rank}(A) = m \le n" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      After presolve drops linearly dependent rows (either redundant or inconsistent),{' '}
                      <MathFormula tex="Ax = b" /> leaves <MathFormula tex="n - m" /> degrees of freedom inside the
                      nonnegative orthant <MathFormula tex="\mathbb{R}_+^n" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of our concrete compute-job puzzle as you read the diagram above: each row starts as a
                human-friendly budget cap (<MathFormula tex="x_1 + x_2 \le 4" /> CPU slots,{' '}
                <MathFormula tex="2x_1 + x_2 \le 6" /> GB RAM). Adding nonnegative <strong>slack variables</strong>{' '}
                <MathFormula tex="s_1, s_2 \ge 0" /> simply names the <em>leftover</em> capacity so every budget becomes
                an exact equality (<MathFormula tex="x_1 + x_2 + s_1 = 4" />,{' '}
                <MathFormula tex="2x_1 + x_2 + s_2 = 6" />). Flipping the objective to{' '}
                <MathFormula tex="\min (-3x_1 - 2x_2)" /> keeps the optimal job mix identical—only the sign of the
                score changes!
              </p>
              <p>
                Why do Simplex and Interior-Point solvers insist on <strong>Standard Form</strong>{' '}
                <MathFormula tex="\min \{c^T x : Ax = b,\, x \ge 0\}" />? Because putting every model into one uniform
                matrix equation <MathFormula tex="Ax = b" /> with a single nonnegativity rule{' '}
                <MathFormula tex="x \ge 0" /> eliminates case-by-case inequality branching in linear algebra kernels.
              </p>
              <Callout kind="pitfall" title="Avoid Splitting Variables Inside Dense Models When Bounded">
                In practice, if a variable has a finite lower bound <MathFormula tex="x_j \ge \ell_j" />, simply shift{' '}
                <MathFormula tex="\tilde{x}_j = x_j - \ell_j \ge 0" /> instead of splitting{' '}
                <MathFormula tex="x_j^+ - x_j^-" />! Splitting creates linearly dependent column pairs{' '}
                <MathFormula tex="[A_j, -A_j]" /> that can stall naive dual pricing if not handled carefully.
              </Callout>
            </>
          ),
          terms: ['Linear Programming (LP)', 'Standard Form', 'Slack Variable', 'Right-Hand Side (RHS)'],
          references: [
            {
              label: 'Linear Programming and Extensions',
              authors: 'Dantzig, G. B.',
              venue: 'Princeton University Press',
              year: 1963,
            },
            {
              label: 'Convex Optimization (Chapter 4: Linear Optimization Problems)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'polytopes-and-basic-feasible-solutions',
          title: 'Polyhedra, Extreme Points & Basic Feasible Solutions (BFS)',
          subtitle:
            'How algebraic column bases A_B map 1-to-1 onto geometric corners of the feasible polytope',
          tag: 'Concept · Algebraic-Geometric Bridge',
          fragments: 3,
          takeaway:
            'A point x is a geometric corner (extreme point) of {x ≥ 0 : Ax = b} if and only if its active columns A_B form an invertible m × m basis with x_B = A_B⁻¹b ≥ 0 and x_N = 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PolytopeBfsCorrespondenceSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Polyhedron vs. Polytope
                    </div>
                    <MathFormula tex="P = \{x \in \mathbb{R}^n : Ax \le b\}" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A <strong>polyhedron</strong> is a finite intersection of closed halfspaces (regions on one side
                      of a flat line/plane, <MathFormula tex="a^T x \le b" />)—always closed and <strong>convex</strong>{' '}
                      (contains every straight line segment between any two of its points). A <strong>polytope</strong>{' '}
                      is a bounded polyhedron.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Extreme Point (Vertex)
                    </div>
                    <MathFormula tex="x = \theta y + (1-\theta)z,\; y,z \in P,\; \theta \in (0,1) \implies y = z = x" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      An extreme point cannot lie in the open interior of any line segment inside{' '}
                      <MathFormula tex="P" />: it sits at the intersection of <MathFormula tex="n" /> linearly
                      independent active constraints.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Basic Feasible Solution (BFS)
                    </div>
                    <MathFormula tex="A = [A_B \mid A_N], \quad x_N = 0, \quad x_B = A_B^{-1} b \ge 0" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Picking <MathFormula tex="m" /> independent columns <MathFormula tex="B" /> forces{' '}
                      <MathFormula tex="n - m" /> variables to zero. If <MathFormula tex="x_B \ge 0" />, this algebraic
                      point is a BFS—bijectively matching a geometric vertex!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                What happens when a BFS is <strong>degenerate</strong>—i.e. some basic variable{' '}
                <MathFormula tex="x_{B_i} = 0" />? Geometrically, more than <MathFormula tex="n" /> hyperplanes pass
                through the exact same corner! Algebraically, multiple distinct bases <MathFormula tex="B" /> can
                represent the exact same geometric vertex <MathFormula tex="x" />.
              </p>
              <Callout kind="invariant" title="Dimension Counting in Standard Form">
                In <MathFormula tex="Ax = b,\, x \ge 0" /> with <MathFormula tex="m" /> independent equations and{' '}
                <MathFormula tex="n" /> variables, every point already satisfies <MathFormula tex="m" /> hyperplanes.
                Setting <MathFormula tex="n - m" /> non-basic variables <MathFormula tex="x_N = 0" /> pins down{' '}
                <MathFormula tex="m + (n - m) = n" /> linearly independent equations—determining a unique{' '}
                <MathFormula tex="0" />-dimensional point!
              </Callout>
            </>
          ),
          terms: ['Polytope', 'Extreme Point', 'Basic Feasible Solution (BFS)', 'Degeneracy'],
          references: [
            {
              label: 'Introduction to Linear Optimization (Chapter 2: Geometry of Linear Programming)',
              authors: 'Bertsimas, D. & Tsitsiklis, J. N.',
              venue: 'Athena Scientific',
              year: 1997,
            },
          ],
        },
        {
          id: 'fundamental-theorem-of-lp',
          title: 'The Fundamental Theorem of Linear Programming (LP)',
          subtitle:
            'Why optimizing a linear objective over a continuous polytope reduces to finding an optimal vertex',
          tag: 'Concept · Vertex Optimality',
          fragments: 3,
          takeaway:
            'Every standard-form LP is either infeasible, unbounded below, or attains its global optimum at a Basic Feasible Solution (BFS)—reducing continuous search to finite vertex combinatorics.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FundamentalTheoremOutcomesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Exact Trichotomy
                    </div>
                    <MathFormula tex="\text{Outcome} \in \{\text{Infeasible},\; \text{Unbounded},\; \exists\,\text{BFS } x^*\}" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="x \ge 0" /> keeps standard-form polyhedra{' '}
                      <strong>line-free</strong> (no infinite straight lines), every non-empty polyhedron possesses at
                      least one extreme point!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Minkowski–Weyl Proof Idea
                    </div>
                    <MathFormula tex="x = \sum_i \theta_i v_i + \sum_k \alpha_k d_k \implies c^T x \ge \min_i c^T v_i" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When bounded (<MathFormula tex="c^T d_k \ge 0" /> on all rays), linearity ensures a convex
                      combination <MathFormula tex="\sum \theta_i (c^T v_i)" /> is minimized at the lowest vertex{' '}
                      <MathFormula tex="v_i" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      3. Why Brute Force Fails: C(n, m)
                    </div>
                    <MathFormula tex="\binom{n}{m} \text{ bases} \xrightarrow{n=100,\, m=50} \approx 1.0 \times 10^{29}" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Checking every <MathFormula tex="m \times m" /> basis is astronomically impossible. We need guided
                      edge traversal (<strong>Simplex</strong>) or interior Newton paths (<strong>Interior-Point Methods (IPM)</strong>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Can an LP have infinitely many optimal solutions? Yes! Whenever the objective hyperplane{' '}
                <MathFormula tex="c^T x = z^*" /> is parallel to a face of the polytope, every convex combination of
                the optimal vertices on that face is also optimal—yet at least one extreme point (and in fact every
                corner of that optimal face) achieves the exact same <MathFormula tex="z^*" />.
              </p>
              <Callout kind="invariant" title="Standard Form Guarantees Vertices">
                Wait: doesn&apos;t the strip <MathFormula tex="0 \le x_1 \le 1" /> in <MathFormula tex="\mathbb{R}^2" />{' '}
                have ZERO extreme points? Yes, because <MathFormula tex="x_2 \in \mathbb{R}" /> is unbounded in both
                directions! Converting to standard form <MathFormula tex="x_2 = x_2^+ - x_2^-" /> with{' '}
                <MathFormula tex="x \ge 0" /> puts the polyhedron inside <MathFormula tex="\mathbb{R}_+^n" />, which
                contains zero lines and therefore guarantees at least one BFS whenever feasible.
              </Callout>
            </>
          ),
          terms: ['Fundamental Theorem of LP', 'Recession Ray', 'Minkowski–Weyl Representation'],
          references: [
            {
              label: 'Linear Programming',
              authors: 'Chvátal, V.',
              venue: 'W. H. Freeman',
              year: 1983,
            },
          ],
        },
        {
          id: 'check-lp-standard-form-bfs',
          title: 'Diagnostic Check: Standard Form & Basic Feasible Solutions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'Splitting one free variable adds one column, adding one slack variable adds one column, and each Basic Feasible Solution (BFS) of m independent rows has at most m nonzero variables.',
          visual: (
            <CheckQuestion
              scenario="Consider the Linear Program: max z = 4x₁ − x₂  subject to  x₁ + x₂ ≤ 5,  x₁ ≥ 0,  and x₂ ∈ ℝ (unconstrained in sign). You convert it into Standard Form (min cᵀx, Ax = b, x ≥ 0) with no redundant rows."
              prompt="What are the dimensions (m rows, n variables) of A, the Standard Form objective, and the maximum number of strictly positive variables in any Basic Feasible Solution (BFS)?"
              options={[
                {
                  id: 'a',
                  label: 'm = 1, n = 3 (x₁, x₂, s₁); min −4x₁ + x₂; at most 2 positive variables',
                  detail: 'Leaves x₂ ≥ 0 implicitly instead of splitting an unconstrained variable.',
                },
                {
                  id: 'b',
                  label: 'm = 1, n = 4 (x₁, x₂⁺, x₂⁻, s₁); min −4x₁ + x₂⁺ − x₂⁻; at most 1 positive variable',
                  detail: '1 equality row after slack s₁, 4 nonnegative variables after splitting x₂, and rank m = 1 bounds positive entries per BFS.',
                },
                {
                  id: 'c',
                  label: 'm = 2, n = 4 (x₁, x₂⁺, x₂⁻, s₁); min 4x₁ − x₂⁺ + x₂⁻; at most 2 positive variables',
                  detail: 'Counts x₁ ≥ 0 as an equality row and forgets to negate the maximization objective.',
                },
                {
                  id: 'd',
                  label: 'm = 1, n = 4; min −4x₁ + x₂⁺ − x₂⁻; at most 3 positive variables',
                  detail: 'Sets basic variables to n − m = 3 instead of m = 1.',
                },
              ]}
              correctId="b"
              explanation="Flipping max (4x₁ − x₂) gives min (−4x₁ + x₂). Adding slack s₁ ≥ 0 turns x₁ + x₂ ≤ 5 into m = 1 equality x₁ + x₂⁺ − x₂⁻ + s₁ = 5. Splitting free x₂ = x₂⁺ − x₂⁻ produces n = 4 nonnegative variables (x₁, x₂⁺, x₂⁻, s₁). In any BFS, n − m = 3 non-basic variables are zero, leaving at most m = 1 positive basic variable! Moreover, setting x₁ = x₂⁺ = 0 and s₁ = 5 + x₂⁻ allows x₂⁻ → ∞, exposing that this LP is unbounded."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the three conversions one piece at a time so nothing trips you up:
              </p>
              <ol>
                <li>
                  <strong>Objective flip:</strong> Maximizing <MathFormula tex="4x_1 - x_2" /> equals minimizing its
                  negative, <MathFormula tex="-4x_1 + x_2" /> (remember to negate <em>both</em> terms!).
                </li>
                <li>
                  <strong>Free variable split:</strong> Because <MathFormula tex="x_2 \in \mathbb{R}" /> is allowed to
                  be negative, replace it with <MathFormula tex="x_2^+ - x_2^-" /> where both parts are{' '}
                  <MathFormula tex="\ge 0" />. That gives <MathFormula tex="x_2^+ - x_2^-" /> in the constraint and{' '}
                  <MathFormula tex="+x_2^+ - x_2^-" /> in the negated objective.
                </li>
                <li>
                  <strong>Slack &amp; matrix dimensions:</strong> Adding slack <MathFormula tex="s_1 \ge 0" /> turns{' '}
                  <MathFormula tex="x_1 + x_2 \le 5" /> into <MathFormula tex="m = 1" /> equality row across{' '}
                  <MathFormula tex="n = 4" /> nonnegative columns <MathFormula tex="(x_1, x_2^+, x_2^-, s_1)" />. Each
                  Basic Feasible Solution (BFS) keeps only <MathFormula tex="m = 1" /> column basic and clamps the
                  other <MathFormula tex="n - m = 3" /> non-basic variables to zero, so at most <strong>1</strong>{' '}
                  variable can be strictly positive.
                </li>
              </ol>
              <p>
                Notice why Options A, C, and D miss: A forgets to split free <MathFormula tex="x_2" />, C wrongly counts
                the nonnegativity rule <MathFormula tex="x_1 \ge 0" /> as an extra equality row, and D swaps{' '}
                <MathFormula tex="m" /> with <MathFormula tex="n - m" />. As a bonus sanity check, setting{' '}
                <MathFormula tex="x_1 = x_2^+ = 0" /> and <MathFormula tex="s_1 = 5 + x_2^-" /> keeps the equation
                satisfied for arbitrarily huge <MathFormula tex="x_2^- \to +\infty" />, driving{' '}
                <MathFormula tex="-4x_1 + x_2^+ - x_2^- \to -\infty" />—proving this LP is <strong>unbounded</strong>!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'simplex-vs-interior-point',
      number: '3.1.2',
      title: 'Simplex Pivoting vs. Interior-Point Log-Barrier Methods',
      depth: 'mechanism',
      summary:
        'Master Revised Simplex pricing, minimum-ratio tests, and Bland’s anti-cycling rule—then contrast edge-walking Simplex against polynomial Interior-Point Methods (IPM) along the log-barrier central path.',
      prerequisites: ['Section 3.1.1 (Standard Form & BFS)'],
      terms: [
        'Simplex Algorithm',
        'Reduced Cost',
        'Minimum-Ratio Test',
        'Bland’s Rule',
        'Interior-Point Method (IPM)',
        'Central Path',
        'Klee–Minty Polytope',
      ],
      slides: [
        {
          id: 'simplex-pivoting-and-reduced-costs',
          title: 'Simplex Method: Reduced Costs, Ratio Test & Bland’s Anti-Cycling Rule',
          subtitle:
            'Walking adjacent edges of the polytope while keeping primal feasibility Ax = b, x ≥ 0 intact',
          tag: 'Mechanism · Pivot Algebra',
          fragments: 3,
          takeaway:
            'Each Simplex pivot selects an entering variable with negative reduced cost (for min), steps along d_B = A_B⁻¹ A_j until the min-ratio variable hits zero, and uses Bland’s rule to prevent degenerate cycling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.75rem',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.42,
                }}
              >
                <strong>Acronym decoder:</strong> <strong>LP</strong> = Linear Program (linear objective &amp; linear
                constraints) · <strong>BFS</strong> = Basic Feasible Solution (a corner vertex of the feasible
                polytope) · <strong>IPM</strong> = Interior-Point Method (solver gliding strictly inside{' '}
                <MathFormula tex="x &gt; 0" />) · <strong>BTRAN / FTRAN</strong> = Backward / Forward triangular basis
                solves used inside each Revised Simplex step.
              </div>
              <SimplexStepGeometrySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Pricing via Reduced Costs
                    </div>
                    <MathFormula tex="\bar{c}_j = c_j - \lambda^T A_j, \qquad A_B^T \lambda = c_B" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Eliminating <MathFormula tex="x_B = A_B^{-1}(b - A_N x_N)" /> gives{' '}
                      <MathFormula tex="c^T x = c_B^T A_B^{-1} b + \bar{c}_N^T x_N" />. For minimization, if{' '}
                      <MathFormula tex="\bar{c}_N \ge 0" />, the current BFS is globally optimal!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Min-Ratio Test &amp; Unboundedness
                    </div>
                    <MathFormula tex="\theta^* = \min_{i : d_i > 0} \frac{x_{B_i}}{d_i}, \qquad d = A_B^{-1} A_j" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Increasing <MathFormula tex="x_j = \theta" /> moves <MathFormula tex="x_B(\theta) = x_B - \theta d" />.
                      If <MathFormula tex="d \le 0" /> everywhere, <MathFormula tex="\theta \to \infty" /> proves the LP is
                      unbounded! Otherwise row <MathFormula tex="r" /> leaves the basis.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Degeneracy &amp; Bland’s Rule
                    </div>
                    <MathFormula tex="x_{B_r} = 0 \implies \theta^* = 0 \;\;(\text{basis changes, } x \text{ stalls})" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      At degenerate corners, <MathFormula tex="\theta^* = 0" /> pivots can loop forever in a cycle.{' '}
                      <strong>Bland’s rule</strong>—always pick the lowest variable index for both entering and
                      leaving—provably prevents cycling.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the two triangular solves per Revised Simplex iteration: <strong>Backward Transformation (BTRAN)</strong>{' '}
                solves <MathFormula tex="A_B^T \lambda = c_B" /> to price non-basic columns, and{' '}
                <strong>Forward Transformation (FTRAN)</strong> solves <MathFormula tex="A_B d = A_j" /> for the edge
                direction. Production solvers never invert <MathFormula tex="A_B" /> explicitly—they maintain a sparse{' '}
                <MathFormula tex="LU" /> factorization updated via rank-1 Forrest–Tomlin updates!
              </p>
              <Callout kind="production" title="Steepest-Edge Pricing vs. Dantzig’s Rule">
                Dantzig’s classic rule picks the most negative <MathFormula tex="\bar{c}_j" />, which depends on column
                scaling and performs poorly on degenerate LPs. Modern solvers (HiGHS, Gurobi) use{' '}
                <strong>Devex / Steepest-Edge pricing</strong>, normalizing <MathFormula tex="\bar{c}_j / \|d\|_2" />{' '}
                to maximize improvement per unit Euclidean step along the edge.
              </Callout>
            </>
          ),
          terms: [
            'Simplex Algorithm',
            'Reduced Cost',
            'Minimum-Ratio Test',
            'Bland’s Rule',
            'Forward Transformation (FTRAN)',
            'Backward Transformation (BTRAN)',
          ],
          references: [
            {
              label: 'Maximization of a Linear Function of Variables Subject to Linear Inequalities',
              authors: 'Dantzig, G. B.',
              venue: 'Activity Analysis of Production and Allocation, Cowles Commission Monograph 13',
              year: 1951,
            },
            {
              label: 'New Finite Pivoting Rules for the Simplex Method',
              authors: 'Bland, R. G.',
              venue: 'Mathematics of Operations Research, 2(2), pp. 103–107',
              year: 1977,
            },
          ],
        },
        {
          id: 'simplex-pivot-state-trace',
          title: 'Step-by-Step Basis Trace: Simplex Pivoting in Action',
          subtitle:
            'Watching basis B, non-basic variables N, reduced costs c̄, and objective z evolve on max 3x₁ + 2x₂ (min −3x₁ − 2x₂)',
          tag: 'Mechanism · Tableau & Basis Trace',
          fragments: 0,
          takeaway:
            'Simplex maintains x_B = A_B⁻¹b ≥ 0 at every pivot, trading one non-basic variable into B for the tightest blocking basic variable until all reduced costs certify optimality.',
          visual: (
            <StateTrace
              title="Revised Simplex Trace: min (−3x₁ − 2x₂) s.t. x₁ + x₂ + s₁ = 4, 2x₁ + x₂ + s₂ = 6"
              columns={['Basis / Metric', 'Current State', 'Pivot Transition']}
              steps={[
                {
                  label: 'Init BFS (0, 0)',
                  summary:
                    'Start at slack basis B = {s₁, s₂} with A_B = I₂. Non-basic variables N = {x₁, x₂} are zero; reduced costs c̄₁ = −3, c̄₂ = −2.',
                  status: 'normal',
                  state: {
                    'Basis B': '{s₁, s₂}',
                    'Non-Basic N': '{x₁, x₂}',
                    'Primal (x₁, x₂, s₁, s₂)': '(0, 0, 4, 6)',
                    'Reduced Costs c̄_N': 'c̄₁ = −3,  c̄₂ = −2',
                    'Ratio Test': 'Pending pricing',
                    'Objective min (−z)': '0  (max z = 0)',
                  },
                },
                {
                  label: 'Price x₁ & Ratio Test',
                  summary:
                    'Most negative reduced cost is c̄₁ = −3 (enter x₁). FTRAN gives d = A_B⁻¹A₁ = [1, 2]ᵀ; ratio test θ* = min(4/1, 6/2) = 3 forces s₂ to leave.',
                  status: 'normal',
                  state: {
                    'Basis B': '{s₁, s₂} → swap s₂ ↔ x₁',
                    'Non-Basic N': '{x₁, x₂}',
                    'Primal (x₁, x₂, s₁, s₂)': '(0, 0, 4, 6) + θ(1, 0, −1, −2)',
                    'Reduced Costs c̄_N': 'c̄₁ = −3 (entering)',
                    'Ratio Test': 'min(4/1, 6/2) = 3  ⇒  s₂ leaves',
                    'Objective min (−z)': '0 → −9',
                  },
                },
                {
                  label: 'Pivot 1 BFS (3, 0)',
                  summary:
                    'At B = {x₁, s₁}, solving A_Bᵀλ = c_B gives λ = [0, −1.5]ᵀ. Pricing N = {x₂, s₂} yields c̄₂ = −2 − (−1.5)(1) = −0.5 < 0; entering x₂ hits s₁ = 1 at θ* = 2.',
                  status: 'normal',
                  state: {
                    'Basis B': '{x₁, s₁}',
                    'Non-Basic N': '{x₂, s₂}',
                    'Primal (x₁, x₂, s₁, s₂)': '(3, 0, 1, 0)',
                    'Reduced Costs c̄_N': 'c̄₂ = −0.5,  c̄_s₂ = +1.5',
                    'Ratio Test': 'd = [0.5, 0.5]ᵀ ⇒ min(3/0.5, 1/0.5) = 2 (s₁ leaves)',
                    'Objective min (−z)': '−9  (max z = 9)',
                  },
                },
                {
                  label: 'Optimal BFS (2, 2)',
                  summary:
                    'At B = {x₁, x₂}, λ = [−1, −1]ᵀ makes ALL reduced costs nonnegative (c̄_s₁ = +1, c̄_s₂ = +1), certifying global optimality!',
                  status: 'ok',
                  state: {
                    'Basis B': '{x₁, x₂}',
                    'Non-Basic N': '{s₁, s₂}',
                    'Primal (x₁, x₂, s₁, s₂)': '(2, 2, 0, 0)',
                    'Reduced Costs c̄_N': 'c̄_s₁ = +1 ≥ 0,  c̄_s₂ = +1 ≥ 0',
                    'Ratio Test': 'DONE — Optimal Certificate',
                    'Objective min (−z)': '−10  (max z* = 10)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Read the trace above from top to bottom like a guided walk across the corners of our compute-job
                polytope (<MathFormula tex="\min -3x_1 - 2x_2" />, which is identical to{' '}
                <MathFormula tex="\max 3x_1 + 2x_2" />):
              </p>
              <ol>
                <li>
                  <strong>Step 1 — Init BFS (0, 0):</strong> Both decision variables start at zero, so the slack basis{' '}
                  <MathFormula tex="B = \{s_1, s_2\}" /> holds all remaining budget (<MathFormula tex="s_1 = 4, s_2 = 6" />)
                  and the basis matrix is just <MathFormula tex="A_B = I_2" />. Because{' '}
                  <MathFormula tex="\lambda = [0, 0]^T" />, the reduced costs are just the raw costs{' '}
                  <MathFormula tex="\bar{c}_1 = -3, \bar{c}_2 = -2" /> (both negative, meaning increasing either
                  improves the minimization objective).
                </li>
                <li>
                  <strong>Step 2 — Price x₁ &amp; Ratio Test:</strong> Pick the most negative reduced cost (
                  <MathFormula tex="x_1" />). Each unit of <MathFormula tex="x_1" /> consumes{' '}
                  <MathFormula tex="1" /> unit of <MathFormula tex="s_1" /> and <MathFormula tex="2" /> units of{' '}
                  <MathFormula tex="s_2" />, so <MathFormula tex="d = [1, 2]^T" />. Row 1 allows{' '}
                  <MathFormula tex="4/1 = 4" /> units and Row 2 allows <MathFormula tex="6/2 = 3" /> units—so Row 2
                  blocks first at <MathFormula tex="\theta^* = 3" />, swapping <MathFormula tex="s_2" /> out for{' '}
                  <MathFormula tex="x_1" /> and improving <MathFormula tex="\min (-z)" /> from{' '}
                  <MathFormula tex="0 \to -9" />.
                </li>
                <li>
                  <strong>Step 3 — Pivot 1 BFS (3, 0):</strong> With <MathFormula tex="B = \{x_1, s_1\}" />,{' '}
                  <MathFormula tex="A_B = \begin{bmatrix} 1 &amp; 1 \\ 2 &amp; 0 \end{bmatrix}" /> (columns for{' '}
                  <MathFormula tex="x_1" /> and <MathFormula tex="s_1" />) and <MathFormula tex="c_B = [-3, 0]^T" />.
                  Solving <MathFormula tex="A_B^T \lambda = c_B" /> gives <MathFormula tex="\lambda_1 = 0" /> (from the{' '}
                  <MathFormula tex="s_1" /> equation) and <MathFormula tex="\lambda_1 + 2\lambda_2 = -3 \Rightarrow \lambda_2 = -1.5" />{' '}
                  (from the <MathFormula tex="x_1" /> equation). Pricing <MathFormula tex="x_2" /> (column{' '}
                  <MathFormula tex="[1, 1]^T" />) yields{' '}
                  <MathFormula tex="\bar{c}_2 = -2 - (0\cdot 1 + (-1.5)\cdot 1) = -0.5 &lt; 0" />. Solving{' '}
                  <MathFormula tex="A_B d = A_2" /> gives <MathFormula tex="d = [0.5, 0.5]^T" />, so{' '}
                  <MathFormula tex="x_1 = 3 - 0.5\theta" /> and <MathFormula tex="s_1 = 1 - 0.5\theta" />—thus{' '}
                  <MathFormula tex="s_1" /> hits zero first at <MathFormula tex="\theta^* = \min(3/0.5, 1/0.5) = 2" />!
                </li>
                <li>
                  <strong>Step 4 — Optimal BFS (2, 2):</strong> At <MathFormula tex="B = \{x_1, x_2\}" />, solving{' '}
                  <MathFormula tex="A_B^T \lambda = [-3, -2]^T" /> yields <MathFormula tex="\lambda = [-1, -1]^T" />.
                  Both non-basic slacks now have positive reduced costs (<MathFormula tex="\bar{c}_{s_1} = 0 - (-1) = +1" />,{' '}
                  <MathFormula tex="\bar{c}_{s_2} = 0 - (-1) = +1" />), proving NO move can lower{' '}
                  <MathFormula tex="-z" /> below <MathFormula tex="-10" />.
                </li>
              </ol>
              <p>
                Bonus intuition on <strong>shadow prices</strong>: <MathFormula tex="\lambda = [-1, -1]^T" /> tells you
                the exact marginal value of each resource! Adding 1 extra CPU slot (<MathFormula tex="b_1: 4 \to 5" />)
                or 1 extra GB RAM (<MathFormula tex="b_2: 6 \to 7" />) raises max profit <MathFormula tex="z^*" /> by{' '}
                <strong>+$1</strong>—which is exactly why the reduced costs of unused slack are <MathFormula tex="+1" />.
                (We formalize this duality theorem in Chapter 4.)
              </p>
            </>
          ),
          terms: ['Revised Simplex', 'Shadow Price', 'Basis Update'],
        },
        {
          id: 'interior-point-log-barrier',
          title: 'Interior-Point Methods (IPM): Log-Barrier & The Central Path',
          subtitle:
            'Replacing sharp boundary constraints x_j ≥ 0 with smooth logarithmic barriers −(1/t) ∑ ln(x_j)',
          tag: 'Mechanism · Central Path & Polynomial Complexity',
          fragments: 3,
          takeaway:
            'Interior-Point Methods (IPM) cut smoothly through the strict interior along the log-barrier central path in O(√n log(1/ε)) Newton solves, avoiding exponential Klee–Minty boundary zigzags.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <InteriorPointCentralPathSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Logarithmic Barrier Surrogate
                    </div>
                    <MathFormula tex="\min_x\; c^T x - \frac{1}{t}\sum_{j=1}^n \ln x_j \quad \text{s.t. } Ax = b" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="-\ln x_j \to +\infty" /> as <MathFormula tex="x_j \to 0^+" />, iterates
                      stay strictly positive (<MathFormula tex="x &gt; 0" />), converting non-smooth inequalities into an
                      equality-constrained smooth convex problem!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Central Path &amp; KKT System
                    </div>
                    <MathFormula tex="A x = b,\;\; A^T \lambda + s = c,\;\; x_j s_j = \mu = \frac{1}{t}" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      These perturbed <strong>Karush–Kuhn–Tucker (KKT)</strong> optimality equations relax exact
                      complementarity <MathFormula tex="x_j s_j = 0" /> to <MathFormula tex="x_j s_j = \mu" />. Each
                      Newton step solves one <MathFormula tex="(A D^2 A^T)\Delta \lambda = r" /> Cholesky system!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      3. Polynomial O(√n log(1/ε)) Bound
                    </div>
                    <MathFormula tex="\text{Duality Gap } c^T x^*(t) - b^T \lambda^*(t) = \frac{n}{t} = n\mu" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Self-concordant barrier analysis proves increasing <MathFormula tex="t" /> geometrically takes at
                      most <MathFormula tex="O(\sqrt{n}\log(1/\varepsilon))" /> Newton steps—completely immune to
                      Klee–Minty <MathFormula tex="2^n" /> vertex traps.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                What happens when an LP has multiple optimal solutions on a face? Simplex stops at a sharp vertex,
                whereas an Interior-Point Method (IPM) converges to the <strong>analytic center of the optimal face</strong>{' '}
                (maximizing <MathFormula tex="\prod_{j \in \text{opt}} x_j" />). Production solvers therefore run an{' '}
                <MathFormula tex="O(n)" /> <strong>crossover</strong> phase after IPM converges if a clean BFS vertex is
                needed for sensitivity analysis or cutting planes.
              </p>
              <Callout kind="research" title="Karmarkar (1984) & Predictor-Corrector IPM">
                Karmarkar’s projective scaling algorithm sparked the Interior-Point revolution in 1984. Modern
                production IPMs (Mehrotra’s predictor-corrector) factorize <MathFormula tex="A D^2 A^T" /> once per
                iteration and compute both an affine-scaling predictor direction (<MathFormula tex="\mu = 0" />) and a
                centering corrector using the same Cholesky factor!
              </Callout>
            </>
          ),
          terms: [
            'Interior-Point Method (IPM)',
            'Logarithmic Barrier',
            'Central Path',
            'Karush–Kuhn–Tucker (KKT)',
            'Crossover',
          ],
          references: [
            {
              label: 'A New Polynomial-Time Algorithm for Linear Programming',
              authors: 'Karmarkar, N.',
              venue: 'Combinatorica, 4(4), pp. 373–395',
              year: 1984,
            },
            {
              label: 'Interior-Point Polynomial Algorithms in Convex Programming',
              authors: 'Nesterov, Y. & Nemirovskii, A.',
              venue: 'SIAM Studies in Applied Mathematics',
              year: 1994,
            },
          ],
        },
        {
          id: 'simplex-vs-ipm-scaling-comparison',
          title: 'Production Reality: Simplex vs. Interior-Point Scaling & Warm-Starting',
          subtitle:
            'Why modern solvers run BOTH—Barrier for massive root LPs and Dual Simplex inside Branch-and-Bound',
          tag: 'Mechanism · Solver Performance Profile',
          fragments: 0,
          takeaway:
            'Interior-Point Methods excel on massive cold-start sparse LPs via ~30–60 Newton steps, whereas Dual Simplex wins Branch-and-Bound warm-starts where adding one bound requires only ~5–20 cheap pivots.',
          visual: (
            <MetricChart
              title="Typical Solver Profile (100k-Var Sparse Scheduling LP): Iteration Cost & Re-Solve Latency"
              defaultScale="log"
              items={[
                {
                  label: 'Dual Simplex Pivot (FTRAN/BTRAN)',
                  sublabel: 'Rank-1 sparse LU update per edge step',
                  value: 0.15,
                  displayValue: '~0.15 ms / pivot',
                  tone: 'ok',
                },
                {
                  label: 'Dual Simplex Warm-Start (Branch-and-Bound Child)',
                  sublabel: 'Re-optimize after adding 1 branching cut',
                  value: 2.4,
                  displayValue: '~16 pivots (2.4 ms)',
                  tone: 'ok',
                },
                {
                  label: 'IPM Newton Step (Sparse Cholesky)',
                  sublabel: 'Factorize (A D² Aᵀ) across entire LP',
                  value: 45,
                  displayValue: '~45 ms / step',
                  tone: 'teal',
                },
                {
                  label: 'IPM Cold-Start Root Solve (40 steps)',
                  sublabel: 'Predictable polynomial convergence to 10⁻⁸',
                  value: 1800,
                  displayValue: '~1.8 s (40 steps)',
                  tone: 'accent',
                },
                {
                  label: 'Simplex Cold-Start on Dense Klee–Minty',
                  sublabel: 'Pathological exponential vertex zigzag',
                  value: 12000,
                  displayValue: '10⁴–10⁶+ pivots (tail)',
                  tone: 'danger',
                },
              ]}
              footnote="Representative magnitude comparison for sparse 100k-column LPs: Simplex does cheap O(nonzeros) incremental pivots and warm-starts effortlessly; IPM pays a heavier Cholesky cost per step but finishes large cold starts in ~30–60 steps."
            />
          ),
          notes: (
            <>
              <p>
                Why did Simplex survive the Interior-Point revolution? Two reasons:
              </p>
              <ol>
                <li>
                  <strong>Smoothed Analysis (Spielman &amp; Teng, 2004):</strong> Klee–Minty cubes are razor-thin
                  adversarial corners; under tiny Gaussian perturbations of <MathFormula tex="(A, b, c)" />, Simplex
                  takes polynomial expected pivots!
                </li>
                <li>
                  <strong>Warm-Starting in Integer Programming:</strong> Inside Branch-and-Bound, adding a single
                  constraint <MathFormula tex="x_k \le 3" /> kills the strict interior needed by IPM, forcing a slow
                  restart—whereas Dual Simplex stays dual-feasible and finishes in a handful of milliseconds.
                </li>
              </ol>
              <Callout kind="production" title="Concurrent LP Portfolio (PDLP / HiGHS / Gurobi)">
                On multi-core machines, solvers run Primal Simplex, Dual Simplex, and Barrier concurrently on the root
                LP and race to first completion. For ultra-large LPs (&gt;10⁷ variables) where Cholesky fills in RAM,
                first-order Primal-Dual Hybrid Gradient (<strong>PDLP</strong>) avoids matrix factorizations altogether!
              </Callout>
            </>
          ),
          terms: ['Smoothed Analysis', 'Warm-Starting', 'Dual Simplex'],
          references: [
            {
              label: 'Smoothed Analysis of Algorithms: Why the Simplex Algorithm Usually Takes Polynomial Time',
              authors: 'Spielman, D. A. & Teng, S.-H.',
              venue: 'Journal of the ACM (JACM), 51(3), pp. 385–463',
              year: 2004,
            },
            {
              label: 'A Brief History of Linear and Mixed-Integer Programming Computation',
              authors: 'Bixby, R. E.',
              venue: 'Documenta Mathematica, Extra Volume ISMP, pp. 107–121',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-simplex-vs-ipm',
          title: 'Diagnostic Check: Simplex Ratio Test & Interior-Point Behavior',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'In the Simplex minimum-ratio test x_B(θ) = x_B − θ d, only rows with d_i > 0 shrink toward zero; rows with d_i ≤ 0 grow or stay constant and never restrict step size θ*.',
          visual: (
            <CheckQuestion
              scenario="At a Simplex iteration for min cᵀx, the current basic values are x_B = [6, 4, 2]ᵀ for basis B = {x₁, x₂, s₁}. Pricing selects entering variable x₃ (c̄₃ = −5 < 0), and FTRAN computes d = A_B⁻¹ A₃ = [2, −1, 0.5]ᵀ."
              prompt="What is the exact maximum feasible step size θ*, which variable leaves the basis, and why does Dual Simplex outperform Interior-Point Methods (IPM) inside Branch-and-Bound?"
              options={[
                {
                  id: 'a',
                  label: 'θ* = 4 (s₁ leaves? Wait: 4 / |−1|); IPM wins Branch-and-Bound because it needs no basis',
                  detail: 'Divides by |d₂| = 1 even though d₂ = −1 increases x₂ as θ grows.',
                },
                {
                  id: 'b',
                  label: 'θ* = 4 (x₂ leaves); Dual Simplex warm-starts from the analytic center',
                  detail: 'Negative d₂ = −1 actually increases x₂(θ) = 4 + θ rather than hitting zero.',
                },
                {
                  id: 'c',
                  label: 'θ* = 3 (x₁ leaves); IPM warm-starts faster because Cholesky preserves dual feasibility',
                  detail: 'Correct ratio test, but IPM loses strict interior feasibility when branching cuts are added.',
                },
                {
                  id: 'd',
                  label: 'θ* = 3 (x₁ leaves); Dual Simplex keeps dual feasibility across branch bounds',
                  detail: 'Min over positive d_i: min(6/2, 2/0.5) = min(3, 4) = 3, and Dual Simplex re-optimizes in ~10 pivots.',
                },
              ]}
              correctId="d"
              explanation="Since x_B(θ) = [6 − 2θ, 4 + 1θ, 2 − 0.5θ]ᵀ ≥ 0: row 2 (d₂ = −1 ≤ 0) grows to 4 + θ and NEVER hits 0! Only positive d_i rows constrain θ: row 1 gives 6/2 = 3 and row 3 gives 2/0.5 = 4, so θ* = 3 and x₁ leaves the basis (x_B becomes [0, 7, 0.5]ᵀ with x₃ = 3). In Branch-and-Bound, adding a branching bound x_k ≤ ⌊f⌋ preserves the dual solution, allowing Dual Simplex to warm-start in a few pivots instead of restarting IPM from scratch."
            />
          ),
          notes: (
            <>
              <p>
                Check every single row of <MathFormula tex="x_B(\theta) = x_B - \theta d" /> explicitly—this eliminates
                almost every ratio-test mistake:
              </p>
              <ul>
                <li>
                  <strong>Row 1 (<MathFormula tex="x_1" />):</strong>{' '}
                  <MathFormula tex="6 - 2\theta \ge 0 \implies \theta \le 6/2 = 3" /> (tightest limit!).
                </li>
                <li>
                  <strong>Row 2 (<MathFormula tex="x_2" />):</strong>{' '}
                  <MathFormula tex="4 - (-1)\theta = 4 + \theta \ge 0" />. Because <MathFormula tex="d_2 = -1 &lt; 0" />,
                  increasing <MathFormula tex="\theta" /> makes <MathFormula tex="x_2" /> <em>grow</em>—it never hits
                  zero and must be skipped in the ratio test!
                </li>
                <li>
                  <strong>Row 3 (<MathFormula tex="s_1" />):</strong>{' '}
                  <MathFormula tex="2 - 0.5\theta \ge 0 \implies \theta \le 2/0.5 = 4" />.
                </li>
              </ul>
              <p>
                Taking the minimum over positive <MathFormula tex="d_i" /> only gives{' '}
                <MathFormula tex="\theta^* = \min(3, 4) = 3" />, so <strong><MathFormula tex="x_1" /> leaves the basis</strong>{' '}
                and the updated basic values become <MathFormula tex="[6-6,\, 4+3,\, 2-1.5]^T = [0,\, 7,\, 0.5]^T" />{' '}
                with <MathFormula tex="x_3 = 3" />. If you mistakenly chose <MathFormula tex="\theta = 4" /> (as in
                Options A or B), row 1 would turn negative (<MathFormula tex="6 - 8 = -2 &lt; 0" />), breaking primal
                feasibility!
              </p>
              <p>
                As for the solver trade-off (Option D vs. C): when Branch-and-Bound adds a single cut like{' '}
                <MathFormula tex="x_k \le \lfloor f \rfloor" />, the old primal corner violates that new bound, yet its
                dual multipliers (<MathFormula tex="\bar{c} \ge 0" />) remain completely valid.{' '}
                <strong>Dual Simplex</strong> starts from that valid basis and restores primal feasibility in just a
                handful of cheap pivots, whereas an <strong>Interior-Point Method (IPM)</strong> loses its strict
                interior (<MathFormula tex="x &gt; 0" />) and must pay for a much heavier cold restart.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
