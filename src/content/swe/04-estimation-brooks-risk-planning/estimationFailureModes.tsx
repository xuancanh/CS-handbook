import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function ConeAndTailSkewSvg() {
  return (
    <svg
      viewBox="0 0 800 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Cone of Uncertainty narrowing across project phases alongside right-skewed software task duration probability density"
    >
      {/* Left Panel: Cone of Uncertainty */}
      <rect x="12" y="12" width="380" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="202" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Cone of Uncertainty (Boehm / McConnell)
      </text>

      {/* Axes */}
      <line x1="48" y1="54" x2="48" y2="214" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="48" y1="134" x2="372" y2="134" stroke="var(--border-strong)" strokeDasharray="4 3" strokeWidth="1.2" />
      <text x="42" y="64" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">4.0x</text>
      <text x="42" y="137" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0x</text>
      <text x="42" y="210" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">0.25x</text>

      {/* Cone Polygon */}
      <path
        d="M 60 58 Q 145 92, 230 118 T 365 134 L 230 148 Q 145 170, 60 206 Z"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="64" y="52" fontSize="8" fill="var(--danger)" fontWeight="650">Initial Concept (±4x)</text>
      <text x="155" y="88" fontSize="8" fill="var(--warn)" fontWeight="650">RFC Approved (±1.5x)</text>
      <text x="285" y="122" fontSize="8" fill="var(--ok)" fontWeight="650">Shipped (1.0x)</text>

      <text x="60" y="232" fontSize="8.5" fill="var(--text-muted)">Idea</text>
      <text x="148" y="232" fontSize="8.5" fill="var(--text-muted)">Specs</text>
      <text x="235" y="232" fontSize="8.5" fill="var(--text-muted)">Prototype</text>
      <text x="330" y="232" fontSize="8.5" fill="var(--text-muted)">GA</text>

      {/* Right Panel: Right-Skewed Task Duration */}
      <rect x="408" y="12" width="380" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="598" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why &quot;5 Days&quot; Averages 9+ Days (Lognormal Tail)
      </text>

      <line x1="440" y1="205" x2="766" y2="205" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="440" y1="54" x2="440" y2="205" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Right-skewed PDF curve */}
      <path
        d="M 442 204 C 455 190, 470 72, 494 72 C 520 72, 540 135, 595 170 C 655 195, 710 202, 762 204 Z"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="2"
      />

      {/* Markers well clear of curve */}
      <line x1="494" y1="72" x2="494" y2="205" stroke="var(--ok)" strokeDasharray="3 3" strokeWidth="1.4" />
      <text x="494" y="62" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">Mode: 4d</text>

      <line x1="538" y1="120" x2="538" y2="205" stroke="var(--accent)" strokeDasharray="3 3" strokeWidth="1.4" />
      <text x="562" y="112" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">p50: 6d</text>

      <line x1="628" y1="180" x2="628" y2="205" stroke="var(--danger)" strokeDasharray="3 3" strokeWidth="1.4" />
      <text x="665" y="160" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">p90: 14d (tail)</text>

      <text x="446" y="224" fontSize="8.5" fill="var(--text-muted)">0d (hard floor)</text>
      <text x="758" y="224" textAnchor="end" fontSize="8.5" fill="var(--text-muted)">20+ days (unbounded tail)</text>
    </svg>
  );
}

