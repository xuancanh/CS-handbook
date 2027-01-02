import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

export const bayesAndKalmanFiltersTopic: Topic = {
  id: 'bayes-and-kalman-filters',
  number: '5.1',
  title: 'Bayes Filter Recursion & Linear Kalman Filter',
  summary:
    'Start from the two-step Bayes filter loop (Predict + Update), derive the exact closed-form Gaussian Kalman Filter by hand, use Joseph form for numerical stability, and reject outliers with Mahalanobis gating.',
  status: 'ready',
  sections: [
    {
      id: 'bayes-and-kalman-derivation',
      number: '5.1.1',
      title: 'Predict → Update Recursion & Optimal Linear Fusion',
      depth: 'concept',
      summary: 'Intuition of fusing noisy motion with noisy sensors, worked 1D numerical example, and Kalman Gain equations.',
      terms: ['Bayes Filter', 'Kalman Filter', 'Kalman Gain', 'Joseph Form', 'Innovation', 'Mahalanobis Gating'],
      slides: [
        {
          id: 'robo-5-1-1-primer',
          title: 'The Universal Two-Step Bayes Filter Loop',
          subtitle: 'Every estimator in robotics—KF, EKF, UKF, Particle Filter—is just this loop',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Prediction spreads uncertainty out; measurement update shrinks uncertainty back down.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-banner">
                <strong>Motivating Problem:</strong> Your robot’s wheel encoders say “I drove 1.0 m ± 0.2 m,” while a
                noisy GPS ping says “you are at 1.3 m ± 0.3 m.” Where are you <em>really</em>, and how confident should
                you be?
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1: Predict (Motion Model)</div>
                    <MathFormula tex="\overline{\mathrm{bel}}(x_t) = \int p(x_t \mid u_t, x_{t-1})\,\mathrm{bel}(x_{t-1})\,dx_{t-1}" display />
                    <p style={{ fontSize: '0.78rem', margin: '0.3rem 0 0', color: 'var(--text-muted)' }}>
                      Shift belief forward using velocity/IMU <code>u_t</code>. Noise makes the bell curve <em>wider</em>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 2: Update (Sensor Model)</div>
                    <MathFormula tex="\mathrm{bel}(x_t) = \eta\, p(z_t \mid x_t)\,\overline{\mathrm{bel}}(x_t)" display />
                    <p style={{ fontSize: '0.78rem', margin: '0.3rem 0 0', color: 'var(--text-muted)' }}>
                      Multiply by sensor likelihood <code>z_t</code>. Combining two independent clues makes the bell
                      curve <em>narrower</em>!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-muted)' }}>
                  <strong>Markov Assumption:</strong> The current state <code>x_t</code> summarizes all past history
                  needed to predict the future—so you never store the entire robot log from t = 0.
                </p>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                When both models are <strong>linear</strong> and all noises are <strong>Gaussian</strong>, the integrals
                above simplify to exact matrix algebra with zero approximation—that is the <strong>Kalman Filter</strong>{' '}
                (1960), literally the optimal minimum-mean-square-error (MMSE) estimator!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-5-1-1-worked',
          title: 'Worked Example: 1D Robot Position Fusion by Hand',
          subtitle: 'Compute exact Kalman Gain K, fused mean, and shrunk variance',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="1D Kalman Update: Prior (1.0 m, σ²=0.4) + Sensor (1.3 m, σ²=0.1)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Compute Innovation (surprise) y = z − μ_prior',
                  tex: 'y = 1.3 - 1.0 = +0.3\\text{ m}',
                  note: 'The sensor thinks the robot is 30 cm farther forward than our motion model predicted.',
                },
                {
                  label: 'Compute Kalman Gain K ∈ [0, 1]',
                  tex: 'K = \\frac{\\sigma_{\\text{prior}}^2}{\\sigma_{\\text{prior}}^2 + R} = \\frac{0.4}{0.4 + 0.1} = 0.80',
                  note: 'Because our prior is 4× noisier than the sensor (0.4 vs 0.1), K = 0.80 trusts the sensor 80% and prior 20%!',
                },
                {
                  label: 'Update Posterior Mean & Variance',
                  tex: '\\mu = 1.0 + 0.8(0.3) = 1.24\\text{ m}, \\qquad \\sigma^2 = (1 - 0.8)(0.4) = 0.08\\text{ m}^2',
                  note: 'Notice σ² = 0.08 is STRICTLY smaller than BOTH 0.4 and 0.1! Fusing two independent noisy clues always improves certainty.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Verify the two extremes: if sensor noise <code>R → 0</code> (perfect laser), <code>K → 1</code> and the
                filter snaps straight to the measurement. If <code>R → ∞</code> (blind sensor), <code>K → 0</code> and
                the filter ignores the measurement completely.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-5-1-1-matrix',
          title: 'Multivariate Kalman Equations & Production Stability Guards',
          subtitle: 'Joseph-form covariance update and Mahalanobis χ² outlier rejection',
          tag: 'Internals',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MathFormula
                tex="S = H \bar{P} H^\top + R, \qquad K = \bar{P} H^\top S^{-1}, \qquad x = \bar{x} + K(z - H\bar{x})"
                display
              />
              <MathFormula
                tex="P = (I - KH)\,\bar{P}\,(I - KH)^\top + K R K^\top \quad \text{(Joseph Form: guarantees } P = P^\top \succeq 0\text{!)}"
                display
              />
              <Callout kind="production" title="Reject Glitchy Sensors with Mahalanobis Gating">
                Before updating, compute normalized innovation squared <code>d² = yᵀ S⁻¹ y</code>. If{' '}
                <code>d² &gt; χ²(0.99, dof)</code> (e.g., <code>9.21</code> for a 2D measurement), reject the glitchy
                GPS multipath bounce or wheel-slip spike before it corrupts your pose!
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Textbook equations write <code>P = (I − KH) P̄</code>, which suffers catastrophic cancellation in
                float32/float64 and occasionally produces negative diagonal variances—crashing Cholesky or blowing up
                the filter! Always use the symmetric <strong>Joseph form</strong> in production code.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-5-1-1-check',
          title: 'Retrieval Check: Kalman Gain & Noise Ratio',
          subtitle: 'Predict how tuning Q and R changes estimator responsiveness',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your Kalman Filter estimate lags far behind the true robot whenever the robot accelerates quickly, even though your LiDAR is super accurate. Which tuning mistake caused this?"
              options={[
                { id: 'a', label: 'Process noise Q is set way too small (or R too large), forcing K → 0.' },
                { id: 'b', label: 'Process noise Q is set way too large, making the filter trust LiDAR 100%.' },
                { id: 'c', label: 'Joseph form makes the covariance matrix grow infinitely.' },
                { id: 'd', label: 'You forgot to divide the yaw angle by 2.' },
              ]}
              correctId="a"
              explanation="When Q is tiny, the filter becomes overconfident in its constant-velocity motion prediction (P̄ stays small), driving Kalman gain K toward zero so accurate LiDAR updates get ignored. Increasing Q tells the filter the motion model has real uncertainty during rapid acceleration."
            />
          ),
          notes: (
            <div>
              <p>
                Tuning tip: remember the Kalman gain depends on the <strong>ratio Q/R</strong>, not their absolute scale.
                Derive R from sensor datasheets/Allan variance (Chapter 4), then tune Q on real acceleration logs.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
