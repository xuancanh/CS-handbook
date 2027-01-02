import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

const STEIHAUG_CG_CODE = `def steihaug_cg(g, hess_vec, delta, tol=1e-4, max_iter=50):
    p = zeros_like(g)
    r = g.copy()                     # Initial residual r_0 = g + B p_0 = g
    d = -r.copy()                    # Initial CG search direction d_0 = -g
    if norm(r) < tol:
        return p

    for _ in range(max_iter):
        Bd = hess_vec(d)             # Matrix-free Hessian-vector product O(nnz)
        curv = dot(d, Bd)
        if curv <= 0.0:              # Negative/zero curvature -> ride d to boundary!
            tau = solve_ball_boundary_positive(p, d, delta)
            return p + tau * d

        alpha = dot(r, r) / curv
        p_next = p + alpha * d
        if norm(p_next) >= delta:    # Stepped outside trust ball -> clip to boundary!
            tau = solve_ball_boundary_positive(p, d, delta)
            return p + tau * d

        r_next = r + alpha * Bd
        if norm(r_next) <= min(0.5, sqrt(norm(g))) * norm(g):
            return p_next            # Superlinear Eisenstat-Walker stopping rule

        beta = dot(r_next, r_next) / dot(r, r)
        p, r, d = p_next, r_next, -r_next + beta * d
    return p`;

function FoggyMountainLeashSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Analogy of walking on a foggy mountain pass with a safety leash radius Delta_k that grows when the local bowl prediction matches reality and shrinks when it lies"
    >
      <defs>
        <marker id="fog-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fog-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Panel A: Foggy pass + safety leash */}
      <rect x="14" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        A. Foggy Mountain Pass + Safety Leash Δ_k
      </text>
      <text x="30" y="48" fontSize="8.8" fill="var(--text-muted)">
        Only trust the local quadratic bowl inside distance ‖p‖₂ ≤ Δ_k
      </text>
      {/* True curved terrain */}
      <path d="M 38 148 Q 130 58 214 114 T 376 78" fill="none" stroke="var(--border-strong)" strokeWidth="2.2" />
      {/* Local quadratic model (dashed) */}
      <path d="M 96 124 Q 178 158 260 112" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="5 3" />
      {/* Trust ball interval */}
      <rect x="128" y="64" width="108" height="96" rx="8" fill="var(--accent-soft)" fillOpacity="0.22" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="182" cy="96" r="4.5" fill="var(--accent)" />
      <text x="182" y="84" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        you (x_k)
      </text>
      <line x1="128" y1="150" x2="236" y2="150" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="182" y="164" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        safety leash width = 2Δ_k
      </text>
      <text x="207" y="180" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Solid = real terrain f(x) · Dashed = local bowl model m_k(p)
      </text>

      {/* Panel B: Feedback loop on rho_k */}
      <rect x="420" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        B. Reality Check: Gain Ratio ρ_k = actual / predicted
      </text>
      <text x="436" y="48" fontSize="8.8" fill="var(--text-muted)">
        Compare how far you really dropped vs. what the bowl promised
      </text>

      <rect x="440" y="62" width="166" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="523" y="81" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ρ_k &gt; 0.75 (Good map!)
      </text>
      <text x="523" y="99" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Accept step &amp; grow leash 2Δ_k
      </text>

      <rect x="620" y="62" width="166" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="703" y="81" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ρ_k &lt; 0.25 (Model lied!)
      </text>
      <text x="703" y="99" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Shrink leash to 0.25Δ_k
      </text>

      <rect x="440" y="124" width="346" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
      <text x="613" y="143" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        0.25 ≤ ρ_k ≤ 0.75 (Decent enough!)
      </text>
      <text x="613" y="159" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Keep the step, leave leash radius Δ_k unchanged
      </text>
    </svg>
  );
}

function LineSearchVsTrustRegionSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of line-search failure when the Hessian is indefinite versus trust-region model minimization inside a ball of radius Delta"
    >
      <defs>
        <marker id="tr-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="tr-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Line-Search Trap: Indefinite Hessian B_k ⊁ 0
      </text>
      <text x="30" y="48" fontSize="8.8" fill="var(--text-muted)">
        Picks p = −B_k⁻¹g_k first, then searches αp — fails if gᵀp &gt; 0!
      </text>
      <path d="M 54 156 Q 207 62 360 156" fill="none" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="207" cy="109" r="5" fill="var(--warn)" />
      <text x="207" y="96" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Saddle (λ_min &lt; 0)
      </text>
      <circle cx="140" cy="134" r="4.5" fill="var(--accent)" />
      <text x="128" y="148" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        x_k
      </text>
      <line x1="140" y1="134" x2="196" y2="113" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#tr-arr-danger)" />
      <text x="218" y="138" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        −B_k⁻¹g_k climbs uphill!
      </text>
      <text x="207" y="182" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Or explodes ‖p‖ → ∞ when λ_min(B_k) ≈ 0!
      </text>

      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Trust-Region Ball: Pick Step Inside ‖p‖ ≤ Δ_k
      </text>
      <text x="436" y="48" fontSize="8.8" fill="var(--text-muted)">
        Caps step length first via Δ_k, then adapts Δ_k from ρ_k
      </text>
      <circle cx="576" cy="126" r="48" fill="var(--ok-soft)" fillOpacity="0.3" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="576" cy="126" r="4.5" fill="var(--accent)" />
      <text x="564" y="130" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        x_k
      </text>
      <line x1="576" y1="126" x2="616" y2="98" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#tr-arr-ok)" />
      <circle cx="662" cy="84" r="4.8" fill="var(--ok)" />
      <text x="672" y="88" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Basin x*
      </text>
      <text x="646" y="136" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Radius Δ_k
      </text>
      <text x="613" y="182" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        ρ_k = actual / predicted drop adapts Δ_k cleanly!
      </text>
    </svg>
  );
}

function SubspaceTiersSvg() {
  return (
    <svg
      viewBox="0 0 820 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three escalating tiers of practical Trust-Region Subproblem solvers: Cauchy Point, Powell Dogleg, and Steihaug-CG"
    >
      <rect x="14" y="10" width="252" height="136" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="140" y="34" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Tier 1 · Cauchy Point
      </text>
      <text x="140" y="54" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cost: 1 Hv · O(d)
      </text>
      <text x="140" y="76" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Minimize model along −g_k only
      </text>
      <text x="140" y="96" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
        Handles indefinite B_k safely,
      </text>
      <text x="140" y="110" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
        but zig-zags in narrow valleys.
      </text>
      <text x="140" y="132" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Global convergence benchmark
      </text>

      <rect x="284" y="10" width="252" height="136" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Tier 2 · Powell Dogleg
      </text>
      <text x="410" y="54" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cost: 1 Cholesky · B_k ≻ 0
      </text>
      <text x="410" y="76" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        2-leg arc: 0 → p^U → −B_k⁻¹g_k
      </text>
      <text x="410" y="96" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
        Fast &amp; tuning-free for PD models,
      </text>
      <text x="410" y="110" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
        requires B_k ≻ 0 (e.g., GN / BFGS).
      </text>
      <text x="410" y="132" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Ceres / dense small-to-medium
      </text>

      <rect x="554" y="10" width="252" height="136" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="680" y="34" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Tier 3 · Steihaug–CG
      </text>
      <text x="680" y="54" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cost: k Hv · O(k · nnz)
      </text>
      <text x="680" y="76" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Matrix-free Krylov + boundary exit
      </text>
      <text x="680" y="96" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
        Rides dᵀBd ≤ 0 to ‖p‖ = Δ_k;
      </text>
      <text x="680" y="110" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
        never stores or factors B_k!
      </text>
      <text x="680" y="132" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Large-scale &amp; indefinite TRS
      </text>
    </svg>
  );
}

