import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { AlphaBetaMctsTreeLab } from './labs/AlphaBetaMctsTreeLab';

function MctsFourPhasesSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four phases of Monte Carlo Tree Search: Selection via UCT/PUCT, Expansion of a child node, Simulation or neural value evaluation, and Backpropagation up the path"
    >
      <defs>
        <marker id="mcArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="12" width="796" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        The 4-Phase MCTS Simulation Cycle (Repeated N Times Within Time/Node Budget)
      </text>

      {[
        {
          x: 24,
          t: '1. Selection',
          s1: 'Walk root → leaf',
          s2: 'arg max (Q + U)',
          tone: 'accent',
        },
        {
          x: 222,
          t: '2. Expansion',
          s1: 'Add ≥1 unvisited',
          s2: 'child node to tree',
          tone: 'purple',
        },
        {
          x: 420,
          t: '3. Eval / Rollout',
          s1: 'UCT: random playout',
          s2: 'PUCT: net value v(s)',
          tone: 'warn',
        },
        {
          x: 618,
          t: '4. Backpropagation',
          s1: 'Update N += 1, W += v',
          s2: '(flip sign per ply!)',
          tone: 'ok',
        },
      ].map((b, idx) => (
        <g key={b.t}>
          <rect
            x={b.x}
            y="52"
            width="176"
            height="80"
            rx="8"
            fill={`var(--${b.tone}-soft)`}
            stroke={`var(--${b.tone})`}
            strokeWidth="1.6"
          />
          <text x={b.x + 88} y="75" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={`var(--${b.tone})`}>
            {b.t}
          </text>
          <text x={b.x + 88} y="97" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
            {b.s1}
          </text>
          <text x={b.x + 88} y="114" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.s2}
          </text>
          {idx < 3 && (
            <line
              x1={b.x + 176}
              y1="92"
              x2={b.x + 196}
              y2="92"
              stroke="var(--accent)"
              strokeWidth="1.8"
              markerEnd="url(#mcArr)"
            />
          )}
        </g>
      ))}

      <rect x="24" y="148" width="770" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="409" y="167" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Anytime &amp; Asymmetric: MCTS spends compute proportionally on promising lines instead of uniform depth!
      </text>
      <text x="409" y="183" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Final root move choice: pick highest visit count N(s, a) (robust against noisy Q spikes!).
      </text>
    </svg>
  );
}

function AlphaZeroVsMuZeroSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between AlphaZero requiring exact simulator rules and MuZero learning latent representation, dynamics, and prediction networks without simulator access"
    >
      <defs>
        <marker id="azArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mzArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: AlphaZero */}
      <rect x="14" y="12" width="376" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. AlphaZero (Simulator-Backed PUCT)
      </text>
      <text x="32" y="50" fontSize="9.1" fill="var(--text-muted)">
        Requires exact forward rules T(s, a) → s&apos; during tree search
      </text>

      <rect x="34" y="68" width="110" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="89" y="88" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Board State s
      </text>
      <text x="89" y="103" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        (Chess / Go rules)
      </text>

      <line x1="144" y1="90" x2="184" y2="90" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#azArr)" />

      <rect x="186" y="64" width="184" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="278" y="85" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Dual-Head ResNet f_θ(s)
      </text>
      <text x="278" y="102" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        → Policy p(a|s), Value v(s)
      </text>

      <rect x="34" y="132" width="336" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="202" y="152" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Self-Play Policy Iteration Loop
      </text>
      <text x="202" y="168" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Train p_θ toward MCTS visit distribution π = N/ΣN,
      </text>
      <text x="202" y="182" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        and v_θ toward final game outcome z ∈ {'{-1, 0, +1}'}.
      </text>

      {/* Right: MuZero */}
      <rect x="412" y="12" width="394" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="430" y="34" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. MuZero (Learned Latent World Model!)
      </text>
      <text x="430" y="50" fontSize="9.1" fill="var(--text-muted)">
        Plans in abstract hidden state sᵏ WITHOUT knowing game/physics rules
      </text>

      <rect x="430" y="66" width="108" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="484" y="86" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        h_θ (Encode)
      </text>
      <text x="484" y="102" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        obs o₀ → s⁰
      </text>

      <line x1="538" y1="90" x2="564" y2="90" stroke="var(--purple)" strokeWidth="1.7" markerEnd="url(#mzArr)" />

      <rect x="566" y="66" width="112" height="48" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="622" y="86" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">
        g_θ (Dynamics)
      </text>
      <text x="622" y="102" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        (sᵏ⁻¹, aᵏ) → rᵏ, sᵏ
      </text>

      <line x1="678" y1="90" x2="700" y2="90" stroke="var(--purple)" strokeWidth="1.7" markerEnd="url(#mzArr)" />

      <rect x="702" y="66" width="88" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="746" y="86" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        f_θ (Pred)
      </text>
      <text x="746" y="102" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        sᵏ → pᵏ, vᵏ
      </text>

      <rect x="430" y="132" width="360" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="610" y="152" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Value-Equivalent Latent Training (No Pixel Reconstruction!)
      </text>
      <text x="610" y="168" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Trained end-to-end strictly to predict policy π, reward r, and value v —
      </text>
      <text x="610" y="182" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        enabling MCTS over Atari, video compression, and robotics!
      </text>
    </svg>
  );
}

