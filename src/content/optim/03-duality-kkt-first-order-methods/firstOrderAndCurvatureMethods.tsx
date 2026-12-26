import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { KktGradientConvergenceLab } from './labs/KktGradientConvergenceLab';

const ADAMW_STEP_CODE = `def adamw_step(theta, grad, m, v, t, lr=3e-4, beta1=0.9, beta2=0.999, eps=1e-8, wd=0.1):
    # 1. Exponential Moving Averages (EMA) of gradient and squared gradient
    m = beta1 * m + (1.0 - beta1) * grad
    v = beta2 * v + (1.0 - beta2) * (grad * grad)

    # 2. Bias correction for cold-start zero initialization at early steps
    m_hat = m / (1.0 - beta1 ** t)
    v_hat = v / (1.0 - beta2 ** t)

    # 3. Decoupled weight decay (NOT divided by sqrt(v_hat) + eps!)
    theta = theta * (1.0 - lr * wd)
    theta = theta - lr * m_hat / (v_hat ** 0.5 + eps)
    return theta, m, v`;

const LBFGS_TWO_LOOP_CODE = `def lbfgs_direction(grad, s_hist, y_hist):
    # s_i = x_{i+1} - x_i,  y_i = grad_{i+1} - grad_i  (last m <= 10 pairs)
    q = grad.copy()
    alphas = []
    for s, y in reversed(list(zip(s_hist, y_hist))):
        rho = 1.0 / dot(y, s)          # Requires curvature condition dot(y, s) > 0
        alpha = rho * dot(s, q)
        alphas.append(alpha)
        q = q - alpha * y
    gamma = dot(s_hist[-1], y_hist[-1]) / dot(y_hist[-1], y_hist[-1])
    r = gamma * q                      # Initial scaled identity H_0 = gamma * I
    for (s, y), alpha in zip(zip(s_hist, y_hist), reversed(alphas)):
        rho = 1.0 / dot(y, s)
        beta = rho * dot(y, r)
        r = r + s * (alpha - beta)
    return -r                          # Quasi-Newton descent direction -H_k * grad`;

function ConditionNumberZigZagSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of isotropic circular contours where gradient descent converges in one step versus ill-conditioned elliptical ravine where gradient descent zig-zags"
    >
      <defs>
        <marker id="gd-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="gd-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Isotropic kappa = 1 */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Isotropic Bowl (κ = L/μ = 1): Direct Descent
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Negative gradient −∇f(x) points straight at global minimum x*
      </text>

      <circle cx="207" cy="128" r="64" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <circle cx="207" cy="128" r="40" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <circle cx="207" cy="128" r="18" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />

      <circle cx="268" cy="100" r="4.5" fill="var(--accent)" />
      <text x="276" y="96" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₀
      </text>
      <line x1="268" y1="100" x2="213" y2="125" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#gd-arr-ok)" />
      <circle cx="207" cy="128" r="5" fill="var(--ok)" />
      <text x="192" y="148" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x* (1 step at α=1/L)
      </text>

      {/* Right: Ill-Conditioned Ravine kappa = 25 */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Narrow Ravine (κ = L/μ = 25): Gradient Descent Zig-Zag
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        α &lt; 2/L caps step size to prevent blow-up, starving the flat μ axis
      </text>

      <ellipse cx="613" cy="126" rx="156" ry="44" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <ellipse cx="613" cy="126" rx="106" ry="28" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <ellipse cx="613" cy="126" rx="54" ry="14" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />

      {/* Zig-zag polyline */}
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.2"
        points="488,92 508,154 528,98 548,148 568,104 584,142"
        markerEnd="url(#gd-arr-danger)"
      />
      <circle cx="488" cy="92" r="4.5" fill="var(--accent)" />
      <text x="476" y="84" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₀
      </text>
      <circle cx="613" cy="126" r="5" fill="var(--ok)" />
      <text x="622" y="132" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x*
      </text>
      <text x="613" y="192" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Stiff L-wall oscillates while flat μ-valley crawls at O(1/κ)
      </text>
    </svg>
  );
}

function AdamwVsMuonGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of axis-aligned diagonal scaling in AdamW versus basis-invariant polar orthogonalization in Muon"
    >
      {/* Left: AdamW Diagonal Preconditioning */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        A. AdamW: Axis-Aligned Diagonal Scaling (Entry-by-Entry)
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Divides each scalar weight by √v̂ᵢⱼ; preserves rotated skew σ₁ ≫ σ₂
      </text>

      {/* Axis-aligned box vs tilted singular ellipse */}
      <line x1="74" y1="126" x2="340" y2="126" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="207" y1="62" x2="207" y2="188" stroke="var(--border-strong)" strokeWidth="1.2" />
      <rect x="142" y="84" width="130" height="84" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="5 3" />
      <ellipse cx="207" cy="126" rx="76" ry="20" transform="rotate(-28 207 126)" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      <text x="207" y="192" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        Equalizes coordinate axes, NOT rotated singular directions
      </text>

      {/* Right: Muon Orthogonal Polar Factor */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Muon: Orthogonalized Matrix Momentum (M → UVᵀ)
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        5 quintic Newton–Schulz matrix multiplies map all σᵢ toward constant
      </text>

      <line x1="480" y1="126" x2="746" y2="126" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="613" y1="62" x2="613" y2="188" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Skewed input ellipse dashed */}
      <ellipse cx="613" cy="126" rx="76" ry="20" transform="rotate(-28 613 126)" fill="none" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="4 3" />
      {/* Isotropic output circle */}
      <circle cx="613" cy="126" r="50" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.6" />
      <text x="613" y="130" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ‖ΔW‖_* ≈ uniform
      </text>
      <text x="613" y="192" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Basis-invariant steepest descent under spectral norm!
      </text>
    </svg>
  );
}