function CauchyDoglegSteihaugSvg() {
  return (
    <svg
      viewBox="0 0 820 204"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Geometry of Cauchy point, Powell Dogleg piecewise linear arc, and Steihaug-CG matrix-free negative curvature exit inside ball radius Delta"
    >
      <defs>
        <marker id="cd-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="cd-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="386" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Cauchy Point vs. Powell Dogleg (B_k ≻ 0)
      </text>
      <circle cx="176" cy="116" r="62" fill="var(--accent-soft)" fillOpacity="0.2" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="176" cy="116" r="4" fill="var(--text)" />
      <text x="168" y="112" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">0</text>
      <line x1="176" y1="116" x2="212" y2="104" stroke="var(--warn)" strokeWidth="2.3" markerEnd="url(#cd-arr-warn)" />
      <circle cx="212" cy="104" r="4" fill="var(--warn)" />
      <text x="220" y="96" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">p^U (Cauchy)</text>
      <circle cx="272" cy="156" r="4.5" fill="var(--purple)" />
      <text x="280" y="160" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--purple)">p^B = −B⁻¹g</text>
      <line x1="212" y1="104" x2="272" y2="156" stroke="var(--purple)" strokeWidth="1.3" strokeDasharray="3 3" />
      <line x1="212" y1="104" x2="233" y2="123" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#cd-arr-ok)" />
      <text x="242" y="128" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">p_DL</text>
      <text x="207" y="185" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Piecewise leg 0 → p^U → p^B approximates exact TRS curve
      </text>

      <rect x="420" y="10" width="386" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="10.6" fontWeight="700" fill="var(--teal)">
        B. Steihaug–CG: Matrix-Free Krylov + Neg. Curv.
      </text>
      <rect x="444" y="54" width="338" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="613" y="75" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Only needs B·d products (O(nnz) — never factors B!)
      </text>
      <rect x="444" y="96" width="338" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
      <text x="613" y="117" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        2. If dᵀBd ≤ 0: stop CG &amp; ride d to ‖p + τd‖ = Δ_k
      </text>
      <rect x="444" y="138" width="338" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="613" y="159" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Guarantees ≥ Cauchy drop ⇒ global + superlinear!
      </text>
    </svg>
  );
}

