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

const SVRG_PYTHON_CODE = `def svrg_epoch(f_grad, full_grad, x_anchor, data_indices, m, lr):
    # 1. Outer snapshot: O(n) pass once per epoch to anchor control variate
    mu_anchor = full_grad(x_anchor)
    x = x_anchor.copy()

    # 2. Inner stochastic loop: m steps with O(1) variance-reduced updates
    for _ in range(m):
        i = sample_uniform(data_indices)
        # Control variate v_t is unbiased: E[v_t] = grad_f(x)
        v_t = f_grad(i, x) - f_grad(i, x_anchor) + mu_anchor
        x = x - lr * v_t

    # 3. Next epoch anchor (last iterate or uniform average over epoch)
    return x`;

function SgdNoiseFloorSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of constant-step Stochastic Gradient Descent stalling in a variance ball around the optimum versus SVRG collapsing variance to zero via anchor snapshots"
    >
      <defs>
        <marker id="svrg-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="svrg-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Constant-Step SGD Noise Ball */}
      <rect x="14" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Mini-Batch SGD (Constant η): Irreducible Noise Ball
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Even at x* = 0 where ∇f(0) = 0, sample gradients ∇f₁(0) = −3, ∇f₂(0) = +3
      </text>

      {/* Level sets & noise ball */}
      <circle cx="215" cy="122" r="58" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <circle cx="215" cy="122" r="34" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" strokeDasharray="4 3" />
      <circle cx="215" cy="122" r="4.5" fill="var(--ok)" />

      {/* Bouncing path inside noise ball */}
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.1"
        points="102,94 156,112 198,100 238,136 196,138 232,106"
        markerEnd="url(#svrg-arr-danger)"
      />
      <text x="215" y="169" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x* (∇f = 0)
      </text>
      <circle cx="102" cy="94" r="4.5" fill="var(--accent)" />
      <text x="92" y="84" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₀
      </text>
      <text x="207" y="189" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        Radius ~ √(η σ*² / μ): stalls unless η → 0 (slowing to O(1/T))
      </text>

      {/* Right: SVRG Anchor Collapse */}
      <rect x="420" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Variance-Reduced SVRG Anchor: Noise → 0 at x*
      </text>
      <text x="436" y="48" fontSize="9.5" fill="var(--text-muted)">
        Subtracting ∇fᵢ(x̃) − ∇f(x̃) cancels ∇fᵢ(x*) noise as xₜ, x̃ → x*
      </text>

      <circle cx="622" cy="122" r="58" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <circle cx="622" cy="122" r="30" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />
      <circle cx="622" cy="122" r="5" fill="var(--ok)" />
      <text x="634" y="126" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x*
      </text>

      {/* Anchor path converging linearly */}
      <polyline
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.4"
        points="508,94 554,114 588,118 614,122"
        markerEnd="url(#svrg-arr-ok)"
      />
      <circle cx="508" cy="94" r="4.5" fill="var(--accent)" />
      <text x="498" y="84" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x̃₀
      </text>
      <circle cx="554" cy="114" r="4.5" fill="var(--purple)" />
      <text x="546" y="132" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        x̃₁
      </text>
      <text x="613" y="189" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Constant η works! Linear O((n + κ) log 1/ε) convergence
      </text>
    </svg>
  );
}

function SimplexMirrorVsPgdSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Euclidean Projected Gradient Descent clipping onto simplex boundaries versus KL Mirror Descent moving smoothly through the relative interior"
    >
      <defs>
        <marker id="md-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="md-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Euclidean PGD */}
      <rect x="14" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        A. Euclidean Projected GD (PGD) on Simplex Δ₃
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Steps out into ℝ³ then orthogonally projects — hard-clipping entries to 0
      </text>

      <polygon points="207,68 112,172 302,172" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="207" y="61" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        e₁ = (1,0,0)
      </text>
      <text x="102" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e₂
      </text>
      <text x="312" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e₃
      </text>

      {/* Unconstrained step shooting outside + projection + slide */}
      <circle cx="212" cy="140" r="4.5" fill="var(--accent)" />
      <text x="220" y="144" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        p₀
      </text>
      <line x1="212" y1="140" x2="140" y2="122" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="140" y1="122" x2="165" y2="114" stroke="var(--danger)" strokeWidth="1.4" />
      <polyline
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2.3"
        points="212,140 165,114 203,74"
        markerEnd="url(#md-arr-warn)"
      />
      <text x="132" y="106" textAnchor="end" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--warn)">
        p₃ clipped to 0!
      </text>
      <text x="207" y="194" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        ℓ₂ diameter grows as O(√d) — slow on huge vocabularies
      </text>

      {/* Right: KL Mirror Descent */}
      <rect x="420" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Kullback–Leibler (KL) Mirror Descent
      </text>
      <text x="436" y="48" fontSize="9.5" fill="var(--text-muted)">
        Multiplicative weights pᵢ ← pᵢ exp(−ηgᵢ)/Z stay strictly interior (pᵢ &gt; 0)
      </text>

      <polygon points="613,68 518,172 708,172" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="613" y="61" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        e₁ = (1,0,0)
      </text>
      <text x="508" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e₂
      </text>
      <text x="718" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e₃
      </text>

      <circle cx="618" cy="140" r="4.5" fill="var(--accent)" />
      <text x="626" y="144" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        p₀
      </text>
      <path
        d="M 618 140 Q 598 112 612 74"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.5"
        markerEnd="url(#md-arr-ok)"
      />
      <text x="613" y="194" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        KL diameter is ln d ⇒ O(√(T ln d)) regret (exponentially better!)
      </text>
    </svg>
  );
}

