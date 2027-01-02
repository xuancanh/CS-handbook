import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { PhasePortraitSymplecticLab } from './labs/PhasePortraitSymplecticLab';

function LyapunovBowlSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Contour rings of a Lyapunov energy function V(x) showing trajectories crossing strictly inward toward equilibrium x*"
    >
      <defs>
        <marker id="ly-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>
      <rect x="14" y="14" width="388" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="30" y="38" fontSize="11" fontWeight="700" fill="var(--ok)">Lyapunov Bowl V(x) &gt; 0 with V̇(x) &lt; 0</text>
      <ellipse cx="208" cy="112" rx="128" ry="62" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" opacity="0.55" />
      <ellipse cx="208" cy="112" rx="84" ry="41" fill="none" stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="5 3" />
      <ellipse cx="208" cy="112" rx="42" ry="20" fill="none" stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="4 3" />
      <circle cx="208" cy="112" r="5" fill="var(--ok)" />
      <path d="M 94 94 Q 140 60 198 92 Q 240 112 208 112" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#ly-arr)" />
      <text x="208" y="188" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Every orbit crosses level sets strictly INWARD → x* is asymptotically stable!
      </text>

      <rect x="418" y="14" width="388" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="434" y="38" fontSize="11" fontWeight="700" fill="var(--purple)">Stability Criterion (No Solving Needed!)</text>
      <text x="434" y="68" fontSize="9.6" fill="var(--text-secondary)">1. V(x*) = 0 and V(x) &gt; 0 for all x ≠ x*</text>
      <text x="434" y="96" fontSize="9.6" fill="var(--text-secondary)">2. Compute orbital derivative via chain rule:</text>
      <rect x="434" y="106" width="356" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="612" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">V̇(x) = ∇V(x) · f(x)</text>
      <text x="434" y="164" fontSize="9.4" fill="var(--ok)" fontWeight="600">• V̇ ≤ 0 ⇒ Lyapunov stable (stays close)</text>
      <text x="434" y="182" fontSize="9.4" fill="var(--accent)" fontWeight="600">• V̇ &lt; 0 ⇒ Asymptotically stable (converges to x*)</text>
    </svg>
  );
}

function OrbitDriftSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Explicit Euler outward spiral, Implicit Euler inward spiral, and Symplectic Velocity Verlet closed bounded ellipse in phase space"
    >
      {/* Explicit Euler */}
      <rect x="14" y="14" width="252" height="184" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="140" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">Explicit Euler (Blows Up)</text>
      <circle cx="140" cy="108" r="32" fill="none" stroke="var(--text-faint)" strokeDasharray="3 3" strokeWidth="1" />
      <path d="M 172 108 C 172 72, 102 68, 98 108 C 94 152, 184 158, 190 106 C 195 56, 86 50, 78 108" fill="none" stroke="var(--danger)" strokeWidth="2" />
      <text x="140" y="176" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">Gains artificial energy every step</text>
      <text x="140" y="189" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--danger)">|1 + ih| = √(1 + h²) &gt; 1</text>

      {/* Implicit Euler */}
      <rect x="284" y="14" width="252" height="184" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="410" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">Implicit Euler (Over-Damps)</text>
      <circle cx="410" cy="108" r="44" fill="none" stroke="var(--text-faint)" strokeDasharray="3 3" strokeWidth="1" />
      <path d="M 454 108 C 454 70, 376 74, 378 108 C 380 136, 434 134, 432 108 C 430 92, 398 92, 400 108" fill="none" stroke="var(--warn)" strokeWidth="2" />
      <text x="410" y="176" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">Artificial numerical friction drains H</text>
      <text x="410" y="189" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--warn)">1/|1 − ih| = 1/√(1 + h²) &lt; 1</text>

      {/* Symplectic Verlet */}
      <rect x="554" y="14" width="252" height="184" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="680" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Symplectic Verlet (Preserves!)</text>
      <ellipse cx="680" cy="108" rx="44" ry="41" fill="none" stroke="var(--ok)" strokeWidth="2.4" />
      <circle cx="680" cy="108" r="42" fill="none" stroke="var(--text-faint)" strokeDasharray="3 3" strokeWidth="1" />
      <text x="680" y="176" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">Bounded H(t) for millions of steps!</text>
      <text x="680" y="189" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--ok)">det(J_step) ≡ 1 (area-preserving)</text>
    </svg>
  );
}

