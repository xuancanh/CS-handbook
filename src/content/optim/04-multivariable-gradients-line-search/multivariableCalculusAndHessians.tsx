import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

const DAMPED_NEWTON_CODE = `def damped_newton_step(grad, hess, tau_init=1e-4):
    # grad: shape (d,), hess: symmetric (d, d)
    # 1. Inspect minimum eigenvalue to detect non-convex / saddle curvature
    lam_min = min_eigenvalue(hess)
    tau = 0.0 if lam_min > 1e-6 else (-lam_min + tau_init)

    # 2. Shift H -> H + tau * I so every eigenvalue >= tau_init > 0 (SPD)
    H_spd = hess + tau * identity_like(hess)

    # 3. Solve SPD system (H + tau * I) * d = -grad via Cholesky
    d = solve_cholesky(H_spd, -grad)

    # 4. Invariant: dot(grad, d) < 0 whenever grad != 0 (guaranteed descent!)
    assert dot(grad, d) < 0.0
    return d, tau`;

function FoggyValleyTopographySvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="1D valley profile showing a hiker feeling local slope underfoot next to a 2D topographic contour map walking downhill perpendicular to equal-elevation rings"
    >
      <defs>
        <marker id="fog-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fog-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Panel: 1D Valley */}
      <rect x="14" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. 1D Valley Profile: Feeling Slope Under Your Boots
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Blindfolded in fog, step opposite the tilt to reach the bottom
      </text>

      {/* Axes */}
      <line x1="48" y1="176" x2="366" y2="176" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="64" y1="62" x2="64" y2="184" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="370" y="180" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">x</text>
      <text x="38" y="69" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">f(x)</text>

      {/* Smooth 1D bowl: vertex at (212, 160) */}
      <path d="M 76 74 Q 212 246 348 74" fill="none" stroke="var(--accent)" strokeWidth="2.4" />

      {/* Tangent slope at t=0.2 -> (130, 129) */}
      <line x1="94" y1="102" x2="166" y2="156" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" />
      <circle cx="130" cy="129" r="5" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="1.3" />
      <text x="136" y="106" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Tangent slope f′(x) &lt; 0
      </text>
      <text x="136" y="119" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (tilts down to the right)
      </text>

      {/* Downhill step arrow */}
      <line x1="130" y1="129" x2="174" y2="152" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#fog-arr-ok)" />
      <text x="164" y="142" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        step η
      </text>

      {/* Minimum */}
      <circle cx="212" cy="160" r="5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.3" />
      <line x1="186" y1="160" x2="238" y2="160" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x="212" y="194" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x* (lowest point: slope = 0)
      </text>

      {/* Steep wall annotation */}
      <text x="278" y="128" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        steep wall
      </text>
      <text x="278" y="140" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (|slope| is large)
      </text>

      {/* Right Panel: 2D Contour Map */}
      <rect x="420" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. 2D Contour Map: A Topographic Trail Map
      </text>
      <text x="436" y="48" fontSize="9.4" fill="var(--text-muted)">
        Each ring joins points of equal elevation f(x₁, x₂)
      </text>

      {/* Nested ellipses centered at (624, 126) */}
      <ellipse cx="624" cy="126" rx="134" ry="58" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <ellipse cx="624" cy="126" rx="90" ry="39" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <ellipse cx="624" cy="126" rx="44" ry="19" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />

      <text x="722" y="80" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">f = 10</text>
      <text x="692" y="99" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">f = 5</text>
      <text x="658" y="114" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">f = 1</text>

      {/* Bottom dot */}
      <circle cx="624" cy="126" r="4.8" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.2" />
      <text x="624" y="140" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        bottom
      </text>

      {/* 2-step trail walking inward across rings */}
      <line x1="510" y1="98" x2="554" y2="112" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#fog-arr-accent)" />
      <line x1="559" y1="114" x2="604" y2="123" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#fog-arr-ok)" />
      <circle cx="510" cy="98" r="4.8" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="1.2" />
      <circle cx="559" cy="114" r="4.2" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth="1.1" />

      <text x="498" y="92" textAnchor="end" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        start x₀
      </text>
      <text x="556" y="130" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₁
      </text>

      <text x="613" y="203" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fastest drop cuts straight across contour rings (−∇f)
      </text>
    </svg>
  );
}

function TwoStepGdAndTerrainPreviewSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Concrete two-step gradient descent trace on elliptical bowl x1 squared plus 2 x2 squared beside a convex bowl versus non-convex saddle and multi-valley comparison"
    >
      <defs>
        <clipPath id="ch1-twostep-clip">
          <rect x="48" y="58" width="336" height="132" rx="4" />
        </clipPath>
        <marker id="ts-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ts-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Exact 2-Step GD Trace */}
      <rect x="14" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. 2-Step Trace: f(x₁, x₂) = x₁² + 2x₂²  (η = 0.2)
      </text>
      <text x="30" y="48" fontSize="9.3" fill="var(--text-muted)">
        Stretched bowl: slope is 2× steeper along x₂ than x₁
      </text>

      {/* Clipped ellipses centered at origin (96, 174) with sx=106, sy=84 */}
      <g clipPath="url(#ch1-twostep-clip)">
        <ellipse cx="96" cy="174" rx="259.6" ry="145.5" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
        <ellipse cx="96" cy="174" rx="130.7" ry="73.2" fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 2" opacity="0.8" />
        <ellipse cx="96" cy="174" rx="76.6" ry="42.9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      </g>

      {/* Axes */}
      <line x1="56" y1="174" x2="372" y2="174" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="96" y1="62" x2="96" y2="188" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="376" y="178" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
      <text x="82" y="70" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>

      {/* Minimum (0,0) */}
      <circle cx="96" cy="174" r="4.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.2" />
      <text x="86" y="191" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (0,0)
      </text>

      {/* Step 1: (2,1)->(308,90) to (1.2,0.2)->(223,157) */}
      <line x1="308" y1="90" x2="229" y2="152" stroke="var(--accent)" strokeWidth="2.3" markerEnd="url(#ts-arr-accent)" />
      {/* Step 2: (1.2,0.2)->(223,157) to (0.72,0.04)->(172,171) */}
      <line x1="223" y1="157" x2="178" y2="169" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#ts-arr-ok)" />

      {/* Points */}
      <circle cx="308" cy="90" r="5" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="1.2" />
      <circle cx="223" cy="157" r="4.6" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth="1.2" />
      <circle cx="172" cy="171" r="4.6" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.2" />

      {/* Non-overlapping labels */}
      <text x="308" y="76" textAnchor="middle" fontSize="9.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        x₀ = (2, 1)  f = 6.00
      </text>
      <text x="234" y="194" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₁ = (1.2, 0.2) f=1.52
      </text>
      <text x="148" y="122" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x₂ = (0.72, 0.04)
      </text>
      <text x="148" y="133" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        f = 0.5216
      </text>
      <line x1="156" y1="138" x2="170" y2="166" stroke="var(--ok)" strokeWidth="1" strokeDasharray="2 2" />

      <text x="207" y="208" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Loss drops 11.5× in two steps: 6.00 → 1.52 → 0.52
      </text>

      {/* Right Panel: Convex vs Non-Convex / Saddle Preview */}
      <rect x="420" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. Preview: Convex Bowl vs. Saddle &amp; Multi-Valley
      </text>
      <text x="436" y="48" fontSize="9.3" fill="var(--text-muted)">
        Flat slope (∇f = 0) only guarantees the best spot in a bowl
      </text>

      {/* Sub-card 1: Convex Bowl */}
      <rect x="434" y="60" width="172" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="520" y="78" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Convex Bowl (1 Valley)
      </text>
      <path d="M 454 96 Q 520 198 586 96" fill="none" stroke="var(--ok)" strokeWidth="2.3" />
      <circle cx="470" cy="116" r="3.6" fill="var(--warn)" />
      <circle cx="570" cy="116" r="3.6" fill="var(--accent)" />
      <line x1="474" y1="120" x2="508" y2="143" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="3 2" />
      <line x1="566" y1="120" x2="532" y2="143" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="520" cy="147" r="4.6" fill="var(--ok)" />
      <text x="520" y="169" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Any downhill walk finds
      </text>
      <text x="520" y="180" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        the global bottom ✓
      </text>

      {/* Sub-card 2: Multi-Valley + Saddle */}
      <rect x="620" y="60" width="172" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="706" y="78" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Non-Convex &amp; Saddle
      </text>
      {/* W-shaped curve with shallow local dip and deeper global dip */}
      <path
        d="M 634 102 C 648 148, 672 148, 686 116 C 698 92, 712 96, 722 124 C 736 164, 762 162, 778 96"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.2"
      />
      <circle cx="662" cy="136" r="3.8" fill="var(--warn)" />
      <text x="659" y="156" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--warn)">
        local dip
      </text>
      <rect x="698" y="96" width="8" height="8" fill="var(--danger)" />
      <text x="702" y="92" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--danger)">
        peak/saddle
      </text>
      <circle cx="752" cy="150" r="4.4" fill="var(--ok)" />
      <text x="752" y="167" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        global min
      </text>
      <text x="706" y="180" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        slope = 0 can trap you!
      </text>

      <text x="613" y="208" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sec 1.1.2 uses curvature (H) to separate bowls from saddles
      </text>
    </svg>
  );
}

function OptimizationAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Optimization problem anatomy mapping decision variables x inside feasible constraint set Omega onto objective level sets f(x)"
    >
      <defs>
        <marker id="opt-anat-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Decision Space & Constraints */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Decision Variables x ∈ ℝᵈ &amp; Feasible Set Ω
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Constraints gᵢ(x) ≤ 0 and hⱼ(x) = 0 carve out allowed configurations
      </text>

      {/* Axes */}
      <line x1="60" y1="164" x2="354" y2="164" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="80" y1="62" x2="80" y2="178" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="358" y="168" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
      <text x="66" y="70" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>

      {/* Feasible Triangle x1 >= 0, x2 >= 0, x1 + x2 <= 3 */}
      <polygon
        points="80,164 260,164 80,68"
        fill="var(--teal-soft)"
        stroke="var(--teal)"
        strokeWidth="2"
      />
      <text x="90" y="152" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Ω: x₁+x₂ ≤ 3
      </text>

      {/* Unconstrained optimum (3, 1) outside */}
      <circle cx="260" cy="132" r="4.5" fill="var(--danger)" />
      <text x="270" y="130" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        (3, 1) Infeasible
      </text>
      <text x="270" y="142" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        (sum = 4 &gt; 3)
      </text>

      {/* Constrained optimum (2, 1) on boundary */}
      <circle cx="200" cy="132" r="5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.3" />
      <text x="206" y="110" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x*=(2, 1) Feasible ✓
      </text>

      {/* Right: Objective Contours */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Objective Function f(x) = (x₁−3)² + 2(x₂−1)²
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        Scalar cost maps every candidate x to a single comparable real number
      </text>

      <ellipse cx="634" cy="118" rx="106" ry="50" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <ellipse cx="634" cy="118" rx="68" ry="32" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <ellipse cx="634" cy="118" rx="34" ry="16" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 2" />

      <circle cx="634" cy="118" r="4.5" fill="var(--danger)" />
      <text x="644" y="116" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        f(3,1) = 0
      </text>
      <text x="644" y="128" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        (unconstrained)
      </text>

      <circle cx="566" cy="118" r="5" fill="var(--ok)" />
      <line x1="566" y1="118" x2="627" y2="118" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#opt-anat-ok)" />
      <text x="444" y="114" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        f(2,1) = 1.0
      </text>
      <text x="444" y="128" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (best inside Ω)
      </text>

      <text x="613" y="182" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Minimize f(x) for x ∈ Ω: balance cost slope vs. constraints
      </text>
    </svg>
  );
}

function SteepestAscentGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Contour level sets showing gradient vector perpendicular to tangent hyperplane, steepest ascent +grad f, steepest descent -grad f, and arbitrary unit direction u"
    >
      <defs>
        <marker id="grad-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="grad-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="grad-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="33" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Geometric Meaning of ∇f(x): Orthogonal to Level Sets, Steepest Ascent (+∇f) vs. Descent (−∇f)
      </text>

      {/* Level set arcs (shifted +26px downward so header is completely clear) */}
      <path d="M 110 191 Q 250 101 430 168" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="438" y="172" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">f(x) = c − Δ</text>

      <path d="M 135 154 Q 260 70 420 130" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="428" y="134" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">f(x) = c (level set)</text>

      <path d="M 162 118 Q 272 44 408 92" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="416" y="96" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">f(x) = c + Δ</text>

      {/* Tangent line at x = (264, 103) */}
      <line x1="168" y1="112" x2="362" y2="94" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="90" y="102" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Tangent (∇fᵀv = 0)
      </text>

      {/* Point x */}
      <circle cx="264" cy="103" r="5" fill="var(--text)" />
      <text x="274" y="118" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x
      </text>

      {/* +grad f vector (perpendicular upward) */}
      <line x1="264" y1="103" x2="256" y2="52" stroke="var(--warn)" strokeWidth="2.4" markerEnd="url(#grad-arr-warn)" />
      <text x="268" y="61" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        +∇f(x) (Steepest Ascent, cos θ = +1)
      </text>

      {/* -grad f vector (perpendicular downward) */}
      <line x1="264" y1="103" x2="275" y2="178" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#grad-arr-ok)" />
      <text x="284" y="185" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        −∇f(x) (Steepest Descent, cos θ = −1)
      </text>

      {/* Arbitrary unit vector u */}
      <line x1="264" y1="103" x2="338" y2="154" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#grad-arr-accent)" />
      <text x="344" y="158" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        u (descent if ∇fᵀu &lt; 0)
      </text>

      {/* Summary box on right */}
      <rect x="546" y="62" width="242" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="560" y="85" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Cauchy–Schwarz Directional Law
      </text>
      <text x="560" y="108" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        D_u f(x) = ∇f(x)ᵀu = ‖∇f‖₂ cos θ
      </text>
      <text x="560" y="131" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        • θ = 0°   ⇒ max ascent +‖∇f‖₂
      </text>
      <text x="560" y="152" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        • θ = 90°  ⇒ level contour (0)
      </text>
      <text x="560" y="173" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        • θ = 180° ⇒ max descent −‖∇f‖₂
      </text>
    </svg>
  );
}

function HessianCriticalPointsSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of three critical point geometries: positive definite local minimum, negative definite local maximum, and indefinite saddle point"
    >
      {/* A: Local Minimum */}
      <rect x="14" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        A. Local Minimum (H ≻ 0)
      </text>
      <text x="28" y="47" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        All λᵢ &gt; 0 (dᵀHd &gt; 0 ∀d ≠ 0)
      </text>
      <ellipse cx="142" cy="112" rx="74" ry="44" fill="none" stroke="var(--ok)" strokeWidth="1.3" opacity="0.6" />
      <ellipse cx="142" cy="112" rx="46" ry="27" fill="none" stroke="var(--ok)" strokeWidth="1.4" opacity="0.8" />
      <ellipse cx="142" cy="112" rx="20" ry="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <circle cx="142" cy="112" r="4.5" fill="var(--ok)" />
      <text x="142" y="176" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Bowl curves UP along all axes
      </text>

      {/* B: Local Maximum */}
      <rect x="282" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="296" y="31" fontSize="11" fontWeight="700" fill="var(--purple)">
        B. Local Maximum (H ≺ 0)
      </text>
      <text x="296" y="47" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        All λᵢ &lt; 0 (dᵀHd &lt; 0 ∀d ≠ 0)
      </text>
      <ellipse cx="410" cy="112" rx="74" ry="44" fill="none" stroke="var(--purple)" strokeWidth="1.3" strokeDasharray="4 2" opacity="0.6" />
      <ellipse cx="410" cy="112" rx="46" ry="27" fill="none" stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 2" opacity="0.8" />
      <ellipse cx="410" cy="112" rx="20" ry="12" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <circle cx="410" cy="112" r="4.5" fill="var(--purple)" />
      <text x="410" y="176" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">
        Dome curves DOWN along all axes
      </text>

      {/* C: Saddle Point */}
      <rect x="550" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="564" y="31" fontSize="11" fontWeight="700" fill="var(--danger)">
        C. Saddle Point (Indefinite H)
      </text>
      <text x="564" y="47" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        λ_min &lt; 0 &lt; λ_max (mixed signs)
      </text>
      {/* Crossed asymptotes & hyperbolas */}
      <line x1="612" y1="68" x2="744" y2="156" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="612" y1="156" x2="744" y2="68" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M 624 72 Q 678 102 732 72" fill="none" stroke="var(--ok)" strokeWidth="1.8" />
      <path d="M 624 152 Q 678 122 732 152" fill="none" stroke="var(--ok)" strokeWidth="1.8" />
      <path d="M 608 80 Q 644 112 608 144" fill="none" stroke="var(--danger)" strokeWidth="1.8" />
      <path d="M 748 80 Q 712 112 748 144" fill="none" stroke="var(--danger)" strokeWidth="1.8" />
      <rect x="673" y="107" width="10" height="10" fill="var(--danger)" />
      <text x="678" y="176" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        +curvature valley / −curvature ridge
      </text>
    </svg>
  );
}

