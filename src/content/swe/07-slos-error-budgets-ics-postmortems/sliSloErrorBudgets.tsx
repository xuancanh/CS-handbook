import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart } from '@/primitives';

function SliSloSlaStackSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Layered reliability architecture: SLIs measure good over valid events, SLOs set internal engineering targets, Error Budgets govern release velocity, and SLAs define external legal contracts"
    >
      {/* Card 1: SLI */}
      <rect x="14" y="18" width="186" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="107" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. SLI (Signal)
      </text>
      <rect x="26" y="56" width="162" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="107" y="75" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        good_events / valid_events
      </text>
      <text x="107" y="92" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        e.g., HTTP !5xx &amp; &lt;250ms
      </text>
      <text x="107" y="128" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • User-centric, never CPU%
      </text>
      <text x="107" y="148" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Excludes bots / bad auth
      </text>
      <text x="107" y="168" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Ratio over rolling window
      </text>
      <text x="107" y="210" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Measurement Foundation
      </text>

      {/* Card 2: SLO */}
      <rect x="216" y="18" width="186" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="309" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        2. SLO (Target)
      </text>
      <rect x="228" y="56" width="162" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="309" y="75" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SLI &gt;= 99.9% / 30d
      </text>
      <text x="309" y="92" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Internal reliability bar
      </text>
      <text x="309" y="128" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Stricter than SLA!
      </text>
      <text x="309" y="148" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Never 100% (cost cliff)
      </text>
      <text x="309" y="168" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Shared by Product + SRE
      </text>
      <text x="309" y="210" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Engineering Contract
      </text>

      {/* Card 3: Error Budget */}
      <rect x="418" y="18" width="186" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="511" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        3. Error Budget
      </text>
      <rect x="430" y="56" width="162" height="46" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="511" y="75" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        1 - SLO = 0.1% (43.2m)
      </text>
      <text x="511" y="92" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Allowable unreliability
      </text>
      <text x="511" y="128" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Fuels risky feature ships
      </text>
      <text x="511" y="148" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Pays for chaos / upgrades
      </text>
      <text x="511" y="168" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • 0% left =&gt; freeze deploys
      </text>
      <text x="511" y="210" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Velocity Throttle
      </text>

      {/* Card 4: SLA */}
      <rect x="620" y="18" width="186" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="713" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        4. SLA (Legal Pact)
      </text>
      <rect x="632" y="56" width="162" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="713" y="75" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Uptime &gt;= 99.5% / mo
      </text>
      <text x="713" y="92" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        External customer refund
      </text>
      <text x="713" y="128" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Written with Legal team
      </text>
      <text x="713" y="148" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Financial / credit penalty
      </text>
      <text x="713" y="168" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Safety buffer below SLO
      </text>
      <text x="713" y="210" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Commercial Boundary
      </text>
    </svg>
  );
}

