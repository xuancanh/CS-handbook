import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';

function GpuBatchSimSvg() {
  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Massively parallel GPU simulation running 4096 robot environments in VRAM with zero CPU-GPU round trips"
    >
      {/* CPU bottleneck */}
      <rect x={16} y={24} width={222} height={168} rx={10} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x={127} y={48} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Legacy CPU Sim Loop
      </text>
      <rect x={44} y={66} width={166} height={36} rx={6} fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x={127} y={88} textAnchor="middle" fontSize="10.5" fill="var(--text)">
        1–16 CPU Physics Envs
      </text>
      <line x1={127} y1={102} x2={127} y2={124} stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 2" />
      <text x={127} y={118} textAnchor="middle" fontSize="9" fill="var(--danger)">
        PCIe copy
      </text>
      <rect x={44} y={126} width={166} height={36} rx={6} fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x={127} y={148} textAnchor="middle" fontSize="10.5" fill="var(--text)">
        GPU Policy (98% Idle!)
      </text>
      <text x={127} y={180} textAnchor="middle" fontSize="9.5" fill="var(--danger)">
        ~2k steps/s → Days of training
      </text>

      {/* Arrow */}
      <line x1={250} y1={108} x2={288} y2={108} stroke="var(--ok)" strokeWidth="3" />
      <polygon points="288,102 300,108 288,114" fill="var(--ok)" />

      {/* GPU Zero-Copy */}
      <rect x={306} y={24} width={458} height={168} rx={10} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x={535} y={48} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Single-GPU Zero-Copy Tensor Loop (Isaac Lab / MuJoCo MJX)
      </text>

      <rect x={330} y={68} width={182} height={74} rx={8} fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x={421} y={92} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        4,096 Parallel Envs
      </text>
      <text x={421} y={111} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        obs: [4096, 48] float32
      </text>
      <text x={421} y={128} textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
        Resident in GPU VRAM
      </text>

      {/* Tight bidirectional VRAM arrows */}
      <line x1={514} y1={92} x2={560} y2={92} stroke="var(--ok)" strokeWidth="2.4" />
      <polygon points="560,87 570,92 560,97" fill="var(--ok)" />
      <text x={542} y={84} textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        obs
      </text>
      <line x1={570} y1={120} x2={524} y2={120} stroke="var(--purple)" strokeWidth="2.4" />
      <polygon points="524,115 514,120 524,125" fill="var(--purple)" />
      <text x={542} y={136} textAnchor="middle" fontSize="8.8" fill="var(--purple)">
        act
      </text>

      <rect x={572} y={68} width={168} height={74} rx={8} fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x={656} y={92} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Batched PPO Policy
      </text>
      <text x={656} y={111} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        act: [4096, 12] float32
      </text>
      <text x={656} y={128} textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
        0 PCIe transfers!
      </text>

      <text x={535} y={176} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        100k–2M+ physics steps/sec on one GPU → Walking policies in 10 minutes!
      </text>
    </svg>
  );
}

function TeacherStudentSvg() {
  return (
    <svg
      viewBox="0 0 780 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Two-stage teacher-student distillation from privileged simulator teacher to proprioceptive real-world student policy"
    >
      {/* Stage 1 Teacher */}
      <rect x={16} y={24} width={346} height={162} rx={10} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x={189} y={48} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        Stage 1: Privileged Teacher (Sim Only)
      </text>
      <text x={189} y={76} textAnchor="middle" fontSize="10.2" fill="var(--text)">
        Reads simulator &ldquo;cheat&rdquo; state:
      </text>
      <text x={189} y={97} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">
        true μ_friction, payload mass, exact terrain
      </text>
      <rect x={92} y={114} width={194} height={36} rx={6} fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x={189} y={136} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Encoder e_t → Teacher π*(o, e_t)
      </text>
      <text x={189} y={170} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Trained via RL (PPO) across 4,096 randomized worlds
      </text>

      {/* Distillation arrow */}
      <line x1={364} y1={105} x2={410} y2={105} stroke="var(--accent)" strokeWidth="2.6" />
      <polygon points="410,100 420,105 410,110" fill="var(--accent)" />
      <text x={392} y={94} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        DAgger
      </text>
      <text x={392} y={124} textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        L2 loss
      </text>

      {/* Stage 2 Student */}
      <rect x={424} y={24} width={340} height={162} rx={10} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x={594} y={48} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Stage 2: Deployable Student (Real Robot!)
      </text>
      <text x={594} y={76} textAnchor="middle" fontSize="10.2" fill="var(--text)">
        Reads ONLY real onboard history:
      </text>
      <text x={594} y={97} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        last 20–50 ticks of IMU + joint q, q̇, τ
      </text>
      <rect x={492} y={114} width={204} height={36} rx={6} fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x={594} y={136} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        TCN/GRU ê_t → Student π(o, ê_t)
      </text>
      <text x={594} y={170} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Implicitly infers slip, mass &amp; wind from motion history!
      </text>
    </svg>
  );
}

