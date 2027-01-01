import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function ReliabilityStackSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Reliability hierarchy linking Service Level Indicator telemetry to Service Level Objective internal targets, Error Budgets, and Service Level Agreement external contracts"
    >
      <defs>
        <marker id="sysd-rel-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Box 1: SLI */}
      <rect x="16" y="24" width="236" height="184" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="134" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        1. Service Level Indicator (SLI)
      </text>
      <text x="134" y="66" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Quantitative telemetry ratio
      </text>
      <rect x="30" y="80" width="208" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="134" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        good_events / valid_events
      </text>
      <text x="134" y="122" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        e.g., HTTP 2xx &lt; 150 ms
      </text>
      <text x="134" y="170" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-secondary)">
        Measured at load balancer / client
      </text>
      <text x="134" y="188" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Exclude healthchecks &amp; 4xx noise
      </text>

      {/* Arrow 1 -> 2 */}
      <line x1="252" y1="116" x2="296" y2="116" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sysd-rel-arr)" />

      {/* Box 2: SLO */}
      <rect x="302" y="24" width="236" height="184" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="420" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        2. Service Level Objective (SLO)
      </text>
      <text x="420" y="66" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Internal engineering target + window
      </text>
      <rect x="316" y="80" width="208" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="420" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SLI ≥ 99.9% over 30 days
      </text>
      <text x="420" y="122" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Error Budget = 0.1% (43.2 min)
      </text>
      <text x="420" y="170" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-secondary)">
        Governs feature velocity vs. freezes
      </text>
      <text x="420" y="188" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Tighter than SLA to leave safety margin
      </text>

      {/* Arrow 2 -> 3 */}
      <line x1="538" y1="116" x2="582" y2="116" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sysd-rel-arr)" />

      {/* Box 3: SLA */}
      <rect x="588" y="24" width="236" height="184" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="706" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        3. Service Level Agreement (SLA)
      </text>
      <text x="706" y="66" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Legal contract + financial penalty
      </text>
      <rect x="602" y="80" width="208" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="706" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Availability ≥ 99.5% / month
      </text>
      <text x="706" y="122" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Breach → 10% service credit
      </text>
      <text x="706" y="170" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-secondary)">
        Owned by Product &amp; Legal teams
      </text>
      <text x="706" y="188" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        SLO fires alerts long before SLA breach
      </text>
    </svg>
  );
}

function NalsdHardwareBomSvg() {
  return (
    <svg
      viewBox="0 0 840 282"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Non-Abstract Large System Design hardware Bill of Materials mapping workload QPS and bytes to per-node ceilings, Top-of-Rack and Spine-Leaf switch tiers, and 3-AZ quorum failure-domain sizing"
    >
      <defs>
        <marker id="nalsd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="nalsd-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Per-Node & Rack Network Ceilings */}
      <rect x="14" y="10" width="396" height="224" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="212" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Hardware Ceilings &amp; Switch Tiers (1 Rack)
      </text>
      <text x="212" y="48" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Spine-Leaf Clos fabric + Top-of-Rack (ToR) bandwidth limits
      </text>

      {/* Spine Switch */}
      <rect x="54" y="58" width="316" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="212" y="78" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Spine Tier: 100/400 GbE Clos (Cross-AZ / Rack)
      </text>

      {/* Uplinks */}
      <line x1="164" y1="90" x2="164" y2="108" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="260" y1="90" x2="260" y2="108" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="212" y="103" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        2 × 100GbE (3:1–4:1 oversub)
      </text>

      {/* ToR Switch */}
      <rect x="34" y="110" width="356" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="212" y="130" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ToR Switch: 24 × 25 GbE Ports (1 Rack = 1 Fault Domain)
      </text>

      {/* Server Nodes */}
      <line x1="112" y1="142" x2="112" y2="156" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#nalsd-arr)" />
      <line x1="312" y1="142" x2="312" y2="156" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#nalsd-arr)" />

      <rect x="28" y="158" width="174" height="64" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="115" y="175" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Cache / Compute Node
      </text>
      <text x="115" y="191" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        64 vCPU (60% cap = 38)
      </text>
      <text x="115" y="206" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        256 GB RAM · 25GbE NIC
      </text>

      <rect x="218" y="158" width="178" height="64" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="307" y="175" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        NVMe Storage Node
      </text>
      <text x="307" y="191" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4 × 7.68TB NVMe (30TB)
      </text>
      <text x="307" y="206" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        150k IOPS · 18 Gbps cap
      </text>

      {/* Right: Quorum Replica & BOM Translation */}
      <rect x="426" y="10" width="400" height="224" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="626" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. 3-AZ Quorum BOM (For 800k R/s, 5.68 PB/yr)
      </text>
      <text x="626" y="48" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Size for limiting bottleneck + survive 1 AZ loss (N+1)
      </text>

      {/* AZ boxes */}
      {[
        { az: 'AZ-1 (Replica A)', nodes: '70 NVMe + 8 Cache', load: 'Steady 33% → Loss: 0%' },
        { az: 'AZ-2 (Replica B)', nodes: '70 NVMe + 8 Cache', load: 'Steady 33% → 50% (OK)' },
        { az: 'AZ-3 (Replica C)', nodes: '70 NVMe + 8 Cache', load: 'Steady 33% → 50% (OK)' },
      ].map((item, idx) => {
        const y = 60 + idx * 42;
        const lost = idx === 0;
        return (
          <g key={item.az}>
            <rect
              x="442"
              y={y}
              width="368"
              height="34"
              rx="6"
              fill={lost ? 'var(--warn-soft)' : 'var(--ok-soft)'}
              stroke={lost ? 'var(--warn)' : 'var(--ok-border)'}
              strokeWidth="1.3"
            />
            <text x="454" y={y + 21} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={lost ? 'var(--warn)' : 'var(--ok)'}>
              {item.az}
            </text>
            <text x="588" y={y + 21} fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
              {item.nodes}
            </text>
            <text x="800" y={y + 21} textAnchor="end" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill={lost ? 'var(--warn)' : 'var(--ok)'}>
              {item.load}
            </text>
          </g>
        );
      })}

      {/* BOM Calculation Box */}
      <rect x="442" y="188" width="368" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="626" y="203" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BOM: max(5.68PB/30TB=190, 25.6Gbps/18=2) → 210 NVMe + 24 Cache
      </text>
      <text x="626" y="217" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Quorum W=2, R=2 across 3 AZs + 10% N+1 headroom (zero single-AZ saturation)
      </text>

      {/* Bottom Invariant Banner */}
      <rect x="14" y="244" width="812" height="30" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="263" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        NALSD Invariant: Count machines by max(CPU, RAM, SSD, NIC) across rack/AZ fault domains—not abstract boxes
      </text>
    </svg>
  );
}

