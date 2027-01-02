import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { GradientDescentLineSearchLab } from './labs/GradientDescentLineSearchLab';

const ARMIJO_WOLFE_CODE = `def backtracking_line_search(f, grad_f, x, d, alpha_init=1.0, beta=0.5, c1=1e-4, c2=0.9):
    # Precondition: d must be a descent direction (dot(grad_f(x), d) < 0)
    f0 = f(x)
    g0_dot_d = dot(grad_f(x), d)
    alpha = alpha_init

    for _ in range(40):
        x_next = x + alpha * d
        f_next = f(x_next)

        # 1. Armijo sufficient-decrease condition
        if f_next <= f0 + c1 * alpha * g0_dot_d:
            # 2. Optional Wolfe curvature guard (for BFGS/L-BFGS secant positivity)
            if dot(grad_f(x_next), d) >= c2 * g0_dot_d:
                return alpha, x_next
        alpha *= beta
    return alpha, x + alpha * d`;

const LBFGS_TWO_LOOP_CODE = `def lbfgs_direction(grad, s_hist, y_hist):
    # s_k = x_{k+1} - x_k, y_k = grad_{k+1} - grad_k  (last m <= 10 pairs; O(md) memory)
    q = grad.copy()
    alphas = []
    for s, y in reversed(list(zip(s_hist, y_hist))):
        rho = 1.0 / dot(y, s)          # Wolfe curvature guarantees dot(y, s) > 0
        alpha = rho * dot(s, q)
        alphas.append(alpha)
        q = q - alpha * y

    # Scale initial Hessian seed H_0 = gamma * I from newest secant pair
    s_last, y_last = s_hist[-1], y_hist[-1]
    gamma = dot(s_last, y_last) / dot(y_last, y_last)
    r = gamma * q

    for (s, y), alpha in zip(zip(s_hist, y_hist), reversed(alphas)):
        rho = 1.0 / dot(y, s)
        beta = rho * dot(y, r)
        r = r + s * (alpha - beta)
    return -r                          # Quasi-Newton descent direction -H_k * grad`;

function StepSizeCliffSvg() {
  // All three parabolas share y(t) = 68 + 280 * t * (1 - t), vertex at t=0.5 -> y = 138
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of three Gradient Descent learning rate regimes: tiny crawl eta much less than 1/L, optimal convergence eta equals 1/L, and oscillating divergence eta greater than 2/L"
    >
      <defs>
        <marker id="cliff-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Crawl */}
      <rect x="14" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--warn)">
        A. Too Small: η ≪ 1/L (Crawl)
      </text>
      <text x="28" y="47" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0 &lt; 1 − ηL ≈ 0.96 &lt; 1
      </text>
      <path d="M 46 68 Q 142 208 238 68" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="65.2" cy="93.2" r="4" fill="var(--warn)" />
      <circle cx="80.6" cy="109.3" r="3.5" fill="var(--warn)" />
      <circle cx="95.9" cy="121.9" r="3.5" fill="var(--warn)" />
      <circle cx="111.3" cy="130.8" r="3.5" fill="var(--warn)" />
      <circle cx="142" cy="138" r="4.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.1" />
      <text x="142" y="176" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Monotone but wastes compute
      </text>

      {/* Center: Optimal */}
      <rect x="282" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="296" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Safe Window: η = 1/L
      </text>
      <text x="296" y="47" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        |1 − ηL| &lt; 1 (Descent guaranteed)
      </text>
      <path d="M 314 68 Q 410 208 506 68" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="333.2" cy="93.2" r="4.2" fill="var(--ok)" />
      <line x1="336" y1="96" x2="404" y2="134" stroke="var(--ok)" strokeWidth="2.1" strokeDasharray="4 2" markerEnd="url(#cliff-arr-ok)" />
      <circle cx="410" cy="138" r="5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.2" />
      <text x="410" y="176" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Drops by ≥ ½L⁻¹‖∇f‖² per step
      </text>

      {/* Right: Divergence */}
      <rect x="550" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="564" y="31" fontSize="11" fontWeight="700" fill="var(--danger)">
        C. Cliff: η &gt; 2/L (Divergence!)
      </text>
      <text x="564" y="47" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 − ηL &lt; −1 (|r| &gt; 1 explodes)
      </text>
      <path d="M 582 68 Q 678 208 774 68" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.1"
        points="639.6,126.8 720.2,124.4 616.6,109.3 747.1,101.7 593.5,83.8"
      />
      <circle cx="639.6" cy="126.8" r="3.8" fill="var(--danger)" />
      <circle cx="720.2" cy="124.4" r="3.8" fill="var(--danger)" />
      <circle cx="616.6" cy="109.3" r="3.8" fill="var(--danger)" />
      <circle cx="747.1" cy="101.7" r="3.9" fill="var(--danger)" />
      <circle cx="593.5" cy="83.8" r="4" fill="var(--danger)" />
      <text x="678" y="176" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Flips sign &amp; grows exponentially ↑
      </text>
    </svg>
  );
}

function BfgsSecantUpdateSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three-stage 2 by 2 BFGS rank-2 update pipeline showing secant pair s0 and y0, transformation V from H0 equals I, and updated inverse Hessian H1 satisfying H1 y0 equals s0"
    >
      <defs>
        <marker id="bfgs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Card 1: Measure Step & Slope Change */}
      <rect x="14" y="10" width="238" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Secant Pair (α₀ = 0.25)
      </text>
      <text x="28" y="48" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        f(x₁, x₂) = x₁² + 2x₂²
      </text>
      <text x="28" y="72" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x₀ = (2, 1)  ⇒  ∇f₀ = (4, 4)
      </text>
      <text x="28" y="90" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x₁ = (1, 0)  ⇒  ∇f₁ = (2, 0)
      </text>
      <line x1="28" y1="104" x2="238" y2="104" stroke="var(--border)" strokeWidth="1" />
      <text x="28" y="124" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        s₀ = x₁ − x₀ = (−1, −1)ᵀ
      </text>
      <text x="28" y="142" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        y₀ = ∇f₁ − ∇f₀ = (−2, −4)ᵀ
      </text>
      <rect x="28" y="155" width="210" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="133" y="171" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        s₀ᵀy₀ = 2 + 4 = 6 &gt; 0 ✓
      </text>

      {/* Arrow 1 -> 2 */}
      <line x1="254" y1="101" x2="274" y2="101" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#bfgs-arr)" />

      {/* Card 2: Rank-2 Update */}
      <rect x="278" y="10" width="260" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="292" y="31" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        2. Rank-2 Update (H₀ = I)
      </text>
      <text x="292" y="48" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ρ₀ = 1 / (s₀ᵀy₀) = 1/6
      </text>
      <text x="292" y="72" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        V = I − ρ₀ s₀ y₀ᵀ
      </text>
      <text x="292" y="90" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        V = [ 2/3  −2/3 ; −1/3  1/3 ]
      </text>
      <text x="292" y="114" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        VVᵀ      = (1/18)[ 16  −8 ; −8  4 ]
      </text>
      <text x="292" y="132" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ρ₀s₀s₀ᵀ  = (1/18)[  3   3 ;  3  3 ]
      </text>
      <rect x="292" y="155" width="232" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="408" y="171" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        H₁ = VVᵀ + ρ₀s₀s₀ᵀ  (symmetric!)
      </text>

      {/* Arrow 2 -> 3 */}
      <line x1="540" y1="101" x2="560" y2="101" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#bfgs-arr)" />

      {/* Card 3: Result & Verification */}
      <rect x="564" y="10" width="242" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="578" y="31" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. Learned Curvature H₁
      </text>
      <text x="578" y="48" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Exact H⁻¹ = diag(0.50, 0.25)
      </text>
      <text x="578" y="74" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        H₁ = (1/18)[ 19  −5 ; −5  7 ]
      </text>
      <text x="578" y="92" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        diag(H₁) = (1.06, 0.39)  ← shrunk x₂!
      </text>
      <line x1="578" y1="106" x2="792" y2="106" stroke="var(--border)" strokeWidth="1" />
      <text x="578" y="126" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        H₁y₀ = (1/18)(−18, −18)ᵀ
      </text>
      <text x="578" y="142" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        = (−1, −1)ᵀ = s₀  (secant ✓)
      </text>
      <rect x="578" y="155" width="214" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="685" y="171" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        det(H₁) = 1/3 &gt; 0 ⇒ SPD ✓
      </text>
    </svg>
  );
}

