import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function FrameTreeSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="ROS 2 TF2 coordinate frame tree from map to odom to base_link to camera and gripper frames"
    >
      {/* Edges */}
      <line x1="150" y1="68" x2="290" y2="68" stroke="var(--accent)" strokeWidth="2.2" />
      <line x1="410" y1="68" x2="545" y2="68" stroke="var(--accent)" strokeWidth="2.2" />
      <line x1="610" y1="92" x2="510" y2="152" stroke="var(--purple)" strokeWidth="2" />
      <line x1="610" y1="92" x2="680" y2="152" stroke="var(--teal)" strokeWidth="2" />
      <line x1="350" y1="92" x2="230" y2="152" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="5 3" />

      {/* Nodes */}
      <rect x="30" y="42" width="120" height="52" rx="8" fill="var(--bg-subtle)" stroke="var(--text-muted)" strokeWidth="1.8" />
      <text x="90" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">map</text>
      <text x="90" y="81" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Global SLAM</text>

      <rect x="290" y="42" width="120" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="350" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">odom</text>
      <text x="350" y="81" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Smooth Drift</text>

      <rect x="545" y="42" width="140" height="52" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="615" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">base_link</text>
      <text x="615" y="81" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Robot Chassis</text>

      <rect x="135" y="152" width="180" height="50" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="225" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">TF2 Rule: 1 Parent</text>
      <text x="225" y="190" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Tree, never a cycle!</text>

      <rect x="425" y="152" width="150" height="50" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="500" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">camera_link</text>
      <text x="500" y="190" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Static extrinsic</text>

      <rect x="595" y="152" width="145" height="50" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="667" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">lidar_frame</text>
      <text x="667" y="190" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Static extrinsic</text>

      {/* Edge labels */}
      <text x="220" y="59" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">T_map←odom</text>
      <text x="477" y="59" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">T_odom←base</text>
      <text x="530" y="128" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">T_base←cam</text>
      <text x="676" y="128" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">T_base←lidar</text>
    </svg>
  );
}

function GimbalLockSvg() {
  return (
    <svg
      viewBox="0 0 740 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of normal 3-axis Euler gimbal orientation versus pitch 90 degree gimbal lock losing one rotational degree of freedom"
    >
      {/* Left: Normal */}
      <rect x="20" y="16" width="335" height="172" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="187" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Normal Orientation (pitch ≠ ±90°)</text>
      <circle cx="187" cy="112" r="56" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      <ellipse cx="187" cy="112" rx="44" ry="22" fill="none" stroke="var(--purple)" strokeWidth="2.2" />
      <ellipse cx="187" cy="112" rx="16" ry="42" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
      <circle cx="187" cy="112" r="5" fill="var(--text)" />
      <text x="187" y="180" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">3 independent axes → rank 3 (full 3-DOF)</text>

      {/* Right: Gimbal Lock */}
      <rect x="385" y="16" width="335" height="172" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="552" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">Gimbal Lock (pitch = +90°)</text>
      <circle cx="552" cy="112" r="56" fill="none" stroke="var(--danger)" strokeWidth="2.5" />
      <circle cx="552" cy="112" r="46" fill="none" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="6 3" />
      <ellipse cx="552" cy="112" rx="18" ry="38" fill="none" stroke="var(--warn)" strokeWidth="2.2" />
      <circle cx="552" cy="112" r="5" fill="var(--danger)" />
      <text x="552" y="180" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">Roll &amp; Yaw axes collinear → rank 2 (1 DOF lost!)</text>
    </svg>
  );
}

