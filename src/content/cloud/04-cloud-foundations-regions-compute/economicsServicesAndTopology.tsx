import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function EconomicsUtilizationSvg() {
  return (
    <svg
      viewBox="0 0 840 238"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of On-Premise fixed Capital Expenditure step capacity versus Elastic Cloud Operating Expenditure with Spot excess capacity"
    >
      {/* Left: On-Premise Fixed CapEx */}
      <rect x="14" y="10" width="398" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        A. On-Premise Fixed Capacity (CapEx Step Function)
      </text>
      <text x="30" y="48" fontSize="9.8" fill="var(--text-muted)">
        Weeks-to-months rack procurement; paid 24/7 regardless of load
      </text>

      {/* Axes */}
      <line x1="48" y1="168" x2="390" y2="168" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="48" y1="64" x2="48" y2="168" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="38" y="72" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cap
      </text>
      <text x="386" y="182" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Time (months)
      </text>

      {/* Fixed provisioned bar */}
      <line x1="48" y1="92" x2="386" y2="92" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="5 3" />
      <text x="218" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Fixed Provisioned Racks (100% CapEx Paid)
      </text>

      {/* Demand curve with spike exceeding capacity */}
      <path
        d="M 52 152 Q 95 144, 130 132 T 205 148 T 275 70 T 340 138 T 384 146"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.3"
      />
      {/* Idle trough region highlight */}
      <rect x="64" y="102" width="132" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="130" y="118" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        65% Idle Waste
      </text>
      <text x="130" y="131" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Depreciating hardware
      </text>

      {/* Spike overflow highlight */}
      <rect x="234" y="56" width="112" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="290" y="74" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Capacity Cliff (503s)
      </text>

      <rect x="30" y="188" width="366" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="213" y="207" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Opportunity cost: idle headroom + 8-week lead time on spikes
      </text>

      {/* Right: Elastic Cloud OpEx */}
      <rect x="428" y="10" width="398" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="444" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Cloud Elastic Capacity (OpEx + Spot Pooling)
      </text>
      <text x="444" y="48" fontSize="9.8" fill="var(--text-muted)">
        On-demand billing in seconds; match supply to real-time load
      </text>

      {/* Axes */}
      <line x1="462" y1="168" x2="804" y2="168" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="462" y1="64" x2="462" y2="168" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="452" y="72" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cap
      </text>
      <text x="800" y="182" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Time (hours)
      </text>

      {/* Baseline reserved */}
      <rect x="466" y="142" width="334" height="25" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="633" y="158" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Steady Baseline: 1–3 yr Savings Plan (~40–60% off)
      </text>

      {/* Elastic On-Demand / Spot tracking demand */}
      <path
        d="M 466 142 L 520 132 L 555 124 L 600 138 L 650 112 L 688 68 L 728 118 L 764 134 L 800 140"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
      />
      <rect x="618" y="56" width="150" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="693" y="71" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--teal)">
        Spot Burst (60–90% off)
      </text>
      <text x="693" y="83" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        2-min reclaim notice
      </text>

      <rect x="444" y="188" width="366" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="627" y="207" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Multiplexing across millions of tenants funds hyperscaler scale
      </text>
    </svg>
  );
}

