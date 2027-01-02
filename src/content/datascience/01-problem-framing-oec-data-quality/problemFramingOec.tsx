import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { OecMissingnessBiasLab } from './labs/OecMissingnessBiasLab';

function OecDecompositionSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="OEC decomposition from vague executive goal through measurable primary criterion, leading proxy metrics, and protective guardrails"
    >
      {/* Top: Executive Ambiguity */}
      <rect x="235" y="10" width="350" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="410" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Ambiguous Goal: &ldquo;Make Search Better&rdquo;
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Unmeasurable until translated into direction, horizon &amp; trade-offs
      </text>

      {/* Arrows down */}
      <line x1="410" y1="54" x2="410" y2="78" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="145" y1="78" x2="675" y2="78" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="145" y1="78" x2="145" y2="96" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="410" y1="78" x2="410" y2="96" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="675" y1="78" x2="675" y2="96" stroke="var(--danger)" strokeWidth="1.5" />

      {/* Left: Short-term Proxy */}
      <rect x="20" y="96" width="250" height="92" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="145" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Short-Term Proxy Signal
      </text>
      <text x="145" y="135" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Successful Sessions (Click + &ge;30s Dwell)
      </text>
      <text x="145" y="152" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Fast &amp; high-SNR within a 7–14 day test
      </text>
      <text x="145" y="170" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--warn)">
        Risk: raw clicks invite clickbait!
      </text>

      {/* Center: OEC */}
      <rect x="285" y="96" width="250" height="92" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="410" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Overall Evaluation Criterion (OEC)
      </text>
      <text x="410" y="135" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Single weighted decision rule for ship/no-ship
      </text>
      <text x="410" y="152" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        OEC = 0.6·SatSession + 0.4·Repeat7d
      </text>
      <text x="410" y="170" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Directionally aligned with 1-year LTV
      </text>

      {/* Right: Guardrails */}
      <rect x="550" y="96" width="250" height="92" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="675" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        3. Guardrail Constraints
      </text>
      <text x="675" y="135" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        P99 Latency &le; 180 ms, Quick-Bounce &le; 28%
      </text>
      <text x="675" y="152" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Trust, safety, crash rate &amp; margin floors
      </text>
      <text x="675" y="170" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--danger)">
        Veto ship even if OEC is positive
      </text>

      {/* Bottom synthesis bar */}
      <rect x="20" y="206" width="780" height="46" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="410" y="226" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Decision Rule: Ship iff OEC lift &gt; 0 (statistically &amp; practically significant) AND all Guardrails stay green
      </text>
      <text x="410" y="242" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Separates &ldquo;what we want more of&rdquo; (OEC) from &ldquo;what we refuse to break&rdquo; (Guardrails)
      </text>
    </svg>
  );
}