export const mctsUctAlphaZeroMuZeroTopic: Topic = {
  id: 'mcts-uct-alphazero-muzero',
  number: '7.3',
  title: 'Monte Carlo Tree Search (UCT) & AlphaZero / MuZero (PUCT)',
  summary:
    'Scale beyond huge branching factors (Go b ≈ 250) with bandit-guided MCTS (UCT), neural policy+value guidance in AlphaZero (PUCT), MuZero latent world models, and 2024–2026 LLM tree search.',
  status: 'ready',
  sections: [
    {
      id: 'mcts-uct-bandit-search',
      number: '7.3.1',
      title: 'Monte Carlo Tree Search (MCTS) & UCT Bandit Bounds',
      depth: 'mechanism',
      summary:
        'Replace brittle static heuristics and fixed-depth trees with asymmetric bandit-driven UCT simulations.',
      prerequisites: ['Section 7.1.1 (Game trees)'],
      terms: ['MCTS', 'UCT', 'UCB1', 'exploration-exploitation', 'rollout', 'backpropagation'],
      slides: [
        {
          id: 'mcts-motivation-primer',
          title: 'Why Alpha–Beta Collapses on Go — and How MCTS Rescues Search',
          subtitle: 'Trading exhaustive fixed-depth scanning for statistical asymmetric tree growth.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'MCTS requires NO hand-crafted board evaluation function — it estimates node values statistically via simulated outcomes and focuses search asymmetrically on promising branches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.52rem 0.78rem',
                  fontSize: '0.81rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> In Chess (<MathFormula tex="b \approx 35" />),
                material counts + piece-square tables make Alpha–Beta superhuman. On a 19×19 <strong>Go</strong> board (
                <MathFormula tex="b \approx 250" />), Alpha–Beta at depth 4 visits <MathFormula tex="250^2 \approx 62,500" />{' '}
                leaves even with <em>perfect</em> pruning, AND every stone is worth 1 point — making static human-written
                heuristics useless!
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      MCTS Core Idea
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>Treat every node as a multi-armed bandit problem over its legal actions.</li>
                      <li>
                        Simulate complete games (or value-net estimates) from promising leaves and propagate win rates
                        back to the root.
                      </li>
                      <li>Strong lines grow 20+ plies deep while blunders starve at 1–2 visits!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      The UCT Selection Formula
                    </div>
                    <MathFormula
                      tex="\text{UCT}(s, a) = Q(s, a) + C \sqrt{\frac{\ln N(s)}{N(s, a)}}"
                      display
                    />
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="Q(s,a)=W/N" /> is mean return (Exploitation); <MathFormula tex="N(s)" /> is
                      parent visits; <MathFormula tex="N(s,a)" /> is child visits; <MathFormula tex="C" /> tunes
                      Exploration (often <MathFormula tex="\sqrt{2}" /> for <MathFormula tex="[0,1]" /> rewards).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Kocsis &amp; Szepesvári (2006) proved that applying the <strong>UCB1</strong> bandit bound recursively
              inside a game tree (<strong>UCT</strong> = <em>Upper Confidence bounds applied to Trees</em>) converges
              asymptotically to the exact Minimax optimal move as simulation count <MathFormula tex="N \to \infty" />,
              even with zero domain heuristics!
            </p>
          ),
        },
        {
          id: 'mcts-four-phases-diagram',
          title: 'The 4-Phase MCTS Loop & Backpropagation Sign Flip',
          subtitle: 'Walking Selection, Expansion, Rollout/Value Eval, and Alternating-Player Backup.',
          tag: 'Algorithm Lifecycle',
          takeaway: 'In two-player zero-sum MCTS, value v must flip sign (-v) at every ply during Backpropagation so each node tracks the win rate of the player who MOVED into it!',
          visual: <MctsFourPhasesSvg />,
          notes: (
            <>
              <p>
                Every simulation executes four clean steps:
              </p>
              <ol>
                <li>
                  <strong>Selection:</strong> Starting from root, recursively pick <MathFormula tex="\arg\max_a \text{UCT}(s,a)" />{' '}
                  until reaching a node with unexpanded children (or a terminal state).
                </li>
                <li>
                  <strong>Expansion:</strong> Pick one unvisited action <MathFormula tex="a" /> and allocate a new child
                  node <MathFormula tex="s'" />.
                </li>
                <li>
                  <strong>Simulation / Evaluation:</strong> In pure UCT, run a fast light rollout (random/pattern
                  playout) to terminal outcome <MathFormula tex="z \in \{-1, +1\}" />.
                </li>
                <li>
                  <strong>Backpropagation:</strong> Walk back up the selected path, incrementing{' '}
                  <MathFormula tex="N \leftarrow N + 1" /> and updating <MathFormula tex="W \leftarrow W + v" /> —{' '}
                  <strong>negating <MathFormula tex="v" /> at each ply</strong> if storing value from the mover’s
                  perspective!
                </li>
              </ol>
              <Callout kind="pitfall" title="Forgetting the Perspective Sign Flip">
                A notorious MCTS bug is updating every ancestor with the raw root-player reward <code>+1</code>. If
                both MAX and MIN maximize <MathFormula tex="Q" />, MIN nodes must store MIN’s win rate (so{' '}
                <code>+1</code> for MAX is <code>-1</code> for MIN, or flip <MathFormula tex="-Q" /> during Selection)!
              </Callout>
            </>
          ),
        },
        {
          id: 'mcts-worked-uct-example',
          title: 'Worked Hand Calculation: UCT Selection Across 3 Candidate Moves',
          subtitle: 'Computing Exploitation Q + Exploration U numerically to pick simulation #11.',
          tag: 'Worked Example',
          takeaway: 'Even when Move B has slightly higher mean Q, an under-sampled Move C can win the UCT score because √(ln N / n) decays slowly.',
          visual: (
            <Derivation
              title="Parent visits N(s) = 10, exploration constant C = 1.4, rewards in [0, 1]"
              steps={[
                {
                  label: 'Move A: N(s,A) = 5, Q(s,A) = 0.60',
                  tex: '\\text{UCT}(A) = 0.60 + 1.4 \\sqrt{\\frac{\\ln 10}{5}} \\approx 0.60 + 1.4 \\sqrt{0.4605} = 0.60 + 0.950 = \\mathbf{1.550}',
                  note: 'Well-sampled with decent win rate.',
                },
                {
                  label: 'Move B: N(s,B) = 4, Q(s,B) = 0.75',
                  tex: '\\text{UCT}(B) = 0.75 + 1.4 \\sqrt{\\frac{\\ln 10}{4}} \\approx 0.75 + 1.4 \\sqrt{0.5756} = 0.75 + 1.062 = \\mathbf{1.812}',
                  note: 'High win rate and fewer visits than A → beats A cleanly.',
                },
                {
                  label: 'Move C: N(s,C) = 1, Q(s,C) = 0.00 (Lost its only rollout!)',
                  tex: '\\text{UCT}(C) = 0.00 + 1.4 \\sqrt{\\frac{\\ln 10}{1}} \\approx 0.00 + 1.4 \\times 1.517 = \\mathbf{2.124 \\; (\\text{SELECTED!})}',
                  note: 'Even though C lost its first noisy rollout (Q = 0), its tiny denominator N(s,C)=1 makes UCT re-test C before discarding it!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look at Move C: because random rollouts are noisy, losing once out of 1 trial does not prove Move C is bad!
              UCT automatically schedules a sanity-check visit to C; if C keeps losing (<MathFormula tex="Q \approx 0" />),
              its exploration bonus shrinks as <MathFormula tex="1/\sqrt{n}" /> and Move B quickly dominates visit count.
            </p>
          ),
        },
        {
          id: 'check-uct-selection',
          title: 'Retrieval Check: UCT Selection vs. Final Root Move Choice',
          subtitle: 'Check how UCT handles unvisited nodes and why root move selection uses visit counts.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An MCTS agent has run 1,000 simulations at the root. Move X has N = 620 visits and mean Q = 0.64. Move Y has N = 2 visits and mean Q = 0.95 (two lucky random rollouts early on, then later trials looked risky — wait, or suppose Move Y got lucky twice). Move Z has N = 0 visits."
              prompt="During simulation #1,001, which move does Selection pick, and once the budget stops at 1,000 sims, which move should the agent actually PLAY?"
              options={[
                {
                  id: 'a',
                  label: 'Sim #1,001 picks Move Y (highest Q = 0.95); at stop time, plays Move Y',
                  detail: 'Greedy Q selection dominates both search and play',
                },
                {
                  id: 'b',
                  label: 'Sim #1,001 skips Move Z forever because Q = 0; plays Move X',
                  detail: 'Unvisited nodes receive zero UCT priority',
                },
                {
                  id: 'c',
                  label: 'Sim #1,001 picks Move X; at stop time, plays Move Z to explore the real board',
                  detail: 'Final move maximizes UCT exploration',
                },
                {
                  id: 'd',
                  label: 'Sim #1,001 picks unvisited Move Z (exploration term = +∞); at stop time, the agent plays Move X (highest visit count N = 620, robust against noisy Q spikes)',
                  detail: 'Unvisited children have infinite UCT urgency during search, while visit count N reflects sustained UCT consensus at decision time',
                },
              ]}
              correctId="d"
              explanation="During Selection, any child with N(s,a) = 0 has infinite UCT priority (+∞), forcing MCTS to expand Move Z before revisiting X or Y. When the search budget ends, production MCTS plays the child with the highest visit count N (Robust Child, Move X with 620 visits) rather than raw Q, because a lucky 2-visit node (Move Y) has huge variance!"
            />
          ),
          notes: (
            <p>
              Note why AlphaZero later fixes the N=0 problem for huge branching factors: instead of mandating 1 visit to
              every single one of 250 Go moves first, <strong>PUCT</strong> uses a neural policy prior{' '}
              <MathFormula tex="P(s,a)" /> so zero-visit moves get finite, prior-weighted urgency!
            </p>
          ),
        },
      ],
    },
    {
      id: 'alphazero-muzero-puct-sota',
      number: '7.3.2',
      title: 'AlphaZero, MuZero (PUCT) & Modern Tree-Search Reasoning',
      depth: 'sota',
      summary:
        'Unite neural policy+value priors with MCTS (PUCT) in AlphaZero, eliminate simulator dependencies in MuZero, and connect tree search to 2024–2026 LLM reasoning.',
      prerequisites: ['Section 7.3.1 (MCTS & UCT)'],
      terms: ['AlphaZero', 'MuZero', 'PUCT', 'Dirichlet noise', 'self-play', 'latent dynamics', 'LLM MCTS'],
      slides: [
        {
          id: 'puct-alphazero-formula',
          title: 'AlphaZero PUCT: Replacing Random Rollouts with Neural Intuition',
          subtitle: 'Guiding MCTS exploration with learned policy priors P(s,a) and leaf value predictions v(s).',
          tag: 'Neural-Guided Search',
          fragments: 2,
          takeaway:
            'PUCT scales exploration by the neural policy prior P(s,a) and replaces noisy rollouts with a single forward pass of the value head v_θ(s).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  AlphaZero PUCT Selection Rule
                </div>
                <MathFormula
                  tex="\text{PUCT}(s, a) = Q(s, a) + c_{\text{puct}} \cdot P(s, a) \cdot \frac{\sqrt{\sum_b N(s, b)}}{1 + N(s, a)}"
                  display
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  <MathFormula tex="P(s, a)" /> = neural policy prior probability for action <MathFormula tex="a" />;{' '}
                  <MathFormula tex="N(s,a)" /> = edge visit count; <MathFormula tex="\sum_b N(s,b)" /> = parent visits;{' '}
                  <MathFormula tex="c_{\text{puct}}" /> = exploration constant (typically <MathFormula tex="\approx 1.25 \text{ to } 2.5" />).
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why (1 + N) &amp; P(s,a) Fix Go’s b=250
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        Even at <MathFormula tex="N(s,a)=0" />, the score is finite and proportional to{' '}
                        <MathFormula tex="P(s,a)" /> — ignoring 240 terrible moves completely!
                      </li>
                      <li>
                        No random rollouts! Leaf evaluation uses <MathFormula tex="v_\theta(s)" /> directly (though{' '}
                        <em>KataGo</em> adds score/ownership auxiliary heads for even sharper signals).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Self-Play Exploration: Dirichlet Root Noise
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        During self-play training, AlphaZero mixes noise at the root:{' '}
                        <MathFormula tex="P'(s_0, a) = (1-\varepsilon)P(s_0,a) + \varepsilon\,\eta_a" />,{' '}
                        <MathFormula tex="\eta \sim \text{Dir}(\alpha)" />.
                      </li>
                      <li>
                        Prevents premature policy collapse so self-play keeps discovering novel openings! (Turned OFF at
                        tournament eval time!)
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the beautiful self-improvement flywheel in AlphaZero: the <strong>MCTS search operator acts as a
              policy improvement step</strong>! Even if the raw network <MathFormula tex="p_\theta" /> plays at amateur
              strength, running 800 PUCT simulations outputs a vastly stronger visit distribution{' '}
              <MathFormula tex="\pi(a|s) \propto N(s,a)^{1/\tau}" />. Training <MathFormula tex="p_\theta" /> to imitate{' '}
              <MathFormula tex="\pi" /> via cross-entropy distills yesterday’s tree search into today’s single-pass
              intuition!
            </p>
          ),
        },
        {
          id: 'alphazero-vs-muzero-and-llm-mcts',
          title: 'MuZero (No Rules Needed) & 2024–2026 LLM Tree-Search Bridges',
          subtitle: 'Learning latent dynamics inside MCTS and scaling test-time reasoning in LLMs.',
          tag: '2024–2026 SOTA',
          takeaway: 'MuZero replaces the game simulator with a learned latent dynamics network g_θ(s, a) → (r, s\'), generalizing PUCT to unknown environments and test-time reasoning.',
          visual: <AlphaZeroVsMuZeroSvg />,
          notes: (
            <>
              <p>
                AlphaZero had one major limitation: it required an exact, fast simulator of the environment rules (easy
                for Chess/Go, impossible for Atari pixels, robotics, or real-world video).{' '}
                <strong>MuZero</strong> (Schrittwieser et al., 2020) solved that by running PUCT inside an{' '}
                <strong>abstract learned latent space</strong>:
              </p>
              <ul>
                <li>
                  <MathFormula tex="h_\theta(o_0) \to s^0" /> (Representation) encodes observations once at root.
                </li>
                <li>
                  <MathFormula tex="g_\theta(s^{k-1}, a^k) \to (r^k, s^k)" /> (Dynamics) steps imagined actions forward
                  in latent space without ever reconstructing pixels!
                </li>
                <li>
                  <MathFormula tex="f_\theta(s^k) \to (p^k, v^k)" /> (Prediction) supplies PUCT policy priors and values.
                </li>
              </ul>
              <Callout kind="research" title="2024–2026 SOTA: PUCT & MCTS for Test-Time LLM Reasoning">
                The exact same AlphaZero/MuZero tree-search machinery now powers <strong>test-time compute scaling</strong>{' '}
                in math, coding, and formal theorem proving (AlphaProof in Ch 6, Tree-of-Thoughts, ReST-MCTS*): candidate
                reasoning steps or code patches act as actions, a <strong>Process Reward Model (PRM)</strong> or sandbox
                verifier provides <MathFormula tex="v(s)" />, and PUCT focuses rollout tokens onto promising reasoning
                branches instead of sampling linear chains blindly!
              </Callout>
            </>
          ),
        },
        {
          id: 'adversarial-interactive-lab-slide',
          title: 'Interactive Lab: Alpha–Beta Cutoffs & UCT vs. PUCT Simulator',
          subtitle: 'Compare optimal vs. worst-case Alpha–Beta pruning and race UCT against AlphaZero PUCT.',
          tag: 'Interactive Lab',
          takeaway: 'Use Mode 1 to observe α/β cutoffs under good vs. bad move ordering, then switch to Mode 2 to see how neural prior P(s,a) helps PUCT lock onto Move B faster than uniform UCT.',
          visual: <AlphaBetaMctsTreeLab />,
          notes: (
            <p>
              In <strong>Alpha–Beta mode</strong>, toggle between <em>Good Ordering</em> (5/8 leaves evaluated, both a{' '}
              <code>β-cutoff</code> and an <code>α-cutoff</code>!) and <em>Worst Ordering</em> (all 8/8 leaves visited).
              In <strong>MCTS mode</strong>, click <em>+10 Sims</em> under UCT vs. PUCT to see how PUCT concentrates
              visits on high-prior Move B right away while still verifying Move A and Move C.
            </p>
          ),
        },
        {
          id: 'metric-comparison-and-check-puct',
          title: 'Engine Paradigms Compared & Retrieval Check: AlphaZero PUCT',
          subtitle: 'Contrasting Alpha–Beta, UCT, PUCT, and MuZero — and verifying PUCT training vs. inference.',
          tag: 'Synthesis & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Typical Per-Move Search Nodes Needed for Superhuman Play in Go / Complex Domains"
                defaultScale="log"
                items={[
                  { label: 'Plain Minimax (Go b=250, d=6)', sublabel: 'Exhaustive fixed depth', value: 244000000000000, displayValue: '~2.4×10¹⁴ (impossible)', tone: 'danger' },
                  { label: 'Alpha–Beta Optimal (Go d=6)', sublabel: 'Requires perfect move ordering', value: 15625000, displayValue: '~1.5×10⁷ (weak eval)', tone: 'warn' },
                  { label: 'Pure MCTS + UCT Rollouts', sublabel: 'Needs ~100k–1M rollouts/move', value: 200000, displayValue: '~2×10⁵ sims', tone: 'purple' },
                  { label: 'AlphaZero PUCT (Neural p+v)', sublabel: 'Strong priors + single-pass v(s)', value: 800, displayValue: '~800 sims (GM!)', tone: 'ok' },
                ]}
                footnote="Neural policy priors + value networks cut required MCTS simulations by 2–3 orders of magnitude over blind UCT rollouts."
              />
              <CheckQuestion
                scenario="An AlphaZero agent plays poorly in self-play: it converges to repeating the exact same deterministic opening every single game and stops discovering stronger tactics."
                prompt="Which AlphaZero mechanism specifically prevents self-play policy collapse, and what does MuZero add when no exact game simulator exists?"
                options={[
                  {
                    id: 'a',
                    label: 'Increase c_puct to ∞ so every leaf is visited equally; MuZero adds Quiescence stand-pat',
                    detail: 'Uniform search forces diversity',
                  },
                  {
                    id: 'b',
                    label: 'Add Dirichlet noise to root priors P(s₀, a) during self-play training (plus temperature sampling); MuZero learns latent dynamics g_θ(s, a) → (r, s\') to run MCTS without rules',
                    detail: 'Root Dirichlet noise forces opening exploration during training while MuZero removes simulator dependence',
                  },
                  {
                    id: 'c',
                    label: 'Switch from PUCT back to pure random UCT rollouts; MuZero learns a Zobrist hash table',
                    detail: 'Rollouts remove neural bias',
                  },
                  {
                    id: 'd',
                    label: 'Apply Alpha–Beta pruning inside PUCT to cut off repeated openings',
                    detail: 'β-cutoffs enforce opening variety',
                  },
                ]}
                correctId="b"
                explanation="Adding Dirichlet noise Dir(α) to the root prior probabilities P(s₀, a) (along with temperature-scaled sampling π ∝ N^(1/τ) for the first ~30 moves) ensures self-play continues testing alternative openings. And MuZero generalizes AlphaZero to unknown environments by learning a latent dynamics model g_θ(s, a) → (r, s')."
              />
            </div>
          ),
          notes: (
            <p>
              With Chapter 7 complete, we move from two-player adversarial trees to{' '}
              <strong>Chapter 8: Automated Planning (STRIPS, PDDL, GraphPlan, Delete-Relaxation &amp; HTNs)</strong>,
              where single or cooperative agents synthesize long-horizon symbolic action plans!
            </p>
          ),
        },
      ],
    },
  ],
};
