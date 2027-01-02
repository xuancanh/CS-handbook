import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { ConvexGeometryLab } from './labs/ConvexGeometryLab';

function SubgradientKinkSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Subgradient fan at the non-smooth kink of f(x) = |x| versus pointwise maximum of affine functions"
    >
      {/* Left: f(x) = |x| subgradient fan at x = 0 */}
      <rect x="14" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Subdifferential Fan at Kink: f(x) = |x|
      </text>
      <text x="30" y="48" fontSize="9.8" fill="var(--text-muted)">
        Multiple supporting lines fit under f at x = 0: ∂|0| = [−1, +1]
      </text>

      <line x1="46" y1="154" x2="368" y2="154" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="207" y1="58" x2="207" y2="188" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Fan rays through (207, 154) */}
      <line x1="92" y1="183" x2="322" y2="125" stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.75" />
      <line x1="92" y1="125" x2="322" y2="183" stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.75" />
      <line x1="88" y1="154" x2="326" y2="154" stroke="var(--ok)" strokeWidth="2.4" />

      {/* |x| V-curve */}
      <polyline points="112,68 207,154 302,68" fill="none" stroke="var(--accent)" strokeWidth="2.8" />
      <circle cx="207" cy="154" r="5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />

      <text x="122" y="88" textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        slope = −1
      </text>
      <text x="292" y="88" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        slope = +1
      </text>
      <text x="207" y="178" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        g = 0 ∈ [−1, +1] ⇒ x* = 0
      </text>

      {/* Right: Pointwise Maximum Rule */}
      <rect x="420" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Pointwise Maximum: f(x) = max(f₁(x), f₂(x))
      </text>
      <text x="436" y="48" fontSize="9.8" fill="var(--text-muted)">
        At active ties f₁(x) = f₂(x), ∂f(x) = conv&#123;∇f₁(x), ∇f₂(x)&#125;
      </text>

      <line x1="448" y1="164" x2="778" y2="164" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Dashed extensions intersecting accurately at (613, 131) */}
      <line x1="468" y1="92" x2="736" y2="164" stroke="var(--text-faint)" strokeWidth="1.4" strokeDasharray="4 3" />
      <line x1="496" y1="164" x2="758" y2="90" stroke="var(--text-faint)" strokeWidth="1.4" strokeDasharray="4 3" />

      {/* Upper envelope max(f1, f2) intersecting at (613, 131) */}
      <polyline points="468,92 613,131 758,90" fill="none" stroke="var(--purple)" strokeWidth="2.8" />
      <circle cx="613" cy="131" r="5" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="1.5" />

      <text x="470" y="82" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        f₁ (slope a₁)
      </text>
      <text x="702" y="80" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        f₂ (slope a₂)
      </text>
      <text x="613" y="186" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Kink tie: ∂f = &#123;θa₁ + (1−θ)a₂ : θ ∈ [0, 1]&#125;
      </text>
    </svg>
  );
}

function SubgradientZigZagSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Subgradient step on an anisotropic L1 diamond contour increasing f temporarily while decreasing distance to x*"
    >
      <defs>
        <marker id="sg-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sg-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Contour Geometry */}
      <rect x="14" y="10" width="444" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        A. Subgradient Step Is NOT Always a Descent Direction
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        f(x₁, x₂) = |x₁| + 3|x₂|: −gₖ crosses outward, yet ‖xₖ₊₁ − x*‖₂ shrinks
      </text>

      {/* Outer L1 diamond and inner contour through x_k=(268,111) (rx=63, ry=22.3) */}
      <polygon points="236,68 386,122 236,176 86,122" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 3" />
      <polygon points="236,100 299,122 236,144 173,122" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" opacity="0.7" />

      {/* Exact Euclidean distance circle centered at x*=(236,122) through x_k=(268,111) (r=33.8) */}
      <circle cx="236" cy="122" r="33.8" fill="none" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="5 3" />

      {/* x* */}
      <circle cx="236" cy="122" r="4.5" fill="var(--ok)" />
      <text x="224" y="126" textAnchor="end" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x*
      </text>

      {/* x_k on upper-right edge */}
      <circle cx="268" cy="111" r="4.5" fill="var(--accent)" />
      <text x="278" y="106" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        xₖ
      </text>

      {/* Step along -g_k=(−1,−3): x_{k+1}=(256,147), r=32.0 < 33.8, f rose from 0.66 to 0.94! */}
      <line x1="268" y1="111" x2="256" y2="147" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#sg-arr-danger)" />
      <circle cx="256" cy="147" r="4" fill="var(--danger)" />
      <text x="268" y="156" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        xₖ₊₁ (f rose, dist shrank!)
      </text>

      {/* Right: Convergence Comparison */}
      <rect x="472" y="10" width="334" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="488" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        B. Step-Size Schedules (G-Lipschitz f)
      </text>

      <line x1="498" y1="164" x2="784" y2="164" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="498" y1="54" x2="498" y2="164" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="772" y="178" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">k</text>
      <text x="506" y="64" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">f_best − f*</text>

      {/* Fixed step size plateaus */}
      <path d="M 504 70 Q 560 120 620 126 L 776 126" fill="none" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" />
      <text x="640" y="117" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Fixed α: stalls at O(αG²)
      </text>

      {/* Diminishing O(1/sqrt(k)) */}
      <path d="M 504 70 Q 560 132 776 150" fill="none" stroke="var(--ok)" strokeWidth="2.5" />
      <text x="620" y="159" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        αₖ = R/(G√k) ⇒ O(1/√k)
      </text>
    </svg>
  );
}

function ProximalProjectionSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Left: Proximal operator balancing g(x) and quadratic proximity; Right: Euclidean projection obtuse-angle variational inequality"
    >
      <defs>
        <marker id="prox-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="prox-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Proximal Pull */}
      <rect x="14" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Proximal Operator: prox<tspan dy="3" fontSize="8.5">λg</tspan><tspan dy="-3">(v)</tspan>
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Balances minimizing g(x) against staying near anchor v
      </text>

      {/* Contours of g */}
      <ellipse cx="122" cy="126" rx="74" ry="44" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" opacity="0.55" />
      <ellipse cx="122" cy="126" rx="40" ry="23" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
      <circle cx="122" cy="126" r="4" fill="var(--accent)" />
      <text x="122" y="142" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        min g
      </text>

      {/* Quadratic proximity circle around v */}
      <circle cx="298" cy="108" r="56" fill="none" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="5 3" />
      <circle cx="298" cy="108" r="4.5" fill="var(--purple)" />
      <text x="308" y="105" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        v
      </text>

      {/* Proximal point */}
      <circle cx="244" cy="118" r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <line x1="298" y1="108" x2="251" y2="117" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#prox-arr-ok)" />
      <text x="234" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        p* = prox<tspan dy="2.5" fontSize="7.4">λg</tspan><tspan dy="-2.5">(v)</tspan>
      </text>
      <text x="207" y="184" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (v − p*)/λ ∈ ∂g(p*)
      </text>

      {/* Right: Euclidean Projection Obtuse Angle */}
      <rect x="420" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Euclidean Projection Π<tspan dy="3" fontSize="8.5">C</tspan><tspan dy="-3">(v) = prox</tspan><tspan dy="3" fontSize="8.5">ιC</tspan><tspan dy="-3">(v)</tspan>
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        Obtuse angle: (v − p*)ᵀ(y − p*) ≤ 0 for every y ∈ C
      </text>

      {/* Convex set C */}
      <path
        d="M 466 156 Q 508 78 616 96 Q 638 148 568 168 Q 502 178 466 156 Z"
        fill="var(--teal-soft)"
        stroke="var(--teal)"
        strokeWidth="2"
      />
      <text x="536" y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Convex C
      </text>

      {/* Boundary p* and arbitrary y */}
      <circle cx="616" cy="96" r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="614" y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        p* = Π_C(v)
      </text>

      <circle cx="516" cy="112" r="4" fill="var(--accent)" />
      <text x="506" y="108" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        y
      </text>

      {/* External v */}
      <circle cx="714" cy="72" r="5" fill="var(--purple)" />
      <text x="724" y="75" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        v
      </text>

      {/* Vectors (v - p*) and (y - p*) */}
      <line x1="616" y1="96" x2="707" y2="74" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#prox-arr-ok)" />
      <line x1="616" y1="96" x2="524" y2="110" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#prox-arr-accent)" />
      <text x="676" y="100" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        v − p* ∈ N_C(p*)
      </text>
      <text x="613" y="184" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        θ ≥ 90° ⇒ no y ∈ C gets closer to v
      </text>
    </svg>
  );
}

