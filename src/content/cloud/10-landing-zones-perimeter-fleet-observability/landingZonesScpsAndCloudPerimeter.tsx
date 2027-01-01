import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
} from '@/primitives';

function LandingZoneTopologySvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of single-account blast radius against multi-account AWS Organizations or GCP Folders landing zone with Security, Shared Services, Sandbox, and Production OUs"
    >
      <defs>
        <marker id="lz-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="lz-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Single-Account Anti-Pattern */}
      <rect x="12" y="10" width="268" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Single-Account Anti-Pattern
      </text>
      <text x="26" y="47" fontSize="8.4" fill="var(--text-muted)">
        One IAM boundary, one API quota, shared VPCs
      </text>

      <rect x="26" y="60" width="240" height="94" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="146" y="80" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Prod + Staging + Backups + CI
      </text>
      <text x="146" y="98" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--danger)">
        1 compromised CI role wipes ALL
      </text>
      <text x="146" y="116" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        Dev load test starves Prod EC2/API limits
      </text>
      <text x="146" y="134" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        Shared KMS / S3 = Zero forensic wall
      </text>

      <rect x="26" y="166" width="240" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="146" y="192" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Blast Radius = 100% of Company
      </text>

      {/* Right: Multi-Account Landing Zone */}
      <rect x="296" y="10" width="532" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="312" y="31" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Account-Per-Workload Landing Zone (AWS Organizations / GCP Folders)
      </text>
      <text x="312" y="47" fontSize="8.4" fill="var(--text-muted)">
        Root &amp; Organizational Units (OUs) enforce non-bypassable Service Control Policies (SCPs)
      </text>

      {/* Org Root */}
      <rect x="466" y="56" width="192" height="36" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="562" y="78" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Org Root + Baseline SCPs
      </text>

      <line x1="466" y1="74" x2="392" y2="106" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#lz-arr-accent)" />
      <line x1="562" y1="92" x2="562" y2="106" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#lz-arr-accent)" />
      <line x1="658" y1="74" x2="732" y2="106" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#lz-arr-ok)" />

      {/* 3 OUs */}
      <rect x="312" y="110" width="160" height="98" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="392" y="129" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--accent)">
        Security &amp; Log OU
      </text>
      <text x="392" y="147" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Log Archive (WORM S3)
      </text>
      <text x="392" y="164" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Security Tooling / KMS
      </text>
      <text x="392" y="182" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Read-only to Prod teams
      </text>

      <rect x="484" y="110" width="156" height="98" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="562" y="129" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--teal)">
        Infrastructure OU
      </text>
      <text x="562" y="147" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Network Egress / GWLB
      </text>
      <text x="562" y="164" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared DNS &amp; Transit
      </text>
      <text x="562" y="182" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Central perimeter rules
      </text>

      <rect x="652" y="110" width="162" height="98" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="733" y="129" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--ok)">
        Workloads OU
      </text>
      <text x="733" y="147" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Payments-Prod Account
      </text>
      <text x="733" y="164" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Payments-Dev / Sandbox
      </text>
      <text x="733" y="182" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        1-account IAM/quota cap
      </text>
    </svg>
  );
}

