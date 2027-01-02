import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart, SequenceDiagram } from '@/primitives';

export const lagrangianAndFeatherstoneTopic: Topic = {
  id: 'lagrangian-and-featherstone',
  number: '3.1',
  title: 'Euler–Lagrange, Newton–Euler & O(n) Featherstone Algorithms',
  summary:
    'Connect motor torques to link accelerations via the manipulator equation, derive a 1-link pendulum by hand, and understand O(n) RNEA, ABA, and CRBA inside Pinocchio and MuJoCo.',
  status: 'ready',
  sections: [
    {
      id: 'manipulator-equation-euler-lagrange',
      number: '3.1.1',
      title: 'The Manipulator Equation: M(q)q̈ + C(q,q̇)q̇ + g(q) = τ + Jᵀf',
      depth: 'concept',
      summary: 'Plain-English breakdown of every term in rigid-body dynamics plus a hand-worked 1-DOF pendulum example.',
      terms: ['Euler–Lagrange', 'Mass Matrix M(q)', 'Coriolis & Centrifugal C', 'Gravity Vector g(q)', 'External Wrench Jᵀf'],
      slides: [
        {
          id: 'robo-3-1-1-primer',
          title: 'From F = ma to Articulated Robot Dynamics',
          subtitle: 'Every term in the manipulator equation explained in plain English',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Kinematics asks WHERE the arm moves; Dynamics asks HOW MUCH TORQUE it takes to accelerate it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MathFormula
                tex="M(q)\,\ddot{q} + C(q,\dot{q})\,\dot{q} + g(q) = \tau + J(q)^\top f_{\text{ext}}"
                display
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">M(q) q̈ — Mass / Inertia Matrix</div>
                    <p style={{ fontSize: '0.79rem', margin: 0 }}>
                      Generalized mass (symmetric positive definite, <code>M ≻ 0</code>). Extends further out = larger{' '}
                      <code>M</code> (like holding a heavy box far from your chest).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">C(q, q̇) q̇ — Coriolis &amp; Centrifugal</div>
                    <p style={{ fontSize: '0.79rem', margin: 0 }}>
                      Velocity-coupling forces! Spin on an office chair and pull your arms in—<code>C q̇</code> speeds
                      you up (quadratic in <code>q̇</code>).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">g(q) — Gravity Torque</div>
                    <p style={{ fontSize: '0.79rem', margin: 0 }}>
                      Torque required just to hold the arm still against gravity (<code>g = ∂V/∂q</code>). Zero when the
                      robot lies flat on a horizontal table.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">τ + Jᵀ f_ext — Motors &amp; Contacts</div>
                    <p style={{ fontSize: '0.79rem', margin: 0 }}>
                      <code>τ</code> are joint motor torques; <code>Jᵀ f_ext</code> maps external pushes (ground reaction
                      forces, wall collisions) back to joints via Ch. 2 duality!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Memorizing the symbol soup is pointless—always read the manipulator equation like a balance sheet of
                torque: <strong>Inertia + Velocity Coupling + Gravity = Motor Effort + External Pushes</strong>.
              </p>
              <p>
                Two awesome structural invariants hold for <em>every</em> rigid-body robot: (1) <code>M(q)</code> is
                always symmetric positive definite, so its inverse exists everywhere; (2) <code>Ṁ − 2C</code> is
                skew-symmetric, meaning Coriolis forces do zero net mechanical work (passivity!).
              </p>
            </div>
          ),
        },
        {
          id: 'robo-3-1-1-worked',
          title: 'Worked Example: 1-DOF Pendulum via Euler–Lagrange',
          subtitle: 'Compute exact equation of motion from Kinetic (T) minus Potential (V) energy',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Euler–Lagrange Derivation for Point-Mass Pendulum (m, L, θ)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Write Kinetic Energy T and Potential Energy V',
                  tex: 'T = \\tfrac{1}{2} m L^2 \\dot{\\theta}^2, \\qquad V = -m g L \\cos\\theta',
                  note: 'Here θ = 0 hangs straight down; height is h = −L cos θ.',
                },
                {
                  label: 'Form the Lagrangian L = T − V',
                  tex: '\\mathcal{L}(\\theta, \\dot{\\theta}) = \\tfrac{1}{2} m L^2 \\dot{\\theta}^2 + m g L \\cos\\theta',
                  note: 'Energy is scalar—no nasty vector constraint reactions needed!',
                },
                {
                  label: 'Apply Euler–Lagrange Equation',
                  tex: '\\frac{d}{dt}\\!\\left(\\frac{\\partial \\mathcal{L}}{\\partial \\dot{\\theta}}\\right) - \\frac{\\partial \\mathcal{L}}{\\partial \\theta} = \\tau \\;\\implies\\; m L^2 \\ddot{\\theta} + m g L \\sin\\theta = \\tau',
                  note: 'Matches M(θ) = mL², C = 0, g(θ) = mgL sin θ! For small θ, sin θ ≈ θ gives harmonic oscillation ω = √(g/L).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly Euler–Lagrange eliminates internal pin-joint reaction forces automatically. It is
                wonderful for deriving 1–3 DOF systems on paper, though symbolic expansion explodes to{' '}
                <code>O(n⁴)</code> terms for a 7-DOF arm or 30-DOF humanoid—which is why real engines switch to
                Featherstone’s recursive algorithms!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-3-1-1-check',
          title: 'Retrieval Check: Passivity & Mass Matrix',
          subtitle: 'Check your intuition about M(q) and C(q, q̇)',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which property guarantees that kinetic energy T = ½ q̇ᵀ M(q) q̇ is strictly positive whenever any joint is moving (q̇ ≠ 0)?"
              options={[
                { id: 'a', label: 'M(q) is skew-symmetric (Mᵀ = −M).' },
                { id: 'b', label: 'M(q) is strictly diagonal.' },
                { id: 'c', label: 'M(q) is symmetric positive-definite (M = Mᵀ ≻ 0).' },
                { id: 'd', label: 'det(M(q)) = 0 at full arm extension.' },
              ]}
              correctId="c"
              explanation="Physical kinetic energy cannot be negative or zero for nonzero joint velocity. That makes the generalized mass matrix M(q) strictly symmetric positive-definite everywhere—meaning it can always be inverted via fast Cholesky factorization (LLᵀ) without singularities."
            />
          ),
          notes: (
            <div>
              <p>
                Note the sharp contrast with the Jacobian: <code>J(q)</code> loses rank at singularities, whereas{' '}
                <code>M(q)</code> is <em>always</em> invertible (as long as links have positive mass/inertia).
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'featherstone-rnea-aba',
      number: '3.1.2',
      title: 'O(n) Featherstone Algorithms: RNEA, CRBA & ABA',
      depth: 'internals',
      summary: 'How Pinocchio and MuJoCo solve inverse and forward dynamics in linear O(n) time using spatial 6D vectors.',
      terms: ['RNEA', 'ABA', 'CRBA', 'Inverse Dynamics', 'Forward Dynamics', 'Pinocchio', 'MuJoCo / MJX'],
      slides: [
        {
          id: 'robo-3-1-2-rnea',
          title: 'RNEA Two-Pass Message Passing (Inverse Dynamics)',
          subtitle: 'Given (q, q̇, q̈), compute required motor torques τ in O(n) linear time',
          tag: 'Algorithm Trace',
          takeaway: 'Forward pass pushes velocities/accelerations out to the tip; backward pass pulls wrenches back to the base.',
          visual: (
            <SequenceDiagram
              title="Recursive Newton–Euler Algorithm (RNEA) — 3-Link Arm"
              actors={[
                { id: 'base', label: 'Base {0}', sublabel: 'a₀ = −g' },
                { id: 'l1', label: 'Link 1', sublabel: 'Joint q₁' },
                { id: 'l2', label: 'Link 2', sublabel: 'Joint q₂' },
                { id: 'ee', label: 'Tool / Tip', sublabel: 'f_ext' },
              ]}
              steps={[
                {
                  from: 'base',
                  to: 'l1',
                  label: '1. Forward Kinematics Pass',
                  detail: 'Propagate gravity as virtual base upward acceleration (a₀ = +9.81 ẑ). Compute link 1 spatial velocity v₁ and acceleration a₁.',
                  cost: 'O(1)',
                },
                {
                  from: 'l1',
                  to: 'l2',
                  label: '2. Accumulate Coriolis & Joint Accel',
                  detail: 'v₂ = X₂₁ v₁ + S₂ q̇₂; a₂ = X₂₁ a₁ + S₂ q̈₂ + v₂ × (S₂ q̇₂).',
                  cost: 'O(1)',
                },
                {
                  from: 'l2',
                  to: 'ee',
                  label: '3. Boundary Wrench at Tip',
                  detail: 'Initialize f_ee with any measured end-effector contact force from the 6-axis F/T sensor.',
                  cost: 'O(1)',
                },
                {
                  from: 'ee',
                  to: 'l2',
                  label: '4. Backward Wrench Pass',
                  detail: 'f₂ = I₂ a₂ + v₂ ×* (I₂ v₂) + X_ee,2ᵀ f_ee. Project torque τ₂ = S₂ᵀ f₂!',
                  cost: 'O(1)',
                  kind: 'return',
                },
                {
                  from: 'l2',
                  to: 'l1',
                  label: '5. Propagate Wrench to Base',
                  detail: 'f₁ = I₁ a₁ + v₁ ×* (I₁ v₁) + X₂₁ᵀ f₂. Extract τ₁ = S₁ᵀ f₁.',
                  cost: 'O(1)',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice the clever trick in step 1: instead of computing gravity separately for every link, RNEA simply
                pretends the robot’s base frame is accelerating <em>upward</em> at <code>+9.81 m/s²</code>! Every link
                automatically inherits exact gravity torque in one pass.
              </p>
              <p>
                <strong>Forward Dynamics (Simulation):</strong> Given torques <code>τ</code>, find accelerations{' '}
                <code>q̈</code>. Naive CRBA builds <code>M(q)</code> in <code>O(n²)</code> and Cholesky-factors it in{' '}
                <code>O(n³)</code>. Featherstone’s <strong>ABA (Articulated Body Algorithm)</strong> runs 3 recursive
                passes and solves forward dynamics in strictly <strong>O(n)</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-3-1-2-benchmarks',
          title: 'Algorithmic Complexity & 2024–2026 Physics Engines',
          subtitle: 'Crossover points for manipulators vs. humanoids vs. parallel RL fleets',
          tag: 'SOTA Benchmarks',
          visual: (
            <MetricChart
              title="Typical Per-Step CPU Cost for 30-DOF Humanoid (Microsecond Scale, Lower = Faster)"
              defaultScale="log"
              items={[
                { label: 'Pinocchio RNEA (C++ Eigen)', sublabel: 'O(n) inverse dynamics + gravity', value: 1.8, displayValue: '~1.8 µs', tone: 'ok' },
                { label: 'Pinocchio ABA (C++)', sublabel: 'O(n) forward dynamics', value: 3.9, displayValue: '~3.9 µs', tone: 'teal' },
                { label: 'CRBA + Cholesky', sublabel: 'O(n²) + O(n³) dense M(q)', value: 9.5, displayValue: '~9.5 µs', tone: 'accent' },
                { label: 'Symbolic Euler–Lagrange', sublabel: 'O(n⁴) bloated AST expressions', value: 420, displayValue: '~420+ µs', tone: 'danger' },
              ]}
              footnote="2024–2026 SOTA: MuJoCo MJX / Newton / Isaac Lab run thousands of parallel articulated bodies on GPU via batched JAX/Warp kernels for RL sim-to-real."
            />
          ),
          notes: (
            <div>
              <p>
                For a 6-DOF arm, CRBA + Cholesky is sometimes slightly faster than ABA due to tiny matrix overhead; past
                ~10–12 DOF (quadrupeds, humanoids), <code>O(n)</code> ABA pulls cleanly ahead. And <strong>Pinocchio</strong>{' '}
                also provides <em>analytical derivatives</em> of RNEA/ABA for lightning-fast MPC and whole-body control!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
