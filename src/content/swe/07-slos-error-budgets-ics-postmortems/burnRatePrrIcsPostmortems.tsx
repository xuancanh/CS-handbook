import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula, SequenceDiagram } from '@/primitives';

function MultiWindowBurnSvg() {
  return (
    <svg
      viewBox="0 0 820 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Multi-Window Multi-Burn-Rate Alerting: combining a 1-hour long window with a 5-minute short gate at 14.4x burn rate to detect fast outages in 5 minutes while clearing alerts within 5 minutes of recovery"
    >
      {/* Left: Why single window fails */}
      <rect x="14" y="14" width="386" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="207" y="36" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Single-Window Burn Alert (Stale Reset Tail)
      </text>
      {/* Timeline axis */}
      <line x1="36" y1="138" x2="378" y2="138" stroke="var(--border-strong)" strokeWidth="1.5" />
      {/* Outage bar */}
      <rect x="52" y="76" width="60" height="62" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="82" y="102" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">
        5m Spike
      </text>
      <text x="82" y="116" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        15% err
      </text>
      {/* Stale alert tail */}
      <rect x="114" y="108" width="236" height="30" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="4 3" />
      <text x="232" y="126" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--warn)">
        1h window STILL &gt;= 14.4x for 55m after fix!
      </text>
      <text x="207" y="172" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Incident fixed at t = 5m, yet pager stays FIRING until t = 60m.
      </text>
      <text x="207" y="192" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Trains on-call engineers to ignore &ldquo;self-healing&rdquo; alerts.
      </text>
      <text x="207" y="212" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        Bad Reset Time = Long Window - Spike Width
      </text>

      {/* Right: Multi-Window Gate */}
      <rect x="420" y="14" width="386" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="613" y="36" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Multi-Window Gate (1h &gt;= 14.4x AND 5m &gt;= 14.4x)
      </text>

      <rect x="440" y="54" width="346" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="613" y="72" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Long Window (1h): Confirms 2% Monthly Budget Impact
      </text>
      <text x="613" y="88" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Wait: 5m of 100% outage = 100%/12 = 8.3% hourly avg =&gt; 83x burn!
      </text>

      <rect x="440" y="110" width="346" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="613" y="128" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Short Window (5m): Confirms Fire Is STILL Burning NOW
      </text>
      <text x="613" y="144" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Drops below 14.4x within &lt;= 5 min of rollback / mitigation!
      </text>

      <text x="613" y="180" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Page 1 (Fast): 1h AND 5m &gt;= 14.4x (2% budget in 1h)
      </text>
      <text x="613" y="198" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Page 2 (Med): 6h AND 30m &gt;= 6.0x (5% budget in 6h)
      </text>
      <text x="613" y="216" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Precision = Fast Detection + Fast Auto-Resolve
      </text>
    </svg>
  );
}

function SwissCheeseSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="James Reason Swiss-Cheese Model of complex socio-technical accidents showing aligned holes across code review, CI gates, rollout guardrails, and monitoring"
    >
      {/* Trajectory arrow */}
      <defs>
        <marker id="scArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {[
        { x: 46, title: '1. Authoring', sub: 'Time pressure +', sub2: 'ambiguous CLI', holeY: 112 },
        { x: 236, title: '2. CI / Review', sub: 'No DDL lock lint;', sub2: 'rubber-stamp LGTM', holeY: 112 },
        { x: 426, title: '3. Rollout', sub: 'Direct prod access;', sub2: 'no lock_timeout', holeY: 112 },
        { x: 616, title: '4. Observability', sub: 'Stale canary metric;', sub2: 'manual rollback only', holeY: 112 },
      ].map((layer) => (
        <g key={layer.title}>
          <rect x={layer.x} y="24" width="154" height="176" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
          <text x={layer.x + 77} y="46" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
            {layer.title}
          </text>
          <text x={layer.x + 77} y="64" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
            {layer.sub}
          </text>
          <text x={layer.x + 77} y="77" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
            {layer.sub2}
          </text>
          {/* Swiss cheese holes */}
          <circle cx={layer.x + 77} cy={layer.holeY + 14} r="18" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
          <text x={layer.x + 77} y={layer.holeY + 17} textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--danger)">
            GAP
          </text>
          <circle cx={layer.x + 42} cy="172" r="10" fill="var(--bg-elevated)" stroke="var(--border)" />
          <circle cx={layer.x + 114} cy="174" r="11" fill="var(--bg-elevated)" stroke="var(--border)" />
        </g>
      ))}

      <line x1="16" y1="126" x2="792" y2="126" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#scArrow)" />
      <rect x="260" y="198" width="300" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="410" y="213" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        Outage occurs ONLY when multiple latent holes align
      </text>
    </svg>
  );
}

