import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { CloudRegionsIsolationLab } from './labs/CloudRegionsIsolationLab';

function ControlVsDataPlaneSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Separation of mutable Control Plane APIs from steady-state Data Plane forwarding via Static Stability"
    >
      <defs>
        <marker id="cpdp-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="cpdp-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top: Control Plane */}
      <rect x="14" y="10" width="812" height="84" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Control Plane (CP) — Mutable Config, Orchestration &amp; Placement
      </text>
      <text x="810" y="31" textAnchor="end" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Low QPS · Complex Workflows · Higher Fault Rate
      </text>

      {[
        { x: 30, title: 'RunInstances / ASG', sub: 'Auto Scaling & VM launch' },
        { x: 228, title: 'IAM & Policy Push', sub: 'Identity & Access roles' },
        { x: 426, title: 'EBS AttachVolume', sub: 'Elastic Block Store mount' },
        { x: 624, title: 'DNS / Route53 API', sub: 'Domain Name System edits' },
      ].map((box) => (
        <g key={box.title}>
          <rect x={box.x} y="42" width="186" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
          <text x={box.x + 93} y="59" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {box.title}
          </text>
          <text x={box.x + 93} y="74" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
            {box.sub}
          </text>
        </g>
      ))}

      {/* Isolation Wall */}
      <line x1="24" y1="120" x2="816" y2="120" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="7 4" />
      <rect x="236" y="106" width="368" height="26" rx="13" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="420" y="123" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        STATIC STABILITY WALL: DP Must Never Require CP During Failure
      </text>

      {/* Bottom: Data Plane */}
      <rect x="14" y="142" width="812" height="94" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="164" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Data Plane (DP) — High-Throughput Steady-State Packet &amp; Request Forwarding
      </text>
      <text x="810" y="164" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Millions Req/s · Minimal State · 99.999% Target
      </text>

      {[
        { x: 30, title: 'Nitro VPC Forwarding', sub: 'Virtual Private Cloud tables' },
        { x: 228, title: 'Active EBS NVMe I/O', sub: 'Attached disk block reads' },
        { x: 426, title: 'Local LB Health Checks', sub: 'Load Balancer drops dead AZ' },
        { x: 624, title: 'Pre-Warmed N+1 Fleet', sub: 'Surviving AZs absorb load' },
      ].map((box) => (
        <g key={box.title}>
          <rect x={box.x} y="176" width="186" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
          <text x={box.x + 93} y="195" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {box.title}
          </text>
          <text x={box.x + 93} y="211" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
            {box.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SharedResponsibilitySvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cloud Shared Responsibility Model dividing Provider Security OF the Cloud from Customer Security IN the Cloud"
    >
      {/* Customer Box */}
      <rect x="14" y="10" width="812" height="106" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Customer Responsibility: Security IN the Cloud (Your Data, Access &amp; Configuration)
      </text>
      <text x="810" y="32" textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        #1 Breach Cause: Misconfiguration
      </text>

      {[
        { x: 30, title: 'IAM Least Privilege', sub: 'Access Mgmt, MFA & IMDSv2' },
        { x: 228, title: 'Network & Firewalls', sub: 'Security Groups & Subnets' },
        { x: 426, title: 'Encryption & KMS Keys', sub: 'Transport Security (TLS)' },
        { x: 624, title: 'App & Guest OS (IaaS)', sub: 'OS patches & SSRF defense' },
      ].map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="44" width="186" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.2" />
          <text x={c.x + 93} y="67" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {c.title}
          </text>
          <text x={c.x + 93} y="85" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
            {c.sub}
          </text>
        </g>
      ))}

      {/* Provider Box */}
      <rect x="14" y="128" width="812" height="94" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="150" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Cloud Provider Responsibility: Security OF the Cloud (Hardware, Physical Perimeter &amp; Isolation)
      </text>

      {[
        { x: 30, title: 'Physical Datacenters', sub: 'Biometrics, guards & locks' },
        { x: 228, title: 'Hardware & Firmware', sub: 'Nitro root-of-trust & boot' },
        { x: 426, title: 'Hypervisor & VMM', sub: 'Virtual Machine Monitor' },
        { x: 624, title: 'Managed Runtimes', sub: 'OS patching in PaaS / FaaS' },
      ].map((p) => (
        <g key={p.title}>
          <rect x={p.x} y="162" width="186" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
          <text x={p.x + 93} y="182" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {p.title}
          </text>
          <text x={p.x + 93} y="198" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
            {p.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ComputeSpectrumSvg() {
  const cols = [
    {
      x: 16,
      title: 'Bare Metal',
      tone: 'var(--text)',
      soft: 'var(--bg-subtle)',
      stroke: 'var(--border-strong)',
      layers: ['Tenant App & Runtime', 'Host Linux OS + Kernel', 'Direct Physical Hardware'],
      boot: '~180 s boot · 0% hypervisor tax',
      isolation: 'Single-tenant physical server',
    },
    {
      x: 222,
      title: 'Virtual Machine (VM)',
      tone: 'var(--accent)',
      soft: 'var(--accent-soft)',
      stroke: 'var(--accent)',
      layers: ['Tenant App & Runtime', 'Guest OS + Dedicated Kernel', 'KVM / Nitro Hypervisor (EPT)'],
      boot: '10–45 s boot · ~50–150 MiB RAM',
      isolation: 'Hardware VT-x / EPT boundary',
    },
    {
      x: 428,
      title: 'Container (OCI)',
      tone: 'var(--warn)',
      soft: 'var(--warn-soft)',
      stroke: 'var(--warn)',
      layers: ['App + Libraries (OverlayFS)', 'namespaces + cgroups v2', 'Shared Host Linux Kernel'],
      boot: '~40 ms start · ~1 MiB RAM',
      isolation: 'Software syscall boundary',
    },
    {
      x: 634,
      title: 'MicroVM (Firecracker)',
      tone: 'var(--ok)',
      soft: 'var(--ok-soft)',
      stroke: 'var(--ok)',
      layers: ['App + Minimal Guest Kernel', 'Stripped Rust VMM (< 5 MiB)', 'Hardware KVM / EPT (No BIOS)'],
      boot: '~125 ms boot · < 5 MiB RAM',
      isolation: 'Hardware VM + Container density',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Compute isolation spectrum comparing Bare Metal, Virtual Machines, Containers, and Firecracker MicroVMs"
    >
      <rect x="6" y="8" width="828" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      {cols.map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="18" width="190" height="200" rx="8" fill="var(--bg-elevated)" stroke={c.stroke} strokeWidth="1.5" />
          <text x={c.x + 95} y="38" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill={c.tone}>
            {c.title}
          </text>
          {c.layers.map((layer, idx) => (
            <g key={layer}>
              <rect
                x={c.x + 12}
                y={50 + idx * 36}
                width="166"
                height="28"
                rx="5"
                fill={idx === 2 ? 'var(--bg-subtle)' : c.soft}
                stroke={c.stroke}
                strokeWidth="1"
              />
              <text
                x={c.x + 95}
                y={68 + idx * 36}
                textAnchor="middle"
                fontSize="8.8"
                fontWeight="600"
                fill="var(--text)"
              >
                {layer}
              </text>
            </g>
          ))}
          <text x={c.x + 95} y="176" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={c.tone}>
            {c.boot}
          </text>
          <text x={c.x + 95} y="196" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
            {c.isolation}
          </text>
        </g>
      ))}
    </svg>
  );
}

function NitroOffloadPrimerSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of traditional host-CPU hypervisor I/O emulation versus AWS Nitro PCIe card offload"
    >
      <rect x="8" y="8" width="402" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--warn)">
        A. Legacy Host-CPU Hypervisor (15–30% CPU Tax)
      </text>
      <rect x="24" y="44" width="370" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="209" y="64" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Tenant Virtual Machines (Guest OS + Apps)
      </text>
      <text x="209" y="80" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Loses ~20% of host CPU cores &amp; cache to I/O traps
      </text>
      <rect x="24" y="104" width="370" height="52" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="209" y="125" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Host CPU Runs Virtual NIC, Disk &amp; Firewall Software
      </text>
      <text x="209" y="142" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Every packet/disk I/O traps from VM → Host Hypervisor
      </text>
      <rect x="24" y="168" width="370" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="209" y="186" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Dumb Physical NIC + Local Disk
      </text>

      <rect x="430" y="8" width="402" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="446" y="30" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. AWS Nitro Hardware Offload (&lt; 1% Host Tax)
      </text>
      <rect x="446" y="44" width="370" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="631" y="66" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Tenant VMs Receive ~99%+ of Host CPU &amp; RAM
      </text>
      <text x="631" y="83" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Direct hardware queues via thin KVM hypervisor
      </text>
      <rect x="446" y="114" width="116" height="82" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="504" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">
        Nitro VPC Card
      </text>
      <text x="504" y="156" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Packet routing
      </text>
      <text x="504" y="170" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        &amp; Security Groups
      </text>
      <rect x="573" y="114" width="116" height="82" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="631" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Nitro EBS Card
      </text>
      <text x="631" y="156" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Network disk
      </text>
      <text x="631" y="170" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        as NVMe drive
      </text>
      <rect x="700" y="114" width="116" height="82" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="758" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Nitro Security
      </text>
      <text x="758" y="156" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Hardware Root
      </text>
      <text x="758" y="170" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        of Trust &amp; Boot
      </text>
    </svg>
  );
}

const CLOUD_INSPECT_BASH = `# 1. Verify physical AZ IDs across accounts (logical names are randomized!)
aws ec2 describe-availability-zones --region us-east-1 \\
  --query "AvailabilityZones[].{Logical:ZoneName,Physical:ZoneId,State:State}"

# 2. Enforce IMDSv2 (session token + hop limit = 1 blocks SSRF & container theft)
aws ec2 modify-instance-metadata-options --instance-id i-0abc12345 \\
  --http-tokens required --http-put-response-hop-limit 1

# 3. Inspect Container namespaces & cgroups v2 limits (shared host kernel)
lsns -p 1 && cat /sys/fs/cgroup/memory.max /sys/fs/cgroup/cpu.max

# 4. Boot a Firecracker MicroVM via minimal VMM socket (~125 ms cold start)
curl --unix-socket /tmp/firecracker.socket -X PUT http://localhost/actions \\
  -H "Content-Type: application/json" -d '{"action_type": "InstanceStart"}'`;

const CLOUD_INSPECT_STEPS = [
  {
    title: 'Align Physical Availability Zones (az-id)',
    lines: [1, 2, 3],
    tag: 'Topology',
    explanation:
      'Because us-east-1a maps to different physical datacenters across AWS accounts, query ZoneId (e.g., use1-az4) before peering latency-sensitive workloads.',
  },
  {
    title: 'Lock Down Instance Metadata Service (IMDSv2)',
    lines: [5, 6, 7],
    tag: 'Security',
    explanation:
      'Requiring session tokens (--http-tokens required) blocks Server-Side Request Forgery (SSRF) GET exploits; hop-limit 1 stops container pods from forwarding metadata requests.',
  },
  {
    title: 'Inspect Container Kernel Boundaries',
    lines: [9, 10],
    tag: 'Containers',
    explanation:
      'lsns lists Linux namespaces (visibility isolation) and /sys/fs/cgroup shows cgroups v2 CPU/memory limits—confirming containers still share one host Linux kernel.',
  },
  {
    title: 'Trigger Hardware-Isolated MicroVM Boot',
    lines: [12, 13, 14],
    tag: 'MicroVM',
    explanation:
      'Firecracker strips legacy PCI/BIOS devices and invokes KVM hardware virtualization via a single REST call, booting an isolated kernel in ~125 ms with < 5 MiB VMM memory.',
  },
];

export const controlDataPlaneSecurityAndComputeTopic: Topic = {
  id: 'control-data-plane-security-and-compute',
  number: '1.2',
  title: 'Control vs. Data Plane Isolation, Shared Security & Compute Spectrum',
  summary:
    'Decouple Control-Plane orchestration from Data-Plane traffic via Static Stability, enforce the Shared Responsibility Security Model, contrast Bare Metal, Virtual Machines, Containers, and Firecracker MicroVMs, and test fault isolation in CloudRegionsIsolationLab.',
  status: 'ready',
  sections: [
    {
      id: 'control-data-plane-static-stability-security',
      number: '1.2.1',
      title: 'Control-Plane vs. Data-Plane Isolation, Static Stability & Shared Responsibility',
      depth: 'internals',
      summary:
        'Separate mutable Control-Plane (CP) APIs from steady-state Data-Plane (DP) forwarding, derive N/(N-1) static-stability headroom, trace AZ failure evacuation without CP mutations, and apply the Shared Responsibility Security Model.',
      prerequisites: ['Section 1.1.2 (Global Topology: Regions & AZs)'],
      terms: [
        'Control Plane (CP)',
        'Data Plane (DP)',
        'Static Stability',
        'Shared Responsibility Model',
        'Instance Metadata Service (IMDSv2)',
      ],
      slides: [
        {
          id: 'control-plane-vs-data-plane',
          title: 'Control Plane (CP) vs. Data Plane (DP): Failure Isolation & Static Stability',
          subtitle:
            'Why steady-state Data-Plane (DP) traffic must keep flowing uninterrupted even when the Control-Plane (CP) API is completely unavailable',
          tag: 'Internals · Static Stability',
          fragments: 2,
          takeaway:
            'A system is Statically Stable if it survives an Availability Zone outage or Control-Plane impairment using only pre-provisioned Data-Plane state—zero RunInstances, DNS mutations, or IAM writes required.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ControlVsDataPlaneSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Complexity Asymmetry (CP vs. DP)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Control Planes</strong> run multi-step workflows (billing checks, placement scheduling,
                      certificate signing, database writes) across many dependencies. <strong>Data Planes</strong>{' '}
                      cache flattened routing/auth tables in memory so packet forwarding never touches CP databases.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Modal Dependency Trap (Cascading Failure)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>modal dependency</strong> behaves differently during crisis than steady state—such as
                      relying on an Auto Scaling Group (ASG) to launch replacement Virtual Machines (VMs) when an AZ
                      drops. Every tenant retries the CP at once, turning a 1-AZ fault into a regional outage.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Cloud providers explicitly engineer Data Planes to stay decoupled from Control Planes—for example,
                already-attached Amazon EBS volumes keep serving NVMe reads/writes and existing VPC flows keep forwarding
                even if the EC2 Control-Plane API is degraded.
              </p>
              <Callout kind="invariant" title="AWS Builders’ Library Static Stability Rule">
                Never rely on Control-Plane mutations (launching instances, attaching EBS volumes, updating Route 53
                Domain Name System (DNS) weights via API, or rotating IAM policies) on the critical path of recovering
                from an Availability Zone outage.
              </Callout>
            </>
          ),
          terms: ['Control Plane (CP)', 'Data Plane (DP)', 'Static Stability'],
          references: [
            {
              label: 'Static stability using Availability Zones',
              authors: 'Becky Weiss & Mike Furr',
              venue: 'Amazon Builders’ Library',
              year: 2019,
              note: 'Canonical blueprint for decoupling Data-Plane failover from Control-Plane APIs.',
            },
          ],
        },
        {
          id: 'static-stability-headroom-derivation',
          title: 'Static Stability Sizing: Deriving the N/(N−1) Headroom Bound',
          subtitle:
            'Why spreading across 3 Availability Zones cuts static-stability reserve overhead in half compared to 2 Availability Zones',
          tag: 'Internals · Reliability Math',
          fragments: 0,
          takeaway:
            'Surviving 1 AZ loss without Control-Plane scaling requires provisioning C = N/(N−1) × Peak Demand: 2 AZs demand 100% extra headroom (2× bill), whereas 3 AZs require only 50% extra headroom (1.5× bill).',
          visual: (
            <Derivation
              title="Pre-Provisioned Capacity Bound for Zero-CP Failover Across N AZs"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Steady-State Even Distribution Across N Availability Zones',
                  tex: 'D_{\\text{per-AZ}} = \\frac{D_{\\text{peak}}}{N}, \\qquad \\text{Provisioned per AZ} = c_{\\text{az}}',
                  note: 'Load-balancer round-robin routes peak demand D_peak evenly across N independent AZs.',
                },
                {
                  label: 'Single-AZ Failure Invariant (0 Control-Plane Scale-Out)',
                  tex: '(N - 1)\\, c_{\\text{az}} \\ge D_{\\text{peak}} \\implies c_{\\text{az}} \\ge \\frac{D_{\\text{peak}}}{N - 1}',
                  note: 'When 1 AZ vanishes, the remaining (N − 1) AZs must handle 100% of D_peak immediately via Data-Plane routing.',
                },
                {
                  label: 'Total Fleet Capacity Multiplier & Max Steady Utilization',
                  tex: 'C_{\\text{total}} = N \\cdot c_{\\text{az}} = \\frac{N}{N - 1}\\, D_{\\text{peak}}, \\qquad u_{\\max} = \\frac{N - 1}{N}',
                  note: 'Any service running above u_max = (N − 1)/N in steady state violates Static Stability and will saturate during an AZ failure.',
                },
                {
                  label: 'Worked Comparison: N = 2 AZs vs. N = 3 AZs (D_peak = 120 Nodes)',
                  tex: 'N=2: \\; C=240 \\;(+100\\%,\\; u_{\\max}=50\\%) \\quad\\text{vs.}\\quad N=3: \\; C=180 \\;(+50\\%,\\; u_{\\max}=66.7\\%)',
                  note: 'Using 3 AZs instead of 2 cuts static-stability idle reserve from 120 spare nodes down to 60 spare nodes—saving 25% of total fleet spend!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the four algebraic steps above:</strong>
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Steady-state load):</strong> With peak traffic <code>D_peak</code> split evenly
                  across <code>N</code> AZs, each AZ normally handles <code>D_peak / N</code> while provisioning{' '}
                  <code>c_az</code> units of capacity.
                </li>
                <li>
                  <strong>Step 2 (Failure constraint):</strong> When 1 AZ goes offline and the Control Plane is frozen,
                  the remaining <code>(N − 1)</code> AZs must carry <code>100%</code> of <code>D_peak</code>{' '}
                  immediately, forcing <code>c_az &gt;= D_peak / (N − 1)</code>.
                </li>
                <li>
                  <strong>Step 3 (Total capacity &amp; max utilization):</strong> Multiplying by all <code>N</code> AZs
                  gives total fleet capacity <code>C_total = [N / (N − 1)] × D_peak</code> and caps safe steady-state
                  utilization at <code>u_max = (N − 1) / N</code>.
                </li>
                <li>
                  <strong>Step 4 (2 AZs vs. 3 AZs):</strong> For <code>D_peak = 120</code> nodes, 2 AZs force you to run
                  <code>240</code> nodes (<code>+100%</code> spare reserve, 50% max utilization), whereas 3 AZs drop total
                  capacity to <code>180</code> nodes (<code>+50%</code> spare reserve, 66.7% max utilization)—saving
                  25% of total infrastructure spend.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'az-outage-static-stability-trace',
          title: 'State Trace: Reactive Auto-Scaling Collapse vs. Static-Stability Evacuation',
          subtitle:
            'Observing fleet utilization, Control-Plane queues, and Data-Plane health checks during a simultaneous AZ-a loss and Control-Plane freeze',
          tag: 'Internals · Outage Trace',
          fragments: 0,
          takeaway:
            'When AZ-a fails while the Control Plane is throttled, Data-Plane health checks drain AZ-a in seconds and shift load onto pre-warmed AZ-b/c headroom with zero Control-Plane API calls.',
          visual: (
            <StateTrace
              title="3-AZ Service (180 Pre-Warmed Nodes @ 58% Load) During AZ-a Failure + Frozen CP"
              columns={['Telemetry Field', 'Observed Value', 'Transition']}
              steps={[
                {
                  label: 'T+0s Healthy Steady State',
                  summary: '60 nodes per AZ across AZ-a, AZ-b, AZ-c; 120-node peak demand spread evenly (58% CPU/AZ).',
                  status: 'ok',
                  state: {
                    'Active AZs': 'AZ-a (60), AZ-b (60), AZ-c (60)',
                    'Per-AZ CPU Utilization': '58% (Headroom: 42% per AZ)',
                    'Regional Control Plane': 'Healthy (Idle)',
                    'Data-Plane LB Health': '180/180 Targets Passing',
                    'Client Error Rate': '0.00% (p99 = 14 ms)',
                  },
                },
                {
                  label: 'T+2s AZ-a Power & CP Freeze',
                  summary: 'Utility substation trips AZ-a; simultaneously, fleet-wide retry storms stall the regional EC2 Control Plane.',
                  status: 'fault',
                  state: {
                    'Active AZs': 'AZ-a DOWN (0), AZ-b (60), AZ-c (60)',
                    'Per-AZ CPU Utilization': '58% → spiking toward 87%',
                    'Regional Control Plane': 'DEGRADED (RunInstances 503)',
                    'Data-Plane LB Health': 'Probing AZ-a timeouts...',
                    'Client Error Rate': '2.4% (in-flight AZ-a sockets)',
                  },
                },
                {
                  label: 'T+8s Pure Data-Plane Evac',
                  summary: 'Local Load Balancer Data-Plane probes fail 3× and eject AZ-a IPs locally—requiring zero CP or DNS API calls.',
                  status: 'normal',
                  state: {
                    'Active AZs': 'AZ-b (60), AZ-c (60) [120 Nodes]',
                    'Per-AZ CPU Utilization': '87% (Absorbed within N+1)',
                    'Regional Control Plane': 'DEGRADED (Bypassed!)',
                    'Data-Plane LB Health': '120/120 Healthy in AZ-b/c',
                    'Client Error Rate': '0.05% (retries succeed)',
                  },
                },
                {
                  label: 'T+30s Statically Stable',
                  summary: 'Service runs steadily in 2 AZs below saturation while engineers repair AZ-a and CP recovers.',
                  status: 'ok',
                  state: {
                    'Active AZs': 'AZ-b (60), AZ-c (60) [120 Nodes]',
                    'Per-AZ CPU Utilization': '87% (Steady, No OOM / GC)',
                    'Regional Control Plane': 'Still Recovering (Irrelevant)',
                    'Data-Plane LB Health': '120/120 Healthy (Static Routes)',
                    'Client Error Rate': '0.00% (p99 = 16 ms)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Step-by-step walkthrough of the outage trace above:</strong>
              </p>
              <ul>
                <li>
                  <strong>T+0s (Healthy baseline):</strong> 180 pre-warmed nodes (60 per AZ) sit at 58% utilization—well
                  below the <code>66.7%</code> 3-AZ Static Stability limit.
                </li>
                <li>
                  <strong>T+2s (Dual fault):</strong> AZ-a loses utility power at the exact moment fleet-wide retry
                  storms overwhelm the regional EC2 Control Plane (<code>RunInstances</code> returns 503). Any architecture
                  depending on Auto Scaling to boot replacement VMs is now stranded.
                </li>
                <li>
                  <strong>T+8s &amp; T+30s (Pure Data-Plane recovery):</strong> Local Load Balancer health checks mark
                  AZ-a unreachable and drain traffic onto the surviving 120 nodes in AZ-b and AZ-c. Utilization rises to{' '}
                  <code>87%</code>—high, yet safely below 100%—with zero Control-Plane API calls.
                </li>
              </ul>
              <Callout kind="pitfall" title="The 92% Utilization Collapse">
                Contrast Step 3 with a tightly packed <code>92%</code> fleet: losing 1 AZ sends AZ-b and AZ-c to{' '}
                <code>138%</code> offered load, queues overflow, health checks time out, and the Load Balancer marks{' '}
                <em>all three AZs</em> unhealthy!
              </Callout>
            </>
          ),
        },
        {
          id: 'shared-responsibility-security-model',
          title: 'Shared Responsibility Model (SRM) & Common Cloud Breach Vectors',
          subtitle: 'Provider Security OF the Cloud vs. Customer Security IN the Cloud across IAM and IMDSv2',
          tag: 'Internals · Security Boundary',
          fragments: 2,
          takeaway:
            'Under the Shared Responsibility Model (SRM), providers secure racks, fiber, and the Nitro/KVM hypervisor; customers own IAM least privilege, Security Groups, KMS keys, and IMDSv2.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SharedResponsibilitySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. SRM Boundary Across IaaS → SaaS</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Under the <strong>Shared Responsibility Model (SRM)</strong>, in <strong>IaaS</strong> you patch
                      the guest Linux kernel and configure Security Groups. In <strong>PaaS/FaaS</strong>, the provider
                      patches the OS—but <strong>Identity and Access Management (IAM)</strong> permissions,{' '}
                      <strong>Key Management Service (KMS)</strong> encryption, and public bucket ACLs remain 100% yours.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Case Study: SSRF + IMDSv1 Credential Theft
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In the 2019 Capital One breach, an attacker exploited a Server-Side Request Forgery (
                      <strong>SSRF</strong>) bug to query <code>169.254.169.254</code> (Instance Metadata Service v1,{' '}
                      <strong>IMDSv1</strong>) and steal an over-privileged IAM role. <strong>IMDSv2</strong> stops this
                      by requiring a <code>PUT</code> session token and <code>hop-limit=1</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Reading the Shared Responsibility Model (SRM) diagram above:</strong> The bottom green layer is
                <em>Security OF the Cloud</em> (physical biometrics, guards, Nitro hardware root-of-trust, and the KVM
                hypervisor managed by the cloud provider). The top blue layer is <em>Security IN the Cloud</em>—over 95%
                of cloud data breaches occur here through customer misconfiguration rather than hypervisor escapes.
              </p>
              <ul>
                <li>
                  <strong>Over-Permissive IAM Roles:</strong> Wildcards (<code>s3:*</code> on <code>*</code>) turn a
                  single compromised container or SSRF bug into full data exfiltration.
                </li>
                <li>
                  <strong>Defense-in-Depth Checklist:</strong> Enforce <code>IMDSv2</code> (
                  <code>http-tokens=required</code>), block public S3 access at the Organization level, isolate workloads
                  in private VPC subnets, and audit IAM policies continuously (Chapters 8–9).
                </li>
              </ul>
            </>
          ),
          terms: ['Shared Responsibility Model (SRM)', 'Instance Metadata Service (IMDSv2)'],
          references: [
            {
              label: 'AWS Shared Responsibility Model',
              authors: 'Amazon Web Services',
              venue: 'AWS Cloud Security Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-static-stability-and-security',
          title: 'Diagnostic Check: Static Stability & Shared Responsibility',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          takeaway:
            '3-AZ static stability requires steady-state utilization <= 66.7% (50% headroom) plus Data-Plane-only failover; Shared Responsibility leaves IAM and IMDSv2 configuration with the customer.',
          visual: (
            <CheckQuestion
              scenario="A payments API handles a peak of 100k RPS distributed across 2 Availability Zones (AZ-a and AZ-b) at 85% CPU utilization each, relying on an Auto Scaling Group (ASG) to boot new EC2 instances if one AZ drops. Additionally, its web proxies run IMDSv1 with a wildcard s3:* IAM role."
              prompt="Which pair of fixes makes the service Statically Stable against a single-AZ + Control-Plane outage AND closes the SSRF credential-theft vector?"
              options={[
                {
                  id: 'a',
                  label: 'Spread across 3 AZs at ≤ 66.7% steady-state CPU with local DP health checks + enforce IMDSv2 and least-privilege IAM',
                  detail: '3-AZ N/(N−1) = 1.5× capacity absorbs 1 AZ loss with 0 CP calls; IMDSv2 PUT tokens stop SSRF theft.',
                },
                {
                  id: 'b',
                  label: 'Keep 2 AZs at 85% CPU, shorten the ASG cooldown to 10 seconds, and rely on AWS Nitro to block SSRF',
                  detail: 'Faster ASG polling avoids needing spare headroom and Nitro filters HTTP application payloads.',
                },
                {
                  id: 'c',
                  label: 'Add a 3rd AZ running at 90% CPU and enable Route 53 API failover scripts inside the EC2 instance',
                  detail: 'Dynamic DNS API calls during outages replace local health checks with zero idle headroom.',
                },
                {
                  id: 'd',
                  label: 'Move from EC2 to RDS PaaS so AWS assumes 100% responsibility for application IAM roles and SSRF',
                  detail: 'PaaS shifts customer IAM and application security boundaries entirely onto the cloud provider.',
                },
              ]}
              correctId="a"
              explanation="At 85% utilization across 2 AZs, losing 1 AZ sends surviving nodes to 170% load—guaranteed saturation—and calling ASG RunInstances creates a modal Control-Plane dependency. Moving to 3 AZs at ≤ 66.7% steady-state load (50% headroom) allows surviving 2 AZs to run at ≤ 100% via Data-Plane health checks alone, while enforcing IMDSv2 + least-privilege IAM fulfills the customer's Security IN the Cloud obligations."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Step-by-step check against Static Stability and SRM:</strong>
              </p>
              <ul>
                <li>
                  <strong>Why Option A works:</strong> With <code>N = 3</code> AZs, the static-stability ceiling is{' '}
                  <code>u_max = (3 − 1) / 3 = 66.7%</code>. If one AZ fails while the Control Plane is down, Data-Plane
                  health checks eject the dead AZ and the surviving 2 AZs run cleanly at{' '}
                  <code>66.7% × 1.5 = 100%</code> without launching a single new instance. Meanwhile, enforcing IMDSv2
                  (<code>PUT</code> session tokens) and least-privilege IAM fulfills your SRM duties.
                </li>
                <li>
                  <strong>Why Options B, C, and D fail:</strong> Two AZs at 85% CPU jump to 170% load on 1-AZ loss and
                  Nitro does not inspect Layer-7 SSRF URLs (B); 3 AZs at 90% jump to 135% load and calling Route 53 APIs
                  reintroduces a Control-Plane dependency (C); and PaaS RDS never covers your web application’s IAM role
                  or SSRF bugs (D).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'compute-isolation-spectrum-sota-and-lab',
      number: '1.2.2',
      title: 'Compute Isolation Spectrum (Bare Metal, VMs, Containers, MicroVMs), SOTA & Lab',
      depth: 'sota',
      summary:
        'Compare Bare Metal, Virtual Machines (KVM + EPT), Linux Containers (namespaces, cgroups v2, seccomp), and Firecracker MicroVMs; inspect isolation boundaries via CLI; survey 2024–2026 Confidential Computing & Edge Isolate SOTA; and run CloudRegionsIsolationLab.',
      prerequisites: ['Section 1.2.1 (Control vs. Data Plane & Shared Responsibility)'],
      terms: [
        'Virtual Machine (VM)',
        'Linux Container (OCI)',
        'Firecracker MicroVM',
        'Confidential Computing (TEE)',
      ],
      slides: [
        {
          id: 'compute-isolation-spectrum',
          title: 'The Compute Spectrum: Bare Metal vs. VMs vs. Containers vs. MicroVMs',
          subtitle: 'Comparing hardware KVM/EPT isolation, shared-kernel OCI containers, and Firecracker MicroVMs',
          tag: 'Internals · Compute Isolation',
          fragments: 2,
          takeaway:
            'Containers share one host Linux kernel (fast ~40 ms start, weak multi-tenant isolation), VMs add hardware KVM/EPT isolation (~10–45 s boot), and Firecracker MicroVMs deliver KVM isolation in ~125 ms and < 5 MiB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ComputeSpectrumSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why Standard Containers Are Not Multi-Tenant Sandboxes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Open Container Initiative (<strong>OCI</strong>) containers use Linux <code>namespaces</code>{' '}
                      (visibility) and <code>cgroups v2</code> (CPU/RAM limits) on a <strong>shared host kernel</strong>.
                      Exposing 300+ Linux syscalls means one kernel Common Vulnerabilities and Exposures (
                      <strong>CVE</strong>) breaks cross-tenant isolation.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Firecracker MicroVMs: Stripped VMM Over KVM
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Built in Rust (~50k lines vs. QEMU&apos;s 1.4M+ lines), <strong>Firecracker</strong> deletes BIOS,
                      USB, and legacy Peripheral Component Interconnect (PCI) devices, keeping only{' '}
                      <code>virtio-net</code>, <code>virtio-block</code>, and serial—booting hardware-isolated KVM
                      guests in <strong>~125 ms</strong> at <strong>&lt; 5 MiB</strong> overhead.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Choosing a compute primitive balances three axes: <strong>hardware access</strong>,{' '}
                <strong>tenant isolation</strong>, and <strong>startup/packing density</strong>:
              </p>
              <ul>
                <li>
                  <strong>Bare Metal:</strong> Direct Non-Uniform Memory Access (NUMA) and GPU NVLink topology, zero
                  hypervisor layer, licensing tied to physical sockets, minutes to provision/wipe.
                </li>
                <li>
                  <strong>Full Virtual Machines (EC2 / GCE):</strong> Complete independent OS/kernel via Intel{' '}
                  <code>VT-x</code> / AMD-V and Extended Page Tables (<code>EPT</code>), plus AWS Nitro hardware
                  offload (Ch 2) reclaiming ~99%+ host CPU for guests.
                </li>
                <li>
                  <strong>Containers + MicroVMs in Production:</strong> Inside one trusted tenant (your Kubernetes
                  cluster), standard OCI containers pack densely with 40 ms startup. Across untrusted tenants (AWS
                  Lambda, AWS Fargate, GitHub Codespaces, Fly.io), Firecracker MicroVMs wrap every workload in its own
                  hardware VM boundary!
                </li>
              </ul>
            </>
          ),
          terms: ['Virtual Machine (VM)', 'Linux Container (OCI)', 'Firecracker MicroVM'],
          references: [
            {
              label: 'Firecracker: Lightweight Virtualization for Serverless Applications',
              authors: 'Agache et al., Amazon Web Services',
              venue: 'USENIX NSDI',
              year: 2020,
              note: 'Achieved < 125 ms cold boot and < 5 MiB memory overhead per KVM MicroVM.',
            },
            {
              label: 'Xen and the Art of Virtualization',
              authors: 'Barham et al.',
              venue: 'ACM SOSP',
              year: 2003,
            },
          ],
        },
        {
          id: 'nitro-virtualization-offload-primer',
          title: 'First Principles: Nitro Virtualization Offload & Eliminating Host CPU Tax',
          subtitle: 'Why hyperscalers move virtual networking, storage, and root-of-trust onto PCIe offload cards',
          tag: 'Internals · Virtualization Offload',
          fragments: 2,
          takeaway:
            'Traditional hypervisors spend 15–30% of host CPU emulating virtual NICs and disks; AWS Nitro offloads VPC, EBS, and security onto dedicated PCIe cards so guests reclaim ~99%+ of host compute.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <NitroOffloadPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why Legacy Hypervisors Tax Host Cores
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Even when CPU instructions run natively on Intel VT-x/AMD-V, a software{' '}
                      <strong>Virtual Machine Monitor (VMM)</strong> on the host CPU still intercepts network packets and
                      disk I/O to enforce VPC firewalling and encryption—stealing 15–30% of cores and causing noisy-neighbor
                      cache jitter.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Dedicated PCIe Cards (AWS Nitro Model)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>AWS Nitro</strong> moves VPC packet routing, Elastic Block Store (<strong>EBS</strong>)
                      network disks, and motherboard security verification onto independent <strong>PCIe</strong>{' '}
                      (Peripheral Component Interconnect Express) offload chips. The host hypervisor stays under 1% CPU,
                      giving even multi-tenant VMs near-bare-metal speed (explored down to IOMMU &amp; Geneve in Ch 2).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the left vs. right side of the diagram above:</strong>
              </p>
              <ul>
                <li>
                  <strong>Panel A (Legacy Host-CPU Hypervisor):</strong> Every time a tenant VM sends a network packet
                  or writes a disk block, execution traps out of the guest into host hypervisor software running on the
                  same physical CPU sockets. One packet-flooding neighbor burns host CPU cycles and L3 cache lines
                  belonging to every VM on that server.
                </li>
                <li>
                  <strong>Panel B (AWS Nitro Hardware Offload):</strong> Dedicated PCIe cards sit alongside the CPU: the
                  <em>Nitro VPC Card</em> handles virtual subnet routing and Security Groups, the <em>Nitro EBS Card</em>{' '}
                  presents remote replicated disks as standard local NVMe drives, and the <em>Nitro Security Chip</em>{' '}
                  locks firmware boot. Chapter 2 unpacks the exact SR-IOV, IOMMU, and Geneve wire mechanics underneath.
                </li>
              </ul>
            </>
          ),
          terms: ['AWS Nitro System', 'Hypervisor Tax'],
        },
        {
          id: 'compute-overhead-benchmarks',
          title: 'Compute Startup Latency & Memory Overhead Comparison',
          subtitle:
            'Quantifying orders-of-magnitude differences across Bare Metal, Cloud VMs, MicroVMs, and Linux Containers',
          tag: 'Internals · Quantitative Bounds',
          fragments: 2,
          takeaway:
            'Firecracker MicroVMs close the 140× cold-boot gap between Cloud VMs (18,000 ms) and Containers (40 ms) while preserving hardware-enforced EPT isolation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Typical Cold-Boot / Startup Latency (ms) Across Compute Tiers"
                defaultScale="log"
                items={[
                  { label: 'Linux Container (OCI)', sublabel: 'cgroups v2 + namespaces · ~1 MiB overhead', value: 40, displayValue: '40 ms', tone: 'warn' },
                  { label: 'Firecracker MicroVM', sublabel: 'Rust VMM + KVM EPT · < 5 MiB overhead', value: 125, displayValue: '125 ms', tone: 'ok' },
                  { label: 'Cloud VM (Nitro / KVM)', sublabel: 'Full guest OS + PCI devices · ~80 MiB overhead', value: 18000, displayValue: '18,000 ms', tone: 'accent' },
                  { label: 'Bare Metal Server', sublabel: 'BIOS POST + network boot + firmware wipe', value: 180000, displayValue: '180,000 ms', tone: 'purple' },
                ]}
                footnote="Log₁₀ scale highlights the 3-order-of-magnitude span from containers/MicroVMs (40–125 ms) to full VMs (18 s) and Bare Metal (3 min)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Packing Density Math (64 GiB Host)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      At <code>~5 MiB</code> Virtual Machine Monitor (VMM) memory overhead per MicroVM, one{' '}
                      <code>64 GiB</code> host can pack thousands of concurrent Firecracker sandboxes—whereas{' '}
                      <code>100 MiB</code> legacy QEMU VMs burn gigabytes before running a single app byte.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. VM Memory Snapshots (Ch 6 Preview)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Pairing Firecracker MicroVMs with copy-on-write memory snapshots (e.g., AWS Lambda SnapStart)
                      restores pre-initialized JVM/Python runtimes in tens of milliseconds without weakening KVM
                      isolation.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the log-scale benchmark chart and cards above:</strong>
              </p>
              <ul>
                <li>
                  <strong>Three orders of magnitude in startup time:</strong> Notice the <code>Log₁₀</code> axis—Linux
                  containers (<code>40 ms</code>) and Firecracker MicroVMs (<code>125 ms</code>) boot 140–450× faster
                  than full Cloud VMs (<code>18,000 ms</code>) and over 1,400× faster than Bare Metal BIOS/PXE wipes (
                  <code>180,000 ms</code>).
                </li>
                <li>
                  <strong>Why VMM memory overhead drives serverless packing:</strong> On a <code>64 GiB</code> physical
                  host, reserving <code>100 MiB</code> per full QEMU VMM wastes gigabytes on idle emulator state before
                  application code even loads. Firecracker’s stripped <code>&lt; 5 MiB</code> footprint unlocks
                  thousands of concurrent KVM-isolated sandboxes per server—and pairing those MicroVMs with VM memory
                  snapshots (Chapter 6) cuts runtime initialization down to tens of milliseconds.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'compute-cli-and-security-walkthrough',
          title: 'Production Command-Line Walkthrough: Physical AZs, IMDSv2, cgroups v2 & Firecracker',
          subtitle:
            'Inspecting physical ZoneIds, locking metadata tokens, checking container kernel cgroups, and starting a MicroVM',
          tag: 'Internals · CLI Inspection',
          fragments: 0,
          takeaway:
            'Use ZoneId for cross-account AZ alignment, enforce IMDSv2 hop-limit=1 against SSRF, inspect /sys/fs/cgroup for container quotas, and launch Firecracker over a local Unix VMM socket.',
          visual: (
            <CodeWalkthrough
              title="Cloud Foundations CLI & Isolation Verification"
              filename="cloud-inspect.sh"
              language="bash"
              code={CLOUD_INSPECT_BASH}
              steps={CLOUD_INSPECT_STEPS}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through each of the four production verification commands above:</strong>
              </p>
              <ol>
                <li>
                  <strong>Lines 1–3 (<code>describe-availability-zones</code>):</strong> Maps your account’s randomized
                  logical AZ names (<code>ZoneName</code>) to canonical physical buildings (<code>ZoneId</code>, e.g.,{' '}
                  <code>use1-az4</code>) so cross-account VPC links stay in the same physical facility.
                </li>
                <li>
                  <strong>Lines 5–7 (<code>modify-instance-metadata-options</code>):</strong> Enforces{' '}
                  <code>IMDSv2</code> session tokens and sets <code>hop-limit = 1</code> so containers inside a VM
                  cannot steal IAM credentials via SSRF.
                </li>
                <li>
                  <strong>Lines 9–10 (<code>lsns</code> &amp; <code>/sys/fs/cgroup</code>):</strong> Proves containers are
                  isolated only by kernel namespaces and cgroups v2 quotas while sharing one host Linux kernel.
                </li>
                <li>
                  <strong>Lines 12–14 (Firecracker Unix socket):</strong> Triggers a hardware-isolated KVM MicroVM boot
                  without BIOS or legacy PCI overhead in ~125 ms.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sota-cloud-foundations-frontier',
          title: 'State of the Art (2024–2026): Confidential Computing, Edge Isolates & Roadmap',
          subtitle:
            'Hardware-encrypted Trusted Execution Environments (TEEs), sub-millisecond V8/WebAssembly (Wasm) edge sandboxes, and Chapters 2–10',
          tag: 'SOTA · Frontier & Roadmap',
          fragments: 3,
          takeaway:
            'Modern cloud foundations extend isolation downward into encrypted RAM (SEV-SNP/TDX TEEs), outward into V8/Wasm edge isolates (< 5 ms), and onto dedicated PCIe Nitro DPUs (Ch 2).',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Confidential Computing (TEEs)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>AMD SEV-SNP</strong> (Secure Encrypted Virtualization) and <strong>AWS Nitro Enclaves</strong>{' '}
                    encrypt guest Random-Access Memory (RAM) with Central Processing Unit (CPU)-bound keys so even a
                    compromised host hypervisor or cloud operator cannot read plaintext secrets—verified via cryptographic
                    remote attestation.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Edge V8 &amp; Wasm Isolates (Ch 6)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Platforms like Cloudflare Workers execute multi-tenant JavaScript and WebAssembly (
                    <strong>Wasm</strong>) inside V8 memory-safe isolates at <strong>&lt; 5 ms</strong> cold start
                    across 300+ global Edge POPs—trading arbitrary Linux binaries for extreme density.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Nitro DPUs &amp; Chapters 2–10
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Chapter 2 dives into <strong>AWS Nitro</strong> Peripheral Component Interconnect Express (
                    <strong>PCIe</strong>) Data Processing Units (<strong>DPUs</strong>) and VPC Geneve overlays,
                    followed by Storage (Ch 3), Managed DBaaS (Ch 4), LB/CDN/Mesh (Ch 5), Serverless/GPU (Ch 6),
                    Kubernetes (Ch 7), IaC/IAM (Ch 8), Landing Zones &amp; Fleet Observability (Ch 9), and FinOps/DR
                    (Ch 10).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Confidential Computing closes the final trust gap in the Shared Responsibility Model: cryptographic
              attestation lets regulated financial, healthcare, and AI-inference workloads prove that not even the
              cloud provider&apos;s host software can inspect in-memory keys or training data.
            </p>
          ),
          terms: ['Confidential Computing (TEE)'],
          references: [
            {
              label: 'AMD SEV-SNP: Strengthening VM Isolation with Integrity Protection and More',
              authors: 'Kaplan et al., AMD',
              venue: 'AMD Whitepaper',
              year: 2020,
            },
          ],
        },
        {
          id: 'cloud-regions-isolation-lab',
          title: 'Interactive Lab: Cloud Topology, Static Stability & Compute Isolation',
          subtitle:
            'Predict at Step 0 before tracing AZ power loss, frozen Control Planes, cross-Region WAN stalls, and multi-tenant container escapes',
          tag: 'Interactive Lab · Foundations',
          fragments: 0,
          takeaway:
            'Verify static stability by pre-provisioning N/(N−1) Data-Plane capacity, keep synchronous quorum within < 2 ms intra-Region AZs, and isolate untrusted tenants with KVM/Firecracker MicroVMs.',
          visual: <CloudRegionsIsolationLab />,
          notes: (
            <>
              <p>
                Work through all four scenarios starting at <strong>Step 0 (Inspect &amp; Predict)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Reactive Scale-Out Trap:</strong> Watch 92%-utilized AZs collapse when AZ-a fails and
                  Auto Scaling retries collide with a degraded Control Plane.
                </li>
                <li>
                  <strong>Static Stability (N+1):</strong> Observe Data-Plane health checks draining AZ-a into
                  58%-utilized AZ-b/c with zero Control-Plane API calls.
                </li>
                <li>
                  <strong>Cross-Region Sync Trap:</strong> Compare 1.4 ms metro dark fiber against an 82 ms transatlantic
                  WAN consensus bottleneck.
                </li>
                <li>
                  <strong>Multi-Tenant Sandbox:</strong> Contrast shared-kernel container syscall exposure against
                  Firecracker KVM MicroVMs (&lt; 5 MiB, ~125 ms boot).
                </li>
              </ol>
            </>
          ),
          terms: ['Static Stability', 'Availability Zone (AZ)', 'Firecracker MicroVM'],
        },
        {
          id: 'check-compute-spectrum-and-synthesis',
          title: 'Diagnostic Check: Compute Isolation Spectrum & Chapter Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.2',
          takeaway:
            'Firecracker MicroVMs combine hardware KVM/EPT multi-tenant isolation with < 5 MiB memory overhead and ~125 ms cold boots, bridging VM security and container speed.',
          visual: (
            <CheckQuestion
              scenario="You are designing a multi-tenant AI code-execution platform that runs arbitrary, untrusted Python scripts uploaded by external users across 3 Availability Zones. The platform needs < 200 ms cold starts, thousands of concurrent sandboxes per 64 GiB host, and strict protection against Linux kernel privilege-escalation exploits."
              prompt="Which compute primitive satisfies both the < 200 ms density target AND hardware-enforced multi-tenant isolation?"
              options={[
                {
                  id: 'a',
                  label: 'Standard Linux OCI containers (namespaces + cgroups v2) directly on a shared host kernel',
                  detail: 'Namespaces prevent a compromised kernel syscall from reaching peer tenant memory.',
                },
                {
                  id: 'b',
                  label: 'Dedicated Bare Metal servers rebooted via PXE between every user script invocation',
                  detail: 'PXE firmware wipes complete in under 150 ms with high packing density per host.',
                },
                {
                  id: 'c',
                  label: 'Firecracker KVM MicroVMs (< 5 MiB VMM overhead, ~125 ms cold boot, hardware EPT isolation)',
                  detail: 'Stripped Rust VMM gives each sandbox its own kernel and KVM hardware boundary at high density.',
                },
                {
                  id: 'd',
                  label: 'Traditional full QEMU/ACPI Virtual Machines with 150 MiB VMM overhead and 25-second OS boot',
                  detail: 'Legacy PCI emulation boots in < 200 ms and packs thousands of VMs into 64 GiB RAM.',
                },
              ]}
              correctId="c"
              explanation="Standard OCI containers share one host Linux kernel (~300+ syscalls), leaving peer tenants vulnerable to Ring-0 kernel CVEs; Bare Metal (~3 min reboot) and full QEMU VMs (~10–45 s boot, heavy memory overhead) miss the < 200 ms cold-start and packing targets. Firecracker MicroVMs strip legacy PCI/BIOS devices to achieve ~125 ms boots and < 5 MiB overhead while retaining hardware KVM/EPT isolation."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through why Option C hits both requirements and why the other three miss:</strong>
              </p>
              <ul>
                <li>
                  <strong>Why Option C works:</strong> Firecracker MicroVMs strip legacy BIOS/PCI emulation to boot in
                  ~125 ms (&lt; 200 ms target) at &lt; 5 MiB VMM overhead (packing thousands on 64 GiB RAM) while giving
                  every untrusted user script its own guest kernel and hardware KVM/EPT memory isolation.
                </li>
                <li>
                  <strong>Why Options A, B, and D fail:</strong> Standard OCI containers (A) share one host kernel, so a
                  single syscall CVE breaks cross-tenant isolation; Bare Metal PXE reboots (B) take minutes (~180,000 ms)
                  not milliseconds; and full QEMU/ACPI VMs (D) take 10–45 seconds to boot and burn ~100–150 MiB VMM RAM
                  per instance.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
