import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, SequenceDiagram } from '@/primitives';
import { BrooksMonteCarloPlanLab } from './labs/BrooksMonteCarloPlanLab';

const MONTE_CARLO_CODE = `import random

def forecast_completion_weeks(
    remaining_items: int,
    weekly_throughput_history: list[int],
    incident_prob: float = 0.10,
    trials: int = 10_000,
) -> dict[str, int]:
    """Empirical Monte Carlo delivery forecast (p50 / p85 / p95)."""
    durations: list[int] = []
    for _ in range(trials):
        done, weeks = 0, 0
        while done < remaining_items and weeks < 104:
            weeks += 1
            if random.random() < incident_prob:
                # Model unplanned outage / freeze week explicitly
                done += random.choice([0, 1])
            else:
                done += random.choice(weekly_throughput_history)
        durations.append(weeks)

    durations.sort()
    return {
        "p50": durations[int(trials * 0.50)],
        "p85": durations[int(trials * 0.85)],
        "p95": durations[int(trials * 0.95)],
    }`;

export const probabilisticForecastingCriticalPathTopic: Topic = {
  id: 'probabilistic-forecasting-critical-path',
  number: '4.3',
  title: 'PERT, Monte Carlo Forecasting & Critical-Path De-Risking',
  summary:
    'Three-point PERT estimation, variance propagation vs. merge bias, empirical Monte Carlo throughput simulation (p50 vs. p85/p95), and front-loading critical-path variance.',
  status: 'ready',
  sections: [
    {
      id: 'pert-and-variance-math',
      number: '4.3.1',
      title: 'PERT Three-Point Estimation & Variance Propagation',
      depth: 'internals',
      summary:
        'Why standard deviations never add linearly, why parallel merge nodes silently destroy schedule confidence, and how PERT captures spread.',
      terms: ['PERT', 'Three-Point Estimate', 'Variance Additivity', 'Merge Bias'],
      slides: [
        {
          id: 'three-point-estimates-and-variance-primer',
          title: 'Three-Point Estimates, Variance & Parallel Merge Bias',
          subtitle: 'Why teams replace single guesses with O/M/P bounds—and why two 50/50 parallel paths drop to 25% odds.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Independent serial swings partially cancel (variances σ² add, not standard deviations σ), whereas parallel join gates multiply failure odds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Three-Point Bounds (O, M, P)</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div><strong>Optimistic (O):</strong> Best-case duration (~10% chance of finishing faster; zero blockers).</div>
                    <div><strong>Most Likely (M):</strong> Normal expected duration (the Mode when flow is typical).</div>
                    <div><strong>Pessimistic (P):</strong> Realistic tail bound (~90th percentile when bugs or dependencies hit).</div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Spread &amp; Join Risk Vocabulary</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div><strong>Standard Deviation (σ):</strong> Typical uncertainty width around the mean (<code>(P − O) / 6</code>).</div>
                    <div><strong>Variance (σ²):</strong> Squared spread. Because independent serial surprises partially cancel out, <em>variances</em> add along a chain rather than <code>σ</code>.</div>
                    <div><strong>Parallel Merge Bias:</strong> Delay amplification when multiple independent streams must all finish before a launch gate opens.</div>
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Serial Rule: Variances (σ²) Add, Not Buffers</div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>4 independent sequential tasks, each with <code>σ = 2d</code> (<code>σ² = 4</code>):</div>
                      <div>Some finish early while others slip—they rarely all hit worst-case together.</div>
                      <div>Combined spread: <code>√(4 + 4 + 4 + 4) = √16 = 4d</code> (<strong>not</strong> <code>2 + 2 + 2 + 2 = 8d</code>!).</div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Tiny 2-Team Coin-Flip Example (Merge Bias)</div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div><strong>Backend Team</strong> and <strong>Mobile Team</strong> each have <strong>50% (0.5)</strong> odds of hitting Friday.</div>
                      <div>Both must finish to launch—just like flipping two fair coins for Heads-Heads:</div>
                      <div><strong>Joint Launch Odds = 0.5 × 0.5 = 25%</strong> (75% chance at least one team misses!).</div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Single-number estimates hide uncertainty. <strong>Three-point estimation</strong> asks engineers for
                three numbers instead of one: <strong>Optimistic (<code>O</code>)</strong> when everything clicks,{' '}
                <strong>Most Likely (<code>M</code>)</strong> under normal conditions, and{' '}
                <strong>Pessimistic (<code>P</code>)</strong> when realistic snags occur.
              </p>
              <p>
                From those three bounds, two statistical intuitions govern every multi-task schedule:
              </p>
              <ul>
                <li>
                  <strong>Standard Deviation (<code>σ</code>) vs. Variance (<code>σ²</code>) in Serial Chains:</strong>{' '}
                  Each task&apos;s spread is <code>σ ≈ (P − O) / 6</code>, and its variance is <code>σ²</code>. When
                  tasks run sequentially and independently, lucky breaks on one task partially offset delays on another—so
                  variances add (<code>σ_total = √Σσ_i²</code>), meaning four <code>±2d</code> tasks have a combined{' '}
                  <code>±4d</code> spread rather than <code>±8d</code>.
                </li>
                <li>
                  <strong>Parallel Merge Bias (the Coin-Flip Trap):</strong> Parallel paths work in reverse. If two
                  independent teams each have a 50/50 shot (<code>0.5</code>) of finishing by Friday, both finishing on
                  time is like flipping two Heads in a row: <code>0.5 × 0.5 = 25%</code>.
                </li>
              </ul>
            </>
          ),
          references: [
            { label: 'PERT: Application of a Technique for Research and Development Program Evaluation', authors: 'Malcolm, Roseboom, Clark, Fazar', venue: 'Operations Research', year: 1959 },
          ],
        },
        {
          id: 'pert-derivation',
          title: 'PERT Equations, Variance Sum & Parallel Merge Bias',
          subtitle: 'Sum variances along serial chains—and multiply probabilities across parallel join gates.',
          tag: 'Probability Math',
          visual: (
            <Derivation
              title="PERT Three-Point Formula & Merge Bias"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Capture Optimistic (O), Most Likely (M), and Pessimistic (P) bounds',
                  tex: '\\mu_i = \\frac{O_i + 4M_i + P_i}{6}, \\qquad \\sigma_i = \\frac{P_i - O_i}{6}',
                  note: 'Example: O=2d, M=4d, P=12d gives μ = (2+16+12)/6 = 5.0d and σ = (12−2)/6 = 1.67d (skew captured!).',
                },
                {
                  label: 'Serial chain: means add, and VARIANCES add (not standard deviations!)',
                  tex: '\\mu_{\\text{total}} = \\sum_{i=1}^{k} \\mu_i, \\qquad \\sigma_{\\text{total}} = \\sqrt{\\sum_{i=1}^{k} \\sigma_i^2}',
                  note: 'For 4 independent tasks each with σ = 2d, σ_total = √(4 × 4) = 4d—NOT 8d! Portfolio pooling shrinks relative risk.',
                },
                {
                  label: 'Parallel merge bias: two independent paths both needed for launch',
                  tex: 'P(\\max(T_1, T_2) \\le d) = P(T_1 \\le d) \\cdot P(T_2 \\le d)',
                  note: 'If Backend (p50 = 10d) and Mobile (p50 = 10d) join at launch, joint on-time odds at day 10 drop to 0.5 × 0.5 = 25%!',
                },
                {
                  label: 'Target p85 commitment date (single serial chain approximation)',
                  tex: 'D_{85\\%} \\approx \\mu_{\\text{total}} + 1.04 \\cdot \\sigma_{\\text{total}}, \\qquad D_{95\\%} \\approx \\mu_{\\text{total}} + 1.65 \\cdot \\sigma_{\\text{total}}',
                  note: 'Use Monte Carlo when tasks are skewed or contain parallel dependency diamonds (where normal approx underestimates).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>PERT</strong> (Program Evaluation and Review Technique) forces engineers out of false
                single-number precision by asking for three numbers: <code>O</code> (everything goes right),{' '}
                <code>M</code> (normal flow), and <code>P</code> (realistic Murphy&apos;s-law tail).
              </p>
              <p>
                Two mathematical rules separate Staff-level planning from spreadsheet theater:
              </p>
              <ul>
                <li>
                  <strong>Variances add, standard deviations do not:</strong> Summing everyone&apos;s personal{' '}
                  <code>p90</code> buffer linearly vastly over-pads serial chains, whereas summing <code>μ</code>{' '}
                  without <code>σ_total</code> guarantees misses.
                </li>
                <li>
                  <strong>Merge bias kills parallel launches:</strong> Whenever <code>k</code> independent teams must
                  all converge on one launch milestone, the distribution of <code>max(T₁, …, Tₖ)</code> shifts sharply
                  right. Four teams each at 70% confidence yield only <code>0.7⁴ = 24%</code> joint on-time odds!
                </li>
              </ul>
            </>
          ),
          references: [
            { label: 'PERT: Application of a Technique for Research and Development Program Evaluation', authors: 'Malcolm, Roseboom, Clark, Fazar', venue: 'Operations Research', year: 1959 },
          ],
        },
        {
          id: 'pert-check',
          title: 'Retrieval Check: Parallel Launch Merge Bias',
          subtitle: 'Calculate joint probability when three independent workstreams must all finish for GA.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An API gateway launch requires 3 independent workstreams (Auth, Billing, SDK) to all finish before day 30. Each team estimates its own day-30 completion probability at 80% (p80)."
              prompt="What is the approximate joint probability that ALL THREE workstreams finish on or before day 30?"
              options={[
                { id: 'a', label: '80% (the minimum of the three p80 estimates)' },
                {
                  id: 'b',
                  label: '~51% (0.8 × 0.8 × 0.8 = 0.512 — a coin flip!)',
                  detail: 'Joint success across k independent parallel gates multiplies their individual probabilities.',
                },
                { id: 'c', label: '93% (since parallel teams help each other)' },
                { id: 'd', label: '240% normalized to 100%' },
              ]}
              correctId="b"
              explanation="For independent workstreams joining at a single launch gate, P(all ≤ 30d) = 0.8³ = 51.2%. To achieve 85% joint launch confidence across 3 independent branches, each individual branch must hit ~95% confidence (0.95³ ≈ 85.7%) or decouple behind feature flags!"
            />
          ),
          notes: (
            <>
              <p>
                This is why experienced Staff Engineers <strong>decouple launch dependencies</strong> behind feature
                flags and backwards-compatible schemas (Chapter 3 &amp; Chapter 5)—turning a brittle parallel{' '}
                <code>AND</code> gate into independent incremental ships!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'monte-carlo-and-critical-path',
      number: '4.3.2',
      title: 'Monte Carlo Throughput Forecasting & Critical-Path De-Risking',
      depth: 'sota',
      summary:
        'Using empirical historical throughput resampling (p50 vs. p85/p95) and front-loading high-variance external dependencies to collapse schedule risk early.',
      terms: ['Monte Carlo Simulation', 'p85 Commitment', 'Critical Path', 'Tracer Bullet', 'Empirical Throughput'],
      slides: [
        {
          id: 'monte-carlo-code',
          title: 'Empirical Monte Carlo Throughput Simulator',
          subtitle: 'Replace story-point velocity theater with 10,000-trial historical throughput resampling.',
          tag: '2024–2026 SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="10,000-Trial Throughput Forecaster (Vacanti / Magennis Pattern)"
                filename="monte_carlo_forecast.py"
                language="python"
                code={MONTE_CARLO_CODE}
                steps={[
                  {
                    title: 'Use completed item counts, not story points',
                    lines: [3, 4, 5, 6],
                    tag: 'Empirical Input',
                    explanation: 'Right-sized stories/PRs merged per week capture real team friction (reviews, CI flakes, meetings) far more honestly than inflated story-point velocity.',
                  },
                  {
                    title: 'Model tail-risk disruptions explicitly',
                    lines: [13, 14, 15, 16],
                    tag: 'Tail Risk',
                    explanation: 'Pure Gaussian averages ignore rare outage/on-call/freeze weeks. Including an explicit incident_prob models the real right-skewed tail.',
                  },
                  {
                    title: 'Bootstrap by resampling historical throughput 10,000 times',
                    lines: [17, 18],
                    tag: 'Bootstrap',
                    explanation: 'Each trial draws from actual past weekly throughput until remaining_items reaches zero—preserving empirical variance without assuming a bell curve.',
                  },
                  {
                    title: 'Separate p50 targets from p85/p95 commitments',
                    lines: [21, 22, 23, 24, 25],
                    tag: 'Risk Tiers',
                    explanation: 'Internal sprint goals can target p50; external customer contracts or compliance dates MUST commit to p85 or p95 (or reserve scope flexibility).',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Bootstrapping (Empirical Resampling)</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Sampling random weeks <em>with replacement</em> directly from your team&apos;s real{' '}
                    <code>weekly_throughput_history</code>—preserving holidays, review bottlenecks, and skew without
                    assuming a synthetic bell curve.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">What p85 Means for Commitments</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>p85</strong> is the 85th-percentile week (<code>durations[8500]</code>): in 85% of the
                    10,000 simulated futures, the backlog finishes on or before this week, leaving only 15% tail risk.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk step-by-step through <code>monte_carlo_forecast.py</code> (the Vacanti / Magennis probabilistic
                forecasting pattern):
              </p>
              <ol>
                <li>
                  <strong>Inputs (lines 3–7):</strong> Pass <code>remaining_items</code> (count of right-sized tickets),{' '}
                  <code>weekly_throughput_history</code> (observed items shipped per past week),{' '}
                  <code>incident_prob = 0.10</code> (10% chance of a disruptive outage/freeze week), and{' '}
                  <code>trials = 10_000</code>.
                </li>
                <li>
                  <strong>Simulate one future (lines 10–19):</strong> Reset <code>done = 0, weeks = 0</code> and loop
                  until <code>done &gt;= remaining_items</code> (capped at 104 weeks). Each week rolls{' '}
                  <code>random.random() &lt; incident_prob</code>: on a disrupted week the team ships only{' '}
                  <code>0</code> or <code>1</code> item; on a normal week line 18 <strong>bootstraps</strong> one past
                  week via <code>random.choice(weekly_throughput_history)</code>.
                </li>
                <li>
                  <strong>Extract percentiles (lines 21–26):</strong> Sort all 10,000 completion durations ascending and
                  read index <code>5000</code> (<code>p50</code>), <code>8500</code> (<code>p85</code>), and{' '}
                  <code>9500</code> (<code>p95</code>).
                </li>
              </ol>
              <Callout kind="research" title="p50 Is a Coin Flip, Not a Promise">
                Never give an executive or customer your <strong>p50</strong> date as a hard deadline—by definition, a
                p50 forecast misses half the time! Communicate two numbers: <em>&quot;50% likely by Oct 12; 85%
                confident by Nov 2 (pending vendor sandbox access).&quot;</em>
              </Callout>
            </>
          ),
          references: [
            { label: 'When Will It Be Done?', authors: 'Daniel S. Vacanti', venue: 'ActionableAgile Press', year: 2020 },
          ],
        },
        {
          id: 'critical-path-derisking',
          title: 'Critical-Path De-Risking: Front-Load Variance First',
          subtitle: 'Attack the scariest unknown dependency in Week 1—not polishing UI in Weeks 1–4.',
          tag: 'Execution Strategy',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Risk-Driven Sequencing vs. Comfort-First Sequencing"
                actors={[
                  { id: 'eng', label: 'Lead Eng', sublabel: 'Critical Path' },
                  { id: 'vendor', label: 'External / Auth', sublabel: 'High Variance' },
                  { id: 'ui', label: 'Core UI / CRUD', sublabel: 'Low Variance' },
                ]}
                steps={[
                  {
                    from: 'eng',
                    to: 'vendor',
                    label: 'Week 1: Tracer-bullet E2E spike + sandbox credentials',
                    detail: 'Proves real network/auth/quota assumptions immediately while Cone of Uncertainty is widest.',
                    cost: 'Collapses ±4x → ±1.5x',
                  },
                  {
                    from: 'vendor',
                    to: 'eng',
                    label: 'Week 1–2: Uncovers missing webhook signature & rate limit',
                    detail: 'Discovered 6 weeks early—leaves plenty of slack to redesign or negotiate vendor quota.',
                    kind: 'fault',
                    cost: 'Early Surprise',
                  },
                  {
                    from: 'eng',
                    to: 'ui',
                    label: 'Week 3+: Build predictable CRUD/UI behind stable contract',
                    detail: 'Now low-variance work proceeds smoothly with zero late-stage architectural rewrites.',
                    cost: 'Deterministic',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Critical Path vs. Float (Slack)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Float (Slack)</strong> is how many days a non-critical task can slip without delaying GA.
                      The <strong>Critical Path</strong> is the longest dependent sequence of tasks—every task on it has{' '}
                      <strong>zero float</strong>, so any 1-day slip pushes GA by 1 day.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Tracer Bullet &amp; Information Ordering</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>Tracer Bullet</strong> is a thin, end-to-end working slice wired across real auth,
                      network, DB, and CI in Week 1—not a throwaway mock. Sequence highest <strong>σ² unknowns</strong>{' '}
                      first (3rd-party APIs, security reviews, migrations) before easy CRUD.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the sequence diagram above step-by-step:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Lead Eng → External / Auth):</strong> In Week 1, build an end-to-end{' '}
                  <strong>Tracer Bullet</strong> spike against real sandbox credentials. Exercising real auth,
                  network, and quotas immediately collapses the Cone of Uncertainty from <code>±4x</code> down to{' '}
                  <code>±1.5x</code>.
                </li>
                <li>
                  <strong>Step 2 (External / Auth → Lead Eng, Fault):</strong> The Week 1–2 tracer bullet catches a
                  missing webhook signature and strict rate limit 6 weeks early—giving you plenty of schedule buffer to
                  redesign or negotiate quota before downstream UI work depends on it.
                </li>
                <li>
                  <strong>Step 3 (Lead Eng → Core UI / CRUD):</strong> From Week 3 onward, low-variance CRUD and UI work
                  (which has ample <strong>Float</strong>) proceeds deterministically behind a validated contract with
                  zero late architectural rewrites.
                </li>
              </ol>
              <p>
                Comfort-first sequencing—knocking out easy UI tasks in Weeks 1–4 while postponing murky migrations or
                external reviews—produces the classic <strong>watermelon status report</strong>: green on the outside,
                bright red on the inside.
              </p>
            </>
          ),
        },
        {
          id: 'mc-check',
          title: 'Retrieval Check: Probabilistic Commitment Policy',
          subtitle: 'Choose the right forecasting action for an enterprise SLA commitment.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A 10,000-trial Monte Carlo run on your Q3 migration backlog reports p50 = 6 weeks, p85 = 9 weeks, p95 = 12 weeks."
              prompt="Which statement reflects Staff-level probabilistic planning?"
              options={[
                { id: 'a', label: 'Promise the customer 6 weeks (p50) and add 3 new engineers in week 5 if behind' },
                { id: 'b', label: 'Take the average (6+9+12)/3 = 9 weeks and forbid any scope cuts' },
                {
                  id: 'c',
                  label: 'Commit externally to 9–12 weeks (p85–p95) OR lock the date at 8 weeks with explicit optional scope that can be shed, while tackling highest-variance dependencies in week 1',
                  detail: 'Aligns risk tolerance with p85/p95 tails and protects the date via scope flexibility + early de-risking.',
                },
                { id: 'd', label: 'Convert every item into hours so the p50 equals the p95' },
              ]}
              correctId="c"
              explanation="p50 is a coin flip. External commitments require p85–p95 confidence—or a fixed-date budget backed by prioritized must-have vs. nice-to-have scope (WSJF) and Week-1 critical-path de-risking."
            />
          ),
          notes: (
            <>
              <p>
                Notice how Chapters 4.1, 4.2, and 4.3 interlock: <strong>Monte Carlo</strong> quantifies the tail risk,{' '}
                <strong>WSJF</strong> ranks scope so low-value items can be cut safely if variance hits, and{' '}
                <strong>WIP limits + critical-path ordering</strong> compress both the median and the tail.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'estimation-interactive-lab',
      number: '4.3.3',
      title: 'Interactive Lab: Brooks’s Law, Little’s Law & Monte Carlo',
      depth: 'sota',
      summary:
        'Experiment with quadratic communication channels, onboarding mentorship drag, WIP queueing multipliers, and a 5,000-trial Monte Carlo throughput simulator.',
      terms: ['Brooks Simulator', 'Little’s Law Explorer', 'Monte Carlo Histogram'],
      slides: [
        {
          id: 'brooks-mc-lab-slide',
          title: 'Interactive Planner: Brooks’s Law, WIP Queues & Monte Carlo',
          subtitle: 'Stress-test headcount additions, WIP limits, and tail-risk incident probability live.',
          tag: 'Hands-On Lab',
          visual: <BrooksMonteCarloPlanLab />,
          notes: (
            <>
              <p>
                Use the three interactive simulator tabs above to verify every Chapter 4 model numerically:
              </p>
              <ul>
                <li>
                  <strong>Brooks&apos;s Law tab:</strong> Start from the defaults (<code>Baseline Team (N₀) = 5</code>,{' '}
                  <code>Remaining Work = 32 units</code>, <code>Onboarding Ramp Window (τ) = 4 weeks</code>) and slide{' '}
                  <code>Late Additions (k)</code> from <code>0</code> to <code>+6</code>. Watch pairwise channels jump
                  from <code>10</code> to <code>55</code> and notice the dashed curve dip <em>below</em> the green
                  baseline during onboarding—pushing completion later!
                </li>
                <li>
                  <strong>WIP &amp; Queues tab:</strong> Sweep <code>Active WIP Limit (L)</code> up toward{' '}
                  <code>18–24</code> and <code>Reviewer / Team Utilization (ρ)</code> from <code>72%</code> to{' '}
                  <code>96%</code>. Watch <code>M/M/1 Queue Wait</code> and <code>Little&apos;s Cycle Time (W = L / λ)</code>{' '}
                  explode as <code>Flow Efficiency</code> collapses.
                </li>
                <li>
                  <strong>Monte Carlo tab:</strong> Adjust <code>Weekly Throughput (Min / Med / Max)</code> and raise{' '}
                  <code>Tail-Risk Disruption Prob (0–1 items/wk)</code> from <code>0%</code> to <code>20%+</code>, then
                  click <code>Re-run 5,000 Trials</code>. Observe how <code>p85</code> and <code>p95</code> pull far
                  to the right of the deterministic <code>Naive Median Date</code>.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
