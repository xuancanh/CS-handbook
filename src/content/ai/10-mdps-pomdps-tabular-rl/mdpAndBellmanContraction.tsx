import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';
import { MdpValueIterationBellmanLab } from './labs/MdpValueIterationBellmanLab';

function MdpExpectimaxTreeSvg() {
  return (
    <svg
      viewBox="0 0 800 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="MDP 1-step lookahead tree showing state node, action choice Q-nodes, and stochastic transition chance outcomes"
    >
      <defs>
        <marker id="mdpArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      {/* Root state s */}
      <rect x="315" y="12" width="170" height="40" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="400" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">State s (Value V*(s))</text>
      <text x="400" y="44" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">max over actions a ∈ A</text>

      {/* Action Q-nodes */}
      <circle cx="215" cy="108" r="24" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="215" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">a = ↑</text>
      <text x="215" y="120" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Q(s,↑)</text>

      <circle cx="585" cy="108" r="24" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="585" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">a = →</text>
      <text x="585" y="120" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Q(s,→)</text>

      <line x1="360" y1="52" x2="236" y2="90" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#mdpArr)" />
      <line x1="440" y1="52" x2="564" y2="90" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#mdpArr)" />

      {/* Chance outcomes for a = up */}
      <rect x="24" y="168" width="176" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="112" y="187" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">s₁ (Intended Up)</text>
      <text x="112" y="203" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">P = 0.80 · R + γV(s₁)</text>

      <rect x="218" y="168" width="168" height="46" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="302" y="187" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">s₂ / s₃ (90° Slip)</text>
      <text x="302" y="203" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">P = 0.10 + 0.10</text>

      <line x1="196" y1="126" x2="128" y2="165" stroke="var(--text-secondary)" strokeWidth="1.6" markerEnd="url(#mdpArr)" />
      <line x1="234" y1="126" x2="292" y2="165" stroke="var(--text-secondary)" strokeWidth="1.6" markerEnd="url(#mdpArr)" />

      {/* Chance outcomes for a = right */}
      <rect x="414" y="168" width="168" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="498" y="187" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">s₄ (Intended Right)</text>
      <text x="498" y="203" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">P = 0.80 · R + γV(s₄)</text>

      <rect x="600" y="168" width="176" height="46" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="688" y="187" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">s₅ (Slip Into Hazard!)</text>
      <text x="688" y="203" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">P = 0.10 · R=-1.0</text>

      <line x1="566" y1="126" x2="508" y2="165" stroke="var(--text-secondary)" strokeWidth="1.6" markerEnd="url(#mdpArr)" />
      <line x1="604" y1="126" x2="672" y2="165" stroke="var(--text-secondary)" strokeWidth="1.6" markerEnd="url(#mdpArr)" />
    </svg>
  );
}

function ValueVsPolicyIterSvg() {
  return (
    <svg
      viewBox="0 0 800 180"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Value Iteration (single Bellman optimality sweep) versus Policy Iteration (policy evaluation inner loop plus greedy policy improvement)"
    >
      <defs>
        <marker id="viArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="piArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Value Iteration */}
      <rect x="14" y="14" width="376" height="152" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="202" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Value Iteration (Implicit Policy)
      </text>
      <rect x="34" y="54" width="336" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="202" y="73" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Vₖ₊₁(s) ← max_a ∑_s' P(s'|s,a)[R + γ Vₖ(s')]
      </text>
      <text x="202" y="89" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        One O(|S|²|A|) sweep mixes evaluation + max improvement
      </text>
      <text x="202" y="124" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Cheap per sweep, many sweeps when γ → 1.
      </text>
      <text x="202" y="144" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Extract greedy π* once at the end!
      </text>

      {/* Right: Policy Iteration */}
      <rect x="410" y="14" width="376" height="152" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="598" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Policy Iteration (Alternating Exact Loops)
      </text>
      <rect x="428" y="56" width="154" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="505" y="77" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">1. Policy Eval</text>
      <text x="505" y="94" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Solve V^π = T^π V^π</text>

      <rect x="614" y="56" width="154" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="691" y="77" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">2. Policy Improve</text>
      <text x="691" y="94" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">π' ← argmax Q^π</text>

      <line x1="582" y1="74" x2="612" y2="74" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#piArr)" />
      <line x1="614" y1="94" x2="584" y2="94" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#piArr)" />

      <text x="598" y="132" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Strictly monotonic improvement until π' = π!
      </text>
      <text x="598" y="149" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Often converges in 3–10 outer iterations.
      </text>
    </svg>
  );
}

