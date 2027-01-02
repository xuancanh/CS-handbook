import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function TwoLinkArmSvg() {
  return (
    <svg
      viewBox="0 0 740 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="2-link planar robot arm showing screw axes, link lengths L1 and L2, joint angles q1 and q2, and velocity manipulability ellipse"
    >
      {/* Left: 2-link arm */}
      <rect x="20" y="16" width="350" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="195" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2-Link Planar Arm (q₁, q₂) &amp; Home Pose M
      </text>
      {/* Base */}
      <rect x="75" y="150" width="44" height="12" rx="3" fill="var(--text-muted)" />
      {/* Home ghost */}
      <line x1="97" y1="150" x2="295" y2="150" stroke="var(--text-faint)" strokeWidth="3" strokeDasharray="5 4" />
      <text x="295" y="168" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)" fontFamily="var(--font-mono)">Home M (q=0)</text>
      {/* Active links */}
      <line x1="97" y1="150" x2="188" y2="85" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" />
      <line x1="188" y1="85" x2="288" y2="112" stroke="var(--purple)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="97" cy="150" r="6" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2.5" />
      <circle cx="188" cy="85" r="5.5" fill="var(--bg)" stroke="var(--purple)" strokeWidth="2.3" />
      <circle cx="288" cy="112" r="5" fill="var(--ok)" />
      <text x="130" y="106" fontSize="10.5" fontWeight="700" fill="var(--accent)" fontFamily="var(--font-mono)">L₁</text>
      <text x="242" y="88" fontSize="10.5" fontWeight="700" fill="var(--purple)" fontFamily="var(--font-mono)">L₂</text>
      <text x="298" y="108" fontSize="10" fontWeight="700" fill="var(--ok)" fontFamily="var(--font-mono)">p(q)</text>

      {/* Right: Manipulability ellipse */}
      <rect x="390" y="16" width="330" height="184" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="555" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Velocity Manipulability Ellipsoid
      </text>
      <ellipse cx="555" cy="116" rx="88" ry="38" transform="rotate(-24 555 116)" fill="var(--bg)" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="555" y1="116" x2="635" y2="80" stroke="var(--accent)" strokeWidth="2.2" />
      <line x1="555" y1="116" x2="540" y2="81" stroke="var(--danger)" strokeWidth="2.2" />
      <circle cx="555" cy="116" r="4" fill="var(--text)" />
      <text x="640" y="76" fontSize="10" fontWeight="700" fill="var(--accent)" fontFamily="var(--font-mono)">σ₁ (easy)</text>
      <text x="502" y="74" fontSize="10" fontWeight="700" fill="var(--danger)" fontFamily="var(--font-mono)">σ₂ (stiff)</text>
      <text x="555" y="182" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unit ||q̇|| ≤ 1 maps to ṗ = Jq̇ inside this ellipse
      </text>
    </svg>
  );
}

