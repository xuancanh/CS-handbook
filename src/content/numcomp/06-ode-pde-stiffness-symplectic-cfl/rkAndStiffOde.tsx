import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { StiffEulerCflStabilityLab } from './labs/StiffEulerCflStabilityLab';

function StabilityRegionsSvg() {
  return (
    <svg
      viewBox="0 0 740 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Absolute stability regions in the complex z = h*lambda plane for Explicit Euler, RK4, Backward Euler, and A-stable implicit methods"
    >
      {/* Left-half plane shading (A-stability target) */}
      <rect x="30" y="18" width="440" height="198" rx="6" fill="var(--ok-soft)" opacity="0.35" />
      <text x="150" y="40" fontSize="11" fontWeight="700" fill="var(--ok)">
        Entire Left Half-Plane Re(z) &lt; 0
      </text>
      <text x="150" y="56" fontSize="10" fill="var(--text-muted)">
        (A-stable methods cover ALL of this!)
      </text>

      {/* Axes */}
      <line x1="30" y1="118" x2="700" y2="118" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="470" y1="18" x2="470" y2="216" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="695" y="111" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Re(z)
      </text>
      <text x="478" y="30" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Im(z)
      </text>

      {/* RK4 stability region (approx kidney blob extending to -2.785, +/-2.83i) */}
      <path
        d="M 470,118 C 478,86 462,48 422,42 C 378,36 355,68 334,118 C 355,168 378,200 422,194 C 462,188 478,150 470,118 Z"
        fill="var(--warn-soft)"
        stroke="var(--warn)"
        strokeWidth="2.2"
      />
      <text x="380" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        RK4 (−2.785)
      </text>

      {/* Explicit Euler disk centered at (-1, 0), radius 1 */}
      <circle cx="420" cy="118" r="50" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2.2" />
      <text x="420" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Euler (−2)
      </text>

      {/* Tick marks */}
      <text x="370" y="133" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">−2</text>
      <text x="331" y="133" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">−2.78</text>
      <text x="478" y="132" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">0</text>

      {/* Right legend panel */}
      <rect x="498" y="42" width="218" height="148" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="514" y="65" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Stability Condition |R(hλ)| ≤ 1
      </text>
      <text x="514" y="88" fontSize="10.5" fill="var(--danger)">
        ● Explicit Euler: tiny disk |1+z| ≤ 1
      </text>
      <text x="514" y="108" fontSize="10.5" fill="var(--warn)">
        ● RK4: bounded, slightly bigger
      </text>
      <text x="514" y="128" fontSize="10.5" fill="var(--accent)">
        ● Trapezoidal: exact left half-plane
      </text>
      <text x="514" y="146" fontSize="10" fill="var(--text-muted)">
        (A-stable, R(−∞) = −1 oscillates)
      </text>
      <text x="514" y="168" fontSize="10.5" fill="var(--ok)">
        ● Backward Euler / Radau: L-stable
      </text>
      <text x="514" y="182" fontSize="10" fill="var(--text-muted)">
        (R(−∞) = 0 kills stiff transients)
      </text>
    </svg>
  );
}

