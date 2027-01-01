import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';

function AgentLoopSvg() {
  return (
    <svg
      viewBox="0 0 760 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Rational agent perception-action loop: Sensors read percepts from the Environment, Agent Policy maps percept history to actions, Actuators modify the Environment, and Performance Measure scores outcomes"
    >
      <defs>
        <marker id="agBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="agOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="agPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Environment Box */}
      <rect x="28" y="48" width="215" height="140" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="135" y="75" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Environment (E)
      </text>
      <text x="135" y="96" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Physical world, traffic, or server cluster
      </text>
      <rect x="48" y="114" width="175" height="56" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="135" y="136" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Performance Measure (P)
      </text>
      <text x="135" y="154" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        External score over state history
      </text>

      {/* Agent Box */}
      <rect x="470" y="28" width="260" height="180" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="600" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        Rational Agent
      </text>

      <rect x="490" y="68" width="220" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="600" y="90" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--text)">
        Sensors (S) → Percept pₜ
      </text>

      <rect x="490" y="114" width="220" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="600" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Agent Program f(P*) → aₜ
      </text>
      <text x="600" y="147" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Maximizes expected P given percept history
      </text>

      <rect x="490" y="162" width="220" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="600" y="183" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--text)">
        Actuators (A) ← Action aₜ
      </text>

      {/* Percept Arrow */}
      <path d="M 243 86 L 486 86" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#agBlue)" />
      <rect x="294" y="64" width="138" height="19" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="363" y="77" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Percepts (frames, latency)
      </text>

      {/* Action Arrow */}
      <path d="M 486 179 L 247 179" fill="none" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#agPurple)" />
      <rect x="294" y="186" width="138" height="19" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="363" y="199" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Actions (steer, scale, route)
      </text>

      {/* Internal feedback */}
      <line x1="600" y1="104" x2="600" y2="112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#agOk)" />
      <line x1="600" y1="154" x2="600" y2="160" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#agPurple)" />
    </svg>
  );
}

