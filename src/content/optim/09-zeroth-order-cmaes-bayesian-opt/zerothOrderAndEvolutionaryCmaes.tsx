import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

const CMAES_CODE = `def cmaes_generation(m, sigma, C, B, D, lam=12, mu=6, w=None):
    # 1. Sample lambda candidates from correlated Gaussian N(m, sigma^2 C)
    Z = normal(size=(lam, d))               # Isotropic N(0, I)
    Y = (Z @ diag(D)) @ B.T                 # Y_k ~ N(0, C) since C = B D^2 B^T
    X = m + sigma * Y

    # 2. Evaluate black-box f(X) and rank top mu elites (no gradients!)
    idx = argsort([f(x) for x in X])[:mu]
    y_w = sum(w[i] * Y[idx[i]] for i in range(mu))
    m_new = m + sigma * y_w                 # Recombine mean toward elites

    # 3. Evolution paths p_sigma (step-size CSA) and p_c (rank-1 direction)
    p_sigma = (1 - c_s) * p_sigma + sqrt(c_s * (2 - c_s) * mu_eff) * (C_inv_half @ y_w)
    p_c = (1 - c_c) * p_c + h_sig * sqrt(c_c * (2 - c_c) * mu_eff) * y_w

    # 4. Adapt covariance (rank-1 + rank-mu) and global step-size sigma
    C = (1 - c_1 - c_mu) * C + c_1 * outer(p_c, p_c) + c_mu * rank_mu_sum(Y[idx], w)
    sigma = sigma * exp((c_s / d_s) * (norm(p_sigma) / E_chi_n - 1.0))
    return m_new, sigma, C`;

function BlackBoxVsWhiteBoxSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of white-box automatic differentiation returning exact gradients versus black-box two-point zeroth-order finite differences"
    >
      <defs>
        <marker id="zo-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="zo-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. White-Box Backprop: Exact ∇f(x) in O(1) Passes
      </text>
      <text x="30" y="48" fontSize="9.1" fill="var(--text-muted)">
        Requires differentiable code &amp; activation graph RAM
      </text>
      <rect x="44" y="72" width="128" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="108" y="96" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Forward f(x)
      </text>
      <text x="108" y="114" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">Stores activations</text>
      <line x1="172" y1="99" x2="218" y2="99" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#zo-arr-ok)" />
      <rect x="222" y="72" width="150" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="297" y="96" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Backward ∇f(x)
      </text>
      <text x="297" y="114" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">O(1/ε²) dim-free!</text>
      <text x="207" y="168" textAnchor="middle" fontSize="8.6" fill="var(--danger)">
        Broken on compilers, RL simulators, discrete knobs, or VRAM caps
      </text>

      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--warn)">
        B. Black-Box Oracle: 2-Point Finite-Difference Probe
      </text>
      <text x="436" y="48" fontSize="9.1" fill="var(--text-muted)">
        Evaluates f(x + μu) and f(x − μu) along random direction u
      </text>
      <rect x="454" y="72" width="142" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="525" y="95" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Probe x ± μu
      </text>
      <text x="525" y="113" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Zero backprop RAM!</text>
      <line x1="596" y1="99" x2="634" y2="99" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#zo-arr-warn)" />
      <rect x="638" y="72" width="144" height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="710" y="95" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ĝ = (Δf / 2μ) u
      </text>
      <text x="710" y="113" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Unbiased for ∇f_μ</text>
      <text x="613" y="168" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Pays O(d) variance factor ⇒ O(d/ε²) queries!
      </text>
    </svg>
  );
}

function CmaesEllipseSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Nelder-Mead simplex degenerating into a flat triangle versus CMA-ES covariance matrix adaptation aligning its Gaussian sampling cloud with a narrow valley"
    >
      <defs>
        <marker id="cma-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Nelder–Mead Simplex: Degeneracy at d &gt; 10
      </text>
      <text x="30" y="48" fontSize="9.1" fill="var(--text-muted)">
        Reflects/contracts d + 1 vertices — collapses flat on narrow canyons
      </text>
      <ellipse cx="220" cy="118" rx="124" ry="30" transform="rotate(-18 220 118)" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <polygon points="142,134 218,116 178,125" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2.2" />
      <circle cx="322" cy="86" r="4.5" fill="var(--ok)" />
      <text x="322" y="75" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">x*</text>
      <text x="207" y="176" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Flat collinear simplex stalls without convergence guarantee!
      </text>

      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. CMA-ES: Rank-μ Covariance &amp; Step-Size Paths
      </text>
      <text x="436" y="48" fontSize="9.1" fill="var(--text-muted)">
        Elites rotate N(m, σ²C) toward H⁻¹ eigenvector automatically
      </text>
      <ellipse cx="628" cy="118" rx="124" ry="30" transform="rotate(-18 628 118)" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <circle cx="526" cy="144" r="18" fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="3 2" />
      <ellipse cx="634" cy="114" rx="40" ry="11" transform="rotate(-18 634 114)" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.3" points="526,144 634,114 714,90" markerEnd="url(#cma-arr-ok)" />
      <circle cx="724" cy="86" r="4.5" fill="var(--ok)" />
      <text x="613" y="176" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        p_c + rank-μ learn valley shape; p_σ scales σ along ridge!
      </text>
    </svg>
  );
}

