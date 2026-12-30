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
      mech: 'Multi-region serve + multi-writer DB',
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
            'Layering steady-state baseline on 1-year/3-year Savings Plans (SPs) and Reserved Instances (RIs), spikes on On-Demand (OD), and fault-tolerant compute on Amazon Elastic Compute Cloud (EC2) Spot per Virtual Central Processing Unit (vCPU)',
          tag: 'Internals · Cloud Economics',
          fragments: 0,
          takeaway:
            'Layer commitments onto steady baseline load (p10–p50) rather than peak load: over-committed RIs/SPs burn 100% of unused hourly spend.',
          visual: (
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
          ),
          notes: (
            <>
              <p>
                Mature <strong>FinOps</strong> treats compute like an investment portfolio across three layers:
              </p>
              <ul>
                <li>
                  <strong>Base Floor (Savings Plans / RIs):</strong> Cover only the predictable 24/7 trough (~60–70% of
                  average load). Compute Savings Plans remain portable if Karpenter switches from <code>c6i</code> to{' '}
                  <code>c7g</code> ARM Graviton nodes.
                </li>
                <li>
                  <strong>Amortized Chargeback:</strong> Upfront SP/RI payments must be amortized daily across team
                  namespaces by actual Pod <code>requests</code> + idle unallocated slack—otherwise teams see artificially
                  free compute in month 2–12.
                </li>
              </ul>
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
            'Why cross-AZ Remote Procedure Calls (RPCs) and Apache Kafka pay $0.01/GB each direction ($0.02/GB round-trip) plus Network Address Translation (NAT) Gateway fees to Amazon Simple Storage Service (S3)',
          tag: 'Internals · Network Billing',
          fragments: 2,
          takeaway:
            'Intra-region traffic across AZ boundaries is billed symmetrically ($0.01/GB out + $0.01/GB in = $0.02/GB); Topology Aware Routing (PreferClose) and VPC Gateway Endpoints eliminate it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                Notice how <strong>Kafka</strong> amplifies cross-AZ costs even more severely: a producer in <code>AZ-a</code>{' '}
                sends to a leader broker in <code>AZ-b</code> (<code>$0.02/GB</code>), the broker replicates to 2 followers
                in <code>AZ-a</code> and <code>AZ-c</code> (<code>2 × $0.02/GB</code>), and consumers without{' '}
                <code>rack.id</code> fetch across AZs again! Enabling Kafka <code>client.rack</code> follower fetching
                (KIP-392) cuts consumer cross-AZ traffic by up to 67%.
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
            'Deriving the exact minimum active duty cycle required for a Savings Plan (SP) or Reserved Instance (RI) to beat On-Demand (OD), plus Central Processing Unit (CPU) and Random Access Memory (RAM) slack waste',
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
                  note: 'With On-Demand rate P_OD, discount fraction d (e.g., 0.35), and hours H, you pay C_commit every hour even if utilization drops to zero.',
                },
                {
                  label: 'Equivalent On-Demand Spend at Utilization u',
                  tex: 'C_{\\text{OD}}(u) = u \\cdot P_{\\text{OD}} \\cdot H \\quad (0 \\le u \\le 1)',
                  note: 'If workload scales down via Karpenter/HPA for part of the day/week, On-Demand pays only for active duty cycle u.',
                },
                {
                  label: 'Break-Even Duty Cycle Threshold',
                  tex: 'C_{\\text{commit}} \\le C_{\\text{OD}}(u) \\iff u \\ge 1 - d',
                  note: 'Example: a 28% 1-yr Compute Savings Plan breaks even at u >= 72% (17.3 hrs/day). A 40%-utilized dev cluster loses money on commitments!',
                },
                {
                  label: 'Kubernetes Request-Slack Waste',
                  tex: 'W_{\\text{slack}} = \\sum_{i \\in \\text{Pods}} \\left( \\text{Req}_i - \\text{Usage}_{p95,i} \\right) \\cdot P_{\\text{unit}}',
                  note: 'Because kube-scheduler and Karpenter reserve node capacity by Pod requests (not actual usage), inflated CPU/RAM requests strand real dollars even on discounted RIs.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                FinOps combines <strong>Rate Optimization</strong> (<code>d</code> via Savings Plans, RIs, Spot) with{' '}
                <strong>Usage Optimization</strong> (shrinking <code>Req_i - Usage_p95</code> via VPA recommendations and
                Karpenter consolidation). Rate discounts never rescue 5x over-requested Pods!
              </p>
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
                Verify network transfer line items in Cost Explorer (<code>DataTransfer-Regional-Bytes</code> and{' '}
                <code>NatGateway-Bytes</code>) before buying more compute commitments—often network engineering cuts bills
                faster than compute discounts.
              </p>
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
            'Trading standby compute spend against Recovery Point Objective (RPO) data-loss limits and Recovery Time Objective (RTO) downtime budgets across Backup & Restore, Pilot Light, Warm Standby, and Active-Active',
          tag: 'SOTA · Multi-Region DR',
          fragments: 2,
          takeaway:
            'RPO is bounded by data replication lag (async vs. synchronous), whereas RTO is bounded by compute/schema readiness and DNS/routing convergence.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                Every DR review begins by separating <strong>RPO</strong> (how many seconds of committed writes you can
                lose—governed by storage/WAL replication) from <strong>RTO</strong> (how many minutes until traffic serves
                again—governed by node capacity, cache warmup, and DNS/edge cutover).
              </p>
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
            'Eliminating failover dependencies on a failing region’s Control Plane, pre-provisioning capacity headroom, Domain Name System (DNS) Time-to-Live (TTL) limits, and Chaos Game Days',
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
                Remember the two hardest failures in real-world regional failovers:
              </p>
              <ul>
                <li>
                  <strong>Split-Brain Promotion:</strong> Promoting Region B’s database while Region A is merely gray-failed
                  (still accepting writes from cached clients) creates divergent timelines. Always fence old primaries
                  with monotonic epoch tokens or revoke client write credentials before promoting.
                </li>
                <li>
                  <strong>DNS TTL Caching Reality:</strong> Recursive ISP resolvers often ignore tiny TTLs (<code>5s</code>)
                  and clamp to <code>30–60s</code>, while Java/Go clients with stale connection pools bypass DNS until
                  connections close!
                </li>
              </ul>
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
            'Predict → Observe → Explain across Horizontal Pod Autoscaler (HPA) / Kubernetes Event-driven Autoscaling (KEDA) bursts, Karpenter Spot 2-minute drains, and Cross-Availability-Zone (AZ) / Multi-Region Disaster Recovery (DR) tradeoffs',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Simulate how scrape lag + cold starts cause HPA overshoot, why preStop prevents 502s during Spot reclaims, and how PreferClose + DR tiers trade cost for RPO/RTO.',
          visual: <AutoscalingFinopsDrLab />,
          notes: (
            <>
              <p>
                Work through all three presets in Predict → Observe → Explain order:
              </p>
              <ol>
                <li>
                  <strong>HPA Lag vs. KEDA:</strong> Toggle 15s vs. 45s cold-start delay and compare reactive CPU loops
                  against feed-forward queue-depth KEDA scaling.
                </li>
                <li>
                  <strong>Karpenter &amp; Spot Drain:</strong> Toggle <code>preStop: sleep 10s</code> and{' '}
                  <code>PDB minAvailable: 100%</code> to observe both the <code>EndpointSlice</code> 502 race and the
                  voluntary consolidation deadlock.
                </li>
                <li>
                  <strong>FinOps &amp; DR Tiers:</strong> Compare Cross-AZ + NAT hairpins against{' '}
                  <code>PreferClose</code> + Gateway Endpoints alongside Pilot Light, Warm Standby, and Active-Active
                  RPO/RTO budgets.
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
                With Chapter 10 complete, you can now trace a production workload from bare-metal Nitro PCIe virtualization
                (Chapter 2) and managed stateful DBaaS quorums (Chapter 4), through Kubernetes <code>kube-apiserver</code> /{' '}
                <code>etcd</code> / <code>kube-scheduler</code> / <code>eBPF</code> CNI (Chapter 7) and Multi-Account
                Landing Zones &amp; Fleet Observability (Chapter 9), all the way to resilient autoscaling, FinOps unit
                economics, and multi-region DR (Chapter 10).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
