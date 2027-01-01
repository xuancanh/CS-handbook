import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function InfluenceDiagramSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Influence Diagram showing Chance nodes (ovals), Decision nodes (rectangles), and Utility node (diamond)"
    >
      <defs>
        <marker id="idArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
        <marker id="idDash" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Chance: Weather */}
      <ellipse cx="140" cy="68" rx="76" ry="30" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="140" y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Weather (W)</text>
      <text x="140" y="80" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Chance Node (Oval)</text>

      {/* Chance: Forecast */}
      <ellipse cx="140" cy="168" rx="76" ry="30" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="140" y="164" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Forecast (F)</text>
      <text x="140" y="180" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Observed before decision</text>

      {/* Decision: Umbrella / Route */}
      <rect x="325" y="138" width="166" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="408" y="163" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">Action (A)</text>
      <text x="408" y="181" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Decision Node (Rect)</text>

      {/* Utility: Payoff */}
      <polygon
        points="650,55 765,115 650,175 535,115"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="2"
      />
      <text x="650" y="111" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Utility U(W, A)</text>
      <text x="650" y="128" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">Diamond (No Children)</text>

      {/* Edges */}
      <line x1="140" y1="98" x2="140" y2="136" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#idArrow)" />
      <line x1="216" y1="168" x2="323" y2="168" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="5 3" markerEnd="url(#idDash)" />
      <text x="270" y="159" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">info edge</text>
      <line x1="215" y1="72" x2="555" y2="108" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#idArrow)" />
      <line x1="491" y1="160" x2="560" y2="128" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#idArrow)" />
    </svg>
  );
}

function DoSurgerySvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Observing P(Y|X=x) versus Intervening P(Y|do(X=x)) via Pearl Graph Surgery"
    >
      <defs>
        <marker id="doArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
        <marker id="doBackdoor" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Observation */}
      <rect x="14" y="14" width="376" height="196" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="202" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        1. Conditioning: P(Rain | Sprinkler = T)
      </text>
      <text x="202" y="55" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Passive observation leaks info BACKWARD up S ← C → R
      </text>

      <rect x="142" y="70" width="120" height="34" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="202" y="91" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Cloudy (C)</text>

      <rect x="38" y="138" width="132" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="104" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Sprinkler = T (obs)</text>

      <rect x="234" y="138" width="132" height="36" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="300" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Rain (R)</text>

      <line x1="170" y1="104" x2="122" y2="136" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#doBackdoor)" />
      <line x1="234" y1="104" x2="282" y2="136" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#doBackdoor)" />
      <text x="202" y="196" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        P(R=T | S=T) = 0.30 (drops from 0.50!)
      </text>

      {/* Right: Intervention */}
      <rect x="410" y="14" width="376" height="196" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="598" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        2. Intervention: P(Rain | do(Sprinkler = T))
      </text>
      <text x="598" y="55" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Graph surgery deletes incoming arrows into S!
      </text>

      <rect x="538" y="70" width="120" height="34" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="598" y="91" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Cloudy (C)</text>

      <rect x="434" y="138" width="132" height="36" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="500" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">do(Sprinkler = T)</text>

      <rect x="630" y="138" width="132" height="36" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="696" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Rain (R)</text>

      <line x1="566" y1="104" x2="518" y2="136" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.45" />
      <text x="528" y="122" fontSize="10.5" fontWeight="700" fill="var(--danger)">✂ severed</text>
      <line x1="630" y1="104" x2="678" y2="136" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#doArrow)" />
      <text x="598" y="196" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        P(R=T | do(S=T)) = P(R=T) = 0.50!
      </text>
    </svg>
  );
}

