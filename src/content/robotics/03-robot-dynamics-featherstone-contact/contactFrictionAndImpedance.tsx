import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { FeatherstoneFrictionConeLab } from './labs/FeatherstoneFrictionConeLab';

export const contactFrictionAndImpedanceTopic: Topic = {
  id: 'contact-friction-and-impedance',
  number: '3.2',
  title: 'Nonholonomic Constraints, Coulomb Friction Cones & QDD Impedance',
  summary:
    'Understand rolling-without-slipping Pfaffian constraints, Coulomb friction cones and QP pyramid linearizations, soft vs. complementarity contact solvers, and quasi-direct-drive (QDD) impedance control.',
  status: 'ready',
  sections: [
    {
      id: 'nonholonomic-friction-qdd',
      number: '3.2.1',
      title: 'Nonholonomic Constraints, Contact Physics & Impedance Control',
      depth: 'mechanism',
      summary: 'Why cars cannot slide sideways, how contact forces stay inside friction cones, and why modern legged robots love low-gear QDD.',
      terms: ['Nonholonomic Constraint', 'Pfaffian Constraint', 'Coulomb Friction Cone', 'Friction Pyramid', 'LCP', 'QDD Actuator', 'Impedance Control'],
      slides: [
        {
          id: 'robo-3-2-1-nonholonomic',
          title: 'Holonomic vs. Nonholonomic Constraints (Rolling Without Slipping)',
          subtitle: 'Why a car with only 2 controls can still parallel-park into any 3D pose (x, y, θ)',
          tag: 'Concept Primer',
          fragments: 2,
          takeaway: 'Nonholonomic = velocity-constrained locally, yet reachable globally via Lie-bracket maneuvers (parallel parking!).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Holonomic Constraint</div>
                  <p style={{ fontSize: '0.79rem', margin: 0 }}>
                    Restricts <strong>position</strong> directly: <code>h(q) = 0</code> (e.g., pendulum bob fixed at
                    radius <code>L</code>). Permanently reduces reachable workspace dimension.
                  </p>
                </div>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Nonholonomic (Pfaffian) Constraint</div>
                    <p style={{ fontSize: '0.79rem', margin: 0 }}>
                      Restricts <strong>velocity</strong> in a way that cannot integrate to a position wall:{' '}
                      <code>A(q) q̇ = 0</code>. Example: a differential-drive robot cannot slide sideways instantly!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <MathFormula
                  tex="\dot{y}\cos\theta - \dot{x}\sin\theta = 0 \quad \Longleftrightarrow \quad \begin{bmatrix} -\sin\theta & \cos\theta & 0 \end{bmatrix} \begin{bmatrix} \dot{x} \\ \dot{y} \\ \dot{\theta} \end{bmatrix} = 0"
                  display
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think about parallel parking your car: your tires cannot move sideways (<code>v_lateral = 0</code>), yet
                by combining forward+steer and reverse+unsteer you still reach any <code>(x, y, θ)</code> parking spot!
                In differential geometry, that sideways wiggle comes from the <strong>Lie bracket</strong> of forward
                and turning vector fields.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-3-2-1-friction-qdd',
          title: 'Coulomb Friction Cones, Soft Contact & QDD Impedance',
          subtitle: 'How quadrupeds and humanoids walk without slipping or shattering gearboxes',
          tag: 'Mechanism & Hardware',
          takeaway: 'Reflected rotor inertia scales as N² — a 6:1 QDD feels 278× more transparent than a 100:1 harmonic drive!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Coulomb Friction Cone &amp; QP Pyramid</div>
                  <MathFormula tex="f_n \ge 0, \qquad \sqrt{f_{t,x}^2 + f_{t,y}^2} \le \mu\, f_n" display />
                  <p style={{ fontSize: '0.78rem', margin: '0.35rem 0 0', color: 'var(--text-muted)' }}>
                    Linearized for fast MPC QPs as 4 linear inequalities:{' '}
                    <code>|f_tx| ≤ (μ/√2) f_n</code>, <code>|f_ty| ≤ (μ/√2) f_n</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">QDD Torque &amp; Impedance Control</div>
                  <MathFormula tex="\tau = K_p (q_d - q) + K_d (\dot{q}_d - \dot{q}) + \tau_{\text{ff}}" display />
                  <p style={{ fontSize: '0.78rem', margin: '0.35rem 0 0', color: 'var(--text-muted)' }}>
                    MIT Cheetah / Unitree-style <strong>QDD</strong> uses high-torque pancake motors + low 6:1–9:1
                    planetary gears: backdrivable, impact-tolerant, estimates torque from phase current!
                  </p>
                </div>
              </div>
              <Callout kind="research" title="Contact Solvers: LCP vs. MuJoCo Convex Soft Contact">
                Rigid-body <strong>Linear Complementarity Problems (LCP)</strong> enforce exact non-penetration (
                <code>φ ≥ 0, f_n ≥ 0, φ·f_n = 0</code>) but are discontinuous and hard to differentiate.{' '}
                <strong>MuJoCo</strong> relaxes complementarity into a strictly convex optimization problem—super stable,
                smooth gradients, and blazing fast for RL policies!
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Why do modern legged robots (Spot, ANYmal, Unitree G1/Go2) use <strong>Quasi-Direct Drive (QDD)</strong>
                instead of stiff 100:1 industrial harmonic drives? Because reflected rotor inertia seen at the foot scales
                with the <strong>square</strong> of gear ratio (<code>J_ref = N² · J_rotor</code>). A 100:1 gearbox
                multiplies inertia by <code>10,000×</code>—a sudden step onto concrete shatters the teeth! A 6:1 QDD
                multiplies inertia by only <code>36×</code>, absorbing impacts like a spring.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-3-2-1-lab',
          title: 'Interactive Lab: Friction Cone, QP Pyramid & QDD Impedance',
          subtitle: 'Drag tangential force f_t past μ·f_n and watch slip vs. conservative QP pyramid rejection',
          tag: 'Interactive Lab',
          visual: <FeatherstoneFrictionConeLab />,
          notes: (
            <div>
              <p>Try all three presets:</p>
              <ol>
                <li>
                  <strong>Stable Rubber Foot Grip:</strong> force vector sits safely inside both green cone and dashed
                  QP pyramid.
                </li>
                <li>
                  <strong>Inside Cone / Outside Inner Pyramid:</strong> physically valid grip, yet a conservative linear
                  QP rejects it—showing the exact geometry gap of <code>1/√2 ≈ 0.707</code>!
                </li>
                <li>
                  <strong>Ice Slip Violation:</strong> push <code>f_t</code> outside the cone and note the required
                  friction coefficient rises above <code>μ</code>.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'robo-3-2-1-check',
          title: 'Retrieval Check: Reflected Rotor Inertia',
          subtitle: 'Compare 100:1 factory gearboxes against 6:1 QDD actuators',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You switch a robot leg joint from a 10:1 gearbox to a 100:1 gearbox using the exact same motor rotor. How does the reflected rotor inertia felt at the output link change?"
              options={[
                { id: 'a', label: 'It stays the same (only torque increases).' },
                { id: 'b', label: 'It increases by 10×.' },
                { id: 'c', label: 'It increases by 100× (since inertia scales as N²).' },
                { id: 'd', label: 'It decreases by 10× because the motor spins faster.' },
              ]}
              correctId="c"
              explanation="Kinetic energy is ½ J_rotor (N q̇)² = ½ (N² J_rotor) q̇². Increasing gear ratio N from 10 to 100 is a 10× jump in N, which multiplies reflected inertia by 10² = 100×! That is why high-gear arms need expensive wrist F/T sensors to feel contact, while low-gear QDD legs are naturally backdrivable."
            />
          ),
          notes: (
            <div>
              <p>
                Reflected inertia <code>N² J_m</code> is one of the single most important hardware-software co-design
                equations in all of robotics.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