const LASSO_SUBGRADIENT_CODE = `import math

def subgrad_l1_lasso(A, b, x, lam):
    """Return f(x) and one valid subgradient g in ∂f(x) for
    f(x) = 0.5 * ||Ax - b||_2^2 + lam * ||x||_1."""
    m = len(A)
    # 1. Smooth residual r = Ax - b and gradient A^T r
    r = [sum(A[i][j] * x[j] for j in range(len(x))) - b[i] for i in range(m)]
    grad_smooth = [sum(A[i][j] * r[i] for i in range(m)) for j in range(len(x))]
    # 2. Pick subgradient of lam * |x_j| (0.0 inside [-lam, +lam] at kink)
    g = []
    for j, xj in enumerate(x):
        if xj > 0.0:
            g.append(grad_smooth[j] + lam)
        elif xj < 0.0:
            g.append(grad_smooth[j] - lam)
        else:
            # At xj == 0, any s in [-lam, +lam] is valid; pick min-norm s
            s = max(-lam, min(lam, -grad_smooth[j]))
            g.append(grad_smooth[j] + s)
    obj = 0.5 * sum(ri * ri for ri in r) + lam * sum(abs(xj) for xj in x)
    return obj, g

def subgradient_descent(A, b, x0, lam, alpha0=0.5, steps=200):
    x = list(x0)
    f_best = float("inf")
    for k in range(steps):
        obj, g = subgrad_l1_lasso(A, b, x, lam)
        f_best = min(f_best, obj)  # f(x_k) is NOT monotonic!
        alpha_k = alpha0 / math.sqrt(k + 1)  # O(1/sqrt(k)) diminishing step
        x = [xj - alpha_k * gj for xj, gj in zip(x, g)]
    return x, f_best`;

const SIMPLEX_PROJECTION_CODE = `def project_probability_simplex(v):
    """Exact Euclidean projection onto Δ^n = {x >= 0 : sum(x) = 1}
    in O(n log n) time via water-filling threshold τ (Duchi et al., 2008)."""
    n = len(v)
    # 1. Sort candidates descending so active set is a prefix [0..rho]
    u = sorted(v, reverse=True)
    # 2. Scan prefix sums to locate largest rho with u[rho] > tau_rho
    prefix_sum = 0.0
    rho = 0
    for j in range(n):
        prefix_sum += u[j]
        tau_candidate = (prefix_sum - 1.0) / (j + 1)
        if u[j] - tau_candidate > 0.0:
            rho = j
    # 3. Compute exact water-level shift τ from active prefix [0..rho]
    tau = (sum(u[: rho + 1]) - 1.0) / (rho + 1)
    # 4. Clip negative coordinates to zero: p_i = max(v_i - τ, 0)
    return [max(vi - tau, 0.0) for vi in v]`;

