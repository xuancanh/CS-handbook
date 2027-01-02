import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { CbfQpSafetyFilterLab } from './labs/CbfQpSafetyFilterLab';

function PtpMcapArchSvg() {
  return (
    <svg
      viewBox="0 0 780 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Synchronized field observability stack combining IEEE 1588 PTP hardware clock sync, TF2 frame trees, indexed MCAP logs, and Foxglove replay"
    >
      {/* PTP Clock */}
      <rect x={16} y={24} width={174} height={154} rx={10} fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x={103} y={48} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        IEEE 1588 PTP
      </text>
      <text x={103} y={76} textAnchor="middle" fontSize="10" fill="var(--text)">
        Hardware NIC Timestamps
      </text>
      <text x={103} y={98} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--teal)">
        Skew &lt; 10 μs!
      </text>
      <text x={103} y={124} textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Syncs LiDAR, Cameras,
      </text>
      <text x={103} y={140} textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        IMU &amp; Compute Nodes
      </text>

      {/* Arrow */}
      <line x1={190} y1={101} x2={220} y2={101} stroke="var(--teal)" strokeWidth="2.2" />
      <polygon points="220,96 230,101 220,106" fill="var(--teal)" />

      {/* TF2 Tree */}
      <rect x={232} y={24} width={166} height={154} rx={10} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x={315} y={48} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        TF2 Frame Tree
      </text>
      <text x={315} y={76} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        map → odom → base
      </text>
      <text x={315} y={96} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        base → lidar / cam
      </text>
      <text x={315} y={124} textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Time-interpolated SE(3)
      </text>
      <text x={315} y={140} textAnchor="middle" fontSize="9.3" fill="var(--danger)">
        Zero-skew lookup only!
      </text>

      {/* Arrow */}
      <line x1={398} y1={101} x2={428} y2={101} stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="428,96 438,101 428,106" fill="var(--accent)" />

      {/* MCAP */}
      <rect x={440} y={24} width={156} height={154} rx={10} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x={518} y={48} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        MCAP Container
      </text>
      <text x={518} y={76} textAnchor="middle" fontSize="9.8" fill="var(--text)">
        Chunked + Zstd
      </text>
      <text x={518} y={96} textAnchor="middle" fontSize="9.8" fill="var(--text)">
        Indexed Seeking
      </text>
      <text x={518} y={122} textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Protobuf / CDR / ROS 2
      </text>
      <text x={518} y={140} textAnchor="middle" fontSize="9.3" fill="var(--purple)" fontWeight="650">
        Crash-safe footer!
      </text>

      {/* Arrow */}
      <line x1={596} y1={101} x2={624} y2={101} stroke="var(--purple)" strokeWidth="2.2" />
      <polygon points="624,96 634,101 624,106" fill="var(--purple)" />

      {/* Foxglove & Shadow CI */}
      <rect x={636} y={24} width={128} height={154} rx={10} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x={700} y={48} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Foxglove &amp; CI
      </text>
      <text x={700} y={78} textAnchor="middle" fontSize="9.8" fill="var(--text)">
        3D Scrubbing
      </text>
      <text x={700} y={98} textAnchor="middle" fontSize="9.8" fill="var(--text)">
        Ghost Replay
      </text>
      <text x={700} y={122} textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Shadow Mode
      </text>
      <text x={700} y={140} textAnchor="middle" fontSize="9.3" fill="var(--ok)" fontWeight="650">
        Fleet Regression
      </text>
    </svg>
  );
}