const VI_PI_CODE = `def value_iteration(S, A, P, R, gamma=0.9, eps=1e-4):
    V = {s: 0.0 for s in S}
    while True:
        V_next = {}
        delta = 0.0
        for s in S:
            q_vals = [
                sum(P(sp, s, a) * (R(s, a, sp) + gamma * V[sp]) for sp in S)
                for a in A
            ]
            V_next[s] = max(q_vals)
            delta = max(delta, abs(V_next[s] - V[s]))
        V = V_next
        if delta < eps * (1.0 - gamma) / gamma:
            break
    # Extract greedy optimal policy
    pi = {
        s: max(A, key=lambda a: sum(P(sp, s, a) * (R(s, a, sp) + gamma * V[sp]) for sp in S))
        for s in S
    }
    return V, pi`;

export const mdpAndBellmanContractionTopic: Topic = {
  id: 'mdp-and-bellman-contraction',
  number: '10.1',
  title: 'MDPs, Bellman Equations & Contraction Proofs',
  summary:
    'Formalize sequential decision-making under stochastic uncertainty via Markov Decision Processes, derive Bellman Expectation and Optimality equations, prove γ-contraction in L∞ norm, and contrast Value Iteration vs. Policy Iteration.',
  status: 'ready',
  sections: [
    {
      id: 'mdp-tuple-and-returns',
      number: '10.1.1',
      title: 'Markov Decision Processes (S, A, P, R, γ) & Discounted Returns',
      depth: 'concept',
      summary:
        'Move from deterministic pathfinding to stochastic control: define states, actions, transition kernels, rewards, discount factors, policies, and value functions.',
      prerequisites: ['Chapters 2–3 (Search) & Chapter 9 (Conditional Probability)'],
      terms: ['MDP', 'Markov property', 'transition kernel', 'discount factor', 'policy', 'value function', 'Q-value'],
      slides: [
        {
          id: 'mdp-motivation-vocab',
          title: 'Why Deterministic Search Breaks When the Floor Is Slippery',
          subtitle: 'When an action can land in multiple next states with probabilities P(s′ | s, a), an agent needs a reactive policy π(s), not a rigid open-loop path.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'An MDP (S, A, P, R, γ) replaces fixed action sequences with a state-to-action Policy π(a | s) maximizing expected discounted cumulative reward.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--warn)',
                  padding: '0.6rem 0.85rem',
                  fontSize: '0.84rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--warn)' }}>The Motivating Gap:</strong> In deterministic A* (Ch 2) or
                STRIPS planning (Ch 8), executing <code>MoveNorth</code> always reaches the northern cell. On a real
                warehouse floor or cloud autoscaler, wheels slip (20% sideways) and traffic spikes randomly: a blind
                action sequence fails immediately, so we need a <strong>Policy</strong> telling the agent what to do
                from <em>whichever</em> state <MathFormula tex="s" /> it actually lands in!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title">The 5-Tuple (S, A, P, R, γ)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong><MathFormula tex="S" /> (State Space):</strong> All configurations the agent can occupy (fully observable here).</li>
                      <li><strong><MathFormula tex="A" /> (Action Space):</strong> Control choices available at each state.</li>
                      <li><strong><MathFormula tex="P(s' \mid s, a)" /> (Transition Kernel):</strong> Probability of landing in <MathFormula tex="s'" /> after taking <MathFormula tex="a" /> in <MathFormula tex="s" />.</li>
                      <li><strong><MathFormula tex="R(s, a, s')" /> (Reward):</strong> Immediate scalar feedback for that transition.</li>
                      <li><strong><MathFormula tex="\gamma \in [0, 1)" /> (Discount Factor):</strong> Weights future rewards exponentially less than immediate ones.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Policies &amp; Value Functions
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Policy <MathFormula tex="\pi(a \mid s)" />:</strong> Probability of choosing action <MathFormula tex="a" /> in state <MathFormula tex="s" /> (deterministic policy: <MathFormula tex="a = \pi(s)" />).</li>
                      <li><strong>Return <MathFormula tex="G_t" />:</strong> Total discounted reward from step <MathFormula tex="t" />: <MathFormula tex="G_t = \sum_{k=0}^{\infty} \gamma^k R_{t+k+1}" />.</li>
                      <li><strong>State Value <MathFormula tex="V^\pi(s)" />:</strong> Expected return starting at <MathFormula tex="s" /> and following <MathFormula tex="\pi" /> forever: <MathFormula tex="\mathbb{E}_\pi[G_t \mid S_t = s]" />.</li>
                      <li><strong>Action Value <MathFormula tex="Q^\pi(s, a)" />:</strong> Expected return taking <MathFormula tex="a" /> first, then following <MathFormula tex="\pi" />.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['MDP', 'transition kernel', 'discount factor', 'policy', 'V^pi', 'Q^pi'],
          notes: (
            <>
              <p>
                Notice the <strong>Markov Property</strong> hidden inside <MathFormula tex="P(s' \mid s, a)" />: the
                future depends <em>only</em> on the current state <MathFormula tex="s" /> and action{' '}
                <MathFormula tex="a" />, never on the full history <MathFormula tex="s_0, a_0, \dots, s_{t-1}" />. If
                velocity or battery charge matters for future transitions, you simply pack them into the state vector{' '}
                <MathFormula tex="s" />!
              </p>
              <Callout kind="invariant" title="Why Discount γ ∈ [0, 1)?">
                If rewards are bounded (<MathFormula tex="|R| \le R_{\max}" />) and <MathFormula tex="\gamma < 1" />,
                every infinite-horizon return stays finite: <MathFormula tex="|G_t| \le \frac{R_{\max}}{1 - \gamma}" />.
                Mathematically, <MathFormula tex="\gamma < 1" /> also makes the Bellman operator a strict contraction!
              </Callout>
            </>
          ),
        },
        {
          id: 'mdp-expectimax-diagram',
          title: 'Visualizing the 1-Step MDP Lookahead Tree',
          subtitle: 'Every state branches into agent-controlled Action nodes (max), which then branch into environment-controlled Chance nodes (expectation).',
          tag: 'Visual Model',
          takeaway: 'An MDP alternates deterministic max nodes (your action choice) with stochastic expectation nodes (environment transition probabilities).',
          visual: <MdpExpectimaxTreeSvg />,
          terms: ['lookahead tree', 'Q-node', 'chance node'],
          notes: (
            <>
              <p>
                Walk through the tree from top to bottom:
              </p>
              <ol>
                <li>
                  At the root <strong>State <MathFormula tex="s" /></strong>, the agent chooses between candidate actions{' '}
                  <MathFormula tex="a = \uparrow" /> and <MathFormula tex="a = \rightarrow" />. Because the agent
                  controls <MathFormula tex="a" />, <MathFormula tex="V^*(s)" /> takes the <strong>maximum</strong> over
                  its child Q-nodes.
                </li>
                <li>
                  At a purple <strong>Q-node <MathFormula tex="(s, a)" /></strong>, nature rolls the dice according to{' '}
                  <MathFormula tex="P(s' \mid s, a)" />. Notice that even if <MathFormula tex="\rightarrow" /> heads
                  toward a high-value cell, a 10% sideways slip into a <MathFormula tex="-1.0" /> hazard can lower{' '}
                  <MathFormula tex="Q(s, \rightarrow)" /> below a safer detour!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'mdp-worked-return',
          title: 'Worked Example: Discounted Return & Horizon Sensitivity (γ = 0.5 vs. 0.9)',
          subtitle: 'Compute exact infinite-horizon values on a tiny 2-state battery-robot MDP by hand.',
          tag: 'Worked Calculation',
          takeaway: 'Changing γ shifts an agent from myopic short-term greed (γ = 0.5) to patient long-horizon investment (γ = 0.9).',
          visual: (
            <Derivation
              title="Comparing Two Policies on a 2-State Robot Loop"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define the 2-action deterministic loop from state High',
                  tex: '\\text{Quick}: R=+2 \\text{ every step};\\qquad \\text{Invest}: R=0 \\text{ on step } 0,\\; R=+5 \\text{ every step thereafter}',
                  note: 'Quick pays immediately; Invest sacrifices 1 step (0 reward) to unlock +5/step forever.',
                },
                {
                  label: 'Evaluate both policies at γ = 0.5 (myopic horizon)',
                  tex: 'V^{\\text{Quick}} = \\frac{2}{1 - 0.5} = 4.0,\\qquad V^{\\text{Invest}} = 0 + 0.5\\left(\\frac{5}{1 - 0.5}\\right) = 5.0',
                  note: 'Wait: even at γ=0.5 Invest wins (5.0 > 4.0). What if Invest gave +5 only after 2 setup steps?',
                },
                {
                  label: 'Check 2-step setup delay (R=0, R=0, then +5/step) at γ = 0.5',
                  tex: 'V^{\\text{Invest-2}}_{\\gamma=0.5} = 0 + 0 + 0.5^2\\left(\\frac{5}{0.5}\\right) = 2.5 < V^{\\text{Quick}}_{\\gamma=0.5} = 4.0',
                  note: 'At γ = 0.5, effective horizon 1/(1−γ) = 2 steps: the myopic agent picks Quick!',
                },
                {
                  label: 'Check the exact same 2-step delay at γ = 0.9 (patient horizon)',
                  tex: 'V^{\\text{Quick}}_{\\gamma=0.9} = \\frac{2}{0.1} = 20.0,\\qquad V^{\\text{Invest-2}}_{\\gamma=0.9} = 0.9^2\\left(\\frac{5}{0.1}\\right) = 40.5 > 20.0',
                  note: 'Effective horizon 1/(1−0.9) = 10 steps: Invest-2 earns more than double!',
                },
              ]}
            />
          ),
          terms: ['geometric series', 'effective horizon', 'myopic vs patient'],
          notes: (
            <p>
              A handy rule of thumb for engineering MDPs: <MathFormula tex="\frac{1}{1 - \gamma}" /> is the{' '}
              <strong>effective planning horizon</strong>. At <MathFormula tex="\gamma = 0.9" />, rewards 10 steps away
              still carry <MathFormula tex="0.9^{10} \approx 35\%" /> weight; at <MathFormula tex="\gamma = 0.99" />, the
              horizon stretches to ~100 steps.
            </p>
          ),
        },
        {
          id: 'mdp-check-1',
          title: 'Retrieval Check: Bounded Infinite Sums & γ',
          subtitle: 'Confirm why discounting is mathematically essential for infinite-horizon MDPs.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="In an infinite-horizon MDP where every transition gives reward R ∈ [-2, +5] and discount factor γ = 0.9, what is the tightest universal upper bound on |V^π(s)| for any policy π?"
              scenario="Infinite horizon · |R(s, a, s')| ≤ 5 · γ = 0.9"
              options={[
                { id: 'a', label: '5 / (1 − 0.9) = 50' },
                { id: 'b', label: '5 × 0.9 = 4.5' },
                { id: 'c', label: 'Unbounded (∞) because the horizon is infinite' },
                { id: 'd', label: '5 / 0.9 ≈ 5.56' },
              ]}
              correctId="a"
              explanation="Summing the geometric series ∑_{k=0}^∞ γ^k · 5 = 5 / (1 − γ) = 5 / 0.1 = 50. Whenever γ < 1 and step rewards are bounded, all state and action values remain strictly bounded."
            />
          ),
          terms: ['geometric bound', 'infinite-horizon stability'],
          notes: (
            <p>
              What if an episodic task always reaches a zero-reward absorbing terminal state (like a maze or chess
              game)? Then even <MathFormula tex="\gamma = 1" /> can stay finite — provided every policy is{' '}
              <strong>proper</strong> (reaches termination with probability 1).
            </p>
          ),
        },
      ],
    },
    {
      id: 'bellman-contraction-and-vi-pi',
      number: '10.1.2',
      title: 'Bellman Equations, γ-Contraction & Value vs. Policy Iteration',
      depth: 'mechanism',
      summary:
        'Unpack Bellman Expectation and Optimality operators, prove uniqueness & O(γᵏ) convergence via Banach’s contraction theorem, and explore the interactive 3×4 Gridworld Lab.',
      prerequisites: ['Section 10.1.1 (MDP Tuple & Value Functions)'],
      terms: ['Bellman Expectation', 'Bellman Optimality', 'gamma-contraction', 'Banach fixed point', 'Value Iteration', 'Policy Iteration'],
      slides: [
        {
          id: 'bellman-equations-pair',
          title: 'Bellman Expectation vs. Bellman Optimality Equations',
          subtitle: 'Value functions satisfy self-consistent recursive equations linking today’s value to tomorrow’s discounted value.',
          tag: 'Core Equations',
          takeaway: 'Bellman Expectation is a linear system for a fixed policy π; Bellman Optimality replaces ∑_a π(a|s) with max_a, creating a non-linear fixed-point equation for V*.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Bellman Expectation (Fixed Policy π)
                  </div>
                  <MathFormula
                    tex="V^\pi(s) = \sum_{a \in A} \pi(a \mid s) \sum_{s' \in S} P(s' \mid s, a)\big[R(s, a, s') + \gamma V^\pi(s')\big]"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                    <strong>Linear</strong> in <MathFormula tex="V^\pi" />! Written in matrix form as{' '}
                    <MathFormula tex="V^\pi = R^\pi + \gamma P^\pi V^\pi" />, solved directly by{' '}
                    <MathFormula tex="(I - \gamma P^\pi)^{-1} R^\pi" />.
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Bellman Optimality (Best Policy π*)
                  </div>
                  <MathFormula
                    tex="V^*(s) = \max_{a \in A} \sum_{s' \in S} P(s' \mid s, a)\big[R(s, a, s') + \gamma V^*(s')\big]"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                    <strong>Non-linear</strong> due to <MathFormula tex="\max_a" />! Equivalently,{' '}
                    <MathFormula tex="V^*(s) = \max_a Q^*(s, a)" /> and{' '}
                    <MathFormula tex="\pi^*(s) \in \arg\max_a Q^*(s, a)" />.
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                <strong>Symbol Glossary:</strong> <MathFormula tex="s" /> = current state; <MathFormula tex="a" /> =
                action; <MathFormula tex="s'" /> = next state; <MathFormula tex="P(s'\mid s,a)" /> = transition
                probability; <MathFormula tex="R(s,a,s')" /> = immediate step reward; <MathFormula tex="\gamma \in [0,1)" /> =
                discount factor; <MathFormula tex="V^*(s)" /> = optimal expected return from <MathFormula tex="s" />.
              </div>
            </div>
          ),
          terms: ['Bellman Expectation', 'Bellman Optimality', 'linear system'],
          notes: (
            <>
              <p>
                Notice the huge algorithmic difference between the two boxes: for a fixed policy{' '}
                <MathFormula tex="\pi" />, the Bellman Expectation operator <MathFormula tex="\mathcal{T}^\pi" /> is
                just a matrix-vector equation that you can solve in closed form for small state spaces.
              </p>
              <p>
                Because the Bellman Optimality operator <MathFormula tex="\mathcal{T}^*" /> contains a{' '}
                <MathFormula tex="\max_a" />, we cannot simply invert a matrix to find <MathFormula tex="V^*" />.
                Instead, we iterate <MathFormula tex="V_{k+1} \leftarrow \mathcal{T}^* V_k" /> — and next we prove why
                that iteration is <em>guaranteed</em> to converge to a unique answer!
              </p>
            </>
          ),
        },
        {
          id: 'gamma-contraction-proof',
          title: 'Why Value Iteration Always Converges: The γ-Contraction Proof',
          subtitle: 'Every Bellman backup shrinks the worst-case error between any two value vectors by at least a factor of γ.',
          tag: 'Formal Proof',
          takeaway: 'The Bellman Optimality operator T* is a γ-contraction in the L∞ (max-norm) metric: ||T*U − T*V||∞ ≤ γ ||U − V||∞, guaranteeing a unique fixed point V* and geometric convergence O(γᵏ).',
          visual: (
            <Derivation
              title="4-Step Proof: T* Is a γ-Contraction in L∞ Norm"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define the Bellman Optimality operator T* and L∞ norm',
                  tex: '(\\mathcal{T}^* V)(s) = \\max_{a \\in A} \\sum_{s\'} P(s\' \\mid s, a)\\big[R(s, a, s\') + \\gamma V(s\')\\big],\\quad \\|U - V\\|_\\infty = \\max_s |U(s) - V(s)|',
                  note: 'We want to bound | (T*U)(s) − (T*V)(s) | for an arbitrary state s.',
                },
                {
                  label: 'Pull max outside using |max_a f(a) − max_a g(a)| ≤ max_a |f(a) − g(a)|',
                  tex: '|(\\mathcal{T}^* U)(s) - (\\mathcal{T}^* V)(s)| \\le \\max_{a \\in A} \\left| \\sum_{s\'} P(s\'\\mid s,a)\\,\\gamma\\,[U(s\') - V(s\')] \\right|',
                  note: 'Immediate rewards R(s, a, s′) are identical in both terms and cancel out completely!',
                },
                {
                  label: 'Bound the convex average by the worst-case state difference',
                  tex: '\\le \\max_{a \\in A} \\gamma \\sum_{s\'} P(s\'\\mid s,a)\\, |U(s\') - V(s\')| \\le \\gamma \\|U - V\\|_\\infty \\underbrace{\\sum_{s\'} P(s\'\\mid s,a)}_{= 1}',
                  note: 'Because P(s′|s,a) ≥ 0 sums to 1, the weighted average cannot exceed max_{s′} |U(s′)−V(s′)| = ||U−V||∞.',
                },
                {
                  label: 'Apply Banach Fixed-Point Theorem',
                  tex: '\\|\\mathcal{T}^* U - \\mathcal{T}^* V\\|_\\infty \\le \\gamma \\|U - V\\|_\\infty \\implies \\|V_k - V^*\\|_\\infty \\le \\gamma^k \\|V_0 - V^*\\|_\\infty',
                  note: 'Since γ < 1, T* has a UNIQUE fixed point V* and any starting guess V₀ converges exponentially fast!',
                },
              ]}
            />
          ),
          terms: ['gamma-contraction', 'Banach fixed-point theorem', 'L-infinity norm'],
          notes: (
            <>
              <p>
                Walk through Step 2 and Step 3 slowly — this is one of the cleanest proofs in all of AI:
              </p>
              <ul>
                <li>
                  First, why does <MathFormula tex="|\max_a f(a) - \max_a g(a)| \le \max_a |f(a) - g(a)|" /> hold? Let{' '}
                  <MathFormula tex="a^*" /> maximize <MathFormula tex="f" />; then{' '}
                  <MathFormula tex="\max f - \max g \le f(a^*) - g(a^*) \le \max |f - g|" />, and symmetrically for{' '}
                  <MathFormula tex="\max g - \max f" />!
                </li>
                <li>
                  Second, because <MathFormula tex="R(s, a, s')" /> cancels out, only <MathFormula tex="\gamma [U(s') - V(s')]" />{' '}
                  remains, shrinking the gap by <MathFormula tex="\gamma" /> on every single sweep!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'vi-vs-pi-slide',
          title: 'Value Iteration vs. Policy Iteration: Trade-Offs & Code',
          subtitle: 'Value Iteration takes cheap approximate steps; Policy Iteration solves exact linear systems to jump straight to π*.',
          tag: 'Algorithm Comparison',
          takeaway: 'Value Iteration costs O(|S|²|A|) per sweep; Policy Iteration costs O(|S|³ + |S|²|A|) per outer step but typically finishes in single-digit iterations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ValueVsPolicyIterSvg />
              <CodeWalkthrough
                title="Value Iteration With Exact Contraction Stopping Rule"
                filename="value_iteration.py"
                language="python"
                code={VI_PI_CODE}
                steps={[
                  {
                    title: 'Initialize V(s) = 0 and loop Bellman sweeps',
                    lines: [2, 3, 4, 5, 6],
                    tag: 'Init',
                    explanation: 'Any bounded initial vector V₀ converges; starting at 0 is standard.',
                  },
                  {
                    title: 'Apply Bellman Optimality backup per state',
                    lines: [7, 8, 9, 10, 11, 12],
                    tag: 'Backup',
                    explanation: 'Compute Q(s, a) for every action and update V_next[s] = max_a Q(s, a), tracking the L∞ residual delta.',
                  },
                  {
                    title: 'Stop when residual guarantees ε-optimality',
                    lines: [13, 14, 15],
                    tag: 'Contraction bound',
                    explanation: 'By contraction, ||V_{k+1} − V*||∞ ≤ (γ / (1−γ)) · delta. Stopping at eps*(1−γ)/γ bounds error from V* by ε!',
                  },
                  {
                    title: 'Extract greedy optimal policy π*',
                    lines: [17, 18, 19, 20],
                    tag: 'Extraction',
                    explanation: 'One final argmax_a over Q*(s, a) produces the optimal policy π*.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['Value Iteration', 'Policy Iteration', 'Modified Policy Iteration', 'stopping bound'],
          notes: (
            <>
              <p>
                Notice <strong>Modified Policy Iteration</strong> bridges the two extremes: instead of solving{' '}
                <MathFormula tex="(I - \gamma P^\pi)V^\pi = R^\pi" /> exactly via <MathFormula tex="O(|S|^3)" />{' '}
                Gaussian elimination, it runs just <MathFormula tex="m" /> (e.g., 5–10) cheap iterative evaluation sweeps
                before updating <MathFormula tex="\pi" />!
              </p>
            </>
          ),
        },
        {
          id: 'mdp-interactive-lab',
          title: 'Interactive Lab: 3×4 Stochastic Gridworld & Bellman Contraction',
          subtitle: 'Watch Δₖ / Δₖ₋₁ stay ≤ γ live, inspect Q(s, a) backups on any cell, and test living-reward incentives.',
          tag: 'Interactive Lab',
          visual: <MdpValueIterationBellmanLab />,
          terms: ['Gridworld', 'Bellman residual', 'contraction ratio'],
          notes: (
            <>
              <p>
                Try two experiments in the Value Iteration tab right now:
              </p>
              <ol>
                <li>
                  Click <strong>Step 1 Sweep</strong> repeatedly and watch the top banner verify{' '}
                  <MathFormula tex="\Delta_k / \Delta_{k-1} \le \gamma" /> on every sweep! Click any cell to inspect all
                  4 <MathFormula tex="Q(s, a)" /> values.
                </li>
                <li>
                  Drag <strong>Living Reward R(step)</strong> from <code>-0.04</code> down to <code>-0.30</code> and hit{' '}
                  <strong>Converge (+25)</strong>: because lingering is now painful, cells near the <MathFormula tex="-1.0" />{' '}
                  hazard switch from taking the safe long detour to risking the shortcut!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'mdp-check-2',
          title: 'Retrieval Check: Contraction Residual vs. True Error ||V − V*||∞',
          subtitle: 'Never confuse one-step change ||Vₖ₊₁ − Vₖ||∞ with actual distance to V* when γ is close to 1!',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="Suppose Value Iteration with γ = 0.99 sees a tiny single-sweep change ||V_{k+1} − V_k||∞ = 0.01. What is the tightest guaranteed upper bound on the true remaining error ||V_{k+1} − V*||∞?"
              scenario="γ = 0.99 · single-step Bellman residual Δ = 0.01"
              options={[
                { id: 'a', label: '0.01 (same as the single-step change)' },
                { id: 'b', label: '0.01 × 0.99 = 0.0099' },
                { id: 'c', label: '(0.99 / (1 − 0.99)) × 0.01 = 0.99 (nearly 100× larger than Δ!)' },
                { id: 'd', label: '0.01 / 0.99 ≈ 0.0101' },
              ]}
              correctId="c"
              explanation="By the triangle inequality over future shrinking steps, ||V_{k+1} − V*||∞ ≤ ∑_{i=1}^∞ γ^i Δ = (γ / (1 − γ)) Δ = 99 × 0.01 = 0.99! When γ → 1, stopping just because Δ is small can leave huge cumulative error."
            />
          ),
          terms: ['Bellman residual bound', 'triangle inequality'],
          notes: (
            <p>
              This is a classic production bug when engineers set <code>if delta &lt; 1e-3: break</code> at{' '}
              <MathFormula tex="\gamma = 0.999" />: a residual of <MathFormula tex="10^{-3}" /> still permits up to{' '}
              <MathFormula tex="1.0" /> error from <MathFormula tex="V^*" />!
            </p>
          ),
        },
      ],
    },
  ],
};
