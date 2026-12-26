import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function LagrangianRelaxationSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of hard primal constraint wall versus smooth Lagrangian relaxation price penalty generating a lower bound on the optimal value"
    >
      {/* Left: Primal Hard Wall */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Primal Problem: Hard Constraint Wall (f₁(x) ≤ 0)
      </text>
      <text x="30" y="48" fontSize="9.8" fill="var(--text-muted)">
        Objective f₀(x) drops below p*, but x &lt; 0 is forbidden (cost = +∞)
      </text>

      <line x1="42" y1="168" x2="380" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Forbidden wall for x < 210 */}
      <rect x="42" y="60" width="168" height="108" fill="var(--danger-soft)" opacity="0.55" />
      <line x1="210" y1="58" x2="210" y2="174" stroke="var(--danger)" strokeWidth="2.4" />
      <text x="126" y="80" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Infeasible (+∞)
      </text>
      <text x="296" y="76" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Feasible (f₁(x) ≤ 0)
      </text>

      {/* Curve f0(x) */}
      <path d="M 74 148 Q 160 112 210 100 Q 285 82 364 66" fill="none" stroke="var(--accent)" strokeWidth="2.6" />
      <circle cx="210" cy="100" r="5.5" fill="var(--ok)" />
      <text x="220" y="114" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        p* = f₀(x*)
      </text>

      {/* Right: Lagrangian Relaxation */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Lagrangian L(x, λ) = f₀(x) + λf₁(x): Soft Price
      </text>
      <text x="436" y="48" fontSize="9.8" fill="var(--text-muted)">
        Feasible region receives credit λf₁(x) ≤ 0, so L(x, λ) ≤ f₀(x)
      </text>

      <line x1="448" y1="168" x2="786" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="616" y1="58" x2="616" y2="174" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 3" />

      {/* Original f0 dashed */}
      <path d="M 480 148 Q 566 112 616 100 Q 691 82 770 66" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="5 3" />
      {/* Relaxed L(x, lambda) sitting below on feasible side and curving up on infeasible side */}
      <path d="M 476 74 Q 568 156 646 130 Q 716 106 774 84" fill="none" stroke="var(--ok)" strokeWidth="2.8" />
      <circle cx="628" cy="134" r="5" fill="var(--warn)" />
      <text x="628" y="154" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        g(λ) = infₓ L(x, λ) ≤ p*
      </text>
      <text x="720" y="70" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        f₀(x)
      </text>
      <text x="722" y="114" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L(x, λ)
      </text>
    </svg>
  );
}

function StrongDualitySlaterSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of convex problem with Slater strict interior point achieving zero duality gap versus non-convex problem with positive duality gap"
    >
      {/* Left: Slater's Condition Holds */}
      <rect x="14" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Convex + Slater’s Condition ⇒ Strong Duality (d* = p*)
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Strict interior point x̃ with fᵢ(x̃) &lt; 0 prevents vertical tangent collapse
      </text>

      {/* Axes */}
      <line x1="48" y1="168" x2="380" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="168" y1="60" x2="168" y2="176" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="366" y="182" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">u</text>

      {/* Convex optimal-value curve p*(u) */}
      <path d="M 88 76 Q 164 152 344 156" fill="none" stroke="var(--accent)" strokeWidth="2.6" />
      {/* Supporting non-vertical line at u = 0 */}
      <line x1="88" y1="158" x2="296" y2="82" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />
      <circle cx="168" cy="129" r="5" fill="var(--ok)" />
      <text x="180" y="122" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        p*(0) = d*
      </text>
      <circle cx="250" cy="147" r="4.5" fill="var(--teal)" />
      <text x="258" y="140" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Slater x̃ (u &gt; 0)
      </text>
      <text x="214" y="190" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Finite slope −λ* supports p*(u) at u = 0
      </text>

      {/* Right: Non-Convex Gap */}
      <rect x="420" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        B. Non-Convex Perturbation ⇒ Duality Gap (d* &lt; p*)
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        Dual optimum d* hits the convex biconjugate envelope at u = 0
      </text>

      <line x1="454" y1="168" x2="786" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="600" y1="60" x2="600" y2="176" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="772" y="182" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">u</text>

      {/* Non-convex wiggly perturbation curve p*(u) */}
      <path d="M 484 74 Q 542 132 580 94 Q 608 72 642 118 Q 674 156 756 156" fill="none" stroke="var(--accent)" strokeWidth="2.6" />
      {/* Convex lower envelope line */}
      <line x1="504" y1="100" x2="704" y2="150" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="5 3" />

      <circle cx="600" cy="84" r="5" fill="var(--accent)" />
      <text x="612" y="80" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        p*
      </text>
      <circle cx="600" cy="124" r="5" fill="var(--warn)" />
      <text x="612" y="138" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        d*
      </text>
      <line x1="600" y1="89" x2="600" y2="119" stroke="var(--danger)" strokeWidth="2" />
      <text x="536" y="116" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Gap p* − d* &gt; 0
      </text>
      <text x="614" y="190" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        No hyperplane separates non-convex bump at u = 0
      </text>
    </svg>
  );
}

function KktGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Karush-Kuhn-Tucker geometric optimality showing negative objective gradient inside active constraint normal cone and zero multiplier on inactive constraint"
    >
      <defs>
        <marker id="kkt-geo-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="kkt-geo-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="kkt-geo-purp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Stationarity & Normal Cone */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Stationarity: −∇f₀(x*) ∈ Cone&#123;∇f₁(x*), ∇f₂(x*)&#125;
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Descent direction −∇f₀ points strictly into the blocked constraint cone
      </text>

      {/* Feasible wedge */}
      <polygon points="72,184 206,122 254,184" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="166" y="172" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Feasible Ω
      </text>

      {/* Active normal vectors */}
      <line x1="206" y1="122" x2="170" y2="56" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#kkt-geo-ok)" />
      <text x="116" y="68" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ∇f₁ (λ₁ &gt; 0)
      </text>
      <line x1="206" y1="122" x2="294" y2="86" stroke="var(--purple)" strokeWidth="2.1" markerEnd="url(#kkt-geo-purp)" />
      <text x="298" y="90" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        ∇f₂ (λ₂ &gt; 0)
      </text>

      {/* -grad f0 inside cone */}
      <line x1="206" y1="122" x2="232" y2="56" stroke="var(--accent)" strokeWidth="2.6" markerEnd="url(#kkt-geo-acc)" />
      <text x="238" y="64" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        −∇f₀(x*)
      </text>

      <circle cx="206" cy="122" r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="218" y="132" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x*
      </text>

      {/* Right: Complementary Slackness */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Complementary Slackness: λᵢ fᵢ(x*) = 0
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        Either constraint i is tight (fᵢ = 0) or its shadow price is zero (λᵢ = 0)
      </text>

      <rect x="438" y="64" width="350" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="452" y="84" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Case 1: Active Constraint (fᵢ(x*) = 0)
      </text>
      <text x="452" y="103" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x* touches boundary ⇒ λᵢ ≥ 0 allowed (non-zero force)
      </text>

      <rect x="438" y="134" width="350" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="452" y="154" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Case 2: Inactive / Slack Constraint (fᵢ(x*) &lt; 0)
      </text>
      <text x="452" y="173" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x* sits strictly inside ⇒ λᵢ MUST equal 0 (no push!)
      </text>
    </svg>
  );
}

