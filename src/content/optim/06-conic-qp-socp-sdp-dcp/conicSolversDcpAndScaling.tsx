import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { ConicDcpSdpLab } from './labs/ConicDcpSdpLab';

const NT_IPM_CODE = `def conic_ipm_step(x, s, y, tau, kappa, A, b, c, cone):
    # 1. Nesterov-Todd (NT) symmetric scaling point W: W*s = W^{-1}*x = v
    W = nesterov_todd_scaling(x, s, cone)
    v = scale_primal(W, x)  # scaled primal/dual share identical v!

    # 2. Predictor (affine) direction solves sparse KKT with NT block H = W^T W
    #    [ 0   A^T   c ] [dx]   [-r_dual]
    #    [ A    0   -b ] [dy] = [-r_prim]   (plus NT complementarity H*dx + ds = -x*s)
    dx_a, dy_a, ds_a, dtau_a, dkappa_a = solve_hsd_kkt(A, b, c, W, x, s, tau, kappa, mu=0.0)

    # 3. Mehrotra centering sigma in (0, 1] from affine step size alpha_a
    alpha_a = max_cone_step(x, s, dx_a, ds_a, cone)
    sigma = ((1.0 - alpha_a) ** 3)  # adaptive centering toward central path

    # 4. Corrector direction keeps iterates symmetric inside int(K) x int(K*)
    mu_target = sigma * (dot(x, s) + tau * kappa) / (cone.degree + 1)
    return solve_hsd_corrector(A, b, c, W, x, s, tau, kappa, mu_target, dx_a, ds_a)`;

function DcpPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Disciplined Convex Programming compiler pipeline from high-level CVXPY expression AST through curvature verification and epigraph lowering into conic solver matrices"
    >
      <defs>
        <marker id="dcp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="176" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="102" y="38" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">1. User Problem AST</text>
      <text x="102" y="64" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">min norm2(A@x - b)</text>
      <text x="102" y="82" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">+ 0.5*lambda_max(F(x))</text>
      <text x="102" y="106" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">High-level CVXPY atoms</text>
      <text x="102" y="122" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">tagged with curvature &amp;</text>
      <text x="102" y="138" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">argument monotonicity</text>
      <text x="102" y="170" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">Parse Tree</text>

      <line x1="190" y1="101" x2="218" y2="101" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dcp-arr)" />

      <rect x="220" y="14" width="184" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="312" y="38" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">2. DCP Rule Verifier</text>
      <text x="312" y="64" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">norm2(affine) → CONVEX</text>
      <text x="312" y="82" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">lambda_max(aff) → CONVEX</text>
      <text x="312" y="104" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">sqrt(convex) → REJECT!</text>
      <text x="312" y="132" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">Zero Hessian sampling;</text>
      <text x="312" y="148" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">algebraic certificate</text>
      <text x="312" y="170" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--teal)">DCPError or Pass</text>

      <line x1="404" y1="101" x2="432" y2="101" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dcp-arr)" />

      <rect x="434" y="14" width="182" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="525" y="38" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">3. Epigraph Lowering</text>
      <text x="525" y="64" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">min t₁ + 0.5 t₂</text>
      <text x="525" y="82" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--teal)">(t₁, A@x - b) ∈ Qⁿ⁺¹</text>
      <text x="525" y="100" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--purple)">t₂I - F(x) ∈ S₊ᵐ</text>
      <text x="525" y="132" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">Replaces each nonlinear</text>
      <text x="525" y="148" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">atom with graph-impl</text>
      <text x="525" y="170" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">Sparse (A, b, c, K)</text>

      <line x1="616" y1="101" x2="644" y2="101" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dcp-arr)" />

      <rect x="646" y="14" width="160" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="726" y="38" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">4. Conic Backend</text>
      <text x="726" y="66" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Clarabel (IPM)</text>
      <text x="726" y="82" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">10⁻⁸ high precision</text>
      <text x="726" y="108" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">COSMO (ADMM)</text>
      <text x="726" y="124" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">Chordal sparse SDP</text>
      <text x="726" y="152" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">Primal + Dual (x*, y*)</text>
      <text x="726" y="170" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">or Infeasibility Ray</text>
    </svg>
  );
}

function ChordalCliffSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of dense O(n^6) SDP Schur complement matrix factorization versus chordal clique decomposition into small overlapping PSD blocks"
    >
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Dense SDP Interior-Point Wall: O(n⁶) FLOPs
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        n×n matrix X has m = n(n+1)/2 vars → dense Schur H ∈ ℝᵐˣᵐ
      </text>
      {/* Dense Schur grid */}
      <rect x="52" y="64" width="102" height="102" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="103" y="112" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Dense H</text>
      <text x="103" y="128" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">m × m</text>
      <text x="180" y="88" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">n = 100  → 10¹² ops</text>
      <text x="180" y="112" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">n = 500  → 10¹⁶ ops</text>
      <text x="180" y="136" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">n = 1000 → ~1 TB RAM!</text>
      <text x="180" y="160" fontSize="8.4" fill="var(--text-muted)">Cholesky O(m³) = O(n⁶)</text>

      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Chordal Sparsity Decomposition (COSMO)
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        Maximal cliques C_k of size w ≪ n linked by overlap consensus
      </text>
      {/* Overlapping diagonal blocks */}
      <rect x="454" y="66" width="42" height="42" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="480" y="92" width="42" height="42" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <rect x="506" y="118" width="42" height="42" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="475" y="84" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">C₁</text>
      <text x="501" y="110" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">C₂</text>
      <text x="527" y="136" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">C₃</text>
      <text x="572" y="88" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">w = 3 clique width</text>
      <text x="572" y="112" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">O(n) tiny 3×3 eigensolves</text>
      <text x="572" y="136" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">Cached QDLDL KKT solve</text>
      <text x="572" y="160" fontSize="8.4" fill="var(--text-muted)">Scales to n = 10,000+ SDPs</text>
    </svg>
  );
}