export const decisionTheoryAndCausalityTopic: Topic = {
  id: 'decision-theory-and-causality',
  number: '9.3',
  title: 'Decision Theory, VPI & Causal Interventions',
  summary:
    'Combine Bayesian belief updates with utilities via Influence Diagrams and Value of Perfect Information (VPI), then separate passive conditioning P(Y|X) from active intervention P(Y|do(X)).',
  status: 'ready',
  sections: [
    {
      id: 'influence-diagrams-and-vpi',
      number: '9.3.1',
      title: 'Influence Diagrams, MEU & Value of Perfect Information (VPI)',
      depth: 'mechanism',
      summary:
        'Extend Bayesian Networks with Decision and Utility nodes, maximize Expected Utility, and price information before buying sensors or tests.',
      prerequisites: ['Topics 9.1–9.2 (Bayesian Posteriors)'],
      terms: ['Influence Diagram', 'Expected Utility', 'MEU', 'VPI', 'information edge'],
      slides: [
        {
          id: 'influence-diagram-primer',
          title: 'From Beliefs to Rational Actions: Influence Diagrams',
          subtitle: 'Probability alone never picks an action — you must combine posterior beliefs with numeric Preferences (Utility).',
          tag: 'Decision Theory',
          fragments: 2,
          takeaway: 'An Influence Diagram augments a Bayesian Network with Decision rectangles and a Utility diamond; a rational agent chooses the action maximizing Expected Utility (MEU).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <InfluenceDiagramSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title">Three Node Shapes</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Chance Node (Oval):</strong> Uncertain world variable with a CPT (e.g., Weather, Forecast).</li>
                      <li><strong>Decision Node (Rectangle):</strong> Action chosen directly by the agent (e.g., Pack Umbrella). Incoming dashed <strong>information edges</strong> show what is observed before deciding.</li>
                      <li><strong>Utility Node (Diamond):</strong> Scalar payoff <MathFormula tex="U(\text{Parents})" /> measuring outcome desirability.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Expected Utility &amp; MEU Principle
                    </div>
                    <MathFormula
                      tex="EU(a \mid e) = \sum_{s} P(s \mid e, a)\, U(s, a)"
                      display
                    />
                    <MathFormula
                      tex="MEU(e) = \max_{a \in A}\, EU(a \mid e)"
                      display
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Here <MathFormula tex="e" /> is current evidence, <MathFormula tex="a" /> is a candidate action,
                      and <MathFormula tex="s" /> ranges over uncertain outcome states.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Influence Diagram', 'EU', 'MEU'],
          notes: (
            <>
              <p>
                Notice the dashed <strong>information edge</strong> <MathFormula tex="F \dashrightarrow A" /> in the
                diagram: it does not represent a probabilistic CPT — it declares a <em>timeline</em> constraint that the
                agent gets to read the Forecast <MathFormula tex="F" /> before locking in Action <MathFormula tex="A" />.
              </p>
              <p>
                What if you can pay money or latency to acquire <em>more</em> information before choosing <MathFormula tex="A" />?
                That is the exact question <strong>Value of Perfect Information (VPI)</strong> answers.
              </p>
            </>
          ),
        },
        {
          id: 'vpi-worked-derivation',
          title: 'Worked Example: Pricing a Sensor With Value of Perfect Information (VPI)',
          subtitle: 'Should an autonomous survey company pay $5 for a seismic test before deciding where to drill?',
          tag: 'Worked Calculation',
          takeaway: 'VPI(E | e) = (∑_j P(E=j | e) · MEU(e, E=j)) − MEU(e) is always non-negative (≥ 0) because extra information can never force a worse decision.',
          visual: (
            <Derivation
              title="Exact VPI Calculation: Drill Site vs. Safe Lease"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define actions, priors, and utilities',
                  tex: 'P(\\text{Oil}=T)=0.30,\\quad U(\\text{Drill}, T)=\\$100,\\quad U(\\text{Drill}, F)=-\\$20,\\quad U(\\text{Lease})=\\$15',
                  note: 'Safe action Lease always earns $15 regardless of underground oil.',
                },
                {
                  label: 'Compute MEU WITHOUT any seismic test',
                  tex: 'EU(\\text{Drill}) = 0.30(100) + 0.70(-20) = \\$16 > EU(\\text{Lease}) = \\$15 \\implies MEU(\\emptyset) = \\$16',
                  note: 'Without testing, the agent drills blindly and expects $16.',
                },
                {
                  label: 'Compute conditional MEU AFTER observing exact Oil ∈ {T, F}',
                  tex: 'MEU(T) = \\max(100, 15) = \\$100,\\qquad MEU(F) = \\max(-20, 15) = \\$15',
                  note: 'With perfect knowledge, you drill when Oil=T and safely lease when Oil=F!',
                },
                {
                  label: 'Take expectation over test outcomes and subtract baseline MEU',
                  tex: 'VPI(\\text{Oil}) = \\big[0.30(100) + 0.70(15)\\big] - 16 = 40.50 - 16 = \\$24.50',
                  note: 'Because $24.50 > $5 test fee, buying the seismic test is strictly profitable!',
                },
              ]}
            />
          ),
          terms: ['VPI', 'expected utility of information', 'non-negativity of VPI'],
          notes: (
            <>
              <p>
                Walk through the 4 steps above. Notice a subtle trap: people often compute{' '}
                <MathFormula tex="100 - 16 = \$84" /> assuming the test says Oil=T. No! Before running the test, you
                must average over all possible outcomes weighted by their predictive probabilities{' '}
                <MathFormula tex="P(E=j \mid e)" />.
              </p>
              <Callout kind="invariant" title="Theorem: VPI Is Always Non-Negative">
                By Jensen’s inequality (<MathFormula tex="\mathbb{E}[\max_a f] \ge \max_a \mathbb{E}[f]" />),{' '}
                <MathFormula tex="\mathrm{VPI}(E \mid e) \ge 0" /> always holds — you can always ignore an
                uninformative sensor! VPI equals 0 iff the optimal action <MathFormula tex="a^*" /> stays identical under
                every possible sensor reading.
              </Callout>
            </>
          ),
        },
        {
          id: 'vpi-check-1',
          title: 'Retrieval Check: Zero-Value Information',
          subtitle: 'When is a perfectly accurate test worth $0?',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="Suppose a diagnostic blood test perfectly reveals disease D (100% accuracy). Regardless of whether D=T or D=F, the safest treatment T₁ still maximizes expected utility over T₂. What is VPI(D)?"
              scenario="argmax_a EU(a | D=T) = T₁ AND argmax_a EU(a | D=F) = T₁"
              options={[
                { id: 'a', label: 'Negative, because running the test wastes time' },
                { id: 'b', label: 'Zero ($0), because the optimal action never changes across any test outcome' },
                { id: 'c', label: 'Positive, because uncertainty (entropy) always decreases' },
                { id: 'd', label: 'Equal to EU(T₁ | D=T) − EU(T₁ | D=F)' },
              ]}
              correctId="b"
              explanation="When the same action T₁ is optimal for every outcome of D, ∑_d P(d) MEU(d) = ∑_d P(d) EU(T₁ | d) = EU(T₁) = MEU(∅), so VPI(D) = 0! Information only has decision value when it can change what you do."
            />
          ),
          terms: ['VPI = 0', 'decision-relevant information'],
          notes: (
            <p>
              This insight saves huge sensor and compute budgets in autonomous systems: never pay to disambiguate a
              latent variable if every branch selects the exact same control action anyway!
            </p>
          ),
        },
      ],
    },
    {
      id: 'causal-do-vs-observation',
      number: '9.3.2',
      title: 'Causal Interventions do(X) vs. Conditioning',
      depth: 'sota',
      summary:
        'Distinguish passive seeing P(Y|X=x) from active doing P(Y|do(X=x)), apply Pearl’s Graph Surgery & Backdoor Adjustment, and resolve Simpson’s Paradox.',
      prerequisites: ['Topic 9.1 (d-Separation & Forks)'],
      terms: ['do-calculus', 'graph surgery', 'truncated factorization', 'backdoor adjustment', 'Simpson paradox', 'confounder'],
      slides: [
        {
          id: 'seeing-vs-doing-svg',
          title: 'Seeing vs. Doing: Why P(Y | X) ≠ P(Y | do(X))',
          subtitle: 'Seeing a barometer drop predicts a storm; gluing the barometer needle down will never stop the rain.',
          tag: 'Causal Reasoning',
          takeaway: 'Conditioning on X=x updates beliefs backward through confounders (forks); intervening do(X=x) performs graph surgery, deleting all incoming arrows into X.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <DoSurgerySvg />
              <div
                className="panel-box"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}
              >
                <div style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Truncated Factorization (Pearl)</div>
                  <MathFormula
                    tex="P(v \mid \mathrm{do}(X{=}x)) = \prod_{V_i \neq X} P\big(v_i \mid \mathrm{pa}(V_i)\big)\Big|_{X=x}"
                    display
                  />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Backdoor Adjustment Formula</div>
                  <MathFormula
                    tex="P(Y \mid \mathrm{do}(X{=}x)) = \sum_z P(Y \mid X{=}x, Z{=}z)\, P(Z{=}z)"
                    display
                  />
                </div>
              </div>
            </div>
          ),
          terms: ['do(X)', 'graph surgery', 'truncated factorization', 'backdoor adjustment'],
          notes: (
            <>
              <p>
                Look at the two sides of the diagram:
              </p>
              <ul>
                <li>
                  <strong>Left (Conditioning <MathFormula tex="P(R \mid S=T)" />):</strong> You observe the sprinkler
                  running. Because sprinklers rarely turn on when it is cloudy (<MathFormula tex="S \leftarrow C \to R" />),
                  seeing <MathFormula tex="S=T" /> tells you <MathFormula tex="C=F" /> is likely, lowering{' '}
                  <MathFormula tex="P(R=T)" /> from <strong>50% to 30%</strong>.
                </li>
                <li>
                  <strong>Right (Intervention <MathFormula tex="P(R \mid \text{do}(S=T))" />):</strong> You walk out
                  and manually flip the sprinkler valve ON! Your action overrides Cloudy’s influence on{' '}
                  <MathFormula tex="S" />, deleting the edge <MathFormula tex="C \to S" />. Now{' '}
                  <MathFormula tex="S" /> is d-separated from <MathFormula tex="C" /> and <MathFormula tex="R" />, so{' '}
                  <MathFormula tex="P(R=T \mid \text{do}(S=T)) = 0.50" /> — turning on your lawn sprinkler never
                  changes the weather!
                </li>
              </ul>
              <p>
                In the <strong>Backdoor Adjustment</strong> equation above, <MathFormula tex="Z" /> is any set of
                variables that blocks every backdoor path (path entering <MathFormula tex="X" /> through an incoming
                arrow) without containing any descendant of <MathFormula tex="X" />.
              </p>
            </>
          ),
        },
        {
          id: 'simpsons-paradox-example',
          title: 'Worked Example: Resolving Simpson’s Paradox With Causal Graphs',
          subtitle: 'The exact same dataset proves Drug B is better AND Drug A is better — depending on the causal arrow!',
          tag: 'Paradox Resolution',
          takeaway: 'Aggregate statistics invert true treatment effects whenever a confounder (like Severity) drives both treatment assignment and recovery; only the causal DAG tells you whether to stratify or aggregate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--purple)',
                  padding: '0.55rem 0.85rem',
                  fontSize: '0.83rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--purple)' }}>Worked Numbers (350 + 350 Patients):</strong> Doctors give
                aggressive <strong>Drug B</strong> mostly to severe cases and gentle <strong>Drug A</strong> mostly to
                mild cases (<MathFormula tex="\text{Severity} \to \text{Drug}" /> and{' '}
                <MathFormula tex="\text{Severity} \to \text{Recovery}" />).
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Stratified by Severity (Causal Truth)</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row">
                      <span>Mild cases — Drug A</span>
                      <span className="mono">81 / 87 = 93.1%</span>
                    </div>
                    <div className="kv-row">
                      <span>Mild cases — Drug B</span>
                      <strong className="mono" style={{ color: 'var(--warn)' }}>234 / 270 = 86.7%</strong>
                    </div>
                    <div className="kv-row">
                      <span>Severe cases — Drug A</span>
                      <span className="mono">192 / 263 = 73.0%</span>
                    </div>
                    <div className="kv-row">
                      <span>Severe cases — Drug B</span>
                      <span className="mono">55 / 80 = 68.8%</span>
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Pooled Aggregate (Reverses Winner!)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row">
                      <span>Drug A overall</span>
                      <span className="mono">273 / 350 = 78.0%</span>
                    </div>
                    <div className="kv-row">
                      <span>Drug B overall</span>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>289 / 350 = 82.6% (looks better!)</strong>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                    Backdoor adjustment over Severity <MathFormula tex="Z" /> (<MathFormula tex="P(\text{Mild})=0.51, P(\text{Severe})=0.49" />):
                    Drug A wins <strong>83.2% vs. 77.9%</strong>!
                  </div>
                </div>
              </div>

              <Callout kind="research" title="2024–2026 Frontier: Causal World Models & RL">
                Modern agentic systems pair Pearl’s structural causal models (SCMs) with LLM/world-model policy evaluation
                to prevent <strong>confounding bias in offline logs</strong> (e.g., logging policies that only show
                recommendations to active users), ensuring counterfactual policy evaluation estimates{' '}
                <MathFormula tex="P(\text{Reward} \mid \text{do}(\pi_{\text{new}}))" /> rather than observational
                correlation.
              </Callout>
            </div>
          ),
          terms: ['Simpson paradox', 'confounding', 'offline policy evaluation'],
          notes: (
            <>
              <p>
                Look at the exact classic kidney-stone numbers on the canvas:
              </p>
              <ul>
                <li>
                  In <strong>mild cases</strong>, Drug A wins (93.1% &gt; 86.7%).
                </li>
                <li>
                  In <strong>severe cases</strong>, Drug A also wins (73.0% &gt; 68.8%).
                </li>
                <li>
                  Yet when pooled together, Drug B looks better (82.6% &gt; 78.0%) simply because Drug B got most of
                  the easy mild cases (270 of 350) while Drug A got stuck with most of the severe cases (263 of 350)!
                </li>
              </ul>
              <p>
                Should you always stratify on every available variable? <strong>NO!</strong> If a variable{' '}
                <MathFormula tex="M" /> is a <em>mediator</em> (<MathFormula tex="X \to M \to Y" />) or a{' '}
                <em>collider</em> (<MathFormula tex="X \to M \leftarrow Y" />), conditioning on <MathFormula tex="M" />{' '}
                either blocks the true causal effect or opens a spurious collider bias! You must inspect the DAG first.
              </p>
            </>
          ),
        },
        {
          id: 'causality-check-2',
          title: 'Retrieval Check: Choosing the Valid Backdoor Adjustment Set',
          subtitle: 'Never condition blindly on every covariate in a table!',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="To estimate the causal effect P(Y | do(X)) in a DAG containing: Z → X, Z → Y (confounder), X → M → Y (mediator), and X → K ← Y (collider), which variable(s) should you condition on?"
              scenario="DAG edges: Z → X, Z → Y, X → M → Y, X → K ← Y"
              options={[
                { id: 'a', label: 'Condition on {Z, M, K} (include every available feature)' },
                { id: 'b', label: 'Condition on {K} only' },
                { id: 'c', label: 'Condition on {Z} only — blocking the backdoor confounder while leaving mediator M open and collider K closed' },
                { id: 'd', label: 'Condition on ∅ (empty set)' },
              ]}
              correctId="c"
              explanation="Conditioning on Z blocks the non-causal backdoor path X ← Z → Y. Conditioning on mediator M would erase part of X's causal effect on Y, and conditioning on collider K would open the spurious path X → K ← Y!"
            />
          ),
          terms: ['backdoor criterion', 'mediator bias', 'collider bias'],
          notes: (
            <p>
              This completes Chapter 9! You now know how to factor joint distributions into DAGs, read every
              independence via d-separation, run exact VE and approximate sampling, price sensors with VPI, and separate
              observation from intervention via <MathFormula tex="\mathrm{do}(X)" />.
            </p>
          ),
        },
      ],
    },
  ],
};