export const estimationFailureModesTopic: Topic = {
  id: 'estimation-failure-modes',
  number: '4.1',
  title: 'Why Estimates Fail & Brooks’s Law',
  summary:
    'Right-skewed tail uncertainty, Cone of Uncertainty, Hofstadter’s Law, Parkinson’s Law, and the formal quadratic communication & mentorship-tax proof of Brooks’s Law.',
  status: 'ready',
  sections: [
    {
      id: 'single-point-failure',
      number: '4.1.1',
      title: 'Why Single-Point Estimates Systematically Fail',
      depth: 'concept',
      summary:
        'A single-point estimate collapses an asymmetric, right-skewed probability distribution into its optimistic mode—virtually guaranteeing schedule overruns.',
      terms: ['Cone of Uncertainty', 'Hofstadter’s Law', 'Parkinson’s Law', 'Right-Skewed Tail', 'Planning Fallacy'],
      slides: [
        {
          id: 'why-estimates-feel-right-and-fail',
          title: 'Why Estimates Feel Right—and Still Fail',
          subtitle: 'Six core vocabulary terms that explain why honest happy-path guesses turn into late deliveries.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Engineers naturally quote the Mode (happy path), whereas schedules are governed by the right-skewed tail (p50, Mean, p85/p90) and Cone of Uncertainty.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Distribution Milestones (Mode, p50, Mean, p85/p90)</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div><strong>Mode:</strong> Most frequent happy-path duration when nothing unexpected goes wrong.</div>
                    <div><strong>Median (p50):</strong> The 50/50 halfway mark—half of runs finish sooner, half take longer.</div>
                    <div><strong>Mean (Expected Value):</strong> Arithmetic average across all outcomes, pulled up by rare blowups.</div>
                    <div><strong>Tail Percentile (p85 / p90):</strong> Reliable budget bound—85% or 90% of runs finish on or before this date.</div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Why Software Uncertainty Is Asymmetric</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div><strong>Right-Skewed Lognormal Tail:</strong> Tasks hit a hard floor near 0 days (you cannot finish in negative time), while surprises stretch rightward without a hard cap.</div>
                    <div><strong>Cone of Uncertainty (0.25x–4.0x):</strong> Early concept estimates can be off by 4x in either direction (a 16x span!) until specs, APIs, and prototypes resolve unknowns.</div>
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Tiny Example: 5 Past Password-Reset Tickets</div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>Observed durations: <strong>2d, 2d, 4d, 7d, 15d</strong> (30 days total across 5 tickets)</div>
                      <div><strong>Mode = 2d</strong> (most common happy path—what people instinctively quote)</div>
                      <div><strong>Median (p50) = 4d</strong> (middle run; quoting 2d misses 60% of the time)</div>
                      <div><strong>Mean = 6.0d</strong> (30 / 5) · <strong>p85/p90 ≈ 13–15d</strong> (driven by 1 auth bug)</div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">How to Read Estimates Without Illusion</div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>1. Always ask: <em>&quot;Is that number a Mode (target) or a p85 (commitment)?&quot;</em></div>
                      <div>2. Early in the Cone (0.25x–4.0x), quote a <strong>range</strong>, never a false point date.</div>
                      <div>3. Narrow the Cone by shipping a prototype or RFC—not by debating spreadsheets.</div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before blaming team discipline for missed dates, notice that &quot;how long will this take?&quot; has
                four different mathematical answers:
              </p>
              <ul>
                <li>
                  <strong>Mode (most likely happy-path duration):</strong> When engineers recall similar work, they picture
                  the smooth run—<code>2 days</code> in our 5-ticket password-reset example (<code>2d, 2d, 4d, 7d, 15d</code>).
                </li>
                <li>
                  <strong>Median (<code>p50</code>):</strong> Half of actual runs take <code>4 days</code> or less, and
                  half take more. Even a <code>p50</code> estimate fails half the time!
                </li>
                <li>
                  <strong>Mean (Expected Value):</strong> One 15-day ticket caused by an undocumented OAuth provider quirk
                  pulls the true average to <code>6.0 days</code>—<strong>3× the Mode</strong>.
                </li>
                <li>
                  <strong>Tail Percentile (<code>p85</code> / <code>p90</code>):</strong> Only when you budget near{' '}
                  <code>13–15 days</code> (or cut scope) do 85–90% of deliveries land on schedule.
                </li>
              </ul>
              <p>
                This asymmetry happens because software tasks follow a <strong>right-skewed lognormal tail</strong>: best
                cases are bounded near zero, whereas edge cases have no upper bound. On top of that, the{' '}
                <strong>Cone of Uncertainty</strong> starts at <strong>0.25× to 4.0×</strong> at initial product idea and
                only shrinks as concrete architecture decisions and prototypes eliminate unknowns.
              </p>
            </>
          ),
          references: [
            { label: 'Software Estimation: Demystifying the Black Art', authors: 'Steve McConnell', venue: 'Microsoft Press', year: 2006 },
          ],
        },
        {
          id: 'tail-skew-and-cone',
          title: 'Asymmetric Tails & the Cone of Uncertainty',
          subtitle: 'Software tasks have a hard floor at zero—and an unbounded right tail of unknown unknowns.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'A single-point estimate ("5 days") usually reports the mode—leaving >65% of actual probability mass to the right.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ConeAndTailSkewSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Worked Example: &quot;5-Day&quot; OAuth Integration</div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>1. Happy path (if SDK matches docs): <strong>4d (Mode)</strong></div>
                      <div>2. Token refresh bug in vendor sandbox: <strong>+3d</strong></div>
                      <div>3. Security review + audit log schema change: <strong>+6d</strong></div>
                      <div>Expected Value: <MathFormula tex="\mathbb{E}[T] \approx 7.8\text{d} \gg 4\text{d}" /></div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Three Psychological &amp; System Traps</div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div><strong>Planning Fallacy:</strong> Estimating best-case execution while ignoring integration &amp; review queues.</div>
                      <div><strong>Hofstadter&apos;s Law:</strong> &quot;It always takes longer than you expect, even when you take into account Hofstadter&apos;s Law.&quot;</div>
                      <div><strong>Parkinson&apos;s Law:</strong> Padding every subtask gets consumed locally; early finishes are never passed forward.</div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels of the diagram above from left to right:
              </p>
              <ol>
                <li>
                  <strong>Left Panel — Cone of Uncertainty (Boehm / McConnell):</strong> At <code>Idea</code> (left edge),
                  actual effort spans from <code>0.25x</code> to <code>4.0x</code> around the dashed <code>1.0x</code>{' '}
                  baseline (labeled <code>Initial Concept (±4x)</code>). Moving right to <code>Specs</code> and{' '}
                  <code>Prototype</code>, approving design docs narrows the band to <code>RFC Approved (±1.5x)</code>. Only
                  at <code>GA</code> does the cone collapse to <code>Shipped (1.0x)</code>. Uncertainty narrows{' '}
                  <em>only</em> when decisions and integrations are proven—not merely as calendar days pass.
                </li>
                <li>
                  <strong>Right Panel — Lognormal Tail Curve:</strong> Effort hits a hard vertical wall at{' '}
                  <code>0d (hard floor)</code>—you cannot finish in <code>-2 days</code> to offset a future outage. The
                  probability curve spikes quickly to its peak at <code>Mode: 4d</code> (the happy-path OAuth guess),
                  then slopes gently right past the median <code>p50: 6d</code> (meaning over half the area lies beyond 6
                  days!) and stretches past <code>p90: 14d (tail)</code> toward <code>20+ days (unbounded tail)</code>{' '}
                  whenever vendor sandbox bugs or security schema changes appear.
                </li>
              </ol>
              <Callout kind="pitfall" title="Why Local Task Buffers Fail (Goldratt's Insight)">
                Adding +50% safety padding inside every individual ticket fails because of{' '}
                <strong>Student Syndrome</strong> (starting late because buffer exists) and{' '}
                <strong>Parkinson&apos;s Law</strong> (work expands to fill allotted time). Buffers only protect schedules
                when extracted out of individual tasks and held as a <strong>shared project/critical-chain buffer</strong>.
              </Callout>
            </>
          ),
          references: [
            { label: 'Software Estimation: Demystifying the Black Art', authors: 'Steve McConnell', venue: 'Microsoft Press', year: 2006 },
            { label: 'Gödel, Escher, Bach (Hofstadter’s Law)', authors: 'Douglas Hofstadter', venue: 'Basic Books', year: 1979 },
          ],
        },
        {
          id: 'single-point-check',
          title: 'Retrieval Check: Interpreting Single-Point Estimates',
          subtitle: 'Predict why naive sums of "likely" task estimates miss deadlines.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A 4-stage feature has subtasks A, B, C, D. Each engineer quotes their most likely (mode) duration of 3 days, so leadership commits to 12 days total."
              prompt="Even with zero scope creep, why does this 12-day commitment fail roughly 75–90% of the time?"
              options={[
                { id: 'a', label: 'Engineers intentionally underestimate to please managers' },
                {
                  id: 'b',
                  label: 'Right-skewed task durations put the mode below the median/mean, and sequential sums accumulate positive tail surprises without negative offsets',
                  detail: 'Downside tail events add days while early finishes cannot go below the floor.',
                },
                { id: 'c', label: 'Cone of Uncertainty guarantees a fixed 4× multiplier on every sprint' },
                { id: 'd', label: 'Parkinson’s Law makes engineers work 4× slower on sequential tasks' },
              ]}
              correctId="b"
              explanation="Individual task durations are right-skewed: mode < p50 < mean. When you sum four sequential modes, each task has a >50% chance of exceeding its mode, and rare tail blowups in any single stage push the entire sum past 12 days."
            />
          ),
          notes: (
            <>
              <p>
                Even when each task is genuinely independent, summing modes (or even optimistic p50s) yields a joint
                on-time probability that collapses rapidly across serial steps. To forecast accurately, we must replace
                single-point commitments with ranges and percentiles (Section 4.3).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'brooks-law-formal',
      number: '4.1.2',
      title: 'Brooks’s Law: Communication Channels & Ramp-Up Tax',
      depth: 'mechanism',
      summary:
        'Why adding engineers to a late software project reduces short-term net throughput via O(N²) coordination overhead and senior mentorship drain.',
      terms: ['Brooks’s Law', 'Pairwise Channels', 'Mentorship Tax', 'Partitionability'],
      slides: [
        {
          id: 'brooks-derivation',
          title: 'Deriving the Brooks’s Law Output Cliff',
          subtitle: 'Pairwise alignment grows quadratically while onboarding drains existing experts.',
          tag: 'Formal Model',
          takeaway: 'Adding k engineers late reduces net team velocity whenever mentorship drain + quadratic coordination exceed newcomer output.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Brooks's Law: Communication & Ramp-Up Equation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Pairwise communication edges E(N) in an N-person team',
                    tex: 'E(N) = \\binom{N}{2} = \\frac{N(N-1)}{2}',
                    note: 'N = team headcount; E(N) = pairwise alignment paths for interfaces, state invariants, and merges.',
                  },
                  {
                    label: 'Steady-state effective output O_steady(N) with per-engineer rate p and channel tax c',
                    tex: 'O_{\\text{steady}}(N) = N \\cdot p - c \\cdot \\frac{N(N-1)}{2}',
                    note: 'p = solo engineer output rate; c = coordination drag per edge. N=5 → E=10; N=10 → E=45 (4.5× tax).',
                  },
                  {
                    label: 'Optimal team ceiling N* before marginal output turns negative',
                    tex: '\\frac{dO}{dN} = p - c\\left(N - \\frac{1}{2}\\right) = 0 \\implies N^* = \\frac{p}{c} + \\frac{1}{2}',
                    note: 'N* = headcount ceiling where coordination tax equals one more engineer’s output; above N*, adding staff lowers output.',
                  },
                  {
                    label: 'Transient late-addition shock ΔO_short(t) when adding k hires',
                    tex: '\\Delta O_{\\text{short}}(t) = \\underbrace{k \\cdot \\alpha(t)}_{\\text{newcomer ramp}} - \\underbrace{k \\cdot \\tau_{\\text{mentor}}(t)}_{\\text{senior drain}} - \\underbrace{c \\cdot \\Delta E}_{\\text{new edges}} < 0',
                    note: 'k = late hires; α(t) ≈ 0.1 newcomer output fraction; τ_mentor(t) ≈ 0.35 senior drain; ΔE = E(N+k) − E(N) new channels.',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Steady-State Variables</div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div><strong>N:</strong> Current team headcount · <strong>E(N):</strong> Pairwise channels <code>N(N−1)/2</code></div>
                    <div><strong>p:</strong> Nominal output per engineer · <strong>c:</strong> Sync drag per channel</div>
                    <div><strong>N*:</strong> Optimal ceiling (<code>p/c + 0.5</code>) where marginal output hits zero</div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Late-Addition Shock Variables</div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div><strong>k:</strong> Late-added engineers · <strong>ΔE:</strong> New channels <code>E(N+k) − E(N)</code></div>
                    <div><strong>α(t):</strong> Newcomer ramp productivity fraction at week <code>t</code> (starts ~0.1)</div>
                    <div><strong>τ_mentor(t):</strong> Senior capacity consumed mentoring each hire (~0.35)</div>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In 1975, Fred Brooks observed on IBM OS/360 that{' '}
                <em>&quot;adding manpower to a late software project makes it later.&quot;</em> Two distinct mechanisms
                drive this result:
              </p>
              <ol>
                <li>
                  <strong>Quadratic Coordination Overhead:</strong> In a tightly coupled component,{' '}
                  <code>N</code> engineers create <code>N(N−1)/2</code> pairwise communication paths. Going from 4 to 8
                  engineers doubles headcount but multiplies edges from <strong>6 to 28</strong> (4.7×).
                </li>
                <li>
                  <strong>Senior Mentorship Tax:</strong> Newcomers cannot contribute at full productivity on day 1.
                  Every new engineer consumes 25–40% of an experienced engineer&apos;s focus for code reviews, architecture
                  walkthroughs, and environment setup—pulling your <em>fastest</em> contributors off the critical path
                  precisely when the deadline is nearest.
                </li>
              </ol>
              <Callout kind="invariant" title="When Does Adding People NOT Trigger Brooks's Law?">
                Brooks&apos;s Law governs <strong>sequentially coupled</strong> work sharing mutable state and interfaces.
                Embarrassingly parallel, cleanly partitioned work (independent UI localization, separate microservices
                behind frozen API contracts, isolated test suites) scales far better—though onboarding mentorship tax
                still exists for the first 2–4 weeks.
              </Callout>
            </>
          ),
          references: [
            { label: 'The Mythical Man-Month', authors: 'Frederick P. Brooks Jr.', venue: 'Addison-Wesley', year: 1975 },
          ],
        },
        {
          id: 'brooks-channel-chart',
          title: 'Pairwise Channels vs. Team Size (The Two-Pizza Ceiling)',
          subtitle: 'Why high-performing orgs split teams at 6–8 engineers instead of scaling to 18.',
          tag: 'Scaling Cliff',
          visual: (
            <MetricChart
              title="Pairwise Communication Channels E(N) = N(N−1)/2"
              defaultScale="linear"
              items={[
                { label: 'N = 4 (Tiny Cell)', sublabel: 'Minimal sync overhead', value: 6, displayValue: '6 channels', tone: 'ok' },
                { label: 'N = 7 (Two-Pizza Team)', sublabel: 'High cohesion sweet spot', value: 21, displayValue: '21 channels', tone: 'teal' },
                { label: 'N = 10 (Stretched Squad)', sublabel: 'Standups & PRs begin dragging', value: 45, displayValue: '45 channels', tone: 'accent' },
                { label: 'N = 14 (Monolith Team)', sublabel: 'Sub-factions & duplicated work', value: 91, displayValue: '91 channels', tone: 'warn' },
                { label: 'N = 20 (All-Hands Chaos)', sublabel: '31.7× edges of N=4 for 5× staff', value: 190, displayValue: '190 channels', tone: 'danger' },
              ]}
              footnote="Reducing a 14-person squad into two 7-person squads with a clean API boundary cuts internal channels from 91 to 21 + 21 + 1 cross-team contract = 43!"
            />
          ),
          notes: (
            <>
              <p>
                Walk down the five bars to feel how fast quadratic <code>N(N−1)/2</code> growth overtakes linear staffing:
              </p>
              <ul>
                <li>
                  <strong>N = 4 (Tiny Cell) → 6 channels:</strong> Minimal sync overhead; everyone shares context without
                  formal sub-teams.
                </li>
                <li>
                  <strong>N = 7 (Two-Pizza Team) → 21 channels:</strong> High-cohesion sweet spot—3.5× the edges of{' '}
                  <code>N = 4</code> for 1.75× headcount, still small enough for one daily standup.
                </li>
                <li>
                  <strong>N = 10 (Stretched Squad) → 45 channels:</strong> Over double the edges of <code>N = 7</code>;
                  standups, RFC reviews, and PR queues noticeably slow down.
                </li>
                <li>
                  <strong>N = 14 (Monolith Team) → 91 channels:</strong> Sub-factions and duplicated work appear as
                  shared context breaks down.
                </li>
                <li>
                  <strong>N = 20 (All-Hands Chaos) → 190 channels:</strong> 31.7× the edges of <code>N = 4</code> for
                  only 5× the staff—coordination consumes most of the week.
                </li>
              </ul>
              <p>
                Notice why <strong>modular architecture</strong> (Chapter 2) and <strong>team size</strong> are duals
                (Conway&apos;s Law): splitting an all-to-all mesh of 14 engineers (91 channels) into two decoupled teams of
                7 behind one clean API boundary cuts total channels from <strong>91</strong> to{' '}
                <strong>21 + 21 + 1 = 43</strong>—more than halving coordination tax without firing anyone.
              </p>
            </>
          ),
        },
        {
          id: 'brooks-check',
          title: 'Retrieval Check: Rescuing a Slipping Launch',
          subtitle: 'Apply Brooks’s Law to a real Staff Engineering triage decision.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A payments migration has 3 weeks left before a hard compliance deadline, and the 5-person team is ~2 weeks behind on core ledger state-machine changes."
              prompt="Which intervention is MOST likely to hit the 3-week deadline?"
              options={[
                { id: 'a', label: 'Transfer 5 engineers from the mobile team tomorrow to double coding speed' },
                { id: 'b', label: 'Mandate 60-hour weeks so existing engineers produce 50% more code' },
                {
                  id: 'c',
                  label: 'Cut non-critical scope off the critical path and offload orthogonal tasks (e.g., isolated compliance docs/dashboards) rather than injecting newcomers into the core state machine',
                  detail: 'Protects senior focus on the coupled core while shedding non-essential work.',
                },
                { id: 'd', label: 'Split the 5 engineers into 5 solo teams working on separate long-lived branches' },
              ]}
              correctId="c"
              explanation="Injecting 5 mobile engineers into a coupled ledger state machine with 3 weeks left triggers Brooks’s Law (28→45 channels + severe mentorship drain). Descoping non-critical features and isolating orthogonal peripheral tasks preserves core throughput."
            />
          ),
          notes: (
            <>
              <p>
                Brooks&apos;s famous summary applies directly here: <em>&quot;Nine women cannot make a baby in one month.&quot;</em>{' '}
                When a schedule slips late in the cycle, your real levers are <strong>scope reduction</strong>,{' '}
                <strong>interface decoupling</strong>, and <strong>removing blockers</strong>—not emergency headcount
                injection into the critical path.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