function ServiceSpectrumSvg() {
  const models = [
    { name: 'On-Premise', sub: 'Own Datacenter', ownCount: 5, tone: 'var(--text-muted)', soft: 'var(--bg-subtle)' },
    { name: 'IaaS', sub: 'EC2 / GCE VM', ownCount: 3, tone: 'var(--accent)', soft: 'var(--accent-soft)' },
    { name: 'PaaS', sub: 'RDS / Cloud Run', ownCount: 2, tone: 'var(--teal)', soft: 'var(--teal-soft)' },
    { name: 'FaaS', sub: 'Lambda / Workers', ownCount: 1, tone: 'var(--purple)', soft: 'var(--purple-soft)' },
    { name: 'SaaS', sub: 'Slack / Snowflake', ownCount: 0, tone: 'var(--ok)', soft: 'var(--ok-soft)' },
  ];

  const layers = [
    'App Code & Business Logic',
    'Language Runtime & Middleware',
    'Guest Operating System (OS)',
    'Hypervisor & Compute Pool',
    'Physical Rack, Power & Fiber',
  ];

  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Service responsibility stack across On-Premise, Infrastructure as a Service (IaaS), Platform as a Service (PaaS), Function as a Service (FaaS), and Software as a Service (SaaS)"
    >
      <rect x="8" y="8" width="824" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Ownership Boundary: Customer Managed (Colored) vs. Cloud Provider Managed (Slate)
      </text>
      <text x="816" y="30" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        More Control ← → Less Operational Toil
      </text>

      {models.map((m, cIdx) => {
        const colX = 24 + cIdx * 160;
        const colW = 148;
        return (
          <g key={m.name}>
            <text x={colX + colW / 2} y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={m.tone}>
              {m.name}
            </text>
            <text x={colX + colW / 2} y="68" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
              {m.sub}
            </text>

            {layers.map((layer, lIdx) => {
              const y = 78 + lIdx * 30;
              const isCustomer = lIdx < m.ownCount;
              return (
                <g key={`${m.name}-${lIdx}`}>
                  <rect
                    x={colX}
                    y={y}
                    width={colW}
                    height="25"
                    rx="5"
                    fill={isCustomer ? m.soft : 'var(--bg-subtle)'}
                    stroke={isCustomer ? m.tone : 'var(--border)'}
                    strokeWidth={isCustomer ? 1.4 : 1}
                  />
                  <text
                    x={colX + colW / 2}
                    y={y + 16}
                    textAnchor="middle"
                    fontSize="8.4"
                    fontWeight={isCustomer ? 700 : 500}
                    fill={isCustomer ? 'var(--text)' : 'var(--text-muted)'}
                  >
                    {layer}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function GlobalTopologySvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cloud global topology showing a Primary Region with three independent Availability Zones linked by sub-2ms metro fiber, an Edge Point of Presence, and a Remote Region over WAN"
    >
      <defs>
        <marker id="gt-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="gt-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Primary Region Frame */}
      <rect x="14" y="12" width="540" height="240" rx="12" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="30" y="34" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        Region: us-east-1 (Northern Virginia) — Regional Control Plane &amp; Data Sovereignty Boundary
      </text>
      <text x="30" y="50" fontSize="9.5" fill="var(--text-muted)">
        Availability Zones (AZs) separated &lt; 100 km: independent utility substations, diesel backup, cooling &amp; flood plains
      </text>

      {/* AZ-a */}
      <rect x="30" y="68" width="154" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="107" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        AZ-a (use1-az4)
      </text>
      <text x="107" y="106" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1+ Discrete Datacenters
      </text>
      <rect x="44" y="118" width="126" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="107" y="135" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Power Grid A · Cooling A
      </text>
      <rect x="44" y="150" width="126" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="107" y="167" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        App + Raft Leader
      </text>

      {/* AZ-b */}
      <rect x="206" y="68" width="154" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="283" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        AZ-b (use1-az6)
      </text>
      <text x="283" y="106" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Independent Fault Domain
      </text>
      <rect x="220" y="118" width="126" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="283" y="135" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Power Grid B · Cooling B
      </text>
      <rect x="220" y="150" width="126" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="283" y="167" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        App + Raft Follower 1
      </text>

      {/* AZ-c */}
      <rect x="382" y="68" width="154" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="459" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        AZ-c (use1-az1)
      </text>
      <text x="459" y="106" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Independent Fault Domain
      </text>
      <rect x="396" y="118" width="126" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="459" y="135" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Power Grid C · Cooling C
      </text>
      <rect x="396" y="150" width="126" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="459" y="167" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        App + Raft Follower 2
      </text>

      {/* Metro dark fiber banner */}
      <rect x="30" y="204" width="506" height="34" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="283" y="225" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Metro Dark Fiber Interconnect: 0.8–1.8 ms Round-Trip Time (RTT) · Enables Synchronous Quorum
      </text>

      {/* Edge POP / Local Zone */}
      <rect x="580" y="12" width="246" height="106" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="703" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        Edge POP / Local Zone
      </text>
      <text x="703" y="51" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Metro cities &amp; 5G Wavelength
      </text>
      <rect x="598" y="64" width="210" height="40" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="703" y="81" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        1–9 ms to End Users
      </text>
      <text x="703" y="96" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        TLS termination, CDN cache
      </text>

      {/* Remote Region */}
      <rect x="580" y="136" width="246" height="116" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="703" y="158" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Remote Region: eu-west-1
      </text>
      <text x="703" y="175" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Dublin · Separate Regional CP
      </text>
      <rect x="598" y="188" width="210" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="703" y="207" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        70–90 ms Wide Area Network (WAN)
      </text>
      <text x="703" y="223" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Async replication &amp; Disaster Recovery
      </text>

      {/* Links */}
      <line x1="554" y1="74" x2="578" y2="74" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#gt-arr-accent)" />
      <line x1="554" y1="196" x2="578" y2="196" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#gt-arr-warn)" />
    </svg>
  );
}

export const economicsServicesAndTopologyTopic: Topic = {
  id: 'economics-services-and-topology',
  number: '1.1',
  title: 'Cloud Economics, Service Ownership Spectrum & Global Topology',
  summary:
    'Analyze On-Premise Capital Expenditure (CapEx) vs. elastic Cloud Operating Expenditure (OpEx), derive utilization break-even thresholds, map IaaS/PaaS/FaaS/SaaS ownership boundaries, and model Regions, Availability Zones, and Edge Points of Presence.',
  status: 'ready',
  sections: [
    {
      id: 'cloud-economics-and-service-models',
      number: '1.1.1',
      title: 'On-Premise vs. Cloud Economics & the IaaS / PaaS / FaaS / SaaS Spectrum',
      depth: 'concept',
      summary:
        'Contrast fixed Capital Expenditure (CapEx) provisioning against elastic Operating Expenditure (OpEx) and Spot excess capacity, derive the break-even utilization ratio, and compare IaaS, PaaS, FaaS, and SaaS ownership boundaries.',
      prerequisites: [],
      terms: [
        'Capital Expenditure (CapEx)',
        'Operating Expenditure (OpEx)',
        'Spot Instance',
        'IaaS / PaaS / FaaS / SaaS',
      ],
      slides: [
        {
          id: 'on-prem-vs-cloud-economics',
          title: 'On-Premise CapEx vs. Cloud OpEx: Elasticity, Peaks & Provisioning Lag',
          subtitle:
            'Why sizing private datacenters for peak traffic wastes Capital Expenditure (CapEx) while elastic Operating Expenditure (OpEx) trades unit price for agility',
          tag: 'Concept · Cloud Economics',
          fragments: 2,
          takeaway:
            'Cloud economics turn fixed upfront CapEx and multi-month rack procurement into variable OpEx billed per second—winning whenever average-to-peak utilization is low or demand is unpredictable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <EconomicsUtilizationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Elasticity &amp; Peak-to-Average Ratio</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Enterprise web workloads routinely exhibit a <strong>3× to 10× peak-to-average</strong> ratio.
                      Private racks priced for Black Friday sit 70% idle the rest of the year—or suffer a{' '}
                      <strong>capacity cliff</strong> when viral traffic arrives faster than 8-week hardware lead times.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Spot Excess Capacity &amp; Statistical Multiplexing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Hyperscalers hold spare compute in every region so On-Demand Virtual Machines (VMs) always boot
                      fast. Selling that idle buffer as <strong>Spot Instances</strong> at <strong>60–90% off</strong>{' '}
                      monetizes spare capacity in exchange for a 2-minute preemption reclaim warning.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Cloud computing is often misframed as "always cheaper per CPU hour than owning servers." In reality,
                if a team runs a perfectly flat 24/7 workload at 90% utilization for 3+ years with predictable growth,
                dedicated bare-metal colocation or long-term cloud commitments (Reserved Instances / Savings Plans)
                beat On-Demand hourly prices.
              </p>
              <ul>
                <li>
                  <strong>CapEx vs. OpEx:</strong> Owning hardware locks capital into 3–5 year depreciation schedules
                  and forces sizing for peak demand plus provisioning lead time. Cloud OpEx converts compute into
                  elastic per-second API calls with zero upfront hardware commitment.
                </li>
                <li>
                  <strong>Statistical Multiplexing:</strong> Across millions of customers whose daily/seasonal peaks
                  occur in different time zones and industries, a cloud provider achieves far higher aggregate cluster
                  utilization than any single enterprise datacenter.
                </li>
              </ul>
              <Callout kind="production" title="The Cloud Repatriation Nuance">
                High-scale, steady-state companies (e.g., Dropbox, Basecamp/37signals) occasionally repatriate
                predictable base storage/compute to owned racks when On-Demand/managed markups exceed datacenter
                staffing—while still keeping burst, global edge, or AI GPU pipelines on elastic cloud capacity.
              </Callout>
            </>
          ),
          terms: ['Capital Expenditure (CapEx)', 'Operating Expenditure (OpEx)', 'Spot Instance'],
          references: [
            {
              label: 'A View of Cloud Computing (Above the Clouds)',
              authors: 'Armbrust et al., UC Berkeley RAD Lab',
              venue: 'Communications of the ACM',
              year: 2010,
              note: 'Formalized peak-to-average elasticity economics and statistical multiplexing.',
            },
          ],
        },
        {
          id: 'cloud-tco-breakeven-derivation',
          title: 'Worked Sizing: Deriving the On-Premise vs. Cloud Break-Even Threshold',
          subtitle:
            'Quantifying Total Cost of Ownership (TCO) for a 100-server fleet across owned hardware, On-Demand, Savings Plans, and Spot',
          tag: 'Mechanism · Unit Economics',
          fragments: 0,
          takeaway:
            'Elastic On-Demand beats owned racks whenever average utilization u < C_own / C_cloud; blending 3-year Savings Plans for baseline load plus Spot for burst undercuts pure On-Premise TCO.',
          visual: (
            <Derivation
              title="Break-Even Utilization Threshold: Owned Hardware vs. Elastic Cloud"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Owned On-Premise Fixed Cost (100-Server Peak Fleet)',
                  tex: 'C_{\\text{own,total}} = P \\cdot c_{\\text{own}} = 100 \\times \\$0.32/\\text{hr} = \\$32.00/\\text{hr}\\; (\\$23,040/\\text{mo})',
                  note: 'Includes 3-year server depreciation, Power Usage Effectiveness (PUE 1.4), switches, rack space, and Site Reliability Engineering (SRE) staffing—paid 24/7 even at 20% load.',
                },
                {
                  label: 'Elastic Cloud On-Demand Cost at Average Utilization u',
                  tex: 'C_{\\text{od,total}}(u) = u \\cdot P \\cdot c_{\\text{od}} = u \\cdot 100 \\cdot \\$0.48/\\text{hr} = 48u\\; \\$/\\text{hr}',
                  note: 'On-Demand unit price ($0.48/hr) carries a 1.5× flexibility premium over owned hardware ($0.32/hr), but you pay only for active utilization u ∈ (0, 1].',
                },
                {
                  label: 'Solve Break-Even Utilization u*',
                  tex: '48u^* = 32 \\implies u^* = \\frac{c_{\\text{own}}}{c_{\\text{od}}} = \\frac{0.32}{0.48} = 66.7\\%',
                  note: 'If average-to-peak utilization is below 66.7% (typical web/API traffic is 20–45%), On-Demand cloud is strictly cheaper than owning peak-sized racks!',
                },
                {
                  label: 'Blended Fleet: 40% Baseline Savings Plan + 30% Spot Burst',
                  tex: 'C_{\\text{blend}} = 40(\\$0.26) + 30(\\$0.12) = \\$10.40 + \\$3.60 = \\$14.00/\\text{hr}\\; (39\\%\\text{ below On-Prem})',
                  note: 'Sizing a 3-year Savings Plan ($0.26/hr) to the steady 40-node floor and draining burst onto Spot ($0.12/hr) beats pure On-Premise ($32/hr) while retaining infinite burst headroom.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the ratio <code>u* = c_own / c_od</code> guides capacity architecture:
              </p>
              <ul>
                <li>
                  <strong>Peak-heavy / Batch / Startup workloads (u = 15–40%):</strong> Pure elastic On-Demand and
                  autoscaling win immediately because you avoid buying 100 servers when average demand needs only 25.
                </li>
                <li>
                  <strong>Hybrid Commitment Strategy (Staff FinOps Rule):</strong> Measure the P5–P10 trough of your
                  compute demand (say 40 nodes), cover that floor with 1-year or 3-year Compute Savings Plans, and run
                  stateless worker tiers on diversified Spot pools (Chapter 8).
                </li>
              </ul>
              <Callout kind="pitfall" title="Hidden Data-Egress & Idle-EBS Multipliers">
                Unit compute math alone misses two classic cloud bill traps: leaving unattached Elastic Block Store
                (EBS) volumes or idle NAT Gateways running 24/7, and cross-Region/Internet egress fees ($0.09/GB
                outbound) on media-heavy services.
              </Callout>
            </>
          ),
        },
        {
          id: 'service-ownership-spectrum',
          title: 'The Service Ownership Spectrum: IaaS, PaaS, FaaS & SaaS Boundaries',
          subtitle:
            'How Infrastructure as a Service (IaaS), Platform as a Service (PaaS), Function as a Service (FaaS), and Software as a Service (SaaS) shift operational burden',
          tag: 'Concept · Service Models',
          fragments: 2,
          takeaway:
            'Moving right from IaaS → PaaS → FaaS → SaaS eliminates OS patching, scaling, and runtime toil, at the cost of deeper provider coupling, narrower execution limits, and per-invocation pricing cliffs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ServiceSpectrumSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Control Plane Delegation</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <strong>IaaS</strong> (EC2/GCE), you pick kernel flags, Secure Shell (SSH), and autoscaling rules. In{' '}
                      <strong>PaaS</strong> (Relational Database Service RDS, Cloud Run), the provider patches the OS and
                      orchestrates rollouts; in <strong>FaaS</strong> (AWS Lambda), you ship only event handlers.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Portability vs. Velocity Trade-Off
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Higher abstractions slash time-to-market for small teams, but introduce{' '}
                      <strong>cost crossovers</strong>: at steady 10k Requests Per Second (RPS), FaaS per-request billing
                      can cost 3–6× more than containerized PaaS/IaaS, plus vendor-specific event triggers increase
                      lock-in.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every step rightward across the stack answers one engineering question: <em>where does your team want
                to spend scarce SRE hours?</em>
              </p>
              <ul>
                <li>
                  <strong>IaaS (Infrastructure as a Service):</strong> Virtual machines, virtual disks, and VPC
                  networks. Required for custom kernels, specialized GPUs, or lift-and-shift legacy binaries.
                </li>
                <li>
                  <strong>PaaS (Platform as a Service):</strong> Managed databases (Amazon RDS, Cloud SQL) and
                  container platforms (Cloud Run, App Runner). Eliminates OS CVE patching and backup scripting while
                  keeping standard container/SQL portability.
                </li>
                <li>
                  <strong>FaaS (Function as a Service):</strong> Sub-second event-driven functions with scale-to-zero
                  billing (Ch 5). Ideal for bursty webhooks and glue pipelines; poor fit for long-lived stateful
                  connections or constant high-throughput APIs.
                </li>
                <li>
                  <strong>SaaS (Software as a Service):</strong> Complete turnkey applications (Snowflake, Datadog,
                  Auth0). Zero infra toil, pure subscription or usage pricing.
                </li>
              </ul>
            </>
          ),
          terms: ['IaaS / PaaS / FaaS / SaaS'],
          references: [
            {
              label: 'The NIST Definition of Cloud Computing (SP 800-145)',
              authors: 'Mell & Grance',
              venue: 'NIST Special Publication',
              year: 2011,
            },
            {
              label: 'What Serverless Computing Is and Should Become',
              authors: 'Schleier-Smith et al.',
              venue: 'Communications of the ACM',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-economics-and-service-models',
          title: 'Diagnostic Check: Cloud Economics & Service Boundaries',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          takeaway:
            'Elastic On-Demand wins below the u* = c_own / c_od threshold; steady baselines belong on Savings Plans/Reserved capacity while fault-tolerant bursts fit Spot; PaaS/FaaS trade control for zero OS toil.',
          visual: (
            <CheckQuestion
              scenario="A batch video-transcoding pipeline processes 4 hours of spiky daily uploads (peak 200 nodes, 24-hour average utilization u = 18%) and runs a steady 10-node metadata PostgreSQL cluster 24/7. Owned colocation servers cost $0.30/hr amortized; Cloud On-Demand is $0.50/hr, 3-yr Savings Plan is $0.25/hr, and Spot is $0.11/hr."
              prompt="Which capacity and service-model allocation minimizes total cost and operational toil while tolerating 2-minute Spot drains?"
              options={[
                {
                  id: 'a',
                  label: 'Buy 210 On-Premise racks for peak capacity and self-manage PostgreSQL on bare metal',
                  detail: 'Owning hardware at $0.30/hr beats cloud pricing regardless of peak-to-average ratio.',
                },
                {
                  id: 'b',
                  label: 'Run stateless transcoders on Spot Instances ($0.11/hr) + PostgreSQL on managed PaaS (RDS) with Savings/Reserved pricing',
                  detail: 'u = 18% is far below u* = 60%, Spot cuts spiky worker cost ~78%, and PaaS removes DB OS patching.',
                },
                {
                  id: 'c',
                  label: 'Cover all 200 peak transcoder nodes with 3-year Reserved Instances and run PostgreSQL in FaaS',
                  detail: 'Long-term reservations guarantee the lowest hourly rate even for 4-hour daily bursts.',
                },
                {
                  id: 'd',
                  label: 'Run the 200-node transcoder 24/7 on On-Demand IaaS and build a custom hypervisor for PostgreSQL',
                  detail: 'Continuous On-Demand warming eliminates 2-minute interruption handling in batch jobs.',
                },
              ]}
              correctId="b"
              explanation="With u = 18% << u* = 0.30 / 0.50 = 60%, owning 200 peak racks wastes 82% of CapEx on idle metal. Checkpointable transcoding workers are ideal for Spot Instances ($0.11/hr, absorbing 2-min drain notices via job requeue), while the steady 24/7 PostgreSQL cluster gets lower unit cost from Reserved/Savings pricing plus zero OS/backup toil on managed PaaS (RDS)."
            />
          ),
          notes: (
            <p>
              Always match pricing tier and service abstraction to <strong>workload shape</strong>: stateful 24/7
              databases need managed PaaS + committed discounts, whereas stateless/checkpointable bursts belong on
              autoscaled Spot fleets.
            </p>
          ),
        },
      ],
    },
    {
      id: 'global-topology-regions-azs-edge',
      number: '1.1.2',
      title: 'Global Topology: Regions, Availability Zones (AZs) & Edge POPs',
      depth: 'mechanism',
      summary:
        'Model physical fault isolation across geographic Regions, Availability Zones (AZs) with independent power/cooling/dark fiber (< 2 ms RTT), logical-to-physical az-id mapping, and Edge Points of Presence (POPs).',
      prerequisites: ['Section 1.1.1 (Cloud Economics & Service Spectrum)'],
      terms: [
        'Cloud Region',
        'Availability Zone (AZ)',
        'az-id Mapping',
        'Edge Point of Presence (POP)',
      ],
      slides: [
        {
          id: 'regions-azs-edge-topology',
          title: 'Global Cloud Topology: Regions, Availability Zones (AZs) & Edge Zones',
          subtitle:
            'Physical fault domains: independent Regional Control Planes, sub-100 km Availability Zones (AZs) with separate power/cooling/fiber, and Edge Points of Presence (POPs)',
          tag: 'Mechanism · Fault Domains',
          fragments: 3,
          takeaway:
            'Regions isolate blast radius & data sovereignty across continents; Availability Zones inside a Region isolate power/cooling/floods while keeping < 2 ms dark-fiber RTT for synchronous replication.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <GlobalTopologySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Regions (Sovereignty &amp; CP)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>Region</strong> (e.g., <code>eu-central-1</code>) is an isolated cluster of AZs with
                      its own Control Plane. Data never leaves a Region unless explicitly replicated—enforcing{' '}
                      <strong>GDPR</strong> (General Data Protection Regulation) residency.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. AZ Independence &amp; <code>az-id</code>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Each <strong>AZ</strong> has separate power substations, backup generators, cooling, flood plains,
                      and redundant fiber. <em>Trap:</em> <code>us-east-1a</code> is randomized per account—compare
                      canonical <code>az-id</code> (<code>use1-az4</code>) across accounts!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      3. Edge POPs &amp; Local Zones
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Edge POPs</strong> (CDN/Anycast) terminate Transport Layer Security (TLS) within ~5–15 ms
                      of users; <strong>Local Zones</strong> &amp; 5G Wavelength place Virtual Machines inside metros
                      for single-digit millisecond gaming or trading.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do cloud providers put multiple Availability Zones within ~10–100 km of each other instead of 1,000 km
                apart?
              </p>
              <ul>
                <li>
                  <strong>The Physics Constraint:</strong> Light in optical fiber travels at ~200 km/ms (~2/3 speed of
                  light in vacuum). Separating AZs by &lt; 100 km keeps round-trip fiber propagation under{' '}
                  <code>1–2 ms</code>, fast enough for <strong>synchronous</strong> database replication (RDS
                  Multi-AZ, Raft, Aurora 6-way quorum) without crippling app tail latency.
                </li>
                <li>
                  <strong>Account-Randomized AZ Names:</strong> To prevent every customer from piling into{' '}
                  <code>us-east-1a</code>, AWS maps logical AZ names independently per account. Account A&apos;s{' '}
                  <code>us-east-1a</code> may be physical building <code>use1-az4</code> while Account B&apos;s{' '}
                  <code>us-east-1a</code> is <code>use1-az1</code>. When sharing low-latency links across accounts,
                  always align by physical <code>az-id</code>!
                </li>
              </ul>
              <Callout kind="invariant" title="Correlated Failure Exclusion">
                Two AZs in the same Region are engineered to have zero shared single points of failure for utility
                power, municipal water/cooling, or metro fiber conduits—yet they remain close enough to share one
                synchronous consensus cluster.
              </Callout>
            </>
          ),
          terms: ['Cloud Region', 'Availability Zone (AZ)', 'az-id Mapping', 'Edge Point of Presence (POP)'],
          references: [
            {
              label: 'AWS Well-Architected Framework: Reliability Pillar (Regions & AZs)',
              authors: 'Amazon Web Services',
              venue: 'AWS Architecture Whitepapers',
              year: 2024,
            },
          ],
        },
        {
          id: 'topology-latency-and-quorum-budget',
          title: 'Network Latency Physics Across Edge, AZ, and WAN Tiers',
          subtitle:
            'Comparing Round-Trip Time (RTT) across Edge Points of Presence (POPs), Availability Zones (AZs), and Wide Area Network (WAN) links',
          tag: 'Mechanism · Latency Bounds',
          fragments: 2,
          takeaway:
            'Cross-AZ RTT (~1.4 ms) is ~50× faster than Cross-Region Wide Area Network (WAN) RTT (~70–140 ms); placing synchronous locks across Regions reduces per-key write throughput by 50× and adds $0.02/GB transfer tax.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Typical Cloud Topology Round-Trip Time (RTT) in Milliseconds"
                defaultScale="log"
                items={[
                  { label: 'Intra-AZ (Same Placement / Rack)', sublabel: 'Nitro hardware virtual network overlay', value: 0.15, displayValue: '0.15 ms', tone: 'ok' },
                  { label: 'Cross-AZ (Same Region)', sublabel: '< 100 km metro dark fiber · $0.01/GB each way', value: 1.4, displayValue: '1.4 ms', tone: 'accent' },
                  { label: 'User → Edge POP / Local Zone', sublabel: 'Anycast Transport Layer Security (TLS) + cache', value: 8, displayValue: '8 ms', tone: 'teal' },
                  { label: 'Cross-Region (us-east → us-west)', sublabel: 'Continental WAN · async replication', value: 68, displayValue: '68 ms', tone: 'warn' },
                  { label: 'Cross-Region (us-east → eu-west)', sublabel: 'Transatlantic subsea fiber · $0.02/GB', value: 84, displayValue: '84 ms', tone: 'danger' },
                ]}
                footnote="Log₁₀ scale highlights the 60× jump from intra-Region Multi-AZ (1.4 ms) to transatlantic Cross-Region WAN (84 ms)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worked Serial Lock Throughput Bound</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If a hot account row commits synchronously across 3 AZs (<code>1.4 ms</code> RTT), one serialized
                      writer reaches <code>1,000 / 1.4 ≈ 714 Transactions Per Second (TPS)</code>. Moving one quorum peer
                      to Dublin (<code>84 ms</code> RTT) caps that hot key at <code>1,000 / 84 ≈ 11.9 TPS</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Cross-AZ &amp; Cross-Region Egress Tax
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      High availability isn&apos;t free: AWS charges <code>$0.01/GB</code> egress +{' '}
                      <code>$0.01/GB</code> ingress across AZ boundaries (<code>$0.02/GB</code> per round-trip), so
                      chatty microservices benefit from zone-local routing until a zone degrades.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Staff engineers budget topology by <strong>RTT × concurrency × egress volume</strong>:
              </p>
              <ul>
                <li>
                  <strong>Use Multi-AZ for Synchronous Durability:</strong> Within <code>1–2 ms</code>, 3-node or
                  5-node Raft/Paxos clusters survive an entire datacenter loss with zero data loss (<code>RPO = 0</code>)
                  and single-digit millisecond commit latency.
                </li>
                <li>
                  <strong>Use Cross-Region Asynchronously (or Partitioned Ownership):</strong> Across continents,
                  replicate asynchronously (e.g., Aurora Global Database &lt; 1s replication lag) or shard user homes
                  by geography (US users anchored in <code>us-east-1</code>, EU users in <code>eu-central-1</code>).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'multi-az-quorum-vs-wan-sequence',
          title: 'Write Path Comparison: Intra-Region Multi-AZ Quorum vs. Async Cross-Region DR',
          subtitle:
            'Tracing synchronous Raft consensus inside one Region alongside asynchronous Disaster Recovery (DR) replication',
          tag: 'Mechanism · Consensus & DR',
          fragments: 0,
          takeaway:
            'Decoupling synchronous Multi-AZ quorum (1.4 ms, RPO = 0) from asynchronous Cross-Region shipping (84 ms background stream) delivers both low latency and regional Disaster Recovery.',
          visual: (
            <SequenceDiagram
              title="Hybrid Write Flow: Synchronous 3-AZ Quorum + Asynchronous Cross-Region Ship"
              actors={[
                { id: 'client', label: 'Client / Edge', sublabel: 'TLS @ Edge POP' },
                { id: 'leader', label: 'AZ-a Leader', sublabel: 'us-east-1a' },
                { id: 'azb', label: 'AZ-b Follower', sublabel: 'us-east-1b (1.4 ms)' },
                { id: 'dr', label: 'Remote Region', sublabel: 'eu-west-1 (84 ms)' },
              ]}
              steps={[
                {
                  from: 'client',
                  to: 'leader',
                  label: '1. HTTPS POST /commit',
                  detail: 'User terminates TLS at a nearby Edge POP (8 ms) and rides private backbone to the primary Region AZ-a leader.',
                  cost: '8–25 ms',
                },
                {
                  from: 'leader',
                  to: 'azb',
                  label: '2. Sync AppendEntries (AZ-b & AZ-c)',
                  detail: 'Leader replicates Write-Ahead Log (WAL) in parallel over metro dark fiber to AZ-b and AZ-c; majority quorum (2 of 3) ACKs in ~1.4 ms.',
                  cost: '+1.4 ms (RPO=0)',
                },
                {
                  from: 'azb',
                  to: 'leader',
                  label: '3. Quorum Committed',
                  detail: 'AZ-b persists to Non-Volatile Memory Express (NVMe) log and ACKs. Even if AZ-a loses utility power immediately after, committed state survives (Recovery Point Objective RPO = 0).',
                  kind: 'return',
                  cost: 'Durable',
                },
                {
                  from: 'leader',
                  to: 'client',
                  label: '4. 200 OK Returned',
                  detail: 'Client receives success immediately after intra-Region quorum—never blocked on the 84 ms transatlantic WAN link!',
                  kind: 'return',
                  cost: 'Fast tail',
                },
                {
                  from: 'leader',
                  to: 'dr',
                  label: '5. Async WAL Stream (Background)',
                  detail: 'Committed log segments stream asynchronously over subsea WAN to eu-west-1 for regional Disaster Recovery (RPO ~1s).',
                  cost: '84 ms async',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why this hybrid pattern is the gold standard for globally distributed transactional services:
              </p>
              <ul>
                <li>
                  <strong>AZ-level failure:</strong> Zero committed data lost (<code>RPO = 0</code>), and AZ-b wins
                  leader election in seconds without human intervention.
                </li>
                <li>
                  <strong>Full-Region failure:</strong> Rare (~once per several years), handled by failing over DNS to
                  <code>eu-west-1</code> with ~1 second async replication lag (<code>RPO ≈ 1s</code>), keeping
                  steady-state latency 60× faster than synchronous global consensus.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-global-topology-and-azs',
          title: 'Diagnostic Check: Regions, AZs, az-id & Quorum Latency',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          takeaway:
            'Availability Zones provide independent physical fault domains within < 2 ms RTT; logical AZ names are randomized per account, so cross-account alignment requires physical az-id matching.',
          visual: (
            <CheckQuestion
              scenario="Team Alpha runs a latency-sensitive trading matching engine in AWS Account #1111 inside us-east-1a, and Team Beta runs the risk ledger in AWS Account #2222 inside us-east-1a. They observe 1.5 ms cross-AZ RTT and $0.02/GB round-trip network charges between them, despite both selecting 'us-east-1a'."
              prompt="Why are the two 'us-east-1a' deployments crossing an Availability Zone boundary—and why should synchronous consensus stay inside one Region rather than spanning us-east-1 and eu-west-1?"
              options={[
                {
                  id: 'a',
                  label: 'AWS assigns 1.5 ms routing penalties to cross-account VPC peering even within the same datacenter rack',
                  detail: 'Cross-account security inspection always forces traffic out through a Regional Edge POP.',
                },
                {
                  id: 'b',
                  label: 'us-east-1a always maps to the exact same physical building, so 1.5 ms is normal Intra-AZ fiber latency',
                  detail: 'Optical fiber inside a single datacenter averages 1.5 ms per hop due to hypervisor switching.',
                },
                {
                  id: 'c',
                  label: 'Placing one Raft voter in eu-west-1 reduces cross-AZ fees because transatlantic traffic is exempt from egress billing',
                  detail: 'Inter-region WAN hops bypass intra-region AZ peering charges.',
                },
                {
                  id: 'd',
                  label: 'Logical AZ names (us-east-1a) are randomized per account—match physical az-id (e.g. use1-az4)—and keep sync quorum inside one Region (< 2 ms vs. ~84 ms WAN)',
                  detail: 'Account-independent az-id aligns physical placement; metro dark fiber keeps quorum fast.',
                },
              ]}
              correctId="d"
              explanation="AWS randomizes logical AZ labels (us-east-1a/b/c) per account so tenants spread evenly across buildings; Team Alpha's us-east-1a and Team Beta's us-east-1a sit in different physical AZs, incurring cross-AZ RTT (~1.5 ms) and $0.01/GB each way ($0.02/GB round-trip). Aligning by canonical az-id (e.g., use1-az4) co-locates them, while keeping synchronous quorum across AZs inside one Region avoids 80+ ms cross-Region WAN stalls."
            />
          ),
          notes: (
            <p>
              Always verify <code>aws ec2 describe-availability-zones</code> for the physical <code>ZoneId</code> (
              <code>use1-az*</code>) when co-locating latency-critical cross-account services—and never put synchronous
              consensus across continents unless your latency budget allows 100+ ms per commit.
            </p>
          ),
        },
      ],
    },
  ],
};
