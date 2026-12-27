import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

const FISTA_RESTART_CODE = `def fista_adaptive_restart(grad_f, prox_g, x0, L, max_iters=200):
    x = x_prev = y = x0.copy()
    t = 1.0
    eta = 1.0 / L

    for _ in range(max_iters):
        # 1. Forward-backward split: O(d) gradient + cheap single-block proximal
        x_next = prox_g(y - eta * grad_f(y), eta)

        # 2. O'Donoghue-Candes gradient-momentum adaptive restart test
        if dot(y - x_next, x_next - x) > 0.0:
            t_next = 1.0          # Kill stale inertia when gradient opposes step!
            y_next = x_next.copy()
        else:
            t_next = 0.5 * (1.0 + sqrt(1.0 + 4.0 * t * t))
            beta = (t - 1.0) / t_next
            y_next = x_next + beta * (x_next - x)

        x_prev, x, y, t = x, x_next, y_next, t_next
    return x`;

function ForwardBackwardSplitSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of monolithic KKT Hessian factorization costing O(d^3) versus forward-backward proximal splitting costing O(d) per step"
    >
      <defs>
        <marker id="fb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Monolithic KKT / Interior-Point Solve
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        Couples f(x) + g(x) inside one giant linear system per step
      </text>
      <rect x="52" y="68" width="310" height="58" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="207" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Factor Dense / Coupled KKT Matrix
      </text>
      <text x="207" y="112" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        O(d³) FLOPs, O(d²) RAM — dies at d = 10⁵!
      </text>
      <text x="207" y="156" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Cannot easily handle nonsmooth ‖x‖₁ or ‖X‖_* directly
      </text>
      <text x="207" y="176" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        100×–10,000× slower per step on sparse ML
      </text>

      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Operator Splitting: Forward ∇f + Backward prox_g
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        Exploits structure separately: cheap matvec + elementwise shrink
      </text>
      <rect x="444" y="72" width="144" height="56" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="516" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Forward ∇f
      </text>
      <text x="516" y="114" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        y − η∇f(y) : O(nnz)
      </text>

      <line x1="588" y1="100" x2="626" y2="100" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fb-arr)" />

      <rect x="630" y="72" width="152" height="56" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="706" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Backward prox_g
      </text>
      <text x="706" y="114" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (I + η∂g)⁻¹ : O(d)
      </text>

      <text x="613" y="156" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Zero matrix inversions; produces exact 0 sparsity!
      </text>
      <text x="613" y="176" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        FISTA reaches O(1/k²) rate with 1 vector momentum!
      </text>
    </svg>
  );
}

function FrankWolfeVsPgdSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Projected Gradient Descent stepping outside and projecting via O(n^3) SVD versus Frank-Wolfe stepping strictly inside toward Linear Minimization Oracle atom vertices"
    >
      <defs>
        <marker id="fw-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fw-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Projected GD: Step Out → Expensive Projection Π_C
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        Requires full O(n³) SVD on nuclear-norm balls every step
      </text>
      <polygon points="207,68 122,122 207,172 292,122" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <circle cx="170" cy="134" r="4.5" fill="var(--accent)" />
      <line x1="170" y1="134" x2="110" y2="78" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" />
      <line x1="110" y1="78" x2="152" y2="103" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#fw-arr-warn)" />
      <text x="108" y="70" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">x_k − η∇f (outside!)</text>
      <text x="207" y="188" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Π_C bottleneck: full SVD or quadratic program
      </text>

      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Frank–Wolfe: Projection-Free LMO s_k ∈ argmin ⟨∇f, s⟩
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        Convex combinations (1−γ)x_k + γs_k stay feasible automatically
      </text>
      <polygon points="613,68 528,122 613,172 698,122" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <circle cx="576" cy="134" r="4.5" fill="var(--accent)" />
      <circle cx="613" cy="68" r="5" fill="var(--purple)" />
      <line x1="576" y1="134" x2="613" y2="68" stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 2" />
      <line x1="576" y1="134" x2="594" y2="102" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#fw-arr-ok)" />
      <text x="624" y="72" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">s_k (LMO vertex)</text>
      <text x="613" y="188" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Rank-1 top SVD only + free duality gap g_FW!
      </text>
    </svg>
  );
}

