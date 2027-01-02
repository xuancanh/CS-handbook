import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

const GRID_2_STYLE = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '0.75rem',
} as const;

function BudgetShadowPriceSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Everyday intuition comparing a hard budget fence at x = 1 with a smooth toll fee that prices every unit past the fence"
    >
      {/* Left: Hard Wall */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Everyday Hard Rule: “Do Not Spend Past $1”
      </text>
      <text x="30" y="51" fontSize="9.8" fill="var(--text-muted)">
        Your dream spot is x = 3, but a brick wall at x = 1 blocks you completely
      </text>

      {/* Road / number line */}
      <line x1="44" y1="146" x2="372" y2="146" stroke="var(--border-strong)" strokeWidth="2" />
      <rect x="180" y="72" width="192" height="74" rx="6" fill="var(--danger-soft)" opacity="0.55" />
      <line x1="180" y1="68" x2="180" y2="154" stroke="var(--danger)" strokeWidth="3" />
      <text x="112" y="92" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Allowed (x ≤ 1)
      </text>
      <text x="276" y="92" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Blocked Wall (cost = +∞)
      </text>

      {/* Best allowed vs dream spot */}
      <circle cx="180" cy="146" r="6" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="180" y="169" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Best allowed: x* = 1
      </text>
      <circle cx="322" cy="146" r="6" fill="var(--accent)" opacity="0.85" />
      <text x="322" y="169" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        Dream: x = 3
      </text>
      <text x="251" y="133" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Regret = (1 − 3)² = 4
      </text>

      {/* Right: Soft Toll / Price */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="34" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Dual Trick: Replace the Wall With a Fair Toll (λ)
      </text>
      <text x="436" y="51" fontSize="9.8" fill="var(--text-muted)">
        Pay λ dollars per unit past x = 1; earn a λ rebate per unit under x = 1
      </text>

      {/* Price scale */}
      <rect x="444" y="68" width="338" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="613" y="90" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Total cost = (x − 3)² + λ · (x − 1)
      </text>

      {/* Three toll scenarios */}
      <rect x="444" y="116" width="104" height="62" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="496" y="135" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        λ = 0 (free)
      </text>
      <text x="496" y="152" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Picks x = 3
      </text>
      <text x="496" y="167" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Low bound = 0
      </text>

      <rect x="561" y="116" width="104" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="135" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        λ* = 4 (exact!)
      </text>
      <text x="613" y="152" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Picks x = 1
      </text>
      <text x="613" y="167" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--ok)">
        Bound = 4 = p*
      </text>

      <rect x="678" y="116" width="104" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="730" y="135" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        λ = 6 (too high)
      </text>
      <text x="730" y="152" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Over-rebates x = 0
      </text>
      <text x="730" y="167" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bound drops to 3
      </text>
    </svg>
  );
}

function LagrangianRelaxationSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of hard primal constraint wall versus smooth Lagrangian relaxation price penalty generating a lower bound on the optimal value"
    >
      {/* Left: Primal Hard Wall */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Primal Problem: Hard Constraint Wall (f₁(x) ≤ 0)
      </text>
      <text x="30" y="48" fontSize="9.8" fill="var(--text-muted)">
        Objective f₀(x) drops below p*, but x &lt; 0 is forbidden (cost = +∞)
      </text>

      <line x1="42" y1="168" x2="380" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Forbidden wall for x < 210 */}
      <rect x="42" y="60" width="168" height="108" fill="var(--danger-soft)" opacity="0.55" />
      <line x1="210" y1="58" x2="210" y2="174" stroke="var(--danger)" strokeWidth="2.4" />
      <text x="126" y="80" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Infeasible (+∞)
      </text>
      <text x="296" y="76" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Feasible (f₁(x) ≤ 0)
      </text>

      {/* Curve f0(x) */}
      <path d="M 74 148 Q 160 112 210 100 Q 285 82 364 66" fill="none" stroke="var(--accent)" strokeWidth="2.6" />
      <circle cx="210" cy="100" r="5.5" fill="var(--ok)" />
      <text x="220" y="114" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        p* = f₀(x*)
      </text>

      {/* Right: Lagrangian Relaxation */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Lagrangian L(x, λ) = f₀(x) + λf₁(x): Soft Price
      </text>
      <text x="436" y="48" fontSize="9.8" fill="var(--text-muted)">
        Feasible region receives credit λf₁(x) ≤ 0, so L(x, λ) ≤ f₀(x)
      </text>

      <line x1="448" y1="168" x2="786" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="616" y1="58" x2="616" y2="174" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 3" />

      {/* Original f0 dashed */}
      <path d="M 480 148 Q 566 112 616 100 Q 691 82 770 66" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="5 3" />
      {/* Relaxed L(x, lambda) sitting below on feasible side and curving up on infeasible side */}
      <path d="M 476 74 Q 568 156 646 130 Q 716 106 774 84" fill="none" stroke="var(--ok)" strokeWidth="2.8" />
      <circle cx="628" cy="134" r="5" fill="var(--warn)" />
      <text x="628" y="154" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        g(λ) = infₓ L(x, λ) ≤ p*
      </text>
      <text x="720" y="70" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        f₀(x)
      </text>
      <text x="722" y="114" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L(x, λ)
      </text>
    </svg>
  );
}