function FourSignalsMatrixSvg() {
  const cols = [
    {
      x: 18,
      title: '1. Metrics',
      sub: 'Aggregated Numeric Counters',
      lines: [
        'Alerts & SLO burn rates',
        'O(1) query cost over weeks',
        'Low-cardinality labels only',
        'Shows WHAT spiked (P99=900ms)',
      ],
      tone: 'accent' as const,
    },
    {
      x: 222,
      title: '2. Logs',
      sub: 'Structured Event Records',
      lines: [
        'Immutable audit & error context',
        'JSON fields + trace_id link',
        'High ingest / index cost',
        'Shows WHY one req failed',
      ],
      tone: 'warn' as const,
    },
    {
      x: 426,
      title: '3. Traces',
      sub: 'Distributed Span Waterfalls',
      lines: [
        'Cross-service causal path',
        'W3C traceparent context',
        'Tail-sampled at gateway',
        'Shows WHERE 880ms went',
      ],
      tone: 'purple' as const,
    },
    {
      x: 630,
      title: '4. Continuous Profiles',
      sub: 'eBPF / pprof Stack Samples',
      lines: [
        'CPU/heap hotspots per line',
        'Zero app instrumentation',
        '~1% fleet CPU overhead',
        'Shows WHICH function burned',
      ],
      tone: 'ok' as const,
    },
  ];

  const toneMap = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="The four fleet observability signals: Metrics, Logs, Traces, and Continuous Profiles"
    >
      <rect x="8" y="8" width="824" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        The Four Fleet Telemetry Signals: Complementary Perspectives on One Production Incident
      </text>

      {cols.map((col) => {
        const tm = toneMap[col.tone];
        const mid = col.x + 96;
        return (
          <g key={col.title}>
            <rect x={col.x} y="44" width="192" height="152" rx="8" fill={tm.fill} stroke={tm.stroke} strokeWidth="1.6" />
            <text x={mid} y="66" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
              {col.title}
            </text>
            <text x={mid} y="83" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill={tm.text}>
              {col.sub}
            </text>
            {col.lines.map((ln, idx) => (
              <text key={ln} x={mid} y={108 + idx * 21} textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
                • {ln}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function GwlbInspectionSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cloud perimeter inspection using WAF, VPC Ingress Routing to Gateway Load Balancer over GENEVE UDP 6081, inline stateless firewalls preserving 5-tuple, and bastionless SSM access"
    >
      <defs>
        <marker id="gw-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="gw-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="gw-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Cloud Perimeter Bump-in-the-Wire: WAF + Gateway Load Balancer (GENEVE UDP 6081) + Bastionless SSM
      </text>

      {/* Nodes */}
      <rect x="20" y="54" width="144" height="94" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="92" y="76" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Edge WAF / IGW
      </text>
      <text x="92" y="95" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--accent)">
        L7 SQLi/XSS Filter
      </text>
      <text x="92" y="114" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        VPC Ingress Route -&gt;
      </text>
      <text x="92" y="131" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        GWLBe in Spoke
      </text>

      <line x1="164" y1="101" x2="196" y2="101" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#gw-arr-accent)" />

      <rect x="200" y="54" width="194" height="94" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="297" y="76" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        Gateway Load Balancer
      </text>
      <text x="297" y="95" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        GENEVE Encap (UDP 6081)
      </text>
      <text x="297" y="114" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Adds 24B Geneve Flow Cookie
      </text>
      <text x="297" y="131" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        Zero SNAT! Preserves Src IP
      </text>

      <line x1="394" y1="88" x2="432" y2="88" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#gw-arr-purple)" />
      <line x1="432" y1="116" x2="396" y2="116" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#gw-arr-ok)" />

      <rect x="436" y="54" width="184" height="94" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="528" y="76" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Inline Firewall Fleet
      </text>
      <text x="528" y="95" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        DPI / Suricata / NGFW
      </text>
      <text x="528" y="114" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Autoscaled stateless targets
      </text>
      <text x="528" y="131" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Returns packet w/ same cookie
      </text>

      <line x1="620" y1="101" x2="648" y2="101" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#gw-arr-ok)" />

      <rect x="652" y="54" width="168" height="94" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="736" y="76" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Private Workload
      </text>
      <text x="736" y="95" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        Port 22 CLOSED
      </text>
      <text x="736" y="114" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        SSM Agent -&gt; Outbound 443
      </text>
      <text x="736" y="131" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Flow Logs + CloudTrail ON
      </text>

      <rect x="20" y="162" width="800" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="187" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Bump-in-the-wire property: App VM still receives original client IP without proxy-protocol parsing or SNAT!
      </text>
    </svg>
  );
}

export const landingZonesScpsAndCloudPerimeterTopic: Topic = {
  id: 'landing-zones-scps-and-perimeter',
  number: '9.1',
  title: 'Multi-Account Landing Zones, SCP Bounds & Cloud Security Perimeter',
  summary:
    'Replace single-account blast radii with account-per-workload landing zones, formalize SCP policy intersection and tail-sampling variance bounds, and trace GWLB Geneve inspection, Flow Logs, CloudTrail, and bastionless SSM.',
  status: 'ready',
  sections: [
    {
      id: 'landing-zones-and-four-telemetry-signals',
      number: '9.1.1',
      title: 'Single-Account Blast Radius, Landing Zones & The Four Telemetry Signals',
      depth: 'concept',
      summary:
        'Contrast single-account cloud sprawl against account-per-workload Organizational Units (OUs), and map a single latency incident across metrics, logs, traces, and continuous profiles.',
      prerequisites: [
        'cloud-04-foundations (Ch 1: Shared Responsibility Model & Regions/AZs)',
        'cloud-08-iac-obs (Ch 8: Cloud IAM, KMS & OpenTelemetry Pipelines)',
      ],
      terms: [
        'Cloud Landing Zone',
        'Organizational Unit (OU)',
        'Blast Radius Isolation',
        'Four Telemetry Signals',
      ],
      slides: [
        {
          id: 'single-account-vs-landing-zone',
          title: 'Single-Account Blast Radius vs. Account-Per-Workload Landing Zones',
          subtitle:
            'Why AWS Accounts / GCP Projects are the hard administrative, IAM, API-quota, and billing isolation boundary of the cloud',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Putting Dev, Prod, CI, and Audit Logs in one cloud account couples their IAM blast radius, regional API rate limits, and VPC routing; an account-per-workload Landing Zone turns every workload into a self-contained failure domain.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LandingZoneTopologySvg />
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  borderColor: 'var(--border-strong)',
                  padding: '0.55rem 0.75rem',
                }}
              >
                <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
                  Plain-English On-Ramp: Seven Terms Defined Before We Scale
                </div>
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>API (Application Programming Interface):</strong> every cloud action (starting a VM, reading
                  data, deleting logs) is a rate-limited HTTP API call. <strong>IAM (Identity and Access Management):</strong>{' '}
                  the permission rules deciding which users or roles may call which APIs. <strong>Blast Radius:</strong>{' '}
                  the maximum damage one leaked key, bug, or quota exhaustion can cause. <strong>CloudTrail:</strong>{' '}
                  AWS’s tamper-evident audit log recording every control-plane API call. <strong>Landing Zone:</strong>{' '}
                  a pre-configured multi-account foundation separating workloads with central guardrails.{' '}
                  <strong>OU (Organizational Unit):</strong> a folder-like group of accounts inheriting shared rules.{' '}
                  <strong>SCP (Service Control Policy):</strong> an organization-wide permission ceiling enforced above
                  every account’s local IAM policies.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Four Single-Account Failure Modes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In one shared account: (a) a staging load test exhausts regional EC2/EBS/STS API rate limits for
                      prod; (b) wildcard IAM roles in dev accidentally target prod S3 buckets; (c) an attacker with
                      admin credentials deletes CloudTrail logs; and (d) noisy-neighbor cost attribution requires fragile
                      tag enforcement.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Core Landing Zone Accounts
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A canonical Landing Zone separates: <strong>Management/Org Root</strong> (billing &amp; SCPs only,
                      zero workloads), <strong>Log Archive</strong> (write-once CloudTrail &amp; Flow Logs),{' '}
                      <strong>Security Tooling</strong> (read-only audit &amp; KMS), <strong>Shared Network</strong>{' '}
                      (egress/GWLB), and isolated <strong>Workload Prod/Dev accounts</strong> per service domain.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two sides of the diagram above from left to right. On the left (<strong>A. Single-Account
                Anti-Pattern</strong>), production, staging, backups, and CI pipelines all share one AWS Account or GCP
                Project. Think of a cloud Account/Project as the cloud’s equivalent of a hardware process address space:
                VPCs and IAM policies create sub-boundaries inside it, but the <em>account itself</em> is the hard
                boundary for regional API rate quotas, IAM blast radius, billing attribution, and forensic audit
                isolation.
              </p>
              <p>
                That is why Panel 1 lists four failures that cannot be patched away inside a single account: a staging
                load test can starve production’s regional API bucket, a wildcard IAM policy can touch production S3
                data, and an attacker who steals one admin role can erase CloudTrail logs to cover their tracks. On the
                right (<strong>B. Account-Per-Workload Landing Zone</strong>), an <strong>Org Root</strong> groups
                dedicated accounts into <strong>Organizational Units (OUs)</strong>—Security &amp; Log, Infrastructure,
                and Workloads—so a compromise inside <code>Payments-Dev</code> hits a 1-account wall and can never
                alter write-once logs in <code>Log Archive</code>.
              </p>
              <Callout kind="invariant" title="Zero Workloads in Management & Log Archive Accounts">
                Never deploy application compute inside the Organization Management Account (which is exempt from SCPs)
                or grant Workload-Account roles delete permission inside the Log Archive Account.
              </Callout>
            </>
          ),
          terms: ['Cloud Landing Zone', 'Organizational Unit (OU)', 'Blast Radius Isolation'],
          references: [
            {
              label: 'AWS Organizations & Multi-Account Landing Zone Best Practices',
              authors: 'Amazon Web Services',
              venue: 'AWS Well-Architected / Security Reference Architecture',
            },
          ],
        },
        {
          id: 'four-telemetry-signals-worked',
          title: 'The Four Telemetry Signals: Metrics, Logs, Traces & Continuous Profiles',
          subtitle:
            'Tracing one concrete P99 spike (20 ms → 900 ms) from symptom detection to exact source-line root cause',
          tag: 'Concept · Fleet Observability',
          fragments: 2,
          takeaway:
            'Metrics detect SLO violations cheaply, Traces isolate the slow microservice hop, Logs expose discrete request parameters/errors, and Continuous Profiles pinpoint the exact CPU/allocation function burning cycles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FourSignalsMatrixSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worked Walkthrough: P99 20 ms → 900 ms</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>10:02:00</strong> — <em>Metrics</em> page on-call: <code>checkout_p99 = 900 ms</code>.{' '}
                      <strong>10:02:30</strong> — Click a Prometheus Exemplar into the <em>Trace</em> waterfall: 870 ms
                      is inside <code>pricing-svc</code>, zero DB wait. <strong>10:03:00</strong> — <em>Logs</em> show no
                      5xx exceptions, just normal 200 OKs!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Continuous Profiling Closes the Blind Spot
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>10:03:30</strong> — Open the <em>Continuous CPU Profile</em> for <code>pricing-svc</code>{' '}
                      in that exact 60s window: 78% of CPU samples sit in <code>regexp.MustCompile()</code> inside a
                      hot loop added in commit <code>a91c</code>. Metrics, logs, and traces alone could not see inside
                      uninstrumented user functions!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the four columns of the matrix above to see how each telemetry signal answers a distinct
                debugging question during one production outage:
              </p>
              <ul>
                <li>
                  <strong>1. Metrics (WHAT spiked):</strong> Aggregated numeric counters and latency histograms kept with
                  low-cardinality labels only, giving <code>O(1)</code> query speed over weeks for Service Level
                  Objective (SLO) burn-rate paging. Trying to alert off raw logs instead wastes 100× storage.
                </li>
                <li>
                  <strong>2. Logs (WHY one request failed):</strong> Structured JSON event records carrying discrete
                  error payloads and a <code>trace_id</code> link—powerful for single-request forensics, but expensive to
                  ingest and index fleet-wide.
                </li>
                <li>
                  <strong>3. Traces (WHERE time went):</strong> Distributed span waterfalls linked via W3C{' '}
                  <code>traceparent</code> headers and tail-sampled at the collector gateway to show which microservice
                  hop consumed latency.
                </li>
                <li>
                  <strong>4. Continuous Profiles (WHICH function burned CPU/heap):</strong> Statistical{' '}
                  <code>eBPF</code> / <code>pprof</code> stack samples captured at ~1% CPU overhead with zero manual
                  code instrumentation—seeing inside uninstrumented loops where spans and logs are blind.
                </li>
              </ul>
              <p>
                Follow the <strong>10:02–10:03:30 timeline</strong> in Panels 1 and 2: at <strong>10:02:00</strong>,
                Metrics page on-call for <code>checkout_p99 = 900 ms</code> (up from 20 ms). At <strong>10:02:30</strong>,
                clicking a Prometheus Exemplar opens a Trace showing 870 ms spent inside <code>pricing-svc</code> with
                zero database wait. At <strong>10:03:00</strong>, Logs show zero 5xx errors—only normal{' '}
                <code>200 OK</code> lines. Finally, at <strong>10:03:30</strong>, the Continuous CPU Profile for that
                exact 60-second window reveals 78% of CPU samples trapped inside <code>regexp.MustCompile()</code> in a
                hot loop from commit <code>a91c</code>.
              </p>
            </>
          ),
          terms: ['Four Telemetry Signals'],
        },
        {
          id: 'check-landing-zones-and-signals',
          title: 'Diagnostic Check: Account Isolation & Telemetry Signal Selection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.1',
          fragments: 0,
          takeaway:
            'Account-per-workload landing zones isolate blast radius and audit logs, while metrics, traces, logs, and continuous profiles answer orthogonal debugging questions.',
          visual: (
            <CheckQuestion
              scenario="An engineer is auditing two platform gaps: (1) Staging integration tests repeatedly hit regional AWS EC2 DescribeInstances API throttling, breaking production autoscaling in the same account; (2) During a CPU-bound latency spike inside an uninstrumented JSON parser library, traces only show a single 800 ms span with zero errors in logs."
              prompt="Which architectural changes resolve BOTH gaps?"
              options={[
                {
                  id: 'a',
                  label: 'Move Staging and Prod into separate AWS Accounts under an Organizations Landing Zone (1), and add Continuous Profiling (eBPF/pprof) alongside Metrics/Traces/Logs (2)',
                  detail: 'Separate accounts isolate per-account API rate limits and blast radius; continuous profiling pinpoints CPU hotspots inside uninstrumented libraries.',
                },
                {
                  id: 'b',
                  label: 'Keep one AWS Account with separate IAM Groups (1), and increase log verbosity to DEBUG across all microservices (2)',
                  detail: 'IAM Groups isolate EC2 regional API quotas, and DEBUG logs reveal CPU stack frames without profiling.',
                },
                {
                  id: 'c',
                  label: 'Deploy Staging inside the Organization Management Account (1), and replace Metrics with raw JSON logs (2)',
                  detail: 'The Management Account provides higher quotas and bypasses SCPs safely for staging tests.',
                },
                {
                  id: 'd',
                  label: 'Use VPC Peering inside one account to split API rate limits (1), and add customer_id labels to Prometheus histograms (2)',
                  detail: 'Separate VPCs receive independent AWS control-plane API rate buckets.',
                },
              ]}
              correctId="a"
              explanation="Control-plane API rate quotas (like EC2 DescribeInstances) and IAM blast radii are scoped per AWS Account—not per VPC or IAM Group—so separating Staging and Prod into distinct accounts under a Landing Zone resolves the quota/blast coupling cleanly. Meanwhile, an uninstrumented CPU-bound loop inside a single span leaves logs silent; continuous profiling samples stack frames at low overhead to pinpoint the exact hot function."
            />
          ),
          notes: (
            <>
              <p>
                Trace both failure gaps in the scenario before checking each option: (1) Staging integration tests are
                exhausting the regional <code>EC2 DescribeInstances</code> control-plane API bucket shared with
                production, and (2) an uninstrumented JSON parser library is burning CPU inside a single 800 ms span
                while emitting zero log errors.
              </p>
              <ul>
                <li>
                  <strong>(a) Correct:</strong> Separate AWS Accounts under an Organizations Landing Zone give Staging
                  and Prod independent API rate-limit buckets and IAM blast radii, while Continuous Profiling
                  (<code>eBPF</code>/<code>pprof</code>) samples stack frames directly inside uninstrumented libraries.
                </li>
                <li>
                  <strong>(b) Fails:</strong> IAM Groups organize principals inside the <em>same</em> account—they never
                  split account-level regional API quotas—and turning logs to <code>DEBUG</code> still misses CPU loops
                  that never emit log statements.
                </li>
                <li>
                  <strong>(c) Fails:</strong> The Organization Management Account is exempt from SCPs and must run zero
                  workloads; replacing <code>O(1)</code> Metrics with raw JSON logs destroys fast SLO alerting economics.
                </li>
                <li>
                  <strong>(d) Fails:</strong> Multiple VPCs in one account still share one control-plane API quota, and
                  adding unbounded <code>customer_id</code> labels to Prometheus histograms causes a TSDB memory crash.
                </li>
              </ul>
              <p>
                Section 9.1.2 next formalizes the mathematical bounds governing Organizational SCP policy intersections
                and OpenTelemetry tail-sampling routers.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'scp-intersection-and-tail-sampling-bounds',
      number: '9.1.2',
      title: 'Organizational SCP Policy-Intersection & Trace Tail-Sampling Bounds',
      depth: 'mechanism',
      summary:
        'Prove why Service Control Policies (SCPs) act strictly as monotonic permission ceilings (never grants) and derive tail-sampling variance and stateful buffer memory bounds.',
      prerequisites: ['Section 9.1.1 (Landing Zones & Four Signals)'],
      terms: [
        'Service Control Policy (SCP)',
        'Policy-Intersection Monotonicity',
        'Head vs. Tail Sampling Variance',
        'Decision Window Buffer Bound',
      ],
      slides: [
        {
          id: 'scp-policy-intersection-theory',
          title: 'Formal Theory: Organizational SCP Policy-Intersection Bounds',
          subtitle:
            'Why an SCP never grants a single API action, and how OU inheritance computes the effective permission lattice',
          tag: 'Mechanism · Authorization Lattice',
          fragments: 0,
          takeaway:
            'Effective permission in a member account equals the intersection of every ancestor OU/Account SCP with identity and resource policies minus any Explicit Deny—meaning SCPs can only shrink privilege ceilings monotonically.',
          visual: (
            <Derivation
              title="AWS Organizations SCP & GCP Org Policy Intersection"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Effective Permission Set Across Ancestor OUs',
                  tex: 'E(u, a) = \\left( \\bigcap_{k \\in \\text{Anc}(u)} S_k^{\\text{allow}} \\cap P_{\\text{id}}(a) \\cap P_{\\text{bound}}(a) \\right) \\setminus D_{\\text{all}}',
                  note: 'Variables: E(u, a) is the effective allowed permission for API action a inside target account u; Anc(u) is the set of ancestor nodes from Org Root down to account u; S_k^allow is the Allow set of the SCP at ancestor k; P_id(a) is the account IAM identity/resource Allow policy; P_bound(a) is the IAM permission boundary ceiling; and D_all is the union of all Explicit Denies across SCPs and IAM.',
                },
                {
                  label: 'Monotonicity Invariant (Zero-Grant Property)',
                  tex: 'S_k = \\text{Allow}(*:*) \\;\\text{without}\\; P_{\\text{id}} \\implies E(u, a) = \\emptyset',
                  note: 'Variables: Allow(*:*) is the FullAWSAccess wildcard ceiling (* actions on * resources), and ∅ is the empty permission set. Attaching FullAWSAccess at an OU grants ZERO permissions by itself—it merely leaves the ceiling open so account-level IAM policies P_id can grant access.',
                },
                {
                  label: 'Allow-List vs. Deny-List SCP Pattern',
                  tex: '\\text{Deny}(\\{\\text{LeaveOrg},\\; \\text{DeleteTrail},\\; \\text{Region} \\notin R_{\\text{ok}}\\}) \\subseteq D_{\\text{all}}',
                  note: 'Variables: R_ok is the set of approved cloud regions (e.g., us-east-1, eu-west-1). Production landing zones attach FullAWSAccess plus targeted Explicit Deny rules inside D_all (blocking org exit, CloudTrail deletion, or unapproved regions) so new services work without weekly allowlist edits.',
                },
                {
                  label: 'Critical Exemption Edge Case',
                  tex: '\\text{Account} = \\text{OrgManagement} \\implies \\text{SCPs Do NOT Apply!}',
                  note: 'Variables: OrgManagement is the Organization root billing/management account. SCPs never restrict principals inside OrgManagement or specific AWS service-linked control paths—which is why zero application workloads may ever run in the Management Account.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps above as a nested set-intersection pipeline. In{' '}
                <strong>Step 1</strong>, every OU along the path <code>Anc(u)</code> from Org Root down to account{' '}
                <code>u</code> narrows the candidate actions via set intersection (<code>∩</code>) with local IAM
                policies (<code>P_id</code>) and permission boundaries (<code>P_bound</code>), and any Explicit Deny in{' '}
                <code>D_all</code> subtracts permissions unconditionally.
              </p>
              <p>
                <strong>Step 2</strong> proves why SCPs are strictly monotonic ceilings: even <code>Allow(*:*)</code>{' '}
                produces the empty set <code>∅</code> if <code>P_id</code> is empty. <strong>Step 3</strong> shows the
                standard production pattern—combining <code>FullAWSAccess</code> with Explicit Deny guardrails on{' '}
                <code>LeaveOrg</code>, <code>DeleteTrail</code>, and unapproved regions <code>R_ok</code>.{' '}
                <strong>Step 4</strong> highlights the fatal trap: principals in <code>OrgManagement</code> bypass every
                SCP! Contrast this with <strong>Google Cloud</strong>, where Organization Policies (such as{' '}
                <code>constraints/compute.restrictLoadBalancerCreationForTypes</code> or{' '}
                <code>iam.allowedPolicyMemberDomains</code>) inherit down <em>Organization → Folders → Projects</em>{' '}
                with the exact same monotonic intersection semantics.
              </p>
            </>
          ),
          terms: ['Service Control Policy (SCP)', 'Policy-Intersection Monotonicity'],
          references: [
            {
              label: 'AWS Organizations Policy Evaluation Logic',
              authors: 'Amazon Web Services',
              venue: 'AWS IAM & Organizations Documentation',
            },
          ],
        },
        {
          id: 'tail-sampling-variance-and-ram',
          title: 'Formal Theory: Head vs. Tail Sampling Variance & Collector RAM Bounds',
          subtitle:
            'Quantifying why 1% head sampling blinds rare-fault debugging while tail-sampling routers require bounded trace-window RAM',
          tag: 'Mechanism · Telemetry Math',
          fragments: 0,
          takeaway:
            'Head sampling suffers high binomial variance on rare faults (dropping 1 − s of errors), whereas tail-based sampling deterministically retains 100% of error/slow traces at a stateful collector RAM cost of M_buf = λ_spans · s_span · W_decision.',
          visual: (
            <Derivation
              title="Trace Sampling Variance Guarantees & Tail-Gateway Buffer Sizing"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Head-Based Bernoulli Sampling Miss Probability',
                  tex: 'P(\\text{miss } k \\text{ faults}) = (1 - s)^k, \\quad \\text{Var}(\\hat{p}_{\\text{err}}) = \\frac{p_{\\text{err}}(1 - p_{\\text{err}})}{s \\cdot N}',
                  note: 'Variables: s is the head-sampling probability (0 < s ≤ 1, e.g., 0.01 = 1%), k is the count of rare faults, p_err is the true fault probability, p̂_err is the sampled estimate, and N is total requests. At s = 0.01, each fault has a 99% chance of being dropped at ingress before the request even finishes!',
                },
                {
                  label: 'Tail-Based Deterministic Fault Capture',
                  tex: 'P(\\text{capture} \\mid \\text{status}=\\text{ERROR} \\lor d > \\tau_{\\text{SLO}}) = 1.0',
                  note: 'Variables: status=ERROR indicates any span with an error, d is end-to-end trace duration, and τ_SLO is the slow-trace latency threshold (e.g., 500 ms). Because the OpenTelemetry (OTel) Gateway buffers all spans of a trace_id until completion, error capture is 100% deterministic while healthy 200 OKs downsample to s_ok = 1%.',
                },
                {
                  label: 'Stateful Tail-Router Memory Bound (Little’s Law)',
                  tex: 'M_{\\text{buf}} = \\lambda_{\\text{spans}} \\cdot \\bar{s}_{\\text{span}} \\cdot W_{\\text{decision}} \\cdot \\alpha_{\\text{ovh}}',
                  note: 'Variables: M_buf is total collector buffer RAM (bytes), λ_spans is span arrival rate (spans/s), s̄_span is mean bytes/span, W_decision is the decision_wait buffer window (seconds), and α_ovh is runtime/index overhead (e.g., 2×). Example: 100,000 spans/s × 1.5 KiB × 20 s × 2 ≈ 6 GiB across N sharded Gateway collectors.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the three steps of the sampling derivation to see why OpenTelemetry (<strong>OTel</strong>)
                production fleets use two-tier tail sampling despite its extra RAM cost:
              </p>
              <ol>
                <li>
                  <strong>Head Sampling Variance (Step 1):</strong> Choosing whether to trace at the edge using a coin flip{' '}
                  <code>s = 0.01</code> (1%) misses all <code>k</code> rare faults with probability{' '}
                  <code>(1 − s)^k</code> (for <code>k = 5</code> rare checkout failures, there is a{' '}
                  <code>0.99^5 ≈ 95.1%</code> chance every single one is dropped, and variance on{' '}
                  <code>p̂_err</code> inflates by <code>1/s = 100×</code>).
                </li>
                <li>
                  <strong>Deterministic Tail Capture (Step 2):</strong> By buffering spans in a stateful Gateway until the
                  trace ends, any trace with <code>status = ERROR</code> or duration <code>d &gt; τ_SLO</code> is
                  captured with probability <code>1.0</code>, while normal traffic downsamples to <code>s_ok = 1%</code>.
                </li>
                <li>
                  <strong>Collector RAM Bound (Step 3):</strong> By Little’s Law, total buffer memory{' '}
                  <code>M_buf = λ_spans · s̄_span · W_decision · α_ovh</code> scales linearly with arrival rate{' '}
                  <code>λ_spans</code> and wait window <code>W_decision</code>. At <code>100k spans/s × 1.5 KiB × 20 s × 2</code>,
                  the tier needs <code>~6 GiB</code> of active buffer RAM (plus Go GC headroom, sharded across{' '}
                  <code>N</code> pods). Increasing <code>W_decision</code> from 15s to 120s for slow batch jobs
                  multiplies RAM 8×—so if <code>M_buf</code> exceeds pod limits, the OTel Collector’s{' '}
                  <code>memory_limiter</code> processor sheds spans or the pod OOM-kills.
                </li>
              </ol>
            </>
          ),
          terms: ['Head vs. Tail Sampling Variance', 'Decision Window Buffer Bound'],
        },
        {
          id: 'check-scp-and-tail-math',
          title: 'Diagnostic Check: SCP Intersection & Tail-Router Sizing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.2',
          fragments: 0,
          takeaway:
            'SCPs intersect downward without granting permissions (and exempt the Management Account), while tail-router RAM scales linearly with span rate × decision wait window.',
          visual: (
            <CheckQuestion
              scenario="A platform architect designs two controls: (1) Attaching an SCP with Allow *:* except Deny s3:DeleteBucket on the Prod OU, while leaving a legacy billing microservice running inside the Organization Management Account; (2) Sizing an OTel Tail-Sampling Gateway tier for 80,000 spans/s (1 KiB/span, 2× struct overhead) with a 30-second decision wait."
              prompt="Which statement accurately identifies BOTH the SCP gap and the minimum fleet RAM required for the tail-sampling span buffer?"
              options={[
                {
                  id: 'a',
                  label: 'SCP Allow *:* grants all developers AdministratorAccess automatically, and tail RAM is 80 MiB',
                  detail: 'Organizations SCPs grant permissions directly without IAM Identity Policies.',
                },
                {
                  id: 'b',
                  label: 'The Prod OU Deny blocks the legacy billing app in the Management Account, and tail RAM is 2.4 GiB',
                  detail: 'SCPs enforce across the Management Account and require 1× raw span size.',
                },
                {
                  id: 'c',
                  label: 'Prod OU SCPs only apply if IAM Permission Boundaries are deleted, and tail RAM is independent of decision wait time',
                  detail: 'Tail samplers discard spans immediately on arrival without buffering.',
                },
                {
                  id: 'd',
                  label: 'SCPs do NOT apply to the Management Account (leaving the billing service unprotected!), and the tail buffer needs ~4.8 GB (80k × 1 KB × 30s × 2) across the gateway fleet',
                  detail: 'Move workloads out of the Management Account and shard the ~4.8+ GB buffer across stateful gateway pods with headroom.',
                },
              ]}
              correctId="d"
              explanation="Service Control Policies never restrict principals in the Organization Management Account—running any workload there bypasses OU/Root guardrails completely. Meanwhile, by Little’s Law, holding 80,000 spans/s × 1 KB × 30 seconds = 2.4 GB of raw span payloads, or ~4.8 GB with 2× in-memory indexing/struct overhead, before accounting for Go GC headroom (typically size pods for 2–3× peak)."
            />
          ),
          notes: (
            <>
              <p>
                Check both halves of the scenario carefully. First, for the SCP rule: the legacy billing service runs
                inside the Organization Management Account. Second, compute the tail-sampling buffer RAM using{' '}
                <code>M_buf = λ_spans · s̄_span · W_decision · α_ovh = 80,000 × 1 KB × 30 s × 2 = 4,800,000 KB ≈ 4.8 GB</code>{' '}
                (with <code>2.4 GB</code> of raw span payloads alone).
              </p>
              <ul>
                <li>
                  <strong>(a) Fails:</strong> An SCP <code>Allow *:*</code> ceiling grants zero permissions without a
                  matching IAM identity policy, and <code>80 MiB</code> forgets to multiply by the 30-second wait window
                  and <code>2×</code> overhead.
                </li>
                <li>
                  <strong>(b) Fails:</strong> Prod OU SCPs never apply to the Management Account, and{' '}
                  <code>2.4 GiB</code> accounts only for <code>1×</code> raw span payloads without the{' '}
                  <code>2×</code> struct/index overhead.
                </li>
                <li>
                  <strong>(c) Fails:</strong> IAM Permission Boundaries intersect alongside SCPs rather than disabling
                  them, and tail samplers must hold spans in RAM for the full <code>decision_wait</code> window.
                </li>
                <li>
                  <strong>(d) Correct:</strong> Identifies both the Management Account SCP exemption and the{' '}
                  <code>~4.8 GB</code> minimum stateful gateway buffer requirement.
                </li>
              </ul>
              <p>
                Section 9.1.3 moves from formal bounds into the concrete wire-level mechanisms of the cloud perimeter:
                WAF, Gateway Load Balancer (GWLB) GENEVE encapsulation, VPC Flow Logs, CloudTrail, and bastionless SSM.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cloud-perimeter-gwlb-audit-and-ssm',
      number: '9.1.3',
      title: 'Cloud Perimeter Inspection: WAF, GWLB GENEVE, Flow Logs, CloudTrail & SSM',
      depth: 'internals',
      summary:
        'Trace how Gateway Load Balancer (GWLB) GENEVE UDP 6081 tunnels preserve original 5-tuples for inline firewalls, inspect CloudTrail + VPC Flow Log pipelines, and eliminate SSH ports with SSM Session Manager.',
      prerequisites: [
        'Section 9.1.2 (SCP Intersection Bounds)',
        'cloud-01-nitro-vpc (Ch 2: Geneve Overlays & Security Groups)',
      ],
      terms: [
        'Gateway Load Balancer (GWLB)',
        'GENEVE Encapsulation (UDP 6081)',
        'VPC Flow Logs & CloudTrail',
        'Bastionless SSM Session Manager',
      ],
      slides: [
        {
          id: 'gwlb-geneve-bump-in-the-wire',
          title: 'Cloud Perimeter: WAF + GWLB GENEVE Bump-in-the-Wire Inspection',
          subtitle:
            'Why traditional L4/L7 proxies break transparent deep-packet firewalls, and how UDP 6081 GENEVE cookies preserve original 5-tuples',
          tag: 'Internals · Perimeter Wire Path',
          fragments: 2,
          takeaway:
            'GWLB steers VPC routes through an inline inspection fleet encapsulated in GENEVE (UDP 6081) with an opaque flow cookie—preserving original client source/destination IPs without SNAT or asymmetric routing failures.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GwlbInspectionSvg />
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  borderColor: 'var(--border-strong)',
                  padding: '0.55rem 0.75rem',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Perimeter Terms On-Canvas:</strong> <strong>WAF (Web Application Firewall)</strong> inspects
                  HTTP/HTTPS Layer-7 payloads for attacks like SQL injection (SQLi) or cross-site scripting (XSS) at the{' '}
                  <strong>IGW (Internet Gateway)</strong> or edge. <strong>GWLB (Gateway Load Balancer)</strong> steers
                  raw Layer-3 packets to autoscaled <strong>NGFW (Next-Generation Firewall)</strong> appliances wrapped in{' '}
                  <strong>GENEVE (Generic Network Virtualization Encapsulation, UDP port 6081)</strong>—avoiding{' '}
                  <strong>SNAT (Source Network Address Translation)</strong> so the app sees the original client{' '}
                  <strong>5-tuple</strong> (source IP, destination IP, source port, destination port, protocol).
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why NLB / ALB Breaks Inline NGFWs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An L7 Application Load Balancer (ALB) terminates TCP and opens a fresh backend socket—hiding raw
                      L3/L4 exploits and forcing SNAT unless <code>X-Forwarded-For</code> is parsed. Worse, placing two
                      active firewalls behind raw VPC route tables causes asymmetric return paths that drop stateful TCP
                      handshakes.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. GENEVE (UDP 6081) + Flow-Cookie Return
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With VPC Ingress Routing, packets detour to a <strong>GWLB Endpoint (GWLBe)</strong>, which
                      encapsulates the untouched L3 packet inside <strong>GENEVE (UDP port 6081)</strong> carrying a
                      24-byte AWS Type-Length-Value (TLV) metadata header (including an 8-byte flow cookie). The firewall
                      inspects the inner 5-tuple and returns the packet with the exact cookie so GWLB forwards it
                      straight to the destination EC2/ALB.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the packet path left-to-right across the perimeter diagram above. First, an{' '}
                <strong>Edge WAF</strong> (at CloudFront or an ALB) filters L7 HTTP attacks (SQLi, XSS, bot floods)
                before traffic enters the private subnet. Next, VPC Ingress Routing detours the raw packet through a{' '}
                <strong>GWLB Endpoint (GWLBe)</strong> to the <strong>Gateway Load Balancer</strong>, which wraps the
                untouched inner packet in a <strong>GENEVE (UDP 6081)</strong> tunnel header stamped with a flow cookie.
              </p>
              <p>
                Panel 1 explains why traditional L4/L7 proxies fail here: terminating TCP or performing{' '}
                <strong>SNAT</strong> hides the original client IP, and splitting traffic across multiple active NGFWs
                with plain VPC routes causes asymmetric return paths that break stateful TCP tracking. Panel 2 shows how
                GENEVE solves both: the inline Suricata/NGFW fleet inspects the untouched 5-tuple and echoes the exact
                flow cookie back to GWLB, guaranteeing symmetric routing and delivering the original client IP straight
                to the private workload (which keeps SSH port 22 closed via <strong>SSM</strong>).
              </p>
            </>
          ),
          terms: ['Gateway Load Balancer (GWLB)', 'GENEVE Encapsulation (UDP 6081)'],
          references: [
            {
              label: 'Geneve: Generic Network Virtualization Encapsulation',
              authors: 'Gross, J., Ganga, I., & Sridhar, T.',
              venue: 'IETF RFC 8926',
              year: 2020,
            },
          ],
        },
        {
          id: 'cloudtrail-flow-logs-and-ssm',
          title: 'Audit & Zero-Trust Access: CloudTrail, VPC Flow Logs & Bastionless SSM',
          subtitle:
            'Immutable control-plane API trails, network 5-tuple flow records, and outbound-HTTPS shell access without port 22',
          tag: 'Internals · Audit & Bastionless Ops',
          fragments: 0,
          takeaway:
            'Pair Organization CloudTrail (S3 Object Lock) with VPC Flow Logs for full control-plane + network forensics, and replace SSH bastion hosts with IAM-gated AWS SSM Session Manager over outbound HTTPS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  borderColor: 'var(--border-strong)',
                  padding: '0.55rem 0.75rem',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Audit &amp; Zero-Trust Terms:</strong> <strong>CloudTrail</strong> records every control-plane
                  API call; <strong>S3 Object Lock WORM (Write-Once-Read-Many)</strong> makes those log files immutable
                  even to account admins; <strong>VPC Flow Logs</strong> capture sampled 5-tuple network metadata at
                  the Nitro virtual network interface (ENI); and <strong>SSM (AWS Systems Manager Session Manager)</strong>{' '}
                  provides an IAM/MFA-authenticated interactive shell over outbound HTTPS port 443—completely eliminating
                  inbound SSH port 22 and bastion hosts.
                </p>
              </div>
              <CodeWalkthrough
                title="Auditing Perimeter Trails & Opening a Bastionless SSM Session"
                filename="perimeter-audit-ssm.sh"
                language="bash"
                code={`# 1. Verify Organization-wide CloudTrail writes to central Log Archive with log-file validation
aws cloudtrail describe-trails --include-shadow-trails \\
  --query 'trailList[0].{IsOrg:IsOrganizationTrail,MultiRegion:IsMultiRegionTrail,Validation:LogFileValidationEnabled,S3:S3BucketName}'

# 2. Check S3 Object Lock (COMPLIANCE/GOVERNANCE WORM) on the central audit log bucket
aws s3api get-object-lock-configuration --bucket org-central-cloudtrail-worm

# 3. Inspect VPC Flow Log schema (version srcaddr dstaddr srcport dstport protocol bytes action)
# Example REJECT row: 2 123456789012 eni-0a1b 10.2.4.19 10.9.0.55 48122 22 6 3 180 1735542100 1735542160 REJECT OK

# 4. Bastionless access via AWS Systems Manager (SSM): zero inbound SG ports, zero SSH keys!
aws ssm start-session --target i-08f92c4a11b2d7e01 \\
  --document-name AWS-StartInteractiveCommand --parameters command="uptime"`}
                steps={[
                  {
                    title: 'Verify Organization Multi-Region CloudTrail integrity',
                    lines: [1, 2, 3],
                    tag: 'CONTROL AUDIT',
                    explanation:
                      'IsOrganizationTrail=true ensures every newly vended member account automatically streams all IAM, KMS, S3, and STS API calls into the central Log Archive bucket with SHA-256 digest file validation enabled.',
                  },
                  {
                    title: 'Enforce S3 Object Lock WORM immutability',
                    lines: [5, 6],
                    tag: 'TAMPER PROOF',
                    explanation:
                      'S3 Object Lock prevents even root users in the Log Archive account from deleting or overwriting CloudTrail files during the retention period.',
                  },
                  {
                    title: 'Read VPC Flow Log network metadata',
                    lines: [8, 9],
                    tag: 'NETWORK TELEMETRY',
                    explanation:
                      'VPC Flow Logs capture sampled 5-tuple summaries directly at the Nitro ENI layer (bypassing guest OS firewalls): spotting port-22 sweeps (REJECT) or unexpected east-west egress spikes without packet-capture overhead.',
                  },
                  {
                    title: 'Connect via bastionless SSM Session Manager',
                    lines: [11, 12, 13],
                    tag: 'ZERO PORT 22',
                    explanation:
                      'The EC2 SSM Agent initiates an outbound TLS 443 connection to SSM PrivateLink endpoints. Operators authenticate via IAM + MFA, never open inbound port 22, never manage SSH keys, and every command streams to S3/CloudWatch.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four defense layers in <code>perimeter-audit-ssm.sh</code> from control plane down to
                host access:
              </p>
              <ol>
                <li>
                  <strong>Organization CloudTrail (Lines 1–3):</strong> Setting <code>IsOrganizationTrail=true</code>{' '}
                  and <code>IsMultiRegionTrail=true</code> ensures every newly vended account automatically streams all
                  IAM, KMS, S3, and STS API calls to the central Log Archive bucket, while{' '}
                  <code>LogFileValidationEnabled=true</code> signs SHA-256 digest files to prove zero tampering.
                </li>
                <li>
                  <strong>S3 Object Lock WORM (Lines 5–6):</strong> Even if an attacker compromises an admin role inside
                  the Log Archive account, Object Lock retention blocks log deletion or overwriting.
                </li>
                <li>
                  <strong>VPC Flow Logs (Lines 8–9):</strong> Captured outside the guest OS at the Nitro ENI, Flow Logs
                  expose L3/L4 5-tuple summaries (such as the <code>REJECT</code> sweep against port 22). Note that
                  Flow Logs do <em>not</em> capture packet payloads or DNS names—pair them with{' '}
                  <strong>Route 53 Resolver Query Logs</strong>, <strong>ALB Access Logs</strong>, or{' '}
                  <strong>GWLB inline inspection</strong> for L7 visibility.
                </li>
                <li>
                  <strong>Bastionless SSM Session Manager (Lines 11–13):</strong> Instead of opening port 22 or
                  managing SSH bastion hosts and PEM keys, the EC2 SSM Agent dials out over TLS 443 to SSM PrivateLink
                  endpoints, gating every shell session on IAM + MFA and streaming session transcripts to S3/CloudWatch.
                </li>
              </ol>
            </>
          ),
          terms: ['VPC Flow Logs & CloudTrail', 'Bastionless SSM Session Manager'],
        },
        {
          id: 'check-gwlb-and-ssm',
          title: 'Diagnostic Check: GWLB GENEVE vs. Proxies & Bastionless SSM',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.3',
          fragments: 0,
          takeaway:
            'GWLB GENEVE preserves original client 5-tuples across inline stateless inspection fleets, while SSM Session Manager eliminates inbound SSH ports and static keys.',
          visual: (
            <CheckQuestion
              scenario="A security team is upgrading a VPC perimeter: (1) Their existing L4/L7 proxy setup SNATs incoming packets, causing their inline IDS/NGFW fleet to see only the load balancer’s private IP instead of real source IPs; (2) Auditors flag public SSH jump hosts (bastions) running on port 22 across 40 accounts."
              prompt="Which perimeter design solves BOTH issues cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'Disable Security Groups on EC2 instances and rely solely on VPC Flow Logs to block malicious packets',
                  detail: 'VPC Flow Logs act as an inline packet-dropping firewall at the Nitro ENI layer.',
                },
                {
                  id: 'b',
                  label: 'Route traffic via VPC Ingress Routing through a Gateway Load Balancer (GENEVE UDP 6081) to the NGFW fleet (1), and replace SSH bastions with AWS SSM Session Manager over PrivateLink (2)',
                  detail: 'GENEVE encapsulation preserves original 5-tuples across autoscaled NGFWs, and SSM uses outbound TLS 443 with IAM session auditing.',
                },
                {
                  id: 'c',
                  label: 'Replace the NGFW with an Application Load Balancer and move SSH jump hosts to port 2222 with shared PEM keys',
                  detail: 'Changing SSH to port 2222 satisfies zero-trust bastionless compliance.',
                },
                {
                  id: 'd',
                  label: 'Turn off CloudTrail LogFileValidation to forward raw packet payloads into CloudTrail events',
                  detail: 'CloudTrail captures full TCP packet payloads when validation is disabled.',
                },
              ]}
              correctId="b"
              explanation="Gateway Load Balancer (GWLB) acts as a bump-in-the-wire: it encapsulates original L3 packets in GENEVE (UDP 6081) with a flow cookie so inline firewalls inspect untouched source/destination 5-tuples and return packets symmetrically without SNAT. Replacing SSH bastions with SSM Session Manager (via VPC Interface Endpoints) closes port 22 entirely while logging every shell session under IAM."
            />
          ),
          notes: (
            <>
              <p>
                Evaluate both perimeter defects in the scenario: (1) existing proxies SNAT packets so the inline IDS/NGFW
                loses original client source IPs, and (2) 40 accounts expose public SSH bastion hosts on port 22.
              </p>
              <ul>
                <li>
                  <strong>(a) Fails:</strong> VPC Flow Logs are passive telemetry, not an inline blocking firewall, and
                  disabling Security Groups removes stateful port filtering at the instance boundary.
                </li>
                <li>
                  <strong>(b) Correct:</strong> VPC Ingress Routing + Gateway Load Balancer wraps packets in{' '}
                  <code>GENEVE (UDP 6081)</code> with a flow cookie so NGFWs inspect untouched 5-tuples without SNAT,
                  and AWS SSM Session Manager over PrivateLink eliminates port 22 and static SSH keys completely.
                </li>
                <li>
                  <strong>(c) Fails:</strong> An ALB terminates TCP and rewrites source IPs unless headers are parsed, and
                  moving SSH from port 22 to port 2222 with shared PEM keys is still exposed static-key SSH.
                </li>
                <li>
                  <strong>(d) Fails:</strong> CloudTrail records AWS control-plane API calls rather than TCP packet
                  payloads, and disabling <code>LogFileValidation</code> destroys SHA-256 tamper detection.
                </li>
              </ul>
              <p>
                With multi-account landing zones and perimeter inspection locked in, Topic 9.2 explores expanded fleet
                observability pipelines (OTel Tail Routers &amp; TSDB cardinality), PrivateLink/HYOK governance,
                2024–2026 SOTA, and incident postmortems.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
