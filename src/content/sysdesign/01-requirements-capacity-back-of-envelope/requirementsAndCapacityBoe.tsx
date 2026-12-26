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
                Every real system design review starts by bounding the problem. Without numeric targets for traffic,
                data retention, consistency, and tail latency, any architecture looks equally plausible—and equally
                wrong.
              </p>
              <p>
                Notice the strict layering between the three reliability terms:
              </p>
              <ul>
                <li>
                  <strong>Service Level Indicator (SLI):</strong> A concrete ratio measured over good vs. valid events
                  (e.g., percentage of non-synthetic API requests returning HTTP 2xx/3xx in under 200 ms).
                </li>
                <li>
                  <strong>Service Level Objective (SLO):</strong> The internal reliability threshold over a rolling
                  window (for example, <code>99.9%</code> over 30 days). Always set your internal SLO stricter than your
                  external SLA so engineers see trouble early.
                </li>
                <li>
                  <strong>Service Level Agreement (SLA):</strong> The customer-facing legal contract with refunds or
                  service credits if breached. Not every internal microservice needs an SLA, but every critical service
                  needs an SLO.
                </li>
              </ul>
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
                Back-of-the-Envelope (BOE) estimation is not about predicting exact decimals—it is about detecting
                which physical bottleneck (CPU cores, Random Access Memory, disk I/O operations per second, or network
                egress) breaks first by an order of magnitude.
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
                Notice how each step eliminates impossible single-node designs immediately: <code>5.68 PB/year</code>{' '}
                forces partitioned storage across dozens of NVMe hosts, <code>25.6 Gbps</code> forces horizontal ingress/egress
                fan-out, and <code>864 GB</code> hot RAM identifies how many Redis/Memcached shards keep NVMe I/O off the
                critical read path.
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
                Notice how Option A misses by a factor of 10 on the error budget (<code>0.1% × 43,200 min = 43.2 min</code>,
                not 432 min) and underestimates peak write bandwidth (<code>80k × 1 KB × 8 = 640 Mbps</code> raw, or{' '}
                <code>1.92 Gbps</code> with 3× replication fan-out).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
