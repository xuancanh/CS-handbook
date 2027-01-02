import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';
import { Se3TwistFrameTreeLab } from './labs/Se3TwistFrameTreeLab';

export const se3LieAndTwistsTopic: Topic = {
  id: 'se3-lie-and-twists',
  number: '1.2',
  title: 'SE(3), Lie Algebras, Rodrigues Exp/Log & Adjoint Twists',
  summary:
    'Unify rotation and translation into 4×4 homogeneous matrices SE(3), master Lie-algebra tangent spaces so(3)/se(3), guard Rodrigues exp/log at small angles, and map spatial velocities with the 6×6 adjoint.',
  status: 'ready',
  sections: [
    {
      id: 'se3-and-lie-algebra',
      number: '1.2.1',
      title: 'SE(3) Homogeneous Transforms & Lie Algebras so(3)/se(3)',
      depth: 'mechanism',
      summary: 'Why we embed poses in 4×4 matrices, what a Lie group & tangent space mean intuitively, and the Rodrigues exp/log maps.',
      terms: ['SE(3)', 'Lie Group', 'Lie Algebra', 'Skew-Symmetric Hat', 'Rodrigues Formula', 'Small-Angle Guard'],
      slides: [
        {
          id: 'robo-1-2-1-primer',
          title: 'Homogeneous Matrices SE(3) & the Curved Manifold Intuition',
          subtitle: 'Combining rotation R and translation t into one matrix multiply',
          tag: 'Concept Primer',
          fragments: 2,
          takeaway: 'Lie algebra = flat tangent sheet where calculus works; exp/log warp cleanly onto the curved group.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">SE(3) Pose Matrix</div>
                  <MathFormula
                    tex="T = \begin{bmatrix} R & p \\ 0^\top & 1 \end{bmatrix} \in \mathbb{R}^{4\times 4}, \quad T^{-1} = \begin{bmatrix} R^\top & -R^\top p \\ 0^\top & 1 \end{bmatrix}"
                    display
                  />
                  <p style={{ fontSize: '0.78rem', margin: '0.3rem 0 0', color: 'var(--text-muted)' }}>
                    Appending a <code>1</code> to point <code>p = [x,y,z,1]ᵀ</code> turns rotate+shift into one multiply;
                    vectors (directions) use <code>0</code> so translation does not shift them.
                  </p>
                </div>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Lie Group vs. Lie Algebra</div>
                    <p style={{ fontSize: '0.8rem', margin: '0 0 0.35rem' }}>
                      Think of Earth’s surface (curved <strong>Lie group</strong> <code>SO(3)</code> or{' '}
                      <code>SE(3)</code>) vs. a flat street map resting at the North Pole (<strong>Lie algebra</strong>{' '}
                      <code>so(3)</code> or <code>se(3)</code>).
                    </p>
                    <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-muted)' }}>
                      You do optimization steps and derivatives on the flat map, then wrap back onto the sphere with{' '}
                      <code>exp</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Hat (∧) &amp; Vee (∨) Operators: Skew-Symmetric Matrices</div>
                  <MathFormula
                    tex="[\omega]_\times = \omega^\wedge = \begin{bmatrix} 0 & -\omega_z & \omega_y \\ \omega_z & 0 & -\omega_x \\ -\omega_y & \omega_x & 0 \end{bmatrix} \in \mathfrak{so}(3), \qquad [\omega]_\times v = \omega \times v"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every robotics paper uses the symbols <code>SO(3)</code>, <code>so(3)</code>, <code>SE(3)</code>, and{' '}
                <code>se(3)</code>. The intuition is wonderfully down-to-earth:
              </p>
              <ul>
                <li>
                  <strong>Uppercase (<code>SO(3)</code>, <code>SE(3)</code>)</strong> = valid poses on the curved
                  manifold. You multiply them (<code>T₁ · T₂</code>), never add them (<code>T₁ + T₂</code> is invalid!).
                </li>
                <li>
                  <strong>Lowercase Fraktur (<code>so(3)</code>, <code>se(3)</code>)</strong> = angular/spatial velocity
                  vectors in the flat tangent space at the identity. You CAN add, scale, and differentiate them freely.
                </li>
                <li>
                  <strong><code>exp</code> and <code>log</code></strong> convert cleanly between the flat tangent vector
                  and the curved pose matrix.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'robo-1-2-1-rodrigues',
          title: 'Rodrigues Formula: Exact exp and log Maps on SO(3)',
          subtitle: 'Closed-form matrix exponential without infinite Taylor loops',
          tag: 'Derivation',
          takeaway: 'Guard sin(θ)/θ and (1−cos θ)/θ² near θ = 0 with a 4th-order Taylor expansion!',
          visual: (
            <Derivation
              title="Rodrigues Map Between Axis-Angle ω = θ·û ∈ ℝ³ and R ∈ SO(3)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Exponential Map (so(3) → SO(3))',
                  tex: 'R = \\exp([\\omega]_\\times) = I + \\frac{\\sin\\theta}{\\theta}[\\omega]_\\times + \\frac{1-\\cos\\theta}{\\theta^2}[\\omega]_\\times^2, \\quad \\theta = \\|\\omega\\|_2',
                  note: 'Using [û]×³ = −[û]× collapses the entire matrix exponential series into just 3 terms!',
                },
                {
                  label: 'Logarithm Map (SO(3) → so(3))',
                  tex: '\\theta = \\arccos\\!\\left(\\frac{\\mathrm{tr}(R) - 1}{2}\\right), \\qquad [\\omega]_\\times = \\frac{\\theta}{2\\sin\\theta}(R - R^\\top)',
                  note: 'Watch out for two numerical pitfalls: clamp (tr(R)−1)/2 to [−1, 1] and handle θ ≈ 0 and θ ≈ π.',
                },
                {
                  label: 'Small-Angle Taylor Guard (θ < 10⁻⁴ rad)',
                  tex: '\\frac{\\sin\\theta}{\\theta} \\approx 1 - \\frac{\\theta^2}{6}, \\qquad \\frac{1-\\cos\\theta}{\\theta^2} \\approx \\frac{1}{2} - \\frac{\\theta^2}{24}',
                  note: 'Without this branch, dividing 0.0 / 0.0 emits NaN and poisons an entire Kalman filter covariance matrix.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                In the worked example, notice how <code>θ = ||ω||</code> is the rotation angle in radians and{' '}
                <code>û = ω/θ</code> is the unit spin axis. For a pure 90° spin about Z, <code>ω = [0, 0, π/2]</code>.
                Plugging into Rodrigues gives <code>sin(π/2) = 1</code> and <code>1 − cos(π/2) = 1</code>, immediately
                recovering the familiar 90° rotation matrix.
              </p>
              <p>
                At <code>θ = π</code> (180° flip), <code>R − Rᵀ = 0</code> so the standard log formula loses direction.
                Production libraries (Sophus, Manif, Pinocchio) extract the rotation axis from the largest diagonal
                entry of <code>R + I</code> when <code>θ &gt; π − 10⁻³</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-1-2-1-code',
          title: 'Production Python Implementation: Numerically Safe exp_so3',
          subtitle: 'Exact Rodrigues with Taylor guard and orthogonal sanity check',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Safe SO(3) Exponential Map (mirrors Sophus / Manif)"
              filename="so3_exp.py"
              language="python"
              code={`import numpy as np

def hat(w: np.ndarray) -> np.ndarray:
    return np.array([
        [ 0.0,  -w[2],  w[1]],
        [ w[2],  0.0,  -w[0]],
        [-w[1],  w[0],  0.0 ],
    ])

def exp_so3(w: np.ndarray) -> np.ndarray:
    theta2 = float(np.dot(w, w))
    K = hat(w)
    if theta2 < 1e-8:
        A = 1.0 - theta2 / 6.0
        B = 0.5 - theta2 / 24.0
    else:
        theta = np.sqrt(theta2)
        A = np.sin(theta) / theta
        B = (1.0 - np.cos(theta)) / theta2
    return np.eye(3) + A * K + B * (K @ K)`}
              steps={[
                { title: 'Skew-symmetric hat(w)', lines: [3, 4, 5, 6, 7, 8], explanation: 'Builds [ω]× so that matrix multiply K @ v equals the cross product ω × v.' },
                { title: 'Squared norm check', lines: [11, 13], explanation: 'Checking theta2 < 1e-8 avoids calling sqrt(0) and triggers the Taylor guard below θ = 10⁻⁴ rad.' },
                { title: 'Taylor branch', lines: [14, 15], explanation: 'Preserves full float64 precision near identity with zero division risk.' },
                { title: 'Rodrigues assembly', lines: [17, 18, 19, 20], explanation: 'Computes exact SO(3) matrix in a handful of multiplies.' },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how checking <code>theta2 &lt; 1e-8</code> is slightly faster and numerically cleaner than taking
                a square root first. In C++ (<code>Eigen</code> + <code>Sophus</code> or <code>Pinocchio</code>), this
                entire function compiles to branch-predicted SIMD instructions running in &lt;15 nanoseconds!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'twists-adjoint-and-lab',
      number: '1.2.2',
      title: 'Spatial Twists, Adjoint Map Ad_T & Interactive SE(3) Lab',
      depth: 'internals',
      summary: 'Transforming 6D velocities (twists) and forces (wrenches) across frames using the 6×6 adjoint matrix, plus SOTA ecosystem.',
      terms: ['Spatial Twist', 'Wrench', 'Adjoint Matrix Ad_T', 'Screw Axis', 'Left vs Right Perturbation'],
      slides: [
        {
          id: 'robo-1-2-2-adjoint',
          title: 'Twists, Wrenches & the 6×6 Adjoint Transform Ad_T',
          subtitle: 'Why velocities do NOT transform like plain points',
          tag: 'Internals',
          takeaway: 'Points transform by T; velocities (twists) transform by Ad_T; forces (wrenches) by Ad_Tᵀ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MathFormula
                tex="\mathcal{V} = \begin{bmatrix} \omega \\ v \end{bmatrix} \in \mathbb{R}^6, \qquad \mathrm{Ad}_T = \begin{bmatrix} R & 0 \\ [p]_\times R & R \end{bmatrix} \in \mathbb{R}^{6\times 6}"
                display
              />
              <MathFormula
                tex="\mathcal{V}_s = \mathrm{Ad}_{T_{sb}}\,\mathcal{V}_b \implies \begin{cases} \omega_s = R\,\omega_b \\ v_s = R\,v_b + p \times (R\,\omega_b) \end{cases}"
                display
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Wrench Dual Transform</div>
                  <p style={{ fontSize: '0.79rem', margin: 0 }}>
                    Because instantaneous power <code>P = ℱᵀ · 𝒱</code> is frame-independent, a wrench{' '}
                    <code>ℱ = [τ, f]ᵀ</code> transforms by the <em>transpose</em>:{' '}
                    <code>ℱ_b = Ad_Tᵀ · ℱ_s</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2024–2026 C++ / Python Ecosystem</div>
                  <p style={{ fontSize: '0.79rem', margin: 0 }}>
                    <strong>Pinocchio</strong> (fast CRBA/RNEA + analytical Lie derivatives), <strong>Sophus / Manif</strong>{' '}
                    (header-only Lie groups), and <strong>jaxlie / theseus</strong> (batched GPU autodiff on manifolds).
                  </p>
                </div>
              </div>
              <Callout kind="invariant" title="Left vs. Right Perturbation Convention">
                In Kalman filters and SLAM, state updates apply <code>T ← T · exp(δξ)</code> (right-local body frame) or{' '}
                <code>T ← exp(δξ) · T</code> (left-global world frame). Mixing them flips an <code>Ad_T</code> factor in
                your Jacobian and makes optimization diverge!
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of a carousel spinning at <code>ω = 1 rad/s</code>. A rider sitting <code>p = 2 m</code> from the
                center feels zero velocity in the carousel’s own frame (<code>v_b = 0</code>), yet sweeps through the
                world at <code>v_s = p × ω = 2 m/s</code>! That extra lever-arm term <code>[p]× R</code> in the bottom-left
                corner of <code>Ad_T</code> captures exactly that physics.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-1-2-2-lab',
          title: 'Interactive Lab: TF2 Frame Tree, SE(3) & Adjoint Twist Explorer',
          subtitle: 'Drag base/camera poses and body twist to watch p_w and p × (Rω) update live',
          tag: 'Interactive Lab',
          visual: <Se3TwistFrameTreeLab />,
          notes: (
            <div>
              <p>Try these three experiments:</p>
              <ol>
                <li>
                  Click <strong>Pure Spin-in-Place</strong>: even though body linear velocity is <code>(0, 0)</code>,
                  the red world velocity vector shoots sideways because of <code>p × (Rω)</code>.
                </li>
                <li>
                  Verify the <strong>Round-Trip</strong> readout: <code>T_cw · p_w</code> always matches your input{' '}
                  <code>p_c</code> to machine precision.
                </li>
                <li>
                  Click <strong>Small-Angle</strong> and notice how tiny the first-order <code>exp</code> approximation
                  error becomes near identity.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'robo-1-2-2-check',
          title: 'Retrieval Check: Adjoint Power Invariance',
          subtitle: 'Verify the wrench transform rule from physics',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="If spatial twist transforms as V_s = Ad_T · V_b, how must a spatial wrench F = [τ, f]ᵀ transform so power P = Fᵀ · V stays identical in both frames?"
              options={[
                { id: 'a', label: 'F_b = Ad_Tᵀ · F_s' },
                { id: 'b', label: 'F_b = Ad_T⁻¹ · F_s' },
                { id: 'c', label: 'F_s = Ad_T · F_b' },
                { id: 'd', label: 'F_b = Rᵀ · F_s (drop the lever arm p × f)' },
              ]}
              correctId="a"
              explanation="Power is a scalar invariant: F_bᵀ V_b = F_sᵀ V_s = F_sᵀ (Ad_T V_b) = (Ad_Tᵀ F_s)ᵀ V_b. Therefore F_b = Ad_Tᵀ · F_s, which automatically includes the torque r × f created by shifting a force across a lever arm!"
            />
          ),
          notes: (
            <div>
              <p>
                Power conservation (<code>Fᵀ V = invariant</code>) is one of the fastest ways to derive Jacobian
                transposes (<code>τ = Jᵀ f</code> in Chapter 2) and wrench transforms without memorizing formulas.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