export const dualityAndKktOptimalityTopic: Topic = {
  id: 'duality-and-kkt-optimality',
  number: '4.1',
  title: 'Lagrangian Duality & Karush–Kuhn–Tucker (KKT) Optimality',
  summary:
    'Turn hard constraints into soft dual prices via the Lagrangian, prove weak and strong duality under Slater’s condition, and certify constrained optima with the four Karush–Kuhn–Tucker (KKT) conditions.',
  status: 'ready',
  sections: [
    {
      id: 'lagrangian-duality-and-slater',
      number: '4.1.1',
      title: 'Lagrangian Relaxation, Weak vs. Strong Duality & Slater’s Condition',
      depth: 'concept',
      summary:
        'Why the Lagrange dual function is always concave regardless of primal convexity, how weak duality bounds non-convex programs, and when Slater’s condition closes the duality gap.',
      prerequisites: ['optim-01-convexity', 'optim-02-lp-ilp'],
      terms: [
        'Lagrangian Function',
        'Lagrange Dual Function',
        'Weak Duality',
        'Strong Duality',
        'Slater’s Condition',
        'Duality Gap',
      ],
      slides: [
        {
          id: 'lagrangian-relaxation-primal-to-dual',
          title: 'From Hard Constraints to Soft Dual Prices: The Lagrangian',
          subtitle: 'Replacing infinite hard-wall barriers with linear constraint penalties λᵢ ≥ 0 and νⱼ ∈ ℝ',
          tag: 'Concept · Duality Architecture',
          fragments: 2,
          takeaway:
            'The Lagrangian L(x, λ, ν) prices constraint violations linearly—turning any constrained minimization into an unconstrained lower bound when λ ≥ 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LagrangianRelaxationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Standard Constrained Primal
                    </div>
                    <MathFormula
                      tex="\min_{x \in \mathcal{D}} f_0(x) \quad \text{s.t. } f_i(x) \le 0 \; (i=1..m), \; h_j(x) = 0 \; (j=1..p)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Optimal value <MathFormula tex="p^*" /> minimizes <MathFormula tex="f_0(x)" /> over points
                      satisfying all inequalities <MathFormula tex="f_i(x) \le 0" /> and equalities{' '}
                      <MathFormula tex="h_j(x) = 0" />. Just like a Linear Program (LP) or Semidefinite Program (SDP),
                      hard constraints forbid infeasible <MathFormula tex="x" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Lagrangian Relaxation L(x, λ, ν)
                    </div>
                    <MathFormula
                      tex="\mathcal{L}(x, \lambda, \nu) = f_0(x) + \sum_{i=1}^{m} \lambda_i f_i(x) + \sum_{j=1}^{p} \nu_j h_j(x), \qquad \lambda \succeq 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Non-negative dual multipliers <MathFormula tex="\lambda_i \ge 0" /> act as shadow prices: any
                      feasible <MathFormula tex="x" /> has <MathFormula tex="\lambda_i f_i(x) \le 0" /> and{' '}
                      <MathFormula tex="\nu_j h_j(x) = 0" />, so <MathFormula tex="\mathcal{L}(x, \lambda, \nu) \le f_0(x)" />{' '}
                      always holds on the feasible set!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the sign asymmetry between inequality multipliers <MathFormula tex="\lambda_i \ge 0" /> and
                equality multipliers <MathFormula tex="\nu_j \in \mathbb{R}" />. An inequality{' '}
                <MathFormula tex="f_i(x) \le 0" /> only penalizes positive violations <MathFormula tex="f_i(x) &gt; 0" />{' '}
                when <MathFormula tex="\lambda_i \ge 0" />; if <MathFormula tex="\lambda_i &lt; 0" />, violating the
                constraint would get <em>rewarded</em>! In contrast, an equality <MathFormula tex="h_j(x) = 0" /> forbids
                deviations in either sign, so <MathFormula tex="\nu_j" /> can take any real sign.
              </p>
              <Callout kind="invariant" title="Saddle-Point Game Interpretation">
                Recovering the primal problem is exact via an adversarial game:{' '}
                <MathFormula tex="p^* = \inf_{x \in \mathcal{D}} \sup_{\lambda \succeq 0,\, \nu} \mathcal{L}(x, \lambda, \nu)" />
                . If <MathFormula tex="x" /> violates any constraint, the adversary pushes <MathFormula tex="\lambda_i \to +\infty" />{' '}
                (or <MathFormula tex="\nu_j \to \pm\infty" />), driving the inner supremum to <MathFormula tex="+\infty" />.
              </Callout>
            </>
          ),
          terms: ['Lagrangian Function', 'Linear Program (LP)', 'Semidefinite Program (SDP)'],
          references: [
            {
              label: 'Convex Optimization (Chapter 5: Duality)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'dual-function-concavity-and-weak-duality',
          title: 'The Dual Function g(λ, ν) & Weak Duality (d* ≤ p*)',
          subtitle: 'Why g(λ, ν) is ALWAYS concave—even when the primal problem is violently non-convex',
          tag: 'Concept · Universal Lower Bound',
          fragments: 0,
          takeaway:
            'Because g(λ, ν) = infₓ L(x, λ, ν) is a pointwise infimum of affine functions in (λ, ν), the dual problem max_{λ ≽ 0} g(λ, ν) is ALWAYS a convex optimization problem.',
          visual: (
            <Derivation
              title="Proof of Dual Concavity & Weak Duality (p* ≥ d*)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define the Lagrange Dual Function',
                  tex: 'g(\\lambda, \\nu) = \\inf_{x \\in \\mathcal{D}} \\mathcal{L}(x, \\lambda, \\nu) = \\inf_{x \\in \\mathcal{D}} \\left( f_0(x) + \\sum_{i=1}^{m} \\lambda_i f_i(x) + \\sum_{j=1}^{p} \\nu_j h_j(x) \\right)',
                  note: 'Minimize the Lagrangian over x ∈ D with (λ, ν) held fixed. Even if f₀ and fᵢ are non-convex, for each fixed x the expression inside inf is purely linear (affine) in (λ, ν)!',
                },
                {
                  label: 'Conclude g(λ, ν) is ALWAYS Concave',
                  tex: 'g\\big(\\theta (\\lambda_1, \\nu_1) + (1-\\theta)(\\lambda_2, \\nu_2)\\big) \\ge \\theta g(\\lambda_1, \\nu_1) + (1-\\theta) g(\\lambda_2, \\nu_2) \\quad \\forall\\, \\theta \\in [0, 1]',
                  note: 'The pointwise infimum of a family of affine functions is always concave (just as the pointwise supremum of affine functions is always convex).',
                },
                {
                  label: 'Prove Weak Duality for Every Feasible x̃ and λ ≽ 0',
                  tex: 'g(\\lambda, \\nu) = \\inf_{x \\in \\mathcal{D}} \\mathcal{L}(x, \\lambda, \\nu) \\le \\mathcal{L}(\\tilde{x}, \\lambda, \\nu) = f_0(\\tilde{x}) + \\underbrace{\\sum_i \\lambda_i f_i(\\tilde{x})}_{\\le 0} + \\underbrace{\\sum_j \\nu_j h_j(\\tilde{x})}_{= 0} \\le f_0(\\tilde{x})',
                  note: 'Taking inf over all feasible x̃ on the right and sup over λ ≽ 0, ν on the left yields Weak Duality: d* ≤ p* unconditionally!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Weak duality (<MathFormula tex="d^* \le p^*" />) is one of the most powerful computational tools in
                engineering: even for NP-hard combinatorial or non-convex problems—such as mixed-integer scheduling,
                MAX-CUT Semidefinite Program (SDP) relaxations, or neural network verification—solving the convex dual{' '}
                <MathFormula tex="\max_{\lambda \succeq 0, \nu} g(\lambda, \nu)" /> yields a <strong>certified lower bound</strong>{' '}
                on the true optimum <MathFormula tex="p^*" />!
              </p>
              <Callout kind="production" title="Anytime Optimality Certificates in Solvers">
                Production convex solvers monitor the primal–dual gap <MathFormula tex="f_0(x_k) - g(\lambda_k, \nu_k) \ge f_0(x_k) - p^*" />{' '}
                at every iteration. When that gap falls below <MathFormula tex="10^{-8}" />, the solver stops with a
                mathematically airtight proof that <MathFormula tex="x_k" /> is within <MathFormula tex="10^{-8}" /> of
                global optimality.
              </Callout>
            </>
          ),
          terms: ['Lagrange Dual Function', 'Weak Duality', 'Duality Gap'],
          references: [
            {
              label: 'Nonlinear Programming (2nd ed., Chapter 5: Lagrange Multipliers)',
              authors: 'Bertsekas, D. P.',
              venue: 'Athena Scientific',
              year: 1999,
            },
            {
              label: 'Convex Optimization (Section 5.1–5.2)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'strong-duality-and-slaters-condition',
          title: 'Strong Duality (d* = p*) & Slater’s Condition',
          subtitle: 'When minimax equals maximin: closing the duality gap via strict interior feasibility',
          tag: 'Concept · Constraint Qualification',
          fragments: 2,
          takeaway:
            'Convexity alone is not always enough for d* = p*; Slater’s condition (strict feasibility fᵢ(x̃) < 0 for non-affine inequalities) guarantees Strong Duality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StrongDualitySlaterSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Slater’s Condition (Sufficient for d* = p*)
                    </div>
                    <MathFormula
                      tex="\exists\, \tilde{x} \in \operatorname{relint}(\mathcal{D}) : \quad f_i(\tilde{x}) < 0 \;\; (\text{non-affine}), \quad A\tilde{x} = b, \quad C\tilde{x} \preceq d"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For a convex problem, if there exists a point <MathFormula tex="\tilde{x}" /> strictly inside
                      every non-affine inequality (<MathFormula tex="f_i(\tilde{x}) &lt; 0" />), Strong Duality{' '}
                      <MathFormula tex="d^* = p^*" /> holds and the dual optimum is attained! Notice affine inequalities{' '}
                      <MathFormula tex="C\tilde{x} \preceq d" /> only need non-strict feasibility.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Zero-Gap Can Fail Without Qualification
                    </div>
                    <MathFormula
                      tex="\min_{x \in \mathbb{R}} e^{-x} \;\;\text{s.t. } \frac{x^2}{y} \le 0, \;\; y > 0 \quad \implies \quad p^* = 1 \;\text{ vs. }\; d^* = 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Even on convex problems, if the feasible set touches only at a degenerate boundary with no strict
                      interior point (Slater fails), the optimal-value curve <MathFormula tex="p^*(u)" /> can have an
                      infinite vertical slope at <MathFormula tex="u = 0" />, leaving a strict gap{' '}
                      <MathFormula tex="p^* - d^* &gt; 0" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the special privilege of linear programs: if all objectives and constraints are affine, weak
                feasibility (<MathFormula tex="Ax = b, \, Cx \le d" />) alone implies Strong Duality whenever{' '}
                <MathFormula tex="p^*" /> is finite—no strict interior point is required! That is why LP duality in
                Chapter 3 always had zero duality gap.
              </p>
              <Callout kind="invariant" title="Slater Also Guarantees Dual Attainment">
                Beyond closing the gap (<MathFormula tex="d^* = p^*" />), Slater’s condition ensures there exists at
                least one finite optimal dual pair <MathFormula tex="(\lambda^*, \nu^*)" /> attaining{' '}
                <MathFormula tex="g(\lambda^*, \nu^*) = d^*" /> whenever <MathFormula tex="p^* &gt; -\infty" />.
              </Callout>
            </>
          ),
          terms: ['Strong Duality', 'Slater’s Condition', 'Duality Gap'],
          references: [
            {
              label: 'Lagrange Multipliers Revisited (Cowles Commission Discussion Paper Math. 403)',
              authors: 'Slater, M.',
              venue: 'University of Chicago / Cowles Foundation',
              year: 1950,
            },
            {
              label: 'Convex Optimization (Section 5.2.3 & 5.3.2)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'check-lagrangian-duality-slater',
          title: 'Diagnostic Check: Dual Concavity, Weak Duality & Slater’s Condition',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'The Lagrange dual problem max_{λ ≽ 0} g(λ, ν) is always concave, satisfies d* ≤ p* unconditionally, and closes to d* = p* for convex programs satisfying Slater’s condition.',
          visual: (
            <CheckQuestion
              scenario="A non-convex optimization problem minimizes f₀(x) = x⁴ − 4x² over x ∈ [−2, 2] subject to a non-convex constraint f₁(x) ≤ 0. Its Lagrange dual function is g(λ) = inf_{x ∈ [−2, 2]} [f₀(x) + λ f₁(x)]."
              prompt="Which statement about g(λ), d* = sup_{λ ≥ 0} g(λ), and the primal optimum p* is ALWAYS true?"
              options={[
                {
                  id: 'a',
                  label: 'g(λ) is non-convex because f₀(x) is non-convex, and d* = p* if a feasible point exists',
                  detail: 'Confuses primal non-convexity with dual concavity and ignores duality gaps.',
                },
                {
                  id: 'b',
                  label: 'g(λ) is ALWAYS concave in λ ≥ 0, and Weak Duality d* ≤ p* holds (possibly with d* < p*)',
                  detail: 'Pointwise infimum of affine functions in λ is concave, and non-convexity can leave a positive gap.',
                },
                {
                  id: 'c',
                  label: 'Strong Duality d* = p* fails unless every constraint f₁(x) is strictly linear',
                  detail: 'Slater’s condition allows non-linear convex constraints as long as a strict interior point exists.',
                },
                {
                  id: 'd',
                  label: 'Weak Duality guarantees d* ≥ p* so maximizing g(λ) yields an upper bound on p*',
                  detail: 'Reverses the Weak Duality inequality (the dual lower-bounds a minimization primal).',
                },
              ]}
              correctId="b"
              explanation="For any fixed x, L(x, λ) = f₀(x) + λ f₁(x) is affine in λ. Taking inf_{x ∈ [−2, 2]} over affine functions ALWAYS yields a concave dual function g(λ), regardless of whether f₀ or f₁ is convex. Moreover, Weak Duality d* ≤ p* holds unconditionally, though non-convexity can leave a strict gap d* < p*."
            />
          ),
          notes: (
            <>
              <p>
                Keep the direction of Weak Duality straight for minimization problems: the dual maximizes a{' '}
                <strong>lower bound</strong> (<MathFormula tex="d^* \le p^*" />). For maximization primals, the dual
                minimizes an upper bound.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'kkt-conditions-and-svm-dual',
      number: '4.1.2',
      title: 'Karush–Kuhn–Tucker (KKT) Conditions, Complementary Slackness & Support Vector Machines',
      depth: 'mechanism',
      summary:
        'Derive the four Karush–Kuhn–Tucker (KKT) optimality conditions, solve active-set problems systematically, and see how complementary slackness produces sparse Support Vector Machines.',
      prerequisites: ['lagrangian-duality-and-slater'],
      terms: [
        'Karush–Kuhn–Tucker (KKT) Conditions',
        'Complementary Slackness',
        'Stationarity',
        'Linear Independence Constraint Qualification (LICQ)',
        'Support Vector Machine (SVM)',
      ],
      slides: [
        {
          id: 'four-kkt-optimality-pillars',
          title: 'The Four Karush–Kuhn–Tucker (KKT) Optimality Pillars',
          subtitle: 'Necessary and sufficient optimality certificates for differentiable convex programs under Strong Duality',
          tag: 'Mechanism · Optimality Certificate',
          fragments: 2,
          takeaway:
            'Under Strong Duality, (x*, λ*, ν*) is primal–dual optimal if and only if all four KKT conditions hold: Primal Feasibility, Dual Feasibility, Complementary Slackness, and Stationarity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <KktGeometrySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Feasibility &amp; Complementary Slackness
                    </div>
                    <MathFormula
                      tex="\begin{aligned} f_i(x^*) &\le 0, \quad h_j(x^*) = 0 && \text{(Primal Feasibility)} \\ \lambda_i^* &\ge 0 && \text{(Dual Feasibility)} \\ \lambda_i^* f_i(x^*) &= 0 \;\; \forall i && \text{(Complementary Slackness)} \end{aligned}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Complementary slackness ties primal and dual together: if constraint <MathFormula tex="i" /> is
                      strictly slack (<MathFormula tex="f_i(x^*) &lt; 0" />), its multiplier MUST be{' '}
                      <MathFormula tex="\lambda_i^* = 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Stationarity (Force Balance)
                    </div>
                    <MathFormula
                      tex="\nabla f_0(x^*) + \sum_{i=1}^{m} \lambda_i^* \nabla f_i(x^*) + \sum_{j=1}^{p} \nu_j^* \nabla h_j(x^*) = 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Geometrically, the downhill pull <MathFormula tex="-\nabla f_0(x^*)" /> is exactly balanced by a
                      non-negative combination of outward normal vectors of active constraints—leaving zero feasible
                      descent directions!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do the four <strong>Karush–Kuhn–Tucker (KKT)</strong> conditions emerge directly from Strong Duality?
                Write the chain of inequalities at any optimal pair <MathFormula tex="(x^*, \lambda^*, \nu^*)" />:
              </p>
              <MathFormula
                tex="f_0(x^*) = g(\lambda^*, \nu^*) = \inf_x \mathcal{L}(x, \lambda^*, \nu^*) \le \mathcal{L}(x^*, \lambda^*, \nu^*) = f_0(x^*) + \sum_i \lambda_i^* f_i(x^*) \le f_0(x^*)."
                display
              />
              <p>
                Because both ends equal <MathFormula tex="f_0(x^*)" />, every inequality in the chain must be an
                equality! That immediately forces <MathFormula tex="x^*" /> to minimize{' '}
                <MathFormula tex="\mathcal{L}(\cdot, \lambda^*, \nu^*)" /> (Stationarity) and forces every non-positive
                term <MathFormula tex="\lambda_i^* f_i(x^*) = 0" /> (Complementary Slackness).
              </p>
            </>
          ),
          terms: ['Karush–Kuhn–Tucker (KKT) Conditions', 'Complementary Slackness', 'Stationarity'],
          references: [
            {
              label: 'Minima of Functions of Several Variables with Inequalities as Side Constraints',
              authors: 'Karush, W.',
              venue: 'Master’s Thesis, Department of Mathematics, University of Chicago',
              year: 1939,
            },
            {
              label: 'Nonlinear Programming',
              authors: 'Kuhn, H. W. & Tucker, A. W.',
              venue: 'Proceedings of the Second Berkeley Symposium on Mathematical Statistics and Probability, pp. 481–492',
              year: 1951,
            },
          ],
        },
        {
          id: 'kkt-worked-derivation-active-set',
          title: 'Solving KKT Systems via Active-Set Branching',
          subtitle: 'Step-by-step analytical solution by testing which inequality multipliers are zero vs. active',
          tag: 'Mechanism · Worked Derivation',
          fragments: 1,
          takeaway:
            'Because complementary slackness splits each inequality into either fᵢ(x*) = 0 or λᵢ* = 0, KKT reduces constrained nonlinear optimization to checking active-set branches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Worked KKT Example: min ½[(x₁ − 3)² + (x₂ − 1)²]  s.t.  x₁ + x₂ ≤ 2,  x₂ ≤ 1.5"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Write Lagrangian & Stationarity Equations',
                    tex: '\\mathcal{L}(x, \\lambda) = \\tfrac{1}{2}(x_1 - 3)^2 + \\tfrac{1}{2}(x_2 - 1)^2 + \\lambda_1(x_1 + x_2 - 2) + \\lambda_2(x_2 - 1.5)',
                    note: 'Setting ∇ₓL = 0 gives x₁ = 3 − λ₁ and x₂ = 1 − λ₁ − λ₂, with λ₁, λ₂ ≥ 0.',
                  },
                  {
                    label: 'Apply Complementary Slackness Cases',
                    tex: '\\lambda_1(x_1 + x_2 - 2) = 0, \\qquad \\lambda_2(x_2 - 1.5) = 0',
                    note: 'If g₁ is active (x₁ + x₂ = 2) and g₂ is slack (λ₂ = 0), then (3 − λ₁) + (1 − λ₁) = 2 ⇒ λ₁* = 1 ≥ 0.',
                  },
                  {
                    label: 'Verify All Four KKT Conditions at x* = (2, 0)',
                    tex: 'x^* = (2, 0), \\quad \\lambda^* = (1, 0): \\quad g_1(x^*) = 0, \\;\\; g_2(x^*) = -1.5 < 0, \\;\\; \\nabla_x \\mathcal{L} = 0',
                    note: 'All 4 KKT pillars pass! Since the problem is convex and Slater holds at (0, 0), (2, 0) is the unique global minimum.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Active-Set Branch Elimination for (g₁, g₂)"
                  columns={['Active-Set Branch', 'Candidate (x*, λ*)', 'KKT Verdict']}
                  steps={[
                    {
                      label: 'Branch 1: Both Slack (λ₁=0, λ₂=0)',
                      summary: 'Unconstrained center (3, 1) violates g₁(x) = x₁ + x₂ − 2 ≤ 0.',
                      status: 'fault',
                      state: {
                        'x* = (x₁, x₂)': '(3.0, 1.0)',
                        'λ* = (λ₁, λ₂)': '(0.0, 0.0)',
                        'Primal g₁(x*)': '+2.0 > 0 (FAILS)',
                        'Dual λ ≥ 0': 'Satisfied',
                      },
                    },
                    {
                      label: 'Branch 2: Both Active (g₁=0, g₂=0)',
                      summary: 'Boundary intersection (0.5, 1.5) forces λ₂* = −3.0 < 0, violating dual feasibility.',
                      status: 'fault',
                      state: {
                        'x* = (x₁, x₂)': '(0.5, 1.5)',
                        'λ* = (λ₁, λ₂)': '(2.5, −3.0)',
                        'Primal g₁, g₂': '0.0, 0.0 (Tight)',
                        'Dual λ ≥ 0': 'λ₂ = −3.0 < 0 (FAILS)',
                      },
                    },
                    {
                      label: 'Branch 3: Only g₁ Active (g₁=0, λ₂=0)',
                      summary: 'Stationarity gives x* = (2.0, 0.0) and λ* = (1.0, 0.0), satisfying all 4 KKT pillars.',
                      status: 'ok',
                      state: {
                        'x* = (x₁, x₂)': '(2.0, 0.0)',
                        'λ* = (λ₁, λ₂)': '(1.0, 0.0)',
                        'Primal g₁, g₂': '0.0, −1.5 ≤ 0 (OK)',
                        'Dual λ ≥ 0': '1.0 ≥ 0, 0.0 ≥ 0 (OK)',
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
                Notice why Branch 2 failed with <MathFormula tex="\lambda_2 = -3.0 &lt; 0" />: at{' '}
                <MathFormula tex="(0.5, 1.5)" />, the constraint <MathFormula tex="x_2 \le 1.5" /> would have to{' '}
                <em>pull</em> the iterate upward to hold it at <MathFormula tex="1.5" />, whereas inequality constraints
                can only push inward (<MathFormula tex="\lambda_i \ge 0" />). Active-set quadratic programming solvers
                walk between branches precisely by dropping constraints whose multipliers turn negative!
              </p>
            </>
          ),
          terms: ['Complementary Slackness', 'Karush–Kuhn–Tucker (KKT) Conditions'],
        },
        {
          id: 'kkt-svm-and-constraint-qualification',
          title: 'KKT in Machine Learning: Support Vector Machine (SVM) Sparsity & Qualification Pitfalls',
          subtitle: 'Why complementary slackness makes margin classifiers sparse—and when Linear Independence Constraint Qualification (LICQ) breaks KKT',
          tag: 'Mechanism · ML Application & Edge Cases',
          fragments: 2,
          takeaway:
            'In a Support Vector Machine (SVM), complementary slackness αᵢ[yᵢ(wᵀxᵢ + b) − 1] = 0 ensures non-margin points have αᵢ = 0; without constraint qualification like LICQ, KKT necessity can fail.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Support Vector Machine (SVM) Hard-Margin Primal &amp; KKT Conditions
                </div>
                <MathFormula
                  tex="\min_{w, b} \tfrac{1}{2}\|w\|_2^2 \quad \text{s.t. } 1 - y_i(w^T x_i + b) \le 0 \;\; (\alpha_i \ge 0)"
                  display
                />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Stationarity &amp; Dual Kernel Expansion
                    </div>
                    <MathFormula
                      tex="\nabla_w \mathcal{L} = 0 \implies w^* = \sum_{i=1}^{N} \alpha_i^* y_i x_i, \qquad \sum_{i=1}^{N} \alpha_i^* y_i = 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="w^*" /> is a weighted sum of training examples, inner products{' '}
                      <MathFormula tex="w^{*T} x = \sum_i \alpha_i^* y_i (x_i^T x)" /> only depend on pairwise similarities—unlocking
                      the kernel trick!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Complementary Slackness ⇒ Support Vectors
                    </div>
                    <MathFormula
                      tex="\alpha_i^* \big(y_i(w^{*T} x_i + b^*) - 1\big) = 0 \implies \begin{cases} y_i(w^{*T} x_i + b^*) &gt; 1 \implies \alpha_i^* = 0 \\ \alpha_i^* &gt; 0 \implies y_i(w^{*T} x_i + b^*) = 1 \end{cases}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Only training points lying strictly on the margin (<MathFormula tex="\alpha_i^* &gt; 0" />) affect
                      the decision boundary; all well-classified interior points vanish from <MathFormula tex="w^*" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that KKT conditions are <strong>sufficient</strong> for global optimality on any differentiable
                convex problem (even without Slater or Linear Independence Constraint Qualification (LICQ)!). However,
                they are only guaranteed to be <strong>necessary</strong> at an optimum <MathFormula tex="x^*" /> if a
                constraint qualification holds.
              </p>
              <Callout kind="pitfall" title="When Linear Independence Constraint Qualification (LICQ) Fails">
                Consider minimizing <MathFormula tex="f_0(x_1, x_2) = -x_1" /> subject to{' '}
                <MathFormula tex="x_2 \ge 0" /> and <MathFormula tex="x_2 - (1 - x_1)^3 \le 0" />. The optimum is{' '}
                <MathFormula tex="x^* = (1, 0)" />, where both active gradients{' '}
                <MathFormula tex="\nabla g_1(1, 0) = (0, -1)" /> and <MathFormula tex="\nabla g_2(1, 0) = (0, 1)" /> are
                parallel (failing <strong>Linear Independence Constraint Qualification (LICQ)</strong>!). Because{' '}
                <MathFormula tex="-\nabla f_0(1, 0) = (1, 0)" /> has a nonzero <MathFormula tex="x_1" /> component, NO
                multipliers <MathFormula tex="\lambda_1, \lambda_2" /> satisfy KKT stationarity at the true optimum!
              </Callout>
            </>
          ),
          terms: [
            'Support Vector Machine (SVM)',
            'Complementary Slackness',
            'Linear Independence Constraint Qualification (LICQ)',
          ],
          references: [
            {
              label: 'Support-Vector Networks',
              authors: 'Cortes, C. & Vapnik, V.',
              venue: 'Machine Learning, 20(3), pp. 273–297',
              year: 1995,
            },
            {
              label: 'Numerical Optimization (Chapter 12: Theory of Constrained Optimization)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'check-kkt-complementary-slackness',
          title: 'Diagnostic Check: Active Constraints, Dual Signs & Complementary Slackness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'In any KKT system, a non-zero multiplier λᵢ* > 0 forces fᵢ(x*) = 0, a strictly inactive constraint fᵢ(x*) < 0 forces λᵢ* = 0, and any negative λᵢ* < 0 disqualifies the candidate branch.',
          visual: (
            <CheckQuestion
              scenario="A candidate primal–dual point (x*, λ*) for a convex minimization problem min f₀(x) s.t. g₁(x) ≤ 0, g₂(x) ≤ 0 satisfies stationarity ∇f₀(x*) + λ₁*∇g₁(x*) + λ₂*∇g₂(x*) = 0, with g₁(x*) = 0, g₂(x*) = −0.8, λ₁* = 2.4, and λ₂* = 0.3."
              prompt="Which KKT condition does this candidate point violate?"
              options={[
                {
                  id: 'a',
                  label: 'Primal Feasibility, because g₁(x*) = 0 is on the boundary',
                  detail: 'Boundary points g₁(x*) = 0 are primal feasible for inequality g₁(x) ≤ 0.',
                },
                {
                  id: 'b',
                  label: 'Dual Feasibility, because λ₁* > 1 is not normalized to a probability',
                  detail: 'Dual multipliers λᵢ ≥ 0 are unbounded above unless constrained by a specific problem.',
                },
                {
                  id: 'c',
                  label: 'Stationarity, because ∇f₀(x*) must vanish individually at x*',
                  detail: 'At a constrained boundary optimum, −∇f₀(x*) balances active constraint normals instead of vanishing.',
                },
                {
                  id: 'd',
                  label: 'Complementary Slackness, because g₂(x*) = −0.8 < 0 requires λ₂* = 0',
                  detail: 'λ₂*·g₂(x*) = (0.3)(−0.8) = −0.24 ≠ 0 violates λᵢ*gᵢ(x*) = 0.',
                },
              ]}
              correctId="d"
              explanation="Complementary slackness requires λᵢ* gᵢ(x*) = 0 for every inequality constraint. Because g₂(x*) = −0.8 is strictly negative (inactive), its dual price MUST be λ₂* = 0; having λ₂* = 0.3 yields λ₂*g₂(x*) = −0.24 ≠ 0, meaning x* is not KKT-optimal with these multipliers."
            />
          ),
          notes: (
            <>
              <p>
                In practice, a non-zero product <MathFormula tex="|\lambda_i g_i(x)|" /> directly measures the{' '}
                <strong>duality gap residual</strong> contributed by constraint <MathFormula tex="i" /> in primal–dual
                interior-point methods.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
