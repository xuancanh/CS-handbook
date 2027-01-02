import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function LocalVsGlobalConvexitySvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of non-convex optimization landscape with trapped local minima versus convex bowl where every local minimum is global"
    >
      {/* Left: Non-Convex Landscape */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Non-Convex Objective — Trapped in Local Basins
      </text>
      <text x="30" y="48" fontSize="10" fill="var(--text-muted)">
        Initialization determines which valley gradient descent hits
      </text>

      <line x1="36" y1="158" x2="378" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      <path
        d="M 46 66 C 84 166, 118 166, 152 104 C 176 62, 202 74, 224 128 C 250 184, 286 178, 320 96 C 336 62, 354 58, 368 72"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.6"
      />
      <circle cx="102" cy="144" r="5" fill="var(--warn)" />
      <text x="102" y="176" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Local Min (trapped)
      </text>
      <circle cx="268" cy="168" r="5.5" fill="var(--ok)" />
      <text x="268" y="192" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Global Min
      </text>
      <circle cx="176" cy="79" r="4" fill="var(--text-muted)" />
      <text x="176" y="68" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Saddle / Barrier
      </text>

      {/* Right: Convex Landscape */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Convex Objective — Every Local Min Is Global
      </text>
      <text x="436" y="48" fontSize="10" fill="var(--text-muted)">
        Single basin; zero slope always certifies the lowest point
      </text>

      <line x1="442" y1="158" x2="784" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Epigraph fill */}
      <path
        d="M 464 62 Q 613 212 762 62 L 762 56 L 464 56 Z"
        fill="var(--ok-soft)"
        opacity="0.55"
      />
      <path
        d="M 464 62 Q 613 212 762 62"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.8"
      />
      {/* Chord */}
      <line x1="504" y1="95" x2="722" y2="95" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x="613" y="88" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Chord sits above graph (Epigraph is convex)
      </text>
      <circle cx="613" cy="137" r="5.5" fill="var(--ok)" />
      <text x="613" y="178" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x* (Unique Global Value)
      </text>
    </svg>
  );
}

function AffineConvexConeSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Geometric hierarchy of Affine Set, Convex Set, and Convex Cone combinations"
    >
      {/* Box 1: Affine Set */}
      <rect x="14" y="10" width="252" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="140" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Affine Set (∑ θᵢ = 1)
      </text>
      <line x1="42" y1="146" x2="238" y2="62" stroke="var(--accent)" strokeWidth="2.4" />
      <circle cx="96" cy="123" r="4.5" fill="var(--text)" />
      <text x="90" y="142" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">x₁</text>
      <circle cx="184" cy="85" r="4.5" fill="var(--text)" />
      <text x="184" y="74" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">x₂</text>
      <text x="140" y="172" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Full line through x₁, x₂ (θᵢ ∈ ℝ)
      </text>

      {/* Box 2: Convex Set */}
      <rect x="284" y="10" width="252" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Convex Set (∑ θᵢ = 1, θᵢ ≥ 0)
      </text>
      <polygon
        points="336,128 364,64 468,72 486,136 404,154"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="2"
      />
      <line x1="364" y1="92" x2="454" y2="122" stroke="var(--text)" strokeWidth="2" />
      <circle cx="364" cy="92" r="4.2" fill="var(--text)" />
      <circle cx="454" cy="122" r="4.2" fill="var(--text)" />
      <text x="352" y="84" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">x₁</text>
      <text x="458" y="116" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">x₂</text>
      <text x="410" y="174" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Line segment [x₁, x₂] stays inside C
      </text>

      {/* Box 3: Convex Cone */}
      <rect x="554" y="10" width="252" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="680" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Convex Cone (θᵢ ≥ 0, free sum)
      </text>
      <polygon
        points="596,150 762,56 774,144"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="1.8"
      />
      <circle cx="596" cy="150" r="4.5" fill="var(--purple)" />
      <text x="584" y="164" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--purple)">0</text>
      <circle cx="672" cy="108" r="4" fill="var(--text)" />
      <text x="668" y="98" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">x₁</text>
      <circle cx="688" cy="136" r="4" fill="var(--text)" />
      <text x="692" y="132" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">x₂</text>
      <text x="680" y="174" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Rays + sums θ₁x₁ + θ₂x₂ stay inside K
      </text>
    </svg>
  );
}

function SeparatingHyperplaneSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Separating hyperplane between two disjoint convex sets C and D, and supporting hyperplane tangent to a boundary point"
    >
      <defs>
        <marker id="sep-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Separating Hyperplane */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        A. Separating Hyperplane Theorem (C ∩ D = ∅)
      </text>
      <ellipse cx="116" cy="112" rx="56" ry="38" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="116" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        C (aᵀx ≤ b)
      </text>
      <ellipse cx="304" cy="116" rx="56" ry="42" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <text x="304" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        D (aᵀx ≥ b)
      </text>
      <line x1="226" y1="48" x2="196" y2="168" stroke="var(--warn)" strokeWidth="2.6" />
      <line x1="211" y1="108" x2="246" y2="117" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#sep-arr)" />
      <text x="224" y="99" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        normal a
      </text>
      <text x="196" y="183" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        aᵀx = b
      </text>

      {/* Right: Supporting Hyperplane */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        B. Supporting Hyperplane at Boundary x₀ ∈ ∂C
      </text>
      <path
        d="M 504 148 Q 560 54 662 96 Q 694 146 610 166 Q 536 176 504 148 Z"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="2"
      />
      <text x="586" y="126" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Convex C
      </text>
      <line x1="518" y1="54" x2="722" y2="108" stroke="var(--warn)" strokeWidth="2.4" />
      <circle cx="606" cy="77" r="5" fill="var(--warn)" />
      <line x1="606" y1="77" x2="618" y2="42" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#sep-arr)" />
      <text x="630" y="58" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        aᵀx ≤ aᵀx₀ ∀ x ∈ C
      </text>
      <text x="596" y="96" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x₀
      </text>
    </svg>
  );
}

function FirstSecondOrderSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="First-order global tangent underestimator versus second-order positive curvature parabola"
    >
      {/* Left: First-Order Tangent */}
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        First-Order: Tangent Underestimates Globally
      </text>
      <path d="M 54 50 Q 207 202 360 50" fill="none" stroke="var(--accent)" strokeWidth="2.6" />
      {/* Exact tangent at t=0.3: point (145.8, 113.8), slope 0.3974 */}
      <line x1="54" y1="77.4" x2="286" y2="169.6" stroke="var(--ok)" strokeWidth="2.2" />
      <circle cx="145.8" cy="113.8" r="4.5" fill="var(--ok)" />
      <text x="145.8" y="99" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (x, f(x))
      </text>
      <text x="207" y="182" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        f(y) ≥ f(x) + ∇f(x)ᵀ(y − x)
      </text>

      {/* Right: Second-Order Curvature */}
      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Second-Order: ∇²f(x) ≽ 0 vs. μ-Strong Convexity
      </text>
      {/* Flat convex */}
      <path d="M 456 80 Q 613 188 770 80" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="5 3" />
      {/* Strongly convex steeper bowl */}
      <path d="M 508 56 Q 613 212 718 56" fill="none" stroke="var(--purple)" strokeWidth="2.8" />
      <circle cx="613" cy="134" r="4.5" fill="var(--purple)" />
      <text x="524" y="168" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        ∇²f ≽ 0 (convex)
      </text>
      <text x="702" y="168" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        ∇²f ≽ μI (μ-strong)
      </text>
    </svg>
  );
}