export const agentsAndEnvironmentsTopic: Topic = {
  id: 'agents-and-environments',
  number: '1.1',
  title: 'Rational Agents & PEAS Task Environments',
  summary:
    'Define artificial intelligence around expected utility maximization, specify task environments with PEAS, classify environment dimensions, and choose the right agent architecture.',
  status: 'ready',
  sections: [
    {
      id: 'rationality-and-peas',
      number: '1.1.1',
      title: 'Rationality, PEAS & Task Environments',
      depth: 'concept',
      summary:
        'Why rational agents maximize expected performance given percepts rather than requiring omniscience, and how PEAS + environment dimensions dictate algorithm choice.',
      terms: [
        'rational agent',
        'percept',
        'percept sequence',
        'PEAS',
        'partial observability',
        'stochastic environment',
        'utility-based agent',
      ],
      slides: [
        {
          id: 'ai-motivating-vocab',
          title: 'What Makes an Agent Rational? (Vocabulary Primer)',
          subtitle: 'AI engineering starts by separating what the agent can observe from how its outcomes are scored.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'Rationality means picking the action maximizing expected performance given current knowledge and percept history — NOT clairvoyance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>
                  Motivating Problem: Crossing a Busy Street With Incomplete Data
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Imagine an autonomous delivery robot at a crosswalk. A truck blocks half of the oncoming lane,
                  and a pedestrian might step out. Even if a freak pothole sits hidden behind the truck, the robot
                  must decide <em>right now</em> whether to wait or cross. How do we judge whether its AI policy is
                  &ldquo;smart&rdquo; without demanding impossible perfection?
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Core Vocabulary (Plain English)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Agent:</strong> Any system that perceives its world via <strong>Sensors</strong> and acts via <strong>Actuators</strong>.</li>
                      <li><strong>Percept (<span className="mono">pₜ</span>):</strong> A single sensory snapshot at time <span className="mono">t</span> (camera frame, API latency reading).</li>
                      <li><strong>Percept Sequence (<span className="mono">P*</span>):</strong> Full history of everything perceived so far.</li>
                      <li><strong>Policy / Agent Function (<span className="mono">f: P* → A</span>):</strong> Rule mapping history to an action.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Rationality vs. Omniscience
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Omniscient Agent:</strong> Knows the <em>actual</em> future outcome (impossible in real environments).</li>
                      <li><strong>Rational Agent:</strong> Chooses the action maximizing <em>expected</em> performance <span className="mono">E[P]</span> given its percept sequence <span className="mono">P*</span> and prior knowledge.</li>
                      <li><strong>Information Gathering:</strong> Looking left/right before stepping out is rational because reducing uncertainty raises <span className="mono">E[P]</span>.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every artificial intelligence system—whether a classical route planner, a constraint solver, or a
                reinforcement-learning controller—is formally modeled as an <strong>agent</strong> interacting with an{' '}
                <strong>environment</strong>.
              </p>
              <p>
                A crucial first distinction is between <strong>rationality</strong> and <strong>omniscience</strong>.
                Suppose you look both ways, see an empty crosswalk, and step onto the street just as a dropped wrench
                falls from an airplane overhead. Your outcome was terrible, yet your decision was completely{' '}
                <strong>rational</strong> because no sensor input available at decision time justified staying on the
                curb forever.
              </p>
              <Callout kind="invariant" title="Four Factors That Define Rationality">
                Whether an agent is rational depends on exactly four things: (1) the external{' '}
                <strong>Performance measure</strong>, (2) the agent&rsquo;s <strong>prior knowledge</strong> of the
                environment, (3) the available <strong>actions</strong>, and (4) the{' '}
                <strong>percept sequence</strong> observed up to the present moment.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Artificial Intelligence: A Modern Approach (4th ed.), Ch. 2: Intelligent Agents',
              authors: 'Stuart Russell, Peter Norvig',
              year: 2020,
              note: 'Canonical formulation of rational agents, PEAS, and task-environment classification.',
            },
          ],
        },
        {
          id: 'agent-loop-diagram',
          title: 'The Perception–Action Loop & PEAS Framework',
          subtitle: 'Before writing a single line of search code, specify Performance, Environment, Actuators, and Sensors.',
          tag: 'PEAS Design',
          takeaway: 'Never design a Performance Measure around internal actions ("visit 5 squares"); measure the true external outcome ("keep floors clean with minimal power").',
          visual: <AgentLoopSvg />,
          notes: (
            <>
              <p>
                Walk through the diagram from left to right and back again:
              </p>
              <ol>
                <li>
                  <strong>Environment (E) → Sensors (S):</strong> The environment emits raw observations called{' '}
                  <strong>percepts</strong> (<span className="mono">pₜ</span>)—for example, LIDAR distances, pixel
                  frames, or HTTP queue depths.
                </li>
                <li>
                  <strong>Agent Program (<span className="mono">f(P*) → aₜ</span>):</strong> Inside the blue box, the
                  agent combines the percept history with its internal state/model to select an action{' '}
                  <span className="mono">aₜ</span>.
                </li>
                <li>
                  <strong>Actuators (A) → Environment (E):</strong> Actuators execute <span className="mono">aₜ</span>{' '}
                  (steering motors, database router updates), mutating the environment state.
                </li>
                <li>
                  <strong>Performance Measure (P):</strong> Crucially, <span className="mono">P</span> lives{' '}
                  <em>outside</em> the agent in the environment. It evaluates the sequence of real-world states
                  produced, not the agent&rsquo;s self-reported guesses.
                </li>
              </ol>
              <Callout kind="pitfall" title="Reward Hacking / Mis-specified PEAS">
                If you reward a vacuum agent +1 point per piece of dirt sucked up, a rational policy will{' '}
                <em>dump dirt back onto the floor and vacuum it again</em>! Always specify <strong>P</strong> in terms of
                the desired state trajectory (e.g., clean-floor-hours minus energy and noise), never per-action hacks.
              </Callout>
            </>
          ),
        },
        {
          id: 'peas-worked-examples',
          title: 'Worked Example: Specifying PEAS for Two Real Systems',
          subtitle: 'Compare a physical autonomous drone with a software cloud autoscaler side by side.',
          tag: 'Worked Example',
          fragments: 2,
          takeaway: 'Translating a vague product goal into concrete P, E, A, S lists immediately exposes missing sensors and hidden failure modes.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Case 1: Urban Package Delivery Drone
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li><strong>Performance (P):</strong> On-time deliveries (+100), zero collisions (−10,000), low battery Wh consumed (−0.1/Wh), airspace compliance.</li>
                    <li><strong>Environment (E):</strong> 3D city airspace, wind gusts, buildings, moving birds/drones, drop zones.</li>
                    <li><strong>Actuators (A):</strong> 4 brushless rotor ESCs, gimbal tilt, cargo release latch, warning beacon.</li>
                    <li><strong>Sensors (S):</strong> GPS/RTK, IMU gyro/accel, stereo cameras, ultrasonic altimeter, battery BMS.</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Case 2: Kubernetes Inference Autoscaler
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li><strong>Performance (P):</strong> p99 latency &lt; 120 ms, zero dropped requests, minimal GPU/CPU instance $/hr.</li>
                    <li><strong>Environment (E):</strong> Traffic bursts, pod cold-start delays (30–90 s), noisy neighbors, spot preemptions.</li>
                    <li><strong>Actuators (A):</strong> Set replica count, shed non-critical traffic, shift weights across availability zones.</li>
                    <li><strong>Sensors (S):</strong> Request queue depth, CPU/GPU utilization, p99 latency histogram, pod readiness probes.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how writing out PEAS forces concrete engineering clarity:
              </p>
              <ul>
                <li>
                  In <strong>Case 1 (Drone)</strong>, wind gusts make transitions <strong>stochastic</strong>, and
                  buildings occluding cameras make the state <strong>partially observable</strong>. You cannot run
                  naive deterministic graph search once and fly blind!
                </li>
                <li>
                  In <strong>Case 2 (Autoscaler)</strong>, pod cold-start latency means actions do not take effect
                  instantaneously—the environment evolves while the agent decides (<strong>dynamic</strong> and{' '}
                  <strong>sequential</strong>, because over-provisioning now wastes money for the next 10 minutes).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'environment-taxonomy-and-architectures',
          title: 'Environment Taxonomy & Agent Architecture Ladder',
          subtitle: 'The seven properties of an environment tell you which AI architecture you actually need.',
          tag: 'Architecture Map',
          fragments: 2,
          takeaway: 'Never deploy a heavyweight planner on a fully observable reflex problem, and never deploy a stateless reflex rule on a partially observable sequential problem.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    7 Environment Dimensions
                  </div>
                  <table className="state-trace-table" style={{ fontSize: '0.76rem' }}>
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Easy Pole</th>
                        <th>Hard Pole</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>Observability</td><td>Fully Observable</td><td>Partially Observable</td></tr>
                      <tr><td>Agents</td><td>Single-Agent</td><td>Multi-Agent (Adversarial)</td></tr>
                      <tr><td>Dynamics</td><td>Deterministic</td><td>Stochastic</td></tr>
                      <tr><td>Horizon</td><td>Episodic</td><td>Sequential</td></tr>
                      <tr><td>Clock</td><td>Static</td><td>Dynamic (real-time)</td></tr>
                      <tr><td>Space</td><td>Discrete</td><td>Continuous</td></tr>
                      <tr><td>Physics</td><td>Known Model</td><td>Unknown (must learn)</td></tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    4 Agent Architectures (Increasing Power)
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                    <li><strong>Simple Reflex:</strong> <span className="mono">if percept → action</span>. Stateless; fails in partially observable worlds (loops!).</li>
                    <li><strong>Model-Based Reflex:</strong> Tracks hidden state <span className="mono">sₜ</span> via transition + sensor models.</li>
                    <li><strong>Goal-Based (Search/Planning):</strong> Simulates future action sequences to reach goal states (Chapters 1, 2, 4, 8).</li>
                    <li><strong>Utility-Based:</strong> Scores trade-offs (speed vs. safety vs. cost) via expected utility <span className="mono">E[U(s)]</span> (Chapters 9–10).</li>
                  </ol>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This taxonomy is your map across the entire Artificial Intelligence book:
              </p>
              <ul>
                <li>
                  <strong>Chapters 1–4 (Search &amp; CSPs):</strong> Focus on{' '}
                  <em>fully observable, deterministic, discrete, known, single-agent</em> worlds where we can plan
                  exact action sequences before executing.
                </li>
                <li>
                  <strong>Chapter 7 (Adversarial Search &amp; MCTS):</strong> Relaxes <em>single-agent</em> to{' '}
                  <em>multi-agent</em> (Chess, Go, auctions).
                </li>
                <li>
                  <strong>Chapters 9–10 (Bayesian Networks, MDPs, POMDPs, RL):</strong> Relax{' '}
                  <em>deterministic, fully observable, and known</em> to handle noisy sensors, stochastic transitions,
                  and unknown dynamics.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-peas-rationality',
          title: 'Retrieval Check: Rationality & Environment Classification',
          subtitle: 'Diagnose which agent architecture fits a real-world observability and dynamics profile.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An autonomous warehouse forklift navigates narrow aisles shared with human workers (who move unpredictably), using a noisy front-only depth camera that cannot see around blind corners."
              prompt="Which environment classification and agent requirement accurately characterize this task?"
              options={[
                {
                  id: 'a',
                  label: 'Fully observable, deterministic, static — a stateless simple reflex rule suffices',
                  detail: 'Only needs current camera frame without memory or uncertainty modeling',
                },
                {
                  id: 'b',
                  label: 'Partially observable, stochastic, dynamic, sequential, multi-agent — requires internal state tracking (belief/model) and utility-based planning',
                  detail: 'Blind corners hide state, humans introduce stochasticity, and time passes during planning',
                },
                {
                  id: 'c',
                  label: 'Episodic and discrete — every camera frame is independent of previous frames',
                  detail: 'Past collisions have zero effect on future states',
                },
                {
                  id: 'd',
                  label: 'Known and static — a single offline BFS pass computed at factory boot never needs replanning',
                  detail: 'Static worlds never change while the agent computes',
                },
              ]}
              correctId="b"
              explanation="Because the front-only camera cannot see around blind corners, the environment is partially observable (requiring internal state/memory). Unpredictable human workers make it multi-agent, stochastic, and dynamic (the world evolves while the forklift thinks). Past motions constrain future positions, making it sequential rather than episodic."
            />
          ),
          terms: ['partially observable', 'stochastic', 'dynamic', 'model-based agent'],
          notes: (
            <p>
              Identifying the hardest pole on each of the seven PEAS dimensions prevents brittle architectures. A
              stateless reflex agent lacks memory for occluded hallways, while an offline deterministic planner goes
              stale the instant a human steps into the aisle.
            </p>
          ),
        },
      ],
    },
  ],
};