export const multivariableCalculusAndHessiansTopic: Topic = {
  id: 'multivariable-calculus-and-hessians',
  number: '1.1',
  title: 'Multivariable Taylor Expansion, Gradients, Jacobians & Hessians',
  summary:
    'Start from walking downhill in fog and a 2-step numerical trace, then build smoothly to optimization objectives, directional derivatives, steepest ascent proofs, Hessian eigenvalue classification, and damped Newton stability.',
  status: 'ready',
  sections: [
    {
      id: 'objectives-gradients-directional-derivatives',
      number: '1.1.1',
      title: 'Walking Downhill in Fog, Objectives, Gradients & Steepest Ascent',
      depth: 'concept',
      summary:
        'Build intuition for 1D/2D topography and a concrete 2-step Gradient Descent trace, formulate optimization problems with constraints, compute gradients and Jacobians, and prove why +∇f(x) points steepest uphill.',
      prerequisites: [],
      terms: [
        'Objective Function',
        'Decision Variables',
        'Step Size / Learning Rate (η)',
        'Feasible Set (Ω)',
        'Gradient (∇f)',
        'Jacobian Matrix (J_F)',
        'Directional Derivative (D_u f)',
      ],
      slides: [
        {
          id: 'walking-downhill-in-fog-topography',
          title: 'Walking Downhill in Fog: 1D/2D Topography & Vocabulary Primer',
          subtitle: 'Every optimization algorithm is just a disciplined way to walk downhill without seeing the whole map',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'Think of optimization as standing in thick fog on a smooth landscape: you read your elevation f(x), feel the local slope ∇f(x) under your boots, and take a careful step of size η downhill.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FoggyValleyTopographySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Plain-English Core Vocabulary (x, f, ∇f, η)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>Position / parameters</strong> <MathFormula tex="x" />: where you are standing (the
                        knobs or weights you are allowed to adjust).
                      </li>
                      <li>
                        <strong>Elevation / loss</strong> <MathFormula tex="f(x)" />: a single score telling you how
                        high (bad) your current position is. Goal: get as low as possible!
                      </li>
                      <li>
                        <strong>Slope / gradient</strong> <MathFormula tex="\nabla f(x)" />: the arrow pointing in the
                        steepest <em>uphill</em> direction, with length equal to how steep the ground feels.
                      </li>
                      <li>
                        <strong>Step size / learning rate</strong> <MathFormula tex="\eta" />: how far you step along
                        the downhill arrow <MathFormula tex="-\nabla f(x)" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Shape Vocabulary You Will Use All Book
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>Curvature / Hessian</strong> <MathFormula tex="H(x)" />: how quickly the slope itself
                        is bending underfoot (flat plateau vs. sharp narrow canyon vs. dome).
                      </li>
                      <li>
                        <strong>Convex bowl</strong>: a single smooth valley with no false dips—any downhill walk
                        reaches the one global bottom.
                      </li>
                      <li>
                        <strong>Saddle point</strong>: a flat spot (<MathFormula tex="\nabla f = 0" />) shaped like a
                        Pringle chip—it slopes <em>up</em> in one direction and <em>down</em> in another!
                      </li>
                      <li>
                        <strong>Multi-valley (non-convex)</strong>: rugged hills where you can land in a shallow side
                        valley instead of the deepest canyon.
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
                Imagine standing on a smooth mountain slope in thick fog—you can only see a few inches around your
                boots. You cannot teleport to the lowest valley because you do not have a global satellite map.
                Instead, you rely on two tiny local measurements: your current <strong>elevation</strong>{' '}
                <MathFormula tex="f(x)" /> and the <strong>tilt of the ground</strong> beneath you.
              </p>
              <p>
                <strong>How to read the two panels above:</strong> Panel A shows a 1D cross-section where your position
                is a single number <MathFormula tex="x" />. At the orange dot, the dashed purple tangent line slopes
                downward to the right (<MathFormula tex="f'(x) &lt; 0" />), so stepping right moves you downhill toward
                the green bottom <MathFormula tex="x^*" />. Panel B lifts that exact same picture to 2D by drawing a
                topographic hiking map: every ring connects points at the same elevation. Stepping straight inward
                across the rings gives the fastest drop in height.
              </p>
              <p>
                Keep the two vocabulary boxes on canvas handy as we go. Every scary-sounding algorithm in this
                book—Gradient Descent, Newton&rsquo;s Method, Armijo line search, BFGS—is simply a smarter strategy for
                choosing a downhill direction and deciding how big a step <MathFormula tex="\eta" /> is safe to take
                without stumbling up the opposite wall.
              </p>
            </>
          ),
          terms: ['Objective Function', 'Decision Variables', 'Step Size / Learning Rate (η)', 'Gradient (∇f)'],
        },
        {
          id: 'concrete-two-step-gd-and-convex-vs-saddle',
          title: 'Two Steps of Gradient Descent by Hand & Convex Bowl vs. Saddle Preview',
          subtitle: 'Exact arithmetic on f(x₁, x₂) = x₁² + 2x₂² and why flat slope alone does not prove you hit bottom',
          tag: 'Worked Trace · First Numbers',
          fragments: 2,
          takeaway:
            'Gradient Descent updates x_{k+1} = x_k − η∇f(x_k). On the convex bowl x₁² + 2x₂² with η = 0.2, two tiny arithmetic steps slash the loss from 6.00 to 0.5216.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TwoStepGdAndTerrainPreviewSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Hand Trace: f(x₁, x₂) = x₁² + 2x₂², x₀ = (2, 1), η = 0.2
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
                      <div>
                        <strong>Slope formula:</strong>{' '}
                        <MathFormula tex="\nabla f(x_1, x_2) = (2x_1,\; 4x_2)" /> (differentiate each slot separately).
                      </div>
                      <div>
                        <strong>Start:</strong> <MathFormula tex="x_0 = (2, 1) \implies f_0 = 2^2 + 2(1^2) = 6.00" />
                        , <MathFormula tex="\nabla f_0 = (4, 4)" />.
                      </div>
                      <div>
                        <strong>Step 1:</strong>{' '}
                        <MathFormula tex="x_1 = (2, 1) - 0.2(4, 4) = (1.2,\; 0.2) \implies f_1 = 1.44 + 0.08 = 1.52" />.
                      </div>
                      <div>
                        <strong>Step 2:</strong> <MathFormula tex="\nabla f_1 = (2.4, 0.8)" />, so{' '}
                        <MathFormula tex="x_2 = (1.2, 0.2) - 0.2(2.4, 0.8) = (0.72,\; 0.04) \implies f_2 = 0.5216" />!
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Why Bowl vs. Saddle Matters Right Now
                    </div>
                    <MathFormula
                      tex="x_{k+1} = x_k - \eta\,\nabla f(x_k) \quad \text{(stops whenever } \nabla f = 0 \text{)}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In Panel B&rsquo;s <strong>convex bowl</strong>, <MathFormula tex="\nabla f = 0" /> happens only at
                      the single global bottom <MathFormula tex="(0, 0)" />. On a <strong>non-convex</strong> surface
                      (like a neural network loss), <MathFormula tex="\nabla f = 0" /> also happens at shallow local
                      dips and <strong>saddle points</strong>—flat spots that are <em>not</em> bottoms! We check
                      curvature <MathFormula tex="H" /> in Sec 1.1.2 to tell them apart (and study convexity formally in
                      Chapter 2).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Nothing beats watching real numbers shrink before touching formal proofs. Look closely at Panel A:
                we chose <MathFormula tex="f(x_1, x_2) = x_1^2 + 2x_2^2" /> because the factor of{' '}
                <MathFormula tex="2" /> makes the bowl slightly squeezed vertically—the contour rings are ellipses
                rather than circles. Starting at <MathFormula tex="x_0 = (2, 1)" />, the vertical coordinate drops
                faster (<MathFormula tex="1.0 \to 0.2 \to 0.04" />) than the horizontal coordinate (
                <MathFormula tex="2.0 \to 1.2 \to 0.72" />) simply because the vertical slope{' '}
                <MathFormula tex="4x_2" /> is twice as steep!
              </p>
              <p>
                Verify the arithmetic once by hand to build muscle memory: at <MathFormula tex="x_1 = (1.2, 0.2)" />,{' '}
                <MathFormula tex="1.2^2 = 1.44" /> and <MathFormula tex="2 \times 0.2^2 = 2 \times 0.04 = 0.08" />,
                summing to <MathFormula tex="1.52" />. One more step gives <MathFormula tex="0.72^2 = 0.5184" /> plus{' '}
                <MathFormula tex="2 \times 0.04^2 = 0.0032" />, totaling <MathFormula tex="0.5216" />. Notice also what
                would happen if we got greedy and picked <MathFormula tex="\eta = 0.6" />: the vertical slot would jump
                from <MathFormula tex="1.0" /> to <MathFormula tex="1 - 0.6(4) = -1.4" />, overshooting up the opposite
                wall! That exact overshoot cliff is why Sec 1.2.1 derives the step-size ceiling{' '}
                <MathFormula tex="\eta &lt; 2/L" />.
              </p>
              <p>
                Finally, glance at Panel B. Gradient Descent only knows to stop when the ground feels flat (
                <MathFormula tex="\nabla f = 0" />). In a single convex bowl, flat guarantees victory. On rugged
                multi-valley or saddle terrain, flat can mean a false dip or a mountain pass—motivating the curvature
                tools coming up in Section 1.1.2.
              </p>
            </>
          ),
          terms: ['Step Size / Learning Rate (η)', 'Gradient (∇f)'],
        },
        {
          id: 'optimization-anatomy-and-2d-example',
          title: 'Anatomy of Optimization: Objectives, Variables & Constraints',
          subtitle: 'Moving from single-variable f′(x) = 0 to multivariable constrained cost minimization',
          tag: 'Concept · Problem Formulation',
          fragments: 2,
          takeaway:
            'Every continuous optimization problem pairs a scalar objective f(x) over decision variables x ∈ ℝᵈ with constraint functions carving out the feasible set Ω.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <OptimizationAnatomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Canonical Mathematical Program
                    </div>
                    <MathFormula
                      tex="\min_{x \in \mathbb{R}^d} f(x) \quad \text{s.t.} \quad g_i(x) \le 0,\;\; h_j(x) = 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Decision variables</strong> <MathFormula tex="x = (x_1, \dots, x_d)^T" /> represent
                      knobs we control; the <strong>objective function</strong> <MathFormula tex="f(x)" /> scores
                      cost; constraints <MathFormula tex="g_i, h_j" /> define the{' '}
                      <strong>feasible set</strong> <MathFormula tex="\Omega" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Worked 2D Latency Balancing Trace
                    </div>
                    <MathFormula
                      tex="f(x_1, x_2) = (x_1 - 3)^2 + 2(x_2 - 1)^2, \quad x_1 + x_2 \le 3,\; x \ge 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The unconstrained zero <MathFormula tex="(3, 1)" /> gives{' '}
                      <MathFormula tex="f = 0" />, but violates <MathFormula tex="3 + 1 = 4 \le 3" />. The best
                      feasible point inside <MathFormula tex="\Omega" /> is{' '}
                      <MathFormula tex="x^* = (2, 1)" /> with <MathFormula tex="f(2, 1) = 1.0" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Now that you have felt unconstrained downhill walking on <MathFormula tex="x_1^2 + 2x_2^2" />, let us
                add the one ingredient almost every real engineering problem has: <strong>fences</strong> (constraints).
                In Panel A, the shaded teal triangle <MathFormula tex="\Omega" /> is your allowed hiking park—you must
                keep <MathFormula tex="x_1 \ge 0" />, <MathFormula tex="x_2 \ge 0" />, and stay within the budget{' '}
                <MathFormula tex="x_1 + x_2 \le 3" /> (for example, splitting at most 3 units of compute across two
                services).
              </p>
              <p>
                Panel B shows the exact same landscape of cost rings, centered at the dream solution{' '}
                <MathFormula tex="(3, 1)" /> where <MathFormula tex="f = 0" />. Because that red dot sits outside the
                park fence (<MathFormula tex="3 + 1 = 4 &gt; 3" />), the lowest legal elevation is the green dot{' '}
                <MathFormula tex="x^* = (2, 1)" /> pressed right against the boundary fence, giving cost{' '}
                <MathFormula tex="f(2, 1) = (2-3)^2 + 2(1-1)^2 = 1.0" />.
              </p>
              <Callout kind="invariant" title="Standard Minimization Convention">
                Maximizing utility <MathFormula tex="U(x)" /> is identical to minimizing{' '}
                <MathFormula tex="f(x) = -U(x)" />, and <MathFormula tex="a(x) \ge b" /> rewrites as{' '}
                <MathFormula tex="b - a(x) \le 0" />. Every optimizer standardizes on minimization so theorems and
                solver APIs share one sign convention.
              </Callout>
            </>
          ),
          terms: ['Objective Function', 'Decision Variables', 'Feasible Set (Ω)'],
          references: [
            {
              label: 'Convex Optimization (Chapter 1 & Chapter 4: Optimization Problems)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'gradients-jacobians-directional-derivatives',
          title: 'Gradients, Jacobians & Directional Derivatives',
          subtitle: 'Stacking partial derivatives into vectors and matrices to measure slope along any ray u',
          tag: 'Concept · First-Order Calculus',
          fragments: 2,
          takeaway:
            'The directional derivative D_u f(x) = ∇f(x)ᵀu projects the gradient onto unit direction u, while the Jacobian J_F(x) stacks row gradients for vector-valued maps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Gradient Vector ∇f &amp; Jacobian Matrix J_F
                    </div>
                    <MathFormula
                      tex="\nabla f(x) = \begin{bmatrix} \frac{\partial f}{\partial x_1} \\ \vdots \\ \frac{\partial f}{\partial x_d} \end{bmatrix} \in \mathbb{R}^d, \qquad J_F(x) = \begin{bmatrix} \nabla F_1(x)^T \\ \vdots \\ \nabla F_m(x)^T \end{bmatrix} \in \mathbb{R}^{m \times d}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For scalar <MathFormula tex="f: \mathbb{R}^d \to \mathbb{R}" />,{' '}
                      <MathFormula tex="\nabla f(x)" /> is a column vector; for vector map{' '}
                      <MathFormula tex="F: \mathbb{R}^d \to \mathbb{R}^m" />, row <MathFormula tex="i" /> of{' '}
                      <MathFormula tex="J_F" /> is <MathFormula tex="\nabla F_i(x)^T" />, obeying the chain rule{' '}
                      <MathFormula tex="J_{G \circ F}(x) = J_G(F(x))\,J_F(x)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Directional Derivative D_u f(x) (Hand Trace)
                    </div>
                    <MathFormula
                      tex="D_u f(x) = \lim_{t \to 0} \frac{f(x + t u) - f(x)}{t} = \nabla f(x)^T u \qquad (\|u\|_2 = 1)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Example: <MathFormula tex="f(x_1, x_2) = x_1^2 + 3x_1 x_2" /> at{' '}
                      <MathFormula tex="x = (1, 2)" /> gives{' '}
                      <MathFormula tex="\nabla f(1, 2) = (2x_1 + 3x_2,\, 3x_1)^T = (8, 3)^T" />. Along unit ray{' '}
                      <MathFormula tex="u = (0.6, 0.8)^T" />,{' '}
                      <MathFormula tex="D_u f = 8(0.6) + 3(0.8) = 7.2" />.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner" style={{ fontSize: '0.82rem' }}>
                <div>
                  <strong>Linear Approximation Invariant:</strong> Near <MathFormula tex="x" />, first-order Taylor
                  expansion gives <MathFormula tex="f(x + d) = f(x) + \nabla f(x)^T d + o(\|d\|_2)" />. Knowing all{' '}
                  <MathFormula tex="d" /> partial derivatives lets us predict slope in <em>infinitely many</em>{' '}
                  directions via one dot product!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of partial derivatives as testing the slope only along compass axes—strictly East (
                <MathFormula tex="x_1" />) and strictly North (<MathFormula tex="x_2" />). What if you want to hike
                Northeast along unit direction <MathFormula tex="u = (0.6, 0.8)^T" />? You do not need to re-derive a
                new limit: for any smooth function, the slope along <MathFormula tex="u" /> is just the weighted sum{' '}
                <MathFormula tex="\nabla f(x)^T u" />. In the Box 2 trace,{' '}
                <MathFormula tex="0.6^2 + 0.8^2 = 1" /> confirms <MathFormula tex="u" /> has unit length, so{' '}
                <MathFormula tex="D_u f = 7.2" /> means elevation climbs at 7.2 vertical meters per horizontal meter.
              </p>
              <p>
                Why do we also introduce the <strong>Jacobian</strong> <MathFormula tex="J_F" /> right next to the
                gradient? Because real models compose functions whose outputs are vectors, not just scalars (for
                example, a layer mapping <MathFormula tex="\mathbb{R}^d \to \mathbb{R}^m" /> before a loss function
                collapses it to <MathFormula tex="\mathbb{R}" />). Stacking each output&rsquo;s row gradient{' '}
                <MathFormula tex="\nabla F_i^T" /> lets the multivariable chain rule become ordinary matrix
                multiplication: <MathFormula tex="J_{G \circ F}(x) = J_G(F(x))\,J_F(x)" />.
              </p>
              <p>
                Keep the shape discipline crisp: <MathFormula tex="\nabla f(x)" /> is a <strong>column</strong> vector
                in <MathFormula tex="\mathbb{R}^d" />, while the Jacobian of a scalar function is the{' '}
                <MathFormula tex="1 \times d" /> <strong>row</strong> matrix <MathFormula tex="J_f(x) = \nabla f(x)^T" />.
                That single habit prevents transpose bugs when writing backpropagation (Vector-Jacobian Products,{' '}
                <MathFormula tex="v^T J_F" />).
              </p>
            </>
          ),
          terms: ['Gradient (∇f)', 'Jacobian Matrix (J_F)', 'Directional Derivative (D_u f)'],
        },
        {
          id: 'steepest-ascent-cauchy-schwarz-proof',
          title: 'Why ∇f(x) Points in the Steepest Ascent Direction',
          subtitle: 'Cauchy–Schwarz proof of steepest ascent, steepest descent, and level-set orthogonality',
          tag: 'Theory · Formal Proof',
          fragments: 0,
          takeaway:
            'By Cauchy–Schwarz, D_u f(x) = ‖∇f(x)‖₂ cos θ is uniquely maximized at u = +∇f/‖∇f‖₂ (steepest ascent) and minimized at u = −∇f/‖∇f‖₂ (steepest descent).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SteepestAscentGeometrySvg />
              <Derivation
                title="Proof: +∇f(x) Is Steepest Ascent and −∇f(x) Is Steepest Descent"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'First-order directional rate of change',
                    tex: 'D_u f(x) = \\nabla f(x)^T u = \\|\\nabla f(x)\\|_2 \\cdot \\|u\\|_2 \\cdot \\cos\\theta = \\|\\nabla f(x)\\|_2 \\cos\\theta',
                    note: 'For any unit direction ‖u‖₂ = 1 making angle θ with ∇f(x), the instantaneous slope equals the dot product ∇f(x)ᵀu.',
                  },
                  {
                    label: 'Apply Cauchy–Schwarz bounds (−1 ≤ cos θ ≤ +1)',
                    tex: '-\\|\\nabla f(x)\\|_2 \\le \\nabla f(x)^T u \\le +\\|\\nabla f(x)\\|_2',
                    note: 'Upper bound holds iff cos θ = +1 (θ = 0°); lower bound holds iff cos θ = −1 (θ = 180°).',
                  },
                  {
                    label: 'Identify unique extrema & level-set normal',
                    tex: 'u_{\\text{asc}}^* = +\\frac{\\nabla f(x)}{\\|\\nabla f(x)\\|_2}, \\qquad u_{\\text{desc}}^* = -\\frac{\\nabla f(x)}{\\|\\nabla f(x)\\|_2}, \\qquad \\nabla f(x)^T v = 0 \\text{ on } f(x)=c',
                    note: 'Thus +∇f points straight uphill, −∇f points straight downhill, and ∇f is perpendicular to every tangent vector v along the level contour f(x) = c.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the diagram:</strong> The three curved lines are equal-elevation contours, just like
                the hiking map on Slide 1. At point <MathFormula tex="x" />, the purple dashed line stays flat along
                the middle ring (<MathFormula tex="f(x) = c" />), so moving along it changes your elevation by zero (
                <MathFormula tex="\nabla f^T v = 0" />). The orange arrow <MathFormula tex="+\nabla f(x)" /> shoots
                straight uphill at a right angle (<MathFormula tex="90^\circ" />) to that tangent, while the green
                arrow <MathFormula tex="-\nabla f(x)" /> shoots straight downhill. The blue dashed ray{' '}
                <MathFormula tex="u" /> still goes downhill—any angle past <MathFormula tex="90^\circ" /> yields{' '}
                <MathFormula tex="\nabla f^T u &lt; 0" />—but less steeply than <MathFormula tex="-\nabla f" />.
              </p>
              <p>
                Step through the three-line derivation below the diagram to lock in the algebraic proof: because{' '}
                <MathFormula tex="\cos\theta" /> lives strictly inside <MathFormula tex="[-1, +1]" />, the slope
                formula <MathFormula tex="\|\nabla f\|_2 \cos\theta" /> can never exceed{' '}
                <MathFormula tex="+\|\nabla f\|_2" /> or drop below <MathFormula tex="-\|\nabla f\|_2" />.
              </p>
              <p>
                <strong>Subtle Principal-level nuance:</strong> <em>&ldquo;steepest descent&rdquo; depends on how you
                measure step length!</em> Under the familiar Euclidean <MathFormula tex="\ell_2" /> circle{' '}
                <MathFormula tex="\|u\|_2 \le 1" />, steepest descent is <MathFormula tex="-\nabla f(x)" />. Under the{' '}
                <MathFormula tex="\ell_1" /> diamond <MathFormula tex="\|u\|_1 \le 1" />, it picks the single steepest
                coordinate axis; under a stretched elliptical norm <MathFormula tex="\|u\|_P = \sqrt{u^T P u}" />, it
                becomes preconditioned descent <MathFormula tex="-P^{-1}\nabla f(x)" /> (the exact bridge to Newton and
                BFGS later in this chapter!).
              </p>
              <Callout kind="invariant" title="First-Order Necessary Condition (Fermat’s Rule)">
                If <MathFormula tex="x^*" /> is an unconstrained local minimum of differentiable{' '}
                <MathFormula tex="f" />, then <MathFormula tex="\nabla f(x^*) = 0" />—otherwise stepping along{' '}
                <MathFormula tex="d = -\nabla f(x^*)" /> would strictly lower <MathFormula tex="f" />!
              </Callout>
            </>
          ),
          terms: ['Gradient (∇f)', 'Directional Derivative (D_u f)'],
          references: [
            {
              label: 'Numerical Optimization (Chapter 2: Fundamentals of Unconstrained Optimization)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
            {
              label: 'Convex Optimization (Chapter 9: Unconstrained Minimization & Steepest Descent)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'check-directional-gradient',
          title: 'Diagnostic Check: Directional Derivatives & Steepest Ascent',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'Moving opposite to ∇f maximizes instantaneous rate of decrease at −‖∇f‖₂, while any direction u with ∇fᵀu < 0 is a valid descent direction.',
          visual: (
            <CheckQuestion
              scenario="At iterate x = (2, −1), a smooth loss surface has gradient ∇f(x) = (3, 4)ᵀ. A solver tests unit direction u = (−0.6, −0.8)ᵀ and orthogonal direction v = (−0.8, 0.6)ᵀ."
              prompt="What are the exact directional derivatives D_u f(x) and D_v f(x), and what does u represent?"
              options={[
                {
                  id: 'a',
                  label: 'D_u f = +5.0 (steepest ascent), D_v f = 0.0 (tangent to contour)',
                  detail: 'Sign error on u: (−0.6, −0.8) points opposite to (3, 4), not along it.',
                },
                {
                  id: 'b',
                  label: 'D_u f = −5.0 (steepest descent), D_v f = 0.0 (tangent to contour)',
                  detail: 'u = −∇f/‖∇f‖₂ achieves −‖∇f‖₂ = −5.0, while ∇fᵀv = 3(−0.8) + 4(0.6) = 0.',
                },
                {
                  id: 'c',
                  label: 'D_u f = −1.4 (partial descent), D_v f = +5.0 (steepest ascent)',
                  detail: 'Confuses dot product components: 3(−0.6) + 4(−0.8) = −1.8 − 3.2 = −5.0.',
                },
                {
                  id: 'd',
                  label: 'D_u f = −25.0 (unnormalized), D_v f = +2.4 (ascent)',
                  detail: 'Forgot that ‖u‖₂ = √(0.36 + 0.64) = 1.0 and ∇fᵀv cancels exactly to zero.',
                },
              ]}
              correctId="b"
              explanation="Since ‖∇f(x)‖₂ = √(3² + 4²) = 5, unit vector u = (−0.6, −0.8)ᵀ = −∇f/‖∇f‖₂ achieves the minimum Cauchy–Schwarz rate D_u f = 3(−0.6) + 4(−0.8) = −5.0 (steepest descent). Meanwhile ∇fᵀv = 3(−0.8) + 4(0.6) = 0 confirms v is tangent to the level curve."
            />
          ),
          notes: (
            <>
              <p>
                Two quick mental habits catch almost every exam or bug-hunt error on directional derivatives. First,
                always check whether the direction vector has unit length before reading{' '}
                <MathFormula tex="\nabla f^T u" /> as a rate per unit distance: here{' '}
                <MathFormula tex="(-0.6)^2 + (-0.8)^2 = 1" /> and <MathFormula tex="(-0.8)^2 + 0.6^2 = 1" />, so both
                are properly scaled unit rays (a classic trap is accidentally forgetting to divide by{' '}
                <MathFormula tex="\|\nabla f\|_2 = 5" /> and reporting <MathFormula tex="-25" />).
              </p>
              <p>
                Second, remember that <MathFormula tex="+\nabla f" /> points <em>uphill</em>, so opposite signs mean
                downhill and perpendicular dot product <MathFormula tex="0" /> means walking flat along a contour ring.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'second-order-taylor-hessians-saddles',
      number: '1.1.2',
      title: 'Second-Order Taylor Expansion, Hessian Classification & Saddle Explosion',
      depth: 'mechanism',
      summary:
        'Approximate smooth multivariable functions with quadratic Taylor models, classify minima, maxima, and saddle points via Hessian eigenvalues, and cure undamped Newton saddle explosion.',
      prerequisites: ['objectives-gradients-directional-derivatives'],
      terms: [
        'Second-Order Taylor Approximation',
        'Hessian Matrix (H = ∇²f)',
        'Saddle Point',
        'Indefinite Matrix',
        'Levenberg–Marquardt (LM) Damping',
        'Symmetric Positive Definite (SPD)',
      ],
      slides: [
        {
          id: 'second-order-taylor-and-hessian',
          title: 'Second-Order Taylor Approximation & Symmetric Hessian H = ∇²f',
          subtitle: 'Fitting a local d-dimensional quadratic bowl using gradients and curvature matrices',
          tag: 'Mechanism · Quadratic Local Model',
          fragments: 2,
          takeaway:
            'The second-order Taylor model f(x + d) ≈ f(x) + ∇f(x)ᵀd + ½dᵀHd captures local curvature along every ray d via the symmetric Hessian matrix H = ∇²f(x).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Multivariable 2nd-Order Taylor Formula
                    </div>
                    <MathFormula
                      tex="f(x + d) = f(x) + \nabla f(x)^T d + \frac{1}{2} d^T H(x) d + o(\|d\|_2^2)"
                      display
                    />
                    <MathFormula
                      tex="H(x)_{ij} = \frac{\partial^2 f}{\partial x_i \partial x_j}, \qquad H(x) = H(x)^T \;\;(\text{for } C^2 \text{ functions})"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      By Schwarz&rsquo;s theorem, mixed partials commute, so <MathFormula tex="H(x)" /> is real
                      symmetric—guaranteeing <MathFormula tex="d" /> real eigenvalues{' '}
                      <MathFormula tex="\lambda_1, \dots, \lambda_d" /> and orthogonal eigenvectors!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Exact Hand-Traceable 2×2 Calculation
                    </div>
                    <MathFormula
                      tex="f(x_1, x_2) = x_1^2 + x_1 x_2 + 2x_2^2 \;\; \text{at } x=(1,1), \; d=(-0.1, 0.2)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="f(1,1) = 4" />, <MathFormula tex="\nabla f(1,1) = (3, 5)^T" />, and{' '}
                      <MathFormula tex="H = \begin{bmatrix} 2 & 1 \\ 1 & 4 \end{bmatrix}" />. Linear term{' '}
                      <MathFormula tex="\nabla f^T d = +0.70" />; curvature term{' '}
                      <MathFormula tex="\frac{1}{2} d^T H d = \frac{1}{2}(0.02 - 0.04 + 0.16) = +0.07" />. Thus{' '}
                      <MathFormula tex="f(0.9, 1.2) = 4 + 0.70 + 0.07 = 4.77" /> (exact for quadratics!).
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner" style={{ fontSize: '0.82rem' }}>
                <div>
                  <strong>Directional Curvature Formula:</strong> Along any unit ray <MathFormula tex="u" />, the 1D
                  second derivative of <MathFormula tex="\phi(t) = f(x + tu)" /> is{' '}
                  <MathFormula tex="\phi''(0) = u^T H(x) u" />—the Rayleigh quotient of the Hessian!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A tangent line (first-order Taylor) pretends the ground is a flat tilted ramp—it cannot see that a
                valley is about to flatten out or curve upward into the opposite wall. Think of the{' '}
                <strong>Hessian matrix</strong> <MathFormula tex="H(x)" /> as a curvature sensor: while{' '}
                <MathFormula tex="\nabla f(x)" /> tells you the slope <em>right now</em>,{' '}
                <MathFormula tex="H(x)" /> tells you how quickly that slope will bend as you step along{' '}
                <MathFormula tex="d" />.
              </p>
              <p>
                Walk through the Box 2 arithmetic line by line to demystify{' '}
                <MathFormula tex="\frac{1}{2} d^T H d" />. First compute the straight-ramp prediction:{' '}
                <MathFormula tex="\nabla f^T d = 3(-0.1) + 5(0.2) = -0.3 + 1.0 = +0.70" />. Next compute the quadratic
                bend term: expanding <MathFormula tex="2d_1^2 + 2d_1 d_2 + 4d_2^2" /> gives{' '}
                <MathFormula tex="2(0.01) + 2(-0.02) + 4(0.04) = 0.02 - 0.04 + 0.16 = 0.14" />, and multiplying by{' '}
                <MathFormula tex="\frac{1}{2}" /> gives <MathFormula tex="+0.07" />. Adding{' '}
                <MathFormula tex="4 + 0.70 + 0.07 = 4.77" /> matches direct substitution{' '}
                <MathFormula tex="0.9^2 + 0.9(1.2) + 2(1.2)^2 = 0.81 + 1.08 + 2.88 = 4.77" /> exactly!
              </p>
              <p>
                Why does the off-diagonal entry <MathFormula tex="H_{12} = H_{21} = 1" /> matter? It measures how
                moving along <MathFormula tex="x_1" /> twists the slope along <MathFormula tex="x_2" />—creating tilted
                elliptical valleys instead of axis-aligned bowls. And because <MathFormula tex="H" /> is symmetric,
                its eigenvectors always form perpendicular principal axes showing the steepest and flattest bends.
              </p>
            </>
          ),
          terms: ['Second-Order Taylor Approximation', 'Hessian Matrix (H = ∇²f)'],
        },
        {
          id: 'critical-point-classification-saddles',
          title: 'Classifying Minima, Maxima & Saddle Points via Hessian Spectrum',
          subtitle: 'How Hessian eigenvalues separate true bowls (H ≻ 0) from indefinite saddle traps',
          tag: 'Theory · Second-Order Conditions',
          fragments: 2,
          takeaway:
            'At a critical point ∇f(x*) = 0, H ≻ 0 certifies a strict local minimum, H ≺ 0 certifies a local maximum, and mixed-sign eigenvalues (λ_min < 0 < λ_max) expose a Saddle Point.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <HessianCriticalPointsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Second-Order Eigenvalue Test (∇f(x*) = 0)
                    </div>
                    <MathFormula
                      tex="H \succ 0 \;(\forall \lambda_i &gt; 0) \implies \text{Strict Local Min}; \qquad H \prec 0 \;(\forall \lambda_i &lt; 0) \implies \text{Local Max}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="\lambda_{\min}(H) &lt; 0 &lt; \lambda_{\max}(H)" />,{' '}
                      <MathFormula tex="H" /> is <strong>indefinite</strong>: <MathFormula tex="x^*" /> is a{' '}
                      <strong>Saddle Point</strong> (minimum along one eigenvector, maximum along another). If{' '}
                      <MathFormula tex="\lambda_{\min} = 0" />, higher-order derivatives (e.g. <MathFormula tex="x^3" />)
                      decide.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Why Saddles Dominate High Dimensions (ℝᵈ)
                    </div>
                    <MathFormula
                      tex="\mathbb{P}\big(\forall i \in \{1..d\},\; \lambda_i &gt; 0\big) \sim 2^{-d} \quad \text{(for random symmetric signs)}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="d = 10^6" /> parameters, getting every curvature eigenvalue positive at a
                      stationary point is exponentially rare—almost all <MathFormula tex="\nabla f = 0" /> points in
                      non-convex neural landscapes are saddle points, not bad local minima!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the three contour maps above:</strong> In Panel A (local minimum), every ring sits
                in a bowl curving upward along <em>all</em> axes, so every eigenvalue <MathFormula tex="\lambda_i" />{' '}
                (the curvature along each principal axis) is strictly positive. Panel B flips the bowl upside down
                into a dome: every eigenvalue is negative. Panel C is the troublemaker—a <strong>saddle point</strong>{' '}
                whose contours form crossing hyperbolas like a horse saddle or Pringle chip. Step vertically and you
                climb up (green); step horizontally and you plummet down (red).
              </p>
              <p>
                Keep the exact logic straight for proofs: <MathFormula tex="H(x^*) \succeq 0" /> (allowing{' '}
                <MathFormula tex="\lambda_i = 0" />) is a <em>necessary</em> condition for a local minimum, whereas{' '}
                <strong>strict</strong> positivity <MathFormula tex="H(x^*) \succ 0" /> (every{' '}
                <MathFormula tex="\lambda_i &gt; 0" />) is <em>sufficient</em>. Zero eigenvalues are inconclusive—for
                example, <MathFormula tex="f(x) = x^3" /> has <MathFormula tex="f'(0) = f''(0) = 0" />, yet{' '}
                <MathFormula tex="x = 0" /> is a sideways inflection point, not a bottom.
              </p>
              <p>
                Box 2 captures one of the most illuminating intuitions in modern deep learning: flipping a coin{' '}
                <MathFormula tex="d" /> times and hoping every single flip lands heads (all{' '}
                <MathFormula tex="\lambda_i &gt; 0" />) has probability roughly <MathFormula tex="2^{-d}" />. That is
                why high-dimensional non-convex optimization is mostly a fight against slowing down on saddle plateaus,
                not getting stuck in terrible bowls.
              </p>
              <Callout kind="research" title="Strict Saddles in Non-Convex Optimization (Dauphin et al., 2014)">
                A critical point with <MathFormula tex="\lambda_{\min}(H) &lt; 0" /> is a <em>strict saddle</em>.
                First-order Gradient Descent can stall arbitrarily long near a saddle when initialized near its stable
                inward ridge, motivating saddle-escaping curvature methods.
              </Callout>
            </>
          ),
          terms: ['Saddle Point', 'Indefinite Matrix', 'Hessian Matrix (H = ∇²f)'],
          references: [
            {
              label: 'Identifying and attacking the saddle point problem in high-dimensional non-convex optimization',
              authors: 'Dauphin, Y. N., Pascanu, R., Gulcehre, C., Cho, K., Ganguli, S., & Bengio, Y.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS), 27',
              year: 2014,
            },
            {
              label: 'Numerical Optimization (Theorem 2.2 & Theorem 2.3)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'newton-explosion-and-lm-damping',
          title: 'Why Undamped Newton Explodes on Indefinite Hessians & How Damping Cures It',
          subtitle: 'Newton steps uphill toward maxima/saddles unless H is shifted to Symmetric Positive Definite (SPD)',
          tag: 'Mechanism · Second-Order Safety',
          fragments: 1,
          takeaway:
            'Undamped Newton (d = −H⁻¹∇f) climbs uphill along negative-curvature eigenvectors and explodes near singular Hessians; Levenberg–Marquardt (LM) damping (H + τI) restores SPD descent.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Failure: Undamped Newton d_N = −H⁻¹∇f
                  </div>
                  <MathFormula
                    tex="\nabla f(x)^T d_N = -\sum_{i=1}^d \frac{(v_i^T \nabla f(x))^2}{\lambda_i}"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    When any eigenvalue <MathFormula tex="\lambda_i &lt; 0" />, its term becomes{' '}
                    <strong>positive</strong>—Newton actively climbs <strong>uphill</strong> toward a local maximum or
                    saddle! And as <MathFormula tex="\lambda_i \to 0" />, <MathFormula tex="\|d_N\|_2 \to \infty" />!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Cure: Levenberg–Marquardt (LM) Spectral Shift
                  </div>
                  <MathFormula
                    tex="(H + \tau I)\,d = -\nabla f(x), \qquad \tau &gt; \max\big(0,\, -\lambda_{\min}(H)\big)"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Adding <MathFormula tex="\tau I" /> shifts every eigenvalue to{' '}
                    <MathFormula tex="\lambda_i + \tau &gt; 0" />, making <MathFormula tex="H + \tau I" />{' '}
                    <strong>Symmetric Positive Definite (SPD)</strong> and smoothly interpolating between Newton (
                    <MathFormula tex="\tau \to 0" />) and Gradient Descent (<MathFormula tex="\tau \to \infty" />).
                  </p>
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Damped Newton Step with SPD Eigenvalue Shift"
                  filename="damped_newton.py"
                  language="python"
                  code={DAMPED_NEWTON_CODE}
                  steps={[
                    {
                      title: 'Detect negative or near-zero curvature',
                      lines: [4, 5],
                      tag: 'Spectral Guard',
                      explanation:
                        'If the smallest Hessian eigenvalue λ_min ≤ 1e-6, compute shift τ = −λ_min + τ_init so the shifted matrix has strictly positive spectrum.',
                    },
                    {
                      title: 'Shift diagonal to guarantee SPD',
                      lines: [8],
                      tag: 'H + τI ≻ 0',
                      explanation:
                        'Adding τI raises every eigenvalue by τ without rotating eigenvectors, turning an indefinite saddle Hessian into a convex local bowl.',
                    },
                    {
                      title: 'Solve via Cholesky & verify descent invariant',
                      lines: [11, 14, 15],
                      tag: 'Descent Check',
                      explanation:
                        'Cholesky factorization runs in ½ the operations of general LU and succeeds iff the matrix is SPD, guaranteeing dot(grad, d) < 0.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Where does Newton&rsquo;s step <MathFormula tex="d_N = -H^{-1}\nabla f" /> come from? Minimize the
                local quadratic model <MathFormula tex="f(x) + \nabla f^T d + \frac{1}{2} d^T H d" /> by setting its
                derivative to zero: <MathFormula tex="\nabla f + H d = 0" />. The catch is that setting a derivative
                to zero finds the flat spot of <em>any</em> quadratic—it happily jumps to the <strong>top</strong> of an
                upside-down dome or the <strong>center</strong> of a saddle!
              </p>
              <p>
                Look at the spectral sum on the left: the numerator <MathFormula tex="(v_i^T \nabla f)^2" /> is always
                non-negative, so the sign of every term is controlled entirely by <MathFormula tex="-\frac{1}{\lambda_i}" />.
                One negative eigenvalue flips the sign positive (uphill), and one near-zero eigenvalue divides by nearly
                zero, launching the step to infinity. Adding <MathFormula tex="\tau I" /> is mathematically clean: it
                leaves the eigenvectors untouched while sliding every eigenvalue up by <MathFormula tex="\tau" /> so
                all denominators are strictly positive.
              </p>
              <p>
                In the code walkthrough, notice how <strong>Cholesky factorization</strong> acts as both a fast solver
                and a runtime safety check—it succeeds if and only if <MathFormula tex="H + \tau I" /> is truly SPD.
                When computing <MathFormula tex="\lambda_{\min}(H)" /> explicitly is too expensive on huge problems,
                production solvers use <strong>Modified Cholesky</strong>: try factoring <MathFormula tex="H" />{' '}
                directly, and double <MathFormula tex="\tau \leftarrow \max(2\tau, 10^{-3})" /> whenever a non-positive
                pivot fails.
              </p>
              <Callout kind="pitfall" title="Newton Step Into a Saddle Point">
                On <MathFormula tex="f(x_1, x_2) = \frac{1}{2}x_1^2 - 2x_2^2" /> at{' '}
                <MathFormula tex="x_0 = (0.4, 0.5)" />, undamped Newton jumps straight to{' '}
                <MathFormula tex="(0, 0)" /> with <MathFormula tex="\nabla f^T d_N = +0.84 &gt; 0" />—raising{' '}
                <MathFormula tex="f" /> from <MathFormula tex="-0.42" /> to <MathFormula tex="0.00" />! You will test
                this exact case in the interactive lab in Section 1.2.3.
              </Callout>
            </>
          ),
          terms: ['Levenberg–Marquardt (LM) Damping', 'Symmetric Positive Definite (SPD)', 'Saddle Point'],
        },
        {
          id: 'check-hessian-newton-saddle',
          title: 'Diagnostic Check: Indefinite Hessians & Undamped Newton',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            'Indefinite Hessians exhibit mixed positive and negative curvature; undamped Newton is attracted to stationary points regardless of sign and must be damped to stay a descent method.',
          visual: (
            <CheckQuestion
              scenario="At iterate x₀ = (1, 1), a smooth function has gradient ∇f(x₀) = (2, −4)ᵀ and Hessian H = diag(2, −4) (eigenvalues +2 and −4)."
              prompt="What happens if an optimizer applies the undamped Newton step d = −H⁻¹∇f(x₀) without checking positive definiteness?"
              options={[
                {
                  id: 'a',
                  label: 'It takes a guaranteed steepest-descent step with ∇f(x₀)ᵀd < 0',
                  detail: 'Only guaranteed when H ≻ 0; here λ₂ = −4 < 0 flips the second component uphill.',
                },
                {
                  id: 'b',
                  label: 'x₀ is already a strict local minimum because H has a positive eigenvalue',
                  detail: 'Neither ∇f(x₀) = 0 nor H ≻ 0 holds; λ₂ = −4 < 0 means negative curvature.',
                },
                {
                  id: 'c',
                  label: 'Cholesky factorization succeeds cleanly and scales d by 1/2',
                  detail: 'Cholesky factorization aborts on indefinite matrices because pivot −4 < 0.',
                },
                {
                  id: 'd',
                  label: 'd = (−1, −1)ᵀ points UPHILL (∇fᵀd = +2 > 0) straight toward saddle (0, 0)',
                  detail: '−H⁻¹∇f = −(2/2, −4/−4)ᵀ = (−1, −1)ᵀ gives 2(−1) + (−4)(−1) = +2 > 0, climbing into the saddle!',
                },
              ]}
              correctId="d"
              explanation="Because λ₂ = −4 < 0, the undamped Newton direction d = −H⁻¹∇f = (−1, −1)ᵀ yields ∇f(x₀)ᵀd = 2(−1) + (−4)(−1) = +2 > 0—an ASCENT direction! Adding a Levenberg–Marquardt (LM) shift τ = 5 > 4 makes H + τI = diag(7, 1) ≻ 0 and restores true descent."
            />
          ),
          notes: (
            <>
              <p>
                A common misconception is assuming Newton&rsquo;s method always goes downhill because it &ldquo;uses
                more information&rdquo; than Gradient Descent. Watch the spectral formula unmask the trap: along axis{' '}
                <MathFormula tex="x_1" />, <MathFormula tex="-(2)^2 / 2 = -2" /> descends cleanly, but along axis{' '}
                <MathFormula tex="x_2" />, <MathFormula tex="-(-4)^2 / (-4) = +4" /> climbs twice as hard, leaving a
                net <strong>uphill</strong> slope of <MathFormula tex="-2 + 4 = +2" />!
              </p>
              <p>
                Whenever you see even one negative eigenvalue in <MathFormula tex="H" />, shift by{' '}
                <MathFormula tex="\tau &gt; |\lambda_{\min}|" /> (here <MathFormula tex="\tau = 5" /> turns{' '}
                <MathFormula tex="\mathrm{diag}(2, -4)" /> into <MathFormula tex="\mathrm{diag}(7, 1) \succ 0" />) so
                Cholesky succeeds and every component pulls downhill.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
