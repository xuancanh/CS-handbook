import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function FubiniSlicingSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Type I vertical slicing versus Type II horizontal slicing of the triangle region 0 <= y <= x <= 1"
    >
      {/* Left: Hard order dx dy */}
      <rect x="14" y="14" width="388" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="32" y="38" fontSize="11" fontWeight="700" fill="var(--danger)">Hard Order: ∫₀¹ (∫_y¹ e^(x²) dx) dy</text>
      <polygon points="88,168 256,168 256,64" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="152" y="124" width="104" height="12" fill="var(--danger)" fillOpacity="0.35" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="266" y="133" fontSize="9.2" fontWeight="700" fill="var(--danger)">x goes y → 1</text>
      <text x="150" y="185" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">0 ≤ x ≤ 1</text>
      <text x="146" y="110" fontSize="9.1" fill="var(--accent)" fontWeight="600">y = x</text>
      <text x="32" y="196" fontSize="8.8" fill="var(--danger)">Inner ∫ e^(x²) dx has NO elementary antiderivative!</text>

      {/* Right: Easy order dy dx */}
      <rect x="418" y="14" width="388" height="190" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="436" y="38" fontSize="11" fontWeight="700" fill="var(--ok)">Swapped (Fubini): ∫₀¹ (∫₀ˣ e^(x²) dy) dx</text>
      <polygon points="492,168 660,168 660,64" fill="var(--ok)" fillOpacity="0.16" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="592" y="106" width="12" height="62" fill="var(--ok)" fillOpacity="0.45" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="614" y="140" fontSize="9.2" fontWeight="700" fill="var(--ok)">y goes 0 → x</text>
      <text x="554" y="185" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">Same triangle R!</text>
      <text x="436" y="196" fontSize="8.8" fill="var(--ok)">Inner ∫ dy = x multiplies e^(x²) → instant u-sub (e−1)/2!</text>
    </svg>
  );
}

function PolarCellSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Polar coordinate cell dr by dtheta mapping to a curved wedge of area r dr dtheta, plus 3D cylindrical and spherical Jacobian factors"
    >
      <defs>
        <marker id="pol-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Parameter rect */}
      <rect x="16" y="16" width="184" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="38" fontSize="10.8" fontWeight="700" fill="var(--text)">(r, θ) Rectangle</text>
      <rect x="64" y="88" width="76" height="62" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="102" y="167" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">dr</text>
      <text x="48" y="122" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">dθ</text>
      <text x="108" y="188" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Area = dr · dθ</text>

      <line x1="208" y1="110" x2="256" y2="110" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#pol-arr)" />
      <text x="232" y="98" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">|det J|=r</text>

      {/* Curved wedge */}
      <rect x="266" y="16" width="230" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="282" y="38" fontSize="10.8" fontWeight="700" fill="var(--text)">(x, y) Curved Wedge</text>
      <circle cx="298" cy="168" r="3" fill="var(--text)" />
      <path d="M 380 120 A 95 95 0 0 0 364 90 L 424 58 A 145 145 0 0 1 446 98 Z" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <line x1="298" y1="168" x2="380" y2="120" stroke="var(--text-faint)" strokeDasharray="3 2" />
      <text x="336" y="138" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">r</text>
      <text x="415" y="124" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">dr</text>
      <text x="356" y="84" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">r·dθ</text>
      <text x="382" y="188" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--ok)">dA ≈ (dr)(r dθ) = r dr dθ</text>

      {/* Reference table */}
      <rect x="514" y="16" width="290" height="186" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="532" y="40" fontSize="11" fontWeight="700" fill="var(--purple)">Standard Volume Jacobians</text>
      <rect x="530" y="56" width="258" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="542" y="79" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">Polar (2D):      dA = r dr dθ</text>
      <rect x="530" y="102" width="258" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="542" y="125" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">Cylindrical:     dV = r dr dθ dz</text>
      <rect x="530" y="148" width="258" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="542" y="171" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">Spherical (φ∈[0,π]): r²sinφ dr dφ dθ</text>
    </svg>
  );
}

