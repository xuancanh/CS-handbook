import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function AllanVarianceSvg() {
  return (
    <svg
      viewBox="0 0 740 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Log-log Allan deviation curve showing Angle Random Walk slope -0.5, Bias Instability flat valley, and Rate Random Walk slope +0.5"
    >
      <rect x="65" y="18" width="640" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      {/* Axes */}
      <line x1="65" y1="180" x2="705" y2="180" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="65" y1="18" x2="65" y2="180" stroke="var(--text-muted)" strokeWidth="1.6" />
      <text x="385" y="205" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Averaging Time τ (log scale: 0.01 s → 1000 s)
      </text>
      <text x="24" y="102" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)" transform="rotate(-90 24 102)">
        Allan σ(τ) (log)
      </text>

      {/* Bathtub curve */}
      <path
        d="M 95 45 L 270 135 Q 375 156 475 135 L 675 50"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Slope guides */}
      <line x1="150" y1="73" x2="215" y2="107" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="375" cy="146" r="6" fill="var(--warn)" />
      <line x1="540" y1="108" x2="615" y2="75" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />

      {/* Annotations */}
      <rect x="92" y="26" width="195" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="189" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">White Noise (ARW / VRW)</text>
      <text x="189" y="55" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">slope = −½ · read at τ = 1 s</text>

      <rect x="285" y="100" width="180" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="375" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">Bias Instability (BI)</text>
      <text x="375" y="129" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">flat floor · slope = 0</text>

      <rect x="492" y="26" width="198" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="591" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Rate Random Walk (RRW)</text>
      <text x="591" y="55" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">slope = +½ · bias drift</text>
    </svg>
  );
}