function DualParabolaWorkedSvg() {
  // g(lambda) = 4 - (lambda - 4)^2 / 4 for lambda in [0, 8]
  // map lam in [0, 8] -> [66, 368], val in [0, 5] -> [176, 68]
  const mapL = (lam: number) => 66 + lam * 37.75;
  const mapV = (val: number) => 176 - val * 21.6;
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const lam = (8 * i) / 40;
    const g = 4 - ((lam - 4) ** 2) / 4;
    pts.push(`${mapL(lam).toFixed(1)},${mapV(g).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Concave dual curve g(lambda) = 4 - (lambda - 4)^2 / 4 peaking at lambda* = 4 with d* = 4 matching primal p* = 4, and shadow price perturbation illustration"
    >
      {/* Left: Concave Dual Curve */}
      <rect x="14" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.3" fontWeight="700" fill="var(--ok)">
        A. Dual Function g(λ) = 4 − (λ − 4)² / 4
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Upside-down parabola (concave!) climbs until it touches p* = 4
      </text>

      <line x1="56" y1={mapV(0)} x2="378" y2={mapV(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1={mapL(0)} y1="62" x2={mapL(0)} y2="180" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1={mapL(0)} y1={mapV(4)} x2="376" y2={mapV(4)} stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="348" y={mapV(4) - 6} fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        p* = 4
      </text>

      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.8" points={pts.join(' ')} />

      {[0, 2, 4, 6].map((lam) => {
        const g = 4 - ((lam - 4) ** 2) / 4;
        return (
          <g key={lam}>
            <circle cx={mapL(lam)} cy={mapV(g)} r={lam === 4 ? 5.5 : 4} fill={lam === 4 ? 'var(--ok)' : 'var(--warn)'} />
            <text x={mapL(lam)} y="189" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              λ={lam}
            </text>
          </g>
        );
      })}
      <text x={mapL(4)} y={mapV(4) - 10} textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Peak d* = 4 at λ* = 4
      </text>
      <text x={mapL(2) - 4} y={mapV(3) + 15} textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        g(2)=3
      </text>
      <text x={mapL(6) + 6} y={mapV(3) + 15} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        g(6)=3
      </text>

      {/* Right: Shadow Price Interpretation */}
      <rect x="420" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.3" fontWeight="700" fill="var(--accent)">
        B. What Does λ* = 4 Mean? The Shadow Price!
      </text>
      <text x="436" y="49" fontSize="9.6" fill="var(--text-muted)">
        Relaxing the wall slightly from x ≤ 1 to x ≤ 1 + ε lowers best cost by 4ε
      </text>

      <rect x="440" y="68" width="346" height="50" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="454" y="88" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Wall at x ≤ 1.00  ⇒  p*(0) = (1 − 3)² = 4.000
      </text>
      <text x="454" y="106" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Wall at x ≤ 1.01  ⇒  p*(0.01) = (1.01 − 3)² = 3.9601
      </text>

      <rect x="440" y="130" width="346" height="50" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="152" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Savings per +1 unit of slack ≈ 4.00
      </text>
      <text x="613" y="169" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        (3.9601 − 4.000) / 0.01 = −3.99 ≈ −λ* = −4!
      </text>
    </svg>
  );
}

function StrongDualitySlaterSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of convex problem with Slater strict interior point achieving zero duality gap versus non-convex problem with positive duality gap"
    >
      {/* Left: Slater's Condition Holds */}
      <rect x="14" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Convex + Slater’s Condition ⇒ Strong Duality (d* = p*)
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Strict interior point x̃ with fᵢ(x̃) &lt; 0 prevents vertical tangent collapse
      </text>

      {/* Axes */}
      <line x1="48" y1="168" x2="380" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="168" y1="60" x2="168" y2="176" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="366" y="182" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">u</text>

      {/* Convex optimal-value curve p*(u) */}
      <path d="M 88 76 Q 164 152 344 156" fill="none" stroke="var(--accent)" strokeWidth="2.6" />
      {/* Supporting non-vertical line at u = 0 */}
      <line x1="88" y1="158" x2="296" y2="82" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />
      <circle cx="168" cy="129" r="5" fill="var(--ok)" />
      <text x="180" y="122" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        p*(0) = d*
      </text>
      <circle cx="250" cy="147" r="4.5" fill="var(--teal)" />
      <text x="258" y="140" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Slater x̃ (u &gt; 0)
      </text>
      <text x="214" y="190" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Finite slope −λ* supports p*(u) at u = 0
      </text>

      {/* Right: Non-Convex Gap */}
      <rect x="420" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        B. Non-Convex Perturbation ⇒ Duality Gap (d* &lt; p*)
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        Dual optimum d* hits the convex lower envelope at u = 0
      </text>

      <line x1="454" y1="168" x2="786" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="600" y1="60" x2="600" y2="176" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="772" y="182" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">u</text>

      {/* Non-convex wiggly perturbation curve p*(u) */}
      <path d="M 484 74 Q 542 132 580 94 Q 608 72 642 118 Q 674 156 756 156" fill="none" stroke="var(--accent)" strokeWidth="2.6" />
      {/* Convex lower envelope line */}
      <line x1="504" y1="100" x2="704" y2="150" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="5 3" />

      <circle cx="600" cy="84" r="5" fill="var(--accent)" />
      <text x="612" y="80" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        p*
      </text>
      <circle cx="600" cy="124" r="5" fill="var(--warn)" />
      <text x="612" y="138" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        d*
      </text>
      <line x1="600" y1="89" x2="600" y2="119" stroke="var(--danger)" strokeWidth="2" />
      <text x="536" y="116" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Gap p* − d* &gt; 0
      </text>
      <text x="614" y="190" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        No flat line supports the non-convex bump at u = 0
      </text>
    </svg>
  );
}

function BallInFenceSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Physical intuition for KKT conditions: a ball pulled downhill rests against fence 1 which pushes back equally while far-away fence 2 exerts zero push"
    >
      <defs>
        <marker id="ball-arr-down" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ball-arr-push" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Touching Fence */}
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        A. Active Fence (Touching): Force Balance!
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Ball wants to roll right-downhill; Fence 1 pushes straight back
      </text>

      {/* Tilted floor & fence */}
      <polygon points="48,166 250,166 250,74 48,128" fill="var(--teal-soft)" opacity="0.45" />
      <line x1="250" y1="68" x2="250" y2="170" stroke="var(--teal)" strokeWidth="3.2" />
      <text x="262" y="84" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Fence 1 (g₁ = 0)
      </text>

      <circle cx="234" cy="118" r="14" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth="2" />
      <text x="234" y="122" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="white">x*</text>

      {/* Pull arrow right */}
      <line x1="248" y1="118" x2="324" y2="118" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#ball-arr-down)" />
      <text x="328" y="114" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        −∇f₀
      </text>
      <text x="328" y="127" fontSize="8.8" fill="var(--text-muted)">
        (wants out)
      </text>

      {/* Pushback arrow left */}
      <line x1="220" y1="118" x2="144" y2="118" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#ball-arr-push)" />
      <text x="96" y="114" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        −λ₁∇g₁
      </text>
      <text x="96" y="127" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        (λ₁ &gt; 0 push)
      </text>

      <text x="207" y="182" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Net force = 0  ⇒  Stationarity!
      </text>

      {/* Right: Far-away Fence */}
      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.4" fontWeight="700" fill="var(--purple)">
        B. Untouched Fence (Gap &gt; 0): Zero Push!
      </text>
      <text x="436" y="49" fontSize="9.6" fill="var(--text-muted)">
        A fence the ball never touches cannot push or pull on it
      </text>

      <line x1="454" y1="138" x2="770" y2="138" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="726" y1="68" x2="726" y2="152" stroke="var(--purple)" strokeWidth="3.2" strokeDasharray="5 3" />
      <text x="726" y="166" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Fence 2 (g₂ &lt; 0)
      </text>

      <circle cx="536" cy="122" r="14" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth="2" />
      <text x="536" y="126" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="white">x*</text>

      {/* Air gap */}
      <line x1="556" y1="122" x2="718" y2="122" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="637" y="112" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Air gap ⇒ λ₂* = 0!
      </text>

      <text x="613" y="182" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Either touching (gᵢ = 0) OR zero force (λᵢ = 0)
      </text>
    </svg>
  );
}

function KktGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Karush-Kuhn-Tucker geometric optimality showing negative objective gradient inside active constraint normal cone and zero multiplier on inactive constraint"
    >
      <defs>
        <marker id="kkt-geo-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="kkt-geo-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="kkt-geo-purp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Stationarity & Normal Cone */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Stationarity: −∇f₀(x*) ∈ Cone&#123;∇f₁(x*), ∇f₂(x*)&#125;
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Descent direction −∇f₀ points strictly into the blocked constraint cone
      </text>

      {/* Feasible wedge */}
      <polygon points="72,184 206,122 254,184" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="166" y="172" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Feasible Ω
      </text>

      {/* Active normal vectors */}
      <line x1="206" y1="122" x2="170" y2="56" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#kkt-geo-ok)" />
      <text x="108" y="68" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ∇f₁ (λ₁ &gt; 0)
      </text>
      <line x1="206" y1="122" x2="294" y2="86" stroke="var(--purple)" strokeWidth="2.1" markerEnd="url(#kkt-geo-purp)" />
      <text x="298" y="90" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        ∇f₂ (λ₂ &gt; 0)
      </text>

      {/* -grad f0 inside cone */}
      <line x1="206" y1="122" x2="232" y2="56" stroke="var(--accent)" strokeWidth="2.6" markerEnd="url(#kkt-geo-acc)" />
      <text x="238" y="64" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        −∇f₀(x*)
      </text>

      <circle cx="206" cy="122" r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="218" y="132" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x*
      </text>

      {/* Right: Complementary Slackness */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Complementary Slackness: λᵢ fᵢ(x*) = 0
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        Either constraint i is tight (fᵢ = 0) or its shadow price is zero (λᵢ = 0)
      </text>

      <rect x="438" y="64" width="350" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="452" y="84" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Case 1: Active Constraint (fᵢ(x*) = 0)
      </text>
      <text x="452" y="103" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x* touches boundary ⇒ λᵢ ≥ 0 allowed (non-zero force)
      </text>

      <rect x="438" y="134" width="350" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="452" y="154" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Case 2: Inactive / Slack Constraint (fᵢ(x*) &lt; 0)
      </text>
      <text x="452" y="173" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x* sits strictly inside ⇒ λᵢ MUST equal 0 (no push!)
      </text>
    </svg>
  );
}

function SvmThreePointSvg() {
  // x in [-3, 4] -> [64, 756]
  const mapX = (x: number) => 64 + ((x + 3) / 7) * 692;
  return (
    <svg
      viewBox="0 0 820 188"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Tiny 3-point 1D SVM showing support vectors at x = -2 and x = +1 holding the widest margin while interior point x = +3 gets alpha = 0"
    >
      <rect x="14" y="10" width="792" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Widest Street Between Classes: x₁ = −2 (Class −1), x₂ = +1 (Class +1), x₃ = +3 (Class +1)
      </text>
      <text x="32" y="50" fontSize="9.7" fill="var(--text-muted)">
        Decision line sits midway at x = −0.5; the two edge points pin the curbs (α &gt; 0), while x₃ sits far back (α₃ = 0)
      </text>

      {/* Margin street shading between x=-2 and x=1 */}
      <rect x={mapX(-2)} y="66" width={mapX(1) - mapX(-2)} height="66" fill="var(--teal-soft)" opacity="0.55" />
      <line x1={mapX(-2)} y1="64" x2={mapX(-2)} y2="136" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
      <line x1={mapX(-0.5)} y1="62" x2={mapX(-0.5)} y2="140" stroke="var(--text)" strokeWidth="2.4" />
      <line x1={mapX(1)} y1="64" x2={mapX(1)} y2="136" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />

      {/* Main x axis */}
      <line x1="48" y1="100" x2="772" y2="100" stroke="var(--border-strong)" strokeWidth="1.8" />

      {/* Tick labels */}
      {[-2, -0.5, 1, 3].map((x) => (
        <text key={x} x={mapX(x)} y="152" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          x = {x}
        </text>
      ))}

      {/* Labels for boundary & margin */}
      <text x={mapX(-0.5)} y="76" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        wx + b = 0
      </text>
      <text x={mapX(-1.25)} y="125" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--teal)">
        half-width = 1.5
      </text>
      <text x={mapX(0.25)} y="125" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--teal)">
        half-width = 1.5
      </text>

      {/* Points */}
      <circle cx={mapX(-2)} cy="100" r="8" fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="2" />
      <text x={mapX(-2)} y="82" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        y₁ = −1 (SV!)
      </text>
      <text x={mapX(-2)} y="166" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        α₁* = 2/9
      </text>

      <circle cx={mapX(1)} cy="100" r="8" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="2" />
      <text x={mapX(1)} y="82" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        y₂ = +1 (SV!)
      </text>
      <text x={mapX(1)} y="166" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        α₂* = 2/9
      </text>

      <circle cx={mapX(3)} cy="100" r="7.5" fill="var(--purple)" opacity="0.7" stroke="var(--bg-elevated)" strokeWidth="2" />
      <text x={mapX(3)} y="82" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        y₃ = +1 (slack)
      </text>
      <text x={mapX(3)} y="166" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        α₃* = 0!
      </text>
    </svg>
  );
}

export const dualityAndKktOptimalityTopic: Topic = {
  id: 'duality-and-kkt-optimality',
  number: '4.1',
  title: 'Lagrangian Duality & Karush–Kuhn–Tucker (KKT) Optimality',
  summary:
    'Turn hard constraints into soft dual prices via the Lagrangian, prove weak and strong duality under Slater’s condition, and certify constrained optima with the four Karush–Kuhn–Tucker (KKT) conditions.',
  status: 'ready',
  sections: [
    {
      id: 'lagrangian-duality-and-slater',
      number: '4.1.1',
      title: 'Lagrangian Relaxation, Weak vs. Strong Duality & Slater’s Condition',
      depth: 'concept',
      summary:
        'Start from a plain-English budget wall vs. toll fee analogy, trace a 1D quadratic by hand, see why the dual function is always concave, and learn when Slater’s condition closes the duality gap.',
      prerequisites: ['optim-01-convexity', 'optim-02-lp-ilp'],
      terms: [
        'Lagrangian Function',
        'Lagrange Dual Function',
        'Weak Duality',
        'Strong Duality',
        'Slater’s Condition',
        'Duality Gap',
      ],
      slides: [
        {
          id: 'budget-wall-and-duality-primer',
          title: 'Hard Walls vs. Fair Tolls: Plain-English Duality Primer',
          subtitle: 'Every constrained optimization problem can be viewed either as hitting a brick wall or paying a shadow price',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'Instead of forbidding rule violations with an infinite brick wall, duality lets you cross the line for a toll λ ≥ 0—turning a hard-to-solve rule into a smooth price-tuning game.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BudgetShadowPriceSvg />
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Plain-English Core Vocabulary (Primal, Lagrangian, Dual)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>Primal problem:</strong> the original task you actually care about (e.g., minimize cost{' '}
                        <MathFormula tex="f_0(x)" /> while obeying every budget or safety rule). Its best score is{' '}
                        <MathFormula tex="p^*" />.
                      </li>
                      <li>
                        <strong>Lagrangian</strong> <MathFormula tex="\mathcal{L}(x, \lambda, \nu)" />: a blended
                        score that adds a <em>soft toll</em> for each rule violation instead of throwing out rule-breakers.
                      </li>
                      <li>
                        <strong>Dual multiplier (shadow price)</strong> <MathFormula tex="\lambda_i \ge 0" />: the
                        price per unit of breaking inequality <MathFormula tex="f_i(x) \le 0" />. (Equalities{' '}
                        <MathFormula tex="h_j(x) = 0" /> get free-sign prices <MathFormula tex="\nu_j \in \mathbb{R}" />.)
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Dual Problem, Gap &amp; Slater’s Condition
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>Dual problem:</strong> pick the highest-scoring fair tolls so that the best relaxed
                        score <MathFormula tex="g(\lambda, \nu)" /> rises as high as possible, giving optimum{' '}
                        <MathFormula tex="d^*" />.
                      </li>
                      <li>
                        <strong>Duality gap</strong> <MathFormula tex="p^* - d^*" />: always <MathFormula tex="\ge 0" />{' '}
                        (Weak Duality). When it hits <MathFormula tex="0" />, we have <strong>Strong Duality</strong>.
                      </li>
                      <li>
                        <strong>Slater’s condition:</strong> on a bowl-shaped (convex) problem, having at least one
                        point with comfortable breathing room (<MathFormula tex="f_i(\tilde{x}) &lt; 0" />) guarantees{' '}
                        <MathFormula tex="d^* = p^*" />!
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
                Suppose you want to park as close as possible to a landmark at <MathFormula tex="x = 3" />, so your
                annoyance is the squared distance <MathFormula tex="(x - 3)^2" />. Unfortunately, a hard concrete wall
                at <MathFormula tex="x = 1" /> forces <MathFormula tex="x \le 1" />. That original constrained problem
                is the <strong>primal</strong>: your best legal spot is right against the wall at{' '}
                <MathFormula tex="x^* = 1" />, paying cost <MathFormula tex="p^* = (1 - 3)^2 = 4" />.
              </p>
              <p>
                <strong>How to read the two panels above:</strong> Panel A shows the hard-wall view—any{' '}
                <MathFormula tex="x &gt; 1" /> is banned outright. Panel B shows the <strong>Lagrangian</strong>{' '}
                trick: remove the wall and instead charge a toll of <MathFormula tex="\lambda" /> dollars per unit past{' '}
                <MathFormula tex="x = 1" /> (and give a rebate of <MathFormula tex="\lambda" /> dollars per unit inside{' '}
                <MathFormula tex="x = 1" />).
              </p>
              <p>
                Look at the three toll cards on the right. If the toll is too cheap (<MathFormula tex="\lambda = 0" />),
                you ignore the rule and park at <MathFormula tex="x = 3" />, giving a weak lower bound of{' '}
                <MathFormula tex="0" />. If the toll is too steep (<MathFormula tex="\lambda = 6" />), the rebate tempts
                you all the way back to <MathFormula tex="x = 0" />, and the bound drops back down to{' '}
                <MathFormula tex="3" />. Right at the sweet spot <MathFormula tex="\lambda^* = 4" />, you freely choose{' '}
                <MathFormula tex="x = 1" /> on your own—and the soft lower bound hits <MathFormula tex="4 = p^*" />!
              </p>
            </>
          ),
          terms: ['Lagrangian Function', 'Lagrange Dual Function', 'Strong Duality', 'Slater’s Condition'],
        },
        {
          id: 'lagrangian-relaxation-primal-to-dual',
          title: 'From Hard Constraints to Soft Dual Prices: The Lagrangian',
          subtitle: 'Replacing infinite hard-wall barriers with linear constraint penalties λᵢ ≥ 0 and νⱼ ∈ ℝ',
          tag: 'Concept · Duality Architecture',
          fragments: 2,
          takeaway:
            'The Lagrangian L(x, λ, ν) prices constraint violations linearly—turning any constrained minimization into an unconstrained lower bound when λ ≥ 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LagrangianRelaxationSvg />
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Standard Constrained Primal
                    </div>
                    <MathFormula
                      tex="\min_{x \in \mathcal{D}} f_0(x) \quad \text{s.t. } f_i(x) \le 0 \; (i=1..m), \; h_j(x) = 0 \; (j=1..p)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Optimal value <MathFormula tex="p^*" /> minimizes <MathFormula tex="f_0(x)" /> over points
                      satisfying all inequalities <MathFormula tex="f_i(x) \le 0" /> and equalities{' '}
                      <MathFormula tex="h_j(x) = 0" />. (This covers Linear Programs—linear objectives with flat
                      inequalities—and Semidefinite Programs, which constrain matrices to have non-negative eigenvalues.)
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Lagrangian Relaxation L(x, λ, ν)
                    </div>
                    <MathFormula
                      tex="\mathcal{L}(x, \lambda, \nu) = f_0(x) + \sum_{i=1}^{m} \lambda_i f_i(x) + \sum_{j=1}^{p} \nu_j h_j(x), \qquad \lambda \succeq 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Non-negative dual multipliers <MathFormula tex="\lambda_i \ge 0" /> act as shadow prices: any
                      feasible <MathFormula tex="x" /> has <MathFormula tex="\lambda_i f_i(x) \le 0" /> and{' '}
                      <MathFormula tex="\nu_j h_j(x) = 0" />, so <MathFormula tex="\mathcal{L}(x, \lambda, \nu) \le f_0(x)" />{' '}
                      always holds on the feasible set!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the two panels above:</strong> Panel A shows a hard constraint wall at{' '}
                <MathFormula tex="x = 0" />: the objective <MathFormula tex="f_0(x)" /> rises left to right, so the
                lowest legal value is pinned right on the wall at <MathFormula tex="p^* = f_0(x^*)" />. Panel B replaces
                that infinite wall with the green Lagrangian curve <MathFormula tex="\mathcal{L}(x, \lambda)" />. On
                the legal right side (<MathFormula tex="f_1(x) \le 0" />), adding <MathFormula tex="\lambda f_1(x) \le 0" />{' '}
                pulls the green curve <em>below</em> the dashed original curve <MathFormula tex="f_0(x)" />. On the
                illegal left side (<MathFormula tex="f_1(x) &gt; 0" />), the penalty shoots it upward. Because the green
                curve dips below <MathFormula tex="p^*" />, its unconstrained minimum <MathFormula tex="g(\lambda)" />{' '}
                always underestimates <MathFormula tex="p^*" />.
              </p>
              <p>
                Notice the sign asymmetry between inequality multipliers <MathFormula tex="\lambda_i \ge 0" /> and
                equality multipliers <MathFormula tex="\nu_j \in \mathbb{R}" />. An inequality{' '}
                <MathFormula tex="f_i(x) \le 0" /> only penalizes positive violations <MathFormula tex="f_i(x) &gt; 0" />{' '}
                when <MathFormula tex="\lambda_i \ge 0" />; if <MathFormula tex="\lambda_i &lt; 0" />, breaking the rule
                would actually get <em>rewarded</em>! By contrast, an equality <MathFormula tex="h_j(x) = 0" /> forbids
                deviations in either sign, so <MathFormula tex="\nu_j" /> can be positive, negative, or zero.
              </p>
              <Callout kind="invariant" title="Saddle-Point Game Interpretation">
                Recovering the primal problem is exact via an adversarial game:{' '}
                <MathFormula tex="p^* = \inf_{x \in \mathcal{D}} \sup_{\lambda \succeq 0,\, \nu} \mathcal{L}(x, \lambda, \nu)" />
                . If <MathFormula tex="x" /> breaks any rule, the adversary cranks <MathFormula tex="\lambda_i \to +\infty" />{' '}
                (or <MathFormula tex="\nu_j \to \pm\infty" />), driving the inner supremum to <MathFormula tex="+\infty" />.
              </Callout>
            </>
          ),
          terms: ['Lagrangian Function', 'Linear Program (LP)', 'Semidefinite Program (SDP)'],
          references: [
            {
              label: 'Convex Optimization (Chapter 5: Duality)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'duality-hand-trace-1d-quadratic',
          title: 'Hand-Traceable Worked Example: min (x − 3)² Subject to x ≤ 1',
          subtitle: 'Compute primal p* = 4, derive g(λ) = 4 − (λ − 4)²/4, verify d* = 4, and read off the shadow price λ* = 4',
          tag: 'Worked Trace · Exact Numbers',
          fragments: 2,
          takeaway:
            'Maximizing the concave dual g(λ) finds λ* = 4 and d* = 4 = p*. That number λ* = 4 is literally the shadow price: relaxing the wall by ε = 0.01 cuts the best cost by ≈ 4 × 0.01 = 0.04.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DualParabolaWorkedSvg />
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Form L(x, λ) &amp; Minimize Over x
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <div>
                        Rewrite <MathFormula tex="x \le 1" /> as <MathFormula tex="f_1(x) = x - 1 \le 0" />:
                      </div>
                      <MathFormula tex="\mathcal{L}(x, \lambda) = (x - 3)^2 + \lambda(x - 1)" display />
                      <div>
                        Set slope to zero: <MathFormula tex="2(x - 3) + \lambda = 0 \implies x(\lambda) = 3 - \frac{\lambda}{2}" />.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Plug x(λ) Back In to Get g(λ)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <div>
                        <MathFormula tex="x(\lambda) - 3 = -\lambda/2" /> and <MathFormula tex="x(\lambda) - 1 = 2 - \lambda/2" />:
                      </div>
                      <MathFormula tex="g(\lambda) = \frac{\lambda^2}{4} + 2\lambda - \frac{\lambda^2}{2} = 2\lambda - \frac{\lambda^2}{4} = 4 - \frac{(\lambda - 4)^2}{4}" display />
                      <div>
                        Peak over <MathFormula tex="\lambda \ge 0" />: <MathFormula tex="\lambda^* = 4 \implies d^* = g(4) = 4 = p^*" />!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the algebra slowly with pencil and paper—this tiny 1D parabola exposes every single idea
                in duality! First, rewrite the constraint into standard <MathFormula tex="f_1(x) \le 0" /> form:{' '}
                <MathFormula tex="x \le 1" /> becomes <MathFormula tex="x - 1 \le 0" />. Next, form the Lagrangian by
                adding <MathFormula tex="\lambda(x - 1)" />. For any fixed toll <MathFormula tex="\lambda \ge 0" />,{' '}
                <MathFormula tex="\mathcal{L}(x, \lambda)" /> is just an unconstrained upward parabola in{' '}
                <MathFormula tex="x" />, so setting its derivative <MathFormula tex="2(x - 3) + \lambda = 0" /> gives
                the exact minimizer <MathFormula tex="x(\lambda) = 3 - \lambda/2" />.
              </p>
              <p>
                Check four concrete tolls on Panel A: at <MathFormula tex="\lambda = 0" />,{' '}
                <MathFormula tex="x = 3" /> and <MathFormula tex="g(0) = 0" />. At <MathFormula tex="\lambda = 2" />,{' '}
                <MathFormula tex="x = 2" /> and <MathFormula tex="g(2) = (2 - 3)^2 + 2(2 - 1) = 1 + 2 = 3" />. At{' '}
                <MathFormula tex="\lambda = 4" />, <MathFormula tex="x = 1" /> and{' '}
                <MathFormula tex="g(4) = 4 + 0 = 4" />—matching the primal optimum <MathFormula tex="p^* = 4" /> with
                zero duality gap! Push past to <MathFormula tex="\lambda = 6" /> and{' '}
                <MathFormula tex="x = 0" />, giving <MathFormula tex="g(6) = 9 - 6 = 3" />.
              </p>
              <p>
                Panel B reveals the famous economic meaning of <MathFormula tex="\lambda^* = 4" />: it is the{' '}
                <strong>shadow price</strong> (marginal value) of relaxing the constraint. If someone lets you nudge
                the wall from <MathFormula tex="x \le 1" /> to <MathFormula tex="x \le 1.01" />, your best cost drops
                from <MathFormula tex="4.000" /> to <MathFormula tex="(1.01 - 3)^2 = 3.9601" />—a savings of{' '}
                <MathFormula tex="0.0399 \approx 4 \times 0.01" />. That is why economists and power-grid operators
                literally read optimal prices directly off dual multipliers!
              </p>
            </>
          ),
          terms: ['Lagrangian Function', 'Lagrange Dual Function', 'Strong Duality'],
        },
        {
          id: 'dual-function-concavity-and-weak-duality',
          title: 'The Dual Function g(λ, ν) & Weak Duality (d* ≤ p*)',
          subtitle: 'Why g(λ, ν) is ALWAYS concave—even when the primal problem is violently non-convex',
          tag: 'Concept · Universal Lower Bound',
          fragments: 0,
          takeaway:
            'Because g(λ, ν) = infₓ L(x, λ, ν) is a pointwise infimum of affine functions in (λ, ν), the dual problem max_{λ ≽ 0} g(λ, ν) is ALWAYS a convex optimization problem.',
          visual: (
            <Derivation
              title="Proof of Dual Concavity & Weak Duality (p* ≥ d*)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define the Lagrange Dual Function',
                  tex: 'g(\\lambda, \\nu) = \\inf_{x \\in \\mathcal{D}} \\mathcal{L}(x, \\lambda, \\nu) = \\inf_{x \\in \\mathcal{D}} \\left( f_0(x) + \\sum_{i=1}^{m} \\lambda_i f_i(x) + \\sum_{j=1}^{p} \\nu_j h_j(x) \\right)',
                  note: 'Minimize the Lagrangian over x ∈ D with (λ, ν) held fixed. Even if f₀ and fᵢ are non-convex, for each fixed x the expression inside inf is purely linear (affine) in (λ, ν)!',
                },
                {
                  label: 'Conclude g(λ, ν) is ALWAYS Concave',
                  tex: 'g\\big(\\theta (\\lambda_1, \\nu_1) + (1-\\theta)(\\lambda_2, \\nu_2)\\big) \\ge \\theta g(\\lambda_1, \\nu_1) + (1-\\theta) g(\\lambda_2, \\nu_2) \\quad \\forall\\, \\theta \\in [0, 1]',
                  note: 'Picture stacking many straight lines and always tracing the lowest line underneath: the lower envelope of flat lines can never bend upward—it is ALWAYS dome-shaped (concave)!',
                },
                {
                  label: 'Prove Weak Duality for Every Feasible x̃ and λ ≽ 0',
                  tex: 'g(\\lambda, \\nu) = \\inf_{x \\in \\mathcal{D}} \\mathcal{L}(x, \\lambda, \\nu) \\le \\mathcal{L}(\\tilde{x}, \\lambda, \\nu) = f_0(\\tilde{x}) + \\underbrace{\\sum_i \\lambda_i f_i(\\tilde{x})}_{\\le 0} + \\underbrace{\\sum_j \\nu_j h_j(\\tilde{x})}_{= 0} \\le f_0(\\tilde{x})',
                  note: 'Taking inf over all feasible x̃ on the right and sup over λ ≽ 0, ν on the left yields Weak Duality: d* ≤ p* unconditionally!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Pause and appreciate the surprising magic in Step 2. An <em>affine</em> function is simply a flat line
                or flat plane of the form <MathFormula tex="a + b^T \lambda" />. Once you freeze{' '}
                <MathFormula tex="x" />, the terms <MathFormula tex="f_0(x)" />, <MathFormula tex="f_i(x)" />, and{' '}
                <MathFormula tex="h_j(x)" /> are just plain constant numbers—so <MathFormula tex="\mathcal{L}(x, \lambda, \nu)" />{' '}
                is a flat plane in <MathFormula tex="(\lambda, \nu)" />. Taking the pointwise lowest value across a
                collection of flat planes always produces a tent or dome that curves downward—never a valley! That
                means maximizing <MathFormula tex="g(\lambda, \nu)" /> is always a friendly single-peak problem (concave
                maximization, equivalent to minimizing the convex function <MathFormula tex="-g" />).
              </p>
              <p>
                Weak duality (<MathFormula tex="d^* \le p^*" />) is therefore one of the most useful tools in
                engineering: even for NP-hard combinatorial or non-convex problems—such as mixed-integer scheduling,
                MAX-CUT Semidefinite Program (SDP) relaxations, or neural network verification—solving the convex dual
                yields a <strong>certified lower bound</strong> on the true optimum <MathFormula tex="p^*" />!
              </p>
              <Callout kind="production" title="Anytime Optimality Certificates in Solvers">
                Production convex solvers monitor the primal–dual gap <MathFormula tex="f_0(x_k) - g(\lambda_k, \nu_k) \ge f_0(x_k) - p^*" />{' '}
                at every iteration. When that gap falls below <MathFormula tex="10^{-8}" />, the solver stops with a
                mathematically airtight proof that <MathFormula tex="x_k" /> is within <MathFormula tex="10^{-8}" /> of
                global optimality.
              </Callout>
            </>
          ),
          terms: ['Lagrange Dual Function', 'Weak Duality', 'Duality Gap'],
          references: [
            {
              label: 'Nonlinear Programming (2nd ed., Chapter 5: Lagrange Multipliers)',
              authors: 'Bertsekas, D. P.',
              venue: 'Athena Scientific',
              year: 1999,
            },
            {
              label: 'Convex Optimization (Section 5.1–5.2)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'strong-duality-and-slaters-condition',
          title: 'Strong Duality (d* = p*) & Slater’s Condition',
          subtitle: 'When minimax equals maximin: closing the duality gap via strict interior feasibility',
          tag: 'Concept · Constraint Qualification',
          fragments: 2,
          takeaway:
            'Convexity alone is not always enough for d* = p*; Slater’s condition (strict feasibility fᵢ(x̃) < 0 for non-affine inequalities) guarantees Strong Duality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StrongDualitySlaterSvg />
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Slater’s Condition (Sufficient for d* = p*)
                    </div>
                    <MathFormula
                      tex="\exists\, \tilde{x} \in \operatorname{relint}(\mathcal{D}) : \quad f_i(\tilde{x}) < 0 \;\; (\text{non-affine}), \quad A\tilde{x} = b, \quad C\tilde{x} \preceq d"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="\operatorname{relint}(\mathcal{D})" /> simply means a point in the{' '}
                      <em>interior</em> of the allowed domain (not pinned on an edge). If there exists a point{' '}
                      <MathFormula tex="\tilde{x}" /> strictly inside every curved inequality (<MathFormula tex="f_i(\tilde{x}) &lt; 0" />),
                      Strong Duality <MathFormula tex="d^* = p^*" /> holds! Flat linear inequalities{' '}
                      <MathFormula tex="C\tilde{x} \preceq d" /> only need <MathFormula tex="\le" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      2. Why Zero-Gap Can Fail Without Qualification
                    </div>
                    <MathFormula
                      tex="\min_{x \in \mathbb{R}} e^{-x} \;\;\text{s.t. } \frac{x^2}{y} \le 0, \;\; y > 0 \quad \implies \quad p^* = 1 \;\text{ vs. }\; d^* = 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Without a strict interior point, the optimal-value curve <MathFormula tex="p^*(u)" /> (best cost
                      as a function of rule slack <MathFormula tex="u" />) can hit a vertical cliff at{' '}
                      <MathFormula tex="u = 0" />—no finite slope <MathFormula tex="-\lambda^*" /> can sit underneath it,
                      leaving a strict gap <MathFormula tex="p^* - d^* &gt; 0" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the two panels above:</strong> The horizontal axis <MathFormula tex="u" /> measures
                how much slack you allow in the constraint (<MathFormula tex="f_i(x) \le u" />), and the blue curve{' '}
                <MathFormula tex="p^*(u)" /> tracks the resulting best primal cost. In Panel A (convex + Slater), the
                curve is bowl-shaped and <MathFormula tex="u = 0" /> sits comfortably inside the feasible region, so a
                straight dashed <em>supporting line</em> (a flat line touching the curve from below without crossing it)
                fits cleanly with finite slope <MathFormula tex="-\lambda^*" />. That line’s height at{' '}
                <MathFormula tex="u = 0" /> equals <MathFormula tex="d^* = p^*(0)" />.
              </p>
              <p>
                In Panel B (non-convex), the curve has an upward bump at <MathFormula tex="u = 0" />. Any straight line
                staying underneath the whole curve (its convex lower envelope—imagine stretching a rubber band tightly
                from below) bridges straight underneath the bump, leaving a visible red vertical gap{' '}
                <MathFormula tex="p^* - d^* &gt; 0" />.
              </p>
              <p>
                Recall the special gift of linear programs (where objectives and constraints are all flat lines): weak
                feasibility (<MathFormula tex="Ax = b, \, Cx \le d" />) alone implies Strong Duality whenever{' '}
                <MathFormula tex="p^*" /> is finite—no strict interior point is required!
              </p>
              <Callout kind="invariant" title="Slater Also Guarantees Dual Attainment">
                Beyond closing the gap (<MathFormula tex="d^* = p^*" />), Slater’s condition ensures there exists at
                least one finite optimal dual pair <MathFormula tex="(\lambda^*, \nu^*)" /> attaining{' '}
                <MathFormula tex="g(\lambda^*, \nu^*) = d^*" /> whenever <MathFormula tex="p^* &gt; -\infty" />.
              </Callout>
            </>
          ),
          terms: ['Strong Duality', 'Slater’s Condition', 'Duality Gap'],
          references: [
            {
              label: 'Lagrange Multipliers Revisited (Cowles Commission Discussion Paper Math. 403)',
              authors: 'Slater, M.',
              venue: 'University of Chicago / Cowles Foundation',
              year: 1950,
            },
            {
              label: 'Convex Optimization (Section 5.2.3 & 5.3.2)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'check-lagrangian-duality-slater',
          title: 'Diagnostic Check: Dual Concavity, Weak Duality & Slater’s Condition',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'The Lagrange dual problem max_{λ ≽ 0} g(λ, ν) is always concave, satisfies d* ≤ p* unconditionally, and closes to d* = p* for convex programs satisfying Slater’s condition.',
          visual: (
            <CheckQuestion
              scenario="A non-convex optimization problem minimizes f₀(x) = x⁴ − 4x² over x ∈ [−2, 2] subject to a non-convex constraint f₁(x) ≤ 0. Its Lagrange dual function is g(λ) = inf_{x ∈ [−2, 2]} [f₀(x) + λ f₁(x)]."
              prompt="Which statement about g(λ), d* = sup_{λ ≥ 0} g(λ), and the primal optimum p* is ALWAYS true?"
              options={[
                {
                  id: 'a',
                  label: 'g(λ) is non-convex because f₀(x) is non-convex, and d* = p* if a feasible point exists',
                  detail: 'Confuses primal non-convexity with dual concavity and ignores duality gaps.',
                },
                {
                  id: 'b',
                  label: 'g(λ) is ALWAYS concave in λ ≥ 0, and Weak Duality d* ≤ p* holds (possibly with d* < p*)',
                  detail: 'Pointwise infimum of affine functions in λ is concave, and non-convexity can leave a positive gap.',
                },
                {
                  id: 'c',
                  label: 'Strong Duality d* = p* fails unless every constraint f₁(x) is strictly linear',
                  detail: 'Slater’s condition allows non-linear convex constraints as long as a strict interior point exists.',
                },
                {
                  id: 'd',
                  label: 'Weak Duality guarantees d* ≥ p* so maximizing g(λ) yields an upper bound on p*',
                  detail: 'Reverses the Weak Duality inequality (the dual lower-bounds a minimization primal).',
                },
              ]}
              correctId="b"
              explanation="For any fixed x, L(x, λ) = f₀(x) + λ f₁(x) is affine in λ. Taking inf_{x ∈ [−2, 2]} over affine functions ALWAYS yields a concave dual function g(λ), regardless of whether f₀ or f₁ is convex. Moreover, Weak Duality d* ≤ p* holds unconditionally, though non-convexity can leave a strict gap d* < p*."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why (b) is right:</strong> Even though <MathFormula tex="f_0(x) = x^4 - 4x^2" /> looks like a
                double-well W-shape in <MathFormula tex="x" />, the dual treats <MathFormula tex="\lambda" /> as the
                variable and freezes <MathFormula tex="x" /> inside each line{' '}
                <MathFormula tex="f_0(x) + \lambda f_1(x)" />. The lowest envelope of a bundle of straight lines is{' '}
                <em>always</em> concave, and Weak Duality guarantees every dual value sits at or below{' '}
                <MathFormula tex="p^*" />—leaving a possible gap <MathFormula tex="p^* - d^* &gt; 0" /> because the
                primal is non-convex.
              </p>
              <p>
                <strong>Why the distractors fail:</strong> Option <strong>(a)</strong> confuses the shape of the primal
                (in <MathFormula tex="x" />) with the shape of the dual (in <MathFormula tex="\lambda" />) and assumes
                feasibility closes the gap, which fails on non-convex bumps. Option <strong>(c)</strong> is too
                strict—Slater’s condition happily handles curved convex inequalities like{' '}
                <MathFormula tex="x^2 \le 1" /> as long as an interior point satisfies{' '}
                <MathFormula tex="f_i(\tilde{x}) &lt; 0" />. Option <strong>(d)</strong> flips the sign: for a{' '}
                <em>minimization</em> primal, the dual gives a <em>lower</em> bound (<MathFormula tex="d^* \le p^*" />),
                which is why we <em>maximize</em> <MathFormula tex="g(\lambda)" /> to squeeze that floor as close to{' '}
                <MathFormula tex="p^*" /> as possible.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'kkt-conditions-and-svm-dual',
      number: '4.1.2',
      title: 'Karush–Kuhn–Tucker (KKT) Conditions, Complementary Slackness & Support Vector Machines',
      depth: 'mechanism',
      summary:
        'Build physical force-balance intuition for the four KKT conditions, solve active-set problems by branching, trace a tiny 3-point Support Vector Machine (SVM) by hand, and spot LICQ failure modes.',
      prerequisites: ['lagrangian-duality-and-slater'],
      terms: [
        'Karush–Kuhn–Tucker (KKT) Conditions',
        'Complementary Slackness',
        'Stationarity',
        'Linear Independence Constraint Qualification (LICQ)',
        'Support Vector Machine (SVM)',
      ],
      slides: [
        {
          id: 'kkt-force-balance-intuition-primer',
          title: 'Ball Against a Fence: Plain-English KKT Vocabulary Primer',
          subtitle: 'Every KKT condition is just common-sense physics for a ball rolling downhill inside a fenced yard',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'At rest inside a fenced yard, a ball must stay inside the fences, fences can only push inward (never glue/pull), untouched fences exert zero push, and active pushes cancel gravity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BallInFenceSvg />
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. The Four KKT Rules in Plain English
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <li>
                        <strong>Primal feasibility:</strong> the ball stays inside every fence (
                        <MathFormula tex="f_i(x^*) \le 0, \, h_j(x^*) = 0" />).
                      </li>
                      <li>
                        <strong>Dual feasibility:</strong> fences only push inward (<MathFormula tex="\lambda_i^* \ge 0" />
                        )—no sticky glue pulling the ball toward the wall!
                      </li>
                      <li>
                        <strong>Complementary slackness:</strong> if there is an air gap to fence{' '}
                        <MathFormula tex="i" />, its push is zero (<MathFormula tex="\lambda_i^* f_i(x^*) = 0" />).
                      </li>
                      <li>
                        <strong>Stationarity:</strong> downhill pull and fence pushes cancel out to zero.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Three Extra Terms You Will See Right Ahead
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <li>
                        <strong>Active set:</strong> the exact list of fences the ball is physically touching right now (
                        <MathFormula tex="f_i(x^*) = 0" />).
                      </li>
                      <li>
                        <strong>LICQ (constraint qualification):</strong> touching fences point in genuinely distinct
                        directions (linearly independent normals) so KKT forces cannot cancel weirdly.
                      </li>
                      <li>
                        <strong>Support Vector Machine (SVM):</strong> a classifier that draws the widest possible
                        street between two label groups; only the edge points touching the curbs (<em>support vectors</em>)
                        push the boundary!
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
                Before writing a single Greek symbol, picture dropping a heavy marble onto a tilted floor surrounded by
                fences. Where does the marble come to rest? It obeys four totally obvious rules of physics—and those
                four rules are literally the <strong>Karush–Kuhn–Tucker (KKT)</strong> conditions!
              </p>
              <p>
                <strong>How to read the two panels above:</strong> In Panel A, gravity pulls the marble right (along
                the downhill arrow <MathFormula tex="-\nabla f_0" />). It stops dead against Fence 1 because Fence 1
                pushes straight back to the left with matching strength <MathFormula tex="\lambda_1 &gt; 0" />. That is{' '}
                <strong>Stationarity</strong>: zero net force. In Panel B, Fence 2 sits across an open air gap (
                <MathFormula tex="g_2 &lt; 0" />). A fence you are not even touching cannot exert any force on you, so
                its multiplier <em>must</em> be <MathFormula tex="\lambda_2^* = 0" />. That is{' '}
                <strong>Complementary Slackness</strong>.
              </p>
              <p>
                Notice how cleanly this also previews Support Vector Machines (SVMs): imagine each training point is a
                fence holding back a stretched elastic margin boundary. Data points sitting far behind the curb never
                touch the boundary, so just like Fence 2, they get multiplier <MathFormula tex="\alpha_i^* = 0" /> and
                can even be deleted without moving the line!
              </p>
            </>
          ),
          terms: [
            'Karush–Kuhn–Tucker (KKT) Conditions',
            'Complementary Slackness',
            'Stationarity',
            'Support Vector Machine (SVM)',
          ],
        },
        {
          id: 'four-kkt-optimality-pillars',
          title: 'The Four Karush–Kuhn–Tucker (KKT) Optimality Pillars',
          subtitle: 'Necessary and sufficient optimality certificates for differentiable convex programs under Strong Duality',
          tag: 'Mechanism · Optimality Certificate',
          fragments: 2,
          takeaway:
            'Under Strong Duality, (x*, λ*, ν*) is primal–dual optimal if and only if all four KKT conditions hold: Primal Feasibility, Dual Feasibility, Complementary Slackness, and Stationarity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <KktGeometrySvg />
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Feasibility &amp; Complementary Slackness
                    </div>
                    <MathFormula
                      tex="\begin{aligned} f_i(x^*) &\le 0, \quad h_j(x^*) = 0 && \text{(Primal Feasibility)} \\ \lambda_i^* &\ge 0 && \text{(Dual Feasibility)} \\ \lambda_i^* f_i(x^*) &= 0 \;\; \forall i && \text{(Complementary Slackness)} \end{aligned}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Complementary slackness ties primal and dual together: if constraint <MathFormula tex="i" /> is
                      strictly slack (<MathFormula tex="f_i(x^*) &lt; 0" />), its multiplier MUST be{' '}
                      <MathFormula tex="\lambda_i^* = 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Stationarity (Force Balance)
                    </div>
                    <MathFormula
                      tex="\nabla f_0(x^*) + \sum_{i=1}^{m} \lambda_i^* \nabla f_i(x^*) + \sum_{j=1}^{p} \nu_j^* \nabla h_j(x^*) = 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Geometrically, the downhill pull <MathFormula tex="-\nabla f_0(x^*)" /> lies inside the{' '}
                      <em>normal cone</em>—all non-negative blends of outward perpendicular arrows{' '}
                      <MathFormula tex="\nabla f_i(x^*)" /> of active fences—leaving zero legal downhill moves!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read Panel A:</strong> The teal wedge is the feasible set <MathFormula tex="\Omega" />{' '}
                (built by intersecting two halfspaces—flat regions defined by linear inequalities). At the corner{' '}
                <MathFormula tex="x^*" />, two fences meet. Their gradients <MathFormula tex="\nabla f_1" /> and{' '}
                <MathFormula tex="\nabla f_2" /> point straight outward (perpendicular to each fence). Every positive
                combination <MathFormula tex="\lambda_1 \nabla f_1 + \lambda_2 \nabla f_2" /> sweeps out the V-shaped
                fan between them—the <em>normal cone</em>. Because the blue downhill arrow{' '}
                <MathFormula tex="-\nabla f_0(x^*)" /> lands right inside that fan, no legal step inside the teal wedge
                can reduce <MathFormula tex="f_0" />!
              </p>
              <p>
                Why do the four <strong>Karush–Kuhn–Tucker (KKT)</strong> conditions drop straight out of Strong
                Duality? Write the sandwich chain at any optimal pair <MathFormula tex="(x^*, \lambda^*, \nu^*)" />:
              </p>
              <MathFormula
                tex="f_0(x^*) = g(\lambda^*, \nu^*) = \inf_x \mathcal{L}(x, \lambda^*, \nu^*) \le \mathcal{L}(x^*, \lambda^*, \nu^*) = f_0(x^*) + \sum_i \lambda_i^* f_i(x^*) \le f_0(x^*)."
                display
              />
              <p>
                Because both ends equal <MathFormula tex="f_0(x^*)" />, every single <MathFormula tex="\le" /> in the
                middle must be an exact <MathFormula tex="=" />! That forces <MathFormula tex="x^*" /> to minimize{' '}
                <MathFormula tex="\mathcal{L}(\cdot, \lambda^*, \nu^*)" /> (Stationarity) and forces every non-positive
                term <MathFormula tex="\lambda_i^* f_i(x^*) = 0" /> (Complementary Slackness).
              </p>
            </>
          ),
          terms: ['Karush–Kuhn–Tucker (KKT) Conditions', 'Complementary Slackness', 'Stationarity'],
          references: [
            {
              label: 'Minima of Functions of Several Variables with Inequalities as Side Constraints',
              authors: 'Karush, W.',
              venue: 'Master’s Thesis, Department of Mathematics, University of Chicago',
              year: 1939,
            },
            {
              label: 'Nonlinear Programming',
              authors: 'Kuhn, H. W. & Tucker, A. W.',
              venue: 'Proceedings of the Second Berkeley Symposium on Mathematical Statistics and Probability, pp. 481–492',
              year: 1951,
            },
          ],
        },
        {
          id: 'kkt-worked-derivation-active-set',
          title: 'Solving KKT Systems via Active-Set Branching',
          subtitle: 'Step-by-step analytical solution by testing which inequality multipliers are zero vs. active',
          tag: 'Mechanism · Worked Derivation',
          fragments: 1,
          takeaway:
            'Because complementary slackness splits each inequality into either fᵢ(x*) = 0 or λᵢ* = 0, KKT reduces constrained nonlinear optimization to checking active-set branches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Worked KKT Example: min ½[(x₁ − 3)² + (x₂ − 1)²]  s.t.  x₁ + x₂ ≤ 2,  x₂ ≤ 1.5"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Write Lagrangian & Stationarity Equations',
                    tex: '\\mathcal{L}(x, \\lambda) = \\tfrac{1}{2}(x_1 - 3)^2 + \\tfrac{1}{2}(x_2 - 1)^2 + \\lambda_1(x_1 + x_2 - 2) + \\lambda_2(x_2 - 1.5)',
                    note: 'Setting ∇ₓL = 0 gives x₁ = 3 − λ₁ and x₂ = 1 − λ₁ − λ₂, with λ₁, λ₂ ≥ 0.',
                  },
                  {
                    label: 'Apply Complementary Slackness Cases',
                    tex: '\\lambda_1(x_1 + x_2 - 2) = 0, \\qquad \\lambda_2(x_2 - 1.5) = 0',
                    note: 'If g₁ is active (x₁ + x₂ = 2) and g₂ is slack (λ₂ = 0), then (3 − λ₁) + (1 − λ₁) = 2 ⇒ λ₁* = 1 ≥ 0.',
                  },
                  {
                    label: 'Verify All Four KKT Conditions at x* = (2, 0)',
                    tex: 'x^* = (2, 0), \\quad \\lambda^* = (1, 0): \\quad g_1(x^*) = 0, \\;\\; g_2(x^*) = -1.5 < 0, \\;\\; \\nabla_x \\mathcal{L} = 0',
                    note: 'All 4 KKT pillars pass! Since the problem is convex and Slater holds at (0, 0), (2, 0) is the unique global minimum.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Active-Set Branch Elimination for (g₁, g₂)"
                  columns={['Active-Set Branch', 'Candidate (x*, λ*)', 'KKT Verdict']}
                  steps={[
                    {
                      label: 'Branch 1: Both Slack (λ₁=0, λ₂=0)',
                      summary: 'Unconstrained center (3, 1) violates g₁(x) = x₁ + x₂ − 2 ≤ 0.',
                      status: 'fault',
                      state: {
                        'x* = (x₁, x₂)': '(3.0, 1.0)',
                        'λ* = (λ₁, λ₂)': '(0.0, 0.0)',
                        'Primal g₁(x*)': '+2.0 > 0 (FAILS)',
                        'Dual λ ≥ 0': 'Satisfied',
                      },
                    },
                    {
                      label: 'Branch 2: Both Active (g₁=0, g₂=0)',
                      summary: 'Boundary intersection (0.5, 1.5) forces λ₂* = −3.0 < 0, violating dual feasibility.',
                      status: 'fault',
                      state: {
                        'x* = (x₁, x₂)': '(0.5, 1.5)',
                        'λ* = (λ₁, λ₂)': '(2.5, −3.0)',
                        'Primal g₁, g₂': '0.0, 0.0 (Tight)',
                        'Dual λ ≥ 0': 'λ₂ = −3.0 < 0 (FAILS)',
                      },
                    },
                    {
                      label: 'Branch 3: Only g₁ Active (g₁=0, λ₂=0)',
                      summary: 'Stationarity gives x* = (2.0, 0.0) and λ* = (1.0, 0.0), satisfying all 4 KKT pillars.',
                      status: 'ok',
                      state: {
                        'x* = (x₁, x₂)': '(2.0, 0.0)',
                        'λ* = (λ₁, λ₂)': '(1.0, 0.0)',
                        'Primal g₁, g₂': '0.0, −1.5 ≤ 0 (OK)',
                        'Dual λ ≥ 0': '1.0 ≥ 0, 0.0 ≥ 0 (OK)',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how systematic active-set branching turns KKT into a clean checklist! With two inequality
                constraints, each constraint is either <em>active</em> (touching the wall) or <em>slack</em> (floating
                free), giving four candidate branches—and we eliminate impossible ones right away.
              </p>
              <p>
                In <strong>Branch 1</strong>, ignoring both fences drops you straight at the dream target{' '}
                <MathFormula tex="(3, 1)" />, which fails Primal Feasibility because{' '}
                <MathFormula tex="3 + 1 = 4 &gt; 2" />. In <strong>Branch 2</strong>, forcing the marble into the corner{' '}
                <MathFormula tex="(0.5, 1.5)" /> yields <MathFormula tex="\lambda_2 = -3.0 &lt; 0" />. Remember the
                fence analogy: a negative multiplier means the ceiling <MathFormula tex="x_2 \le 1.5" /> would have to{' '}
                <em>glue</em> the marble upward to hold it there—impossible because inequality fences can only push
                inward!
              </p>
              <p>
                Dropping the ceiling fence lands us on <strong>Branch 3</strong>: <MathFormula tex="x^* = (2, 0)" />{' '}
                with <MathFormula tex="\lambda^* = (1, 0)" />. Double-check the fourth branch (only{' '}
                <MathFormula tex="g_2" /> active) mentally: it gives <MathFormula tex="(3, 1.5)" />, which still
                violates <MathFormula tex="x_1 + x_2 \le 2" />. Production active-set Quadratic Programming solvers
                literally hop between branches by adding violated fences and dropping fences whose multiplier turns
                negative!
              </p>
            </>
          ),
          terms: ['Complementary Slackness', 'Karush–Kuhn–Tucker (KKT) Conditions'],
        },
        {
          id: 'svm-3point-hand-trace',
          title: 'Tiny 3-Point SVM Hand Trace: Why Interior Points Get αᵢ = 0',
          subtitle: 'Solve a 1D Support Vector Machine by hand and verify exact primal–dual equality p* = d* = 2/9',
          tag: 'Worked Trace · SVM Sparsity',
          fragments: 2,
          takeaway:
            'Only the two edge points x₁ = −2 and x₂ = +1 touch the margin curbs (α₁* = α₂* = 2/9 > 0); moving or deleting x₃ = +3 (α₃* = 0) does not change the classifier at all!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SvmThreePointSvg />
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Primal Solution (Widest Street)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <div>
                        Constraints <MathFormula tex="y_i(wx_i + b) \ge 1" /> for <MathFormula tex="(-2,-1), (1,+1), (3,+1)" />:
                      </div>
                      <MathFormula tex="2w - b \ge 1, \quad w + b \ge 1, \quad 3w + b \ge 1" display />
                      <div>
                        Tight on pts 1 &amp; 2: adding gives <MathFormula tex="3w = 2 \implies w^* = \tfrac{2}{3}, \; b^* = \tfrac{1}{3}" />.
                        Primal cost <MathFormula tex="p^* = \tfrac{1}{2}(w^*)^2 = \tfrac{2}{9}" />!
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Check Margin Slack &amp; Dual Multipliers αᵢ*
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <div>
                        Pt 3 margin: <MathFormula tex="1 \cdot (\tfrac{2}{3}\cdot 3 + \tfrac{1}{3}) = \tfrac{7}{3} &gt; 1 \implies \alpha_3^* = 0" />!
                      </div>
                      <div>
                        Stationarity: <MathFormula tex="-\alpha_1 + \alpha_2 = 0" /> and{' '}
                        <MathFormula tex="2\alpha_1 + \alpha_2 = \tfrac{2}{3} \implies \alpha_1^* = \alpha_2^* = \tfrac{2}{9}" />.
                      </div>
                      <div>
                        Dual check: <MathFormula tex="d^* = (\alpha_1 + \alpha_2) - \tfrac{1}{2}(w^*)^2 = \tfrac{4}{9} - \tfrac{2}{9} = \tfrac{2}{9} = p^*" /> ✓
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Nothing clarifies Support Vector Machine (SVM) sparsity faster than three numbers on a line! We have
                one negative point at <MathFormula tex="x_1 = -2" /> and two positive points at{' '}
                <MathFormula tex="x_2 = +1" /> and <MathFormula tex="x_3 = +3" />. Intuitively, the widest balanced
                street cuts straight halfway between <MathFormula tex="-2" /> and <MathFormula tex="+1" />, landing at{' '}
                <MathFormula tex="x = -0.5" /> with half-width <MathFormula tex="1.5" />. Check our formula:{' '}
                <MathFormula tex="\tfrac{2}{3}(-0.5) + \tfrac{1}{3} = 0" />!
              </p>
              <p>
                Now watch <strong>Complementary Slackness</strong> do its magic. Plugging in{' '}
                <MathFormula tex="w^* = \tfrac{2}{3}, b^* = \tfrac{1}{3}" /> gives exact margin{' '}
                <MathFormula tex="1" /> for both edge points (<MathFormula tex="x_1" /> and <MathFormula tex="x_2" />),
                so they are active <em>support vectors</em> allowed to hold positive weight{' '}
                <MathFormula tex="\alpha_1^* = \alpha_2^* = \tfrac{2}{9}" />. Point <MathFormula tex="x_3 = 3" />,
                however, has margin <MathFormula tex="\tfrac{7}{3} \approx 2.33 &gt; 1" />—strictly behind the curb!
                Just like the untouched fence on the earlier slide, it <strong>must</strong> get{' '}
                <MathFormula tex="\alpha_3^* = 0" />. You could move <MathFormula tex="x_3" /> to{' '}
                <MathFormula tex="x_3 = 1{,}000" /> and the optimal street would not budge a millimeter.
              </p>
            </>
          ),
          terms: ['Support Vector Machine (SVM)', 'Complementary Slackness', 'Strong Duality'],
        },
        {
          id: 'kkt-svm-and-constraint-qualification',
          title: 'KKT in Machine Learning: Support Vector Machine (SVM) Sparsity & Qualification Pitfalls',
          subtitle: 'Why complementary slackness makes margin classifiers sparse—and when Linear Independence Constraint Qualification (LICQ) breaks KKT',
          tag: 'Mechanism · ML Application & Edge Cases',
          fragments: 2,
          takeaway:
            'In a Support Vector Machine (SVM), complementary slackness αᵢ[yᵢ(wᵀxᵢ + b) − 1] = 0 ensures non-margin points have αᵢ = 0; without constraint qualification like LICQ, KKT necessity can fail.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Support Vector Machine (SVM) Hard-Margin Primal &amp; KKT Conditions
                </div>
                <MathFormula
                  tex="\min_{w, b} \tfrac{1}{2}\|w\|_2^2 \quad \text{s.t. } 1 - y_i(w^T x_i + b) \le 0 \;\; (\alpha_i \ge 0)"
                  display
                />
              </div>
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Stationarity &amp; Dual Kernel Expansion
                    </div>
                    <MathFormula
                      tex="\nabla_w \mathcal{L} = 0 \implies w^* = \sum_{i=1}^{N} \alpha_i^* y_i x_i, \qquad \sum_{i=1}^{N} \alpha_i^* y_i = 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="w^*" /> is a weighted sum of training examples, scoring a new point{' '}
                      <MathFormula tex="x" /> only needs <em>dot products</em>{' '}
                      <MathFormula tex="x_i^T x" /> (multiply matching coordinates and add)—unlocking the kernel trick
                      for nonlinear boundaries!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Complementary Slackness ⇒ Support Vectors
                    </div>
                    <MathFormula
                      tex="\alpha_i^* \big(y_i(w^{*T} x_i + b^*) - 1\big) = 0 \implies \begin{cases} y_i(w^{*T} x_i + b^*) > 1 \implies \alpha_i^* = 0 \\ \alpha_i^* > 0 \implies y_i(w^{*T} x_i + b^*) = 1 \end{cases}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Only training points lying strictly on the margin (<MathFormula tex="\alpha_i^* &gt; 0" />) affect
                      the decision boundary; all well-classified interior points vanish from <MathFormula tex="w^*" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Everything from the 3-point trace now generalizes effortlessly to <MathFormula tex="N" /> points in{' '}
                <MathFormula tex="d" /> dimensions! Note the dual symmetry: predicting a new input{' '}
                <MathFormula tex="x" /> computes <MathFormula tex="w^{*T} x + b^* = \sum_i \alpha_i^* y_i (x_i^T x) + b^*" />.
                Because inputs only ever show up inside pairwise dot products <MathFormula tex="x_i^T x" />, you can
                swap <MathFormula tex="x_i^T x" /> for any similarity kernel <MathFormula tex="K(x_i, x)" /> without
                ever explicitly computing high-dimensional feature vectors!
              </p>
              <p>
                Also remember the logical direction of KKT carefully: KKT conditions are always{' '}
                <strong>sufficient</strong> for global optimality on any differentiable convex problem (even without
                Slater or LICQ!). However, they are only guaranteed to be <strong>necessary</strong> at an optimum{' '}
                <MathFormula tex="x^*" /> if a constraint qualification holds.
              </p>
              <Callout kind="pitfall" title="When Linear Independence Constraint Qualification (LICQ) Fails">
                Consider minimizing <MathFormula tex="f_0(x_1, x_2) = -x_1" /> subject to{' '}
                <MathFormula tex="x_2 \ge 0" /> and <MathFormula tex="x_2 - (1 - x_1)^3 \le 0" />. The optimum sits at
                the sharp cusp <MathFormula tex="x^* = (1, 0)" />, where both active gradients{' '}
                <MathFormula tex="\nabla g_1(1, 0) = (0, -1)" /> and <MathFormula tex="\nabla g_2(1, 0) = (0, 1)" /> are
                strictly vertical (parallel—failing <strong>Linear Independence Constraint Qualification (LICQ)</strong>!).
                Because <MathFormula tex="-\nabla f_0(1, 0) = (1, 0)" /> points horizontally, NO multipliers{' '}
                <MathFormula tex="\lambda_1, \lambda_2" /> can satisfy KKT stationarity at the true optimum!
              </Callout>
            </>
          ),
          terms: [
            'Support Vector Machine (SVM)',
            'Complementary Slackness',
            'Linear Independence Constraint Qualification (LICQ)',
          ],
          references: [
            {
              label: 'Support-Vector Networks',
              authors: 'Cortes, C. & Vapnik, V.',
              venue: 'Machine Learning, 20(3), pp. 273–297',
              year: 1995,
            },
            {
              label: 'Numerical Optimization (Chapter 12: Theory of Constrained Optimization)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'check-kkt-complementary-slackness',
          title: 'Diagnostic Check: Active Constraints, Dual Signs & Complementary Slackness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'In any KKT system, a non-zero multiplier λᵢ* > 0 forces fᵢ(x*) = 0, a strictly inactive constraint fᵢ(x*) < 0 forces λᵢ* = 0, and any negative λᵢ* < 0 disqualifies the candidate branch.',
          visual: (
            <CheckQuestion
              scenario="A candidate primal–dual point (x*, λ*) for a convex minimization problem min f₀(x) s.t. g₁(x) ≤ 0, g₂(x) ≤ 0 satisfies stationarity ∇f₀(x*) + λ₁*∇g₁(x*) + λ₂*∇g₂(x*) = 0, with g₁(x*) = 0, g₂(x*) = −0.8, λ₁* = 2.4, and λ₂* = 0.3."
              prompt="Which KKT condition does this candidate point violate?"
              options={[
                {
                  id: 'a',
                  label: 'Primal Feasibility, because g₁(x*) = 0 is on the boundary',
                  detail: 'Boundary points g₁(x*) = 0 are primal feasible for inequality g₁(x) ≤ 0.',
                },
                {
                  id: 'b',
                  label: 'Dual Feasibility, because λ₁* > 1 is not normalized to a probability',
                  detail: 'Dual multipliers λᵢ ≥ 0 are unbounded above unless constrained by a specific problem.',
                },
                {
                  id: 'c',
                  label: 'Stationarity, because ∇f₀(x*) must vanish individually at x*',
                  detail: 'At a constrained boundary optimum, −∇f₀(x*) balances active constraint normals instead of vanishing.',
                },
                {
                  id: 'd',
                  label: 'Complementary Slackness, because g₂(x*) = −0.8 < 0 requires λ₂* = 0',
                  detail: 'λ₂*·g₂(x*) = (0.3)(−0.8) = −0.24 ≠ 0 violates λᵢ*gᵢ(x*) = 0.',
                },
              ]}
              correctId="d"
              explanation="Complementary slackness requires λᵢ* gᵢ(x*) = 0 for every inequality constraint. Because g₂(x*) = −0.8 is strictly negative (inactive), its dual price MUST be λ₂* = 0; having λ₂* = 0.3 yields λ₂*g₂(x*) = −0.24 ≠ 0, meaning x* is not KKT-optimal with these multipliers."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why (d) is right:</strong> Picture the ball-and-fence diagram again. Constraint{' '}
                <MathFormula tex="g_2(x^*) = -0.8 &lt; 0" /> means there is an open air gap of <MathFormula tex="0.8" />{' '}
                between the ball and Fence 2. An untouched fence cannot push, so its multiplier{' '}
                <MathFormula tex="\lambda_2^*" /> <em>must</em> be <MathFormula tex="0" />. Plugging in{' '}
                <MathFormula tex="\lambda_2^* g_2(x^*) = (0.3)(-0.8) = -0.24 \neq 0" /> catches the violation immediately!
              </p>
              <p>
                <strong>Why the distractors fail:</strong> Option <strong>(a)</strong> misreads{' '}
                <MathFormula tex="g_1(x) \le 0" />—touching the boundary (<MathFormula tex="g_1 = 0" />) is completely
                legal, and is actually where active constraints live. Option <strong>(b)</strong> confuses dual
                multipliers with probabilities that sum to 1; shadow prices <MathFormula tex="\lambda_i \ge 0" /> can be
                any non-negative number (remember <MathFormula tex="\lambda^* = 4" /> in our 1D parabola!). Option{' '}
                <strong>(c)</strong> confuses constrained optimization with unconstrained optimization: at a fence,
                gravity <MathFormula tex="-\nabla f_0(x^*)" /> does <em>not</em> vanish—it gets balanced by the fence
                pushes <MathFormula tex="\sum \lambda_i^* \nabla g_i(x^*)" />. In interior-point solvers, the magnitude{' '}
                <MathFormula tex="|\lambda_i g_i(x)|" /> is literally the remaining duality gap residual of constraint{' '}
                <MathFormula tex="i" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
