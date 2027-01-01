import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function SarsaVsQLearningSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Cliff-walking grid comparing on-policy SARSA safe upper path versus off-policy Q-Learning optimal cliff-edge path"
    >
      <defs>
        <marker id="rlOkArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="rlAccArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="20" y="14" width="760" height="176" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="400" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Cliff Walking (ε-Greedy Exploration): Why SARSA Plays Safe While Q-Learning Hugs the Edge
      </text>

      {/* Grid cells 3x6 */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4, 5].map((c) => {
          const x = 150 + c * 84;
          const y = 50 + r * 42;
          const cliff = r === 2 && c >= 1 && c <= 4;
          const start = r === 2 && c === 0;
          const goal = r === 2 && c === 5;
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={x}
                y={y}
                width="76"
                height="34"
                rx="6"
                fill={cliff ? 'var(--danger-soft)' : goal ? 'var(--ok-soft)' : start ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
                stroke={cliff ? 'var(--danger)' : goal ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth={cliff || goal ? 1.8 : 1}
              />
              {cliff && (
                <text x={x + 38} y={y + 21} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
                  CLIFF (-100)
                </text>
              )}
              {start && (
                <text x={x + 38} y={y + 21} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
                  START
                </text>
              )}
              {goal && (
                <text x={x + 38} y={y + 21} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
                  GOAL
                </text>
              )}
            </g>
          );
        })
      )}

      {/* SARSA upper safe path */}
      <polyline
        points="188,150 188,67 608,67 608,132"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="3"
        markerEnd="url(#rlOkArr)"
      />
      <text x="398" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        SARSA (On-Policy): takes safe top row (accounts for ε slips!)
      </text>

      {/* Q-Learning edge path */}
      <polyline
        points="200,150 200,109 596,109 596,132"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.8"
        strokeDasharray="6 3"
        markerEnd="url(#rlAccArr)"
      />
      <text x="398" y="126" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Q-Learning (Off-Policy): hugs cliff edge (evaluates greedy max!)
      </text>
    </svg>
  );
}

function DynaQArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 800 195"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Dyna-Q loop combining Direct RL from real experience, Model learning, and k Planning updates from simulated experience"
    >
      <defs>
        <marker id="dqArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      <rect x="20" y="54" width="160" height="72" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="100" y="84" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Real Environment</text>
      <text x="100" y="103" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">(s, a) → (r, s')</text>

      <rect x="240" y="20" width="220" height="58" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="350" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">1. Direct Model-Free RL</text>
      <text x="350" y="63" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">Update Q(s,a) from real (r, s')</text>

      <rect x="240" y="116" width="220" height="58" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="350" y="141" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">2. Tabular Model M(s,a)</text>
      <text x="350" y="159" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">Store Model[s,a] ← (r, s')</text>

      <rect x="526" y="48" width="254" height="100" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="653" y="75" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">3. Planning Loop (k times)</text>
      <text x="653" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">Sample past (s̃, ã) ~ Model</text>
      <text x="653" y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">(r̃, s̃') ← Model[s̃, ã]</text>
      <text x="653" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Q-update(s̃, ã, r̃, s̃')</text>

      <line x1="180" y1="74" x2="238" y2="52" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#dqArr)" />
      <line x1="180" y1="106" x2="238" y2="140" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#dqArr)" />
      <line x1="460" y1="142" x2="524" y2="118" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#dqArr)" />
      <line x1="524" y1="72" x2="462" y2="52" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#dqArr)" />
    </svg>
  );
}

const DYNA_Q_CODE = `def dyna_q_step(Q, Model, seen, s, a, r, sp, alpha=0.1, gamma=0.95, k=20):
    # 1. Direct RL update from real transition (s, a, r, sp)
    Q[s, a] += alpha * (r + gamma * max(Q[sp].values()) - Q[s, a])

    # 2. Update deterministic/empirical world model
    Model[(s, a)] = (r, sp)
    seen.append((s, a))

    # 3. Simulated Planning: hallucinate k past transitions per real step!
    for _ in range(k):
        sim_s, sim_a = random.choice(seen)
        sim_r, sim_sp = Model[(sim_s, sim_a)]
        Q[sim_s, sim_a] += alpha * (
            sim_r + gamma * max(Q[sim_sp].values()) - Q[sim_s, sim_a]
        )`;