const BOX_MULLER_FLOW_CODE = `import numpy as np

def box_muller(n_pairs=100_000, seed=42):
    """Transform Uniform(0,1)^2 -> independent N(0,1)^2 via polar |det J|."""
    rng = np.random.default_rng(seed)
    u1 = np.clip(rng.random(n_pairs), 1e-12, 1.0)
    u2 = rng.random(n_pairs)
    r = np.sqrt(-2.0 * np.log(u1))
    theta = 2.0 * np.pi * u2
    return r * np.cos(theta), r * np.sin(theta)

z0, z1 = box_muller()
print(f"mean=({z0.mean():.3f}, {z1.mean():.3f}), var=({z0.var():.3f}, {z1.var():.3f})")

# Affine Coupling Layer (RealNVP) — triangular Jacobian => O(d) log|det J|!
def affine_coupling_forward(x_a, x_b, s_net, t_net):
    """x = (x_a, x_b) -> y = (y_a, y_b), returning log|det J|."""
    y_a = x_a
    s = s_net(x_a)               # scale vector (same shape as x_b)
    t = t_net(x_a)               # shift vector
    y_b = x_b * np.exp(s) + t
    log_det_j = np.sum(s, axis=-1)
    return y_a, y_b, log_det_j

def affine_coupling_inverse(y_a, y_b, s_net, t_net):
    x_a = y_a
    x_b = (y_b - t_net(x_a)) * np.exp(-s_net(x_a))
    return x_a, x_b`;

