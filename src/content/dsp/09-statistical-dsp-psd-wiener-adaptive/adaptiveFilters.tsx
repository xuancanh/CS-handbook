import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { LmsRlsEchoCancelLab } from './labs/LmsRlsEchoCancelLab';

export const dsp09AdaptiveFiltersTopic: Topic = {
  id: 'adaptive-filters',
  number: '9.2',
  title: 'Adaptive Filtering: LMS, NLMS, RLS & Echo Cancellation',
  summary:
    'Climbing down the MSE bowl sample-by-sample with LMS, normalizing input power via NLMS, decoupling eigenvalue spread with O(M²) RLS, tracing concrete tap updates, and debugging acoustic echo cancellation in production.',
  status: 'ready',
  sections: [
    {
      id: 'lms-nlms-rls-mechanics',
      number: '9.4',
      title: 'LMS, NLMS & RLS Adaptive Algorithms',
      depth: 'internals',
      summary:
        'Exact update rules, stability bounds on step size μ, eigenvalue spread intuition, a hand-stepped StateTrace, and clean C NLMS echo-canceller code.',
      terms: ['LMS', 'NLMS', 'RLS', 'Step Size', 'Eigenvalue Spread', 'Forgetting Factor'],
      slides: [
        {
          id: 'lms-nlms-rls-equations',
          title: 'Three Classic Adaptive Update Rules Side-by-Side',
          subtitle: 'Compute cost O(M) vs. convergence speed on colored speech signals',
          tag: 'Algorithms',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">LMS · O(M) / sample</div>
                  <MathFormula display tex="\mathbf{w}_{n+1} = \mathbf{w}_n + \mu\, e_n\, \mathbf{x}_n" />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Stable if <code>0 &lt; μ &lt; 2 / λ_max</code>. Simplest possible code, but slows dramatically when
                    input energy jumps or spectrum is colored.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">NLMS · O(M) / sample</div>
                  <MathFormula display tex="\mathbf{w}_{n+1} = \mathbf{w}_n + \frac{\mu}{\epsilon + \|\mathbf{x}_n\|^2}\, e_n\, \mathbf{x}_n" />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Stable for <code>0 &lt; μ &lt; 2</code> independent of signal volume! Regularization <code>ε</code>{' '}
                    stops divide-by-zero during silence. Industry default for AEC.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">RLS · O(M²) / sample</div>
                  <MathFormula display tex="\mathbf{w}_{n+1} = \mathbf{w}_n + \mathbf{k}_n e_n" />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Uses Kalman gain <code>k_n</code> tracking <code>R⁻¹</code> with forgetting factor{' '}
                    <code>λ ∈ (0.9, 1)</code>. Converges ~10× faster on colored speech!
                  </p>
                </div>
              </div>
              <Callout kind="invariant" title="Why Eigenvalue Spread Slows Plain LMS">
                When speech vowels dominate low frequencies, the condition number <code>κ = λ_max / λ_min</code> of{' '}
                <strong>R</strong> hits 100–1000. LMS must keep <code>μ</code> small enough not to blow up along{' '}
                <code>λ_max</code>, so learning crawls along <code>λ_min</code>. RLS pre-whitens the gradient with{' '}
                <code>R⁻¹</code>, turning the elongated canyon into a round bowl!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of <strong>LMS</strong> as blindly dropping downhill with fixed stride length,{' '}
                <strong>NLMS</strong> as normalizing your stride by how loud the speaker is right now, and{' '}
                <strong>RLS</strong> as Newton&apos;s method using an online estimate of the exact bowl curvature.
              </p>
              <p>
                Why doesn&apos;t everyone just run RLS on a 2048-tap room echo? Because <code>O(M²)</code> for{' '}
                <code>M = 2048</code> is 4 million ops <em>per sample</em> (~200 billion ops/sec at 48 kHz)! Real-world
                audio systems run <strong>Partitioned Block Frequency-Domain NLMS (PBFDAF)</strong> using FFTs instead.
              </p>
            </>
          ),
        },
        {
          id: 'lms-state-trace',
          title: 'Step-by-Step Arithmetic Trace: 2-Tap LMS Learning h = [1.0, -0.5]',
          subtitle: 'Watch w converge directly from zero with μ = 0.5',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="2-Tap LMS Update Trace (μ = 0.5, True h = [1.0, -0.5])"
              columns={['Variable', 'Value', 'Change']}
              steps={[
                {
                  label: 'n = 0 (init)',
                  summary: 'Weights start at [0, 0]. Input x = [1.0, 0.0], true echo d = 1.0.',
                  status: 'normal',
                  state: {
                    'x_n': '[1.00, 0.00]',
                    'y_n = w·x': '0.00',
                    'e_n = d - y': '1.00',
                    'w_next': '[0.50, 0.00]',
                  },
                },
                {
                  label: 'n = 1',
                  summary: 'Input x = [0.0, 1.0], true echo d = -0.50. Tap w[1] moves toward -0.5!',
                  status: 'normal',
                  state: {
                    'x_n': '[0.00, 1.00]',
                    'y_n = w·x': '0.00',
                    'e_n = d - y': '-0.50',
                    'w_next': '[0.50, -0.25]',
                  },
                },
                {
                  label: 'n = 2',
                  summary: 'Input x = [1.0, 1.0], true echo d = 0.50. Combined error drops sharply!',
                  status: 'ok',
                  state: {
                    'x_n': '[1.00, 1.00]',
                    'y_n = w·x': '0.25',
                    'e_n = d - y': '0.25',
                    'w_next': '[0.625, -0.125]',
                  },
                },
                {
                  label: 'n = 3 (overshoot check)',
                  summary: 'Input x = [1.0, -1.0], true echo d = 1.50. Error shrinks toward 0 across iterations.',
                  status: 'ok',
                  state: {
                    'x_n': '[1.00, -1.00]',
                    'y_n = w·x': '0.75',
                    'e_n = d - y': '0.75',
                    'w_next': '[1.00, -0.50]',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              At step <code>n = 3</code>, the filter lands directly on <code>[1.00, -0.50]</code>! Notice how clean the
              intuition is: whenever prediction error <code>e_n</code> is positive and input <code>x[n-k]</code> is
              positive, tap <code>w[k]</code> gets nudged upward to reduce the error next time.
            </p>
          ),
        },
        {
          id: 'nlms-c-code',
          title: 'Production C: Regularized NLMS Echo Canceller',
          subtitle: 'Handles silence safely and updates in O(M) operations per sample',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Time-Domain NLMS Adaptive Filter (C)"
              filename="nlms_aec.c"
              language="c"
              code={`float nlms_step(float *w, float *x_buf, int M,
                float far_end, float mic_in,
                float mu, float eps, int freeze_adapt) {
    // 1. Shift far-end reference sample into delay line
    for (int k = M - 1; k > 0; --k) x_buf[k] = x_buf[k - 1];
    x_buf[0] = far_end;

    // 2. Estimate echo y and compute input energy ||x||^2
    float y = 0.0f, pwr = eps;
    for (int k = 0; k < M; ++k) {
        y   += w[k] * x_buf[k];
        pwr += x_buf[k] * x_buf[k];
    }

    // 3. Residual error = mic - estimated echo
    float e = mic_in - y;
    if (!freeze_adapt) {
        float gain = (mu * e) / pwr;
        for (int k = 0; k < M; ++k) w[k] += gain * x_buf[k];
    }
    return e; // Echo-cancelled near-end signal
}`}
              steps={[
                {
                  title: 'Compute power with regularization',
                  lines: [9, 13],
                  explanation: 'Initializes pwr with eps (e.g., 1e-4) so quiet room pauses never cause divide-by-zero blowup.',
                },
                {
                  title: 'Double-talk adaptation freeze',
                  lines: [16, 20],
                  explanation: 'When the local user talks at the same time as the far-end speaker (double-talk), freeze_adapt stops the filter from corrupting its learned room echo model!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look closely at line 17: <code>if (!freeze_adapt)</code>. Every real-world acoustic echo canceller lives or
              dies by its <strong>double-talk detector (DTD)</strong>. Without freezing adaptation during double-talk,
              the local user&apos;s voice looks like massive error <code>e</code>, blowing up the learned filter taps!
            </p>
          ),
        },
      ],
    },
    {
      id: 'aec-lab-and-triage',
      number: '9.5',
      title: 'Interactive Echo Cancellation Lab & Production Triage',
      depth: 'sota',
      summary:
        'Test LMS, NLMS, and RLS side-by-side on colored speech and double-talk bursts, and learn how to diagnose real-world howling, divergence, and step-size bugs.',
      terms: ['ERLE', 'Double-Talk Detection', 'Acoustic Echo Cancellation', 'RLS Divergence'],
      slides: [
        {
          id: 'lms-rls-interactive-lab',
          title: 'Interactive Lab: LMS vs. NLMS vs. RLS Under Speech & Double-Talk',
          subtitle: 'Watch colored excitation slow plain LMS and watch double-talk knock ERLE down',
          tag: 'Interactive Lab',
          visual: <LmsRlsEchoCancelLab />,
          notes: (
            <>
              <p>
                Run these three experiments in the live simulator above:
              </p>
              <ol>
                <li>Switch between <strong>Colored Speech</strong> and <strong>White Noise</strong>: notice how plain LMS (amber) catches up when excitation is white, but lags well behind RLS (green) on colored speech!</li>
                <li>Toggle <strong>Double-Talk ON</strong>: watch the shaded yellow burst around sample 135–158 slam ERLE downward—and watch how RLS with high adaptation gain briefly overreacts to the unmodelled near-end talker unless frozen!</li>
                <li>Try pushing <strong>μ</strong> up toward 1.2: NLMS speeds up early convergence but settles at a slightly higher misadjustment floor (trade-off between tracking speed and steady-state ERLE).</li>
              </ol>
            </>
          ),
        },
        {
          id: 'aec-triage-and-check',
          title: 'Concept Check: Debugging Double-Talk Divergence',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CheckQuestion
                prompt="In a production speakerphone conference call, echo cancellation works cleanly when only the remote person speaks—but the moment the local person interrupts, loud echo bursts appear for 2 seconds afterward. What is the root cause?"
                options={[
                  { id: 'a', label: 'The NLMS filter lacks a double-talk detector (DTD), so local speech corrupts the learned room echo weights w[k].' },
                  { id: 'b', label: 'The speaker sampling rate is too high.' },
                  { id: 'c', label: 'The autocorrelation matrix R became diagonal.' },
                  { id: 'd', label: 'ERLE is capped at 0 dB by the Wiener-Khinchin theorem.' },
                ]}
                correctId="a"
                explanation="During double-talk, the near-end person's voice acts as an enormous uncorrelated disturbance inside e[n] = mic - y. Without a DTD (e.g., Geigel, normalized cross-correlation, or coherence) freezing adaptation or cutting step size μ, the filter destroys its converged echo path!"
              />
              <Callout kind="production" title="Staff Triage Checklist for Acoustic Echo">
                Always verify (1) clock sync between speaker DAC and mic ADC (drift ruins linear echo!), (2) acoustic
                delay estimate so the true impulse response fits inside the filter window, (3) DTD gating, and (4)
                nonlinear residual echo suppression (RES) for cheap distorted laptop speakers.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              In Chapter 10 we combine statistical covariance matrices <code>R</code> with multi-microphone arrays,
              software-defined radio IQ recovery, lock-free real-time audio engineering, and modern hybrid neural-DSP!
            </p>
          ),
        },
      ],
    },
  ],
};