const DR_CODE = `def apply_domain_randomization(env, env_ids):
    n = len(env_ids)
    # 1. Rigid-body & contact physics (break brittle sim assumptions)
    env.friction[env_ids]      = uniform(0.25, 1.35, size=n)
    env.payload_mass[env_ids]  = uniform(-0.5, +4.0, size=n)  # kg
    env.com_offset[env_ids]    = uniform(-0.04, 0.04, size=(n, 3))

    # 2. Actuator dynamics (real motors lag & lose torque at high RPM)
    env.kp_scale[env_ids]      = uniform(0.80, 1.20, size=n)
    env.kd_scale[env_ids]      = uniform(0.80, 1.20, size=n)
    env.action_delay_ticks[:]  = randint(1, 3, size=n)  # 20-60 ms @ 50Hz

    # 3. Sensor noise & random push impulses for balance recovery
    env.imu_bias[env_ids]      = normal(0.0, 0.05, size=(n, 3))`;

export const gpuSimAndSimToRealTopic: Topic = {
  id: 'gpu-sim-and-sim-to-real',
  number: '10.1',
  title: 'Parallel GPU Physics & Sim-to-Real Distillation',
  summary:
    'Train agile locomotion and manipulation policies in minutes using 4,096+ GPU-batched environments (Isaac Lab / MuJoCo MJX), bridge the reality gap via domain randomization, and deploy privileged teachers via RMA distillation.',
  status: 'ready',
  sections: [
    {
      id: 'sec-gpu-physics',
      number: '10.1.1',
      title: 'Massively Parallel GPU Physics (Isaac Lab & MuJoCo MJX)',
      depth: 'concept',
      summary:
        'Why GPU-resident tensor simulators sped up robot RL by 1000×, and the contact-solver trade-offs between PhysX/Warp and MJX.',
      terms: ['Isaac Lab', 'MuJoCo MJX', 'Zero-Copy VRAM', 'Reality Gap', 'Control Policy'],
      slides: [
        {
          id: 's10-1-primer',
          title: 'Why Single-Robot RL Takes Months — Enter GPU Physics',
          subtitle: 'Simulating 10 years of robot walking experience during your coffee break',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                  Reinforcement learning needs ~100 million environment steps to learn robust parkour or dexterous in-hand
                  reorientation. Training on a real robot would break hardware thousands of times and take <strong>months</strong>.
                  Moving physics entirely onto GPU VRAM compresses months into <strong>~10 minutes</strong>!
                </p>
              </div>
              <Fragment index={1}>
                <GpuBatchSimSvg />
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Worked Throughput Calculation</div>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    • Real robot (or 1 CPU env) at 50 Hz policy rate = <strong>50 steps/s</strong> → 100M steps takes <strong>23 days</strong>.<br />
                    • <strong>4,096 GPU envs</strong> at 50 Hz policy rate = <MathFormula tex="4096 \times 50 = \mathbf{204{,}800\text{ steps/s}}" /> →
                    100M steps in <MathFormula tex="10^8 / 204{,}800 \approx \mathbf{8.1\text{ minutes}}" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              The two dominant 2024–2026 GPU simulators are <strong>NVIDIA Isaac Lab</strong> (PhysX 5 / Warp GPU kernels +
              RTX photorealistic rendering) and <strong>MuJoCo MJX</strong> (JAX/XLA-compiled smooth convex contact solver
              that fits cleanly inside Google DeepMind/university research loops). Both keep observations, rewards, and PPO
              gradients strictly inside GPU memory!
            </p>
          ),
        },
        {
          id: 's10-1-tradeoffs',
          title: 'Contact Solvers & The Reality Gap',
          subtitle: 'Why a policy scoring 99% in simulation faceplants on real tile',
          tag: 'Mechanism',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Isaac Lab (PhysX / Warp)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    Excels at thousands of rigid meshes, complex terrain heightfields, and <strong>photorealistic camera RL</strong>.
                    Contact uses TGS (Temporal Gauss-Seidel) — fast, occasionally bouncy on ultra-thin props if substeps are too coarse.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">MuJoCo MJX / Playground</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    Uses smooth convex optimization for contacts, producing ultra-clean gradients and deterministic reproducibility.
                    Slightly slower per step when scenes have huge numbers of arbitrary triangle mesh pairs.
                  </p>
                </div>
              </div>
              <Callout kind="pitfall" title="The Top 4 Reality-Gap Killers">
                <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.55 }}>
                  <li><strong>Unmodeled latency:</strong> Real CAN/EtherCAT buses add 10–30 ms lag; zero-delay sim policies oscillate violently!</li>
                  <li><strong>Actuator mismatch:</strong> Real motors drop torque at high speed (back-EMF) and suffer gearbox backlash.</li>
                  <li><strong>Rigid floor myth:</strong> Real foam mats, grass, and cables deform dynamically.</li>
                  <li><strong>Reward hacking:</strong> Policies discover solver-jitter &ldquo;glitches&rdquo; to vibrate forward faster than physically possible!</li>
                </ul>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Always inspect videos of your trained RL policy before flashing it onto a $50,000 humanoid. If it buzzes at
              25 Hz, scrapes its heels, or exploits stiff spring bounces, it is almost certainly exploiting simulator physics
              artifacts that will immediately trip overcurrent faults on real hardware!
            </p>
          ),
        },
        {
          id: 's10-1-check',
          title: 'Concept Check: GPU Simulation Architecture',
          subtitle: 'Why moving envs to VRAM beats adding more CPU cores alone',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does Isaac Lab or MuJoCo MJX achieve orders-of-magnitude higher RL training throughput than running 16 CPU physics workers with a GPU policy network?"
              options={[
                { id: 'a', label: 'MJX reduces robot joints down to 1 DOF', detail: 'Keeps full articulated rigid-body dynamics.' },
                { id: 'b', label: 'GPU simulation skips Newtons laws of motion', detail: 'Uses only random Gaussian noise.' },
                { id: 'c', label: 'CPU threads cannot run reinforcement learning gradients', detail: 'GPUs are the only chip capable of backprop.' },
                { id: 'd', label: 'Physics tensors and neural policy live together in GPU VRAM with zero PCIe round-trips', detail: 'Thousands of environments step in parallel SIMD warps inside the same memory space.' },
              ]}
              correctId="d"
              explanation="Traditional CPU-sim + GPU-net loops stall constantly copying observations and actions across PCIe. Keeping 4,096+ parallel environments resident inside GPU VRAM eliminates that bottleneck and saturates tensor cores."
            />
          ),
          notes: (
            <p>
              Next, how do we harden that ultra-fast sim policy so it actually survives real carpet, wet tile, and unmodeled
              motor lag? Enter <strong>Domain Randomization &amp; Teacher–Student Distillation</strong>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-dr-distillation',
      number: '10.1.2',
      title: 'Domain Randomization & Teacher–Student Distillation',
      depth: 'mechanism',
      summary:
        'Turn the real world into "just another sample" of the training distribution, and train proprioceptive adaptation students via privileged DAgger distillation (RMA).',
      terms: ['Domain Randomization (DR)', 'System Identification', 'Privileged Observation', 'RMA', 'DAgger Distillation'],
      slides: [
        {
          id: 's10-2-diagram',
          title: 'Two-Stage Teacher–Student Distillation (RMA Pattern)',
          subtitle: 'Real robots cannot read floor friction μ directly — so they infer it from slip history!',
          tag: 'Mechanism',
          visual: <TeacherStudentSvg />,
          notes: (
            <>
              <p>
                <strong>Domain Randomization (DR)</strong> randomizes physics parameters (friction, mass, motor gain, latency)
                on every episode so a single blind policy survives the entire envelope. Wait — if friction varies from icy
                <code>0.2</code> to sticky <code>1.3</code>, a blind policy walks cautiously like it&apos;s always on ice!
              </p>
              <p>
                <strong>RMA (Rapid Motor Adaptation)</strong> solves this brilliantly in two stages: first train a
                <em>privileged teacher</em> in sim that cheats by reading true <code>μ</code> and payload mass. Then distill
                it via supervised <strong>DAgger</strong> into a <em>student</em> that watches the last 20–50 ticks of real
                IMU + joint encoders to infer a latent context vector <MathFormula tex="\hat{e}_t" /> on the fly!
              </p>
            </>
          ),
        },
        {
          id: 's10-2-code',
          title: 'Practical Domain Randomization Recipe',
          subtitle: 'Always randomize latency and actuator gains — not just visual textures',
          tag: 'Internals',
          visual: (
            <CodeWalkthrough
              title="Minimal Effective Dynamics DR Block"
              filename="domain_rand.py"
              language="python"
              code={DR_CODE}
              steps={[
                {
                  title: 'Contact & Mass Randomization',
                  lines: [1, 2, 3, 4, 5, 6],
                  explanation: 'Forces policy stability across dry concrete, dusty warehouse epoxy, and unexpected 4 kg payloads offset from the center of mass.',
                },
                {
                  title: 'Actuator Gain & Latency Injection',
                  lines: [8, 9, 10, 11],
                  explanation: 'Injecting 1–3 ticks (20–60 ms) of random action delay is the #1 highest-ROI trick for preventing real-world hardware shaking!',
                  tag: 'Highest ROI',
                },
                {
                  title: 'Sensor Drift & Perturbation Kicks',
                  lines: [13, 14],
                  explanation: 'Prevents the policy from over-trusting perfect simulator IMU readings and teaches automatic balance-recovery steps.',
                },
              ]}
            />
          ),
          notes: (
            <Callout kind="pitfall" title="Over-Randomization Kills Precision">
              Randomizing friction from <code>0.01</code> (frictionless hockey puck!) to <code>5.0</code> makes the task
              physically unsolvable — the RL policy collapses into a timid crouching gait. Measure your real robot&apos;s
              true range first (<strong>System Identification</strong>) and randomize cleanly around it!
            </Callout>
          ),
        },
        {
          id: 's10-2-check',
          title: 'Concept Check: Domain Randomization & RMA',
          subtitle: 'Distinguish what the student policy can read at deployment time',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In two-stage teacher-student distillation (RMA), why is the student network fed a sliding history window of the past 20–50 proprioceptive ticks (IMU + joint angles/velocities) instead of ground-truth floor friction?"
              options={[
                { id: 'a', label: 'The student can be trained without any simulator at all', detail: 'Still distilled from the simulated teacher.' },
                { id: 'b', label: 'Real robots lack a direct friction sensor, so motion history lets the student infer slip/mass implicitly', detail: 'Adapts online within a fraction of a second.' },
                { id: 'c', label: 'Joint angles are smaller tensors than scalar friction', detail: 'History windows are actually larger.' },
                { id: 'd', label: 'Ground-truth friction destabilizes neural network activations', detail: 'The teacher uses it happily.' },
              ]}
              correctId="b"
              explanation="At deployment time on real hardware, true friction μ, exact payload mass, and terrain compliance are unobservable. By comparing commanded actions against measured IMU/encoder response over recent ticks, the student estimates the same latent context embedding e_t as the teacher."
            />
          ),
          notes: (
            <p>
              Wait: RL shines for agile locomotion, where defining a reward (&ldquo;walk forward without falling&rdquo;) is easy.
              For dexterous manipulation (&ldquo;fold this shirt nicely&rdquo;), engineers increasingly learn directly from
              human demonstrations using <strong>Diffusion Policies, Action Chunking, and VLAs</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
