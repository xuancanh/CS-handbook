import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';
import { EkfParticleFilterLab } from './labs/EkfParticleFilterLab';

export const ekfIekfUkfParticlePreintTopic: Topic = {
  id: 'ekf-iekf-ukf-particle-preint',
  number: '5.2',
  title: 'EKF, Invariant EKF (IEKF), UKF, Particle Filters & IMU Preintegration',
  summary:
    'Handle nonlinear robot dynamics on SO(3)/SE₂(3) using Error-State and Invariant EKFs, sigma-point UKFs, multimodal Particle Filters (MCL), and manifold IMU preintegration.',
  status: 'ready',
  sections: [
    {
      id: 'nonlinear-filters-and-preint',
      number: '5.2.1',
      title: 'Choosing EKF vs. IEKF vs. UKF vs. Particle Filter',
      depth: 'sota',
      summary: 'Why standard EKF drifts on SO(3), why Right-Invariant EKF yields log-linear error dynamics, and Forster IMU preintegration.',
      terms: ['EKF', 'Error-State EKF (ESKF)', 'Invariant EKF (IEKF)', 'UKF', 'Particle Filter (MCL)', 'N_eff', 'IMU Preintegration'],
      slides: [
        {
          id: 'robo-5-2-1-compare',
          title: 'Four Nonlinear Estimators at a Glance',
          subtitle: 'Every filter trades nonlinearity accuracy, multimodality, and CPU cost',
          tag: 'Architecture Map',
          fragments: 2,
          takeaway: 'Use IEKF/ESKF for fast 6-DOF state estimation; use Particle Filters when belief is multimodal (symmetric hallways).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">EKF &amp; Error-State EKF (ESKF)</div>
                  <p style={{ fontSize: '0.78rem', margin: 0 }}>
                    Linearizes nonlinear <code>f(x), h(x)</code> via analytical Jacobians <code>F, H</code>.{' '}
                    <strong>ESKF</strong> keeps nominal pose on <code>SE(3)</code> (quaternion) and tracks tiny 3-DOF
                    angle error <code>δθ ∈ so(3)</code>—eliminating gimbal lock and 4×4 singular covariance!
                  </p>
                </div>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Invariant EKF (IEKF on SE₂(3))</div>
                    <p style={{ fontSize: '0.78rem', margin: 0 }}>
                      Defines error via Lie-group multiply (<code>η = X⁻¹ X̂</code>) instead of subtraction! For legged
                      robots &amp; VIO, the error dynamics Jacobian <strong>F becomes state-independent</strong>—exact
                      log-linear propagation and rock-solid observability!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Unscented Kalman Filter (UKF)</div>
                    <p style={{ fontSize: '0.78rem', margin: 0 }}>
                      Propagates <code>2n + 1</code> deterministic <strong>sigma points</strong> through the true
                      nonlinear function—zero Jacobians needed! Captures mean/covariance to 2nd–3rd Taylor order.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Particle Filter (MCL / AMCL)</div>
                    <p style={{ fontSize: '0.78rem', margin: 0 }}>
                      Represents arbitrary <strong>multimodal</strong> beliefs as <code>N</code> weighted hypotheses!
                      Solves “kidnapped robot” and symmetric corridors. Resample when effective sample size{' '}
                      <code>N_eff = 1/Σwᵢ² &lt; N/2</code>.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>2024–2026 Industry Reality:</strong> Standard Euler-angle EKF is largely retired for drones and
                humanoids. Almost every high-rate onboard state estimator runs either an <strong>ESKF/IESKF</strong>{' '}
                (e.g., <code>FAST-LIO2</code>) or a <strong>Right-Invariant EKF</strong> (e.g., Digit, Spot/ANYmal
                contact-IMU fusion) on <code>SE₂(3)</code> (storing <code>R, v, p</code> in one 5×5 Lie matrix!).
              </p>
            </div>
          ),
        },
        {
          id: 'robo-5-2-1-preint',
          title: 'IMU Preintegration on Manifolds (Forster et al.)',
          subtitle: 'Summarize 200 IMU samples between two camera keyframes into ONE factor',
          tag: 'SOTA Mechanism',
          takeaway: 'Preintegration decouples IMU deltas from the starting pose so SLAM never re-integrates on every optimization step!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MathFormula
                tex="\Delta R_{ij} = \prod_{k=i}^{j-1} \exp\!\bigl((\tilde{\omega}_k - b_g)\,\Delta t\bigr), \qquad \Delta v_{ij} = \sum \Delta R_{ik}(\tilde{a}_k - b_a)\Delta t"
                display
              />
              <MetricChart
                title="Typical Estimator Cost per Update Step (Microsecond Scale, Lower = Faster)"
                defaultScale="log"
                items={[
                  { label: 'ESKF / IEKF (15–18 state)', sublabel: '1 kHz onboard drones & legged robots', value: 8, displayValue: '~8 µs', tone: 'ok' },
                  { label: 'UKF (31–37 sigma pts)', sublabel: 'Derivative-free, 2n+1 evaluations', value: 65, displayValue: '~65 µs', tone: 'teal' },
                  { label: 'Particle Filter (N = 1000)', sublabel: 'Global AMCL localization (2D/3D)', value: 1800, displayValue: '~1.8 ms', tone: 'warn' },
                ]}
                footnote="When bias b_g updates slightly during factor-graph optimization, first-order Jacobians ∂ΔR/∂b_g adjust ΔR_ij without looping over 200 raw IMU ticks."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Suppose a camera runs at 20 Hz and the IMU runs at 400 Hz (20 IMU readings per frame). In a factor graph
                optimizer (Chapter 6), adding 20 nodes per frame explodes the graph! Preintegration bundles all 20
                measurements into a single relative constraint <code>(ΔR_ij, Δv_ij, Δp_ij)</code> in the local frame of
                keyframe <code>i</code>—so shifting <code>R_i</code> during optimization requires zero re-integration!
              </p>
              <Callout kind="invariant" title="Preventing Particle Deprivation">
                In a Particle Filter, naively resampling every single step quickly collapses all 1,000 particles onto
                copies of one lucky hypothesis! Always resample <em>only</em> when <code>N_eff &lt; 0.5 N</code>, and
                use <strong>systematic (low-variance) resampling</strong> in <code>O(N)</code> time.
              </Callout>
            </div>
          ),
        },
        {
          id: 'robo-5-2-1-lab',
          title: 'Interactive Lab: Kalman Filter vs. Particle Filter (MCL)',
          subtitle: 'Compare unimodal Gaussian fusion with 60 particles on a symmetric corridor',
          tag: 'Interactive Lab',
          visual: <EkfParticleFilterLab />,
          notes: (
            <div>
              <p>Click <strong>Predict + Update</strong> several times, then:</p>
              <ol>
                <li>
                  Raise <strong>Process Noise Q</strong> and watch Kalman gain <code>K</code> climb—trusting the amber
                  sensor dot more strongly.
                </li>
                <li>
                  Check <strong>Bimodal Symmetric Doors</strong>: watch the purple particles split cleanly across two
                  candidate hallway positions while the blue Gaussian collapses awkwardly in the middle!
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'robo-5-2-1-check',
          title: 'Retrieval Check: Invariant EKF vs. Standard EKF',
          subtitle: 'Pinpoint why IEKF resists spurious observability drift',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="What is the defining mathematical breakthrough of the Invariant EKF (IEKF) on Lie group SE₂(3) for legged robots and VIO?"
              options={[
                { id: 'a', label: 'It uses a particle cloud inside the update step.' },
                { id: 'b', label: 'Its linearized error dynamics depend only on inputs—NOT on the current estimated state—eliminating false observability gain.' },
                { id: 'c', label: 'It removes the need for any IMU gyroscope.' },
                { id: 'd', label: 'It replaces matrix multiplication with FFT convolution.' },
              ]}
              correctId="b"
              explanation="Standard EKF evaluates Jacobians at the erroneous current state estimate, accidentally leaking fake yaw observability and making covariance overconfident. By defining error via group multiplication on SE₂(3), IEKF achieves exact state-independent (log-linear) error propagation!"
            />
          ),
          notes: (
            <div>
              <p>
                This property gives Invariant EKF dramatically faster convergence from bad initial yaw guesses (e.g.,
                90° initial heading error!) without tuning hacks.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
