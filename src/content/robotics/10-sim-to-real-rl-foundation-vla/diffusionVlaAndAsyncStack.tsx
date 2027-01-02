import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { DomainRandVlaLatencyLab } from './labs/DomainRandVlaLatencyLab';

function BimodalAndChunkSvg() {
  return (
    <svg
      viewBox="0 0 780 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Why MSE regression averages two valid paths around an obstacle into a collision, whereas Diffusion and Flow-Matching policies sample one clean coherent action chunk"
    >
      {/* Left: MSE Crash */}
      <rect x={16} y={18} width={360} height={186} rx={10} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x={196} y={40} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        MSE Behavioral Cloning (Mode Averaging!)
      </text>
      <circle cx={196} cy={112} r={24} fill="var(--danger)" fillOpacity="0.28" stroke="var(--danger)" strokeWidth="1.6" />
      <text x={196} y={116} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Pillar
      </text>
      <path d="M 196 172 Q 112 126 196 62" fill="none" stroke="var(--text-faint)" strokeDasharray="4 3" strokeWidth="1.8" />
      <path d="M 196 172 Q 280 126 196 62" fill="none" stroke="var(--text-faint)" strokeDasharray="4 3" strokeWidth="1.8" />
      <line x1={196} y1={172} x2={196} y2={132} stroke="var(--danger)" strokeWidth="3.2" />
      <text x={196} y={189} textAnchor="middle" fontSize="10" fill="var(--danger)" fontWeight="650">
        Mean(−1, +1) = 0 ⇒ Drives straight into pillar!
      </text>

      {/* Right: Diffusion / Flow-Matching Chunk */}
      <rect x={404} y={18} width={360} height={186} rx={10} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x={584} y={40} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Diffusion / Flow-Matching Action Chunk
      </text>
      <circle cx={584} cy={112} r={24} fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x={584} y={116} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Pillar
      </text>
      <path d="M 584 172 Q 500 126 584 62" fill="none" stroke="var(--ok)" strokeWidth="3.2" />
      {[
        [558, 152], [540, 130], [540, 104], [556, 80],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.8} fill="var(--accent)" />
      ))}
      <path d="M 584 172 Q 668 126 584 62" fill="none" stroke="var(--purple)" strokeDasharray="5 3" strokeOpacity="0.45" strokeWidth="2" />
      <text x={584} y={189} textAnchor="middle" fontSize="10" fill="var(--ok)" fontWeight="650">
        Samples ONE coherent mode + H future steps at once!
      </text>
    </svg>
  );
}

function AsyncVlaStackSvg() {
  return (
    <svg
      viewBox="0 0 780 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Dual-rate asynchronous robotics software architecture pairing a 10 Hz VLA chunk producer with a 1 kHz real-time impedance servo and watchdog"
    >
      {/* Slow Tier */}
      <rect x={16} y={24} width={220} height={154} rx={10} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x={126} y={48} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        Slow Tier: 5–15 Hz GPU
      </text>
      <text x={126} y={76} textAnchor="middle" fontSize="10.5" fill="var(--text)">
        OpenVLA / π0 Policy
      </text>
      <text x={126} y={96} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        RGB + text → chunk[H]
      </text>
      <text x={126} y={120} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Latency: 65–180 ms
      </text>
      <rect x={44} y={136} width={164} height={26} rx={5} fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.2" />
      <text x={126} y={153} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Stamped w/ t_obs!
      </text>

      {/* Lock-free Ring Buffer */}
      <line x1={236} y1={101} x2={278} y2={101} stroke="var(--accent)" strokeWidth="2.4" />
      <polygon points="278,96 288,101 278,106" fill="var(--accent)" />
      <rect x={290} y={46} width={196} height={110} rx={10} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x={388} y={72} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Async Chunk Buffer
      </text>
      <text x={388} y={96} textAnchor="middle" fontSize="9.8" fill="var(--text)">
        Lock-free triple buffer
      </text>
      <text x={388} y={114} textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Drops already-elapsed steps
      </text>
      <text x={388} y={132} textAnchor="middle" fontSize="9.6" fill="var(--teal)" fontWeight="650">
        Smooth blend / spline interp
      </text>

      {/* Fast RT Tier */}
      <line x1={486} y1={101} x2={528} y2={101} stroke="var(--ok)" strokeWidth="2.4" />
      <polygon points="528,96 538,101 528,106" fill="var(--ok)" />
      <rect x={540} y={24} width={224} height={154} rx={10} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x={652} y={48} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Fast Tier: 1 kHz RT CPU
      </text>
      <text x={652} y={76} textAnchor="middle" fontSize="10.5" fill="var(--text)">
        Impedance + CBF Safety
      </text>
      <text x={652} y={96} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        PREEMPT_RT · zero malloc
      </text>
      <text x={652} y={120} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Jitter: &lt; 0.2 ms
      </text>
      <rect x={568} y={136} width={168} height={26} rx={5} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x={652} y={153} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Watchdog: hold if stale &gt;250ms
      </text>
    </svg>
  );
}