export const proximalGradientFistaAndFrankWolfeTopic: Topic = {
  id: 'proximal-gradient-fista-and-frank-wolfe',
  number: '6.1',
  title: 'Composite Splitting, Proximal Gradient (ISTA/FISTA) & Frank–Wolfe',
  summary:
    'Splitting nonsmooth composite objectives f(x) + g(x) when single-block proximals or linear minimization oracles are 100×–10,000× cheaper than full KKT factorizations: maximal monotone operators and resolvents J_{λA} = (I + λA)⁻¹, ISTA vs. Beck–Teboulle FISTA O(1/k²) and O’Donoghue–Candès adaptive restarts, Frank–Wolfe conditional gradient, Away-Step linear convergence, and rank-1 SVD matrix completion.',
  status: 'ready',
  sections: [
    {
      id: 'monotone-operators-resolvents-fista',
      number: '6.1.1',
      title: 'Monotone Operators, Resolvents & Proximal Gradient (ISTA / FISTA)',
      depth: 'concept',
      summary:
        'Why composite splitting avoids O(d³) KKT solves, formalizing maximal monotone operators and firmly non-expansive resolvents, and contrasting ISTA against Beck–Teboulle FISTA O(1/k²) and adaptive-restart oscillations.',
      prerequisites: ['optim-01-convexity', 'optim-03-kkt-sgd'],
      terms: [
        'Composite Optimization',
        'Maximal Monotone Operator',
        'Resolvent Operator',
        'Iterative Shrinkage-Thresholding Algorithm (ISTA)',
        'Fast ISTA (FISTA)',
        'Adaptive Restart',
      ],
      slides: [
        {
          id: 'why-split-composite-objectives',
          title: 'Why Split f(x) + g(x)? Escaping Full KKT Factorizations',
          subtitle:
            'Decomposing smooth data-fit f(x) and nonsmooth structure g(x) into O(d) iterations that beat monolithic KKT solves by 100×–10,000×',
          tag: 'Basics · Composite Splitting',
          fragments: 2,
          takeaway:
            'Evaluating ∇f(x) and a single-block proximal operator prox_{ηg} avoids O(d³) KKT Hessian factorizations while handling nonsmooth regularizers like ‖x‖₁ exactly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ForwardBackwardSplitSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Hand-Traceable 1D Lasso Step
                    </div>
                    <MathFormula
                      tex="\min_{x \in \mathbb{R}} \; \underbrace{\tfrac{1}{2}(x - 3)^2}_{f(x)} + \underbrace{2|x|}_{g(x)}, \qquad x_0 = 4.0, \; \eta = 0.5"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Forward step: <MathFormula tex="v = x_0 - \eta \nabla f(x_0) = 4.0 - 0.5(1.0) = 3.5" />.
                      Backward soft-threshold with <MathFormula tex="\eta\lambda = 1.0" />:{' '}
                      <MathFormula tex="x_1 = \mathcal{S}_{1.0}(3.5) = 2.5" /> (hitting <MathFormula tex="x^* = 1.0" />{' '}
                      cleanly—or exact <MathFormula tex="0" /> whenever <MathFormula tex="|v| \le 1.0" />!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. When Splitting Beats Conic IPMs by 100×+
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="d = 10^6" /> genomic or recommender features, forming and Cholesky-factoring{' '}
                      <MathFormula tex="A^T A + D" /> takes gigabytes and minutes. Forward–backward splitting only
                      multiplies sparse <MathFormula tex="A x" /> and <MathFormula tex="A^T r" /> plus elementwise{' '}
                      <code>max(|v| - τ, 0)</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the unifying design rule of Chapter 6: whenever your objective decomposes as{' '}
                <MathFormula tex="\min_x f(x) + g(x)" /> (smooth + nonsmooth) or{' '}
                <MathFormula tex="\min_{x,z} f(x) + g(z) \text{ s.t. } Ax + Bz = c" />, never pay for a coupled global
                factorization if each piece individually has an <MathFormula tex="O(d)" /> gradient, closed-form
                proximal, or fast linear oracle!
              </p>
            </>
          ),
          references: [
            {
              label: 'Proximal Algorithms',
              authors: 'Parikh, N. & Boyd, S.',
              venue: 'Foundations and Trends in Optimization, 1(3)',
              year: 2014,
            },
          ],
        },
        {
          id: 'monotone-operators-and-resolvents',
          title: 'Maximal Monotone Operators & Resolvents J_{λA} = (I + λA)⁻¹',
          subtitle:
            'Unifying subdifferentials, KKT saddle points, and proximal mappings as fixed points of firmly non-expansive operators',
          tag: 'Formal Theory · Monotone Operators',
          fragments: 1,
          takeaway:
            'Every convex subdifferential ∂g and convex-concave KKT saddle map is maximally monotone; its resolvent J_{λA} = (I + λA)⁻¹ is always single-valued, firmly non-expansive, and equals prox_{λg} when A = ∂g.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="From Maximal Monotonicity to the Proximal Resolvent Identity"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define Monotone & Maximal Monotone Set-Valued Operators',
                    tex: '\\langle u - v,\\, x - y \\rangle \\ge 0 \\quad \\forall u \\in A(x),\\; v \\in A(y)',
                    note: 'Generalizes scalar nondecreasing functions! Both ∂g(x) (convex subdifferential) and KKT saddle operator (∂f, −∂g*) + skew [0, Aᵀ; −A, 0] satisfy this!',
                  },
                  {
                    label: 'Minty’s Theorem & Firmly Non-Expansive Resolvent',
                    tex: 'J_{\\lambda A}(v) = (I + \\lambda A)^{-1}(v) \\quad \\Longrightarrow \\quad \\|J_{\\lambda A}(u) - J_{\\lambda A}(v)\\|_2^2 \\le \\langle u - v,\\, J_{\\lambda A}(u) - J_{\\lambda A}(v) \\rangle',
                    note: 'Maximal monotonicity guarantees (I + λA)⁻¹ is uniquely defined everywhere on ℝⁿ and strictly contracts distances!',
                  },
                  {
                    label: 'Specialize A = ∂g → Exact Proximal Operator',
                    tex: 'x = (I + \\lambda \\partial g)^{-1}(v) \\iff v - x \\in \\lambda \\partial g(x) \\iff x = \\arg\\min_z \\Big\\{ g(z) + \\frac{1}{2\\lambda}\\|z - v\\|_2^2 \\Big\\} = \\mathrm{prox}_{\\lambda g}(v)',
                    note: 'And solving 0 ∈ A(x*) + B(x*) turns into fixed-point iteration x* = J_{λB}(x* − λ A(x*)) (Forward–Backward)!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Why Firm Non-Expansiveness Matters
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Standard non-expansive maps (<MathFormula tex="\|Tu - Tv\| \le \|u - v\|" />) can cycle forever—like
                    a <MathFormula tex="90^\circ" /> rotation <MathFormula tex="T(x) = Rx" />! A{' '}
                    <strong>firmly non-expansive</strong> resolvent <MathFormula tex="J_{\lambda A}" /> satisfies{' '}
                    <MathFormula tex="\|J u - J v\|^2 + \|(I-J)u - (I-J)v\|^2 \le \|u - v\|^2" />, killing rotation
                    cycles and guaranteeing Picard convergence!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how operator theory unifies the entire second half of optimization: <strong>ISTA</strong> is
                forward–backward splitting <MathFormula tex="J_{\eta \partial g}(I - \eta \nabla f)" />;{' '}
                <strong>ADMM</strong> is Douglas–Rachford splitting on the dual monotone operator; and{' '}
                <strong>Chambolle–Pock PDHG</strong> is proximal-point iteration on the primal–dual KKT saddle operator!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Primer on Monotone Operator Methods',
              authors: 'Ryu, E. K. & Boyd, S.',
              venue: 'Applied and Computational Mathematics, 15(1)',
              year: 2016,
            },
          ],
        },
        {
          id: 'ista-fista-and-adaptive-restart',
          title: 'ISTA (O(1/k)) vs. Beck–Teboulle FISTA (O(1/k²)) & Adaptive Restart',
          subtitle:
            'Accelerating proximal gradient from O(1/k) to O(1/k²) via Nesterov extrapolation—and fixing momentum ripples with gradient restart',
          tag: 'Mechanism · FISTA & Restarts',
          fragments: 1,
          takeaway:
            'FISTA cuts composite error to O(L/k²) using inertial extrapolation y_k, but stale inertia causes oscillatory overshoot; O’Donoghue–Candès gradient restart resets t = 1 whenever ⟨y_k − x_{k+1}, x_{k+1} − x_k⟩ > 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Beck–Teboulle FISTA with O’Donoghue–Candès Adaptive Restart"
                filename="fista_restart.py"
                language="python"
                code={FISTA_RESTART_CODE}
                steps={[
                  {
                    title: '1. Forward–Backward step at extrapolated point y_k',
                    lines: [6, 7],
                    tag: 'Proximal Update',
                    explanation:
                      'Instead of evaluating ∇f at x_k (plain ISTA, O(1/k)), FISTA evaluates the gradient and proximal map at the momentum-extrapolated lookahead point y_k, achieving optimal O(L/k²) worst-case objective error.',
                  },
                  {
                    title: '2. Adaptive restart check kills oscillatory ripples',
                    lines: [9, 10, 11, 12, 13, 14, 15, 16],
                    tag: 'O’Donoghue–Candès (2015)',
                    explanation:
                      'Because t_k → k/2 grows indefinitely, β_k → 1 causes momentum overshoot ripples around strongly convex minima! Testing ⟨y_k − x_{k+1}, x_{k+1} − x_k⟩ > 0 detects misalignment with the composite gradient and resets t = 1, restoring linear-like monotonic decay without knowing μ!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Rate Comparison (L-Smooth f + Convex Nonsmooth g)
                  </div>
                  <MathFormula
                    tex="\text{ISTA: } F(x_k) - F^* \le \frac{L \|x_0 - x^*\|^2}{2k} \qquad \text{vs.} \qquad \text{FISTA: } F(x_k) - F^* \le \frac{2L \|x_0 - x^*\|^2}{(k + 1)^2}"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    To hit <MathFormula tex="\epsilon = 10^{-4}" />, ISTA needs <MathFormula tex="\sim 10^4" /> steps
                    while FISTA needs only <MathFormula tex="\sim 140" /> steps—and with adaptive restart on strongly
                    convex objectives, it drops to <MathFormula tex="O(\sqrt{\kappa}\log(1/\epsilon))" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="FISTA Is Not a Descent Method">
                Notice a famous surprise in production logs: unlike ISTA, vanilla <strong>FISTA</strong> is{' '}
                <em>not monotonically decreasing</em>—objective values <MathFormula tex="F(x_k)" /> routinely bounce upward
                during oscillatory ripples! Never abort FISTA on the first step where{' '}
                <MathFormula tex="F(x_{k+1}) &gt; F(x_k)" />; instead, trigger <strong>Adaptive Restart</strong>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Fast Iterative Shrinkage-Thresholding Algorithm for Linear Inverse Problems (FISTA)',
              authors: 'Beck, A. & Teboulle, M.',
              venue: 'SIAM Journal on Imaging Sciences, 2(1)',
              year: 2009,
            },
            {
              label: 'Adaptive Restart for Accelerated Gradient Schemes',
              authors: 'O’Donoghue, B. & Candès, E.',
              venue: 'Foundations of Computational Mathematics, 15(3)',
              year: 2015,
            },
          ],
        },
        {
          id: 'check-fista-monotone',
          title: 'Diagnostic Check: Resolvents, FISTA & Adaptive Restart',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Resolvents J_{λ∂g} = prox_{λg} are firmly non-expansive, FISTA accelerates composite splitting to O(1/k²), and adaptive gradient restart eliminates overshoot oscillations.',
          visual: (
            <CheckQuestion
              scenario="You run Beck–Teboulle FISTA on a large-scale Lasso regression problem ½‖Ax − b‖₂² + λ‖x‖₁. For the first 40 iterations objective drops rapidly, but from iterations 45 to 120 the error norm ripples up and down around the minimum instead of decaying smoothly."
              prompt="What causes these FISTA ripples, and what fix restores rapid monotonic convergence without knowing the strong-convexity constant μ?"
              options={[
                {
                  id: 'a',
                  label: 'Soft-thresholding breaks monotonicity of ∂‖x‖₁, so you must switch back to subgradient descent with η_k = 1/√k',
                  detail: '∂‖x‖₁ is maximally monotone and prox_{η‖·‖₁} is firmly non-expansive; subgradient descent at 1/√k is orders of magnitude slower.',
                },
                {
                  id: 'b',
                  label: 'The step size η = 1/L is too small and must be raised above 2/L to stabilize Nesterov momentum',
                  detail: 'Raising η above 2/L violates Lipschitz stability and causes immediate exponential divergence.',
                },
                {
                  id: 'c',
                  label: 'Growing inertia β_k → 1 causes momentum overshoot; checking ⟨y_k − x_{k+1}, x_{k+1} − x_k⟩ > 0 and restarting t_{k+1} = 1 clears stale momentum',
                  detail: 'O’Donoghue–Candès gradient restart resets inertia whenever the composite step turns uphill against momentum, giving linear-like decay.',
                },
                {
                  id: 'd',
                  label: 'FISTA requires solving a dense O(d³) KKT system every 10 steps to re-center the iterates',
                  detail: 'FISTA is completely Hessian-free and never requires KKT matrix factorizations.',
                },
              ]}
              correctId="c"
              explanation="In FISTA, β_k = (t_k − 1)/t_{k+1} approaches 1, creating an underdamped spring oscillation around the minimum. Triggering Adaptive Restart (resetting t = 1 whenever ⟨y_k − x_{k+1}, x_{k+1} − x_k⟩ > 0) critically damps the oscillation without estimating μ."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the gradient-alignment test <MathFormula tex="\langle y_k - x_{k+1}, x_{k+1} - x_k \rangle &gt; 0" />{' '}
                costs a single <MathFormula tex="O(d)" /> dot product—no extra objective or gradient evaluations!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'frank-wolfe-and-matrix-completion',
      number: '6.1.2',
      title: 'Frank–Wolfe (Conditional Gradient), Away-Steps & Low-Rank SVDs',
      depth: 'mechanism',
      summary:
        'Projection-free optimization via Linear Minimization Oracles (LMOs), automatic Frank–Wolfe duality gap certificates, why vanilla FW zig-zags at O(1/k) on polytope faces while Away-Step FW recovers linear convergence, and Staff-level Matrix Completion via rank-1 SVD updates.',
      prerequisites: ['monotone-operators-resolvents-fista'],
      terms: [
        'Frank–Wolfe (Conditional Gradient)',
        'Linear Minimization Oracle (LMO)',
        'Frank–Wolfe Gap',
        'Away-Step Frank–Wolfe (AFW)',
      ],
      slides: [
        {
          id: 'frank-wolfe-lmo-and-duality-gap',
          title: 'Frank–Wolfe (Conditional Gradient): Projection-Free LMO',
          subtitle:
            'Replacing expensive O(n³) Euclidean projections with a cheap Linear Minimization Oracle (LMO) and an exact stopping certificate',
          tag: 'Basics & Theory · Frank–Wolfe',
          fragments: 2,
          takeaway:
            'Frank–Wolfe steps toward an extreme atom s_k = argmin_{s ∈ C} ⟨∇f(x_k), s⟩ via convex combination, staying strictly feasible while computing a free primal-dual gap g_FW(x_k) ≥ f(x_k) − f*.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FrankWolfeVsPgdSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Frank–Wolfe Update &amp; O(1/k) Convergence
                    </div>
                    <MathFormula
                      tex="s_k \in \arg\min_{s \in \mathcal{C}} \langle \nabla f(x_k), s \rangle, \qquad x_{k+1} = (1 - \gamma_k) x_k + \gamma_k s_k \quad \left(\gamma_k = \frac{2}{k+2}\right)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="x_0 \in \mathcal{C}" /> and <MathFormula tex="s_k \in \mathcal{C}" />,
                      convexity of <MathFormula tex="\mathcal{C}" /> guarantees <MathFormula tex="x_{k+1} \in \mathcal{C}" />{' '}
                      forever! For <MathFormula tex="L" />-smooth <MathFormula tex="f" /> over compact{' '}
                      <MathFormula tex="\mathcal{C}" /> of diameter <MathFormula tex="D" />,{' '}
                      <MathFormula tex="f(x_k) - f^* \le \frac{2 L D^2}{k + 2}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Free Primal–Dual Certificate: The FW Gap
                    </div>
                    <MathFormula
                      tex="g_{\mathrm{FW}}(x_k) = \langle \nabla f(x_k),\, x_k - s_k \rangle = \max_{s \in \mathcal{C}} \langle \nabla f(x_k),\, x_k - s \rangle \ge f(x_k) - f^*"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      By convexity <MathFormula tex="f(x^*) \ge f(x_k) + \langle \nabla f(x_k), x^* - x_k \rangle" />,
                      the LMO dot product gives a <strong>rigorous upper bound</strong> on suboptimality at zero extra
                      cost!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Frank–Wolfe</strong> shines whenever linear optimization is orders of magnitude faster
                than quadratic projection: over the Birkhoff polytope (doubly stochastic matrices), projection is an{' '}
                <MathFormula tex="O(n^3)" /> QP whereas LMO is the Hungarian/Jonker–Volgenant bipartite matching; over the
                trace/nuclear-norm ball, projection needs a full SVD while LMO only needs the top singular pair!
              </p>
            </>
          ),
          references: [
            {
              label: 'Revisiting Frank–Wolfe: Projection-Free Sparse Convex Optimization',
              authors: 'Jaggi, M.',
              venue: 'International Conference on Machine Learning (ICML 30)',
              year: 2013,
            },
          ],
        },
        {
          id: 'away-step-frank-wolfe-linear-rate',
          title: 'The Zig-Zagging Wall & Away-Step Frank–Wolfe Linear Convergence',
          subtitle:
            'Why vanilla Frank–Wolfe slows to Ω(1/k) on boundary facets—and how active-atom away steps recover O(exp(−k)) linear speed',
          tag: 'Deep Trade-Off · Away-Step FW',
          fragments: 2,
          takeaway:
            'Vanilla FW can only step toward extreme vertices, causing O(1/k) zig-zagging when x* sits on a face; Away-Step FW moves away from the worst active vertex in S_k to drop stale atoms and achieve global linear convergence on polytopes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Why Vanilla FW Zig-Zags on Polytope Facets (Canon &amp; Cullum Ω(1/k) Lower Bound)
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  When the true optimum <MathFormula tex="x^*" /> lies in the relative interior of a face (not at a sharp
                  vertex!), every LMO extreme vertex <MathFormula tex="s_k" /> becomes nearly perpendicular to{' '}
                  <MathFormula tex="-\nabla f(x_k)" />—forcing iterates to bounce across the face while shrinking step
                  fractions <MathFormula tex="\gamma_k \to 0" />. Even if <MathFormula tex="f" /> is strongly convex,
                  vanilla FW is trapped at <MathFormula tex="\Omega(1/k)" />!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Away-Step Frank–Wolfe (AFW) Rule
                    </div>
                    <MathFormula
                      tex="a_k \in \arg\max_{v \in \mathcal{S}_k} \langle \nabla f(x_k), v \rangle, \quad d_{\mathrm{AFW}} = x_k - a_k"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Maintain active convex weights <MathFormula tex="x_k = \sum_{v \in \mathcal{S}_k} \alpha_v v" />.
                      Compare FW direction <MathFormula tex="d_{\mathrm{FW}} = s_k - x_k" /> vs. away direction{' '}
                      <MathFormula tex="d_{\mathrm{AFW}} = x_k - a_k" />: if away aligns better with{' '}
                      <MathFormula tex="-\nabla f" />, step away from <MathFormula tex="a_k" /> up to{' '}
                      <MathFormula tex="\gamma_{\max} = \frac{\alpha_{a_k}}{1 - \alpha_{a_k}}" />—dropping{' '}
                      <MathFormula tex="a_k" /> completely!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Global Linear Convergence &amp; Sparsity Bonus
                    </div>
                    <MathFormula
                      tex="f(x_{k+1}) - f^* \le (1 - \rho_{\mathrm{py}})^k \big(f(x_0) - f^*\big), \qquad \rho_{\mathrm{py}} \propto \frac{\mu}{L}\left(\frac{\delta_{\mathrm{py}}}{D}\right)^2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Where <MathFormula tex="\delta_{\mathrm{py}}" /> is the <strong>pyramidal width</strong> of the
                      polytope <MathFormula tex="\mathcal{C}" />! Bonus: dropping stale vertices keeps{' '}
                      <MathFormula tex="|\mathcal{S}_k|" /> ultra-sparse (ideal for sparse feature selection).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the trade-off: <strong>Away-Step Frank–Wolfe (AFW)</strong> restores{' '}
                <MathFormula tex="O(\log(1/\epsilon))" /> linear convergence on polytopes, but requires storing the
                active atom set <MathFormula tex="\mathcal{S}_k" />. On continuous curved bodies (like nuclear-norm
                balls), Pairwise or Blended Conditional Gradients use similar active-cache ideas to avoid storing all
                rank-1 factors forever!
              </p>
            </>
          ),
          references: [
            {
              label: 'On the Global Linear Convergence of Frank–Wolfe Optimization Variants',
              authors: 'Lacoste-Julien, S. & Jaggi, M.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 28)',
              year: 2015,
            },
          ],
        },
        {
          id: 'staff-app-matrix-completion-rank1-fw',
          title: 'Staff Application: Matrix Completion via Rank-1 Frank–Wolfe SVDs',
          subtitle:
            'Scaling nuclear-norm collaborative filtering to million-entry matrices using O(|Ω|) power iterations instead of O(n³) SVDs',
          tag: 'Staff App · Large-Scale Matrix Completion',
          fragments: 2,
          takeaway:
            'For nuclear-norm ball constraints ‖X‖_* ≤ τ, Frank–Wolfe’s LMO needs only the leading singular pair (u₁, v₁) via Lanczos/power iteration in O(|Ω|), adding one rank-1 factor per step.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Nuclear-Norm Ball Matrix Completion LMO = Rank-1 Top Singular Vector Pair
                </div>
                <MathFormula
                  tex="\min_{\|X\|_* \le \tau} \; \frac{1}{2}\big\|\mathcal{P}_\Omega(X - Y)\big\|_F^2 \quad \Longrightarrow \quad G_k = \nabla f(X_k) = \mathcal{P}_\Omega(X_k - Y)"
                  display
                />
                <MathFormula
                  tex="S_k = \arg\min_{\|S\|_* \le \tau} \langle G_k, S \rangle = -\tau \, u_1 v_1^T \quad \text{where } (u_1, v_1) = \text{top singular pair of } G_k!"
                  display
                />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why Proximal Gradient / SDP Fails at Scale
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Proximal gradient on <MathFormula tex="\|X\|_*" /> requires <em>singular value thresholding</em>{' '}
                      (computing all singular values <MathFormula tex="\sigma_k &gt; \eta\lambda" /> via full{' '}
                      <MathFormula tex="O(mn\min(m,n))" /> SVD!) and storing dense <MathFormula tex="m \times n" />{' '}
                      iterates—totally infeasible for <MathFormula tex="10^5 \times 10^5" /> user-item matrices!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Frank–Wolfe Scales as O(|Ω| + k(m + n))
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="G_k = \mathcal{P}_\Omega(X_k - Y)" /> is <strong>sparse</strong> (nonzero
                      only on observed entries <MathFormula tex="\Omega" />!), power iteration or Lanczos finds{' '}
                      <MathFormula tex="(u_1, v_1)" /> in <MathFormula tex="O(|\Omega|)" /> time, and{' '}
                      <MathFormula tex="X_k" /> stays factorized as a sum of <MathFormula tex="\le k" /> rank-1 outer
                      products!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="production" title="Low-Rank Memory Footprint">
                In a recommender with <MathFormula tex="m = 100{,}000" /> users, <MathFormula tex="n = 100{,}000" />{' '}
                items, and <MathFormula tex="|\Omega| = 5 \times 10^6" /> ratings, storing dense <MathFormula tex="X" />{' '}
                takes <strong>80 GB</strong> (FP64). Running 50 Frank–Wolfe steps produces a rank-50 factorized matrix{' '}
                <MathFormula tex="U V^T" /> taking only <strong>80 MB</strong>—1,000× smaller!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-frank-wolfe-away',
          title: 'Diagnostic Check: Frank–Wolfe LMO, Away-Steps & Rank-1 SVD',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Frank–Wolfe avoids projections via a cheap Linear Minimization Oracle (such as rank-1 SVD on nuclear-norm balls) and achieves linear convergence on polytopes via Away-Step FW.',
          visual: (
            <CheckQuestion
              scenario="An ML platform team is solving large-scale nuclear-norm constrained matrix completion (min ½‖P_Ω(X − Y)‖_F² s.t. ‖X‖_* ≤ τ) for a 50,000 × 50,000 sparse rating matrix with |Ω| = 2×10⁶ observations."
              prompt="Why does Frank–Wolfe beat Projected Gradient Descent here, and what limits vanilla Frank–Wolfe if applied to a strongly convex polytope problem instead?"
              options={[
                {
                  id: 'a',
                  label: 'Frank–Wolfe’s LMO needs only a sparse O(|Ω|) rank-1 top singular pair (−τ u₁ v₁ᵀ) instead of a full O(n³) SVD; on polytopes, vanilla FW zig-zags at O(1/k) on boundary faces unless Away-Step FW drops stale active vertices',
                  detail: 'LMO reduces SVD to Lanczos power iteration on sparse P_Ω(X_k − Y), while Away-Step FW cures facet zig-zagging for linear convergence on polytopes.',
                },
                {
                  id: 'b',
                  label: 'Frank–Wolfe uses a Cholesky factorization of the 2.5×10⁹-variable matrix every iteration and never requires singular vectors',
                  detail: 'A 50,000×50,000 dense factorization is completely impossible; Frank–Wolfe specifically relies on rank-1 top singular pairs.',
                },
                {
                  id: 'c',
                  label: 'Frank–Wolfe computes the exact Euclidean projection onto the nuclear-norm ball in O(1) time without changing rank',
                  detail: 'Frank–Wolfe is projection-free—it never computes Euclidean projections onto ‖X‖_* ≤ τ.',
                },
                {
                  id: 'd',
                  label: 'Vanilla Frank–Wolfe always converges quadratically in 5 steps on every polytope regardless of where x* lies',
                  detail: 'Vanilla FW suffers an Ω(1/k) lower bound when x* lies in the interior of a polytope face.',
                },
              ]}
              correctId="a"
              explanation="Over ‖X‖_* ≤ τ, the Frank–Wolfe LMO reduces to finding the single top singular pair (u₁, v₁) of the sparse gradient P_Ω(X_k − Y) via power/Lanczos iteration—avoiding full O(n³) SVDs. When solving over polytopes where x* lies on a face, Away-Step Frank–Wolfe is needed to avoid O(1/k) zig-zagging."
            />
          ),
          notes: (
            <>
              <p>
                Keep the duality-gap bonus in mind too: <MathFormula tex="g_{\mathrm{FW}}(X_k) = \langle G_k, X_k - S_k \rangle" />{' '}
                tells you immediately how close your low-rank iterate is to global optimality!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