export const sliSloErrorBudgetsTopic: Topic = {
  id: 'sli-slo-error-budgets',
  number: '7.1',
  title: 'SLIs, SLOs vs. SLAs & Error Budget Economics',
  summary:
    'Replace arbitrary "five-nines" wishes and noisy infrastructure alerts with user-centric good/valid event SLIs, explicit SLO-to-SLA safety margins, and quantitative Error Budgets that align product velocity with reliability.',
  status: 'ready',
  sections: [
    {
      id: 'slis-and-why-not-100-percent',
      number: '7.1.1',
      title: 'First Principles: Good/Valid Event SLIs & Why 100% Is the Wrong Target',
      depth: 'concept',
      summary:
        'Define Service Level Indicators (SLIs) as user-facing good/valid event ratios, see why averages hide tail outages, and understand the exponential cost curve of chasing 100% reliability.',
      terms: ['SLI', 'good events', 'valid events', 'tail latency', 'p99', 'error budget'],
      slides: [
        {
          id: 'sli-slo-sla-primer',
          title: 'Zero-Jargon Primer: Why Server CPU Alerts Mislead & Core Reliability Terms',
          subtitle: 'Define SLI, SLO, SLA, Error Budget, Tail Latency, and Availability Nines before inspecting the reliability stack.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Healthy CPU or average latency can hide a broken user experience — reliable teams measure user-facing SLIs, enforce internal SLOs with Error Budgets, and buffer external SLAs.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Why Raw Server Metrics (CPU 90%) Mislead Teams
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    Infrastructure metrics describe machines, not customers. A cache worker running at{' '}
                    <code className="mono">CPU 90%</code> while serving every request in <code className="mono">12 ms</code>{' '}
                    with zero errors is healthy — paging at 3 AM is pure noise. Conversely, a deadlocked database pool
                    sits at <code className="mono">CPU 5%</code> while <code className="mono">100%</code> of checkouts
                    hang and return HTTP <code className="mono">503</code>.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li>
                      <strong>Tail Latency (<code className="mono">p95</code> / <code className="mono">p99</code>):</strong>{' '}
                      The response-time ceiling for the slowest 5% or 1% of requests (e.g., <code className="mono">p99 = 250 ms</code>{' '}
                      means 99% finish within 250 ms, catching slow failures hidden by averages).
                    </li>
                    <li>
                      <strong>Availability Nines:</strong> Shorthand for uptime tiers (<code className="mono">99%</code> = two
                      nines, <code className="mono">99.9%</code> = three nines, <code className="mono">99.99%</code> = four
                      nines); each extra nine cuts allowed monthly downtime by 10x.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    The 4 Core Terms (Tiny Example: 1,000 Checkout Calls)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li>
                      <strong>SLI (Service Level Indicator):</strong> User-facing ratio of good events to valid events (e.g.,{' '}
                      <code className="mono">999 / 1,000</code> valid checkouts return non-5xx under{' '}
                      <code className="mono">250 ms</code> &rarr; <code className="mono">99.9%</code>).
                    </li>
                    <li>
                      <strong>SLO (Service Level Objective):</strong> Internal engineering reliability goal for an SLI over a
                      window (e.g., <code className="mono">SLI &gt;= 99.9%</code> over 30 days).
                    </li>
                    <li>
                      <strong>Error Budget:</strong> <code className="mono">1 - SLO</code> — the allowed mistake quota (
                      <code className="mono">0.1%</code> of 30 days = <code className="mono">43.2 min</code>, or 1 bad call per
                      1,000) spent intentionally on releases and upgrades.
                    </li>
                    <li>
                      <strong>SLA (Service Level Agreement):</strong> External legal contract with customers defining financial
                      credits if reliability drops below a looser line (e.g., <code className="mono">99.5%</code> / month).
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['SLI', 'SLO', 'SLA', 'error budget', 'tail latency', 'p95', 'p99', 'availability nines'],
          notes: (
            <p>
              Reliability engineering starts at the <strong>user boundary</strong>, not on a host CPU graph. If{' '}
              <code>CPU 90%</code> delivers fast, accurate checkout responses, users are happy; if <code>CPU 5%</code>{' '}
              coincides with a hung lock, users experience an outage. Keep the four-layer vocabulary straight before
              reading the architecture diagram next: an <strong>SLI</strong> measures the user-facing ratio, an{' '}
              <strong>SLO</strong> sets the internal engineering bar, the leftover <code>1 - SLO</code> forms your{' '}
              <strong>Error Budget</strong> for shipping safely, and the external <strong>SLA</strong> sits looser
              below the SLO as your legal refund boundary.
            </p>
          ),
        },
        {
          id: 'sli-good-valid-intuition',
          title: 'What Actually Matters to Users: Good Events / Valid Events',
          subtitle: 'Why CPU at 92% is fine if requests succeed fast, while CPU at 10% can still be a total outage.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'Every SLI is a ratio of Good Events to Valid Events measured as close to the user experience as possible — never raw server CPU or memory percentages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SliSloSlaStackSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Worked Example: Request-Based SLI
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                      Over 1 hour, an API edge proxy receives <code className="mono">100,000</code> HTTP requests:
                      <br />• <code className="mono">2,000</code> are malformed client <code>400</code>s or blocked bots (excluded from <strong>valid</strong>).
                      <br />• Of the <code className="mono">98,000</code> valid requests, <code className="mono">97,902</code> return non-5xx within <code className="mono">250 ms</code>.
                      <br />• <strong>SLI = 97,902 / 98,000 = 99.90%</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      Why Averages &amp; 100% Targets Fail
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                      <strong>1. Mean Latency Lies:</strong> If 99% of calls take 15 ms and 1% hang for 10,000 ms, the mean is ~115 ms — looking "healthy" while 1 in 100 users times out. Always specify percentiles (<code className="mono">p95</code>/<code className="mono">p99</code>) as proportion of requests under a threshold!
                      <br />
                      <strong>2. 100% Blocks Innovation:</strong> Between your app and the user sit ISPs, browsers, mobile towers, and BGP. Beyond 99.99%, every extra "nine" demands multi-region active-active redundancy and freezes deploys.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['SLI', 'valid events', 'good events', 'p99 latency', 'cost of nines'],
          notes: (
            <>
              <p>
                Walk left-to-right across the four cards in the stack diagram above to see how each layer builds on the one
                before it:
              </p>
              <ol>
                <li>
                  <strong>1. SLI (Signal):</strong> The measurement foundation (<code>good_events / valid_events</code>). In
                  the worked example, the edge proxy logs <code>100,000</code> total requests over 1 hour, excludes{' '}
                  <code>2,000</code> malformed <code>400</code>s and blocked bots as non-valid, leaving{' '}
                  <code>98,000</code> valid requests. Of those, <code>97,902</code> return non-5xx responses within{' '}
                  <code>250 ms</code>, yielding <strong>SLI = 97,902 / 98,000 = 99.90%</strong>.
                </li>
                <li>
                  <strong>2. SLO (Target):</strong> The internal engineering contract shared by Product and SRE (e.g.,{' '}
                  <code>SLI &gt;= 99.9%</code> over a rolling 30-day window) — always stricter than the legal SLA and never{' '}
                  <code>100%</code>.
                </li>
                <li>
                  <strong>3. Error Budget:</strong> The inverse of the SLO (<code>1 - 99.9% = 0.1%</code>, or{' '}
                  <code>43.2 minutes</code> per 30 days) that acts as a velocity throttle: teams spend it on feature
                  deploys, chaos experiments, and upgrades, and freeze non-critical releases if it hits <code>0%</code>.
                </li>
                <li>
                  <strong>4. SLA (Legal Pact):</strong> The commercial boundary negotiated with Legal (e.g.,{' '}
                  <code>&gt;= 99.5%</code> monthly uptime), leaving a deliberate safety buffer below the internal SLO
                  before customer credits trigger.
                </li>
              </ol>
              <p>
                Framing every SLI as <code>good / valid × 100%</code> keeps synchronous RPCs, batch ETL pipelines, and
                storage systems on a single bounded <code>[0%, 100%]</code> scale.
              </p>
              <Callout kind="pitfall" title="Never Average Percentiles Across Servers">
                Summing or averaging <code>p99</code> latency across 20 backend pods is mathematically invalid! A pod
                handling 5 requests/sec gets the same weight as a hot pod handling 5,000 requests/sec. Always store
                raw latency <strong>histograms</strong> (e.g., Prometheus buckets or OpenTelemetry exponential histograms)
                and compute quantiles across the merged distribution, or express the SLI directly as{' '}
                <em>&ldquo;fraction of valid requests served faster than T ms.&rdquo;</em>
              </Callout>
            </>
          ),
        },
        {
          id: 'why-different-services-need-different-slis',
          title: 'Choosing the Right SLI Taxonomy (Request, Latency, Freshness, Correctness)',
          subtitle: 'Interactive workloads fail on latency and availability; data pipelines fail silently on staleness and completeness.',
          tag: 'Taxonomy',
          visual: (
            <MetricChart
              title="Typical Monthly Error Budgets Across Reliability Tiers (30 Days = 43,200 Minutes)"
              defaultScale="log"
              items={[
                {
                  label: '99.0% (Two Nines)',
                  sublabel: 'Internal batch / dev tools',
                  value: 432,
                  displayValue: '432.0 min (7.2 hrs)',
                  tone: 'ok',
                },
                {
                  label: '99.9% (Three Nines)',
                  sublabel: 'Standard SaaS API / web checkout',
                  value: 43.2,
                  displayValue: '43.2 min',
                  tone: 'accent',
                },
                {
                  label: '99.95% (Three & a Half)',
                  sublabel: 'Core auth / payment gateway',
                  value: 21.6,
                  displayValue: '21.6 min',
                  tone: 'warn',
                },
                {
                  label: '99.99% (Four Nines)',
                  sublabel: 'Multi-region cloud control plane',
                  value: 4.32,
                  displayValue: '4.32 min',
                  tone: 'danger',
                },
              ]}
              footnote="Notice the log10 cliff: moving from 99.9% to 99.99% cuts your entire monthly mistake allowance by 10x — leaving only 4.32 minutes before violating SLO."
            />
          ),
          terms: ['availability SLI', 'latency SLI', 'freshness SLI', 'durability SLI', 'nines'],
          notes: (
            <>
              <p>
                Trace the log-scale monthly error budget cliff in the chart above (where 30 days equals{' '}
                <code>43,200</code> minutes): moving from <strong>99.0%</strong> (<code>432.0 min</code> / 7.2 hrs of
                monthly budget) down to <strong>99.9%</strong> cuts your entire mistake allowance by 10x to just{' '}
                <code>43.2 min</code>. Tightening further to <strong>99.95%</strong> halves it to <code>21.6 min</code>,
                and stepping to <strong>99.99%</strong> drops it another order of magnitude to <code>4.32 min</code> —
                less time than a human takes to wake up and open a laptop, forcing multi-region redundancy and automated
                rollback gates.
              </p>
              <p>
                Alongside picking the right tier of nines, match your SLI dimensions to the failure modes users actually
                feel:
              </p>
              <ul>
                <li>
                  <strong>Request/Response Services:</strong> <em>Availability</em> (non-5xx valid requests) +{' '}
                  <em>Latency</em> (fraction under threshold <code>T</code>). Note: exclude health checks (<code>/healthz</code>)
                  from user SLIs so idle traffic does not mask real outage ratios!
                </li>
                <li>
                  <strong>Data &amp; Streaming Pipelines:</strong> <em>Freshness</em> (fraction of records processed within
                  lag bound) + <em>Correctness / Coverage</em> (fraction of valid partitions complete without schema drops).
                </li>
                <li>
                  <strong>Storage Systems:</strong> <em>Durability</em> (fraction of committed bytes readable intact) +{' '}
                  <em>Read/Write Availability</em>.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'slo-vs-sla-and-error-budget-math',
      number: '7.1.2',
      title: 'SLOs vs. Contractual SLAs & Error Budget Governance',
      depth: 'mechanism',
      summary:
        'Derive exact 30-day error budgets in minutes and request counts, enforce safety margins between internal SLOs and legal SLAs, and use Error Budget Policies to resolve Product-vs-SRE deadlocks.',
      prerequisites: ['Section 7.1.1 (SLIs)'],
      terms: ['SLO', 'SLA', 'error budget', 'error budget policy', 'composite availability'],
      slides: [
        {
          id: 'error-budget-derivation',
          title: 'Formal Error Budget Math & Composite Dependency Limits',
          subtitle: 'Why 99.9% yields exactly 43.2 minutes per 30 days — and why you cannot promise 99.99% on top of a 99.9% dependency.',
          tag: 'Formal Math',
          visual: (
            <Derivation
              title="Deriving 30-Day Error Budget & Dependency Upper Bounds"
              revealAllByDefault={false}
              steps={[
                {
                  label: '30-Day Calendar Minutes',
                  tex: 'T_{30d} = 30 \\times 24 \\times 60 = 43{,}200\\text{ minutes}',
                  note: 'T_30d = total minutes in a standard rolling 30-day SRE evaluation window (or 28 days = 40,320 minutes for exact 4-week weekday symmetry).',
                },
                {
                  label: 'Time-Based Error Budget for 99.9% SLO',
                  tex: 'B_{\\text{time}} = (1 - 0.999) \\times 43{,}200 = 0.001 \\times 43{,}200 = 43.2\\text{ min}',
                  note: 'B_time = time-based error budget in minutes allowed per T_30d before breaching SLO. At 99.95% B_time halves to 21.6 min; at 99.99% it shrinks to 4.32 min (less time than a human takes to open a laptop at 3 AM!).',
                },
                {
                  label: 'Event-Based Error Budget (Preferred for Spiky Traffic)',
                  tex: 'B_{\\text{req}} = (1 - \\text{SLO}) \\times N_{\\text{valid}} = 0.001 \\times 100{,}000{,}000 = 100{,}000\\text{ bad requests}',
                  note: 'B_req = request-count error budget; N_valid = total valid requests over the 30-day window (100M here). An outage at peak checkout traffic (10,000 RPS) burns B_req 100x faster than at 4 AM (100 RPS) — matching real user pain.',
                },
                {
                  label: 'Serial Dependency Rule (Rule of the Extra Nine)',
                  tex: 'A_{\\text{sys}} = \\prod_{i=1}^{k} A_i \\;\\le\\; \\min_i(A_i)',
                  note: 'A_sys = composite end-to-end system availability; A_i = individual availability of the i-th hard serial dependency (out of k dependencies). Serial calls to 3 services at 99.9% drop A_sys toward 99.7% unless you degrade gracefully or isolate critical paths.',
                },
              ]}
            />
          ),
          terms: ['43.2 minutes', 'event-based budget', 'serial dependency'],
          notes: (
            <>
              <p>
                Notice the operational consequence of the last step: a <strong>99.99% SLO</strong> (4.32 min/30d) is{' '}
                <em>physically impossible to maintain with human-in-the-loop recovery</em> if paging, triage, and rollback
                take 15 minutes. Four-nines services require automated canary aborts, fast multi-AZ failover, and zero-human
                circuit breaking.
              </p>
              <Callout kind="invariant" title="Internal SLO Must Always Be Stricter Than External SLA">
                Never set your internal <strong>SLO</strong> equal to your contractual <strong>SLA</strong>! If your legal
                SLA promises customers <code>99.9%</code> uptime (with financial credits below that), set your internal
                engineering SLO at <code>99.95%</code> (or <code>99.9%</code> over a tighter window with early-warning
                budgets). That buffer lets engineering hit the brakes and fix reliability <em>before</em> legal penalties
                or customer churn trigger.
              </Callout>
            </>
          ),
        },
        {
          id: 'error-budget-policy-governance',
          title: 'The Error Budget Policy: Turning Reliability Arguments Into Data',
          subtitle: 'Replacing "Dev wants features, Ops wants stability" politics with a pre-agreed contract.',
          tag: 'Governance',
          fragments: 2,
          takeaway: 'An Error Budget is meant to be spent on velocity; only when the budget hits zero does the pre-signed Error Budget Policy shift engineering time exclusively to reliability.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Budget &gt; 0%: Ship &amp; Experiment Fast
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.55 }}>
                    <li>Product teams ship features continuously with standard canary checks.</li>
                    <li>Platform teams run planned chaos drills, DB upgrades, and failovers.</li>
                    <li><strong>Anti-Pattern:</strong> Having 100% unused error budget every quarter means you are likely moving too slowly or under-testing risky migrations!</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Budget &le; 0%: Pre-Agreed Policy Fires
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.55 }}>
                    <li>Freeze non-P0 feature launches (security/rollback fixes exempted).</li>
                    <li>Redirect sprint capacity to postmortem action items &amp; automated rollback gates.</li>
                    <li>Require VP + Staff sign-off for exceptions — making reliability trade-offs explicit at executive level.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Error Budget Policy', 'deploy freeze', 'reliability sprint'],
          notes: (
            <p>
              Without a pre-approved <strong>Error Budget Policy</strong> signed by Engineering, Product, and SRE{' '}
              <em>before</em> an outage happens, freezing deploys during an angry Q4 launch week becomes political theater.
              Because everyone agreed to the threshold in calm times, an exhausted budget acts like an objective circuit
              breaker rather than an arbitrary veto.
            </p>
          ),
          references: [
            {
              label: 'Site Reliability Engineering — Ch. 4: Service Level Objectives',
              authors: 'Niall Richard Murphy, Betsy Beyer, Chris Jones, Jennifer Petoff',
              year: 2016,
            },
          ],
        },
        {
          id: 'check-sli-slo-budget',
          title: 'Retrieval Check: Error Budget & Composite SLA Math',
          subtitle: 'Verify the exact distinction between SLIs, internal SLOs, external SLAs, and serial dependencies.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Your payments API has an external customer SLA of 99.9% monthly availability and processes 50,000,000 valid requests per 30-day month. It synchronously calls an internal Fraud Engine whose SLO is 99.9% and a third-party Card Network gateway whose SLA is 99.95%."
              prompt="Which statement about your payments API reliability architecture is true?"
              options={[
                {
                  id: 'a',
                  label: 'Setting your internal payments SLO to 99.95% leaves 25,000 failed requests/30d as your internal budget before approaching the 99.9% external SLA penalty line',
                  detail: '50M * (1 - 0.9995) = 25,000 requests; internal SLO is stricter than SLA',
                },
                {
                  id: 'b',
                  label: 'Because the Fraud Engine and Card Network are independent, your synchronous payments API automatically achieves 99.99% composite availability',
                  detail: 'Dependencies multiply reliability upward',
                },
                {
                  id: 'c',
                  label: 'You should set your internal SLO to 99.85% so engineers never breach the internal target before customers claim SLA credits',
                  detail: 'Looser internal SLO than external SLA',
                },
                {
                  id: 'd',
                  label: 'Averaging pod p99 latencies across all Kubernetes replicas gives an exact valid user-latency SLI',
                  detail: 'Arithmetic mean of per-pod p99s',
                },
              ]}
              correctId="a"
              explanation="At 99.95% internal SLO across 50M valid requests, (1 - 0.9995) * 50,000,000 = 25,000 allowed bad requests per 30 days — giving a clean safety buffer above the 99.9% (50,000 request) legal SLA boundary. Note also that synchronous serial dependencies multiply availability downward (0.999 * 0.9995 = 99.85% max!), so reaching 99.95% requires asynchronous/degraded fallback if Fraud or Card Network blips."
            />
          ),
          terms: ['SLO buffer', 'SLA', 'composite availability', 'event budget'],
          notes: (
            <p>
              Always inspect synchronous call graphs during design reviews: if your tier-1 service depends synchronously
              on a tier-2 enrichment service with a <code>99.5%</code> SLO, your tier-1 service <em>cannot</em> promise{' '}
              <code>99.95%</code> unless it degrades gracefully (cached score or fail-open policy) when tier-2 drops.
            </p>
          ),
        },
      ],
    },
  ],
};
