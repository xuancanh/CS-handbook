import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function QuadFlatnessSvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Quadrotor differential flatness pipeline mapping flat outputs x, y, z, yaw and derivatives directly to thrust, tilt attitude, and rotor speeds"
    >
      {/* Box 1: Flat outputs */}
      <rect x={16} y={48} width={168} height={124} rx={10} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x={100} y={74} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        4 Flat Outputs
      </text>
      <text x={100} y={102} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        σ(t) = [x, y, z, ψ]
      </text>
      <text x={100} y={128} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Plan smooth 3D curve
      </text>
      <text x={100} y={146} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        (4th deriv = Snap!)
      </text>

      {/* Arrow 1 */}
      <line x1={184} y1={110} x2={216} y2={110} stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="216,105 226,110 216,115" fill="var(--accent)" />

      {/* Box 2: Acceleration -> Thrust & Tilt */}
      <rect x={228} y={32} width={178} height={156} rx={10} fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x={317} y={58} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        2nd Deriv: Acceleration
      </text>
      <text x={317} y={84} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        T = m ‖a + g·e₃‖
      </text>
      <text x={317} y={108} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        z_B = (a + g·e₃) / ‖·‖
      </text>
      <text x={317} y={138} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Thrust magnitude T and
      </text>
      <text x={317} y={154} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        body tilt R ∈ SO(3) follow
      </text>
      <text x={317} y={170} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        algebraically — NO ODE!
      </text>

      {/* Arrow 2 */}
      <line x1={406} y1={110} x2={438} y2={110} stroke="var(--teal)" strokeWidth="2.2" />
      <polygon points="438,105 448,110 438,115" fill="var(--teal)" />

      {/* Box 3: Jerk & Snap */}
      <rect x={450} y={32} width={154} height={156} rx={10} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x={527} y={58} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        3rd &amp; 4th Deriv
      </text>
      <text x={527} y={88} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Jerk (p‴) → ω
      </text>
      <text x={527} y={106} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Body angular velocity
      </text>
      <text x={527} y={138} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Snap (p⁽⁴⁾) → τ
      </text>
      <text x={527} y={156} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Angular accel &amp; torque!
      </text>

      {/* Arrow 3 */}
      <line x1={604} y1={110} x2={632} y2={110} stroke="var(--purple)" strokeWidth="2.2" />
      <polygon points="632,105 642,110 632,115" fill="var(--purple)" />

      {/* Box 4: Motors */}
      <rect x={644} y={48} width={120} height={124} rx={10} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x={704} y={76} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        4 Motor RPMs
      </text>
      <text x={704} y={104} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [ω₁, ω₂, ω₃, ω₄]
      </text>
      <text x={704} y={132} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Linear mixer map
      </text>
      <text x={704} y={148} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        from (T, τ_x, τ_y, τ_z)
      </text>
    </svg>
  );
}

function BsplineConvexHullSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Safe flight corridor convex polytope containing B-spline control points and guaranteeing the entire continuous spline remains collision-free"
    >
      {/* Corridor Polytopes */}
      <polygon points="36,158 122,42 365,36 392,162" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="5 3" />
      <polygon points="315,152 355,44 690,56 726,184" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="5 3" />

      {/* Overlapping region highlight */}
      <text x={182} y={56} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Convex Flight Corridor C₁
      </text>
      <text x={558} y={76} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        Convex Flight Corridor C₂
      </text>

      {/* Obstacles outside */}
      <rect x={148} y={178} width={170} height={36} rx={5} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x={233} y={200} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Shelf / Wall Obstacle
      </text>
      <rect x={428} y={14} width={145} height={26} rx={4} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x={500} y={31} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Beam
      </text>

      {/* Control polygon */}
      <polyline
        points="68,140 165,68 295,64 362,118 468,136 592,86 688,154"
        fill="none"
        stroke="var(--accent)"
        strokeDasharray="4 4"
        strokeWidth="1.6"
      />
      {/* Smooth B-spline */}
      <path
        d="M 68 140 C 120 100, 178 68, 250 72 C 318 76, 360 118, 430 128 C 500 138, 575 94, 688 154"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="3.4"
        strokeLinecap="round"
      />

      {/* Control points */}
      {[
        [68, 140, 'P₀'], [165, 68, 'P₁'], [295, 64, 'P₂'], [362, 118, 'P₃'],
        [468, 136, 'P₄'], [592, 86, 'P₅'], [688, 154, 'P₆'],
      ].map(([x, y, label]) => (
        <g key={String(label)}>
          <circle cx={Number(x)} cy={Number(y)} r={5.5} fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
          <text x={Number(x)} y={Number(y) - 10} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
            {label}
          </text>
        </g>
      ))}

      <text x={520} y={208} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        If P₀..P₃ ∈ C₁ and P₃..P₆ ∈ C₂, the entire continuous curve is guaranteed safe!
      </text>
    </svg>
  );
}