export const oecAndMetricDesignTopic: Topic = {
  id: 'oec-and-metric-design',
  number: '1.1',
  title: 'Problem Framing, OEC & Goodhart Pathologies',
  summary:
    'Turn ambiguous product goals into an Overall Evaluation Criterion (OEC), separate primary drivers from guardrails, and diagnose Goodhart traps before shipping.',
  status: 'ready',
  sections: [
    {
      id: 'translating-ambiguity-oec',
      number: '1.1.1',
      title: 'Translating Ambiguity into an Overall Evaluation Criterion',
      depth: 'concept',
      summary:
        'Why vague product goals stall teams, how to define an OEC from scratch, and a concrete search-ranking launch example.',
      terms: ['OEC', 'North Star Metric', 'Proxy Metric', 'Guardrail Metric', 'Sensitivity'],
      slides: [
        {
          id: 'oec-motivation-primer',
          title: 'Why "Improve Engagement" Fails: The OEC Primer',
          subtitle: 'Every product metric term defined clearly before any math',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Without one agreed-upon OEC, teams cherry-pick whichever dashboard chart turned green.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Motivating Dilemma:</strong> Your search team tests a new ranking model.
                  Clicks rise <strong>+4.0%</strong>, time-on-page drops <strong>-9.0%</strong>, and
                  7-day return visits stay flat. Should you ship? Without an agreed decision rule,
                  engineering argues &ldquo;more clicks = win&rdquo; while product argues &ldquo;lower
                  dwell = confused users.&rdquo;
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">North Star vs. OEC</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>North Star Metric:</strong> The company&apos;s long-term value compass
                      (e.g., 12-month retained revenue). Too slow to move in a 2-week experiment.
                      <br />
                      <strong>OEC (Overall Evaluation Criterion):</strong> A single, quantitative
                      short-term decision metric (or weighted composite) agreed upon{' '}
                      <em>before</em> running a test that predicts long-term value.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Proxy vs. Guardrail Metrics</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Proxy Metric:</strong> A fast, sensitive surrogate measured during a
                      short experiment that correlates causally with the North Star (e.g., satisfied
                      30s-dwell clicks).
                      <br />
                      <strong>Guardrail Metric:</strong> A do-not-harm boundary (e.g., p99 latency,
                      crash rate, refund rate) that vetoes a launch even if the OEC wins.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Diagnostic / Secondary Metrics</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Diagnostic Metrics</strong> explain <em>why</em> the OEC moved (e.g.,
                    zero-result query rate, scroll depth, result rank position). They debug models
                    but do not directly decide ship/no-ship, preventing post-hoc cherry-picking across
                    50 dashboard tiles.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Most real-world data science problems do not start with a clean loss function—they start
                with an ambiguous request like <em>&ldquo;increase user engagement&rdquo;</em> or{' '}
                <em>&ldquo;make onboarding smoother.&rdquo;</em> If two teams read that goal
                differently, one optimizes raw pageviews while another optimizes checkout speed, and
                their experiments actively fight each other.
              </p>
              <p>
                Kohavi et al. (2009, 2020) popularized the <strong>Overall Evaluation Criterion (OEC)</strong>{' '}
                as an engineering contract: before looking at experiment data, stakeholders commit to{' '}
                <strong>one</strong> scalar criterion for &ldquo;better,&rdquo; paired with explicit{' '}
                <strong>guardrails</strong> for &ldquo;do not break.&rdquo;
              </p>
              <Callout kind="invariant" title="One Decision Rule, Many Diagnostics">
                You should track dozens of diagnostic metrics to understand user behavior, but only
                one OEC should govern the launch decision. Multiple unranked primary metrics turn every
                A/B test into a negotiation.
              </Callout>
            </>
          ),
        },
        {
          id: 'oec-decomposition-diagram',
          title: 'Anatomy of an OEC Architecture',
          subtitle: 'Connecting executive strategy to fast experimental signals and safety floors',
          tag: 'Visual Model',
          takeaway:
            'A well-framed OEC pairs a directionally validated short-term proxy with hard guardrail constraints.',
          visual: <OecDecompositionSvg />,
          notes: (
            <>
              <p>
                Walk through the diagram from top to bottom to see how ambiguity becomes an operational
                metric spec:
              </p>
              <ol>
                <li>
                  <strong>Start with the North Star thesis:</strong> Why does the business exist? For a
                  search engine, returning users who trust results drive long-term value—not trapped
                  users clicking repeatedly in frustration.
                </li>
                <li>
                  <strong>Box 1 (Short-Term Proxy):</strong> Because 1-year retention takes a year to
                  observe, we need a proxy visible within days. Notice the critical quality filter:{' '}
                  <em>Click + &ge;30s Dwell</em> rather than raw clicks.
                </li>
                <li>
                  <strong>Box 2 (Composite OEC):</strong> When two dimensions matter (e.g., immediate
                  task satisfaction and 7-day repeat usage), combine them explicitly with pre-registered
                  weights: <MathFormula tex="\text{OEC} = 0.6 \cdot \text{SatSession} + 0.4 \cdot \text{Repeat}_{7d}" />.
                </li>
                <li>
                  <strong>Box 3 (Guardrails):</strong> Instead of cramming latency, ad load, and
                  support tickets into one messy weighted sum, isolate them as crisp binary pass/fail
                  gates.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'oec-worked-example',
          title: 'Worked Example: Raw Clicks vs. Quality-Weighted OEC',
          subtitle: 'Calculating a launch decision step by step on 1,000 test sessions',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Raw CTR rewards clickbait (+20% clicks) even when net satisfied sessions drop -20%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Observed Data: 1,000 Search Sessions per Arm</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Arm (n = 1,000 sessions)</th>
                      <th>Total Clicks</th>
                      <th>Quick-Bounce (&lt;5s)</th>
                      <th>Satisfied (&ge;30s)</th>
                      <th>Raw CTR</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Control (Baseline)</td>
                      <td className="mono">300</td>
                      <td className="mono">50 (16.7% of clicks)</td>
                      <td className="mono">250</td>
                      <td className="mono">30.0%</td>
                    </tr>
                    <tr className="state-trace-row fault">
                      <td style={{ fontWeight: 600 }}>Variant A (Clickbait Ranker)</td>
                      <td className="mono">360</td>
                      <td className="mono">160 (44.4% of clicks)</td>
                      <td className="mono">200</td>
                      <td className="mono" style={{ color: 'var(--warn)' }}>36.0% (+20% rel)</td>
                    </tr>
                    <tr className="state-trace-row changed">
                      <td style={{ fontWeight: 600 }}>Variant B (Direct-Answer Ranker)</td>
                      <td className="mono">290</td>
                      <td className="mono">20 (6.9% of clicks)</td>
                      <td className="mono">270</td>
                      <td className="mono">29.0% (-3.3% rel)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">
                    Step-by-Step OEC Calculation: OEC = (+1)·Satisfied − (1.5)·QuickBounce
                  </div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Control OEC per 1,000 sessions:</span>
                      <span className="mono">250 − 1.5(50) = 250 − 75 = +175.0 (+0.175/session)</span>
                    </div>
                    <div className="kv-row">
                      <span>Variant A (Clickbait) OEC:</span>
                      <span className="mono" style={{ color: 'var(--danger)' }}>
                        200 − 1.5(160) = 200 − 240 = −40.0 (−0.040/session)
                      </span>
                    </div>
                    <div className="kv-row">
                      <span>Variant B (Direct Answer) OEC:</span>
                      <span className="mono" style={{ color: 'var(--ok)' }}>
                        270 − 1.5(20) = 270 − 30 = +240.0 (+0.240/session, +37.1% lift!)
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.84rem' }}>
                    <strong>Result:</strong> Naive CTR would have shipped Variant A (+36% vs 30%) and
                    killed Variant B (29% vs 30%). The quality-weighted OEC immediately flags Variant A
                    as destructive (−40 vs +175) and ships Variant B (+240 vs +175).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how concrete numbers expose the flaw in naive metrics immediately. Variant A
                boosted raw clicks from 300 to 360 (+20% relative lift), which looks like a huge win on
                a naive CTR dashboard. Yet 160 of those clicks bounced back in under 5 seconds because
                the snippet misled the user.
              </p>
              <p>
                By assigning a penalty weight of <MathFormula tex="-1.5" /> to quick-bounces (reflecting
                wasted user time and trust erosion) and <MathFormula tex="+1.0" /> to satisfied clicks,
                the OEC evaluates to <MathFormula tex="175" /> for Control, <MathFormula tex="-40" />{' '}
                for Variant A, and <MathFormula tex="240" /> for Variant B. Variant B wins cleanly even
                though its raw click count slightly dropped because good answers resolved some queries
                faster.
              </p>
            </>
          ),
        },
        {
          id: 'oec-formal-desiderata',
          title: 'Formal Desiderata & Validation Check',
          subtitle: 'Directionality, Sensitivity, Non-Gameability, and Check',
          tag: 'Theory & Check',
          takeaway:
            'A valid OEC balances sensitivity (low variance) with directional validity (predicts long-term LTV).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Four Formal Requirements of an OEC</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div style={{ minWidth: 0, fontSize: '0.82rem' }}>
                    <strong>1. Directionality (Alignment):</strong> If <MathFormula tex="\Delta \text{OEC} > 0" />,
                    then <MathFormula tex="\Delta \text{LTV}_{\infty} > 0" /> across historical launches
                    (<MathFormula tex="\text{Corr}(\Delta \text{OEC}, \Delta \text{LTV}) \gg 0" />).
                  </div>
                  <div style={{ minWidth: 0, fontSize: '0.82rem' }}>
                    <strong>2. Sensitivity (Statistical Power):</strong> Small enough variance{' '}
                    <MathFormula tex="\sigma^2" /> that realistic 1–2% product improvements reach{' '}
                    <MathFormula tex="80\%" /> power inside a 14-day test window.
                  </div>
                  <div style={{ minWidth: 0, fontSize: '0.82rem' }}>
                    <strong>3. Non-Gameability:</strong> Cannot be inflated by degrading UX (e.g.,
                    splitting one checkout page into three pages to triple &ldquo;pageviews&rdquo;).
                  </div>
                  <div style={{ minWidth: 0, fontSize: '0.82rem' }}>
                    <strong>4. Attribution Clarity:</strong> Attributable to user-level randomized
                    units without cross-user leakage or delayed reporting lags.
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="Your subscription streaming app wants to choose an OEC for homepage ranking experiments. Which candidate best satisfies directionality, sensitivity, and non-gameability?"
                scenario="14-day A/B tests on 500k users; North Star is 12-month retained subscription revenue."
                options={[
                  {
                    id: 'a',
                    label: '12-month retained subscription revenue measured directly',
                    detail: 'Perfect alignment, zero proxy error',
                  },
                  {
                    id: 'b',
                    label: 'Total homepage thumbnail clicks per user',
                    detail: 'High sensitivity, updates in minutes',
                  },
                  {
                    id: 'c',
                    label: 'Quality-streams (>=10 min watched) per user + p99 buffering guardrail',
                    detail: 'Sensitive in 14 days and filters out accidental/clickbait starts',
                  },
                  {
                    id: 'd',
                    label: 'Number of distinct thumbnails scrolled past',
                    detail: 'Very low variance across sessions',
                  },
                ]}
                correctId="c"
                explanation="Option A fails sensitivity (requires waiting 12 months per experiment). Option B rewards clickbait thumbnails that users abandon after 15 seconds. Option D rewards worse ranking (more scrolling to find something good). Option C filters hollow clicks via the 10-minute watch threshold while protecting playback quality with a buffering guardrail."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Every metric sits on a fundamental Pareto frontier between <strong>alignment</strong>{' '}
                (how closely it matches true long-term business value) and <strong>sensitivity</strong>{' '}
                (how fast it detects real treatment effects). Long-term revenue has 100% alignment but
                terrible sensitivity in a 2-week test. Raw clicks have huge sensitivity but terrible
                alignment.
              </p>
              <p>
                Staff data scientists calibrate proxies using <strong>meta-analysis over past
                experiments</strong> (sometimes called <em>surrogate index</em> validation, covered in
                detail in later chapters): you run 10–20 historical tests out to 6–12 months and measure
                which 14-day metrics actually predicted the long-term winners without false positives.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'goodhart-guardrails-proxies',
      number: '1.2',
      title: 'Guardrails, Proxy Metrics & Goodhart Pathologies',
      depth: 'internals',
      summary:
        'Goodhart’s Law failure modes, state trace of an objective-gaming spiral, SQL guardrail checks, and an interactive OEC/Goodhart lab.',
      terms: ["Goodhart's Law", 'Campbell’s Law', 'Surrogate Drift', 'Proxy Collapse', 'Guardrail Veto'],
      slides: [
        {
          id: 'goodhart-taxonomy',
          title: 'Goodhart’s Law: Four Ways Proxy Metrics Break',
          subtitle: 'When a measure becomes a target, it ceases to be a good measure',
          tag: 'Failure Taxonomy',
          fragments: 2,
          takeaway:
            'Every proxy works passively until an optimizer (human team or RL policy) maximizes it hard enough to break its correlation with truth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Manheim &amp; Garrabrant (2018) Four Goodhart Regimes</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div style={{ minWidth: 0, fontSize: '0.81rem' }}>
                    <strong>1. Regressional Goodhart:</strong> Selecting on the noisy proxy{' '}
                    <MathFormula tex="P = V + \epsilon" /> picks extreme positive noise{' '}
                    <MathFormula tex="\epsilon" /> rather than true value <MathFormula tex="V" />{' '}
                    (winner&apos;s curse).
                  </div>
                  <div style={{ minWidth: 0, fontSize: '0.81rem' }}>
                    <strong>2. Extremal Goodhart:</strong> A linear correlation between proxy{' '}
                    <MathFormula tex="P" /> and value <MathFormula tex="V" /> breaks in extreme tails
                    (e.g., pushing notifications from 1/day to 20/day).
                  </div>
                  <Fragment index={1}>
                    <div style={{ minWidth: 0, fontSize: '0.81rem' }}>
                      <strong>3. Causal Goodhart:</strong> Intervening on <MathFormula tex="P" />{' '}
                      when <MathFormula tex="V \to P" /> (non-causal symptom) fails to move{' '}
                      <MathFormula tex="V" /> (like turning up a thermometer to warm a room).
                    </div>
                  </Fragment>
                  <Fragment index={2}>
                    <div style={{ minWidth: 0, fontSize: '0.81rem' }}>
                      <strong>4. Adversarial Goodhart:</strong> Agents actively game the proxy once
                      incentives attach (e.g., support reps closing tickets early to hit &ldquo;fast
                      resolution SLA&rdquo;).
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Marilyn Strathern summarized Charles Goodhart&apos;s observation cleanly:{' '}
                <em>&ldquo;When a measure becomes a target, it ceases to be a good measure.&rdquo;</em>{' '}
                In production data science, this is not philosophical—it is the #1 reason teams ship
                &ldquo;winning&rdquo; A/B tests that hurt annual revenue.
              </p>
              <p>
                Notice the distinction between <strong>Causal Goodhart</strong> and{' '}
                <strong>Extremal Goodhart</strong>. If engaged users happen to open the settings page
                often, optimizing a button to force users into Settings exploits a non-causal correlation
                (Causal Goodhart). Meanwhile, pushing a valid lever like promo emails from 1/week to
                10/week hits an inverted-U curve where unsubscribes explode (Extremal Goodhart).
              </p>
            </>
          ),
        },
        {
          id: 'goodhart-state-trace',
          title: 'Anatomy of a Goodhart Spiral Over 4 Quarters',
          subtitle: 'Step-by-step state trace as a team optimizes an unguarded notification CTR',
          tag: 'State Trace',
          takeaway:
            'Short-term proxy wins mask silent cohort erosion until Q3–Q4 when retention collapses.',
          visual: (
            <StateTrace
              title="Push Notification Optimization Under Naive CTR OEC"
              columns={['Metric / State', 'Observed Value', 'Quarter Transition']}
              steps={[
                {
                  label: 'Q1 Baseline',
                  status: 'normal',
                  summary: '2 relevant pushes/week; high user trust and healthy 90-day retention.',
                  state: {
                    'Pushes / User / Wk': '2.0',
                    'Push Open Rate (Proxy)': '18.0%',
                    'Total Opens / User / Wk': '0.36',
                    'Opt-Out Rate': '1.2%',
                    '90-Day Retention': '62.0%',
                  },
                },
                {
                  label: 'Q2 Volume Ramp',
                  status: 'ok',
                  summary: 'Team launches ML trigger sending 6 pushes/wk. Total opens jump +122%—celebrated as a huge win!',
                  state: {
                    'Pushes / User / Wk': '6.0',
                    'Push Open Rate (Proxy)': '13.3%',
                    'Total Opens / User / Wk': '0.80',
                    'Opt-Out Rate': '4.8%',
                    '90-Day Retention': '60.5%',
                  },
                },
                {
                  label: 'Q3 Clickbait & Urgency',
                  status: 'fault',
                  summary: 'Urgent ("Your reward expires!") templates boost opens to 1.05/wk, but opt-outs hit 14% and retention falls.',
                  state: {
                    'Pushes / User / Wk': '10.0',
                    'Push Open Rate (Proxy)': '10.5%',
                    'Total Opens / User / Wk': '1.05',
                    'Opt-Out Rate': '14.5%',
                    '90-Day Retention': '54.0%',
                  },
                },
                {
                  label: 'Q4 Proxy Collapse',
                  status: 'fault',
                  summary: 'Reachable users shrunk via OS-level push opt-outs; both opens AND retention now crater below Q1 baseline.',
                  state: {
                    'Pushes / User / Wk': '12.0 (sent to fewer users)',
                    'Push Open Rate (Proxy)': '4.0%',
                    'Total Opens / User / Wk': '0.28',
                    'Opt-Out Rate': '38.0%',
                    '90-Day Retention': '47.5%',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through Q1 to Q4 above. In Q2, the team shipped because{' '}
                <code>Total Opens / User / Wk</code> jumped from <code>0.36</code> to <code>0.80</code>,
                and the small drop in retention (<code>62.0% → 60.5%</code>) hadn&apos;t yet materialized
                inside a 14-day test.
              </p>
              <p>
                Because push notifications are an exhaustible user-attention budget, Q3 pushed opt-outs
                to 14.5%, permanently shrinking the addressable audience. By Q4, even the proxy collapsed
                below Q1. Placing a hard guardrail on <strong>Notification Opt-Out Rate (&le; 2.0%)</strong>{' '}
                and <strong>Unsubscribe-Adjusted LTV</strong> catches this spiral in Q2.
              </p>
            </>
          ),
        },
        {
          id: 'guardrail-sql-sota',
          title: 'Production Guardrail Evaluation & 2024–2026 Proxy Calibration',
          subtitle: 'Implementing user-level OEC + guardrail checks and modern long-term calibration',
          tag: 'Internals & SOTA',
          takeaway:
            'Always aggregate numerators and denominators to the randomized user unit before checking OEC and guardrails.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="User-Level OEC & Guardrail Aggregation"
                filename="oec_guardrails.sql"
                language="sql"
                code={`WITH user_metrics AS (
  SELECT
    a.variant,
    a.user_id,
    COUNT(DISTINCT CASE WHEN s.dwell_sec >= 30 THEN s.session_id END) AS sat_sessions,
    COUNT(DISTINCT CASE WHEN s.dwell_sec < 5 THEN s.session_id END)  AS quick_bounces,
    MAX(s.p99_latency_ms)                                            AS user_p99_ms,
    MAX(CASE WHEN e.event_type = 'push_opt_out' THEN 1 ELSE 0 END)   AS opted_out
  FROM exp_assignments a
  LEFT JOIN search_sessions s
    ON s.user_id = a.user_id AND s.ts >= a.assigned_at
  LEFT JOIN user_events e
    ON e.user_id = a.user_id AND e.ts >= a.assigned_at
  GROUP BY a.variant, a.user_id
)
SELECT
  variant,
  COUNT(*)                                        AS n_assigned_users,
  AVG(sat_sessions - 1.5 * quick_bounces)         AS mean_oec,
  AVG(opted_out)                                  AS opt_out_rate,
  PERCENTILE_CONT(0.99) WITHIN GROUP (ORDER BY user_p99_ms) AS tail_latency_ms
FROM user_metrics
GROUP BY variant;`}
                steps={[
                  {
                    title: 'Anchor on exp_assignments',
                    lines: [1, 8],
                    tag: 'Denominator',
                    explanation:
                      'Start from the randomized assignment table with LEFT JOIN so non-returning users count as 0 rather than vanishing (preventing survivor bias).',
                  },
                  {
                    title: 'Filter by assigned_at timestamp',
                    lines: [9, 12],
                    tag: 'Leakage',
                    explanation:
                      'Exclude pre-assignment activity; including pre-experiment sessions dilutes treatment effects and adds noise.',
                  },
                  {
                    title: 'Compute OEC and guardrails per user',
                    lines: [4, 7, 15, 19],
                    tag: 'Unit of Analysis',
                    explanation:
                      'One row per randomized user_id ensures valid standard errors and checks both the primary OEC and hard guardrails in one pass.',
                  },
                ]}
              />

              <Callout kind="research" title="2024–2026 SOTA: Surrogate Indices &amp; Reward-Model Overoptimization">
                Modern experimentation platforms (e.g., Netflix, Meta, and LLM-product teams) pair{' '}
                <strong>Athey–Chetty Surrogate Indices</strong> (learning a weighted combination of
                short-term signals trained to predict 6-to-12-month retention across historical
                experiments) with <strong>KL-regularized proxy guardrails</strong>—borrowing directly
                from RLHF reward-hacking prevention so ranking models cannot drift too far from a
                trusted behavioral baseline.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the SQL pattern: we <code>LEFT JOIN</code> sessions onto{' '}
                <code>exp_assignments</code> and group by <code>user_id</code> first. Never average
                directly across raw session rows when randomization happened at the user level—power
                users with 50 sessions would dominate the metric and break independence.
              </p>
              <p>
                In 2024–2026 AI-powered products (like conversational search or feed recommenders),
                teams face an even sharper Goodhart challenge: LLM reward models and automated judges
                can be gamed by verbosity or sycophancy. Modern platforms treat proxy weights as dynamic
                parameters audited quarterly via holdout cohorts (long-term backtests) to detect{' '}
                <strong>surrogate drift</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'oec-interactive-lab-slide',
          title: 'Interactive Lab & Synthesis Check',
          subtitle: 'Experiment with OEC weights, optimizer pressure, and guardrail thresholds',
          tag: 'Hands-On Lab',
          takeaway:
            'Tight guardrails block Goodhart failures early, while proper quality weights align optimization with LTV.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <OecMissingnessBiasLab />
              <CheckQuestion
                prompt="In the OEC & Goodhart tab, set Raw Click Weight = 90%, Optimizer Aggressiveness = 80%, and Guardrail Cap = 45%. What happens?"
                options={[
                  { id: 'a', label: 'Guardrail blocks the ship immediately' },
                  {
                    id: 'b',
                    label: 'Proxy OEC is strongly positive (+), guardrail passes, yet True 90-day LTV is negative (Goodhart Trap)',
                  },
                  { id: 'c', label: 'Both proxy OEC and True 90-day LTV turn positive together' },
                  { id: 'd', label: 'CTR drops below the 4.20% baseline' },
                ]}
                correctId="b"
                explanation="With a 90% weight on raw clicks and a loose 45% bounce guardrail, the optimizer drives CTR up via clickbait while quick-bounces rise enough to destroy 90-day LTV—passing both the naive OEC and the loose guardrail."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Use the interactive lab above to test three things: first, reproduce the Goodhart trap
                where the proxy is green and LTV is red; second, tighten the bounce guardrail cap until
                it catches the bad launch; third, lower the raw click weight toward 10–20% so the
                optimizer itself stops chasing hollow clicks.
              </p>
              <p>
                You can also preview the <strong>MCAR / MAR / MNAR</strong> and{' '}
                <strong>Denominator Bias</strong> tabs in the same lab—we will unpack the math behind
                both in the next two topics.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