export const firstOrderAndCurvatureMethodsTopic: Topic = {
  id: 'first-order-and-curvature-methods',
  number: '4.2',
  title: 'First-Order Acceleration, Adaptive Preconditioning & Quasi-Newton Curvature',
  summary:
    'Analyze why condition number κ = L/μ governs Gradient Descent zig-zagging, derive Nesterov O(√κ) momentum acceleration, and dissect modern optimizers: AdamW, Muon orthogonalized momentum, and L-BFGS.',
  status: 'ready',
  sections: [
    {
      id: 'condition-number-and-momentum',
      number: '4.2.1',
      title: 'Condition Number κ = L/μ, Zig-Zagging & Momentum Acceleration',
      depth: 'mechanism',
      summary:
        'Connect L-smoothness and μ-strong convexity to Hessian eigenvalue ratios κ = L/μ, prove GD’s O(κ log 1/ε) bound, and see how Nesterov lookahead momentum achieves O(√κ log 1/ε).',
      prerequisites: ['optim-04-gradients-linesearch', 'optim-01-convexity'],
      terms: [
        'L-Smoothness',
        'μ-Strong Convexity',
        'Condition Number (κ = L/μ)',
        'Gradient Descent (GD)',
        'Nesterov Accelerated Gradient (NAG)',
        'Stochastic Gradient Descent (SGD)',
      ],
      slides: [
        {
          id: 'smoothness-strong-convexity-kappa',
          title: 'Smoothness L, Strong Convexity μ & Condition Number κ = L/μ',
          subtitle: 'How the ratio of steepest-to-flattest curvature forces Gradient Descent (GD) into zig-zag ravines',
          tag: 'Mechanism · Spectral Geometry',
          fragments: 2,
          takeaway:
            'When μI ≼ ∇²f(x) ≼ LI, step sizes larger than 2/L diverge along the stiffest eigenvector—forcing Gradient Descent (GD) to crawl at rate 1 − 1/κ along the flattest direction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ConditionNumberZigZagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Quadratic Sandwich Bounds (L and μ)
                    </div>
                    <MathFormula
                      tex="\frac{\mu}{2}\|y - x\|^2 \le f(y) - f(x) - \nabla f(x)^T(y - x) \le \frac{L}{2}\|y - x\|^2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="C^2" /> functions, <MathFormula tex="\mu I \preceq \nabla^2 f(x) \preceq L I" />{' '}
                      means every Hessian eigenvalue satisfies <MathFormula tex="\mu \le \lambda_i \le L" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Stability Ceiling α &lt; 2/L &amp; Condition Number κ
                    </div>
                    <MathFormula
                      tex="\kappa = \frac{L}{\mu} = \frac{\lambda_{\max}(\nabla^2 f)}{\lambda_{\min}(\nabla^2 f)} \ge 1, \qquad x_{k+1} = x_k - \alpha \nabla f(x_k)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      On the stiffest direction (<MathFormula tex="\lambda_{\max} = L" />), error multiplies by{' '}
                      <MathFormula tex="(1 - \alpha L)" />: any <MathFormula tex="\alpha \ge 2/L" /> explodes! That caps{' '}
                      <MathFormula tex="\alpha \approx 1/L" />, leaving the flat direction shrinking by only{' '}
                      <MathFormula tex="(1 - \mu/L) = (1 - 1/\kappa)" /> per step.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>feature scaling / preconditioning</strong> matters so dramatically in numerical
                optimization: if one coordinate is measured in millimeters and another in kilometers, the Hessian
                eigenvalue ratio <MathFormula tex="\kappa = L/\mu" /> explodes by <MathFormula tex="10^{12}" />! Even on a
                purely quadratic bowl, unpreconditioned <strong>Gradient Descent (GD)</strong> pays linearly in{' '}
                <MathFormula tex="\kappa" />.
              </p>
              <Callout kind="invariant" title="Descent Lemma Guarantee for α = 1/L">
                For any <MathFormula tex="L" />-smooth function (even non-convex!), plugging{' '}
                <MathFormula tex="y = x_k - \frac{1}{L}\nabla f(x_k)" /> into the upper quadratic bound gives{' '}
                <MathFormula tex="f(x_{k+1}) \le f(x_k) - \frac{1}{2L}\|\nabla f(x_k)\|_2^2" />—a guaranteed monotone
                decrease at every step!
              </Callout>
            </>
          ),
          terms: ['L-Smoothness', 'μ-Strong Convexity', 'Condition Number (κ = L/μ)', 'Gradient Descent (GD)'],
          references: [
            {
              label: 'Lectures on Convex Optimization (Chapter 2: Smooth Convex Optimization)',
              authors: 'Nesterov, Y.',
              venue: 'Springer Optimization and Its Applications (2nd ed.)',
              year: 2018,
            },
          ],
        },
        {
          id: 'gd-contraction-and-nesterov-acceleration',
          title: 'From O(κ) Gradient Descent to O(√κ) Nesterov Accelerated Gradient (NAG)',
          subtitle: 'How Polyak heavy-ball and Nesterov lookahead momentum break the O(κ) barrier',
          tag: 'Mechanism · Optimal First-Order Rate',
          fragments: 0,
          takeaway:
            'Nesterov Accelerated Gradient (NAG) evaluates the gradient at the extrapolated lookahead point y_k = x_k + β(x_k − x_{k−1}), cutting iteration complexity from O(κ log 1/ε) down to the information-theoretic optimum O(√κ log 1/ε).',
          visual: (
            <Derivation
              title="Exact Contraction Rates: Optimal GD vs. Nesterov Accelerated Gradient (NAG)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Optimal Constant-Step Gradient Descent (GD)',
                  tex: '\\alpha^* = \\frac{2}{L + \\mu} \\implies \\|x_{k+1} - x^*\\|_2 \\le \\left(\\frac{\\kappa - 1}{\\kappa + 1}\\right) \\|x_k - x^*\\|_2 \\implies k = O\\!\\left(\\kappa \\log\\tfrac{1}{\\varepsilon}\\right)',
                  note: 'Balancing |1 − αμ| = |1 − αL| yields α* = 2/(L + μ). Since (κ−1)/(κ+1) ≈ 1 − 2/κ, reducing error by ε requires O(κ log(1/ε)) gradient evaluations.',
                },
                {
                  label: 'Polyak Heavy-Ball Momentum (Quadratic Acceleration)',
                  tex: 'x_{k+1} = x_k - \\alpha \\nabla f(x_k) + \\beta (x_k - x_{k-1}), \\qquad \\beta = \\left(\\frac{\\sqrt{\\kappa} - 1}{\\sqrt{\\kappa} + 1}\\right)^2',
                  note: 'Velocity cancels zig-zagging across the L-direction (opposite signs average out) while summing coherently along the flat μ-valley.',
                },
                {
                  label: 'Nesterov Accelerated Gradient (NAG) Lookahead',
                  tex: 'y_k = x_k + \\frac{\\sqrt{\\kappa} - 1}{\\sqrt{\\kappa} + 1}(x_k - x_{k-1}), \\quad x_{k+1} = y_k - \\frac{1}{L}\\nabla f(y_k) \\implies O\\!\\left(\\sqrt{\\kappa}\\log\\tfrac{1}{\\varepsilon}\\right)',
                  note: 'Evaluating ∇f at the lookahead point y_k applies curvature braking BEFORE overshooting—achieving the Nesterov lower bound O(√κ log(1/ε)) on ALL μ-strongly convex L-smooth functions!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the subtle difference between Polyak’s Heavy-Ball method and{' '}
                <strong>Nesterov Accelerated Gradient (NAG)</strong>: Heavy-Ball evaluates{' '}
                <MathFormula tex="\nabla f(x_k)" /> <em>before</em> adding momentum, which works cleanly on quadratics
                but can oscillate or diverge on general non-quadratic convex functions. NAG evaluates{' '}
                <MathFormula tex="\nabla f(y_k)" /> <em>after</em> peeking ahead along the momentum vector—providing a
                predictive brake when momentum approaches a steep wall!
              </p>
              <Callout kind="research" title="Information-Theoretic Lower Bound (Nesterov 1983)">
                No first-order black-box algorithm whose iterates lie in the span of past gradients can beat{' '}
                <MathFormula tex="\Omega(\sqrt{\kappa}\log(1/\varepsilon))" /> on high-dimensional{' '}
                <MathFormula tex="\mu" />-strongly convex, <MathFormula tex="L" />-smooth objectives. Only
                preconditioning or second-order curvature can break the <MathFormula tex="\sqrt{\kappa}" /> wall!
              </Callout>
            </>
          ),
          terms: ['Nesterov Accelerated Gradient (NAG)', 'Condition Number (κ = L/μ)'],
          references: [
            {
              label: 'Some Methods of Speeding Up the Convergence of Iteration Methods',
              authors: 'Polyak, B. T.',
              venue: 'USSR Computational Mathematics and Mathematical Physics, 4(5), pp. 1–17',
              year: 1964,
            },
            {
              label: 'A Method for Unconstrained Convex Minimization Problem with the Rate of Convergence O(1/k²)',
              authors: 'Nesterov, Y.',
              venue: 'Doklady AN SSSR (Soviet Mathematics Doklady), 269, pp. 543–547',
              year: 1983,
            },
          ],
        },
        {
          id: 'sgd-variance-floor-and-rates',
          title: 'Stochastic Gradient Descent (SGD) Variance Floor & Convergence Comparison',
          subtitle: 'Why mini-batch noise forces decaying learning rates and how κ = 100 separates GD, NAG, and Newton',
          tag: 'Mechanism · Stochastic & Deterministic Scaling',
          fragments: 1,
          takeaway:
            'Constant-step Stochastic Gradient Descent (SGD) converges linearly only down to an O(ασ²/μ) noise ball—requiring step-size decay to reach zero error.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Stochastic Gradient Descent (SGD) Constant-Step Noise Floor
                </div>
                <MathFormula
                  tex="\mathbb{E}\big[\|x_k - x^*\|_2^2\big] \le (1 - \alpha\mu)^k \|x_0 - x^*\|_2^2 + \frac{\alpha \sigma^2}{\mu} \qquad \Big(\mathbb{E}[\|g_k - \nabla f(x_k)\|_2^2] \le \sigma^2\Big)"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  With mini-batch gradient variance <MathFormula tex="\sigma^2 &gt; 0" />, a fixed step{' '}
                  <MathFormula tex="\alpha" /> orbits inside a variance ball of radius{' '}
                  <MathFormula tex="O(\alpha\sigma^2/\mu)" />. Shrinking <MathFormula tex="\alpha_k = O(1/(\mu k))" />{' '}
                  or cosine decay collapses the noise floor at <MathFormula tex="O(\sigma^2 / (\mu^2 k))" />.
                </p>
              </div>
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Exact Iterations to Reach ε = 10⁻⁶ on a κ = 100 Convex Quadratic"
                  defaultScale="log"
                  footnote="Evaluated via exact spectral contraction bounds: (1 − 1/κ)^k for GD (1/L), ((κ−1)/(κ+1))^k for optimal GD, ((√κ−1)/(√κ+1))^k for NAG, and 1 step for exact Newton."
                  items={[
                    {
                      label: 'Vanilla GD (α = 1/L)',
                      sublabel: 'Contraction (1 − 1/100) = 0.990',
                      value: 1375,
                      displayValue: '1,375 iters',
                      tone: 'danger',
                    },
                    {
                      label: 'Optimal GD (α = 2/(L+μ))',
                      sublabel: 'Contraction 99/101 ≈ 0.980',
                      value: 691,
                      displayValue: '691 iters',
                      tone: 'warn',
                    },
                    {
                      label: 'Nesterov NAG (β = 9/11)',
                      sublabel: 'Contraction (√κ−1)/(√κ+1) = 9/11',
                      value: 69,
                      displayValue: '69 iters',
                      tone: 'ok',
                    },
                    {
                      label: 'Exact Newton (H⁻¹∇f)',
                      sublabel: 'Rescales κ → 1 directly',
                      value: 1,
                      displayValue: '1 iter',
                      tone: 'accent',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the huge practical tradeoff exposed by the chart: exact Newton solves a{' '}
                <MathFormula tex="\kappa = 100" /> quadratic in <strong>1 iteration</strong>, but forming and inverting
                the <MathFormula tex="d \times d" /> Hessian costs <MathFormula tex="O(d^3)" /> arithmetic and{' '}
                <MathFormula tex="O(d^2)" /> memory—impossible when <MathFormula tex="d = 10^9" /> parameters! That
                motivates the final section: lightweight preconditioners (AdamW, Muon, and L-BFGS) that capture
                curvature cheaply.
              </p>
            </>
          ),
          terms: ['Stochastic Gradient Descent (SGD)', 'Nesterov Accelerated Gradient (NAG)'],
          references: [
            {
              label: 'A Stochastic Approximation Method',
              authors: 'Robbins, H. & Monro, S.',
              venue: 'Annals of Mathematical Statistics, 22(3), pp. 400–407',
              year: 1951,
            },
            {
              label: 'Optimization Methods for Large-Scale Machine Learning',
              authors: 'Bottou, L., Curtis, F. E., & Nocedal, J.',
              venue: 'SIAM Review, 60(2), pp. 223–311',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-condition-number-and-nag',
          title: 'Diagnostic Check: Condition Number κ = L/μ & Nesterov Acceleration',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'Increasing κ by 100× multiplies Gradient Descent steps by 100×, whereas Nesterov Accelerated Gradient only scales by √100 = 10×.',
          visual: (
            <CheckQuestion
              scenario="An engineering team switches from an isotropic loss (L = 4, μ = 1, κ = 4) to an ill-conditioned regression objective (L = 400, μ = 1, κ = 400) while keeping precision target ε = 10⁻⁶ fixed."
              prompt="How does the required iteration count scale when upgrading from optimal constant-step Gradient Descent (GD) to Nesterov Accelerated Gradient (NAG)?"
              options={[
                {
                  id: 'a',
                  label: 'GD jumps ~100× (from κ=4 to κ=400), whereas NAG jumps only ~10× (from √κ=2 to √κ=20)',
                  detail: 'GD scales linearly in κ while NAG scales in √κ, cutting the 400-vs-20 complexity ratio by 20×.',
                },
                {
                  id: 'b',
                  label: 'Both GD and NAG scale linearly in L = 400, so NAG offers zero speedup at large κ',
                  detail: 'Ignores Nesterov’s √κ acceleration bound on strongly convex smooth objectives.',
                },
                {
                  id: 'c',
                  label: 'GD diverges unless α = 2/μ = 2.0, regardless of the smoothness constant L = 400',
                  detail: 'Stability requires α < 2/L = 0.005, not 2/μ; α = 2.0 explodes along the L = 400 direction.',
                },
                {
                  id: 'd',
                  label: 'NAG solves any κ = 400 quadratic in O(1) iterations independent of κ',
                  detail: 'Only exact second-order Newton’s method removes κ dependence completely in 1 quadratic step.',
                },
              ]}
              correctId="a"
              explanation="Optimal Gradient Descent requires O(κ log(1/ε)) steps, so increasing κ from 4 to 400 multiplies GD iterations by ~100×. Nesterov Accelerated Gradient requires O(√κ log(1/ε)) steps, so √κ grows only from 2 to 20 (~10×)—making NAG dramatically faster on poorly conditioned objectives."
            />
          ),
          notes: (
            <>
              <p>
                Always double-check the units of stability limits: the maximum stable step size is set by{' '}
                <MathFormula tex="2/L" /> (the <em>largest</em> curvature), whereas the convergence progress rate is
                governed by <MathFormula tex="\mu/L = 1/\kappa" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'adamw-muon-and-lbfgs',
      number: '4.2.2',
      title: 'Adaptive Preconditioning (AdamW), Orthogonalized Momentum (Muon) & L-BFGS',
      depth: 'sota',
      summary:
        'Dissect diagonal adaptive preconditioning in AdamW, decoupled weight decay, matrix-level orthogonalized momentum in Muon via Newton–Schulz iterations, and quasi-Newton curvature in L-BFGS.',
      prerequisites: ['condition-number-and-momentum'],
      terms: [
        'Adaptive Moment Estimation with Decoupled Weight Decay (AdamW)',
        'Exponential Moving Average (EMA)',
        'MomentUm Orthogonalized by Newton–Schulz (Muon)',
        'Singular Value Decomposition (SVD)',
        'Limited-Memory Broyden–Fletcher–Goldfarb–Shanno (L-BFGS)',
      ],
      slides: [
        {
          id: 'adamw-diagonal-preconditioning-decoupled-decay',
          title: 'AdamW: Diagonal Preconditioning & Decoupled Weight Decay',
          subtitle: 'Adaptive Moment Estimation with Decoupled Weight Decay (AdamW) via Exponential Moving Averages (EMA)',
          tag: 'Internals · Diagonal Preconditioner',
          fragments: 1,
          takeaway:
            'AdamW preconditions each coordinate independently by 1/√v̂ₜ while applying weight decay directly to weights—fixing the coupled-L₂ bug where large-gradient weights received almost no decay.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Adaptive Moment Estimation with Decoupled Weight Decay (AdamW)"
                filename="adamw_step.py"
                language="python"
                code={ADAMW_STEP_CODE}
                steps={[
                  {
                    title: 'Update first & second Exponential Moving Averages (EMA)',
                    lines: [2, 3, 4],
                    tag: 'Moments (m, v)',
                    explanation:
                      'm tracks the running mean gradient (momentum) while v tracks the uncentered second moment E[g²] coordinate-wise, storing two d-length optimizer states.',
                  },
                  {
                    title: 'Apply cold-start bias correction',
                    lines: [6, 7, 8],
                    tag: 'Bias Correction',
                    explanation:
                      'Because m and v start at 0, dividing by (1 − β^t) removes downward bias during the first ~1/(1 − β₂) steps (critical when β₂ = 0.999!).',
                  },
                  {
                    title: 'Apply decoupled weight decay before adaptive step',
                    lines: [10, 11, 12],
                    tag: 'Decoupled Decay',
                    explanation:
                      'Multiplying theta by (1 − lr*wd) shrinks weights uniformly regardless of √v̂_t. Coupled L₂ regularization erroneously divided wd*theta by √v̂_t, weakening decay on noisy parameters!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Why Coupled L₂ ≠ Decoupled Weight Decay in Adaptive Optimizers
                  </div>
                  <MathFormula
                    tex="\text{Adam + } L_2: \;\; \theta_{t+1} = \theta_t - \alpha \frac{\hat{m}_t + \gamma \theta_t}{\sqrt{\hat{v}_t} + \epsilon} \qquad \text{vs.} \qquad \text{AdamW}: \;\; \theta_{t+1} = (1 - \alpha\gamma)\theta_t - \alpha \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon}"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Under vanilla SGD, adding <MathFormula tex="\frac{\gamma}{2}\|\theta\|_2^2" /> to the loss is
                mathematically identical to weight decay <MathFormula tex="(1 - \alpha\gamma)\theta_t" />. Under{' '}
                <strong>Adaptive Moment Estimation with Decoupled Weight Decay (AdamW)</strong>, that equivalence
                breaks: dividing <MathFormula tex="\gamma \theta_t" /> by <MathFormula tex="\sqrt{\hat{v}_t}" />{' '}
                causes parameters with large gradient magnitudes to be decayed far less than quiet parameters! Decoupling
                restores clean, scale-invariant regularization.
              </p>
              <Callout kind="production" title="AdamW Optimizer State Memory Tax">
                Maintaining <MathFormula tex="m_t" /> and <MathFormula tex="v_t" /> in 32-bit floating point alongside a
                master parameter copy adds <MathFormula tex="12\text{ bytes/parameter}" />—the single largest memory
                consumer during distributed Large Language Model (LLM) training!
              </Callout>
            </>
          ),
          terms: [
            'Adaptive Moment Estimation with Decoupled Weight Decay (AdamW)',
            'Exponential Moving Average (EMA)',
          ],
          references: [
            {
              label: 'Adam: A Method for Stochastic Optimization',
              authors: 'Kingma, D. P. & Ba, J.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2015,
            },
            {
              label: 'Decoupled Weight Decay Regularization',
              authors: 'Loshchilov, I. & Hutter, F.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2019,
            },
          ],
        },
        {
          id: 'muon-orthogonalized-momentum-newton-schulz',
          title: 'Muon: Orthogonalized Matrix Momentum via Newton–Schulz',
          subtitle: 'MomentUm Orthogonalized by Newton–Schulz (Muon) replaces Singular Value Decomposition (SVD) with 5 fast matrix multiplies',
          tag: 'State of the Art · Spectral Preconditioning',
          fragments: 2,
          takeaway:
            'Muon treats 2D weight gradients as matrices rather than flat vectors—using 5 quintic Newton–Schulz iterations to approximate the polar factor UVᵀ without Singular Value Decomposition (SVD).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AdamwVsMuonGeometrySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Spectral Steepest Descent (Polar Factor UVᵀ)
                    </div>
                    <MathFormula
                      tex="M_t = \beta M_{t-1} + G_t \in \mathbb{R}^{m \times n}, \qquad \operatorname{Ortho}(M_t) = U V^T \;\;\text{where } M_t = U \Sigma V^T"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Replacing every singular value <MathFormula tex="\sigma_i &gt; 0" /> of{' '}
                      <MathFormula tex="M_t" /> with <MathFormula tex="1" /> gives the exact steepest descent step
                      under the matrix spectral (operator) norm—eliminating anisotropy across{' '}
                      <em>rotated</em> directions, not just coordinate axes!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. 5-Step Quintic Newton–Schulz (Zero SVD!)
                    </div>
                    <MathFormula
                      tex="X_0 = \frac{M_t}{\|M_t\|_F}, \qquad X_{k+1} = a X_k + b (X_k X_k^T) X_k + c (X_k X_k^T)^2 X_k"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because exact <strong>Singular Value Decomposition (SVD)</strong> is too slow on Graphics
                      Processing Units (GPUs), Muon runs 5 iterations with tuned coefficients{' '}
                      <MathFormula tex="(a, b, c) = (3.4445, -4.7750, 2.0315)" />—storing only ONE momentum buffer{' '}
                      <MathFormula tex="M_t" /> (half the optimizer state of AdamW!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>MomentUm Orthogonalized by Newton–Schulz (Muon)</strong> works natively in low
                precision (e.g., 16-bit BF16 matrix-multiply tensor cores): unlike cubic Newton–Schulz (
                <MathFormula tex="1.5X - 0.5X^3" />), the tuned quintic polynomial has steep initial slope{' '}
                <MathFormula tex="a = 3.4445" /> at zero, lifting tiny singular values from <MathFormula tex="0.02" /> to{' '}
                <MathFormula tex="\approx 0.68" /> in just 5 steps while keeping memory at{' '}
                <MathFormula tex="O(mn)" /> instead of AdamW’s <MathFormula tex="2\times O(mn)" />.
              </p>
              <Callout kind="research" title="Hybrid Muon + AdamW in Large Language Models (LLMs)">
                Muon is defined specifically for 2D linear hidden-layer weight matrices (attention projections, MLP
                blocks). In <strong>Large Language Model (LLM)</strong> training, 1D biases, normalization scales, and
                token embeddings/unembeddings still use AdamW alongside Muon for hidden 2D layers!
              </Callout>
            </>
          ),
          terms: [
            'MomentUm Orthogonalized by Newton–Schulz (Muon)',
            'Singular Value Decomposition (SVD)',
          ],
          references: [
            {
              label: 'Muon: An Optimizer for Hidden Layers in Neural Networks',
              authors: 'Jordan, K., Jin, Y., Boza, V., You, J., Cesista, F., Newhouse, L., & Bernstein, J.',
              venue: 'Technical Report / Keller Jordan Blog',
              year: 2024,
            },
            {
              label: 'Old Optimizer, New Norm: An Anthology',
              authors: 'Bernstein, J. & Newhouse, L.',
              venue: 'arXiv:2409.20325',
              year: 2024,
            },
          ],
        },
        {
          id: 'lbfgs-two-loop-quasi-newton',
          title: 'L-BFGS: Two-Loop Quasi-Newton Curvature in O(md) Memory',
          subtitle: 'Limited-Memory Broyden–Fletcher–Goldfarb–Shanno (L-BFGS) for deterministic & scientific optimization',
          tag: 'Internals · Quasi-Newton Solver',
          fragments: 1,
          takeaway:
            'L-BFGS reconstructs an implicit inverse-Hessian vector product H_k ∇f_k in O(md) time and memory using only the last m ≈ 10 secant pairs (s_i, y_i)—achieving superlinear convergence without O(d²) matrices.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Limited-Memory BFGS (L-BFGS) Two-Loop Recursion"
                filename="lbfgs_two_loop.py"
                language="python"
                code={LBFGS_TWO_LOOP_CODE}
                steps={[
                  {
                    title: 'Backward pass accumulates secant inner products',
                    lines: [2, 3, 4, 5, 6, 7, 8, 9],
                    tag: 'Loop 1 (Newest → Oldest)',
                    explanation:
                      'Walks backward over the last m step differences s_i = x_{i+1} − x_i and gradient differences y_i = g_{i+1} − g_i, stripping out curvature already captured along recent directions.',
                  },
                  {
                    title: 'Scale seed Hessian H₀ = γI from latest secant',
                    lines: [10, 11],
                    tag: 'Spectral Seed γ',
                    explanation:
                      'γ = (sᵀy)/(yᵀy) estimates the inverse curvature along the newest step, keeping the search direction well-scaled even before line search.',
                  },
                  {
                    title: 'Forward pass injects inverse-Hessian corrections',
                    lines: [12, 13, 14, 15, 16],
                    tag: 'Loop 2 (Oldest → Newest)',
                    explanation:
                      'Computes −H_k ∇f_k strictly via 4m vector dot/axpy operations—never materializing a d × d matrix! Positive definiteness holds as long as dot(y_i, s_i) > 0.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Optimizer Landscape: Memory, Per-Step Cost &amp; Best Regime
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Optimizer</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Extra State</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Preconditioning Geometry</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Sweet Spot</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>SGD + NAG</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>1d</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Isotropic velocity</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Well-conditioned vision / convex</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>AdamW</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>2d</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Diagonal entry-wise 1/√v̂</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Noisy Large Language Model (LLM) 1D+2D</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>Muon</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>1d</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>2D matrix polar UVᵀ</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Hidden 2D layers in Large Language Models (LLMs)</td>
                        </tr>
                        <tr>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>L-BFGS</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>2md (m≈10)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Low-rank quasi-Newton H_k⁻¹</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Full-batch convex / physics / reward fitting</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why doesn’t <strong>Limited-Memory Broyden–Fletcher–Goldfarb–Shanno (L-BFGS)</strong> replace AdamW
                on noisy mini-batch training? Because secant curvature differences{' '}
                <MathFormula tex="y_i = \nabla f_{\mathcal{B}_{i+1}}(x_{i+1}) - \nabla f_{\mathcal{B}_i}(x_i)" />{' '}
                across <em>different</em> mini-batches measure sampling noise rather than true Hessian curvature—frequently
                violating <MathFormula tex="s_i^T y_i &gt; 0" /> and corrupting Wolfe line searches. For full-batch
                logistic regression, scientific inverse problems, and fine-tuning reward heads, L-BFGS remains
                unmatched!
              </p>
            </>
          ),
          terms: ['Limited-Memory Broyden–Fletcher–Goldfarb–Shanno (L-BFGS)'],
          references: [
            {
              label: 'On the Limited Memory BFGS Method for Large Scale Optimization',
              authors: 'Liu, D. C. & Nocedal, J.',
              venue: 'Mathematical Programming, 45(1–3), pp. 503–528',
              year: 1989,
            },
            {
              label: 'Numerical Optimization (Chapter 7: Large-Scale Unconstrained Optimization)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'kkt-gradient-convergence-interactive-lab',
          title: 'Interactive Lab: KKT Duality, Conditioning & Preconditioners',
          subtitle: 'Predict–Observe–Explain (POE) across KKT active sets, duality gaps, κ = 25 zig-zagging, and Muon orthogonalization',
          tag: 'Interactive Lab · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Constrained optimality balances gradients inside the active constraint cone (KKT), while unconstrained convergence speed hinges on shrinking effective condition number κ via momentum or spectral preconditioning.',
          visual: <KktGradientConvergenceLab />,
          notes: (
            <>
              <p>
                Work through all four presets using the Step-0{' '}
                <strong>Predict–Observe–Explain (POE)</strong> workflow:
              </p>
              <ol>
                <li>
                  <strong>KKT Active Set:</strong> See why <MathFormula tex="g_2(1, 1) = -0.5 &lt; 0" /> forces{' '}
                  <MathFormula tex="\lambda_2^* = 0" /> while <MathFormula tex="-\nabla f_0(1, 1) = 1.0\,\nabla g_1" />.
                </li>
                <li>
                  <strong>Weak vs. Strong Duality:</strong> Trace the concave dual <MathFormula tex="g(\lambda)" />{' '}
                  peaking at <MathFormula tex="d^* = 0.3 &lt; p^* = 1.0" /> on a discrete binary constraint.
                </li>
                <li>
                  <strong>Condition κ &amp; Momentum:</strong> Compare 12 steps of zig-zagging GD against{' '}
                  <MathFormula tex="O(\sqrt{\kappa})" /> Nesterov lookahead momentum.
                </li>
                <li>
                  <strong>Muon vs. AdamW &amp; L-BFGS:</strong> Watch 5 quintic Newton–Schulz iterations compress a{' '}
                  <MathFormula tex="50:1" /> rotated singular spectrum down to <MathFormula tex="1.02:1" />.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Karush–Kuhn–Tucker (KKT) Conditions',
            'MomentUm Orthogonalized by Newton–Schulz (Muon)',
          ],
        },
        {
          id: 'check-adamw-muon-lbfgs',
          title: 'Diagnostic Check: AdamW, Muon & L-BFGS Preconditioning',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          fragments: 0,
          takeaway:
            'AdamW scales entries diagonally with decoupled weight decay; Muon orthogonalizes 2D momentum matrices via Newton–Schulz; L-BFGS approximates H⁻¹∇f via m secant pairs in deterministic regimes.',
          visual: (
            <CheckQuestion
              scenario="A Machine Learning (ML) systems team is pretraining a 7B-parameter Transformer and wants basis-invariant spectral preconditioning for its 2D hidden-layer weight matrices while keeping optimizer state memory at 1× (rather than AdamW’s 2× m, v buffers)."
              prompt="Which update rule achieves both 1× momentum state and basis-invariant matrix orthogonalization without calling an expensive Singular Value Decomposition (SVD)?"
              options={[
                {
                  id: 'a',
                  label: 'Coupled L₂ Adam, adding γθ inside the gradient before dividing by √v̂_t',
                  detail: 'Still stores 2× state (m, v), uses axis-aligned diagonal scaling, and weakens decay on large gradients.',
                },
                {
                  id: 'b',
                  label: 'Limited-Memory BFGS (L-BFGS) with m = 10 secant pairs on noisy mini-batches',
                  detail: 'Requires 2md extra state (20× for m=10) and breaks when mini-batch noise violates sᵢᵀyᵢ > 0.',
                },
                {
                  id: 'c',
                  label: 'Muon, running 5 quintic Newton–Schulz matrix steps on the single 2D momentum buffer M_t',
                  detail: 'Stores only M_t (1× state) and drives singular values toward uniform scale via UVᵀ approximation.',
                },
                {
                  id: 'd',
                  label: 'AdamW with β₂ = 0.999 and decoupled weight decay (1 − αγ)θ',
                  detail: 'Fixes decoupled decay, but still stores 2× buffers (m, v) and scales strictly entry-by-entry.',
                },
              ]}
              correctId="c"
              explanation="MomentUm Orthogonalized by Newton–Schulz (Muon) stores only a single momentum buffer M_t (1× memory vs. AdamW’s 2× m and v) and applies 5 fast quintic Newton–Schulz matrix multiplies to approximate the orthogonal polar factor UVᵀ—providing basis-invariant spectral preconditioning without SVD."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the three modern methods partition the optimization landscape: <strong>AdamW</strong>{' '}
                handles noisy 1D/embedding parameters via diagonal variance adaptation, <strong>Muon</strong>{' '}
                orthogonalizes 2D linear layers in half the optimizer memory, and <strong>L-BFGS</strong> dominates
                deterministic full-batch smooth problems.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
