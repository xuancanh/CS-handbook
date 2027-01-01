import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function UtilizationHockeyStickSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Queueing wait time multiplier rho over (1 - rho) showing exponential cycle time explosion above 80% utilization"
    >
      <rect x="14" y="10" width="752" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="390" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        The Utilization Trap: Why 100% Busy Engineers Deliver Slower
      </text>

      {/* Axes */}
      <line x1="72" y1="178" x2="710" y2="178" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="72" y1="48" x2="72" y2="178" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Danger zone */}
      <rect x="530" y="50" width="180" height="128" fill="var(--danger-soft)" opacity="0.6" />
      <text x="620" y="68" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        85–99% Thrash Zone
      </text>

      {/* Hockey stick curve: stays low until ~75%, rockets upward */}
      <path
        d="M 72 172 C 250 170, 420 162, 510 144 C 570 130, 620 96, 668 52"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.6"
      />

      {/* Safe operating point */}
      <circle cx="465" cy="153" r="5" fill="var(--ok)" />
      <text x="455" y="141" textAnchor="end" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        70–75% Slack (3× wait, fast recovery)
      </text>

      {/* 95% point */}
      <circle cx="655" cy="66" r="5" fill="var(--danger)" />
      <text x="598" y="88" textAnchor="end" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        95% Util → 19× Queue Wait!
      </text>

      <text x="72" y="196" fontSize="8.5" fill="var(--text-muted)">0%</text>
      <text x="360" y="196" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">50% Utilization (ρ)</text>
      <text x="530" y="196" textAnchor="middle" fontSize="8.5" fill="var(--warn)">80%</text>
      <text x="695" y="196" textAnchor="end" fontSize="8.5" fill="var(--danger)">98%</text>
    </svg>
  );
}

