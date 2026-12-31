import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

const STEIHAUG_CG_CODE = `def steihaug_cg(g, hess_vec, delta, tol=1e-4, max_iter=50):
    p = zeros_like(g)
    r = g.copy()                     # Initial residual r_0 = g + B p_0 = g
    d = -r.copy()                    # Initial CG search direction d_0 = -g
    if norm(r) < tol:
        return p

    for _ in range(max_iter):
        Bd = hess_vec(d)             # Matrix-free Hessian-vector product O(nnz)
        curv = dot(d, Bd)
        if curv <= 0.0:              # Negative/zero curvature -> ride d to boundary!
            tau = solve_ball_boundary_positive(p, d, delta)
            return p + tau * d

        alpha = dot(r, r) / curv
        p_next = p + alpha * d
        if norm(p_next) >= delta:    # Stepped outside trust ball -> clip to boundary!
            tau = solve_ball_boundary_positive(p, d, delta)
            return p + tau * d

        r_next = r + alpha * Bd
        if norm(r_next) <= min(0.5, sqrt(norm(g))) * norm(g):
            return p_next            # Superlinear Eisenstat-Walker stopping rule

        beta = dot(r_next, r_next) / dot(r, r)
        p, r, d = p_next, r_next, -r_next + beta * d
    return p`;

function LineSearchVsTrustRegionSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of line-search failure when the Hessian is indefinite versus trust-region model minimization inside a ball of radius Delta"
    >
      <defs>
        <marker id="tr-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="tr-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Line-Search Trap: Indefinite Hessian B_k ⊁ 0
      </text>
      <text x="30" y="48" fontSize="9.1" fill="var(--text-muted)">
        Computes p = −B_k⁻¹g_k first, then searches along αp — fails if gᵀp &gt; 0!
      </text>
      <path d="M 54 156 Q 207 62 360 156" fill="none" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="207" cy="109" r="5" fill="var(--warn)" />
      <text x="207" y="96" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Saddle (λ_min &lt; 0)
      </text>
      <circle cx="140" cy="134" r="4.5" fill="var(--accent)" />
      <text x="128" y="148" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        x_k
      </text>
      <line x1="140" y1="134" x2="196" y2="113" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#tr-arr-danger)" />
      <text x="218" y="138" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        −B_k⁻¹g_k climbs uphill!
      </text>
      <text x="207" y="182" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Or explodes ‖p‖ → ∞ when λ_min(B_k) ≈ 0!
      </text>

      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Trust-Region Ball: Pick Step Inside ‖p‖ ≤ Δ_k
      </text>
      <text x="436" y="48" fontSize="9.1" fill="var(--text-muted)">
        Caps step length first via Δ_k, then adapts Δ_k from actual vs. predicted drop
      </text>
      <circle cx="576" cy="126" r="48" fill="var(--ok-soft)" fillOpacity="0.3" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="576" cy="126" r="4.5" fill="var(--accent)" />
      <text x="564" y="130" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        x_k
      </text>
      <line x1="576" y1="126" x2="616" y2="98" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#tr-arr-ok)" />
      <circle cx="662" cy="84" r="4.8" fill="var(--ok)" />
      <text x="672" y="88" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Basin x*
      </text>
      <text x="646" y="136" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Radius Δ_k
      </text>
      <text x="613" y="182" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        ρ_k = actual / predicted drop adapts Δ_k cleanly!
      </text>
    </svg>
  );
}

