import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { IlqrToppraSplineLab } from './labs/IlqrToppraSplineLab';

function ShootingVsCollocationSvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of single shooting iLQR rolling dynamics forward versus direct collocation optimizing states and controls simultaneously with defect constraints"
    >
      {/* Shooting */}
      <rect x={16} y={18} width={360} height={184} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={196} y={42} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Shooting (iLQR / DDP)
      </text>
      {[56, 136, 216, 296].map((x, idx) => (
        <g key={idx}>
          <circle cx={x} cy={112} r={18} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x={x} y={116} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
            x{idx}
          </text>
          {idx < 3 && (
            <>
              <line x1={x + 18} y1={112} x2={x + 62} y2={112} stroke="var(--teal)" strokeWidth="2" />
              <text x={x + 40} y={102} textAnchor="middle" fontSize="9.5" fill="var(--teal)">
                u{idx}
              </text>
            </>
          )}
        </g>
      ))}
      <text x={196} y={158} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Decision vars: ONLY controls u₀..u_{'{N-1}'} (always feasible!)
      </text>
      <text x={196} y={176} textAnchor="middle" fontSize="9.8" fill="var(--warn)">
        Unstable plants amplify tiny u₀ errors exponentially
      </text>

      {/* Direct Collocation */}
      <rect x={404} y={18} width={360} height={184} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={584} y={42} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        Direct Collocation (Sparse NLP)
      </text>
      {[446, 526, 606, 686].map((x, idx) => (
        <g key={idx}>
          <circle cx={x} cy={104 + (idx % 2 === 0 ? -12 : 14)} r={18} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
          <text x={x} y={108 + (idx % 2 === 0 ? -12 : 14)} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
            x{idx}
          </text>
          {idx < 3 && (
            <>
              <line x1={x + 18} y1={104 + (idx % 2 === 0 ? -12 : 14)} x2={x + 62} y2={104 + ((idx + 1) % 2 === 0 ? -12 : 14)} stroke="var(--danger)" strokeDasharray="3 3" strokeWidth="1.8" />
              <text x={x + 40} y={136} textAnchor="middle" fontSize="9" fill="var(--danger)">
                defect=0
              </text>
            </>
          )}
        </g>
      ))}
      <text x={584} y={160} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Decision vars: ALL states xₖ AND controls uₖ together
      </text>
      <text x={584} y={178} textAnchor="middle" fontSize="9.8" fill="var(--ok)">
        Easy to seed initial guess &amp; add state bounds directly
      </text>
    </svg>
  );
}

const ILQR_CODE = `def ilqr_backward_pass(A, B, Q, R, x_bar, u_bar):
    # Terminal value function V(x) ~ 0.5 dx^T V_xx dx + V_x^T dx
    V_x = Q_f @ (x_bar[-1] - x_goal)
    V_xx = Q_f
    k_ff, K_fb = [], []

    for t in reversed(range(len(u_bar))):
        Q_x  = Q @ x_bar[t] + A[t].T @ V_x
        Q_u  = R @ u_bar[t] + B[t].T @ V_x
        Q_xx = Q + A[t].T @ V_xx @ A[t]
        Q_uu = R + B[t].T @ V_xx @ B[t]   # + reg * I if non-PD
        Q_ux = B[t].T @ V_xx @ A[t]

        # Closed-form optimal control perturbation du* = k + K * dx
        k_t = -np.linalg.solve(Q_uu, Q_u)
        K_t = -np.linalg.solve(Q_uu, Q_ux)
        k_ff.append(k_t); K_fb.append(K_t)

        # Update value function backward one step
        V_x  = Q_x  + K_t.T @ Q_uu @ k_t + K_t.T @ Q_u + Q_ux.T @ k_t
        V_xx = Q_xx + K_t.T @ Q_uu @ K_t + K_t.T @ Q_ux + Q_ux.T @ K_t
    return k_ff[::-1], K_fb[::-1]`;

