import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { TrustRegionSqpLab } from './labs/TrustRegionSqpLab';

function NlsSqpAnalogySvg() {
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Everyday intuition for Nonlinear Least Squares curve fitting and Sequential Quadratic Programming steering along a curved obstacle wall"
    >
      <defs>
        <marker id="nls-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="nls-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Panel A: Fitting a curve (Nonlinear Least Squares) */}
      <rect x="14" y="10" width="386" height="156" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        A. Nonlinear Least Squares: Shrink Error Bars rᵢ(x)
      </text>
      <text x="30" y="48" fontSize="8.7" fill="var(--text-muted)">
        Total loss f(x) = ½ ∑ rᵢ(x)² — keep curve close to every data dot
      </text>
      <path d="M 56 130 Q 170 68 358 134" fill="none" stroke="var(--accent)" strokeWidth="2.1" />
      <circle cx="96" cy="96" r="4.2" fill="var(--ok)" />
      <line x1="96" y1="96" x2="96" y2="111" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="186" cy="116" r="4.2" fill="var(--ok)" />
      <line x1="186" y1="116" x2="186" y2="95" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="290" cy="100" r="4.2" fill="var(--ok)" />
      <line x1="290" y1="100" x2="290" y2="118" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 2" />
      <text x="207" y="152" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Linearize residuals r(x+p) ≈ r + Jp ⇒ JᵀJp = −Jᵀr
      </text>

      {/* Panel B: Steering along a curved track (SQP) */}
      <rect x="420" y="10" width="386" height="156" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="10.6" fontWeight="700" fill="var(--teal)">
        B. SQP: Linearize a Curved Wall into a Straight Rail
      </text>
      <text x="436" y="48" fontSize="8.7" fill="var(--text-muted)">
        Tangent step bows slightly off the curve — SOC snaps it back!
      </text>
      <path d="M 470 132 A 140 140 0 0 1 730 76" fill="none" stroke="var(--border-strong)" strokeWidth="2.4" />
      <circle cx="520" cy="108" r="4.5" fill="var(--accent)" />
      <line x1="520" y1="108" x2="626" y2="62" stroke="var(--warn)" strokeWidth="2.1" strokeDasharray="4 2" markerEnd="url(#nls-arr-warn)" />
      <text x="634" y="64" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        tangent bows out
      </text>
      <line x1="626" y1="62" x2="634" y2="79" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#nls-arr-ok)" />
      <circle cx="634" cy="80" r="4.2" fill="var(--ok)" />
      <text x="646" y="92" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SOC restores
      </text>
      <text x="613" y="152" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Solve cheap QP each step until KKT + curve match
      </text>
    </svg>
  );
}

function GaussNewtonVsLmSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of undamped Gauss-Newton failing on singular J^T J versus Levenberg-Marquardt (J^T J + lambda I) interpolating smoothly toward damped trust-region steps"
    >
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        A. Gauss–Newton: Drops ∑ rᵢ∇²rᵢ → H ≈ JᵀJ
      </text>
      <text x="30" y="48" fontSize="8.8" fill="var(--text-muted)">
        Always PSD (JᵀJ ≽ 0), no 2nd derivatives — fails if JᵀJ is singular!
      </text>
      <rect x="38" y="66" width="338" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="207" y="85" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Small residual r(x*) ≈ 0: Quadratic convergence!
      </text>
      <text x="207" y="101" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
        Exact ∇²f = JᵀJ + ∑ rᵢ∇²rᵢ ≈ JᵀJ near clean fits
      </text>
      <rect x="38" y="120" width="338" height="54" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="140" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Rank-deficient J or large residual rᵢ:
      </text>
      <text x="207" y="158" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        (JᵀJ)⁻¹ blows up ‖p‖ → ∞ or loses superlinear rate!
      </text>

      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Levenberg–Marquardt: (JᵀJ + λI)p = −Jᵀr
      </text>
      <text x="436" y="48" fontSize="8.8" fill="var(--text-muted)">
        Exact trust-region dual of min ‖Jp + r‖₂² s.t. ‖p‖₂ ≤ Δ(λ)
      </text>
      <rect x="444" y="66" width="158" height="68" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="523" y="88" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">λ → 0 (ρ_k &gt; 0.75)</text>
      <text x="523" y="106" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">p → −(JᵀJ)⁻¹Jᵀr</text>
      <text x="523" y="122" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Fast Gauss–Newton</text>

      <rect x="624" y="66" width="158" height="68" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="703" y="88" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">λ ≫ 1 (ρ_k &lt; 0.25)</text>
      <text x="703" y="106" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">p → −(1/λ) Jᵀr</text>
      <text x="703" y="122" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Safe gradient step</text>

      <text x="613" y="168" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Always SPD (λ &gt; 0)! Diagonal scaling JᵀJ + λ diag(JᵀJ) helps units!
      </text>
    </svg>
  );
}

