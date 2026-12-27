import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function SelfDualConesSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three symmetric self-dual convex cones: non-negative orthant for LP, second-order Lorentz cone for QP and SOCP, and positive semidefinite cone spectrahedron for SDP"
    >
      {/* 1. Nonnegative Orthant R_+^n */}
      <rect x="14" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Non-Negative Orthant ℝ₊ⁿ (LP)
      </text>
      <text x="28" y="48" fontSize="9.2" fill="var(--text-muted)">
        Polyhedral facets; flat boundary edges
      </text>
      <polygon points="84,162 222,162 222,74 84,74" fill="var(--accent-soft)" stroke="none" />
      <line x1="56" y1="162" x2="236" y2="162" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="84" y1="62" x2="84" y2="178" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="84" y1="162" x2="226" y2="162" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="84" y1="162" x2="84" y2="70" stroke="var(--accent)" strokeWidth="2.4" />
      <text x="154" y="122" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        xᵢ ≥ 0
      </text>
      <text x="140" y="191" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Self-dual: (ℝ₊ⁿ)* = ℝ₊ⁿ
      </text>

      {/* 2. Lorentz / Second-Order Cone Q^n */}
      <rect x="284" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="298" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        2. Lorentz Cone 𝒬ⁿ (QP / SOCP)
      </text>
      <text x="298" y="48" fontSize="9.2" fill="var(--text-muted)">
        Smooth circular cross-section (ice-cream cone)
      </text>
      <polygon points="410,164 344,78 476,78" fill="var(--teal-soft)" stroke="none" />
      <ellipse cx="410" cy="78" rx="66" ry="14" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <line x1="410" y1="164" x2="344" y2="78" stroke="var(--teal)" strokeWidth="2.2" />
      <line x1="410" y1="164" x2="476" y2="78" stroke="var(--teal)" strokeWidth="2.2" />
      <line x1="410" y1="62" x2="410" y2="172" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="3 3" />
      <text x="410" y="128" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        ‖x₁:ₙ₋₁‖₂ ≤ t
      </text>
      <text x="410" y="191" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Self-dual: (𝒬ⁿ)* = 𝒬ⁿ
      </text>

      {/* 3. PSD Cone S_+^2 */}
      <rect x="554" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="568" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. PSD Cone 𝕊₊² Spectrahedron (SDP)
      </text>
      <text x="568" y="48" fontSize="9.2" fill="var(--text-muted)">
        Curved algebraic surface det(X) = xz − y² ≥ 0
      </text>
      <path d="M 620 76 Q 680 184 740 76 Z" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2.2" />
      <ellipse cx="680" cy="76" rx="60" ry="12" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <circle cx="680" cy="130" r="3.5" fill="var(--purple)" />
      <text x="680" y="114" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        X ≽ 0 (rank ≤ 2)
      </text>
      <text x="680" y="191" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Self-dual under ⟨A,B⟩ = tr(AB)
      </text>
    </svg>
  );
}

function SpectrahedronVsPolytopeSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a flat-faceted LP polytope versus a smooth curved parabolic spectrahedron defined by a 2x2 Linear Matrix Inequality"
    >
      {/* Left: Polytope */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Polytope (LP): Finite Linear Inequalities
      </text>
      <text x="30" y="48" fontSize="9.3" fill="var(--text-muted)">
        Finitely many extreme vertices; piecewise-flat hyperplanes
      </text>
      <polygon points="102,158 144,76 266,76 314,132 230,166" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.2" />
      <circle cx="144" cy="76" r="4.5" fill="var(--ok)" />
      <circle cx="266" cy="76" r="4.5" fill="var(--accent)" />
      <circle cx="314" cy="132" r="4.5" fill="var(--accent)" />
      <text x="144" y="67" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Simplex jumps corner-to-corner
      </text>
      <text x="207" y="184" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        LP ⊂ SOCP ⊂ SDP (strict hierarchy)
      </text>

      {/* Right: Spectrahedron */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. Spectrahedron (SDP): F₀ + x₁F₁ + x₂F₂ ≽ 0
      </text>
      <text x="436" y="48" fontSize="9.3" fill="var(--text-muted)">
        Curved algebraic boundary (infinitely many extreme points)
      </text>
      <line x1="464" y1="158" x2="764" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="614" y1="62" x2="614" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Epigraph x2 >= x1^2 clipped by x2 <= 1 */}
      <path d="M 524 78 Q 614 238 704 78 Z" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2.4" />
      <line x1="510" y1="78" x2="718" y2="78" stroke="var(--teal)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="614" y="122" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        x₂ ≥ x₁² (det ≥ 0)
      </text>
      <text x="614" y="184" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [[1, x₁], [x₁, x₂]] ≽ 0 ⇔ Schur complement x₂ − x₁² ≥ 0
      </text>
    </svg>
  );
}

function GwHyperplaneRoundingSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Goemans-Williamson MAX-CUT geometric hyperplane rounding on the unit sphere showing angle theta between vectors vi and vj separated with probability theta over pi"
    >
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        A. Unit-Sphere Lifting &amp; Random Hyperplane r⊥
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        Vectors vᵢ, vⱼ ∈ Sⁿ⁻¹ separated iff r falls in the wedge of angle θᵢⱼ
      </text>
      <circle cx="207" cy="118" r="56" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Vectors vi, vj */}
      <line x1="207" y1="118" x2="255" y2="90" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="207" y1="118" x2="152" y2="100" stroke="var(--warn)" strokeWidth="2.4" />
      <circle cx="255" cy="90" r="4.5" fill="var(--accent)" />
      <circle cx="152" cy="100" r="4.5" fill="var(--warn)" />
      <text x="264" y="88" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">vᵢ (+1)</text>
      <text x="144" y="96" textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">vⱼ (−1)</text>
      {/* Separating hyperplane */}
      <line x1="200" y1="54" x2="214" y2="182" stroke="var(--ok)" strokeWidth="2.4" strokeDasharray="5 3" />
      <text x="220" y="176" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">r⊥ cut</text>
      <text x="207" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">θᵢⱼ</text>

      {/* Right: Approximation Ratio Curve */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Worst-Case Ratio α_GW = min (θ/π) / ½(1 − cos θ)
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        Expected cut per edge ≥ 0.87856 × SDP contribution ∀ θ ∈ [0, π]
      </text>
      <line x1="454" y1="158" x2="774" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="454" y1="68" x2="454" y2="164" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="454" y1="114" x2="774" y2="114" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
      <path d="M 464 78 Q 570 130 650 114 Q 716 100 764 78" fill="none" stroke="var(--ok)" strokeWidth="2.5" />
      <circle cx="642" cy="114" r="5" fill="var(--warn)" />
      <text x="642" y="138" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Minimum ≈ 0.87856 at θ ≈ 133.6°
      </text>
      <text x="462" y="76" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">1.00</text>
      <text x="760" y="174" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">θ = π</text>
    </svg>
  );
}