function CauchyDoglegSteihaugSvg() {
  return (
    <svg
      viewBox="0 0 820 204"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Geometry of Cauchy point, Powell Dogleg piecewise linear arc, and exact Trust-Region Subproblem curve inside ball radius Delta"
    >
      <defs>
        <marker id="cd-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="cd-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="386" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Cauchy Point vs. Powell Dogleg (B_k ≻ 0)
      </text>
      <circle cx="176" cy="116" r="62" fill="var(--accent-soft)" fillOpacity="0.2" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="176" cy="116" r="4" fill="var(--text)" />
      <text x="168" y="112" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">0</text>
      <line x1="176" y1="116" x2="212" y2="104" stroke="var(--warn)" strokeWidth="2.3" markerEnd="url(#cd-arr-warn)" />
      <circle cx="212" cy="104" r="4" fill="var(--warn)" />
      <text x="220" y="96" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">p^U (Cauchy)</text>
      <circle cx="272" cy="156" r="4.5" fill="var(--purple)" />
      <text x="280" y="160" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--purple)">p^B = −B⁻¹g</text>
      <line x1="212" y1="104" x2="272" y2="156" stroke="var(--purple)" strokeWidth="1.3" strokeDasharray="3 3" />
      <line x1="212" y1="104" x2="233" y2="123" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#cd-arr-ok)" />
      <text x="242" y="128" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">p_DL</text>
      <text x="207" y="185" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Piecewise leg 0 → p^U → p^B approximates exact TRS curve
      </text>

      <rect x="420" y="10" width="386" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        B. Steihaug–CG: Matrix-Free Krylov + Negative Curvature
      </text>
      <rect x="444" y="54" width="338" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="613" y="75" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Only needs B·d products (O(nnz) — never factors B!)
      </text>
      <rect x="444" y="96" width="338" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
      <text x="613" y="117" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        2. If dᵀBd ≤ 0: stop CG &amp; ride d to ‖p + τd‖ = Δ_k
      </text>
      <rect x="444" y="138" width="338" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="613" y="159" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Guarantees ≥ Cauchy drop ⇒ global + superlinear!
      </text>
    </svg>
  );
}