export const trustRegionAndSelfConcordantNewtonTopic: Topic = {
  id: 'trust-region-and-self-concordant-newton',
  number: '7.1',
  title: 'Trust-Region Geometry, Self-Concordant Newton & Truncated Krylov',
  summary:
    'Why line-search Newton fails on indefinite or near-singular Hessians, Nesterov–Nemirovski Self-Concordant Newton affine invariance, exact Trust-Region Subproblem (TRS) KKT optimality and hard-case eigenvalues, and matrix-free Cauchy, Powell Dogleg, and Steihaug–CG methods.',
  status: 'ready',
  sections: [
    {
      id: 'trust-region-subproblem-and-self-concordance',
      number: '7.1.1',
      title: 'Trust-Region Subproblems, Hard-Case Eigenvalues & Self-Concordant Newton',
      depth: 'concept',
      summary:
        'Replacing brittle line search with quadratic model trust balls ‖p‖₂ ≤ Δ_k, deriving Nesterov–Nemirovski Self-Concordant affine invariance, and characterizing exact TRS optimality including the hard-case eigenvalue condition.',
      prerequisites: ['optim-04-gradients-linesearch', 'optim-03-kkt-sgd'],
      terms: [
        'Trust-Region Method',
        'Gain Ratio (ρ_k)',
        'Self-Concordant Function',
        'Newton Decrement',
        'Trust-Region Subproblem (TRS)',
        'Hard Case (Trust-Region)',
      ],
      slides: [
        {
          id: 'fog-leash-trust-region-primer',
          title: 'Walking a Foggy Mountain Pass with a Safety Leash (Vocabulary Primer)',
          subtitle: 'Before touching any equations: the everyday intuition behind trust regions, gain ratios, and coordinate-free Newton',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'A trust-region optimizer fits a simple local bowl around you, refuses to step outside a safety-leash radius Δ_k, and resizes that leash after checking whether your real drop matched the bowl’s promise.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FoggyMountainLeashSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Plain-English Trust-Region Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>Trust region <MathFormula tex="\Delta_k" />:</strong> the &ldquo;safety leash&rdquo;
                        radius around your current spot <MathFormula tex="x_k" /> where you trust the local quadratic bowl{' '}
                        <MathFormula tex="m_k(p)" />.
                      </li>
                      <li>
                        <strong>Gain ratio <MathFormula tex="\rho_k" />:</strong> actual drop divided by predicted drop
                        — measures how honest your local bowl was.
                      </li>
                      <li>
                        <strong>Indefinite Hessian:</strong> local curvature that bends <em>up</em> like a bowl in one
                        direction and <em>down</em> like a Pringle saddle in another (mixed positive and negative
                        eigenvalues).
                      </li>
                      <li>
                        <strong>TRS (Trust-Region Subproblem):</strong> picking the lowest point of the local quadratic
                        bowl <em>without</em> stepping past the leash <MathFormula tex="\|p\|_2 \le \Delta_k" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Hard Case &amp; Self-Concordance Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>Hard case:</strong> a rare symmetric ridge where the slope points purely perpendicular to
                        the steepest downward saddle curve, so you must nudge yourself along that curve to reach the
                        leash boundary.
                      </li>
                      <li>
                        <strong>Self-concordant function:</strong> a smooth convex function (like a log-barrier{' '}
                        <MathFormula tex="-\log x" />) whose 3rd derivative is bounded by its own curvature, so Newton
                        works without knowing problem-specific constants.
                      </li>
                      <li>
                        <strong>Newton decrement <MathFormula tex="\lambda(x)" />:</strong> the length of the Newton
                        step measured in the function&rsquo;s own curvature ruler — small <MathFormula tex="\lambda(x)" />{' '}
                        means you are right next to the bottom.
                      </li>
                      <li>
                        <strong>Affine invariance:</strong> stretching or rotating coordinates (e.g., meters{' '}
                        <MathFormula tex="\to" /> millimeters) leaves every Newton step and <MathFormula tex="\lambda(x)" />{' '}
                        unchanged.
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
                Think of walking down a steep, fog-covered mountain pass with a dog leash of length{' '}
                <MathFormula tex="\Delta_k" />. You cannot see the whole mountain, so you sketch a quick parabolic bowl
                matching the slope and bend right under your boots. You already know that parabola is only reliable
                nearby—step too far and the real cliff drops away or shoots upward. So you commit to a simple rule:
                <strong> never step farther than your leash <MathFormula tex="\Delta_k" />.</strong>
              </p>
              <p>
                Look at <strong>Panel B</strong> above for the feedback loop that makes this magical. After taking the
                best step inside the leash, you compare two numbers: how much height you <em>actually</em> lost versus
                how much the sketched bowl <em>predicted</em> you would lose. Their ratio is the{' '}
                <strong>gain ratio</strong> <MathFormula tex="\rho_k" />. If <MathFormula tex="\rho_k &gt; 0.75" />,
                your bowl nailed reality—take the step and double your leash! If <MathFormula tex="\rho_k &lt; 0.25" />,
                the real ground bent away from your sketch—shrink the leash to a quarter of its length so your next
                bowl stays honest.
              </p>
              <p>
                Quick inline refresher before we dive in: a <strong>Hessian</strong> <MathFormula tex="H = \nabla^2 f" />{' '}
                is the symmetric matrix of second derivatives measuring curvature in every direction. Its eigenvalues{' '}
                <MathFormula tex="\lambda_i" /> tell you the bend along each principal axis: all{' '}
                <MathFormula tex="\lambda_i &gt; 0" /> means a bowl (positive definite, PD); any{' '}
                <MathFormula tex="\lambda_i &lt; 0" /> means a saddle or dome (indefinite). The two vocabulary cards on
                canvas define every technical term we will use in Section 7.1.1.
              </p>
            </>
          ),
        },
        {
          id: 'line-search-failure-vs-trust-region',
          title: 'When Line Search Breaks: Indefinite Hessians vs. Trust-Region Balls',
          subtitle:
            'Why computing direction −B_k⁻¹g_k before choosing step length fails at saddles—and how trusting a local quadratic model inside ‖p‖₂ ≤ Δ_k fixes both direction and scale simultaneously',
          tag: 'Basics · Trust-Region Intuition',
          fragments: 2,
          takeaway:
            'Line search fixes direction first and shrinks α; Trust-Region fixes step radius Δ_k first and bends the quadratic minimizer from Newton toward steepest descent whenever B_k is indefinite or ill-conditioned.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LineSearchVsTrustRegionSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Hand-Traceable Indefinite Line-Search Failure
                    </div>
                    <MathFormula
                      tex="f(x_1, x_2) = \tfrac{1}{2}x_1^2 - \tfrac{1}{2}x_2^2 + \tfrac{1}{8}x_2^4, \quad x_0 = (0.20, 0.35)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="g_0 = (0.20, -0.329)" /> and{' '}
                      <MathFormula tex="H_0 = \mathrm{diag}(1.0, -0.816)" />. Pure Newton gives{' '}
                      <MathFormula tex="p_N = -H_0^{-1}g_0 = (-0.20, -0.403)" />, yielding{' '}
                      <MathFormula tex="g_0^T p_N = +0.092 &gt; 0" />—moving <strong>uphill</strong> toward the saddle!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Trust-Region Model &amp; Gain Ratio ρ_k
                    </div>
                    <MathFormula
                      tex="\min_{\|p\|_2 \le \Delta_k} m_k(p) = f_k + g_k^T p + \tfrac{1}{2} p^T B_k p, \quad \rho_k = \frac{f(x_k) - f(x_k + p_k)}{m_k(0) - m_k(p_k)}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="\rho_k &lt; 0.25" />, shrink{' '}
                      <MathFormula tex="\Delta_{k+1} = 0.25\Delta_k" /> (model lied!). If{' '}
                      <MathFormula tex="\rho_k &gt; 0.75" /> and <MathFormula tex="\|p_k\| = \Delta_k" />, expand{' '}
                      <MathFormula tex="\Delta_{k+1} = \min(2\Delta_k, \Delta_{\max})" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is the core mental flip between Chapter 1&rsquo;s <strong>line search</strong> and{' '}
                <strong>trust-region</strong> methods. In Armijo/Wolfe line search (where you test whether{' '}
                <MathFormula tex="f(x_k + \alpha p_k)" /> drops enough relative to the slope{' '}
                <MathFormula tex="g_k^T p_k" />), you <em>lock in the direction <MathFormula tex="p_k" /> first</em>{' '}
                and only shrink the step length <MathFormula tex="\alpha \in (0, 1]" />. That works beautifully as long
                as <MathFormula tex="p_k" /> points downhill (<MathFormula tex="g_k^T p_k &lt; 0" />).
              </p>
              <p>
                <strong>Look at Panel A above:</strong> the moment the Hessian <MathFormula tex="B_k" /> turns indefinite
                (has a negative eigenvalue <MathFormula tex="\lambda_{\min} &lt; 0" />), pure Newton&rsquo;s formula{' '}
                <MathFormula tex="p_N = -B_k^{-1} g_k" /> flips signs along that downward axis. It does not just pick
                a slightly too-long step—it points straight <strong>uphill toward the saddle!</strong> Shrinking{' '}
                <MathFormula tex="\alpha" /> to <MathFormula tex="10^{-9}" /> along an uphill arrow still goes uphill,
                so Armijo line search stalls completely. Check Card 1&rsquo;s numbers:{' '}
                <MathFormula tex="g_0^T p_N = (0.20)(-0.20) + (-0.329)(-0.403) = -0.040 + 0.132 = +0.092 &gt; 0" />!
              </p>
              <p>
                <strong>Now look at Panel B:</strong> trust-region flips the order of decisions. You fix the leash
                radius <MathFormula tex="\Delta_k" /> <em>first</em>, and minimize the quadratic model{' '}
                <MathFormula tex="m_k(p)" /> inside the ball <MathFormula tex="\|p\|_2 \le \Delta_k" />. Changing{' '}
                <MathFormula tex="\Delta_k" /> smoothly bends the step direction from steepest descent (tiny{' '}
                <MathFormula tex="\Delta_k" />) toward the full Newton step (large <MathFormula tex="\Delta_k" />), and
                it remains well-defined even when <MathFormula tex="B_k" /> is singular or indefinite—because the ball
                keeps the minimizer finite! Note we also reject the step if <MathFormula tex="\rho_k \le \eta" />{' '}
                (commonly <MathFormula tex="\eta = 0.0\text{–}0.1" /> or <MathFormula tex="0.25" /> in simple textbook
                loops like our lab).
              </p>
            </>
          ),
          references: [
            {
              label: 'Numerical Optimization (Chapter 4: Trust-Region Methods)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'worked-2d-saddle-and-self-concordant-check',
          title: 'Two Tiny Hand-Traceable Examples: 2D Saddle & Self-Concordant Log-Barrier',
          subtitle: 'Verify trust-region escape on x² − y² and affine invariance of −log(x) with elementary arithmetic',
          tag: 'Worked Trace · Hand Arithmetic',
          fragments: 2,
          takeaway:
            'On f(x, y) = x² − y², trust region inside ‖p‖ ≤ 1 drops from 0 to −1 with ρ = 1.0 even when pure Newton freezes at (0, 0). For −log(x), |f‴| = 2(f″)^{3/2} holds with exact equality and λ(x) = 1.0 stays identical after rescaling x = 100y.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    1. 2D Saddle: f(x, y) = x² − y² (Leash Δ = 1)
                  </div>
                  <MathFormula tex="g(x,y) = (2x, -2y), \quad H = \mathrm{diag}(2, -2)" display />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
                    <div>
                      <strong>Case A — At the saddle <MathFormula tex="(0, 0)" />:</strong>{' '}
                      <MathFormula tex="g = (0, 0)" />, so pure Newton returns{' '}
                      <MathFormula tex="p_N = (0, 0)" /> and freezes forever! Trust region minimizes{' '}
                      <MathFormula tex="p_1^2 - p_2^2" /> over <MathFormula tex="p_1^2 + p_2^2 \le 1" />, picking{' '}
                      <MathFormula tex="p^* = (0, \pm 1)" />. Real drop = <MathFormula tex="0 - (-1) = 1" />, predicted
                      drop = <MathFormula tex="1" /> ⇒ <MathFormula tex="\rho_k = 1.0" /> (exact!).
                    </div>
                    <div>
                      <strong>Case B — Off-center <MathFormula tex="(0.5, 0.25)" />:</strong>{' '}
                      <MathFormula tex="f = 0.1875" />, <MathFormula tex="g = (1, -0.5)" />. Pure Newton gives{' '}
                      <MathFormula tex="p_N = (-0.5, -0.25)" />, landing <em>straight back on the saddle</em>{' '}
                      <MathFormula tex="(0, 0)" />! Trust region (<MathFormula tex="\Delta = 1" />) shifts{' '}
                      <MathFormula tex="\lambda = 2.513" /> to pick <MathFormula tex="p^* = (-0.222, +0.975)" />,
                      plunging to <MathFormula tex="f = -1.424" /> (a drop of <strong>1.611</strong>!).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    2. 1D Log-Barrier: f(x) = −log(x) &amp; x = 100y
                  </div>
                  <MathFormula tex="f'(x) = -\tfrac{1}{x}, \;\; f''(x) = \tfrac{1}{x^2}, \;\; f'''(x) = -\tfrac{2}{x^3}" display />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
                    <div>
                      <strong>Self-concordance check:</strong>{' '}
                      <MathFormula tex="|f'''(x)| = \tfrac{2}{x^3} = 2\big(\tfrac{1}{x^2}\big)^{3/2} = 2\,f''(x)^{3/2}" />!
                      Holds with <strong>exact equality</strong> for every <MathFormula tex="x &gt; 0" /> (e.g., at{' '}
                      <MathFormula tex="x = 0.5" />: both sides equal <MathFormula tex="16" />; at{' '}
                      <MathFormula tex="x = 2" />: both sides equal <MathFormula tex="0.25" />).
                    </div>
                    <div>
                      <strong>Affine invariance check (<MathFormula tex="x = 100y" />):</strong> define{' '}
                      <MathFormula tex="g(y) = f(100y) = -\log(100y)" />. At <MathFormula tex="x = 0.5" /> (so{' '}
                      <MathFormula tex="y = 0.005" />):
                      <ul style={{ margin: '0.2rem 0 0', paddingLeft: '1.1rem' }}>
                        <li>
                          In <MathFormula tex="x" />: <MathFormula tex="f' = -2,\; f'' = 4 \implies \lambda(x) = |-2|/\sqrt{4} = 1.0" />.
                        </li>
                        <li>
                          In <MathFormula tex="y" />: <MathFormula tex="g' = -200,\; g'' = 40{,}000 \implies \lambda(y) = |-200|/\sqrt{40{,}000} = 1.0" />!
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both cards with pen and paper once—it makes the rest of the chapter click permanently!
              </p>
              <p>
                <strong>Card 1 (2D saddle):</strong> Notice how forgiving a quadratic objective is for checking{' '}
                <MathFormula tex="\rho_k" />: because <MathFormula tex="f(x, y) = x^2 - y^2" /> is already an exact
                quadratic, the local model <MathFormula tex="m_k(p)" /> matches <MathFormula tex="f(x_k + p)" /> to
                infinite precision, so <MathFormula tex="\rho_k = 1.0" /> always! At <MathFormula tex="(0, 0)" />, the
                gradient is zero, so any slope-only method (Gradient Descent or pure Newton) freezes dead on the
                mountain pass. Because the trust-region subproblem minimizes the <em>quadratic term</em>{' '}
                <MathFormula tex="p_1^2 - p_2^2" /> inside <MathFormula tex="\|p\|_2 \le 1" />, it happily slides right
                off the pass along <MathFormula tex="(0, \pm 1)" />. And at <MathFormula tex="(0.5, 0.25)" />, pure
                Newton actively walks <em>toward</em> the saddle because <MathFormula tex="H" /> flips the sign of{' '}
                <MathFormula tex="p_y" />!
              </p>
              <p>
                <strong>Card 2 (Log-barrier):</strong> Notice the magic constant <MathFormula tex="2" /> in Nesterov
                and Nemirovski&rsquo;s definition <MathFormula tex="|f'''(x)| \le 2\,f''(x)^{3/2}" />: it was chosen
                specifically so the natural logarithm barrier <MathFormula tex="-\log(x)" /> satisfies it with exact
                equality! And look at what happened when we rescaled units by <MathFormula tex="100\times" /> (like
                switching from meters to centimeters): the raw gradient exploded from <MathFormula tex="-2" /> to{' '}
                <MathFormula tex="-200" /> (destroying any fixed-step Gradient Descent!), and the curvature exploded
                from <MathFormula tex="4" /> to <MathFormula tex="40{,}000" />, yet the factor of{' '}
                <MathFormula tex="100" /> canceled completely inside{' '}
                <MathFormula tex="\lambda = |g'|/\sqrt{g''} = 200/200 = 1.0" />!
              </p>
            </>
          ),
        },
        {
          id: 'self-concordant-newton-theory',
          title: 'Nesterov–Nemirovski Self-Concordant Newton & Affine Invariance',
          subtitle:
            'Why classical Newton convergence depends on unknown Lipschitz constants—and how Self-Concordance yields coordinate-free universal bounds',
          tag: 'Formal Theory · Self-Concordance',
          fragments: 2,
          takeaway:
            'Self-concordance bounds |f‴(x)[h,h,h]| ≤ 2(f″(x)[h,h])^{3/2}, making Newton’s method affine-invariant and giving an exact universal quadratic-convergence threshold λ(x) ≤ 1/4.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Nesterov–Nemirovski Self-Concordance &amp; Newton Decrement λ(x)
                </div>
                <MathFormula
                  tex="\big|f'''(x)[h, h, h]\big| \;\le\; 2\,\big(h^T \nabla^2 f(x) h\big)^{3/2}, \qquad \lambda(x) \;=\; \sqrt{\nabla f(x)^T \big(\nabla^2 f(x)\big)^{-1} \nabla f(x)}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Both the third-derivative inequality and the <strong>Newton decrement</strong>{' '}
                  <MathFormula tex="\lambda(x) = \|p_N\|_{\nabla^2 f(x)}" /> are completely{' '}
                  <strong>affine-invariant</strong>: replacing <MathFormula tex="x \mapsto Ay + b" /> leaves every
                  Newton iterate and <MathFormula tex="\lambda(x)" /> unchanged—even on ill-conditioned{' '}
                  <MathFormula tex="\kappa = 10^{12}" /> log-barriers!
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Damped Phase (λ(x) &gt; η ≈ 1/4)
                    </div>
                    <MathFormula
                      tex="x_{k+1} = x_k - \frac{1}{1 + \lambda(x_k)}\big(\nabla^2 f(x_k)\big)^{-1}\nabla f(x_k)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Guarantees a universal per-step objective drop{' '}
                      <MathFormula tex="f(x_{k+1}) \le f(x_k) - (\lambda - \ln(1 + \lambda))" /> without needing any
                      line search or Lipschitz constant <MathFormula tex="L" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Quadratic Phase (λ(x) ≤ 1/4)
                    </div>
                    <MathFormula
                      tex="\alpha_k = 1 \implies \lambda(x_{k+1}) \le 2\,\lambda(x_k)^2, \quad f(x_k) - f^* \le \lambda(x_k)^2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Once <MathFormula tex="\lambda(x_k) \le 1/4" />, pure unit Newton steps converge quadratically:
                      <MathFormula tex="5\text{–}6" /> steps suffice to hit machine precision{' '}
                      <MathFormula tex="10^{-15}" /> (the engine behind Interior-Point Method barriers{' '}
                      <MathFormula tex="-\sum \ln x_i" />!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Now generalize the 1D <MathFormula tex="-\log(x)" /> check you just did to <MathFormula tex="d" />{' '}
                dimensions. Why does a coordinate stretch <MathFormula tex="x \mapsto Ay + b" /> (for any invertible
                matrix <MathFormula tex="A" />) ruin fixed-step Gradient Descent yet leave Newton&rsquo;s method
                untouched? By the chain rule, the gradient transforms as <MathFormula tex="A^T \nabla f" /> and the
                Hessian transforms as <MathFormula tex="A^T \nabla^2 f A" />. When you form the Newton step{' '}
                <MathFormula tex="(\nabla^2 f)^{-1}\nabla f" />, the <MathFormula tex="A^T" /> cancels out, and the
                remaining <MathFormula tex="A^{-1}" /> simply maps the step back into the original <MathFormula tex="x" />
                -coordinates!
              </p>
              <p>
                The two phases above turn that invariance into a complete, constant-free algorithm. While{' '}
                <MathFormula tex="\lambda(x_k) &gt; 1/4" /> (Card 1), you are still far from the bottom, so you damp
                the step by <MathFormula tex="1/(1 + \lambda(x_k))" /> and earn a guaranteed drop of at least{' '}
                <MathFormula tex="\lambda - \ln(1 + \lambda)" /> every single iteration—no Armijo backtracking needed!
                The moment <MathFormula tex="\lambda(x_k) \le 1/4" /> (Card 2), you switch to full unit steps{' '}
                <MathFormula tex="\alpha_k = 1" />, and the error squares each iteration (<MathFormula tex="10^{-2} \to 10^{-4} \to 10^{-8} \to 10^{-16}" />).
              </p>
              <p>
                Quick reminder on <strong>Interior-Point Methods (IPMs)</strong>: to enforce inequalities{' '}
                <MathFormula tex="x_i &gt; 0" />, IPMs add a smooth barrier wall <MathFormula tex="-\sum \ln x_i" />
                whose steepness grows as you approach the boundary. Because a sum of self-concordant functions is still
                self-concordant, Newton marches down the central path in a provably polynomial number of steps—even
                when the Hessian condition number <MathFormula tex="\kappa" /> exceeds <MathFormula tex="10^{12}" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'Interior-Point Polynomial Algorithms in Convex Programming',
              authors: 'Nesterov, Y. & Nemirovski, A.',
              venue: 'SIAM Studies in Applied Mathematics',
              year: 1994,
            },
          ],
        },
        {
          id: 'trs-exact-optimality-hard-case',
          title: 'Exact Trust-Region Optimality (Moré–Sorensen) & The Hard Case',
          subtitle:
            'Necessary and sufficient global optimality conditions for a potentially non-convex quadratic inside ‖p‖₂ ≤ Δ_k',
          tag: 'Formal Theory · TRS KKT & Eigenvalues',
          fragments: 1,
          takeaway:
            'Remarkably, even when B_k is indefinite (non-convex!), p* is a global TRS minimizer iff (B_k + λI)p* = −g_k with B_k + λI ≽ 0, λ ≥ 0, and λ(Δ_k − ‖p*‖₂) = 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Exact Global Optimality of the Trust-Region Subproblem (TRS)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Necessary & sufficient conditions (Gay 1981 / Sorensen 1982)',
                    tex: '(B_k + \\lambda I)\\,p^* = -g_k, \\qquad B_k + \\lambda I \\succeq 0, \\qquad \\lambda \\ge 0, \\qquad \\lambda(\\Delta_k - \\|p^*\\|_2) = 0',
                    note: 'Despite non-convexity when λ_min(B_k) < 0, strong duality holds for a single quadratic ball constraint! Shifting B_k + λI ≽ 0 guarantees convexity of the shifted Lagrangian.',
                  },
                  {
                    label: 'Easy Case: g_k has nonzero projection onto v_min',
                    tex: 'p(\\lambda) = -\\sum_{j=1}^d \\frac{v_j^T g_k}{\\lambda_j + \\lambda} v_j \\;\\xrightarrow{\\lambda \\to -\\lambda_1^+}\\; \\infty \\implies \\exists!\\, \\lambda^* > \\max(0, -\\lambda_1) : \\|p(\\lambda^*)\\|_2 = \\Delta_k',
                    note: 'Whenever v₁ᵀg_k ≠ 0, ‖p(λ)‖₂ blows up to ∞ as λ approaches −λ₁ from above, so 1D secular root-finding finds λ* in 3–5 Newton steps.',
                  },
                  {
                    label: 'Hard Case: g_k ⊥ v_min (orthogonal to minimum eigenspace)',
                    tex: 'v_1^T g_k = 0 \\;\\text{ and }\\; \\Big\\|\\sum_{\\lambda_j > \\lambda_1} \\frac{v_j^T g_k}{\\lambda_j - \\lambda_1} v_j\\Big\\|_2 < \\Delta_k \\implies \\lambda^* = -\\lambda_1, \\quad p^* = p_\\parallel + \\alpha v_1',
                    note: 'Because v₁ᵀg_k = 0, p(λ) stays strictly inside the ball as λ → −λ₁! You must add α v₁ along the nullspace of (B_k − λ₁I) so ‖p*‖₂ = Δ_k!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    Why the Hard Case Matters Physically
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    At a symmetric ridge where <MathFormula tex="g_k" /> happens to lie purely perpendicular to the
                    downward saddle eigenvector <MathFormula tex="v_1" /> (for example <MathFormula tex="g_k = (2, 0)" />{' '}
                    on <MathFormula tex="B_k = \mathrm{diag}(4, -1)" /> with <MathFormula tex="\Delta_k = 1.0" />),
                    ignoring <MathFormula tex="v_1" /> gives <MathFormula tex="p = (-0.4, 0)" /> inside the ball—missing
                    the free <MathFormula tex="-\frac{1}{2}\alpha^2" /> drop gained by adding{' '}
                    <MathFormula tex="\alpha v_1 = (0, \pm\sqrt{1 - 0.16})" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Quick inline reminder on <strong>KKT conditions</strong>: for a constrained problem with inequality{' '}
                <MathFormula tex="\frac{1}{2}(\|p\|_2^2 - \Delta_k^2) \le 0" />, optimality pairs stationarity{' '}
                <MathFormula tex="(B_k + \lambda I)p^* = -g_k" /> with dual feasibility <MathFormula tex="\lambda \ge 0" />{' '}
                and complementary slackness <MathFormula tex="\lambda(\Delta_k - \|p^*\|_2) = 0" /> (meaning either the
                step sits strictly inside the leash with <MathFormula tex="\lambda = 0" />, or it hits the leash wall
                with <MathFormula tex="\|p^*\|_2 = \Delta_k" />).
              </p>
              <p>
                What makes the TRS theorem so remarkable is the extra condition{' '}
                <MathFormula tex="B_k + \lambda I \succeq 0" /> (all shifted eigenvalues <MathFormula tex="\ge 0" />).
                Most non-convex quadratic programs are NP-hard, yet a quadratic over a single Euclidean ball has{' '}
                <strong>zero duality gap</strong> (via the S-lemma). If we shift <MathFormula tex="B_k" /> up by{' '}
                <MathFormula tex="\lambda I" /> until it becomes positive semidefinite, we turn a scary saddle into a
                convex bowl whose global minimizer hits the exact same point on the sphere!
              </p>
              <p>
                In the <strong>Easy Case</strong> (step 2), the gradient has a nonzero component along the most negative
                eigenvector <MathFormula tex="v_1" />, so <MathFormula tex="\|p(\lambda)\|_2" /> grows smoothly to{' '}
                <MathFormula tex="\infty" /> as <MathFormula tex="\lambda \to -\lambda_1^+" />—meaning a 1D root finder
                always crosses <MathFormula tex="\Delta_k" /> in 3–5 Cholesky sweeps (Moré–Sorensen). In the{' '}
                <strong>Hard Case</strong> (step 3), <MathFormula tex="v_1^T g_k = 0" /> kills that blowing-up term, so
                we pin <MathFormula tex="\lambda^* = -\lambda_1" /> and manually slide along <MathFormula tex="v_1" /> to
                the boundary to harvest the extra downward curve!
              </p>
            </>
          ),
          references: [
            {
              label: 'Computing a Trust Region Step',
              authors: 'Moré, J. J. & Sorensen, D. C.',
              venue: 'SIAM Journal on Scientific and Statistical Computing, 4(3), pp. 553–572',
              year: 1983,
            },
          ],
        },
        {
          id: 'check-trs-hard-case-self-concordant',
          title: 'Diagnostic Check: Self-Concordant Newton & TRS Hard Case',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'In the TRS Hard Case (v₁ᵀg_k = 0 and ‖p_∥‖₂ < Δ_k), optimality sets λ* = −λ₁ and augments p_∥ with αv₁ to reach the boundary ‖p*‖₂ = Δ_k and harvest negative curvature.',
          visual: (
            <CheckQuestion
              scenario="You are solving the Trust-Region Subproblem min_{‖p‖₂ ≤ Δ = 1.0} gᵀp + ½pᵀBp with g = (2, 0)ᵀ and indefinite Hessian B = diag(4, −1). Note that v_min = (0, 1)ᵀ satisfies v_minᵀ g = 0, and along x₁ at λ = −λ_min = 1 the orthogonal component gives p_∥ = (−2 / (4 + 1), 0)ᵀ = (−0.4, 0)ᵀ with ‖p_∥‖₂ = 0.4 < 1.0."
              prompt="Which step p* satisfies the exact Moré–Sorensen global optimality conditions for this Hard Case?"
              options={[
                {
                  id: 'a',
                  label: 'Keep λ = 0 and take the unconstrained inverse p = −B⁻¹g = (−0.5, 0)ᵀ since ‖p‖₂ = 0.5 < 1.0',
                  detail: 'At λ = 0, B + λI = diag(4, −1) is NOT positive semidefinite, violating B + λI ≽ 0; moving along x₂ lowers m(p) by −0.5x₂².',
                },
                {
                  id: 'b',
                  label: 'Shrink trust radius Δ to 0.4 so that p_∥ lies on the boundary and discard v_min',
                  detail: 'Shrinking Δ artificially discards available negative-curvature descent along v_min.',
                },
                {
                  id: 'c',
                  label: 'Set λ* = −λ_min = 1 (making B + λ*I = diag(5, 0) ≽ 0) and add α v_min = (0, ±√0.84)ᵀ so p* = (−0.4, ±0.917)ᵀ hits ‖p*‖₂ = 1.0',
                  detail: 'Exact Hard Case construction: B + λ*I ≽ 0, (B + λ*I)p* = −g, λ* > 0, and ‖p*‖₂ = √(0.16 + 0.84) = 1.0.',
                },
                {
                  id: 'd',
                  label: 'Reject the trust-region model because g ⊥ v_min implies the objective is locally flat',
                  detail: 'g ⊥ v_min only means linear slope along v_min is zero; quadratic curvature −1 along v_min still drops m(p)!',
                },
              ]}
              correctId="c"
              explanation="When v_minᵀ g = 0 and the shifted solution p_∥ at λ = −λ_min stays strictly inside the ball (‖p_∥‖₂ = 0.4 < Δ), we are in the TRS Hard Case. Adding α v_min (which lies in the nullspace of B − λ_min I) reaches the boundary ‖p*‖₂ = 1.0 and captures the full −½α² negative-curvature drop."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Check every single optimality condition on Option C:</strong> (1) Stationarity:{' '}
                <MathFormula tex="(B + 1\cdot I)p^* = \mathrm{diag}(5, 0)(-0.4, \pm\sqrt{0.84})^T = (-2, 0)^T = -g" />{' '}
                (exact match!). (2) Positive semidefiniteness: <MathFormula tex="\mathrm{diag}(5, 0) \succeq 0" />. (3)
                Dual feasibility &amp; complementarity: <MathFormula tex="\lambda^* = 1 &gt; 0" /> and{' '}
                <MathFormula tex="\|p^*\|_2 = \sqrt{0.16 + 0.84} = 1.0 = \Delta" />. And check the model drop:{' '}
                <MathFormula tex="m(-0.4, 0) = -0.80 + 0.32 = -0.48" />, whereas adding the nullspace slide gives{' '}
                <MathFormula tex="m(-0.4, \pm\sqrt{0.84}) = -0.48 - \frac{1}{2}(0.84) = -0.90" />—nearly{' '}
                <strong>double the drop</strong>!
              </p>
              <p>
                <strong>Why the three distractors fail:</strong> Option <strong>(a)</strong> looks tempting because{' '}
                <MathFormula tex="\|(-0.5, 0)\|_2 = 0.5 &lt; 1.0" />, but it fails{' '}
                <MathFormula tex="B + \lambda I \succeq 0" />: at <MathFormula tex="\lambda = 0" />, the second
                eigenvalue is still <MathFormula tex="-1" />, so <MathFormula tex="(-0.5, 0)" /> is a <em>saddle</em>{' '}
                of the local model, not a minimum. Option <strong>(b)</strong> throws away valid downward curvature just
                to avoid solving for <MathFormula tex="\alpha" />. Option <strong>(d)</strong> confuses zero{' '}
                <em>slope</em> (<MathFormula tex="g_2 = 0" />) with zero <em>curvature</em> (<MathFormula tex="B_{22} = -1" />):
                standing on top of a symmetric hill is flat underfoot, yet stepping sideways still drops steeply!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cauchy-dogleg-and-steihaug-cg',
      number: '7.1.2',
      title: 'Cauchy Point, Powell Dogleg & Steihaug–CG Truncated Newton',
      depth: 'mechanism',
      summary:
        'Practical O(d)–O(nnz) trust-region subproblem solvers: the Cauchy Point global convergence guarantee, Powell’s Dogleg piecewise trajectory for positive-definite models, Steihaug–Toint Truncated CG for matrix-free indefinite Hessians, and deep-net vs. sparse bundle-adjustment trade-offs.',
      prerequisites: ['trust-region-subproblem-and-self-concordance'],
      terms: [
        'Cauchy Point',
        'Powell Dogleg Method',
        'Steihaug–Toint Truncated Conjugate Gradient (Steihaug–CG)',
        'Eisenstat–Walker Inexact Newton',
        'Hessian-Vector Product (Hv)',
      ],
      slides: [
        {
          id: 'subspace-solvers-plain-english-primer',
          title: 'Why We Approximate the TRS: 3 Escalating Subspace Tiers',
          subtitle: 'Exact Moré–Sorensen costs O(d³) per Cholesky sweep—here is how real solvers keep trust regions fast at d = 10⁶+',
          tag: 'Intuition · Subspace Solvers',
          fragments: 1,
          takeaway:
            'You never need the exact TRS minimizer for global convergence: simply matching the cheap Cauchy Point guarantees ∇f → 0, while Dogleg and Steihaug–CG add curvature cheaply for superlinear speed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SubspaceTiersSvg />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Plain-English Vocabulary Primer (Section 7.1.2)
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                      <li>
                        <strong>Cauchy point (<MathFormula tex="p^C" />):</strong> the lowest spot on the local bowl
                        strictly along the steepest-downhill ray <MathFormula tex="-g_k" /> inside the leash. Super
                        cheap, sets the minimum quality bar!
                      </li>
                      <li>
                        <strong>Powell dogleg (<MathFormula tex="p_{\text{DL}}" />):</strong> a bent two-segment path
                        from origin <MathFormula tex="\to" /> Cauchy point <MathFormula tex="\to" /> full Newton point;
                        stops where the path hits the leash circle.
                      </li>
                      <li>
                        <strong>Hessian-vector product (<MathFormula tex="Hv" />):</strong> multiplying the curvature
                        matrix by a single vector <MathFormula tex="v" /> without ever writing down the giant{' '}
                        <MathFormula tex="d \times d" /> matrix <MathFormula tex="H" />.
                      </li>
                    </ul>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                      <li>
                        <strong>Steihaug–CG:</strong> runs Conjugate Gradient (CG) from <MathFormula tex="p_0 = 0" />{' '}
                        using only <MathFormula tex="Hv" /> calls, and exits straight to the leash wall if it hits
                        negative curvature (<MathFormula tex="d^T B d \le 0" />) or steps outside{' '}
                        <MathFormula tex="\Delta_k" />.
                      </li>
                      <li>
                        <strong>Eisenstat–Walker rule:</strong> stops CG early when you are far from the answer (no
                        point polishing a bad local sketch!) and tightens accuracy automatically near{' '}
                        <MathFormula tex="x^*" />.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you have <MathFormula tex="d = 500{,}000" /> variables. Moré–Sorensen&rsquo;s exact algorithm
                needs 3–5 full Cholesky factorizations of a <MathFormula tex="d \times d" /> matrix <em>per single
                outer step</em>—totally impossible! Fortunately, one of the best theorems in numerical optimization says
                you do <strong>not</strong> need the exact TRS minimizer to guarantee global convergence.
              </p>
              <p>
                Look at the three escalating tiers above. <strong>Tier 1 (Cauchy Point)</strong> only searches along
                the single steepest-descent ray <MathFormula tex="-g_k" />—it costs one matrix-vector product, and any
                solver that achieves at least a constant fraction of Cauchy&rsquo;s drop is mathematically guaranteed
                to converge to a stationary point (<MathFormula tex="\nabla f = 0" />). <strong>Tier 2 (Powell Dogleg)</strong>{' '}
                upgrades that ray to a bent two-segment path toward <MathFormula tex="-B_k^{-1}g_k" /> using just one
                Cholesky solve (when <MathFormula tex="B_k \succ 0" />). <strong>Tier 3 (Steihaug–CG)</strong> drops
                matrix factorizations entirely and uses Conjugate Gradient <MathFormula tex="Hv" /> products to handle
                huge <em>indefinite</em> Hessians effortlessly.
              </p>
            </>
          ),
        },
        {
          id: 'cauchy-point-and-powell-dogleg',
          title: 'Cauchy Point & Powell Dogleg: Cheap Subspace Approximations',
          subtitle:
            'Trading exact O(d³) Moré–Sorensen Cholesky sweeps for O(d) Cauchy guarantees and 1-factorization Dogleg arcs',
          tag: 'Mechanism · Cauchy & Dogleg',
          fragments: 2,
          takeaway:
            'Any TRS solver that beats the Cauchy Point inherits global convergence to ∇f = 0; Powell’s Dogleg bends from the Cauchy point toward −B_k⁻¹g_k in a single Cholesky solve when B_k ≻ 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CauchyDoglegSteihaugSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Closed-Form Cauchy Point p_k^C
                    </div>
                    <MathFormula
                      tex="p_k^C = -\tau_k \frac{\Delta_k}{\|g_k\|_2} g_k, \qquad \tau_k = \begin{cases} 1 & \text{if } g_k^T B_k g_k \le 0 \\ \min\!\left(1,\, \frac{\|g_k\|_2^3}{\Delta_k \, g_k^T B_k g_k}\right) & \text{otherwise} \end{cases}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Minimizes <MathFormula tex="m_k(p)" /> along <MathFormula tex="-g_k" /> inside{' '}
                      <MathFormula tex="\Delta_k" />. On <MathFormula tex="B = \mathrm{diag}(8, 1)" />,{' '}
                      <MathFormula tex="g = (2.4, 0.8)" />, <MathFormula tex="\Delta = 0.60" />:{' '}
                      <MathFormula tex="p^C = (-0.329, -0.110)" /> (drops model by <strong>0.438</strong>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Powell’s Dogleg Trajectory (B_k ≻ 0)
                    </div>
                    <MathFormula
                      tex="p^U = -\frac{g_k^T g_k}{g_k^T B_k g_k} g_k, \quad p^B = -B_k^{-1}g_k, \quad p(\tau) = p^U + (\tau - 1)(p^B - p^U)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      On the same problem, <MathFormula tex="p^B = (-0.30, -0.80)" /> sits outside{' '}
                      <MathFormula tex="\Delta = 0.60" />, so Dogleg intersects the circle at{' '}
                      <MathFormula tex="p_{\text{DL}} = (-0.312, -0.513)" />—dropping <MathFormula tex="m" /> by{' '}
                      <strong>0.638</strong> (<strong>99.4%</strong> of exact TRS drop 0.642!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the two concrete numbers in Cards 1 and 2 (they are the exact same numbers running inside the
                interactive lab later in this chapter!). For the narrow valley{' '}
                <MathFormula tex="B = \mathrm{diag}(8, 1)" /> with <MathFormula tex="g = (2.4, 0.8)" />, the Cauchy
                ray slams straight into the steep <MathFormula tex="x_1" /> wall and stops short at{' '}
                <MathFormula tex="\|p^C\|_2 = 0.347" />, even though our leash gives us room up to{' '}
                <MathFormula tex="0.60" />. That is why pure steepest descent zig-zags so painfully.
              </p>
              <p>
                <strong>Powell&rsquo;s Dogleg</strong> notices you already paid for one Cholesky solve to get the full
                Newton step <MathFormula tex="p^B = (-0.30, -0.80)" />. Because <MathFormula tex="p^B" /> is too long (
                <MathFormula tex="\|p^B\|_2 = 0.854 &gt; 0.60" />), Dogleg simply draws a straight segment from{' '}
                <MathFormula tex="p^U" /> to <MathFormula tex="p^B" /> and stops the instant that segment crosses the
                circle <MathFormula tex="\|p\|_2 = 0.60" />. Without a single extra matrix solve or{' '}
                <MathFormula tex="\lambda" /> root-finding loop, it captures <strong>99.4%</strong> of the exact
                Moré–Sorensen reduction! Just remember its one strict rule: <MathFormula tex="B_k" /> must be positive
                definite (<MathFormula tex="B_k \succ 0" />), so it is great for Gauss–Newton or BFGS, and unusable on
                indefinite saddle Hessians.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Hybrid Method for Nonlinear Equations (Powell Dogleg)',
              authors: 'Powell, M. J. D.',
              venue: 'Numerical Methods for Nonlinear Algebraic Equations, Gordon & Breach',
              year: 1970,
            },
          ],
        },
        {
          id: 'steihaug-cg-truncated-newton',
          title: 'Steihaug–CG Truncated Newton: Matrix-Free Krylov & Negative Curvature',
          subtitle:
            'Solving high-dimensional Trust-Region Subproblems using only Hessian-vector products Hv and clean negative-curvature exits',
          tag: 'Mechanism · Steihaug–CG',
          fragments: 1,
          takeaway:
            'Steihaug–CG starts at p₀ = 0 (so every CG step increases ‖p‖ monotonically and decreases m_k(p)), exiting to the ball boundary whenever dᵀBd ≤ 0 or ‖p‖ ≥ Δ_k.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Steihaug–Toint Truncated Conjugate Gradient (Matrix-Free TRS)"
                filename="steihaug_cg.py"
                language="python"
                code={STEIHAUG_CG_CODE}
                steps={[
                  {
                    title: 'Initialize inside trust ball at p₀ = 0',
                    lines: [1, 2, 3, 4, 5, 6],
                    tag: 'Cauchy on Iter 1',
                    explanation:
                      'Starting from p₀ = 0 with d₀ = −g ensures the very first CG step recovers the exact Cauchy point (unless clipped at Δ_k)—locking in global convergence automatically.',
                  },
                  {
                    title: 'Detect negative curvature dᵀBd ≤ 0 via single Hv',
                    lines: [9, 10, 11, 12, 13],
                    tag: 'Indefinite Safe Exit',
                    explanation:
                      'In neural nets or non-convex physics, hess_vec(d) runs via automatic differentiation (Pearlmutter trick) in O(1) backprop cost. If curv <= 0, m_k(p + τd) drops unboundedly—ride +d directly to ‖p + τd‖₂ = Δ_k!',
                  },
                  {
                    title: 'Clip boundary crossings & Eisenstat–Walker stopping',
                    lines: [15, 16, 17, 18, 19, 21, 22, 23],
                    tag: 'Superlinear Termination',
                    explanation:
                      'Because CG iterates satisfy ‖p_0‖ < ‖p_1‖ < ‖p_2‖…, once CG leaves Δ_k it never re-enters; clipping to the sphere and stopping at ‖r‖ ≤ min(0.5, √‖g‖)‖g‖ preserves superlinear local speed!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                    Why ‖p_j‖₂ Increases Monotonically in CG from p₀ = 0
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    By Steihaug&rsquo;s lemma (1983), as long as <MathFormula tex="d_i^T B d_i &gt; 0" /> for all{' '}
                    <MathFormula tex="i &lt; j" />, every CG step satisfies{' '}
                    <MathFormula tex="p_j^T d_j &gt; 0" />—so <MathFormula tex="\|p_{j+1}\|_2 &gt; \|p_j\|_2" /> strictly!
                    Thus, the trajectory crosses the sphere <MathFormula tex="\|p\|_2 = \Delta_k" /> at most once.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Quick inline reminder on <strong>Conjugate Gradients (CG)</strong>: CG solves a linear system{' '}
                <MathFormula tex="Bp = -g" /> iteratively by marching along mutually{' '}
                <MathFormula tex="B" />-orthogonal directions <MathFormula tex="d_0, d_1, \dots" /> so each step fixes
                a new subspace coordinate without undoing previous work. Standard CG breaks if{' '}
                <MathFormula tex="d^T B d \le 0" /> because dividing by zero or a negative number explodes or climbs
                uphill.
              </p>
              <p>
                <strong>Trace Steihaug–CG line by line on an indefinite example</strong> ({' '}
                <MathFormula tex="B = \mathrm{diag}(4, -2)" />, <MathFormula tex="g = (1.6, -0.2)" />,{' '}
                <MathFormula tex="\Delta = 0.60" />): on iteration 0, <MathFormula tex="d_0 = (-1.6, 0.2)" /> gives{' '}
                <MathFormula tex="d_0^T B d_0 = +10.16 &gt; 0" /> (safe!), taking us to{' '}
                <MathFormula tex="p_1 = (-0.409, 0.051)" /> inside the ball. On iteration 1, the new direction is{' '}
                <MathFormula tex="d_1 = (-0.019, 0.310)" />, giving{' '}
                <MathFormula tex="d_1^T B d_1 = -0.190 &lt; 0" />! Instead of crashing, line 11 triggers: we solve the
                scalar quadratic <MathFormula tex="\|p_1 + \tau d_1\|_2 = 0.60" /> for the positive root{' '}
                <MathFormula tex="\tau = 1.179" /> and ride <MathFormula tex="d_1" /> straight to{' '}
                <MathFormula tex="p_{\text{out}} = (-0.432, 0.416)" /> on the boundary!
              </p>
              <p>
                Finally, look at line 22&rsquo;s <strong>Eisenstat–Walker</strong> stopping rule:{' '}
                <MathFormula tex="\|r_j\| \le \min(0.5, \sqrt{\|g_k\|})\|g_k\|" />. Far from the solution when{' '}
                <MathFormula tex="\|g_k\|" /> is large, CG exits in 2–4 <MathFormula tex="Hv" /> products so you do not
                waste compute over-solving a rough local sketch. Close to <MathFormula tex="x^*" /> as{' '}
                <MathFormula tex="\|g_k\| \to 0" />, the forcing term tightens automatically as{' '}
                <MathFormula tex="\|g_k\|^{1/2}" />, unlocking superlinear convergence of order <MathFormula tex="1.5" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'The Conjugate Gradient Method and Trust Regions in Large Scale Optimization',
              authors: 'Steihaug, T.',
              venue: 'SIAM Journal on Numerical Analysis, 20(3), pp. 626–637',
              year: 1983,
            },
          ],
        },
        {
          id: 'indefinite-hessians-deep-nets-vs-slam',
          title: 'Deep Trade-Offs: Indefinite Hessians in Deep Nets vs. SLAM Jacobians',
          subtitle:
            'Why Steihaug–CG / K-FAC struggle on noisy non-convex LLM pretraining yet dominate deterministic physics, PDEs, and bundle adjustment',
          tag: 'Trade-Offs · Geometry vs. Noise',
          fragments: 2,
          takeaway:
            'Non-convex deep nets mix stochastic Hv noise with massive saddle proliferation and poorly scaled eigenvalues; deterministic SLAM / bundle adjustment features structured sparse PSD JᵀJ curvature where LM / Dogleg excels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Non-Convex Deep Nets: Why Truncated Newton Stalls
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In mini-batch deep nets: (1) noisy <MathFormula tex="H_{\mathcal{B}} d" /> across small batches
                      flips negative-curvature triggers spuriously; (2) full-batch <MathFormula tex="Hv" /> costs{' '}
                      <MathFormula tex="10\text{–}20\times" /> a gradient pass per outer step; (3) extreme bulk+outlier
                      spectra make CG stall without preconditioning (Martens 2010 Hessian-Free needed Gauss–Newton{' '}
                      <MathFormula tex="G" /> + Tikhonov damping just to stabilize!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Bundle Adjustment &amp; SLAM: Why Second-Order Dominates
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In 3D visual SLAM / robotics state estimation, reprojection residuals{' '}
                      <MathFormula tex="r_i(x)" /> are deterministic, smooth, and bipartite-sparse (cameras{' '}
                      <MathFormula tex="\leftrightarrow" /> 3D landmarks). Here <MathFormula tex="J^T J + \lambda I" />{' '}
                      is exact PSD, Schur-complement elimination shrinks variables by <MathFormula tex="10\times" />, and
                      LM / Dogleg hits <MathFormula tex="10^{-10}" /> accuracy in <MathFormula tex="5\text{–}15" /> steps!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Damping λ Stiffness vs. Slow Progress">
                In trust-region or Levenberg–Marquardt loops, setting initial <MathFormula tex="\Delta_0" /> too tiny
                (or <MathFormula tex="\lambda_0" /> too huge, e.g. <MathFormula tex="10^6" />) turns every step into an
                infinitesimal steepest-descent crawl along <MathFormula tex="-g_k" />, losing all second-order speed.
                Conversely, <MathFormula tex="\lambda \to 0" /> on rank-deficient SLAM gauges (unfixed 6-DoF global pose)
                causes singular linear solves unless gauge freedom is fixed or <MathFormula tex="\lambda_{\min} \ge 10^{-8}" />!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Newcomers often ask: <em>&ldquo;If trust-region Newton is so fast and saddle-proof, why does everyone
                still train GPT-class neural networks with AdamW instead of Steihaug–CG?&rdquo;</em> The two cards above
                give the exact engineering answer, and the deciding factor is <strong>noise versus structure</strong>.
              </p>
              <p>
                In <strong>mini-batch deep learning</strong> (Card 1), you never measure the true Hessian{' '}
                <MathFormula tex="H" />—you only see a noisy sample <MathFormula tex="H_{\mathcal{B}}" /> computed on
                one mini-batch. A tiny negative curvature estimate <MathFormula tex="d^T H_{\mathcal{B}} d = -0.002" />{' '}
                might be pure sampling variance, yet Steihaug–CG immediately aborts its Krylov solve and rides that
                noisy direction straight to the trust-region wall! Worse, each outer step needs{' '}
                <MathFormula tex="10\text{–}20" /> expensive <MathFormula tex="Hv" /> passes on the same batch—time
                where AdamW could have consumed 20 fresh mini-batches of new data.
              </p>
              <p>
                In <strong>deterministic geometry and physics</strong> (Card 2)—such as 3D SLAM / bundle adjustment,
                camera calibration, or PDE inverse problems—there is zero mini-batch noise. Even better, the loss is a
                sum of squared residuals <MathFormula tex="\frac{1}{2}\sum r_i(x)^2" />, so the{' '}
                <strong>Gauss–Newton</strong> approximation <MathFormula tex="J^T J" /> (covered in Topic 7.2) is
                automatically positive semidefinite and bipartite-sparse. Using a <strong>Schur complement</strong>{' '}
                (block-eliminating the 3D landmark variables out of the linear system before solving for the camera
                poses) shrinks the solve by <MathFormula tex="10\times" /> or more, letting LM/Dogleg crush AdamW by{' '}
                <MathFormula tex="100\times\text{–}1000\times" />!
              </p>
              <p>
                Finally, heed the pitfall callout about <strong>gauge freedom</strong>: in 3D SLAM, shifting and
                rotating the entire world together leaves every camera reprojection identical, which creates 6 zero
                eigenvalues in <MathFormula tex="J^T J" />. Pinning the first camera pose or keeping{' '}
                <MathFormula tex="\lambda_{\min} \ge 10^{-8}" /> prevents your Cholesky solve from dividing by zero.
              </p>
            </>
          ),
        },
        {
          id: 'check-cauchy-dogleg-steihaug',
          title: 'Diagnostic Check: Cauchy, Dogleg & Steihaug–CG Mechanics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Steihaug–CG handles indefinite Hessians matrix-free using Hv products by riding negative-curvature directions (dᵀBd ≤ 0) straight to the trust-region sphere ‖p‖₂ = Δ_k.',
          visual: (
            <CheckQuestion
              scenario="You are minimizing a 500,000-variable non-convex physics inverse problem inside trust radius Δ_k = 0.50. Forming or Cholesky-factoring the 500k × 500k Hessian B_k is impossible in RAM, and B_k is known to have negative eigenvalues near saddle regions."
              prompt="Which TRS solver strategy is valid, matrix-free, and guaranteed to exploit negative curvature safely?"
              options={[
                {
                  id: 'a',
                  label: 'Steihaug–Toint Truncated CG using Hessian-vector products B_k d: if d_jᵀ B_k d_j ≤ 0, stop CG and step forward along d_j to ‖p_j + τ d_j‖₂ = Δ_k',
                  detail: 'Uses O(nnz) Hv products, starts at p₀ = 0 (capturing Cauchy decrease on step 1), and converts negative curvature into a boundary descent step.',
                },
                {
                  id: 'b',
                  label: 'Powell’s Dogleg using p^B = −B_k⁻¹ g_k computed by dense Cholesky factorization',
                  detail: 'Cholesky factorization fails both in memory (500k × 500k) and mathematically whenever B_k is indefinite.',
                },
                {
                  id: 'c',
                  label: 'Standard Conjugate Gradient running to convergence regardless of d_jᵀ B_k d_j sign',
                  detail: 'Unmodified CG divides by dᵀBd ≤ 0, producing NaN or moving uphill to maximize the quadratic along negative eigenvalues.',
                },
                {
                  id: 'd',
                  label: 'Pure Cauchy Point with Δ_k fixed to 10⁻⁹ forever',
                  detail: 'Fixed tiny Δ_k loses all superlinear convergence and crawls at O(1/ε²) first-order speed.',
                },
              ]}
              correctId="a"
              explanation="Steihaug–CG solves the Trust-Region Subproblem matrix-free via Hessian-vector products. Because CG iterates start from 0 and increase monotonically in norm, detecting dᵀBd ≤ 0 lets Steihaug–CG step directly along d to the trust-region sphere ‖p‖₂ = Δ_k while preserving global + superlinear convergence."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Option A checks every box:</strong> A dense <MathFormula tex="500\text{k} \times 500\text{k}" />{' '}
                matrix in FP64 would consume <MathFormula tex="2\text{ TB}" /> of RAM just to store—completely out of
                reach. Steihaug–CG never builds <MathFormula tex="B_k" /> at all; it only evaluates{' '}
                <MathFormula tex="B_k d" /> in <MathFormula tex="O(\text{nnz})" /> time. And because it starts at{' '}
                <MathFormula tex="p_0 = 0" />, its very first step captures the Cauchy decrease guarantee, while its{' '}
                <MathFormula tex="d_j^T B_k d_j \le 0" /> check turns dangerous negative eigenvalues into a free ride
                straight to the leash boundary <MathFormula tex="\|p\|_2 = 0.50" />.
              </p>
              <p>
                <strong>Why the three distractors fail:</strong> Option <strong>(b)</strong> (Powell&rsquo;s Dogleg)
                breaks twice—first on RAM for a dense 500k Cholesky factorization, and second mathematically because
                Cholesky crashes with a non-positive pivot the instant <MathFormula tex="B_k" /> has a negative
                eigenvalue. Option <strong>(c)</strong> (unmodified CG) computes step size{' '}
                <MathFormula tex="\alpha = (r^T r)/(d^T B d)" />; when <MathFormula tex="d^T B d \le 0" />, it either
                divides by zero or sets <MathFormula tex="\alpha &lt; 0" />, stepping <em>uphill</em> to maximize the
                local bowl along the saddle. Option <strong>(d)</strong> (tiny fixed <MathFormula tex="\Delta_k = 10^{-9}" />)
                cripples the optimizer into crawling millions of microscopic steepest-descent steps with zero
                curvature benefit.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