export const convexSetsAndFunctionsTopic: Topic = {
  id: 'convex-sets-and-functions',
  number: '2.1',
  title: 'Convex Sets, Cones & Smooth Convexity',
  summary:
    'Build the geometric foundation of optimization: affine & convex sets, convex cones, separating hyperplanes, Jensen’s inequality, and first-/second-order Hessian conditions (∇²f ≽ 0).',
  status: 'ready',
  sections: [
    {
      id: 'affine-convex-cones-hyperplanes',
      number: '2.1.1',
      title: 'Affine Sets, Convex Sets, Cones & Separating Hyperplanes',
      depth: 'concept',
      summary:
        'Why convexity eliminates local-minimum traps, and how affine combinations, convex hulls, positive semidefinite cones, and separating hyperplanes structure feasible sets.',
      prerequisites: ['optim-04-gradients-linesearch'],
      terms: [
        'Convex Set',
        'Affine Set',
        'Convex Cone',
        'Positive Semidefinite (PSD) Cone',
        'Separating Hyperplane Theorem',
      ],
      slides: [
        {
          id: 'why-convexity-matters',
          title: 'The Great Divide: Why Convexity Eliminates Local-Minimum Traps',
          subtitle: 'In convex optimization, every local minimum is automatically a global minimum',
          tag: 'Concept · Core Invariant',
          fragments: 2,
          takeaway:
            'A convex optimization problem minimizes a convex objective over a convex set—guaranteeing that any local minimum x* is globally optimal.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LocalVsGlobalConvexitySvg />
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'var(--bg-subtle)',
                  padding: '0.65rem 0.85rem',
                }}
              >
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--text)' }}>
                  Plain-English On-Ramp (Bridging from Ch 1)
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  In Chapter 1, gradients (<MathFormula tex="\nabla f" />) and Hessians (<MathFormula tex="\nabla^2 f" />)
                  helped us roll downhill — but on a wavy landscape (Panel A), where you start decides which valley traps
                  you. A <strong>convex set</strong> <MathFormula tex="C" /> has no dents or holes (the straight segment
                  between any two points in <MathFormula tex="C" /> stays inside <MathFormula tex="C" />). A{' '}
                  <strong>convex function</strong> <MathFormula tex="f" /> is bowl-shaped: blending any two points with
                  weight <MathFormula tex="\theta \in [0, 1]" /> puts the straight chord <em>at or above</em> the curve.{' '}
                  <strong>Quick test:</strong> on <MathFormula tex="f(x)=x^2" /> at <MathFormula tex="x=-2, y=2" /> with{' '}
                  <MathFormula tex="\theta=0.5" />, midpoint height is <MathFormula tex="f(0)=0" /> while chord height is{' '}
                  <MathFormula tex="\frac{1}{2}(4+4)=4" /> (<MathFormula tex="0 \le 4" /> ✓, convex). On{' '}
                  <MathFormula tex="g(x)=x^4-3x^2+2" /> at <MathFormula tex="-1, 1" />,{' '}
                  <MathFormula tex="g(0)=2" /> sits <em>above</em> the chord height <MathFormula tex="0" /> ✗ (non-convex).
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Standard Convex Program
                    </div>
                    <MathFormula tex="\min_{x \in C} f(x) \quad \text{where } f \text{ is convex and } C \subseteq \mathbb{R}^n \text{ is a convex set}" display />
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="x_{\text{loc}}" /> minimizes <MathFormula tex="f" /> inside a tiny neighborhood
                      ball of radius <MathFormula tex="\epsilon" />, moving toward any better <MathFormula tex="y \in C" />{' '}
                      along the segment <MathFormula tex="(1-\theta)x_{\text{loc}} + \theta y \in C" /> strictly lowers{' '}
                      <MathFormula tex="f" />—contradiction!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Geometry Governs Tractability
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Rockafellar’s famous dictum holds: the true watershed in optimization is{' '}
                      <strong>convexity vs. non-convexity</strong>, not linearity vs. nonlinearity. Linear Programming
                      (LP), Ridge/Least Absolute Shrinkage and Selection Operator (LASSO) regression, and Support Vector
                      Machines (SVMs) all owe polynomial-time reliability to convexity.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels above slowly. In <strong>Panel A</strong>, a hiker dropped on the left slope
                rolls downhill into the amber valley (<em>local min</em>) and sees higher ground in both directions—there
                is no local clue that a deeper green valley waits over the ridge! In <strong>Panel B</strong>, the
                straight dashed chord connecting any two points on the bowl never dips beneath the curve.
              </p>
              <p>
                Why does that single chord rule banish local-minimum traps? Suppose <MathFormula tex="x \in C" /> looks
                best inside a small ball of radius <MathFormula tex="R > 0" />, yet some far-off point{' '}
                <MathFormula tex="y \in C" /> had a strictly lower value <MathFormula tex="f(y) < f(x)" />. Because{' '}
                <MathFormula tex="C" /> is convex, the blended point <MathFormula tex="z_\theta = (1-\theta)x + \theta y" />{' '}
                stays inside <MathFormula tex="C" /> for every <MathFormula tex="\theta \in (0, 1]" />. Pick{' '}
                <MathFormula tex="\theta" /> small enough that <MathFormula tex="z_\theta" /> lands inside your local
                ball (for example, if <MathFormula tex="\|y - x\| = 10" /> and <MathFormula tex="R = 0.1" />, pick{' '}
                <MathFormula tex="\theta = 0.005" />). By convexity of <MathFormula tex="f" />,{' '}
                <MathFormula tex="f(z_\theta) \le (1-\theta)f(x) + \theta f(y) < f(x)" />—meaning you just found a
                strictly better neighbor right next to <MathFormula tex="x" />, contradicting local optimality!
              </p>
              <Callout kind="invariant" title="Unique Value vs. Unique Minimizer">
                Convexity guarantees a <strong>unique optimal objective value</strong> <MathFormula tex="p^*" /> and a{' '}
                <em>convex</em> set of optimal solutions <MathFormula tex="X^*" />. The minimizer <MathFormula tex="x^*" />{' '}
                is guaranteed unique only when <MathFormula tex="f" /> is <em>strictly</em> or{' '}
                <em>strongly</em> convex (e.g., <MathFormula tex="f(x)=0" /> has infinitely many tied minimizers, while{' '}
                <MathFormula tex="f(x)=x^2" /> has exactly one at <MathFormula tex="x^*=0" />).
              </Callout>
            </>
          ),
          terms: ['Convex Set', 'Convex Optimization Problem'],
          references: [
            {
              label: 'Convex Optimization',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
            {
              label: 'Lagrange Multipliers and Optimality',
              authors: 'Rockafellar, R. T.',
              venue: 'SIAM Review, 35(2), pp. 183–238',
              year: 1993,
            },
          ],
        },
        {
          id: 'affine-convex-cones-hierarchy',
          title: 'Affine Sets, Convex Sets, Convex Hulls & Cones',
          subtitle: 'Restricting combination weights θᵢ partitions Euclidean space into subspaces, polytopes, and cones',
          tag: 'Concept · Set Geometry',
          fragments: 3,
          takeaway:
            'Affine sets drop non-negativity (θᵢ ∈ ℝ), convex sets require convex weights (θᵢ ≥ 0, ∑θᵢ = 1), and cones drop the unit-sum constraint (θᵢ ≥ 0) to house Linear Programming, Second-Order Cone, and Positive Semidefinite constraints.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AffineConvexConeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Affine Sets &amp; Subspaces</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Closed under <MathFormula tex="\theta x_1 + (1-\theta)x_2" /> for all{' '}
                      <MathFormula tex="\theta \in \mathbb{R}" />. Solution sets of linear systems{' '}
                      <MathFormula tex="\{x : Ax = b\}" /> are affine—shifted linear subspaces{' '}
                      <MathFormula tex="x_0 + \ker(A)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Convex Hulls &amp; Simplices</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The convex hull <MathFormula tex="\operatorname{conv}(S)" /> is the smallest convex set
                      containing <MathFormula tex="S" />. On <MathFormula tex="n" /> standard basis vectors, it yields the
                      probability simplex <MathFormula tex="\Delta^n = \{x \ge 0 : \mathbf{1}^T x = 1\}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Canonical Convex Cones
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A convex cone satisfies <MathFormula tex="\theta_1 x_1 + \theta_2 x_2 \in K" /> for{' '}
                      <MathFormula tex="\theta_1, \theta_2 \ge 0" />. Three canonical cones drive modern solvers: the
                      nonnegative orthant <MathFormula tex="\mathbb{R}_+^n" />, the Second-Order Cone (SOC){' '}
                      <MathFormula tex="\{(x,t) : \|x\|_2 \le t\}" />, and the Positive Semidefinite (PSD) cone{' '}
                      <MathFormula tex="\mathbb{S}_+^n = \{X = X^T : z^T X z \ge 0\}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three boxes from left to right as a sequence of rules on the blend weights{' '}
                <MathFormula tex="\theta_1, \theta_2" /> in <MathFormula tex="\theta_1 x_1 + \theta_2 x_2" />. Test each
                rule on the two basis points <MathFormula tex="x_1 = (1, 0)" /> and <MathFormula tex="x_2 = (0, 1)" />:
              </p>
              <ul>
                <li>
                  <strong>Linear subspace:</strong> any weights <MathFormula tex="\theta_i \in \mathbb{R}" /> (must
                  contain the origin <MathFormula tex="0" />).
                </li>
                <li>
                  <strong>Affine set (Box 1):</strong> weights sum to <MathFormula tex="1" /> (<MathFormula tex="\theta_1 + \theta_2 = 1" />),
                  signs free. Picking <MathFormula tex="\theta_1 = 2, \theta_2 = -1" /> gives <MathFormula tex="(2, -1)" />—still
                  on the infinite line through <MathFormula tex="x_1, x_2" />!
                </li>
                <li>
                  <strong>Convex set (Box 2):</strong> weights sum to <MathFormula tex="1" /> <em>and</em> are
                  nonnegative (<MathFormula tex="\theta_i \ge 0" />). Picking <MathFormula tex="\theta_1 = 0.4, \theta_2 = 0.6" />{' '}
                  gives <MathFormula tex="(0.4, 0.6)" />—strictly on the segment between <MathFormula tex="x_1" /> and{' '}
                  <MathFormula tex="x_2" />. Note that every affine set is automatically convex, and any intersection of
                  convex sets stays convex.
                </li>
                <li>
                  <strong>Convex cone (Box 3):</strong> weights are nonnegative (<MathFormula tex="\theta_i \ge 0" />)
                  with no unit-sum cap. Picking <MathFormula tex="\theta_1 = 2, \theta_2 = 3" /> gives{' '}
                  <MathFormula tex="(2, 3)" />—rays shoot outward from the origin and add together freely. (Quick linear
                  algebra reminder: a symmetric matrix <MathFormula tex="X" /> is <em>Positive Semidefinite (PSD)</em>{' '}
                  when <MathFormula tex="z^T X z \ge 0" /> for all vectors <MathFormula tex="z" />, equivalently when all
                  of its eigenvalues are nonnegative.)
                </li>
              </ul>
              <Callout kind="production" title="Convexity-Preserving Operations">
                Because intersections of arbitrarily many convex sets are convex, complex constraints like{' '}
                <code>Ax ≤ b, ||Wx||₂ ≤ t, X ≽ 0</code> stay convex automatically. Linear maps{' '}
                <MathFormula tex="f(x) = Ax + b" /> and perspective transforms also preserve convexity—the basis of
                Disciplined Convex Programming (DCP) parsers such as CVXPY.
              </Callout>
            </>
          ),
          terms: ['Affine Set', 'Convex Hull', 'Convex Cone', 'Second-Order Cone (SOC)', 'Positive Semidefinite (PSD) Cone'],
          references: [
            {
              label: 'Convex Optimization (Chapter 2: Convex Sets)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
            {
              label: 'Disciplined Convex Programming',
              authors: 'Grant, M., Boyd, S., & Ye, Y.',
              venue: 'Global Optimization, Springer',
              year: 2006,
            },
          ],
        },
        {
          id: 'hyperplanes-and-separation',
          title: 'Hyperplanes, Halfspaces & Separating Hyperplane Theorem',
          subtitle: 'Every closed convex set is an intersection of halfspaces—and disjoint convex sets can always be linearly separated',
          tag: 'Concept · Separation & Margins',
          fragments: 2,
          takeaway:
            'Disjoint convex sets always admit a separating hyperplane aᵀx = b, which underwrites Support Vector Machine (SVM) classifiers and Farkas/duality certificates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SeparatingHyperplaneSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Halfspaces &amp; Polyhedra</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A hyperplane <MathFormula tex="\{x : a^T x = b\}" /> (<MathFormula tex="a \ne 0" />) is affine;
                      each halfspace <MathFormula tex="\{x : a^T x \le b\}" /> is convex. Intersecting finitely many
                      halfspaces and hyperplanes yields a polyhedron <MathFormula tex="\{x : Ax \le b,\, Cx = d\}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Separating &amp; Supporting Hyperplanes → SVMs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If convex sets <MathFormula tex="C, D" /> are disjoint, there exists{' '}
                      <MathFormula tex="a \ne 0, b" /> with <MathFormula tex="a^T x \le b" /> on <MathFormula tex="C" />{' '}
                      and <MathFormula tex="a^T x \ge b" /> on <MathFormula tex="D" />. In a{' '}
                      <strong>Support Vector Machine (SVM)</strong>, maximizing the margin width{' '}
                      <MathFormula tex="2 / \|a\|_2" /> chooses the canonical separating hyperplane between convex hulls
                      of positive and negative training points.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>hyperplane</strong> <MathFormula tex="a^T x = b" /> is simply a flat wall: a line in 2D, a flat
                sheet in 3D. The nonzero vector <MathFormula tex="a" /> is the wall’s perpendicular <em>normal</em>{' '}
                pointing into the side where <MathFormula tex="a^T x &gt; b" />, and <MathFormula tex="b" /> shifts the
                wall along <MathFormula tex="a" />. For a quick 2D example, take <MathFormula tex="a = (1, 0)" /> and{' '}
                <MathFormula tex="b = 0" />: the vertical wall <MathFormula tex="x_1 = 0" /> separates{' '}
                <MathFormula tex="C = \{x : x_1 \le -1\}" /> from <MathFormula tex="D = \{x : x_1 \ge 1\}" />.
              </p>
              <p>
                <strong>Proof sketch of Panel A (Strict Separation):</strong> If <MathFormula tex="C" /> and{' '}
                <MathFormula tex="D" /> are closed, disjoint convex sets and at least one is bounded, the shortest bridge
                between them connects some <MathFormula tex="c^* \in C" /> and <MathFormula tex="d^* \in D" /> with{' '}
                <MathFormula tex="\|d^* - c^*\|_2 &gt; 0" />. Put the wall perpendicular to that bridge right through
                its midpoint: set <MathFormula tex="a = d^* - c^*" /> and{' '}
                <MathFormula tex="b = \frac{1}{2}(\|d^*\|_2^2 - \|c^*\|_2^2) = a^T \frac{c^* + d^*}{2}" />. Then{' '}
                <MathFormula tex="a^T c^* &lt; b &lt; a^T d^*" />, and by convexity no point in <MathFormula tex="C" />{' '}
                or <MathFormula tex="D" /> can cross onto the wrong side without making the bridge shorter!
              </p>
              <p>
                <strong>Panel B (Supporting Hyperplane Theorem):</strong> Even if you only have one convex set{' '}
                <MathFormula tex="C" /> and a boundary point <MathFormula tex="x_0 \in \partial C" />, there exists a
                flat wall touching <MathFormula tex="x_0" /> with all of <MathFormula tex="C" /> on one side:{' '}
                <MathFormula tex="a^T x \le a^T x_0" /> for all <MathFormula tex="x \in C" />. In Section 2.2, placing
                that wall against the region above a convex function’s graph gives us <em>subgradients</em>!
              </p>
            </>
          ),
          terms: ['Separating Hyperplane Theorem', 'Supporting Hyperplane', 'Halfspace'],
          references: [
            {
              label: 'Convex Analysis',
              authors: 'Rockafellar, R. T.',
              venue: 'Princeton University Press',
              year: 1970,
            },
            {
              label: 'Convex Optimization (Section 2.5: Separating & Supporting Hyperplanes)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'check-convex-sets-and-cones',
          title: 'Diagnostic Check: Convex Sets, Cones & Hyperplanes',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'Convex cones require closure under nonnegative scaling (θ ≥ 0) and addition, and the PSD cone is closed under positive combinations—not arbitrary differences.',
          visual: (
            <CheckQuestion
              scenario="Consider two symmetric positive semidefinite (PSD) matrices A, B ∈ 𝕊₊ⁿ (zᵀAz ≥ 0 and zᵀBz ≥ 0 for all z ∈ ℝⁿ) and scalars α, β ∈ ℝ."
              prompt="Which combination is GUARANTEED to remain inside the PSD cone 𝕊₊ⁿ for every valid choice of A and B?"
              options={[
                {
                  id: 'a',
                  label: 'Affine combination αA + (1 − α)B for any α ∈ ℝ',
                  detail: 'Subspaces and affine hulls remain positive semidefinite even when α < 0.',
                },
                {
                  id: 'b',
                  label: 'Conic combination αA + βB whenever α ≥ 0 and β ≥ 0',
                  detail: 'zᵀ(αA + βB)z = α(zᵀAz) + β(zᵀBz) ≥ 0 holds for all z ∈ ℝⁿ.',
                },
                {
                  id: 'c',
                  label: 'Matrix difference A − B whenever tr(A) ≥ tr(B)',
                  detail: 'Larger trace implies all eigenvalues of A − B stay nonnegative.',
                },
                {
                  id: 'd',
                  label: 'Matrix product AB for arbitrary symmetric PSD matrices',
                  detail: 'The product of two symmetric PSD matrices is always symmetric PSD.',
                },
              ]}
              correctId="b"
              explanation="For any vector z ∈ ℝⁿ and any α, β ≥ 0, zᵀ(αA + βB)z = α(zᵀAz) + β(zᵀBz) ≥ 0, proving 𝕊₊ⁿ is a convex cone! Option A fails when α < 0 (e.g., −I + 2·0 = −I ∉ 𝕊₊ⁿ), Option C fails because tr(diag(3,0)) > tr(diag(0,2)) yet diag(3, −2) is indefinite, and Option D fails because AB need not even be symmetric unless A and B commute."
            />
          ),
          notes: (
            <>
              <p>
                Quick linear algebra reminder: for a symmetric matrix <MathFormula tex="M" />, its{' '}
                <strong>eigenvalues</strong> measure stretching along orthogonal axes, and its <strong>trace</strong>{' '}
                <MathFormula tex="\operatorname{tr}(M)" /> equals the sum of its eigenvalues. A symmetric matrix is PSD
                (<MathFormula tex="M \in \mathbb{S}_+^n" />) iff every eigenvalue is <MathFormula tex="\ge 0" />.
              </p>
              <p>
                Work through the counterexamples by hand to lock in Option B:
              </p>
              <ul>
                <li>
                  <strong>Option A fails:</strong> take <MathFormula tex="A = I, B = 0, \alpha = -1" />. Then{' '}
                  <MathFormula tex="\alpha A + (1-\alpha)B = -I" />, whose eigenvalues are all <MathFormula tex="-1 &lt; 0" />.
                </li>
                <li>
                  <strong>Option C fails:</strong> take <MathFormula tex="A = \operatorname{diag}(3, 0)" /> and{' '}
                  <MathFormula tex="B = \operatorname{diag}(0, 2)" />. Although{' '}
                  <MathFormula tex="\operatorname{tr}(A) = 3 &gt; \operatorname{tr}(B) = 2" />, the difference{' '}
                  <MathFormula tex="A - B = \operatorname{diag}(3, -2)" /> has negative eigenvalue <MathFormula tex="-2" />.
                </li>
                <li>
                  <strong>Option D fails:</strong> for <MathFormula tex="A = \begin{bmatrix}1&1\\1&1\end{bmatrix}" /> and{' '}
                  <MathFormula tex="B = \begin{bmatrix}1&0\\0&0\end{bmatrix}" />, both are PSD, yet{' '}
                  <MathFormula tex="AB = \begin{bmatrix}1&0\\1&0\end{bmatrix}" /> is not even symmetric!
                </li>
              </ul>
              <p>
                Conic solvers (MOSEK, Clarabel, SCS) rely on <MathFormula tex="\mathbb{R}_+^n" />, Second-Order Cone{' '}
                <MathFormula tex="\mathcal{Q}^n" />, and PSD cone <MathFormula tex="\mathbb{S}_+^n" /> all being closed
                under nonnegative combinations—never subtraction.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'convex-functions-jensen-hessian',
      number: '2.1.2',
      title: 'Convex Functions, Jensen’s Inequality & Derivative Tests',
      depth: 'mechanism',
      summary:
        'Connect epigraph geometry to Jensen’s inequality, first-order global tangent lower bounds, and the second-order Hessian positive semidefinite test ∇²f ≽ 0.',
      prerequisites: ['Section 2.1.1 (Convex Sets & Hyperplanes)'],
      terms: [
        'Epigraph',
        'Jensen’s Inequality',
        'First-Order Convexity Condition',
        'Hessian PSD Test (∇²f ≽ 0)',
        'Strong Convexity',
      ],
      slides: [
        {
          id: 'epigraph-and-jensen',
          title: 'Convex Functions, Epigraphs & Jensen’s Inequality',
          subtitle: 'Connecting convex sets to convex functions—and why Kullback–Leibler (KL) divergence is always nonnegative',
          tag: 'Mechanism · Epigraph & Jensen',
          fragments: 2,
          takeaway:
            'A function f is convex iff its epigraph epi(f) is a convex set; finite and expectation Jensen’s inequality f(E[X]) ≤ E[f(X)] powers information theory and latent-variable log-likelihood bounds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'var(--bg-subtle)',
                  padding: '0.65rem 0.85rem',
                }}
              >
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--text)' }}>
                  Plain-English On-Ramp: Epigraph &amp; Jensen’s Inequality with Numbers
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Think of a bowl filled with water: the <strong>epigraph</strong>{' '}
                  <MathFormula tex="\operatorname{epi} f" /> (“above the graph”) is the entire region sitting on or above
                  the curve <MathFormula tex="f(x)" />. And <strong>Jensen’s inequality</strong> says: for a convex bowl,
                  the <em>height of the average</em> never exceeds the <em>average of the heights</em>.{' '}
                  <strong>Concrete coin-flip example:</strong> take convex <MathFormula tex="f(x) = x^2" /> and flip a
                  fair coin between <MathFormula tex="X = -2" /> and <MathFormula tex="X = +2" />. The average input is{' '}
                  <MathFormula tex="\mathbb{E}[X] = 0" />, so <MathFormula tex="f(\mathbb{E}[X]) = 0^2 = 0" />; the
                  average output is <MathFormula tex="\mathbb{E}[f(X)] = \frac{1}{2}((-2)^2 + 2^2) = 4" />. Indeed{' '}
                  <MathFormula tex="0 \le 4" />! For a concave curve like <MathFormula tex="\ln(Z)" /> (upside-down
                  bowl), the inequality flips: <MathFormula tex="\ln \mathbb{E}[Z] \ge \mathbb{E}[\ln Z]" />.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Chord Definition &amp; Epigraph Bridge
                    </div>
                    <MathFormula tex="f(\theta x + (1-\theta)y) \le \theta f(x) + (1-\theta)f(y),\quad \theta \in [0,1]" display />
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Requires the input domain <MathFormula tex="\operatorname{dom} f" /> to be a convex set.
                      Equivalently, <MathFormula tex="f" /> is convex iff{' '}
                      <MathFormula tex="\operatorname{epi} f = \{(x, t) \in \operatorname{dom} f \times \mathbb{R} : f(x) \le t\}" />{' '}
                      is a convex set—turning function proofs into set geometry!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Jensen’s Inequality &amp; Log-Likelihood Bounds
                    </div>
                    <MathFormula tex="f(\mathbb{E}[X]) \le \mathbb{E}[f(X)] \quad (\text{and } \ln \mathbb{E}[Z] \ge \mathbb{E}[\ln Z]\text{ for } Z &gt; 0)" display />
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="X \in \operatorname{dom} f" /> a.s. (finite expectations), applying Jensen to
                      convex <MathFormula tex="-\ln" /> proves <strong>Kullback–Leibler (KL) divergence</strong>{' '}
                      <MathFormula tex="D_{\mathrm{KL}}(p \,\|\, q) = \mathbb{E}_p[\ln(p/q)] \ge 0" /> (which measures
                      how much distribution <MathFormula tex="p" /> differs from <MathFormula tex="q" />) and gives the{' '}
                      <strong>Evidence Lower Bound (ELBO)</strong>—a tractable lower bound on marginal log-likelihood.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Jensen’s inequality grows naturally from the 2-point chord rule: replacing{' '}
                <MathFormula tex="(\theta, 1-\theta)" /> with any probability weights{' '}
                <MathFormula tex="p_1, \dots, p_k \ge 0" /> summing to <MathFormula tex="1" /> gives{' '}
                <MathFormula tex="f(\sum p_i x_i) \le \sum p_i f(x_i)" />, and taking a limit over draws yields the
                expectation form <MathFormula tex="f(\mathbb{E}[X]) \le \mathbb{E}[f(X)]" />.
              </p>
              <p>
                <strong>Quick numerical check for KL divergence:</strong> take two coin distributions{' '}
                <MathFormula tex="p = (0.5, 0.5)" /> and <MathFormula tex="q = (0.2, 0.8)" />. Because{' '}
                <MathFormula tex="-\ln" /> is convex, Jensen gives{' '}
                <MathFormula tex="D_{\mathrm{KL}}(p\|q) = \mathbb{E}_p[-\ln(q/p)] \ge -\ln(\mathbb{E}_p[q/p]) = -\ln(1) = 0" />.
                Check the actual number: <MathFormula tex="0.5\ln(0.5/0.2) + 0.5\ln(0.5/0.8) = 0.5(0.9163) + 0.5(-0.4700) = +0.2231 \ge 0" />!
              </p>
              <p>
                <strong>Two-line ELBO derivation:</strong> to bound an intractable marginal log-likelihood{' '}
                <MathFormula tex="\ln p_\theta(x)" /> over hidden (latent) variables <MathFormula tex="z" />, introduce
                an approximate distribution <MathFormula tex="q_\phi(z|x)" /> and apply Jensen to concave{' '}
                <MathFormula tex="\ln" /> with <MathFormula tex="Z = \frac{p_\theta(x, z)}{q_\phi(z|x)} &gt; 0" />:
              </p>
              <MathFormula
                tex="\ln p_\theta(x) = \ln \mathbb{E}_{z \sim q_\phi(z|x)}\!\left[\frac{p_\theta(x, z)}{q_\phi(z|x)}\right] \ge \mathbb{E}_{z \sim q_\phi(z|x)}\!\left[\ln \frac{p_\theta(x, z)}{q_\phi(z|x)}\right] = \text{ELBO}(\theta, \phi)."
                display
              />
              <Callout kind="pitfall" title="Domain Convexity Trap">
                Saying “<MathFormula tex="f''(x) \ge 0" />” is NOT enough if the domain isn’t convex! For example,{' '}
                <MathFormula tex="f(x) = x^2" /> restricted to <MathFormula tex="(-2, -1) \cup (1, 2)" /> has positive
                second derivative everywhere on its domain, yet is NOT a convex function because its domain is
                disconnected (the midpoint between <MathFormula tex="-1.5" /> and <MathFormula tex="+1.5" /> is{' '}
                <MathFormula tex="0" />, which isn’t even in the domain).
              </Callout>
            </>
          ),
          terms: ['Epigraph', 'Jensen’s Inequality', 'Kullback–Leibler (KL) Divergence', 'Evidence Lower Bound (ELBO)'],
          references: [
            {
              label: 'Sur les fonctions convexes et les inégalités entre les valeurs moyennes',
              authors: 'Jensen, J. L. W. V.',
              venue: 'Acta Mathematica, 30, pp. 175–193',
              year: 1906,
            },
            {
              label: 'Convex Optimization (Section 3.1.8: Jensen’s Inequality)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'first-and-second-order-conditions',
          title: 'First-Order & Second-Order Convexity Tests (∇²f ≽ 0)',
          subtitle: 'From global affine lower bounds to positive semidefinite Hessians and μ-strong convexity',
          tag: 'Mechanism · Differential Tests',
          fragments: 3,
          takeaway:
            'For differentiable f on a convex domain, convexity means every tangent hyperplane sits globally below f; for twice-differentiable f, it means the Hessian ∇²f(x) is Positive Semidefinite (PSD) everywhere.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FirstSecondOrderSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. First-Order Condition</div>
                    <MathFormula tex="f(y) \ge f(x) + \nabla f(x)^T (y - x)" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Local derivative information gives a <strong>global</strong> underestimator! If{' '}
                      <MathFormula tex="\nabla f(x^*) = 0" />, then <MathFormula tex="f(y) \ge f(x^*)" /> for all{' '}
                      <MathFormula tex="y" /> immediately.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Second-Order Test (∇²f ≽ 0)
                    </div>
                    <MathFormula tex="\nabla^2 f(x) \succeq 0 \iff v^T \nabla^2 f(x) v \ge 0\;\forall v" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      All eigenvalues of the symmetric Hessian are nonnegative everywhere on{' '}
                      <MathFormula tex="\operatorname{dom} f" />. Strict positivity{' '}
                      <MathFormula tex="\nabla^2 f(x) \succ 0" /> implies strict convexity (not vice versa:{' '}
                      <MathFormula tex="x^4" /> at <MathFormula tex="0" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      3. μ-Strong Convexity
                    </div>
                    <MathFormula tex="\nabla^2 f(x) \succeq \mu I \quad (\mu > 0)" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Adds a quadratic bowl lower bound <MathFormula tex="\frac{\mu}{2}\|y-x\|_2^2" />, guaranteeing a
                      unique minimizer <MathFormula tex="x^*" /> and linear (exponential) convergence for gradient
                      descent!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Connect both panels directly back to Chapter 1’s Taylor expansion. In the <strong>left panel</strong>,
                the green tangent line is simply the first-order Taylor model at <MathFormula tex="x" />: convexity
                turns a <em>local</em> slope estimate into a <em>global</em> floor sitting underneath the entire graph.
                Sanity check on <MathFormula tex="f(x) = x^2" /> at <MathFormula tex="x = 1" />: the tangent is{' '}
                <MathFormula tex="1 + 2(y - 1) = 2y - 1" />. Plug in <MathFormula tex="y = 3" />: the true value is{' '}
                <MathFormula tex="f(3) = 9" />, safely above the tangent value <MathFormula tex="2(3) - 1 = 5" />!
              </p>
              <p>
                In the <strong>right panel</strong>, remember what eigenvalues of the symmetric Hessian{' '}
                <MathFormula tex="\nabla^2 f(x)" /> mean geometrically: they measure curvature along orthogonal
                directions (positive = bending upward like a bowl, zero = flat like a trough, negative = bending downward
                like a dome). <MathFormula tex="\nabla^2 f \succeq 0" /> says <em>no direction bends downward</em>.
                <MathFormula tex="\mu" />-strong convexity (<MathFormula tex="\nabla^2 f \succeq \mu I" />) goes further:
                <em>every</em> direction curves upward at least as sharply as the parabola{' '}
                <MathFormula tex="\frac{\mu}{2}\|y - x\|_2^2" />! For example, <MathFormula tex="f(x) = x^2" /> has{' '}
                <MathFormula tex="f''(x) = 2" /> everywhere (2-strongly convex), whereas{' '}
                <MathFormula tex="g(x) = x^4" /> has <MathFormula tex="g''(0) = 0" /> (convex—in fact strictly convex—but
                too flat at the origin to be strongly convex).
              </p>
              <p>
                Finally, notice how the first-order condition gives the exact optimality test for <em>constrained</em>{' '}
                smooth convex optimization over a convex set <MathFormula tex="C" />:
              </p>
              <MathFormula
                tex="x^* \in C \text{ minimizes } f \text{ over } C \iff \nabla f(x^*)^T (y - x^*) \ge 0 \quad \forall y \in C."
                display
              />
              <p>
                Geometrically, the downhill arrow <MathFormula tex="-\nabla f(x^*)" /> points at an obtuse angle
                (<MathFormula tex="\ge 90^\circ" />) against every feasible move <MathFormula tex="y - x^*" />, so no
                legal step inside <MathFormula tex="C" /> can lower <MathFormula tex="f" />! When{' '}
                <MathFormula tex="C = \mathbb{R}^n" /> (no constraints), moving along{' '}
                <MathFormula tex="-\nabla f(x^*)" /> is always legal, which forces{' '}
                <MathFormula tex="\nabla f(x^*) = 0" />.
              </p>
            </>
          ),
          terms: ['First-Order Convexity Condition', 'Hessian PSD Test (∇²f ≽ 0)', 'Strong Convexity'],
          references: [
            {
              label: 'Convex Optimization (Chapter 3: Convex Functions)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
            {
              label: 'Lectures on Convex Optimization (2nd ed.)',
              authors: 'Nesterov, Y.',
              venue: 'Springer Optimization and Its Applications, Vol. 137',
              year: 2018,
            },
          ],
        },
        {
          id: 'log-sum-exp-hessian-derivation',
          title: 'Worked Proof: Proving Log-Sum-Exp Convexity via ∇²f ≽ 0',
          subtitle: 'Step-by-step Hessian verification of the smooth softmax / cross-entropy backbone',
          tag: 'Mechanism · Worked Derivation',
          takeaway:
            'Differentiating Log-Sum-Exp (LSE) yields the softmax vector p and Hessian diag(p) − ppᵀ, which is Positive Semidefinite (PSD) by Cauchy–Schwarz.',
          visual: (
            <Derivation
              title="Proving Convexity of Log-Sum-Exp (LSE): f(x) = log(∑ᵢ exp(xᵢ))"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Compute the gradient (Softmax probabilities)',
                  tex: '\\nabla f(x)_i = \\frac{e^{x_i}}{\\sum_{k=1}^n e^{x_k}} = p_i, \\quad \\text{with } p \\ge 0,\\; \\mathbf{1}^T p = 1',
                  note: 'Let z_i = e^{x_i} and S = ∑_k z_k. The gradient of Log-Sum-Exp is the softmax probability distribution p ∈ Δⁿ.',
                },
                {
                  label: 'Differentiate again to obtain the Hessian matrix',
                  tex: '\\nabla^2 f(x) = \\operatorname{diag}(p) - p p^T',
                  note: 'Diagonal entries are p_i(1 − p_i) and off-diagonal entries are −p_i p_j: the covariance matrix of a categorical draw from p.',
                },
                {
                  label: 'Evaluate the quadratic form vᵀ ∇²f(x) v for arbitrary v ∈ ℝⁿ',
                  tex: 'v^T \\nabla^2 f(x) v = \\sum_{i=1}^n p_i v_i^2 - \\left(\\sum_{i=1}^n p_i v_i\\right)^2',
                  note: 'Notice that this equals Var_{I ~ p}[v_I] = E_p[v_I²] − (E_p[v_I])², which must be nonnegative.',
                },
                {
                  label: 'Certify ∇²f(x) ≽ 0 via Cauchy–Schwarz',
                  tex: '\\left(\\sum_{i=1}^n \\sqrt{p_i} \\cdot (\\sqrt{p_i} v_i)\\right)^2 \\le \\left(\\sum_{i=1}^n p_i\\right)\\left(\\sum_{i=1}^n p_i v_i^2\\right) = \\sum_{i=1}^n p_i v_i^2 \\implies v^T \\nabla^2 f(x) v \\ge 0',
                  note: 'Since ∑ p_i = 1, Cauchy–Schwarz proves vᵀ∇²f(x)v ≥ 0 for every x, v ∈ ℝⁿ, establishing convexity globally!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why does <strong>Log-Sum-Exp (LSE)</strong> matter so much in Machine Learning (ML) and optimization?
                Because <MathFormula tex="\max_i x_i \le \operatorname{lse}(x) \le \max_i x_i + \log n" /> makes{' '}
                <MathFormula tex="\operatorname{lse}(x)" /> a smooth, infinitely differentiable convex surrogate for{' '}
                <MathFormula tex="\max_i x_i" />, and adding a linear term <MathFormula tex="-x_y" /> gives the exact
                multiclass <strong>cross-entropy loss</strong> <MathFormula tex="-x_y + \log \sum_k e^{x_k}" />!
              </p>
              <p>
                <strong>Numerical sanity check:</strong> plug in <MathFormula tex="x = (0, \ln 3) \approx (0, 1.099)" />.
                Then <MathFormula tex="e^{x_1} = 1, e^{x_2} = 3" />, sum <MathFormula tex="S = 4" />, and{' '}
                <MathFormula tex="\operatorname{lse}(x) = \ln 4 \approx 1.386" />—cleanly sandwiched between{' '}
                <MathFormula tex="\max = 1.099" /> and <MathFormula tex="\max + \ln 2 \approx 1.792" />. The softmax
                gradient is <MathFormula tex="p = (0.25, 0.75)" />, and the Hessian is{' '}
                <MathFormula tex="\operatorname{diag}(p) - pp^T = \begin{bmatrix} 0.1875 & -0.1875 \\ -0.1875 & 0.1875 \end{bmatrix}" />,
                whose eigenvalues are <MathFormula tex="0.375 \ge 0" /> and <MathFormula tex="0" />! (Quick reminder:
                Cauchy–Schwarz says <MathFormula tex="(a^T b)^2 \le \|a\|_2^2 \|b\|_2^2" /> for any vectors{' '}
                <MathFormula tex="a, b" />—here with <MathFormula tex="a_i = \sqrt{p_i}" /> and{' '}
                <MathFormula tex="b_i = \sqrt{p_i}v_i" />.)
              </p>
              <Callout kind="invariant" title="Adding L₂ Regularization Turns Convex into μ-Strongly Convex">
                Notice <MathFormula tex="\nabla^2 \operatorname{lse}(x) \mathbf{1} = p - p(\mathbf{1}^T p) = 0" />, so LSE
                has a flat zero-eigenvalue direction along <MathFormula tex="\mathbf{1}" /> (adding a constant to every
                logit leaves softmax unchanged). Adding weight decay <MathFormula tex="\frac{\mu}{2}\|x\|_2^2" /> lifts
                every eigenvalue by <MathFormula tex="\mu &gt; 0" />, making regularized logistic/softmax regression{' '}
                <MathFormula tex="\mu" />-strongly convex!
              </Callout>
            </>
          ),
          terms: ['Log-Sum-Exp (LSE)', 'Hessian PSD Test (∇²f ≽ 0)'],
          references: [
            {
              label: 'Lectures on Convex Optimization (2nd ed.)',
              authors: 'Nesterov, Y.',
              venue: 'Springer Optimization and Its Applications, Vol. 137',
              year: 2018,
            },
            {
              label: 'Convex Optimization (Section 3.1.5: Log-Sum-Exp)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'check-hessian-and-strong-convexity',
          title: 'Diagnostic Check: Hessian Test & Strong Convexity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'A twice-differentiable function is convex iff its Hessian eigenvalues are nonnegative everywhere on a convex domain, and μ-strongly convex iff λ_min(∇²f(x)) ≥ μ > 0.',
          visual: (
            <CheckQuestion
              scenario="Consider f(x₁, x₂) = x₁² + 4x₁x₂ + 4x₂² + 3x₁ − x₂ defined on all of ℝ²."
              prompt="Compute the Hessian ∇²f(x) and classify f's convexity over ℝ²."
              options={[
                {
                  id: 'a',
                  label: 'Non-convex because the cross-term 4x₁x₂ creates a saddle point',
                  detail: 'Any quadratic with a nonzero off-diagonal entry x₁x₂ is indefinite.',
                },
                {
                  id: 'b',
                  label: 'μ-Strongly Convex with μ = 1 because diag(∇²f) has entries ≥ 2',
                  detail: 'Positive diagonal entries of the Hessian guarantee λ_min(∇²f) > 0.',
                },
                {
                  id: 'c',
                  label: 'Strictly convex because f(x) = (x₁ + 2x₂)² + 3x₁ − x₂ grows quadratically',
                  detail: 'Every nonnegative quadratic polynomial has a unique global minimizer.',
                },
                {
                  id: 'd',
                  label: 'Convex (∇²f ≽ 0) but NOT strictly/strongly convex (λ_min = 0)',
                  detail: 'H = [[2, 4], [4, 8]] has eigenvalues 10 and 0, leaving a flat valley.',
                },
              ]}
              correctId="d"
              explanation="The Hessian is H = [[2, 4], [4, 8]] = 2·[1, 2]ᵀ[1, 2], a rank-1 symmetric matrix whose eigenvalues are λ₁ = tr(H) = 10 and λ₂ = 0 (since det(H) = 16 − 16 = 0). Because ∇²f(x) ≽ 0 everywhere on ℝ², f is convex; however, λ_min = 0 along the direction v = (−2, 1)ᵀ means f = (x₁ + 2x₂)² + 3x₁ − x₂ is NOT strictly or strongly convex (in fact, along x₁ = −2x₂ it decreases linearly without bound!)."
            />
          ),
          notes: (
            <>
              <p>
                Let’s compute this <MathFormula tex="2 \times 2" /> Hessian step by step from{' '}
                <MathFormula tex="f(x_1, x_2) = x_1^2 + 4x_1 x_2 + 4x_2^2 + 3x_1 - x_2" />:
              </p>
              <ul>
                <li>
                  <strong>First derivatives:</strong> <MathFormula tex="\frac{\partial f}{\partial x_1} = 2x_1 + 4x_2 + 3" />{' '}
                  and <MathFormula tex="\frac{\partial f}{\partial x_2} = 4x_1 + 8x_2 - 1" />.
                </li>
                <li>
                  <strong>Second derivatives (Hessian):</strong> <MathFormula tex="\frac{\partial^2 f}{\partial x_1^2} = 2" />,{' '}
                  <MathFormula tex="\frac{\partial^2 f}{\partial x_1 \partial x_2} = 4" />, and{' '}
                  <MathFormula tex="\frac{\partial^2 f}{\partial x_2^2} = 8" />, giving{' '}
                  <MathFormula tex="H = \begin{bmatrix} 2 & 4 \\ 4 & 8 \end{bmatrix}" />.
                </li>
                <li>
                  <strong>Eigenvalues:</strong> solve{' '}
                  <MathFormula tex="\det(H - \lambda I) = (2-\lambda)(8-\lambda) - 16 = \lambda^2 - 10\lambda = 0" />, so{' '}
                  <MathFormula tex="\lambda_1 = 10" /> and <MathFormula tex="\lambda_2 = 0" />.
                </li>
              </ul>
              <p>
                Checking only diagonal entries (<MathFormula tex="2, 8 &gt; 0" />) is a classic trap: positive diagonals
                are necessary for PSD, never sufficient! Because <MathFormula tex="\lambda_2 = 0" />, the Hessian has a
                flat zero-curvature direction <MathFormula tex="v = (-2, 1)^T" /> (check:{' '}
                <MathFormula tex="Hv = (0, 0)^T" />). Along the line <MathFormula tex="x = (-2t, t)" />, the quadratic
                part vanishes and <MathFormula tex="f(-2t, t) = 0 + 3(-2t) - t = -7t \to -\infty" /> as{' '}
                <MathFormula tex="t \to +\infty" />—confirming <MathFormula tex="f" /> is convex (no negative curvature),
                but neither strictly nor strongly convex!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
