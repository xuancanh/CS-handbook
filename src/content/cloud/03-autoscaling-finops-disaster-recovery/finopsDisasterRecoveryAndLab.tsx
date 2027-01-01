import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';
import { AutoscalingFinopsDrLab } from './labs/AutoscalingFinopsDrLab';

function CrossAzEgressSvg() {
  return (
    <svg
      viewBox="0 0 840 258"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between expensive cross-Availability-Zone round-robin traffic plus NAT Gateway hairpins versus AZ-local Topology Aware Routing PreferClose and VPC Gateway Endpoints"
    >
      <defs>
        <marker id="c3-az-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="c3-az-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Row: Cross-AZ + NAT Hairpin */}
      <rect x="12" y="12" width="816" height="108" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="34" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Unlocalized Round-Robin + NAT Gateway Hairpin: $0.02/GB Cross-AZ + $0.045/GB NAT Tax
      </text>

      {[
        { x: 28, w: 146, t: 'Client Pod (AZ-a)', s: 'gRPC / Kafka call' },
        { x: 236, w: 184, t: 'Service Pod (AZ-b)', s: '$0.01 out + $0.01 in/GB' },
        { x: 482, w: 164, t: 'NAT Gateway (AZ-a)', s: '$0.045/GB processing' },
        { x: 702, w: 112, t: 'Amazon S3', s: 'Public IP path' },
      ].map((box, idx, arr) => {
        const next = arr[idx + 1];
        return (
          <g key={box.t}>
            <rect x={box.x} y="48" width={box.w} height="54" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
            <text x={box.x + box.w / 2} y="70" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {box.t}
            </text>
            <text x={box.x + box.w / 2} y="88" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {box.s}
            </text>
            {next && (
              <line
                x1={box.x + box.w}
                y1="75"
                x2={next.x - 4}
                y2="75"
                stroke="var(--danger)"
                strokeWidth="2"
                markerEnd="url(#c3-az-danger)"
              />
            )}
          </g>
        );
      })}

      {/* Bottom Row: PreferClose + VPC Gateway Endpoint */}
      <rect x="12" y="136" width="816" height="108" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="158" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Topology Aware Routing (PreferClose) + Virtual Private Cloud (VPC) Gateway Endpoint: $0/GB Intra-AZ
      </text>

      {[
        { x: 28, w: 146, t: 'Client Pod (AZ-a)', s: 'Local EndpointSlice' },
        { x: 236, w: 184, t: 'Service Pod (AZ-a)', s: '$0.00/GB same-AZ hop' },
        { x: 482, w: 164, t: 'VPC Gateway EP', s: 'Private prefix route ($0)' },
        { x: 702, w: 112, t: 'Amazon S3', s: 'Private fabric' },
      ].map((box, idx, arr) => {
        const next = arr[idx + 1];
        return (
          <g key={box.t}>
            <rect x={box.x} y="172" width={box.w} height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x={box.x + box.w / 2} y="194" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {box.t}
            </text>
            <text x={box.x + box.w / 2} y="212" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {box.s}
            </text>
            {next && (
              <line
                x1={box.x + box.w}
                y1="199"
                x2={next.x - 4}
                y2="199"
                stroke="var(--ok)"
                strokeWidth="2"
                markerEnd="url(#c3-az-ok)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function DrTiersMatrixSvg() {
  const tiers = [
    {
      title: '1. Backup & Restore',
      rpo: 'RPO: Hours',
      rto: 'RTO: Hours',
      cost: 'Cost: ~5% (Storage)',
      mech: 'Periodic snapshots + automation',
      tone: 'var(--text-muted)',
      fill: 'var(--bg-subtle)',
      stroke: 'var(--border-strong)',
    },
    {
      title: '2. Pilot Light',
      rpo: 'RPO: Secs–Mins',
      rto: 'RTO: 10–30 min',
      cost: 'Cost: ~15% (Data live)',
      mech: 'Live DB replica · 0 compute',
      tone: 'var(--warn)',
      fill: 'var(--warn-soft)',
      stroke: 'var(--warn)',
    },
    {
      title: '3. Warm Standby',
      rpo: 'RPO: Seconds',
      rto: 'RTO: 1–5 min',
      cost: 'Cost: ~45% (Scaled down)',
      mech: 'Live mini-stack · scale up',
      tone: 'var(--accent)',
      fill: 'var(--accent-soft)',
      stroke: 'var(--accent)',
    },
    {
      title: '4. Active-Active',
      rpo: 'RPO: ~0 sec',
      rto: 'RTO: < 30 sec',
      cost: 'Cost: 200%+ (Dual fleet)',
      mech: 'Multi-region + multi-writer DB',
      tone: 'var(--ok)',
      fill: 'var(--ok-soft)',
      stroke: 'var(--ok)',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Disaster Recovery RPO, RTO, standby cost, and architecture matrix across Backup and Restore, Pilot Light, Warm Standby, and Active-Active tiers"
    >
      <rect x="8" y="8" width="824" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="24" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Multi-Region Disaster Recovery (DR) Continuum: Lowering RPO &amp; RTO Increases Standby Cost &amp; Write Complexity
      </text>

      {tiers.map((tier, idx) => {
        const x = 22 + idx * 202;
        return (
          <g key={tier.title}>
            <rect x={x} y="48" width="188" height="164" rx="9" fill={tier.fill} stroke={tier.stroke} strokeWidth="1.6" />
            <text x={x + 94} y="72" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {tier.title}
            </text>
            <rect x={x + 12} y="86" width="164" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={x + 94} y="104" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={tier.tone}>
              {tier.rpo}
            </text>
            <rect x={x + 12} y="120" width="164" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={x + 94} y="138" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={tier.tone}>
              {tier.rto}
            </text>
            <rect x={x + 12} y="154" width="164" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={x + 94} y="170" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {tier.cost}
            </text>
            <text x={x + 94} y="199" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
              {tier.mech}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const finopsAndDisasterRecoveryTopic: Topic = {
  id: 'finops-and-disaster-recovery',
  number: '10.2',
  title: 'Cloud FinOps Economics & Multi-Region Disaster Recovery',
  summary:
    'Optimize commitment amortization (Reserved Instances & Savings Plans), eliminate $0.02/GB cross-AZ and $0.045/GB NAT egress traps, and engineer Multi-Region DR tiers with Game Days.',
  status: 'ready',
  sections: [
    {
      id: 'cloud-finops-commitments-and-egress-taxes',
      number: '10.2.1',
      title: 'FinOps Commitment Amortization & Cross-AZ Network Taxes',
      depth: 'internals',
      summary:
        'Model On-Demand, Savings Plans, Reserved Instances, and Spot blended rates, derive break-even utilization thresholds, and fix hidden Cross-AZ and NAT Gateway network bills.',
      prerequisites: [
        'Section 10.1.2 (Karpenter Bin-Packing & Spot Fleets)',
        'cloud-01-nitro-vpc (Ch 2: NAT Gateways & VPC Endpoints)',
        'cloud-06-networking-mesh (Ch 5: Transit Gateway & PrivateLink)',
      ],
      terms: [
        'Financial Operations (FinOps)',
        'Savings Plans (SP)',
        'Reserved Instances (RI)',
        'Cross-AZ Egress Tax',
        'Topology Aware Routing (PreferClose)',
      ],
      slides: [
        {
          id: 'finops-commitment-amortization',
          title: 'Cloud Financial Operations (FinOps): Commitment Amortization & Mixed Fleets',
          subtitle:
            'Matching steady baseline load to Savings Plans and Reserved Instances while handling traffic spikes on On-Demand and Spot fleets',
          tag: 'Internals · Cloud Economics',
          fragments: 0,
          takeaway:
            'Layer commitments onto steady baseline load (p10–p50) rather than peak load: over-committed RIs/SPs burn 100% of unused hourly spend.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <div className="panel-box-title">Key Cloud Economics Terms (Plain-English Primer)</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '0.35rem 0.9rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div>
                    <strong>FinOps (Cloud Financial Operations):</strong> Practice uniting engineering and finance to
                    measure unit cost (e.g., $/1M requests) and tie cloud spend to utilization.
                  </div>
                  <div>
                    <strong>OD (On-Demand):</strong> Pay-as-you-go compute with zero commitment and full elasticity
                    (100% reference rate).
                  </div>
                  <div>
                    <strong>SP (Savings Plan):</strong> 1- or 3-year hourly dollar commitment (e.g., $20/hr) discounting
                    compute flexibly across instance families and regions.
                  </div>
                  <div>
                    <strong>RI (Reserved Instance):</strong> 1- or 3-year billing/capacity commitment locked to a fixed
                    instance family and region for deep steady-state discounts.
                  </div>
                </div>
              </div>
              <MetricChart
                title="Normalized Effective Hourly Compute Cost (% of On-Demand per vCPU-hr)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Over-Committed 3-Yr RI (40% Idle)',
                    sublabel: 'Paying $0.022/hr even when nodes sit empty',
                    value: 115,
                    displayValue: '115% Effective (Loss!)',
                    tone: 'danger',
                  },
                  {
                    label: 'On-Demand (Zero Commitment)',
                    sublabel: 'Full elasticity · $0.048/vCPU-hr baseline',
                    value: 100,
                    displayValue: '100% ($0.048/vCPU-hr)',
                    tone: 'warn',
                  },
                  {
                    label: '1-Yr Compute Savings Plan',
                    sublabel: 'Applies across EC2 families, regions & Fargate',
                    value: 72,
                    displayValue: '72% (~28% discount)',
                    tone: 'accent',
                  },
                  {
                    label: '3-Yr Standard Reserved Instance',
                    sublabel: 'Locked instance family + region · max steady savings',
                    value: 46,
                    displayValue: '46% (~54% discount)',
                    tone: 'teal',
                  },
                  {
                    label: 'Amazon EC2 Spot (Diverse Karpenter)',
                    sublabel: '2-min reclaimable · stateless/batch workloads',
                    value: 28,
                    displayValue: '28% (~72% discount)',
                    tone: 'ok',
                  },
                ]}
                footnote="Effective Savings Rate (ESR) = 1 - (Amortized Net Spend / Equivalent On-Demand Spend). Over-committing above baseline trough erodes ESR rapidly."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Read the five bars in the chart above as an investment portfolio for cluster compute, where{' '}
                <strong>Effective Savings Rate (ESR)</strong> equals{' '}
                <code>1 − (Amortized Net Spend / Equivalent On-Demand Spend)</code>:
              </p>
              <ol>
                <li>
                  <strong>Bar 1 (Over-Committed 3-Yr RI, 115%):</strong> Locking in 100% of peak capacity when the
                  cluster sits 40% idle still bills every committed hour—raising effective cost per <em>used</em> vCPU
                  above On-Demand!
                </li>
                <li>
                  <strong>Bars 2–4 (OD 100% → 1-Yr SP 72% → 3-Yr RI 46%):</strong> Cover only your predictable 24/7
                  trough (<code>p10–p50</code> baseline, ~60–70% of average load) with Commitments. Compute{' '}
                  <strong>Savings Plans (SPs)</strong> stay portable when Karpenter upgrades from <code>c6i</code> to{' '}
                  <code>c7g</code> ARM Graviton nodes, whereas <strong>Reserved Instances (RIs)</strong> trade family
                  flexibility for deeper discounts.
                </li>
                <li>
                  <strong>Bar 5 (EC2 Spot via Karpenter, 28%):</strong> Run stateless APIs, batch jobs, and queue
                  workers on diversified <strong>Spot</strong> fleets (~72% off) while absorbing bursts with{' '}
                  <strong>On-Demand (OD)</strong>.
                </li>
              </ol>
              <p>
                <strong>Amortized Chargeback:</strong> Always spread upfront SP/RI fees daily across Kubernetes
                namespaces by Pod <code>requests</code> plus unallocated idle slack—otherwise teams see artificially
                zero-cost compute in months 2–12.
              </p>
            </>
          ),
          terms: ['Financial Operations (FinOps)', 'Savings Plans (SP)', 'Reserved Instances (RI)'],
          references: [
            {
              label: 'FinOps Framework: Rate Optimization & Commitment Management',
              authors: 'FinOps Foundation (Linux Foundation)',
              venue: 'finops.org/framework/',
            },
          ],
        },
        {
          id: 'cross-az-egress-and-nat-hairpin',
          title: 'The Cross-Availability Zone (AZ) Egress Trap & NAT Hairpins',
          subtitle:
            'How cross-zone service calls incur $0.02/GB transfer fees and NAT Gateway hairpins—and how PreferClose and VPC Endpoints fix them',
          tag: 'Internals · Network Billing',
          fragments: 2,
          takeaway:
            'Intra-region traffic across AZ boundaries is billed symmetrically ($0.01/GB out + $0.01/GB in = $0.02/GB); Topology Aware Routing (PreferClose) and VPC Gateway Endpoints eliminate it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem' }}>
                <div className="panel-box-title">Key Cloud Network &amp; Billing Terms</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '0.35rem 0.9rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div>
                    <strong>AZ (Availability Zone):</strong> Isolated datacenter facility (independent power, cooling,
                    and networking) inside one cloud Region.
                  </div>
                  <div>
                    <strong>NAT (Network Address Translation) Gateway:</strong> Managed proxy letting private-subnet
                    Pods reach public IPs, billed <code>$0.045/GB</code> processed.
                  </div>
                  <div>
                    <strong>VPC Gateway Endpoint:</strong> Private Virtual Private Cloud route-table entry sending S3 or
                    DynamoDB traffic directly over the internal fabric at <code>$0/GB</code>.
                  </div>
                  <div>
                    <strong>PreferClose:</strong> Kubernetes <code>Service.spec.trafficDistribution</code> hint keeping
                    traffic in the caller’s AZ whenever local healthy Pods exist.
                  </div>
                </div>
              </div>
              <CrossAzEgressSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The $0.02/GB Symmetric Cross-AZ Tax</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a 3-AZ cluster, random <code>kube-proxy</code> or Network Load Balancer (<code>NLB</code>){' '}
                      round-robin routes <strong>66.7%</strong> of calls across AZ boundaries. Every{' '}
                      <code>1 GB</code> sent from <code>AZ-a → AZ-b</code> bills <strong>$0.01</strong> egress in AZ-a{' '}
                      <em>and</em> <strong>$0.01</strong> ingress in AZ-b—quietly exceeding compute spend for chatty
                      RPCs or Kafka.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. PreferClose &amp; VPC Gateway Endpoints
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Setting Kubernetes <code>Service.spec.trafficDistribution: PreferClose</code> keeps RPCs inside the
                      caller’s AZ whenever local healthy endpoints exist, while a{' '}
                      <strong>VPC Gateway Endpoint</strong> routes <code>S3</code>/DynamoDB reads privately at{' '}
                      <strong>$0.00/GB</strong> (bypassing the $0.045/GB NAT Gateway).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast Row A (red) against Row B (green) in the diagram above to locate hidden VPC data-transfer bills:
              </p>
              <ol>
                <li>
                  <strong>Row A (Cross-AZ + NAT Hairpin):</strong> Unlocalized round-robin in a 3-AZ cluster pushes
                  two-thirds of service-to-service RPCs across AZs (<code>$0.01/GB</code> sender egress +{' '}
                  <code>$0.01/GB</code> receiver ingress = <code>$0.02/GB</code>), and private-subnet calls to Amazon S3
                  hairpin through a NAT Gateway at <code>$0.045/GB</code>.
                </li>
                <li>
                  <strong>Row B (PreferClose + VPC Gateway Endpoint):</strong> Kubernetes{' '}
                  <code>trafficDistribution: PreferClose</code> steers <code>EndpointSlice</code> routing to local{' '}
                  <code>AZ-a</code> Pods (<code>$0.00/GB</code>), while an S3 Gateway Endpoint injects a private route
                  prefix so S3 bytes skip NAT completely (<code>$0.00/GB</code>).
                </li>
              </ol>
              <p>
                <strong>Kafka Amplification:</strong> A producer in <code>AZ-a</code> writing to a leader broker in{' '}
                <code>AZ-b</code> pays <code>$0.02/GB</code>, replication to 2 followers pays <code>2 × $0.02/GB</code>,
                and consumers without <code>rack.id</code> pay cross-AZ fetch fees again. Enabling Kafka{' '}
                <code>client.rack</code> follower fetching (KIP-392) cuts consumer cross-AZ traffic by up to 67%.
              </p>
              <Callout kind="pitfall" title="NAT Gateway Processing Trap">
                Even intra-region traffic to public S3 endpoints routes through a NAT Gateway inside private subnets,
                costing <strong>$0.045/GB</strong> (plus cross-AZ $0.02/GB if the NAT lives in another AZ). Always check
                VPC route tables for S3/DynamoDB Gateway Endpoints.
              </Callout>
            </>
          ),
          terms: ['Cross-AZ Egress Tax', 'Topology Aware Routing (PreferClose)'],
          references: [
            {
              label: 'Kubernetes Service Traffic Distribution (PreferClose) & Topology Aware Routing',
              authors: 'Kubernetes SIG Network',
              venue: 'kubernetes.io/docs/concepts/services-networking/topology-aware-routing/',
            },
          ],
        },
        {
          id: 'finops-utilization-breakeven-derivation',
          title: 'Financial Operations (FinOps) Break-Even Utilization & Slack Cost Derivation',
          subtitle:
            'Deriving the minimum active duty cycle for a discount commitment to beat On-Demand and quantifying Pod request-slack waste',
          tag: 'Internals · Cost Mathematics',
          fragments: 0,
          takeaway:
            'A commitment discount d breaks even only when utilization u >= 1 - d; meanwhile oversized Pod requests waste committed spend even at 50% RI discounts.',
          visual: (
            <Derivation
              title="Commitment Break-Even & Pod Request Slack Formula"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Committed Hourly Spend (Fixed Obligation)',
                  tex: 'C_{\\text{commit}} = P_{\\text{OD}} \\cdot (1 - d) \\cdot H',
                  note: 'Where C_commit is total commitment cost, P_OD is the On-Demand (OD) hourly price, d is the discount fraction (e.g., 0.28 for 28% off), and H is hours in the period. You pay C_commit every hour even if Pods scale to zero.',
                },
                {
                  label: 'Equivalent On-Demand Spend at Utilization u',
                  tex: 'C_{\\text{OD}}(u) = u \\cdot P_{\\text{OD}} \\cdot H \\quad (0 \\le u \\le 1)',
                  note: 'Where C_OD(u) is On-Demand spend and u is the active duty-cycle fraction (0 <= u <= 1, e.g., active hours/day divided by 24). When Karpenter/HPA scales nodes down off-hours, On-Demand bills only u.',
                },
                {
                  label: 'Break-Even Duty Cycle Threshold',
                  tex: 'C_{\\text{commit}} \\le C_{\\text{OD}}(u) \\iff u \\ge 1 - d',
                  note: 'Setting C_commit <= C_OD(u) cancels P_OD * H and yields u >= 1 - d. Example: a 28% 1-yr Savings Plan (d = 0.28) beats On-Demand only when u >= 72% (17.3 hrs/day).',
                },
                {
                  label: 'Kubernetes Request-Slack Waste',
                  tex: 'W_{\\text{slack}} = \\sum_{i \\in \\text{Pods}} \\left( \\text{Req}_i - \\text{Usage}_{p95,i} \\right) \\cdot P_{\\text{unit}}',
                  note: 'Where W_slack is wasted spend, i indexes each Pod, Req_i is Pod CPU/RAM request, Usage_p95,i is 95th-percentile actual usage, and P_unit is amortized hourly cost per vCPU/GiB. Over-requested Pods waste real dollars even on discounted RIs.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps above to connect cloud commitment pricing with Kubernetes
                scheduling:
              </p>
              <ol>
                <li>
                  <strong>Steps 1–2 (Fixed Obligation vs. Elastic Pay-Per-Use):</strong> A Savings Plan or Reserved
                  Instance locks in a discounted flat spend <code>C_commit</code> across all <code>H</code> hours (e.g.,{' '}
                  <code>730 hrs/mo</code>), whereas On-Demand scales linearly with active duty cycle <code>u</code>.
                </li>
                <li>
                  <strong>Step 3 (Break-Even Test):</strong> Canceling <code>P_OD · H</code> leaves{' '}
                  <code>u &gt;= 1 − d</code>. For a 28% 1-year Compute Savings Plan (<code>d = 0.28</code>), the fleet
                  must stay busy at least <code>72%</code> of the day (<code>17.3 hrs/day</code>). A weekday-only
                  dev/staging cluster running <code>u = 40%</code> loses money on commitments!
                </li>
                <li>
                  <strong>Step 4 (Usage Optimization):</strong> Even if you negotiate a 50% RI (<code>d = 0.50</code>),{' '}
                  <code>kube-scheduler</code> and Karpenter allocate node capacity by Pod <code>Req_i</code>, not actual
                  usage. Right-sizing <code>Req_i</code> toward <code>Usage_p95,i</code> via VPA recommendations and
                  Karpenter consolidation shrinks <code>W_slack</code> directly.
                </li>
              </ol>
            </>
          ),
          terms: ['Savings Plans (SP)', 'Reserved Instances (RI)'],
          references: [
            {
              label: 'FinOps Capabilities: Managing Commitment Based Discounts',
              authors: 'FinOps Foundation',
              venue: 'finops.org/framework/capabilities/manage-commitment-based-discounts/',
            },
          ],
        },
        {
          id: 'check-finops-egress-commitment',
          title: 'Diagnostic Check: Eliminating Cross-AZ & NAT Transfer Bills',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.1',
          fragments: 0,
          takeaway:
            'PreferClose Topology Aware Routing removes $0.02/GB cross-AZ east-west fees, while a free VPC Gateway Endpoint eliminates $0.045/GB NAT Gateway S3 transfer fees.',
          visual: (
            <CheckQuestion
              scenario="A 3-Availability-Zone (AZ) Kubernetes cluster exchanges 200 TB/month between stateless Remote Procedure Call (RPC) microservices and fetches 80 TB/month from Amazon Simple Storage Service (S3) via a Network Address Translation (NAT) Gateway in AZ-a inside a Virtual Private Cloud (VPC). Compute costs $12,000/month, while VPC data transfer costs $11,200/month."
              prompt="Which architectural change yields the single largest immediate reduction in the $11,200/month network bill?"
              options={[
                {
                  id: 'a',
                  label: 'Replace 1-year Savings Plans with 3-year Reserved Instances for compute',
                  detail: 'Higher compute commitment discounts offset regional NAT processing.',
                },
                {
                  id: 'b',
                  label: 'Increase Karpenter Spot allocation from 20% to 80% on worker nodes',
                  detail: 'Spot nodes negotiate zero-fee cross-AZ Nitro packets inside VPCs.',
                },
                {
                  id: 'c',
                  label: 'Enable PreferClose routing and deploy an S3 VPC Gateway Endpoint',
                  detail: 'Keeps RPCs AZ-local ($0/GB) and bypasses the $0.045/GB NAT Gateway.',
                },
                {
                  id: 'd',
                  label: 'Switch Pod cgroups from CPU requests to Vertical Pod Autoscaler limits',
                  detail: 'Packing Pods tighter shrinks node count so VPC endpoints drop fees.',
                },
              ]}
              correctId="c"
              explanation="Cross-AZ gRPC traffic pays $0.01/GB out + $0.01/GB in ($0.02/GB round-trip across 66.7% of 200 TB ≈ $2,668/mo), while 80 TB through a NAT Gateway to S3 pays $0.045/GB processing ($3,600/mo) plus cross-AZ hops to the single NAT in AZ-a. Enabling trafficDistribution: PreferClose keeps service calls AZ-local ($0/GB), and an S3 VPC Gateway Endpoint routes S3 traffic directly inside the AWS fabric for $0/GB."
            />
          ),
          notes: (
            <>
              <p>
                Break down the <code>$11,200/month</code> VPC data-transfer bill before evaluating each option:
              </p>
              <ul>
                <li>
                  <strong>Why network costs rival compute here:</strong> Random round-robin across 3 AZs sends ~66.7% of
                  the 200 TB east-west RPCs across AZ borders (<code>~133.3 TB × $0.02/GB ≈ $2,668/mo</code>). Fetching
                  80 TB from S3 through a single NAT Gateway in <code>AZ-a</code> adds <code>$0.045/GB</code> NAT
                  processing (<code>$3,600/mo</code>) plus cross-AZ hops from <code>AZ-b</code>/<code>AZ-c</code> Pods
                  reaching that NAT!
                </li>
                <li>
                  <strong>(c) Correct:</strong> <code>Service.spec.trafficDistribution: PreferClose</code> keeps RPCs
                  inside the caller’s AZ at <code>$0/GB</code>, and an S3 VPC Gateway Endpoint bypasses the NAT Gateway
                  over private AWS routing at <code>$0/GB</code>—eliminating both major transfer charges immediately.
                </li>
                <li>
                  <strong>(a) False:</strong> Reserved Instances and Savings Plans discount EC2 compute hours only; they
                  never reduce <code>DataTransfer-Regional-Bytes</code> or <code>NatGateway-Bytes</code>.
                </li>
                <li>
                  <strong>(b) False:</strong> Spot pricing lowers hourly VM compute rates, not AWS VPC cross-AZ or NAT
                  per-GB data transfer fees.
                </li>
                <li>
                  <strong>(d) False:</strong> Packing Pods tighter reduces node count (compute), not total gigabytes sent
                  across AZs or through the NAT Gateway to S3.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'disaster-recovery-rpo-rto-gamedays-and-lab',
      number: '10.2.2',
      title: 'Multi-Region DR (RPO/RTO), Game Days & Interactive Lab',
      depth: 'sota',
      summary:
        'Design Disaster Recovery (DR) architectures across Backup/Restore, Pilot Light, Warm Standby, and Active-Active tiers, enforce control-plane independence, run Game Days, and test scenarios in AutoscalingFinopsDrLab.',
      prerequisites: [
        'Sections 10.1.1–10.2.1 (Autoscaling, Karpenter/Spot & Cloud FinOps)',
        'cloud-04-foundations (Ch 1: Regions, AZs & Static Stability)',
        'cloud-05-storage (Ch 3: Snapshots & Cross-Region Replication)',
        'cloud-09-managed-dbaas (Ch 4: Multi-AZ Quorum & PITR)',
        'cloud-08-iac-obs (Ch 8: IaC & GitOps)',
      ],
      terms: [
        'Recovery Point Objective (RPO)',
        'Recovery Time Objective (RTO)',
        'Pilot Light vs. Warm Standby',
        'Static Stability',
        'Game Day',
      ],
      slides: [
        {
          id: 'dr-rpo-rto-four-tiers',
          title: 'Disaster Recovery (DR): RPO/RTO Budgets & the Four Cloud Tiers',
          subtitle:
            'Trading standby compute cost against data-loss (RPO) and downtime (RTO) budgets from Backup & Restore to Active-Active',
          tag: 'SOTA · Multi-Region DR',
          fragments: 2,
          takeaway:
            'RPO is bounded by data replication lag (async vs. synchronous), whereas RTO is bounded by compute/schema readiness and DNS/routing convergence.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem' }}>
                <div className="panel-box-title">Key Disaster Recovery Terms (Plain-English Primer)</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '0.35rem 0.9rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div>
                    <strong>DR (Disaster Recovery):</strong> Plan and standby topology for recovering service when an
                    entire cloud Region fails, not just one Availability Zone.
                  </div>
                  <div>
                    <strong>RPO (Recovery Point Objective):</strong> Maximum acceptable data loss measured in time (how
                    many seconds/hours of recent writes since the last replicated point can be lost).
                  </div>
                  <div>
                    <strong>RTO (Recovery Time Objective):</strong> Maximum acceptable downtime from outage onset until
                    the secondary region serves live user traffic cleanly.
                  </div>
                </div>
              </div>
              <DrTiersMatrixSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Pilot Light vs. Warm Standby Mechanics</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Pilot Light</strong> replicates stateful databases continuously to Region B while keeping
                      stateless compute at <code>0</code> (low cost, <code>10–30 min</code> RTO to boot nodes and warm
                      caches). <strong>Warm Standby</strong> keeps a scaled-down live stack serving synthetic health
                      probes—cutting RTO to <code>1–5 min</code> by simply scaling out.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Active-Active Cost &amp; Write Consensus Tax
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Active-Active</strong> serves live user traffic from 2+ regions simultaneously (
                      <code>RTO &lt; 30s</code>). However, cross-region synchronous writes add <code>60–150 ms</code>{' '}
                      speed-of-light Round-Trip Time (RTT), while async multi-writer setups require conflict resolution
                      such as Conflict-free Replicated Data Types (CRDTs) and double baseline infrastructure spend.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the four tiers in the matrix above to see how <strong>RPO</strong> and{' '}
                <strong>RTO</strong> scale with standby cloud spend:
              </p>
              <ol>
                <li>
                  <strong>1. Backup &amp; Restore (~5% cost):</strong> Only cross-region object snapshots exist. Both
                  data loss (<code>RPO: Hours</code>) and recovery time (<code>RTO: Hours</code>) are high while
                  infrastructure is provisioned from scratch.
                </li>
                <li>
                  <strong>2. Pilot Light (~15% cost):</strong> Stateful databases replicate continuously to Region B (
                  <code>RPO: Secs–Mins</code>), while stateless app compute sits at <code>0</code>—meaning{' '}
                  <code>RTO: 10–30 min</code> is spent booting nodes and warming caches (Fragment 1).
                </li>
                <li>
                  <strong>3. Warm Standby (~45% cost):</strong> A scaled-down copy of the full app stack already runs in
                  Region B passing health checks, dropping <code>RTO</code> to <code>1–5 min</code> by simply scaling
                  up existing pools.
                </li>
                <li>
                  <strong>4. Active-Active (200%+ cost):</strong> Both regions serve live users simultaneously (
                  <code>RPO: ~0 sec</code>, <code>RTO: &lt; 30 sec</code>), at the price of a full dual fleet plus
                  either <code>60–150 ms</code> cross-region consensus RTT or CRDT conflict resolution (Fragment 2).
                </li>
              </ol>
              <Callout kind="invariant" title="Multi-AZ Is High Availability, Not Regional DR">
                A Multi-AZ deployment protects against single datacenter power/fiber loss, but all AZs in one region
                share regional control-plane APIs, IAM/DNS dependencies, and blast-radius correlated software rollouts.
              </Callout>
            </>
          ),
          terms: ['Recovery Point Objective (RPO)', 'Recovery Time Objective (RTO)', 'Pilot Light vs. Warm Standby'],
          references: [
            {
              label: 'Disaster Recovery of Workloads on AWS: Recovery in the Cloud',
              authors: 'AWS Architecture Whitepapers',
              venue: 'docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/',
            },
          ],
        },
        {
          id: 'sota-static-stability-and-gamedays',
          title: 'State of the Art (SOTA) Resilience: Static Stability, Control-Plane Independence & Game Days',
          subtitle:
            'Removing failover dependence on an impaired control plane with data-plane switches, pre-reserved capacity, short DNS TTLs, and Game Days',
          tag: 'SOTA · Operational Safety',
          fragments: 3,
          takeaway:
            'Never require a broken region’s control plane or cold capacity provisioning to execute failover; verify data-plane isolation continuously with scheduled Game Days.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Data-Plane Failover &amp; ARC</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Control planes (Application Programming Interface (API) servers and deployment pipelines) fail more
                    often than data planes. Use <strong>Application Recovery Controller (ARC)</strong> or Anycast/DNS
                    data-plane routing switches with short <strong>DNS TTL</strong> (<code>30–60s</code>) instead of
                    scripts calling Region A APIs during an outage.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Static Stability &amp; Headroom</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    When Region A evacuates, thousands of tenants storm Region B’s Amazon Elastic Compute Cloud (EC2) /
                    Karpenter provisioning APIs simultaneously—exhausting Spot pools and quotas.{' '}
                    <strong>Static Stability</strong> pre-provisions or reserves standby capacity (
                    <code>On-Demand Capacity Reservations</code>) before failover occurs.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Game Days &amp; Split-Brain Guards
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Untested DR plans fail silently from drifted permission roles, expired Transport Layer Security (TLS)
                    certs, or unindexed replica schemas. Regular <strong>Game Days</strong> inject region-isolation
                    faults in production, verify <strong>epoch/fencing tokens</strong> prevent dual-primary split-brain,
                    and measure true RTO.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the three pillars of <strong>Static Stability</strong> in the cards above to avoid common
                regional failover traps:
              </p>
              <ol>
                <li>
                  <strong>Card 1 (Data-Plane Failover &amp; DNS Reality):</strong> Never depend on a broken region’s
                  control-plane APIs to mutate Route 53 or run Terraform. Use pre-wired data-plane health switches (like
                  ARC) and keep <code>DNS TTL</code> at <code>30–60s</code>—noting that ISP recursive resolvers clamp
                  ultra-low TTLs (e.g., <code>5s</code>) and long-lived Java/Go HTTP connection pools bypass DNS until
                  connections close!
                </li>
                <li>
                  <strong>Card 2 (Static Stability &amp; Headroom):</strong> During a regional evacuation, thousands of
                  customers try to launch VMs in the surviving region at once, exhausting Spot pools and hitting quota
                  limits. Pre-reserved capacity (<code>On-Demand Capacity Reservations</code>) lets Warm Standby scale
                  deterministically without competing in a capacity stampede.
                </li>
                <li>
                  <strong>Card 3 (Game Days &amp; Split-Brain Guards):</strong> Promoting Region B’s database while
                  Region A is merely gray-failed (still accepting writes from cached clients) creates divergent
                  timelines. Regular <strong>Game Days</strong> test TLS certificates, IAM drift, and monotonic{' '}
                  <strong>epoch/fencing tokens</strong> that revoke old-primary write authority before promotion.
                </li>
              </ol>
            </>
          ),
          terms: ['Static Stability', 'Game Day'],
          references: [
            {
              label: 'Static Stability Using Availability Zones',
              authors: 'Weiss, B., & Furr, M.',
              venue: 'Amazon Builders’ Library',
              year: 2019,
            },
            {
              label: 'Site Reliability Engineering: Addressing Cascading Failures',
              authors: 'Beyer, B., Jones, C., Petoff, J., & Murphy, N. R.',
              venue: 'O’Reilly Media',
              year: 2016,
            },
          ],
        },
        {
          id: 'autoscaling-finops-dr-interactive-lab',
          title: 'Interactive Lab: Autoscaling Lag, Spot Drains, FinOps & DR Tiers',
          subtitle:
            'Simulate HPA lag vs. KEDA, Spot 2-minute preStop drains, cross-zone egress savings, and multi-region failover tiers',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Simulate how scrape lag + cold starts cause HPA overshoot, why preStop prevents 502s during Spot reclaims, and how PreferClose + DR tiers trade cost for RPO/RTO.',
          visual: <AutoscalingFinopsDrLab />,
          notes: (
            <>
              <p>
                Work through all three simulator presets in <strong>Predict → Observe → Explain</strong> order—locking
                in a prediction on Step 0 before advancing through Steps 1–3:
              </p>
              <ol>
                <li>
                  <strong>1. HPA Lag vs. KEDA:</strong> Switch between <code>HPA (CPU 50%)</code>,{' '}
                  <code>HPA + 300s Window</code>, and <code>KEDA (Queue Lag)</code> while toggling <code>15s Boot</code>{' '}
                  vs. <code>45s Warmup</code>. Observe how 45s cold starts drive reactive HPA to <code>+140%</code>{' '}
                  overshoot, while KEDA detects queue depth in <code>5s</code> with <code>0%</code> overshoot.
                </li>
                <li>
                  <strong>2. Karpenter &amp; Spot Drain:</strong> Compare <code>Cluster Autoscaler</code> (95s boot, 64%
                  packed) vs. <code>Karpenter JIT</code> (35s boot, 92% packed), then toggle{' '}
                  <code>PDB: maxUnavail 1</code> vs. <code>PDB: minAvail 100%</code> and <code>preStop: 0s</code> vs.{' '}
                  <code>preStop: sleep 10s</code> to see why <code>preStop</code> eliminates the <code>412 HTTP 502s</code>{' '}
                  during <code>EndpointSlice</code> + ELB deregistration.
                </li>
                <li>
                  <strong>3. FinOps &amp; DR Tiers:</strong> Toggle <code>Cross-AZ + NAT</code> (<code>$3,400/mo</code>)
                  against <code>PreferClose + GW EP</code> (<code>$180/mo</code>), and step across{' '}
                  <code>Pilot Light</code>, <code>Warm Standby</code>, and <code>Active-Active</code> to inspect how
                  RPO, RTO, and standby fleet cost scale together.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-autoscaling-finops-dr-synthesis',
          title: 'Diagnostic Check: Multi-Region Failover & Static Stability Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.2',
          fragments: 0,
          takeaway:
            'Resilient DR never relies on the impaired region’s control plane, cold capacity launches during a regional stampede, or multi-hour DNS TTLs.',
          visual: (
            <CheckQuestion
              scenario="During a regional cloud control-plane brownout in us-east-1, an e-commerce platform tries to fail over to its Warm Standby stack in us-west-2 by running Terraform + Karpenter to launch 200 new nodes while updating Route 53 Domain Name System (DNS) Time-to-Live (TTL) 3600s records via us-east-1 Application Programming Interfaces (APIs)."
              prompt="Which failure combination stalls recovery and breaks the 5-minute Recovery Time Objective (RTO)?"
              options={[
                {
                  id: 'a',
                  label: 'KEDA scaled replicas to zero because us-east-1 Metrics Server paused',
                  detail: 'Queue scalers terminate standby workers whenever cross-region lag drops.',
                },
                {
                  id: 'b',
                  label: 'Cross-AZ egress billing doubled as PreferClose routed across regions',
                  detail: 'Topology Aware Routing forces every client packet across regional links.',
                },
                {
                  id: 'c',
                  label: 'Vertical Pod Autoscaler blocked compute capacity in us-west-2',
                  detail: 'Linux cgroup CPU limits prevent hypervisors from booting standby VMs.',
                },
                {
                  id: 'd',
                  label: 'Failover relied on a brownout control plane, cold capacity, and 1-hr TTL',
                  detail: 'Control-plane APIs fail, cold provisioning stalls, and DNS caches old IPs.',
                },
              ]}
              correctId="d"
              explanation="This incident violates all three pillars of Static Stability: (1) calling us-east-1 control-plane APIs during a us-east-1 brownout blocks DNS mutation; (2) needing 200 cold nodes during a regional stampede risks EC2 capacity exhaustion; and (3) a 3600-second DNS TTL forces resolvers to cache dead us-east-1 endpoints for an hour. Use data-plane routing switches (e.g., ARC) with 30–60s TTLs, pre-reserved standby capacity, and Game Days to validate RTO."
            />
          ),
          notes: (
            <>
              <p>
                Evaluate each option against the principles of multi-region Static Stability:
              </p>
              <ul>
                <li>
                  <strong>(d) Correct:</strong> Every step of the recovery plan violated Static Stability: (1) calling
                  <code>us-east-1</code> APIs during a <code>us-east-1</code> control-plane brownout blocks Route 53
                  updates; (2) launching 200 cold nodes via Terraform + Karpenter during a regional evacuation puts the
                  cluster in a capacity stampede; and (3) a <code>3600s</code> (1-hour) DNS TTL keeps clients pinned to
                  dead <code>us-east-1</code> IPs long past the 5-minute RTO.
                </li>
                <li>
                  <strong>(a) False:</strong> KEDA reads queue metrics within its own cluster/region; a paused Metrics
                  Server in <code>us-east-1</code> does not instruct KEDA in <code>us-west-2</code> to zero out Warm
                  Standby replicas.
                </li>
                <li>
                  <strong>(b) False:</strong> <code>PreferClose</code> prefers <em>same-AZ</em> local endpoints within a
                  cluster to avoid cross-AZ fees; it never routes traffic across cloud regions or stalls failover.
                </li>
                <li>
                  <strong>(c) False:</strong> VPA adjusts Pod-level <code>cgroup</code> CPU/memory requests inside
                  Kubernetes and has no control over regional EC2 hypervisors or VM capacity pools.
                </li>
              </ul>
              <p>
                With Chapter 10 complete, you can now trace a production workload end-to-end: from bare-metal Nitro PCIe
                virtualization (Chapter 2) and managed stateful DBaaS quorums (Chapter 4), through Kubernetes{' '}
                <code>kube-apiserver</code> / <code>etcd</code> / <code>kube-scheduler</code> / <code>eBPF</code> CNI
                (Chapter 7) and Multi-Account Landing Zones &amp; Fleet Observability (Chapter 9), all the way to
                resilient autoscaling, FinOps unit economics, and multi-region DR (Chapter 10).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
