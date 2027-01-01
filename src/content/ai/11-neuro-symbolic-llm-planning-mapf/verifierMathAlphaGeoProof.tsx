import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function AlphaGeoProofSvg() {
  return (
    <svg
      viewBox="0 0 800 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of AlphaGeometry (Neural Auxiliary Construction LM plus Symbolic DD+AR Deduction) and AlphaProof (Autoformalizer plus AlphaZero MCTS over Lean 4 Kernel)"
    >
      <defs>
        <marker id="agArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="apArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: AlphaGeometry */}
      <rect x="14" y="14" width="376" height="202" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="202" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        AlphaGeometry (2024): Olympiad Geometry
      </text>

      <rect x="32" y="54" width="154" height="60" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="109" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Neural LM (Creative)</text>
      <text x="109" y="93" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">Proposes 1 auxiliary</text>
      <text x="109" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">construct midpoint M</text>

      <rect x="218" y="54" width="154" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="295" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Symbolic DD+AR</text>
      <text x="295" y="93" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">Forward-chains ALL</text>
      <text x="295" y="106" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">angle &amp; ratio facts</text>

      <line x1="186" y1="76" x2="216" y2="76" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#agArr)" />
      <line x1="216" y1="98" x2="188" y2="98" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#agArr)" />

      <rect x="32" y="130" width="340" height="70" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="202" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Training Flywheel: 100M Synthetic Proofs!
      </text>
      <text x="202" y="167" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Sample random diagram → run DD+AR forward → traceback
      </text>
      <text x="202" y="182" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        minimal premises &amp; auxiliary points (ZERO human proofs!)
      </text>

      {/* Right: AlphaProof */}
      <rect x="410" y="14" width="376" height="202" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="598" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        AlphaProof (2024): General IMO Theorems
      </text>

      <rect x="428" y="54" width="154" height="60" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="505" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">AlphaZero MCTS</text>
      <text x="505" y="93" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">Searches Lean tactics</text>
      <text x="505" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">have h : ... by linarith</text>

      <rect x="614" y="54" width="154" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="691" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Lean 4 Kernel</text>
      <text x="691" y="93" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">Exact type-theoretic</text>
      <text x="691" y="106" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">0 / 1 Soundness Oracle</text>

      <line x1="582" y1="76" x2="612" y2="76" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#apArr)" />
      <line x1="612" y1="98" x2="584" y2="98" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#apArr)" />

      <rect x="428" y="130" width="340" height="70" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="598" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Test-Time Reinforcement Learning (TTRL)
      </text>
      <text x="598" y="167" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Autoformalizes 1M+ math problems into Lean 4 → generates
      </text>
      <text x="598" y="182" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        easier/harder variants at test time to train policy on the spot!
      </text>
    </svg>
  );
}