const STIFF_EULER_CODE = `import numpy as np

# Stiff decay: y' = -50 * (y - cos(t)), y(0) = 0
# Eigenvalue lambda = -50 => Explicit Euler stability requires h <= 2/50 = 0.04!
def explicit_euler_stiff(h, t_end=1.0):
    y, t = 0.0, 0.0
    for _ in range(int(t_end / h)):
        y = y + h * (-50.0 * (y - np.cos(t)))
        t += h
    return y

def implicit_euler_stiff(h, t_end=1.0):
    """Solve y_{n+1} = y_n + h * (-50 * (y_{n+1} - cos(t_{n+1}))) directly."""
    y, t = 0.0, 0.0
    for _ in range(int(t_end / h)):
        t += h
        y = (y + 50.0 * h * np.cos(t)) / (1.0 + 50.0 * h)
    return y

for h in [0.02, 0.05]:
    print(f"h={h:.2f} | Explicit: {explicit_euler_stiff(h):.4f} | Implicit: {implicit_euler_stiff(h):.4f}")
# h=0.02 | Explicit: 0.5416 | Implicit: 0.5503   (both stable)
# h=0.05 | Explicit: -1.62e+04 (BLOWS UP!) | Implicit: 0.5554 (rock solid!)`;

export const stabilityStiffnessAndSymplecticTopic: Topic = {
  id: 'calc-07-stability-stiffness-symplectic',
  number: '7.2',
  title: 'Lyapunov Stability, Stiffness & Symplectic Integrators',
  summary:
    'Analyze nonlinear equilibria without closed-form solutions using linearization and Lyapunov functions, diagnose stiff ODE blow-ups, and preserve Hamiltonian energy over long horizons with Symplectic Verlet.',
  status: 'ready',
  sections: [
    {
      id: 'calc-07-s3-lyapunov-stiffness',
      number: '7.2.1',
      title: 'Nonlinear Equilibria, Lyapunov Stability & Stiffness',
      depth: 'internals',
      summary:
        'Use energy-like Lyapunov functions V(x) to prove stability directly, and recognize when stiff eigenvalues break explicit solvers.',
      terms: [
        'Equilibrium point',
        'Hartman–Grobman linearization',
        'Lyapunov function',
        'Stiff ODE',
        'Absolute stability region',
        'Implicit (Backward) Euler',
      ],
      slides: [
        {
          id: 'calc-07-s3-vocab',
          title: 'Proving Stability Without Solving the ODE (Primer)',
          subtitle: 'Most nonlinear ODEs have no formula — Lyapunov’s energy test proves stability anyway.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'If a bowl-shaped energy V(x) strictly decreases along every trajectory (V̇ < 0), the system MUST settle at the bottom!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LyapunovBowlSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="When Linearization Lies">
                  By the <strong>Hartman–Grobman theorem</strong>, linearization <MathFormula tex="J(x^*)" /> predicts local nonlinear behavior whenever no eigenvalue has <MathFormula tex="\operatorname{Re}(\lambda) = 0" />. For a borderline center (<MathFormula tex="\operatorname{Re}(\lambda) = 0" />), tiny nonlinear terms decide whether orbits spiral in, spiral out, or stay closed!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Aleksandr Lyapunov&apos;s insight (1892) is pure genius: to prove a damped pendulum comes to rest at the bottom, you do <em>not</em> need to solve <MathFormula tex="\theta'' + b\theta' + \sin\theta = 0" />!
                Just track total mechanical energy <MathFormula tex="V(\theta, \omega) = \frac{1}{2}\omega^2 + (1 - \cos\theta)" />.
              </p>
              <p>
                Near the bottom, <MathFormula tex="V > 0" /> everywhere except <MathFormula tex="(0,0)" />. Differentiating along trajectories gives <MathFormula tex="\dot V = \omega\dot\omega + \sin\theta\,\dot\theta = \omega(-b\omega - \sin\theta) + \omega\sin\theta = -b\omega^2 \le 0" /> — friction bleeds energy strictly away until the pendulum stops!
              </p>
            </>
          ),
        },
        {
          id: 'calc-07-s3-worked',
          title: 'Worked Example: Nonlinear Pendulum & Stiffness Ratio',
          subtitle: 'Linearize θ″ + sin θ = 0 at both equilibria and compute the explicit Euler stability limit.',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'Explicit Euler blows up for y′ = λy (λ < 0) whenever step size h > 2/|λ| — even if the true solution is smooth!',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">A. Pendulum Equilibria (θ, ω)</div>
                <MathFormula display tex="\dot\theta = \omega, \quad \dot\omega = -\sin\theta \implies J(\theta, \omega) = \begin{bmatrix} 0 & 1 \\ -\cos\theta & 0 \end{bmatrix}" />
                <p style={{ fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
                  • Bottom <MathFormula tex="(0, 0)" />: <MathFormula tex="\cos 0 = 1 \Rightarrow \lambda = \pm i" /> (center).<br />
                  • Top <MathFormula tex="(\pi, 0)" />: <MathFormula tex="\cos\pi = -1 \Rightarrow \lambda = \pm 1" /> (unstable saddle!).
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">B. Stiff Decay Limit |1 + hλ| ≤ 1</div>
                <p style={{ fontSize: '0.8rem', margin: '0 0 0.25rem' }}>
                  Explicit Euler on <MathFormula tex="y' = \lambda y" /> multiplies by <MathFormula tex="(1 + h\lambda)" /> every step:
                </p>
                <MathFormula display tex="y_{n+1} = (1 + h\lambda) y_n \implies |1 + h\lambda| \le 1" />
                <Fragment index={1}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--danger)', fontWeight: 600, margin: 0 }}>
                    For λ = −1000 and λ_slow = −1 (stiffness ratio 1000), Euler MUST use h ≤ 0.002 even after the fast mode vanished!
                  </p>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A system is called <strong>stiff</strong> when its eigenvalues span wildly different timescales (e.g. a fast chemical reaction <MathFormula tex="\lambda = -1000" /> coupled to a slow temperature drift <MathFormula tex="\lambda = -1" />).
                Explicit solvers are held hostage by the fastest eigenvalue&apos;s stability limit even when that mode has already decayed to zero!
              </p>
            </>
          ),
        },
        {
          id: 'calc-07-s3-stiff-code',
          title: 'Explicit vs. Implicit Euler on a Stiff ODE & Check',
          subtitle: 'Watch Explicit Euler explode at h = 0.05 while Implicit Euler stays unconditionally stable.',
          tag: 'Code & Check',
          fragments: 1,
          takeaway: 'Backward (Implicit) Euler has amplification factor 1/|1 − hλ| ≤ 1 for ALL Re(λ) ≤ 0 (A-stable!).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Stiff Decay: Explicit vs. Implicit Euler"
                filename="stiff_euler.py"
                language="python"
                code={STIFF_EULER_CODE}
                steps={[
                  {
                    title: 'Explicit Euler step (hits stability wall at h = 0.04)',
                    lines: [5, 10],
                    explanation: 'At h = 0.05, |1 + h(-50)| = |1 - 2.5| = 1.5 > 1, so the error grows by 1.5^20 ≈ 3,300× and explodes!',
                  },
                  {
                    title: 'Implicit Euler step (unconditionally A-stable)',
                    lines: [12, 18],
                    explanation: 'Evaluates slope at the NEXT time t_{n+1} and solves algebraically (or via Newton for nonlinear ODEs). Amplification 1/|1 + 2.5| = 0.286 < 1 damps perturbations immediately!',
                  },
                ]}
              />
              <Fragment index={1}>
                <CheckQuestion
                  prompt="An explicit Euler solver integrates a linear system whose fastest decaying eigenvalue is λ = −200. What is the maximum step size h for which explicit Euler remains stable?"
                  options={[
                    { id: 'a', label: 'h ≤ 0.10.' },
                    { id: 'b', label: 'h ≤ 0.01 (since |1 − 200h| ≤ 1 requires 200h ≤ 2).' },
                    { id: 'c', label: 'h ≤ 2.00 (independent of λ).' },
                    { id: 'd', label: 'Explicit Euler is stable for all h > 0 when λ < 0.' },
                  ]}
                  correctId="b"
                  explanation="Stability requires |1 + hλ| ≤ 1. For real λ = −200, −1 ≤ 1 − 200h ≤ 1 gives 0 ≤ 200h ≤ 2, so h ≤ 2/200 = 0.01."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the trade-off: Implicit Euler and BDF solvers handle stiff equations with huge steps, at the cost of solving a (linear or nonlinear) system inside every step — typically via Newton&apos;s method using the Jacobian <MathFormula tex="I - h J_f" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'calc-07-s4-symplectic-lab',
      number: '7.2.2',
      title: 'Euler, RK4 & Symplectic Verlet Integrators + Lab',
      depth: 'sota',
      summary:
        'Why standard high-order solvers still drift in energy over long simulations, how Symplectic Velocity Verlet preserves phase-space area, and interactive comparison in PhasePortraitSymplecticLab.',
      terms: [
        'Runge–Kutta (RK4)',
        'Hamiltonian system',
        'Liouville’s theorem',
        'Symplectic integrator',
        'Velocity Verlet',
        'Shadow Hamiltonian',
      ],
      slides: [
        {
          id: 'calc-07-s4-orbits',
          title: 'Why Energy Drifts — And How Symplectic Verlet Stops It',
          subtitle: 'High short-term accuracy (RK4) is NOT the same as long-term physical structure preservation!',
          tag: 'Geometric Integration',
          fragments: 1,
          takeaway: 'Symplectic integrators preserve phase-space area (det J_step ≡ 1), keeping energy oscillations bounded forever!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <OrbitDriftSvg />
              <Fragment index={1}>
                <MathFormula
                  display
                  tex="p_{n+1/2} = p_n + \tfrac{h}{2} F(q_n), \qquad q_{n+1} = q_n + h \tfrac{p_{n+1/2}}{m}, \qquad p_{n+1} = p_{n+1/2} + \tfrac{h}{2} F(q_{n+1})"
                />
                <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', margin: 0, textAlign: 'center' }}>
                  <strong>Velocity Verlet (Kick–Drift–Kick):</strong> only <strong>1 force evaluation per step</strong>, time-reversible, 2nd-order accurate <MathFormula tex="O(h^2)" />, and <em>exactly symplectic</em>!
                </p>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you simulate Earth orbiting the Sun for 100,000 years. Explicit Euler blasts Earth out into deep space! Implicit Euler drags Earth straight into the Sun!
                Even 4th-order Runge–Kutta (RK4), though dazzlingly accurate over a single orbit, slowly bleeds energy monotonically (<em>secular drift</em>).
              </p>
              <p>
                <strong>Velocity Verlet</strong> is a geometric miracle: because each kick and drift is a shear matrix with determinant <MathFormula tex="1" />, their composition preserves exact phase-space area (Liouville&apos;s theorem). It follows a nearby <em>shadow Hamiltonian</em> exactly, so energy merely wobbles tightly around <MathFormula tex="H_0" /> forever!
              </p>
            </>
          ),
        },
        {
          id: 'calc-07-s4-chart',
          title: 'Solver Trade-Offs: Order, Cost & Structure Preservation',
          subtitle: 'Pick the right ODE integrator for your workload.',
          tag: 'Comparison',
          fragments: 0,
          takeaway: 'Use RK4/Dormand–Prince for general smooth non-stiff ODEs, Velocity Verlet for Hamiltonian physics, and Implicit BDF for stiff systems.',
          visual: (
            <MetricChart
              title="Qualitative Global Order & Force Evaluations per Step (Higher Accuracy Order Shown)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                { label: 'Explicit Euler', sublabel: '1 eval · NOT symplectic · O(h)', value: 1, displayValue: 'Order 1', tone: 'danger' },
                { label: 'Implicit Euler', sublabel: 'Newton solve · A-stable (stiff)', value: 1, displayValue: 'Order 1 (stiff)', tone: 'warn' },
                { label: 'Velocity Verlet', sublabel: '1 new force eval · SYMPLECTIC', value: 2, displayValue: 'Order 2 (exact area)', tone: 'ok' },
                { label: 'RK4 (Classical)', sublabel: '4 evals · drifts over long T', value: 4, displayValue: 'Order 4', tone: 'accent' },
                { label: 'Yoshida-4 Symplectic', sublabel: '3 Verlet substeps · SYMPLECTIC', value: 4, displayValue: 'Order 4 (symplectic)', tone: 'teal' },
              ]}
              footnote="Order p means halving step size h shrinks global error over fixed time T by a factor of 2^p (16× for Order 4!)."
            />
          ),
          notes: (
            <>
              <p>
                Notice why molecular dynamics (GROMACS, OpenMM), orbital mechanics, and game physics engines almost universally pick <strong>Velocity Verlet</strong> (or semi-implicit symplectic Euler) over RK4: 4× fewer expensive force evaluations per step <em>and</em> zero long-term energy explosion!
              </p>
            </>
          ),
        },
        {
          id: 'calc-07-s4-lab',
          title: 'Interactive Lab: Energy Drift & 2×2 Phase Portraits',
          subtitle: 'Watch Explicit Euler spiral out while Verlet keeps energy tightly bounded at large step h.',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway: 'Even at aggressive step h = 0.35, Verlet stays trapped on a bounded orbit while Euler explodes.',
          visual: <PhasePortraitSymplecticLab />,
          notes: (
            <>
              <p>Try these experiments:</p>
              <ol>
                <li>Increase step size <code>h</code> to <code>0.45</code> and steps <code>N</code> to <code>180</code>: watch the red Euler curve blow up off the chart while the green Verlet ring stays cleanly bounded around the exact circle!</li>
                <li>Switch to <strong>Pendulum (q̈ = −sin q)</strong> to verify that Verlet preserves nonlinear Hamiltonian energy just as faithfully.</li>
                <li>Click the <strong>2×2 Trace–Det Phase Portrait</strong> tab and cycle through all 4 presets watching τ, Δ, and τ² − 4Δ determine the geometry.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'calc-07-s4-sota',
          title: '2024–2026 SOTA: Hamiltonian NNs, Diffusion Solvers & Check',
          subtitle: 'Geometric ODE integrators power modern molecular simulation, robotics, and fast generative sampling.',
          tag: 'SOTA & Check',
          fragments: 1,
          takeaway: 'Exponential/DPM-Solvers exploit the semi-linear structure of diffusion ODEs to generate images in 10–20 steps instead of 1,000.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Hamiltonian &amp; Lagrangian NNs</div>
                  <p style={{ fontSize: '0.81rem', margin: 0 }}>
                    Instead of predicting accelerations directly, learned physics engines parameterize a scalar energy <MathFormula tex="H_\theta(q, p)" /> and evolve it via symplectic Verlet — guaranteeing conservation laws and dramatically sharper long-horizon rollouts.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Stiff Diffusion &amp; Flow-Matching Solvers</div>
                  <p style={{ fontSize: '0.81rem', margin: 0 }}>
                    Probability-flow ODEs in diffusion models are semi-linear and mildly stiff near <MathFormula tex="t \to 0" />. Exponential integrators (DPM-Solver++) integrate the linear part <em>analytically</em> via <MathFormula tex="e^{At}" />, slashing sample latency by 50×.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="Why do molecular dynamics engines prefer Symplectic Velocity Verlet over classical RK4 for multi-million-step simulations of energy-conserving particles?"
                  options={[
                    { id: 'a', label: 'Verlet is unconditionally A-stable for stiff chemical bonds at arbitrarily large h.' },
                    { id: 'b', label: 'Verlet has higher global truncation order (O(h⁶)) than RK4 (O(h⁴)).' },
                    { id: 'c', label: 'Verlet preserves phase-space area (bounded energy oscillation with zero secular drift) using only 1 new force evaluation per step.' },
                    { id: 'd', label: 'RK4 cannot integrate second-order differential equations.' },
                  ]}
                  correctId="c"
                  explanation="Verlet is 2nd-order (lower than RK4’s 4th-order locally), yet its symplectic structure preserves phase-space volume and a nearby shadow Hamiltonian so energy never steadily drifts up or down — and it needs only 1 new force evaluation per step vs. 4 for RK4."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                You now have the full ODE toolkit: analytical solutions, matrix exponentials, Lyapunov proofs, stiffness diagnostics, and symplectic geometric integrators.
                In our final chapter — Chapter 8 — we optimize over <em>entire functions</em> and build the exact mathematical engine behind modern automatic differentiation and Neural ODE adjoint sensitivity!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