const MWBR_PYTHON_CODE = `def evaluate_mwbr_alert(err_5m: float, err_30m: float,
                        err_1h: float, err_6h: float,
                        slo: float = 0.999) -> str:
    budget_rate = 1.0 - slo  # 0.001 for 99.9% SLO
    burn_5m  = err_5m  / budget_rate
    burn_30m = err_30m / budget_rate
    burn_1h  = err_1h  / budget_rate
    burn_6h  = err_6h  / budget_rate

    # Fast-burn Page: 14.4x * (1h / 720h) = 2.0% of 30d budget
    if burn_1h >= 14.4 and burn_5m >= 14.4:
        return "PAGE_FAST_BURN (2% budget in 1h)"

    # Medium-burn Page: 6.0x * (6h / 720h) = 5.0% of 30d budget
    if burn_6h >= 6.0 and burn_30m >= 6.0:
        return "PAGE_MED_BURN (5% budget in 6h)"

    return "OK_OR_TICKET"`;

export const burnRatePrrIcsPostmortemsTopic: Topic = {
  id: 'burn-rate-prr-ics-postmortems',
  number: '7.2',
  title: 'Multi-Window Burn-Rate Alerting, PRRs, ICS & Blameless Postmortems',
  summary:
    'Eliminate alert fatigue with Multi-Window Multi-Burn-Rate (MWBR) gates, prevent SRE burnout via PRRs and the <50% toil cap, command 3 AM outages with ICS, and run Reason/Swiss-Cheese blameless postmortems.',
  status: 'ready',
  sections: [
    {
      id: 'multi-window-burn-rate-alerting',
      number: '7.2.1',
      title: 'Internals: Multi-Window Multi-Burn-Rate Alerting & PRR / Toil Cap',
      depth: 'internals',
      summary:
        'Derive the 14.4x (1h/5m) and 6x (6h/30m) Google SRE Workbook burn-rate equations, trace why the short gate stops stale pages, and enforce Production Readiness Reviews (PRRs) + the <50% toil cap.',
      prerequisites: ['Section 7.1.2 (Error Budgets)'],
      terms: ['burn rate', 'multi-window alerting', '14.4x', '6x', 'PRR', 'toil', 'alert fatigue'],
      slides: [
        {
          id: 'mwbr-derivation-slide',
          title: 'Multi-Window Multi-Burn-Rate Math (1h/5m @ 14.4x & 6h/30m @ 6x)',
          subtitle: 'Why naive error-rate thresholds wake engineers for harmless blips while missing slow 2-day brownouts.',
          tag: 'Alerting Math',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                <div style={{ fontSize: '0.79rem', lineHeight: 1.55 }}>
                  <strong>Burn Rate:</strong> Multiplier measuring how fast errors consume your 30-day (720h) error budget
                  relative to a steady pace — <code className="mono">1x</code> burns 100% in 720h (30 days);{' '}
                  <code className="mono">6x</code> burns 6x faster (exhausting the month in 5 days, or 5% in 6h);{' '}
                  <code className="mono">14.4x</code> burns 14.4x faster (exhausting the month in 50h, or 2% in 1h). In
                  production, these rolling ratios are evaluated using{' '}
                  <strong>PromQL (Prometheus Query Language)</strong>, the time-series query language that computes{' '}
                  <code className="mono">5m</code>/<code className="mono">30m</code>/<code className="mono">1h</code>/
                  <code className="mono">6h</code> error rates from metric counters.
                </div>
              </div>
              <Derivation
                title="Deriving the Google SRE Workbook Burn-Rate Thresholds (30d = 720h)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Burn Rate Definition',
                  tex: '\\text{BurnRate} = \\frac{\\text{Observed Error Rate}}{1 - \\text{SLO}}',
                  note: 'At 1x burn rate, you consume exactly 100% of your 30-day error budget in 30 days (720 hours). At 14.4x, you exhaust the entire 30-day budget in 720 / 14.4 = 50 hours.',
                },
                {
                  label: 'Why 14.4x Over 1 Hour?',
                  tex: '\\text{Budget Consumed} = \\frac{1\\text{ h}}{720\\text{ h}} \\times 14.4 = 0.02 = 2.0\\%\\text{ of 30d budget}',
                  note: 'Fast-burn rule: triggers an immediate page once 2% of the monthly budget is burned inside 1 hour. For 99.9% SLO, 14.4x means 1.44% error rate.',
                },
                {
                  label: 'Why 6.0x Over 6 Hours?',
                  tex: '\\text{Budget Consumed} = \\frac{6\\text{ h}}{720\\text{ h}} \\times 6.0 = 0.05 = 5.0\\%\\text{ of 30d budget}',
                  note: 'Catches medium-severity leaks (e.g., 0.6% error rate on a 99.9% SLO) that slip under the 14.4x rule yet would destroy the budget within 5 days.',
                },
                {
                  label: 'The Short-Window Gate (1/12th Ratio)',
                  tex: '\\text{Page} \\iff (\\text{Burn}_{W_{\\text{long}}} \\ge R) \\;\\land\\; (\\text{Burn}_{W_{\\text{long}}/12} \\ge R)',
                  note: 'Pairing 1h with 5m (and 6h with 30m) guarantees the outage is STILL actively burning when the page fires and auto-resolves within 5–30 minutes after rollback.',
                },
              ]}
            />
            </div>
          ),
          terms: ['14.4x burn rate', '6x burn rate', '720 hours', '1/12 short window', 'PromQL'],
          notes: (
            <>
              <p>
                Notice how scale-invariant this formula is: whether a service has a <code>99.9%</code> SLO or a{' '}
                <code>99.99%</code> SLO, <strong>14.4x</strong> always means &ldquo;2% of monthly budget gone in 1 hour&rdquo;
                and <strong>6x</strong> always means &ldquo;5% gone in 6 hours.&rdquo; For slow leaks (<code>1x</code> to{' '}
                <code>2x</code> over <code>3d/6h</code>), route to a low-urgency ticket queue instead of waking a human at 3 AM.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Site Reliability Workbook — Ch. 5: Alerting on SLOs',
              authors: 'Betsy Beyer, Niall Richard Murphy, David K. Rensin, Kent Kawahara, Stephen Thorne',
              year: 2018,
            },
          ],
        },
        {
          id: 'mwbr-diagram-and-code',
          title: 'Inside the Multi-Window Gate: Stopping Stale Pages & Alert Fatigue',
          subtitle: 'Visualizing the 1h/5m AND gate and stepping through the exact evaluation logic.',
          tag: 'Internals',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MultiWindowBurnSvg />
              <CodeWalkthrough
                title="Multi-Window Multi-Burn-Rate Evaluator"
                filename="slo_alert.py"
                language="python"
                code={MWBR_PYTHON_CODE}
                steps={[
                  {
                    title: 'Normalize Error Rate by Budget Allowance',
                    lines: [4, 5, 6, 7, 8],
                    tag: 'Burn Rate',
                    explanation: 'Dividing each rolling window error rate by (1 - SLO) converts raw 5xx percentages into dimensionless burn multipliers (1x, 6x, 14.4x).',
                  },
                  {
                    title: 'Fast-Burn Page (1h AND 5m >= 14.4x)',
                    lines: [11, 12],
                    tag: '2% / 1h',
                    explanation: 'Both the 1-hour long window AND the 5-minute short window must exceed 14.4x. Once rolled back, err_5m drops quickly and clears the page in <= 5 minutes.',
                  },
                  {
                    title: 'Medium-Burn Page (6h AND 30m >= 6.0x)',
                    lines: [15, 16],
                    tag: '5% / 6h',
                    explanation: 'Catches sustained 0.6%–1.4% degradations before they consume the month, using a 30-minute confirmation/reset gate.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['short-window gate', 'alert reset time', 'false positive suppression'],
          notes: (
            <>
              <p>
                Walk through the two panels of the diagram above and trace how the Python{' '}
                <code>evaluate_mwbr_alert</code> function (which mirrors production <strong>PromQL</strong> alerting rules)
                eliminates stale pages:
              </p>
              <ol>
                <li>
                  <strong>Left Panel (Single-Window Failure):</strong> A sharp <code>5m</code> outage at{' '}
                  <code>15%</code> errors drags the <code>1h</code> rolling average above <code>14.4x</code>. Even after
                  engineers roll back and fix the outage at <code>t = 5m</code>, the <code>1h</code> window remains
                  poisoned above <code>14.4x</code> for a <code>55m</code> stale tail until the spike ages out — training
                  on-call responders to ignore &ldquo;self-healing&rdquo; pages.
                </li>
                <li>
                  <strong>Right Panel (Multi-Window Gate):</strong> Requiring <em>both</em>{' '}
                  <code>burn_1h &gt;= 14.4</code> (confirming <code>2%</code> monthly budget impact) <em>and</em>{' '}
                  <code>burn_5m &gt;= 14.4</code> (proving the fire is still burning right now) catches fast outages in
                  minutes and auto-resolves within <code>&lt;= 5 min</code> once mitigation lands. A secondary{' '}
                  <code>6h &gt;= 6.0x AND 30m &gt;= 6.0x</code> rule catches slower <code>5%</code>-in-6h leaks.
                </li>
              </ol>
              <Callout kind="pitfall" title="Low-Traffic Nighttime False Positives">
                If a service handles only 2 requests/minute at 3 AM (10 requests in 5 minutes), a single random timeout
                produces a <code>10%</code> 5-minute error rate (<code>100x</code> burn on a 99.9% SLO!). Production
                alerting rules guard low-QPS endpoints either by adding a minimum valid-request count threshold or by
                supplementing sparse paths with synthetic blackbox probes.
              </Callout>
            </>
          ),
        },
        {
          id: 'prr-and-toil-suppression',
          title: 'Production Readiness Reviews (PRRs) & The <50% Toil Cap',
          subtitle: 'Preventing "throw it over the wall" launches and chronic SRE burnout before traffic hits production.',
          tag: 'Reliability Gate',
          fragments: 2,
          takeaway: 'SRE caps manual, repetitive operational Toil strictly below 50% so engineers invest >50% of time into automation and structural engineering; PRRs block un-observable services from onboarding.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Production Readiness Review (PRR) Checklist
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    <strong>PRR (Production Readiness Review):</strong> A structured pre-launch engineering audit verifying
                    observability, safe rollbacks, load shedding, and capacity before SRE accepts on-call ownership.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li><strong>SLIs/SLOs &amp; MWBR Alerts:</strong> Defined, tested in staging, linked to runbooks.</li>
                    <li><strong>Safe Rollout &amp; Rollback:</strong> Canary gate + one-command rollback verified &lt;5 min.</li>
                    <li><strong>Load &amp; Failure Modes:</strong> Sheds load gracefully; timeouts/circuit-breakers set on every downstream RPC.</li>
                    <li><strong>Capacity &amp; DR:</strong> N+1/multi-AZ headroom verified; backup restore tested.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                    What Counts as Toil (&lt;50% Hard Cap)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    <strong>Toil:</strong> Operational work tied directly to running a production service that is manual,
                    repetitive, automatable, tactical, and lacks enduring value — distinct from engineering work or meetings.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li><strong>5 Traits of Toil:</strong> Manual, repetitive, automatable, tactical (interrupt-driven), and scales linearly <MathFormula tex="O(N)" /> with traffic/services without leaving enduring value.</li>
                    <li><strong>Why &lt;50%:</strong> If toil exceeds 50%, engineering stops automating; next year&apos;s traffic growth pushes toil to 80% → burnout &amp; attrition spiral.</li>
                    <li><strong>Release Valve:</strong> Hand pages back to the product team when toil crosses cap or PRR fails!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['PRR', 'toil', '50% toil cap', 'O(N) ops scaling', 'pager handback'],
          notes: (
            <>
              <p>
                <strong>PRRs</strong> act as the reliability intake gate: teams cannot simply &ldquo;throw a fragile
                service over the wall&rdquo; to SRE without working MWBR alerts, tested rollbacks, and bounded timeouts.
                If a launch fails its PRR, the feature team carries its own pager until those gaps close.
              </p>
              <p>
                On the ongoing ops side, note that <strong>overhead</strong> (meetings, sprint planning, code review,
                hiring) is <em>not</em> toil. Toil specifically means repetitive, automatable operational work (e.g.,
                manually restarting stuck pods, copying CSVs, renewing certs by hand) that grows <MathFormula tex="O(N)" />{' '}
                with fleet size. Capping toil strictly below <strong>50%</strong> guarantees that at least half of every
                reliability engineer&apos;s week builds permanent automation — preventing the burnout spiral and enforcing
                pager handback when operational debt overflows.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ics-and-blameless-postmortems',
      number: '7.2.2',
      title: '3 AM Incident Command (ICS), Blameless Postmortems & 2024–2026 SOTA',
      depth: 'sota',
      summary:
        'Coordinate high-stress outages with ICS role separation, move past shallow single-root-cause / 5 Whys blame using Reason’s Swiss-Cheese Model, and deploy OpenSLO + OpenTelemetry exemplar SLO-as-Code.',
      prerequisites: ['Section 7.2.1 (Burn-Rate Alerting & PRRs)'],
      terms: ['ICS', 'Incident Commander', 'Ops Lead', 'Comms Lead', 'Blameless Postmortem', 'Swiss-Cheese Model', 'OpenSLO', 'OpenTelemetry'],
      slides: [
        {
          id: 'ics-command-protocol',
          title: 'Incident Command System (ICS): Separating Decisions, Hands & Comms at 3 AM',
          subtitle: 'How aviation and firefighting command structures prevent Slack dogpiles and split-brain fixes.',
          tag: 'Incident Response',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                <div style={{ fontSize: '0.78rem', lineHeight: 1.55 }}>
                  <strong>ICS (Incident Command System):</strong> Standardized emergency command protocol separating
                  decisions, execution, and communication — <strong>IC (Incident Commander)</strong> holds overall
                  authority and sets priorities without typing commands; <strong>Ops Lead</strong> runs hands-on
                  diagnostics and rollbacks; <strong>Comms Lead / Scribe</strong> publishes 15-minute stakeholder updates
                  and logs the timeline.
                </div>
              </div>
              <SequenceDiagram
                title="3 AM SEV-1 Incident Response Sequence Using ICS Roles"
              actors={[
                { id: 'alert', label: 'MWBR Pager', sublabel: '14.4x Burn' },
                { id: 'ic', label: 'Incident Cmdr', sublabel: 'Authority / Priorities' },
                { id: 'ops', label: 'Ops Lead', sublabel: 'Hands on Keyboard' },
                { id: 'comms', label: 'Comms / Scribe', sublabel: 'Status + Timeline' },
              ]}
              steps={[
                {
                  from: 'alert',
                  to: 'ic',
                  label: 'Page fires (1h & 5m >= 14.4x)',
                  detail: 'On-call primary acknowledges within 5 min, declares SEV-1, and assumes Incident Commander (IC) role until handed off.',
                  cost: 't = 0m',
                },
                {
                  from: 'ic',
                  to: 'ops',
                  label: 'Delegate Mitigation to Ops Lead',
                  detail: 'IC never types production commands directly during multi-responder outages; IC stays high-level and delegates rollback/triage to Ops Lead.',
                  cost: 't = 3m',
                },
                {
                  from: 'ic',
                  to: 'comms',
                  label: 'Delegate Stakeholder & Status Updates',
                  detail: 'Comms Lead owns status page + executive Slack channel on a 15-min cadence; Scribe logs hypotheses and timestamps so no VP interrupts Ops.',
                  cost: 't = 5m',
                },
                {
                  from: 'ops',
                  to: 'ic',
                  label: 'Canary v42 correlated -> Request Rollback',
                  detail: 'Ops Lead confirms error spike began 4m after deploy v42 and executes safe rollback rather than hunting for root cause mid-outage.',
                  cost: 't = 11m',
                  kind: 'return',
                },
                {
                  from: 'alert',
                  to: 'ic',
                  label: '5m Short Window Clears -> Mitigated',
                  detail: 'Errors drop below threshold; IC confirms stability, initiates formal role handoff or stand-down, and schedules Blameless Postmortem.',
                  cost: 't = 16m',
                },
              ]}
            />
            </div>
          ),
          terms: ['IC', 'Ops Lead', 'Comms Lead', 'Scribe', 'mitigation before root cause'],
          notes: (
            <>
              <p>
                <strong>Golden Rule of ICS:</strong> <em>Mitigate first, debug second.</em> At 3 AM, restoring customer
                service via rollback, feature-flag kill switch, or traffic shift takes priority over understanding the
                subtle memory-ordering bug in v42. Meanwhile, explicit <strong>role separation</strong> eliminates two
                classic failure modes: (1) the <em>bystander effect</em> where 15 engineers watch assuming someone else is
                rolling back, and (2) <em>context-switching collapse</em> where the person running DB recovery is
                simultaneously pinged by executives for status updates.
              </p>
            </>
          ),
        },
        {
          id: 'blameless-postmortems-swiss-cheese',
          title: 'Blameless Postmortems: Why Single-Root-Cause & Shallow "5 Whys" Fail',
          subtitle: 'Socio-technical accidents never have one villain; use Reason’s Swiss-Cheese Model to close systemic holes.',
          tag: 'Systems Safety',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SwissCheeseSvg />
              <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)' }}>
                <div style={{ fontSize: '0.78rem', lineHeight: 1.55 }}>
                  <strong>Swiss-Cheese Model (James Reason):</strong> Every organizational defense — authoring, CI/review,
                  rollout guardrails, and observability — is a slice of cheese with imperfect holes. Catastrophic outages
                  never stem from a single villain; they happen only when latent holes across multiple layers align.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Why &ldquo;5 Whys&rdquo; + &ldquo;Human Error&rdquo; Fails
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.55 }}>
                    Linear &ldquo;5 Whys&rdquo; forces a branching socio-technical failure into a single chain and stops
                    wherever blame feels convenient (&ldquo;Engineer ran wrong script → action item: be more careful&rdquo;).
                    Punishing or shaming the trigger person guarantees engineers hide near-misses next time, leaving the
                    broken system trap intact for the next responder.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Blameless + Just Culture + Prioritized Preventions
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.55 }}>
                    Assume the engineer acted rationally given local tools, incentives, and partial visibility. Catalog
                    all <strong>contributing factors</strong> (detection gap, missing guardrail, unsafe default, rollout
                    blast radius) and ship <strong>P0/P1 structural engineering fixes</strong> (e.g., automated lock
                    timeouts, CI policy checks) with owners and due dates — never &ldquo;remind team&rdquo; platitudes.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['blameless postmortem', 'Swiss-Cheese Model', 'contributing factors', 'human error fallacy'],
          notes: (
            <>
              <p>
                Blameless does <em>not</em> mean accountability-free: John Allspaw and Sidney Dekker distinguish{' '}
                <strong>blameless learning</strong> for honest mistakes inside flawed systems from{' '}
                <strong>reckless/malicious negligence</strong> (Just Culture). The diagnostic question in every
                postmortem is: <em>&ldquo;Why did our system make it easy for a smart, well-intentioned engineer to trigger
                a SEV-1 with one keystroke?&rdquo;</em>
              </p>
            </>
          ),
          references: [
            {
              label: 'Human Error (Swiss-Cheese Model)',
              authors: 'James Reason',
              year: 1990,
            },
            {
              label: 'Blameless PostMortems and a Just Culture',
              authors: 'John Allspaw',
              venue: 'Etsy Code as Craft',
              year: 2012,
            },
          ],
        },
        {
          id: 'sota-slo-as-code-2026',
          title: '2024–2026 SOTA: OpenSLO-as-Code, OTel Exemplars & Automated Canary Gates',
          subtitle: 'Treating reliability contracts like versioned software rather than brittle hand-clicked dashboards.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway: 'Modern reliability platforms compile declarative OpenSLO specs via Sloth/Pyrra into MWBR recording rules, attach OpenTelemetry trace exemplars to burn spikes, and wire live burn rates directly into progressive delivery rollbacks.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    1. Declarative SLO-as-Code &amp; OTel Exemplars
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li><strong>OpenSLO (with Sloth / Pyrra):</strong> Vendor-neutral YAML specification standard for declaring SLIs, SLOs, and alert policies next to service code in Git; compilers emit Prometheus MWBR recording rules and Grafana dashboards automatically (zero hand-edited 14.4x PromQL typos).</li>
                    <li><strong>OTel (OpenTelemetry) Exemplars:</strong> The CNCF open standard for metrics, logs, and traces attaches exact failing <code className="mono">trace_id</code> samples to histogram buckets so clicking a burn-rate spike jumps straight to the distributed trace.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    2. Autonomous Canary Gates &amp; AI Incident Scribes
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li><strong>Progressive Delivery (Argo Rollouts / Flagger):</strong> Evaluates canary SLI burn rates every 60s and aborts bad deploys automatically before human pages even fire.</li>
                    <li><strong>AI Incident Co-Pilots:</strong> Summarize Slack threads, correlate recent Git deploys/feature-flag flips, and draft initial postmortem timelines — while the human IC retains decision authority.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['OpenSLO', 'Sloth', 'Pyrra', 'OpenTelemetry exemplars', 'Argo Rollouts'],
          notes: (
            <>
              <p>
                Put the two panels together to see the modern reliability loop end-to-end: (1) teams declare SLIs and
                error-budget rules in Git using <strong>OpenSLO</strong>, which compilers like <strong>Sloth</strong> or{' '}
                <strong>Pyrra</strong> translate into bug-free PromQL MWBR rules; (2) when errors spike,{' '}
                <strong>OpenTelemetry (OTel)</strong> exemplars link the budget-burning metric bucket directly to a failing
                distributed <code>trace_id</code> for instant triage; and (3) progressive delivery controllers such as{' '}
                <strong>Argo Rollouts</strong> (or <strong>Flagger</strong>) poll those exact live burn-rate queries
                every 60 seconds to automatically abort bad canaries before human pages fire.
              </p>
              <Callout kind="research" title="Why Telemetry-Coupled Rollbacks Beat 3 AM Human Reaction Time">
                As services push past <code>99.95%</code> SLOs, human MTTD + MTTR (~15–25 minutes) consumes half a month&apos;s
                error budget in a single bad push. Linking CI/CD progressive rollouts directly to live SLI error-budget
                queries turns many former SEV-1 outages into silent, automated 90-second canary aborts.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-mwbr-and-postmortem',
          title: 'Retrieval Check: Multi-Window Alerting & Postmortem Root-Cause Traps',
          subtitle: 'Test your ability to distinguish precision alerting and systemic safety from noisy anti-patterns.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A service with a 99.9% 30-day SLO suffers a 100% outage for 4 minutes due to a transient BGP route flap, then fully recovers. Afterward, the postmortem author writes: 'Root Cause (5 Whys): Network engineer loaded bad prefix list. Action Item: Send reminder email to double-check BGP configs.'"
              prompt="Which pair of critiques accurately diagnoses BOTH the alerting behavior and the postmortem failure?"
              options={[
                {
                  id: 'a',
                  label: 'A 1h-only 14.4x alert auto-resolves in 4 minutes, and "send reminder email" is a strong P0 structural prevention',
                  detail: 'Single-window resets fast; email reminder fixes socio-technical drift',
                },
                {
                  id: 'b',
                  label: 'With a 1h/5m 14.4x MWBR alert, even if it pages at minute 4, the 5m short gate clears the alert within <=5 min of recovery (vs. 56m stale page on 1h-only); meanwhile, the postmortem stopped at shallow human blame instead of adding automated pre-commit BGP prefix-limit validation & canary RPKI checks',
                  detail: 'Short gate eliminates stale alert tails; structural guardrails replace "be careful" reminders',
                },
                {
                  id: 'c',
                  label: 'You should lower the SLO from 99.9% to 99.99% so 4 minutes of downtime consumes less of the monthly error budget',
                  detail: 'Higher nines give larger error budgets',
                },
                {
                  id: 'd',
                  label: 'In ICS, the Incident Commander should also act as Ops Lead and Comms Lead simultaneously to reduce handoff overhead',
                  detail: 'Single person holds all 3 active roles',
                },
              ]}
              correctId="b"
              explanation="4 minutes of 100% outage consumes 4 / 43.2 = 9.3% of a 99.9% monthly budget (and averages 6.7% error over 1h = 67x burn!), so a fast-burn page is warranted — and pairing the 1h window with a 5m short window guarantees the alert auto-resolves within 5 minutes of recovery instead of staying noisy for nearly an hour. In the postmortem, stopping at 'engineer mistake + reminder email' ignores systemic defenses (automated prefix-count limits, staging router simulation, staged canary announcement)."
            />
          ),
          terms: ['short-window reset', 'structural prevention', 'ICS role separation'],
          notes: (
            <p>
              Always audit postmortem action items before closing a review: if more than 20% of action items start with
              &ldquo;Remind,&rdquo; &ldquo;Educate,&rdquo; or &ldquo;Manually verify,&rdquo; you have not fixed the
              Swiss-Cheese holes — you only added fragile human vigilance.
            </p>
          ),
        },
      ],
    },
  ],
};
