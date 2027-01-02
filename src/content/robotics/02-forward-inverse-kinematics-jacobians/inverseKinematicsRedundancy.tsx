import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';
import { PoeJacobianIkLab } from './labs/PoeJacobianIkLab';

export const inverseKinematicsRedundancyTopic: Topic = {
  id: 'inverse-kinematics-redundancy',
  number: '2.2',
  title: 'Inverse Kinematics, Singularities & Null-Space Redundancy',
  summary:
    'Solve the inverse problem from target SE(3) pose to joint angles using analytical closed form vs. Levenberg–Marquardt Damped Least Squares, null-space projection, and modern GPU IK solvers.',
  status: 'ready',
  sections: [
    {
      id: 'ik-dls-singularities',
      number: '2.2.1',
      title: 'Analytical vs. Numerical IK & Damped Least Squares (DLS)',
      depth: 'mechanism',
      summary: 'Why singularities explode pure Newton–Raphson IK and how Levenberg–Marquardt damping keeps hardware safe.',
      terms: ['Inverse Kinematics', 'Damped Least Squares', 'Levenberg–Marquardt', 'Singularities', 'Wrist Flip'],
      slides: [
        {
          id: 'robo-2-2-1-methods',
          title: 'Analytical IK vs. Iterative Numerical IK',
          subtitle: 'Closed-form trigonometry vs. optimization on SE(3)',
          tag: 'Core Comparison',
          fragments: 2,
          takeaway: 'Use analytical IK (IKFast/Pieper) for standard 6-DOF arms; use DLS/QP/cuRobo for 7-DOF+ & obstacles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Analytical IK (Closed Form)</div>
                  <p style={{ fontSize: '0.79rem', margin: 0 }}>
                    Works for 6-DOF arms with a <strong>spherical wrist</strong> (Pieper’s criterion, e.g., UR5/UR10,
                    FANUC). Computes all 8 discrete solutions (elbow up/down, shoulder left/right, wrist flip) in{' '}
                    <strong>&lt;5 µs</strong>!
                  </p>
                </div>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Numerical IK (Iterative Newton / DLS)</div>
                    <p style={{ fontSize: '0.79rem', margin: 0 }}>
                      Works for <em>any</em> robot (7-DOF Franka, humanoids, mobile manipulators). Linearizes pose error{' '}
                      <code>e = log(T_cur⁻¹ · T_des)∨ ∈ ℝ⁶</code> and steps toward zero error iteratively.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <MathFormula
                  tex="\Delta q_{\text{DLS}} = \arg\min_{\Delta q}\;\bigl(\|J\Delta q - e\|_2^2 + \lambda^2 \|\Delta q\|_2^2\bigr) \;=\; J^\top (J J^\top + \lambda^2 I)^{-1} e"
                  display
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Look at that damped least-squares (Levenberg–Marquardt) objective: adding <code>λ² ||Δq||²</code> adds{' '}
                <code>λ²</code> to every eigenvalue of <code>JJᵀ</code>. Near a singularity where a singular value{' '}
                <code>σ₂ → 0</code>, pure pseudoinverse computes <code>1 / σ₂ → ∞</code> (violent motor command!).
                DLS computes <code>σ₂ / (σ₂² + λ²) → 0</code>, smoothly slowing down along the singular direction!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-2-2-1-code',
          title: 'DLS IK + Null-Space Redundancy Projection in Python',
          subtitle: 'Secondary posture or obstacle-avoidance task without moving the gripper',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Damped Least Squares IK Step with Null-Space Projector"
              filename="dls_ik.py"
              language="python"
              code={`import numpy as np

def dls_ik_step(J: np.ndarray, err: np.ndarray, q: np.ndarray,
                q_mid: np.ndarray, lam: float = 0.15, k0: float = 0.2):
    m = J.shape[0]
    A = J @ J.T + (lam ** 2) * np.eye(m)
    J_dls = J.T @ np.linalg.inv(A)        # damped pseudoinverse J#

    dq_primary = J_dls @ err              # track end-effector pose
    dq_null_obj = k0 * (q_mid - q)        # stay near joint mid-range
    N = np.eye(len(q)) - J_dls @ J        # null-space projector
    return dq_primary + N @ dq_null_obj`}
              steps={[
                { title: 'Build damped normal matrix', lines: [5, 6, 7], explanation: 'Adding lam²·I guarantees A is strictly positive-definite even at exact rank-deficient singularities.' },
                { title: 'Primary task step', lines: [9], explanation: 'Drives end-effector SE(3) twist error toward zero.' },
                { title: 'Secondary null-space task', lines: [10, 11, 12], explanation: 'Because J·N ≈ 0, the robot reconfigures its elbow away from joint limits or obstacles while keeping the gripper locked on target.' },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                A 7-DOF arm (like a Franka Emika Panda or a human arm) has 1 extra degree of freedom beyond the 6-DOF
                pose of your hand. Place your palm flat on your desk and raise/lower your elbow—your hand stays frozen!
                That elbow motion lives inside the <strong>null space</strong> <code>N = I − J⁺J</code>.
              </p>
              <p>
                <strong>2024–2026 SOTA:</strong> Production stacks replace naive unconstrained DLS with QP-based IK (
                <strong>Pink / Pinocchio</strong>) to enforce hard joint/velocity/collision inequalities directly, or
                massively parallel GPU trajectory+IK solvers like <strong>NVIDIA cuRobo</strong> (solving 1,000 seeds in
                milliseconds to avoid local minima).
              </p>
            </div>
          ),
        },
        {
          id: 'robo-2-2-1-lab',
          title: 'Interactive Lab: 3-DOF PoE Arm, DLS IK & Manipulability Ellipsoid',
          subtitle: 'Click anywhere to move the target and test λ blowup vs. damping near full stretch',
          tag: 'Interactive Lab',
          visual: <PoeJacobianIkLab />,
          notes: (
            <div>
              <p>Explore the lab presets in order:</p>
              <ol>
                <li>
                  Click <strong>Singularity (λ = 0.02 Blowup)</strong> and press <strong>Solve IK</strong>: watch the
                  green ellipse flatten into a thin red needle and <code>||Δq||</code> spike!
                </li>
                <li>
                  Click <strong>Singularity (λ = 0.35 Damped)</strong>: the arm stays calm and bounded right on the
                  boundary of its workspace.
                </li>
                <li>
                  Click <strong>Null-Space Reconfiguration</strong> and raise <code>k₀</code> while solving: the elbow
                  drifts smoothly toward a comfortable posture while holding the tip on target.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'robo-2-2-1-check',
          title: 'Retrieval Check: Null-Space & Damping Trade-Off',
          subtitle: 'Reason about what happens as λ grows very large',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In Damped Least Squares IK, Δq = Jᵀ (JJᵀ + λ²I)⁻¹ e, what happens to the end-effector step if you set the damping factor λ way too large (e.g., λ = 100) everywhere?"
              options={[
                { id: 'a', label: 'It converges quadratically in a single iteration.' },
                { id: 'b', label: 'It behaves like pure damped Jacobian-transpose gradient descent with tiny sluggish steps.' },
                { id: 'c', label: 'It automatically switches to analytical Pieper IK.' },
                { id: 'd', label: 'The null-space projector N becomes singular and divides by zero.' },
              ]}
              correctId="b"
              explanation="When λ² dominates JJᵀ, (JJᵀ + λ²I)⁻¹ ≈ (1/λ²)I, so Δq ≈ (1/λ²) Jᵀ e—plain gradient descent with a tiny step size! That is why production LM solvers adapt λ dynamically: increase λ when error stalls near singularities, shrink λ when progress is good."
            />
          ),
          notes: (
            <div>
              <p>
                DLS smoothly bridges two classic algorithms: Newton–Raphson pseudoinverse at <code>λ → 0</code> and
                scaled Jacobian-transpose gradient descent at <code>λ → ∞</code>.
              </p>
              <Callout kind="production" title="Watch for Branch Flips in Real Hardware">
                Industrial 6-DOF arms can suffer sudden 180° shoulder/wrist flips if an analytical IK solver jumps between
                its 8 branches mid-trajectory. Always pick the branch minimizing weighted joint distance{' '}
                <code>||W(q_cand − q_cur)||</code> and enforce velocity continuity checks.
              </Callout>
            </div>
          ),
        },
      ],
    },
  ],
};
