import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { PidLqrMpcHorizonLab } from './labs/PidLqrMpcHorizonLab';

function MpcRecedingHorizonSvg() {
  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Receding-horizon MPC optimizing future controls u_0 through u_{N-1} under constraints, applying only u_0, then re-solving at the next tick"
    >
      {/* Background window */}
      <rect x={16} y={18} width={748} height={182} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={390} y={40} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Receding-Horizon MPC Loop (Solve N Steps → Execute ONLY u₀ → Shift Clock!)
      </text>

      {/* Past line */}
      <path d="M 46 138 Q 112 130 176 112" fill="none" stroke="var(--text-faint)" strokeWidth="2.8" />
      <text x={110} y={154} textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
        Past executed
      </text>

      {/* Horizon shaded box */}
      <rect x={176} y={56} width={380} height={114} rx={8} fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="5 3" strokeWidth="1.4" />
      <text x={366} y={73} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Prediction Horizon (k = t .. t + N)
      </text>

      {/* Constraint rail */}
      <line x1={186} y1={86} x2={546} y2={86} stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x={556} y={90} fontSize="9.5" fontWeight="700" fill="var(--danger)">
        x_max / τ_max
      </text>

      {/* Planned trajectory */}
      <path d="M 176 112 C 260 92, 390 92, 556 102" fill="none" stroke="var(--ok)" strokeWidth="2.8" strokeDasharray="6 3" />
      {/* Reference */}
      <line x1={176} y1={104} x2={720} y2={104} stroke="var(--text-faint)" strokeDasharray="2 3" />

      {/* Highlighted u_0 applied */}
      <line x1={176} y1={112} x2={228} y2={103} stroke="var(--purple)" strokeWidth="4.2" />
      <circle cx={176} cy={112} r={6} fill="var(--purple)" />
      <text x={202} y={136} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Apply u₀* ONLY
      </text>
      <text x={402} y={138} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Discard u₁*..u_{'{N-1}'}* — re-solve at t+1 using fresh sensor x(t+1)!
      </text>

      <text x={390} y={187} textAnchor="middle" fontSize="10" fill="var(--teal)" fontWeight="650">
        Warm-starting the QP from shifted previous solution cuts OSQP / acados solve times by 5×–10×
      </text>
    </svg>
  );
}

