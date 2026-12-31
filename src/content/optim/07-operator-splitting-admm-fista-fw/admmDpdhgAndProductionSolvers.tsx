import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { AdmmFistaFrankWolfeLab } from './labs/AdmmFistaFrankWolfeLab';

const PDLP_VS_OSQP_CODE = `def pdlp_gpu_pdhg_step(x, y, K, KT, c, b, tau, sigma):
    # Chambolle-Pock PDHG (factorization-free: pure GPU SpMV via K and KT)
    # Precondition K_hat = D1 @ K @ D2 via Ruiz equilibration before loop!
    x_next = box_project(x - tau * (c + KT @ y))
    x_bar = 2.0 * x_next - x          # Over-relaxation extrapolation (theta = 1)
    y_next = y + sigma * (K @ x_bar - b)
    return x_next, y_next             # Restart & balance primal weight every ~40 iters

def osqp_1khz_mpc_tick(qdldl_factors, q_new, l_new, u_new, x_warm, z_warm, y_warm, rho):
    # OSQP: KKT matrix [P + sigma*I, A^T; A, -1/rho*I] factored ONCE offline via QDLDL!
    for _ in range(25):               # Warm-started shifted trajectory -> ~0.35 ms total
        rhs = build_rhs(q_new, z_warm, y_warm, rho)
        x_tilde, nu = qdldl_solve(qdldl_factors, rhs)  # Pure O(nnz(L)) triangular solve
        z_next = clamp(alpha * x_tilde + (1 - alpha) * z_warm + y_warm / rho, l_new, u_new)
        y_warm = y_warm + rho * (alpha * x_tilde + (1 - alpha) * z_warm - z_next)
        x_warm, z_warm = x_tilde, z_next
    return x_warm`;

function AdmmSplittingSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Alternating Direction Method of Multipliers ADMM decomposition splitting f(x) and g(z) coupled by Ax + Bz = c through dual price variable u"
    >
      <defs>
        <marker id="admm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        ADMM Decomposition: min f(x) + g(z)  s.t.  Ax + Bz = c  (Dual Price u)
      </text>

      <rect x="34" y="56" width="224" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="146" y="78" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">1. x-Update (f-block)</text>
      <text x="146" y="98" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">argmin f(x) + (ρ/2)‖Ax+Bz−c+u‖²</text>
      <text x="146" y="122" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Uses cached KKT or CG solve</text>

      <line x1="258" y1="98" x2="294" y2="98" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#admm-arr)" />

      <rect x="298" y="56" width="224" height="84" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="410" y="78" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">2. z-Update (g-block)</text>
      <text x="410" y="98" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">argmin g(z) + (ρ/2)‖Ax+Bz−c+u‖²</text>
      <text x="410" y="122" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Closed-form prox (box, ℓ₁, PSD)</text>

      <line x1="522" y1="98" x2="558" y2="98" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#admm-arr)" />

      <rect x="562" y="56" width="224" height="84" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="674" y="78" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">3. Dual Price u-Update</text>
      <text x="674" y="98" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">u ← u + (Ax + Bz − c)</text>
      <text x="674" y="122" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Tracks primal residual r_k → 0</text>

      <text x="410" y="168" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Dual Residual s_{'{'}k+1{'}'} = ρ Aᵀ B (z_{'{'}k+1{'}'} − z_k) → 0  |  Equivalent to Douglas–Rachford on Dual!
      </text>
    </svg>
  );
}

function PdhgRuizSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Chambolle-Pock PDHG factorization-free loop paired with Ruiz diagonal equilibration scaling rows and columns to unit infinity norm"
    >
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        A. Chambolle–Pock PDHG: Zero Factorizations
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        Alternates primal/dual proximals using extrapolated K x̄ (SpMV!)
      </text>
      <rect x="40" y="64" width="334" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" />
      <text x="207" y="86" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        x_{'{'}k+1{'}'} = prox_{'{'}τf{'}'}(x_k − τ Kᵀ y_k)   [SpMV Kᵀ y]
      </text>
      <rect x="40" y="108" width="334" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--purple)" />
      <text x="207" y="127" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        x̄_{'{'}k+1{'}'} = 2 x_{'{'}k+1{'}'} − x_k   [Over-relaxation θ=1]
      </text>
      <rect x="40" y="146" width="334" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--ok)" />
      <text x="207" y="167" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        y_{'{'}k+1{'}'} = prox_{'{'}σg*{'}'}(y_k + σ K x̄_{'{'}k+1{'}'})   [SpMV K x̄]
      </text>

      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        B. Ruíz Equilibration: D₁ K D₂ Shrinks ‖K‖₂
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        PDHG stability requires τσ ‖K‖₂² &lt; 1 — scaling cures bad rows!
      </text>
      <rect x="446" y="68" width="150" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="521" y="90" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">Before Ruíz</text>
      <text x="521" y="108" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Row 1: 10⁴</text>
      <text x="521" y="124" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Row 2: 10⁻²</text>

      <rect x="630" y="68" width="150" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="705" y="90" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">After Ruíz (10×)</text>
      <text x="705" y="108" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">‖rowᵢ‖_∞ → 1.0</text>
      <text x="705" y="124" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">‖colⱼ‖_∞ → 1.0</text>

      <text x="613" y="168" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cuts κ(K) by 10²–10⁴× in O(nnz) prior to GPU PDHG!
      </text>
    </svg>
  );
}