export const zerothOrderAndEvolutionaryCmaesTopic: Topic = {
  id: 'zeroth-order-and-evolutionary-cmaes',
  number: '9.1',
  title: 'Zeroth-Order SGD, Dimension Penalties & CMA-ES Adaptation',
  summary:
    'Optimizing black-box objectives when gradients are unavailable, non-differentiable, or too expensive to backpropagate: 2-point finite-difference estimators, the fundamental O(d/ε²) dimension penalty, smoothing radius bias–variance cliffs, Nelder–Mead simplex degeneracy, and CMA-ES covariance & evolution paths.',
  status: 'ready',
  sections: [
    {
      id: 'zeroth-order-sgd-and-dimension-penalty',
      number: '9.1.1',
      title: 'Black-Box Oracles, 2-Point Zeroth-Order SGD & The O(d/ε²) Penalty',
      depth: 'concept',
      summary:
        'From hand-traceable 2-point finite differences on a 2D quadratic to Nesterov–Spokoiny Gaussian smoothing, deriving why zeroth-order SGD pays an unavoidable O(d) variance factor over first-order methods, and balancing smoothing radius μ against simulator noise.',
      prerequisites: ['optim-04-gradients-linesearch', 'optim-05-svrg-nonconvex'],
      terms: [
        'Black-Box Optimization',
        'Zeroth-Order SGD (ZO-SGD)',
        'Gaussian Smoothing Surrogate',
        'Two-Point Gradient Estimator',
        'Dimension Penalty O(d/ε²)',
      ],
      slides: [
        {
          id: 'black-box-zeroth-order-intuition',
          title: 'When Gradients Vanish: Black-Box Optimization & 2-Point Probes',
          subtitle:
            'Tuning compilers, RL simulators, hyperparameters, and inference-VRAM-bound models using only scalar function queries f(x)',
          tag: 'Basics · Black-Box Optimization',
          fragments: 2,
          takeaway:
            'When autodiff cannot cross non-differentiable code or backprop exceeds VRAM, symmetric 2-point random finite differences estimate directional derivatives using only two forward calls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BlackBoxVsWhiteBoxSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Where Gradients Are Absent or Unusable
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Compiler passes</strong> (LLVM inline thresholds), <strong>hyperparameter tuning</strong>{' '}
                      (validation loss over discrete/continuous recipes), <strong>physics/RL simulators</strong>{' '}
                      (non-differentiable contact collisions), and <strong>30B+ LLM tuning</strong> where storing
                      backprop activations overflows GPU HBM.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      2. Hand-Traceable 2-Point Probe on f(x) = x₁² + 4x₂²
                    </div>
                    <MathFormula
                      tex="\hat{g}(x) = \frac{f(x + \mu u) - f(x - \mu u)}{2\mu}\,u, \quad x = (1, 1), \; u = (1, -1), \; \mu = 0.1"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="f(1.1, 0.9) = 4.45" />, <MathFormula tex="f(0.9, 1.1) = 5.65" />, so{' '}
                      <MathFormula tex="\frac{4.45 - 5.65}{0.2}(1, -1) = (-6, +6)" /> — notice the inner product{' '}
                      <MathFormula tex="\langle \nabla f(1,1), (-6,6)\rangle = (2,8)\cdot(-6,6) = +36 &gt; 0" /> (a valid
                      stochastic projection of <MathFormula tex="\nabla f" />)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>central 2-point differences</strong> <MathFormula tex="[f(x+\mu u) - f(x-\mu u)]/(2\mu)" />{' '}
                dramatically beat 1-point REINFORCE probes <MathFormula tex="[f(x+\mu u)/\mu]u" />: subtracting{' '}
                <MathFormula tex="f(x - \mu u)" /> cancels both the baseline value <MathFormula tex="f(x)" /> and all
                even Taylor terms <MathFormula tex="O(\mu^2)" />, leaving only an <MathFormula tex="O(\mu^2)" /> bias
                instead of <MathFormula tex="O(\mu)" />!
              </p>
            </>
          ),
        },
        {
          id: 'zosgd-gaussian-smoothing-dimension-penalty',
          title: 'Formal Theory: Gaussian Smoothing & The O(d/ε²) Dimension Penalty',
          subtitle:
            'Proving unbiasedness of 2-point zeroth-order gradients for the smoothed surrogate f_μ(x) and deriving the unavoidable Ω(d) query multiplier',
          tag: 'Formal Theory · Nesterov–Spokoiny',
          fragments: 1,
          takeaway:
            'Random 2-point estimators capture only 1/d of the gradient’s squared norm per query, inflating variance by O(d) and forcing O(d/ε²) convex (or O(d/ε⁴) non-convex) query complexity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="2-Point Zeroth-Order SGD: Unbiasedness & O(d) Variance Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Gaussian-smoothed surrogate objective',
                    tex: 'f_\\mu(x) = \\mathbb{E}_{u \\sim \\mathcal{N}(0, I_d)}\\big[f(x + \\mu u)\\big], \\qquad |f_\\mu(x) - f(x)| \\le \\frac{\\mu^2 L d}{2}',
                    note: 'Convolving even a nonsmooth f with a tiny Gaussian ball makes f_μ smooth everywhere while remaining within O(μ²Ld) of f!',
                  },
                  {
                    label: 'Exact Stein-identity unbiasedness of 2-point probe',
                    tex: '\\mathbb{E}_u\\!\\left[\\frac{f(x + \\mu u) - f(x - \\mu u)}{2\\mu}\\, u\\right] = \\nabla f_\\mu(x) \\approx \\nabla f(x) + O(\\mu^2 L d)',
                    note: 'Integration by parts on the Gaussian density proves the finite-difference probe equals the exact gradient of f_μ!',
                  },
                  {
                    label: 'Second-moment variance blows up linearly with d',
                    tex: '\\mathbb{E}_u\\big[\\|\\hat{g}(x)\\|_2^2\\big] \\le 2(d + 4)\\|\\nabla f(x)\\|_2^2 + \\frac{\\mu^2 L^2 (d + 6)^3}{2}',
                    note: 'Because E[(uᵀ∇f)² uᵀu] ≈ d‖∇f‖², step size must shrink to η = O(1/(dL)) — causing O(d/ε²) convex & O(d/ε⁴) non-convex complexity!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Information-Theoretic Lower Bound (Duchi et al., 2015)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    No randomized black-box algorithm can escape the <MathFormula tex="\Omega(d/\epsilon^2)" /> lower
                    bound on general convex functions with a 2-point oracle unless extra structure holds (such as sparse
                    gradients or <strong>low effective rank</strong> <MathFormula tex="r \ll d" /> in fine-tuned LLMs!).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the striking geometric intuition behind the <MathFormula tex="O(d)" /> penalty: in{' '}
                <MathFormula tex="\mathbb{R}^d" />, a random unit vector <MathFormula tex="u / \|u\|_2" /> has expected
                squared cosine <MathFormula tex="1/d" /> with the true gradient <MathFormula tex="\nabla f(x)" />! Each
                probe only measures one scalar shadow of a <MathFormula tex="d" />-dimensional vector, so it takes{' '}
                <MathFormula tex="O(d)" /> random probes to reconstruct one full-gradient step’s worth of progress.
              </p>
            </>
          ),
          references: [
            {
              label: 'Random Gradient-Free Minimization of Convex Functions',
              authors: 'Nesterov, Y. & Spokoiny, V.',
              venue: 'Foundations of Computational Mathematics, 17(2), pp. 527–566',
              year: 2017,
            },
            {
              label: 'Optimal Rates for Zero-Order Convex Optimization: The Power of Two Function Evaluations',
              authors: 'Duchi, J. C., Jordan, M. I., Wainwright, M. J., & Wibisono, A.',
              venue: 'IEEE Transactions on Information Theory, 61(5), pp. 2788–2806',
              year: 2015,
            },
          ],
        },
        {
          id: 'smoothing-radius-and-variance-reduction',
          title: 'Deep Trade-Offs: Smoothing Radius μ Cliffs & Multi-Point Variance',
          subtitle:
            'Balancing truncation bias O(μ²L) against floating-point cancellation and stochastic noise O(σ²/μ²) in real black-box loops',
          tag: 'Trade-Offs · μ Tuning & Antithetic Probes',
          fragments: 2,
          takeaway:
            'Too large μ blurs narrow valleys via bias; too tiny μ amplifies measurement noise or FP16 rounding as σ/μ — requiring Rademacher/Gaussian probes tuned to the noise floor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                  Noisy 2-Point Bias–Variance Equation
                </div>
                <MathFormula
                  tex="\hat{g}_{\text{noisy}}(x) = \frac{\big(f(x + \mu u) + \xi_+\big) - \big(f(x - \mu u) + \xi_-\big)}{2\mu}\,u \implies \text{Noise Var} \propto \frac{d\,\sigma_{\text{obs}}^2}{\mu^2}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  When <MathFormula tex="f" /> comes from a stochastic simulator or 16-bit Brain Floating-Point (BF16) LLM
                  forward pass (<MathFormula tex="\epsilon_{\text{mach}} \approx 7.8 \times 10^{-3}" />), setting{' '}
                  <MathFormula tex="\mu = 10^{-6}" /> causes catastrophic rounding/noise blow-up! Production ZO runs use{' '}
                  <MathFormula tex="\mu \in [10^{-3}, 10^{-2}]" /> with shared random seeds (common random numbers) so{' '}
                  <MathFormula tex="\xi_+ \approx \xi_-" /> cancels!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Multi-Probe Mini-Batching (q Directions)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Averaging <MathFormula tex="q" /> orthogonalized random probes{' '}
                      <MathFormula tex="\frac{1}{q}\sum_{j=1}^q \hat{g}_j" /> shrinks the <MathFormula tex="O(d)" />{' '}
                      variance factor to <MathFormula tex="O(d/q)" />—scaling cleanly across parallel simulator workers
                      up to <MathFormula tex="q \approx d" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Common Random Numbers (CRN) Trick
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Always evaluate <MathFormula tex="f(x + \mu u; \omega)" /> and{' '}
                      <MathFormula tex="f(x - \mu u; \omega)" /> on the <em>exact same</em> mini-batch / simulator
                      seed <MathFormula tex="\omega" />! Otherwise independent Monte Carlo noise{' '}
                      <MathFormula tex="\sigma_{\text{obs}} / \mu" /> drowns out the directional slope.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that <strong>Common Random Numbers (CRN)</strong> is essential in both reinforcement learning
                (Evolution Strategies) and LLM zeroth-order tuning (<code>MeZO</code>): both the{' '}
                <MathFormula tex="+\mu u" /> and <MathFormula tex="-\mu u" /> forward passes MUST see the exact same
                training batch and dropout mask!
              </p>
            </>
          ),
        },
        {
          id: 'check-zosgd-dimension-penalty',
          title: 'Diagnostic Check: Zeroth-Order SGD & Smoothing Radius μ',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.1',
          fragments: 0,
          takeaway:
            '2-point ZO-SGD pays an O(d) variance multiplier (forcing O(d/ε²) queries) and requires matching batch/seed ω across ±μu while avoiding μ below the BF16/noise floor.',
          visual: (
            <CheckQuestion
              scenario="An engineer replaces exact backprop gradients with a 2-point Gaussian zeroth-order estimator ĝ = [(f(x + μu) − f(x − μu)) / (2μ)] u on a d = 10,000 smooth convex simulation running in BF16 precision (machine epsilon ~ 8×10⁻³), sampling two independent simulator seeds ω₁ ≠ ω₂ for the +μu and −μu queries and setting μ = 10⁻⁷."
              prompt="Which diagnosis explains why training diverges immediately and what fixes the complexity & stability?"
              options={[
                {
                  id: 'a',
                  label: 'Tiny μ = 10⁻⁷ divides BF16 rounding + uncoupled seed noise (ω₁ ≠ ω₂) by 2×10⁻⁷, exploding variance; fix by sharing seed ω (CRN), setting μ ≈ 10⁻³, and budgeting O(d/ε²) queries',
                  detail: 'Common random numbers cancel Monte Carlo variance, μ ≈ 10⁻³ sits above BF16 rounding noise, and η ~ 1/(dL) respects the O(d) second-moment bound.',
                },
                {
                  id: 'b',
                  label: 'Shrinking μ further to 10⁻¹⁵ removes rounding error and eliminates the O(d) dimension penalty completely',
                  detail: 'Smaller μ worsens floating-point cancellation and σ/μ noise blow-up; the Ω(d) lower bound cannot be removed by μ.',
                },
                {
                  id: 'c',
                  label: 'Switching from 2-point to 1-point REINFORCE [f(x + μu)/μ]u removes the need for common random numbers and cuts variance',
                  detail: '1-point estimators fail to cancel f(x), giving far higher variance than 2-point central differences.',
                },
                {
                  id: 'd',
                  label: 'Increasing step size η from 1/(dL) to 100/L compensates for the d = 10,000 dimension penalty',
                  detail: 'Because E[‖ĝ‖²] ≈ d‖∇f‖², η > 2/(dL) violates stability and diverges exponentially.',
                },
              ]}
              correctId="a"
              explanation="With independent seeds ω₁ ≠ ω₂ and μ = 10⁻⁷ in BF16, observation/rounding differences get divided by 2×10⁻⁷, swamping the true slope. Sharing seed ω (Common Random Numbers), setting μ ≈ 10⁻³, and scaling η ∝ 1/(dL) respects the O(d/ε²) zeroth-order law."
            />
          ),
          notes: (
            <>
              <p>
                Always verify three zeroth-order invariants before launching a run: shared seed{' '}
                <MathFormula tex="\omega" />, <MathFormula tex="\mu \gg \epsilon_{\text{precision}}" />, and step size
                scaled down by <MathFormula tex="1/d" /> (or <MathFormula tex="q/d" /> with <MathFormula tex="q" />{' '}
                probes).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'nelder-mead-and-cmaes-adaptation',
      number: '9.1.2',
      title: 'Nelder–Mead Simplex Search vs. CMA-ES Covariance Adaptation',
      depth: 'mechanism',
      summary:
        'Why geometric Nelder–Mead simplex search breaks down above d = 10, and how Hansen–Ostermeier CMA-ES learns the inverse Hessian shape H⁻¹ purely from ranked samples using Rank-μ covariance updates and cumulative step-size evolution paths.',
      prerequisites: ['zeroth-order-sgd-and-dimension-penalty'],
      terms: [
        'Nelder–Mead Simplex Method',
        'Covariance Matrix Adaptation Evolution Strategy (CMA-ES)',
        'Rank-μ Covariance Update',
        'Evolution Path (p_σ, p_c)',
        'Cumulative Step-Size Adaptation (CSA)',
      ],
      slides: [
        {
          id: 'nelder-mead-vs-cmaes-geometry',
          title: 'Nelder–Mead Simplex vs. CMA-ES Covariance Alignment',
          subtitle:
            'Moving from brittle deterministic simplex flips (d ≤ 10) to invariant evolutionary covariance adaptation (d = 5..200)',
          tag: 'Basics & Mechanism · Derivative-Free Search',
          fragments: 2,
          takeaway:
            'Nelder–Mead maintains d + 1 vertices via reflection/expansion/contraction and can collapse into a flat subspace; CMA-ES learns an anisotropic Gaussian N(m, σ²C) aligned with H⁻¹ from sample rankings alone.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CmaesEllipseSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Nelder–Mead Moves &amp; McKinnon Collapse
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Maintains <MathFormula tex="d + 1" /> vertices sorted{' '}
                      <MathFormula tex="f(x_1) \le \dots \le f(x_{d+1})" />. Reflects worst vertex{' '}
                      <MathFormula tex="x_{d+1}" /> across centroid <MathFormula tex="\bar{x}" />, expands if best,
                      contracts if rejected, or shrinks toward <MathFormula tex="x_1" />. Works well in{' '}
                      <MathFormula tex="d \le 5" />, yet McKinnon (1998) proved it can stall at non-stationary points
                      even on strictly convex 2D functions when the simplex flattens!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Why CMA-ES Is Rank-Based &amp; Affine-Invariant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>CMA-ES</strong> only uses the <em>ordering</em> of sample values{' '}
                      <MathFormula tex="f(x_{1:\lambda}) \le \dots \le f(x_{\mu:\lambda})" />—never raw magnitudes! Thus
                      any monotonic rescaling (e.g., <MathFormula tex="f \mapsto e^f" /> or{' '}
                      <MathFormula tex="\log f" />) gives the exact same search trajectory, and adapting{' '}
                      <MathFormula tex="C \propto H^{-1}" /> achieves affine invariance!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why rank-invariance makes CMA-ES so resilient in real-world black-box tuning: if a simulator
                returns huge outlier penalties (<MathFormula tex="10^9" /> for crash states) alongside{' '}
                <MathFormula tex="0.01" /> tweaks, finite-difference ZO-SGD explodes—whereas CMA-ES simply ranks the
                crashed point last and keeps marching cleanly!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Simplex Method for Function Minimization',
              authors: 'Nelder, J. A. & Mead, R.',
              venue: 'The Computer Journal, 7(4), pp. 308–313',
              year: 1965,
            },
          ],
        },
        {
          id: 'cmaes-rank-mu-and-evolution-paths',
          title: 'CMA-ES Internals: Rank-μ Covariance & Evolution Paths (p_c, p_σ)',
          subtitle:
            'How CMA-ES combines generational step correlations (p_c) and conjugate step-size tracking (p_σ) to match quasi-Newton curvature without gradients',
          tag: 'Mechanism · CMA-ES Equations',
          fragments: 1,
          takeaway:
            'CMA-ES uses two evolution paths: p_c accumulates correlated mean steps for Rank-1 covariance updates alongside Rank-μ elite scatter, while p_σ tests whether consecutive steps align (+σ) or cancel (−σ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="CMA-ES Generation Loop (Sampling, Rank-μ & Evolution Paths)"
                filename="cmaes_step.py"
                language="python"
                code={CMAES_CODE}
                steps={[
                  {
                    title: 'Sample λ candidates from correlated Gaussian N(m, σ²C)',
                    lines: [1, 2, 3, 4, 5],
                    tag: 'Covariance Factor C = BD²Bᵀ',
                    explanation:
                      'Eigendecomposes C = BD²Bᵀ (amortized every O(d/λ) generations) to draw anisotropic search points aligned with the learned valley axes.',
                  },
                  {
                    title: 'Rank-select top μ elites & recombine mean m',
                    lines: [7, 8, 9],
                    tag: 'Rank-Only Weights w_i',
                    explanation:
                      'Selects the best μ ≈ λ/2 samples using positive recombination weights ∑w_i = 1, shifting mean m toward the elite center without ever seeing f magnitudes.',
                  },
                  {
                    title: 'Update evolution paths p_σ (CSA) and p_c (Rank-1)',
                    lines: [11, 12, 13],
                    tag: 'Path Correlation Memory',
                    explanation:
                      'p_σ normalizes steps by C⁻¹/² so consecutive steps can be compared against an isotropic random walk; p_c remembers the signed search direction across generations.',
                  },
                  {
                    title: 'Adapt covariance C (Rank-1 + Rank-μ) and global scale σ',
                    lines: [15, 16, 17],
                    tag: 'H⁻¹ Learning + CSA',
                    explanation:
                      'Rank-μ learns global valley axes from the μ elites in one generation; Rank-1 p_c p_cᵀ accelerates narrow-ridge elongation; CSA grows σ when ‖p_σ‖ > E‖N(0,I)‖ (aligned steps) and shrinks σ when steps zig-zag!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                    Why Two Covariance Terms? Rank-1 (p_c) vs. Rank-μ (Elites)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Rank-μ</strong> extracts multi-axis geometry within a <em>single</em> generation when
                    population size <MathFormula tex="\lambda" /> is moderate, while <strong>Rank-1</strong> (
                    <MathFormula tex="p_c p_c^T" />) links directional progress <em>across</em> generations—crucial when{' '}
                    <MathFormula tex="\lambda = 4 + \lfloor 3 \ln d \rfloor" /> is tiny (e.g., <MathFormula tex="\lambda = 14" />{' '}
                    in <MathFormula tex="d = 30" />)!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the beauty of <strong>Cumulative Step-Size Adaptation (CSA)</strong>: under a purely random fitness
                function, consecutive steps are uncorrelated so <MathFormula tex="\mathbb{E}[\|p_\sigma\|_2]" /> matches{' '}
                <MathFormula tex="\chi_d \approx \sqrt{d}" />. When the mean is marching steadily downhill across
                generations, steps align positively so <MathFormula tex="\|p_\sigma\|_2 &gt; \mathbb{E}\|\mathcal{N}(0,I)\|_2" />{' '}
                and <MathFormula tex="\sigma" /> expands exponentially; when steps bounce back-and-forth across a minimum,{' '}
                <MathFormula tex="\|p_\sigma\|_2 &lt; \mathbb{E}\|\mathcal{N}(0,I)\|_2" /> and <MathFormula tex="\sigma" />{' '}
                contracts for local precision!
              </p>
            </>
          ),
          references: [
            {
              label: 'Completely Derandomized Self-Adaptation in Evolution Strategies',
              authors: 'Hansen, N. & Ostermeier, A.',
              venue: 'Evolutionary Computation, 9(2), pp. 159–195',
              year: 2001,
            },
          ],
        },
        {
          id: 'cmaes-scaling-and-budget-tradeoffs',
          title: 'Deep Trade-Offs: CMA-ES vs. Bayesian Opt & The O(d²) Wall',
          subtitle:
            'Choosing between CMA-ES (rugged multimodal d = 5..200, cheap evals) and Gaussian Process Bayesian Optimization (expensive GPU evals)',
          tag: 'Trade-Offs · Budget & Dimensionality',
          fragments: 2,
          takeaway:
            'CMA-ES needs ~100d–1000d function calls and hits an O(d²) memory / O(d³) eigendecomposition ceiling around d ≈ 500, whereas Bayesian Optimization targets tiny budgets (50–500 expensive evals).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. CMA-ES Compute &amp; Evaluation Budget Cliffs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because CMA-ES stores a dense <MathFormula tex="d \times d" /> matrix <MathFormula tex="C" /> and
                      runs <MathFormula tex="O(d^3)" /> eigendecomposition every <MathFormula tex="O(d/\lambda)" />{' '}
                      generations, <MathFormula tex="d &gt; 1{,}000" /> becomes slow unless diagonal{' '}
                      <strong>sep-CMA-ES</strong> or low-rank <strong>LM-CMA</strong> is used. Moreover, converging
                      takes <MathFormula tex="100 d\text{–}1000 d" /> evaluations—unacceptable if each eval takes 2 GPU
                      hours!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. When CMA-ES Wins Decisively Over BO
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When each query takes milliseconds (control policies, MuJoCo locomotion, aerodynamic shape splines,
                      quantum circuit ansätze) and <MathFormula tex="d \in [10, 200]" /> with rugged local optima,{' '}
                      <strong>CMA-ES</strong> scales effortlessly to <MathFormula tex="10^4\text{–}10^5" /> parallel
                      evals where exact Gaussian Processes hit their <MathFormula tex="O(N^3)" /> cubic inversion wall!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="BIPOP-CMA-ES Restarts for Multimodal Landscapes">
                Standard CMA-ES can converge into a single local basin on heavily multimodal functions. Production
                implementations (like <code>pycma</code> and <code>Optuna</code>’s <code>CmaEsSampler</code> with
                restarts) use <strong>BIPOP-CMA-ES</strong>—alternating small-population local restarts and
                doubling-population global restarts to escape local traps!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the natural handoff to Section 9.2: <strong>CMA-ES</strong> thrives when you have{' '}
                <em>thousands</em> of cheap black-box queries in <MathFormula tex="d \in [5, 200]" />; when you only
                have <em>50 to 300</em> expensive queries (e.g., training runs), you must build a probabilistic surrogate
                via <strong>Bayesian Optimization</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'check-nelder-mead-cmaes',
          title: 'Diagnostic Check: Nelder–Mead vs. CMA-ES Evolution Paths',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.2',
          fragments: 0,
          takeaway:
            'CMA-ES uses Rank-1 (p_c) + Rank-μ covariance updates to approximate H⁻¹ and conjugate evolution path p_σ (CSA) to grow σ on aligned progress and shrink σ on zig-zags.',
          visual: (
            <CheckQuestion
              scenario="You are optimizing a 40-parameter black-box robotics gait controller inside a fast simulator (~10 ms/rollout, 20,000-eval budget). The landscape has sharp narrow valleys and occasional huge crash penalties (10⁹), and you notice that Nelder–Mead stalls early while finite-difference ZO-SGD blows up on crash outliers."
              prompt="Which properties of CMA-ES solve both failure modes without needing gradients?"
              options={[
                {
                  id: 'a',
                  label: 'CMA-ES takes exact second derivatives via finite differences on the 10⁹ crash penalties to invert the Hessian',
                  detail: 'Multiplying 10⁹ crash spikes into finite differences causes massive instability; CMA-ES never takes finite differences of f magnitudes.',
                },
                {
                  id: 'b',
                  label: 'CMA-ES is strictly rank-invariant (ignoring 10⁹ spike magnitudes), adapts covariance C ≈ H⁻¹ via Rank-μ + p_c updates, and scales σ via conjugate path p_σ',
                  detail: 'Ranking isolates crash spikes cleanly, C learns the 40D valley curvature, and p_σ adapts step size σ automatically.',
                },
                {
                  id: 'c',
                  label: 'CMA-ES fits an exact Gaussian Process over all 20,000 samples in O(N) time and maximizes Expected Improvement',
                  detail: 'Exact GP inversion scales as O(N³) (~8×10¹² ops at N = 20,000), not O(N), and CMA-ES uses Gaussian sampling rather than GP surrogates.',
                },
                {
                  id: 'd',
                  label: 'CMA-ES uses a 41-vertex simplex reflection rule that guarantees monotonic non-degeneracy in d = 40',
                  detail: '41-vertex reflection describes Nelder–Mead, which suffers severe simplex collapse for d > 10.',
                },
              ]}
              correctId="b"
              explanation="CMA-ES only uses sample rankings (completely immune to 10⁹ crash outlier magnitudes), learns the rotated valley covariance C via Rank-μ + Rank-1 evolution path p_c, and adjusts global step size σ via conjugate path p_σ—ideal for fast, rugged d = 40 black-box problems."
            />
          ),
          notes: (
            <>
              <p>
                Keep the <MathFormula tex="N \text{ vs. } d" /> map crisp: Nelder–Mead for tiny smooth{' '}
                <MathFormula tex="d \le 5" />; CMA-ES for fast rugged <MathFormula tex="d \in [5, 200]" /> with{' '}
                <MathFormula tex="10^3\text{–}10^5" /> evals; and Bayesian Optimization (next topic!) for small budgets of
                expensive evaluations.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