export const subgradientsAndProximalOperatorsTopic: Topic = {
  id: 'subgradients-and-proximal-operators',
  number: '2.2',
  title: 'Subgradients, Proximal Operators & Euclidean Projection',
  summary:
    'Extend convexity to non-smooth objectives: subgradients at kinks (|x|), O(1/√k) subgradient descent, proximal operators, L₁ soft-thresholding for sparse Machine Learning (ML) features, Euclidean projection onto the probability simplex, and the interactive ConvexGeometryLab.',
  status: 'ready',
  sections: [
    {
      id: 'subgradients-nonsmooth-optimality',
      number: '2.2.1',
      title: 'Subgradients at Non-Smooth Corners & Subgradient Descent',
      depth: 'mechanism',
      summary:
        'Replace missing gradients at kinks like |x| and hinge losses with the subdifferential set ∂f(x), prove global optimality via 0 ∈ ∂f(x*), and analyze O(1/√k) subgradient convergence.',
      prerequisites: ['Topic 2.1 (First-Order Convexity & Separating Hyperplanes)'],
      terms: [
        'Subgradient',
        'Subdifferential (∂f(x))',
        'Subgradient Optimality (0 ∈ ∂f(x*))',
        'Subgradient Method',
      ],
      slides: [
        {
          id: 'subgradient-definition-and-kinks',
          title: 'Subgradients & Subdifferentials at Non-Smooth Corners',
          subtitle: 'Generalizing the global tangent lower bound f(y) ≥ f(x) + gᵀ(y − x) when ∇f(x) does not exist',
          tag: 'Mechanism · Non-Smooth Calculus',
          fragments: 2,
          takeaway:
            'At any kink of a convex function, the subdifferential ∂f(x) collects all supporting affine slopes; x* is a global minimizer iff 0 ∈ ∂f(x*).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SubgradientKinkSvg />
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'var(--bg-subtle)',
                  padding: '0.65rem 0.85rem',
                }}
              >
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--text)' }}>
                  Plain-English On-Ramp: What Is a Subgradient at a Sharp Corner?
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  On smooth bowls (Ch 1 &amp; Sec 2.1.2), each point has <strong>one</strong> tangent line with slope{' '}
                  <MathFormula tex="\nabla f(x)" /> that sits underneath the curve. At a sharp V-corner (“kink”) like{' '}
                  <MathFormula tex="f(x)=|x|" /> at <MathFormula tex="x=0" />, the left slope (<MathFormula tex="-1" />)
                  and right slope (<MathFormula tex="+1" />) disagree, so the ordinary derivative does not exist.
                  Instead, we collect <em>every</em> line slope <MathFormula tex="g" /> through the corner that stays at
                  or below the graph into a set called the <strong>subdifferential</strong>{' '}
                  <MathFormula tex="\partial f(x)" />. <strong>Concrete check at <MathFormula tex="x=0" />:</strong>{' '}
                  test <MathFormula tex="g = 0.5" />: is <MathFormula tex="|y| \ge 0.5y" /> for all{' '}
                  <MathFormula tex="y" />? Yes (<MathFormula tex="y=-2 \Rightarrow 2 \ge -1" />,{' '}
                  <MathFormula tex="y=2 \Rightarrow 2 \ge 1" />) ✓. Test <MathFormula tex="g = 2" />: at{' '}
                  <MathFormula tex="y=2" />, <MathFormula tex="2 \ge 4" /> is false ✗! Only slopes in{' '}
                  <MathFormula tex="[-1, +1]" /> pass.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Subgradient &amp; Subdifferential Set ∂f(x)
                    </div>
                    <MathFormula tex="g \in \partial f(x) \iff f(y) \ge f(x) + g^T(y - x) \;\;\forall y \in \operatorname{dom} f" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="f(x) = |x|" />, <MathFormula tex="\partial |x| = \{+1\}" /> for{' '}
                      <MathFormula tex="x &gt; 0" />, <MathFormula tex="\{-1\}" /> for <MathFormula tex="x &lt; 0" />,
                      and the closed interval <MathFormula tex="[-1, +1]" /> at the corner <MathFormula tex="x = 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Global Optimality &amp; Subgradient Calculus
                    </div>
                    <MathFormula tex="0 \in \partial f(x^*) \iff f(y) \ge f(x^*) + 0^T(y - x^*) = f(x^*)\;\;\forall y" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Always a closed convex set; satisfies scaling <MathFormula tex="\partial(\alpha f) = \alpha \partial f" />{' '}
                      (<MathFormula tex="\alpha \ge 0" />), sum rule{' '}
                      <MathFormula tex="\partial(f_1 + f_2) = \partial f_1 + \partial f_2" />, and pointwise maximum{' '}
                      <MathFormula tex="\partial \max_i f_i(x) = \operatorname{conv}\bigcup_{i : f_i(x)=f(x)} \partial f_i(x)" />{' '}
                      for hinge / <strong>Rectified Linear Unit (ReLU)</strong> corners.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels of the diagram. In <strong>Panel A</strong>, the V-shape of{' '}
                <MathFormula tex="f(x) = |x|" /> balances on a whole <em>fan</em> of dashed supporting lines pivoting at{' '}
                <MathFormula tex="(0, 0)" />—any tilt between <MathFormula tex="-1" /> and <MathFormula tex="+1" /> stays
                below the V forever. Because the flat horizontal line (<MathFormula tex="g = 0" />) belongs to this fan,
                we immediately know <MathFormula tex="x^* = 0" /> is a global minimizer!
              </p>
              <p>
                In <strong>Panel B</strong>, <MathFormula tex="f(x) = \max(f_1(x), f_2(x))" /> keeps whichever curve sits
                on top. Away from the tie, only one piece is active and its ordinary derivative applies. Exactly at the
                intersection kink where <MathFormula tex="f_1(x) = f_2(x)" />, every blended slope between{' '}
                <MathFormula tex="a_1" /> and <MathFormula tex="a_2" /> (their <em>convex hull</em>) is valid. For a
                quick ML example, apply this to <MathFormula tex="\operatorname{ReLU}(x) = \max(0, x)" /> at{' '}
                <MathFormula tex="x = 0" />: the active slopes are <MathFormula tex="0" /> and <MathFormula tex="1" />,
                so <MathFormula tex="\partial \operatorname{ReLU}(0) = [0, 1]" />!
              </p>
              <p>
                Why is a subgradient guaranteed to exist? By the Supporting Hyperplane Theorem (Section 2.1.1), at any
                interior point <MathFormula tex="x \in \operatorname{int}(\operatorname{dom} f)" /> of a convex
                function, <MathFormula tex="(x, f(x))" /> sits on the boundary of the convex epigraph{' '}
                <MathFormula tex="\operatorname{epi} f" />—a non-vertical supporting wall touching it gives a valid
                subgradient <MathFormula tex="g \in \partial f(x)" />.
              </p>
              <Callout kind="invariant" title="Smoothness = Singleton Subdifferential">
                If <MathFormula tex="f" /> is convex and differentiable at <MathFormula tex="x" />, then{' '}
                <MathFormula tex="\partial f(x) = \{\nabla f(x)\}" /> is a singleton. Conversely, if{' '}
                <MathFormula tex="\partial f(x)" /> contains only one vector, then <MathFormula tex="f" /> is
                differentiable at <MathFormula tex="x" />.
              </Callout>
            </>
          ),
          terms: ['Subgradient', 'Subdifferential (∂f(x))', 'Subgradient Optimality (0 ∈ ∂f(x*))'],
          references: [
            {
              label: 'Convex Analysis',
              authors: 'Rockafellar, R. T.',
              venue: 'Princeton University Press',
              year: 1970,
            },
            {
              label: 'Minimization Methods for Non-Differentiable Functions',
              authors: 'Shor, N. Z.',
              venue: 'Springer Series in Computational Mathematics, Vol. 3',
              year: 1985,
            },
          ],
        },
        {
          id: 'subgradient-method-convergence',
          title: 'Subgradient Descent: Why Step Sizes Must Decay (O(1/√k))',
          subtitle: 'Unlike smooth gradient descent, −gₖ is NOT guaranteed to be a descent direction',
          tag: 'Mechanism · Convergence Rate',
          fragments: 2,
          takeaway:
            'Subgradient steps x_{k+1} = x_k − α_k g_k can increase f(x_k), so algorithms track f_best^(k) and use diminishing step sizes α_k ∝ 1/√k for an O(1/√k) bound.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SubgradientZigZagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Distance Contraction, Not Monotonic Descent
                    </div>
                    <MathFormula tex="\|x_{k+1} - x^*\|_2^2 \le \|x_k - x^*\|_2^2 - 2\alpha_k (f(x_k) - f^*) + \alpha_k^2 \|g_k\|_2^2" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="g_k^T (x_k - x^*) \ge f(x_k) - f^*" />, sufficiently small steps always
                      bring <MathFormula tex="x_{k+1}" /> closer in Euclidean distance to <MathFormula tex="x^*" /> even
                      when <MathFormula tex="f(x_{k+1}) &gt; f(x_k)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Telescoping Bound &amp; O(1/√k) Rate
                    </div>
                    <MathFormula tex="f_{\text{best}}^{(K)} - f^* \le \frac{\|x_0 - x^*\|_2^2 + G^2 \sum_{k=0}^{K-1} \alpha_k^2}{2 \sum_{k=0}^{K-1} \alpha_k} = O\!\left(\frac{RG}{\sqrt{K}}\right)" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      With <MathFormula tex="\|g_k\|_2 \le G" /> and <MathFormula tex="\|x_0 - x^*\|_2 \le R" />, fixed{' '}
                      <MathFormula tex="\alpha" /> stalls at <MathFormula tex="\frac{\alpha G^2}{2}" />; choosing{' '}
                      <MathFormula tex="\alpha_k = \frac{R}{G\sqrt{K}}" /> (or <MathFormula tex="\alpha_k \propto 1/\sqrt{k}" />)
                      achieves <MathFormula tex="\epsilon" />-accuracy in <MathFormula tex="O(1/\epsilon^2)" /> steps.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at <strong>Panel A</strong>: the red step jumps <em>outside</em> the inner blue diamond (so{' '}
                <MathFormula tex="f(x_{k+1}) &gt; f(x_k)" />!), yet lands strictly <em>inside</em> the green dashed
                circle centered at <MathFormula tex="x^*" /> (so <MathFormula tex="\|x_{k+1} - x^*\|_2 &lt; \|x_k - x^*\|_2" />!).
                Even in 1D, try <MathFormula tex="f(x) = |x|" /> from <MathFormula tex="x_0 = 0.3" /> with fixed step{' '}
                <MathFormula tex="\alpha = 1.0" />: since <MathFormula tex="g_0 = +1" />,{' '}
                <MathFormula tex="x_1 = 0.3 - 1.0 = -0.7" />—the objective jumped <em>up</em> from{' '}
                <MathFormula tex="0.3" /> to <MathFormula tex="0.7" />, and the next step flips right back to{' '}
                <MathFormula tex="+0.3" /> forever!
              </p>
              <p>
                In <strong>Panel B</strong>, saying <MathFormula tex="f" /> is <em>G-Lipschitz</em> simply means its
                subgradient magnitudes never exceed <MathFormula tex="G" /> (<MathFormula tex="\|g_k\|_2 \le G" />).
                Because fixed steps stall near <MathFormula tex="\alpha G^2 / 2" />, we shrink{' '}
                <MathFormula tex="\alpha_k \propto 1/\sqrt{k}" /> and keep the best point seen so far{' '}
                <MathFormula tex="f_{\text{best}}^{(k)}" />. Contrast <MathFormula tex="O(1/\epsilon^2)" /> steps for
                non-smooth subgradient descent against <MathFormula tex="O(1/\epsilon)" /> for smooth gradient descent and{' '}
                <MathFormula tex="O(\log(1/\epsilon))" /> for smooth strongly convex gradient descent: reaching{' '}
                <MathFormula tex="10^{-4}" /> error with raw subgradient descent can require{' '}
                <MathFormula tex="10^8" /> iterations!
              </p>
              <Callout kind="pitfall" title="Why Subgradient Descent Misses Exact Sparsity">
                Running subgradient steps <MathFormula tex="x_{k+1} = x_k - \alpha_k(\nabla L(x_k) + \lambda \operatorname{sign}(x_k))" />{' '}
                on an <MathFormula tex="L_1" />-regularized model almost never lands on <MathFormula tex="x_j = 0.0" />{' '}
                exactly in IEEE 754 floating point—iterates chatter back and forth across the{' '}
                <MathFormula tex="x_j = 0" /> kink! Section 2.2.2 solves both speed and exact sparsity using{' '}
                <strong>proximal operators</strong>.
              </Callout>
            </>
          ),
          terms: ['Subgradient Method', 'Lipschitz Continuity'],
          references: [
            {
              label: 'Subgradient Methods (Stanford EE392o Lecture Notes)',
              authors: 'Boyd, S., Xiao, L., & Mutapcic, A.',
              venue: 'Stanford University',
              year: 2003,
            },
            {
              label: 'Lectures on Convex Optimization (Chapter 3: Nonsmooth Convex Optimization)',
              authors: 'Nesterov, Y.',
              venue: 'Springer Optimization and Its Applications, Vol. 137',
              year: 2018,
            },
          ],
        },
        {
          id: 'l1-lasso-subgradient-walkthrough',
          title: 'Python Trace: Subgradient Method on L₁ LASSO Regression',
          subtitle: 'Selecting a minimum-norm subgradient at kinks for Least Absolute Shrinkage and Selection Operator (LASSO)',
          tag: 'Mechanism · Code Walkthrough',
          fragments: 0,
          takeaway:
            'At x_j = 0, picking the minimum-norm subgradient s ∈ [−λ, +λ] prevents spurious movement away from zero, while tracking f_best compensates for non-monotonic steps.',
          visual: (
            <CodeWalkthrough
              title="Subgradient Oracle & Diminishing-Step Loop for L₁ LASSO"
              filename="subgrad_lasso.py"
              language="python"
              code={LASSO_SUBGRADIENT_CODE}
              steps={[
                {
                  title: 'Compute smooth least-squares gradient Aᵀ(Ax − b)',
                  lines: [6, 7, 8],
                  tag: 'Smooth Part',
                  explanation:
                    'The data-fidelity term ½‖Ax − b‖₂² is smooth everywhere, with unique gradient Aᵀ(Ax − b). Only the L₁ penalty λ‖x‖₁ introduces corners.',
                },
                {
                  title: 'Branch on sign(x_j) away from the kink',
                  lines: [11, 12, 13, 14],
                  tag: 'Smooth Coordinates',
                  explanation:
                    'Whenever x_j ≠ 0, |x_j| is locally differentiable and contributes +λ (if x_j > 0) or −λ (if x_j < 0) to the j-th subgradient coordinate.',
                },
                {
                  title: 'Clamp −grad_smooth[j] into [−λ, +λ] at x_j = 0',
                  lines: [15, 16, 17, 18],
                  tag: 'Kink Subdifferential',
                  explanation:
                    'At x_j = 0, ∂(λ|0|) = [−λ, +λ]. Clamping s = clip(−grad_smooth[j], −λ, +λ) yields the minimum-norm element of ∂f(x): if |grad_smooth[j]| ≤ λ, g_j becomes exact 0!',
                },
                {
                  title: 'Track f_best with O(1/√k) decaying step size',
                  lines: [22, 23, 24, 25, 26, 27, 28],
                  tag: 'Non-Monotonic Loop',
                  explanation:
                    'Because subgradient steps can temporarily raise f(x_k), we keep f_best = min(f_best, obj) and shrink alpha_k = alpha0 / sqrt(k + 1).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through lines 16–18 with two concrete 1-feature numbers (<MathFormula tex="A = [[1]], \lambda = 1.0, x = [0.0]" />):
              </p>
              <ul>
                <li>
                  <strong>Case 1 (<MathFormula tex="b = [0.5]" />):</strong> the residual is{' '}
                  <MathFormula tex="r = 0.0 - 0.5 = -0.5" />, so <MathFormula tex="\text{grad\_smooth}[0] = -0.5" />.
                  Line 17 computes <code>s = max(-1.0, min(1.0, +0.5)) = +0.5</code>, and line 18 returns{' '}
                  <MathFormula tex="g_0 = -0.5 + 0.5 = 0.0" />! Because <MathFormula tex="|\nabla_{\text{smooth}} L(x)_0| \le \lambda" />,
                  zero is inside the subdifferential—coordinate <MathFormula tex="0" /> stays pinned cleanly at{' '}
                  <MathFormula tex="0.0" />.
                </li>
                <li>
                  <strong>Case 2 (<MathFormula tex="b = [2.0]" />):</strong> now <MathFormula tex="\text{grad\_smooth}[0] = -2.0" />.
                  Clamping <MathFormula tex="+2.0" /> into <MathFormula tex="[-1, +1]" /> yields{' '}
                  <code>s = +1.0</code>, so <MathFormula tex="g_0 = -2.0 + 1.0 = -1.0" />. The step{' '}
                  <MathFormula tex="x \leftarrow x - \alpha_k(-1.0)" /> moves <MathFormula tex="x" /> rightward toward
                  the true LASSO solution <MathFormula tex="x^* = 1.0" />!
                </li>
              </ul>
              <p>
                Notice why line 26 stores <code>f_best = min(f_best, obj)</code>: because the decaying step{' '}
                <code>alpha0 / sqrt(k + 1)</code> can temporarily raise <code>obj</code> (as we saw in the previous
                slide), returning the <em>best</em> objective seen beats blindly returning the final iterate.
              </p>
            </>
          ),
          terms: ['Least Absolute Shrinkage and Selection Operator (LASSO)', 'Subgradient Method'],
          references: [
            {
              label: 'Regression Shrinkage and Selection via the Lasso',
              authors: 'Tibshirani, R.',
              venue: 'Journal of the Royal Statistical Society Series B, 58(1), pp. 267–288',
              year: 1996,
            },
          ],
        },
        {
          id: 'check-subgradient-optimality',
          title: 'Diagnostic Check: Subdifferential & Optimality Certificate',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          takeaway:
            'Compute ∂f(x) at a corner by taking the convex hull (interval) of left and right directional slopes; global optimality holds iff 0 ∈ ∂f(x*).',
          visual: (
            <CheckQuestion
              scenario="Consider the non-smooth convex function f(x) = 3|x − 1| − 2x + 5 on ℝ, evaluated at the corner x = 1."
              prompt="What is the subdifferential ∂f(1), and is x = 1 the global minimizer of f?"
              options={[
                {
                  id: 'a',
                  label: '∂f(1) = [−5, +1]; YES, x = 1 is the global minimizer because 0 ∈ [−5, +1]',
                  detail: '3·∂|0| − 2 = [−3, +3] − 2 = [−5, +1], which contains slope 0.',
                },
                {
                  id: 'b',
                  label: '∂f(1) = [−3, +3]; YES, x = 1 is the global minimizer because 0 ∈ [−3, +3]',
                  detail: 'The linear −2x term only shifts the objective value, not its subgradients.',
                },
                {
                  id: 'c',
                  label: '∂f(1) = [−1, +5]; NO, the minimum lies strictly to the left of x = 1',
                  detail: 'Both branches have positive slope after adding −2.',
                },
                {
                  id: 'd',
                  label: 'Undefined at x = 1; optimality cannot be certified without smoothing |x − 1|',
                  detail: 'Kinks prevent first-order optimality conditions from applying.',
                },
              ]}
              correctId="a"
              explanation="By the subgradient sum rule, ∂f(1) = 3·∂|x − 1|_{x=1} + ∂(−2x + 5)_{x=1} = 3·[−1, +1] + {−2} = [−5, +1]. Geometrically, for x < 1 the slope is −3 − 2 = −5, and for x > 1 the slope is +3 − 2 = +1. Since 0 ∈ [−5, +1], the horizontal line f(1) = 3 is a global underestimator: f(y) ≥ f(1) + 0·(y − 1) for all y ∈ ℝ, certifying x* = 1 as the global minimizer."
            />
          ),
          notes: (
            <>
              <p>
                Build the subdifferential piece by piece from <MathFormula tex="f(x) = 3|x - 1| - 2x + 5" /> at the
                corner <MathFormula tex="x = 1" />:
              </p>
              <ul>
                <li>
                  <strong>Left of the corner (<MathFormula tex="x &lt; 1" />):</strong> <MathFormula tex="|x - 1| = 1 - x" />,
                  so <MathFormula tex="f(x) = 3(1 - x) - 2x + 5 = -5x + 8" /> (constant slope <MathFormula tex="-5" />).
                </li>
                <li>
                  <strong>Right of the corner (<MathFormula tex="x &gt; 1" />):</strong> <MathFormula tex="|x - 1| = x - 1" />,
                  so <MathFormula tex="f(x) = 3(x - 1) - 2x + 5 = +1x + 2" /> (constant slope <MathFormula tex="+1" />).
                </li>
                <li>
                  <strong>At the corner (<MathFormula tex="x = 1" />):</strong> the subdifferential bridges those two
                  slopes: <MathFormula tex="\partial f(1) = [-5, +1]" />. Sanity-check values: <MathFormula tex="f(1) = 3" />,
                  while <MathFormula tex="f(0) = 8 &gt; 3" /> and <MathFormula tex="f(2) = 4 &gt; 3" />!
                </li>
              </ul>
              <p>
                Option B is the classic trap: forgetting that the linear term <MathFormula tex="-2x" /> shifts the
                <em>entire</em> interval by <MathFormula tex="-2" />. If the linear drift had been{' '}
                <MathFormula tex="-4x" /> instead of <MathFormula tex="-2x" />, then{' '}
                <MathFormula tex="\partial f(1) = [-7, -1]" /> would NOT contain <MathFormula tex="0" />, and{' '}
                <MathFormula tex="f(x)" /> would drop toward <MathFormula tex="-\infty" /> as{' '}
                <MathFormula tex="x \to +\infty" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'proximal-operators-euclidean-projection',
      number: '2.2.2',
      title: 'Proximal Operators, L₁ Soft-Thresholding & Euclidean Projection',
      depth: 'internals',
      summary:
        'Unify constrained Euclidean projection and composite non-smooth regularization via Moreau’s proximal operator, derive L₁ soft-thresholding for sparse ML features, implement O(n log n) simplex water-filling, and explore the ConvexGeometryLab.',
      prerequisites: ['Section 2.2.1 (Subgradients & Optimality)'],
      terms: [
        'Proximal Operator',
        'Euclidean Projection (Π_C)',
        'Soft-Thresholding (S_λ)',
        'Iterative Shrinkage-Thresholding Algorithm (ISTA)',
        'Probability Simplex Projection',
      ],
      slides: [
        {
          id: 'proximal-operator-and-projection-unity',
          title: 'Proximal Operators & Euclidean Projection as a Unified Primitive',
          subtitle: 'Balancing non-smooth objective minimization against a strongly convex quadratic anchor ½‖x − v‖₂²',
          tag: 'Internals · Moreau Envelope & Projection',
          fragments: 3,
          takeaway:
            'Euclidean projection Π_C(v) is the special case of prox_{λg}(v) when g is the convex indicator ι_C, governed by the obtuse-angle variational inequality (v − p*)ᵀ(y − p*) ≤ 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ProximalProjectionSvg />
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'var(--bg-subtle)',
                  padding: '0.65rem 0.85rem',
                }}
              >
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--text)' }}>
                  Plain-English On-Ramp: The Rubber-Band Tug-of-War &amp; Fence Analogy
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Think of the <strong>proximal operator</strong>{' '}
                  <MathFormula tex="\operatorname{prox}_{\lambda g}(v)" /> as a <em>tug-of-war</em>: pull{' '}
                  <MathFormula tex="x" /> downhill on <MathFormula tex="g(x)" />, while a rubber band{' '}
                  <MathFormula tex="\frac{1}{2\lambda}\|x-v\|_2^2" /> tethers <MathFormula tex="x" /> to anchor point{' '}
                  <MathFormula tex="v" /> (bigger <MathFormula tex="\lambda" /> = looser rubber band).{' '}
                  <strong>Concrete 1D example:</strong> let <MathFormula tex="g(x) = x^2" /> (low point{' '}
                  <MathFormula tex="0" />), anchor <MathFormula tex="v = 6" />, and <MathFormula tex="\lambda = 1" />.
                  Minimizing <MathFormula tex="x^2 + \frac{1}{2}(x-6)^2" /> sets{' '}
                  <MathFormula tex="2x + (x - 6) = 0 \Rightarrow p^* = 2" /> (pulled two-thirds of the way from{' '}
                  <MathFormula tex="6" /> to <MathFormula tex="0" />!). Now replace <MathFormula tex="g" /> with the{' '}
                  <strong>indicator fence</strong> <MathFormula tex="\iota_C(x)" /> (<MathFormula tex="0" /> inside set{' '}
                  <MathFormula tex="C" />, <MathFormula tex="+\infty" /> outside): the point must stay inside{' '}
                  <MathFormula tex="C" /> and as close as possible to <MathFormula tex="v" />—that’s{' '}
                  <strong>Euclidean projection</strong> <MathFormula tex="\Pi_C(v)" />!
                </p>
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Proximal Operator Definition
                    </div>
                    <MathFormula tex="\operatorname{prox}_{\lambda g}(v) = \arg\min_{x \in \mathbb{R}^n} \left\{ g(x) + \frac{1}{2\lambda}\|x - v\|_2^2 \right\}" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Adding <MathFormula tex="\frac{1}{2\lambda}\|x - v\|_2^2" /> makes the objective{' '}
                      <MathFormula tex="\frac{1}{\lambda}" />-strongly convex, so{' '}
                      <MathFormula tex="p^* = \operatorname{prox}_{\lambda g}(v)" /> exists uniquely and satisfies{' '}
                      <MathFormula tex="\frac{v - p^*}{\lambda} \in \partial g(p^*)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Indicator Bridge &amp; Obtuse-Angle Criterion
                    </div>
                    <MathFormula tex="\Pi_C(v) = \operatorname{prox}_{\iota_C}(v) \iff (v - p^*)^T(y - p^*) \le 0 \;\forall y \in C" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      The outward vector <MathFormula tex="v - p^*" /> lies in the <strong>normal cone</strong>{' '}
                      <MathFormula tex="N_C(p^*)" />—all directions from boundary point <MathFormula tex="p^*" /> that
                      lean <MathFormula tex="\ge 90^\circ" /> away from every feasible point <MathFormula tex="y \in C" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Firm Non-Expansiveness &amp; Moreau Split
                    </div>
                    <MathFormula tex="\|\operatorname{prox}(u) - \operatorname{prox}(v)\|_2^2 \le (u - v)^T(\operatorname{prox}(u) - \operatorname{prox}(v))" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every proximal operator (and projection <MathFormula tex="\Pi_C" />) is 1-Lipschitz non-expansive
                      (never stretches distances between points), ensuring fixed-point stability, and satisfies Moreau’s
                      split <MathFormula tex="v = \operatorname{prox}_g(v) + \operatorname{prox}_{g^*}(v)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels side by side. In <strong>Panel A</strong>, the purple dashed circle measures
                Euclidean distance from the anchor <MathFormula tex="v" />, while the blue ellipses show lower values of{' '}
                <MathFormula tex="g" />. The green equilibrium <MathFormula tex="p^* = \operatorname{prox}_{\lambda g}(v)" />{' '}
                sits where the pull toward <MathFormula tex="\min g" /> balances the rubber-band pull back toward{' '}
                <MathFormula tex="v" />—captured exactly by the subgradient balance{' '}
                <MathFormula tex="(v - p^*)/\lambda \in \partial g(p^*)" />. (In our 1D example{' '}
                <MathFormula tex="g(x)=x^2, v=6, \lambda=1, p^*=2" />, check: <MathFormula tex="(6-2)/1 = 4" /> and{' '}
                <MathFormula tex="g'(2) = 2(2) = 4" /> ✓!)
              </p>
              <p>
                In <strong>Panel B</strong>, why does the obtuse-angle condition{' '}
                <MathFormula tex="(v - p^*)^T (y - p^*) \le 0" /> hold for <MathFormula tex="p^* = \Pi_C(v)" />? Apply
                the constrained first-order optimality condition from Section 2.1.2 to{' '}
                <MathFormula tex="\phi(x) = \frac{1}{2}\|x - v\|_2^2" /> over <MathFormula tex="C" />:{' '}
                <MathFormula tex="\nabla \phi(p^*) = p^* - v" />, so{' '}
                <MathFormula tex="\nabla \phi(p^*)^T (y - p^*) \ge 0 \iff (v - p^*)^T (y - p^*) \le 0" />! (Quick note
                on Box 3: <MathFormula tex="g^*" /> is the <em>convex conjugate</em>—a dual companion function we derive
                in Chapter 4; for now, remember Moreau’s split as the nonlinear version of decomposing a vector into a
                subspace and its orthogonal complement.)
              </p>
              <Callout kind="production" title="Closed-Form Projections Across Optimization">
                <ul>
                  <li>
                    <strong>Affine hyperplane</strong> <MathFormula tex="\{x : a^T x = b\}" />:{' '}
                    <MathFormula tex="v - \frac{a^T v - b}{\|a\|_2^2} a" />.
                  </li>
                  <li>
                    <strong>Nonnegative orthant</strong> <MathFormula tex="\mathbb{R}_+^n" />:{' '}
                    <MathFormula tex="\max(v, 0)" /> (exact <strong>ReLU</strong>!).
                  </li>
                  <li>
                    <strong>Positive Semidefinite (PSD) cone</strong> <MathFormula tex="\mathbb{S}_+^n" />: eigendecompose{' '}
                    <MathFormula tex="V = Q \operatorname{diag}(\sigma) Q^T" /> and clip{' '}
                    <MathFormula tex="Q \operatorname{diag}(\max(\sigma, 0)) Q^T" />.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Proximal Operator', 'Euclidean Projection (Π_C)', 'Firm Non-Expansiveness', 'Normal Cone'],
          references: [
            {
              label: 'Proximité et dualité dans un espace hilbertien',
              authors: 'Moreau, J.-J.',
              venue: 'Bulletin de la Société Mathématique de France, 93, pp. 273–299',
              year: 1965,
            },
            {
              label: 'Proximal Algorithms',
              authors: 'Parikh, N. & Boyd, S.',
              venue: 'Foundations and Trends in Optimization, 1(3), pp. 127–239',
              year: 2014,
            },
          ],
        },
        {
          id: 'l1-soft-thresholding-sparsity-derivation',
          title: 'Deriving L₁ Soft-Thresholding & Sparse Machine Learning (ML) Features',
          subtitle: 'How the proximal operator of λ‖x‖₁ produces exact zeros in Iterative Shrinkage-Thresholding Algorithm (ISTA)',
          tag: 'Internals · Worked Derivation',
          fragments: 0,
          takeaway:
            'Soft-thresholding S_λ(v) = sign(v)·max(|v| − λ, 0) snaps every coordinate with |v_i| ≤ λ identically to 0.0, enabling O(1/k) Iterative Shrinkage-Thresholding Algorithm (ISTA) and O(1/k²) Fast Iterative Shrinkage-Thresholding Algorithm (FISTA) sparse training.',
          visual: (
            <Derivation
              title="Closed-Form Derivation of L₁ Proximal Operator (Soft-Thresholding)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Decompose the separable L₁ proximal problem across coordinates',
                  tex: '\\operatorname{prox}_{\\lambda\\|\\cdot\\|_1}(v) = \\arg\\min_{x \\in \\mathbb{R}^n} \\sum_{i=1}^n \\left( \\lambda |x_i| + \\frac{1}{2}(x_i - v_i)^2 \\right)',
                  note: 'Both λ|x_i| and ½(x_i − v_i)² separate cleanly per coordinate, so we solve n independent 1D scalar problems.',
                },
                {
                  label: 'Solve the smooth positive branch (x_i > 0)',
                  tex: '0 = \\lambda + (x_i - v_i) \\implies x_i^* = v_i - \\lambda \\quad (\\text{valid iff } v_i > \\lambda)',
                  note: 'The derivative of λx_i + ½(x_i − v_i)² is λ + x_i − v_i; positivity x_i^* > 0 requires v_i > λ.',
                },
                {
                  label: 'Solve the smooth negative branch (x_i < 0)',
                  tex: '0 = -\\lambda + (x_i - v_i) \\implies x_i^* = v_i + \\lambda \\quad (\\text{valid iff } v_i < -\\lambda)',
                  note: 'On x_i < 0, the slope of |x_i| is −1, pulling x_i^* upward toward zero by λ whenever v_i < −λ.',
                },
                {
                  label: 'Certify the exact-zero dead-zone (|v_i| ≤ λ) via 0 ∈ ∂φ(0)',
                  tex: '0 \\in \\lambda \\cdot [-1, +1] + (0 - v_i) \\iff v_i \\in [-\\lambda, +\\lambda] \\implies x_i^* = 0 \\iff S_\\lambda(v_i) = \\operatorname{sign}(v_i)\\max(|v_i| - \\lambda, 0)',
                  note: 'Whenever |v_i| ≤ λ, the quadratic pull −v_i is completely absorbed by the L₁ subdifferential [−λ, +λ], snapping feature i to exact 0.0!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Plug two numbers into the derived formula <MathFormula tex="S_\lambda(v_i) = \operatorname{sign}(v_i)\max(|v_i| - \lambda, 0)" />{' '}
                with <MathFormula tex="\lambda = 1.0" /> to feel how the kink creates exact zeros:
              </p>
              <ul>
                <li>
                  <strong>Weak signal (<MathFormula tex="v_i = 0.5" />):</strong> inside the dead-zone{' '}
                  <MathFormula tex="[-1, +1]" />, so the L₁ slope completely holds off the rubber band pulling toward{' '}
                  <MathFormula tex="0.5" /> and outputs exact <MathFormula tex="x_i^* = 0.0" />!
                </li>
                <li>
                  <strong>Strong signal (<MathFormula tex="v_i = -2.5" />):</strong> outside the dead-zone, so it pulls
                  toward zero by <MathFormula tex="\lambda = 1.0" />, outputting{' '}
                  <MathFormula tex="x_i^* = -2.5 + 1.0 = -1.5" />.
                </li>
              </ul>
              <p>
                In composite optimization <MathFormula tex="\min_x L(x) + \lambda \|x\|_1" /> where{' '}
                <MathFormula tex="L" /> is <MathFormula tex="L_f" />-smooth (meaning its gradient{' '}
                <MathFormula tex="\nabla L" /> changes at rate at most <MathFormula tex="L_f" />, from Chapter 1),{' '}
                <strong>Iterative Shrinkage-Thresholding Algorithm (ISTA)</strong> alternates a smooth gradient step with
                the proximal soft-threshold:
              </p>
              <MathFormula tex="x_{k+1} = S_{\alpha \lambda}\!\left(x_k - \alpha \nabla L(x_k)\right), \qquad \alpha \le \frac{1}{L_f}." display />
              <Callout kind="research" title="From O(1/√k) Subgradient to O(1/k²) FISTA">
                Splitting smooth <MathFormula tex="L(x)" /> from non-smooth <MathFormula tex="\lambda \|x\|_1" /> improves
                convergence from <MathFormula tex="O(1/\sqrt{k})" /> (subgradient) to <MathFormula tex="O(1/k)" />{' '}
                (ISTA), and adding Nesterov momentum extrapolation gives the{' '}
                <strong>Fast Iterative Shrinkage-Thresholding Algorithm (FISTA)</strong> with optimal{' '}
                <MathFormula tex="O(1/k^2)" /> rate—while preserving exact IEEE 754 zeros for sparse Machine Learning
                (ML) feature selection!
              </Callout>
            </>
          ),
          terms: [
            'Soft-Thresholding (S_λ)',
            'Iterative Shrinkage-Thresholding Algorithm (ISTA)',
            'Fast Iterative Shrinkage-Thresholding Algorithm (FISTA)',
          ],
          references: [
            {
              label: 'An Iterative Thresholding Algorithm for Linear Inverse Problems with a Sparsity Constraint',
              authors: 'Daubechies, I., Defrise, M., & De Mol, C.',
              venue: 'Communications on Pure and Applied Mathematics, 57(11), pp. 1413–1457',
              year: 2004,
            },
            {
              label: 'A Fast Iterative Shrinkage-Thresholding Algorithm for Linear Inverse Problems',
              authors: 'Beck, A. & Teboulle, M.',
              venue: 'SIAM Journal on Imaging Sciences, 2(1), pp. 183–202',
              year: 2009,
            },
          ],
        },
        {
          id: 'simplex-water-filling-and-code',
          title: 'Simplex Projection Π_{Δⁿ}(v): Water-Filling & Exact Algorithm',
          subtitle: 'Projecting dense logits or portfolio weights onto Δⁿ = {x ≥ 0 : 1ᵀx = 1} via the obtuse-angle projection optimality threshold τ',
          tag: 'Internals · Production Algorithm',
          fragments: 0,
          takeaway:
            'Projecting onto the probability simplex clips negative entries via p_i = max(v_i − τ, 0), solving for the unique water level τ in O(n log n) time.',
          visual: (
            <CodeWalkthrough
              title="Exact O(n log n) Euclidean Projection onto the Probability Simplex"
              filename="simplex_projection.py"
              language="python"
              code={SIMPLEX_PROJECTION_CODE}
              steps={[
                {
                  title: 'Sort entries descending to order active coordinates',
                  lines: [4, 5, 6],
                  tag: 'Active Set Ordering',
                  explanation:
                    'Because p_i = max(v_i − τ, 0) is monotone in v_i, the strictly positive support {i : p_i > 0} must be a prefix of the sorted descending coordinates u[0..rho].',
                },
                {
                  title: 'Scan prefix sums to find exact active cutoff rho',
                  lines: [7, 8, 9, 10, 11, 12, 13],
                  tag: 'Water-Filling Test',
                  explanation:
                    'If exactly j + 1 entries survive, their sum equals 1 iff tau_candidate = (sum(u[:j+1]) - 1) / (j + 1). The largest j with u[j] > tau_candidate uniquely identifies the active set.',
                },
                {
                  title: 'Compute shift τ and clip negative entries to zero',
                  lines: [14, 15, 16, 17],
                  tag: 'Obtuse-Angle Projection',
                  explanation:
                    'Shifting by τ and taking max(v_i − τ, 0) enforces non-negativity, unit sum, and the obtuse-angle variational inequality simultaneously—producing sparse exact-zero probabilities!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Hand-trace the water-filling loop on <MathFormula tex="v = [0.8, 0.6, -0.4]" />:</strong>
              </p>
              <ol>
                <li>
                  Sort descending: <code>u = [0.8, 0.6, -0.4]</code>.
                </li>
                <li>
                  <code>j = 0</code>: <code>prefix_sum = 0.8</code>, <code>tau_candidate = (0.8 - 1) / 1 = -0.2</code>.
                  Since <code>0.8 - (-0.2) = 1.0 &gt; 0</code>, set <code>rho = 0</code>.
                </li>
                <li>
                  <code>j = 1</code>: <code>prefix_sum = 1.4</code>, <code>tau_candidate = (1.4 - 1) / 2 = 0.2</code>.
                  Since <code>0.6 - 0.2 = 0.4 &gt; 0</code>, update <code>rho = 1</code>.
                </li>
                <li>
                  <code>j = 2</code>: <code>prefix_sum = 1.0</code>, <code>tau_candidate = (1.0 - 1) / 3 = 0.0</code>.
                  Since <code>-0.4 - 0.0 = -0.4 &lt;= 0</code>, <code>rho</code> stays <code>1</code>!
                </li>
                <li>
                  Compute final <code>tau = (1.4 - 1) / 2 = 0.2</code> and clip:{' '}
                  <code>[max(0.8-0.2, 0), max(0.6-0.2, 0), max(-0.4-0.2, 0)] = [0.6, 0.4, 0.0]</code>—nonnegative, exact
                  zero on the third slot, and sums to <MathFormula tex="1.0" />!
                </li>
              </ol>
              <p>
                Why does water-filling take the exact form <MathFormula tex="p_i^* = \max(v_i - \tau, 0)" />? Apply our{' '}
                <strong>first-order obtuse-angle projection optimality condition</strong>{' '}
                <MathFormula tex="(v - p^*)^T (y - p^*) \le 0 \;\;\forall y \in \Delta^n" />: setting{' '}
                <MathFormula tex="\tau = (v - p^*)^T p^*" />, testing every standard basis vertex{' '}
                <MathFormula tex="y = e_i \in \Delta^n" /> gives <MathFormula tex="v_i - p_i^* \le \tau" /> for all{' '}
                <MathFormula tex="i" />, with equality <MathFormula tex="v_i - p_i^* = \tau" /> whenever{' '}
                <MathFormula tex="p_i^* &gt; 0" /> (and <MathFormula tex="p_i^* = 0" /> when{' '}
                <MathFormula tex="v_i \le \tau" />). (In Chapter 4, we will also recover this same threshold{' '}
                <MathFormula tex="\tau" /> algebraically as the Lagrange multiplier in the Karush–Kuhn–Tucker (KKT)
                optimality conditions.)
              </p>
              <Callout kind="research" title="Sparsemax Attention in Neural Networks">
                Replacing <MathFormula tex="\operatorname{softmax}(v)" /> with{' '}
                <MathFormula tex="\operatorname{sparsemax}(v) = \Pi_{\Delta^n}(v)" /> yields exact zero attention
                weights on irrelevant tokens—giving interpretable sparse probability distributions without changing the
                simplex constraint!
              </Callout>
            </>
          ),
          terms: ['Probability Simplex Projection', 'Obtuse-Angle Projection Criterion', 'Water-Filling Threshold'],
          references: [
            {
              label: 'Efficient Projections onto the l1-Ball for Learning in High Dimensions',
              authors: 'Duchi, J., Shalev-Shwartz, S., Singer, Y., & Chandra, T.',
              venue: 'Proceedings of the 25th International Conference on Machine Learning (ICML)',
              year: 2008,
            },
            {
              label: 'From Softmax to Sparsemax: A Sparse Model of Attention and Multi-Label Classification',
              authors: 'Martins, A. F. T. & Astudillo, R. F.',
              venue: 'Proceedings of the 33rd International Conference on Machine Learning (ICML)',
              year: 2016,
            },
          ],
        },
        {
          id: 'convex-geometry-interactive-lab',
          title: 'Interactive Lab: Convexity, Subgradient Fans & Proximal Projection',
          subtitle: 'Predict–Observe–Explain (POE) across Jensen chords, |x| kinks, L₁ soft-thresholding, and simplex projection',
          tag: 'Interactive Lab · Section 2.2.2',
          fragments: 0,
          takeaway:
            'Every geometric test in Chapter 2—Jensen chords, ∇²f ≽ 0, 0 ∈ ∂f(x*), soft-thresholding dead-zones, and obtuse-angle projection—reduces to verifying supporting hyperplanes.',
          visual: <ConvexGeometryLab />,
          notes: (
            <>
              <p>
                Before clicking <strong>Next</strong> in each preset, pick your answer in the{' '}
                <strong>Predict:</strong> row—testing your intuition first makes the geometric reveal stick far better!
                Work through all four presets using the Step-0{' '}
                <strong>Predict–Observe–Explain (POE)</strong> workflow:
              </p>
              <ol>
                <li>
                  <strong>Jensen &amp; Hessian:</strong> Watch the chord midpoint sit below <MathFormula tex="f(0) = 2" />{' '}
                  where <MathFormula tex="f''(0) = -6 &lt; 0" />.
                </li>
                <li>
                  <strong>Subgradient Fan:</strong> Sweep <MathFormula tex="g \in [-0.5, +1.5]" /> at the corner{' '}
                  <MathFormula tex="x = 0" /> and verify <MathFormula tex="g = 0" /> globally underestimates{' '}
                  <MathFormula tex="f" />.
                </li>
                <li>
                  <strong>L₁ Soft-Thresholding:</strong> Observe why <MathFormula tex="|v| = 0.8 \le \lambda = 1.2" />{' '}
                  lands inside the dead-zone and snaps to <MathFormula tex="x^* = 0.0" />.
                </li>
                <li>
                  <strong>Simplex Projection:</strong> Verify that naive affine projection lands outside{' '}
                  <MathFormula tex="\Delta^2" />, while <MathFormula tex="p^* = (1.0, 0.0)" /> satisfies the
                  obtuse-angle criterion <MathFormula tex="(v - p^*)^T (y - p^*) \le 0" />.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Soft-Thresholding (S_λ)',
            'Euclidean Projection (Π_C)',
          ],
        },
        {
          id: 'check-proximal-and-projection',
          title: 'Diagnostic Check: Soft-Thresholding & Sparse Feature Selection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          takeaway:
            'In the Iterative Shrinkage-Thresholding Algorithm (ISTA), the proximal threshold is τ = αλ: every entry with |v_i| ≤ αλ snaps identically to 0.0, while larger entries shrink toward zero by αλ.',
          visual: (
            <CheckQuestion
              scenario="A sparse Least Absolute Shrinkage and Selection Operator (LASSO) model executes one Iterative Shrinkage-Thresholding Algorithm (ISTA) proximal step x_{k+1} = prox_{α λ ‖·‖₁}(v) with step size α = 0.5, regularization λ = 0.8 (effective threshold τ = αλ = 0.4), and gradient-step vector v = [1.1, −0.35, 0.40, −0.9]ᵀ."
              prompt="What is the resulting sparse iterate x_{k+1}?"
              options={[
                {
                  id: 'a',
                  label: '[0.70, −0.35, 0.40, −0.50]ᵀ (hard-thresholds only |v_i| < 0.4)',
                  detail: 'Leaves coordinates inside [−0.4, +0.4] unclipped when |v_i| = 0.35 or 0.40.',
                },
                {
                  id: 'b',
                  label: '[0.79, −0.25, 0.29, −0.64]ᵀ (multiplicative Ridge shrinkage v / (1 + 0.4))',
                  detail: 'Applies L₂ quadratic proximal scaling instead of L₁ soft-thresholding.',
                },
                {
                  id: 'c',
                  label: '[0.70, 0.00, 0.00, −0.50]ᵀ (S_{0.4}(v) = sign(v)·max(|v| − 0.4, 0))',
                  detail: 'Snaps both −0.35 and boundary +0.40 to exact 0.00 and shrinks survivors by 0.40.',
                },
                {
                  id: 'd',
                  label: '[0.30, 0.00, 0.00, −0.10]ᵀ (subtracts unscaled λ = 0.8)',
                  detail: 'Uses λ = 0.8 directly instead of the step-scaled threshold τ = αλ = 0.4.',
                },
              ]}
              correctId="c"
              explanation="With step size α = 0.5 and penalty λ = 0.8, the proximal parameter is τ = αλ = 0.4. Applying S_{0.4}(v_i) = sign(v_i)·max(|v_i| − 0.4, 0) coordinate-wise gives: 1.1 − 0.4 = 0.70; |−0.35| ≤ 0.4 ⇒ 0.00; |0.40| ≤ 0.4 ⇒ 0.00 (boundary belongs to the dead-zone!); and −(0.9 − 0.4) = −0.50. Unlike L₂ Ridge scaling (Option B), L₁ soft-thresholding produces exact sparsity."
            />
          ),
          notes: (
            <>
              <p>
                First compute the effective threshold carefully: in ISTA, the proximal step uses{' '}
                <MathFormula tex="\tau = \alpha \lambda = 0.5 \times 0.8 = 0.4" /> (forgetting <MathFormula tex="\alpha" />{' '}
                gives the wrong Option D!). Now check all four coordinates of{' '}
                <MathFormula tex="v = [1.1, -0.35, 0.40, -0.9]^T" /> and verify the subgradient balance{' '}
                <MathFormula tex="(v_i - x_i^*)/\tau \in \partial |x_i^*|" />:
              </p>
              <ul>
                <li>
                  <MathFormula tex="v_1 = 1.1 &gt; 0.4" />: shrink by <MathFormula tex="0.4" /> to{' '}
                  <MathFormula tex="x_1^* = 0.70" />. Check: <MathFormula tex="(1.1 - 0.7)/0.4 = +1 \in \partial|0.7|" /> ✓.
                </li>
                <li>
                  <MathFormula tex="v_2 = -0.35 \in [-0.4, 0.4]" />: snap to <MathFormula tex="x_2^* = 0.00" />. Check:{' '}
                  <MathFormula tex="(-0.35 - 0)/0.4 = -0.875 \in [-1, +1]" /> ✓.
                </li>
                <li>
                  <MathFormula tex="v_3 = 0.40" /> (right on the boundary!): because <MathFormula tex="0.40 \le 0.40" />,
                  it snaps to exact <MathFormula tex="x_3^* = 0.00" />. Check:{' '}
                  <MathFormula tex="(0.40 - 0)/0.4 = +1 \in [-1, +1]" /> ✓.
                </li>
                <li>
                  <MathFormula tex="v_4 = -0.9 &lt; -0.4" />: shift upward by <MathFormula tex="0.4" /> to{' '}
                  <MathFormula tex="x_4^* = -0.50" />. Check:{' '}
                  <MathFormula tex="(-0.9 - (-0.5))/0.4 = -1 \in \partial|-0.5|" /> ✓.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
