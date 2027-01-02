import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function DampingRegimesSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three damping regimes for second-order harmonic oscillator: underdamped oscillation, critically damped fastest settle, and overdamped sluggish decay"
    >
      <rect x="14" y="14" width="792" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Axes */}
      <line x1="62" y1="142" x2="778" y2="142" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="62" y1="36" x2="62" y2="178" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="774" y="158" textAnchor="end" fontSize="9.5" fill="var(--text-faint)">time t →</text>
      <text x="48" y="48" textAnchor="end" fontSize="9.5" fill="var(--text-faint)">y(t)</text>

      {/* Underdamped */}
      <path
        d="M 62 56 Q 112 184 162 172 Q 212 100 262 118 Q 312 158 362 149 Q 412 134 462 139 Q 512 145 580 142 L 770 142"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
      />
      {/* Critically damped */}
      <path d="M 62 56 C 122 106, 178 139, 286 142 L 770 142" fill="none" stroke="var(--ok)" strokeWidth="2.6" />
      {/* Overdamped */}
      <path d="M 62 56 C 168 92, 326 122, 620 137 L 770 140" fill="none" stroke="var(--warn)" strokeWidth="2.3" strokeDasharray="7 4" />

      {/* Legend */}
      <rect x="498" y="28" width="286" height="82" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <line x1="514" y1="48" x2="544" y2="48" stroke="var(--accent)" strokeWidth="2.4" />
      <text x="554" y="52" fontSize="9.5" fontWeight="700" fill="var(--accent)">Underdamped (0 ≤ ζ &lt; 1): rings/overshoots</text>
      <line x1="514" y1="69" x2="544" y2="69" stroke="var(--ok)" strokeWidth="2.6" />
      <text x="554" y="73" fontSize="9.5" fontWeight="700" fill="var(--ok)">Critically damped (ζ = 1): fastest settle!</text>
      <line x1="514" y1="90" x2="544" y2="90" stroke="var(--warn)" strokeWidth="2.3" strokeDasharray="6 3" />
      <text x="554" y="94" fontSize="9.5" fontWeight="700" fill="var(--warn)">Overdamped (ζ &gt; 1): slow, no bounce</text>
    </svg>
  );
}

function TraceDetPlaneSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Trace-Determinant plane classifying 2x2 linear ODE equilibria into saddles, stable and unstable nodes, spirals, and centers"
    >
      <rect x="14" y="12" width="792" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Shaded regions */}
      <rect x="64" y="142" width="692" height="58" fill="var(--danger-soft)" opacity="0.7" />
      <text x="410" y="176" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        SADDLES (Δ &lt; 0): real eigenvalues λ₁ &lt; 0 &lt; λ₂ (always unstable)
      </text>

      {/* Parabola Δ = τ² / 4 */}
      <path d="M 110 34 Q 410 250 710 34" fill="none" stroke="var(--purple)" strokeWidth="2.2" />
      <text x="698" y="30" textAnchor="end" fontSize="9.5" fontWeight="700" fill="var(--purple)">Δ = τ² / 4 (repeated roots)</text>

      {/* Axes */}
      <line x1="64" y1="142" x2="756" y2="142" stroke="var(--text-secondary)" strokeWidth="1.4" />
      <line x1="410" y1="26" x2="410" y2="200" stroke="var(--text-secondary)" strokeWidth="1.4" />
      <text x="756" y="135" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--text)">τ = tr(A) →</text>
      <text x="418" y="34" fontSize="10" fontWeight="700" fill="var(--text)">Δ = det(A)</text>

      {/* Labels inside upper half */}
      <text x="275" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Stable Spiral</text>
      <text x="275" y="87" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">τ &lt; 0, τ² &lt; 4Δ</text>

      <text x="545" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Unstable Spiral</text>
      <text x="545" y="87" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">τ &gt; 0, τ² &lt; 4Δ</text>

      <text x="155" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Stable Node</text>
      <text x="155" y="135" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">λ₁, λ₂ &lt; 0</text>

      <text x="665" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">Unstable Node</text>
      <text x="665" y="135" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">λ₁, λ₂ &gt; 0</text>

      {/* Centers on positive Δ axis */}
      <circle cx="410" cy="86" r="5" fill="var(--accent)" />
      <text x="410" y="106" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">Centers (τ=0, Δ&gt;0)</text>
    </svg>
  );
}