export const trajoptAndToppraTopic: Topic = {
  id: 'trajopt-and-toppra',
  number: '8.2',
  title: 'TrajOpt, iLQR/DDP & TOPP-RA Time Scaling',
  summary:
    'Solve nonlinear constrained trajectory optimization with direct collocation, iLQR/DDP, CHOMP, and TrajOpt, then compute minimum-time actuator-bounded execution profiles via TOPP-RA.',
  status: 'ready',
  sections: [
    {
      id: 'sec-collocation-ilqr-trajopt',
      number: '8.2.1',
      title: 'Direct Collocation vs. Shooting (iLQR/DDP), TrajOpt & CHOMP',
      depth: 'internals',
      summary:
        'Compare nonlinear optimization transcriptions, trace an iLQR backward Riccati pass by hand, and contrast CHOMP covariant gradients with TrajOpt swept convex collision penalties.',
      terms: ['Shooting', 'Direct Collocation', 'iLQR', 'DDP', 'CHOMP', 'TrajOpt', 'Signed Distance Field (SDF)'],
      slides: [
        {
          id: 's8-3-primer',
          title: 'Two Ways to Transcribe Physics Into an Optimizer',
          subtitle: 'Should the solver roll dynamics forward, or treat states as variables?',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ShootingVsCollocationSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">iLQR vs. DDP (Shooting)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                      Both alternate a <strong>backward Riccati pass</strong> (computes feedforward <MathFormula tex="k_t" /> + feedback <MathFormula tex="K_t" />) and a <strong>forward rollout</strong>.
                      <strong>DDP</strong> keeps exact 2nd-order dynamics tensors; <strong>iLQR</strong> drops them (Gauss–Newton) for 10× faster iterations and nearly identical convergence!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">CHOMP vs. TrajOpt (Arm Motion)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                      <strong>CHOMP:</strong> covariant gradient descent on a precomputed ESDF grid — smooth, can stall in local minima.<br />
                      <strong>TrajOpt:</strong> Sequential Convex Optimization (SQP) using <em>swept-volume</em> signed-distance hinge constraints directly on convex meshes — handles thin walls cleanly!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Free Bonus From iLQR">
                  iLQR doesn&apos;t just output an open-loop plan <MathFormula tex="\bar{u}_t" /> — it automatically hands you
                  time-varying linear feedback gains <MathFormula tex="K_t" /> so the robot executes{' '}
                  <MathFormula tex="u_t = \bar{u}_t + \alpha k_t + K_t(x_t - \bar{x}_t)" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of <strong>shooting</strong> as steering a real car and tweaking the steering wheel sequence until you
              park cleanly — every guess obeys physics automatically. Think of <strong>direct collocation</strong> as
              putting cardboard cutouts of the car along the driveway and tightening &ldquo;defect&rdquo; bolts until
              consecutive cutouts line up with physics. Collocation shines for unstable systems (backflipping humanoids,
              rocket landing) where naive shooting explodes!
            </p>
          ),
        },
        {
          id: 's8-3-worked',
          title: 'Worked Example: 1-Step Scalar iLQR Backward Pass by Hand',
          subtitle: 'Computing exact feedforward k₀ and feedback gain K₀ in 4 lines',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Tiny 1D Plant (1 Time Step Left)</div>
                <MathFormula display tex="x_1 = x_0 + u_0 \;\; (A=1, B=1), \qquad J = \tfrac{1}{2} u_0^2 + \tfrac{1}{2} \cdot 4 (x_1 - 0)^2 \;\; (R=1, Q_f=4)" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Step 1: Terminal Value Derivatives</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    <MathFormula tex="V_{xx}(1) = Q_f = \mathbf{4}" /><br />
                    <MathFormula tex="V_x(1) = Q_f x_1 = \mathbf{4 x_1}" /> (zero at target).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Step 2: Action-Value Curvature Q_uu &amp; Q_ux</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    <MathFormula tex="Q_{uu} = R + B^T V_{xx} B = 1 + 1 \cdot 4 \cdot 1 = \mathbf{5}" /><br />
                    <MathFormula tex="Q_{ux} = B^T V_{xx} A = 1 \cdot 4 \cdot 1 = \mathbf{4}" />
                  </p>
                </div>
              </div>
              <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Step 3: Optimal Control Law</div>
                <p style={{ margin: 0, fontSize: '0.86rem' }}>
                  <MathFormula tex="K_0 = -Q_{uu}^{-1} Q_{ux} = -\frac{4}{5} = \mathbf{-0.8}" />. So if the robot starts at{' '}
                  <MathFormula tex="x_0 = +1.0" />, optimal push is <MathFormula tex="u_0^* = -0.8" />, landing at{' '}
                  <MathFormula tex="x_1 = 0.2" /> (trades off state error vs. effort cost <MathFormula tex="R=1" />!).
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              That is literally the entire heart of Bellman&apos;s Dynamic Programming, Riccati recursion, LQR, and iLQR!
              In multi-dimensional nonlinear robots, we simply repeat this exact quadratic backup from <MathFormula tex="t=N-1" />{' '}
              down to <MathFormula tex="0" /> around the current nominal trajectory.
            </p>
          ),
        },
        {
          id: 's8-3-code',
          title: 'Inside the iLQR Backward Pass (Production Notes)',
          subtitle: 'Watch out for Levenberg–Marquardt regularization on Q_uu',
          tag: 'Internals',
          visual: (
            <CodeWalkthrough
              title="iLQR Backward Riccati Sweep"
              filename="ilqr.py"
              language="python"
              code={ILQR_CODE}
              steps={[
                {
                  title: 'Initialize Terminal Value Function',
                  lines: [1, 2, 3, 4, 5],
                  explanation: 'Starts at final timestep N using the terminal quadratic state cost Q_f and gradient Q_f (x_N - x_goal).',
                },
                {
                  title: 'Assemble Q-function Derivatives',
                  lines: [7, 8, 9, 10, 11, 12],
                  explanation: 'Propagates future value curvature backward through linearized dynamics A[t], B[t]. In practice add μ·I to Q_uu when non-positive-definite.',
                  tag: 'Gauss-Newton',
                },
                {
                  title: 'Solve Feedforward & Feedback Gains',
                  lines: [14, 15, 16, 17],
                  explanation: 'Solves tiny (m × m) linear system for k_t (step toward minimum) and K_t (local stabilizing feedback gain).',
                },
                {
                  title: 'Propagate Value Function Backward',
                  lines: [19, 20, 21, 22],
                  explanation: 'Substitutes optimal δu* back into the quadratic expansion so timestep t−1 sees the exact optimal cost-to-go.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="Local Minima Trap in CHOMP / TrajOpt / iLQR">
                All local trajectory optimizers deform an initial guess smoothly — they <strong>cannot jump over a pole</strong>{' '}
                to switch homotopy classes (left side vs. right side)! Always seed them with a fast sampling planner
                (Chapter 7 RRT-Connect) or run multiple randomized restarts in parallel (GPU <strong>cuRobo</strong>).
              </Callout>
            </>
          ),
        },
        {
          id: 's8-3-check',
          title: 'Concept Check: Local Trajectory Optimizers',
          subtitle: 'Identify why planners pair RRT-Connect with TrajOpt',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You initialize TrajOpt with a straight line passing directly behind a vertical pillar, when the shorter path actually goes in front of the pillar. What happens?"
              options={[
                { id: 'a', label: 'TrajOpt stalls in the local homotopy class behind the pillar', detail: 'Gradient-based SQP deforms the curve smoothly instead of jumping topologies.' },
                { id: 'b', label: 'TrajOpt always returns the global optimum across all topologies', detail: 'Sequential convex optimization is globally convex.' },
                { id: 'c', label: 'TrajOpt switches automatically to Reeds-Shepp curves', detail: 'Detects obstacles and invokes Dubins.' },
                { id: 'd', label: 'The signed distance field becomes strictly linear globally', detail: 'No non-convexity remains.' },
              ]}
              correctId="a"
              explanation="TrajOpt, CHOMP, and iLQR are local optimizers. Obstacle collision constraints are non-convex, so they smoothly slide the curve around whichever side of the pillar the initial guess prefers. Seeding with RRT-Connect or parallel seeds avoids bad local minima."
            />
          ),
          notes: (
            <p>
              Even better: in 2024–2026 GPU libraries like <strong>cuRobo</strong>, launching 32–64 parallel seeds takes almost
              the same wall time as 1 seed, exploring multiple homotopy classes simultaneously!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-toppra-lab',
      number: '8.2.2',
      title: 'TOPP-RA Time Scaling, SOTA & Interactive Lab',
      depth: 'sota',
      summary:
        'Compute the fastest possible time schedule s(t) along a fixed geometric path while respecting every motor velocity, acceleration, and torque limit.',
      terms: ['TOPP-RA', 'Path Parameter s', 'Phase Plane (s, ṡ²)', 'Reachability Set', 'Ruckig', 'cuRobo'],
      slides: [
        {
          id: 's8-4-primer',
          title: 'Decouple Shape from Speed: Path Parameterization q(s(t))',
          subtitle: 'Drive as fast as your motors allow — without ever leaving the curve',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--teal-soft)', borderColor: 'var(--teal-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>Core Insight (Chain Rule Magic)</div>
                <p style={{ margin: 0, fontSize: '0.87rem', lineHeight: 1.55 }}>
                  Given a fixed collision-free geometric path <MathFormula tex="\mathbf{q}(s)" /> for <MathFormula tex="s \in [0, 1]" />,
                  choosing <em>how fast to traverse it</em> reduces a 7-DOF torque-constrained problem to a <strong>1D scalar schedule</strong>{' '}
                  <MathFormula tex="s(t)" />!
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">The Chain Rule Turns Every Joint Bound Linear in (ṡ², s̈)</div>
                  <MathFormula display tex="\dot{\mathbf{q}} = \mathbf{q}'(s)\,\dot{s}, \qquad \ddot{\mathbf{q}} = \mathbf{q}'(s)\,\ddot{s} + \mathbf{q}''(s)\,\dot{s}^2" />
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <strong>s</strong>: progress along path; <strong>q′(s)</strong>: unit tangent; <strong>q″(s)</strong>: curvature!
                    Notice <MathFormula tex="\ddot{\mathbf{q}}" /> is <strong>linear</strong> in <MathFormula tex="x = \dot{s}^2" /> and <MathFormula tex="u = \ddot{s}" />!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Worked 2-Segment Example</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                      Start <MathFormula tex="v_0 = 0" />, distance <MathFormula tex="\Delta s = 2\text{ m}" />, max accel <MathFormula tex="a = 4\text{ m/s}^2" />, tight turn speed limit <MathFormula tex="v_{\text{lim}} = 3\text{ m/s}" />.<br />
                      Forward reach: <MathFormula tex="v^2 = 0 + 2(4)(2) = 16 \Rightarrow v = 4\text{ m/s}" />.<br />
                      Clamped by turn limit: <MathFormula tex="\min(4, 3) = \mathbf{3\text{ m/s}}" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Two Passes?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                      The <strong>forward pass</strong> accelerates maximally from start. The <strong>backward pass</strong> brakes
                      maximally backward from the goal and sharp turns — guaranteeing you never enter a hairpin too fast to stop!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>TOPP-RA</strong> (Pham &amp; Pham, 2018 — <em>Time-Optimal Path Parameterization based on Reachability Analysis</em>)
              generalizes the classic Bobrow algorithm into fast 2-variable Linear Programs (LPs) at each grid knot{' '}
              <MathFormula tex="s_i" />. It handles arbitrary joint velocities, accelerations, <em>and</em> full rigid-body
              torque limits <MathFormula tex="M(q)\ddot{q} + C(q,\dot{q})\dot{q} + g(q) \in [\tau_{\min}, \tau_{\max}]" /> in ~1 ms!
            </p>
          ),
        },
        {
          id: 's8-4-sota-chart',
          title: '2024–2026 Time-Scaling & Trajectory Optimization Stack',
          subtitle: 'When to deploy TOPP-RA vs. Ruckig vs. cuRobo',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Typical Solve Latency for 7-DOF Motion Generation"
                defaultScale="log"
                items={[
                  { label: 'Ruckig (Online Jerk-Limited)', sublabel: 'Closed-form point-to-point, zero obstacles', value: 0.1, displayValue: '< 100 μs', tone: 'ok' },
                  { label: 'TOPP-RA (CPU Reachability)', sublabel: 'Time-optimal scaling on fixed path', value: 1.5, displayValue: '~1–3 ms', tone: 'teal' },
                  { label: 'cuRobo (GPU Batched TrajOpt)', sublabel: '32+ parallel seeds + ESDF collisions', value: 25, displayValue: '~25 ms', tone: 'purple' },
                  { label: 'Classic CPU TrajOpt / IPOPT', sublabel: 'Single-seed nonlinear collocation', value: 350, displayValue: '~350 ms', tone: 'warn' },
                ]}
                footnote="Illustrative latencies from public robotics benchmarks; exact values depend on waypoint count, mesh resolution, and hardware."
              />
              <Callout kind="research" title="Modern Pairing: Ruckig + TOPP-RA">
                MoveIt 2 pairs <strong>TOPP-RA</strong> for obstacle-avoiding multi-waypoint trajectories with{' '}
                <strong>Ruckig</strong> for instantaneous online jerk-limited replanning when a conveyor target shifts
                mid-reach (preventing mechanical resonance in harmonic-drive gearboxes).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Note that pure TOPP-RA produces <em>bang-bang</em> acceleration profiles (jumping straight from{' '}
              <MathFormula tex="+a_{\max}" /> to <MathFormula tex="-a_{\max}" />), which excites structural vibration.
              In production manipulators, add a soft jerk limit or pass waypoints through a jerk-limited filter like <strong>Ruckig</strong>.
            </p>
          ),
        },
        {
          id: 's8-4-lab',
          title: 'Interactive Lab: B-Spline Corridor & TOPP-RA Profile',
          subtitle: 'Watch curvature and lateral acceleration reshape the optimal speed envelope',
          tag: 'Lab',
          visual: <IlqrToppraSplineLab />,
          notes: (
            <ol>
              <li>
                Drag <strong>Bend amplitude</strong> down toward <code>20 px</code> — notice how the curve breaches the circular
                obstacle even though both endpoints are safe.
              </li>
              <li>
                Push <strong>Bend amplitude</strong> up to <code>130 px</code> — curvature <MathFormula tex="\kappa(s)" /> spikes
                in the corner, pulling the yellow dashed limit <code>v_lim(κ)</code> down and forcing TOPP-RA&apos;s green curve to brake early!
              </li>
              <li>
                Toggle <strong>Lateral Margin (85% a_max)</strong> off and on to see how reserving torque headroom shortens or lengthens <code>T_opt</code>.
              </li>
            </ol>
          ),
        },
        {
          id: 's8-4-check',
          title: 'Concept Check: TOPP-RA Phase Plane',
          subtitle: 'Explain why a single forward pass fails on tight corners',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does TOPP-RA perform BOTH a forward pass and a backward pass over the path parameter s?"
              options={[
                { id: 'a', label: 'The forward pass ensures you never enter a slow corner or goal faster than braking limits allow', detail: 'Actually that is the backward pass.' },
                { id: 'b', label: 'The backward pass propagates future braking limits back in s so the robot slows down early enough', detail: 'Taking min(forward, backward, curvature limit) ensures feasibility everywhere.' },
                { id: 'c', label: 'The forward pass handles position and the backward pass handles yaw', detail: 'Independent of rotational axes.' },
                { id: 'd', label: 'Backward integration converts the spline into a Bézier curve', detail: 'Geometry remains fixed.' },
              ]}
              correctId="b"
              explanation="The forward pass finds the maximum reachable speed from s = 0, which might approach a sharp turn or the goal too fast to decelerate. The backward pass integrates maximum braking backward from the end and tight corners so the robot brakes in advance."
            />
          ),
          notes: (
            <p>
              Next in <strong>Chapter 9</strong>: now that we have a dynamically feasible trajectory <MathFormula tex="(q^*(t), \dot{q}^*(t), \tau^*(t))" />,
              how do we force the <em>real</em> noisy, disturbed robot to actually follow it at 1 kHz? Enter Feedback Control:
              Lyapunov stability, PID anti-windup, LQR, MPC, and Whole-Body Control!
            </p>
          ),
        },
      ],
    },
  ],
};
