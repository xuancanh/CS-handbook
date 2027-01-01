import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function PomdpBeliefUpdateSvg() {
  return (
    <svg
      viewBox="0 0 800 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="POMDP Bayes Filter cycle: prior belief b(s) predicted forward by P(s'|s,a) then reweighted by observation likelihood O(o|s',a)"
    >
      <defs>
        <marker id="pmArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="16" y="34" width="166" height="140" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="99" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">1. Prior Belief b(s)</text>
      <text x="99" y="78" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">b(Left) = 0.50</text>
      <text x="99" y="96" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">b(Right) = 0.50</text>
      <text x="99" y="130" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Distribution over</text>
      <text x="99" y="145" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">hidden world states</text>

      <line x1="184" y1="104" x2="218" y2="104" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#pmArr)" />
      <text x="201" y="92" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">act a</text>

      <rect x="222" y="34" width="186" height="140" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="315" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">2. Transition Predict</text>
      <text x="315" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        b̂(s') = ∑_s P(s'|s,a) b(s)
      </text>
      <text x="315" y="114" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Propagate uncertainty
      </text>
      <text x="315" y="132" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        forward through action a
      </text>
      <text x="315" y="150" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        (usually spreads belief out)
      </text>

      <line x1="410" y1="104" x2="444" y2="104" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#pmArr)" />
      <text x="427" y="92" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">obs o</text>

      <rect x="448" y="34" width="186" height="140" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="541" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">3. Sensor Reweight</text>
      <text x="541" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        b'(s') ∝ O(o|s',a) · b̂(s')
      </text>
      <text x="541" y="114" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Multiply by likelihood of
      </text>
      <text x="541" y="132" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        noisy observation o
      </text>
      <text x="541" y="150" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        (sharpens belief back!)
      </text>

      <line x1="636" y1="104" x2="668" y2="104" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#pmArr)" />

      <rect x="672" y="34" width="114" height="140" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="729" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">4. New b'(s')</text>
      <text x="729" y="88" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">b'(L) = 0.85</text>
      <text x="729" y="108" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">b'(R) = 0.15</text>
      <text x="729" y="142" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Sufficient</text>
      <text x="729" y="156" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Markov state!</text>
    </svg>
  );
}