export const diffusionVlaAndAsyncStackTopic: Topic = {
  id: 'diffusion-vla-and-async-stack',
  number: '10.2',
  title: 'Diffusion Policies, VLAs & Async 10 Hz / 1 kHz Stacks',
  summary:
    'Learn multimodal human behaviors cleanly with Diffusion Policies, Action Chunking, OpenVLA, and π0 flow matching, then engineer deterministic async inference pipelines paired with 1 kHz real-time safety loops.',
  status: 'ready',
  sections: [
    {
      id: 'sec-diffusion-vla',
      number: '10.2.1',
      title: 'Diffusion Policies, Action Chunking, OpenVLA & π0',
      depth: 'sota',
      summary:
        'Why MSE imitation fails on real-world multimodal demonstrations and how 2024–2026 Vision-Language-Action foundation models predict smooth continuous action chunks.',
      terms: ['Diffusion Policy', 'Action Chunking (ACT)', 'Flow Matching', 'OpenVLA', 'π0', 'Mode Averaging'],
      slides: [
        {
          id: 's10-3-primer',
          title: 'Why Imitation With MSE Crashes Into Obstacles',
          subtitle: 'Averaging "go left" and "go right" puts you straight into the pillar',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BimodalAndChunkSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Action Chunking (ACT)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                      Instead of predicting 1 tick <MathFormula tex="a_t" /> (which drifts and hesitates), predict a coherent
                      sequence of <strong>H = 16–50 future actions</strong> <MathFormula tex="a_{t:t+H}" /> at once — slashes
                      compounding errors and bridges slow neural inference!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Diffusion vs. Flow Matching</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                      Both transform Gaussian noise into an entire crisp action chunk conditioned on images + text.
                      <strong>Flow Matching</strong> (used in <strong>π0</strong>) learns straight ODE transport paths,
                      cutting denoising from 50 steps down to <strong>5–10 fast steps</strong>!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">2024–2026 VLA Landscape</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                    • <strong>OpenVLA (7B):</strong> Open-source VLM that discretizes each robot action axis into 256 text tokens (autoregressive — strong generalization, ~5 Hz native).<br />
                    • <strong>π0 / π0.5 (Physical Intelligence):</strong> Pretrained VLM backbone + continuous <strong>Flow-Matching Action Expert</strong> — outputs dexterous 50 Hz chunks for folding laundry &amp; bagging groceries!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>VLAs (Vision-Language-Action models)</strong> inherit web-scale semantic understanding (&ldquo;put the
              yellow sponge inside the blue bowl next to the toaster&rdquo;) directly from Vision-Language Models, then
              attach an action head trained on cross-embodiment robot datasets (Open X-Embodiment, droid, proprietary fleets).
            </p>
          ),
        },
        {
          id: 's10-3-chart',
          title: 'Comparing Policy Families: Throughput, Smoothness & Generality',
          subtitle: 'No single architecture wins every latency and dexterity constraint yet',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical Single-Chunk Inference Latency (Onboard GPU Class)"
                defaultScale="log"
                items={[
                  { label: 'Distilled MLP RL Policy', sublabel: 'Proprioceptive locomotion, 200–500 Hz', value: 0.4, displayValue: '~0.4 ms', tone: 'ok' },
                  { label: 'ACT (Transformer VAE)', sublabel: 'Task-specific manipulation, ~50 ms', value: 18, displayValue: '~18 ms', tone: 'teal' },
                  { label: 'Diffusion Policy (DDIM-10)', sublabel: 'Bimodal continuous chunks', value: 45, displayValue: '~45 ms', tone: 'accent' },
                  { label: 'π0 Flow-Matching VLA (Action Expert)', sublabel: 'Continuous 50 Hz dexterous chunk', value: 75, displayValue: '~75 ms', tone: 'purple' },
                  { label: 'OpenVLA 7B (Autoregressive Tokens)', sublabel: 'Unquantized discrete token generation', value: 190, displayValue: '~190 ms', tone: 'warn' },
                ]}
                footnote="Illustrative latencies on workstation/robotic edge GPUs (RTX 4090 / Jetson AGX class) — quantization & TensorRT cut token models significantly."
              />
              <Callout kind="research" title="Discrete Tokens vs. Continuous Flow Experts">
                Autoregressive token VLAs suffer <strong>256-bin quantization jitter</strong> on precision tasks (like USB
                plug insertion). Pairing a VLM semantic trunk with a continuous Diffusion / Flow-Matching action expert
                (as in <strong>π0</strong>, <strong>GR00T</strong>) achieves both language reasoning and sub-millimeter smoothness!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice the giant gap between a <code>75–190 ms</code> VLA forward pass and a <code>1 ms</code> (1 kHz) robot
              motor controller! Bridging that gap cleanly without stalling or jerking is a critical robotics systems skill.
            </p>
          ),
        },
        {
          id: 's10-3-check',
          title: 'Concept Check: Diffusion Policies & VLAs',
          subtitle: 'Diagnose why standard regression collapses on symmetric demonstrations',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Human demonstrators sometimes slide a mug to the LEFT of a kettle (50% of demos) and sometimes to the RIGHT (50%). A naive neural policy trained with L2 (MSE) loss consistently slams straight into the kettle. Why?"
              options={[
                { id: 'a', label: 'The learning rate was always too small', detail: 'More epochs cannot fix the Bayes-optimal MSE target.' },
                { id: 'b', label: 'MSE predicts the conditional mean of a bimodal distribution, which lands in the unsafe gap between modes', detail: 'Diffusion/Flow-Matching models the full multimodal distribution instead.' },
                { id: 'c', label: 'Camera resolution was too high', detail: 'Higher resolution does not alter the loss minimum.' },
                { id: 'd', label: 'Action chunking cannot represent curved trajectories', detail: 'Action chunks represent curves naturally.' },
              ]}
              correctId="b"
              explanation="The exact minimizer of MSE loss is E[a | obs]. For symmetric left/right demonstrations (+1 and −1), the mean is 0 — straight into the obstacle! Diffusion and Flow-Matching learn the full multimodal distribution and sample one coherent trajectory."
            />
          ),
          notes: (
            <p>
              Note: even with a Diffusion Policy, if you switch modes <em>every single tick</em> (left, right, left, right),
              the robot dithers in place! <strong>Action Chunking</strong> solves this by committing smoothly to one mode
              for <MathFormula tex="H" /> steps.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-async-vla-lab',
      number: '10.2.2',
      title: 'Async 10 Hz VLA + 1 kHz RT Execution & Interactive Lab',
      depth: 'internals',
      summary:
        'Design lock-free dual-rate inference stacks that survive GPU latency spikes, handle action-chunk time alignment, and maintain safe 1 kHz impedance tracking.',
      terms: ['Dual-Rate Architecture', 'Temporal Ensembling', 'Latency Compensation', 'Triple Buffer', 'Stale-Chunk Watchdog'],
      slides: [
        {
          id: 's10-4-arch',
          title: 'Dual-Rate Architecture: Never Block a 1 kHz Servo on PyTorch',
          subtitle: 'Isolate garbage collection and CUDA spikes from hardware torque deadlines',
          tag: 'Internals',
          visual: <AsyncVlaStackSvg />,
          notes: (
            <>
              <p>
                <strong>Golden rule of robotics systems engineering:</strong> a Python/PyTorch GPU inference thread must{' '}
                <em>never</em> sit directly inside the 1 kHz joint torque loop!
              </p>
              <p>
                Instead, decouple them with a <strong>lock-free triple buffer</strong>: the VLA stamps every predicted
                chunk with the exact camera capture timestamp <code>t_obs</code>. When the chunk arrives 100 ms later, the
                RT tier discards the first 5 already-elapsed steps (5 × 20 ms), blends smoothly with the tail of the previous
                chunk (<strong>temporal ensembling</strong>), and feeds smooth targets down to the 1 kHz impedance loop!
              </p>
            </>
          ),
        },
        {
          id: 's10-4-trace',
          title: 'Postmortem Trace: Surviving a 280 ms CUDA Garbage-Collection Spike',
          subtitle: 'How the async watchdog prevents a violent snap-to-target lunge',
          tag: 'Internals',
          visual: (
            <StateTrace
              title="Async VLA Chunk Timeout & Safe Recovery"
              columns={['Component', 'Live Value', 'Status']}
              steps={[
                {
                  label: 't = 0 ms (Obs)',
                  summary: 'Camera captures frame #402 and dispatches async GPU inference job.',
                  status: 'ok',
                  state: {
                    vla_state: 'RUNNING (frame #402)',
                    active_chunk: 'Chunk #401 (steps 8..16 left)',
                    rt_loop_jitter: '0.08 ms',
                    watchdog: 'ARMED (250 ms budget)',
                  },
                },
                {
                  label: 't = 160 ms (Spike)',
                  summary: 'Thermal throttle + Python GC stalls GPU inference; Chunk #401 finishes executing.',
                  status: 'normal',
                  state: {
                    vla_state: 'STALLED (160 ms elapsed)',
                    active_chunk: 'Chunk #401 tail (step 16 — HOLD)',
                    rt_loop_jitter: '0.09 ms (isolated!)',
                    watchdog: 'WARNING (90 ms remaining)',
                  },
                },
                {
                  label: 't = 260 ms (Timeout)',
                  summary: 'Watchdog triggers safe damped hold — robot stops smoothly instead of lunging.',
                  status: 'fault',
                  state: {
                    vla_state: 'DEADLINE MISSED (260 ms)',
                    active_chunk: 'NONE — Damped Velocity=0 Hold',
                    rt_loop_jitter: '0.11 ms',
                    watchdog: 'TRIPPED → Reject stale #402',
                  },
                },
                {
                  label: 't = 340 ms (Recover)',
                  summary: 'Fresh frame #403 arrives within 75 ms; smooth spline crossfade resumes motion.',
                  status: 'ok',
                  state: {
                    vla_state: 'HEALTHY (75 ms)',
                    active_chunk: 'Chunk #403 (dropped 4 elapsed steps)',
                    rt_loop_jitter: '0.09 ms',
                    watchdog: 'RESET & ARMED',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Worked chunk-index check:</strong> If a chunk contains <code>H = 20</code> actions spaced by{' '}
              <code>20 ms</code> (50 Hz = 400 ms total) and inference takes <code>100 ms</code>, then{' '}
              <MathFormula tex="100 / 20 = \mathbf{5\text{ steps}}" /> are already in the past when the chunk lands! Playing
              from index 0 would replay stale motion and cause a 100 ms phase lag — always start reading at index 5!
            </p>
          ),
        },
        {
          id: 's10-4-lab',
          title: 'Interactive Lab: Domain Randomization & Async VLA Latency',
          subtitle: 'Balance DR spread, inference Hz, chunk horizon H, and temporal ensembling',
          tag: 'Lab',
          visual: <DomainRandVlaLatencyLab />,
          notes: (
            <ol>
              <li>
                Drag <strong>DR spread</strong> to <code>0%</code> — simulation looks awesome (96%) while real-world success
                crashes because the policy never saw friction/mass variation!
              </li>
              <li>
                Lower <strong>VLA rate</strong> to <code>4 Hz (250 ms)</code> with <strong>Chunk horizon H = 8 (160 ms)</strong> —
                watch the red <em>Chunk Starvation</em> banner trip because inference exceeds the chunk duration!
              </li>
              <li>
                Raise <strong>H</strong> back to <code>20</code> and test <strong>Ensemble blend</strong> around <code>0.5</code>
                to observe smooth handoffs with minimal drift.
              </li>
            </ol>
          ),
        },
        {
          id: 's10-4-check',
          title: 'Concept Check: Async Chunk Time Alignment',
          subtitle: 'Verify the exact action index to execute after inference delay',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A VLA consumes an image captured at t = 0 ms and takes 120 ms to return a 20-step action chunk spaced at 20 ms per step (50 Hz). Which step index should the robot begin executing when the chunk arrives at t = 120 ms?"
              options={[
                { id: 'a', label: 'Index 0', detail: 'Replays motion computed for 120 ms ago, causing massive lag.' },
                { id: 'b', label: 'Index 2', detail: 'Only skips 40 ms.' },
                { id: 'c', label: 'Index 19', detail: 'Jumps immediately to the very end of the chunk.' },
                { id: 'd', label: 'Index 6 (dropping the 6 already-elapsed 20 ms steps)', detail: '120 ms / 20 ms = 6 steps elapsed; aligns the action with the current clock.' },
              ]}
              correctId="d"
              explanation="At 50 Hz (20 ms/step), 120 ms of inference latency equals exactly 6 action steps. Dropping indices 0..5 aligns the chunk to the live robot clock (and smoothly blending from the previous chunk prevents any step jump)."
            />
          ),
          notes: (
            <p>
              Next in <strong>Chapter 11 (Final Chapter)</strong>: learned VLAs and RL policies are probabilistic — they{' '}
              <em>will</em> occasionally output a wild command! How do we wrap any robot with mathematically guaranteed
              <strong>Control Barrier Functions (CBFs)</strong>, certified <strong>ISO 10218/15066 hardware E-stops</strong>,
              and warehouse-grade <strong>MCAP/PTP observability</strong>?
            </p>
          ),
        },
      ],
    },
  ],
};