export const admmDpdhgAndProductionSolversTopic: Topic = {
  id: 'admm-pdhg-and-production-solvers',
  number: '6.2',
  title: 'ADMM, Douglas–Rachford, Chambolle–Pock PDHG & GPU/MPC Solvers',
  summary:
    'From Dual Ascent and Augmented Lagrangian (ALM) to ADMM and Douglas–Rachford splitting; primal/dual residual criteria (r_k, s_k) and adaptive ρ balancing; the 10⁻³ vs. 10⁻⁹ tail-convergence cliff against IPMs; Chambolle–Pock PDHG and Ruíz diagonal preconditioning; 2024–2026 GPU-accelerated LPs (NVIDIA cuOpt / Google PDLP) and OSQP (QDLDL caching); plus distributed consensus, 1 kHz MPC QPs, and AdmmFistaFrankWolfeLab.',
  status: 'ready',
  sections: [
    {
      id: 'alm-admm-douglas-rachford-residuals',
      number: '6.2.1',
      title: 'Dual Ascent, Augmented Lagrangian, ADMM & Residual Scaling',
      depth: 'internals',
      summary:
        'Deriving ADMM from Dual Ascent and Augmented Lagrangian smoothing, connecting ADMM to Douglas–Rachford monotone splitting, diagnosing primal/dual residuals (r_k, s_k) with adaptive ρ scaling, and confronting the 10⁻³ vs. 10⁻⁹ first-order tail cliff.',
      prerequisites: ['proximal-gradient-fista-and-frank-wolfe', 'optim-03-kkt-sgd'],
      terms: [
        'Augmented Lagrangian Method (ALM)',
        'Alternating Direction Method of Multipliers (ADMM)',
        'Douglas–Rachford Splitting',
        'Primal & Dual Residuals',
        'Adaptive Penalty Scaling (ρ)',
      ],
      slides: [
        {
          id: 'dual-ascent-alm-admm-douglas-rachford',
          title: 'From Dual Ascent & ALM to ADMM & Douglas–Rachford Splitting',
          subtitle:
            'Why quadratic augmentation stabilizes dual ascent—and how alternating minimization decouples f(x) and g(z) cleanly',
          tag: 'Basics & Theory · ADMM & DR',
          fragments: 1,
          takeaway:
            'ALM adds (ρ/2)‖Ax − b‖₂² to make dual ascent robust without strict convexity; ADMM splits the joint minimization into separate x and z blocks, equivalent to Douglas–Rachford splitting on the dual.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AdmmSplittingSvg />
              <Derivation
                title="Scaled ADMM Equations & KKT Residual Structure"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Augmented Lagrangian with scaled dual u = (1/ρ)y',
                    tex: '\\mathcal{L}_\\rho(x, z, y) = f(x) + g(z) + y^T(Ax + Bz - c) + \\frac{\\rho}{2}\\|Ax + Bz - c\\|_2^2',
                    note: 'Adding the quadratic penalty (ρ/2)‖r‖² leaves the feasible minimum unchanged while eliminating Dual Ascent oscillations on linear/non-strictly-convex objectives!',
                  },
                  {
                    label: 'Alternating x, z, and dual price u = y/ρ updates',
                    tex: 'x_{k+1} = \\arg\\min_x \\mathcal{L}_\\rho(x, z_k, u_k), \\quad z_{k+1} = \\arg\\min_z \\mathcal{L}_\\rho(x_{k+1}, z, u_k), \\quad u_{k+1} = u_k + (Ax_{k+1} + Bz_{k+1} - c)',
                    note: 'Decoupling x and z lets each subproblem use its own ideal geometry (e.g., sparse KKT for quadratic f vs. elementwise clipping for g)!',
                  },
                  {
                    label: 'Equivalence to Douglas–Rachford Splitting (DRS)',
                    tex: 'w_{k+1} = w_k + \\big(J_{\\rho B^*}(2 J_{\\rho A^*}(w_k) - w_k) - J_{\\rho A^*}(w_k)\\big)',
                    note: 'Applying Douglas–Rachford reflection-averaging to the dual problem 0 ∈ (∂f* + ∂g*)(y) reproduces ADMM identically—proving global convergence for ANY ρ > 0!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Why Alternating Beats Joint ALM Minimization
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Classic Augmented Lagrangian Method (ALM) minimizes <MathFormula tex="x" /> and <MathFormula tex="z" />{' '}
                    <em>jointly</em>—coupling smooth and nonsmooth terms together. <strong>ADMM</strong> minimizes{' '}
                    <MathFormula tex="x" /> with <MathFormula tex="z" /> frozen, then <MathFormula tex="z" /> with{' '}
                    <MathFormula tex="x" /> frozen, keeping each subproblem closed-form or cheap!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Dual Ascent</strong> alone fails on simple LPs: if <MathFormula tex="f(x) = c^T x" />,
                the Lagrangian <MathFormula tex="L(x, y)" /> is affine in <MathFormula tex="x" />, so{' '}
                <MathFormula tex="\inf_x L(x, y) = -\infty" /> unless <MathFormula tex="y" /> hits the exact dual
                hyperplane! Adding <MathFormula tex="\frac{\rho}{2}\|Ax - b\|_2^2" /> (ALM / ADMM) guarantees the
                subproblem is always well-posed and differentiable in the dual!
              </p>
            </>
          ),
          references: [
            {
              label: 'Distributed Optimization and Statistical Learning via the Alternating Direction Method of Multipliers',
              authors: 'Boyd, S., Parikh, N., Chu, E., Peleato, B., & Eckstein, J.',
              venue: 'Foundations and Trends in Machine Learning, 3(1)',
              year: 2011,
            },
          ],
        },
        {
          id: 'admm-residuals-and-adaptive-rho',
          title: 'Primal/Dual Residuals (r_k, s_k) & Adaptive ρ Penalty Scaling',
          subtitle:
            'Measuring KKT satisfaction after every ADMM sweep and balancing penalty ρ dynamically so neither residual stalls',
          tag: 'Internals · Convergence Diagnostics',
          fragments: 2,
          takeaway:
            'ADMM terminates when primal residual r_k = Ax_k + Bz_k − c and dual residual s_k = ρ AᵀB(z_k − z_{k−1}) fall below tolerances; adaptive ρ balances ‖r_k‖ and ‖s_k‖ within 10×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Exact Primal &amp; Dual KKT Residuals
                    </div>
                    <MathFormula
                      tex="r_{k+1} = A x_{k+1} + B z_{k+1} - c, \qquad s_{k+1} = \rho \, A^T B (z_{k+1} - z_k)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Notice why <MathFormula tex="s_{k+1}" /> has that exact formula: since{' '}
                      <MathFormula tex="z_{k+1}" /> minimizes <MathFormula tex="\mathcal{L}_\rho" />,{' '}
                      <MathFormula tex="0 \in \partial g(z_{k+1}) + B^T y_{k+1}" /> holds automatically! Only the{' '}
                      <MathFormula tex="x" />-stationarity error remains nonzero—equal to{' '}
                      <MathFormula tex="\rho A^T B (z_{k+1} - z_k)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. He–Yang–Wang Residual Balancing (Adaptive ρ)
                    </div>
                    <MathFormula
                      tex="\rho_{k+1} = \begin{cases} 2 \rho_k & \text{if } \|r_k\|_2 > 10 \|s_k\|_2 \\ \rho_k / 2 & \text{if } \|s_k\|_2 > 10 \|r_k\|_2 \\ \rho_k & \text{otherwise} \end{cases}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Remember to rescale the scaled dual variable <MathFormula tex="u_{k+1} \leftarrow u_k / 2" /> (or{' '}
                      <MathFormula tex="2 u_k" />) when <MathFormula tex="\rho" /> changes so the true dual price{' '}
                      <MathFormula tex="y = \rho u" /> stays continuous!
                    </p>
                  </div>
                </Fragment>
              </div>
              <StateTrace
                title="Effect of Penalty ρ on ADMM Convergence (Target: ‖r‖ ≤ 10⁻³, ‖s‖ ≤ 10⁻³)"
                columns={['Penalty Regime', 'Residual Dynamics', 'Outcome']}
                steps={[
                  {
                    label: 'Tiny ρ = 0.05 (Under-penalized)',
                    summary: 'Dual steps shrink while primal equality violation Ax + Bz = c drifts slowly.',
                    status: 'fault',
                    state: {
                      'Primal ‖r‖': 'Huge (stalls > 1.0)',
                      'Dual ‖s‖': 'Tiny (< 0.02)',
                    },
                  },
                  {
                    label: 'Huge ρ = 25.0 (Over-penalized)',
                    summary: 'Forces Ax ≈ −Bz immediately, freezing z and exploding dual discrepancy s_k.',
                    status: 'fault',
                    state: {
                      'Primal ‖r‖': 'Tiny (< 0.01)',
                      'Dual ‖s‖': 'Huge (stalls > 2.0)',
                    },
                  },
                  {
                    label: 'Adaptive ρ (OSQP / COSMO)',
                    summary: 'Adjusts ρ whenever ‖r‖ and ‖s‖ diverge by > 10× (plus Ruíz equilibration).',
                    status: 'ok',
                    state: {
                      'Primal & Dual': 'Balanced decay ‖r_k‖ ≈ ‖s_k‖ → 0',
                      'Iteration Count': '10×–50× fewer sweeps than badly tuned ρ',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle engineering cost when changing <MathFormula tex="\rho" /> in solvers like{' '}
                <code>OSQP</code> that cache a sparse <MathFormula tex="LDL^T" /> KKT factorization: updating{' '}
                <MathFormula tex="\rho" /> changes the diagonal <MathFormula tex="-\rho^{-1} I" /> in the KKT matrix,
                requiring a re-factorization! That is why <code>OSQP</code> only triggers adaptive <MathFormula tex="\rho" />{' '}
                updates infrequently (e.g., every 100–200 steps or when imbalance exceeds <MathFormula tex="5\times" />–
                <MathFormula tex="10\times" />).
              </p>
            </>
          ),
        },
        {
          id: 'tail-convergence-cliff-splitting-vs-ipm',
          title: 'The Slow Tail Convergence Cliff: 10⁻³ Splitting vs. 10⁻⁹ IPM',
          subtitle:
            'Understanding the fundamental trade-off between cheap O(1/ε) first-order operator splitting and O(√n log(1/ε)) interior-point methods',
          tag: 'Deep Trade-Off · Tail Convergence',
          fragments: 1,
          takeaway:
            'Operator splitting (ADMM, FISTA, PDHG) reaches 10⁻³–10⁻⁴ accuracy in milliseconds at massive scale, but its sublinear/slow-linear tail struggles to hit 10⁻⁹ where IPMs excel.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Target Precision vs. Wall-Clock Cost Regime (Large Sparse QP / Conic Problem)"
                defaultScale="log"
                items={[
                  {
                    label: 'ADMM / PDHG to 10⁻³ (Fast Coarse)',
                    sublabel: 'Pure SpMV / cached triangular solves: hits 0.1% accuracy rapidly',
                    value: 1,
                    displayValue: '1× (milliseconds)',
                    tone: 'ok',
                  },
                  {
                    label: 'ADMM / PDHG to 10⁻⁹ (Slow Tail!)',
                    sublabel: 'O(1/ε) or slow linear rate requires 10⁵–10⁶ sweeps on ill-conditioned tails',
                    value: 1000,
                    displayValue: '~1,000× slower tail!',
                    tone: 'danger',
                  },
                  {
                    label: 'Conic IPM (Clarabel) to 10⁻⁹',
                    sublabel: 'Quadratically centered Newton steps: ~25 iterations independent of ε!',
                    value: 15,
                    displayValue: '~15× (if KKT fits RAM)',
                    tone: 'accent',
                  },
                ]}
                footnote="Rule of thumb: use splitting when 10⁻³–10⁻⁴ suffices or d ≥ 10⁶ overflows IPM memory; use IPM (or LP crossover) when 10⁻⁸–10⁻⁹ precision is mandatory."
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Why Most ML, Control &amp; Signal Tasks Don’t Need 10⁻⁹
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In machine learning (statistical noise floor <MathFormula tex="\sim 10^{-2}" />), real-time robotics
                    MPC (sensor noise <MathFormula tex="\sim 10^{-3}" />), and image denoising, solving past{' '}
                    <MathFormula tex="10^{-4}" /> brings zero real-world improvement—making splitting unbeatable!
                    Conversely, financial clearing, orbital trajectories, and formal LMI verification demand{' '}
                    <MathFormula tex="10^{-8}" /> precision (Clarabel IPM or Simplex crossover).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how modern 2024–2026 LP/QP pipelines combine <em>both</em> worlds: run GPU <code>PDLP</code> or{' '}
                <code>cuOpt</code> to reach <MathFormula tex="10^{-4}" /> in seconds on a 100M-nonzero LP, then optionally
                run a fast <strong>crossover</strong> to a basic Simplex solution if an exact <MathFormula tex="10^{-9}" />{' '}
                vertex is required!
              </p>
            </>
          ),
        },
        {
          id: 'check-admm-residuals-tail',
          title: 'Diagnostic Check: ADMM Residuals, Adaptive ρ & Tail Trade-Offs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'ADMM balances primal residual r_k and dual residual s_k via adaptive ρ scaling, achieving blazing speed to 10⁻³–10⁻⁴ while conceding 10⁻⁹ high-precision tails to IPMs.',
          visual: (
            <CheckQuestion
              scenario="An engineer is running ADMM with fixed penalty ρ = 1000 on a large constrained QP. After 500 iterations, the primal residual ‖r_k‖₂ = 10⁻⁸ is tiny, yet the dual residual ‖s_k‖₂ = 4.2 remains huge and the objective has stalled far from optimal."
              prompt="What is happening geometrically, and how does an adaptive solver like OSQP fix it?"
              options={[
                {
                  id: 'a',
                  label: 'ρ is too small; multiplying ρ by 100× will shrink the dual residual s_k = ρ AᵀB(z_k − z_{k−1})',
                  detail: 'Increasing ρ further worsens dual stiffness and forces z to freeze even harder.',
                },
                {
                  id: 'b',
                  label: 'ADMM cannot solve QPs without computing a full 2nd-order interior-point log-barrier Hessian',
                  detail: 'ADMM solves QPs via augmented Lagrangian splitting without log-barrier Hessians.',
                },
                {
                  id: 'c',
                  label: 'ADMM is diverging because Douglas–Rachford splitting only converges when ρ = 1 exactly',
                  detail: 'Douglas–Rachford / ADMM converges theoretically for every ρ > 0; ρ only governs practical conditioning balance.',
                },
                {
                  id: 'd',
                  label: 'Over-large ρ = 1000 forces Ax ≈ −Bz too aggressively, starving z movement and inflating s_k; halving ρ when ‖s_k‖ > 10‖r_k‖ (and rescaling u) restores balanced convergence',
                  detail: 'Residual balancing lowers ρ to relax the tight primal penalty so x and z progress together toward ‖r_k‖ ≈ ‖s_k‖ → 0.',
                },
              ]}
              correctId="d"
              explanation="When ρ is orders of magnitude too large, the quadratic penalty (ρ/2)‖Ax + Bz − c‖² pins iterates onto the equality manifold prematurely, making primal residual r_k tiny while starving dual progress (huge s_k). Adaptive ρ balancing halves ρ (and doubles u) whenever ‖s_k‖ > 10‖r_k‖."
            />
          ),
          notes: (
            <>
              <p>
                Always inspect <em>both</em> <MathFormula tex="\|r_k\|" /> and <MathFormula tex="\|s_k\|" /> in ADMM
                convergence logs—watching only constraint violation <MathFormula tex="\|r_k\|" /> gives the illusion of
                convergence while <MathFormula tex="\|s_k\|" /> signals an un-converged dual!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'pdhg-pdlp-osqp-consensus-mpc',
      number: '6.2.2',
      title: 'Chambolle–Pock PDHG, Ruíz Preconditioning, GPU LPs (PDLP/cuOpt), OSQP & Lab',
      depth: 'sota',
      summary:
        'Factorization-free Chambolle–Pock Primal-Dual Hybrid Gradient (PDHG), Ruíz diagonal equilibration, 2024–2026 GPU-accelerated LP engines (NVIDIA cuOpt & Google PDLP) vs. OSQP (QDLDL KKT caching), Staff production applications to Distributed Consensus (xᵢ = z) and 1 kHz real-time MPC QPs, plus AdmmFistaFrankWolfeLab.',
      prerequisites: ['alm-admm-douglas-rachford-residuals'],
      terms: [
        'Primal-Dual Hybrid Gradient (PDHG)',
        'Ruíz Equilibration',
        'PDLP',
        'NVIDIA cuOpt',
        'OSQP (QDLDL)',
        'Model Predictive Control (MPC)',
      ],
      slides: [
        {
          id: 'chambolle-pock-pdhg-and-ruiz',
          title: 'Chambolle–Pock PDHG & Ruíz Diagonal Preconditioning',
          subtitle:
            'Solving saddle-point problems min_x max_y f(x) + ⟨Kx, y⟩ − g*(y) with zero matrix factorizations—and curing ill-conditioning via O(nnz) Ruíz scaling',
          tag: 'Mechanism · PDHG & Preconditioning',
          fragments: 2,
          takeaway:
            'PDHG replaces KKT matrix inversions with pure SpMV (Kx, Kᵀy) plus over-relaxation x̄ = 2x_{k+1} − x_k; Ruíz equilibration scales rows/cols of K to ℓ_∞ norm 1 so step sizes τσ < 1/‖K‖₂² stay large.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PdhgRuizSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Why Over-Relaxation x̄ = 2x_{'{k+1}'} − x_k Is Essential
                    </div>
                    <MathFormula
                      tex="\min_x \max_y \; f(x) + \langle Kx, y \rangle - g^*(y), \qquad \tau \sigma \|K\|_2^2 < 1"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Without extrapolation (<MathFormula tex="\theta = 0" />), simultaneous primal-dual gradient steps
                      spiral outward on bilinear skew terms <MathFormula tex="\langle Kx, y \rangle" />! Adding the
                      inertial reflection <MathFormula tex="\bar{x}_{k+1} = 2x_{k+1} - x_k" /> (<MathFormula tex="\theta = 1" />)
                      turns the update into a preconditioned proximal-point method with guaranteed{' '}
                      <MathFormula tex="O(1/k)" /> ergodic convergence!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Ruíz Equilibration Loop (D₁ K D₂)
                    </div>
                    <MathFormula
                      tex="D_r^{(t)} = \mathrm{diag}\!\left(\sqrt{\|K^{(t)}_{i,:}\|_\infty}\right), \quad D_c^{(t)} = \mathrm{diag}\!\left(\sqrt{\|K^{(t)}_{:,j}\|_\infty}\right), \quad K^{(t+1)} = (D_r^{(t)})^{-1} K^{(t)} (D_c^{(t)})^{-1}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Running just 10–15 <MathFormula tex="O(\mathrm{nnz})" /> passes drives every row and column{' '}
                      <MathFormula tex="\ell_\infty" />-norm to <MathFormula tex="1.0" />—slashing{' '}
                      <MathFormula tex="\|K\|_2" /> by <MathFormula tex="10^2\text{–}10^4\times" /> when constraints mix
                      kilowatts with milliwatts!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Chambolle–Pock PDHG</strong> conquered imaging (TV denoising, CT reconstruction) and
                now GPU linear programming: ADMM still requires solving <MathFormula tex="(I + \rho K^T K)^{-1}" /> in
                its <MathFormula tex="x" />-update, whereas PDHG linearizes the quadratic term so you <em>never</em>{' '}
                invert <MathFormula tex="K^T K" />—only multiply <MathFormula tex="K" /> and <MathFormula tex="K^T" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'A First-Order Primal-Dual Algorithm for Convex Problems with Applications to Imaging',
              authors: 'Chambolle, A. & Pock, T.',
              venue: 'Journal of Mathematical Imaging and Vision, 40(1)',
              year: 2011,
            },
            {
              label: 'A Scaling Algorithm to Equilibrate Both Rows and Columns Norms in Matrices',
              authors: 'Ruíz, D.',
              venue: 'Rutherford Appleton Laboratory Technical Report RAL-TR-2001-034',
              year: 2001,
            },
          ],
        },
        {
          id: 'sota-2024-2026-pdlp-cuopt-osqp',
          title: '2024–2026 SOTA: GPU LPs (NVIDIA cuOpt / PDLP) & OSQP (QDLDL)',
          subtitle:
            'How GPU-parallel PDHG shatters Simplex/IPM memory walls for 10⁸-nonzero LPs, while OSQP caches QDLDL factorizations for microsecond QPs',
          tag: '2024–2026 SOTA · GPU & Real-Time Solvers',
          fragments: 1,
          takeaway:
            'Google PDLP and NVIDIA cuOpt turn massive LPs into pure GPU SpMVs via restarted, Ruíz-preconditioned PDHG; OSQP caches one sparse QDLDL factorization for microsecond ADMM QP sweeps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Factorization-Free GPU LP (PDLP/cuOpt) vs. Cached-KKT ADMM QP (OSQP)"
                filename="pdlp_and_osqp.py"
                language="python"
                code={PDLP_VS_OSQP_CODE}
                steps={[
                  {
                    title: '1. PDLP / NVIDIA cuOpt: Pure GPU SpMV LP Loop',
                    lines: [1, 2, 3, 4, 5, 6, 7],
                    tag: 'Zero LU / Cholesky',
                    explanation:
                      'Simplex and IPMs rely on sparse LU/Cholesky factorizations whose irregular dependency graphs stall GPU SIMT warps. PDLP (Applegate et al.) & NVIDIA cuOpt run restarted, Ruíz+Pock-Chambolle equilibrated PDHG—mapping 100% of compute to HBM bandwidth-bound GPU SpMV kernels (K @ x, KT @ y)!',
                  },
                  {
                    title: '2. OSQP: Single Offline QDLDL KKT Cache + Warm-Start',
                    lines: [9, 10, 11, 12, 13, 14, 15, 16, 17],
                    tag: 'Cached LDLᵀ',
                    explanation:
                      'For structured QPs where KKT matrix dimensions are moderate (n ~ 10²–10⁵), OSQP factors the quasi-definite KKT matrix ONCE using QDLDL (symbolic + numeric LDLᵀ). Each ADMM step only executes fast O(nnz(L)) forward/back triangular solves!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Why GPUs Prefer PDLP Over Sparse Cholesky IPMs
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A single NVIDIA H100 delivers <strong>3.35 TB/s</strong> HBM3 memory bandwidth—ideal for streaming
                    CSR/COO sparse matrix-vector multiplies (<code>SpMV</code>), yet terrible for sequential sparse pivot
                    chasing in Simplex or Cholesky fill-in. That hardware mismatch drove the 2024–2026 GPU LP revolution
                    (<code>cuOpt</code> / <code>PDLP</code> / <code>cuPDLP</code>)!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <Callout kind="research" title="Adaptive Restarts & Primal Weight in PDLP">
                Vanilla PDHG attains only <MathFormula tex="O(1/k)" /> on LPs. <strong>PDLP</strong> achieves{' '}
                <em>linear convergence</em> on LPs via two innovations: (1) <strong>adaptive restarts</strong> whenever
                normalized KKT residual drops by a fixed factor or worsens, and (2) dynamic{' '}
                <strong>primal weight</strong> <MathFormula tex="\omega = \sqrt{\sigma/\tau}" /> balancing primal vs. dual
                step distances!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Practical Large-Scale Linear Programming using Primal-Dual Hybrid Gradient (PDLP)',
              authors: 'Applegate, D., Díaz, M., Hinder, O., Lu, H., Lubin, M., O’Donoghue, B., & Schudy, W.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 34)',
              year: 2021,
            },
            {
              label: 'OSQP: An Operator Splitting Solver for Quadratic Programs',
              authors: 'Stellato, B., Banjac, G., Goulart, P., Bemporad, A., & Boyd, S.',
              venue: 'Mathematical Programming Computation, 12',
              year: 2020,
            },
          ],
        },
        {
          id: 'staff-app-consensus-and-1khz-mpc',
          title: 'Staff Production Applications: Distributed Consensus & 1 kHz MPC QPs',
          subtitle:
            'Scaling convex optimization across cluster nodes (xᵢ = z) and embedding warm-started OSQP inside 1-millisecond robotic control loops',
          tag: 'Staff App · Distributed & Real-Time Systems',
          fragments: 2,
          takeaway:
            'Consensus ADMM splits global risk across N machines via local variables xᵢ = z without centralizing raw data; warm-started OSQP solves 1 kHz MPC QPs in <0.4 ms via cached QDLDL.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Distributed Consensus ADMM (xᵢ = z)
                    </div>
                    <MathFormula
                      tex="\min_{x_1, \dots, x_N, z} \; \sum_{i=1}^N f_i(x_i) + g(z) \quad \text{s.t.} \quad x_i - z = 0 \;\; \forall i"
                      display
                    />
                    <MathFormula
                      tex="x_i^{k+1} = \arg\min_{x_i}\Big\{f_i(x_i) + \frac{\rho}{2}\|x_i - z^k + u_i^k\|_2^2\Big\}, \quad z^{k+1} = \mathrm{prox}_{g/N\rho}\!\left(\frac{1}{N}\sum_{i=1}^N(x_i^{k+1} + u_i^k)\right)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Each worker node <MathFormula tex="i" /> solves its local subproblem independently in parallel on
                      private data shards; the coordinator only executes an <code>AllReduce</code> mean + proximal step!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Real-Time 1 kHz Model Predictive Control (MPC)
                    </div>
                    <MathFormula
                      tex="\min_{u_{0:H-1}, x_{0:H}} \sum_{t=0}^{H-1} \big(x_t^T Q x_t + u_t^T R u_t\big) \quad \text{s.t.} \quad x_{t+1} = A x_t + B u_t,\; x_0 = x_{\text{sensor}}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Across consecutive <MathFormula tex="1\text{ ms}" /> (<MathFormula tex="1\text{ kHz}" />) control
                      ticks on legged robots or data-center chillers, dynamics <MathFormula tex="(P, A)" /> stay{' '}
                      <strong>constant</strong>—only sensor state <MathFormula tex="x_{\text{sensor}}" /> in{' '}
                      <MathFormula tex="(l, u)" /> shifts! Warm-starting <code>OSQP</code> from the shifted previous
                      horizon converges in ~15–25 cached <code>QDLDL</code> solves (<strong>~0.35 ms</strong>)!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Why IPMs Struggle at 1 kHz Embedded MPC">
                Unlike active-set or ADMM solvers, standard log-barrier Interior-Point Methods cannot trivially warm-start
                right on the boundary without losing centrality—meaning every <MathFormula tex="1\text{ ms}" /> tick
                re-factors the KKT matrix from scratch ~20 times! <code>OSQP</code> factors <code>QDLDL</code>{' '}
                <strong>zero</strong> times online and warm-starts directly on boundary-tight actuator limits!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly these two Staff patterns bookend the spectrum: <strong>Consensus ADMM</strong> scales
                horizontally across distributed clusters when data cannot be centralized, while{' '}
                <strong>Warm-Started OSQP</strong> scales vertically into hard real-time microsecond deadlines!
              </p>
            </>
          ),
        },
        {
          id: 'admm-fista-fw-interactive-lab',
          title: 'Interactive Lab: FISTA Restart, Frank–Wolfe, ADMM & PDLP Ruíz',
          subtitle:
            'Predict–Observe–Explain (POE) across adaptive-restart FISTA, Away-Step Frank–Wolfe, ADMM (r_k, s_k) residual balancing, and Ruíz-scaled GPU PDHG',
          tag: 'Interactive Lab · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Compare ISTA vs. FISTA restarts, Away-Step Frank–Wolfe boundary drops, adaptive ρ residual balancing, and Ruíz preconditioning side by side.',
          visual: <AdmmFistaFrankWolfeLab />,
          notes: (
            <>
              <p>
                Complete all four Step-0 POE scenarios in <code>AdmmFistaFrankWolfeLab</code>:
              </p>
              <ol>
                <li>
                  <strong>FISTA &amp; Restart:</strong> Observe vanilla FISTA oscillate while adaptive restart cuts error
                  below <MathFormula tex="0.004" />.
                </li>
                <li>
                  <strong>Frank–Wolfe vs. AFW:</strong> Watch vanilla FW zig-zag on the{' '}
                  <MathFormula tex="\ell_1" /> diamond edge while AFW drops the bad vertex <MathFormula tex="(0, -1)" />.
                </li>
                <li>
                  <strong>ADMM (r_k, s_k) &amp; ρ:</strong> Verify why too-small or too-large <MathFormula tex="\rho" />{' '}
                  stalls one residual and how adaptive <MathFormula tex="\rho" /> restores balance.
                </li>
                <li>
                  <strong>PDLP + Ruíz &amp; OSQP:</strong> See 3 passes of Ruíz scaling collapse{' '}
                  <MathFormula tex="\kappa = 10{,}000 \to 1.001" /> for pure GPU SpMVs.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-pdhg-pdlp-osqp',
          title: 'Diagnostic Check: PDHG, Ruíz Equilibration, PDLP & 1 kHz OSQP',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'PDLP / cuOpt scale LPs to GPUs via Ruíz-equilibrated factorization-free PDHG SpMVs, whereas OSQP caches one QDLDL factorization for sub-millisecond warm-started MPC QPs.',
          visual: (
            <CheckQuestion
              scenario="A Staff systems team faces two workloads: (1) a 120-million-nonzero LP supply-chain network on 8× H100 GPUs where constraint coefficients span 10⁻³ to 10⁵; (2) an embedded 1 kHz quadruped-robot MPC QP (400 variables, constant Hessian P and constraint matrix A across ticks, varying sensor state x₀)."
              prompt="Which solver architecture and preconditioning strategy fits each workload?"
              options={[
                {
                  id: 'a',
                  label: 'Run unscaled sparse LU Simplex on the H100 GPUs for Workload 1, and cold-started dense SDP IPM on Workload 2',
                  detail: 'Sparse LU pivoting serializes on GPUs, and cold-started SDP IPMs exceed 1 ms budgets.',
                },
                {
                  id: 'b',
                  label: 'Use Ruíz-equilibrated, restarted PDHG (PDLP / NVIDIA cuOpt) with pure GPU SpMVs for Workload 1, and warm-started OSQP with a single offline cached QDLDL KKT factorization for Workload 2',
                  detail: 'Ruíz equilibration cures the 10⁸ range so GPU SpMVs converge linearly in PDLP; OSQP’s cached QDLDL + warm-start finishes 1 kHz MPC ticks in ~0.35 ms.',
                },
                {
                  id: 'c',
                  label: 'Use Away-Step Frank–Wolfe on Workload 1 without scaling, and Perturbed SGD on Workload 2',
                  detail: 'Away-Step FW requires tracking active vertices of a 120M-nonzero polytope, and Perturbed SGD does not enforce hard actuator constraints.',
                },
                {
                  id: 'd',
                  label: 'Run unpreconditioned PDHG on Workload 1 with τσ = 10⁻⁹, and re-factorize Clarabel from scratch every millisecond on Workload 2',
                  detail: 'Without Ruíz scaling, τσ < 1/‖K‖₂² crawls on small constraints; re-factorizing Clarabel from scratch cannot reliably meet 1 kHz deadlines.',
                },
              ]}
              correctId="b"
              explanation="Google PDLP and NVIDIA cuOpt use Ruíz diagonal equilibration plus restarted Chambolle–Pock PDHG so every iteration is pure HBM-friendly GPU SpMV (zero LU/Cholesky fill-in). Meanwhile, OSQP caches a single QDLDL KKT factorization offline and exploits warm-starting from the previous shifted MPC trajectory to run in <0.4 ms at 1 kHz."
            />
          ),
          notes: (
            <>
              <p>
                With deterministic gradients, convexity, LP/ILP, duality/KKT, conic SDP/DCP, and operator splitting now
                in place, <strong>Chapter 7</strong> advances to second-order{' '}
                <strong>Trust-Region Newton, Self-Concordance, Nonlinear Least Squares &amp; SQP</strong>, before
                Chapters 8 and 9 tackle stochastic LLM optimization and black-box Bayesian/evolutionary search!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