export const trustRegionAndSelfConcordantNewtonTopic: Topic = {
  id: 'trust-region-and-self-concordant-newton',
  number: '7.1',
  title: 'Trust-Region Geometry, Self-Concordant Newton & Truncated Krylov',
  summary:
    'Why line-search Newton fails on indefinite or near-singular Hessians, Nesterov–Nemirovski Self-Concordant Newton affine invariance, exact Trust-Region Subproblem (TRS) KKT optimality and hard-case eigenvalues, and matrix-free Cauchy, Powell Dogleg, and Steihaug–CG methods.',
  status: 'ready',
  sections: [
    {
      id: 'trust-region-subproblem-and-self-concordance',
      number: '7.1.1',
      title: 'Trust-Region Subproblems, Hard-Case Eigenvalues & Self-Concordant Newton',
      depth: 'concept',
      summary:
        'Replacing brittle line search with quadratic model trust balls ‖p‖₂ ≤ Δ_k, deriving Nesterov–Nemirovski Self-Concordant affine invariance, and characterizing exact TRS optimality including the hard-case eigenvalue condition.',
      prerequisites: ['optim-04-gradients-linesearch', 'optim-03-kkt-sgd'],
      terms: [
        'Trust-Region Method',
        'Gain Ratio (ρ_k)',
        'Self-Concordant Function',
        'Newton Decrement',
        'Trust-Region Subproblem (TRS)',
        'Hard Case (Trust-Region)',
      ],
      slides: [
        {
          id: 'line-search-failure-vs-trust-region',
          title: 'When Line Search Breaks: Indefinite Hessians vs. Trust-Region Balls',
          subtitle:
            'Why computing direction −B_k⁻¹g_k before choosing step length fails at saddles—and how trusting a local quadratic model inside ‖p‖₂ ≤ Δ_k fixes both direction and scale simultaneously',
          tag: 'Basics · Trust-Region Intuition',
          fragments: 2,
          takeaway:
            'Line search fixes direction first and shrinks α; Trust-Region fixes step radius Δ_k first and bends the quadratic minimizer from Newton toward steepest descent whenever B_k is indefinite or ill-conditioned.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LineSearchVsTrustRegionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Hand-Traceable Indefinite Line-Search Failure
                    </div>
                    <MathFormula
                      tex="f(x_1, x_2) = \tfrac{1}{2}x_1^2 - \tfrac{1}{2}x_2^2 + \tfrac{1}{8}x_2^4, \quad x_0 = (0.20, 0.35)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="g_0 = (0.20, -0.329)" /> and{' '}
                      <MathFormula tex="H_0 = \mathrm{diag}(1.0, -0.816)" />. Pure Newton gives{' '}
                      <MathFormula tex="p_N = -H_0^{-1}g_0 = (-0.20, -0.403)" />, yielding{' '}
                      <MathFormula tex="g_0^T p_N = +0.092 &gt; 0" />—moving <strong>uphill</strong> toward the saddle!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Trust-Region Model &amp; Gain Ratio ρ_k
                    </div>
                    <MathFormula
                      tex="\min_{\|p\|_2 \le \Delta_k} m_k(p) = f_k + g_k^T p + \tfrac{1}{2} p^T B_k p, \quad \rho_k = \frac{f(x_k) - f(x_k + p_k)}{m_k(0) - m_k(p_k)}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="\rho_k &lt; 0.25" />, reject or shrink{' '}
                      <MathFormula tex="\Delta_{k+1} = 0.25\Delta_k" /> (model lied!). If{' '}
                      <MathFormula tex="\rho_k &gt; 0.75" /> and <MathFormula tex="\|p_k\| = \Delta_k" />, expand{' '}
                      <MathFormula tex="\Delta_{k+1} = \min(2\Delta_k, \Delta_{\max})" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the duality between line search and trust-region methods: line search commits to a single ray{' '}
                <MathFormula tex="p_k" /> and varies <MathFormula tex="\alpha \in (0, 1]" />; trust-region varies the
                radius <MathFormula tex="\Delta_k" />, which smoothly rotates <MathFormula tex="p_k(\Delta_k)" /> from
                the Cauchy steepest-descent ray (<MathFormula tex="\Delta_k \to 0" />) to the full Newton step (
                <MathFormula tex="\Delta_k \ge \|B_k^{-1} g_k\|" />) and remains completely well-defined even when{' '}
                <MathFormula tex="B_k" /> is singular or indefinite!
              </p>
            </>
          ),
          references: [
            {
              label: 'Numerical Optimization (Chapter 4: Trust-Region Methods)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'self-concordant-newton-theory',
          title: 'Nesterov–Nemirovski Self-Concordant Newton & Affine Invariance',
          subtitle:
            'Why classical Newton convergence depends on unknown Lipschitz constants—and how Self-Concordance yields coordinate-free universal bounds',
          tag: 'Formal Theory · Self-Concordance',
          fragments: 2,
          takeaway:
            'Self-concordance bounds |f‴(x)[h,h,h]| ≤ 2(f″(x)[h,h])^{3/2}, making Newton’s method affine-invariant and giving an exact universal quadratic-convergence threshold λ(x) ≤ 1/4.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Nesterov–Nemirovski Self-Concordance &amp; Newton Decrement λ(x)
                </div>
                <MathFormula
                  tex="\big|f'''(x)[h, h, h]\big| \;\le\; 2\,\big(h^T \nabla^2 f(x) h\big)^{3/2}, \qquad \lambda(x) \;=\; \sqrt{\nabla f(x)^T \big(\nabla^2 f(x)\big)^{-1} \nabla f(x)}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Both the third-derivative inequality and the <strong>Newton decrement</strong>{' '}
                  <MathFormula tex="\lambda(x) = \|p_N\|_{\nabla^2 f(x)}" /> are completely{' '}
                  <strong>affine-invariant</strong>: replacing <MathFormula tex="x \mapsto Ay + b" /> leaves every
                  Newton iterate and <MathFormula tex="\lambda(x)" /> unchanged—even on ill-conditioned{' '}
                  <MathFormula tex="\kappa = 10^{12}" /> log-barriers!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Damped Phase (λ(x) &gt; η ≈ 1/4)
                    </div>
                    <MathFormula
                      tex="x_{k+1} = x_k - \frac{1}{1 + \lambda(x_k)}\big(\nabla^2 f(x_k)\big)^{-1}\nabla f(x_k)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Guarantees a universal per-step objective drop{' '}
                      <MathFormula tex="f(x_{k+1}) \le f(x_k) - (\lambda - \ln(1 + \lambda))" /> without needing any
                      line search or Lipschitz constant <MathFormula tex="L" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Quadratic Phase (λ(x) ≤ 1/4)
                    </div>
                    <MathFormula
                      tex="\alpha_k = 1 \implies \lambda(x_{k+1}) \le 2\,\lambda(x_k)^2, \quad f(x_k) - f^* \le \lambda(x_k)^2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Once <MathFormula tex="\lambda(x_k) \le 1/4" />, pure unit Newton steps converge quadratically:
                      <MathFormula tex="5\text{–}6" /> steps suffice to hit machine precision{' '}
                      <MathFormula tex="10^{-15}" /> (the theoretical engine behind Ch 3 &amp; Ch 5 Interior-Point
                      Method barriers <MathFormula tex="-\sum \ln x_i" />!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does a linear rescaling <MathFormula tex="x_1 \mapsto 10^6 x_1" /> ruin fixed-step Gradient Descent
                yet leave Newton’s method untouched? Because <MathFormula tex="\nabla^2 f" /> rescales as{' '}
                <MathFormula tex="A^T \nabla^2 f A" /> while <MathFormula tex="\nabla f" /> rescales as{' '}
                <MathFormula tex="A^T \nabla f" />, so <MathFormula tex="A^{-1}" /> cancels in{' '}
                <MathFormula tex="(\nabla^2 f)^{-1}\nabla f" />. Self-concordance formalizes this invariance to prove
                polynomial complexity of Interior-Point Methods without any condition-number assumptions!
              </p>
            </>
          ),
          references: [
            {
              label: 'Interior-Point Polynomial Algorithms in Convex Programming',
              authors: 'Nesterov, Y. & Nemirovski, A.',
              venue: 'SIAM Studies in Applied Mathematics',
              year: 1994,
            },
          ],
        },
        {
          id: 'trs-exact-optimality-hard-case',
          title: 'Exact Trust-Region Optimality (Moré–Sorensen) & The Hard Case',
          subtitle:
            'Necessary and sufficient global optimality conditions for a potentially non-convex quadratic inside ‖p‖₂ ≤ Δ_k',
          tag: 'Formal Theory · TRS KKT & Eigenvalues',
          fragments: 1,
          takeaway:
            'Remarkably, even when B_k is indefinite (non-convex!), p* is a global TRS minimizer iff (B_k + λI)p* = −g_k with B_k + λI ≽ 0, λ ≥ 0, and λ(Δ_k − ‖p*‖₂) = 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Exact Global Optimality of the Trust-Region Subproblem (TRS)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Necessary & sufficient conditions (Gay 1981 / Sorensen 1982)',
                    tex: '(B_k + \\lambda I)\\,p^* = -g_k, \\qquad B_k + \\lambda I \\succeq 0, \\qquad \\lambda \\ge 0, \\qquad \\lambda(\\Delta_k - \\|p^*\\|_2) = 0',
                    note: 'Despite non-convexity when λ_min(B_k) < 0, strong duality holds for a single quadratic ball constraint! Shifting B_k + λI ≽ 0 guarantees convexity of the shifted Lagrangian.',
                  },
                  {
                    label: 'Easy Case: g_k has nonzero projection onto v_min',
                    tex: 'p(\\lambda) = -\\sum_{j=1}^d \\frac{v_j^T g_k}{\\lambda_j + \\lambda} v_j \\;\\xrightarrow{\\lambda \\to -\\lambda_1^+}\\; \\infty \\implies \\exists!\\, \\lambda^* > \\max(0, -\\lambda_1) : \\|p(\\lambda^*)\\|_2 = \\Delta_k',
                    note: 'Whenever v₁ᵀg_k ≠ 0, ‖p(λ)‖₂ blows up to ∞ as λ approaches −λ₁ from above, so 1D secular root-finding finds λ* in 3–5 Newton steps.',
                  },
                  {
                    label: 'Hard Case: g_k ⊥ v_min (orthogonal to minimum eigenspace)',
                    tex: 'v_1^T g_k = 0 \\;\\text{ and }\\; \\Big\\|\\sum_{\\lambda_j > \\lambda_1} \\frac{v_j^T g_k}{\\lambda_j - \\lambda_1} v_j\\Big\\|_2 < \\Delta_k \\implies \\lambda^* = -\\lambda_1, \\quad p^* = p_\\parallel + \\alpha v_1',
                    note: 'Because v₁ᵀg_k = 0, p(λ) stays strictly inside the ball as λ → −λ₁! You must add α v₁ along the nullspace of (B_k − λ₁I) so ‖p*‖₂ = Δ_k!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    Why the Hard Case Matters Physically
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    At a symmetric ridge where <MathFormula tex="g_k" /> happens to lie purely perpendicular to the
                    downward saddle eigenvector <MathFormula tex="v_1" /> (for example <MathFormula tex="g_k = (2, 0)" />{' '}
                    on <MathFormula tex="B_k = \mathrm{diag}(4, -1)" /> with <MathFormula tex="\Delta_k = 1.0" />),
                    ignoring <MathFormula tex="v_1" /> gives <MathFormula tex="p = (-0.4, 0)" /> inside the ball—missing
                    the free <MathFormula tex="-\frac{1}{2}\alpha^2" /> drop gained by adding{' '}
                    <MathFormula tex="\alpha v_1 = (0, \pm\sqrt{1 - 0.16})" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how rare and instructive the TRS optimality theorem is: most non-convex quadratic programs are
                NP-hard, yet a quadratic over a single Euclidean ball has <strong>zero duality gap</strong> (via the
                S-lemma). Production small-to-medium solvers like Moré–Sorensen compute exact Cholesky factors of{' '}
                <MathFormula tex="B_k + \lambda I" /> in 3–5 safeguarded Newton steps on{' '}
                <MathFormula tex="1/\|p(\lambda)\|_2 - 1/\Delta_k = 0" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Computing a Trust Region Step',
              authors: 'Moré, J. J. & Sorensen, D. C.',
              venue: 'SIAM Journal on Scientific and Statistical Computing, 4(3), pp. 553–572',
              year: 1983,
            },
          ],
        },
        {
          id: 'check-trs-hard-case-self-concordant',
          title: 'Diagnostic Check: Self-Concordant Newton & TRS Hard Case',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'In the TRS Hard Case (v₁ᵀg_k = 0 and ‖p_∥‖₂ < Δ_k), optimality sets λ* = −λ₁ and augments p_∥ with αv₁ to reach the boundary ‖p*‖₂ = Δ_k and harvest negative curvature.',
          visual: (
            <CheckQuestion
              scenario="You are solving the Trust-Region Subproblem min_{‖p‖₂ ≤ Δ = 1.0} gᵀp + ½pᵀBp with g = (2, 0)ᵀ and indefinite Hessian B = diag(4, −1). Note that v_min = (0, 1)ᵀ satisfies v_minᵀ g = 0, and along x₁ at λ = −λ_min = 1 the orthogonal component gives p_∥ = (−2 / (4 + 1), 0)ᵀ = (−0.4, 0)ᵀ with ‖p_∥‖₂ = 0.4 < 1.0."
              prompt="Which step p* satisfies the exact Moré–Sorensen global optimality conditions for this Hard Case?"
              options={[
                {
                  id: 'a',
                  label: 'Keep λ = 0 and take the unconstrained inverse p = −B⁻¹g = (−0.5, 0)ᵀ since ‖p‖₂ = 0.5 < 1.0',
                  detail: 'At λ = 0, B + λI = diag(4, −1) is NOT positive semidefinite, violating B + λI ≽ 0; moving along x₂ lowers m(p) by −0.5x₂².',
                },
                {
                  id: 'b',
                  label: 'Shrink trust radius Δ to 0.4 so that p_∥ lies on the boundary and discard v_min',
                  detail: 'Shrinking Δ artificially discards available negative-curvature descent along v_min.',
                },
                {
                  id: 'c',
                  label: 'Set λ* = −λ_min = 1 (making B + λ*I = diag(5, 0) ≽ 0) and add α v_min = (0, ±√0.84)ᵀ so p* = (−0.4, ±0.917)ᵀ hits ‖p*‖₂ = 1.0',
                  detail: 'Exact Hard Case construction: B + λ*I ≽ 0, (B + λ*I)p* = −g, λ* > 0, and ‖p*‖₂ = √(0.16 + 0.84) = 1.0.',
                },
                {
                  id: 'd',
                  label: 'Reject the trust-region model because g ⊥ v_min implies the objective is locally flat',
                  detail: 'g ⊥ v_min only means linear slope along v_min is zero; quadratic curvature −1 along v_min still drops m(p)!',
                },
              ]}
              correctId="c"
              explanation="When v_minᵀ g = 0 and the shifted solution p_∥ at λ = −λ_min stays strictly inside the ball (‖p_∥‖₂ = 0.4 < Δ), we are in the TRS Hard Case. Adding α v_min (which lies in the nullspace of B − λ_min I) reaches the boundary ‖p*‖₂ = 1.0 and captures the full −½α² negative-curvature drop."
            />
          ),
          notes: (
            <>
              <p>
                Verify the model reduction yourself: <MathFormula tex="m(-0.4, 0) = -0.8 + 0.32 = -0.48" />, whereas{' '}
                <MathFormula tex="m(-0.4, \sqrt{0.84}) = -0.48 - \frac{1}{2}(0.84) = -0.90" /> — nearly double the
                reduction!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cauchy-dogleg-and-steihaug-cg',
      number: '7.1.2',
      title: 'Cauchy Point, Powell Dogleg & Steihaug–CG Truncated Newton',
      depth: 'mechanism',
      summary:
        'Practical O(d)–O(nnz) trust-region subproblem solvers: the Cauchy Point global convergence guarantee, Powell’s Dogleg piecewise trajectory for positive-definite models, Steihaug–Toint Truncated CG for matrix-free indefinite Hessians, and deep-net vs. sparse bundle-adjustment trade-offs.',
      prerequisites: ['trust-region-subproblem-and-self-concordance'],
      terms: [
        'Cauchy Point',
        'Powell Dogleg Method',
        'Steihaug–Toint Truncated Conjugate Gradient (Steihaug–CG)',
        'Eisenstat–Walker Inexact Newton',
        'Hessian-Vector Product (Hv)',
      ],
      slides: [
        {
          id: 'cauchy-point-and-powell-dogleg',
          title: 'Cauchy Point & Powell Dogleg: Cheap Subspace Approximations',
          subtitle:
            'Trading exact O(d³) Moré–Sorensen Cholesky sweeps for O(d) Cauchy guarantees and 1-factorization Dogleg arcs',
          tag: 'Mechanism · Cauchy & Dogleg',
          fragments: 2,
          takeaway:
            'Any TRS solver that beats the Cauchy Point inherits global convergence to ∇f = 0; Powell’s Dogleg bends from the Cauchy point toward −B_k⁻¹g_k in a single Cholesky solve when B_k ≻ 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CauchyDoglegSteihaugSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Closed-Form Cauchy Point p_k^C
                    </div>
                    <MathFormula
                      tex="p_k^C = -\tau_k \frac{\Delta_k}{\|g_k\|_2} g_k, \qquad \tau_k = \begin{cases} 1 & \text{if } g_k^T B_k g_k \le 0 \\ \min\!\left(1,\, \frac{\|g_k\|_2^3}{\Delta_k \, g_k^T B_k g_k}\right) & \text{otherwise} \end{cases}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Minimizes <MathFormula tex="m_k(p)" /> along <MathFormula tex="-g_k" /> inside{' '}
                      <MathFormula tex="\Delta_k" />, guaranteeing model drop{' '}
                      <MathFormula tex="\ge \frac{1}{2}\|g_k\|\min(\Delta_k, \|g_k\|/\|B_k\|)" />—enough to prove
                      global convergence!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Powell’s Dogleg Trajectory (B_k ≻ 0)
                    </div>
                    <MathFormula
                      tex="p^U = -\frac{g_k^T g_k}{g_k^T B_k g_k} g_k, \quad p^B = -B_k^{-1}g_k, \quad p(\tau) = p^U + (\tau - 1)(p^B - p^U)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Wait: why does Dogleg work without tuning <MathFormula tex="\lambda" />? Because{' '}
                      <MathFormula tex="\|p(\tau)\|_2" /> grows monotonically along <MathFormula tex="0 \to p^U \to p^B" />,
                      so solving one scalar quadratic gives the exact boundary crossing whenever{' '}
                      <MathFormula tex="\|p^B\|_2 &gt; \Delta_k" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the one strict limitation of <strong>Powell’s Dogleg</strong>: it assumes{' '}
                <MathFormula tex="B_k \succ 0" /> (e.g., Gauss–Newton <MathFormula tex="J^T J + \epsilon I" /> or BFGS),
                so <MathFormula tex="p^B = -B_k^{-1} g_k" /> is guaranteed to be a descent direction. When{' '}
                <MathFormula tex="B_k" /> can be indefinite or <MathFormula tex="d &gt; 10^5" /> makes even a single
                Cholesky factorization prohibitive, we switch to <strong>Steihaug–CG</strong>!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Hybrid Method for Nonlinear Equations (Powell Dogleg)',
              authors: 'Powell, M. J. D.',
              venue: 'Numerical Methods for Nonlinear Algebraic Equations, Gordon & Breach',
              year: 1970,
            },
          ],
        },
        {
          id: 'steihaug-cg-truncated-newton',
          title: 'Steihaug–CG Truncated Newton: Matrix-Free Krylov & Negative Curvature',
          subtitle:
            'Solving high-dimensional Trust-Region Subproblems using only Hessian-vector products Hv and clean negative-curvature exits',
          tag: 'Mechanism · Steihaug–CG',
          fragments: 1,
          takeaway:
            'Steihaug–CG starts at p₀ = 0 (so every CG step increases ‖p‖ monotonically and decreases m_k(p)), exiting to the ball boundary whenever dᵀBd ≤ 0 or ‖p‖ ≥ Δ_k.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Steihaug–Toint Truncated Conjugate Gradient (Matrix-Free TRS)"
                filename="steihaug_cg.py"
                language="python"
                code={STEIHAUG_CG_CODE}
                steps={[
                  {
                    title: 'Initialize inside trust ball at p₀ = 0',
                    lines: [1, 2, 3, 4, 5, 6],
                    tag: 'Cauchy on Iter 1',
                    explanation:
                      'Starting from p₀ = 0 with d₀ = −g ensures the very first CG step recovers the exact Cauchy point (unless clipped at Δ_k)—locking in global convergence automatically.',
                  },
                  {
                    title: 'Detect negative curvature dᵀBd ≤ 0 via single Hv',
                    lines: [9, 10, 11, 12, 13],
                    tag: 'Indefinite Safe Exit',
                    explanation:
                      'In neural nets or non-convex physics, hess_vec(d) runs via automatic differentiation (Pearlmutter trick) in O(1) backprop cost. If curv <= 0, m_k(p + τd) drops unboundedly—ride +d directly to ‖p + τd‖₂ = Δ_k!',
                  },
                  {
                    title: 'Clip boundary crossings & Eisenstat–Walker stopping',
                    lines: [15, 16, 17, 18, 19, 21, 22, 23],
                    tag: 'Superlinear Termination',
                    explanation:
                      'Because CG iterates satisfy ‖p_0‖ < ‖p_1‖ < ‖p_2‖…, once CG leaves Δ_k it never re-enters; clipping to the sphere and stopping at ‖r‖ ≤ min(0.5, √‖g‖)‖g‖ preserves superlinear local speed!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                    Why ‖p_j‖₂ Increases Monotonically in CG from p₀ = 0
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    By Steihaug’s lemma (1983), as long as <MathFormula tex="d_i^T B d_i &gt; 0" /> for all{' '}
                    <MathFormula tex="i &lt; j" />, every CG step satisfies{' '}
                    <MathFormula tex="p_j^T d_j &gt; 0" />—so <MathFormula tex="\|p_{j+1}\|_2 &gt; \|p_j\|_2" /> strictly!
                    Thus, the trajectory crosses the sphere <MathFormula tex="\|p\|_2 = \Delta_k" /> at most once.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the computational elegance of <strong>Eisenstat–Walker</strong> inexact stopping:{' '}
                <MathFormula tex="\|r_j\| \le \min(0.5, \sqrt{\|g_k\|})\|g_k\|" />. Far from the solution when{' '}
                <MathFormula tex="\|g_k\|" /> is large, CG exits in 2–4 <MathFormula tex="Hv" /> products (avoiding
                over-solving an inaccurate local quadratic); close to <MathFormula tex="x^*" /> as{' '}
                <MathFormula tex="\|g_k\| \to 0" />, the forcing term shrinks as <MathFormula tex="\|g_k\|^{1/2}" />,
                unlocking superlinear convergence of order <MathFormula tex="1.5" /> (or quadratic if{' '}
                <MathFormula tex="\|g_k\|" />)!
              </p>
            </>
          ),
          references: [
            {
              label: 'The Conjugate Gradient Method and Trust Regions in Large Scale Optimization',
              authors: 'Steihaug, T.',
              venue: 'SIAM Journal on Numerical Analysis, 20(3), pp. 626–637',
              year: 1983,
            },
          ],
        },
        {
          id: 'indefinite-hessians-deep-nets-vs-slam',
          title: 'Deep Trade-Offs: Indefinite Hessians in Deep Nets vs. SLAM Jacobians',
          subtitle:
            'Why Steihaug–CG / K-FAC struggle on noisy non-convex LLM pretraining yet dominate deterministic physics, PDEs, and bundle adjustment',
          tag: 'Trade-Offs · Geometry vs. Noise',
          fragments: 2,
          takeaway:
            'Non-convex deep nets mix stochastic Hv noise with massive saddle proliferation and poorly scaled eigenvalues; deterministic SLAM / bundle adjustment features structured sparse PSD JᵀJ curvature where LM / Dogleg excels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Non-Convex Deep Nets: Why Truncated Newton Stalls
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In mini-batch deep nets: (1) noisy <MathFormula tex="H_{\mathcal{B}} d" /> across small batches
                      flips negative-curvature triggers spuriously; (2) full-batch <MathFormula tex="Hv" /> costs{' '}
                      <MathFormula tex="10\text{–}20\times" /> a gradient pass per outer step; (3) extreme bulk+outlier
                      spectra make CG stall without preconditioning (Martens 2010 Hessian-Free needed Gauss–Newton{' '}
                      <MathFormula tex="G" /> + Tikhonov damping just to stabilize!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Bundle Adjustment &amp; SLAM: Why Second-Order Dominates
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In 3D visual SLAM / robotics state estimation, reprojection residuals{' '}
                      <MathFormula tex="r_i(x)" /> are deterministic, smooth, and bipartite-sparse (cameras{' '}
                      <MathFormula tex="\leftrightarrow" /> 3D landmarks). Here <MathFormula tex="J^T J + \lambda I" />{' '}
                      is exact PSD, Schur-complement elimination shrinks variables by <MathFormula tex="10\times" />, and
                      LM / Dogleg hits <MathFormula tex="10^{-10}" /> accuracy in <MathFormula tex="5\text{–}15" /> steps!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Damping λ Stiffness vs. Slow Progress">
                In trust-region or Levenberg–Marquardt loops, setting initial <MathFormula tex="\Delta_0" /> too tiny
                (or <MathFormula tex="\lambda_0" /> too huge, e.g. <MathFormula tex="10^6" />) turns every step into an
                infinitesimal steepest-descent crawl along <MathFormula tex="-g_k" />, losing all second-order speed.
                Conversely, <MathFormula tex="\lambda \to 0" /> on rank-deficient SLAM gauges (unfixed 6-DoF global pose)
                causes singular linear solves unless gauge freedom is fixed or <MathFormula tex="\lambda_{\min} \ge 10^{-8}" />!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the bright dividing line in engineering practice: when objectives are deterministic sums of
                squared geometric/physical residuals (SLAM, calibration, PDE inverse problems, trajectory optimization),
                trust-region Newton / Levenberg–Marquardt outperforms first-order AdamW/GD by{' '}
                <MathFormula tex="100\times\text{–}1000\times" />. When objectives are noisy trillion-token expectations,
                Ch 8’s diagonal/spectral first-order optimizers win!
              </p>
            </>
          ),
        },
        {
          id: 'check-cauchy-dogleg-steihaug',
          title: 'Diagnostic Check: Cauchy, Dogleg & Steihaug–CG Mechanics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Steihaug–CG handles indefinite Hessians matrix-free using Hv products by riding negative-curvature directions (dᵀBd ≤ 0) straight to the trust-region sphere ‖p‖₂ = Δ_k.',
          visual: (
            <CheckQuestion
              scenario="You are minimizing a 500,000-variable non-convex physics inverse problem inside trust radius Δ_k = 0.50. Forming or Cholesky-factoring the 500k × 500k Hessian B_k is impossible in RAM, and B_k is known to have negative eigenvalues near saddle regions."
              prompt="Which TRS solver strategy is valid, matrix-free, and guaranteed to exploit negative curvature safely?"
              options={[
                {
                  id: 'a',
                  label: 'Steihaug–Toint Truncated CG using Hessian-vector products B_k d: if d_jᵀ B_k d_j ≤ 0, stop CG and step forward along d_j to ‖p_j + τ d_j‖₂ = Δ_k',
                  detail: 'Uses O(nnz) Hv products, starts at p₀ = 0 (capturing Cauchy decrease on step 1), and converts negative curvature into a boundary descent step.',
                },
                {
                  id: 'b',
                  label: 'Powell’s Dogleg using p^B = −B_k⁻¹ g_k computed by dense Cholesky factorization',
                  detail: 'Cholesky factorization fails both in memory (500k × 500k) and mathematically whenever B_k is indefinite.',
                },
                {
                  id: 'c',
                  label: 'Standard Conjugate Gradient running to convergence regardless of d_jᵀ B_k d_j sign',
                  detail: 'Unmodified CG divides by dᵀBd ≤ 0, producing NaN or moving uphill to maximize the quadratic along negative eigenvalues.',
                },
                {
                  id: 'd',
                  label: 'Pure Cauchy Point with Δ_k fixed to 10⁻⁹ forever',
                  detail: 'Fixed tiny Δ_k loses all superlinear convergence and crawls at O(1/ε²) first-order speed.',
                },
              ]}
              correctId="a"
              explanation="Steihaug–CG solves the Trust-Region Subproblem matrix-free via Hessian-vector products. Because CG iterates start from 0 and increase monotonically in norm, detecting dᵀBd ≤ 0 lets Steihaug–CG step directly along d to the trust-region sphere ‖p‖₂ = Δ_k while preserving global + superlinear convergence."
            />
          ),
          notes: (
            <>
              <p>
                Keep the division of labor straight: <strong>Powell Dogleg</strong> needs <MathFormula tex="B_k \succ 0" />{' '}
                and one solve <MathFormula tex="B_k^{-1}g_k" />; <strong>Steihaug–CG</strong> works for any symmetric{' '}
                <MathFormula tex="B_k" /> (even indefinite!) with zero matrix factorizations.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
