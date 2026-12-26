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

function OptimizationAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Optimization problem anatomy mapping decision variables x inside feasible constraint set Omega onto objective level sets f(x)"
    >
      <defs>
        <marker id="opt-anat-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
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
      <text x="118" y="138" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Feasible Ω (x₁+x₂ ≤ 3)
      </text>

      {/* Unconstrained optimum (3, 1) outside */}
      <circle cx="260" cy="132" r="4.5" fill="var(--danger)" />
      <text x="270" y="135" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        (3, 1) Infeasible (sum=4)
      </text>

      {/* Constrained optimum (2, 1) on boundary */}
      <circle cx="200" cy="132" r="5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.3" />
      <text x="206" y="114" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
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

      <ellipse cx="640" cy="118" rx="110" ry="52" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <ellipse cx="640" cy="118" rx="70" ry="33" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <ellipse cx="640" cy="118" rx="34" ry="16" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 2" />

      <circle cx="640" cy="118" r="4.5" fill="var(--danger)" />
      <text x="649" y="122" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        f(3,1) = 0 (unconstrained)
      </text>

      <circle cx="570" cy="118" r="5" fill="var(--ok)" />
      <line x1="570" y1="118" x2="633" y2="118" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#opt-anat-ok)" />
      <text x="448" y="114" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        f(2,1) = 1.0
      </text>
      <text x="448" y="129" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (best inside Ω)
      </text>

      <text x="613" y="182" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Minimize f(x) subject to x ∈ Ω: balance cost slope against constraints
      </text>
    </svg>
  );
}

function SteepestAscentGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 208"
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

      <rect x="14" y="10" width="792" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Geometric Meaning of ∇f(x): Orthogonal to Level Sets, Steepest Ascent (+∇f) vs. Descent (−∇f)
      </text>

      {/* Level set arcs */}
      <path d="M 110 165 Q 250 75 430 142" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="438" y="146" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">f(x) = c − Δ</text>

      <path d="M 135 128 Q 260 44 420 104" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="428" y="108" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">f(x) = c (level set)</text>

      <path d="M 162 92 Q 272 18 408 66" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="416" y="70" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">f(x) = c + Δ</text>

      {/* Tangent line at x = (264, 77) */}
      <line x1="168" y1="86" x2="362" y2="68" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="116" y="70" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Tangent (∇fᵀv = 0)
      </text>

      {/* Point x */}
      <circle cx="264" cy="77" r="5" fill="var(--text)" />
      <text x="274" y="92" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x
      </text>

      {/* +grad f vector (perpendicular upward) */}
      <line x1="264" y1="77" x2="256" y2="24" stroke="var(--warn)" strokeWidth="2.4" markerEnd="url(#grad-arr-warn)" />
      <text x="268" y="34" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        +∇f(x) (Steepest Ascent, cos θ = +1)
      </text>

      {/* -grad f vector (perpendicular downward) */}
      <line x1="264" y1="77" x2="275" y2="152" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#grad-arr-ok)" />
      <text x="284" y="158" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        −∇f(x) (Steepest Descent, cos θ = −1)
      </text>

      {/* Arbitrary unit vector u */}
      <line x1="264" y1="77" x2="338" y2="128" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#grad-arr-accent)" />
      <text x="344" y="132" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        u (descent if ∇fᵀu &lt; 0)
      </text>

      {/* Summary box on right */}
      <rect x="546" y="48" width="242" height="132" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="560" y="70" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Cauchy–Schwarz Directional Law
      </text>
      <text x="560" y="92" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        D_u f(x) = ∇f(x)ᵀu = ‖∇f‖₂ cos θ
      </text>
      <text x="560" y="114" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        • θ = 0°   ⇒ max ascent +‖∇f‖₂
      </text>
      <text x="560" y="134" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        • θ = 90°  ⇒ level contour (0)
      </text>
      <text x="560" y="154" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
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
    'Build smoothly from 1D derivatives to optimization objectives, directional derivatives, steepest ascent proofs, second-order Taylor approximations, Hessian eigenvalue classification, and damped Newton stability.',
  status: 'ready',
  sections: [
    {
      id: 'objectives-gradients-directional-derivatives',
      number: '1.1.1',
      title: 'Objectives, Constraints, Gradients, Jacobians & Steepest Ascent',
      depth: 'concept',
      summary:
        'Formulate optimization problems with decision variables and constraints, compute gradients and Jacobians, and prove why +∇f(x) points in the steepest ascent direction.',
      prerequisites: [],
      terms: [
        'Objective Function',
        'Decision Variables',
        'Feasible Set (Ω)',
        'Gradient (∇f)',
        'Jacobian Matrix (J_F)',
        'Directional Derivative (D_u f)',
      ],
      slides: [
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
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
                In 1D calculus, maximizing or minimizing a smooth scalar curve means finding{' '}
                <MathFormula tex="f'(x) = 0" />. Real engineering problems—from microservice traffic splitting to neural
                network weights—live in <MathFormula tex="d \gg 1" /> dimensions and face hard resource budgets.
              </p>
              <Callout kind="invariant" title="Standard Minimization Convention">
                Maximizing utility <MathFormula tex="U(x)" /> is identical to minimizing{' '}
                <MathFormula tex="f(x) = -U(x)" />, and <MathFormula tex="a(x) \ge b" /> rewrites as{' '}
                <MathFormula tex="b - a(x) \le 0" />. Every optimizer standardizes on minimization.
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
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
                Notice the transpose discipline: <MathFormula tex="\nabla f(x)" /> is a column vector in{' '}
                <MathFormula tex="\mathbb{R}^d" />, whereas the total derivative / Jacobian of a scalar function is
                the <MathFormula tex="1 \times d" /> row matrix <MathFormula tex="J_f(x) = \nabla f(x)^T" />. Keeping
                shapes exact prevents bugs when implementing reverse-mode automatic differentiation (Vector-Jacobian
                Products, <MathFormula tex="v^T J_F" />).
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
                A subtle Principal-level nuance: <em>&ldquo;steepest descent&rdquo; depends on the norm!</em> Under the
                Euclidean <MathFormula tex="\ell_2" /> norm <MathFormula tex="\|u\|_2 \le 1" />, steepest descent is{' '}
                <MathFormula tex="-\nabla f(x)" />. Under the <MathFormula tex="\ell_1" /> norm{' '}
                <MathFormula tex="\|u\|_1 \le 1" />, steepest descent is coordinate descent along the single largest
                component <MathFormula tex="\arg\max_i |\partial_i f(x)|" />; under an inner product{' '}
                <MathFormula tex="\|u\|_P = \sqrt{u^T P u}" />, it becomes preconditioned descent{' '}
                <MathFormula tex="-P^{-1}\nabla f(x)" />!
              </p>
              <Callout kind="invariant" title="First-Order Necessary Condition (Fermat’s Rule)">
                If <MathFormula tex="x^*" /> is an unconstrained local minimum of differentiable{' '}
                <MathFormula tex="f" />, then <MathFormula tex="\nabla f(x^*) = 0" />—otherwise{' '}
                <MathFormula tex="d = -\nabla f(x^*)" /> would strictly decrease <MathFormula tex="f" />!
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
                Verify the unit norm before interpreting <MathFormula tex="\nabla f^T u" /> as a rate per unit distance:
                here <MathFormula tex="(-0.6)^2 + (-0.8)^2 = 1" /> and <MathFormula tex="(-0.8)^2 + 0.6^2 = 1" />.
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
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
                Think of <MathFormula tex="H(x)" /> as a curvature oracle: <MathFormula tex="\nabla f(x)" /> tells you
                which way is downhill <em>right now</em>, while <MathFormula tex="H(x)" /> tells you how fast the slope
                will change as you step along <MathFormula tex="d" />. Notice the factor{' '}
                <MathFormula tex="\frac{1}{2}" /> cancels the factor of <MathFormula tex="2" /> when differentiating{' '}
                <MathFormula tex="d^T H d" />.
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
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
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
                A critical distinction for proofs: <MathFormula tex="H(x^*) \succeq 0" /> (all{' '}
                <MathFormula tex="\lambda_i \ge 0" />) is a <em>second-order necessary</em> condition for a local
                minimum, whereas strict positivity <MathFormula tex="H(x^*) \succ 0" /> (all{' '}
                <MathFormula tex="\lambda_i &gt; 0" />) is <em>sufficient</em>. For example,{' '}
                <MathFormula tex="f(x) = x^3" /> has <MathFormula tex="f'(0) = 0" /> and{' '}
                <MathFormula tex="f''(0) = 0" />, yet <MathFormula tex="0" /> is an inflection saddle, not a minimum.
              </p>
              <Callout kind="research" title="Strict Saddles in Non-Convex Optimization (Dauphin et al., 2014)">
                A critical point with <MathFormula tex="\lambda_{\min}(H) &lt; 0" /> is a <em>strict saddle</em>.
                First-order Gradient Descent can stall arbitrarily long near a saddle when initialized near its stable
                manifold, motivating saddle-escaping curvature methods.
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
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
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
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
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
                In large-scale solvers where computing <MathFormula tex="\lambda_{\min}(H)" /> explicitly is too costly,{' '}
                <strong>Modified Cholesky</strong> attempts a Cholesky factorization of <MathFormula tex="H" /> and
                doubling-shifts <MathFormula tex="\tau \leftarrow \max(2\tau, 10^{-3})" /> whenever a non-positive pivot
                appears!
              </p>
              <Callout kind="pitfall" title="Newton Step Into a Saddle Point">
                On <MathFormula tex="f(x_1, x_2) = \frac{1}{2}x_1^2 - 2x_2^2" /> at{' '}
                <MathFormula tex="x_0 = (0.4, 0.5)" />, undamped Newton steps directly to{' '}
                <MathFormula tex="(0, 0)" /> with <MathFormula tex="\nabla f^T d_N = +0.84 &gt; 0" />—raising{' '}
                <MathFormula tex="f" /> from <MathFormula tex="-0.42" /> to <MathFormula tex="0.00" />! You will verify
                this exact case in the interactive lab.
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
                Notice how cleanly the spectral formula explains it: along <MathFormula tex="e_2" />,{' '}
                <MathFormula tex="-(-4)^2 / (-4) = +4" /> overwhelms the <MathFormula tex="-(2)^2 / 2 = -2" /> drop
                along <MathFormula tex="e_1" />, leaving net directional derivative <MathFormula tex="-2 + 4 = +2" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