export const conicSolversDcpAndScalingTopic: Topic = {
  id: 'conic-solvers-dcp-and-scaling',
  number: '5.2',
  title: 'Interior-Point Paths, DCP Rules, Scaling Cliffs & 2024–2026 Solvers',
  summary:
    'Inside modern conic solvers: Homogeneous Self-Dual (HSD) embedding and primal/dual infeasibility rays, Nesterov–Todd symmetric interior-point scaling, Disciplined Convex Programming (DCP) verification and lowering in CVXPY, the O(n^6) dense SDP scaling cliff and chordal clique decomposition, 2024–2026 SOTA solvers Clarabel and COSMO, plus ConicDcpSdpLab.',
  status: 'ready',
  sections: [
    {
      id: 'hsd-embedding-nesterov-todd-dcp',
      number: '5.2.1',
      title: 'HSD Embedding, Nesterov–Todd IPM & Disciplined Convex Programming',
      depth: 'internals',
      summary:
        'How Homogeneous Self-Dual (HSD) embedding guarantees strictly interior starts and exact Farkas-style infeasibility certificates, how Nesterov–Todd scaling preserves matrix symmetry along SDP central paths, and how DCP guarantees convexity at parse time.',
      prerequisites: ['conic-normal-form-duality-qp-socp', 'sdp-relaxations-and-control-applications'],
      terms: [
        'Homogeneous Self-Dual (HSD) Embedding',
        'Infeasibility Certificate',
        'Nesterov–Todd (NT) Scaling',
        'Disciplined Convex Programming (DCP)',
      ],
      slides: [
        {
          id: 'hsd-embedding-and-certificates',
          title: 'Homogeneous Self-Dual (HSD) Embedding & Infeasibility Certificates',
          subtitle:
            'How conic solvers handle infeasible or unbounded inputs cleanly without diverging—returning exact Farkas certificates',
          tag: 'Internals · HSD Embedding',
          fragments: 1,
          takeaway:
            'HSD embedding adds scalar variables τ, κ ≥ 0 to guarantee a trivial strictly interior start; converging to τ > 0 yields an optimum, while τ = 0, κ > 0 outputs a mathematical infeasibility proof.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Ye–Todd–Mizuno Homogeneous Self-Dual System (τ, κ ≥ 0)
                </div>
                <MathFormula
                  tex="\begin{bmatrix} 0 & A^T & -c \\ -A & 0 & b \\ c^T & -b^T & 0 \end{bmatrix} \begin{bmatrix} x \\ y \\ \tau \end{bmatrix} - \begin{bmatrix} s \\ 0 \\ \kappa \end{bmatrix} = 0, \qquad (x, s) \in \mathcal{K} \times \mathcal{K}^*, \quad \tau \kappa = 0"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Because the skew-symmetric matrix is self-dual, <MathFormula tex="(x_0, y_0, \tau_0, s_0, \kappa_0) = (e, 0, 1, e, 1)" />{' '}
                  is <strong>always</strong> strictly feasible regardless of whether the user’s problem is feasible!
                </p>
              </div>
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Decoding the HSD Termination Ray (x*, y*, s*, τ*, κ*)"
                  columns={['HSD Regime', 'Scaling & Ray', 'Solver Certificate']}
                  steps={[
                    {
                      label: 'Case 1: τ* > 0, κ* = 0 (Optimal)',
                      summary: 'Divide primal/dual iterates by τ* to recover exact KKT solution.',
                      status: 'ok',
                      state: {
                        Primal: 'x*/τ* satisfies Ax = b, x ∈ K',
                        Dual: '(y*/τ*, s*/τ*) gives cᵀx* = bᵀy*',
                      },
                    },
                    {
                      label: 'Case 2: τ* = 0, κ* > 0 with bᵀy* > 0 (Primal Infeasible)',
                      summary: 'Dual ray y* proves no x ∈ K can satisfy Ax = b.',
                      status: 'fault',
                      state: {
                        Condition: 'Aᵀy* = −s* ∈ −K* with bᵀy* > 0',
                        Proof: '0 ≤ ⟨s*, x⟩ = −y*ᵀAx = −bᵀy* < 0 (Contradiction!)',
                      },
                    },
                    {
                      label: 'Case 3: τ* = 0, κ* > 0 with cᵀx* < 0 (Dual Infeasible)',
                      summary: 'Primal recession ray x* proves objective is unbounded below.',
                      status: 'fault',
                      state: {
                        Condition: 'Ax* = 0, x* ∈ K, cᵀx* < 0',
                        Proof: 'Stepping x + α x* remains feasible with cᵀ(x + αx*) → −∞',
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
                Notice why <strong>HSD embedding</strong> eliminated the dreaded Phase-I / Phase-II two-stage hack from
                classical simplex and early IPMs: you run a <em>single</em> primal-dual barrier pass, and if a client
                submits contradictory constraints (e.g., <MathFormula tex="x_1 + x_2 \le 1" /> and{' '}
                <MathFormula tex="x_1 + x_2 \ge 2" />), <code>Clarabel</code> does not crash or stall—it outputs the
                exact Farkas ray <MathFormula tex="y^*" /> proving infeasibility!
              </p>
            </>
          ),
          references: [
            {
              label: 'An O(√n L)-Iteration Homogeneous and Self-Dual Linear Programming Algorithm',
              authors: 'Ye, Y., Todd, M. J., & Mizuno, S.',
              venue: 'Mathematics of Operations Research, 19(1)',
              year: 1994,
            },
          ],
        },
        {
          id: 'nesterov-todd-symmetric-ipm',
          title: 'Nesterov–Todd Symmetric Primal-Dual Paths & Log-Det Barriers',
          subtitle:
            'Why symmetric cones admit a unique geometric-mean scaling W that keeps Newton steps symmetric and quadratically centered',
          tag: 'Internals · Symmetric IPM',
          fragments: 1,
          takeaway:
            'Log-barriers (−∑ln xᵢ, −ln(t²−‖x‖²), −ln det X) define self-concordant central paths; Nesterov–Todd scaling W symmetrizes X and S into a common point v so Newton directions stay inside 𝕊ⁿ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Symmetric Conic Interior-Point Predictor–Corrector Step"
                filename="conic_nt_ipm.py"
                language="python"
                code={NT_IPM_CODE}
                steps={[
                  {
                    title: '1. Nesterov–Todd (NT) symmetric scaling point W',
                    lines: [1, 2, 3],
                    tag: 'Geometric Mean',
                    explanation:
                      'For LP, W = diag(√(x/s)). For SDP, X and S generally do not commute (XS ≠ SX), so NT computes the unique PSD metric matrix W satisfying W S W = X (the matrix geometric mean), mapping both X and S to the same scaled v = W^{1/2} S W^{1/2}!',
                  },
                  {
                    title: '2. Sparse KKT solve + Mehrotra predictor–corrector',
                    lines: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
                    tag: 'O(√ν log 1/ε)',
                    explanation:
                      'Unlike pure steepest-descent methods, solving the NT-symmetrized KKT system with Mehrotra centering achieves O(√ν log(1/ε)) iterations (typically 15–35 total Newton solves for 10⁻⁸ accuracy), where barrier degree ν = n for ℝ₊ⁿ or 𝕊₊ⁿ and ν = 2 per Lorentz cone Q!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Logarithmic Barriers &amp; Conic Barrier Degrees ν
                  </div>
                  <MathFormula
                    tex="\Phi_{\mathbb{R}_+^n}(x) = -\sum_{i=1}^n \ln x_i \;\;(\nu=n), \quad \Phi_{\mathcal{Q}^n}(t, u) = -\ln(t^2 - \|u\|_2^2) \;\;(\nu=2), \quad \Phi_{\mathbb{S}_+^n}(X) = -\ln\det X \;\;(\nu=n)"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Remarkably, a single <MathFormula tex="10{,}000" />-dimensional Lorentz cone{' '}
                    <MathFormula tex="\mathcal{Q}^{10000}" /> has barrier degree <MathFormula tex="\nu = 2" />—no worse
                    in iteration count than a 2D circle!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>SOCP scales far better than LP or SDP in IPM iteration count</strong>: an{' '}
                <MathFormula tex="n" />-dimensional Lorentz cone has barrier parameter <MathFormula tex="\nu = 2" />{' '}
                regardless of <MathFormula tex="n" />, whereas an <MathFormula tex="n \times n" /> SDP cone has{' '}
                <MathFormula tex="\nu = n" /> (and <MathFormula tex="O(n^2)" /> decision variables!).
              </p>
            </>
          ),
          references: [
            {
              label: 'Primal-Dual Interior-Point Methods for Self-Scaled Cones',
              authors: 'Nesterov, Y. E. & Todd, M. J.',
              venue: 'SIAM Journal on Optimization, 8(2)',
              year: 1998,
            },
          ],
        },
        {
          id: 'disciplined-convex-programming-dcp',
          title: 'Disciplined Convex Programming (DCP) Rulebook & Canonicalization',
          subtitle:
            'How CVXPY algebraically proves convexity at compile time and lowers high-level expressions into sparse conic normal form',
          tag: 'Core Mechanism · DCP Compiler',
          fragments: 2,
          takeaway:
            'DCP tags every atom with curvature and monotonicity; h(g(x)) is DCP-convex iff h is convex and each non-affine gᵢ matches h’s monotonic sign, enabling lossless conic lowering.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DcpPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. The DCP Composition Theorem
                    </div>
                    <MathFormula
                      tex="h\big(g_1(x), \dots, g_k(x)\big) \text{ is convex if } h \text{ convex AND } \forall i: \begin{cases} g_i \text{ convex} & \text{if } h \uparrow_i \\ g_i \text{ concave} & \text{if } h \downarrow_i \\ g_i \text{ affine} & \text{otherwise} \end{cases}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Example: <code>exp(square(x))</code> passes because <code>exp</code> is convex &amp; increasing
                      and <code>square(x)</code> is convex. Conversely, <code>sqrt(sum_squares(x) + 1)</code> fails
                      because <code>sqrt</code> is concave &amp; increasing—rewrite as <code>norm2(hstack([x, 1]))</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Automatic Epigraph Conic Lowering
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <code>abs(u) &lt;= t</code> → LP pair <MathFormula tex="-t \le u \le t" />
                      <br />• <code>quad_over_lin(x, y) &lt;= t</code> → Rotated SOC{' '}
                      <MathFormula tex="\|[2x;\, y - t]\|_2 \le y + t" />
                      <br />• <code>lambda_max(F(x)) &lt;= t</code> → SDP <MathFormula tex="tI - F(x) \in \mathbb{S}_+^n" />
                      <br />• <code>log_sum_exp(x) &lt;= t</code> → Exponential cone sum <MathFormula tex="\sum u_i \le 1" />
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="invariant" title="DCP Is Sufficient, Not Necessary">
                Notice the one-way guarantee: every expression passing DCP is <strong>guaranteed globally convex</strong>,
                but a mathematically convex expression written carelessly (like <MathFormula tex="\sqrt{x^2 + 1}" /> or{' '}
                <MathFormula tex="\ln(\sum e^{x_i})" /> expanded raw without the <code>log_sum_exp</code> atom) can be
                rejected by DCP until rewritten using canonical library atoms!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'CVXPY: A Python-Embedded Modeling Language for Convex Optimization',
              authors: 'Diamond, S. & Boyd, S.',
              venue: 'Journal of Machine Learning Research (JMLR), 17(83)',
              year: 2016,
            },
          ],
        },
        {
          id: 'check-hsd-dcp',
          title: 'Diagnostic Check: HSD Certificates, NT Scaling & DCP Rules',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'DCP enforces curvature + monotonicity per atom to guarantee convexity at parse time, while HSD embedding terminates with τ > 0 (optimal) or τ = 0, κ > 0 (Farkas certificate).',
          visual: (
            <CheckQuestion
              scenario="An engineer models an epigraph constraint in CVXPY and compiles it to Clarabel. First, they write `sqrt(quad_form(x, P) + 1) <= t` (with P ≻ 0), triggering a DCPError; after fixing it to a DCP-compliant expression, Clarabel finishes with τ* = 0, κ* > 0, and bᵀy* > 0."
              prompt="Which diagnosis explains BOTH the compile-time DCPError and the solver's runtime certificate?"
              options={[
                {
                  id: 'a',
                  label: 'sqrt(convex) violates DCP (concave outer atom requires concave arg; fix via norm2([Lᵀx, 1]) <= t), and τ*=0, κ*>0, bᵀy*>0 certifies primal infeasibility',
                  detail: 'sqrt is concave & nondecreasing, so wrapping convex quad_form breaks DCP; HSD’s dual ray y* proves no feasible x exists.',
                },
                {
                  id: 'b',
                  label: 'quad_form(x, P) is non-convex when P ≻ 0, and τ*=0, κ*>0 means Clarabel reached the optimal primal solution x*',
                  detail: 'P ≻ 0 makes quad_form convex (not non-convex), and optimal solutions correspond to τ* > 0, κ* = 0.',
                },
                {
                  id: 'c',
                  label: 'CVXPY rejected the expression because Nesterov–Todd scaling cannot handle SOCP cones, and bᵀy* > 0 proves dual unboundedness',
                  detail: 'Nesterov–Todd handles LP, SOCP, and SDP seamlessly, and bᵀy* > 0 with Aᵀy* ∈ −K* proves primal infeasibility.',
                },
                {
                  id: 'd',
                  label: 'DCP failed because P ≻ 0 must be decomposed into chordal cliques before parsing',
                  detail: 'Chordal decomposition is a solver-level SDP scaling optimization, unrelated to CVXPY’s AST curvature rules.',
                },
              ]}
              correctId="a"
              explanation="Because sqrt(·) is concave and nondecreasing, DCP forbids sqrt(convex) even when √(xᵀPx + 1) is mathematically convex; writing norm2([Lᵀx, 1]) <= t uses a convex atom on an affine argument. At solve time, HSD termination at τ* = 0, κ* > 0 with bᵀy* > 0 certifies primal infeasibility."
            />
          ),
          notes: (
            <>
              <p>
                In production optimization pipelines, logging HSD status codes (<code>Optimal</code> vs.{' '}
                <code>PrimalInfeasible</code> vs. <code>DualInfeasible</code>) lets upstream schedulers immediately
                diagnose over-constrained SLAs rather than silently consuming garbage fallback numbers.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sdp-scaling-cliffs-sota-and-lab',
      number: '5.2.2',
      title: 'SDP Scaling Cliffs, Chordal Sparsity, 2024–2026 Solvers & Interactive Lab',
      depth: 'sota',
      summary:
        'Breaking the O(n^6) dense SDP scaling cliff via chordal clique decomposition, 2024–2026 SOTA conic solvers Clarabel (Rust IPM) and COSMO (chordal ADMM) inside CVXPY, and the interactive Step-0 POE ConicDcpSdpLab.',
      prerequisites: ['hsd-embedding-nesterov-todd-dcp'],
      terms: [
        'Dense SDP Scaling Cliff',
        'Chordal Sparsity Decomposition',
        'Clarabel',
        'COSMO',
        'CVXPY',
      ],
      slides: [
        {
          id: 'dense-sdp-scaling-cliff-chordal',
          title: 'The O(n⁶) Dense SDP Cliff & Chordal Sparsity Decomposition',
          subtitle:
            'Why dense interior-point SDPs hit a memory and FLOP brick wall past n ≈ 500—and how chordal graph decomposition recovers near-linear scaling',
          tag: 'Scaling Cliff · Chordal Sparsity',
          fragments: 1,
          takeaway:
            'A dense n×n PSD cone creates m = O(n²) dual variables and an O(n⁶) Schur Cholesky step; chordal decomposition splits sparse SDPs into small maximal cliques of size w ≪ n.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ChordalCliffSvg />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Per-Iteration Compute Comparison for Banded/Sparse SDP (Clique Width w = 3)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Dense IPM Schur at n = 1,000',
                      sublabel: 'm ≈ 5×10⁵ → Schur H needs ~1 TB RAM and O(n⁶) ≈ 10¹⁷ FLOPs',
                      value: 100000000000,
                      displayValue: '~10¹¹× slower (OOM)',
                      tone: 'danger',
                    },
                    {
                      label: 'Dense IPM Schur at n = 150',
                      sublabel: 'm ≈ 11,325 → ~1 GB Schur H and ~10¹² FLOPs/iter',
                      value: 1000000,
                      displayValue: '~10⁶× vs. chordal',
                      tone: 'warn',
                    },
                    {
                      label: 'Chordal ADMM (COSMO) at n = 1,000',
                      sublabel: '998 overlapping 3×3 clique eigensolves + cached sparse QDLDL',
                      value: 1,
                      displayValue: '1× baseline (ms/iter)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="By Grone–Johnson–Sá–Wolkowicz (1984) & Agler’s theorems, a sparse symmetric matrix completes to X ≽ 0 iff every maximal clique submatrix X_{C_k} ≽ 0!"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>chordal sparsity</strong> is essential in optimal power flow (AC-OPF across electrical
                grids with <MathFormula tex="n = 5{,}000+" /> buses) and large-scale LipSDP neural verification: power
                grids and layered neural networks have sparse graph coupling (low treewidth{' '}
                <MathFormula tex="w" />). Decomposing one giant <MathFormula tex="5{,}000 \times 5{,}000" /> PSD cone
                into thousands of tiny <MathFormula tex="4 \times 4" /> clique cones turns an impossible terabyte solve
                into seconds!
              </p>
            </>
          ),
          references: [
            {
              label: 'Chordal Graphs and Semidefinite Optimization',
              authors: 'Vandenberghe, L. & Andersen, M. S.',
              venue: 'Foundations and Trends in Optimization, 1(4)',
              year: 2015,
            },
          ],
        },
        {
          id: 'sota-2024-2026-clarabel-cosmo-cvxpy',
          title: '2024–2026 SOTA Conic Ecosystem: Clarabel, COSMO & CVXPY',
          subtitle:
            'Choosing between high-precision Rust conic interior-point (Clarabel) and chordal ADMM splitting (COSMO) inside CVXPY 1.5+',
          tag: '2024–2026 SOTA · Conic Engines',
          fragments: 2,
          takeaway:
            'Clarabel (Rust IPM) uses a direct QP+cone HSD formulation for 10⁻⁸ accuracy without epigraph bloat, while COSMO combines ADMM with automatic chordal decomposition for massive sparse SDPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Clarabel (Rust Conic IPM · CVXPY Default)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Written in memory-safe <strong>Rust</strong> (Oxford Control Group, 2024), <code>Clarabel</code>{' '}
                      solves LP, QP, SOCP, SDP, Exponential, and Power cones to <MathFormula tex="10^{-8}" /> precision.
                      Its key architectural win: it embeds quadratic objectives{' '}
                      <MathFormula tex="\frac{1}{2}x^T P x" /> <em>directly</em> inside the HSD KKT matrix rather than
                      lifting QPs into extra SOCP epigraph variables—cutting KKT size and runtime dramatically!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. COSMO (Chordal ADMM) &amp; Solver Selection Matrix
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>COSMO</strong> pairs Alternating Direction Method of Multipliers (ADMM) +{' '}
                      <code>QDLDL</code> KKT caching with <strong>automatic chordal clique merging</strong>, letting
                      sparse SDPs scale past dense IPM limits at <MathFormula tex="10^{-3}\text{–}10^{-5}" /> tolerance.
                      In <code>CVXPY 1.5+</code>, <code>Clarabel</code> is default for LP/QP/SOCP/moderate SDP; switch
                      to <code>COSMO</code> or <code>SCS</code> when dense SDP memory explodes!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--border-strong)' }}>
                <div className="panel-box-title" style={{ color: 'var(--text)' }}>
                  2024–2026 Production Conic Solver Decision Table
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                        <th style={{ padding: '0.35rem 0.5rem' }}>Engine</th>
                        <th style={{ padding: '0.35rem 0.5rem' }}>Algorithm</th>
                        <th style={{ padding: '0.35rem 0.5rem' }}>Cone Support &amp; Edge</th>
                        <th style={{ padding: '0.35rem 0.5rem' }}>Best Fit</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700, color: 'var(--ok)' }}>Clarabel</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>Direct-QP HSD IPM (Rust)</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>LP/QP/SOCP/SDP/Exp/Pow; zero QP epigraph bloat</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>10⁻⁸–10⁻⁹ precision; SOCPs, QPs, small/med SDPs</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700, color: 'var(--teal)' }}>COSMO</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>Chordal ADMM + QDLDL</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>LP/QP/SOCP/SDP; auto clique decomposition</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>Large sparse SDPs (OPF, LipSDP) at 10⁻⁴ tol</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700, color: 'var(--purple)' }}>SCS</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>HSD Douglas–Rachford / ADMM</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>All standard cones + indirect CG / GPU linear solve</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>Ultra-large dense-free conic approximations</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="production" title="Precision vs. Scale Trade-Off">
                If you are verifying a safety-critical Lyapunov LMI (<MathFormula tex="A^T P + PA \preceq -\epsilon I" />)
                or portfolio margin at <MathFormula tex="10^{-8}" />, use <strong>Clarabel</strong> (IPM). If you are
                solving a <MathFormula tex="3{,}000 \times 3{,}000" /> sparse graph SDP where dense IPM hits OOM, switch
                to <strong>COSMO</strong> with chordal decomposition—which directly bridges us into Chapter 6's Operator
                Splitting and ADMM!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Clarabel: An Interior-Point Solver for Conic Programs with Quadratic Objectives',
              authors: 'Goulart, P. J. & Chen, Y.',
              venue: 'arXiv / Oxford Control Group (Clarabel 0.7–0.9)',
              year: 2024,
            },
            {
              label: 'COSMO: A Conic Operator Splitting Method for Convex Conic Problems',
              authors: 'Garstka, M., Cannon, M., & Goulart, P.',
              venue: 'Journal of Optimization Theory and Applications, 190',
              year: 2021,
            },
          ],
        },
        {
          id: 'conic-dcp-sdp-interactive-lab',
          title: 'Interactive Lab: Robust SOCP, GW MAX-CUT, DCP & Chordal SDP',
          subtitle:
            'Predict–Observe–Explain (POE) across ellipsoidal SOCP safety buffers, 0.878 MAX-CUT rounding, DCP AST checking, and chordal clique scaling',
          tag: 'Interactive Lab · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Experience how conic geometry unifies robust safety margins, combinatorial SDP relaxations, algebraic DCP compilation, and chordal sparsity decomposition.',
          visual: <ConicDcpSdpLab />,
          notes: (
            <>
              <p>
                Walk through all four presets using Step-0 <strong>Predict–Observe–Explain (POE)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Robust LP → SOCP:</strong> Contrast brittle nominal vertex <MathFormula tex="(3, 1)" /> against
                  the curved SOCP boundary guarding every ellipsoid perturbation.
                </li>
                <li>
                  <strong>GW MAX-CUT SDP:</strong> Watch the 5-cycle embed at <MathFormula tex="144^\circ" /> spacing
                  (<MathFormula tex="4.5225" />) and round via random hyperplane <MathFormula tex="r^\perp" /> to cut 4
                  edges.
                </li>
                <li>
                  <strong>DCP Verification:</strong> See why <code>sqrt(sum_squares(x) + 1)</code> fails DCP while{' '}
                  <code>norm2([x, 1])</code> compiles directly to <MathFormula tex="\mathcal{Q}^{n+2}" />.
                </li>
                <li>
                  <strong>Chordal SDP Cliff:</strong> Compare <MathFormula tex="O(n^6)" /> dense Schur memory against
                  overlapping <MathFormula tex="3 \times 3" /> cliques in <code>COSMO</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sdp-scaling-and-solvers',
          title: 'Diagnostic Check: SDP Scaling Cliffs, Clarabel & COSMO',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Dense IPM SDPs scale as O(n⁶) FLOPs and O(n⁴) RAM; chordal ADMM (COSMO) breaks this cliff on sparse graphs, while Clarabel excels at 10⁻⁸ high-precision conic IPM solves.',
          visual: (
            <CheckQuestion
              scenario="A Principal optimization engineer is solving two different SDPs via CVXPY: Problem A is a dense 60×60 control Lyapunov LMI requiring 10⁻⁸ accuracy; Problem B is a 4,000-node power-grid optimal power flow SDP with banded/tree graph sparsity of clique width w = 5 that crashes dense IPMs with Out-Of-Memory."
              prompt="Which solver pairing matches the exact scaling and precision geometry of Problem A and Problem B?"
              options={[
                {
                  id: 'a',
                  label: 'Use Simplex on both problems because SDPs are polyhedral after epigraph lowering',
                  detail: 'SDPs define curved spectrahedra, never polytopes, so Simplex cannot solve general LMIs.',
                },
                {
                  id: 'b',
                  label: 'Use Clarabel on Problem B (dense 4,000×4,000 Schur) and COSMO on Problem A to avoid 10⁻⁸ precision',
                  detail: 'Dense 4,000×4,000 IPM forms an O(n²) ≈ 8×10⁶ variable Schur matrix (terabytes of RAM!), while Clarabel gives exact 10⁻⁸ accuracy on Problem A.',
                },
                {
                  id: 'c',
                  label: 'Rewrite both SDPs as unconstrained non-convex quadratics and solve with Perturbed SGD',
                  detail: 'Perturbed SGD does not enforce hard LMI positive semidefiniteness certificates X ≽ 0 cleanly.',
                },
                {
                  id: 'd',
                  label: 'Use Clarabel (conic IPM) for Problem A’s 60×60 10⁻⁸ LMI, and COSMO (ADMM + chordal clique decomposition) for Problem B’s sparse 4,000-node SDP',
                  detail: 'Clarabel converges in ~25 NT Newton steps on n=60; COSMO decomposes the 4,000×4,000 sparse PSD cone into tiny width-5 cliques.',
                },
              ]}
              correctId="d"
              explanation="Dense IPMs (Clarabel) hit O(n⁴) memory and O(n⁶) FLOPs on large SDPs, making n=4,000 impossible densely—while excelling at 10⁻⁸ accuracy for n=60. COSMO exploits chordal sparsity (width w=5 cliques) via ADMM + cached QDLDL to solve massive sparse SDPs cleanly."
            />
          ),
          notes: (
            <>
              <p>
                Notice the natural segue into <strong>Chapter 6</strong>: <code>COSMO</code>'s ability to shatter the{' '}
                <MathFormula tex="O(n^6)" /> SDP wall comes directly from <strong>ADMM operator splitting</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