export const requirementsAndCapacityBoeTopic: Topic = {
  id: 'requirements-slos-capacity-boe',
  number: '2.1',
  title: 'Requirements, Reliability Targets & Back-of-the-Envelope Sizing',
  summary:
    'Translate product requirements into measurable Service Level Indicators (SLIs), Objectives (SLOs), Agreements (SLAs), error-budget burn-rate alerts, Back-of-the-Envelope (BOE) hardware sizing, and USE/RED bottleneck diagnostics.',
  status: 'ready',
  sections: [
    {
      id: 'sli-slo-sla-error-budgets',
      number: '2.1.1',
      title: 'Requirements, SLIs, SLOs, SLAs & Error Budgets',
      depth: 'concept',
      prerequisites: ['sysd-05-foundations-storage (7-Step Design Framework & Storage Selection)'],
      summary:
        'Separate what a system does (functional requirements) from how reliably and fast it must behave under stress (non-functional requirements), anchored by Service Level Objectives and error budgets.',
      terms: [
        'Service Level Indicator (SLI)',
        'Service Level Objective (SLO)',
        'Service Level Agreement (SLA)',
        'Error Budget',
        'Burn Rate',
      ],
      slides: [
        {
          id: 'why-metrics-need-slis-slos-vocab',
          title: 'From Vague Uptime Wishes to Quantified Reliability: Vocabulary Primer',
          subtitle:
            'Why "keep the site fast and always up" breaks engineering trade-offs—and how small round numbers turn reliability into an engineering budget',
          tag: 'Concept · First Principles On-Ramp',
          fragments: 3,
          takeaway:
            'Without numeric targets and an Error Budget, teams either freeze every release chasing 100% uptime or page engineers endlessly over harmless blips.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ padding: '0.7rem 0.9rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Small-Number Worked Example: What Does 99.9% Actually Allow?
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  A 30-day month has <MathFormula tex="30 \times 24 \times 60 = 43{,}200\text{ minutes}" />. If your
                  target is <strong>99.9%</strong> success, your allowed failure budget is{' '}
                  <MathFormula tex="1 - 0.999 = 0.001" /> (<code>0.1%</code>), which equals{' '}
                  <strong>43.2 minutes</strong> of full-outage equivalent—or out of <code>1,000,000</code> requests, up
                  to <code>1,000</code> failed/slow requests before halting risky deploys!
                </p>
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. SLI vs. SLO vs. SLA</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>SLI</strong> (Service Level Indicator) is the measured ratio (e.g.,{' '}
                      <code>good / valid</code> requests). <strong>SLO</strong> (Objective) is your internal goal (e.g.,{' '}
                      <code>SLI &ge; 99.9%</code>). <strong>SLA</strong> (Agreement) is the legal contract with customer
                      refunds (e.g., <code>99.5%</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Error Budget &amp; Burn Rate</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Error Budget</strong> (<MathFormula tex="1 - \text{SLO}" />) is the failure allowance
                      you spend on releases and maintenance. <strong>Burn Rate</strong> measures how fast you spend it:{' '}
                      <code>1×</code> burns 100% in 30 days; <code>14.4×</code> burns 2% in 1 hour!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Back-of-the-Envelope (BOE) Sizing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>BOE</strong> estimation converts daily user traffic into peak <strong>RPS</strong> (Requests
                      Per Second), disk bytes with <strong>3× replication</strong>, network <strong>Gbps</strong>, and
                      hot <strong>RAM</strong> working set before buying hardware.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why start with small-number reliability math?</strong> Every architectural choice—adding a cache,
                paying for Multi-AZ synchronous replication, or rejecting excess traffic—depends on two questions:{' '}
                <em>how fast</em> must requests finish, and <em>how much failure</em> can we tolerate?
              </p>
              <p>
                Trace the worked example in the top box first: multiply <code>30 days × 24 hours × 60 minutes</code> to
                get <code>43,200 minutes</code> in a month. Multiplying by <code>0.001</code> (for a <code>99.9%</code>{' '}
                target) yields <code>43.2 minutes</code> of error budget. Notice why <code>99.99%</code> is 10× harder
                (only <code>4.32 minutes/month</code>)—so you only pay for four nines where customer impact justifies
                the engineering cost.
              </p>
              <p>
                Read the three cards below from left to right: <strong>SLI</strong> is the sensor reading,{' '}
                <strong>SLO</strong> is the internal alarm line, and <strong>SLA</strong> is the legal penalty line.
                Next, we connect all three visually in the reliability stack diagram.
              </p>
            </>
          ),
        },
        {
          id: 'requirements-and-reliability-stack',
          title: 'Requirements & the Reliability Stack: SLIs, SLOs, and SLAs',
          subtitle:
            'Turning vague uptime wishes into crisp Service Level Indicators (SLIs), Objectives (SLOs), and Agreements (SLAs)',
          tag: 'Concept · Reliability Contracts',
          fragments: 2,
          takeaway:
            'Functional requirements define features; non-functional targets govern scale and tail latency via SLIs (telemetry), SLOs (internal goals), and SLAs (external contracts).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ReliabilityStackSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Functional vs. Non-Functional Requirements</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Functional</strong> defines API behavior (<em>“create short URL, redirect to target”</em>).{' '}
                      <strong>Non-functional</strong> sets scale, durability, and latency constraints (<em>“100k Requests Per Second (RPS)
                      reads, 99th-percentile latency &lt; 30 ms, zero lost writes”</em>)—which directly dictate hardware
                      architecture.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why 100% Reliability Is Wrong
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Users on mobile networks rarely notice 99.99% vs. 100%, yet chasing the last nine forces frozen
                      deployments and multi-region synchronous consensus. Setting an explicit <strong>SLO</strong>{' '}
                      creates a measurable <strong>Error Budget</strong> (<MathFormula tex="1 - \text{SLO}" />) to spend
                      on releases and chaos drills.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Guided walkthrough of the diagram above:</strong> Read the three boxes left to right along the
                arrows: (1) <strong>Box 1 (SLI)</strong> defines the exact telemetry ratio measured at the load balancer
                or client—<code>good_events / valid_events</code>, such as HTTP 2xx finishing under 150 ms, excluding
                synthetic health checks. (2) <strong>Box 2 (SLO)</strong> applies a threshold and rolling window (e.g.,{' '}
                <code>&ge; 99.9% over 30 days</code>), creating a concrete <code>43.2 min</code> error budget that
                governs release velocity. (3) <strong>Box 3 (SLA)</strong> sits looser on the far right (e.g.,{' '}
                <code>&ge; 99.5%</code>) as the legal customer contract—so engineering SLO alerts fire long before
                financial penalties trigger.
              </p>
              <p>
                Every real system design review starts by bounding the problem. Without numeric targets for traffic,
                data retention, consistency, and tail latency, any architecture looks equally plausible—and equally
                wrong.
              </p>
              <Callout kind="invariant" title="Measure SLIs as Close to the User as Possible">
                Server-side logs miss failures that die at the load balancer, TLS proxy, or DNS layer. Whenever possible,
                measure availability and latency SLIs at the edge proxy or client SDK so dark failures still consume
                error budget.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Site Reliability Engineering: Service Level Objectives (Ch. 4)',
              authors: 'Beyer, B., Jones, C., Petoff, J., & Murphy, N. R.',
              venue: "O'Reilly Media",
              year: 2016,
            },
          ],
        },
        {
          id: 'error-budgets-and-burn-rate',
          title: 'Error Budgets & Multi-Window Burn-Rate Alerting',
          subtitle:
            'How fast are we spending our 43.2 minutes of monthly downtime—and why static 5-minute error thresholds fail',
          tag: 'Mechanism · Burn-Rate Alerts',
          takeaway:
            'Burn rate measures error velocity relative to the monthly error budget; pairing a long and short window catches hard outages in minutes while ignoring brief blips.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    For a <strong>30-day Service Level Objective (SLO)</strong> of <strong>99.9%</strong>, the allowed
                    unavailability is <MathFormula tex="1 - 0.999 = 0.001" /> (<strong>43.2 minutes</strong>).{' '}
                    <strong>Burn Rate</strong> = <MathFormula tex="\text{error\_ratio} / (1 - \text{SLO})" />: at{' '}
                    <code>1×</code> burn you exhaust the budget in exactly 30 days; at <code>14.4×</code> burn you
                    exhaust <strong>2% of the entire monthly budget in 1 hour</strong>.
                  </span>
                </div>
              </div>
              <CodeWalkthrough
                title="Multi-Window Burn-Rate Evaluator (Google SRE Workbook Pattern)"
                filename="burn_rate_alert.py"
                language="python"
                code={`SLO_TARGET = 0.999                 # 99.9% availability over 30 days (720 hours)
ERROR_BUDGET = 1.0 - SLO_TARGET    # 0.001 allowed failure ratio (43.2 min/mo)

def should_page(long_err_ratio: float, short_err_ratio: float, threshold: float) -> bool:
    long_burn = long_err_ratio / ERROR_BUDGET
    short_burn = short_err_ratio / ERROR_BUDGET
    # Require BOTH windows above threshold to prevent paging after outage ends
    return long_burn >= threshold and short_burn >= threshold

# Rule 1 (Critical Page): 14.4x burn consumes 2% monthly budget in 1 hour
page_fast = should_page(long_err_ratio=0.015, short_err_ratio=0.018, threshold=14.4)
# Rule 2 (Major Page): 6.0x burn consumes 5% monthly budget in 6 hours
page_med  = should_page(long_err_ratio=0.0062, short_err_ratio=0.0065, threshold=6.0)`}
                steps={[
                  {
                    title: '1. Convert SLO Into Error Budget Ratio',
                    lines: [1, 2],
                    tag: 'Budget Math',
                    explanation:
                      'A 99.9% Service Level Objective allows 0.001 (0.1%) failed requests over 30 days (720 hours × 60 = 43,200 minutes → 43.2 minutes of 100% outage equivalent).',
                  },
                  {
                    title: '2. Compute Normalized Burn Rate',
                    lines: [4, 5, 6],
                    tag: 'Velocity Metric',
                    explanation:
                      'Dividing observed error ratio by ERROR_BUDGET normalizes alerts across services: 14.4× burn means the same urgency whether a service has a 99.9% or 99.99% SLO.',
                  },
                  {
                    title: '3. Require Both Long & Short Windows (No Stale Pages)',
                    lines: [7, 8],
                    tag: 'Reset Speed',
                    explanation:
                      'Checking only a 1-hour window keeps firing for 55 minutes after a 5-minute spike is already fixed! Requiring the 5-minute short window (1/12 of long window) to ALSO exceed 14.4× clears the alert within 5 minutes of recovery.',
                  },
                  {
                    title: '4. Tiered Severity Rules (14.4× vs. 6× vs. Ticket)',
                    lines: [10, 11, 12, 13],
                    tag: 'Alert Hygiene',
                    explanation:
                      'Fast 14.4× (1h/5m) and medium 6× (6h/30m) rules page on-call; slow 1×–3× burn rates open a ticket instead of waking someone at 3 AM.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking the code steps 1–4:</strong> In <strong>Step 1</strong> (lines 1–2), a 99.9% SLO sets{' '}
                <code>ERROR_BUDGET = 0.001</code>. In <strong>Step 2</strong> (lines 4–6), dividing the observed error
                ratio by <code>ERROR_BUDGET</code> yields the normalized <code>burn_rate</code>. In{' '}
                <strong>Step 3</strong> (lines 7–8), <code>should_page</code> requires <em>both</em> the long window
                (1h) and short window (5m) to exceed the threshold—preventing stale pages for 55 minutes after an
                outage recovers. In <strong>Step 4</strong> (lines 10–13), <code>14.4×</code> pages immediately (2%
                monthly budget burned in 1 hour), while <code>6.0×</code> catches slower 6-hour drains.
              </p>
              <p>
                Naive alerting rules like <em>“page if 5xx rate &gt; 1% for 5 minutes”</em> cause chronic alert fatigue:
                a low-traffic endpoint or transient deploy blip triggers pages that consume almost no monthly error
                budget, while a steady 0.3% failure rate quietly burns 3× your 99.9% budget without ever paging.
              </p>
              <Callout kind="production" title="Why Multi-Window Burn Rates Replaced Raw Error Thresholds">
                In the Google SRE Workbook (Ch. 5), the short window is typically set to <code>1/12</code> of the long
                window (<code>1h + 5m</code> for 14.4× burn; <code>6h + 30m</code> for 6× burn). This single rule cuts
                false-positive pages dramatically while guaranteeing you detect a 100% outage (1,000× burn for a 99.9%
                SLO) in roughly 2 minutes.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Site Reliability Workbook: Alerting on SLOs (Ch. 5)',
              authors: 'Beyer, B., Murphy, N. R., Rensin, D. K., Kawahara, K., & Thorne, S.',
              venue: "O'Reilly Media",
              year: 2018,
            },
          ],
        },
      ],
    },
    {
      id: 'boe-capacity-and-use-red',
      number: '2.1.2',
      title: 'Back-of-the-Envelope Sizing & USE/RED Bottleneck Analysis',
      depth: 'mechanism',
      prerequisites: ['sli-slo-sla-error-budgets'],
      summary:
        'Size peak Requests Per Second (RPS), network bandwidth, 3× replicated storage, and Random Access Memory (RAM) hot working sets, then isolate hardware vs. service bottlenecks using USE and RED.',
      terms: [
        'Back-of-the-Envelope (BOE)',
        'Non-Abstract Large System Design (NALSD)',
        'Bill of Materials (BOM)',
        'Failure Domain',
        'Requests Per Second (RPS)',
        'Hot Working Set',
        'USE Method',
        'RED Method',
      ],
      slides: [
        {
          id: 'boe-rps-bandwidth-latency-numbers',
          title: 'Back-of-the-Envelope (BOE) Traffic, Bandwidth & Latency Anchors',
          subtitle:
            'Sizing average vs. 3×–5× peak Requests Per Second (RPS), egress bandwidth, and hardware latency orders of magnitude',
          tag: 'Mechanism · Capacity Anchors',
          fragments: 2,
          takeaway:
            'Every Back-of-the-Envelope estimate converts daily volume by 86,400 s (~10^5), scales by 3×–5× for diurnal peaks, and respects the 10^5× latency gap between RAM and NVMe/network.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Canonical Hardware & Network Latency Anchors (Log₁₀ Scale, Nanoseconds)"
                defaultScale="log"
                items={[
                  { label: 'L1 / L2 CPU Cache Hit', sublabel: 'On-die SRAM', value: 4, displayValue: '1 – 4 ns', tone: 'ok' },
                  { label: 'Main Memory (RAM) Access', sublabel: 'DRAM row hit', value: 100, displayValue: '~100 ns', tone: 'teal' },
                  { label: 'NVMe SSD Random 4 KB Read', sublabel: 'Non-Volatile Memory Express Solid-State Drive', value: 100_000, displayValue: '~100 µs', tone: 'accent' },
                  { label: 'Same-AZ TCP Round-Trip (RTT)', sublabel: 'Availability Zone datacenter hop', value: 500_000, displayValue: '~0.5 ms', tone: 'purple' },
                  { label: 'Cross-Region WAN RTT', sublabel: 'US-East ↔ US-West fiber', value: 40_000_000, displayValue: '~40 ms', tone: 'warn' },
                ]}
                footnote="Note how one cross-region network Round-Trip Time (40 ms) equals ~400,000 RAM reads or ~400 NVMe SSD reads."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Average vs. 3×–5× Peak RPS</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Use <MathFormula tex="1\text{ day} = 86{,}400\text{ s} \approx 10^5\text{ s}" /> for quick mental
                      division: <code>1B requests/day ÷ 10⁵ ≈ 10k avg RPS</code> (exact: <code>11.6k</code>). Daily
                      traffic clusters in active hours and bursts on events, so provision compute for{' '}
                      <strong>3×–5× average RPS</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Network Interface Card (NIC) Bandwidth Math
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Multiply peak <strong>RPS × payload bytes × 8 bits/byte</strong>. Example: <code>100k RPS</code>{' '}
                      returning <code>10 KB</code> JSON = <code>1 GB/s = 8 Gbps</code> egress—nearly saturating a single{' '}
                      <code>10 Gbps</code> NIC even if CPU is idle!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking the chart &amp; sizing cards:</strong> Read the Log₁₀ chart top-to-bottom: L1/L2 CPU
                cache hits take <code>1–4 ns</code>, DRAM takes <code>~100 ns</code>, a random 4 KB NVMe SSD read takes{' '}
                <code>~100 μs</code> (1,000× slower than RAM!), a same-AZ TCP round trip takes <code>~0.5 ms</code>, and
                a cross-region WAN round trip takes <code>~40 ms</code> (400,000× slower than RAM!). Toggle Linear view
                to feel that physical cliff visually.
              </p>
              <p>
                Below the chart, apply the two round-number shortcuts: divide daily requests by <code>10⁵</code>{' '}
                (since 1 day = 86,400 s) and multiply by 3×–5× for peak traffic, then multiply{' '}
                <code>peak RPS × payload bytes × 8</code> to check NIC bandwidth limits before anything else.
              </p>
              <Callout kind="invariant" title="Power-of-Two Shortcuts Worth Memorizing">
                <code>86,400 s/day ≈ 10⁵ s</code>; <code>1M requests/day ≈ 12 RPS</code>; <code>1B requests/day ≈ 11.6k RPS</code>;
                and <code>1 GB/s = 8 Gbps</code> (always multiply bytes by 8 before comparing against 10 Gbps / 25 Gbps /
                100 Gbps NIC links).
              </Callout>
            </>
          ),
        },
        {
          id: 'boe-storage-replication-ram',
          title: 'Storage Retention, 3× Replication & RAM Hot Working Sets',
          subtitle:
            'Stepping through disk capacity, durability amplification, and Random Access Memory (RAM) cache sizing for a production workload',
          tag: 'Mechanism · Storage & Memory Sizing',
          takeaway:
            'Always multiply raw daily writes by retention days and 3× replication (plus index/compaction overhead), while sizing RAM caches around the 20% hot working set.',
          visual: (
            <Derivation
              title="BOE Sizing Walkthrough: Write-Heavy Event Feed (50k Avg Writes/s, 4:1 Read/Write Ratio)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Average & Peak Requests Per Second (RPS)',
                  tex: '\\text{Writes}_{\\text{day}} = 50{,}000 \\times 86{,}400 \\approx 4.32 \\times 10^9 \\text{ writes/day}; \\quad \\text{Peak}_{4\\times} = 200\\text{k W/s},\\; 800\\text{k R/s}',
                  note: 'A 4× diurnal + burst multiplier turns 50k avg writes into 200k peak writes/s and 800k peak reads/s.',
                },
                {
                  label: 'Step 2 — Raw Storage, 3× Replication & 365-Day Retention',
                  tex: '\\text{Raw/day} = 4.32 \\times 10^9 \\times 1\\text{ KB} = 4.32\\text{ TB/day} \\;\\xrightarrow{\\times 3\\text{ replicas}\\;\\times\\;1.2\\text{ overhead}}\\; 15.55\\text{ TB/day} \\;\\xrightarrow{\\times 365}\\; 5.68\\text{ PB/yr}',
                  note: 'Never size raw bytes alone: 3-way replication across Availability Zones plus ~20% B-tree/LSM index & compaction overhead multiplies raw volume by 3.6×.',
                },
                {
                  label: 'Step 3 — Peak Network Egress Bandwidth',
                  tex: '\\text{Egress}_{\\text{peak}} = 800{,}000\\text{ R/s} \\times 4\\text{ KB} \\times 8\\text{ bits/B} = 25.6\\text{ Gbps}',
                  note: '25.6 Gbps egress requires multiple load-balanced nodes or a Content Delivery Network (CDN)—a single 10 Gbps host would drop packets.',
                },
                {
                  label: 'Step 4 — Random Access Memory (RAM) Hot Working Set (Pareto 80/20)',
                  tex: '\\text{RAM}_{\\text{cache}} = 20\\% \\times 4.32\\text{ TB/day} \\approx 864\\text{ GB RAM} \\;(\\text{e.g., } 16\\text{ nodes} \\times 64\\text{ GB RAM})',
                  note: 'Serving 80% of reads from the latest 20% hot working set fits cleanly across 16 cache nodes with headroom for OS page cache and metadata.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walking Steps 1–4 of the derivation:</strong> Start with <strong>Step 1</strong>: 50,000 avg
                writes/sec × 86,400 s = <code>4.32 billion</code> writes/day, and a 4× peak multiplier gives{' '}
                <code>200k W/s</code> and <code>800k R/s</code>. In <strong>Step 2</strong>, multiplying{' '}
                <code>4.32 TB/day</code> by 3 replicas and 1.2 index overhead yields <code>15.55 TB/day</code>, or{' '}
                <code>5.68 PB/year</code>—proving one database host cannot hold it. In <strong>Step 3</strong>,{' '}
                <code>800k R/s × 4 KB × 8 bits = 25.6 Gbps</code> egress—exceeding a 10 Gbps NIC. In{' '}
                <strong>Step 4</strong>, caching the hot 20% working set needs <code>864 GB RAM</code> (~16 × 64 GB
                cache nodes) so reads stay off disk.
              </p>
              <Callout kind="pitfall" title="Common BOE Blind Spots">
                Engineers routinely forget (1) <strong>3× replication</strong> across Availability Zones, (2){' '}
                <strong>Write-Ahead Log (WAL) + LSM compaction write amplification</strong>, and (3){' '}
                <strong>TLS/serialization CPU cost</strong> when payload sizes jump from 200 bytes to 64 KB.
              </Callout>
            </>
          ),
        },
        {
          id: 'nalsd-hardware-bom-and-failure-domains',
          title: 'NALSD: Turning QPS & Bytes Into a Hardware Bill of Materials (BOM)',
          subtitle:
            'Google SRE Non-Abstract Large System Design (NALSD): machine NIC/RAM/SSD/CPU ceilings, switch tiers, and 3-AZ quorum failure-domain sizing',
          tag: 'Staff · NALSD & Hardware BOM',
          fragments: 2,
          takeaway:
            'An architecture is incomplete until abstract QPS/TB become concrete host counts sized by max(CPU, RAM, SSD, NIC) across ToR/Spine switch tiers and N+1 quorum failure domains.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <NalsdHardwareBomSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Machine Ceilings &amp; Switch-Tier Bottlenecks</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Convert every BOE metric into concrete hardware units:{' '}
                      <MathFormula tex="\text{Nodes} = \max\!\left(\lceil\frac{\text{CPU}}{\text{vCPU cap}}\rceil,\lceil\frac{\text{RAM}}{\text{DIMM cap}}\rceil,\lceil\frac{\text{TB}}{\text{NVMe cap}}\rceil,\lceil\frac{\text{Gbps}}{\text{NIC cap}}\rceil\right)" />.
                      Watch <strong>Top-of-Rack (ToR) uplinks</strong>: 24 servers on 25GbE generate 600 Gbps east-west,
                      yet share <code>2 × 100GbE</code> uplinks to the Spine—saturating during 3× replication or shard
                      rebalances if left unpartitioned!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Quorum Topology &amp; Failure-Domain Cost Sizing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Spread <code>N = 3</code> replicas across 3 disjoint <strong>Availability Zones (AZs)</strong> or
                      power racks so quorum (<MathFormula tex="W = 2, R = 2" />) survives any single AZ/ToR failure.
                      Price in <strong>N+1 headroom</strong>: losing 1 of 3 AZs shifts 50% more traffic onto each
                      survivor (<MathFormula tex="3/2 = 1.5\times" />), requiring steady-state utilization{' '}
                      <code>&le; 60%</code> per AZ plus SSD Drive Writes Per Day (DWPD) endurance headroom.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Non-Abstract Large System Design (NALSD)</strong>—coined in Google’s Site Reliability Engineering
                curriculum—forces you to move past hand-drawn boxes labeled “Cache” or “DB Cluster” and prove your
                design physically fits on real servers, racks, and network fabrics within latency and dollar budgets.
              </p>
              <p>
                For the event feed from the previous slide (<code>5.68 PB/yr</code> replicated storage,{' '}
                <code>25.6 Gbps</code> peak egress, <code>864 GB</code> hot RAM), notice how different resources govern
                different tiers:
              </p>
              <ul>
                <li>
                  <strong>Storage tier is capacity-bound:</strong> <code>5.68 PB ÷ 30 TB/node ≈ 190 NVMe nodes</code>{' '}
                  (rounded to <code>210 nodes = 70 per AZ</code> for 3-AZ symmetry and 10% N+1 headroom). Even though 2
                  hosts could physically push <code>25.6 Gbps</code>, disk capacity dictates ~210 hosts.
                </li>
                <li>
                  <strong>Cache tier is RAM + failure-domain bound:</strong> <code>864 GB</code> hot set fits on{' '}
                  <code>4 × 256 GB</code> hosts, yet running only 4 nodes leaves thin NIC/failure-domain margins under
                  rebalance—sizing <code>24 smaller 64 GB nodes (8 per AZ)</code> keeps single-node loss to{' '}
                  <code>4.2%</code> cache miss spike and keeps ToR uplinks uncongested.
                </li>
              </ul>
              <Callout kind="production" title="Staff Design Review Rule: Always Price Your BOM">
                Finish every NALSD walkthrough with a quick monthly BOM sanity check (compute + NVMe + cross-AZ egress at
                ~$0.01–$0.02/GB). Cross-AZ replication traffic for <code>50k writes/s × 1 KB × 2 cross-AZ hops</code>{' '}
                moves <code>~100 MB/s ≈ 260 TB/month</code>—often costing more per month than the disk drives
                themselves unless writes batch/compress or stay AZ-local where durability permits!
              </Callout>
            </>
          ),
          terms: ['Non-Abstract Large System Design (NALSD)', 'Bill of Materials (BOM)', 'Failure Domain'],
          references: [
            {
              label: 'The Site Reliability Workbook: Non-Abstract Large System Design',
              authors: 'Beyer, B., Murphy, N. R., Rensin, D. K., Kawahara, K., & Thorne, S.',
              venue: "O'Reilly Media",
              year: 2018,
            },
          ],
        },
        {
          id: 'use-and-red-bottlenecks',
          title: 'Isolating Bottlenecks: The USE and RED Methods',
          subtitle:
            'Pairing resource-centric Utilization, Saturation, and Errors (USE) with service-centric Rate, Errors, and Duration (RED)',
          tag: 'Mechanism · Telemetry & Bottlenecks',
          takeaway:
            'USE diagnoses every hardware/pool resource (CPU, RAM, disk, NIC queues); RED diagnoses every microservice endpoint—rising USE saturation always precedes RED duration collapse.',
          visual: (
            <StateTrace
              title="Bottleneck Progression: Watching USE Saturation Trigger RED Duration Collapse"
              columns={['Telemetry Signal', 'Reading', 'Diagnostic Meaning']}
              steps={[
                {
                  label: '1. Healthy (ρ = 0.45)',
                  status: 'ok',
                  summary:
                    'RED Rate is steady, Duration P99 is 18 ms, and USE Utilization (CPU 45%) & Saturation (run-queue 0) show ample headroom.',
                  state: {
                    'RED · Rate (RPS)': '45,000 RPS',
                    'RED · Duration (P99)': '18 ms',
                    'RED · Errors (5xx)': '0.01%',
                    'USE · CPU Utilization': '45%',
                    'USE · Pool Saturation': '0 queued tasks',
                  },
                },
                {
                  label: '2. Burst Climb (ρ = 0.85)',
                  status: 'normal',
                  summary:
                    'Traffic jumps to 85k RPS. RED Errors remain low (0.02%), hiding the danger—yet USE CPU Utilization (85%) and thread-pool Saturation begin climbing.',
                  state: {
                    'RED · Rate (RPS)': '85,000 RPS',
                    'RED · Duration (P99)': '46 ms',
                    'RED · Errors (5xx)': '0.02%',
                    'USE · CPU Utilization': '85%',
                    'USE · Pool Saturation': '14 queued tasks',
                  },
                },
                {
                  label: '3. Saturation Cliff (ρ = 0.98)',
                  status: 'fault',
                  summary:
                    'CPU hits 98% and connection-pool Saturation explodes to 420 queued callers. RED Duration P99 jumps past the 500 ms client timeout.',
                  state: {
                    'RED · Rate (RPS)': '98,000 RPS',
                    'RED · Duration (P99)': '640 ms (Timeout!)',
                    'RED · Errors (5xx)': '4.8%',
                    'USE · CPU Utilization': '98%',
                    'USE · Pool Saturation': '420 queued tasks',
                  },
                },
                {
                  label: '4. Retry Collapse',
                  status: 'fault',
                  summary:
                    'Client retries amplify incoming Rate even as goodput drops: RED Errors hit 38% and USE NIC/pool queues saturate completely.',
                  state: {
                    'RED · Rate (RPS)': '135,000 RPS (retries!)',
                    'RED · Duration (P99)': '1,800 ms',
                    'RED · Errors (5xx)': '38.0%',
                    'USE · CPU Utilization': '100% (context-switch thrash)',
                    'USE · Pool Saturation': '1,900 dropped/queued',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>USE Method (Brendan Gregg):</strong> Check <em>Utilization</em> (% busy), <em>Saturation</em>{' '}
                (queue depth or wait time for extra work that cannot be served immediately), and <em>Errors</em> for
                every hardware or software resource (CPU, RAM, NVMe I/O, NIC buffers, DB connection pools). Note that a
                resource at 100% Utilization is fine <em>only</em> if Saturation is zero—once Saturation grows, tail
                latency explodes.
              </p>
              <p>
                <strong>RED Method (Tom Wilkie):</strong> Instrument every request-driven service endpoint with{' '}
                <em>Rate</em> (RPS), <em>Errors</em> (failed RPS), and <em>Duration</em> (latency histogram, especially{' '}
                <MathFormula tex="P_{95}" /> and <MathFormula tex="P_{99}" />). RED tells you <em>which service</em> is
                hurting users; USE tells you <em>which resource inside it</em> is the bottleneck.
              </p>
            </>
          ),
          references: [
            {
              label: 'Thinking Methodically about Performance (The USE Method)',
              authors: 'Gregg, B.',
              venue: 'Communications of the ACM, 56(2), pp. 45–51',
              year: 2013,
            },
            {
              label: 'The RED Method: How to Instrument Your Services',
              authors: 'Wilkie, T.',
              venue: 'Grafana Labs / Weaveworks Engineering',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-boe-and-burn-rate',
          title: 'Diagnostic Check: Error Budgets & Back-of-the-Envelope Sizing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1',
          takeaway:
            'Multiply daily write volume by 3× replication and 10⁵-second conversion for peak sizing, and require both long and short burn-rate windows to avoid stale alerts.',
          visual: (
            <CheckQuestion
              scenario="A telemetry ingest service averages 20,000 writes/sec with a 4× diurnal peak, 1 KB average payload, 3× replication across Availability Zones, and a 99.9% monthly (30-day) SLO."
              prompt="Which sizing and alerting statement is accurate for this service?"
              options={[
                {
                  id: 'a',
                  label: 'Peak write egress is ~160 Mbps and 99.9% SLO permits 432 minutes of outage',
                  detail: 'Dividing 20k by 86,400 yields bytes/sec and 0.1% of 30 days equals 432 min.',
                },
                {
                  id: 'b',
                  label: 'A single 10 Gbps host handles 3× replication and static 5m alerts reset fastest',
                  detail: 'Network cards buffer bursts silently and short-only alerts never flap on blips.',
                },
                {
                  id: 'c',
                  label: 'Peak rate is 80k RPS and 3× replicated daily storage needs ~5.2 TB/day',
                  detail: '20k × 86,400 × 1 KB = 1.728 TB/day raw, multiplied by 3 replicas = 5.184 TB/day.',
                },
                {
                  id: 'd',
                  label: 'Hot RAM working set should hold 100% of 365-day replicated bytes at all times',
                  detail: 'Pareto 80/20 caching requires duplicating all cold historical data inside DRAM.',
                },
              ]}
              correctId="c"
              explanation="20,000 avg writes/sec × 4× peak = 80,000 peak RPS. Daily raw ingestion is 20,000 × 86,400 s × 1 KB = 1.728 TB/day; with 3× replication that becomes 5.184 TB/day (~5.2 TB/day before indexes). A 99.9% 30-day SLO gives 43.2 minutes (not 432) of budget, and Pareto 80/20 caching targets the ~20% hot working set in RAM."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Answer breakdown:</strong> Option C correctly computes both peak rate (<code>20k × 4 = 80k RPS</code>)
                and 3× replicated daily storage (<code>20k × 86,400 × 1 KB × 3 = 5.184 TB/day</code>). Option A misses by
                10× on both egress (actually 640 Mbps raw, 1.92 Gbps with 3× replication) and the monthly 99.9% budget (
                <code>0.1% × 43,200 min = 43.2 min</code>, not 432 min). Option B ignores the 1-hour stale alert tail
                of single-window checks, and Option D mistakenly tries to fit 100% of 365-day cold storage in DRAM.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