export const framesAndRotationsTopic: Topic = {
  id: 'frames-and-rotations',
  number: '1.1',
  title: 'Coordinate Frame Trees (TF2), SO(3) & Quaternions',
  summary:
    'Start from zero with coordinate frames, REP-105 TF2 trees, 3×3 orthogonal rotation matrices in SO(3), Euler gimbal lock, and singularity-free unit quaternions with SLERP.',
  status: 'ready',
  sections: [
    {
      id: 'frame-trees-tf2',
      number: '1.1.1',
      title: 'Why Robots Need Coordinate Frame Trees (TF2)',
      depth: 'concept',
      summary: 'Motivating problem, plain-English vocabulary primer, and the single-parent TF2 tree invariant.',
      terms: ['Coordinate Frame', 'TF2', 'REP-105', 'Passive vs Active Transform', 'Rigid Body'],
      slides: [
        {
          id: 'robo-1-1-1-primer',
          title: 'The Multi-Sensor Problem & Plain-English Vocabulary',
          subtitle: 'Every sensor measures the world in its own tilted, moving ruler system',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Every 3D number is meaningless until you stamp it with a frame name and timestamp.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-banner">
                <strong>Motivating Problem:</strong> Your warehouse robot’s front camera sees a pallet at{' '}
                <code>(x = 2.0 m, y = 0.3 m)</code>. The wheels need to steer in the robot’s <em>chassis</em> frame,
                while the map planner works in the <em>building</em> frame. Adding those raw numbers together causes a crash.
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Coordinate Frame {'{A}'}</div>
                    <p style={{ fontSize: '0.82rem', margin: 0 }}>
                      An origin point plus three perpendicular unit arrows (X forward, Y left, Z up in REP-103 right-handed
                      convention).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Transform T_A←B (or T_AB)</div>
                    <p style={{ fontSize: '0.82rem', margin: 0 }}>
                      The exact instruction converting a point written in frame <code>{'{B}'}</code> into frame{' '}
                      <code>{'{A}'}</code>: rotate first, then shift.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Rigid Body Assumption</div>
                    <p style={{ fontSize: '0.82rem', margin: 0 }}>
                      Distances and angles between any two bolts on the same robot link never stretch or shear. Only
                      rotation and translation happen.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">TF2 (ROS 2 Transform Library)</div>
                    <p style={{ fontSize: '0.82rem', margin: 0 }}>
                      A time-buffered tree of frames. It stores past transforms (default 10 s) so a delayed camera frame
                      is converted using where the robot <em>was</em> at shutter time.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Welcome to Robotics! If you have never worked with 3D geometry before, start with one golden rule:{' '}
                <strong>never pass a bare vector (x, y, z) without asking “in which frame, and at what timestamp?”</strong>
              </p>
              <p>
                Subscript cancellation makes chaining easy to verify by eye. Write transforms as{' '}
                <code>T_AB</code> meaning “takes a point from B to A.” When you multiply <code>T_AB · T_BC · p_C</code>,
                neighboring letters cancel like fractions: <code>C</code> cancels <code>C</code>, <code>B</code> cancels{' '}
                <code>B</code>, leaving <code>p_A</code>!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-1-1-1-tf2-tree',
          title: 'Inside the REP-105 TF2 Tree',
          subtitle: 'Why map and odom are separate frames—and why every frame has strictly one parent',
          tag: 'Visual Walkthrough',
          takeaway: 'odom stays continuous for controllers; map jumps safely when SLAM corrects drift.',
          visual: <FrameTreeSvg />,
          notes: (
            <div>
              <p>Let’s walk left-to-right across this standard ROS 2 mobile robot tree (REP-105):</p>
              <ul>
                <li>
                  <strong><code>map → odom</code>:</strong> Published by SLAM/localization. When the robot recognizes a
                  hallway loop, <code>map → odom</code> may jump 20 cm instantly to fix accumulated drift.
                </li>
                <li>
                  <strong><code>odom → base_link</code>:</strong> Published by wheel encoders / IMU. Guaranteed smooth
                  and continuous so a fast local controller never sees a sudden teleportation spike.
                </li>
                <li>
                  <strong><code>base_link → camera_link / lidar_frame</code>:</strong> Rigid mounting brackets measured
                  once in CAD or calibrated offline (<code>/tf_static</code>).
                </li>
                <li>
                  <strong>Single-parent rule:</strong> Because every child has exactly one parent, there is a unique
                  path between any two frames—avoiding contradictory loops in <code>TF2</code>.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'robo-1-1-1-worked-example',
          title: 'Worked Example: Camera Point to World Frame by Hand',
          subtitle: 'Compute T_W←C · p_C step-by-step on a tiny 90° planar robot',
          tag: 'Worked Example',
          takeaway: 'Chaining transforms from right to left keeps every coordinate frame unambiguous.',
          visual: (
            <Derivation
              title="Hand Calculation: Pallet Seen by a Side-Mounted Camera"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define frame poses in 2D',
                  tex: 'p_C = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}, \\quad T_{BC}: \\text{offset }(0.5, 0),\\ \\theta = 0^\\circ, \\quad T_{WB}: \\text{pos }(2, 1),\\ \\theta = +90^\\circ',
                  note: 'Robot sits at (2, 1) facing north (+90° from world X). Camera sits 0.5 m ahead of robot center.',
                },
                {
                  label: 'Camera to Base frame',
                  tex: 'p_B = R(0^\\circ)\\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} + \\begin{bmatrix} 0.5 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 1.5 \\\\ 0 \\end{bmatrix}',
                  note: 'In the robot’s own frame, the pallet is 1.5 m straight ahead.',
                },
                {
                  label: 'Rotate by +90° (CCW), then add base position',
                  tex: 'R(90^\\circ) = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} \\implies p_W = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}\\begin{bmatrix} 1.5 \\\\ 0 \\end{bmatrix} + \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 2.0 \\\\ 2.5 \\end{bmatrix}',
                  note: 'World X stays 2.0 m; robot forward (+X_B) points along world +Y, so the pallet sits at (2.0, 2.5) m.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Sanity-check the result physically: if you stand at <code>(2, 1)</code> facing north (+Y) and a pallet is
                1.5 m straight in front of your nose, you must be looking at <code>(2, 2.5)</code>! Always do a mental
                “90° nose check” when debugging transform bugs.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-1-1-1-check',
          title: 'Retrieval Check: TF2 Frame Rules',
          subtitle: 'Predict what happens when two estimators publish the same child frame',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You accidentally launch both wheel_odom and visual_odom publishing transforms with child_frame_id = 'base_link'. What breaks in TF2?"
              options={[
                { id: 'a', label: 'TF2 automatically averages both poses using a Kalman filter.' },
                { id: 'b', label: 'The robot moves twice as fast because velocities double.' },
                { id: 'c', label: 'Nothing breaks; ROS 2 sorts frames alphabetically.' },
                { id: 'd', label: 'TF2 rejects the second parent or jitters wildly because a tree forbids two parents per child.' },
              ]}
              correctId="d"
              explanation="TF2 enforces a strict directed tree where each frame has at most one parent. Multiple publishers fighting over base_link cause TF jumping or dropped edges; sensor fusion (e.g., robot_localization EKF) must merge them first and publish a single odom → base_link transform."
            />
          ),
          notes: (
            <div>
              <p>
                This is one of the most common real-world ROS 2 debugging bugs: two nodes publishing the same child frame
                in <code>/tf</code>. The fix is to fuse both estimates inside an EKF/factor graph and broadcast exactly
                one authoritative edge.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'so3-euler-quaternions',
      number: '1.1.2',
      title: 'Rotation Matrices SO(3), Euler Gimbal Lock & Quaternions',
      depth: 'mechanism',
      summary: 'Exact matrix invariants of SO(3), why Euler angles fail at ±90° pitch, and unit quaternion algebra + SLERP.',
      terms: ['SO(3)', 'Orthogonal Matrix', 'Gimbal Lock', 'Unit Quaternion', 'Double Cover', 'SLERP'],
      slides: [
        {
          id: 'robo-1-1-2-so3',
          title: 'The Special Orthogonal Group SO(3)',
          subtitle: '9 numbers, 6 constraints, 3 true rotational degrees of freedom',
          tag: 'Core Theory',
          takeaway: 'Every valid 3D rotation matrix obeys RᵀR = I and det(R) = +1—no exceptions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MathFormula
                tex="SO(3) = \bigl\{\, R \in \mathbb{R}^{3\times 3} \;\big|\; R^\top R = I_3,\;\; \det(R) = +1 \,\bigr\}"
                display
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Columns = Unit Axes</div>
                  <p style={{ fontSize: '0.79rem', margin: 0 }}>
                    Column 1 of <code>R_AB</code> is simply where frame B’s X-axis points, written in frame A.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Free Inverse</div>
                  <p style={{ fontSize: '0.79rem', margin: 0 }}>
                    <code>R⁻¹ = Rᵀ</code>. Inverting a rotation is just transposing it—zero matrix inversion cost!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Why det = +1?</div>
                  <p style={{ fontSize: '0.79rem', margin: 0 }}>
                    <code>det = −1</code> is a mirror reflection, which turns a right-handed screw into a left-handed
                    screw.
                  </p>
                </div>
              </div>
              <Callout kind="pitfall" title="Floating-Point Drift in Long Loops">
                Multiplying <code>R ← R · ΔR</code> 100,000 times accumulates rounding error until <code>det(R) = 1.004</code>
                and your robot mesh visibly skews. Periodically re-project via SVD (<code>U Vᵀ</code>) or store unit
                quaternions and renormalize <code>q / ||q||</code>.
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                A 3×3 matrix has 9 numbers, yet orientation in 3D only has 3 degrees of freedom (roll, pitch, yaw). Where
                do the other 6 numbers go? Into <strong>6 orthonormality constraints</strong>: 3 columns must each have
                unit length (3 constraints) and be mutually perpendicular (3 dot-product constraints).
              </p>
              <p>
                Because <code>SO(3)</code> is curved—not a flat vector space—you <em>cannot</em> average two rotation
                matrices by writing <code>0.5 * (R1 + R2)</code>; the midpoint is no longer orthogonal!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-1-1-2-gimbal',
          title: 'Euler Angles & Gimbal Lock',
          subtitle: 'Why roll-pitch-yaw works for humans on dashboards—and crashes controllers',
          tag: 'Failure Mode',
          takeaway: 'Any 3-number parameterization of SO(3) MUST have a topological singularity.',
          visual: <GimbalLockSvg />,
          notes: (
            <div>
              <p>
                Euler angles (e.g., ZYX yaw-pitch-roll) describe 3D rotation as three sequential spins around moving axes.
                They are intuitive for human plots (“pitch = 12° nose up”), but suffer a fatal flaw at{' '}
                <strong>pitch = ±90°</strong> (a drone pointing straight up, or a wrist straight down).
              </p>
              <p>
                At <code>pitch = +90°</code>, the outer yaw axis and inner roll axis line up on top of each other. Now
                changing yaw by +Δ and roll by −Δ produces the exact same orientation! One degree of freedom disappears,
                and angle-rate equations divide by <code>cos(pitch) → 0</code>, causing violent controller spikes.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-1-1-2-quaternions',
          title: 'Unit Quaternions, Double Cover & SLERP',
          subtitle: '4 numbers, 1 constraint (||q|| = 1), zero singularities',
          tag: 'Mechanism',
          takeaway: 'q and −q represent the EXACT same 3D rotation (double cover on S³).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MathFormula
                tex="q = \bigl[\,\cos(\tfrac{\theta}{2}),\;\; \hat{u}_x \sin(\tfrac{\theta}{2}),\;\; \hat{u}_y \sin(\tfrac{\theta}{2}),\;\; \hat{u}_z \sin(\tfrac{\theta}{2})\,\bigr] \in S^3 \subset \mathbb{R}^4"
                display
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Rotating a Vector &amp; SLERP</div>
                  <p style={{ fontSize: '0.8rem', margin: '0 0 0.35rem' }}>
                    Sandwich product rotates pure vector <code>v = [0, vₓ, v_y, v_z]</code>:
                  </p>
                  <MathFormula tex="v' = q \otimes v \otimes q^*" display />
                  <p style={{ fontSize: '0.78rem', margin: '0.35rem 0 0', color: 'var(--text-muted)' }}>
                    <strong>Shortest-arc SLERP:</strong> Always check <code>if dot(q₁, q₂) &lt; 0: q₂ = -q₂</code> first,
                    or your robot arm spins 350° the long way around!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Hamilton vs. JPL Ordering Trap</div>
                  <p style={{ fontSize: '0.79rem', margin: 0 }}>
                    <strong>Hamilton (ROS 2, Eigen, MuJoCo, Pinocchio):</strong> right-handed <code>ij = k</code>. Note
                    storage order! <code>Eigen::Quaterniond</code> constructs as <code>(w, x, y, z)</code> but stores
                    memory internally as <code>[x, y, z, w]</code>—matching ROS <code>geometry_msgs</code>.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Why the half-angle <code>θ/2</code>? Because in the sandwich product <code>q ⊗ v ⊗ q*</code>, the
                rotation gets applied twice—once from the left and once from the right conjugate—adding up to the full{' '}
                <code>θ</code>.
              </p>
              <p>
                A surprising consequence: plug in <code>θ + 360°</code>. Then <code>cos((θ+360°)/2) = -cos(θ/2)</code>,
                giving <code>-q</code>. Both <code>q</code> and <code>-q</code> map to the exact same physical 3D
                orientation! Always flip sign when computing quaternion error so <code>q_err.w ≥ 0</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-1-1-2-comparison',
          title: 'Comparing Orientation Representations',
          subtitle: 'Memory, singularities, and composition cost in real-time controllers',
          tag: 'Trade-offs',
          visual: (
            <MetricChart
              title="Float Parameters Stored per 3D Rotation (Lower = More Compact)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                { label: 'Euler Angles (RPY)', sublabel: 'Gimbal lock at ±90° pitch', value: 3, displayValue: '3 floats (Singular)', tone: 'danger' },
                { label: 'Axis-Angle / so(3) ω', sublabel: 'Singularity at θ = π for chart', value: 3, displayValue: '3 floats (Minimal)', tone: 'teal' },
                { label: 'Unit Quaternion (S³)', sublabel: 'No singularity, 1 norm constraint', value: 4, displayValue: '4 floats (Preferred)', tone: 'ok' },
                { label: 'Rotation Matrix (SO(3))', sublabel: 'Fastest vector transform (9 mults)', value: 9, displayValue: '9 floats (Over-param)', tone: 'accent' },
              ]}
              footnote="Production pattern: store poses as unit quaternions + positions (7 floats), convert to 3×3 R when transforming bulk point clouds."
            />
          ),
          notes: (
            <div>
              <p>
                Notice there is no single winner for every inner loop: quaternions win for storage, slerp, and IMU
                integration (4 floats, 16 flops to compose). Rotation matrices win when transforming 100,000 LiDAR
                points per frame because multiplying a 3×3 matrix is SIMD-friendly (9 multiplies vs. ~15 for sandwich
                quaternion product).
              </p>
            </div>
          ),
        },
        {
          id: 'robo-1-1-2-check',
          title: 'Retrieval Check: Shortest-Arc Quaternion Interpolation',
          subtitle: 'Spot the double-cover bug in motion blending',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You compute SLERP between q₁ = (1, 0, 0, 0) and q₂ = (−0.999, 0, 0, 0.044) without negating q₂. What does the robot wrist do?"
              options={[
                { id: 'a', label: 'It spins ~5° along the shortest path.' },
                { id: 'b', label: 'It throws a divide-by-zero NaN error.' },
                { id: 'c', label: 'It takes the long ~355° path all the way around S³!' },
                { id: 'd', label: 'It refuses to move because q₁ · q₂ is negative.' },
              ]}
              correctId="c"
              explanation="Because q₂ and −q₂ are the same physical orientation, a negative dot product (q₁ · q₂ = −0.999 < 0) means the straight geodesic on S³ goes through the opposite hemisphere—a ~355° wrist twist that snaps cables. Always enforce q₁ · q₂ ≥ 0 by negating q₂ when the dot product is negative."
            />
          ),
          notes: (
            <div>
              <p>
                Cables snapped by missing <code>if (dot &lt; 0) q2 = -q2</code> are a classic robotics rite of passage.
                Check it once in your math library and unit-test with antipodal pairs.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