export const verifierMathAlphaGeoProofTopic: Topic = {
  id: 'verifier-math-alphageometry-alphaproof',
  number: '11.2',
  title: 'Verifier-Guided Math Search: AlphaGeometry & AlphaProof',
  summary:
    'See how neural intuition and formal deduction kernels teamed up in 2024–2026 to reach International Mathematical Olympiad (IMO) medalist performance with 100% machine-checked proofs.',
  status: 'ready',
  sections: [
    {
      id: 'alphageometry-and-alphaproof',
      number: '11.2.1',
      title: 'AlphaGeometry & AlphaProof: Neural Creativity Meets Infallible Verifiers',
      depth: 'sota',
      summary:
        'Unpack how AlphaGeometry combines auxiliary construction proposals with DD+AR, and how AlphaProof turns Lean 4 into an AlphaZero RL environment.',
      prerequisites: ['Topic 11.1 (System 1 + System 2 Search) & Chapter 7 (AlphaZero MCTS)'],
      terms: ['AlphaGeometry', 'DD+AR', 'auxiliary construction', 'AlphaProof', 'Lean 4', 'autoformalization', 'synthetic traceback'],
      slides: [
        {
          id: 'math-search-primer',
          title: 'Why Olympiad Math Requires Infinite-Branching Creativity + Zero-Error Logic',
          subtitle: 'Pure symbolic theorem provers choke without creative auxiliary steps; pure LLMs hallucinate plausible-sounding fake proofs.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'In both AlphaGeometry and AlphaProof, the neural model handles the infinite creative branching (which point to construct or tactic to try) while the symbolic engine enforces 100% deductive rigor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--purple)',
                  padding: '0.6rem 0.85rem',
                  fontSize: '0.83rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--purple)' }}>The Combinatorial Bottleneck:</strong> In Euclidean geometry,
                once you draw the right <strong>auxiliary point</strong> (e.g., “let <MathFormula tex="M" /> be the
                midpoint of <MathFormula tex="BC" />” or “reflect <MathFormula tex="A" /> across <MathFormula tex="O" />”),
                the remaining 20 steps of angle-chasing are mechanical. Without that single point, symbolic engines spin
                forever over infinitely many possible constructions!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title">AlphaGeometry Vocabulary</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>DD (Deductive Database):</strong> Forward-chaining rules (congruent triangles, cyclic quadrilaterals, parallel lines) closing all trivial geometric facts.</li>
                      <li><strong>AR (Algebraic Reasoning):</strong> Gaussian elimination over linear equations of angles, ratios, and segment lengths.</li>
                      <li><strong>Auxiliary Construction:</strong> A new geometric point/circle/line not in the original problem statement, proposed by a small transformer LM when DD+AR stalls.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      AlphaProof Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Lean 4 Proof Assistant:</strong> Interactive theorem prover whose tiny trusted kernel verifies every proof step down to dependent type theory.</li>
                      <li><strong>Autoformalization:</strong> Translating informal English/LaTeX IMO statements into formal Lean 4 theorem signatures.</li>
                      <li><strong>Tactic Search:</strong> Choosing Lean tactics (<code>induction</code>, <code>linarith</code>, <code>ring</code>, <code>have</code>) inside an MCTS tree over remaining proof subgoals.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['DD+AR', 'auxiliary construction', 'Lean 4', 'autoformalization'],
          notes: (
            <>
              <p>
                Notice the huge advantage of mathematical domains over open-ended chat: you get an{' '}
                <strong>infallible, zero-false-positive verifier</strong>! Either the Lean 4 type checker accepts the proof
                term (100% sound), or it rejects it immediately with the remaining open subgoals.
              </p>
              <p>
                That solves the #1 curse of RL for reasoning: <strong>reward hacking</strong> is mathematically
                impossible when the Lean kernel is your reward function!
              </p>
            </>
          ),
        },
        {
          id: 'alphageo-alphaproof-diagram',
          title: 'Inside AlphaGeometry & AlphaProof (2024–2026)',
          subtitle: 'Synthetic traceback data creates 100M training theorems from scratch; Test-Time RL specializes search to a single hard IMO problem.',
          tag: 'SOTA Architecture',
          takeaway: 'AlphaGeometry generates 100M synthetic proofs via forward DD+AR simulation and dependency traceback; AlphaProof uses RL + MCTS against Lean 4 and test-time problem variants.',
          visual: <AlphaGeoProofSvg />,
          terms: ['synthetic traceback', 'Test-Time RL', 'MCTS tactic search'],
          notes: (
            <>
              <p>
                Walk through the two architectures side by side:
              </p>
              <ol>
                <li>
                  <strong>How AlphaGeometry solved the lack of training data (Left):</strong> There are very few human
                  Olympiad geometry proofs online. DeepMind sampled random geometric diagrams, ran{' '}
                  <strong>DD+AR</strong> forward to deduce every true theorem in each diagram, and then ran{' '}
                  <strong>traceback</strong> on the dependency DAG to extract the <em>minimal</em> premises and
                  auxiliary constructions needed to prove each derived theorem — synthesizing <strong>100 million</strong>{' '}
                  clean proof examples (including 9M requiring auxiliary constructions) with zero human demonstrations!
                </li>
                <li>
                  <strong>How AlphaProof conquered non-geometry IMO problems (Right):</strong> Algebra, combinatorics,
                  and number theory lack a single closed solver like DD+AR. AlphaProof trains an AlphaZero agent whose
                  board state is a Lean 4 proof goal and whose legal moves are Lean tactics. When faced with a brutal IMO
                  problem, it even runs <strong>Test-Time RL</strong> — generating and practicing on custom variations of
                  that exact problem for hours/days until it cracks the main theorem!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'imo-benchmark-chart',
          title: 'IMO Olympiad Impact & Verifier-Guided Scaling Lessons',
          subtitle: 'Quantitative leap on the 30-problem IMO-AG-30 benchmark and 2024–2026 frontier evolution.',
          tag: 'Empirical Scaling',
          takeaway: 'Pairing a 151M-parameter transformer with symbolic DD+AR jumped IMO-AG-30 from 14/30 (pure symbolic) to 25/30 (matching IMO Gold medalists); AlphaProof + AlphaGeometry2 hit Silver (28/42 points) at IMO 2024.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="IMO-AG-30 Olympiad Geometry Benchmark (Problems Solved out of 30)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Pure LLM (GPT-4 baseline)', sublabel: 'No symbolic engine', value: 0.5, displayValue: '0 / 30', tone: 'danger' },
                  { label: 'Wu’s Method (Algebraic)', sublabel: 'Symbolic polynomial elimination', value: 10, displayValue: '10 / 30', tone: 'warn' },
                  { label: 'Symbolic DD+AR Only', sublabel: 'No auxiliary point proposals', value: 14, displayValue: '14 / 30', tone: 'accent' },
                  { label: 'AlphaGeometry (LM + DD+AR)', sublabel: 'Near IMO Gold (~25.9 human gold avg)', value: 25, displayValue: '25 / 30', tone: 'ok' },
                ]}
                footnote="Reported IMO-AG-30 results (Trinh et al., Nature 2024). AlphaGeometry2 (2025) later reached 42/50 across 2000–2024 IMO geometry problems."
              />

              <Callout kind="research" title="2024–2026 Takeaway: Verifiers Unlock Self-Play Beyond Human Data">
                Just as AlphaZero surpassed human Go champions by playing against exact Go rules, verifier-guided
                neuro-symbolic systems (AlphaGeometry2, AlphaProof, DeepSeek-Prover-V2) escape the finite internet-text
                bottleneck: whenever a domain has an automated formal verifier (Lean 4, Coq/Rocq, Z3, unit tests, or
                PDDL VAL), RL self-play generates infinite verifiable supervision!
              </Callout>
            </div>
          ),
          terms: ['IMO-AG-30', 'Wu method', 'AlphaGeometry2', 'DeepSeek-Prover'],
          notes: (
            <p>
              Notice the staggering contrast on the chart: a massive frontier LLM alone solves <strong>0/30</strong>{' '}
              rigorous Olympiad geometry proofs, while a tiny 151M-parameter transformer <em>paired with DD+AR</em> solves{' '}
              <strong>25/30</strong>! Small neural models + exact symbolic deduction beat huge ungrounded models by
              orders of magnitude.
            </p>
          ),
        },
        {
          id: 'alphageo-check-1',
          title: 'Retrieval Check: Division of Labor in AlphaGeometry & AlphaProof',
          subtitle: 'Identify why neither component succeeds alone.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="In AlphaGeometry, what exact role does the neural language model play during proof search, and what role does the symbolic DD+AR engine play?"
              scenario="IMO Geometry Proof Search · AlphaGeometry architecture"
              options={[
                { id: 'a', label: 'The neural LM writes the entire 40-line proof in one shot while DD+AR formats the LaTeX' },
                { id: 'b', label: 'DD+AR proposes random auxiliary points while the neural LM checks if angles are congruent' },
                { id: 'c', label: 'DD+AR exhaustively derives all geometric & algebraic consequences of the current diagram; whenever DD+AR gets stuck, the neural LM proposes creative auxiliary constructions to unlock new deductions' },
                { id: 'd', label: 'Both components operate independently and vote on the final answer' },
              ]}
              correctId="c"
              explanation="DD+AR handles all deterministic angle-chasing and linear algebraic deduction until reaching a deductive fixed point. When the goal still isn't proved, the neural LM proposes a single creative auxiliary point/line (the infinite-branching bottleneck), and DD+AR resumes churning forward!"
            />
          ),
          terms: ['deductive fixed point', 'auxiliary point proposal'],
          notes: (
            <p>
              Now let’s move from single-agent math search to multi-agent physical coordination in Topic 11.3:{' '}
              <strong>Multi-Agent Path Finding (MAPF)</strong> with Conflict-Based Search and production OR-Tools SLA
              engineering!
            </p>
          ),
        },
      ],
    },
  ],
};