export const sensorsAndCalibrationTopic: Topic = {
  id: 'sensors-and-calibration',
  number: '4.1',
  title: 'Sensors: IMU Allan Variance, LiDAR/ToF & Force-Torque',
  summary:
    'Model MEMS IMU white noise and bias random walk with Allan deviation plots, understand LiDAR rolling-shutter deskewing and 6-axis F/T gravity compensation, and diagnose calibration drift.',
  status: 'ready',
  sections: [
    {
      id: 'imu-noise-allan-variance',
      number: '4.1.1',
      title: 'IMU Physics, Error Models & Allan Variance',
      depth: 'concept',
      summary: 'Why double-integrating a raw $5 IMU drifts meters in seconds, and how to extract Kalman Q/R numbers from a static log.',
      terms: ['IMU', 'Allan Variance', 'Angle Random Walk', 'Bias Instability', 'Rate Random Walk'],
      slides: [
        {
          id: 'robo-4-1-1-primer',
          title: 'Why Cheap IMUs Drift Quadratically (t²)',
          subtitle: 'Plain-English noise anatomy of accelerometers and gyroscopes',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'A tiny 0.05 m/s² accel bias turns into 0.5 × 0.05 × 10² = 2.5 m error after just 10 seconds!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MathFormula
                tex="\tilde{\omega}(t) = \omega(t) + b_g(t) + \eta_g(t), \qquad \tilde{a}(t) = R^\top(t)\bigl(a_w(t) - g_w\bigr) + b_a(t) + \eta_a(t)"
                display
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">White Noise (η) → Random Walk</div>
                    <p style={{ fontSize: '0.79rem', margin: 0 }}>
                      Zero-mean high-frequency jitter on every sample. Integrating gyro noise produces{' '}
                      <strong>Angle Random Walk (ARW)</strong> growing as <code>√t</code>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Slowly Varying Bias (b) → Drift</div>
                    <p style={{ fontSize: '0.79rem', margin: 0 }}>
                      Temperature- and turn-on-dependent offset modeled as a random walk <code>ḃ = η_b</code>. Must be
                      estimated continuously online inside your EKF/VIO!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <strong>Gravity Sign Trap:</strong> Sitting flat on a desk, a proper-acceleration accelerometer reads{' '}
                  <code>+9.81 m/s²</code> along +Z (the upward normal force preventing free fall), NOT <code>−9.81</code>!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every MEMS IMU chip inside a phone, drone, or robot measures <em>specific force</em> (acceleration minus
                gravity). That is why free-falling reads zero and sitting still on Earth reads <code>+1g</code> upward!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-4-1-1-allan',
          title: 'Reading an Allan Deviation Log-Log Plot',
          subtitle: 'Leave the IMU motionless overnight; extract exact EKF/GTSAM noise parameters',
          tag: 'Visual Walkthrough',
          visual: <AllanVarianceSvg />,
          notes: (
            <div>
              <p>
                To characterize an IMU without trusting marketing datasheets, record 4–12 hours of static data and plot
                the <strong>Allan deviation σ(τ)</strong> versus averaging window <code>τ</code> on log-log axes:
              </p>
              <ul>
                <li>
                  <strong>Left slope (−½):</strong> Averaging cancels white noise! Read <code>σ(1 s)</code> directly
                  for Angle/Velocity Random Walk (continuous-time white noise density <code>σ_g, σ_a</code>).
                </li>
                <li>
                  <strong>Bottom flat valley (slope 0):</strong> Best-case stability limit—<strong>Bias Instability</strong>{' '}
                  (around τ = 10–100 s for consumer MEMS).
                </li>
                <li>
                  <strong>Right slope (+½):</strong> Averaging longer now makes variance <em>worse</em> because the
                  bias itself wanders! Gives the random-walk parameter <code>σ_bg, σ_ba</code> for your estimator.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'robo-4-1-1-worked',
          title: 'Worked Example: 10-Second Drift Budget',
          subtitle: 'Compare white noise vs. uncalibrated bias on a typical MEMS accelerometer',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Dead-Reckoning Position Error After t = 10 s (No GPS/LiDAR)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Pick realistic uncalibrated bias',
                  tex: 'b_a = 0.05\\text{ m/s}^2 \\;(\\approx 5\\text{ mg, typical uncalibrated turn-on bias})',
                  note: 'Even 0.3° of tilt calibration error leaks g·sin(0.3°) ≈ 0.05 m/s² of gravity into horizontal X!',
                },
                {
                  label: 'Double integrate bias over 10 seconds',
                  tex: '\\Delta p = \\tfrac{1}{2} b_a t^2 = \\tfrac{1}{2}(0.05)(10^2) = 2.50\\text{ m}',
                  note: 'Error explodes quadratically! At t = 60 s it reaches 90 meters!',
                },
                {
                  label: 'Takeaway for state estimation',
                  tex: 'p_{\\text{IMU only}} \\xrightarrow{\\text{fuse}} \\text{EKF / Factor Graph with LiDAR/Vision/Wheels}',
                  note: 'IMUs excel at 200–1000 Hz short-term motion; low-rate exteroceptive sensors bound the drift and observe b_a, b_g.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                This 3-line calculation explains the entire architecture of modern robotics localization (Chapters 5 &amp; 6):
                high-rate IMU bridges gaps between camera/LiDAR frames, while cameras/LiDAR constantly re-estimate the
                IMU bias!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'lidar-tof-ft-calibration',
      number: '4.1.2',
      title: 'LiDAR/ToF Noise, Rolling-Shutter Deskew & 6-Axis F/T Sensing',
      depth: 'mechanism',
      summary: 'Why spinning LiDAR scans warp while moving, glass/multipath failures, and F/T tool-weight subtraction.',
      terms: ['LiDAR Deskewing', 'Time-of-Flight (ToF)', 'Multipath Error', '6-Axis F/T Sensor', 'Extrinsic Calibration'],
      slides: [
        {
          id: 'robo-4-1-2-sensors',
          title: 'Exteroceptive & Proprioceptive Failure Modes in the Field',
          subtitle: 'Every sensor lies in a predictable physical way',
          tag: 'Production Physics',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Spinning LiDAR</div>
                  <p style={{ fontSize: '0.78rem', margin: 0 }}>
                    A 10 Hz sweep takes <strong>100 ms</strong>! At 2 m/s, the robot moves 20 cm mid-scan—curving
                    straight walls into bananas. Fix: <strong>IMU motion deskewing</strong> per point timestamp.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">ToF / Depth Cameras</div>
                  <p style={{ fontSize: '0.78rem', margin: 0 }}>
                    <strong>Multipath</strong> bounces light off glossy floors/corners, making flat walls look curved.
                    Glass windows pass right through or create phantom reflections.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">6-Axis F/T Sensor</div>
                  <p style={{ fontSize: '0.78rem', margin: 0 }}>
                    Strain gauges drift with temperature and measure tool weight <em>plus</em> contact! Subtract
                    rotated gravity wrench <code>[r_com × Rᵀmg, Rᵀmg]</code> using FK pose.
                  </p>
                </div>
              </div>
              <Callout kind="pitfall" title="Time-Sync Bugs Masquerade as Bad Extrinsics">
                A 20 ms clock offset between camera and IMU at 180°/s spin equals a <strong>3.6° phantom rotation error</strong>!
                Use hardware PPS/PTP (IEEE 1588) timestamps rather than ROS message arrival time (<code>now()</code>).
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Always ask two questions when evaluating a sensor pipeline: (1) <em>Is every sample stamped by hardware
                clock (PTP/PPS), or when Linux happened to dequeue the USB packet?</em> (2) <em>Is the scan treated as
                instantaneous when the robot is moving fast?</em>
              </p>
            </div>
          ),
        },
        {
          id: 'robo-4-1-2-check',
          title: 'Retrieval Check: LiDAR Motion Distortion',
          subtitle: 'Diagnose bent hallway walls in a fast-turning robot',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="While your robot spins rapidly in place at 2 rad/s, a 10 Hz spinning LiDAR produces double/curved walls on a straight corridor. What is the root cause and standard fix?"
              options={[
                { id: 'a', label: 'The laser beam bends in air; slow down the motor PWM.' },
                { id: 'b', label: 'Points within the 100 ms sweep were captured at different poses; deskew each point using interpolated IMU/odom poses.' },
                { id: 'c', label: 'The quaternion norm drifted above 1.0.' },
                { id: 'd', label: 'Switch DDS QoS from BEST_EFFORT to RELIABLE.' },
              ]}
              correctId="b"
              explanation="At 2 rad/s over a 0.1 s sweep, the robot turns 0.2 rad (11.5°) between the first and last laser firing! Transforming every point from its own capture timestamp t_i back to sweep-end (or start) via IMU integration produces a crisp, straight wall."
            />
          ),
          notes: (
            <div>
              <p>
                Modern LiDAR-inertial odometry systems like <code>FAST-LIO2</code> (Chapter 6) bake per-point IMU
                backward propagation directly into the front-end pipeline.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