export const flowQueueingCostOfDelayTopic: Topic = {
  id: 'flow-queueing-cost-of-delay',
  number: '4.2',
  title: 'Flow Metrics, Little’s Law & Cost of Delay',
  summary:
    'Queueing dynamics in software delivery: Little’s Law (W = L / λ), Kingman’s VUT utilization hockey stick, WIP limits, and economic prioritization via Cost of Delay and WSJF.',
  status: 'ready',
  sections: [
    {
      id: 'littles-law-wip',
      number: '4.2.1',
      title: 'Little’s Law, Utilization Thrash & WIP Limits',
      depth: 'mechanism',
      summary:
        'Cycle time equals Work-in-Progress divided by Throughput—meaning high WIP and 95%+ utilization create multi-week PR review queues.',
      terms: ['Little’s Law', 'WIP Limit', 'Cycle Time', 'Kingman Formula', 'Flow Efficiency'],
      slides: [
        {
          id: 'littles-law-hockey-stick',
          title: 'Little’s Law & the 95% Utilization Trap',
          subtitle: 'Treating an engineering org like a 100%-utilized factory guarantees multi-week queue delays.',
          tag: 'Queueing Theory',
          fragments: 2,
          takeaway: 'Cycle Time W = L / λ: capping WIP (L) and keeping ~20–25% capacity slack prevents exponential queue blowups.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <UtilizationHockeyStickSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Little&apos;s Law (1961) in Delivery</div>
                    <MathFormula tex="W = \frac{L}{\lambda} \iff \text{Cycle Time} = \frac{\text{WIP}}{\text{Throughput}}" display />
                    <div className="kv-list" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                      <div><strong>WIP (L):</strong> Open, unfinished items currently in flight (e.g., <strong>16 open PRs</strong>).</div>
                      <div><strong>Throughput (λ):</strong> Average completed items per unit time (e.g., <strong>4 PRs/week</strong>).</div>
                      <div><strong>Cycle Time (W):</strong> Mean elapsed time from start to merge (<strong>16 / 4 = 4 weeks</strong>).</div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Kingman&apos;s VUT Queue Approximation</div>
                    <MathFormula tex="W_q \approx \left(\frac{c_a^2 + c_s^2}{2}\right)\left(\frac{\rho}{1 - \rho}\right) S" display />
                    <div className="kv-list" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                      <div><strong>Utilization (ρ):</strong> Fraction of capacity busy. At <MathFormula tex="\rho = 0.95" />, <MathFormula tex="\rho/(1-\rho) = 19\times" /> wait!</div>
                      <div><strong>Variability (<MathFormula tex="c_a^2 / c_s^2" />):</strong> Squared coefficients of variation for arrival burstiness (<MathFormula tex="c_a^2" />) &amp; task-size skew (<MathFormula tex="c_s^2" />), scaling mean touch time <MathFormula tex="S" />.</div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the Utilization Hockey Stick chart from left to right: from <code>0%</code> up through{' '}
                <code>70–75% Slack</code>, queue wait stays bounded (around <code>3×</code> touch time) and teams recover
                quickly from review spikes. Cross <code>80%</code> into the shaded <code>85–99% Thrash Zone</code>, and
                the curve goes vertical—hitting <code>95% Util → 19× Queue Wait!</code> because{' '}
                <code>0.95 / (1 − 0.95) = 19</code>.
              </p>
              <p>
                John Little&apos;s 1961 theorem holds for <em>any</em> stable queueing system regardless of arrival
                distribution: average cycle time <code>W</code> equals average Work-in-Progress <code>L</code> divided
                by throughput <code>λ</code>. Meanwhile, Kingman&apos;s VUT formula separates queue wait <code>W_q</code>{' '}
                into Variability (<code>(c_a² + c_s²) / 2</code>), Utilization (<code>ρ / (1 − ρ)</code>), and mean
                touch Time (<code>S</code>).
              </p>
              <p>
                Managers routinely try to &quot;improve velocity&quot; by ensuring every engineer is 100% assigned to a
                separate parallel ticket. The exact opposite happens:
              </p>
              <ul>
                <li>
                  <strong>Zero slack for unblocking:</strong> When a PR needs review or a staging environment breaks,
                  nobody is free, so items pile up in &quot;In Review&quot; and &quot;Blocked&quot; queues.
                </li>
                <li>
                  <strong>Context-switch tax:</strong> While waiting, engineers start a second and third branch,
                  multiplying <code>L</code> and cutting effective <code>λ</code> through cognitive context switching.
                </li>
              </ul>
              <Callout kind="production" title="Why Top Orgs Cap WIP Before Adding Headcount">
                Enforcing a <strong>WIP limit</strong> (e.g., max 2 active items per engineer, or prioritizing PR review
                over starting new tickets) lowers <code>L</code> immediately, slashing cycle time <code>W</code> and
                reducing merge conflicts without hiring anyone.
              </Callout>
            </>
          ),
          references: [
            { label: 'A Proof for the Queuing Formula: L = λW', authors: 'John D. C. Little', venue: 'Operations Research', year: 1961 },
            { label: 'The Principles of Product Development Flow', authors: 'Donald G. Reinertsen', venue: 'Celeritas Publishing', year: 2009 },
          ],
        },
        {
          id: 'wip-state-trace',
          title: 'Tracing Uncapped WIP vs. Strict WIP=2 Pipeline',
          subtitle: 'Watch flow efficiency collapse from 45% to 9% when everyone starts a new task instead of reviewing.',
          tag: 'Pipeline Trace',
          visual: (
            <StateTrace
              title="4-Engineer Squad: Uncapped WIP vs. Strict WIP=2"
              columns={['Pipeline Metric', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Healthy Baseline (WIP=4)',
                  summary: '4 engineers pair/review promptly; 1 item per engineer, fast handoffs.',
                  status: 'ok',
                  state: {
                    'Active WIP (L)': '4 items',
                    'Reviewer Utilization (ρ)': '72%',
                    'Throughput (λ)': '4.0 items / wk',
                    'Cycle Time (W = L/λ)': '1.0 week (5 days)',
                    'Flow Efficiency (Touch/Total)': '48%',
                  },
                },
                {
                  label: 'Push Backlogs (WIP=10)',
                  summary: 'PM adds 6 urgent items; engineers start new branches while waiting on reviews.',
                  status: 'normal',
                  state: {
                    'Active WIP (L)': '10 items',
                    'Reviewer Utilization (ρ)': '88%',
                    'Throughput (λ)': '3.6 items / wk (context switch drag)',
                    'Cycle Time (W = L/λ)': '2.8 weeks (14 days)',
                    'Flow Efficiency (Touch/Total)': '21%',
                  },
                },
                {
                  label: 'Queue Explosion (WIP=18)',
                  summary: 'Reviews stall 9 days; branches drift and trigger merge conflicts, further hurting λ.',
                  status: 'fault',
                  state: {
                    'Active WIP (L)': '18 items',
                    'Reviewer Utilization (ρ)': '96%',
                    'Throughput (λ)': '2.5 items / wk',
                    'Cycle Time (W = L/λ)': '7.2 weeks (36 days)',
                    'Flow Efficiency (Touch/Total)': '9%',
                  },
                },
                {
                  label: 'Stop Starting, Start Finishing',
                  summary: 'Team freezes new starts, swarms PR reviews, and restores WIP=5.',
                  status: 'ok',
                  state: {
                    'Active WIP (L)': '5 items',
                    'Reviewer Utilization (ρ)': '75%',
                    'Throughput (λ)': '4.1 items / wk',
                    'Cycle Time (W = L/λ)': '1.2 weeks (6 days)',
                    'Flow Efficiency (Touch/Total)': '45%',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through all four pipeline states in the trace above:
              </p>
              <ol>
                <li>
                  <strong>Step 1 — Healthy Baseline (WIP=4):</strong> With 1 item per engineer (<code>L = 4</code>) and{' '}
                  <code>72%</code> reviewer utilization (<code>ρ</code>), the squad finishes <code>4.0 items/wk</code>{' '}
                  (<code>λ</code>) for a brisk <code>1.0 week (5 days)</code> cycle time and <code>48%</code> flow
                  efficiency.
                </li>
                <li>
                  <strong>Step 2 — Push Backlogs (WIP=10):</strong> Injecting 6 &quot;urgent&quot; tickets pushes{' '}
                  <code>L</code> to <code>10</code> and <code>ρ</code> to <code>88%</code>. Context-switching drops
                  throughput to <code>3.6 items/wk</code>, nearly tripling cycle time to <code>2.8 weeks (14 days)</code>{' '}
                  and halving flow efficiency to <code>21%</code>.
                </li>
                <li>
                  <strong>Step 3 — Queue Explosion (WIP=18):</strong> At <code>ρ = 96%</code>, PR reviews stall 9 days
                  and branches drift into merge conflicts. Throughput <code>λ</code> collapses to{' '}
                  <code>2.5 items/wk</code>, cycle time explodes to <code>7.2 weeks (36 days)</code>, and flow
                  efficiency falls to <code>9%</code>—91% of calendar time is pure waiting!
                </li>
                <li>
                  <strong>Step 4 — Stop Starting, Start Finishing (WIP=5):</strong> Freezing new branch starts and
                  swarming reviews brings <code>L</code> back down to <code>5</code> and <code>ρ</code> to{' '}
                  <code>75%</code>, restoring throughput to <code>4.1 items/wk</code>, cycle time to{' '}
                  <code>1.2 weeks (6 days)</code>, and flow efficiency to <code>45%</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'littles-law-check',
          title: 'Retrieval Check: Little’s Law Diagnosis',
          subtitle: 'Spot the root cause of a 3-week PR cycle time.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An 8-engineer platform team completes 6 features per month on average, yet stakeholders complain each feature takes 3 months from kickoff to production."
              prompt="By Little’s Law (L = λW), how many features are currently sitting in-flight (WIP) across the team?"
              options={[
                {
                  id: 'a',
                  label: '18 features in-flight (L = 6/month × 3 months = 18)',
                  detail: 'Cutting WIP from 18 down to 6 would drop cycle time to ~1 month without changing throughput.',
                },
                { id: 'b', label: '2 features in-flight (L = 6 / 3 = 2)' },
                { id: 'c', label: '9 features in-flight (L = (6 + 3) = 9)' },
                { id: 'd', label: 'Little’s Law cannot apply because story points vary' },
              ]}
              correctId="a"
              explanation="Little’s Law states L = λ × W. With throughput λ = 6 features/month and cycle time W = 3 months, WIP L = 6 × 3 = 18 concurrent features. Halving WIP is the fastest lever to halve delivery latency."
            />
          ),
          notes: (
            <>
              <p>
                Every unmerged branch, half-built epic, and unreviewed RFC in your backlog is inventory sitting inside{' '}
                <code>L</code>, inflating <code>W</code> for every other item behind it.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cost-of-delay-wsjf',
      number: '4.2.2',
      title: 'Economic Prioritization: Cost of Delay & WSJF',
      depth: 'internals',
      summary:
        'Why highest-value-first prioritization loses money when job durations differ—and how Cost of Delay / Duration (WSJF) minimizes total economic waste.',
      terms: ['Cost of Delay', 'WSJF', 'Urgency Profile', 'CD3'],
      slides: [
        {
          id: 'cost-of-delay-primer',
          title: 'Cost of Delay, Urgency Profiles & WSJF Intuition',
          subtitle: 'Why prioritizing by total dollar value alone loses money—and how value-per-week divided by duration fixes it.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Cost of Delay (CoD) prices each week of waiting; WSJF / CD3 (CoD / Duration) ships high value-density work first to cut total lost value.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Core Economic Definitions</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div>
                      <strong>Cost of Delay (CoD):</strong> How much economic value is lost (or risk/penalty incurred) for
                      each week a project stays unshipped (<code>$/week</code>).
                    </div>
                    <div>
                      <strong>WSJF / CD3 (CoD / Duration):</strong> Weighted Shortest Job First (Cost of Delay Divided
                      by Duration)—value unlocked per week of team effort invested.
                    </div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">4 Cost of Delay Urgency Profiles</div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div><strong>1. Standard Linear:</strong> Steady weekly value once shipped (e.g., checkout uplift).</div>
                    <div><strong>2. Fixed-Date Cliff:</strong> Near-zero loss until deadline T*, then sudden penalty cliff.</div>
                    <div><strong>3. Intangible / Expedite:</strong> Slow burn today, catastrophic outage cliff later (cert expiry).</div>
                    <div><strong>4. Emergent / Time-Critical:</strong> Peak CoD right now, decaying as a market window closes.</div>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Two-Job Ordering Puzzle: Should Big Value Always Go First?</div>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Job</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Cost of Delay (CoD)</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Duration</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>WSJF (CoD / Dur)</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Impact When Run First</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>Job A</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>$10k / wk</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>1 wk</td>
                          <td style={{ padding: '0.35rem 0.5rem', color: 'var(--ok)', fontWeight: 700 }}>10 (Higher density)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Delays Job B by only 1 wk ($30k wait)</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>Job B</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>$30k / wk</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>10 wks</td>
                          <td style={{ padding: '0.35rem 0.5rem', color: 'var(--warn)', fontWeight: 700 }}>3 (Lower density)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Starves Job A for 10 wks ($100k wait)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Total Lost Value Comparison</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div>
                      <strong>WSJF Order (A → B):</strong> A ships Week 1 ($10k lost); B ships Week 11 ($330k lost) →{' '}
                      <strong style={{ color: 'var(--ok)' }}>$340k total delay cost</strong>.
                    </div>
                    <div>
                      <strong>Highest-CoD First (B → A):</strong> B ships Week 10 ($300k lost); A ships Week 11 ($110k
                      lost) → <strong style={{ color: 'var(--danger)' }}>$410k total delay cost ($70k wasted!)</strong>.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Most engineering roadmaps rank projects by &quot;value&quot; alone—ignoring both <strong>urgency</strong>{' '}
                (<code>Cost of Delay</code>) and <strong>opportunity cost of duration</strong>. Look at the 2-job table
                above:
              </p>
              <ul>
                <li>
                  <strong>Job B</strong> looks 3× more important on paper (<code>$30k/wk</code> vs <code>$10k/wk</code>).
                  If a team runs B first for 10 weeks, Job A sits idle the entire time, bleeding <code>10 × $10k = $100k</code>{' '}
                  before A even starts.
                </li>
                <li>
                  By running quick 1-week <strong>Job A</strong> first (<code>WSJF = 10/1 = 10</code> vs{' '}
                  <code>30/10 = 3</code>), you delay B by just 1 week (<code>$30k</code>) and immediately capture A&apos;s
                  stream—saving <strong>$70,000</strong> in pure economic waste.
                </li>
              </ul>
              <p>
                When scoring <code>CoD</code>, also identify which of the <strong>4 CoD urgency profiles</strong> fits
                each initiative: a <strong>Fixed-Date Cliff</strong> (like GDPR or Black Friday readiness) may have low
                CoD six months out, then shoot to infinity if you miss the date—while an{' '}
                <strong>Intangible / Expedite</strong> item (like an expiring root certificate or DB disk exhaustion)
                demands early scheduling before its cliff arrives.
              </p>
            </>
          ),
          references: [
            { label: 'The Principles of Product Development Flow (Ch. 2: Economic View)', authors: 'Donald G. Reinertsen', venue: 'Celeritas Publishing', year: 2009 },
          ],
        },
        {
          id: 'wsjf-derivation',
          title: 'Cost of Delay & WSJF (CD3) Optimality',
          subtitle: 'If two tasks wait behind one blocker, schedule the one with higher value-lost-per-week first.',
          tag: 'Decision Economics',
          visual: (
            <Derivation
              title="Proving Why Sorting by Cost of Delay / Duration (WSJF) Minimizes Loss"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define Cost of Delay (CoD) as economic value lost per unit time delayed',
                  tex: '\\text{CoD}_i = \\frac{\\Delta \\text{Value}_i}{\\Delta t} \\quad (\\$/\\text{week})',
                  note: 'Includes lost revenue, SLA penalties, compliance cliff risk, or engineering hours burned waiting.',
                },
                {
                  label: 'Compare serial schedules for Job A (CoD=$10k/wk, Dur=1 wk) and Job B (CoD=$30k/wk, Dur=10 wks)',
                  tex: '\\text{Loss}(A \\to B) = 1\\cdot \\text{CoD}_A + (1 + 10)\\cdot \\text{CoD}_B = 10\\text{k} + 330\\text{k} = \\$340\\text{k}',
                  note: 'Running the small high-density job A first delays B by only 1 week ($30k penalty).',
                },
                {
                  label: 'Contrast with naive "Highest Value First" (B → A)',
                  tex: '\\text{Loss}(B \\to A) = 10\\cdot \\text{CoD}_B + (10 + 1)\\cdot \\text{CoD}_A = 300\\text{k} + 110\\text{k} = \\$410\\text{k}',
                  note: 'Running huge job B first forces A to wait 10 weeks, wasting $70k more even though CoD_B > CoD_A!',
                },
                {
                  label: 'General optimality rule: Weighted Shortest Job First (WSJF / CD3)',
                  tex: '\\text{WSJF}_i = \\frac{\\text{CoD}_i}{\\text{Duration}_i} \\quad \\left(\\text{Job A: } \\frac{10}{1}=10 > \\text{Job B: } \\frac{30}{10}=3\\right)',
                  note: 'Scheduling in descending CoD/Duration order (Smith’s Rule) is provably optimal for minimizing weighted completion delay.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Donald Reinertsen calls <strong>Cost of Delay (CoD)</strong> the single most important missing variable in
                software engineering management. Teams routinely estimate effort (denominator) without ever quantifying
                what each week of waiting costs (numerator).
              </p>
              <p>
                Recognize the four classic <strong>CoD urgency profiles</strong>:
              </p>
              <ul>
                <li>
                  <strong>Standard Linear:</strong> Steady weekly value once shipped (e.g., conversion improvement).
                </li>
                <li>
                  <strong>Fixed-Date Cliff:</strong> Zero penalty until date <code>T*</code>, then step-function cliff
                  (regulatory deadline, holiday peak, contract renewal).
                </li>
                <li>
                  <strong>Intangible / Expedite:</strong> Slow steady burn today, catastrophic outage cliff later
                  (database storage exhaustion, expiring TLS root cert).
                </li>
                <li>
                  <strong>Emergent / Time-Critical:</strong> Peak CoD right now decaying over time (competitive launch
                  window).
                </li>
              </ul>
            </>
          ),
          references: [
            { label: 'The Principles of Product Development Flow (Ch. 2: Economic View)', authors: 'Donald G. Reinertsen', venue: 'Celeritas Publishing', year: 2009 },
          ],
        },
        {
          id: 'wsjf-check',
          title: 'Retrieval Check: WSJF Trade-Offs',
          subtitle: 'Prioritize three competing engineering initiatives under a single shared team.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A single platform team must sequence 3 projects: X (CoD=$50k/wk, Dur=10 wks), Y (CoD=$24k/wk, Dur=2 wks), Z (CoD=$15k/wk, Dur=3 wks)."
              prompt="Which execution order minimizes total Cost of Delay across all three projects?"
              options={[
                { id: 'a', label: 'X → Y → Z (highest CoD first)' },
                { id: 'b', label: 'Z → Y → X (lowest CoD last)' },
                { id: 'c', label: 'Run X, Y, and Z simultaneously at 33% capacity each' },
                {
                  id: 'd',
                  label: 'Y → Z → X (descending WSJF: 12 → 5 → 5, where Z finishes faster or ties)',
                  detail: 'WSJF(Y) = 24/2 = 12, WSJF(Z) = 15/3 = 5, WSJF(X) = 50/10 = 5.',
                },
              ]}
              correctId="d"
              explanation="WSJF(Y) = 24/2 = 12, WSJF(Z) = 15/3 = 5, WSJF(X) = 50/10 = 5. Doing Y first unlocks $24k/wk after just 2 weeks instead of starving both Y and Z for 10 weeks behind X (and running all 3 concurrently via multitasking delays every single release!)."
            />
          ),
          notes: (
            <>
              <p>
                Check the exact total delay cost across the three choices:
              </p>
              <ul>
                <li>
                  <strong>WSJF order (Y → Z → X):</strong> <code>WSJF(Y) = 24/2 = 12</code>,{' '}
                  <code>WSJF(Z) = 15/3 = 5</code>, <code>WSJF(X) = 50/10 = 5</code>. Y finishes at Week 2 (
                  <code>2 × $24k = $48k</code>), Z at Week 5 (<code>5 × $15k = $75k</code>), X at Week 15 (
                  <code>15 × $50k = $750k</code>) → <strong>$873k total loss</strong>.
                </li>
                <li>
                  <strong>Highest-CoD first (X → Y → Z):</strong> X finishes at Week 10 (<code>$500k</code>), Y waits
                  until Week 12 (<code>$288k</code>), Z until Week 15 (<code>$225k</code>) →{' '}
                  <strong>$1,013k total loss</strong> (wasting <strong>$140k</strong>!).
                </li>
                <li>
                  <strong>Option C (all 3 simultaneously at 33% capacity):</strong> The <em>worst</em> choice—none ship
                  until ~Week 15, burning <code>15 × ($50k + $24k + $15k) = $1,335k</code> (plus context-switching tax).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