export const varianceReductionAndMirrorDescentTopic: Topic = {
  id: 'variance-reduction-and-mirror-descent',
  number: '5.1',
  title: 'Stochastic Variance Reduction (SVRG) & Mirror Descent Geometry',
  summary:
    'Why mini-batch Stochastic Gradient Descent (SGD) stalls at an O(σ²/T) / O(1/√T) noise floor, how Stochastic Variance Reduced Gradient (SVRG) and SAGA restore linear convergence via anchor snapshots, and how Bregman Divergences and Kullback–Leibler (KL) Mirror Descent yield dimension-free Multiplicative Weights for online Hedge and RLHF.',
  status: 'ready',
  sections: [
    {
      id: 'sgd-noise-floor-and-svrg',
      number: '5.1.1',
      title: 'Stochastic Gradient Variance & SVRG Anchor Snapshots',
      depth: 'concept',
      summary:
        'From hand-traceable 2-sample Empirical Risk Minimization (ERM) variance traps to formal O(1/√T) vs. O(exp(-T)) convergence rates, Stochastic Variance Reduced Gradient (SVRG) control variates, and SAGA vs. mini-batch SGD deep learning trade-offs.',
      prerequisites: ['optim-04-gradients-linesearch', 'optim-03-kkt-sgd'],
      terms: [
        'Stochastic Gradient Descent (SGD)',
        'Empirical Risk Minimization (ERM)',
        'Stochastic Variance Reduced Gradient (SVRG)',
        'Stochastic Average Gradient (SAG)',
      ],
      slides: [
        {
          id: 'sgd-noise-floor-basics',
          title: 'Why Mini-Batch SGD Stalls: The Variance Floor at x*',
          subtitle:
            'In Empirical Risk Minimization (ERM), Stochastic Gradient Descent (SGD) stays noisy at x*—motivating Gradient Descent (GD) vs. Stochastic Variance Reduced Gradient (SVRG)',
          tag: 'Basics · Finite-Sum ERM',
          fragments: 2,
          takeaway:
            'Individual loss gradients ∇fᵢ(x*) are nonzero even when their average ∇f(x*) = 0; constant-step SGD bounces inside a ball of radius ~ ησ*², forcing step-size decay.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SgdNoiseFloorSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Hand-Traceable 2-Sample Quadratic (x* = 0)
                    </div>
                    <MathFormula
                      tex="f(x) = \tfrac{1}{2}\big(f_1(x) + f_2(x)\big), \quad f_1(x) = 0.75(x-2)^2, \quad f_2(x) = 0.25(x+6)^2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      At <MathFormula tex="x^* = 0" />, the full average gradient is{' '}
                      <MathFormula tex="\nabla f(0) = \tfrac{1}{2}(-3 + 3) = 0" />, yet{' '}
                      <MathFormula tex="\nabla f_1(0) = -3" /> and <MathFormula tex="\nabla f_2(0) = +3" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Constant Step η Creates an Irreducible Noise Ball
                    </div>
                    <MathFormula
                      tex="\mathbb{E}\big[\|\nabla f_i(x^*) - \nabla f(x^*)\|^2\big] = \sigma_*^2 = 9.0 \implies x_{t+1} = x^* \pm 3\eta"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Unlike full-batch <strong>Gradient Descent (GD)</strong>, constant-step{' '}
                      <strong>SGD</strong> with <MathFormula tex="\eta = 0.25" /> kicks itself away from{' '}
                      <MathFormula tex="x^* = 0" /> by <MathFormula tex="\pm 0.75" /> on every single sample!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This is the central distinction between deterministic and stochastic optimization. In full-batch{' '}
                <strong>Gradient Descent (GD)</strong>, <MathFormula tex="\nabla f(x_t) \to 0" /> smoothly as{' '}
                <MathFormula tex="x_t \to x^*" />. In <strong>Empirical Risk Minimization (ERM)</strong>{' '}
                <MathFormula tex="\min_x \frac{1}{n}\sum_{i=1}^n f_i(x)" />, conflicting data points pull in opposite
                directions at <MathFormula tex="x^*" /> (<MathFormula tex="\sigma_*^2 &gt; 0" /> unless the model
                perfectly interpolates every point).
              </p>
            </>
          ),
        },
        {
          id: 'sgd-formal-rate-bottleneck',
          title: 'Formal Convergence Bounds: Why Decaying η Slows SGD to O(1/√T)',
          subtitle:
            'Bounding Stochastic Gradient Descent (SGD) under smoothness L, strong convexity μ, and gradient variance σ²',
          tag: 'Formal Theory · Convergence Rates',
          fragments: 1,
          takeaway:
            'Decaying η_t ~ 1/(μt) kills the noise ball at the cost of collapsing linear exp(-T) convergence to sublinear O(σ²/(μ²T)) (strongly convex) or O(1/√T) (convex).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Constant vs. Diminishing Step-Size Trade-Off in SGD
                </div>
                <MathFormula
                  tex="\mathbb{E}\big[f(x_T) - f(x^*)\big] \;\le\; \underbrace{(1 - \eta\mu)^T \big(f(x_0) - f(x^*)\big)}_{\text{Linear bias decay}} \;+\; \underbrace{\frac{\eta L \sigma^2}{2\mu}}_{\text{Constant-}\eta\text{ variance floor}}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Setting a decaying schedule <MathFormula tex="\eta_t = \frac{2}{\mu(t + 1)}" /> drives the variance term
                  to zero, yielding <MathFormula tex="O\!\left(\frac{L\sigma^2}{\mu^2 T}\right)" /> for{' '}
                  <MathFormula tex="\mu" />-strongly convex objectives and <MathFormula tex="O(1/\sqrt{T})" /> for
                  general convex losses—meaning <strong>100× more gradient calls</strong> for every 10× extra accuracy!
                </p>
              </div>
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Gradient Evaluations to Reach Accuracy ε = 10⁻⁴ (n = 10,000, κ = 100)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Mini-Batch SGD (diminishing ηₜ)',
                      sublabel: 'O(σ² / (μ² ε)) sublinear tail',
                      value: 10000000,
                      displayValue: '~10⁷ evals',
                      tone: 'danger',
                    },
                    {
                      label: 'Full-Batch GD (constant η = 1/L)',
                      sublabel: 'n · κ log(1/ε) per step',
                      value: 9200000,
                      displayValue: '~9.2×10⁶ evals',
                      tone: 'warn',
                    },
                    {
                      label: 'SVRG (anchor epoch m = 2κ)',
                      sublabel: 'O((n + κ) log(1/ε)) linear!',
                      value: 110000,
                      displayValue: '~1.1×10⁵ evals',
                      tone: 'ok',
                    },
                  ]}
                  footnote="SVRG decouples dataset size n from condition number κ = L/μ, beating both SGD and full-batch GD by ~90× here."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the dramatic separation on well-sized finite-sum convex problems (e.g., Ridge/Logistic Regression,
                kernel machines): full-batch GD pays <MathFormula tex="O(n \kappa \log(1/\epsilon))" />, SGD avoids{' '}
                <MathFormula tex="n" /> but pays <MathFormula tex="O(1/\epsilon)" /> (or <MathFormula tex="O(1/\epsilon^2)" />{' '}
                without strong convexity), while <strong>Stochastic Variance Reduced Gradient (SVRG)</strong> achieves the
                additive sum <MathFormula tex="O((n + \kappa)\log(1/\epsilon))" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'Accelerating Stochastic Gradient Descent using Predictive Variance Reduction',
              authors: 'Johnson, R. & Zhang, T.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 26)',
              year: 2013,
            },
          ],
        },
        {
          id: 'svrg-control-variate-derivation',
          title: 'SVRG Control Variates: Restoring Linear Convergence',
          subtitle:
            'How Stochastic Variance Reduced Gradient (SVRG) constructs an unbiased, zero-limiting-variance estimator from periodic snapshot anchors',
          tag: 'Mechanism · Variance Reduction',
          fragments: 1,
          takeaway:
            'SVRG anchors each epoch at snapshot x̃ with full gradient ∇f(x̃); subtracting ∇fᵢ(x̃) − ∇f(x̃) preserves E[v_t] = ∇f(x_t) while driving variance to 0 linearly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="SVRG Control Variate: Unbiasedness & Variance Collapse"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Anchor snapshot & control-variate estimator',
                    tex: 'v_t = \\nabla f_{i_t}(x_t) - \\nabla f_{i_t}(\\tilde{x}) + \\nabla f(\\tilde{x}), \\qquad \\nabla f(\\tilde{x}) = \\frac{1}{n}\\sum_{j=1}^n \\nabla f_j(\\tilde{x})',
                    note: 'Compute the full gradient ∇f(x̃) once every m inner steps; each inner step needs only 2 stochastic evaluations (at x_t and x̃).',
                  },
                  {
                    label: 'Exact unbiasedness (zero bias)',
                    tex: '\\mathbb{E}_{i_t}[v_t \\mid x_t] = \\mathbb{E}[\\nabla f_{i_t}(x_t)] - \\mathbb{E}[\\nabla f_{i_t}(\\tilde{x})] + \\nabla f(\\tilde{x}) = \\nabla f(x_t)',
                    note: 'Because i_t is sampled uniformly from {1, …, n}, E[∇f_{i_t}(x̃)] cancels ∇f(x̃) identically.',
                  },
                  {
                    label: 'Variance shrinks with distance to x*',
                    tex: '\\mathbb{E}\\big[\\|v_t - \\nabla f(x_t)\\|^2\\big] \\le 4L\\big(f(x_t) - f(x^*) + f(\\tilde{x}) - f(x^*)\\big) \\xrightarrow{x_t, \\tilde{x} \\to x^*} 0',
                    note: 'As both the iterate x_t and epoch anchor x̃ approach x*, the variance itself vanishes—eliminating the σ*² floor!',
                  },
                  {
                    label: 'Epoch linear contraction (Johnson & Zhang, 2013)',
                    tex: '\\mathbb{E}[f(\\tilde{x}_{s+1}) - f(x^*)] \\le \\left(\\frac{1}{\\mu\\eta(1 - 2L\\eta)m} + \\frac{2L\\eta}{1 - 2L\\eta}\\right) \\mathbb{E}[f(\\tilde{x}_s) - f(x^*)]',
                    note: 'Choosing constant η = 1/(10L) and epoch length m ≈ 20κ forces contraction factor ρ < 0.5 per epoch: O((n + κ) log(1/ε)) total gradient calls.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Why It Works Intuitively: Control Variates in Monte Carlo
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Suppose you want to estimate <MathFormula tex="\mathbb{E}[X]" /> using a correlated baseline{' '}
                    <MathFormula tex="Y" /> whose true mean <MathFormula tex="\mathbb{E}[Y]" /> you already paid to
                    compute. The estimator <MathFormula tex="X - Y + \mathbb{E}[Y]" /> keeps the exact mean{' '}
                    <MathFormula tex="\mathbb{E}[X]" />, while replacing <MathFormula tex="\operatorname{Var}(X)" /> with{' '}
                    <MathFormula tex="\operatorname{Var}(X - Y) \approx O(L^2 \|x_t - \tilde{x}\|^2) \to 0" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that <strong>SVRG</strong> pays a small price per epoch: one full <MathFormula tex="O(n)" />{' '}
                gradient pass at <MathFormula tex="\tilde{x}" /> plus <MathFormula tex="2m" /> stochastic gradients inside
                the inner loop (since we evaluate both <MathFormula tex="\nabla f_{i_t}(x_t)" /> and{' '}
                <MathFormula tex="\nabla f_{i_t}(\tilde{x})" />). Choosing <MathFormula tex="m \approx n" /> (or{' '}
                <MathFormula tex="2\kappa" />) amortizes the full pass to just <MathFormula tex="3\times" /> the cost of
                a standard data epoch while upgrading convergence from polynomial to exponential!
              </p>
            </>
          ),
          references: [
            {
              label: 'Accelerating Stochastic Gradient Descent using Predictive Variance Reduction',
              authors: 'Johnson, R. & Zhang, T.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 26)',
              year: 2013,
            },
          ],
        },
        {
          id: 'svrg-saga-sgd-tradeoffs',
          title: 'SVRG vs. SAGA vs. Mini-Batch SGD: Memory & Deep Learning Reality',
          subtitle:
            'Comparing Stochastic Variance Reduced Gradient (SVRG) against Stochastic Average Gradient (SAG) / SAGA and modern deep-learning constraints',
          tag: 'Trade-Offs · Systems & Memory',
          fragments: 1,
          takeaway:
            'SVRG trades 2× compute/step for O(d) memory; SAGA trades O(nd) gradient table memory for 1 eval/step; both lose efficacy under data augmentation and non-stationary deep nets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Two-Loop SVRG Epoch Implementation"
                filename="svrg_epoch.py"
                language="python"
                code={SVRG_PYTHON_CODE}
                steps={[
                  {
                    title: 'Compute outer anchor full gradient',
                    lines: [2, 3, 4],
                    tag: 'O(n) Anchor',
                    explanation:
                      'Evaluates full_grad(x_anchor) across all n training examples once per epoch, storing only a single d-dimensional vector mu_anchor.',
                  },
                  {
                    title: 'Form unbiased variance-reduced update',
                    lines: [7, 8, 9, 10, 11],
                    tag: 'Control Variate',
                    explanation:
                      'Each inner step samples index i and computes the difference f_grad(i, x) - f_grad(i, x_anchor) plus mu_anchor—2 stochastic backward passes per step.',
                  },
                  {
                    title: 'Refresh snapshot x_anchor for next epoch',
                    lines: [13, 14],
                    tag: 'Epoch Advance',
                    explanation:
                      'Resets the anchor closer to x*, shrinking ||x - x_anchor|| and tightening the variance bound exponentially every outer epoch.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Memory, Compute &amp; Applicability Matrix
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Method</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Extra Memory</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Grads / Step</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Convex Rate</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Best Domain</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>Mini-Batch SGD</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>O(d)</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>1 batch</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>O(1/(μT))</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Streaming web data, deep neural nets</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>SVRG</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>2d (x̃, μ̃)</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>2 + n/m</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>O((n+κ) log 1/ε)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Large-d finite-sum ERM (Generalized Linear Model [GLM], Support Vector Machine [SVM])</td>
                        </tr>
                        <tr>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>SAGA (SAG ext.)</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>O(nd) (or O(n) GLMs)</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>1</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>O((n+κ) log 1/ε)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Sparse GLMs (scikit-learn saga)</td>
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
              <Callout kind="pitfall" title="Why SVRG & SAGA Rarely Appear in LLM Pretraining">
                Two realities break variance reduction on deep neural nets (Defazio &amp; Bottou, 2019): (1) random data
                augmentation / dropout / streaming trillion-token datasets mean <MathFormula tex="n \to \infty" /> (no
                fixed finite sum to snapshot!); (2) over one epoch <MathFormula tex="m" /> of a Large Language Model,{' '}
                <MathFormula tex="x_t" /> moves far enough in non-convex weight space that{' '}
                <MathFormula tex="\nabla f_{i_t}(\tilde{x})" /> decorrelates from{' '}
                <MathFormula tex="\nabla f_{i_t}(x_t)" />, doubling variance instead of reducing it! Meanwhile,
                scikit-learn uses SAGA in <MathFormula tex="O(n)" /> scalar memory for generalized linear models (GLMs)
                where gradients are scalar multiples of feature rows.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'SAGA: A Fast Incremental Gradient Method With Support for Non-Strongly Convex Composite Objectives',
              authors: 'Defazio, A., Bach, F., & Lacoste-Julien, S.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 27)',
              year: 2014,
            },
          ],
        },
        {
          id: 'check-svrg-noise-floor',
          title: 'Diagnostic Check: Variance Reduction & SGD Noise Floor',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'SVRG preserves unbiasedness via a periodic full-gradient anchor and cancels per-sample variance at x*, whereas constant-step SGD stalls in an O(ησ*²) ball.',
          visual: (
            <CheckQuestion
              scenario="You are fitting a strongly convex L₂-regularized logistic regression model (n = 50,000 fixed examples, d = 2,000 features) to high precision ε = 10⁻⁶. Mini-batch SGD with constant learning rate η plateaus at objective gap 10⁻², and storing an n × d gradient table (800 MB per replica) for SAGA is disallowed by memory limits."
              prompt="Which property enables Stochastic Variance Reduced Gradient (SVRG) to break past the 10⁻² noise floor to 10⁻⁶ linearly using only O(d) extra memory?"
              options={[
                {
                  id: 'a',
                  label: 'SVRG projects every stochastic gradient onto the active KKT constraint cone to zero out noise',
                  detail: 'Unconstrained logistic regression has no KKT inequality cone; projection does not cancel ERM sample variance.',
                },
                {
                  id: 'b',
                  label: 'SVRG pairs a periodic full-gradient anchor ∇f(x̃) with difference ∇fᵢ(xₜ) − ∇fᵢ(x̃), keeping E[vₜ] = ∇f(xₜ) while variance shrinks to 0 as xₜ, x̃ → x*',
                  detail: 'Requires only 2 extra d-vectors (x̃ and ∇f(x̃)) and achieves linear O((n + κ) log(1/ε)) convergence.',
                },
                {
                  id: 'c',
                  label: 'SVRG replaces mini-batch sampling with a decaying step size ηₜ = 1/t² to eliminate variance',
                  detail: 'Decaying ηₜ = 1/t² freezes progress far from x* and yields sublinear convergence, never linear exp(−T).',
                },
                {
                  id: 'd',
                  label: 'SVRG computes exact second-order Hessian-vector products at every inner iteration',
                  detail: 'SVRG is strictly a first-order method using gradient differences, not Hessian-vector products.',
                },
              ]}
              correctId="b"
              explanation="Stochastic Variance Reduced Gradient (SVRG) uses a periodic snapshot x̃ and its full gradient ∇f(x̃) to form the control variate v_t = ∇fᵢ(x_t) − ∇fᵢ(x̃) + ∇f(x̃). It stays strictly unbiased, needs only O(d) extra state, and collapses variance to 0 as x_t and x̃ approach x*."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly SVRG fits the finite-sum convex regime when <MathFormula tex="n" /> is moderate and
                storing <MathFormula tex="O(nd)" /> SAGA tables is too expensive.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mirror-descent-bregman-geometry',
      number: '5.1.2',
      title: 'Bregman Divergences, Mirror Descent & Simplex Geometry',
      depth: 'mechanism',
      summary:
        'Leaving Euclidean geometry cleanly via Bregman Divergences and Mirror Descent—deriving Multiplicative Weights / Exponentiated Gradient on the probability simplex from Kullback–Leibler (KL) divergence, with Staff-level applications to online Hedge and Reinforcement Learning from Human Feedback (RLHF).',
      prerequisites: ['sgd-noise-floor-and-svrg'],
      terms: [
        'Projected Gradient Descent (PGD)',
        'Mirror Descent (MD)',
        'Bregman Divergence',
        'Kullback–Leibler (KL) Divergence',
        'Exponentiated Gradient (EG)',
        'Reinforcement Learning from Human Feedback (RLHF)',
      ],
      slides: [
        {
          id: 'euclidean-failure-on-simplex',
          title: 'Why Euclidean Geometry Fails on Probability Simplices',
          subtitle:
            'Comparing Euclidean Projected Gradient Descent (PGD) against Mirror Descent (MD) when optimizing over d = 50,000 probability weights',
          tag: 'Basics · Non-Euclidean Geometry',
          fragments: 2,
          takeaway:
            'Euclidean ℓ₂ balls fit unconstrained vectors poorly on the probability simplex Δ_d, suffering O(√d) dimension penalties and hard-clipping coordinates to 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SimplexMirrorVsPgdSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Euclidean ℓ₂ Geometry on Simplex Δ_d
                    </div>
                    <MathFormula
                      tex="\Delta_d = \big\{p \in \mathbb{R}^d_{\ge 0} : \textstyle\sum_{i=1}^d p_i = 1\big\}, \qquad \|g\|_\infty \le 1 \implies \|g\|_2 \le \sqrt{d}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When loss vectors have bounded entries <MathFormula tex="\|g_t\|_\infty \le 1" />, the Euclidean
                      dual norm <MathFormula tex="\|g_t\|_2" /> blows up by <MathFormula tex="\sqrt{d}" /> and{' '}
                      <strong>Projected Gradient Descent (PGD)</strong> clips entries to zero on boundary hits.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Simplex ℓ₁ / Entropy Geometry (ln d)
                    </div>
                    <MathFormula
                      tex="\text{KL}(p \,\|\, u) \le \ln d \;\; \text{vs.} \;\; \|p - u\|_2 \le \sqrt{2}, \quad \text{dual } \|g\|_\infty \le 1"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Matching the proximal penalty to the simplex via <strong>Mirror Descent (MD)</strong> pairs{' '}
                      <MathFormula tex="\|p\|_1 = 1" /> with dual norm <MathFormula tex="\|g\|_\infty" />—replacing{' '}
                      <MathFormula tex="\sqrt{d}" /> with <MathFormula tex="\sqrt{\ln d}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In <strong>Large Language Model (LLM)</strong> token distributions or multi-arm routing where{' '}
                <MathFormula tex="d \ge 50{,}000" />, <MathFormula tex="\sqrt{d} \approx 224" /> while{' '}
                <MathFormula tex="\sqrt{\ln d} \approx 3.3" /> — nearly a <strong>70× improvement</strong> in theoretical
                convergence bound strictly by changing the geometry of distance!
              </p>
            </>
          ),
        },
        {
          id: 'bregman-divergence-mirror-map',
          title: 'Bregman Divergences & Dual-Space Mirror Maps',
          subtitle:
            'Formalizing Mirror Descent via a strictly convex distance-generating potential ψ(x) and its induced Bregman divergence D_ψ(x, y)',
          tag: 'Formal Theory · Bregman Geometry',
          fragments: 2,
          takeaway:
            'Mirror Descent maps x_t to dual space θ_t = ∇ψ(x_t), takes a gradient step θ_t − ηg_t in the dual, and maps back via the Bregman proximal projection.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Bregman Divergence &amp; Proximal Mirror Step
                </div>
                <MathFormula
                  tex="D_\psi(x, y) \;=\; \psi(x) - \psi(y) - \langle \nabla\psi(y),\, x - y \rangle \;\ge\; 0"
                  display
                />
                <MathFormula
                  tex="x_{t+1} \;=\; \arg\min_{x \in \mathcal{C}} \Big\{ \langle g_t, x \rangle + \frac{1}{\eta} D_\psi(x, x_t) \Big\}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <MathFormula tex="D_\psi(x, y)" /> is the vertical gap at <MathFormula tex="x" /> between{' '}
                  <MathFormula tex="\psi(x)" /> and its first-order Taylor tangent at <MathFormula tex="y" />. When{' '}
                  <MathFormula tex="\psi(x) = \frac{1}{2}\|x\|_2^2" />, <MathFormula tex="D_\psi(x, y) = \frac{1}{2}\|x - y\|_2^2" />,
                  recovering standard Euclidean Projected GD!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Primal → Dual → Primal Diagram
                    </div>
                    <MathFormula
                      tex="\nabla\psi(y_{t+1}) = \nabla\psi(x_t) - \eta g_t, \quad x_{t+1} = \arg\min_{x \in \mathcal{C}} D_\psi(x, y_{t+1})"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because gradients <MathFormula tex="g_t" /> live in the <em>dual space</em>,{' '}
                      <MathFormula tex="\nabla\psi" /> is the mirror map that lifts <MathFormula tex="x_t" /> into dual
                      coordinates so <MathFormula tex="-\eta g_t" /> can be added cleanly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Key Properties (Non-Symmetric!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="D_\psi(x, y) \ge 0" /> with equality iff <MathFormula tex="x = y" /> (when{' '}
                      <MathFormula tex="\psi" /> is strictly convex), and <MathFormula tex="D_\psi(\cdot, y)" /> is
                      always convex in its first argument—but in general{' '}
                      <MathFormula tex="D_\psi(x, y) \neq D_\psi(y, x)" /> (e.g., KL divergence).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In the three-point Bregman identity{' '}
                <MathFormula tex="\langle \nabla\psi(z) - \nabla\psi(y), z - x \rangle = D_\psi(x, y) - D_\psi(x, z) - D_\psi(z, y)" />,
                the Euclidean law of cosines generalizes verbatim to any Bregman divergence—which is why Mirror Descent
                achieves <MathFormula tex="O(\sqrt{T})" /> regret with diameter measured by{' '}
                <MathFormula tex="D_\psi(x^*, x_0)" /> instead of <MathFormula tex="\|x^* - x_0\|_2^2" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Problem Complexity and Method Efficiency in Optimization',
              authors: 'Nemirovski, A. & Yudin, D. B.',
              venue: 'Wiley',
              year: 1983,
            },
            {
              label: 'Mirror Descent and Nonlinear Projected Subgradient Methods for Convex Optimization',
              authors: 'Beck, A. & Teboulle, M.',
              venue: 'Operations Research Letters, 31(3)',
              year: 2003,
            },
          ],
        },
        {
          id: 'kl-exponentiated-gradient-derivation',
          title: 'Deriving Exponentiated Gradient (Hedge) from KL Divergence',
          subtitle:
            'Choosing negative Shannon entropy as the mirror map turns Kullback–Leibler (KL) Mirror Descent into the closed-form Multiplicative Weights / Exponentiated Gradient (EG) rule',
          tag: 'Mechanism · Multiplicative Weights',
          fragments: 1,
          takeaway:
            'Negative Shannon entropy induces KL divergence; solving the KKT optimality condition for the simplex mirror step yields p_{t+1,i} ∝ p_{t,i} exp(−η g_{t,i}) and O(√(T ln d)) regret.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Mirror Descent on Δ_d with Negative Shannon Entropy"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Negative Shannon entropy mirror map → KL divergence',
                    tex: '\\psi(p) = \\sum_{i=1}^d p_i \\ln p_i \\implies D_\\psi(p, p_t) = \\sum_{i=1}^d p_i \\ln\\frac{p_i}{p_{t,i}} = D_{\\mathrm{KL}}(p \\,\\|\\, p_t)',
                    note: 'Note ∇ψ(p)_i = 1 + ln p_i, so ψ is 1-strongly convex with respect to the ℓ₁ norm on Δ_d (Pinsker’s inequality)!',
                  },
                  {
                    label: 'Lagrangian with simplex normalization constraint ∑ pᵢ = 1',
                    tex: '\\mathcal{L}(p, \\nu) = \\sum_{i=1}^d g_{t,i} p_i + \\frac{1}{\\eta}\\sum_{i=1}^d p_i \\ln\\frac{p_i}{p_{t,i}} + \\nu\\left(\\sum_{i=1}^d p_i - 1\\right)',
                    note: 'Non-negativity p_i > 0 is enforced automatically because ln(p_i) acts as a natural log barrier at 0.',
                  },
                  {
                    label: 'KKT stationarity ∂L/∂pᵢ = 0',
                    tex: 'g_{t,i} + \\frac{1}{\\eta}\\big(\\ln p_i - \\ln p_{t,i} + 1\\big) + \\nu = 0 \\implies p_i \\propto p_{t,i} \\exp(-\\eta g_{t,i})',
                    note: 'Exponentiating shifts additive dual steps −η g_t into multiplicative weight updates!',
                  },
                  {
                    label: 'Normalize via partition function Z_t (Hedge / EG)',
                    tex: 'p_{t+1, i} = \\frac{p_{t,i} \\exp(-\\eta g_{t,i})}{\\sum_{j=1}^d p_{t,j} \\exp(-\\eta g_{t,j})}, \\qquad \\text{Regret}_T \\le \\sqrt{2 T \\ln d}',
                    note: 'Starting from uniform p_0 = (1/d,…,1/d) with D_KL(u‖p_0) ≤ ln d yields dimension-logarithmic O(√(T ln d)) regret!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Numerical Sanity Check: Step 1 from Uniform p₀ = (1/3, 1/3, 1/3)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    With loss <MathFormula tex="g = (0.1, 1.2, 2.8)" /> and <MathFormula tex="\eta = 0.5" />, unnormalized
                    weights are <MathFormula tex="(e^{-0.05}, e^{-0.60}, e^{-1.40}) \approx (0.951, 0.549, 0.247)" />,
                    normalizing to <MathFormula tex="p_1 \approx (0.544, 0.314, 0.141)" />—strictly positive and zero clipping!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Exponentiated Gradient (EG)</strong> / <strong>Hedge</strong> is ubiquitous in online
                learning, boosting (AdaBoost), and game theory (solving zero-sum matrix games to{' '}
                <MathFormula tex="\epsilon" />-Nash equilibrium in <MathFormula tex="O(\ln d / \epsilon^2)" /> steps):
                because <MathFormula tex="\psi" /> is <MathFormula tex="1" />-strongly convex in{' '}
                <MathFormula tex="\|\cdot\|_1" />, the dual norm in the regret bound is{' '}
                <MathFormula tex="\|g_t\|_\infty" /> rather than <MathFormula tex="\|g_t\|_2" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting',
              authors: 'Freund, Y. & Schapire, R. E.',
              venue: 'Journal of Computer and System Sciences, 55(1)',
              year: 1997,
            },
          ],
        },
        {
          id: 'staff-app-hedge-and-rlhf-kl',
          title: 'Staff Application: Online Hedge & RLHF Kullback–Leibler (KL) Penalties',
          subtitle:
            'How Reinforcement Learning from Human Feedback (RLHF) alignment of a Large Language Model (LLM) is an exact KL Mirror-Descent / Bregman proximal objective',
          tag: 'Staff App · Alignment & Online Systems',
          fragments: 2,
          takeaway:
            'RLHF maximizes expected reward minus β D_KL(π‖π_ref), whose closed-form optimum is the Boltzmann tilt π*(y|x) ∝ π_ref(y|x) exp(R(x,y)/β)—a single KL Mirror Descent step.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  RLHF Alignment as KL-Regularized Mirror Proximal Step
                </div>
                <MathFormula
                  tex="\max_{\pi} \; \mathbb{E}_{x \sim \mathcal{D},\, y \sim \pi(\cdot|x)}\big[R(x, y)\big] - \beta \, D_{\mathrm{KL}}\big(\pi(\cdot|x) \,\|\, \pi_{\mathrm{ref}}(\cdot|x)\big)"
                  display
                />
                <MathFormula
                  tex="\implies \quad \pi^*(y \mid x) \;=\; \frac{1}{Z(x)} \, \pi_{\mathrm{ref}}(y \mid x) \exp\!\left(\frac{R(x, y)}{\beta}\right)"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Compare directly to the KL Mirror Descent update with <MathFormula tex="\eta = 1/\beta" /> and{' '}
                  <MathFormula tex="g = -R" />! The inverse temperature <MathFormula tex="\beta" /> prevents policy
                  collapse onto high-reward gibberish (reward hacking) by keeping{' '}
                  <MathFormula tex="\pi" /> close to the pre-aligned reference model <MathFormula tex="\pi_{\mathrm{ref}}" />.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Production RLHF &amp; Direct Preference Optimization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Solving for <MathFormula tex="R(x, y) = \beta \ln\frac{\pi^*(y|x)}{\pi_{\mathrm{ref}}(y|x)} + \beta \ln Z(x)" />{' '}
                      shows why Direct Preference Optimization (DPO) and iterative online RLHF trust regions (Proximal Policy Optimization [PPO] / Group Relative Policy Optimization [GRPO]
                      KL penalties) are mirror-descent steps in policy distribution space!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Online Ad Routing &amp; Expert Ensembles (Hedge)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In production traffic routing across <MathFormula tex="K" /> model endpoints or ad bidders with
                      changing latency/loss <MathFormula tex="g_t \in [0, 1]^K" />, multiplicative weights preserve full
                      exploration support (<MathFormula tex="p_i &gt; 0" />) and adapt exponentially fast when an endpoint
                      recovers—unlike Euclidean PGD which clips idle arms to zero.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="production" title="Choosing β in RLHF / GRPO">
                If <MathFormula tex="\beta \to 0" />, the Mirror Descent step becomes greedily sharp (<MathFormula tex="\eta \to \infty" />),
                collapsing <MathFormula tex="\pi" /> onto a single overfit sequence that exploits reward-model blind spots.
                Keeping <MathFormula tex="\beta \in [0.01, 0.1]" /> bounds the KL drift per update, exactly analogous to
                trust-region Mirror Descent!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Training language models to follow instructions with human feedback',
              authors: 'Ouyang, L., Wu, J., Jiang, X., Almeida, D., Wainwright, C., et al.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 35)',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-mirror-descent-kl',
          title: 'Diagnostic Check: Mirror Descent & Bregman Geometry',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Kullback–Leibler (KL) Mirror Descent matches the ℓ₁/simplex geometry via negative Shannon entropy, shrinking regret dimension scaling from √d (Euclidean PGD) to √(ln d).',
          visual: (
            <CheckQuestion
              scenario="An online routing system maintains probability weights p ∈ Δ_d over d = 65,536 candidate model/cache experts under bounded per-expert losses g_t ∈ [0, 1]^d."
              prompt="Why does Mirror Descent with negative Shannon entropy ψ(p) = ∑ pᵢ ln pᵢ (Exponentiated Gradient / Hedge) outperform Euclidean Projected Gradient Descent (PGD) here?"
              options={[
                {
                  id: 'a',
                  label: 'Its KL divergence diameter is ln d and dual norm is ‖g_t‖_∞ ≤ 1, yielding O(√(T ln d)) regret instead of Euclidean PGD’s O(√(d T))',
                  detail: 'At d = 65,536, √(ln d) ≈ 3.33 vs. √d = 256—and multiplicative updates keep weights strictly positive inside Δ_d.',
                },
                {
                  id: 'b',
                  label: 'Negative Shannon entropy induces the symmetric ℓ₂ Bregman divergence D_ψ(x, y) = ½‖x − y‖₂²',
                  detail: '½‖x − y‖₂² is induced by ψ(x) = ½‖x‖₂², not Shannon entropy (which induces asymmetric KL divergence).',
                },
                {
                  id: 'c',
                  label: 'Exponentiated Gradient sets losing experts to exact zero on step 1 so they never need to be evaluated again',
                  detail: 'Hard-clipping to zero is a flaw of Euclidean PGD; exp(−ηgᵢ) keeps every coordinate strictly positive.',
                },
                {
                  id: 'd',
                  label: 'KL Mirror Descent computes a second-order Newton step in O(d³) time per iteration',
                  detail: 'Multiplicative reweighting + sum normalization takes O(d) time per step, not O(d³).',
                },
              ]}
              correctId="a"
              explanation="Using negative Shannon entropy ψ(p) = ∑ pᵢ ln pᵢ induces the Kullback–Leibler (KL) Bregman divergence, which is 1-strongly convex w.r.t. ‖·‖₁. Pairing primal ‖p‖₁ = 1 with dual ‖g_t‖_∞ ≤ 1 yields O(√(T ln d)) regret—exponentially better in d than Euclidean PGD’s O(√(dT))."
            />
          ),
          notes: (
            <>
              <p>
                Remember the core recipe of Mirror Descent: pick <MathFormula tex="\psi" /> strongly convex in the norm
                that makes your constraint set small (<MathFormula tex="\ell_1" /> on the simplex, spectral/Schatten norm
                on matrices), and the dual norm automatically protects against high dimensionality!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