export const telemetryClockSkewAndFieldOpsTopic: Topic = {
  id: 'telemetry-clock-skew-and-field-ops',
  number: '11.2',
  title: 'Field Telemetry, Clock-Skew Postmortems & Safety Lab',
  summary:
    'Debug real-world warehouse incidents in minutes using MCAP/Foxglove, diagnose subtle TF2/PTP clock-skew ghost obstacles, validate policies in shadow mode, and stress-test a live CBF-QP safety filter.',
  status: 'ready',
  sections: [
    {
      id: 'sec-mcap-ptp-shadow',
      number: '11.2.1',
      title: 'MCAP/Foxglove Telemetry, TF2/PTP Postmortems & Shadow Validation',
      depth: 'sota',
      summary:
        'Build an end-to-end fleet observability pipeline, trace a real 42 ms clock-skew phantom-obstacle incident, and deploy new policies safely via shadow mode.',
      terms: ['MCAP', 'Foxglove', 'IEEE 1588 PTP', 'TF2 Clock Skew', 'Shadow Validation', 'Fleet Replay'],
      slides: [
        {
          id: 's11-4-arch',
          title: 'Modern Field Observability: Sync, Record, Replay, Validate',
          subtitle: 'Why legacy rosbag fails in production fleets — and how MCAP + PTP fixed it',
          tag: 'SOTA',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PtpMcapArchSvg />
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Worked Clock-Skew Ghost-Obstacle Calculation</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    An AMR spins in place at <MathFormula tex="\omega = 1.2\text{ rad/s}" /> while driving at{' '}
                    <MathFormula tex="v = 1.5\text{ m/s}" />. A misconfigured LiDAR clock lags by{' '}
                    <MathFormula tex="\Delta t_{\text{skew}} = 42\text{ ms}" />. A rack 5 m ahead shifts laterally by:
                    {' '}<MathFormula tex="\Delta y = 5\text{ m} \times (1.2 \times 0.042) \approx \mathbf{0.25\text{ m}}" /> plus{' '}
                    <MathFormula tex="\Delta x = 1.5 \times 0.042 = \mathbf{6.3\text{ cm}}" /> — smearing static walls into phantom
                    obstacles right inside the robot&apos;s aisle!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Shadow Validation Before Touching Actuators">
                  Before rolling a new planner or VLA onto 100 warehouse robots, run it in <strong>shadow mode</strong>:
                  it consumes live sensors &amp; logs predicted commands into MCAP while the proven legacy controller still
                  drives the motors. Compare divergence, CBF intervention rate, and near-misses automatically in CI!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>MCAP</strong> (now the default ROS 2 recording format!) replaces legacy monolithic bags with indexed,
              Zstd-compressed chunks and a self-describing schema embedded right in the file — so you can open a 40 GB
              incident log from 2 years ago in <strong>Foxglove Studio</strong> and jump straight to <code>03:14:22.400</code>{' '}
              in under a second, even if the robot lost power mid-write!
            </p>
          ),
        },
        {
          id: 's11-4-trace',
          title: 'Incident Postmortem: Tracing a 42 ms PTP Dropout Over Wi-Fi',
          subtitle: 'Reading the exact telemetry signature of a TF2 timestamp skew fault',
          tag: 'Internals',
          visual: (
            <StateTrace
              title="Warehouse AMR Phantom-Stop Postmortem"
              columns={['Signal / Topic', 'Recorded Value', 'Diagnosis']}
              steps={[
                {
                  label: '03:14:20.0 (Normal)',
                  summary: 'PTP locked via wired Ethernet; LiDAR and odom timestamps agree within 8 μs.',
                  status: 'ok',
                  state: {
                    ptp_offset_us: '+4 μs (LOCKED)',
                    tf2_extrapolation: '0.0 ms',
                    costmap_ghosts: '0 cells',
                    safety_state: 'CRUISE (1.5 m/s)',
                  },
                },
                {
                  label: '03:14:21.2 (Fault)',
                  summary: 'Switch port drops PTP multicast; LiDAR node falls back to drifting local crystal.',
                  status: 'fault',
                  state: {
                    ptp_offset_us: '−42,100 μs (UNLOCKED)',
                    tf2_extrapolation: 'EXTRAPOLATION WARNING',
                    costmap_ghosts: '148 phantom cells',
                    safety_state: 'WARNING (yaw smear)',
                  },
                },
                {
                  label: '03:14:21.8 (Stop)',
                  summary: 'CBF/costmap sees smeared rack 0.25 m into lane and triggers emergency brake.',
                  status: 'fault',
                  state: {
                    ptp_offset_us: '−42,400 μs (DRIFTING)',
                    tf2_extrapolation: 'STALE LOOKUP',
                    costmap_ghosts: 'BLOCKING CORRIDOR',
                    safety_state: 'STOPPED (Cat 1 Brake)',
                  },
                },
                {
                  label: 'Fix Verified',
                  summary: 'Alert on |ptp_offset| > 2 ms, hardware-timestamp LiDAR, enforce ring-buffer auto-upload.',
                  status: 'ok',
                  state: {
                    ptp_offset_us: '+3 μs (REDUNDANT GM)',
                    tf2_extrapolation: '0.0 ms',
                    costmap_ghosts: '0 cells',
                    safety_state: 'GREEN (Fleet Patched)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Pro tip:</strong> Always record <strong>two</strong> timestamps on every sensor packet — the hardware
              capture time (PTP-synced) <em>and</em> the monotonic receive time on the compute node. That single habit lets
              you separate network jitter from true sensor clock drift instantaneously!
            </p>
          ),
        },
        {
          id: 's11-4-lab',
          title: 'Interactive Lab: Control Barrier Function (CBF-QP) Safety Filter',
          subtitle: 'Stress-test an unsafe nominal command against an ISO human-exclusion zone',
          tag: 'Lab',
          visual: <CbfQpSafetyFilterLab />,
          notes: (
            <ol>
              <li>
                Toggle <strong>CBF-QP Safety Filter: OFF</strong> — watch the robot slice straight through the red ISO
                human-exclusion zone (<code>h(x) &lt; 0</code>)!
              </li>
              <li>
                Turn it back <strong>ON</strong> — notice the smooth deflection curving right along the zone boundary while
                <code>min_h ≥ 0</code> holds continuously!
              </li>
              <li>
                Drop <strong>Actuator limit u_max</strong> to <code>1.2 m/s</code> and push <strong>Nominal u_y</strong>
                toward <code>0</code> — notice the amber saturation warning showing why hardware limits must be solved
                jointly inside the QP (with backup E-stop)!
              </li>
            </ol>
          ),
        },
        {
          id: 's11-4-check',
          title: 'Concept Check: Field Observability & Clock Sync',
          subtitle: 'Diagnose smeared LiDAR point clouds during high-yaw maneuvers',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An autonomous robot drives cleanly in straight lines, but whenever it spins quickly around a corner, static concrete walls appear warped 20–30 cm into the aisle and trigger false obstacle stops. What is the prime suspect?"
              options={[
                { id: 'a', label: 'Excessive RGB camera white balance', detail: 'Does not warp LiDAR geometry.' },
                { id: 'b', label: 'Using Zstd compression inside MCAP logs', detail: 'Lossless compression preserves values bit-for-bit.' },
                { id: 'c', label: 'Clock skew between LiDAR timestamps and TF2/odometry transforms', detail: 'Δθ = ω · Δt_skew displaces distant points laterally as r · Δθ.' },
                { id: 'd', label: 'Too many unit tests in CI', detail: 'Unrelated to sensor timing.' },
              ]}
              correctId="c"
              explanation="When spinning at angular velocity ω, even a 40 ms timestamp mismatch shifts a wall at range r = 5 m laterally by r · ω · Δt = tens of centimeters. Always verify PTP/hardware timestamp sync and alert when clock offsets exceed 1–2 ms."
            />
          ),
          notes: (
            <p>
              <strong>Congratulations on finishing Book #54 — Robotics!</strong> Across Chapters 7–11 you climbed the full
              modern autonomy stack: C-space &amp; GJK/RRT* → Splines, Flatness &amp; TOPP-RA → PID, LQR, MPC &amp; WBC →
              GPU RL, Diffusion &amp; Async VLAs → ISO Safety, CBF-QP, Hardware E-Stops &amp; MCAP/PTP Field Ops.
            </p>
          ),
        },
      ],
    },
  ],
};