export const lqrMpcAndWbcTopic: Topic = {
  id: 'lqr-mpc-and-wbc',
  number: '9.2',
  title: 'LQR, Real-Time MPC & Whole-Body Control',
  summary:
    'Master MIMO state-space controllability and LQR Riccati gains, solve constrained receding-horizon QPs in microseconds with OSQP and acados, coordinate humanoids via Whole-Body Control, and explore an interactive controller lab.',
  status: 'ready',
  sections: [
    {
      id: 'sec-controllability-lqr',
      number: '9.2.1',
      title: 'Controllability, State-Space LQR & the Riccati Equation',
      depth: 'mechanism',
      summary:
        'Why independent PID loops fight each other on coupled robots, how to verify if a system is even controllable, and how LQR computes the provably optimal infinite-horizon gain K.',
      terms: ['State-Space (A, B)', 'Controllability Matrix', 'LQR', 'Q / R Weighting', 'Bryson Rule', 'DARE'],
      slides: [
        {
          id: 's9-3-primer',
          title: 'Why Coupled Robots Need State-Space LQR',
          subtitle: 'One cart, one pendulum, two states — only ONE motor!',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--purple-soft)', borderColor: 'var(--purple-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Motivating Problem</div>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                  Try balancing a broomstick on a rolling cart with <em>one</em> motor. To move left, the cart must first
                  kick <strong>right</strong> to tilt the broom left! Independent PID loops cannot discover non-minimum-phase
                  coupling cleanly — <strong>LQR</strong> solves all axes jointly from the physics matrices <MathFormula tex="(A, B)" />.
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Controllability Matrix 𝒞</div>
                    <MathFormula display tex="\mathcal{C} = \begin{bmatrix} B & AB & A^2B & \cdots & A^{n-1}B \end{bmatrix}" />
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      If <MathFormula tex="\operatorname{rank}(\mathcal{C}) = n" /> (state dim), your actuators can steer every state direction!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Bryson&apos;s Rule for Q &amp; R</div>
                    <MathFormula display tex="Q_{ii} = \frac{1}{x_{i,\max}^2}, \qquad R_{jj} = \frac{1}{u_{j,\max}^2}" />
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Normalizes meters, radians, and Newton-meters into dimensionless budgets so you don&apos;t guess random weights!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Worked Controllability Check (Tiny 2-State Integrator)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    <MathFormula tex="x_{k+1} = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} x_k + \begin{bmatrix} 0 \\ 1 \end{bmatrix} u_k" />. Compute{' '}
                    <MathFormula tex="AB = \begin{bmatrix} 1 \\ 1 \end{bmatrix}" />. Thus{' '}
                    <MathFormula tex="\mathcal{C} = \begin{bmatrix} 0 & 1 \\ 1 & 1 \end{bmatrix}" />,{' '}
                    <MathFormula tex="\det(\mathcal{C}) = -1 \ne 0 \Rightarrow" /> <strong>Full Rank 2 (Controllable!)</strong>
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>LQR (Linear Quadratic Regulator)</strong> minimizes the infinite-horizon quadratic cost{' '}
              <MathFormula tex="J = \sum_{k=0}^\infty (x_k^T Q x_k + u_k^T R u_k)" /> subject to linear dynamics{' '}
              <MathFormula tex="x_{k+1} = A x_k + B u_k" />. Its optimal solution is an ultra-cheap matrix multiply:{' '}
              <MathFormula tex="u_k = -K x_k" /> — computable at 10 kHz even on a $2 microcontroller!
            </p>
          ),
        },
        {
          id: 's9-3-dare',
          title: 'The Algebraic Riccati Equation & Guaranteed Margins',
          subtitle: 'One offline matrix equation yields a provably optimal feedback gain K',
          tag: 'Theory',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Discrete-Time Algebraic Riccati Equation (DARE)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Fixed-point value curvature P (infinite horizon)',
                    tex: 'P = Q + A^\\top P A - A^\\top P B (R + B^\\top P B)^{-1} B^\\top P A',
                    note: 'P = symmetric positive definite cost-to-go matrix (solve once offline via scipy.linalg.solve_discrete_are).',
                  },
                  {
                    label: 'Closed-form optimal gain matrix K',
                    tex: 'K = (R + B^\\top P B)^{-1} B^\\top P A, \\qquad u_k^* = -K (x_k - x_{\\text{ref}})',
                    note: 'Online runtime is just n × m multiply-adds — zero loops, deterministic WCET!',
                  },
                ]}
              />
              <Callout kind="invariant" title="Kalman's Remarkable LQR Robustness Guarantee">
                Continuous-time LQR with diagonal <MathFormula tex="R" /> automatically guarantees{' '}
                <strong>≥ 60° phase margin</strong> and <strong>∞ upward / ½ downward gain margin</strong> in every single
                channel — even without tuning a Bode plot! (Warning: adding an observer/Kalman filter can break that guarantee.)
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Wait — what happens if LQR asks a motor for <code>80 N·m</code> when the motor only outputs <code>40 N·m</code>?
              Simply clipping LQR&apos;s output loses optimality and can even go unstable on inverted pendulums and balancing
              quadrupeds! That brings us straight to <strong>MPC</strong>.
            </p>
          ),
        },
        {
          id: 's9-3-check',
          title: 'Concept Check: LQR Tuning (Q vs. R)',
          subtitle: 'Predict how increasing control penalty R reshapes robot behavior',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your balancing quadruped tracks target poses well with LQR, but its motors buzz loudly and overheat from aggressive high-frequency torque spikes. Which weight adjustment calms the actuators?"
              options={[
                { id: 'a', label: 'Set Q = 0 so the robot ignores state errors', detail: 'System goes completely limp and falls over.' },
                { id: 'b', label: 'Shrink R toward zero', detail: 'Makes torque "free", creating even more aggressive spikes.' },
                { id: 'c', label: 'Increase R relative to Q', detail: 'Penalizes control effort more heavily, producing smoother smaller gains K.' },
                { id: 'd', label: 'Add negative diagonal entries to R', detail: 'Makes the Riccati problem non-convex and undefined.' },
              ]}
              correctId="c"
              explanation="The ratio Q/R sets the aggressiveness of LQR. Raising R penalizes motor torque harder, shrinking the gain matrix K so the controller trades slightly slower settling for much cooler, quieter actuators."
            />
          ),
          notes: (
            <p>
              (Also verify your velocity estimates aren&apos;t overly noisy — even gentle gain <MathFormula tex="K" /> amplifies
              bad encoder differentiation!)
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-mpc-wbc-lab',
      number: '9.2.2',
      title: 'Real-Time MPC (OSQP/acados), WBC & Interactive Lab',
      depth: 'sota',
      summary:
        'Handle torque rails, friction cones, and workspace walls natively with receding-horizon MPC, coordinate multi-contact humanoids via Whole-Body Control, and compare PID vs. LQR vs. MPC live.',
      terms: ['MPC', 'OSQP (ADMM)', 'acados (SQP-RTI)', 'Whole-Body Control (WBC)', 'Friction Cone', 'Null-Space Projection'],
      slides: [
        {
          id: 's9-4-mpc-svg',
          title: 'Receding-Horizon MPC: Optimal Control With Hard Constraints',
          subtitle: 'Enforce torque limits, joint limits, and friction cones natively at 100–500 Hz',
          tag: 'Mechanism',
          visual: <MpcRecedingHorizonSvg />,
          notes: (
            <>
              <p>
                <strong>MPC</strong> solves a finite-horizon constrained optimization problem at <em>every</em> control tick,
                executes only the very first control <MathFormula tex="u_0^*" />, throws the rest away, reads the fresh sensor
                state, and solves again!
              </p>
              <ul>
                <li>
                  <strong>Linear MPC → Convex QP (OSQP):</strong> Uses ADMM splitting; allocation-free C code; excels on
                  quadruped centroidal dynamics (MIT Cheetah / Spot) at 100–500 Hz.
                </li>
                <li>
                  <strong>Nonlinear MPC → SQP-RTI (acados + HPIPM):</strong> Runs <em>one</em> real-time SQP iteration per
                  tick using Riccati-structured QP solves — handles full drone/humanoid nonlinearities in sub-milliseconds!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 's9-4-wbc',
          title: 'Whole-Body Control (WBC) & Friction Cone Constraints',
          subtitle: 'Balancing a humanoid while grabbing a cup without slipping off the floor',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Hierarchical QP / Task Stack</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                    <strong>P0 (Hard):</strong> Floating-base dynamics + no-slip contact + friction cone.<br />
                    <strong>P1 (High):</strong> Keep CoM inside support polygon &amp; torso upright.<br />
                    <strong>P2 (Mid):</strong> Track swing-foot &amp; hand end-effector poses.<br />
                    <strong>P3 (Low):</strong> Regularize posture toward relaxed neutral stance.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Linearized Friction Cone Pyramid</div>
                  <MathFormula display tex="|F_x| \le \mu F_z, \quad |F_y| \le \mu F_z, \quad F_z \ge 0" />
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <strong>μ</strong> = floor friction (e.g., 0.6 rubber on tile). Keeps ground reaction forces from
                    slipping or pulling tension on the ground!
                  </p>
                </div>
              </div>
              <MetricChart
                title="Typical Control Loop Rate & Compute Budget (Embedded / Onboard)"
                defaultScale="log"
                items={[
                  { label: 'Joint PID (1 kHz ISR)', sublabel: '10 float ops, microcontroller', value: 0.002, displayValue: '~2 μs', tone: 'ok' },
                  { label: 'State-Space LQR (1–5 kHz)', sublabel: 'Matrix-vector multiply −K·x', value: 0.01, displayValue: '~10 μs', tone: 'teal' },
                  { label: 'Linear MPC / OSQP (100–500 Hz)', sublabel: 'Warm-started convex QP', value: 0.6, displayValue: '~0.6 ms', tone: 'accent' },
                  { label: 'NMPC / acados SQP-RTI (100–200 Hz)', sublabel: 'Nonlinear dynamics + constraints', value: 1.8, displayValue: '~1.8 ms', tone: 'purple' },
                  { label: 'WBC Hierarchical QP (250–1000 Hz)', sublabel: '30-DOF humanoid full dynamics', value: 0.8, displayValue: '~0.8 ms', tone: 'warn' },
                ]}
                footnote="Illustrative onboard CPU execution budgets for modern quadrupeds/humanoids (x86/ARM real-time cores)."
              />
            </div>
          ),
          notes: (
            <p>
              In 2024–2026 legged robots, <strong>MPC runs at 50–200 Hz</strong> to plan feasible ground-reaction forces and
              footsteps over the next 0.5 s, while a <strong>500–1000 Hz Whole-Body Controller (WBC)</strong> translates those
              contact forces + swing-foot targets into exact joint torques <MathFormula tex="\boldsymbol{\tau}" /> while
              strictly respecting torque rails and friction pyramids!
            </p>
          ),
        },
        {
          id: 's9-4-lab',
          title: 'Interactive Lab: PID Anti-Windup vs. LQR vs. Constrained MPC',
          subtitle: 'Inject actuator saturation and an impulse kick to compare overshoot and settling',
          tag: 'Lab',
          visual: <PidLqrMpcHorizonLab />,
          notes: (
            <ol>
              <li>
                Start on <strong>PID (No Anti-Windup)</strong> with <code>u_max = 5.5</code> — notice the huge red overshoot
                above target 1.0!
              </li>
              <li>
                Click <strong>PID (Back-Calc AW)</strong> and watch the overshoot collapse immediately while staying under
                the exact same motor torque rail.
              </li>
              <li>
                Switch to <strong>MPC (Constrained QP)</strong> and drag <strong>horizon N</strong> from <code>3</code> to{' '}
                <code>24</code> — longer lookahead brakes earlier before crossing the target!
              </li>
            </ol>
          ),
        },
        {
          id: 's9-4-check',
          title: 'Concept Check: LQR vs. MPC',
          subtitle: 'Know when to pay the online QP solver cost',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You are designing the controller for a quadruped leg that must never violate friction cones |F_x| <= μ F_z or knee torque limits ±45 N·m while reacting to pushes. Which advantage makes MPC preferable over raw LQR?"
              options={[
                { id: 'a', label: 'MPC enforces state and actuator inequality constraints explicitly during optimization', detail: 'Anticipates saturation and friction limits before commanding torque.' },
                { id: 'b', label: 'MPC requires zero knowledge of robot dynamics', detail: 'Purely model-free black box.' },
                { id: 'c', label: 'MPC is strictly faster to compute per tick than multiplying −Kx', detail: 'Solving a QP is cheaper than a dot product.' },
                { id: 'd', label: 'MPC runs only open-loop once at power-on', detail: 'Never re-solves with new sensor measurements.' },
              ]}
              correctId="a"
              explanation="LQR optimizes an unconstrained quadratic objective and cannot know about torque rails or friction cones. MPC explicitly embeds inequality constraints into the receding-horizon QP so the robot anticipates limits and redistributes force across the other legs safely."
            />
          ),
          notes: (
            <p>
              Next in <strong>Chapter 10</strong>: classical models assume we know every friction coefficient and contact
              geometry. What happens when a robot must fold laundry, pick deformable fruit, or walk on wet rubble? Enter
              massively parallel GPU RL, Sim-to-Real, Diffusion Policies, and Vision-Language-Action (VLA) foundation models!
            </p>
          ),
        },
      ],
    },
  ],
};