export const nonlinearLeastSquaresSqpAndSotaTopic: Topic = {
  id: 'nonlinear-least-squares-sqp-and-sota',
  number: '7.2',
  title: 'Nonlinear Least Squares (GN/LM), L-BFGS, SQP & Robotics SOTA',
  summary:
    'Gauss–Newton vs. Levenberg–Marquardt (JᵀJ + λI), BFGS/L-BFGS two-loop memory budgets and Powell damping, Sequential Quadratic Programming (SQP) with ℓ₁ merit vs. Fletcher–Leyffer filters and Maratos corrections, 2024–2026 GPU solvers (Theseus, Ceres, acados), and TrustRegionSqpLab.',
  status: 'ready',
  sections: [
    {
      id: 'gauss-newton-lm-lbfgs-and-sqp',
      number: '7.2.1',
      title: 'Gauss–Newton, Levenberg–Marquardt, L-BFGS Budgets & SQP Filters',
      depth: 'internals',
      summary:
        'Deriving Gauss–Newton and Levenberg–Marquardt (JᵀJ + λI) for nonlinear least squares, sizing L-BFGS two-loop memory budgets with Powell damping, and contrasting SQP ℓ₁ merit functions against Maratos rejections and Fletcher–Leyffer filters.',
      prerequisites: ['cauchy-dogleg-and-steihaug-cg', 'optim-03-kkt-sgd'],
      terms: [
        'Gauss–Newton Method',
        'Levenberg–Marquardt (LM)',
        'Powell-Damped BFGS',
        'Sequential Quadratic Programming (SQP)',
        'Maratos Effect',
        'Filter SQP',
      ],
      slides: [
        {
          id: 'least-squares-sqp-plain-english-primer',
          title: 'Two Workhorses of Real Engineering: Fitting Curves & Steering on Rails',
          subtitle: 'Plain-English vocabulary primer for Gauss–Newton, Levenberg–Marquardt, Powell damping, SQP, and Filters',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'Gauss–Newton and LM turn curve-fitting / SLAM into a sequence of safe linear least-squares solves; SQP turns curved-constraint robotics planning into a sequence of cheap linear-wall QPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <NlsSqpAnalogySvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Least-Squares &amp; Quasi-Newton Terms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                      <li>
                        <strong>Gauss–Newton (GN):</strong> solves a sum-of-squares fit{' '}
                        <MathFormula tex="\frac{1}{2}\|r(x)\|_2^2" /> by replacing curved residuals with their tangent
                        Jacobian <MathFormula tex="J" /> — skipping costly 2nd derivatives.
                      </li>
                      <li>
                        <strong>Levenberg–Marquardt (LM):</strong> adds a safety damper{' '}
                        <MathFormula tex="+\lambda I" /> to <MathFormula tex="J^T J" /> so the step never explodes when{' '}
                        <MathFormula tex="J" /> is nearly flat or rank-deficient.
                      </li>
                      <li>
                        <strong>Powell damping:</strong> gently mixes old curvature with the new gradient difference
                        when a non-convex step breaks positive curvature (<MathFormula tex="s^T y \le 0" />).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Constrained SQP &amp; Filter Terms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                      <li>
                        <strong>SQP (Sequential Quadratic Programming):</strong> approximates a curved constrained
                        problem with a local quadratic bowl and straight-line walls (a QP) at every step.
                      </li>
                      <li>
                        <strong>Merit function vs. Filter:</strong> a <em>merit</em> blends cost + violation into one
                        score <MathFormula tex="f + \mu\theta" />; a <em>filter</em> tracks both separately so you never
                        have to guess <MathFormula tex="\mu" />.
                      </li>
                      <li>
                        <strong>Maratos effect &amp; SOC:</strong> a great tangent step can bow slightly off a curved
                        wall, tricking a merit function into rejecting it; a <strong>Second-Order Correction (SOC)</strong>{' '}
                        nudges it back onto the curve cheaply!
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
                In Topic 7.1, we solved <em>unconstrained</em> problems where you can wander anywhere inside your leash{' '}
                <MathFormula tex="\Delta_k" />. Most real robotics, vision, and physics problems add two huge bonuses
                or constraints: either the objective is a <strong>sum of squared error bars</strong> (Panel A—fitting a
                3D map to thousands of camera pixels), or the robot must obey <strong>curved physical walls</strong>{' '}
                (Panel B—staying on a circular track or avoiding a round obstacle).
              </p>
              <p>
                Both problems yield to the exact same superpower: <strong>replace the hard nonlinear piece with a
                cheap local linear/quadratic sketch, take a safeguarded step, and repeat.</strong> Look at Panel A:
                every red dashed line is a residual <MathFormula tex="r_i(x)" /> (predicted minus observed). Squaring and
                adding them lets Gauss–Newton and Levenberg–Marquardt build positive-semidefinite curvature from{' '}
                <em>first derivatives alone</em> (<MathFormula tex="J^T J" />). Look at Panel B: SQP replaces a curved
                constraint wall with its straight tangent rail at each step—and adds a quick Second-Order Correction
                (SOC) whenever curving off the rail makes the merit function complain.
              </p>
            </>
          ),
        },
        {
          id: 'gauss-newton-vs-levenberg-marquardt',
          title: 'Nonlinear Least Squares: Gauss–Newton vs. Levenberg–Marquardt',
          subtitle:
            'Exploiting f(x) = ½‖r(x)‖₂² residual structure to build positive-semidefinite JᵀJ curvature without computing second derivatives of r(x)',
          tag: 'Mechanisms · Nonlinear Least Squares',
          fragments: 1,
          takeaway:
            'Gauss–Newton drops ∑ rᵢ∇²rᵢ to solve (JᵀJ)p = −Jᵀr; Levenberg–Marquardt adds λI (or λ diag(JᵀJ)), guaranteeing positive definiteness and trust-region global convergence even when J is rank-deficient.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <GaussNewtonVsLmSvg />
              <Derivation
                title="Deriving Gauss–Newton & Levenberg–Marquardt from f(x) = ½‖r(x)‖₂²"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Exact gradient & Hessian of sum-of-squares objective',
                    tex: '\\nabla f(x) = J(x)^T r(x), \\qquad \\nabla^2 f(x) = J(x)^T J(x) + \\sum_{i=1}^m r_i(x)\\,\\nabla^2 r_i(x)',
                    note: 'Here J(x) ∈ ℝ^{m×d} is the Jacobian ∂r/∂x. Notice JᵀJ is always symmetric positive semidefinite—even if the true Hessian is indefinite!',
                  },
                  {
                    label: 'Gauss–Newton approximation (drop residual curvature)',
                    tex: '\\min_p \\tfrac{1}{2}\\|J_k p + r_k\\|_2^2 \\implies (J_k^T J_k)\\, p_{\\mathrm{GN}} = -J_k^T r_k',
                    note: 'Near zero-residual solutions (r(x*) = 0) or affine residuals (∇²rᵢ ≈ 0), JᵀJ matches ∇²f, giving quadratic convergence from first-order Jacobians alone!',
                  },
                  {
                    label: 'Levenberg–Marquardt trust-region regularization',
                    tex: '\\min_{\|p\|_2 \\le \\Delta_k} \\tfrac{1}{2}\\|J_k p + r_k\\|_2^2 \\iff (J_k^T J_k + \\lambda_k I)\\, p_{\\mathrm{LM}} = -J_k^T r_k',
                    note: 'Damping λ_k > 0 cures rank-deficient Jacobians (e.g., unobserved landmarks in SLAM) and smoothly blends Gauss–Newton (λ → 0) with steepest descent (λ ≫ 1).',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                    Large-Residual Failure Cliff: When Gauss–Newton Loses Superlinear Speed
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    If outliers or model mismatch leave <MathFormula tex="\|r(x^*)\| \gg 0" /> and{' '}
                    <MathFormula tex="\sum r_i \nabla^2 r_i" /> is large compared to <MathFormula tex="J^T J" />, pure
                    Gauss–Newton slows to <em>linear</em> convergence (or even fails to descend along curved models)—requiring
                    Huber/Cauchy robust loss weighting or hybrid quasi-Newton corrections!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Expand the derivation above step by step and appreciate the gift hiding inside{' '}
                <MathFormula tex="f(x) = \frac{1}{2}\sum_{i=1}^m r_i(x)^2" />. For a general function, computing the
                exact Hessian <MathFormula tex="\nabla^2 f" /> requires costly second derivatives of every term. Here,
                when the residuals <MathFormula tex="r_i(x^*)" /> are small (because your model actually fits the data!),
                the second-derivative term <MathFormula tex="\sum r_i \nabla^2 r_i" /> nearly vanishes—leaving{' '}
                <MathFormula tex="J^T J" />, which is <strong>free</strong> once you already computed the Jacobian{' '}
                <MathFormula tex="J" /> for the gradient!
              </p>
              <p>
                <strong>Look at Panel B above:</strong> Levenberg–Marquardt (LM) is not an ad-hoc hack—it is literally
                the exact trust-region dual from Topic 7.1 applied to the Gauss–Newton model! Adding{' '}
                <MathFormula tex="+\lambda I" /> ensures every eigenvalue of <MathFormula tex="J^T J + \lambda I" /> is
                at least <MathFormula tex="\lambda &gt; 0" /> (so Cholesky never fails, even if two camera views see no
                shared landmarks!). When steps succeed (<MathFormula tex="\rho_k &gt; 0.75" />), LM drops{' '}
                <MathFormula tex="\lambda \to 0" /> to unlock fast quadratic Gauss–Newton steps. When steps fail (
                <MathFormula tex="\rho_k &lt; 0.25" />), LM cranks up <MathFormula tex="\lambda" />, shrinking the step
                and rotating it safely toward steepest descent <MathFormula tex="-J^T r" />.
              </p>
              <p>
                Also remember why real vision pipelines like Ceres wrap residuals in a <strong>Huber or Cauchy robust
                loss</strong>: a single mismatched outlier pixel creates a gigantic <MathFormula tex="r_i" />, blowing up
                the neglected <MathFormula tex="\sum r_i \nabla^2 r_i" /> term and yanking the whole 3D map off track!
              </p>
            </>
          ),
          references: [
            {
              label: 'Numerical Optimization (Chapter 10: Nonlinear Least-Squares Problems)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'worked-2res-nls-and-tiny-sqp',
          title: 'Two Tiny Hand-Traceable Examples: 2-Residual NLS & 1-Constraint SQP',
          subtitle: 'Watch pure Gauss–Newton explode while LM succeeds, and watch the Maratos effect trigger and get fixed by SOC',
          tag: 'Worked Trace · Hand Arithmetic',
          fragments: 2,
          takeaway:
            'On a 2-residual fit near singular J, LM (λ = 0.1) cuts cost 2.405 → 0.058 while pure GN jumps to 162. On a tiny parabola constraint, SOC fixes the Maratos merit rejection (φ₁: 1.10 → 0.907) with the same factorization.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    1. 2-Residual NLS: GN vs. LM (λ = 0.1)
                  </div>
                  <MathFormula
                    tex="r(x) = \begin{bmatrix} x_1 - 1 \\ x_1 x_2 - 2 \end{bmatrix}, \quad x_0 = (0.1,\, 0), \quad f_0 = \tfrac{1}{2}\|r_0\|^2 = 2.405"
                    display
                  />
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                    <div>
                      <strong>Jacobian &amp; normal eqs:</strong>{' '}
                      <MathFormula tex="r_0 = (-0.9, -2.0)^T" />,{' '}
                      <MathFormula tex="J_0 = \mathrm{diag}(1,\, 0.1)" />,{' '}
                      <MathFormula tex="J_0^T J_0 = \mathrm{diag}(1,\, 0.01)" />,{' '}
                      <MathFormula tex="-J_0^T r_0 = (0.9,\, 0.2)^T" />.
                    </div>
                    <div>
                      <strong style={{ color: 'var(--danger)' }}>Pure GN (<MathFormula tex="\lambda = 0" />):</strong>{' '}
                      <MathFormula tex="p_{\text{GN}} = (0.9/1,\; 0.2/0.01) = (0.9,\, 20.0)" />! Lands at{' '}
                      <MathFormula tex="(1.0,\, 20.0)" /> where <MathFormula tex="r_2 = 18" /> ⇒ cost explodes{' '}
                      <MathFormula tex="2.405 \to \mathbf{162.0}" />!
                    </div>
                    <div>
                      <strong style={{ color: 'var(--ok)' }}>LM (<MathFormula tex="\lambda = 0.1" />):</strong>{' '}
                      <MathFormula tex="p_{\text{LM}} = (0.9/1.1,\; 0.2/0.11) = (0.818,\, 1.818)" />! Lands at{' '}
                      <MathFormula tex="(0.918,\, 1.818)" /> ⇒ cost plunges{' '}
                      <MathFormula tex="2.405 \to \mathbf{0.058}" /> (<strong>41× drop</strong>)!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    2. 1-Equality SQP &amp; Maratos Fix (H = I)
                  </div>
                  <MathFormula
                    tex="\min \tfrac{1}{2}(x_1^2 + x_2^2) \;\text{ s.t. }\; c(x) = x_1^2 + x_2 - 2 = 0, \;\; x_0 = (1, 1)"
                    display
                  />
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                    <div>
                      <strong>QP KKT system:</strong> <MathFormula tex="\nabla f_0 = (1,1)" />,{' '}
                      <MathFormula tex="\nabla c_0 = (2,1)" />, <MathFormula tex="c_0 = 0" />. Solving{' '}
                      <MathFormula tex="p + \nu\nabla c_0 = -\nabla f_0" /> with <MathFormula tex="\nabla c_0^T p = 0" />{' '}
                      gives <MathFormula tex="p_{\text{QP}} = (+0.2, -0.4)" />, <MathFormula tex="\nu = -0.6" />.
                    </div>
                    <div>
                      <strong style={{ color: 'var(--danger)' }}>Maratos trap (<MathFormula tex="\mu = 5" />):</strong>{' '}
                      <MathFormula tex="x_{\text{trial}} = (1.2, 0.6)" /> drops <MathFormula tex="f: 1.00 \to 0.90" />,
                      but bows off the parabola to <MathFormula tex="c = +0.04" /> ⇒{' '}
                      <MathFormula tex="\phi_1 = 0.90 + 5(0.04) = \mathbf{1.10 &gt; 1.00}" /> (rejected!).
                    </div>
                    <div>
                      <strong style={{ color: 'var(--ok)' }}>SOC (same matrix!):</strong> solve with{' '}
                      <MathFormula tex="c_0" /> replaced by <MathFormula tex="c(x_{\text{trial}}) - \nabla c_0^T p_{\text{QP}} = 0.04" />{' '}
                      ⇒ <MathFormula tex="x_{\text{SOC}} = (1.184, 0.592)" />, <MathFormula tex="f = 0.876" />,{' '}
                      <MathFormula tex="|c| = 0.0061" />, <MathFormula tex="\phi_1 = \mathbf{0.907 &lt; 1.00}" /> (accepted!).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause and enjoy how transparent these two tiny examples are—zero black boxes!
              </p>
              <p>
                <strong>Card 1 (2-residual NLS):</strong> The true exact solution is <MathFormula tex="(1, 2)" /> with
                cost <MathFormula tex="0" />. Starting at <MathFormula tex="x_0 = (0.1, 0)" />, the second column of{' '}
                <MathFormula tex="J_0" /> is tiny (<MathFormula tex="0.1" />), so squaring it in{' '}
                <MathFormula tex="J_0^T J_0" /> produces <MathFormula tex="0.01" />! Pure Gauss–Newton divides{' '}
                <MathFormula tex="0.2" /> by <MathFormula tex="0.01" /> and launches <MathFormula tex="x_2" /> all the
                way to <MathFormula tex="20.0" />—overshooting the true answer <MathFormula tex="2.0" /> by{' '}
                <MathFormula tex="10\times" /> and blowing the loss up by <MathFormula tex="67\times" />! Adding just{' '}
                <MathFormula tex="\lambda = 0.1" /> turns that denominator from <MathFormula tex="0.01" /> to{' '}
                <MathFormula tex="0.11" />, cutting the jump from <MathFormula tex="20.0" /> to{' '}
                <MathFormula tex="1.818" /> and landing right beside the true answer <MathFormula tex="(1, 2)" /> in a
                single step.
              </p>
              <p>
                <strong>Card 2 (1-equality SQP):</strong> Check the arithmetic yourself: at{' '}
                <MathFormula tex="x_0 = (1, 1)" />, <MathFormula tex="f_0 = \frac{1}{2}(1+1) = 1.0" /> and{' '}
                <MathFormula tex="c_0 = 1 + 1 - 2 = 0" />. The tangent step <MathFormula tex="p_{\text{QP}} = (0.2, -0.4)" />{' '}
                satisfies <MathFormula tex="2(0.2) + 1(-0.4) = 0" /> (exact linear feasibility!), and drops{' '}
                <MathFormula tex="f" /> to <MathFormula tex="0.90" />—straight toward the true optimum{' '}
                <MathFormula tex="(\sqrt{1.5}, 0.5) \approx (1.225, 0.500)" /> where <MathFormula tex="f^* = 0.875" />!
                Yet the curved parabola leaves a tiny residual <MathFormula tex="c = 1.2^2 + 0.6 - 2 = +0.04" />. If the
                merit penalty is <MathFormula tex="\mu = 5" />, the score <MathFormula tex="\phi_1 = f + 5|c|" /> jumps
                from <MathFormula tex="1.00" /> to <MathFormula tex="1.10" />, throwing away an awesome step! One cheap
                SOC back-substitution using the <em>exact same KKT matrix</em> pulls the residual down{' '}
                <MathFormula tex="6.5\times" /> to <MathFormula tex="0.0061" /> and passes the merit test effortlessly!
              </p>
            </>
          ),
        },
        {
          id: 'bfgs-lbfgs-memory-budgets-and-damping',
          title: 'BFGS / L-BFGS Two-Loop Memory Budgets & Powell Damping',
          subtitle:
            'Scaling quasi-Newton curvature to d = 10⁷ variables while surviving non-convex negative curvature in SQP and deep physics',
          tag: 'Internals · Quasi-Newton Memory & Damping',
          fragments: 2,
          takeaway:
            'L-BFGS cuts O(d²) dense BFGS matrices down to 2md scalars via two-loop recursion; in non-convex SQP, Powell damping replaces y_k with θ y_k + (1 − θ) B_k s_k so B_k ≻ 0 never breaks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Dense BFGS Rank-2 Update vs. L-BFGS Ring-Buffer Budget
                </div>
                <MathFormula
                  tex="B_{k+1} = B_k - \frac{B_k s_k s_k^T B_k}{s_k^T B_k s_k} + \frac{y_k y_k^T}{y_k^T s_k}, \qquad \text{RAM}_{\text{L-BFGS}} = 2 m d \cdot b_{\text{bytes}} \;\;\text{vs.}\;\; \tfrac{1}{2} d^2 \cdot b_{\text{bytes}}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  For a <MathFormula tex="d = 10^7" /> PDE inverse problem in 64-bit Double Precision (FP64,{' '}
                  <MathFormula tex="b = 8" /> bytes), a symmetric dense BFGS matrix needs{' '}
                  <strong>400 TB</strong> (impossible!), while L-BFGS with history <MathFormula tex="m = 10" /> needs
                  just <MathFormula tex="2 \cdot 10 \cdot 10^7 \cdot 8 = 1.6\text{ GB}" /> and{' '}
                  <MathFormula tex="4md" /> FLOPs/step!
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      1. Tuning History m ∈ [5, 20] (Sweet Spot)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Too small (<MathFormula tex="m = 2" />) loses secant spectrum conditioning on stiff valleys; too
                      large (<MathFormula tex="m &gt; 30" />) bloats cache traffic and mixes stale far-away curvature
                      with local curvature. Production scientific solvers default to <MathFormula tex="m \in [7, 15]" />{' '}
                      (e.g., SciPy <code>L-BFGS-B</code> uses <MathFormula tex="m = 10" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Powell Damping (When s_kᵀ y_k ≤ 0 in SQP)
                    </div>
                    <MathFormula
                      tex="r_k = \theta_k y_k + (1 - \theta_k) B_k s_k, \quad \theta_k = \begin{cases} 1 & s_k^T y_k \ge 0.2\,s_k^T B_k s_k \\ \frac{0.8\,s_k^T B_k s_k}{s_k^T B_k s_k - s_k^T y_k} & \text{otherwise} \end{cases}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In constrained <strong>SQP</strong>, Lagrangian differences <MathFormula tex="y_k" /> often violate{' '}
                      <MathFormula tex="s_k^T y_k &gt; 0" />. Powell&rsquo;s convex blend enforces{' '}
                      <MathFormula tex="s_k^T r_k \ge 0.2\, s_k^T B_k s_k &gt; 0" />, keeping <MathFormula tex="B_k \succ 0" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Quick inline reminder on <strong>BFGS and the L-BFGS two-loop recursion</strong>: BFGS estimates the
                Hessian using only gradient differences—no second derivatives needed! After each step{' '}
                <MathFormula tex="s_k = x_{k+1} - x_k" />, you record the gradient change{' '}
                <MathFormula tex="y_k = g_{k+1} - g_k" /> and apply a rank-2 update so{' '}
                <MathFormula tex="B_{k+1} s_k = y_k" /> (the secant equation). <strong>L-BFGS</strong> realizes you never
                need to store the giant <MathFormula tex="d \times d" /> matrix: simply keep the last{' '}
                <MathFormula tex="m" /> pairs <MathFormula tex="(s_i, y_i)" /> in a tiny ring buffer (only{' '}
                <MathFormula tex="2md" /> numbers!), and compute the product <MathFormula tex="H_k g_k" /> directly in{' '}
                <MathFormula tex="4md" /> FLOPs via a short backward loop followed by a forward loop.
              </p>
              <p>
                <strong>Why Card 1 matters in practice:</strong> Engineers sometimes assume{' '}
                <em>&ldquo;more history <MathFormula tex="m" /> must always be better.&rdquo;</em> In reality, once{' '}
                <MathFormula tex="m &gt; 20\text{–}30" />, two things hurt you: (1) reading all <MathFormula tex="2m" />{' '}
                vectors streams out of CPU L3/HBM cache on every single iteration, slowing wall-clock time; and (2) on
                non-quadratic functions, old secant pairs from far away describe curvature that no longer matches where
                you are standing! That is why <MathFormula tex="m \in [7, 15]" /> is the universal production sweet
                spot.
              </p>
              <p>
                <strong>Why Card 2 (Powell Damping) saves SQP from crashing:</strong> Look at the denominator{' '}
                <MathFormula tex="y_k^T s_k" /> in the BFGS update above. In unconstrained optimization, the{' '}
                <strong>Wolfe curvature condition</strong> (requiring the directional slope at the new point to be less
                negative than at the old point) guarantees <MathFormula tex="s_k^T y_k &gt; 0" />, keeping{' '}
                <MathFormula tex="B_{k+1} \succ 0" />. In trust-region methods or <strong>SQP</strong> (where{' '}
                <MathFormula tex="y_k = \nabla_x \mathcal{L}(x_{k+1}, \nu_k) - \nabla_x \mathcal{L}(x_k, \nu_k)" />{' '}
                includes curved constraints!), <MathFormula tex="s_k^T y_k" /> can easily turn zero or negative—destroying
                positive definiteness and making the QP subproblem unbounded! Powell&rsquo;s formula blends just enough
                of the trusted prediction <MathFormula tex="B_k s_k" /> into <MathFormula tex="y_k" /> to guarantee{' '}
                <MathFormula tex="s_k^T r_k \ge 0.2\, s_k^T B_k s_k &gt; 0" />: check the algebra when{' '}
                <MathFormula tex="s_k^T y_k &lt; 0.2\, s_k^T B_k s_k" /> — plugging in{' '}
                <MathFormula tex="\theta_k" /> gives{' '}
                <MathFormula tex="s_k^T B_k s_k - \theta_k(s_k^T B_k s_k - s_k^T y_k) = s_k^T B_k s_k - 0.8\,s_k^T B_k s_k = 0.2\,s_k^T B_k s_k" />!
              </p>
            </>
          ),
        },
        {
          id: 'sqp-qp-subproblem-merit-and-filter',
          title: 'Sequential Quadratic Programming (SQP): Merit Functions & Filters',
          subtitle:
            'Solving general nonlinear constraints c_E(x) = 0, c_I(x) ≤ 0 via quadratic models of the Lagrangian and Pareto filter acceptance',
          tag: 'Internals · SQP & Maratos Effect',
          fragments: 1,
          takeaway:
            'SQP linearizes nonlinear constraints into a local QP around (x_k, λ_k); Fletcher–Leyffer Filters and Second-Order Corrections (SOC) prevent the Maratos effect from rejecting superlinear steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  SQP Quadratic Subproblem &amp; Exact ℓ₁ Merit Function
                </div>
                <MathFormula
                  tex="\min_p \; \nabla f_k^T p + \tfrac{1}{2} p^T H_k p \quad\text{s.t.}\quad c_E(x_k) + \nabla c_E(x_k)^T p = 0, \;\; c_I(x_k) + \nabla c_I(x_k)^T p \le 0"
                  display
                />
                <MathFormula
                  tex="\phi_1(x; \mu) \;=\; f(x) + \mu\big(\|c_E(x)\|_1 + \|c_I^+(x)\|_1\big), \qquad \theta(x) \;=\; \|c_E(x)\|_1 + \|c_I^+(x)\|_1"
                  display
                />
              </div>
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="SQP Step Trace on Circle c(x) = x₁² + x₂² − 1 = 0, H ≈ ∇²L = 2.828I (Maratos vs. SOC + Filter)"
                  columns={['Metric / State', 'Value', 'Transition']}
                  steps={[
                    {
                      label: 'Nearly Feasible Start x₀',
                      status: 'normal',
                      summary: 'Start on unit circle x₀ = (0.980, 0.200) heading toward x* = (0.7071, 0.7071).',
                      state: {
                        'Iterate x_k': '(0.980, 0.200)',
                        'Objective f(x)': '2.140',
                        'Violation θ(x)': '0.0004',
                        'Merit / Filter Action': 'Initialize Filter F = {(∞, θ_max)}',
                      },
                    },
                    {
                      label: 'SQP Tangent Step (Maratos Trap)',
                      status: 'fault',
                      summary:
                        'Linearized tangent p_QP = (−0.111, +0.540) cuts f(x) sharply (2.140 → 1.432) yet bows off the circle, raising θ(x) from 0.0004 to 0.304! Exact ℓ₁ merit rejects α = 1 whenever μ > 2.33.',
                      state: {
                        'Iterate x_k': '(0.870, 0.740) [trial]',
                        'Objective f(x)': '1.432 (dropped!)',
                        'Violation θ(x)': '0.304 (rose!)',
                        'Merit / Filter Action': 'Maratos trap! φ₁ rejects α=1 for large μ',
                      },
                    },
                    {
                      label: 'SOC + Filter Acceptance',
                      status: 'ok',
                      summary:
                        'Second-Order Correction (SOC) solves one extra QP with the same Jacobian factorization to pull x back near the circle; Filter accepts the non-dominated (f, θ) step at α = 1!',
                      state: {
                        'Iterate x_k': '(0.721, 0.710)',
                        'Objective f(x)': '1.651 (< 2.140)',
                        'Violation θ(x)': '0.023 (13× cleaner!)',
                        'Merit / Filter Action': 'Accepted by Filter & SOC; superlinear rate preserved!',
                      },
                    },
                    {
                      label: 'Superlinear Convergence x₃',
                      status: 'ok',
                      summary: 'Two more SQP steps hit exact constrained KKT solution x* = (0.7071, 0.7071).',
                      state: {
                        'Iterate x_k': '(0.7071, 0.7071)',
                        'Objective f(x)': '1.6716',
                        'Violation θ(x)': '1.2e-11',
                        'Merit / Filter Action': 'KKT residuals < 10⁻¹⁰ (converged!)',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four states of the circle trace above! Note the objective is{' '}
                <MathFormula tex="f(x) = \frac{1}{2}((x_1 - 2)^2 + (x_2 - 2)^2)" /> (distance squared to{' '}
                <MathFormula tex="(2, 2)" />) constrained to the unit circle{' '}
                <MathFormula tex="x_1^2 + x_2^2 - 1 = 0" />, and <MathFormula tex="H_k" /> approximates the{' '}
                <strong>Hessian of the Lagrangian</strong>{' '}
                <MathFormula tex="\nabla_{xx}^2 \mathcal{L} = \nabla^2 f + \sum \nu_i \nabla^2 c_i = (1 + 2\nu)I" />{' '}
                (about <MathFormula tex="2.828I" /> near the optimal multiplier <MathFormula tex="\nu^* = 0.914" />).
              </p>
              <p>
                In <strong>Step 2</strong>, notice the exact Maratos threshold: the trial point drops{' '}
                <MathFormula tex="f" /> by <MathFormula tex="0.708" /> while raising violation <MathFormula tex="\theta" />{' '}
                by <MathFormula tex="0.304" />. So any exact merit penalty{' '}
                <MathFormula tex="\mu &gt; 0.708 / 0.304 \approx 2.33" /> flags the step as &ldquo;worse&rdquo; and
                forces tiny step sizes! In <strong>Step 3</strong>, SOC reuses the exact same KKT factorization to pull
                violation down <MathFormula tex="13\times" /> to <MathFormula tex="0.023" /> while still keeping{' '}
                <MathFormula tex="f = 1.651 &lt; 2.140" />.
              </p>
              <Callout kind="invariant" title="Why Filters Replaced Rigid Penalty Tuning">
                Choosing penalty weight <MathFormula tex="\mu" /> in <MathFormula tex="\phi_1(x; \mu)" /> is fragile:
                too small and iterates drift infeasible; too large and the <strong>Maratos effect</strong> rejects unit
                steps near curved boundaries. Fletcher &amp; Leyffer&rsquo;s (2002) <strong>Filter SQP</strong> requires
                only that each accepted point is not dominated in both <MathFormula tex="(f(x), \theta(x))" /> by
                previous iterates—eliminating <MathFormula tex="\mu" /> tuning while guaranteeing global + superlinear
                convergence!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Nonlinear programming without a penalty function (Filter SQP)',
              authors: 'Fletcher, R. & Leyffer, S.',
              venue: 'Mathematical Programming, 91(2), pp. 239–269',
              year: 2002,
            },
            {
              label: 'Numerical Optimization (Chapter 18: Sequential Quadratic Programming)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'check-gn-lm-lbfgs-sqp',
          title: 'Diagnostic Check: Nonlinear Least Squares, L-BFGS & SQP',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Levenberg–Marquardt stabilizes rank-deficient Jacobians via (JᵀJ + λI), Powell damping keeps L-BFGS SPD in non-convex SQP, and Filters/SOC prevent Maratos step rejection.',
          visual: (
            <CheckQuestion
              scenario="A nonlinear trajectory optimizer uses Sequential Quadratic Programming (SQP) around a curved obstacle-avoidance constraint c(x) ≤ 0. Near the optimal curved boundary, unit SQP steps (α = 1) repeatedly lower the objective f(x) but slightly bow outside c(x) = 0, causing the ℓ₁ merit function φ₁(x; μ) to reject α = 1 and shrink to tiny steps."
              prompt="Which diagnosis and algorithmic upgrade resolves this bottleneck cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'Increase penalty parameter μ to 10¹² so φ₁ penalizes even tiny curvature violations more harshly',
                  detail: 'Larger μ worsens the Maratos effect by forcing steps to hug the curved boundary at infinitesimal step lengths.',
                },
                {
                  id: 'b',
                  label: 'Drop the Hessian of the Lagrangian H_k and run pure Gauss–Newton without constraints',
                  detail: 'Dropping constraints violates obstacle safety, and pure Gauss–Newton only applies to unconstrained sum-of-squares.',
                },
                {
                  id: 'c',
                  label: 'Switch from L-BFGS to un-damped BFGS so B_k becomes negative definite near the curved boundary',
                  detail: 'Un-damped negative-definite B_k makes the QP subproblem non-convex and unbounded.',
                },
                {
                  id: 'd',
                  label: 'This is the Maratos effect; add a Second-Order Correction (SOC) step or switch to a Fletcher–Leyffer Filter on (f, θ) to accept unit α = 1 steps',
                  detail: 'SOC restores feasibility to O(‖p‖³) using the same Jacobian factorization, and Filters decouple f improvement from θ improvement.',
                },
              ]}
              correctId="d"
              explanation="Linearizing a curved constraint yields O(‖p‖²) constraint violation along the tangent line even when f(x) improves strongly—the classic Maratos effect. Adding a Second-Order Correction (SOC) or accepting non-dominated (f, θ) pairs via a Fletcher–Leyffer Filter preserves full α = 1 superlinear convergence."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Option D is the exact fix:</strong> Just like in the tiny parabola worked example above,
                moving along the straight tangent line to a curved constraint always leaves an{' '}
                <MathFormula tex="O(\|p\|^2)" /> feasibility bow—even when you are literally one step away from the
                exact constrained optimum! A <strong>Second-Order Correction (SOC)</strong> reuses the already-factored
                KKT matrix to knock that bow down to <MathFormula tex="O(\|p\|^3)" />, while a{' '}
                <strong>Fletcher–Leyffer Filter</strong> checks <MathFormula tex="f" /> and <MathFormula tex="\theta" />{' '}
                separately so a massive objective drop is not blocked by a tiny temporary constraint bump.
              </p>
              <p>
                <strong>Why the three distractors fail:</strong> Option <strong>(a)</strong> cranks{' '}
                <MathFormula tex="\mu" /> to <MathFormula tex="10^{12}" />, which makes the merit penalty{' '}
                <em>infinitely</em> more paranoid about tiny tangent curvature—guaranteeing total stalling! Option{' '}
                <strong>(b)</strong> throws away obstacle avoidance entirely (unsafe drone/robot crash) and misuses
                unconstrained Gauss–Newton. Option <strong>(c)</strong> deliberately breaks positive definiteness of{' '}
                <MathFormula tex="B_k" />, turning every local QP subproblem non-convex and potentially unbounded
                (exactly what Powell damping exists to prevent!).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'gpu-robotics-sqp-sota-and-lab',
      number: '7.2.2',
      title: '2024–2026 GPU Nonlinear Least Squares, Real-Time SQP & Interactive Lab',
      depth: 'sota',
      summary:
        'Modern 2024–2026 second-order production stacks: Google Ceres Solver, Meta Theseus batched GPU differentiable nonlinear least squares, acados Real-Time Iteration (RTI) SQP for sub-millisecond robotics MPC, tuning damped LM and L-BFGS memory budgets, and the Step-0 POE TrustRegionSqpLab.',
      prerequisites: ['gauss-newton-lm-lbfgs-and-sqp'],
      terms: [
        'Ceres Solver',
        'Theseus (Differentiable Nonlinear Optimization)',
        'acados (RTI-SQP)',
        'Schur Complement Marginalization',
        'Real-Time Iteration (RTI)',
      ],
      slides: [
        {
          id: 'sota-ceres-theseus-acados',
          title: '2024–2026 SOTA: Ceres, GPU Theseus & Real-Time acados SQP',
          subtitle:
            'How modern robotics, SLAM, and differentiable vision libraries run Levenberg–Marquardt and SQP in sub-millisecond real-time or batched GPU graphs',
          tag: '2024–2026 SOTA · GPU & Robotics Solvers',
          fragments: 2,
          takeaway:
            'Ceres dominates single-scene sparse CPU SLAM via Schur complements; Theseus batches differentiable LM/Dogleg on GPUs inside PyTorch; acados splits prep vs. feedback QP for <0.5 ms robotic RTI-SQP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--border-strong)', minWidth: 0, padding: '0.55rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--text)', textTransform: 'none' }}>
                    Quick Glossary Before Comparing Stacks
                  </div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    <strong>Schur complement:</strong> block-algebra shortcut that eliminates independent 3D landmark
                    variables before solving for cameras (shrinks matrices 10×+). ·{' '}
                    <strong>RTI (Real-Time Iteration):</strong> running <em>1</em> SQP step per control tick, doing slow
                    linearization <em>before</em> the new sensor reading arrives. ·{' '}
                    <strong>Ceres / Theseus / acados:</strong> flagship open-source C++, PyTorch-GPU, and embedded NMPC
                    solvers built on these exact Chapter 7 algorithms.
                  </p>
                </div>
              </Fragment>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Ceres Solver (SLAM / BA)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Industry-standard C++ nonlinear least squares with analytic/auto-diff Jacobians, robust Huber/Cauchy
                    losses, <strong>Schur complement</strong> elimination of 3D landmarks, and LM / Dogleg trust regions.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                    Theseus (GPU Batched PyTorch)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Differentiable nonlinear least-squares layers running batched LM / Gauss–Newton on GPUs via{' '}
                    <code>torch</code> sparse Cholesky or preconditioned CG—backpropagating end-to-end through pose
                    estimation and kinematics!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    acados (Real-Time RTI-SQP)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    C-generated embedded NMPC using <code>BLASFEO</code> + <code>HPIPM</code> structure-exploiting
                    QP solvers and <strong>Real-Time Iteration (RTI)</strong> SQP—achieving 1–2 kHz control on drones and
                    quadrupeds!
                  </p>
                </div>
              </div>
              <Fragment index={2} focusMode="highlight">
                <MetricChart
                  title="Representative Control / Batch Optimization Latency Profile"
                  defaultScale="log"
                  items={[
                    {
                      label: 'acados RTI-SQP (20-step Quadrotor NMPC)',
                      sublabel: '1 SQP step/tick via BLASFEO + HPIPM Riccati QP (C/ARM)',
                      value: 0.42,
                      displayValue: '~0.42 ms / tick',
                      tone: 'ok',
                    },
                    {
                      label: 'Theseus Batched LM (B=256 Pose Graphs on GPU)',
                      sublabel: 'Amortized per-scene latency via batched CUDA Cholesky/CG',
                      value: 0.9,
                      displayValue: '~0.9 ms / scene',
                      tone: 'teal',
                    },
                    {
                      label: 'Ceres Sparse Schur LM (500-cam Bundle Adj.)',
                      sublabel: 'CPU multi-threaded SuiteSparse CHOLMOD Schur solve',
                      value: 38.0,
                      displayValue: '~38 ms / solve',
                      tone: 'accent',
                    },
                    {
                      label: 'Naive Dense SciPy SLSQP (unstructured SQP)',
                      sublabel: 'O(N³) dense QP without sparsity or RTI warm-start',
                      value: 420.0,
                      displayValue: '~420 ms / solve',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Structure exploitation (Schur complement in Ceres/Theseus; Riccati condensing & RTI in acados) delivers 100×–1000× speedups over generic dense solvers."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Everything you derived in Sections 7.1 and 7.2 powers three real-world production libraries that dominate
                modern robotics, 3D mapping, and embodied AI. Notice the <strong>1,000× gap</strong> in the log-scale
                chart above between generic dense SciPy SLSQP (~420 ms) and structure-exploiting <strong>acados</strong>{' '}
                (~0.42 ms): the math is the exact same SQP and LM you just learned, only wired into hardware-friendly
                sparsity patterns!
              </p>
              <p>
                <strong>How to pick between the three:</strong> Reach for <strong>Ceres Solver</strong> when solving a
                single large, sparse CPU problem like visual SLAM, SfM bundle adjustment, or sensor calibration. Reach for{' '}
                <strong>Theseus</strong> (Meta AI, NeurIPS 2022) when you want a neural network to learn cost weights or
                initial guesses end-to-end inside PyTorch—it batches hundreds of independent LM solves simultaneously on
                the GPU and backpropagates through the converged fixed point via the implicit function theorem or
                unrolled CG. Reach for <strong>acados</strong> whenever a physical robot (drone, quadruped, autonomous
                car) must obey hard dynamics and actuator bounds at 1,000–2,000 Hz on an embedded CPU!
              </p>
            </>
          ),
          references: [
            {
              label: 'Theseus: A Library for Differentiable Nonlinear Optimization',
              authors: 'Pineda, L., Fan, T., Monge, M., Venkataraman, S., Pal, P., et al.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 35)',
              year: 2022,
            },
            {
              label: 'acados — a modular open-source framework for fast embedded optimal control',
              authors: 'Verschueren, R., Frison, G., Kouzoupis, D., Frey, J., van Duijkeren, N., et al.',
              venue: 'Mathematical Programming Computation, 14(1), pp. 147–183',
              year: 2022,
            },
            {
              label: 'Ceres Solver: A Large Scale Non-linear Optimization Library',
              authors: 'Agarwal, S., Mierle, K., & The Ceres Solver Team',
              venue: 'Google Open Source (ceres-solver.org)',
              year: 2023,
            },
          ],
        },
        {
          id: 'staff-production-tuning-lm-lbfgs-rti',
          title: 'Staff Playbook: Tuning LM Damping, Schur Sparsity & RTI-SQP Budgets',
          subtitle:
            'Concrete production recipes for bundle adjustment, robotics NMPC, and memory-constrained scientific inverse solvers',
          tag: 'Staff App · Production Tuning',
          fragments: 2,
          takeaway:
            'Eliminate block-diagonal landmark variables via Schur complements before LM, bound λ ∈ [10⁻⁸, 10⁸] with ρ_k feedback, size L-BFGS ring buffers to m ∈ [7, 15], and split RTI-SQP into prep + feedback phases.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. SLAM / Bundle Adjustment LM Checklist
                    </div>
                    <MathFormula
                      tex="\big(H_{cc} - H_{cp} H_{pp}^{-1} H_{cp}^T\big) \Delta c = g_c - H_{cp} H_{pp}^{-1} g_p"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because 3D points <MathFormula tex="p" /> only interact with cameras <MathFormula tex="c" />,{' '}
                      <MathFormula tex="H_{pp}" /> is <MathFormula tex="3 \times 3" /> block-diagonal! Inverting{' '}
                      <MathFormula tex="H_{pp}" /> in <MathFormula tex="O(N_{\text{pts}})" /> shrinks a{' '}
                      <MathFormula tex="100{,}000" />-var system to a tiny camera Schur matrix—plus diagonal damping{' '}
                      <MathFormula tex="J^T J + \lambda\,\mathrm{diag}(J^T J)" /> prevents mixed translation/rotation
                      unit stiffness!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Real-Time Iteration (RTI) SQP &amp; L-BFGS Budgeting
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <strong>acados RTI-SQP</strong>, run 1 SQP iteration per control tick split into:{' '}
                      <strong>(a) Preparation Phase</strong> (linearize ODEs &amp; constraints around shifted prior
                      trajectory <em>before</em> sensor measurement arrives) and <strong>(b) Feedback Phase</strong>{' '}
                      (plug in measured <MathFormula tex="x_0" /> and solve the single Riccati QP in{' '}
                      <MathFormula tex="&lt; 0.15\text{ ms}" />!). For high-<MathFormula tex="d" /> deterministic physics,
                      cap L-BFGS at <MathFormula tex="m = 10" /> with Powell damping.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Telemetry Alarms for Second-Order Pipelines">
                Log three invariants in production: (1) <strong>Gain ratio</strong> <MathFormula tex="\rho_k" />{' '}
                (persistent <MathFormula tex="\rho_k &lt; 0.1" /> signals analytic-vs-autodiff Jacobian bugs!); (2){' '}
                <strong>Damping ceiling</strong> (<MathFormula tex="\lambda_k &gt; 10^6" /> indicates missing gauge
                constraints or stale warm-starts); (3) <strong>L-BFGS reset count</strong> (frequent Powell damping means
                the step size or model smoothness needs attention).
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Card 1 (Why the Schur complement is so fast):</strong> Imagine a 3D map with 100 camera poses
                and 30,000 landmark points (90,600 unknowns total!). No two 3D landmarks directly constrain each other,
                so the lower-right block <MathFormula tex="H_{pp}" /> of the Hessian is just 30,000 tiny independent{' '}
                <MathFormula tex="3 \times 3" /> matrices on the diagonal. Inverting each{' '}
                <MathFormula tex="3 \times 3" /> block takes microseconds in parallel, letting you eliminate all 90,000
                point variables and factor only a tiny <MathFormula tex="600 \times 600" /> camera matrix! Also note
                the trick of using <strong>diagonal damping</strong>{' '}
                <MathFormula tex="\lambda\,\mathrm{diag}(J^T J)" /> (Marquardt&rsquo;s original scaling) instead of{' '}
                <MathFormula tex="\lambda I" />: camera rotations are in radians (~0.01) while translations can be in
                meters (~100), so scaling by the diagonal keeps every parameter equally damped!
              </p>
              <p>
                <strong>Card 2 (Why RTI splits prep from feedback):</strong> On a racing quadrotor, the time that
                actually causes crashes is <em>feedback delay</em>—the microseconds between receiving a fresh IMU/camera
                measurement <MathFormula tex="x_0" /> and outputting the new motor thrusts. Because the robot only moves
                a millimeter in 1 ms, its shifted previous trajectory is already an awesome linearization point. So
                acados does all the heavy ODE integration and Jacobian math <em>ahead of time</em> during the idle
                Preparation Phase; when <MathFormula tex="x_0" /> lands, only a single warm-started Riccati QP runs
                (~0.14 ms)!
              </p>
              <p>
                <strong>Debugging tip from the Callout:</strong> Whenever you hand-derive analytic Jacobians for Ceres
                or acados and <MathFormula tex="\rho_k" /> stays stuck below <MathFormula tex="0.1" /> while{' '}
                <MathFormula tex="\lambda" /> shoots past <MathFormula tex="10^6" />, 95% of the time you dropped a
                minus sign or chain-rule factor in <MathFormula tex="J" />! Always run a finite-difference check{' '}
                <MathFormula tex="(r(x + \epsilon e_j) - r(x - \epsilon e_j)) / (2\epsilon)" /> against your analytic
                Jacobian in CI before deploying.
              </p>
            </>
          ),
        },
        {
          id: 'trust-region-sqp-interactive-lab',
          title: 'Interactive Lab: Trust-Region, Steihaug–CG, LM & SQP Budgets',
          subtitle:
            'Predict–Observe–Explain (POE) across indefinite line-search failure, Dogleg/Steihaug–CG, Levenberg–Marquardt damping, and SQP Filter + L-BFGS sizing',
          tag: 'Interactive Lab · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Trust-Region shifts (H + λI) cure indefinite line-search traps, Steihaug–CG handles matrix-free negative curvature, LM tames singular Jacobians, and Filter + SOC preserves unit SQP steps.',
          visual: <TrustRegionSqpLab />,
          notes: (
            <>
              <p>
                Use the Step-0 <strong>Predict–Observe–Explain (POE)</strong> workflow in all four tabs: lock in your
                prediction <em>before</em> clicking <strong>Next</strong>, then compare your mental model against the
                live numerical solver running inside the lab!
              </p>
              <ol>
                <li>
                  <strong>TR vs. Indefinite LS:</strong> Confirm that naive Newton{' '}
                  <MathFormula tex="-H_0^{-1}g_0" /> points uphill (<MathFormula tex="g_0^T p = +0.092 &gt; 0" />),
                  whereas TRS shifts <MathFormula tex="\lambda_0 = 1.230" /> to descend cleanly with{' '}
                  <MathFormula tex="\rho_0 = 0.74" /> and reach <MathFormula tex="(0, 1.414)" /> in 5 steps.
                </li>
                <li>
                  <strong>Dogleg &amp; Steihaug–CG:</strong> See Powell Dogleg capture <strong>99.4%</strong> of the
                  exact TRS drop inside <MathFormula tex="\Delta = 0.60" /> on a PD valley, and watch Steihaug–CG catch{' '}
                  <MathFormula tex="d_1^T B d_1 = -0.190 &lt; 0" /> to ride straight to the boundary.
                </li>
                <li>
                  <strong>Gauss–Newton vs. LM:</strong> Watch pure GN overshoot to{' '}
                  <MathFormula tex="\theta_2 = -63.3" /> (cost <MathFormula tex="&gt; 10^{100}" />) from ill-conditioned{' '}
                  <MathFormula tex="J^T J" />, while LM shrinks <MathFormula tex="\lambda" /> from{' '}
                  <MathFormula tex="0.50 \to 10^{-4}" /> and hits <MathFormula tex="(2.000, 0.997)" /> in 6 steps!
                </li>
                <li>
                  <strong>SQP Filter &amp; L-BFGS:</strong> Trace the Maratos tangent bow on the unit circle vs. SOC +
                  Filter recovery, and drag the <MathFormula tex="m" /> slider to watch FP64 ring-buffer RAM scale
                  linearly for <MathFormula tex="d = 5\text{M}" /> variables.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Trust-Region Subproblem (TRS)',
            'Levenberg–Marquardt (LM)',
            'Sequential Quadratic Programming (SQP)',
          ],
        },
        {
          id: 'check-sota-robotics-sqp',
          title: 'Diagnostic Check: GPU Nonlinear Least Squares & Real-Time SQP',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Use batched GPU LM (Theseus) inside differentiable learning loops, Schur-complement Ceres for sparse CPU SLAM, and split-phase acados RTI-SQP for sub-millisecond robotics NMPC.',
          visual: (
            <CheckQuestion
              scenario="A Staff robotics & perception team must deploy two pipelines: (1) an onboard 1 kHz quadrotor nonlinear MPC controller (20-step horizon, 12 states, 4 thrust inputs, nonlinear aerodynamics & thrust bounds) with strict < 0.5 ms feedback latency after IMU arrival; (2) an end-to-end differentiable pose-graph optimization layer batched over 256 scenes inside a PyTorch training loop."
              prompt="Which solver pairing and architectural trick fits each workload?"
              options={[
                {
                  id: 'a',
                  label: 'Use unpreconditioned CPU SciPy SLSQP for the 1 kHz quadrotor, and run single-threaded Ceres per item in a Python loop for PyTorch training',
                  detail: 'Dense SLSQP takes ~420 ms (840× too slow for 1 kHz), and sequential Python Ceres calls break batched GPU autograd.',
                },
                {
                  id: 'b',
                  label: 'Use acados RTI-SQP (pre-linearize during preparation phase, solve 1 HPIPM/BLASFEO Riccati QP in < 0.15 ms feedback) for the quadrotor, and Meta Theseus batched GPU LM for PyTorch',
                  detail: 'acados RTI splits prep/feedback for deterministic sub-ms control; Theseus runs batched GPU LM/CG natively in PyTorch.',
                },
                {
                  id: 'c',
                  label: 'Use full-batch AdamW for 5,000 steps per 1 kHz drone tick, and Nelder–Mead simplex search for the 256 pose graphs',
                  detail: 'AdamW cannot enforce hard nonlinear dynamics/thrust bounds in <0.5 ms, and Nelder–Mead is non-differentiable.',
                },
                {
                  id: 'd',
                  label: 'Store dense 10⁷ × 10⁷ BFGS matrices on GPU for both tasks without Schur complements or structure exploitation',
                  detail: 'Dense BFGS wastes O(N²) memory and misses Riccati horizon and batched GPU structure.',
                },
              ]}
              correctId="b"
              explanation="acados exploits optimal-control block-banded structure (BLASFEO + HPIPM) and Real-Time Iteration (RTI) SQP to run constraint linearization before sensor arrival, leaving only a < 0.15 ms feedback QP solve. Meanwhile, Theseus executes batched GPU Levenberg–Marquardt inside PyTorch so gradients flow end-to-end."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Option B matches both constraints exactly:</strong> For the 1 kHz quadrotor,{' '}
                <strong>acados RTI-SQP</strong> exploits the time-stage Markov structure of the 20-step horizon via{' '}
                <code>BLASFEO + HPIPM</code> Riccati recursion—and pushes ODE linearization into the Preparation Phase
                so post-IMU feedback finishes in <MathFormula tex="&lt; 0.15\text{ ms}" />. For the 256-scene PyTorch
                layer, <strong>Meta Theseus</strong> keeps all 256 pose graphs batched in GPU VRAM and exposes a
                differentiable backward pass through the LM fixed point.
              </p>
              <p>
                <strong>Why the three distractors fail:</strong> Option <strong>(a)</strong> misses the drone deadline
                by <MathFormula tex="840\times" /> (~420 ms vs. 0.5 ms) and stalls GPU training with a serial CPU
                Python loop that cannot backpropagate. Option <strong>(c)</strong> tries to replace hard actuator/dynamics
                constraints with unconstrained AdamW and uses derivative-free Nelder–Mead (which scales horribly above
                ~10 variables and has no autograd). Option <strong>(d)</strong> asks for a dense{' '}
                <MathFormula tex="10^7 \times 10^7" /> FP64 matrix (~400 TB symmetric, 800 TB full)—thousands of times
                larger than any GPU&rsquo;s memory!
              </p>
              <p>
                With Trust-Region Newton, Self-Concordance, Steihaug–CG, Levenberg–Marquardt, L-BFGS budgets, and
                real-time SQP now under your belt, <strong>Chapter 8</strong> shifts to large-scale{' '}
                <strong>stochastic variance reduction, mirror descent, and non-convex LLM optimizers</strong>, before{' '}
                <strong>Chapter 9</strong> wraps up the book with gradient-free black-box optimization!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