export const odeSolversAndLinearSystemsTopic: Topic = {
  id: 'calc-07-odes-linear-systems',
  number: '7.1',
  title: '1st/2nd-Order ODEs & Linear Systems x′ = Ax',
  summary:
    'Separable and integrating-factor ODEs, damped/driven oscillators & resonance, Picard–Lindelöf uniqueness, converting higher-order ODEs to state space, matrix exponentials e^(At), and the Trace–Determinant phase plane.',
  status: 'ready',
  sections: [
    {
      id: 'calc-07-s1-first-second-order',
      number: '7.1.1',
      title: 'Separable, Linear 1st/2nd-Order ODEs & Oscillators',
      depth: 'concept',
      summary:
        'Solve foundational ODEs by hand, understand damping ratio ζ and resonance, and learn when solutions are guaranteed unique.',
      terms: [
        'Ordinary Differential Equation (ODE)',
        'Initial Value Problem (IVP)',
        'Integrating factor',
        'Characteristic polynomial',
        'Damping ratio ζ',
        'Picard–Lindelöf theorem',
      ],
      slides: [
        {
          id: 'calc-07-s1-vocab',
          title: 'Modeling Change Over Time with ODEs (Primer)',
          subtitle: 'Algebra finds unknown numbers; differential equations find unknown trajectories y(t).',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Every dynamical system — RC circuits, springs, epidemics, and Momentum SGD — obeys an ODE!',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Where ODEs Show Up</div>
                <ul style={{ fontSize: '0.82rem', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                  <li><strong>Cooling / RC decay:</strong> <MathFormula tex="y' = -ky" />.</li>
                  <li><strong>Spring-mass-damper:</strong> <MathFormula tex="m x'' + c x' + k x = F(t)" />.</li>
                  <li><strong>Heavy-ball Momentum SGD:</strong> continuous limit is a damped oscillator rolling down a loss surface!</li>
                  <li><strong>Diffusion / Flow Matching:</strong> generative ODEs steering noise into images.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Plain-English Vocabulary</div>
                <ul style={{ fontSize: '0.82rem', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                  <li><strong>Order:</strong> highest derivative present (e.g., <MathFormula tex="y''" /> is order 2).</li>
                  <li><strong>Autonomous:</strong> right-hand side does not depend explicitly on time <MathFormula tex="t" />.</li>
                  <li><strong>IVP:</strong> ODE paired with starting values <MathFormula tex="y(t_0) = y_0" />.</li>
                  <li><strong>Separable:</strong> factors as <MathFormula tex="y' = g(t) h(y)" /> so variables split cleanly.</li>
                </ul>
              </div>
              <Fragment index={1} style={{ gridColumn: '1 / -1' }}>
                <Callout kind="invariant" title="Continuous-Time Mental Model">
                  An ODE <MathFormula tex="y'(t) = f(t, y)" /> is simply a <strong>velocity rulebook</strong>: tell it where you are right now, and it hands you the arrow pointing where to step next.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how empowering that velocity-rulebook mental model is: even before solving an ODE analytically, plugging any point <MathFormula tex="(t, y)" /> into <MathFormula tex="f(t, y)" /> tells you the exact slope of the solution curve passing through it!
              </p>
              <p>
                When a system is <strong>autonomous</strong> (<MathFormula tex="y' = f(y)" />), the physics never changes over time — today&apos;s rulebook is identical to tomorrow&apos;s, which unlocks phase portraits later in this chapter.
              </p>
            </>
          ),
        },
        {
          id: 'calc-07-s1-damping',
          title: 'Second-Order Damped Oscillators: Three Regimes',
          subtitle: 'Compare underdamped ringing, critically damped speed, and overdamped sluggishness.',
          tag: 'Physical Intuition',
          fragments: 1,
          takeaway: 'Critical damping (ζ = 1) reaches equilibrium fastest without overshooting — the gold standard for shocks and controllers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DampingRegimesSvg />
              <Fragment index={1}>
                <MathFormula
                  display
                  tex="y'' + 2\zeta\omega_0 y' + \omega_0^2 y = 0 \implies r^2 + 2\zeta\omega_0 r + \omega_0^2 = 0 \implies r = -\zeta\omega_0 \pm \omega_0\sqrt{\zeta^2 - 1}"
                />
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0, textAlign: 'center' }}>
                  Here <MathFormula tex="\omega_0 = \sqrt{k/m}" /> is the natural frequency and <MathFormula tex="\zeta = \frac{c}{2\sqrt{mk}}" /> is the dimensionless damping ratio.
                </p>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the discriminant <MathFormula tex="\zeta^2 - 1" /> inside the quadratic formula!
                When <MathFormula tex="\zeta < 1" />, the square root is imaginary, producing <MathFormula tex="e^{-\zeta\omega_0 t}\cos(\omega_d t + \phi)" /> — the blue bouncing curve (car with worn shock absorbers, or SGD momentum that oscillates around a minimum).
              </p>
              <p>
                When <MathFormula tex="\zeta = 1" />, you get a repeated real root <MathFormula tex="r = -\omega_0" /> and solution <MathFormula tex="(C_1 + C_2 t)e^{-\omega_0 t}" /> — the green curve settling as fast as physically possible with zero overshoot.
              </p>
            </>
          ),
        },
        {
          id: 'calc-07-s1-worked',
          title: 'Worked Example: Integrating Factor & Driven Resonance',
          subtitle: 'Solve y′ + 2y = 6e^t with y(0) = 1 cleanly by hand.',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'Multiplying a linear 1st-order ODE by μ(t) = exp(∫ p(t) dt) turns the left side into an exact product-rule derivative.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Linear 1st-Order IVP: y′ + 2y = 6e^t, y(0) = 1"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Compute integrating factor μ(t) = exp(∫ 2 dt)',
                    tex: '\\mu(t) = e^{2t}',
                    note: 'Check product rule: d/dt (e^{2t} y) = e^{2t} y′ + 2e^{2t} y = e^{2t}(y′ + 2y)!',
                  },
                  {
                    label: 'Multiply both sides by e^{2t} and integrate',
                    tex: '\\frac{d}{dt}\\big(e^{2t} y\\big) = 6e^{3t} \\implies e^{2t} y = 2e^{3t} + C',
                    note: 'Integrating 6e^{3t} produces 2e^{3t} + C (never forget +C before dividing!).',
                  },
                  {
                    label: 'Divide by e^{2t} and apply initial condition y(0) = 1',
                    tex: 'y(t) = 2e^t + C e^{-2t}, \\quad y(0) = 2 + C = 1 \\implies C = -1',
                    note: 'Final answer: y(t) = 2e^t − e^{−2t} (steady forced mode + decaying transient mode).',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Resonance Note for Driven Oscillators</div>
                  <p style={{ fontSize: '0.82rem', margin: 0 }}>
                    Driving an undamped spring <MathFormula tex="y'' + \omega_0^2 y = \cos(\omega t)" /> at its natural frequency <MathFormula tex="\omega = \omega_0" /> produces unbounded growth <MathFormula tex="\frac{t}{2\omega_0}\sin(\omega_0 t)" /> — the exact phenomenon of <strong>mechanical &amp; electrical resonance</strong>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the structure of the final answer <MathFormula tex="y(t) = 2e^t - e^{-2t}" />: every linear ODE splits cleanly into a <strong>particular (forced) response</strong> (<MathFormula tex="2e^t" />, matching the input frequency) plus a <strong>homogeneous (transient) response</strong> (<MathFormula tex="-e^{-2t}" />, determined by the initial state).
              </p>
            </>
          ),
        },
        {
          id: 'calc-07-s1-uniqueness',
          title: 'Picard–Lindelöf Uniqueness & Retrieval Check',
          subtitle: 'Why Lipschitz continuity guarantees trajectories never split or merge in finite time.',
          tag: 'Theorem & Check',
          fragments: 1,
          takeaway: 'If f(t, y) is continuous in t and Lipschitz in y, the IVP has a UNIQUE local solution — orbits cannot cross!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="pitfall" title="When Uniqueness Fails: y′ = y^(1/3), y(0) = 0">
                <p style={{ fontSize: '0.82rem', margin: 0 }}>
                  Both <MathFormula tex="y(t) \equiv 0" /> AND <MathFormula tex="y(t) = \left(\frac{2}{3}t\right)^{3/2}" /> solve the exact same IVP!
                  Why? <MathFormula tex="\partial f/\partial y = \frac{1}{3}y^{-2/3} \to \infty" /> at <MathFormula tex="y = 0" />, violating the Lipschitz condition <MathFormula tex="|f(t,y_1) - f(t,y_2)| \le L|y_1 - y_2|" />.
                </p>
              </Callout>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="A damped spring-mass equation is y″ + 4y′ + 4y = 0. What damping regime is it in, and what is its general solution?"
                  options={[
                    { id: 'a', label: 'Critically damped (ζ = 1); y(t) = (C₁ + C₂ t) e^(−2t).' },
                    { id: 'b', label: 'Underdamped (ζ < 1); y(t) = e^(−2t)(C₁ cos 2t + C₂ sin 2t).' },
                    { id: 'c', label: 'Overdamped (ζ > 1); y(t) = C₁ e^(−t) + C₂ e^(−3t).' },
                    { id: 'd', label: 'Undamped (ζ = 0); y(t) = C₁ cos 2t + C₂ sin 2t.' },
                  ]}
                  correctId="a"
                  explanation="Characteristic equation r² + 4r + 4 = (r + 2)² = 0 has a repeated real root r = −2 (with ω₀ = 2 and 2ζω₀ = 4 ⇒ ζ = 1). A repeated root produces the critically damped basis e^(−2t) and t e^(−2t)."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Picard–Lindelöf matters in Flow Matching and Neural ODEs: if the neural velocity field <MathFormula tex="v_\theta(x, t)" /> is smooth (Lipschitz), two distinct sample trajectories can <strong>never intersect</strong> in state space — guaranteeing the ODE flow map is a valid invertible diffeomorphism!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'calc-07-s2-matrix-exp',
      number: '7.1.2',
      title: 'Linear Systems x′ = Ax, Matrix Exponential & Phase Plane',
      depth: 'mechanism',
      summary:
        'Convert any nth-order ODE to first-order matrix form, solve with e^(At), and classify every 2×2 equilibrium instantly from trace and determinant.',
      terms: [
        'State-space form',
        'Matrix exponential e^(At)',
        'Trace–Determinant plane',
        'Saddle / Node / Spiral / Center',
        'Asymptotic stability',
      ],
      slides: [
        {
          id: 'calc-07-s2-vocab',
          title: 'First-Order Matrix Systems x′ = Ax (Primer)',
          subtitle: 'Every nth-order linear ODE reduces to one universal vector equation: x′(t) = A x(t).',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Writing y″ + ay′ + by = 0 as state vector x = [y, y′]ᵀ unlocks matrix exponentials, phase portraits, and numerical solvers!',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Reduction to First-Order State Space</div>
                <p style={{ fontSize: '0.81rem', margin: '0 0 0.3rem' }}>
                  Set <MathFormula tex="x_1 = y,\; x_2 = y'" /> for <MathFormula tex="y'' + a y' + b y = 0" />:
                </p>
                <MathFormula
                  display
                  tex="\frac{d}{dt}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -b & -a \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = A x"
                />
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">The Matrix Exponential Solution</div>
                <MathFormula
                  display
                  tex="e^{At} = \sum_{k=0}^{\infty} \frac{(At)^k}{k!}, \qquad x(t) = e^{At} x(0)"
                />
                <p style={{ fontSize: '0.79rem', margin: 0, color: 'var(--text-muted)' }}>
                  Converges for <em>every</em> square matrix <MathFormula tex="A" /> and every <MathFormula tex="t \in \mathbb{R}" />! (Full Schur/Jordan computation lives in <code>linalg</code>.)
                </p>
              </div>
              <Fragment index={1} style={{ gridColumn: '1 / -1' }}>
                <Callout kind="invariant" title="Spectral Stability Rule">
                  The origin <MathFormula tex="x = 0" /> of <MathFormula tex="x' = Ax" /> is <strong>asymptotically stable</strong> (<MathFormula tex="x(t) \to 0" /> for all <MathFormula tex="x_0" />) if and only if <em>every</em> eigenvalue satisfies <MathFormula tex="\operatorname{Re}(\lambda_i) < 0" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the 1D solution <MathFormula tex="x(t) = e^{at}x_0" /> lifts directly to <MathFormula tex="\mathbb{R}^n" /> as <MathFormula tex="x(t) = e^{At}x_0" />!
                One word of caution: unlike scalars, matrices usually do not commute, so <MathFormula tex="e^{A+B} \neq e^A e^B" /> unless <MathFormula tex="AB = BA" />.
              </p>
            </>
          ),
        },
        {
          id: 'calc-07-s2-trace-det',
          title: 'The 2×2 Trace–Determinant Plane',
          subtitle: 'Classify every 2D linear phase portrait in 3 seconds using only τ = tr(A) and Δ = det(A).',
          tag: 'Visual Map',
          fragments: 0,
          takeaway: 'Eigenvalues of a 2×2 matrix solve λ² − τλ + Δ = 0, so the entire portrait lives in (τ, Δ) space!',
          visual: <TraceDetPlaneSvg />,
          notes: (
            <>
              <p>
                Memorize this single diagram and you can sketch any 2×2 dynamical system on a napkin:
              </p>
              <ul>
                <li>Below the horizontal axis (<MathFormula tex="\Delta < 0" />): eigenvalues have opposite signs → <strong>saddle point</strong> (always unstable).</li>
                <li>Above the purple parabola (<MathFormula tex="\Delta > \tau^2/4" />): eigenvalues are complex conjugates → trajectories spiral inward (left, <MathFormula tex="\tau < 0" />), outward (right, <MathFormula tex="\tau > 0" />), or orbit forever as <strong>centers</strong> right on the vertical axis (<MathFormula tex="\tau = 0" />).</li>
                <li>Between the parabola and horizontal axis: real eigenvalues of the same sign → <strong>nodes</strong>.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'calc-07-s2-worked',
          title: 'Worked Example: Computing e^(At) by Hand',
          subtitle: 'Harmonic oscillator rotation matrix and diagonal exponential.',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'For diagonalizable A = VΛV⁻¹, e^(At) = V diag(e^(λᵢt)) V⁻¹.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Matrix Exponential of Harmonic Oscillator A = [[0, 1], [−ω², 0]]"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Compute powers of A (with ω = 1 for clarity: A = [[0, 1], [−1, 0]])',
                    tex: 'A^2 = -I, \\qquad A^3 = -A, \\qquad A^4 = I \\quad (\\text{period 4!})',
                    note: 'Exact algebraic analogue of powers of imaginary unit i!',
                  },
                  {
                    label: 'Group even and odd terms inside the Taylor series of e^(At)',
                    tex: 'e^{At} = I\\left(1 - \\tfrac{t^2}{2!} + \\tfrac{t^4}{4!} - \\cdots\\right) + A\\left(t - \\tfrac{t^3}{3!} + \\cdots\\right)',
                    note: 'Even powers reconstruct cos(t) I; odd powers reconstruct sin(t) A!',
                  },
                  {
                    label: 'Obtain the closed-form rotation matrix',
                    tex: 'e^{At} = \\begin{bmatrix} \\cos t & \\sin t \\\\ -\\sin t & \\cos t \\end{bmatrix}',
                    note: 'Check derivative: d/dt e^(At) = [[−sin t, cos t], [−cos t, −sin t]] = A e^(At) ✓',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Geometric Meaning">
                  The harmonic oscillator literally <strong>rotates</strong> the initial state vector <MathFormula tex="(q_0, p_0)" /> clockwise around a circle of constant radius (energy!) forever.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Seeing <MathFormula tex="A^2 = -I" /> turn the Taylor series straight into <MathFormula tex="[\cos t, \sin t; -\sin t, \cos t]" /> makes the matrix exponential feel concrete instead of mysterious. Every trajectory preserves <MathFormula tex="q^2 + p^2 = \text{const}" /> — exact energy conservation!
              </p>
            </>
          ),
        },
        {
          id: 'calc-07-s2-trace-check',
          title: 'Phase Portrait Classifier Trace & Check',
          subtitle: 'Step through 4 concrete matrices and verify their eigenvalues and stability.',
          tag: 'Interactive Trace & Check',
          fragments: 1,
          takeaway: 'Check sign of Δ first, then sign of τ, then sign of τ² − 4Δ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="2×2 Linear System Classification Walkthrough"
                columns={['Quantity', 'Value', 'Change']}
                steps={[
                  {
                    label: 'Saddle [[1, 0], [0, −2]]',
                    summary: 'Opposite-signed real eigenvalues pull along y and push away along x.',
                    status: 'fault',
                    state: { Matrix: '[[1, 0], [0, −2]]', 'τ = tr(A)': '−1', 'Δ = det(A)': '−2 (< 0)', 'τ² − 4Δ': '9', Class: 'Saddle (unstable)' },
                  },
                  {
                    label: 'Stable Spiral [[−1, 2], [−2, −1]]',
                    summary: 'Complex eigenvalues −1 ± 2i decay exponentially while rotating.',
                    status: 'ok',
                    state: { Matrix: '[[−1, 2], [−2, −1]]', 'τ = tr(A)': '−2 (< 0)', 'Δ = det(A)': '5 (> 0)', 'τ² − 4Δ': '−16 (< 0)', Class: 'Stable Spiral' },
                  },
                  {
                    label: 'Center [[0, 1], [−4, 0]]',
                    summary: 'Purely imaginary eigenvalues ±2i orbit forever with constant amplitude.',
                    status: 'normal',
                    state: { Matrix: '[[0, 1], [−4, 0]]', 'τ = tr(A)': '0', 'Δ = det(A)': '4 (> 0)', 'τ² − 4Δ': '−16 (< 0)', Class: 'Center (Lyapunov stable)' },
                  },
                  {
                    label: 'Stable Node [[−3, 0], [0, −1]]',
                    summary: 'Two negative real eigenvalues decay straight into the origin.',
                    status: 'ok',
                    state: { Matrix: '[[−3, 0], [0, −1]]', 'τ = tr(A)': '−4 (< 0)', 'Δ = det(A)': '3 (> 0)', 'τ² − 4Δ': '4 (> 0)', Class: 'Stable Node' },
                  },
                ]}
              />
              <Fragment index={1}>
                <CheckQuestion
                  prompt="For x′ = Ax with A = [[2, −5], [1, −2]], what is the phase portrait type at the origin?"
                  options={[
                    { id: 'a', label: 'Stable spiral.' },
                    { id: 'b', label: 'Saddle point.' },
                    { id: 'c', label: 'Unstable node.' },
                    { id: 'd', label: 'Center (periodic ellipses around the origin).' },
                  ]}
                  correctId="d"
                  explanation="Compute τ = tr(A) = 2 + (−2) = 0 and Δ = det(A) = (2)(−2) − (−5)(1) = −4 + 5 = +1 > 0. The eigenvalues are ±i (purely imaginary), producing closed elliptical orbits — a center!"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how fast the trace-determinant shortcut was on the Check Question: <MathFormula tex="\tau = 0,\; \Delta = 1 > 0" /> instantly tells you <strong>Center</strong> without even factoring the characteristic polynomial!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