export const tabularRlAndDynaTopic: Topic = {
  id: 'tabular-rl-and-dyna',
  number: '10.3',
  title: 'Tabular RL: SARSA, Q-Learning & Dyna-Q',
  summary:
    'Learn optimal policies without knowing P or R via model-free TD(0) control (on-policy SARSA vs. off-policy Q-Learning), cure maximization bias with Double Q-Learning, and boost sample efficiency 20× with model-based Dyna-Q.',
  status: 'ready',
  sections: [
    {
      id: 'sarsa-vs-qlearning',
      number: '10.3.1',
      title: 'Model-Free TD Control: SARSA vs. Q-Learning & Double Q-Learning',
      depth: 'mechanism',
      summary:
        'Replace known transition sums with sampled Temporal Difference backups, contrast on-policy vs. off-policy safety, and fix maximization bias.',
      prerequisites: ['Topic 10.1 (Bellman Equations) & Topic 10.2 (Exploration)'],
      terms: ['TD(0)', 'SARSA', 'Q-Learning', 'on-policy', 'off-policy', 'maximization bias', 'Double Q-Learning'],
      slides: [
        {
          id: 'td-control-primer',
          title: 'Learning Without Knowing P(s′ | s, a): Temporal Difference Control',
          subtitle: 'When the agent does not know the transition table, it samples single transitions (s, a, r, s′) and nudges Q(s, a) toward a bootstrapped target.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'SARSA updates toward Q(s′, a′) of the action actually taken by the exploratory behavior policy (on-policy); Q-Learning updates toward max_{a′} Q(s′, a′) of the greedy target policy (off-policy).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SarsaVsQLearningSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      SARSA (On-Policy TD Control)
                    </div>
                    <MathFormula
                      tex="Q(s, a) \leftarrow Q(s, a) + \alpha \big[\, r + \gamma\, Q(s', a') - Q(s, a) \,\big]"
                      display
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Uses the quintuple <MathFormula tex="(s, a, r, s', a')" /> where <MathFormula tex="a'" /> is the{' '}
                      <strong>actual next exploratory action</strong> picked by <MathFormula tex="\epsilon" />-greedy.
                      Learns <MathFormula tex="Q^{\pi_\epsilon}" /> safely avoiding cliff edges!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Q-Learning (Off-Policy TD Control)
                    </div>
                    <MathFormula
                      tex="Q(s, a) \leftarrow Q(s, a) + \alpha \big[\, r + \gamma \max_{a'} Q(s', a') - Q(s, a) \,\big]"
                      display
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Target assumes the agent will act <strong>purely greedily</strong> from <MathFormula tex="s'" />{' '}
                      onward, even while behavior keeps exploring via <MathFormula tex="\epsilon" />-greedy! Converges to{' '}
                      <MathFormula tex="Q^*" /> under Robbins–Monro learning rates <MathFormula tex="\sum \alpha_t = \infty, \sum \alpha_t^2 < \infty" />.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['SARSA', 'Q-Learning', 'TD error', 'learning rate alpha'],
          notes: (
            <>
              <p>
                Notice how cleanly the lab in Topic 10.1 (Tab 2: <strong>SARSA vs Q-Learning (Cliff)</strong>) lets you
                watch this exact divergence live! Because <MathFormula tex="\epsilon = 0.15" /> occasionally forces
                random slips, <strong>SARSA</strong> sees those cliff falls in <MathFormula tex="Q(s', a')" /> and
                learns a safe detour along the top row.
              </p>
              <p>
                <strong>Q-Learning</strong> ignores the fact that its <MathFormula tex="\epsilon" />-greedy behavior can
                slip, so it learns the shortest greedy path along the cliff edge — winning if exploration is turned off
                at test time (<MathFormula tex="\epsilon \to 0" />), but suffering much worse online return during
                training!
              </p>
            </>
          ),
        },
        {
          id: 'maximization-bias-double-q',
          title: 'Maximization Bias & Why Double Q-Learning Fixes It',
          subtitle: 'Taking the max over noisy Q estimates systematically overestimates true values — Double Q decouples selection from evaluation.',
          tag: 'Internals & Fix',
          takeaway: 'Because E[max_a Q̂(s′, a)] ≥ max_a E[Q̂(s′, a)], Q-Learning overvalues high-variance states; Double Q-Learning splits selection (Q₁) and evaluation (Q₂) into two independent tables.',
          visual: (
            <Derivation
              title="Why Maximization Bias Happens & How Double Q Eliminates It"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Toy trap: 10 noisy zero-mean actions from state B',
                  tex: '\\mathbb{E}[R(B, a_i)] = 0 \\quad \\text{for } i=1,\\dots,10,\\qquad R(B, a_i) \\sim \\mathcal{N}(0, 1)',
                  note: 'Every action at B has true value 0, yet finite-sample Q̂(B, aᵢ) estimates fluctuate positive and negative.',
                },
                {
                  label: 'Apply Q-Learning’s single-table max target',
                  tex: '\\mathbb{E}\\big[\\max_{i=1..10} \\hat{Q}(B, a_i)\\big] > 0 = \\max_i \\mathbb{E}[\\hat{Q}(B, a_i)]',
                  note: 'By Jensen’s inequality, the max of noisy zero-mean estimates is strictly positive (+1.54 for 10 standard normals)!',
                },
                {
                  label: 'Consequence: agent gets tricked into visiting dead-end B',
                  tex: '\\text{True } V^*(B) = 0,\\quad \\text{yet } \\hat{V}(B) \\approx +1.54 \\implies \\text{picks Left into noisy trap!}',
                  note: 'The higher the branching factor |A| or reward variance, the worse single-table Q-Learning overestimates!',
                },
                {
                  label: 'Double Q-Learning fix: decouple argmax from value lookup',
                  tex: 'Q_1(s,a) \\leftarrow Q_1(s,a) + \\alpha\\Big[r + \\gamma\\, Q_2\\big(s\',\\, \\arg\\max_{a\'} Q_1(s\', a\')\\big) - Q_1(s,a)\\Big]',
                  note: 'With 50% prob swap roles of Q₁ and Q₂. Because Q₂ has independent noise on the chosen action a*, E[Q₂(s′, a*)] is unbiased!',
                },
              ]}
            />
          ),
          terms: ['maximization bias', 'Double Q-Learning', 'Jensen inequality'],
          notes: (
            <p>
              This exact tabular trick (van Hasselt, 2010) became the direct foundation of <strong>Double DQN</strong>{' '}
              and clipped double-critic <strong>TD3</strong> in deep RL: never use the same noisy network weights to
              both <em>pick</em> the best action and <em>grade</em> how good it is!
            </p>
          ),
        },
        {
          id: 'rl-check-1',
          title: 'Retrieval Check: Choosing SARSA vs. Q-Learning in Safety-Critical Training',
          subtitle: 'Predict online vs. evaluation behavior under persistent exploration.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="A physical warehouse robot keeps ε = 0.10 random exploration turned ON continuously while learning to navigate beside an unguarded loading dock (-100 penalty). Which tabular algorithm achieves higher cumulative reward DURING training?"
              scenario="Continuous ε = 0.10 exploration · hazard next to shortest route"
              options={[
                { id: 'a', label: 'SARSA — because its on-policy target incorporates the real risk of random ε slips near the dock' },
                { id: 'b', label: 'Q-Learning — because max_a Q(s′, a′) always finds a safer policy' },
                { id: 'c', label: 'Both behave identically whenever ε > 0' },
                { id: 'd', label: 'Double Q-Learning — because it eliminates ε exploration' },
              ]}
              correctId="a"
              explanation="While ε = 0.10 remains active, SARSA evaluates Q^{π_ε} directly under the exploratory behavior policy, learning a wider safety margin around the dock. Q-Learning evaluates the greedy target assuming ε = 0, so it hugs the edge and repeatedly drops off during exploratory steps."
            />
          ),
          terms: ['online return', 'safe exploration'],
          notes: (
            <p>
              If you train offline in a simulator and deploy greedily (<MathFormula tex="\epsilon = 0" />), Q-Learning’s
              edge-hugging policy is optimal; if exploration happens on live hardware, SARSA (or Risk-Sensitive RL)
              protects your hardware!
            </p>
          ),
        },
      ],
    },
    {
      id: 'model-based-dyna-q',
      number: '10.3.2',
      title: 'Model-Based Dyna-Q, Prioritized Sweeping & World Models',
      depth: 'sota',
      summary:
        'Amortize scarce real-world interactions by learning an empirical transition model and running k simulated planning updates per real step.',
      prerequisites: ['Section 10.3.1 (Q-Learning)'],
      terms: ['Dyna-Q', 'model-based RL', 'planning step', 'prioritized sweeping', 'Dyna-Q+'],
      slides: [
        {
          id: 'dyna-q-architecture',
          title: 'Dyna-Q: Integrating Real Experience, World Models & Planning',
          subtitle: 'Why throw away a transition after one Q-update? Store it in a learned Model and replay k planning backups every tick.',
          tag: 'Model-Based RL',
          takeaway: 'Dyna-Q accelerates sample efficiency by an order of magnitude by interleaving 1 real transition with k simulated Bellman backups drawn from an empirical world model.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <DynaQArchitectureSvg />
              <CodeWalkthrough
                title="Tabular Dyna-Q Algorithm"
                filename="dyna_q.py"
                language="python"
                code={DYNA_Q_CODE}
                steps={[
                  {
                    title: 'Direct RL update on real step',
                    lines: [2, 3],
                    tag: 'Model-free',
                    explanation: 'Standard 1-step Q-Learning update using the fresh transition from the real world.',
                  },
                  {
                    title: 'Record transition in tabular Model',
                    lines: [5, 6, 7],
                    tag: 'Model learning',
                    explanation: 'Cache (s, a) → (r, sp). For stochastic worlds, store empirical transition counts N(s, a, sp).',
                  },
                  {
                    title: 'Run k simulated planning updates',
                    lines: [9, 10, 11, 12, 13, 14, 15],
                    tag: 'Planning',
                    explanation: 'Sample k previously visited (s, a) pairs, query Model for (r, sp), and run Q-updates in RAM — propagating goal values backward 10–50× faster per real interaction!',
                  },
                ]}
              />
            </div>
          ),
          terms: ['Dyna-Q', 'model learning', 'simulated experience'],
          notes: (
            <>
              <p>
                Suppose a robot takes 14 steps to reach a goal in a maze for the first time. Pure 1-step Q-Learning only
                updates the single cell right next to the goal on episode 1!
              </p>
              <p>
                With <strong>Dyna-Q (<MathFormula tex="k=50" />)</strong>, as soon as the robot hits the goal once,
                replaying 50 random stored transitions propagates the reward value backward across dozens of maze cells
                before the robot even takes another real step!
              </p>
              <Callout kind="research" title="From Dyna-Q to MuZero & DreamerV3">
                Modern model-based RL scales the exact Dyna-Q loop to high-dimensional pixel and board games:
                <strong>DreamerV3</strong> learns a latent RSSM world model and trains actor-critic policies entirely
                inside imagined rollouts, while <strong>MuZero</strong> runs MCTS planning inside a learned latent
                dynamics model (bridging directly into Chapter 11!).
              </Callout>
            </>
          ),
        },
        {
          id: 'dyna-q-check-2',
          title: 'Retrieval Check: Prioritized Sweeping & Changing Environments',
          subtitle: 'Diagnose what breaks when a cached world model goes stale.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="In a gridworld, a previously blocked shortcut suddenly OPENS at episode 100. Why does standard Dyna-Q fail to discover the new shortcut quickly, and how does Dyna-Q+ fix it?"
              scenario="Non-stationary maze · new shortcut opens after Model[(s,a)] already cached a wall"
              options={[
                { id: 'a', label: 'Dyna-Q immediately discards its entire Q-table every 100 steps' },
                { id: 'b', label: 'Q-Learning cannot learn shortcuts in deterministic mazes' },
                { id: 'c', label: 'Because Model[(s,a)] still remembers the old wall and never gets re-tested once Q converges; Dyna-Q+ adds an exploration bonus κ√τ proportional to time τ since (s,a) was last tried in reality' },
                { id: 'd', label: 'Increasing k from 20 to 200 makes Dyna-Q discover unopened corridors automatically without real actions' },
              ]}
              correctId="c"
              explanation="No amount of simulated planning k on a stale Model can invent a shortcut it never observed! Dyna-Q+ encourages periodic re-testing of stale (s, a) pairs by adding an optimistic bonus κ√τ during planning (where τ is ticks elapsed since that state-action was actually visited)."
            />
          ),
          terms: ['Dyna-Q+', 'stale model', 'prioritized sweeping'],
          notes: (
            <p>
              Also note <strong>Prioritized Sweeping</strong>: instead of sampling <MathFormula tex="(s, a)" /> uniformly
              during the <MathFormula tex="k" /> planning steps, keep a priority queue ordered by Bellman error{' '}
              <MathFormula tex="|\delta|" /> so planning focuses immediately on predecessors of states whose values
              just jumped!
            </p>
          ),
        },
      ],
    },
  ],
};