export const conicGeometryAndSdpRelaxationsTopic: Topic = {
  id: 'conic-geometry-and-sdp-relaxations',
  number: '5.1',
  title: 'Conic Normal Form, Duality, QP/SOCP & Semidefinite Relaxations',
  summary:
    'Unifying Linear Programming (LP), Quadratic Programming (QP), Second-Order Cone Programming (SOCP), and Semidefinite Programming (SDP) under conic normal form Ax = b, x ∈ K; self-dual cones and Conic Slater strong duality; robust LP and portfolio volatility SOCPs; spectrahedra vs. polytopes; and Goemans–Williamson MAX-CUT, Nuclear-Norm Matrix Completion, Lyapunov LMIs, and LipSDP.',
  status: 'ready',
  sections: [
    {
      id: 'conic-normal-form-duality-qp-socp',
      number: '5.1.1',
      title: 'Conic Normal Form, Self-Dual Cones & QP/SOCP Reformulations',
      depth: 'concept',
      summary:
        'Unifying LP, QP, SOCP, and SDP under linear objectives over self-dual cones, deriving conic strong duality via Slater’s condition, reformulating robust uncertainty and portfolio variance into SOCPs, and contrasting spectrahedra against polytopes.',
      prerequisites: ['optim-01-convexity', 'optim-02-lp-ilp', 'optim-03-kkt-sgd'],
      terms: [
        'Conic Normal Form',
        'Self-Dual Cone',
        'Second-Order Cone Programming (SOCP)',
        'Semidefinite Programming (SDP)',
        'Spectrahedron',
      ],
      slides: [
        {
          id: 'conic-normal-form-unification',
          title: 'The Universal Conic Normal Form: LP, QP, SOCP & SDP',
          subtitle:
            'Every standard convex program compiles to minimizing a linear objective over an affine subspace intersected with a Cartesian product of symmetric cones',
          tag: 'Basics · Conic Unification',
          fragments: 2,
          takeaway:
            'Linear objectives cᵀx over Ax = b and x ∈ K unify LP (ℝ₊ⁿ), QP/SOCP (Lorentz cone Qⁿ), and SDP (PSD cone 𝕊₊ⁿ) inside one solver interface.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SelfDualConesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Standard Primal Conic Normal Form
                    </div>
                    <MathFormula
                      tex="\min_{x} \; \langle c, x \rangle \quad \text{s.t.} \quad A x = b, \quad x \in \mathcal{K} = \mathcal{K}_1 \times \dots \times \mathcal{K}_r"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every nonlinearity moves out of the objective and into cone membership{' '}
                      <MathFormula tex="x \in \mathcal{K}" />! For example, minimizing{' '}
                      <MathFormula tex="\frac{1}{2}\|Qx\|_2^2" /> becomes linear <MathFormula tex="\min t" /> with a
                      rotated second-order cone <MathFormula tex="2t \cdot 1 \ge \|Qx\|_2^2" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Hand-Traceable 2D Cone Examples
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>LP:</strong> <MathFormula tex="x = (2, 5) \in \mathbb{R}_+^2" /> (both entries{' '}
                      <MathFormula tex="\ge 0" />).
                      <br />• <strong>SOCP:</strong> <MathFormula tex="(5, 3, 4) \in \mathcal{Q}^3" /> because{' '}
                      <MathFormula tex="\sqrt{3^2 + 4^2} = 5 \le 5" />.
                      <br />• <strong>SDP:</strong>{' '}
                      <MathFormula tex="\begin{bmatrix} 4 & 2 \\ 2 & 2 \end{bmatrix} \in \mathbb{S}_+^2" /> because{' '}
                      <MathFormula tex="4 > 0" /> and <MathFormula tex="\det = 8 - 4 = 4 \ge 0" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why modern optimization solvers (<code>Clarabel</code>, <code>SCS</code>, <code>Mosek</code>)
                adopt <strong>Conic Normal Form</strong> instead of writing separate engines for LP, QP, SOCP, and SDP:
                because the objective <MathFormula tex="c^T x" /> and equality <MathFormula tex="Ax = b" /> are purely
                linear, all curvature lives in the barrier or proximal operator of <MathFormula tex="\mathcal{K}" />.
                Cartesian products <MathFormula tex="\mathbb{R}_+^{n_1} \times \mathcal{Q}^{n_2} \times \mathbb{S}_+^{n_3}" />{' '}
                can therefore be mixed freely in a single problem!
              </p>
            </>
          ),
          references: [
            {
              label: 'Convex Optimization (Chapter 4: Convex Optimization Problems)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'self-dual-cones-and-conic-slater-duality',
          title: 'Self-Dual Cones & Conic Slater Strong Duality',
          subtitle:
            'Generalizing LP duality from nonnegative orthants to arbitrary proper cones and proving zero duality gap under strict conic interiority',
          tag: 'Formal Theory · Conic Duality',
          fragments: 1,
          takeaway:
            'ℝ₊ⁿ, Qⁿ, and 𝕊₊ⁿ are all self-dual (K* = K); under Conic Slater’s condition (∃ strictly interior x ∈ int(K) with Ax = b), strong duality p* = d* holds cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Deriving the Conic Dual & Self-Duality of ℝ₊ⁿ, 𝒬ⁿ, and 𝕊₊ⁿ"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define the Dual Cone K* via nonnegative inner products',
                    tex: '\\mathcal{K}^* = \\big\\{ s : \\langle s, x \\rangle \\ge 0 \\;\\; \\forall x \\in \\mathcal{K} \\big\\}',
                    note: 'Dual multipliers s must form an acute/right angle with every primal cone element so ⟨s, x⟩ ≥ 0 always lower-bounds zero.',
                  },
                  {
                    label: 'Verify Self-Duality (K* = K) for all three symmetric cones',
                    tex: '\\text{LP: } (\\mathbb{R}_+^n)^* = \\mathbb{R}_+^n, \\quad \\text{SOCP: } (\\mathcal{Q}^n)^* = \\mathcal{Q}^n, \\quad \\text{SDP: } (\\mathbb{S}_+^n)^* = \\mathbb{S}_+^n',
                    note: 'For SDP, ⟨S, X⟩ = tr(SX) = ∑ λᵢ(S) vᵢᵀ X vᵢ ≥ 0 ∀ X ≽ 0 holds if and only if every eigenvalue λᵢ(S) ≥ 0 (S ≽ 0)!',
                  },
                  {
                    label: 'Conic Lagrangian → Dual Problem & Complementary Slackness',
                    tex: '\\max_{y, s} \\; b^T y \\quad \\text{s.t.} \\quad A^T y + s = c, \\quad s \\in \\mathcal{K}^*, \\qquad \\langle x^*, s^* \\rangle = 0',
                    note: 'For SDP, tr(X* S*) = 0 with X*, S* ≽ 0 forces X* S* = 0 (simultaneous orthogonal eigenvectors!).',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Conic Slater’s Theorem (When Does Strong Duality p* = d* Hold?)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Unlike polyhedral LPs (where feasibility alone guarantees <MathFormula tex="p^* = d^*" />), curved
                    SOCPs and SDPs can exhibit a <strong>nonzero duality gap</strong> or unattained optima if feasible
                    sets are tangent to the boundary! If there exists a strictly interior feasible point{' '}
                    <MathFormula tex="\tilde{x} \in \mathrm{int}(\mathcal{K})" /> (e.g., <MathFormula tex="X \succ 0" />{' '}
                    with <MathFormula tex="\mathcal{A}(X) = b" />), then <MathFormula tex="p^* = d^*" /> and the dual
                    optimum is attained.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="SDP Duality Pathologies Without Slater">
                In LP, weak duality + finite optimum always gives <MathFormula tex="p^* = d^*" />. In SDP, a famous
                2×2 counterexample without a strictly positive definite <MathFormula tex="X \succ 0" /> can have a
                strictly positive duality gap <MathFormula tex="p^* - d^* &gt; 0" /> or fail to attain its optimal value!
                Always verify strict interior feasibility (Slater) when building SDP relaxations.
              </Callout>
            </>
          ),
        },
        {
          id: 'qp-socp-robust-and-portfolio',
          title: 'Canonical QP & SOCP Reformulations: Robust LP & Portfolio Volatility',
          subtitle:
            'Turning ellipsoidal parameter uncertainty and covariance risk ceilings into exact Second-Order Cone constraints',
          tag: 'Mechanism · QP & SOCP Modeling',
          fragments: 2,
          takeaway:
            'Worst-case linear constraints over an ellipsoid uᵀu ≤ 1 simplify identically to a deterministic SOCP constraint aᵢᵀx + ‖Pᵢᵀx‖₂ ≤ bᵢ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Exact Deterministic Equivalent of Ellipsoidal Robust LP
                </div>
                <MathFormula
                  tex="\max_{\|u\|_2 \le 1} \; (a_i + P_i u)^T x \le b_i \quad \Longleftrightarrow \quad a_i^T x + \|P_i^T x\|_2 \le b_i \quad \Longleftrightarrow \quad \big(b_i - a_i^T x,\, P_i^T x\big) \in \mathcal{Q}^{k+1}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  By Cauchy–Schwarz, the adversarial worst-case perturbation aligns <MathFormula tex="u" /> parallel to{' '}
                  <MathFormula tex="P_i^T x" />, replacing an infinite family of constraints{' '}
                  <MathFormula tex="\forall \|u\|_2 \le 1" /> with a single smooth SOC!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Markowitz Portfolio &amp; Robust Return SOCP
                    </div>
                    <MathFormula
                      tex="\max_{w \in \Delta_n} \; \hat{\mu}^T w - \kappa \|\Sigma_{\mu}^{1/2} w\|_2 \quad \text{s.t.} \quad \|\Sigma^{1/2} w\|_2 \le \sigma_{\max}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Factoring covariance <MathFormula tex="\Sigma = L L^T" /> puts portfolio volatility{' '}
                      <MathFormula tex="\sqrt{w^T \Sigma w} = \|L^T w\|_2 \le \sigma_{\max}" /> and mean-estimation error
                      balls directly into Lorentz cones—solving in milliseconds for <MathFormula tex="n = 5{,}000" />{' '}
                      assets.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. QP → Rotated Second-Order Cone
                    </div>
                    <MathFormula
                      tex="\frac{1}{2}\|Q x\|_2^2 \le t \quad \Longleftrightarrow \quad \left\|\begin{bmatrix} Q x \\ (t - 1/2) \end{bmatrix}\right\|_2 \le t + \frac{1}{2}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every convex Quadratic Program (QP) embeds into SOCP via the algebraic identity{' '}
                      <MathFormula tex="2t = (t + \tfrac{1}{2})^2 - (t - \tfrac{1}{2})^2" />, though modern QP-native
                      solvers (<code>Clarabel</code>) keep <MathFormula tex="\frac{1}{2}x^T P x" /> directly in KKT to
                      skip slack overhead!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why naive nominal LPs are dangerously brittle in production (supply chains, power grids,
                portfolios): simplex always pushes solutions onto sharp corner vertices where multiple constraints are
                tight with zero slack. Even <MathFormula tex="1\%" /> estimation noise in <MathFormula tex="a_i" />{' '}
                makes nominal corners infeasible. Robust SOCP trims those brittle corners by the exact Euclidean norm{' '}
                <MathFormula tex="\|P_i^T x\|_2" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'Robust Solutions of Uncertain Linear Programs',
              authors: 'Ben-Tal, A. & Nemirovski, A.',
              venue: 'Operations Research Letters, 25(1)',
              year: 1999,
            },
          ],
        },
        {
          id: 'spectrahedra-vs-polytopes-sdp',
          title: 'Spectrahedra vs. Polytopes: Geometry of Semidefinite Programming',
          subtitle:
            'How Linear Matrix Inequalities (LMIs) carve smooth, curved convex bodies strictly richer than any polyhedral LP or SOCP',
          tag: 'Formal Theory · Spectrahedra',
          fragments: 2,
          takeaway:
            'A spectrahedron {x : F₀ + ∑ xᵢ Fᵢ ≽ 0} has curved algebraic faces defined by det = 0 and generalizes both polytopes and Lorentz cones via Schur complements.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SpectrahedronVsPolytopeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Schur Complement LMI Equivalence
                    </div>
                    <MathFormula
                      tex="\begin{bmatrix} A & B \\ B^T & C \end{bmatrix} \succeq 0 \;\; (A \succ 0) \quad \Longleftrightarrow \quad C - B^T A^{-1} B \succeq 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Setting <MathFormula tex="A = t I" />, <MathFormula tex="B = x" />, <MathFormula tex="C = t" />{' '}
                      shows <MathFormula tex="t - \frac{1}{t}\|x\|_2^2 \ge 0 \iff \|x\|_2 \le t" />: every Lorentz cone{' '}
                      <MathFormula tex="\mathcal{Q}^n" /> is an arrow-shaped <MathFormula tex="n \times n" /> LMI!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Why SDP Strictly Exceeds LP/SOCP
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      While any 2D conic section (parabola, ellipse) is SOCP-representable, eigenvalue constraints like{' '}
                      <MathFormula tex="\lambda_{\max}(F(x)) \le t \iff tI - F(x) \succeq 0" /> couple all eigenvalues
                      globally—requiring <MathFormula tex="\mathbb{S}_+^n" /> rather than scalar norms.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the strict expressiveness hierarchy: <MathFormula tex="\text{LP} \subsetneq \text{QP} \subsetneq \text{SOCP} \subsetneq \text{SDP}" />.
                Any diagonal LMI <MathFormula tex="\mathrm{diag}(a_1^T x - b_1, \dots) \succeq 0" /> is just an LP; any
                arrow-head LMI is an SOCP; and general coupled symmetric matrix inequalities unlock eigenvalue bounds,
                combinatorial relaxations, and polynomial sum-of-squares certificates!
              </p>
            </>
          ),
        },
        {
          id: 'check-conic-normal-form',
          title: 'Diagnostic Check: Conic Duality, Robust SOCP & Spectrahedra',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'Ellipsoidal LP uncertainty turns into a deterministic Lorentz cone constraint aᵀx + ‖Pᵀx‖₂ ≤ b, while SDP spectrahedra strictly generalize polytopes under self-dual trace duality.',
          visual: (
            <CheckQuestion
              scenario="A Staff risk engineer models a linear capacity constraint (a + Pu)ᵀx ≤ b under ellipsoidal estimation uncertainty ‖u‖₂ ≤ 1, where a ∈ ℝⁿ and P ∈ ℝⁿˣᵏ."
              prompt="How does this semi-infinite constraint convert into an exact finite convex program, and which cone certifies zero duality gap under strict feasibility?"
              options={[
                {
                  id: 'a',
                  label: 'It remains NP-hard unless approximated by sampling 10,000 random vectors u and solving a large LP',
                  detail: 'Sampling misses worst-case ellipsoid corners unless exponentially many samples are drawn in high dimension.',
                },
                {
                  id: 'b',
                  label: 'It simplifies identically to aᵀx + ‖Pᵀx‖₂ ≤ b via Cauchy–Schwarz, placing (b − aᵀx, Pᵀx) in the self-dual Lorentz cone Q^{k+1}',
                  detail: 'Max over ‖u‖₂ ≤ 1 of uᵀ(Pᵀx) is ‖Pᵀx‖₂; Slater interiority gives exact conic strong duality.',
                },
                {
                  id: 'c',
                  label: 'It converts to a linear constraint aᵀx + ‖Pᵀx‖₁ ≤ b over the nonnegative orthant ℝ₊ⁿ',
                  detail: 'The ℓ₁ norm corresponds to an ℓ_∞ box uncertainty set ‖u‖_∞ ≤ 1, not a Euclidean ball ‖u‖₂ ≤ 1.',
                },
                {
                  id: 'd',
                  label: 'It requires dropping rank(X) = 1 from an n × n SDP matrix variable X ≽ 0',
                  detail: 'Linear uncertainty over a Euclidean ball is an exact SOCP—no SDP matrix lifting or relaxation gap is involved.',
                },
              ]}
              correctId="b"
              explanation="For any vector v = Pᵀx, max_{‖u‖₂ ≤ 1} uᵀv = ‖v‖₂ = ‖Pᵀx‖₂. Thus (a + Pu)ᵀx ≤ b for all ‖u‖₂ ≤ 1 holds if and only if (b − aᵀx, Pᵀx) belongs to the self-dual Lorentz cone Q^{k+1}."
            />
          ),
          notes: (
            <>
              <p>
                Match the uncertainty geometry to its dual norm: <MathFormula tex="\ell_2" /> ball uncertainty gives an{' '}
                <MathFormula tex="\ell_2" /> SOCP; <MathFormula tex="\ell_\infty" /> box uncertainty gives an{' '}
                <MathFormula tex="\ell_1" /> LP; and matrix spectral-norm uncertainty gives an SDP!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sdp-relaxations-and-control-applications',
      number: '5.1.2',
      title: 'SDP Relaxations: Goemans–Williamson MAX-CUT, Matrix Completion & LMIs',
      depth: 'mechanism',
      summary:
        'Lifting non-convex quadratic and rank problems into tractable Semidefinite Programs: Goemans–Williamson 0.878 MAX-CUT relaxation and hyperplane rounding, Nuclear-Norm Matrix Completion via Schur complements, and Staff applications to Control Lyapunov stability and LipSDP neural robustness verification.',
      prerequisites: ['conic-normal-form-duality-qp-socp'],
      terms: [
        'Goemans–Williamson (GW) Relaxation',
        'Nuclear Norm',
        'Linear Matrix Inequality (LMI)',
        'Lyapunov Stability',
        'LipSDP',
      ],
      slides: [
        {
          id: 'goemans-williamson-maxcut',
          title: 'Lifting NP-Hard Quadratics: Goemans–Williamson 0.878 MAX-CUT',
          subtitle:
            'Relaxing discrete binary cuts xᵢ ∈ {±1} to unit-sphere Gram matrices X ≽ 0 and rounding via random hyperplanes',
          tag: 'Mechanism · SDP Relaxation',
          fragments: 1,
          takeaway:
            'Dropping rank(X) = 1 turns NP-hard MAX-CUT into a polynomial-time SDP; random hyperplane rounding achieves at least α_GW ≈ 0.87856 of the true optimum.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <GwHyperplaneRoundingSvg />
              <Derivation
                title="Goemans–Williamson (1995) Lifting & Rounding Proof"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Formulate MAX-CUT as non-convex binary quadratic program',
                    tex: '\\max_{x \\in \\{\\pm 1\\}^n} \\; \\frac{1}{4}\\sum_{(i,j)\\in E} w_{ij}(1 - x_i x_j) \\quad \\Longleftrightarrow \\quad X = x x^T \\;\\; (X_{ii} = 1,\\; X \\succeq 0,\\; \\mathrm{rank}(X) = 1)',
                    note: 'The objective is linear in X = xxᵀ, and non-convexity lives solely in the rank-1 requirement.',
                  },
                  {
                    label: 'Drop rank(X) = 1 → Solve SDP for Gram vectors vᵢ ∈ Sⁿ⁻¹',
                    tex: '\\max_{X \\succeq 0} \\; \\frac{1}{4}\\sum_{(i,j)\\in E} w_{ij}(1 - X_{ij}) \\quad \\text{s.t.} \\quad X_{ii} = 1 \\quad \\big(X_{ij} = v_i^T v_j = \\cos\\theta_{ij}\\big)',
                    note: 'By Cholesky factorization of X* ≽ 0, every vertex i gets a unit vector vᵢ on the n-sphere.',
                  },
                  {
                    label: 'Round via random hyperplane r ~ N(0, I): xᵢ = sgn(vᵢᵀ r)',
                    tex: '\\mathbb{E}[\\mathrm{Cut}] = \\sum_{(i,j)\\in E} w_{ij}\\frac{\\theta_{ij}}{\\pi} \\ge \\underbrace{\\left(\\min_{\\theta \\in [0,\\pi]} \\frac{2\\theta/\\pi}{1 - \\cos\\theta}\\right)}_{\\alpha_{\\mathrm{GW}} \\approx 0.87856} \\cdot \\mathrm{SDP}^* \\ge 0.87856 \\cdot \\mathrm{OPT}',
                    note: 'Under the Unique Games Conjecture (Khot et al.), no polynomial-time algorithm can beat 0.87856 in the worst case!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Sanity Check on C₅ (5-Cycle): True Cut = 4 vs. SDP = 4.5225
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    On the 5-cycle, placing <MathFormula tex="v_k" /> at <MathFormula tex="144^\circ" /> spacing yields{' '}
                    <MathFormula tex="\cos(144^\circ) = -0.8090" />, giving{' '}
                    <MathFormula tex="\mathrm{SDP}^* = 5 \times 0.9045 = 4.5225" />. Random hyperplane rounding cuts{' '}
                    <MathFormula tex="4" /> edges (<MathFormula tex="4 / 4.5225 = 0.8845 \ge 0.8786" />).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This <strong>lift-and-project</strong> recipe (<MathFormula tex="x x^T \to X \succeq 0" />) is the single
                most powerful tool in combinatorial and non-convex quadratic optimization—appearing in MIMO wireless
                detection, phase retrieval (PhaseLift), optimal power flow (AC-OPF), and community detection (SBM).
              </p>
            </>
          ),
          references: [
            {
              label: 'Improved Approximation Algorithms for Maximum Cut and Satisfiability Problems Using Semidefinite Programming',
              authors: 'Goemans, M. X. & Williamson, D. P.',
              venue: 'Journal of the ACM, 42(6)',
              year: 1995,
            },
          ],
        },
        {
          id: 'nuclear-norm-matrix-completion-sdp',
          title: 'Low-Rank Recovery: Nuclear-Norm Matrix Completion via SDP',
          subtitle:
            'Replacing NP-hard rank minimization with its tightest convex envelope—the nuclear norm—and its exact Schur-complement SDP',
          tag: 'Mechanism · Matrix Completion',
          fragments: 2,
          takeaway:
            'The nuclear norm ‖M‖_* = ∑ σ_k(M) is the convex envelope of rank(M) on the spectral ball and compiles to an exact trace-minimization SDP via Schur complements.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  From NP-Hard Matrix Rank to Exact SDP Trace Minimization
                </div>
                <MathFormula
                  tex="\min_{M} \; \|M\|_* = \sum_{k} \sigma_k(M) \quad \text{s.t.} \quad M_{ij} = Y_{ij} \;\; \forall (i,j)\in\Omega"
                  display
                />
                <MathFormula
                  tex="\Longleftrightarrow \quad \min_{M, W_1, W_2} \; \frac{1}{2}\big(\mathrm{tr}(W_1) + \mathrm{tr}(W_2)\big) \quad \text{s.t.} \quad \begin{bmatrix} W_1 & M \\ M^T & W_2 \end{bmatrix} \succeq 0, \quad M_\Omega = Y_\Omega"
                  display
                />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Why Nuclear Norm = ℓ₁ on Singular Values
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Just as <MathFormula tex="\|x\|_1 = \sum |x_i|" /> induces vector sparsity in Lasso (Ch 2/Ch 6),
                      the <strong>nuclear norm</strong> <MathFormula tex="\|M\|_* = \sum \sigma_k(M)" /> applies{' '}
                      <MathFormula tex="\ell_1" /> shrinkage to the singular spectrum—pinning small singular values to
                      exact zero to recover a rank-<MathFormula tex="r" /> matrix!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Candès–Recht Incoherence Recovery Bound
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When the true <MathFormula tex="n \times n" /> rank-<MathFormula tex="r" /> matrix has
                      non-spiky singular vectors (incoherence), observing only{' '}
                      <MathFormula tex="|\Omega| = O(r n \log^2 n)" /> random entries guarantees{' '}
                      <strong>exact recovery</strong> with high probability!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the algebraic beauty of the block matrix <MathFormula tex="\begin{bmatrix} W_1 & M \\ M^T & W_2 \end{bmatrix} \succeq 0" />:
                by Schur complement, <MathFormula tex="W_1 \succeq M W_2^\dagger M^T" /> implies{' '}
                <MathFormula tex="\frac{1}{2}(\mathrm{tr}(W_1) + \mathrm{tr}(W_2)) \ge \mathrm{tr}((M^T M)^{1/2}) = \|M\|_*" />,
                achieved with equality at <MathFormula tex="W_1 = (M M^T)^{1/2}" />, <MathFormula tex="W_2 = (M^T M)^{1/2}" />.
                For huge recommender matrices (<MathFormula tex="n = 10^5" />), we switch from SDP IPMs to Chapter 6's
                Frank–Wolfe rank-1 SVD!
              </p>
            </>
          ),
          references: [
            {
              label: 'Exact Matrix Completion via Convex Optimization',
              authors: 'Candès, E. J. & Recht, B.',
              venue: 'Foundations of Computational Mathematics, 9(6)',
              year: 2009,
            },
          ],
        },
        {
          id: 'staff-app-lyapunov-lmi-and-lipsdp',
          title: 'Staff Applications: Control Lyapunov LMIs & LipSDP Neural Verification',
          subtitle:
            'Certifying closed-loop robotics stability and adversarial neural Lipschitz bounds via Linear Matrix Inequalities (LMIs)',
          tag: 'Staff App · Control & AI Safety',
          fragments: 2,
          takeaway:
            'Both continuous-time LTI stability (AᵀP + PA ≺ 0) and tight neural network Lipschitz bounds (LipSDP) reduce non-convex verification queries to single-shot SDPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Control Lyapunov LMI (AᵀP + PA ≺ 0)
                    </div>
                    <MathFormula
                      tex="\dot{x} = A x, \quad V(x) = x^T P x > 0 \implies \dot{V}(x) = x^T(A^T P + P A) x < 0"
                      display
                    />
                    <MathFormula
                      tex="\text{Find } P \in \mathbb{S}^n \quad \text{s.t.} \quad P \succeq I, \qquad A^T P + P A \preceq -\epsilon I"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of simulating infinitely many initial states <MathFormula tex="x(0)" />, solving one{' '}
                      <strong>Linear Matrix Inequality (LMI)</strong> for <MathFormula tex="P" /> proves global
                      exponential stability for flight controllers, power grids, and robot manipulators!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. LipSDP: Exact Neural Lipschitz Certificates
                    </div>
                    <MathFormula
                      tex="\alpha \le \frac{\phi(y) - \phi(x)}{y - x} \le \beta \;\implies\; \begin{bmatrix} x-y \\ \phi(x)-\phi(y) \end{bmatrix}^T Q(\Lambda) \begin{bmatrix} x-y \\ \phi(x)-\phi(y) \end{bmatrix} \ge 0"
                      display
                    />
                    <MathFormula
                      tex="\min_{\Lambda \ge 0,\, L^2} \; L^2 \quad \text{s.t.} \quad M(W, \Lambda, L^2) \preceq 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Naive layer-wise product bounds <MathFormula tex="\prod \|W_\ell\|_2" /> explode exponentially with
                      depth; <strong>LipSDP</strong> couples adjacent layers via diagonal multipliers{' '}
                      <MathFormula tex="\Lambda \ge 0" /> in an SDP to certify tight adversarial robustness radii!
                    </p>
                  </div>
                </Fragment>
              </div>
              <StateTrace
                title="Production Verification Comparison: Simulation vs. LMI Certificate"
                columns={['Method', 'Guarantee Scope', 'Failure Mode']}
                steps={[
                  {
                    label: 'Monte Carlo Rollouts / PGD Attack',
                    summary: 'Tests finitely many trajectories or adversarial restarts.',
                    status: 'fault',
                    state: {
                      Coverage: 'Sampled points only',
                      'False Safe Rate': 'Misses rare edge-case perturbations',
                    },
                  },
                  {
                    label: 'Naive Spectral Product ∏‖Wₗ‖₂',
                    summary: 'Multiplies per-layer operator norms independently.',
                    status: 'ok',
                    state: {
                      Coverage: 'Global sound upper bound',
                      Tightness: 'Overestimates by 10×–1000× on deep nets',
                    },
                  },
                  {
                    label: 'Lyapunov LMI / LipSDP Certificate',
                    summary: 'Solves convex SDP over quadratic/multiplier matrices P or Λ.',
                    status: 'ok',
                    state: {
                      Coverage: 'Global mathematical proof ∀ x ∈ ℝⁿ',
                      Tightness: 'Captures sign cancellations across layers',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <Callout kind="production" title="From Lyapunov Analysis to Controller Synthesis">
                Notice a classic LMI trick: if you want to design state feedback <MathFormula tex="u = Kx" /> so{' '}
                <MathFormula tex="(A + BK)^T P + P(A + BK) \prec 0" />, the product <MathFormula tex="PK" /> is
                bilinear (non-convex!). Multiplying left and right by <MathFormula tex="Q = P^{-1}" /> and substituting{' '}
                <MathFormula tex="Y = KQ" /> turns it back into an exact convex LMI:{' '}
                <MathFormula tex="Q A^T + A Q + Y^T B^T + B Y \prec 0" />!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Efficient and Accurate Estimation of Lipschitz Constants for Deep Neural Networks (LipSDP)',
              authors: 'Fazlyab, M., Robey, A., Hassani, H., Morari, M., & Pappas, G. J.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 32)',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-sdp-relaxations-lmi',
          title: 'Diagnostic Check: SDP Relaxations, Matrix Completion & LMIs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Dropping rank-1 constraints yields tractable SDP relaxations (with 0.878 GW rounding on MAX-CUT), while Schur complements express nuclear-norm and Lyapunov/LipSDP bounds as LMIs.',
          visual: (
            <CheckQuestion
              scenario="A Staff robotics and ML safety engineer needs a certified global Lipschitz bound L for a 5-layer ReLU controller network and an exponential stability proof for the linearized plant ẋ = Ax."
              prompt="Why are Linear Matrix Inequalities (LMIs) and Semidefinite Programming (SDP) the canonical mathematical tools for both certifications?"
              options={[
                {
                  id: 'a',
                  label: 'LMIs enumerate every vertex of the neural network polytope using the Simplex method',
                  detail: 'A 5-layer ReLU network has exponentially many linear regions; Simplex cannot enumerate them, whereas SDP couples layers via quadratic sector constraints.',
                },
                {
                  id: 'b',
                  label: 'LMIs guarantee that rounding any PSD matrix always yields an exact rank-1 solution with zero relaxation gap',
                  detail: 'SDP relaxations (like GW MAX-CUT) do not generally produce rank-1 matrices; they yield provable upper/lower bounds and rounding ratios.',
                },
                {
                  id: 'c',
                  label: 'Both stability (P ≽ I, AᵀP + PA ≼ −εI) and LipSDP sector multipliers (Λ ≥ 0, M(W,Λ,L²) ≼ 0) are convex affine matrix inequalities over 𝕊₊ⁿ, certifying global bounds without sampling',
                  detail: 'Convexity over 𝕊₊ⁿ lets an SDP solver return a global mathematical certificate valid for every x ∈ ℝⁿ simultaneously.',
                },
                {
                  id: 'd',
                  label: 'Because AᵀP + PA ≺ 0 is non-convex in P, requiring stochastic perturbed SGD to escape saddle points',
                  detail: 'With A fixed, AᵀP + PA is purely linear in the symmetric matrix variable P, so the LMI is convex.',
                },
              ]}
              correctId="c"
              explanation="For fixed system matrix A (or weights W), AᵀP + PA ≼ −εI and the LipSDP matrix inequality M(W, Λ, L²) ≼ 0 are Linear Matrix Inequalities—convex constraints in the PSD cone 𝕊₊ⁿ whose solutions serve as global algebraic proofs."
            />
          ),
          notes: (
            <>
              <p>
                Keep both faces of SDP clear: for discrete/non-convex problems (MAX-CUT, Matrix Rank), SDP provides a
                tight convex relaxation; for quadratic Lyapunov and quadratic-constraint certificates (Control LMIs,
                LipSDP), the SDP feasibility certificate <em>itself</em> is the exact global proof!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
