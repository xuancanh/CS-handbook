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

function GaussNewtonVsLmSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of undamped Gauss-Newton failing on singular J^T J versus Levenberg-Marquardt (J^T J + lambda I) interpolating smoothly toward damped trust-region steps"
    >
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11" fontWeight="700" fill="var(--warn)">
        A. Gauss–Newton: Drops ∑ rᵢ∇²rᵢ → H ≈ JᵀJ
      </text>
      <text x="30" y="48" fontSize="9.1" fill="var(--text-muted)">
        Always PSD (JᵀJ ≽ 0), zero 2nd derivatives — but fails if JᵀJ is singular!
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
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Levenberg–Marquardt: (JᵀJ + λI)p = −Jᵀr
      </text>
      <text x="436" y="48" fontSize="9.1" fill="var(--text-muted)">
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

      <text x="613" y="168" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Always SPD (λ &gt; 0)! Diagonal scaling JᵀJ + λ diag(JᵀJ) adds scale invariance!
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
                Notice why robust Huber/Cauchy loss kernels are mandatory in real-world SLAM and Ceres pipelines: one
                bad outlier correspondence creates a huge residual <MathFormula tex="r_i" />, corrupting{' '}
                <MathFormula tex="J^T r" /> and inflating <MathFormula tex="\sum r_i \nabla^2 r_i" />!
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
                  Building directly on Chapter 4’s two-loop recursion: for a <MathFormula tex="d = 10^7" /> PDE inverse
                  problem in 64-bit Double Precision (FP64, <MathFormula tex="b = 8" /> bytes), dense BFGS needs{' '}
                  <strong>400 TB</strong> (impossible!), while L-BFGS with history <MathFormula tex="m = 10" /> needs
                  just <MathFormula tex="2 \cdot 10 \cdot 10^7 \cdot 8 = 1.6\text{ GB}" /> and{' '}
                  <MathFormula tex="4md" /> FLOPs/step!
                </p>
              </div>
              <div className="lab-grid-2">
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
                      <MathFormula tex="s_k^T y_k &gt; 0" />. Powell’s convex blend enforces{' '}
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
                Notice the subtle danger when mixing L-BFGS with trust regions or constrained SQP: unconstrained line
                search guarantees <MathFormula tex="s_k^T y_k &gt; 0" /> via the Wolfe curvature condition, whereas a
                trust-region or SQP step can produce <MathFormula tex="s_k^T y_k \le 0" />. You must either skip the
                secant update or apply Powell damping!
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
                  title="SQP Step Trace on Circle Constraint c(x) = x₁² + x₂² − 1 = 0 (Maratos vs. SOC + Filter)"
                  columns={['Metric / State', 'Value', 'Transition']}
                  steps={[
                    {
                      label: 'Feasible Start x₀',
                      status: 'normal',
                      summary: 'Start on unit circle x₀ = (0.980, 0.200) heading toward x* = (0.707, 0.707).',
                      state: {
                        'Iterate x_k': '(0.980, 0.200)',
                        'Objective f(x)': '2.140',
                        'Violation θ(x)': '0.000',
                        'Merit / Filter Action': 'Initialize Filter F = {(∞, θ_max)}',
                      },
                    },
                    {
                      label: 'SQP Tangent Step (Maratos Trap)',
                      status: 'fault',
                      summary:
                        'Linearized tangent p_QP reduces f(x) dramatically (2.14 → 1.36) yet bows off the curved circle, raising θ(x) from 0 to 0.72! Exact ℓ₁ merit rejects α = 1 if μ is large.',
                      state: {
                        'Iterate x_k': '(0.810, 1.030) [trial]',
                        'Objective f(x)': '1.360 (dropped!)',
                        'Violation θ(x)': '0.721 (rose!)',
                        'Merit / Filter Action': 'Maratos trap! φ₁ rejects α=1 unless SOC/Filter used',
                      },
                    },
                    {
                      label: 'SOC + Filter Acceptance',
                      status: 'ok',
                      summary:
                        'Second-Order Correction (SOC) solves one extra QP with the same Jacobian factorization to pull x back onto the circle; Filter checks Pareto non-dominance in (f, θ) and accepts α = 1!',
                      state: {
                        'Iterate x_k': '(0.731, 0.684)',
                        'Objective f(x)': '1.668 (< 2.140)',
                        'Violation θ(x)': '0.002 (clean!)',
                        'Merit / Filter Action': 'Accepted by Filter & SOC; superlinear rate preserved!',
                      },
                    },
                    {
                      label: 'Superlinear Convergence x₃',
                      status: 'ok',
                      summary: 'Two more SQP steps hit exact constrained KKT solution x* = (0.707, 0.707).',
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
              <Callout kind="invariant" title="Why Filters Replaced Rigid Penalty Tuning">
                Choosing penalty weight <MathFormula tex="\mu" /> in <MathFormula tex="\phi_1(x; \mu)" /> is fragile:
                too small and iterates drift infeasible; too large and the <strong>Maratos effect</strong> rejects unit
                steps near curved boundaries. Fletcher &amp; Leyffer’s (2002) <strong>Filter SQP</strong> requires only
                that each accepted point is not dominated in both <MathFormula tex="(f(x), \theta(x))" /> by previous
                iterates—eliminating <MathFormula tex="\mu" /> tuning while guaranteeing global + superlinear convergence!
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
                Notice how cleanly the pieces connect: <strong>Gauss–Newton / LM</strong> exploits sum-of-squares
                structure, <strong>Powell-damped L-BFGS</strong> provides scalable <MathFormula tex="O(md)" /> positive
                curvature, and <strong>SQP + Filter / SOC</strong> handles nonlinear constraints at superlinear speed.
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
          fragments: 1,
          takeaway:
            'Ceres dominates single-scene sparse CPU SLAM via Schur complements; Theseus batches differentiable LM/Dogleg on GPUs inside PyTorch; acados splits prep vs. feedback QP for <0.5 ms robotic RTI-SQP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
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
              <Fragment index={1} focusMode="highlight">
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
                Notice why <strong>Theseus</strong> (Meta AI, NeurIPS 2022) reshaped embodied AI and differentiable
                planning: instead of treating PyTorch neural networks and Ceres SLAM graphs as separate silos, you embed
                a batched GPU Levenberg–Marquardt solver <em>as a differentiable neural layer</em> and differentiate
                through the fixed point via the implicit function theorem or unrolled CG!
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
              <div className="lab-grid-2">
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
                Notice that first telemetry rule: if you ever write hand-derived Jacobians for Ceres or acados and{' '}
                <MathFormula tex="\rho_k" /> collapses below <MathFormula tex="0.1" /> while <MathFormula tex="\lambda" />{' '}
                skyrockets, 95% of the time there is a sign or chain-rule bug in the analytic Jacobian! Always verify
                against finite differences during CI.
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
                Explore all four Step-0 <strong>Predict–Observe–Explain (POE)</strong> scenarios in the lab:
              </p>
              <ol>
                <li>
                  <strong>TR vs. Indefinite LS:</strong> See <MathFormula tex="-H_0^{-1}g_0" /> climb uphill (
                  <MathFormula tex="g_0^T p &gt; 0" />) while TRS shifts <MathFormula tex="\lambda_0 = 1.242" /> to descend
                  cleanly.
                </li>
                <li>
                  <strong>Dogleg &amp; Steihaug–CG:</strong> Watch Powell Dogleg bend to <MathFormula tex="\Delta = 0.60" />{' '}
                  and Steihaug–CG ride <MathFormula tex="d_1^T B d_1 &lt; 0" /> to the boundary.
                </li>
                <li>
                  <strong>Gauss–Newton vs. LM:</strong> Observe pure GN blow up on near-singular{' '}
                  <MathFormula tex="J^T J" /> while LM adapts <MathFormula tex="\lambda" /> from{' '}
                  <MathFormula tex="0.50 \to 10^{-4}" />.
                </li>
                <li>
                  <strong>SQP Filter &amp; L-BFGS:</strong> Trace Maratos bowing vs. SOC + Filter acceptance and tune{' '}
                  <MathFormula tex="m" /> to size L-BFGS RAM.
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
                  detail: 'Dense SLSQP takes ~400 ms (800× too slow for 1 kHz), and sequential Python Ceres calls break batched GPU autograd.',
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
                With Trust-Region Newton, Steihaug–CG, Levenberg–Marquardt, L-BFGS budgets, and SQP now in place,{' '}
                <strong>Chapter 8</strong> shifts to large-scale <strong>stochastic variance reduction, mirror descent, and non-convex LLM optimizers</strong>, before <strong>Chapter 9</strong> closes the course with gradient-free black-box optimization!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
