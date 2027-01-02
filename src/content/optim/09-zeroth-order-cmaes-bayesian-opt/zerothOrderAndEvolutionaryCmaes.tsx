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
      <text x="30" y="32" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. White-Box Backprop: Exact ∇f(x) in O(1) Passes
      </text>
      <text x="30" y="48" fontSize="9.0" fill="var(--text-muted)">
        Requires differentiable code &amp; activation graph RAM
      </text>
      <rect x="34" y="70" width="142" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="105" y="95" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Forward f(x)
      </text>
      <text x="105" y="114" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Stores activations
      </text>
      <line x1="176" y1="99" x2="218" y2="99" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#zo-arr-ok)" />
      <rect x="222" y="70" width="158" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="301" y="95" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Backward ∇f(x)
      </text>
      <text x="301" y="114" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        O(1/ε²) dim-free!
      </text>
      <text x="207" y="168" textAnchor="middle" fontSize="8.4" fill="var(--danger)">
        Blocked on compilers, RL simulators, discrete knobs, or VRAM caps
      </text>

      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        B. Black-Box Oracle: 2-Point Finite-Difference Probe
      </text>
      <text x="436" y="48" fontSize="9.0" fill="var(--text-muted)">
        Evaluates f(x + μu) and f(x − μu) along random direction u
      </text>
      <rect x="440" y="70" width="146" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="513" y="95" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Probe x ± μu
      </text>
      <text x="513" y="114" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Zero backprop RAM!
      </text>
      <line x1="586" y1="99" x2="624" y2="99" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#zo-arr-warn)" />
      <rect x="628" y="70" width="158" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="707" y="95" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ĝ = (Δf / 2μ) u
      </text>
      <text x="707" y="114" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Unbiased for ∇f_μ
      </text>
      <text x="613" y="168" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        Pays O(d) variance factor ⇒ O(d/ε²) queries!
      </text>
    </svg>
  );
}

function FiniteDiffComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of forward one-sided difference versus symmetric central two-point difference on a smooth 1D curve at x equals 2"
    >
      <rect x="14" y="10" width="386" height="164" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="30" y="32" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        A. 1D Curve f(x) = x² at x = 2, μ = 0.5
      </text>
      {/* Axes */}
      <line x1="56" y1="142" x2="366" y2="142" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="66" y1="48" x2="66" y2="148" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Parabola snippet x in [1.0, 3.0] -> x_svg = 90 + (x-1)*120, y_svg = 142 - (y/9)*88 */}
      <path d="M 90,132 Q 210,118 330,54" fill="none" stroke="var(--text-secondary)" strokeWidth="2.2" />
      {/* Central secant from (1.5, 2.25) to (2.5, 6.25) */}
      <line x1="150" y1="120" x2="270" y2="81" stroke="var(--ok)" strokeWidth="2.4" />
      {/* Forward secant from (2.0, 4.0) to (2.5, 6.25) */}
      <line x1="210" y1="103" x2="270" y2="81" stroke="var(--warn)" strokeWidth="2.0" strokeDasharray="4 3" />
      {/* Points */}
      <circle cx="150" cy="120" r="4.5" fill="var(--ok)" />
      <circle cx="210" cy="103" r="4.5" fill="var(--accent)" />
      <circle cx="270" cy="81" r="4.5" fill="var(--ok)" />
      <text x="150" y="156" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1.5
      </text>
      <text x="210" y="156" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--accent)">
        2.0
      </text>
      <text x="270" y="156" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2.5
      </text>
      <text x="128" y="114" textAnchor="end" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        2.25
      </text>
      <text x="282" y="79" textAnchor="start" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        6.25
      </text>
      <text x="200" y="96" textAnchor="end" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        4.00
      </text>
      <text x="318" y="128" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        Central slope = 4.0
      </text>
      <text x="318" y="140" textAnchor="middle" fontSize="7.6" fill="var(--warn)">
        Forward slope = 4.5
      </text>

      <rect x="420" y="10" width="386" height="164" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="436" y="32" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        B. Why Symmetric 2-Point Beats 1-Point &amp; Forward
      </text>
      <rect x="440" y="48" width="346" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="454" y="68" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        1-Point f(x+μu)/μ → huge baseline noise (31.25 on x³!)
      </text>
      <rect x="440" y="88" width="346" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="454" y="108" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Forward (f_+ − f_0)/μ → O(μ) bias (15.25 vs 12 on x³)
      </text>
      <rect x="440" y="128" width="346" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="454" y="148" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Central (f_+ − f_−)/2μ → O(μ²) bias (12.25 vs 12 on x³)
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
      <text x="30" y="32" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Nelder–Mead Simplex: Degeneracy at d &gt; 10
      </text>
      <text x="30" y="48" fontSize="9.0" fill="var(--text-muted)">
        Reflects/contracts d + 1 vertices — collapses flat on narrow canyons
      </text>
      <ellipse cx="220" cy="118" rx="124" ry="30" transform="rotate(-18 220 118)" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <polygon points="142,134 218,116 178,125" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2.2" />
      <circle cx="322" cy="86" r="4.5" fill="var(--ok)" />
      <text x="322" y="75" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        x*
      </text>
      <text x="207" y="176" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        Flat collinear simplex stalls without convergence guarantee!
      </text>

      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. CMA-ES: Rank-μ Covariance &amp; Step-Size Paths
      </text>
      <text x="436" y="48" fontSize="9.0" fill="var(--text-muted)">
        Elites rotate N(m, σ²C) toward H⁻¹ eigenvector automatically
      </text>
      <ellipse cx="628" cy="118" rx="124" ry="30" transform="rotate(-18 628 118)" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <circle cx="526" cy="144" r="18" fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="3 2" />
      <ellipse cx="634" cy="114" rx="40" ry="11" transform="rotate(-18 634 114)" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.3" points="526,144 634,114 714,90" markerEnd="url(#cma-arr-ok)" />
      <circle cx="724" cy="86" r="4.5" fill="var(--ok)" />
      <text x="613" y="176" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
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
        'From an everyday espresso-tuning analogy and plain-English vocabulary to hand-traceable 1D/2D 2-point finite differences, Nesterov–Spokoiny Gaussian smoothing, why zeroth-order SGD pays an unavoidable O(d) variance factor over first-order methods, and balancing smoothing radius μ against simulator noise.',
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
          id: 'espresso-to-blackbox-vocab-primer',
          title: 'Dialing In Without a Formula: Black-Box Optimization Primer',
          subtitle: 'What do you do when you can test any knob setting and measure the score — but have no derivative formula?',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'In black-box (zeroth-order) optimization you only observe scalar scores f(x) from trial runs; nudging knobs slightly up and down (±μu) estimates which way improves the score without needing a derivative formula.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Everyday Motivating Problem: Dialing In an Espresso Machine (or Compiler Flags)
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Imagine adjusting grind size, water temperature, and shot pressure to pull the best espresso. Nobody
                  hands you a calculus formula telling you the exact slope with respect to grind size — you can only{' '}
                  <strong>try a setting</strong> <MathFormula tex="x" />, <strong>taste the score</strong>{' '}
                  <MathFormula tex="f(x)" />, and <strong>repeat</strong>! The exact same thing happens when tuning
                  LLVM compiler flags, robotics simulators with hard collisions, or 30B-parameter LLMs where saving
                  backprop activations overflows GPU memory.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Plain-English Core Terms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <li>
                        <strong>Black-box / zeroth-order optimization:</strong> finding the best knob vector{' '}
                        <MathFormula tex="x \in \mathbb{R}^d" /> using <em>only</em> function scores{' '}
                        <MathFormula tex="f(x)" /> (0th derivative), never exact slopes{' '}
                        <MathFormula tex="\nabla f(x)" /> (1st derivative).
                      </li>
                      <li>
                        <strong>2-point ZO-SGD:</strong> pick a random nudge direction <MathFormula tex="u" />, test
                        slightly forward (<MathFormula tex="x + \mu u" />) and slightly backward (
                        <MathFormula tex="x - \mu u" />), and step opposite the rising slope.
                      </li>
                      <li>
                        <strong>Smoothing radius</strong> <MathFormula tex="\mu" />: how tiny that test nudge is —
                        like twisting the grinder dial 1 click vs. 10 clicks.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      2. Two Costs to Watch Right Away
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <li>
                        <strong>Dimension penalty</strong> <MathFormula tex="O(d/\epsilon^2)" />: with{' '}
                        <MathFormula tex="d" /> knobs, one random nudge only tests <em>one</em> line through a{' '}
                        <MathFormula tex="d" />-dimensional room — so you need roughly <MathFormula tex="d\times" /> more
                        queries than exact backprop!
                      </li>
                      <li>
                        <strong>Common Random Numbers (CRN):</strong> when the score has randomness (like tasting with
                        fresh beans vs. stale beans), test <MathFormula tex="x + \mu u" /> and{' '}
                        <MathFormula tex="x - \mu u" /> on the <em>exact same</em> seed so random noise cancels out!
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
                Quick refresher before we dive in: a <strong>gradient</strong> <MathFormula tex="\nabla f(x)" /> is
                simply the vector of local slopes pointing steepest uphill, and a{' '}
                <strong>directional derivative</strong> <MathFormula tex="\langle \nabla f(x), u \rangle" /> measures
                how fast the score rises if you walk along direction <MathFormula tex="u" />. Earlier in this book, we
                assumed calculus or automatic differentiation gave us <MathFormula tex="\nabla f(x)" /> directly.
              </p>
              <p>
                Here in Chapter 9, we take that crutch away. Read the espresso analogy box slowly: just like dialing in
                grind size, temperature, and pressure by tasting one cup at a time, black-box systems only hand back a
                single scalar score <MathFormula tex="f(x)" />. You can still estimate which way is downhill by nudging
                your knobs slightly left and slightly right — comparing <MathFormula tex="f(x + \mu u)" /> against{' '}
                <MathFormula tex="f(x - \mu u)" />.
              </p>
              <p>
                Keep the two vocabulary boxes on canvas handy throughout Section 9.1. In the very next slide, we will
                compare white-box backprop side-by-side against a 2-point black-box probe and trace exact 1D numbers by
                hand.
              </p>
            </>
          ),
        },
        {
          id: 'black-box-zeroth-order-intuition',
          title: 'White-Box vs. 2-Point Probes & Exact 1D Finite-Difference Trace',
          subtitle: 'Seeing how central 2-point differences cancel baseline value and beat 1-point and forward differences on x² and x³',
          tag: 'Basics & Worked Trace · 1D Finite Differences',
          fragments: 2,
          takeaway:
            'Central 2-point differences [f(x+μu) − f(x−μu)]/(2μ) cancel both f(x) and even Taylor curvature terms, giving O(μ²) bias instead of O(μ) forward bias or massive 1-point baseline noise.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BlackBoxVsWhiteBoxSvg />
              <FiniteDiffComparisonSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. 1D Trace: f(x) = x² at x = 2, μ = 0.5, u = +1
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      True derivative: <MathFormula tex="f'(2) = 4" />. Evaluating{' '}
                      <MathFormula tex="f(2.5) = 6.25" />, <MathFormula tex="f(2.0) = 4.00" />, and{' '}
                      <MathFormula tex="f(1.5) = 2.25" />:<br />
                      <strong>Central 2-pt:</strong>{' '}
                      <MathFormula tex="(6.25 - 2.25) / (2 \cdot 0.5) = 4.0" /> (exact on quadratics!).<br />
                      <strong>Forward 1-sided:</strong>{' '}
                      <MathFormula tex="(6.25 - 4.00) / 0.5 = 4.5" /> (bias <MathFormula tex="+0.5 = +\mu" />!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Why Curvature Reveals Bias: f(x) = x³ at x = 2, μ = 0.5
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      True derivative: <MathFormula tex="f'(2) = 3(2^2) = 12" />. With{' '}
                      <MathFormula tex="f(2.5) = 15.625" />, <MathFormula tex="f(2.0) = 8" />,{' '}
                      <MathFormula tex="f(1.5) = 3.375" />:<br />
                      <strong>Central 2-pt:</strong>{' '}
                      <MathFormula tex="(15.625 - 3.375) / 1.0 = 12.25" /> (error <MathFormula tex="0.25 = O(\mu^2)" />).<br />
                      <strong>Forward:</strong> <MathFormula tex="15.25" /> (err <MathFormula tex="3.25" />).{' '}
                      <strong>1-Point:</strong> <MathFormula tex="15.625 / 0.5 = 31.25" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the two diagrams above:</strong> In the top diagram, Panel A shows standard white-box
                backpropagation: you run one forward pass, keep every intermediate activation in GPU memory, and run one
                backward pass to get the <em>exact</em> gradient <MathFormula tex="\nabla f(x)" /> with dimension-free{' '}
                <MathFormula tex="O(1/\epsilon^2)" /> stochastic complexity. Panel B drops autodiff completely — you
                only call <MathFormula tex="f" /> twice at <MathFormula tex="x + \mu u" /> and{' '}
                <MathFormula tex="x - \mu u" />. That works even on compiled binaries or rigid-body simulators, and it
                saves enormous VRAM, but it costs an extra factor of <MathFormula tex="d" /> queries.
              </p>
              <p>
                Now look at the bottom diagram to see <em>why</em> we always prefer the symmetric central formula over
                forward or 1-point differences. Geometrically, the green central secant line connects{' '}
                <MathFormula tex="(1.5, 2.25)" /> and <MathFormula tex="(2.5, 6.25)" /> straddling{' '}
                <MathFormula tex="x = 2" />, so it runs parallel to the true tangent line! The dashed orange forward
                secant tilts too steeply because the curve bends upward to the right.
              </p>
              <p>
                Verify the cubic arithmetic in Box 2 by hand: subtracting <MathFormula tex="f(x - \mu u)" /> from{' '}
                <MathFormula tex="f(x + \mu u)" /> cancels both the constant baseline <MathFormula tex="f(x)" /> and
                the quadratic term <MathFormula tex="\frac{1}{2}\mu^2 f''(x)" />. That leaves only an{' '}
                <MathFormula tex="O(\mu^2)" /> error (<MathFormula tex="0.25" /> here) instead of forward&rsquo;s{' '}
                <MathFormula tex="O(\mu)" /> error (<MathFormula tex="3.25" />) or 1-point REINFORCE&rsquo;s wild{' '}
                <MathFormula tex="31.25" />!
              </p>
            </>
          ),
        },
        {
          id: 'worked-2d-random-direction-variance',
          title: 'Worked 2D Examples: Why Random Directions Stay Unbiased Yet Scale With d',
          subtitle: 'Tracing a single probe on x₁² + 4x₂² and all 4 Rademacher directions on x₁² + x₂² to see E[uuᵀ] = I and variance = d‖∇f‖²',
          tag: 'Worked Trace · 2D Variance Intuition',
          fragments: 2,
          takeaway:
            'Even when every single random probe ĝ points in the wrong direction, averaging over random u with E[uuᵀ] = I recovers the exact gradient — at the cost of variance multiplying by dimension d.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Single 2-Point Probe on f(x) = x₁² + 4x₂²
                    </div>
                    <MathFormula
                      tex="\hat{g}(x) = \frac{f(x + \mu u) - f(x - \mu u)}{2\mu}\,u"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Pick <MathFormula tex="x = (1, 1)" /> (true <MathFormula tex="\nabla f = (2, 8)" />),{' '}
                      <MathFormula tex="u = (1, -1)" />, <MathFormula tex="\mu = 0.1" />:<br />
                      <MathFormula tex="f(1.1, 0.9) = 1.21 + 3.24 = 4.45" />
                      <br />
                      <MathFormula tex="f(0.9, 1.1) = 0.81 + 4.84 = 5.65" />
                      <br />
                      <MathFormula tex="\hat{g} = \frac{4.45 - 5.65}{0.2}(1, -1) = (-6,\; +6)" />.<br />
                      Notice <MathFormula tex="\langle \nabla f, \hat{g}\rangle = (2,8)\cdot(-6,6) = +36 &gt; 0" />:
                      noisy, yet still correlated with the true slope!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      2. Full Expectation on f(x) = x₁² + x₂², x = (2, 1)
                    </div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      True <MathFormula tex="\nabla f = (4, 2)" /> (<MathFormula tex="\|\nabla f\|^2 = 20" />). Try all
                      4 equally likely coin-flip directions <MathFormula tex="u \in \{\pm 1\}^2" /> (here{' '}
                      <MathFormula tex="\mathbb{E}[uu^T] = I_2" />):
                    </p>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                          <th style={{ textAlign: 'left', padding: '0.2rem' }}>u</th>
                          <th style={{ textAlign: 'right', padding: '0.2rem' }}>uᵀ∇f</th>
                          <th style={{ textAlign: 'right', padding: '0.2rem' }}>ĝ = (uᵀ∇f)u</th>
                          <th style={{ textAlign: 'right', padding: '0.2rem' }}>‖ĝ‖²</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{ padding: '0.18rem 0.2rem' }}>(+1, +1)</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>+6</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>(+6, +6)</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>72</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.18rem 0.2rem' }}>(+1, −1)</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>+2</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>(+2, −2)</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>8</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.18rem 0.2rem' }}>(−1, +1)</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>−2</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>(+2, −2)</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>8</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.18rem 0.2rem' }}>(−1, −1)</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>−6</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>(+6, +6)</td>
                          <td style={{ textAlign: 'right', padding: '0.18rem 0.2rem' }}>72</td>
                        </tr>
                      </tbody>
                    </table>
                    <p style={{ margin: '0.4rem 0 0', fontSize: '0.78rem', color: 'var(--ok)', fontWeight: 600 }}>
                      Average <MathFormula tex="\mathbb{E}[\hat{g}] = (4, 2) = \nabla f" />! Average{' '}
                      <MathFormula tex="\mathbb{E}[\|\hat{g}\|^2] = 40 = 2 \cdot 20 = d\|\nabla f\|^2" />!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="Why E[uuᵀ] = I Is the Magic Trick">
                Quick linear-algebra reminder: multiplying the scalar <MathFormula tex="u^T \nabla f" /> by the vector{' '}
                <MathFormula tex="u" /> equals <MathFormula tex="(u u^T)\nabla f" />. Whenever each coordinate of{' '}
                <MathFormula tex="u" /> is independent with mean <MathFormula tex="0" /> and variance{' '}
                <MathFormula tex="1" /> (like Gaussian <MathFormula tex="\mathcal{N}(0, I_d)" /> or coin-flip{' '}
                <MathFormula tex="\{\pm 1\}^d" />), the outer-product matrix averages to the identity{' '}
                <MathFormula tex="\mathbb{E}[uu^T] = I_d" /> — so <MathFormula tex="\mathbb{E}[\hat{g}] = \nabla f" />!
                Wait: the vector length <MathFormula tex="\|u\|^2 = d" /> inflates the squared norm by <MathFormula tex="d" />{' '}
                (exact <MathFormula tex="d" /> for Rademacher, <MathFormula tex="d+2" /> for Gaussian on quadratics).
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause and appreciate the small table in Box 2 — it reveals the entire secret of zeroth-order
                optimization in four rows of grade-school arithmetic! Not a single row equals the true gradient{' '}
                <MathFormula tex="(4, 2)" />: two rows say <MathFormula tex="(6, 6)" /> and two rows say{' '}
                <MathFormula tex="(2, -2)" />. Yet when you average all four rows, the <MathFormula tex="+6" /> and{' '}
                <MathFormula tex="-2" /> cancel just enough to return <MathFormula tex="((6+2+2+6)/4,\; (6-2-2+6)/4) = (4, 2)" />{' '}
                — <strong>exact!</strong>
              </p>
              <p>
                Now look at the rightmost column, <MathFormula tex="\|\hat{g}\|^2" />. Its average is{' '}
                <MathFormula tex="(72 + 8 + 8 + 72)/4 = 40" />, which is <em>twice</em> the true squared gradient norm{' '}
                <MathFormula tex="4^2 + 2^2 = 20" />. That factor of <MathFormula tex="2" /> is not a coincidence: it
                is the dimension <MathFormula tex="d = 2" />! In <MathFormula tex="d = 1{,}000" /> dimensions,{' '}
                <MathFormula tex="\|u\|^2 = 1{,}000" />, so the estimator&rsquo;s squared norm balloons by a factor of{' '}
                <MathFormula tex="1{,}000" /> (or <MathFormula tex="d + 2 = 1{,}002" /> for standard Gaussian probes).
              </p>
              <p>
                Notice Box 1 too: on an elongated valley <MathFormula tex="x_1^2 + 4x_2^2" />, even a single noisy probe{' '}
                <MathFormula tex="(-6, +6)" /> has positive dot product <MathFormula tex="+36" /> with the true uphill
                gradient <MathFormula tex="(2, 8)" />, meaning stepping along <MathFormula tex="-\hat{g}" /> lowers the
                objective in expectation as long as your step size <MathFormula tex="\eta" /> is small enough to absorb
                the extra <MathFormula tex="O(d)" /> variance.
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
                    note: 'Because E[(uᵀ∇f)² uᵀu] = (d+2)‖∇f‖² on quadratics, step size must shrink to η = O(1/(dL)) — causing O(d/ε²) convex & O(d/ε⁴) non-convex complexity!',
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
                The formal derivation above generalizes our tiny 2D table to <em>any</em> smooth (or even nonsmooth!)
                function in <MathFormula tex="\mathbb{R}^d" />. First, define <MathFormula tex="f_\mu(x)" /> as the
                average of <MathFormula tex="f" /> blurred over a tiny Gaussian cloud of radius{' '}
                <MathFormula tex="\mu" />. Even if the original <MathFormula tex="f" /> has sharp kinks, averaging smooths
                them away while keeping the curve within <MathFormula tex="O(\mu^2 L d)" /> of the truth.
              </p>
              <p>
                Second, integration by parts (known as <strong>Stein&rsquo;s identity</strong>) shows that our 2-point
                probe is not merely &ldquo;close to&rdquo; a gradient — its expectation equals the <em>exact</em>{' '}
                gradient <MathFormula tex="\nabla f_\mu(x)" />! Third, look at the variance bound: on a pure linear or
                quadratic function the exact factor is <MathFormula tex="d + 2" />; Nesterov &amp; Spokoiny&rsquo;s
                general bound for arbitrary <MathFormula tex="L" />-smooth functions adds a small safety margin giving{' '}
                <MathFormula tex="2(d + 4)" /> plus the <MathFormula tex="\mu^2" /> curvature term.
              </p>
              <p>
                Notice the striking geometric intuition behind that <MathFormula tex="O(d)" /> penalty: in{' '}
                <MathFormula tex="\mathbb{R}^d" />, a random unit vector <MathFormula tex="u / \|u\|_2" /> has expected
                squared cosine <MathFormula tex="1/d" /> with the true gradient <MathFormula tex="\nabla f(x)" />! Each
                probe captures just one scalar shadow of a <MathFormula tex="d" />-dimensional vector, so you must take
                roughly <MathFormula tex="d\times" /> smaller steps (<MathFormula tex="\eta = O(1/(dL))" />) to avoid
                diverging — which is why convex query complexity jumps from <MathFormula tex="O(1/\epsilon^2)" /> to{' '}
                <MathFormula tex="O(d/\epsilon^2)" />.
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
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Multi-Probe Mini-Batching (q Directions)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Averaging <MathFormula tex="q" /> orthogonalized random probes{' '}
                      <MathFormula tex="\frac{1}{q}\sum_{j=1}^q \hat{g}_j" /> shrinks the <MathFormula tex="O(d)" />{' '}
                      variance factor to <MathFormula tex="O(d/q)" /> — scaling cleanly across parallel simulator workers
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
                Quick reminder from stochastic optimization: standard SGD already hits a variance floor when mini-batch
                noise <MathFormula tex="\sigma_{\text{obs}}" /> is nonzero. In 2-point ZO-SGD, that noise gets{' '}
                <em>divided by</em> <MathFormula tex="2\mu" />! Suppose a noisy simulator returns values with tiny noise{' '}
                <MathFormula tex="\sigma_{\text{obs}} = 10^{-3}" />. If you pick a textbook calculus nudge{' '}
                <MathFormula tex="\mu = 10^{-6}" />, the noise term <MathFormula tex="(\xi_+ - \xi_-)/(2\mu)" /> jumps
                to roughly <MathFormula tex="10^3" /> — a million times larger than a gentle true slope!
              </p>
              <p>
                Balancing the truncation bias <MathFormula tex="O(\mu^2 L^2 d^2)" /> against the noise variance{' '}
                <MathFormula tex="O(d \sigma_{\text{obs}}^2 / \mu^2)" /> yields an optimal smoothing radius around{' '}
                <MathFormula tex="\mu^* \sim (\sigma_{\text{obs}}^2 / (d L^2))^{1/4}" />. Practically, that lands
                around <MathFormula tex="10^{-3}" /> to <MathFormula tex="10^{-2}" /> in BF16 neural networks, where
                machine precision only holds about 2–3 decimal digits.
              </p>
              <p>
                Finally, remember <strong>Common Random Numbers (CRN)</strong>: both the <MathFormula tex="+\mu u" />{' '}
                and <MathFormula tex="-\mu u" /> forward passes <em>must</em> share the exact same mini-batch, dropout
                mask, and simulator seed <MathFormula tex="\omega" />. When they do,{' '}
                <MathFormula tex="\xi_+" /> and <MathFormula tex="\xi_-" /> cancel out almost completely! That is why
                both RL Evolution Strategies and <code>MeZO</code> LLM fine-tuning always reset the RNG state between
                the two probes.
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
                Walk through why option <strong>(a)</strong> nails all three failure points simultaneously: using
                different seeds <MathFormula tex="\omega_1 \neq \omega_2" /> breaks noise cancellation, setting{' '}
                <MathFormula tex="\mu = 10^{-7}" /> far below BF16&rsquo;s rounding floor (<MathFormula tex="\sim 8\times 10^{-3}" />)
                turns microscopic rounding jitter into gigantic fake gradients, and keeping a large first-order step
                size ignores the <MathFormula tex="O(d)" /> variance multiplier.
              </p>
              <p>
                Check why every distractor fails: <strong>(b)</strong> pushes <MathFormula tex="\mu" /> even deeper into
                floating-point cancellation — in BF16, <MathFormula tex="x + 10^{-15} u" /> literally rounds back to{' '}
                <MathFormula tex="x" />, producing zero signal! <strong>(c)</strong> throws away the baseline
                subtraction that gave central 2-point differences their huge variance win (remember{' '}
                <MathFormula tex="31.25" /> vs. <MathFormula tex="12.25" /> on <MathFormula tex="x^3" />!).{' '}
                <strong>(d)</strong> goes the exact wrong direction on step size: because variance scales up by{' '}
                <MathFormula tex="d" />, step size must shrink by <MathFormula tex="1/d" />, not grow!
              </p>
              <p>
                Keep this three-item preflight checklist taped to your monitor whenever you launch a zeroth-order run:
                (1) shared seed <MathFormula tex="\omega" />, (2) <MathFormula tex="\mu" /> safely above your precision
                and noise floor, and (3) <MathFormula tex="\eta" /> scaled by <MathFormula tex="q/d" /> when averaging{' '}
                <MathFormula tex="q" /> probes.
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
          id: 'simplex-to-cmaes-vocab-primer',
          title: 'Mapping a Blind Canyon: Simplex vs. Evolutionary Search Primer',
          subtitle: 'From flipping a rigid triangle in fog to adapting an elliptical cloud of scout hikers without gradients',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'Nelder–Mead moves a rigid (d+1)-vertex shape that can flatten in narrow valleys; CMA-ES evolves a Gaussian cloud N(m, σ²C) whose shape stretches along the valley using only the ranking of trial scores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Everyday Analogy: Searching a Narrow Foggy Canyon With Scouts
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Imagine trying to walk down a winding, steep-walled canyon in thick fog with no compass.{' '}
                  <strong>Nelder–Mead</strong> carries a rigid triangle of <MathFormula tex="d + 1" /> friends and keeps
                  flipping the highest friend across the other two — on a tight canyon wall, the triangle gets squashed
                  into a flat line and stops making progress. <strong>CMA-ES</strong> instead drops a small cloud of{' '}
                  <MathFormula tex="\lambda" /> scouts around camp, keeps the best-scoring half (the{' '}
                  <strong>elites</strong>), and reshapes the cloud into a stretched ellipse pointing straight down the
                  canyon floor!
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      1. Plain-English Core Terms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>Nelder–Mead simplex:</strong> a triangle (2D), tetrahedron (3D), or{' '}
                        <MathFormula tex="(d+1)" />-corner shape updated by geometric reflect/expand/contract rules.
                      </li>
                      <li>
                        <strong>CMA-ES:</strong> Covariance Matrix Adaptation Evolution Strategy — samples points from a
                        tunable bell-curve cloud <MathFormula tex="\mathcal{N}(m, \sigma^2 C)" />.
                      </li>
                      <li>
                        <strong>Rank invariance:</strong> only asks &ldquo;which scout beat which?&rdquo; — completely
                        ignoring raw score spikes like <MathFormula tex="10^9" /> crash penalties!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Two Memory Paths Inside CMA-ES
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>Rank-μ vs. Rank-1 (p_c) covariance:</strong> Rank-μ learns the valley width/tilt from
                        the current generation&rsquo;s top <MathFormula tex="\mu" /> elites; <MathFormula tex="p_c" />{' '}
                        remembers the camp&rsquo;s travel direction across generations to stretch the ellipse faster.
                      </li>
                      <li>
                        <strong>Step-size path p_σ (CSA):</strong> tracks whether consecutive camp moves pull in the{' '}
                        <em>same</em> direction (grow step size <MathFormula tex="\sigma" />!) or zig-zag back and forth
                        (shrink <MathFormula tex="\sigma" />!).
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
                Quick linear-algebra reminder before we inspect the canyon geometry: a{' '}
                <strong>covariance matrix</strong> <MathFormula tex="C" /> describes the shape of a cloud of points —
                its <strong>eigenvectors</strong> point along the ellipse&rsquo;s principal axes, and the square roots of
                its <strong>eigenvalues</strong> measure how wide the cloud stretches along each axis. The{' '}
                <strong>condition number</strong> <MathFormula tex="\kappa = \lambda_{\max}/\lambda_{\min}" /> measures
                how skinny the canyon is (<MathFormula tex="\kappa = 1" /> is a round bowl; <MathFormula tex="\kappa = 150" />{' '}
                is a razor-narrow valley).
              </p>
              <p>
                ZO-SGD treated every direction equally (isotropic sphere), so in a steep narrow canyon it bounces off
                the walls. Nelder–Mead tries to be smarter by moving a geometric simplex of <MathFormula tex="d+1" />{' '}
                points, while CMA-ES learns the full valley shape <MathFormula tex="C \propto H^{-1}" /> automatically
                just by watching where the winning scouts land! Notice the vocabulary distinction on canvas: we use{' '}
                <MathFormula tex="\mu" /> here for the <em>number of elite samples</em> selected in a generation (not
                the tiny smoothing radius <MathFormula tex="\mu" /> from Section 9.1.1 — standard notation in Hansen &amp;
                Ostermeier&rsquo;s CMA-ES paper!).
              </p>
            </>
          ),
        },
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
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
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
                      <MathFormula tex="f(x_{1:\lambda}) \le \dots \le f(x_{\mu:\lambda})" /> — never raw magnitudes! Thus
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
                <strong>How to read the two panels above:</strong> Look at the tilted gray contour ring in both panels —
                it represents a steep, narrow canyon leading toward the green minimum <MathFormula tex="x^*" />. In
                Panel A, the red Nelder–Mead triangle tries to stay inside the canyon by contracting its worst corner.
                Soon all three vertices line up nearly collinearly along the same flat line! Once the triangle loses
                its thickness, it can no longer explore perpendicular directions and stalls far from{' '}
                <MathFormula tex="x^*" />.
              </p>
              <p>
                Now watch Panel B. CMA-ES starts with the dashed blue circle (isotropic guess, no knowledge of the
                canyon tilt). As scouts near the canyon floor outscore scouts up on the steep walls, the algorithm
                rotates and flattens its green sampling ellipse <MathFormula tex="\mathcal{N}(m, \sigma^2 C)" /> to
                match the canyon geometry — effectively learning the inverse Hessian <MathFormula tex="H^{-1}" />{' '}
                without ever computing a single derivative!
              </p>
              <p>
                Just as important is <strong>rank invariance</strong>: if a robotics simulator throws a huge{' '}
                <MathFormula tex="10^9" /> crash penalty alongside normal <MathFormula tex="0.01" /> tweaks, finite
                differences explode immediately. CMA-ES simply puts the crashed sample last in the ranking and marches
                smoothly downhill.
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
                    <MathFormula tex="p_c p_c^T" />) links directional progress <em>across</em> generations — crucial
                    when <MathFormula tex="\lambda = 4 + \lfloor 3 \ln d \rfloor" /> is tiny (e.g.,{' '}
                    <MathFormula tex="\lambda = 14" /> in <MathFormula tex="d = 30" />)!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 stages of <code>cmaes_step.py</code> slowly — every single line maps directly to a
                clean geometric idea! Lines 3–5 draw standard bell-curve vectors <MathFormula tex="Z \sim \mathcal{N}(0, I)" />{' '}
                and stretch/rotate them by the ellipse factors <MathFormula tex="B D" /> where{' '}
                <MathFormula tex="C = B D^2 B^T" />. Lines 8–10 evaluate the black box, throw away raw magnitudes, and
                move the camp mean <MathFormula tex="m" /> to the weighted centroid of the best <MathFormula tex="\mu" />{' '}
                elites (with <MathFormula tex="\mu_{\text{eff}} = 1 / \sum w_i^2" /> acting as the effective sample
                count).
              </p>
              <p>
                Now admire the two evolution paths on lines 13–14. First, <strong>Rank-1 vs. Rank-μ</strong>: with
                default population size <MathFormula tex="\lambda = 4 + \lfloor 3 \ln 30 \rfloor = 14" /> in{' '}
                <MathFormula tex="d = 30" />, you only get <MathFormula tex="\mu = 7" /> elites per generation — not
                enough to span a 30-dimensional covariance matrix in one shot! Combining the <strong>Rank-μ</strong>{' '}
                elite scatter (multi-axis info per generation) with the <strong>Rank-1</strong> outer product{' '}
                <MathFormula tex="p_c p_c^T" /> (directional correlation carried across generations) learns the full{' '}
                <MathFormula tex="30 \times 30" /> valley shape remarkably fast. (The gate <MathFormula tex="h_\sigma" />{' '}
                temporarily pauses <MathFormula tex="p_c" /> if <MathFormula tex="\|p_\sigma\|" /> grows abnormally fast,
                preventing runaway elongation.)
              </p>
              <p>
                Second, look at <strong>Cumulative Step-Size Adaptation (CSA)</strong> on line 18: under a purely random
                fitness function, consecutive steps are uncorrelated, so <MathFormula tex="\|p_\sigma\|_2" /> matches
                the expected length of a standard Gaussian vector{' '}
                <MathFormula tex="\mathbb{E}\|\mathcal{N}(0, I_d)\|_2 \approx \sqrt{d}" />. When camp moves march
                consistently downhill, steps add constructively (<MathFormula tex="\|p_\sigma\|_2 &gt; \chi_d" />) and{' '}
                <MathFormula tex="\sigma" /> expands exponentially; when steps bounce back and forth across a minimum,
                they cancel (<MathFormula tex="\|p_\sigma\|_2 &lt; \chi_d" />) and <MathFormula tex="\sigma" /> shrinks
                to zoom in!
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
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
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
                      takes <MathFormula tex="100 d\text{–}1000 d" /> evaluations — unacceptable if each eval takes 2 GPU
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
                implementations (like <code>pycma</code> and <code>Optuna</code>&rsquo;s <code>CmaEsSampler</code> with
                restarts) use <strong>BIPOP-CMA-ES</strong> — alternating small-population local restarts and
                doubling-population global restarts to escape local traps!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Put real numbers on these two boxes so you can make fast engineering decisions. Suppose you have{' '}
                <MathFormula tex="d = 30" /> parameters: CMA-ES typically needs{' '}
                <MathFormula tex="100d\text{–}1000d = 3{,}000\text{–}30{,}000" /> black-box evaluations. Inside a 10 ms
                robotics simulator, 20,000 evaluations finish in just <strong>3 minutes</strong> (even faster in
                parallel!). Its covariance matrix <MathFormula tex="C" /> has only{' '}
                <MathFormula tex="30 \times 30 = 900" /> numbers, so amortized eigendecomposition costs microseconds.
              </p>
              <p>
                Now flip the regime: at <MathFormula tex="d = 1{,}000" />, <MathFormula tex="C" /> stores{' '}
                <MathFormula tex="10^6" /> entries and full <MathFormula tex="O(d^3)" /> eigendecomposition takes{' '}
                <MathFormula tex="\sim 10^9" /> floating-point operations per update — which is why practitioners switch
                to diagonal <strong>sep-CMA-ES</strong> or low-rank <strong>LM-CMA</strong> above{' '}
                <MathFormula tex="d \approx 500" />. Conversely, if <MathFormula tex="d = 10" /> but every single trial
                is a 2-hour GPU training job, you cannot afford <MathFormula tex="3{,}000" /> trials — you only get 50
                to 300!
              </p>
              <p>
                That exact bottleneck sets up Section 9.2: when evaluations are too precious to throw away thousands of
                guesses, we build a probabilistic surrogate model with <strong>Bayesian Optimization</strong> so every
                single trial extracts maximum information.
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
                Match the scenario to the exact tool: 10 ms rollouts, 20,000 evaluations, <MathFormula tex="d = 40" />,
                sharp valleys, and nasty <MathFormula tex="10^9" /> crash outliers. Option <strong>(b)</strong> captures
                the two mechanisms that defeat both observed failures: strict rank invariance neutralizes the{' '}
                <MathFormula tex="10^9" /> spikes completely (turning a crash into simply &ldquo;last place&rdquo;),
                while Rank-μ + <MathFormula tex="p_c" /> learn the valley curvature and <MathFormula tex="p_\sigma" />{' '}
                scales <MathFormula tex="\sigma" /> automatically.
              </p>
              <p>
                Look at why the three distractors are traps: <strong>(a)</strong> describes the very finite-difference
                explosion that broke ZO-SGD in the prompt! <strong>(c)</strong> mixes up CMA-ES with Gaussian Process
                Bayesian Optimization and misstates its complexity — exact GP inversion costs{' '}
                <MathFormula tex="O(N^3)" />, which at <MathFormula tex="N = 20{,}000" /> is roughly{' '}
                <MathFormula tex="8 \times 10^{12}" /> operations (completely impractical!). <strong>(d)</strong>{' '}
                describes Nelder–Mead&rsquo;s <MathFormula tex="d + 1 = 41" /> vertex simplex, which reliably flattens
                and stalls well before <MathFormula tex="d = 40" />.
              </p>
              <p>
                Keep the whole solver map sharp as we move into Section 9.2: Nelder–Mead for tiny smooth{' '}
                <MathFormula tex="d \le 5" />; CMA-ES for fast rugged <MathFormula tex="d \in [5, 200]" /> with{' '}
                <MathFormula tex="10^3\text{–}10^5" /> evaluations; and Bayesian Optimization next for tiny budgets of
                expensive runs!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