export const multipleIntegralsAndJacobiansTopic: Topic = {
  id: 'calc-06-multiple-integrals-jacobians',
  number: '6.1',
  title: 'Multiple Integrals, Fubini & Jacobian Change of Variables',
  summary:
    'Iterated integrals and order-swapping via Fubini/Tonelli, polar/cylindrical/spherical volume elements |det J|, the Box–Muller Gaussian generator, and exact log-density tracking in Normalizing Flows.',
  status: 'ready',
  sections: [
    {
      id: 'calc-06-s1-fubini',
      number: '6.1.1',
      title: 'Double/Triple Integrals & Fubini’s Theorem',
      depth: 'concept',
      summary:
        'Accumulate density over 2D/3D regions via Riemann box sums, slice regions cleanly, and swap integration order safely with Fubini and Tonelli.',
      terms: [
        'Double / triple integral',
        'Iterated integral',
        'Fubini’s theorem',
        'Tonelli’s theorem',
        'Type I / Type II region',
      ],
      slides: [
        {
          id: 'calc-06-s1-vocab',
          title: 'Accumulating Over Regions in ℝ² & ℝ³ (Primer)',
          subtitle: 'One integral sums over an interval; multiple integrals sum over areas and volumes.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Fubini lets you slice a multidimensional integral one variable at a time — choosing the easiest order!',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Why We Need Multiple Integrals</div>
                <ul style={{ fontSize: '0.82rem', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                  <li><strong>Volume</strong> under a surface <MathFormula tex="z = f(x, y)" />.</li>
                  <li><strong>Mass / center of mass</strong> of a variable-density object <MathFormula tex="\rho(x, y, z)" />.</li>
                  <li><strong>Joint probability</strong> <MathFormula tex="\iint_A p(x, y)\,dx\,dy" /> and marginalization.</li>
                  <li><strong>Total radiance</strong> received over a 2D pixel or hemisphere in rendering.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Plain-English Vocabulary</div>
                <ul style={{ fontSize: '0.82rem', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                  <li><strong>Riemann box sum:</strong> <MathFormula tex="\sum f(x_i^*, y_j^*)\,\Delta A_{ij}" /> over tiny tiles.</li>
                  <li><strong>Iterated integral:</strong> nest two 1D integrals (hold outer var constant!).</li>
                  <li><strong>Fubini&apos;s theorem:</strong> swap order if <MathFormula tex="\iint |f| < \infty" />.</li>
                  <li><strong>Tonelli&apos;s theorem:</strong> swap freely whenever <MathFormula tex="f \ge 0" />!</li>
                </ul>
              </div>
              <Fragment index={1} style={{ gridColumn: '1 / -1' }}>
                <Callout kind="invariant" title="Sibling Boundary Note">
                  Here we master geometric slicing and classical Riemann/Fubini calculations. Abstract σ-algebras, Lebesgue measure axioms, and product measures belong to the <strong>Probability &amp; Statistics</strong> handbook (<code>probstat</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of a double integral <MathFormula tex="\iint_R f(x, y)\,dA" /> like slicing a loaf of bread: you can cut left-to-right (integrate <MathFormula tex="y" /> first to get each slice&apos;s cross-sectional area, then sum over <MathFormula tex="x" />), or front-to-back (integrate <MathFormula tex="x" /> first, then sum over <MathFormula tex="y" />).
              </p>
              <p>
                <strong>Fubini&apos;s theorem</strong> guarantees both slicing directions return the exact same number whenever the function is continuous on a bounded region (or more generally, absolutely integrable: <MathFormula tex="\iint |f| < \infty" />).
              </p>
            </>
          ),
        },
        {
          id: 'calc-06-s1-slicing',
          title: 'Visualizing Order Reversal on a Triangle',
          subtitle: 'Sketch the region R first — never blindly swap just the limit numbers!',
          tag: 'Geometric Intuition',
          fragments: 0,
          takeaway: 'When swapping dx dy ↔ dy dx, redraw the domain and re-read entry and exit curves along the new slice direction.',
          visual: <FubiniSlicingSvg />,
          notes: (
            <>
              <p>
                Look at the triangle bounded by <MathFormula tex="y = 0" />, <MathFormula tex="x = 1" />, and <MathFormula tex="y = x" />.
                On the left, horizontal red strips run from the diagonal <MathFormula tex="x = y" /> to the right wall <MathFormula tex="x = 1" />. That forces you to integrate <MathFormula tex="e^{x^2}" /> with respect to <MathFormula tex="x" /> first — dead end!
              </p>
              <p>
                On the right, vertical green strips cover the <em>exact same triangle</em>, running from <MathFormula tex="y = 0" /> up to <MathFormula tex="y = x" />. Because <MathFormula tex="e^{x^2}" /> is constant along a vertical strip, the inner integral simply multiplies by height <MathFormula tex="x" /> — unlocking an elementary substitution!
              </p>
            </>
          ),
        },
        {
          id: 'calc-06-s1-worked',
          title: 'Worked Example: Swapping Order to Unlock ∫ e^(x²)',
          subtitle: 'Turn an impossible inner integral into a three-line hand calculation.',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'Always sketch the inequalities defining R before rewriting the bounds of integration.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Evaluate I = ∫₀¹ ∫_y¹ e^(x²) dx dy"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Read the domain inequalities from the original limits',
                    tex: '0 \\le y \\le 1, \\quad y \\le x \\le 1 \\iff 0 \\le x \\le 1, \\quad 0 \\le y \\le x',
                    note: 'The region is the lower-right triangle beneath the diagonal y = x.',
                  },
                  {
                    label: 'Swap order via Fubini and evaluate inner dy integral',
                    tex: 'I = \\int_0^1 e^{x^2} \\left(\\int_0^x 1\\,dy\\right) dx = \\int_0^1 x\\,e^{x^2}\\,dx',
                    note: 'Because e^(x²) is independent of y, it factors cleanly outside the inner integral!',
                  },
                  {
                    label: 'Substitute u = x², du = 2x dx (limits 0 → 1)',
                    tex: 'I = \\frac{1}{2}\\int_0^1 e^u\\,du = \\frac{e - 1}{2} \\approx 0.8591',
                    note: 'No numerical quadrature or error function erf(x) needed at all.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Quick Sanity Bound">
                  Triangle area is <MathFormula tex="\frac{1}{2}" />. On <MathFormula tex="[0, 1]" />, <MathFormula tex="1 \le e^{x^2} \le e \approx 2.718" />, so the integral must sit between <MathFormula tex="0.5" /> and <MathFormula tex="1.359" />. Our answer <MathFormula tex="0.8591" /> sits right in the sweet spot!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Always perform a 5-second bounding check like the one in the callout after evaluating any multiple integral. Multiply minimum value × area and maximum value × area — catching a dropped factor of <MathFormula tex="1/2" /> or swapped limit takes seconds!
              </p>
            </>
          ),
        },
        {
          id: 'calc-06-s1-counterexample',
          title: 'When Fubini Fails & Retrieval Check',
          subtitle: 'Absolute integrability ∬ |f| < ∞ is not optional for sign-changing functions.',
          tag: 'Edge Case & Check',
          fragments: 1,
          takeaway: 'If ∬ |f| = ∞, swapping order can change the answer — even on the finite square [0, 1]²!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Classic Counterexample on [0, 1] × [0, 1]</div>
                <MathFormula
                  display
                  tex="f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}"
                />
                <p style={{ fontSize: '0.82rem', margin: '0.2rem 0 0', color: 'var(--text-secondary)' }}>
                  Integrating <MathFormula tex="dx" /> first gives <MathFormula tex="\int_0^1 \frac{1}{1+y^2}\,dy = +\frac{\pi}{4}" />, while integrating <MathFormula tex="dy" /> first gives <MathFormula tex="-\frac{\pi}{4}" />! Why? Near <MathFormula tex="(0,0)" />, <MathFormula tex="|f| \sim 1/r^2" />, so <MathFormula tex="\iint |f|\,r\,dr\,d\theta = \int \frac{dr}{r} = +\infty" /> — Fubini&apos;s hypothesis is violated.
                </p>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="When is it ALWAYS valid to swap the order of integration in a double integral without first checking |f|?"
                  options={[
                    { id: 'a', label: 'Whenever both iterated integrals return finite numbers.' },
                    { id: 'b', label: 'Whenever the domain is a bounded unit square [0, 1]².' },
                    { id: 'c', label: 'Whenever f(x, y) ≥ 0 everywhere on the domain (Tonelli’s theorem).' },
                    { id: 'd', label: 'Whenever f(x, y) is antisymmetric: f(y, x) = −f(x, y).' },
                  ]}
                  correctId="c"
                  explanation="Tonelli’s theorem allows free swapping for any non-negative measurable function f ≥ 0 (even if the value is +∞!). Options A, B, and D all fail on the counterexample f(x,y) = (x² − y²)/(x² + y²)² on [0,1]², where both iterated orders are finite (+π/4 and −π/4) yet unequal."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                What a sharp interview trap! Many people assume &ldquo;if both orders give finite answers, they must agree.&rdquo; The counterexample on <MathFormula tex="[0, 1]^2" /> proves otherwise: positive and negative infinities near the origin cancel differently depending on which direction you slice first.
              </p>
              <p>
                Non-negative functions (<MathFormula tex="f \ge 0" />, like probability densities or mass densities) never suffer cancellation, so Tonelli&apos;s theorem lets you swap freely.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'calc-06-s2-change-of-variables',
      number: '6.1.2',
      title: 'Change of Variables |det J|, Box–Muller & Normalizing Flows',
      depth: 'mechanism',
      summary:
        'Transform curved integration domains and probability densities cleanly using |det J|, derive the Gaussian integral and Box–Muller transform, and understand Normalizing Flows.',
      terms: [
        'Jacobian determinant |det J|',
        'Polar / cylindrical / spherical coordinates',
        'Gaussian integral',
        'Box–Muller transform',
        'Normalizing Flow',
        'Affine coupling layer',
      ],
      slides: [
        {
          id: 'calc-06-s2-vocab',
          title: 'Stretching Area & Volume Under Coordinate Maps (Primer)',
          subtitle: 'Just like u-substitution multiplies by |dx/du|, 2D/3D substitution multiplies by |det J|.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Never forget the absolute value |det J| — an orientation-reversing map still has positive area/probability!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PolarCellSvg />
              <Fragment index={1}>
                <MathFormula
                  display
                  tex="\iint_R f(x, y)\,dx\,dy = \iint_S f\big(T(u, v)\big)\,\left|\det J_T(u, v)\right|\,du\,dv"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the green curved wedge on the canvas: far from the origin, a fixed angular step <MathFormula tex="d\theta" /> sweeps out a <em>wider</em> arc of length <MathFormula tex="r\,d\theta" /> (just like lanes on the outside of a running track are longer than the inside lane!).
              </p>
              <p>
                The determinant <MathFormula tex="|\det J_T|" /> automatically measures that exact local area or volume stretch factor for <em>any</em> smooth invertible map <MathFormula tex="T" />: <MathFormula tex="r" /> for polar/cylindrical, and <MathFormula tex="r^2\sin\phi" /> for spherical coordinates (where <MathFormula tex="\phi \in [0, \pi]" /> is the polar angle from the north pole).
              </p>
            </>
          ),
        },
        {
          id: 'calc-06-s2-worked',
          title: 'Worked Example: Gaussian Integral & Box–Muller Transform',
          subtitle: 'Compute ∫ e^(−x²) dx using polar coordinates and turn Uniform noise into Normal samples.',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'Box–Muller is literally the polar Gaussian integral run in reverse as a bijection!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Gaussian Integral I = ∫₋∞^∞ e^(−x²) dx & Box–Muller Jacobian"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Square the 1D integral to enter 2D',
                    tex: 'I^2 = \\left(\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx\\right)\\left(\\int_{-\\infty}^{\\infty} e^{-y^2}\\,dy\\right) = \\iint_{\\mathbb{R}^2} e^{-(x^2+y^2)}\\,dx\\,dy',
                    note: 'By Tonelli (integrand > 0), combining into a double integral is exact.',
                  },
                  {
                    label: 'Switch to polar coordinates (dx dy = r dr dθ)',
                    tex: 'I^2 = \\int_0^{2\\pi} \\int_0^{\\infty} e^{-r^2}\\,r\\,dr\\,d\\theta = 2\\pi \\left[-\\tfrac{1}{2}e^{-r^2}\\right]_0^\\infty = \\pi \\implies I = \\sqrt{\\pi}',
                    note: 'The Jacobian factor r makes −2r e^(−r²) an exact derivative!',
                  },
                  {
                    label: 'Derive Box–Muller from U₁, U₂ ~ Uniform(0, 1)',
                    tex: 'R = \\sqrt{-2\\ln U_1}, \\quad \\Theta = 2\\pi U_2, \\quad (Z_1, Z_2) = (R\\cos\\Theta,\\, R\\sin\\Theta)',
                    note: 'Check density: e^(−R²/2) = U₁ and R dR dΘ = dU₁ · 2π dU₂ ⇒ p(z₁, z₂) = (1/2π) e^(−(z₁²+z₂²)/2)!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Numerical Edge Case">
                  In code, guard against <MathFormula tex="U_1 = 0" /> because <MathFormula tex="\ln(0) = -\infty" /> produces <code>NaN</code>/<code>Inf</code> samples! Always clamp or sample from <MathFormula tex="(0, 1]" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how multiplying <MathFormula tex="I \times I" /> unlocks polar coordinates: <MathFormula tex="x^2 + y^2" /> collapses to <MathFormula tex="r^2" />, and the Jacobian <MathFormula tex="r" /> provides the exact chain-rule factor needed to integrate <MathFormula tex="e^{-r^2}" /> by hand!
              </p>
              <p>
                Even better: writing <MathFormula tex="U_1 = e^{-R^2/2}" /> says <MathFormula tex="R^2 \sim \text{Exp}(1/2) = \chi^2_2" />, and pairing with a uniform angle <MathFormula tex="\Theta \sim \text{Unif}(0, 2\pi)" /> generates two <strong>perfectly independent</strong> standard normal samples <MathFormula tex="Z_1, Z_2 \sim \mathcal{N}(0, 1)" />.
              </p>
            </>
          ),
        },
        {
          id: 'calc-06-s2-flows',
          title: 'Normalizing Flows & Tractable log|det J|',
          subtitle: 'Transforming simple Gaussian noise z into rich data densities p_X(x) exactly.',
          tag: 'Modern Application',
          fragments: 1,
          takeaway: 'Probability is conserved under diffeomorphisms: p_X(x) = p_Z(f⁻¹(x)) · |det J_{f⁻¹}(x)|.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Change-of-Variables Density Formula (Exact Likelihood)</div>
                <MathFormula
                  display
                  tex="\log p_X(x) = \log p_Z\!\big(f^{-1}(x)\big) + \log \left|\det J_{f^{-1}}(x)\right| = \log p_Z(z) - \log \left|\det J_f(z)\right|"
                />
                <p style={{ fontSize: '0.82rem', margin: '0.2rem 0 0', color: 'var(--text-secondary)' }}>
                  Here <MathFormula tex="x = f(z)" /> is a smooth invertible neural map (<strong>Normalizing Flow</strong>) from base distribution <MathFormula tex="p_Z" /> (usually <MathFormula tex="\mathcal{N}(0, I)" />) to data <MathFormula tex="x \in \mathbb{R}^d" />. If <MathFormula tex="f" /> stretches volume locally (<MathFormula tex="|\det J_f| > 1" />), the density must spread thinner (subtract <MathFormula tex="\log|\det J_f|" />)!
                </p>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Naive Dense Flow: O(d³)</div>
                    <p style={{ fontSize: '0.81rem', margin: 0 }}>
                      Computing <MathFormula tex="\det J_f" /> for an arbitrary <MathFormula tex="d \times d" /> Jacobian takes <MathFormula tex="O(d^3)" /> FLOPs — infeasible for images with <MathFormula tex="d = 10^5" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Triangular / Coupling Layers: O(d)</div>
                    <p style={{ fontSize: '0.81rem', margin: 0 }}>
                      If <MathFormula tex="J_f" /> is lower triangular (RealNVP, Glow, Masked Autoregressive Flows), <MathFormula tex="\log|\det J_f| = \sum_i \log|(J_f)_{ii}|" /> in linear <MathFormula tex="O(d)" /> time — and inversion is trivial!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the sign intuition! Think of stretching a rubber sheet carrying painted probability ink: if you double the area (<MathFormula tex="|\det J_f| = 2" />), the ink density gets cut in half (<MathFormula tex="p_X = p_Z / 2" />). Taking logs turns division into <MathFormula tex="-\log|\det J_f|" />.
              </p>
              <p>
                In 2024–2026 generative modeling, discrete Normalizing Flows evolved into <strong>Continuous Normalizing Flows (CNFs)</strong> and <strong>Flow Matching</strong>, where the determinant becomes a trace <MathFormula tex="\frac{d}{dt}\log p_t = -\nabla \cdot v_t" /> (the instantaneous divergence theorem we meet next!).
              </p>
            </>
          ),
        },
        {
          id: 'calc-06-s2-code-check',
          title: 'Box–Muller & RealNVP Coupling Layer in Python',
          subtitle: 'Inspect how triangular Jacobians keep both forward sampling and exact log-likelihood O(d).',
          tag: 'Code & Check',
          fragments: 1,
          takeaway: 'In an affine coupling layer, s(x_a) and t(x_a) can be arbitrarily deep non-invertible neural networks!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Box–Muller & Affine Coupling Layer"
                filename="jacobian_flows.py"
                language="python"
                code={BOX_MULLER_FLOW_CODE}
                steps={[
                  {
                    title: 'Safe Box–Muller clamping',
                    lines: [5, 10],
                    explanation: 'Clipping u1 away from 0 avoids log(0) = -inf while producing independent standard normal pairs (z0, z1) directly from the polar Jacobian.',
                  },
                  {
                    title: 'Affine coupling forward pass',
                    lines: [16, 23],
                    explanation: 'Because y_a = x_a ignores x_b, the Jacobian is block lower-triangular: [[I, 0], [*, diag(exp(s))]]. Its log|det J| is just sum(s)!',
                  },
                  {
                    title: 'Exact O(1)-pass inverse',
                    lines: [25, 28],
                    explanation: 'Because x_a passes through unchanged, you can recompute s(x_a) and t(x_a) verbatim during inversion — s_net and t_net never need to be invertible themselves.',
                  },
                ]}
              />
              <Fragment index={1}>
                <CheckQuestion
                  prompt="A 2D diffeomorphism f(z₁, z₂) = (z₁, 3 z₂ + z₁²) maps Z ~ N(0, I₂) to X = f(Z). What is the Jacobian determinant factor used in p_X(x) = p_Z(f⁻¹(x)) / |det J_f(z)|?"
                  options={[
                    { id: 'a', label: '|det J_f| = 3 everywhere (so log|det J_f| = ln 3).' },
                    { id: 'b', label: '|det J_f| = 3 + 2z₁ (depends on z₁).' },
                    { id: 'c', label: '|det J_f| = 2z₁ (shear dominates).' },
                    { id: 'd', label: '|det J_f| = 1 (volume preserving).' },
                  ]}
                  correctId="a"
                  explanation="J_f = [[1, 0], [2z₁, 3]] is lower triangular. The determinant of a triangular matrix is the product of its diagonal entries: 1 × 3 = 3! The off-diagonal term 2z₁ only shears the cell without changing its area."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause and appreciate the magic of <code>affine_coupling_forward</code>: even though the neural networks <code>s_net</code> and <code>t_net</code> can be huge MLPs or Transformers that are completely non-invertible, the overall layer <em>is</em> smoothly invertible with exact determinant <MathFormula tex="\exp(\sum s)" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