export const pomdpsAndBanditsTopic: Topic = {
  id: 'pomdps-and-bandits',
  number: '10.2',
  title: 'POMDPs, Belief-Space PBVI & Multi-Armed Bandits',
  summary:
    'Handle hidden state via Partially Observable MDPs (belief filtering, α-vectors, and Point-Based Value Iteration PBVI), then master exploration vs. exploitation in Multi-Armed Bandits with UCB1 and Thompson Sampling.',
  status: 'ready',
  sections: [
    {
      id: 'pomdp-belief-and-pbvi',
      number: '10.2.1',
      title: 'Partially Observable MDPs (POMDPs) & Point-Based Value Iteration',
      depth: 'internals',
      summary:
        'When sensors are noisy and state s is hidden, lift the problem into a continuous belief-state MDP solved approximately with PBVI.',
      prerequisites: ['Topic 10.1 (MDPs & Bellman Equations)'],
      terms: ['POMDP', 'observation model', 'belief state', 'belief MDP', 'alpha-vector', 'PBVI'],
      slides: [
        {
          id: 'pomdp-motivation-vocab',
          title: 'When the Agent Cannot See Its Exact State: POMDPs',
          subtitle: 'Real robots and medical assistants only receive noisy observations — turning raw observations non-Markovian unless you track a Belief State.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'A POMDP (S, A, P, R, Ω, O, γ) is mathematically equivalent to a fully observable continuous MDP whose states are probability distributions b(s) ∈ Δ(S).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PomdpBeliefUpdateSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title">Two New Components Beyond an MDP</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Observation Space <MathFormula tex="\Omega" />:</strong> Set of possible sensor readings (e.g., noisy radar echo, tiger roar Left/Right).</li>
                      <li><strong>Observation Model <MathFormula tex="O(o \mid s', a)" />:</strong> Probability of observing <MathFormula tex="o" /> after landing in hidden state <MathFormula tex="s'" /> via action <MathFormula tex="a" />.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Belief-Space Bayes Filter Update
                    </div>
                    <MathFormula
                      tex="b'(s') = \frac{O(o \mid s', a) \sum_{s \in S} P(s' \mid s, a)\, b(s)}{P(o \mid b, a)}"
                      display
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Denominator <MathFormula tex="P(o \mid b, a) = \sum_{s'} O(o\mid s',a)\sum_s P(s'\mid s,a)b(s)" /> normalizes <MathFormula tex="b'" /> to sum to 1.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['POMDP', 'observation model', 'belief state', 'Bayes filter'],
          notes: (
            <>
              <p>
                Why can’t an agent just map the <em>latest</em> observation <MathFormula tex="o_t" /> to an action?
                Suppose a hallway robot sees “wall on left and right.” That looks identical in 10 different hallway
                cells! Only the sequence of past actions and readings distinguishes them — and the{' '}
                <strong>belief vector <MathFormula tex="b(s)" /></strong> compresses that entire history losslessly into a
                single probability distribution over <MathFormula tex="S" />.
              </p>
              <p>
                Once you view <MathFormula tex="b" /> as the state, the belief transition{' '}
                <MathFormula tex="P(b' \mid b, a)" /> is 100% Markovian!
              </p>
            </>
          ),
        },
        {
          id: 'pomdp-worked-tiger',
          title: 'Worked Example: Updating Belief in the Classic Tiger Problem',
          subtitle: 'Two doors (Left or Right), a 85%-accurate Listen action, and exact belief computation by hand.',
          tag: 'Worked Calculation',
          takeaway: 'Every Listen action updates the belief posterior via Bayes’ rule; an optimal POMDP agent listens until confidence crosses a threshold before opening a door.',
          visual: (
            <Derivation
              title="Two-Step Belief Filter in the Tiger POMDP"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Specify hidden states, Listen dynamics, and sensor accuracy',
                  tex: 'b_0 = (0.50, 0.50),\\quad P(s\'=s \\mid s, \\text{Listen}) = 1,\\quad O(\\text{RoarL} \\mid \\text{TigerL}) = 0.85,\\; O(\\text{RoarL} \\mid \\text{TigerR}) = 0.15',
                  note: 'Listening does not move the tiger, and produces the true side 85% of the time.',
                },
                {
                  label: 'Step 1: Listen once and hear RoarL',
                  tex: '\\tilde{b}_1(L) = 0.85 \\times 0.50 = 0.425,\\quad \\tilde{b}_1(R) = 0.15 \\times 0.50 = 0.075,\\quad Z_1 = 0.50',
                  note: 'Normalizing by Z₁ = 0.50 yields b₁ = (0.85, 0.15).',
                },
                {
                  label: 'Step 2: Listen a SECOND time and hear RoarL again!',
                  tex: '\\tilde{b}_2(L) = 0.85 \\times 0.85 = 0.7225,\\quad \\tilde{b}_2(R) = 0.15 \\times 0.15 = 0.0225,\\quad Z_2 = 0.7450',
                  note: 'Likelihoods multiply cleanly across independent listens.',
                },
                {
                  label: 'Normalize b₂ to decide whether to open Right door',
                  tex: 'b_2(L) = \\frac{0.7225}{0.7450} \\approx 0.9698,\\qquad b_2(R) \\approx 0.0302',
                  note: 'Two consecutive left roars push tiger-left belief to 97.0% — now safe enough to open the Right door for treasure!',
                },
              ]}
            />
          ),
          terms: ['Tiger POMDP', 'information-gathering action'],
          notes: (
            <p>
              Notice how a POMDP naturally discovers <strong>information-gathering actions</strong> (like Listening
              twice before acting): Value Iteration in belief space balances the small cost of Listening (-1) against
              avoiding the catastrophic penalty (-100) of opening the tiger’s door prematurely!
            </p>
          ),
        },
        {
          id: 'pomdp-pbvi-alpha',
          title: 'Solving Continuous Belief Spaces: α-Vectors & PBVI',
          subtitle: 'Exact POMDP backups grow doubly exponentially in |Ω|; Point-Based Value Iteration (PBVI) keeps only a finite set of reachable beliefs.',
          tag: 'Internals & Scaling',
          takeaway: 'Finite-horizon POMDP value functions are Piecewise-Linear and Convex (PWLC), represented as a max over α-vectors V(b) = max_α (α · b); PBVI backs up only a sampled belief set B.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">PWLC Value Function via α-Vectors</div>
                  <MathFormula tex="V(b) = \max_{\alpha \in \Gamma} \sum_{s \in S} \alpha(s)\, b(s) = \max_{\alpha \in \Gamma} (\alpha \cdot b)" display />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Each <MathFormula tex="\alpha" />-vector corresponds to a fixed conditional plan tree: its dot
                    product with belief <MathFormula tex="b" /> is its expected return! Taking the upper envelope over
                    plans keeps <MathFormula tex="V(b)" /> convex (certain beliefs have higher value than uncertain
                    50/50 mixtures).
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Why Exact Fails &amp; How PBVI Scales
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li><strong>Exact VI Explosion:</strong> <MathFormula tex="|\Gamma_{t+1}| = O(|A| \cdot |\Gamma_t|^{|\Omega|})" /> — intractable beyond ~10 states!</li>
                    <li><strong>PBVI (Pineau et al.):</strong> Sample a finite set of reachable belief points <MathFormula tex="B = \{b_1, \dots, b_m\}" /> by simulating trajectories.</li>
                    <li><strong>One α per belief:</strong> Compute only the single winning <MathFormula tex="\alpha" />-vector at each <MathFormula tex="b_i \in B" />, keeping <MathFormula tex="|\Gamma| \le |B|" /> forever!</li>
                    <li><strong>SARSOP:</strong> Further focuses samples strictly near the <em>optimally</em> reachable belief space.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          terms: ['PWLC', 'alpha-vector', 'PBVI', 'SARSOP'],
          notes: (
            <>
              <p>
                Why is convexity of <MathFormula tex="V(b)" /> so intuitive? Imagine <MathFormula tex="b = (0.5, 0.5)" />{' '}
                (total ignorance) vs. knowing for sure whether the tiger is Left <MathFormula tex="(1, 0)" /> or Right{' '}
                <MathFormula tex="(0, 1)" />. Your value is always lowest at the muddled middle and highest at the
                confident corners — that U-shaped bowl is convexity!
              </p>
              <Callout kind="production" title="Online POMDP Solvers: POMCP & DESPOT">
                For huge state spaces (<MathFormula tex="|S| > 10^6" />), offline PBVI still struggles to precompute{' '}
                <MathFormula tex="\alpha" />-vectors. Production robotics instead runs <strong>online Monte Carlo tree
                search in belief space</strong> (<code>POMCP</code> / <code>DESPOT</code>), representing <MathFormula tex="b" />{' '}
                with particle filters and expanding only the current belief’s lookahead tree.
              </Callout>
            </>
          ),
        },
        {
          id: 'pomdp-check-1',
          title: 'Retrieval Check: Why Belief States Restore Markovianity',
          subtitle: 'Verify the exact structural property that lets us solve POMDPs with Bellman backups.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="Why can an optimal POMDP agent discard its raw observation-action history (a₀, o₁, a₁, o₂, ..., oₜ) once it maintains the exact Bayes belief vector bₜ(s)?"
              scenario="Hidden state sₜ ∈ S · exact Bayes filter belief bₜ(s) = P(Sₜ = s | historyₜ)"
              options={[
                { id: 'a', label: 'Because POMDPs assume observations are always deterministic' },
                { id: 'b', label: 'Because bₜ(s) guarantees the agent knows its exact physical state with probability 1' },
                { id: 'c', label: 'Because bₜ(s) only stores the most recent observation oₜ' },
                { id: 'd', label: 'Because bₜ(s) is a sufficient statistic of the entire history — future observation probabilities and expected rewards depend only on (bₜ, aₜ)' },
              ]}
              correctId="d"
              explanation="bₜ(s) = P(Sₜ = s | a₀, o₁, ..., oₜ) is a sufficient statistic for the entire past history: the next belief b_{t+1} and expected immediate reward ∑_s bₜ(s) R(s, a) depend solely on bₜ, aₜ, and o_{t+1}."
            />
          ),
          terms: ['sufficient statistic', 'belief Markov property'],
          notes: (
            <p>
              That sufficient-statistic theorem is why POMDPs are strictly harder than MDPs in computation, yet share
              the exact same Bellman contraction geometry once lifted into belief space!
            </p>
          ),
        },
      ],
    },
    {
      id: 'multi-armed-bandits',
      number: '10.2.2',
      title: 'Multi-Armed Bandits: UCB1 & Thompson Sampling',
      depth: 'mechanism',
      summary:
        'Isolate the pure exploration-exploitation dilemma in 1-state stochastic bandits, derive UCB1 from Hoeffding concentration bounds, and contrast it with Bayesian Thompson Sampling.',
      prerequisites: ['Basic expectation & probability'],
      terms: ['Multi-Armed Bandit', 'regret', 'UCB1', 'Hoeffding bound', 'Thompson Sampling', 'contextual bandit'],
      slides: [
        {
          id: 'bandit-ucb-ts-primer',
          title: 'The Pure Exploration–Exploitation Trade-Off: UCB1 vs. Thompson Sampling',
          subtitle: 'Before pulling arms in a full multi-state MDP, master optimal exploration in a single state with K unknown reward arms.',
          tag: 'Mechanism & Bounds',
          fragments: 2,
          takeaway: 'Pure greedy locks onto unlucky arms (linear O(T) regret); UCB1 and Thompson Sampling balance empirical reward with uncertainty bonus to achieve logarithmic O(K ln T) regret.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.55rem 0.85rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Cumulative Regret:</strong> If the best arm has true mean{' '}
                <MathFormula tex="\mu^*" /> and at step <MathFormula tex="t" /> you pull arm <MathFormula tex="A_t" />{' '}
                with mean <MathFormula tex="\mu_{A_t}" />, total regret after <MathFormula tex="T" /> pulls is{' '}
                <MathFormula tex="\mathrm{Regret}(T) = \sum_{t=1}^T (\mu^* - \mu_{A_t})" />.
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. UCB1 (Optimism Under Uncertainty)
                    </div>
                    <MathFormula
                      tex="A_t = \arg\max_{a} \left[ \hat{\mu}_a + \sqrt{\frac{2 \ln t}{N_t(a)}} \right]"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <MathFormula tex="\hat{\mu}_a" /> = sample mean reward of arm <MathFormula tex="a" />;{' '}
                      <MathFormula tex="N_t(a)" /> = times arm <MathFormula tex="a" /> was pulled so far;{' '}
                      <MathFormula tex="t" /> = total steps. Derived from <strong>Hoeffding’s inequality</strong>: the
                      square-root term is an upper confidence radius that shrinks as <MathFormula tex="N_t(a)" /> grows!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Thompson Sampling (Bayesian Posterior)
                    </div>
                    <MathFormula
                      tex="\tilde{\theta}_a \sim \mathrm{Beta}(\alpha_a,\, \beta_a), \qquad A_t = \arg\max_a \tilde{\theta}_a"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Maintain a Beta posterior for each Bernoulli arm (<MathFormula tex="\alpha_a = \text{wins} + 1" />,{' '}
                      <MathFormula tex="\beta_a = \text{losses} + 1" />). Draw one random sample{' '}
                      <MathFormula tex="\tilde{\theta}_a" /> per arm and pull the highest sample: arms with high
                      uncertainty automatically have wide posteriors and occasionally sample above the leader!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Regret', 'UCB1', 'Hoeffding inequality', 'Thompson Sampling', 'Beta posterior'],
          notes: (
            <>
              <p>
                Why do both UCB1 and Thompson Sampling crush constant <MathFormula tex="\epsilon" />-greedy? Because
                constant <MathFormula tex="\epsilon" />-greedy keeps wasting fraction <MathFormula tex="\epsilon" /> of
                pulls on obviously terrible arms forever, suffering <strong>linear regret <MathFormula tex="\Omega(T)" /></strong>!
              </p>
              <p>
                By contrast, UCB1 only pulls a suboptimal arm <MathFormula tex="a" /> with gap{' '}
                <MathFormula tex="\Delta_a = \mu^* - \mu_a" /> roughly <MathFormula tex="O(\frac{\ln T}{\Delta_a^2})" />{' '}
                times, hitting the fundamental Lai–Robbins <strong>logarithmic regret lower bound</strong>{' '}
                <MathFormula tex="O(\sum_a \frac{\ln T}{\Delta_a})" />!
              </p>
            </>
          ),
        },
        {
          id: 'bandit-regret-and-triage',
          title: 'Regret Scaling & Production Bandit Engineering',
          subtitle: 'Compare cumulative regret at T = 10,000 and diagnose real-world delayed-feedback & non-stationarity traps.',
          tag: 'Production Triage',
          takeaway: 'Thompson Sampling excels under delayed batch updates because stochastic sampling avoids locking all concurrent workers onto one deterministic UCB winner.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Typical Cumulative Regret After T = 10,000 Pulls (10-Arm Bernoulli Bandit)"
                defaultScale="log"
                items={[
                  { label: 'Greedy (ε = 0)', sublabel: 'O(T) — locks onto lucky bad arm', value: 1450, displayValue: '~1,450 regret', tone: 'danger' },
                  { label: 'Constant ε-greedy (ε = 0.1)', sublabel: 'O(T) — wastes 10% pulls forever', value: 380, displayValue: '~380 regret', tone: 'warn' },
                  { label: 'UCB1 (c = √2)', sublabel: 'O(K ln T) — deterministic confidence bound', value: 78, displayValue: '~78 regret', tone: 'accent' },
                  { label: 'Thompson Sampling (Beta)', sublabel: 'O(K ln T) — optimal empirical constants', value: 42, displayValue: '~42 regret', tone: 'ok' },
                ]}
                footnote="Representative regret magnitudes on a 10-arm Bernoulli testbed; Thompson Sampling often beats UCB1 constants in practice."
              />

              <Callout kind="production" title="Batch Parallelism & Contextual Bandits">
                In web routing or batched LLM evaluation, 1,000 requests arrive <em>before</em> any reward labels return.
                Deterministic <strong>UCB1</strong> sends all 1,000 requests to the exact same arm!{' '}
                <strong>Thompson Sampling</strong> naturally diversifies the batch across plausible arms because every
                request draws a fresh sample <MathFormula tex="\tilde{\theta}_a" />. When user/query context{' '}
                <MathFormula tex="x_t" /> matters, <strong>LinUCB</strong> / neural contextual bandits generalize this
                using ridge regression confidence ellipsoids.
              </Callout>
            </div>
          ),
          terms: ['delayed feedback', 'batch diversity', 'LinUCB', 'contextual bandit'],
          notes: (
            <p>
              Watch out for <strong>non-stationary rewards</strong> in production (e.g., user preferences drift over
              weeks): vanilla UCB1 and Beta Thompson Sampling accumulate counts <MathFormula tex="N_t(a) \to \infty" />{' '}
              and stop adapting! Fix this using <strong>Sliding-Window UCB</strong> or{' '}
              <strong>Discounted Thompson Sampling</strong> (multiplying <MathFormula tex="\alpha, \beta" /> by{' '}
              <MathFormula tex="\lambda \in (0.9, 0.999)" /> each period).
            </p>
          ),
        },
        {
          id: 'bandit-check-2',
          title: 'Retrieval Check: UCB1 vs. Thompson Sampling Under Batched Serving',
          subtitle: 'Apply exploration theory to concurrent production traffic.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="You run an A/B/C prompt-routing service serving 500 concurrent requests per second, and reward metrics arrive in a 10-minute delayed batch. Why does Thompson Sampling avoid the collapse that hits standard UCB1?"
              scenario="500 req/s concurrent traffic · 10-minute delayed reward updates"
              options={[
                { id: 'a', label: 'Thompson Sampling has O(1) total regret whereas UCB1 has O(T) regret' },
                { id: 'b', label: 'Each request draws an independent posterior sample θ̃ₐ, automatically spreading concurrent traffic proportionally across plausible arms while waiting for the batch update, whereas UCB1 deterministically routes 100% of the batch to one arm' },
                { id: 'c', label: 'UCB1 cannot work with Bernoulli 0/1 rewards' },
                { id: 'd', label: 'Thompson Sampling ignores prior counts Nₜ(a) completely' },
              ]}
              correctId="b"
              explanation="Between 10-minute batch updates, N_t(a) and μ̂_a stay frozen, so deterministic UCB1 picks the exact same argmax arm for all 300,000 requests! Thompson Sampling draws fresh posterior samples per request, matching probability-matching diversity across the batch."
            />
          ),
          terms: ['probability matching', 'batched bandits'],
          notes: (
            <p>
              Next, in Topic 10.3, we combine Bellman backups with trial-and-error sampling when the transition model{' '}
              <MathFormula tex="P(s'\mid s,a)" /> and reward <MathFormula tex="R" /> are unknown: Tabular RL!
            </p>
          ),
        },
      ],
    },
  ],
};