export const dhPoeAndJacobiansTopic: Topic = {
  id: 'dh-poe-and-jacobians',
  number: '2.1',
  title: 'Forward Kinematics (DH vs. PoE), Jacobians & Manipulability',
  summary:
    'Map joint angles to end-effector pose using modern Product of Exponentials (PoE) vs. classic Denavit–Hartenberg tables, compute geometric/body Jacobians, and visualize manipulability ellipsoids.',
  status: 'ready',
  sections: [
    {
      id: 'dh-vs-poe-fk',
      number: '2.1.1',
      title: 'Denavit–Hartenberg (DH) vs. Product of Exponentials (PoE)',
      depth: 'concept',
      summary: 'Vocabulary primer, why PoE replaced DH in modern robotics, and a hand-worked 2-link example.',
      terms: ['Forward Kinematics', 'DH Parameters', 'Product of Exponentials', 'Screw Axis', 'Home Configuration M'],
      slides: [
        {
          id: 'robo-2-1-1-primer',
          title: 'Forward Kinematics: From Joint Angles to Hand Pose',
          subtitle: 'Given every motor angle q, where in 3D space is the robot’s gripper?',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'PoE needs only ONE base frame, ONE tool home pose M, and each joint’s screw axis—no fragile DH frame rules.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-banner">
                <strong>Motivating Problem:</strong> A 6-joint warehouse arm reads motor encoders{' '}
                <code>q = [q₁, …, q₆]</code> at 1 kHz. Before picking up a box, it must know the exact 3D pose{' '}
                <code>T_sb(q) ∈ SE(3)</code> of its gripper relative to the table.
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Denavit–Hartenberg (DH, 1955)</div>
                    <p style={{ fontSize: '0.79rem', margin: 0 }}>
                      Packs every link into 4 numbers <code>(a, α, d, θ)</code>. Classic in industrial CAD sheets, but
                      requires attaching one finicky intermediate frame per link—small parallel-axis errors jump wildly!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Product of Exponentials (PoE)</div>
                    <p style={{ fontSize: '0.79rem', margin: 0 }}>
                      Uses the <code>SE(3)</code> matrix exponential from Ch. 1! Measure each joint’s spin axis{' '}
                      <code>Sᵢ = (ωᵢ, vᵢ)</code> at zero angles (home pose <code>M</code>), then multiply:
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <MathFormula
                  tex="T(\theta) = e^{[\mathcal{S}_1]\theta_1}\, e^{[\mathcal{S}_2]\theta_2}\cdots e^{[\mathcal{S}_n]\theta_n}\, M \quad \text{(Space Form)}"
                  display
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly Chapter 1 pays off immediately! Every joint is simply a rigid-body twist{' '}
                <code>Sᵢ ∈ se(3)</code>. For a revolute joint at 3D point <code>rᵢ</code> spinning about unit axis{' '}
                <code>ωᵢ</code>, its linear component is simply <code>vᵢ = -ωᵢ × rᵢ</code>.
              </p>
              <p>
                In <strong>Space Form</strong>, exponentials multiply on the <em>left</em> of home pose <code>M</code>.
                In <strong>Body Form</strong>, screw axes <code>ℬᵢ</code> are expressed in the gripper frame and
                exponentials multiply on the <em>right</em>: <code>T(θ) = M · e^[ℬ₁]θ₁ ··· e^[ℬₙ]θₙ</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-2-1-1-diagram',
          title: 'Visualizing Forward Kinematics & the Velocity Ellipse',
          subtitle: 'One map gives position p(q); its derivative J(q) gives instant velocity freedom',
          tag: 'Visual Walkthrough',
          visual: <TwoLinkArmSvg />,
          notes: (
            <div>
              <p>
                On the left, the dashed grey line is the home pose <code>M</code> where all joint angles equal zero.
                Applying joint rotations moves the links out of home pose to the active colored arm ending at{' '}
                <code>p(q)</code>.
              </p>
              <p>
                On the right is the <strong>velocity manipulability ellipsoid</strong>. Imagine spinning the motors at
                every possible combination with total speed <code>||q̇|| ≤ 1 rad/s</code>. The tip of the arm traces an
                ellipse! Long axis <code>σ₁</code> = direction the arm moves effortlessly; short axis <code>σ₂</code> =
                direction where the arm is stiff or nearly locked.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-2-1-1-worked',
          title: 'Worked Example: 2-Link Planar Arm FK & Jacobian by Hand',
          subtitle: 'Compute exact tip position and 2×2 Jacobian at q₁ = 0°, q₂ = 90°',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Unit-Length 2-Link Arm (L₁ = 1 m, L₂ = 1 m) at q = (0, π/2)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Forward Kinematics',
                  tex: 'x = L_1\\cos q_1 + L_2\\cos(q_1+q_2) = 1 + 0 = 1\\text{ m}, \\quad y = L_1\\sin q_1 + L_2\\sin(q_1+q_2) = 0 + 1 = 1\\text{ m}',
                  note: 'Link 1 lies along +X to (1, 0); Link 2 turns straight up (+Y) to tip (1, 1).',
                },
                {
                  label: 'Differentiate to get the 2×2 Jacobian J(q)',
                  tex: 'J(q) = \\begin{bmatrix} -L_1 s_1 - L_2 s_{12} & -L_2 s_{12} \\\\ L_1 c_1 + L_2 c_{12} & L_2 c_{12} \\end{bmatrix} = \\begin{bmatrix} -1 & -1 \\\\ 1 & 0 \\end{bmatrix}',
                  note: 'Column 1 = velocity if only joint 1 spins (tip sweeps (−1, +1)); Column 2 = velocity if only joint 2 spins ((−1, 0)).',
                },
                {
                  label: 'Check Manipulability |det(J)|',
                  tex: '|\\det J| = |(-1)(0) - (-1)(1)| = 1.0 = L_1 L_2 |\\sin q_2|',
                  note: 'Maximum manipulability occurs when the elbow is bent at q₂ = ±90° (right angle)! When q₂ = 0° or 180°, det(J) = 0 (singularity).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice that gorgeous geometric shortcut for any planar revolute joint <code>i</code>:{' '}
                <code>Jᵢ = z × (p_ee − pᵢ)</code>. That is literally “radius vector crossed with spin axis”—the exact
                same lever-arm cross product we saw inside <code>Ad_T</code> in Chapter 1!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-2-1-1-metrics',
          title: 'DH vs. PoE: Engineering Trade-offs',
          subtitle: 'Why modern URDF/Pinocchio/Modern Robotics stacks prefer screw axes',
          tag: 'Comparison',
          visual: (
            <MetricChart
              title="Qualitative Engineering Advantages (Higher = Better)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                { label: 'PoE Calibration Continuity', sublabel: 'Smooth under tiny axis misalignment', value: 95, displayValue: 'Smooth (no jumps)', tone: 'ok' },
                { label: 'Classic DH Calibration', sublabel: 'Parallel-axis jump when α ≈ 0°', value: 28, displayValue: 'Discontinuous', tone: 'danger' },
                { label: 'PoE Jacobian Derivation', sublabel: 'Direct Adjoint of screw axes', value: 90, displayValue: '1-line Ad_T', tone: 'accent' },
                { label: 'DH CAD Interoperability', sublabel: 'Printed in legacy FANUC/ABB sheets', value: 78, displayValue: 'Industry legacy', tone: 'warn' },
              ]}
              footnote="In practice, robot descriptions use URDF/MJCF/USD joint origins (xyz + rpy + axis), which map directly to PoE screws in Pinocchio and MuJoCo."
            />
          ),
          notes: (
            <div>
              <p>
                If a real factory arm has two axes manufactured 0.05° off parallel, their “common normal” shoots 100
                meters into space—breaking naive DH calibration. PoE handles near-parallel joints effortlessly with
                zero geometric special cases.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'jacobians-and-statics',
      number: '2.1.2',
      title: 'Space vs. Body Jacobians, Statics (τ = Jᵀf) & Manipulability',
      depth: 'mechanism',
      summary: 'How column i of J_s is computed with Adjoint maps, the duality between velocity and torque, and Yoshikawa manipulability.',
      terms: ['Space Jacobian', 'Body Jacobian', 'Virtual Work', 'Yoshikawa Index', 'Condition Number'],
      slides: [
        {
          id: 'robo-2-1-2-duality',
          title: 'Jacobian Velocity Map & Force-Torque Duality',
          subtitle: 'The same matrix J maps speeds forward and wrench loads backward',
          tag: 'Core Invariant',
          takeaway: 'Velocities push forward (𝒱 = J q̇); static joint torques pull back via transpose (τ = Jᵀ ℱ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Velocity Forward Map</div>
                  <MathFormula tex="\mathcal{V}_s = J_s(\theta)\,\dot{\theta}, \quad J_{s,i} = \mathrm{Ad}_{e^{[S_1]\theta_1}\cdots e^{[S_{i-1}]\theta_{i-1}}}\mathcal{S}_i" display />
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Static Torque Map (Virtual Work)</div>
                  <MathFormula tex="\tau = J_s(\theta)^\top \mathcal{F}_s \quad (\text{since } \tau^\top \dot{\theta} = \mathcal{F}_s^\top \mathcal{V}_s)" display />
                </div>
              </div>
              <Callout kind="invariant" title="Condition Number κ(J) = σ_max / σ_min">
                <strong>Yoshikawa manipulability</strong> <code>w(q) = √det(JJᵀ) = ∏σᵢ</code> measures ellipsoid
                volume (drops to 0 at singularities). The <strong>condition number</strong> <code>κ(J) = σ₁/σₙ</code>{' '}
                measures roundness: <code>κ = 1</code> is isotropic (ideal); <code>κ &gt; 30</code> means tiny Cartesian
                noise triggers huge joint commands.
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how <code>τ = Jᵀ ℱ</code> makes physical sense at a full-stretch singularity: if your arm is
                stretched dead straight along +X and someone pushes straight into your palm along −X, you can support a
                huge force with <em>zero</em> motor torque—because the push passes straight through every joint pivot!
                Mathematically, that force sits in the <em>left null space</em> of <code>J</code>, so <code>Jᵀ f = 0</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-2-1-2-check',
          title: 'Retrieval Check: Jacobian Transpose & Statics',
          subtitle: 'Connect virtual work to motor torque under payload',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A 2-link arm with L₁ = L₂ = 1 m holds its arm straight out along +X (q₁ = 0, q₂ = 0) supporting a downward weight f = [0, −10]ᵀ N at the tip (2, 0). Using τ = Jᵀ f, what torque is needed at joint 1 and joint 2?"
              options={[
                { id: 'a', label: 'τ₁ = −20 Nm, τ₂ = −10 Nm' },
                { id: 'b', label: 'τ₁ = 0 Nm, τ₂ = 0 Nm' },
                { id: 'c', label: 'τ₁ = −10 Nm, τ₂ = −20 Nm' },
                { id: 'd', label: 'τ₁ = +10 Nm, τ₂ = +10 Nm' },
              ]}
              correctId="a"
              explanation="At (2, 0), the Jacobian columns are J₁ = [0, 2]ᵀ and J₂ = [0, 1]ᵀ. Multiplying Jᵀ f gives τ₁ = 2·(−10) = −20 Nm (lever arm 2 m) and τ₂ = 1·(−10) = −10 Nm (lever arm 1 m). Motors must exert +20 Nm and +10 Nm upward to hold equilibrium!"
            />
          ),
          notes: (
            <div>
              <p>
                Always verify signs with lever arms: torque = force × perpendicular distance. Here joint 1 carries a
                2 m lever arm (20 Nm) and joint 2 carries a 1 m lever arm (10 Nm).
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