export const rkAndStiffOdeTopic: Topic = {
  id: 'rk-and-stiff-ode',
  number: '6.1',
  title: 'Explicit vs. Implicit Euler, RK45 & Stiff ODE Stability',
  summary:
    'Building intuition for time-stepping initial value problems, adaptive Dormand–Prince (RK45), the stiffness trap, and why A-stability and L-stability govern implicit solvers.',
  status: 'ready',
  sections: [
    {
      id: 'ode-euler-rk45',
      number: '6.1.1',
      title: 'Explicit vs. Implicit Euler and Adaptive RK45',
      depth: 'concept',
      summary:
        'From slope-stepping forward Euler to 4th-order Runge–Kutta and embedded error-controlled Dormand–Prince.',
      terms: ['IVP', 'Explicit Euler', 'Implicit Euler', 'Local truncation error', 'Global error', 'RK4', 'Dormand–Prince RK45', 'FSAL'],
      slides: [
        {
          id: 'ode-primer',
          title: 'Time-Stepping an ODE: Following a Slope Field',
          subtitle: 'Plain-English vocabulary primer for Initial Value Problems (IVPs)',
          tag: 'Primer',
          takeaway: 'Explicit methods look only at the slope where you ARE; implicit methods solve for a slope consistent with where you LAND.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.88rem' }}>
                  Given <MathFormula tex="y'(t) = f(t, y)" /> and starting point <MathFormula tex="y(t_0) = y_0" />, march forward in discrete steps of size <MathFormula tex="h = \Delta t" />.
                </span>
              </div>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Explicit (Forward) Euler</div>
                  <MathFormula tex="y_{n+1} = y_n + h\,f(t_n, y_n)" display />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Cheap (1 eval/step), zero equation solving. Global error <MathFormula tex="O(h)" />. Easily blows up on stiff decays.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Implicit (Backward) Euler</div>
                  <MathFormula tex="y_{n+1} = y_n + h\,f(t_{n+1}, y_{n+1})" display />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <MathFormula tex="y_{n+1}" /> appears on both sides → requires a Newton solve. Rock-solid stability for huge steps!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Local vs. Global Error</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Local truncation error (LTE):</strong> error in 1 step (<MathFormula tex="O(h^{p+1})" />).<br />
                    <strong>Global error:</strong> accumulated over <MathFormula tex="T/h" /> steps (<MathFormula tex="O(h^p)" />).
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Think of walking across a hilly landscape following compass arrows (the vector field <MathFormula tex="f(t, y)" />). Forward Euler steps blindly along the arrow under your feet. If the terrain curves steeply downward (a fast decaying mode), you overshoot the valley floor and bounce higher on the opposite wall—triggering runaway oscillation!
              </p>
              <p>
                Backward Euler asks: <em>&ldquo;Which point ahead has an arrow pointing straight back at where I started?&rdquo;</em> That implicit self-consistency prevents overshooting even with gigantic step sizes.
              </p>
            </div>
          ),
        },
        {
          id: 'ode-worked-hand',
          title: 'Worked Example: Explicit vs. Implicit Euler on y′ = −10y',
          subtitle: 'One stiff decay with step h = 0.25 (exact y(0.5) = e⁻⁵ ≈ 0.00674)',
          tag: 'Worked Example',
          takeaway: 'When hλ = 2.5 > 2, Forward Euler reverses sign and GROWS in magnitude; Backward Euler calmly decays toward 0.',
          visual: (
            <StateTrace
              title="Two Steps of y′ = −10y, y(0) = 1, h = 0.25 (h·λ = 2.5)"
              columns={['Method / Value', 'Value', 'Change']}
              steps={[
                {
                  label: 't = 0.00 (Start)',
                  summary: 'Both methods start at y₀ = 1.000.',
                  status: 'normal',
                  state: {
                    Exact: '1.0000',
                    'Forward Euler: (1 − 2.5)ⁿ': '1.0000',
                    'Backward Euler: 1/(1 + 2.5)ⁿ': '1.0000',
                  },
                },
                {
                  label: 't = 0.25 (Step 1)',
                  summary: 'Forward Euler jumps past 0 to −1.5 (amplified!). Backward Euler drops cleanly to +0.2857.',
                  status: 'fault',
                  state: {
                    Exact: '0.0821',
                    'Forward Euler: (1 − 2.5)ⁿ': '-1.5000 (wrong sign & BIGGER!)',
                    'Backward Euler: 1/(1 + 2.5)ⁿ': '0.2857',
                  },
                },
                {
                  label: 't = 0.50 (Step 2)',
                  summary: 'Forward Euler explodes to +2.25 while exact decays to 0.0067. Backward Euler continues toward 0.',
                  status: 'fault',
                  state: {
                    Exact: '0.0067',
                    'Forward Euler: (1 − 2.5)ⁿ': '+2.2500 (diverging!)',
                    'Backward Euler: 1/(1 + 2.5)ⁿ': '0.0816',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Even though the true solution <MathFormula tex="e^{-10t}" /> is smoothly dying to zero, Forward Euler produces <MathFormula tex="(-1.5)^n" />—oscillating between positive and negative values while growing exponentially!
              </p>
              <p>
                This is why <strong>step-size stability</strong> and <strong>truncation accuracy</strong> are two completely separate questions. Forward Euler wasn’t inaccurate by 1%—it was <em>unstable</em> because <MathFormula tex="|1 - h\lambda| = 1.5 > 1" />.
              </p>
            </div>
          ),
        },
        {
          id: 'rk4-and-rk45',
          title: 'Classical RK4 and Adaptive Dormand–Prince (RK45)',
          subtitle: 'Why SciPy solve_ivp and MATLAB ode45 default to DOPRI5',
          tag: 'Mechanism',
          takeaway: 'Dormand–Prince reuses 7 stage slopes (only 6 effective via FSAL) to output BOTH a 5th-order answer and a 4th-order error estimate simultaneously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Classical 4th-Order Runge–Kutta (RK4)</div>
                <MathFormula
                  display
                  tex="y_{n+1} = y_n + \frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)"
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  4 slope samples per step (start, two midpoints, end) → Simpson-like weighted average → <MathFormula tex="O(h^4)" /> global error, <em>fixed h</em>.
                </div>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Embedded Pair (RK45 / DOPRI5)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Computes 7 Butcher-tableau stages combining them with <strong>two weight vectors</strong>: <MathFormula tex="y_{n+1}" /> (order 5, advanced) and <MathFormula tex="\hat{y}_{n+1}" /> (order 4, error check).
                    Error estimate: <MathFormula tex="e = \|y_{n+1} - \hat{y}_{n+1}\|" />.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">FSAL (First Same As Last)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Stage <MathFormula tex="k_7" /> is evaluated at <MathFormula tex="(t_{n+1}, y_{n+1})" />—which is literally <MathFormula tex="k_1" /> of the <em>next</em> accepted step! So RK45 costs only <strong>6 evaluations per accepted step</strong>, not 7.
                  </p>
                </div>
              </div>
              <div className="panel-box" style={{ textAlign: 'center', fontSize: '0.83rem' }}>
                Adaptive step-size controller (safety <span className="mono">S ≈ 0.9</span>, tolerance <MathFormula tex="\text{tol} = \text{atol} + \text{rtol}\cdot|y|" />):{' '}
                <MathFormula tex="h_{\text{new}} = S \cdot h \cdot \left(\frac{\text{tol}}{e}\right)^{1/5}" />
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Fixed-step RK4 is fine for classroom demos, but real physical trajectories have calm stretches mixed with sharp corners (e.g., a comet whipping around the sun). Adaptive <strong>Dormand–Prince (<span className="mono">RK45</span>)</strong> shrinks <MathFormula tex="h" /> automatically during sharp turns and expands it during smooth coasts.
              </p>
              <p>
                In 2024–2026 scientific computing (Julia&apos;s <span className="mono">DifferentialEquations.jl</span>), Tsitouras 5(4) (<span className="mono">Tsit5</span>) is a modern slightly tighter cousin of DOPRI5, while stiffness triggers auto-switching to implicit methods (<span className="mono">Radau</span> / <span className="mono">BDF</span> / <span className="mono">TRBDF2</span>).
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'stiffness-a-l-stability',
      number: '6.1.2',
      title: 'Stiffness, A-Stability, and L-Stability',
      depth: 'internals',
      summary:
        'Using the Dahlquist test equation to diagnose stiffness and choose between Trapezoidal, Backward Euler, BDF, and Radau IIA.',
      terms: ['Stiffness ratio', 'Dahlquist test equation', 'Stability function R(z)', 'A-stability', 'L-stability', 'BDF', 'Radau IIA'],
      slides: [
        {
          id: 'stability-regions-slide',
          title: 'Dahlquist Test Equation & Stability Regions',
          subtitle: 'Why stiff ODEs force RK45 into microscopic steps even when the solution is flat',
          tag: 'Visual Model',
          takeaway: 'A system is stiff when step size h is dictated by STABILITY of dead fast modes (Re(λ_fast) ≪ 0), not by accuracy of the active slow mode.',
          visual: <StabilityRegionsSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Apply any ODE solver to the Dahlquist test equation <MathFormula tex="y' = \lambda y" /> with <MathFormula tex="\operatorname{Re}(\lambda) < 0" />. One step multiplies <MathFormula tex="y" /> by a <strong>stability function</strong> <MathFormula tex="R(z)" /> where <MathFormula tex="z = h\lambda" />. For the solution to decay instead of explode, we need <MathFormula tex="|R(z)| \le 1" />.
              </p>
              <ul>
                <li><strong>Explicit Euler:</strong> <MathFormula tex="R(z) = 1 + z" /> → tiny disk centered at <MathFormula tex="-1" />. Real-axis limit: <MathFormula tex="h\lambda \ge -2" />.</li>
                <li><strong>RK4:</strong> <MathFormula tex="R(z) = 1 + z + z^2/2 + z^3/6 + z^4/24" /> → real-axis limit <MathFormula tex="h\lambda \ge -2.785" />.</li>
                <li><strong>Stiffness ratio:</strong> If a chemical reaction has eigenvalues <MathFormula tex="\lambda_1 = -1" /> and <MathFormula tex="\lambda_2 = -10^6" />, the fast mode dies in <MathFormula tex="10^{-6}" /> seconds—yet RK45 must keep <MathFormula tex="h \le 2.785 \times 10^{-6}" /> <em>forever</em>!</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'a-vs-l-stability',
          title: 'A-Stability vs. L-Stability (Crank–Nicolson Oscillation Trap)',
          subtitle: 'Comparing Trapezoidal (R(−∞) = −1) vs. Backward Euler & Radau (R(−∞) = 0)',
          tag: 'Internals',
          fragments: 1,
          takeaway: 'A-stability guarantees boundedness; L-stability additionally crushes stiff high-frequency transients to zero in one step.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Comparing R(z) as Stiffness z = hλ → −∞"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Trapezoidal (Crank–Nicolson) — A-stable, NOT L-stable',
                    tex: 'R_{\\text{trap}}(z) = \\frac{1 + z/2}{1 - z/2} \\implies \\lim_{z \\to -\\infty} R_{\\text{trap}}(z) = -1',
                    note: 'Safe from blowing up, yet a stiff error flips sign (−1, +1, −1, +1) forever instead of decaying!',
                  },
                  {
                    label: 'Backward Euler — A-stable AND L-stable',
                    tex: 'R_{\\text{BE}}(z) = \\frac{1}{1 - z} \\implies \\lim_{z \\to -\\infty} R_{\\text{BE}}(z) = 0',
                    note: 'High-frequency stiff transients vanish immediately. Only 1st-order accurate, so pair with BDF or Radau in production.',
                  },
                  {
                    label: 'Dahlquist Second Barrier (fundamental limit)',
                    tex: '\\text{No linear multistep method of order } > 2 \\text{ is A-stable!}',
                    note: 'BDF1–2 are A-stable; BDF3–5 are stiffly stable (wide angle near −∞). Implicit RK (Radau IIA, order 5) IS both A- and L-stable!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Which Solver Should I Pick in SciPy / Julia?">
                  Non-stiff smooth ODE → <strong>RK45 / DOP853</strong>. Mild–moderately stiff (large sparse Jacobian) → <strong>BDF</strong> (reuses LU!). Very stiff / high-accuracy / differential-algebraic → <strong>Radau IIA</strong> (L-stable, 5th order).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Every implicit step requires solving a nonlinear system <MathFormula tex="y_{n+1} - h\gamma f(t_{n+1}, y_{n+1}) - r = 0" /> via modified Newton iteration (reusing the same LU factorization of <MathFormula tex="I - h\gamma J" /> for several steps!). That is why implicit solvers can take steps <strong>10,000× larger</strong> than RK45 and finish orders of magnitude faster on stiff chemistry, circuits (SPICE), and parabolic PDEs.
              </p>
            </div>
          ),
        },
        {
          id: 'stiff-check-q',
          title: 'Retrieval Check: Diagnosing Stiffness in Production',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="Your RK45 simulation of a chemical kinetics network starts fast, then slows to a crawl taking millions of tiny steps of size h ≈ 10⁻⁶ even though all species concentrations look completely flat on the plot."
              prompt="What is happening, and what is the right fix?"
              options={[
                { id: 'a', label: 'The ODE is stiff: a fast decaying eigenvalue keeps RK45 trapped near its stability boundary.', detail: 'Switch to an A/L-stable implicit solver (BDF or Radau) with Jacobian reuse.' },
                { id: 'b', label: 'The adaptive tolerances are too loose; increase rtol from 1e-6 to 1e-12.', detail: 'Tighter tolerances make RK45 take bigger steps.' },
                { id: 'c', label: 'Float64 subnormals caused CPU microcode stalls inside the slope function.', detail: 'Enable FTZ/DAZ to restore RK45 step size.' },
                { id: 'd', label: 'Switch from RK45 to Forward Euler because it has fewer function evaluations per step.', detail: 'Euler has a larger stability region.' },
              ]}
              correctId="a"
              explanation="When a solution is smooth yet an explicit solver shrinks h to tiny constant chatter, it is textbook stiffness: the stability boundary (|R(hλ)| ≤ 1) of a fast-damped mode constrains h, not accuracy. Switching to an implicit solver like BDF or Radau IIA removes the stability ceiling."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the classic diagnostic signature of stiffness: if you tighten <span className="mono">rtol</span> by 100× and the runtime barely changes (because <span className="mono">h</span> is pinned at the stability limit, not the accuracy limit), your ODE is almost certainly stiff!
              </p>
            </div>
          ),
        },
        {
          id: 'ode-lab-slide',
          title: 'Interactive Lab: Stiffness, Verlet Energy & PDE CFL',
          subtitle: 'Test all three core phenomena from Chapter 6 live',
          tag: 'Interactive Lab',
          visual: <StiffEulerCflStabilityLab />,
          notes: (
            <div className="study-notes">
              <p>
                On Tab 1 (<strong>Stiff ODE</strong>), push <span className="mono">λ</span> up to 60 and step <span className="mono">h = 0.08</span> (<span className="mono">z = 4.8</span>). Watch Forward Euler and RK4 violently diverge while Backward Euler stays glued to <MathFormula tex="\cos(t)" /> and Trapezoidal shows slight oscillation!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