export const descentLineSearchAndQuasiNewtonTopic: Topic = {
  id: 'descent-line-search-and-quasi-newton',
  number: '1.2',
  title: 'Descent Directions, Step-Size Selection, Line Search & Quasi-Newton Curvature',
  summary:
    'Analyze fixed learning-rate divergence (η > 2/L), Armijo–Goldstein backtracking and Wolfe curvature conditions, a worked 2×2 BFGS secant trace, L-BFGS O(md) memory scaling, 2024–2026 SOTA, and production deployment.',
  status: 'ready',
  sections: [
    {
      id: 'descent-directions-learning-rate-cliffs-armijo-wolfe',
      number: '1.2.1',
      title: 'Descent Directions, Learning-Rate Cliffs (η > 2/L) & Armijo–Wolfe Line Search',
      depth: 'mechanism',
      summary:
        'Prove the exact η < 2/L stability bound for fixed-step Gradient Descent, contrast exact vs. Armijo backtracking line search, and enforce Wolfe curvature conditions.',
      prerequisites: ['second-order-taylor-hessians-saddles'],
      terms: [
        'Descent Direction',
        'Gradient Descent (GD)',
        'Armijo–Goldstein Sufficient Decrease',
        'Backtracking Line Search',
        'Wolfe Curvature Conditions',
      ],
      slides: [
        {
          id: 'descent-invariant-and-2-over-l-cliff',
          title: 'Descent Directions & The Fixed Learning-Rate Cliff (η > 2/L)',
          subtitle: 'Why Gradient Descent (GD) explodes above 2/L and how L-smoothness governs safe step sizes',
          tag: 'Mechanism · Stability Ceiling',
          fragments: 2,
          takeaway:
            'Any direction d with ∇f(x)ᵀd < 0 decreases f locally; for L-smooth quadratics, fixed-step Gradient Descent (GD) converges iff 0 < η < 2/L and diverges exponentially for η > 2/L.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StepSizeCliffSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Descent Condition &amp; Quadratic Upper Bound
                    </div>
                    <MathFormula
                      tex="\nabla f(x_k)^T d_k &lt; 0, \qquad f(x_k - \eta \nabla f_k) \le f(x_k) - \eta\!\left(1 - \frac{\eta L}{2}\right)\!\|\nabla f_k\|_2^2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="\|\nabla f(y) - \nabla f(x)\|_2 \le L\|y - x\|_2" /> (
                      <MathFormula tex="L" />-smoothness), <MathFormula tex="\eta = 1/L" /> maximizes the
                      guaranteed drop <MathFormula tex="\frac{1}{2L}\|\nabla f_k\|_2^2" /> per step.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Exact Spectral Cliff η &gt; 2/L (1D Trace)
                    </div>
                    <MathFormula
                      tex="f(x) = \frac{1}{2} L x^2 \implies x_{k+1} = (1 - \eta L) x_k = (1 - \eta L)^{k+1} x_0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Take <MathFormula tex="L = 10" /> (<MathFormula tex="2/L = 0.20" />). At{' '}
                      <MathFormula tex="\eta = 0.22 &gt; 0.20" />, multiplier{' '}
                      <MathFormula tex="1 - \eta L = -1.20" /> has magnitude <MathFormula tex="1.20 &gt; 1" />, driving{' '}
                      <MathFormula tex="x_0 = 2.0 \to -2.40 \to +2.88 \to -3.46" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Picking a good downhill direction is only half the battle—choosing the step size{' '}
                <MathFormula tex="\eta" /> is what separates calm convergence from violent explosion. Read the three
                panels left to right: in Panel A, <MathFormula tex="\eta" /> is tiny so every step inches safely down
                the wall but burns thousands of iterations. In Panel B, <MathFormula tex="\eta = 1/L" /> hits the exact
                sweet spot for a parabola, landing cleanly at the bottom. In Panel C, stepping just past{' '}
                <MathFormula tex="2/L" /> causes the iterate to leap all the way over the valley and land <em>higher</em>{' '}
                on the opposite wall than where it started!
              </p>
              <p>
                What is <MathFormula tex="L" /> in plain English? It is the <strong>maximum steepness-change rate</strong>{' '}
                (sharpest curvature) anywhere along the landscape—on a 1D parabola <MathFormula tex="\frac{1}{2}Lx^2" />,{' '}
                <MathFormula tex="f''(x) = L" />. Plugging <MathFormula tex="L = 10" /> and{' '}
                <MathFormula tex="\eta = 0.22" /> into the shrinkage factor <MathFormula tex="1 - \eta L" /> gives{' '}
                <MathFormula tex="-1.20" />: the minus sign means bounce to the opposite wall, and{' '}
                <MathFormula tex="1.20 &gt; 1" /> means bounce 20% farther out every single step.
              </p>
              <p>
                Why can&rsquo;t we just set <MathFormula tex="\eta = 1/L" /> once and walk away? Because on real
                objectives, local curvature changes wildly from a sharp canyon (<MathFormula tex="L = 10^4" />) to a
                nearly flat basin (<MathFormula tex="L = 10^{-1}" />)—we need an automatic rule that adapts the step
                size at every iteration. That brings us directly to line search!
              </p>
            </>
          ),
          terms: ['Descent Direction', 'Gradient Descent (GD)'],
          references: [
            {
              label: 'Lectures on Convex Optimization (Chapter 2: Smooth Convex Optimization)',
              authors: 'Nesterov, Y.',
              venue: 'Springer (2nd ed.)',
              year: 2018,
            },
          ],
        },
        {
          id: 'exact-vs-armijo-backtracking-line-search',
          title: 'Exact Line Search vs. Armijo–Goldstein Backtracking',
          subtitle: 'Replacing expensive 1D global minimization with O(1) sufficient-decrease probes',
          tag: 'Mechanism · Adaptive Step Sizing',
          fragments: 2,
          takeaway:
            'Backtracking line search starts with an optimistic trial step α₀ and shrinks α ← βα until the Armijo sufficient-decrease test f(x + αd) ≤ f(x) + c₁α∇f(x)ᵀd passes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Exact Line Search vs. Naive Decrease
                    </div>
                    <MathFormula
                      tex="\alpha_k^{\text{exact}} = \arg\min_{\alpha &gt; 0} f(x_k + \alpha d_k)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Exact line search solves an expensive nonlinear 1D subproblem at every iteration (closed-form only
                      for quadratics: <MathFormula tex="\alpha = \frac{g^T g}{g^T H g}" />). Conversely, merely
                      requiring <MathFormula tex="f(x_{k+1}) &lt; f(x_k)" /> can stall on minuscule{' '}
                      <MathFormula tex="2^{-k}" /> drops far from any stationary point!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Armijo–Goldstein Sufficient Decrease (1966)
                    </div>
                    <MathFormula
                      tex="f(x_k + \alpha d_k) \le f(x_k) + c_1 \alpha \nabla f(x_k)^T d_k, \qquad c_1 \in (0, 1)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Shrink <MathFormula tex="\alpha \leftarrow \beta \alpha" /> (<MathFormula tex="\beta \approx 0.5" />)
                      until observed drop meets at least fraction <MathFormula tex="c_1" /> (e.g.{' '}
                      <MathFormula tex="10^{-4}" /> or <MathFormula tex="0.35" />) of the linear Taylor prediction. On{' '}
                      <MathFormula tex="f(x)=1.5x^2, x_0=1, c_1=0.35" />, probes{' '}
                      <MathFormula tex="1.0 \to 0.5" /> fail and <MathFormula tex="\alpha=0.25" /> passes!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.82rem' }}>
                <div>
                  <strong>Finite Termination Guarantee:</strong> Because{' '}
                  <MathFormula tex="\phi'(0) = \nabla f_k^T d_k &lt; c_1 \nabla f_k^T d_k &lt; 0" />, the Armijo line{' '}
                  <MathFormula tex="\ell(\alpha)" /> lies strictly <em>above</em> <MathFormula tex="f(x_k + \alpha d_k)" />{' '}
                  for small <MathFormula tex="\alpha &gt; 0" />—backtracking always terminates in{' '}
                  <MathFormula tex="O(\log(L\alpha_0))" /> evaluations!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Once you pick a downhill direction <MathFormula tex="d_k" />, finding a step length{' '}
                <MathFormula tex="\alpha" /> turns a <MathFormula tex="d" />-dimensional problem into a 1D slice{' '}
                <MathFormula tex="\phi(\alpha) = f(x_k + \alpha d_k)" />. Finding the <em>exact</em> lowest point of
                that 1D curve every iteration wastes time—we are going to pick a brand-new direction anyway on the very
                next step! On the other hand, simply demanding <MathFormula tex="f_{\text{new}} &lt; f_{\text{old}}" />{' '}
                is too weak, because shrinking improvements like <MathFormula tex="10^{-9}" /> can keep the solver
                parked far up the mountain.
              </p>
              <p>
                <strong>Armijo&rsquo;s 1966 rule</strong> splits the difference brilliantly: draw a gently tilted
                dashed ceiling line <MathFormula tex="\ell(\alpha) = f(x_k) + c_1 \alpha \nabla f_k^T d_k" /> starting
                at the current elevation. Because <MathFormula tex="c_1" /> is small (say <MathFormula tex="0.35" /> or{' '}
                <MathFormula tex="10^{-4}" />), the ceiling line tilts downward more gently than the true curve does
                at <MathFormula tex="\alpha = 0" />. You simply start bold (e.g., <MathFormula tex="\alpha = 1.0" />)
                and halve <MathFormula tex="\alpha" /> until your landing elevation drops <em>below</em> the ceiling.
              </p>
              <p>
                Check the concrete numbers in Box 2: on <MathFormula tex="f(x) = 1.5x^2" /> at{' '}
                <MathFormula tex="x_0 = 1" />, <MathFormula tex="\nabla f_0 = 3" />, <MathFormula tex="d_0 = -3" />,
                so <MathFormula tex="\nabla f_0^T d_0 = -9" /> and the ceiling is{' '}
                <MathFormula tex="1.5 - 3.15\alpha" />. Best of all, you never had to know the smoothness constant{' '}
                <MathFormula tex="L" /> ahead of time—backtracking discovers a safe step automatically in just a couple
                of function checks!
              </p>
            </>
          ),
          terms: ['Armijo–Goldstein Sufficient Decrease', 'Backtracking Line Search'],
          references: [
            {
              label: 'Minimization of functions having Lipschitz continuous first partial derivatives',
              authors: 'Armijo, L.',
              venue: 'Pacific Journal of Mathematics, 16(1), pp. 1–3',
              year: 1966,
            },
            {
              label: 'Numerical Optimization (Chapter 3: Line Search Methods)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'wolfe-curvature-and-backtracking-code',
          title: 'Wolfe Curvature Conditions & Backtracking Line Search Code',
          subtitle: 'Preventing tiny-step stalling and guaranteeing positive curvature for quasi-Newton updates',
          tag: 'Mechanism · Armijo + Wolfe',
          fragments: 1,
          takeaway:
            'Armijo rejects steps that are too large; Wolfe curvature (∇f(x+αd)ᵀd ≥ c₂∇f(x)ᵀd) rejects steps that are too tiny—ensuring meaningful progress and sᵀy > 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Armijo Backtracking + Wolfe Curvature Line Search"
                filename="line_search.py"
                language="python"
                code={ARMIJO_WOLFE_CODE}
                steps={[
                  {
                    title: 'Cache baseline objective and directional slope',
                    lines: [3, 4, 5],
                    tag: 'Precondition',
                    explanation:
                      'g0_dot_d = ∇f(x)ᵀd must be strictly negative. Computing f0 and g0_dot_d once outside the loop avoids redundant work across trial α probes.',
                  },
                  {
                    title: 'Test Armijo sufficient decrease at trial α',
                    lines: [8, 9, 12],
                    tag: 'Upper Ceiling',
                    explanation:
                      'Rejects α if f(x + αd) lies above the Armijo line f0 + c₁α(∇f₀ᵀd), preventing overshoot divergence.',
                  },
                  {
                    title: 'Verify Wolfe curvature or shrink α ← βα',
                    lines: [14, 15, 16],
                    tag: 'Lower Floor & Shrink',
                    explanation:
                      'Wolfe requires the new directional slope to flatten to at least c₂·g0_dot_d (with 0 < c₁ < c₂ < 1, e.g. c₁=1e-4, c₂=0.9), rejecting tiny steps before shrinking α *= β.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    Weak Wolfe vs. Strong Wolfe Curvature (0 &lt; c₁ &lt; c₂ &lt; 1)
                  </div>
                  <MathFormula
                    tex="\text{Weak: } \nabla f(x_k + \alpha d_k)^T d_k \ge c_2 \nabla f_k^T d_k \qquad\text{vs.}\qquad \text{Strong: } \big|\nabla f(x_k + \alpha d_k)^T d_k\big| \le c_2 \big|\nabla f_k^T d_k\big|"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Strong Wolfe</strong> places a two-sided bracket around zero slope—preventing{' '}
                    <MathFormula tex="\alpha" /> from landing on a steep opposite valley wall where{' '}
                    <MathFormula tex="\phi'(\alpha) \gg 0" />. Note: pure backtracking only shrinks{' '}
                    <MathFormula tex="\alpha" />; production Strong Wolfe solvers (Moré–Thuente) use zoom/interpolation
                    to bracket <MathFormula tex="\alpha" /> upward as well!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Armijo alone has one blind spot: a microscopic step like <MathFormula tex="\alpha = 10^{-10}" /> always
                passes sufficient decrease because the curve and its tangent nearly coincide right at{' '}
                <MathFormula tex="\alpha = 0" />! <strong>Wolfe&rsquo;s curvature condition</strong> closes that
                loophole from the bottom: it asks, <em>&ldquo;Has the ground actually started to flatten out where we
                landed?&rdquo;</em> If your starting slope is <MathFormula tex="-4.0" /> and{' '}
                <MathFormula tex="c_2 = 0.5" />, Wolfe rejects any step where the slope is still steeper than{' '}
                <MathFormula tex="-2.0" />.
              </p>
              <p>
                Follow the three highlighted bands in the code above: lines 3–5 cache <code className="mono">f0</code>{' '}
                and <code className="mono">g0_dot_d</code> outside the loop; line 12 enforces the Armijo ceiling (stops
                steps that are too big); and line 14 checks the Wolfe slope floor (stops steps that are too small).
                Notice why we always require <MathFormula tex="0 &lt; c_1 &lt; c_2 &lt; 1" />: if{' '}
                <MathFormula tex="c_2 \le c_1" />, the safe window between the two rules can collapse to empty!
              </p>
              <p>
                <strong>Weak vs. Strong Wolfe:</strong> Weak Wolfe only rules out negative slopes that are too steep,
                so you could theoretically jump across the valley onto a steep <em>uphill</em> wall. Strong Wolfe wraps
                both sides in absolute value bars so the landing slope must be genuinely close to flat—vital for
                BFGS/L-BFGS (next section) and Nonlinear Conjugate Gradient (<MathFormula tex="c_2 = 0.1" />).
              </p>
            </>
          ),
          terms: ['Wolfe Curvature Conditions', 'Backtracking Line Search'],
          references: [
            {
              label: 'Convergence conditions for ascent methods',
              authors: 'Wolfe, P.',
              venue: 'SIAM Review, 11(2), pp. 226–235',
              year: 1969,
            },
            {
              label: 'Numerical Optimization (Algorithm 3.5 & 3.6: Line Search Zoom)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'check-learning-rate-armijo-wolfe',
          title: 'Diagnostic Check: Step-Size Cliffs & Armijo–Wolfe Conditions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'Fixed GD requires η < 2/L; Armijo caps overshoot via sufficient decrease, while Wolfe prevents infinitesimally small steps and enforces secant positivity.',
          visual: (
            <CheckQuestion
              scenario="A 1D smooth objective f(x) = 4x² (L = 8) starts at x₀ = 1.0 with gradient descent direction d₀ = −∇f(1.0) = −8.0."
              prompt="Which statement accurately diagnoses fixed step η = 0.30 versus Armijo backtracking (c₁ = 0.25, α₀ = 0.5, β = 0.5)?"
              options={[
                {
                  id: 'a',
                  label: 'Fixed η = 0.30 diverges (η > 2/L = 0.25, multiplier −1.40); Armijo rejects α = 0.50 and α = 0.25 before accepting α = 0.125',
                  detail: 'Armijo ceiling ℓ(α) = 4 − 16α rejects α=0.5 (36 > −4) and α=0.25 (4 > 0), then accepts α=0.125 (f=0 ≤ 2).',
                },
                {
                  id: 'b',
                  label: 'Fixed η = 0.30 converges slowly because 1 − ηL = −1.40 has negative sign',
                  detail: 'Negative sign alone oscillates; magnitude |−1.40| = 1.40 > 1 causes exponential blow-up!',
                },
                {
                  id: 'c',
                  label: 'Exact line search is always faster per wall-clock second than Armijo backtracking',
                  detail: 'Exact 1D optimization requires iterative root-finding on general non-quadratic functions.',
                },
                {
                  id: 'd',
                  label: 'Armijo alone rejects tiny steps α = 10⁻¹² because c₁ enforces minimum step progress',
                  detail: 'Tiny steps always pass Armijo; it is the Wolfe curvature condition that rejects overly short steps.',
                },
              ]}
              correctId="a"
              explanation="With L = 8, the stability ceiling is 2/L = 0.25, so fixed η = 0.30 gives multiplier 1 − 0.30(8) = −1.40 and diverges exponentially. Meanwhile Armijo backtracking evaluates f(x₀ + αd₀) against f₀ + c₁α(∇f₀ᵀd₀) = 4 − 16α, rejecting α = 0.5 (36 > −4) and α = 0.25 (4 > 0) before accepting α = 0.125 = 1/L (0 ≤ 2)!"
            />
          ),
          notes: (
            <>
              <p>
                Watch out for the two favorite misconception traps here. Option (b) mixes up <em>sign</em> and{' '}
                <em>magnitude</em>: a negative multiplier like <MathFormula tex="-0.5" /> still converges (it zig-zags
                inward), whereas <MathFormula tex="|-1.40| = 1.40 &gt; 1" /> blows up exponentially. Option (d) flips
                Armijo and Wolfe: Armijo sets the <em>upper</em> ceiling (blocking giant overshoots), while Wolfe sets
                the <em>lower</em> floor (blocking minuscule steps).
              </p>
              <p>
                Notice the payoff at the end: without ever being told <MathFormula tex="L = 8" />, Armijo backtracking
                automatically lands right on <MathFormula tex="\alpha = 0.125 = 1/L" /> in just three checks!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'quasi-newton-bfgs-and-lbfgs',
      number: '1.2.2',
      title: 'Quasi-Newton Curvature: BFGS & Limited-Memory L-BFGS (O(md))',
      depth: 'internals',
      summary:
        'Derive the rank-2 BFGS inverse Hessian update from secant pairs, trace a complete 2×2 update by hand, connect Wolfe curvature to SPD preservation, trace O(md) L-BFGS two-loop recursion, and check secant/memory reasoning.',
      prerequisites: ['descent-directions-learning-rate-cliffs-armijo-wolfe'],
      terms: [
        'Secant Equation',
        'Broyden–Fletcher–Goldfarb–Shanno (BFGS)',
        'Limited-Memory Broyden–Fletcher–Goldfarb–Shanno (L-BFGS)',
        'Floating-Point Operations (FLOPs)',
      ],
      slides: [
        {
          id: 'bfgs-secant-rank2-update',
          title: 'Broyden–Fletcher–Goldfarb–Shanno (BFGS): Curvature from Gradients Alone',
          subtitle: 'Replacing O(d³) exact Hessian solves with rank-2 inverse Hessian updates from secant pairs',
          tag: 'Internals · Quasi-Newton',
          fragments: 2,
          takeaway:
            'BFGS maintains a symmetric positive definite inverse Hessian approximation H_k using rank-2 secant updates; Wolfe curvature guarantees s_kᵀy_k > 0 so H_{k+1} stays SPD.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. The Secant Equation &amp; Rank-2 BFGS Formula
                    </div>
                    <MathFormula
                      tex="s_k = x_{k+1} - x_k, \qquad y_k = \nabla f(x_{k+1}) - \nabla f(x_k), \qquad H_{k+1} y_k = s_k"
                      display
                    />
                    <MathFormula
                      tex="H_{k+1} = (I - \rho_k s_k y_k^T)\, H_k \,(I - \rho_k y_k s_k^T) + \rho_k s_k s_k^T, \qquad \rho_k = \frac{1}{y_k^T s_k}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Broyden–Fletcher–Goldfarb–Shanno (BFGS)</strong> chooses the unique symmetric matrix{' '}
                      <MathFormula tex="H_{k+1}" /> closest to <MathFormula tex="H_k" /> (in a weighted Frobenius norm)
                      that satisfies the secant curvature law <MathFormula tex="H_{k+1} y_k = s_k" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Why Wolfe Guarantees H_{'{k+1}'} ≻ 0 (SPD)
                    </div>
                    <MathFormula
                      tex="s_k^T y_k = \alpha_k \big(\nabla f_{k+1}^T d_k - \nabla f_k^T d_k\big) \ge \alpha_k (c_2 - 1)\nabla f_k^T d_k &gt; 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For any <MathFormula tex="v \neq 0" />,{' '}
                      <MathFormula tex="v^T H_{k+1} v = w^T H_k w + \rho_k (s_k^T v)^2 &gt; 0" /> holds whenever{' '}
                      <MathFormula tex="H_k \succ 0" /> and <MathFormula tex="\rho_k = 1/(y_k^T s_k) &gt; 0" />! Thus
                      Wolfe line search directly preserves positive definiteness without ever forming{' '}
                      <MathFormula tex="\nabla^2 f" />.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner" style={{ fontSize: '0.82rem' }}>
                <div>
                  <strong>Superlinear Convergence Payoff:</strong> Exact Newton needs <MathFormula tex="O(d^3)" /> matrix
                  inversion per step for quadratic convergence; BFGS uses only gradient evaluations in{' '}
                  <MathFormula tex="O(d^2)" /> time and achieves <em>superlinear</em> convergence{' '}
                  <MathFormula tex="\|x_{k+1}-x^*\| / \|x_k-x^*\| \to 0" />!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is the big idea behind Quasi-Newton methods: computing the exact Hessian matrix and inverting it
                every step costs <MathFormula tex="O(d^3)" /> work—impossible when you have thousands or millions of
                parameters. Yet as you walk from <MathFormula tex="x_k" /> to <MathFormula tex="x_{k+1}" />, you{' '}
                <em>already</em> measure how much the slope changed: <MathFormula tex="y_k = \nabla f_{k+1} - \nabla f_k" />{' '}
                over step <MathFormula tex="s_k = x_{k+1} - x_k" />. That pair tells you the real curvature along the
                direction you just walked, for free!
              </p>
              <p>
                <strong>Note the notation:</strong> in this section, <MathFormula tex="H_k" /> denotes an approximation
                to the <strong>inverse</strong> Hessian <MathFormula tex="(\nabla^2 f)^{-1}" />, so the step is simply{' '}
                <MathFormula tex="d_k = -H_k \nabla f_k" /> with no linear system solve needed. Requiring{' '}
                <MathFormula tex="H_{k+1} y_k = s_k" /> forces our inverse-curvature model to agree with the exact
                slope change we just observed.
              </p>
              <p>
                Look at Box 2 for the beautiful link back to Section 1.2.1: Wolfe&rsquo;s curvature condition guarantees{' '}
                <MathFormula tex="s_k^T y_k &gt; 0" />, which makes <MathFormula tex="\rho_k &gt; 0" /> and keeps{' '}
                <MathFormula tex="H_{k+1}" /> automatically Symmetric Positive Definite (SPD)—meaning BFGS never gets
                trapped climbing uphill into a saddle! Next, let us plug real integers into this formula to watch it
                learn curvature in one step.
              </p>
            </>
          ),
          terms: ['Secant Equation', 'Broyden–Fletcher–Goldfarb–Shanno (BFGS)'],
          references: [
            {
              label: 'Numerical Optimization (Chapter 6: Quasi-Newton Methods)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'bfgs-2x2-secant-numeric-trace',
          title: 'Worked 2×2 BFGS Trace: Updating H₀ = I by Hand',
          subtitle: 'Computing s₀, y₀, ρ₀, and verifying the secant law H₁y₀ = s₀ with exact fractions',
          tag: 'Worked Trace · 2×2 BFGS',
          fragments: 2,
          takeaway:
            'Starting from H₀ = I on f(x₁, x₂) = x₁² + 2x₂², one step (s₀, y₀) produces H₁ = (1/18)[[19, −5], [−5, 7]], which satisfies H₁y₀ = s₀ exactly and shrinks the steeper x₂ scale from 1.00 down to 0.39.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BfgsSecantUpdateSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Verify Wolfe &amp; Build H₁ Step by Step
                    </div>
                    <MathFormula
                      tex="d_0 = -H_0\nabla f_0 = (-4,-4)^T, \quad \alpha_0 = 0.25 \implies s_0 = (-1,-1)^T"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      At <MathFormula tex="x_1 = (1, 0)" />, <MathFormula tex="\nabla f_1 = (2, 0)^T" /> gives{' '}
                      <MathFormula tex="\nabla f_1^T d_0 = -8" /> vs.{' '}
                      <MathFormula tex="\nabla f_0^T d_0 = -32" />—passing Strong Wolfe (
                      <MathFormula tex="|-8| \le 0.9 \cdot 32" />). Computing{' '}
                      <MathFormula tex="s_0^T y_0 = (-1)(-2)+(-1)(-4) = 6" /> yields{' '}
                      <MathFormula tex="\rho_0 = \frac{1}{6}" /> and{' '}
                      <MathFormula tex="V = I - \frac{1}{6}\begin{bmatrix}2 &amp; 4\\2 &amp; 4\end{bmatrix} = \begin{bmatrix}2/3 &amp; -2/3\\-1/3 &amp; 1/3\end{bmatrix}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Verify H₁y₀ = s₀, SPD &amp; Scaling Intuition
                    </div>
                    <MathFormula
                      tex="H_1 y_0 = \frac{1}{18}\begin{bmatrix}19 &amp; -5\\-5 &amp; 7\end{bmatrix}\begin{bmatrix}-2\\-4\end{bmatrix} = \frac{1}{18}\begin{bmatrix}-18\\-18\end{bmatrix} = \begin{bmatrix}-1\\-1\end{bmatrix} = s_0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Leading minors <MathFormula tex="19/18 &gt; 0" /> and{' '}
                      <MathFormula tex="\det(H_1) = (133-25)/324 = 1/3 &gt; 0" /> certify{' '}
                      <MathFormula tex="H_1 \succ 0" />! Better yet, compare the diagonal against the true inverse
                      Hessian <MathFormula tex="\mathrm{diag}(0.50, 0.25)" />: without seeing a single second
                      derivative, BFGS already shrank the steeper <MathFormula tex="x_2" /> direction from{' '}
                      <MathFormula tex="1.00 \to 0.39" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Seeing exact fractions makes BFGS click forever. We reuse the very same bowl from Slide 1.1.1-2—
                <MathFormula tex="f(x_1, x_2) = x_1^2 + 2x_2^2" /> starting at <MathFormula tex="x_0 = (2, 1)" />—where
                we secretly know the true inverse Hessian is <MathFormula tex="\mathrm{diag}(0.50, 0.25)" />. BFGS
                starts completely blind with <MathFormula tex="H_0 = I = \mathrm{diag}(1, 1)" />, so its first step is
                just ordinary Gradient Descent <MathFormula tex="d_0 = (-4, -4)^T" />.
              </p>
              <p>
                Read the three cards left to right: Card 1 takes step <MathFormula tex="\alpha_0 = 0.25" /> to{' '}
                <MathFormula tex="x_1 = (1, 0)" />, checks <MathFormula tex="s_0^T y_0 = 6 &gt; 0" />, and confirms
                positive curvature. Card 2 builds <MathFormula tex="V = I - \rho_0 s_0 y_0^T" /> and adds two
                symmetric pieces over common denominator 18: <MathFormula tex="VV^T" /> gives{' '}
                <MathFormula tex="\frac{1}{18}\begin{bmatrix}16 &amp; -8\\-8 &amp; 4\end{bmatrix}" /> and{' '}
                <MathFormula tex="\rho_0 s_0 s_0^T" /> gives{' '}
                <MathFormula tex="\frac{1}{18}\begin{bmatrix}3 &amp; 3\\3 &amp; 3\end{bmatrix}" />. Notice why{' '}
                <MathFormula tex="H_1 y_0 = s_0" /> works automatically: <MathFormula tex="V^T y_0 = 0" /> wipes out
                the first term, leaving <MathFormula tex="\rho_0 s_0 (s_0^T y_0) = s_0" />!
              </p>
              <p>
                <strong>Bridge to L-BFGS:</strong> notice <MathFormula tex="H_1[0,0] = 1.06" /> is still slightly high
                because <MathFormula tex="H_0 = I" /> started unscaled. On the next slide, L-BFGS fixes that with one
                scalar seed <MathFormula tex="\gamma = (s^T y)/(y^T y) = 6/20 = 0.30" />—landing remarkably close to{' '}
                <MathFormula tex="\mathrm{diag}(0.50, 0.25)" />!
              </p>
            </>
          ),
          terms: ['Secant Equation', 'Broyden–Fletcher–Goldfarb–Shanno (BFGS)'],
        },
        {
          id: 'lbfgs-two-loop-and-memory-scaling',
          title: 'Limited-Memory BFGS (L-BFGS): O(md) Memory & Two-Loop Recursion',
          subtitle: 'Computing −H_k∇f_k in 4md Floating-Point Operations (FLOPs) without materializing a d×d matrix',
          tag: 'Internals · Matrix-Free Curvature',
          fragments: 1,
          takeaway:
            'Limited-Memory Broyden–Fletcher–Goldfarb–Shanno (L-BFGS) stores only the last m ≈ 10 secant pairs (s_i, y_i) in O(md) memory and computes −H_k∇f_k in 4md FLOPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="L-BFGS Matrix-Free Two-Loop Recursion (O(md) Memory & 4md FLOPs)"
                filename="lbfgs.py"
                language="python"
                code={LBFGS_TWO_LOOP_CODE}
                steps={[
                  {
                    title: 'Backward loop strips recent curvature projections',
                    lines: [5, 6, 7, 8, 9],
                    tag: 'Loop 1 (Newest → Oldest)',
                    explanation:
                      'Walks backward through the m cached (s_i, y_i) pairs (2md floats total), accumulating scalars α_i and projecting out rank-1 curvature components.',
                  },
                  {
                    title: 'Scale seed Hessian H₀ = γI from latest secant',
                    lines: [12, 13, 14],
                    tag: 'Spectral Seed γ',
                    explanation:
                      'γ = (sᵀy)/(yᵀy) automatically scales the identity base matrix to match local inverse curvature along the newest step, ensuring α₀ = 1.0 is well-calibrated.',
                  },
                  {
                    title: 'Forward loop reconstructs −H_k∇f_k',
                    lines: [16, 17, 18, 19, 20],
                    tag: 'Loop 2 (Oldest → Newest)',
                    explanation:
                      'Applies the remaining rank-2 corrections using vector dot/axpy operations only—totaling 4md Floating-Point Operations (FLOPs) and zero d × d storage!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Optimizer State Memory at d = 1,000,000 Parameters (64-Bit Floats, 8 Bytes/Scalar)"
                  defaultScale="log"
                  footnote="Exact Newton & Full BFGS store a dense d × d matrix (10¹² floats = 8 TB). L-BFGS with m = 10 stores 2md = 2×10⁷ floats (160 MB)—a 50,000× reduction!"
                  items={[
                    {
                      label: 'Gradient Descent (GD)',
                      sublabel: '1 vector x_k (1d floats)',
                      value: 8,
                      displayValue: '8 MB',
                      tone: 'ok',
                    },
                    {
                      label: 'L-BFGS (m = 10 pairs)',
                      sublabel: '2md = 20d floats in ring buffer',
                      value: 160,
                      displayValue: '160 MB',
                      tone: 'accent',
                    },
                    {
                      label: 'Full BFGS / Exact Newton',
                      sublabel: 'Dense d × d matrix (10¹² floats)',
                      value: 8000000,
                      displayValue: '8,000,000 MB (8 TB)',
                      tone: 'danger',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Full BFGS has one fatal flaw at real-world scale: storing the dense matrix{' '}
                <MathFormula tex="H_k \in \mathbb{R}^{d \times d}" /> consumes <MathFormula tex="8d^2" /> bytes in
                64-bit floats. Look at the log-scale chart: at <MathFormula tex="d = 1{,}000{,}000" /> parameters, full
                BFGS demands <strong>8 terabytes</strong> of RAM just to store curvature!
              </p>
              <p>
                <strong>L-BFGS asks a brilliant question:</strong> why build the matrix <MathFormula tex="H_k" /> at all
                if the only thing we ever want from it is the single product vector <MathFormula tex="H_k \nabla f_k" />?
                Unrolling the exact BFGS formula from the previous slide for the last <MathFormula tex="m \approx 10" />{' '}
                steps reveals that multiplying by <MathFormula tex="H_k" /> takes only dot products and vector
                additions! Loop 1 walks newest-to-oldest peeling off curvature projections; the middle step multiplies by
                the self-scaled seed <MathFormula tex="\gamma I" />; Loop 2 walks oldest-to-newest rebuilding{' '}
                <MathFormula tex="r = H_k \nabla f_k" />.
              </p>
              <p>
                Total cost: <MathFormula tex="2md" /> stored floats (160 MB instead of 8 TB—a 50,000× win!) and{' '}
                <MathFormula tex="4md" /> FLOPs. Better yet, every dot product parallelizes cleanly across distributed
                shards with a tiny scalar AllReduce, making L-BFGS a staple for massive sparse linear and CRF models.
              </p>
            </>
          ),
          terms: [
            'Limited-Memory Broyden–Fletcher–Goldfarb–Shanno (L-BFGS)',
            'Floating-Point Operations (FLOPs)',
          ],
          references: [
            {
              label: 'On the Limited Memory BFGS Method for Large Scale Optimization',
              authors: 'Liu, D. C. & Nocedal, J.',
              venue: 'Mathematical Programming, 45(1–3), pp. 503–528',
              year: 1989,
            },
          ],
        },
        {
          id: 'check-bfgs-lbfgs-secant-memory',
          title: 'Diagnostic Check: BFGS Secant Positivity & L-BFGS Memory Scaling',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.2',
          fragments: 0,
          takeaway:
            'BFGS needs s_kᵀy_k > 0 to keep H_{k+1} SPD; L-BFGS avoids the O(d²) memory wall by storing only the last m pairs (2md floats) and running matrix-free two-loop recursion.',
          visual: (
            <CheckQuestion
              scenario="An engineer optimizes a smooth d = 2,000,000 parameter objective in FP64 (8 bytes/scalar). After a noisy step without a Wolfe line-search check, the newest pair gives s_kᵀy_k = −0.03."
              prompt="Which diagnosis correctly describes BOTH optimizer memory and how to handle s_kᵀy_k = −0.03?"
              options={[
                {
                  id: 'a',
                  label: 'Full BFGS needs ~32 TB for H_k while L-BFGS (m = 10) needs ~320 MB; skip/damp the update because s_kᵀy_k ≤ 0 can destroy SPD H_{k+1}',
                  detail: '8 × (2×10⁶)² = 32 TB vs. 8 × 2(10)(2×10⁶) = 320 MB; ρ_k = 1/(sᵀy) < 0 breaks positive definiteness!',
                },
                {
                  id: 'b',
                  label: 'Full BFGS needs ~16 MB while L-BFGS needs ~320 MB; insert the pair anyway because negative curvature accelerates convergence',
                  detail: 'Reverses memory scaling (d² vs. 2md) and ignores that ρ_k < 0 can turn H_{k+1} indefinite (uphill steps!).',
                },
                {
                  id: 'c',
                  label: 'L-BFGS (m = 10) builds the exact 2M × 2M inverse Hessian matrix in 320 MB by compressing rows',
                  detail: 'L-BFGS never forms H_k explicitly and cannot reconstruct exact rank-2M curvature from only 10 secant pairs.',
                },
                {
                  id: 'd',
                  label: 'Both methods require O(d³) RAM; negate s_kᵀy_k to +0.03 so ρ_k stays positive',
                  detail: 'Negating sᵀy flips the sign of the secant equation and corrupts the curvature estimate completely.',
                },
              ]}
              correctId="a"
              explanation="In FP64 (8 bytes/float), dense H_k has d² = 4×10¹² entries (32 TB!), whereas L-BFGS with m = 10 stores only 2md = 4×10⁷ floats (320 MB—a 100,000× reduction). And when s_kᵀy_k ≤ 0, ρ_k = 1/(s_kᵀy_k) turns negative (or blows up at zero), risking an indefinite H_{k+1} that points uphill; solvers must enforce Wolfe curvature or skip/Powell-damp the pair."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the two core invariants of Section 1.2.2 work together. First, always run the quick
                back-of-the-envelope memory check: <MathFormula tex="2md \times 8" /> bytes grows linearly with{' '}
                <MathFormula tex="d" />, while <MathFormula tex="d^2 \times 8" /> explodes quadratically—doubling{' '}
                <MathFormula tex="d" /> from 1M to 2M doubles L-BFGS (160 → 320 MB) but <em>quadruples</em> full BFGS
                (8 → 32 TB)!
              </p>
              <p>
                Second, never force a bad secant pair into the buffer by taking its absolute value—if{' '}
                <MathFormula tex="s_k^T y_k \le 0" />, simply skip updating (or apply Powell damping) so the matrix-free
                direction stays guaranteed downhill.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-production-solvers-and-poe-lab',
      number: '1.2.3',
      title: '2024–2026 SOTA, Principal Production Solvers & Interactive POE Lab',
      depth: 'sota',
      summary:
        'Survey 2024–2026 stochastic line search and saddle-escaping cubic Newton methods, study Staff/Principal L-BFGS production systems and FP64 guardrails, run the POE Lab, and pass the final diagnostic.',
      prerequisites: ['quasi-newton-bfgs-and-lbfgs'],
      terms: [
        'Stochastic Line Search (SLS)',
        'Machine Learning (ML)',
        'Large Language Models (LLMs)',
        'Click-Through Rate (CTR)',
        'Conditional Random Fields (CRFs)',
        '32-bit Floating Point (FP32)',
        '64-bit Floating Point (FP64)',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'sota-2024-2026-stochastic-linesearch-cubic-newton',
          title: '2024–2026 SOTA: Stochastic Line Search, Cubic Newton & Curvature Preconditioning',
          subtitle: 'Bridging classical Armijo–Wolfe line search and Hessian curvature to modern Machine Learning (ML)',
          tag: 'SOTA · 2024–2026 Research',
          fragments: 2,
          takeaway:
            'Modern solvers adapt Armijo line search to interpolated mini-batches (SLS), escape strict saddles globally via cubic regularization, and precondition Large Language Models (LLMs) with structured matrix approximations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Stochastic Line Search (SLS) &amp; Adaptive Step Sizes
                    </div>
                    <MathFormula
                      tex="f_{\mathcal{B}_k}(x_k - \alpha_k \nabla f_{\mathcal{B}_k}(x_k)) \le f_{\mathcal{B}_k}(x_k) - c_1 \alpha_k \|\nabla f_{\mathcal{B}_k}(x_k)\|_2^2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Stochastic Line Search (SLS)</strong> (Vaswani et al., 2019) runs Armijo backtracking on
                      the current mini-batch <MathFormula tex="\mathcal{B}_k" />. Under interpolation (modern
                      over-parameterized <strong>Machine Learning (ML)</strong>), SLS matches optimal schedules without
                      tuning <MathFormula tex="\eta" />! 2024–2026 extensions add momentum damping and safeguard lower
                      bounds to prevent noisy mini-batches from over-shrinking <MathFormula tex="\alpha_k" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Cubic-Regularized Newton &amp; LLM Matrix Preconditioners
                    </div>
                    <MathFormula
                      tex="d_k = \arg\min_d \; \nabla f_k^T d + \frac{1}{2} d^T H_k d + \frac{M}{6}\|d\|_2^3"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Cubic Regularization</strong> (Nesterov &amp; Polyak, 2006) replaces manual{' '}
                      <MathFormula tex="\tau I" /> tuning with a cubic trust penalty, provably escaping strict saddles
                      to <MathFormula tex="(\epsilon, \sqrt{\epsilon})" /> second-order stationarity in{' '}
                      <MathFormula tex="O(\epsilon^{-3/2})" /> steps. Meanwhile, 2024–2026{' '}
                      <strong>Large Language Models (LLMs)</strong> training replaces brittle mini-batch L-BFGS with
                      Kronecker/orthogonal matrix preconditioners (SOAP, Muon) that preserve curvature invariance under
                      gradient noise.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner" style={{ fontSize: '0.82rem' }}>
                <div>
                  <strong>Why Naive Mini-Batch L-BFGS Fails:</strong> Evaluating{' '}
                  <MathFormula tex="y_k = \nabla f_{\mathcal{B}_{k+1}}(x_{k+1}) - \nabla f_{\mathcal{B}_k}(x_k)" /> on{' '}
                  <em>different</em> mini-batches injects gradient-sampling noise into the secant pair, often violating{' '}
                  <MathFormula tex="s_k^T y_k &gt; 0" />—unless both gradients share the same batch overlap or apply
                  subsampled damping.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every modern optimizer you read about in 2024–2026 ML papers traces straight back to the two pillars you
                just mastered in Chapter 1: <strong>safe step sizing</strong> (so you never cross{' '}
                <MathFormula tex="\eta &gt; 2/L" />) and <strong>curvature scaling</strong> (so stretched valleys stop
                zig-zagging).
              </p>
              <p>
                In Box 1, <strong>Stochastic Line Search (SLS)</strong> runs Armijo backtracking on a single mini-batch{' '}
                <MathFormula tex="\mathcal{B}_k" /> rather than the full dataset. That works when a large neural model
                is expressive enough to drive loss near zero on every batch simultaneously (&ldquo;interpolation&rdquo;),
                allowing SLS to adapt step sizes automatically without manual learning-rate sweeps.
              </p>
              <p>
                In Box 2, <strong>Cubic Regularization</strong> improves on manual Levenberg–Marquardt{' '}
                <MathFormula tex="\tau I" /> damping by penalizing huge steps with <MathFormula tex="\frac{M}{6}\|d\|^3" />
                —turning even indefinite saddles into clean, globally solvable subproblems. Finally, notice the bottom
                banner: if you ever try to drop L-BFGS directly onto shuffled mini-batches, batch-to-batch noise corrupts{' '}
                <MathFormula tex="y_k" /> and breaks <MathFormula tex="s_k^T y_k &gt; 0" />, which is why LLM training
                favors noise-tolerant structured preconditioners like SOAP and Muon.
              </p>
            </>
          ),
          terms: ['Stochastic Line Search (SLS)', 'Machine Learning (ML)', 'Large Language Models (LLMs)'],
          references: [
            {
              label: 'Painless Stochastic Gradient: Interpolation, Line-Search, and Convergence Rates',
              authors: 'Vaswani, S., Mishkin, A., Laradji, I., Schmidt, M., Gidel, G., & Lacoste-Julien, S.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS), 32',
              year: 2019,
            },
            {
              label: 'Cubic regularization of Newton method and its global performance',
              authors: 'Nesterov, Y. & Polyak, B. T.',
              venue: 'Mathematical Programming, 108(1), pp. 177–205',
              year: 2006,
            },
          ],
        },
        {
          id: 'principal-production-lbfgs-and-precision-guardrails',
          title: 'Staff / Principal Production Solvers: Logistic/CRF L-BFGS & FP64 Guardrails',
          subtitle: 'Where deterministic Armijo–Wolfe L-BFGS beats AdamW and how FP32 breaks line search',
          tag: 'Production · Staff Engineering',
          fragments: 2,
          takeaway:
            'L-BFGS with Strong Wolfe line search dominates deterministic calibration, Conditional Random Fields (CRFs), and scientific inverse problems—provided objective scalars run in FP64.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Production Sweet Spots for L-BFGS + Strong Wolfe
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong>Ads Click-Through Rate (CTR) Calibration &amp; Multinomial Logistic Regression:</strong>{' '}
                        Full-batch / AllReduce <code className="mono">L-BFGS-B</code> reaches{' '}
                        <MathFormula tex="\|\nabla f\|_\infty &lt; 10^{-8}" /> in ~40 iterations with zero learning-rate
                        tuning.
                      </li>
                      <li>
                        <strong>Conditional Random Fields (CRFs) &amp; Structured Prediction:</strong> Smooth convex
                        log-partition objectives converge superlinearly via{' '}
                        <code className="mono">scipy.optimize.minimize</code> or{' '}
                        <code className="mono">torch.optim.LBFGS(line_search_fn=&apos;strong_wolfe&apos;)</code>.
                      </li>
                      <li>
                        <strong>Scientific Inverse Problems &amp; Trajectory Control:</strong> Physics-informed solvers
                        need <MathFormula tex="10^{-10}" /> residual accuracy that noisy Adam never reaches.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Principal Guardrails: FP32 Line-Search Collapse &amp; Curvature Skip
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong>32-bit Floating Point (FP32) vs. 64-bit Floating Point (FP64) Trap:</strong> In{' '}
                        <strong>FP32</strong> (~7 decimal digits), when{' '}
                        <MathFormula tex="\alpha |\nabla f^T d| \approx 10^{-7} f(x)" />, rounding makes{' '}
                        <MathFormula tex="f(x + \alpha d) - f(x) = 0" />—causing Armijo to reject valid steps and crash
                        with <code className="mono">ABNORMAL_TERMINATION_IN_LNSRCH</code>! Always evaluate line-search
                        losses in <strong>FP64</strong>.
                      </li>
                      <li>
                        <strong>Powell / Skip Guard:</strong> Skip secant insertion if{' '}
                        <MathFormula tex="s_k^T y_k \le 10^{-12} \|s_k\|_2 \|y_k\|_2" /> so numerical noise cannot
                        corrupt SPD <MathFormula tex="H_k" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Checklist Before Picking an Optimizer">
                Full-batch smooth objective (convex or fine-grained scientific fit) →{' '}
                <strong>FP64 L-BFGS + Strong Wolfe</strong>. Noisy mini-batches →{' '}
                <strong>SGD+Momentum / AdamW / Muon</strong> with cosine decay or Stochastic Line Search.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                A surprising real-world fact: engineers often reach reflexively for AdamW even on small or full-batch
                convex problems like logistic calibration or Conditional Random Fields (CRFs)—burning hours sweeping
                learning rates for worse accuracy than deterministic <strong>L-BFGS + Strong Wolfe</strong> achieves in
                ~40 iterations!
              </p>
              <p>
                Wait until the first time your SciPy or PyTorch L-BFGS run suddenly aborts with{' '}
                <code className="mono">ABNORMAL_TERMINATION_IN_LNSRCH</code>. Nearly every Staff engineer has debugged
                this exact bug at least once: the model sits in <strong>FP32</strong> (~7 decimal digits of precision).
                Near the bottom of the valley, the true step decrease <MathFormula tex="\alpha |\nabla f^T d|" /> drops
                smaller than FP32 rounding noise, so the computer sees <MathFormula tex="f(x + \alpha d) = f(x)" />{' '}
                (zero drop!), Armijo assumes the step overshot, and <MathFormula tex="\alpha" /> shrinks to zero.
              </p>
              <p>
                Two simple production guardrails prevent almost every failure: (1) cast parameters and loss
                accumulation to <strong>FP64</strong> (~16 decimal digits) whenever running deterministic line search,
                and (2) skip secant pairs whenever <MathFormula tex="s_k^T y_k \le 10^{-12}\|s_k\|_2\|y_k\|_2" /> so
                tiny rounding jitter never corrupts your curvature history.
              </p>
            </>
          ),
          terms: [
            'Click-Through Rate (CTR)',
            'Conditional Random Fields (CRFs)',
            '32-bit Floating Point (FP32)',
            '64-bit Floating Point (FP64)',
          ],
        },
        {
          id: 'gradient-descent-line-search-interactive-lab',
          title: 'Interactive Lab: Step-Size Cliffs, Armijo–Wolfe & Saddle Damping',
          subtitle: 'Predict–Observe–Explain (POE) across η > 2/L divergence, Armijo backtracking, saddle-point trapping, and Wolfe curvature',
          tag: 'Interactive Lab · Section 1.2.3',
          fragments: 0,
          takeaway:
            'Respecting η < 2/L prevents oscillation blow-up, Armijo backtracking finds safe steps without knowing L, LM damping escapes indefinite saddles, and Wolfe keeps BFGS Hessians SPD.',
          visual: <GradientDescentLineSearchLab />,
          notes: (
            <>
              <p>
                Treat this lab like a flight simulator for everything in Chapter 1. Before clicking <em>Next</em> on any
                preset, force yourself to lock in a prediction—catching a wrong intuition right here builds deeper
                recall than re-reading three pages of formulas.
              </p>
              <ol>
                <li>
                  <strong>Learning-Rate Cliff:</strong> Watch <MathFormula tex="\eta = 0.22 &gt; 2/L = 0.20" /> amplify
                  error by <MathFormula tex="-1.20" /> each jump while <MathFormula tex="\eta = 1/L = 0.10" /> lands
                  straight on <MathFormula tex="x^* = 0" /> in one step.
                </li>
                <li>
                  <strong>Armijo Backtracking:</strong> Notice how <MathFormula tex="\alpha = 0.50" /> actually{' '}
                  <em>lowers</em> <MathFormula tex="\phi" /> from 1.50 to 0.375, yet still fails the stricter Armijo
                  ceiling line until <MathFormula tex="\alpha = 0.25" /> passes.
                </li>
                <li>
                  <strong>Saddle Trap vs. Damping:</strong> Compare undamped Newton climbing <em>uphill</em> into{' '}
                  <MathFormula tex="(0, 0)" /> against Levenberg–Marquardt <MathFormula tex="H + 6I \succ 0" />{' '}
                  dropping downhill to <MathFormula tex="f = -4.44" />.
                </li>
                <li>
                  <strong>Wolfe Curvature &amp; BFGS:</strong> See why <MathFormula tex="\alpha = 0.05" /> passes Armijo
                  but fails Wolfe slope, whereas <MathFormula tex="\alpha = 0.60" /> flattens the slope enough to
                  guarantee <MathFormula tex="s_0^T y_0 = +1.44 &gt; 0" />.
                </li>
              </ol>
            </>
          ),
          terms: ['Predict–Observe–Explain (POE)'],
        },
        {
          id: 'check-lbfgs-production-wolfe-fp64',
          title: 'Diagnostic Check: L-BFGS, Strong Wolfe & Production Precision',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.3',
          fragments: 0,
          takeaway:
            'Full-batch L-BFGS with Strong Wolfe and FP64 objective precision achieves rapid superlinear convergence without learning-rate tuning, whereas FP32 rounding or noisy mini-batches break line search.',
          visual: (
            <CheckQuestion
              scenario="A Principal ML engineer fits a 500,000-feature Click-Through Rate (CTR) logistic calibration model using full-batch L-BFGS (m = 10) with Strong Wolfe line search in FP32, and observes early termination with zero step length (α → 0) near f ≈ 1,250.0."
              prompt="What is the root cause of α → 0 line-search termination, and how should the engineer fix it?"
              options={[
                {
                  id: 'a',
                  label: 'm = 10 is too small; increase L-BFGS history to m = 50,000 so H_k becomes exact',
                  detail: 'Storing m = 50,000 pairs would consume 400 GB in FP32 and does not fix loss rounding.',
                },
                {
                  id: 'b',
                  label: 'Strong Wolfe enforces c₁ > c₂, making the step-size interval empty near convergence',
                  detail: 'Strong Wolfe requires 0 < c₁ < c₂ < 1, which always admits a valid step for exact arithmetic.',
                },
                {
                  id: 'c',
                  label: 'FP32 (~7 digits) rounds f(x + αd) − f(x) to 0.0 when Δf < 10⁻⁴, failing Armijo; cast parameters & loss to FP64',
                  detail: 'At f ≈ 1,250, FP32 ULP spacing is ~1.2×10⁻⁴; Armijo sees zero decrease and shrinks α → 0!',
                },
                {
                  id: 'd',
                  label: 'Switch from full-batch gradients to random mini-batches of size 32 while keeping Strong Wolfe',
                  detail: 'Random mini-batches inject variance across steps, violating s_kᵀy_k > 0 and worsening line-search failures.',
                },
              ]}
              correctId="c"
              explanation="At magnitude f ≈ 1,250.0, 32-bit Floating Point (FP32) has only ~24 mantissa bits, giving unit-in-last-place spacing ≈ 1.2×10⁻⁴. Once genuine step improvements fall below this rounding floor, f(x + αd) evaluates equal to f(x), causing Armijo sufficient decrease to reject every α until α → 0. Running the objective and L-BFGS state in 64-bit Floating Point (FP64) gives ~16 decimal digits and restores superlinear convergence."
            />
          ),
          notes: (
            <>
              <p>
                Keep this quick triage order in your engineering toolkit whenever deterministic L-BFGS stalls with{' '}
                <MathFormula tex="\alpha \to 0" /> on a smooth convex loss: first check{' '}
                <strong>floating-point precision</strong> (FP32 vs. FP64), then check{' '}
                <strong>gradient determinism</strong> (did dropout, data augmentation, or mini-batch shuffling stay
                turned on?). Do not blame <MathFormula tex="m = 10" /> or increase history to thousands of vectors—that
                wastes gigabytes without curing rounding blindness!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