export const splinesAndFlatnessTopic: Topic = {
  id: 'splines-and-flatness',
  number: '8.1',
  title: 'Minimum-Snap Flatness & B-Spline Corridors',
  summary:
    'Turn jagged geometric waypoints into infinitely smooth, motor-feasible 3D trajectories using quadrotor differential flatness, minimum-snap QPs, and B-spline convex-hull corridors.',
  status: 'ready',
  sections: [
    {
      id: 'sec-flatness-min-snap',
      number: '8.1.1',
      title: 'Paths vs. Trajectories & Minimum-Snap Quadrotor Flatness',
      depth: 'concept',
      summary:
        'Understand why physical robots need smooth derivatives up to jerk/snap, and how differential flatness collapses 12D quadrotor dynamics into a 4D polynomial QP.',
      terms: ['Path vs. Trajectory', 'Jerk', 'Snap', 'Differential Flatness', 'Minimum-Snap QP', 'Flat Outputs'],
      slides: [
        {
          id: 's8-1-primer',
          title: 'A Path Has No Clock — Robots Need Trajectories',
          subtitle: 'Why sharp corners demand infinite motor torque',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                  Chapter 7 gave us a collision-free polyline of corners. If a 2 kg drone tries to instantaneously turn 90° at
                  a sharp vertex at 5 m/s, the required acceleration is <strong>infinite</strong>. Motors saturate, propellers
                  clip, and the drone overshoots into the wall. We need a <strong>trajectory</strong> <MathFormula tex="\mathbf{p}(t)" /> with
                  smooth derivatives!
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Path vs. Trajectory</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      <strong>Path:</strong> pure geometry <MathFormula tex="\mathbf{q}(s)" /> (where to go).<br />
                      <strong>Trajectory:</strong> time-indexed function <MathFormula tex="\mathbf{q}(t)" /> (where to be, how fast, and how hard to accelerate at every millisecond).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Derivative Ladder</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      1st: <strong>Velocity</strong> <MathFormula tex="\dot{p}" /> · 2nd: <strong>Accel</strong> <MathFormula tex="\ddot{p}" /> (force/tilt) · 3rd: <strong>Jerk</strong> <MathFormula tex="p^{(3)}" /> (angular rate) · 4th: <strong>Snap</strong> <MathFormula tex="p^{(4)}" /> (rotor torque!).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">What Is Differential Flatness?</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5 }}>
                    A system is <strong>differentially flat</strong> if you can recover <em>every</em> state and motor input
                    algebraically from a tiny subset of &ldquo;flat outputs&rdquo; and their finite time derivatives — no
                    nonlinear ODE integration needed!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Mellinger &amp; Kumar (2011)</strong> revolutionized aggressive drone flight by proving that a
              12-state nonlinear quadrotor is differentially flat in just <strong>4 outputs</strong>: 3D position{' '}
              <MathFormula tex="(x, y, z)" /> and yaw <MathFormula tex="\psi" />. Because motor torques depend linearly on
              the 4th derivative (<strong>snap</strong>), minimizing integrated snap squared produces butter-smooth agile flight
              with minimal battery-wasting motor oscillation!
            </p>
          ),
        },
        {
          id: 's8-1-flatness-svg',
          title: 'Tracing Flat Outputs All the Way to Four Motor RPMs',
          subtitle: 'Every derivative maps cleanly to a physical quadrotor actuator quantity',
          tag: 'Mechanism',
          visual: <QuadFlatnessSvg />,
          notes: (
            <>
              <p>Walk left to right across the four boxes:</p>
              <ol>
                <li>
                  <strong>Flat Outputs:</strong> Plan a 7th-order piecewise polynomial in <MathFormula tex="(x(t), y(t), z(t), \psi(t))" />.
                  You do <em>not</em> include roll <MathFormula tex="\phi" /> or pitch <MathFormula tex="\theta" /> as planning variables!
                </li>
                <li>
                  <strong>Acceleration → Tilt &amp; Thrust:</strong> Because propellers only push along the drone&apos;s body
                  z-axis <MathFormula tex="\mathbf{z}_B" />, Newton&apos;s law <MathFormula tex="m\mathbf{a} = T\mathbf{z}_B - mg\mathbf{e}_3" />{' '}
                  uniquely pins down both thrust magnitude <MathFormula tex="T" /> and body tilt direction.
                </li>
                <li>
                  <strong>Jerk &amp; Snap → Angular Rate &amp; Torque:</strong> Differentiating the tilt direction once gives
                  desired roll/pitch rates <MathFormula tex="\boldsymbol{\omega}" /> (feedforward for the gyro!). Differentiating
                  again gives angular acceleration and torque <MathFormula tex="\boldsymbol{\tau}" />, which maps straight to
                  the 4 ESC motor speeds.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 's8-1-worked',
          title: 'Worked Example: 1D Minimum-Jerk Cubic Polynomial by Hand',
          subtitle: 'Move from x = 0 to x = 2 m in T = 2 s starting and ending at rest',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Boundary Conditions (4 Equations → 4 Unknowns)</div>
                <MathFormula display tex="x(t) = c_0 + c_1 t + c_2 t^2 + c_3 t^3, \qquad v(t) = c_1 + 2 c_2 t + 3 c_3 t^2" />
                <p style={{ margin: 0, fontSize: '0.84rem' }}>
                  Require: <MathFormula tex="x(0)=0, \; v(0)=0, \; x(2)=2, \; v(2)=0" />.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Step 1: Plug t = 0</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    <MathFormula tex="x(0) = c_0 = \mathbf{0}" /><br />
                    <MathFormula tex="v(0) = c_1 = \mathbf{0}" /><br />
                    Two unknowns vanish instantly!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Step 2: Solve at t = 2</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    <MathFormula tex="4 c_2 + 8 c_3 = 2" /><br />
                    <MathFormula tex="4 c_2 + 12 c_3 = 0" /><br />
                    Subtract: <MathFormula tex="4 c_3 = -2 \Rightarrow c_3 = \mathbf{-0.5}, \; c_2 = \mathbf{1.5}" />
                  </p>
                </div>
              </div>
              <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Resulting Smooth Trajectory</div>
                <p style={{ margin: 0, fontSize: '0.86rem' }}>
                  <MathFormula tex="x(t) = 1.5 t^2 - 0.5 t^3" />. Check midpoint <MathFormula tex="t=1\text{ s}" />:{' '}
                  position <MathFormula tex="x(1)=1.0\text{ m}" />, peak speed <MathFormula tex="v(1)=1.5\text{ m/s}" />, accel{' '}
                  <MathFormula tex="a(0)=+3\text{ m/s}^2 \to a(2)=-3\text{ m/s}^2" />. (For <em>continuous</em> zero accel at endpoints too, upgrade to a <strong>5th-order quintic</strong> polynomial — 6 constraints!)
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how simple polynomial planning is: fixing <MathFormula tex="T" /> turns trajectory generation into a
              tiny linear system <MathFormula tex="A\mathbf{c} = \mathbf{b}" />! To minimize snap instead of just matching
              endpoints on multi-segment paths, we upgrade each segment to degree 7 (for <em>C³</em> continuity) and solve a
              strictly convex <strong>Quadratic Program (QP)</strong>.
            </p>
          ),
        },
        {
          id: 's8-1-qp-derivation',
          title: 'Minimum-Snap Quadratic Program & Richter Closed-Form Trick',
          subtitle: 'Why multi-waypoint snap minimization solves in sub-milliseconds',
          tag: 'Theory',
          visual: (
            <Derivation
              title="Minimum-Snap Trajectory QP"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Objective: minimize squared 4th derivative (snap)',
                  tex: 'J(\\mathbf{p}) = \\sum_{k=1}^{M} \\int_{t_{k-1}}^{t_k} \\left\\|\\mathbf{p}_k^{(4)}(t)\\right\\|_2^2 dt = \\mathbf{c}^\\top \\mathbf{Q} \\mathbf{c}',
                  note: 'M = segments, c = stacked polynomial coefficients, Q = block-diagonal positive semidefinite Hessian matrix computed analytically.',
                },
                {
                  label: 'Equality constraints: waypoint & C³ continuity',
                  tex: '\\mathbf{A}\\mathbf{c} = \\mathbf{b} \\quad (p, v, a, j \\text{ match at shared knots})',
                  note: 'Every axis (x, y, z) decouples into its own independent tiny linear system unless corridor inequalities couple them.',
                },
                {
                  label: 'Richter et al. (2013) substitution into derivative space',
                  tex: '\\mathbf{d}_P^* = -\\mathbf{R}_{PP}^{-1} \\mathbf{R}_{PF} \\mathbf{d}_F',
                  note: 'd_F = fixed endpoint derivatives (known positions), d_P = free interior velocities/accels/jerks. Exact global optimum via one tiny matrix solve — no iterative QP solver needed!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Watch out for numerical overflow!</strong> High-order monomials like <MathFormula tex="t^7" /> blow up
                when <MathFormula tex="T = 10\text{ s}" /> (<MathFormula tex="10^7" /> vs <MathFormula tex="10^0" />), making the
                Hessian <MathFormula tex="\mathbf{Q}" /> horribly ill-conditioned. Always normalize each segment&apos;s clock to{' '}
                <MathFormula tex="\tau \in [0, 1]" /> or switch to <strong>Bernstein / B-spline bases</strong>!
              </p>
              <Callout kind="pitfall" title="Segment Time Allocation Matters">
                Minimum-snap fixes segment durations <MathFormula tex="T_1, \dots, T_M" /> up front. Guessing equal times for
                a 1 m leg and a 10 m leg creates wild speed spikes — always initialize <MathFormula tex="T_k" /> proportional
                to chord length (or optimize <MathFormula tex="T_k" /> jointly via MINCO / gradient descent).
              </Callout>
            </>
          ),
        },
        {
          id: 's8-1-check',
          title: 'Concept Check: Differential Flatness & Snap',
          subtitle: 'Connect flat-output derivatives directly to quadrotor physics',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why do quadrotor trajectory planners minimize integrated snap (4th derivative of position) instead of merely minimizing acceleration?"
              options={[
                { id: 'a', label: 'Acceleration cannot be differentiated twice', detail: 'Position curves only have two derivatives.' },
                { id: 'b', label: 'Motor torques depend on angular acceleration, which maps to snap', detail: 'Minimizing snap keeps motor commands and attitude transitions smooth.' },
                { id: 'c', label: 'Minimizing snap guarantees obstacle avoidance automatically', detail: 'Obstacles are ignored when snap is small.' },
                { id: 'd', label: 'Quadrotors are only flat in velocity and yaw rate', detail: 'Position is not a flat output.' },
              ]}
              correctId="b"
              explanation="For a quadrotor, acceleration sets body tilt/thrust, jerk sets angular velocity, and snap (4th derivative) sets body angular acceleration and therefore differential motor torques. Minimizing snap prevents violent rotor commands and keeps cameras/payloads steady."
            />
          ),
          notes: (
            <p>
              By contrast, for a simple point-mass robot arm or wheeled cart where motor torque scales directly with
              acceleration/jerk, <strong>minimum-jerk</strong> (degree 5) is the standard smoothness objective.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-bsplines-corridors',
      number: '8.1.2',
      title: 'B-Splines, Safe Flight Corridors & Convex Hull Guarantees',
      depth: 'mechanism',
      summary:
        'Why standard piecewise polynomials can sneak outside obstacles between waypoints, and how B-spline control polygons lock the entire continuous curve safely inside convex polyhedra.',
      terms: ['B-Spline', 'Control Point', 'Convex Hull Property', 'Local Support', 'Safe Flight Corridor (SFC)', 'MINCO'],
      slides: [
        {
          id: 's8-2-primer',
          title: 'The Overshoot Trap & Why Control Points Fix It',
          subtitle: 'How to guarantee safety at every continuous instant t — not just 100 discrete samples',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>The Problem with Monomial Waypoints</div>
                <p style={{ margin: 0, fontSize: '0.87rem', lineHeight: 1.55 }}>
                  High-degree polynomials suffer <strong>Runge&apos;s overshoot</strong>: even if 20 sampled points along a
                  segment look collision-free, the continuous curve can bulge sideways into a beam between sample #7 and #8!
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Convex Hull Property</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      For a degree-<em>p</em> <strong>B-spline</strong> (or Bézier curve), every point on the curve is a
                      non-negative weighted average of <MathFormula tex="p+1" /> adjacent <strong>control points</strong>.
                      If those control points sit inside a convex safe box, the curve can <em>never</em> escape it!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Local Support (Drag One Pin)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      Moving control point <MathFormula tex="P_i" /> only bends a tiny local window of <MathFormula tex="p+1" /> knot
                      spans — ideal for real-time obstacle replanning (EGO-Planner, Fast-Planner) without recomputing the whole flight!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Bonus: Velocity &amp; Acceleration Are B-Splines Too!</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                    Derivative control points are just scaled differences: <MathFormula tex="\mathbf{v}_i = (\mathbf{P}_{i+1} - \mathbf{P}_i)/\Delta t" />.
                    Bounding <MathFormula tex="|\mathbf{v}_i| \le v_{\max}" /> on finitely many control points guarantees continuous
                    speed limits everywhere!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This single geometric property turns an infinite-dimensional continuous-time safety problem (&ldquo;no collision
              at any real number <MathFormula tex="t \in [0, T]" />&rdquo;) into a finite set of simple linear inequalities
              <MathFormula tex="\mathbf{A}\mathbf{P}_i \le \mathbf{b}" />!
            </p>
          ),
        },
        {
          id: 's8-2-corridor-svg',
          title: 'Safe Flight Corridors (SFC) With Overlapping Convex Polyhedra',
          subtitle: 'Inflating the RRT/A* path into safe rooms, then threading a B-spline through them',
          tag: 'Mechanism',
          visual: <BsplineConvexHullSvg />,
          notes: (
            <>
              <p>
                Look at the two overlapping green/teal rooms (<MathFormula tex="\mathcal{C}_1, \mathcal{C}_2" />):
              </p>
              <ol>
                <li>
                  First, inflate the free space around a coarse A*/RRT* path into overlapping convex polytopes (e.g., using
                  <strong>IRIS-NP</strong> or fast ellipsoid inflation around point clouds).
                </li>
                <li>
                  Constrain control points <MathFormula tex="P_0..P_3 \in \mathcal{C}_1" /> and <MathFormula tex="P_3..P_6 \in \mathcal{C}_2" />,
                  with the handoff point <MathFormula tex="P_3" /> inside the overlap <MathFormula tex="\mathcal{C}_1 \cap \mathcal{C}_2" />.
                </li>
                <li>
                  By the convex-hull theorem, the purple smooth curve is <strong>mathematically guaranteed collision-free at
                  every single continuous microsecond</strong> — zero post-hoc collision sampling needed!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 's8-2-worked',
          title: 'Worked Example: Evaluating a Cubic Bézier Curve at u = 0.5',
          subtitle: 'Verify convex-hull weights sum to 1.0 by hand',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">4 Control Points in 2D</div>
                <p style={{ margin: 0, fontSize: '0.86rem' }}>
                  <MathFormula tex="P_0=(0,0),\; P_1=(0,4),\; P_2=(4,4),\; P_3=(4,0)" />. Notice all four lie inside the safe box{' '}
                  <MathFormula tex="[0,4]\times[0,4]" />.
                </p>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Bernstein Basis Weights at u = 0.5</div>
                <MathFormula display tex="B_0 = (1-u)^3 = 0.125, \quad B_1 = 3u(1-u)^2 = 0.375, \quad B_2 = 3u^2(1-u) = 0.375, \quad B_3 = u^3 = 0.125" />
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Sum check: <MathFormula tex="0.125 + 0.375 + 0.375 + 0.125 = \mathbf{1.000}" /> (every weight ≥ 0!).
                </p>
              </div>
              <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Midpoint Coordinates</div>
                <p style={{ margin: 0, fontSize: '0.86rem' }}>
                  <MathFormula tex="x(0.5) = 0.125(0)+0.375(0)+0.375(4)+0.125(4) = \mathbf{2.0}" /><br />
                  <MathFormula tex="y(0.5) = 0.125(0)+0.375(4)+0.375(4)+0.125(0) = \mathbf{3.0}" /><br />
                  Safely inside <MathFormula tex="[0,4]\times[0,4]" /> — and pulled below the roof <MathFormula tex="y=4" />!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              (A clamped uniform B-spline segment shares the exact same convex-combination magic via the{' '}
              <strong>Cox–de Boor</strong> recursion, just using smooth blended basis functions across multiple knots.)
            </p>
          ),
        },
        {
          id: 's8-2-check',
          title: 'Concept Check: B-Spline Properties',
          subtitle: 'Check why robotics teams pick B-splines over global Lagrange interpolation',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You slightly shift one B-spline control point P₄ to dodge a popping cardboard box. How does the rest of the degree-3 B-spline respond?"
              options={[
                { id: 'a', label: 'The entire trajectory from t = 0 to t = T changes globally', detail: 'Every segment shifts to preserve global interpolation.' },
                { id: 'b', label: 'The curve ceases to be C² continuous at every knot', detail: 'Moving control points breaks smoothness.' },
                { id: 'c', label: 'The curve leaves the convex hull of its control points', detail: 'Only Bézier curves preserve convex hull containment.' },
                { id: 'd', label: 'Only the local window of 4 adjacent spans moves', detail: 'Local support keeps earlier and later segments untouched.' },
              ]}
              correctId="d"
              explanation="A degree-p B-spline has local support of exactly p + 1 spans (4 spans for cubic p = 3). Moving P₄ only reshapes those nearby spans while preserving C² continuity and keeping the curve strictly inside its updated convex hulls."
            />
          ),
          notes: (
            <p>
              In 2024–2026 aggressive drone racing and warehouse AMR stacks, <strong>MINCO</strong> (Wang et al.) takes this
              even further by parameterizing piecewise polynomials directly via spatial waypoints and durations with{' '}
              <MathFormula tex="O(M)" /> linear-time analytical gradients for joint spatial + time optimization!
            </p>
          ),
        },
      ],
    },
  ],
};
