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
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of three Gradient Descent learning rate regimes: tiny crawl eta much less than 1/L, optimal convergence eta equals 1/L, and oscillating divergence eta greater than 2/L"
    >
      {/* Left: Crawl */}
      <rect x="14" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--warn)">
        A. Too Small: η ≪ 1/L (Crawl)
      </text>
      <text x="28" y="47" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0 &lt; 1 − ηL ≈ 0.96 &lt; 1
      </text>
      <path d="M 46 68 Q 142 208 238 68" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="64" cy="96" r="4" fill="var(--warn)" />
      <circle cx="76" cy="112" r="3.5" fill="var(--warn)" />
      <circle cx="88" cy="126" r="3.5" fill="var(--warn)" />
      <circle cx="100" cy="137" r="3.5" fill="var(--warn)" />
      <circle cx="142" cy="158" r="4.5" fill="var(--ok)" />
      <text x="142" y="178" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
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
      <circle cx="332" cy="96" r="4" fill="var(--ok)" />
      <path d="M 335 100 Q 370 152 406 157" fill="none" stroke="var(--ok)" strokeWidth="2.1" strokeDasharray="4 2" />
      <circle cx="410" cy="158" r="5" fill="var(--ok)" />
      <text x="410" y="178" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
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
        points="642,138 720,126 618,108 748,86 594,64"
      />
      <circle cx="642" cy="138" r="3.8" fill="var(--danger)" />
      <circle cx="720" cy="126" r="3.8" fill="var(--danger)" />
      <circle cx="618" cy="108" r="3.8" fill="var(--danger)" />
      <circle cx="748" cy="86" r="4" fill="var(--danger)" />
      <text x="678" y="178" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Flips sign &amp; grows exponentially ↑
      </text>
    </svg>
  );
}

export const descentLineSearchAndQuasiNewtonTopic: Topic = {
  id: 'descent-line-search-and-quasi-newton',
  number: '1.2',
  title: 'Descent Directions, Step-Size Selection, Line Search & Quasi-Newton Curvature',
  summary:
    'Analyze fixed learning-rate divergence (η > 2/L), Armijo–Goldstein backtracking and Wolfe curvature conditions, L-BFGS two-loop memory-O(md) curvature, 2024–2026 SOTA, and production deployment.',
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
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
                Notice why fixed step sizes fail in practice: real objectives are rarely quadratic with a known global{' '}
                <MathFormula tex="L" />. An exponential loss or steep neural barrier can have local curvature{' '}
                <MathFormula tex="L_{\text{local}} = 10^4" /> in one region and <MathFormula tex="10^{-1}" /> in a flat
                basin—requiring adaptive step-size selection at every iteration!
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
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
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
                Notice that Armijo backtracking does <strong>not</strong> require knowing the Lipschitz constant{' '}
                <MathFormula tex="L" /> beforehand! It dynamically discovers a safe local step size bounded below by{' '}
                <MathFormula tex="\Omega(1/L)" /> and automatically tries large steps (<MathFormula tex="\alpha_0 = 1" />{' '}
                for Newton/BFGS) in flat basins where Newton steps are already quadratic-convergent.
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
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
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
                Why must <MathFormula tex="c_1 &lt; c_2" />? Because if <MathFormula tex="c_2 \le c_1" />, the set of
                steps satisfying both Armijo and Wolfe could be empty! In practice, Newton and Quasi-Newton methods set{' '}
                <MathFormula tex="c_1 = 10^{-4}, c_2 = 0.9" />, whereas Nonlinear Conjugate Gradient uses tighter{' '}
                <MathFormula tex="c_2 = 0.1" />.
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
                Notice how cleanly Armijo automatically lands on <MathFormula tex="\alpha = 0.125 = 1/L" /> in just three
                evaluations without ever being told <MathFormula tex="L = 8" />!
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
        'Derive the rank-2 BFGS inverse Hessian update from secant pairs, connect Wolfe curvature to SPD preservation, and trace O(md) L-BFGS two-loop recursion.',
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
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
                Notice the bottleneck of full BFGS: storing <MathFormula tex="H_k \in \mathbb{R}^{d \times d}" /> costs{' '}
                <MathFormula tex="8d^2" /> bytes in 64-bit floats—at <MathFormula tex="d = 10^6" /> parameters, that is{' '}
                <strong>8 terabytes</strong> of RAM! That memory wall motivates Limited-Memory BFGS.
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
                Notice how easily L-BFGS parallelizes in distributed clusters: computing{' '}
                <MathFormula tex="s_i^T q" /> and <MathFormula tex="y_i^T r" /> requires only scalar AllReduces across
                sharded parameter vectors, making L-BFGS a workhorse for multi-million-feature linear/CRF models.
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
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
                Notice the unifying thread from 1966 Armijo to 2026 optimizers: whenever a solver knows local smoothness
                or curvature (via backtracking, cubic trust radii, or matrix whitening), it avoids both the{' '}
                <MathFormula tex="\eta &gt; 2/L" /> divergence cliff and the <MathFormula tex="\eta \ll 1/L" /> crawl.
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
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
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
                Every Principal engineer who has debugged a stalled PyTorch or SciPy L-BFGS pipeline has hit the FP32
                line-search wall at least once: the model weights are in <code className="mono">float32</code>, the
                loss reduction per step falls below <MathFormula tex="10^{-7} |f|" />, and Armijo backtracking shrinks{' '}
                <MathFormula tex="\alpha \to 0" /> because float32 cannot resolve the sufficient decrease. Casting
                parameters and loss accumulation to <code className="mono">float64</code> solves it immediately!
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
                Step through all four presets using the Step-0 <strong>Predict–Observe–Explain (POE)</strong> workflow:
              </p>
              <ol>
                <li>
                  <strong>Learning-Rate Cliff:</strong> Watch <MathFormula tex="\eta = 0.22 &gt; 2/L = 0.20" /> amplify
                  error by <MathFormula tex="-1.20" /> per step while <MathFormula tex="\eta = 1/L = 0.10" /> hits{' '}
                  <MathFormula tex="x^* = 0" /> in one jump.
                </li>
                <li>
                  <strong>Armijo Backtracking:</strong> Observe <MathFormula tex="\alpha = 1.0" /> and{' '}
                  <MathFormula tex="\alpha = 0.5" /> get rejected before <MathFormula tex="\alpha = 0.25" /> satisfies
                  sufficient decrease.
                </li>
                <li>
                  <strong>Saddle Trap vs. Damping:</strong> Compare undamped Newton stepping <em>uphill</em> into{' '}
                  <MathFormula tex="(0, 0)" /> against Levenberg–Marquardt <MathFormula tex="H + 6I \succ 0" />{' '}
                  descending cleanly.
                </li>
                <li>
                  <strong>Wolfe Curvature &amp; BFGS:</strong> See why <MathFormula tex="\alpha = 0.05" /> passes Armijo
                  but fails Wolfe slope, whereas <MathFormula tex="\alpha = 0.60" /> delivers{' '}
                  <MathFormula tex="s_0^T y_0 = +1.44 &gt; 0" />.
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
                Keep this diagnostic in your Staff/Principal toolkit: whenever deterministic L-BFGS stalls early with a
                line-search failure on a well-posed convex problem, check floating-point precision (FP32 vs. FP64) and
                gradient consistency (e.g. non-deterministic dropout or mini-batch shuffling left enabled!) before
                blaming the optimizer!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
