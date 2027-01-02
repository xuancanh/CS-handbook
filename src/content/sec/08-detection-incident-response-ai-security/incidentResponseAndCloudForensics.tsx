import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function OrderOfVolatilitySvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="RFC 3227 Order of Volatility collecting shortest-lived evidence first: CPU registers and cache, RAM, open file descriptors and network sockets, /proc/pid/exe deleted links, then persistent disks and remote WORM cloud logs"
    >
      <defs>
        <marker id="rfc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.4" fontWeight="700" fill="var(--text)">
        RFC 3227 Collection Order: Most Fragile First (Left) -&gt; Longest-Lived Last (Right)
      </text>

      {/* 5 tiers */}
      <rect x="24" y="48" width="140" height="106" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="94" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        1. CPU / Cache
      </text>
      <text x="94" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Registers, L1/L2
      </text>
      <text x="94" y="110" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Gone in ns–ms on
      </text>
      <text x="94" y="124" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        context switch
      </text>
      <text x="94" y="143" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Collect FIRST
      </text>

      <line x1="164" y1="101" x2="184" y2="101" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#rfc-arr)" />

      <rect x="188" y="48" width="140" height="106" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="258" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        2. Physical RAM
      </text>
      <text x="258" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        AVML / LiME dump
      </text>
      <text x="258" y="110" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Heap keys, memfd
      </text>
      <text x="258" y="124" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        &amp; plaintext configs
      </text>
      <text x="258" y="143" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Zeroed on reboot
      </text>

      <line x1="328" y1="101" x2="348" y2="101" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#rfc-arr)" />

      <rect x="352" y="48" width="140" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="422" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        3. FDs &amp; Sockets
      </text>
      <text x="422" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        lsof · ss -tunap
      </text>
      <text x="422" y="110" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Live C2 IP/port,
      </text>
      <text x="422" y="124" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        pipes &amp; handles
      </text>
      <text x="422" y="143" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Lost on close
      </text>

      <line x1="492" y1="101" x2="512" y2="101" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#rfc-arr)" />

      <rect x="516" y="48" width="140" height="106" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="586" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        4. /proc/&lt;pid&gt;/exe
      </text>
      <text x="586" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        (deleted) inode
      </text>
      <text x="586" y="110" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Unlinked binary
      </text>
      <text x="586" y="124" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        &amp; environ secrets
      </text>
      <text x="586" y="143" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Lost on kill -9
      </text>

      <line x1="656" y1="101" x2="676" y2="101" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#rfc-arr)" />

      <rect x="680" y="48" width="136" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="748" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        5. Disk &amp; Logs
      </text>
      <text x="748" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        EBS · CloudTrail
      </text>
      <text x="748" y="110" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Block snapshots
      </text>
      <text x="748" y="124" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        &amp; WORM archives
      </text>
      <text x="748" y="143" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Days to years
      </text>

      {/* Why pulling power plug fails */}
      <rect x="24" y="170" width="792" height="50" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="40" y="191" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Why Pulling the Power Plug Destroys Fileless Malware:
      </text>
      <text x="40" y="209" fontSize="9.1" fill="var(--text)">
        DRAM loses charge in seconds without power — instantly erasing memfd payloads, decrypted TLS/SSH keys, open C2 sockets, and /proc/&lt;pid&gt;/exe inodes.
      </text>
    </svg>
  );
}

const PICERL_PITFALLS = [
  { phase: '1. Preparation', doThis: 'Set up eBPF sensors, cross-account WORM forensic S3 bucket, break-glass admin role, and tested runbooks.', pitfall: 'Waiting until 3 AM to discover logs expired after 7 days or forensic bucket permissions fail.' },
  { phase: '2. Identification', doThis: 'Confirm the alert is real, name one Incident Commander, open an append-only timeline, and assign severity.', pitfall: 'Five engineers silently poking the same host without coordinating — polluting timestamps.' },
  { phase: '3. Containment', doThis: 'Apply deny-all NetworkPolicy / quarantine Security Group while keeping the workload powered on for RAM capture.', pitfall: 'Rebooting, deleting pods, or pulling the power plug before capturing volatile memory.' },
  { phase: '4. Eradication', doThis: 'Patch the root-cause vulnerability, remove cron/systemd/SSH persistence, and rotate every exposed key/token.', pitfall: 'Killing the malware PID while leaving the attacker’s SSH key or OAuth refresh token alive.' },
  { phase: '5. Recovery', doThis: 'Rebuild fresh compute from verified SLSA gold images (cryptographically attested builds) and monitor extra closely.', pitfall: 'Restoring full OS disk images from compromised servers straight back into production.' },
  { phase: '6. Lessons Learned', doThis: 'Run a blameless postmortem within days: close detection gaps, enforce least-privilege guardrails, assign owners.', pitfall: 'Blaming the on-call engineer instead of fixing the missing egress rule or noisy alert.' },
];

export const incidentResponseAndCloudForensicsTopic: Topic = {
  id: 'incident-response-and-cloud-forensics',
  number: '11.2',
  title: 'Incident Response (PICERL) & Cloud Forensics',
  summary:
    'Execute structured incident response using the six-phase PICERL lifecycle, preserve fragile volatile evidence following the RFC 3227 Order of Volatility, and sequence cloud containment, forensic snapshots, and credential revocation without tipping off or blind-rebuilding.',
  status: 'ready',
  sections: [
    {
      id: 'picerl-volatility-and-cloud-containment',
      number: '11.2.1',
      title: 'PICERL Lifecycle, Order of Volatility & Cloud Containment Sequence',
      depth: 'mechanism',
      summary:
        'Trace every PICERL phase across a live cloud compromise and enforce forensic preservation before eradication or instance termination.',
      terms: [
        'PICERL',
        'Order of Volatility (RFC 3227)',
        'AVML / LiME',
        'Forensic EBS Snapshot',
        'STS Session Revocation',
        'Blameless Postmortem',
      ],
      slides: [
        {
          id: 'picerl-lifecycle-state-trace',
          title: 'The PICERL Incident Response Lifecycle',
          subtitle: 'Disciplined state transitions from pre-incident readiness through blameless postmortem',
          tag: 'Concept · Incident Response',
          fragments: 2,
          takeaway:
            'PICERL (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned) prevents panic-driven remediation from destroying forensic evidence or leaving attacker persistence behind.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="PICERL Lifecycle State Transitions During a Cloud Node Compromise"
                  columns={['Dimension', 'Current State', 'Transition']}
                  steps={[
                    {
                      label: 'Preparation',
                      summary: 'Deploy eBPF telemetry, immutable CloudTrail/K8s audit logs, a Write-Once-Read-Many (WORM) forensic S3 bucket, and pre-tested IR runbooks.',
                      status: 'ok',
                      state: {
                        'IR Phase': '1. Preparation (Pre-Incident)',
                        'Host / Pod State': 'Immutable images + Falco eBPF active',
                        'IAM & Secrets': 'Short-lived STS roles; break-glass tested',
                        'Evidence Store': 'Cross-account WORM forensic S3 bucket ready',
                      },
                    },
                    {
                      label: 'Identification',
                      summary: 'Triage Falco memfd_create + outbound C2 alert; confirm unauthorized access and establish incident severity + Incident Commander.',
                      status: 'fault',
                      state: {
                        'IR Phase': '2. Identification (Detection & Triage)',
                        'Host / Pod State': 'Pod compromised; fileless ELF in RAM',
                        'IAM & Secrets': 'Pod IAM role queried IMDSv2 -> STS creds',
                        'Evidence Store': 'Alert timeline & CloudTrail correlated',
                      },
                    },
                    {
                      label: 'Containment',
                      summary: 'Quarantine network egress without rebooting; capture RAM via Acquire Volatile Memory for Linux (AVML), /proc/<pid>/exe, and tagged Elastic Block Store (EBS) snapshots.',
                      status: 'normal',
                      state: {
                        'IR Phase': '3. Containment (Isolate + Preserve)',
                        'Host / Pod State': 'Deny-all Security Group / NetPolicy; still up',
                        'IAM & Secrets': 'STS sessions revoked after egress cut',
                        'Evidence Store': 'AVML RAM dump + tagged EBS snap archived',
                      },
                    },
                    {
                      label: 'Eradication',
                      summary: 'Remove attacker persistence, rotate exposed credentials/keys, and patch the root-cause vulnerability in source and CI.',
                      status: 'normal',
                      state: {
                        'IR Phase': '4. Eradication (Evict & Patch)',
                        'Host / Pod State': 'Compromised host terminated after capture',
                        'IAM & Secrets': 'All leaked tokens/keys rotated & verified',
                        'Evidence Store': 'Malware binary & root-cause CVE confirmed',
                      },
                    },
                    {
                      label: 'Recovery',
                      summary: 'Rebuild clean workloads from verified SLSA provenance images and monitor elevated telemetry during controlled traffic return.',
                      status: 'ok',
                      state: {
                        'IR Phase': '5. Recovery (Clean Rebuild)',
                        'Host / Pod State': 'Fresh node from SLSA L3 verified image',
                        'IAM & Secrets': 'Least-privilege scoped STS roles active',
                        'Evidence Store': 'Enhanced Falco rules watching re-entry',
                      },
                    },
                    {
                      label: 'Lessons Learned',
                      summary: 'Publish blameless postmortem within days: close detection gaps, automate containment guardrails, and update threat models.',
                      status: 'ok',
                      state: {
                        'IR Phase': '6. Lessons Learned (Blameless Postmortem)',
                        'Host / Pod State': 'Egress NetworkPolicy enforced by default',
                        'IAM & Secrets': 'IMDS hop limit = 1 + stricter IAM SCP',
                        'Evidence Store': 'Action items tracked with owners & SLAs',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.45rem',
                  }}
                >
                  {PICERL_PITFALLS.map((row) => (
                    <div
                      key={row.phase}
                      style={{
                        minWidth: 0,
                        padding: '0.45rem 0.62rem',
                        borderRadius: 7,
                        border: '1px solid var(--border)',
                        background: 'var(--bg-elevated)',
                        fontSize: '0.76rem',
                        lineHeight: 1.38,
                      }}
                    >
                      <strong style={{ color: 'var(--accent)' }}>{row.phase}</strong>
                      <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                        <span style={{ color: 'var(--ok)', fontWeight: 600 }}>Do:</span> {row.doThis}
                      </div>
                      <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                        <span style={{ color: 'var(--danger)', fontWeight: 600 }}>Pitfall:</span> {row.pitfall}
                      </div>
                    </div>
                  ))}
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="NIST SP 800-61 Alignment & Plain-English Cloud Terms">
                  <strong>PICERL</strong> turns the formal NIST SP 800-61 guide into an easy-to-remember sequence separating <em>Containment</em> (stopping spread while saving proof) from <em>Eradication</em> (wiping &amp; patching). Quick term guide: <strong>AVML</strong> captures Linux physical RAM to a file/stream; <strong>EBS</strong> is an AWS persistent virtual disk; <strong>STS</strong> issues short-lived cloud IAM tokens; <strong>IMDSv2</strong> is the token-protected metadata endpoint inside VMs (setting hop limit = 1 blocks containers from reaching the host&apos;s metadata); <strong>SCP</strong> (Service Control Policy) sets account-wide IAM guardrails; <strong>SLSA</strong> certifies a build artifact came from clean, verified source code.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all six states of the interactive <code>StateTrace</code> above. Notice how <strong>Preparation</strong> happens weeks <em>before</em> an alert ever fires — if your cross-account Write-Once-Read-Many (WORM) S3 bucket or break-glass admin role is not ready ahead of time, 3:00 AM is too late to invent it.
              </p>
              <p>
                The most important mental boundary in PICERL sits between <strong>Containment (Step 3)</strong> and <strong>Eradication (Step 4)</strong>. Beginners often panic during Identification and leap straight to deleting the pod or rebooting the virtual machine. The six Do / Pitfall cards below the trace spell out why separating these phases saves you: Containment locks the doors while preserving the crime scene (network cut, RAM alive, snapshots tagged), and only <em>after</em> evidence is safe does Eradication rotate leaked keys, patch the vulnerability, and terminate the compromised host.
              </p>
              <p>
                Notice how Step 6 (Lessons Learned) feeds directly back into Step 1 (Preparation) for the next incident — fixing systemic guardrails like setting the IMDSv2 hop limit to 1 so containers cannot borrow the host node&apos;s cloud credentials.
              </p>
            </>
          ),
          references: [
            {
              label: 'NIST SP 800-61 Rev. 2 — Computer Security Incident Handling Guide',
              authors: 'P. Cichonski, T. Millar, T. Grance, K. Scarfone',
              venue: 'NIST',
              year: 2012,
            },
          ],
        },
        {
          id: 'order-of-volatility-rfc3227',
          title: 'Order of Volatility (RFC 3227): Preserving RAM, FDs & Containers',
          subtitle: 'Collect the most ephemeral state first—before reboots, rm, or cloud auto-scaling erase it',
          tag: 'Internals · Cloud Forensics',
          fragments: 2,
          takeaway:
            'RFC 3227 dictates collecting evidence from shortest-lived to longest-lived: CPU registers/cache, RAM, open FDs/network sockets, and /proc/<pid>/exe first—then persistent disks and remote immutable logs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <OrderOfVolatilitySvg />
              </Fragment>

              <Fragment index={1}>
                <MetricChart
                  title="RFC 3227 Evidence Persistence Lifetime (Log Scale — Collect Shortest-Lived First!)"
                  defaultScale="log"
                  items={[
                    {
                      label: '1. CPU Registers & L1/L2 Cache',
                      sublabel: 'Lost on next context switch',
                      value: 1,
                      displayValue: 'ns – ms',
                      tone: 'danger',
                    },
                    {
                      label: '2. Physical RAM (Heap Keys & memfd)',
                      sublabel: 'Zeroed immediately on reboot or power-off',
                      value: 120,
                      displayValue: 'seconds – min',
                      tone: 'warn',
                    },
                    {
                      label: '3. Open FDs & Live Network Sockets',
                      sublabel: 'Lost when socket or pipe closes (lsof / ss)',
                      value: 300,
                      displayValue: 'minutes',
                      tone: 'accent',
                    },
                    {
                      label: '4. /proc/<pid>/exe (Unlinked Inode)',
                      sublabel: 'Exists only while the suspicious PID is alive',
                      value: 600,
                      displayValue: 'until PID exits',
                      tone: 'purple',
                    },
                    {
                      label: '5. Persistent Block Disk (EBS Snapshot)',
                      sublabel: 'Survives reboot; retained until snapshot deleted',
                      value: 2592000,
                      displayValue: 'days – months',
                      tone: 'teal',
                    },
                    {
                      label: '6. WORM Remote Audit Logs (CloudTrail / SIEM)',
                      sublabel: 'Immutable cross-account log retention',
                      value: 31536000,
                      displayValue: 'years (archival)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="RFC 3227 Order of Volatility: collect left-to-right / top-to-bottom so capturing durable logs never waits while volatile RAM expires."
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Why Pulling the Power Plug or Running rm Destroys Fileless Malware">
                  Pulling the power plug, running <code>docker rm -f</code>, or calling <code>aws ec2 terminate-instances</code> before capture wipes DRAM immediately — destroying <code>memfd_create</code> implants, decrypted session keys, and live <code>/proc/&lt;pid&gt;/fd</code> handles. Never run untrusted binaries on a compromised host either: interacting loosely can overwrite page-cache timestamps or trigger attacker anti-forensic wipe scripts.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>RFC 3227</strong> (<em>Guidelines for Evidence Collection and Archiving</em>, Brezinski &amp; Killalea, 2002) states one simple rule: collect evidence in order of how fast it vanishes. Walk through the five visual boxes from left to right and match them to the log-scale chart below. CPU registers and L1/L2 cache change in nanoseconds to milliseconds, so you rarely snapshot them directly on cloud VMs — your practical starting point during live incident response is <strong>Tier 2 (RAM)</strong>, <strong>Tier 3 (open file descriptors and network sockets)</strong>, and <strong>Tier 4 (<code>/proc/&lt;pid&gt;/exe</code>)</strong>.
              </p>
              <p>
                Pay special attention to the red warning banner at the bottom of the diagram: <em>Why does pulling the power plug ruin a fileless-malware investigation?</em> Because modern Linux implants often live entirely in DRAM using <code>memfd_create()</code> and hold decrypted keys only in process heap memory. The moment power cuts (or someone triggers a reboot), the capacitors drain and every byte disappears permanently — leaving an empty disk snapshot that tells you almost nothing.
              </p>
              <p>
                In practice, responders use memory-streaming tools like Microsoft <strong>AVML</strong> (Acquire Volatile Memory for Linux) or <strong>LiME</strong> (Linux Memory Extractor) to stream RAM directly off-host to a forensic bucket. On Kubernetes, cordon and isolate the pod with a NetworkPolicy rather than restarting the Deployment — restarting triggers the ReplicaSet controller to schedule a shiny new pod and garbage-collect the compromised container filesystem!
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 3227 — Guidelines for Evidence Collection and Archiving',
              authors: 'D. Brezinski, T. Killalea',
              venue: 'IETF',
              year: 2002,
            },
          ],
        },
        {
          id: 'cloud-containment-and-revocation-order',
          title: 'Cloud Containment Sequence: Isolate, Snapshot, Then Revoke',
          subtitle: 'Coordinating Security Groups, tagged EBS snapshots, and STS revocation without losing attribution',
          tag: 'Mechanism · Cloud IR Playbook',
          fragments: 2,
          takeaway:
            'In cloud containment, sever network egress and capture RAM/EBS snapshots before revoking credentials — unless active external exfiltration forces immediate parallel STS revocation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="Cloud & Kubernetes Containment Ordering (Preserve Evidence While Cutting Blast Radius)"
                  actors={[
                    { id: 'ir', label: 'IR Responder', sublabel: 'Isolated admin role' },
                    { id: 'net', label: 'VPC / K8s Net', sublabel: 'Security Group / NetPol' },
                    { id: 'node', label: 'Compromised VM/Pod', sublabel: 'RAM + EBS intact' },
                    { id: 'iam', label: 'Cloud IAM / STS', sublabel: 'Token & key plane' },
                  ]}
                  steps={[
                    {
                      from: 'ir',
                      to: 'net',
                      label: '1. Apply Quarantine SG / Deny-All NetworkPolicy',
                      detail: 'Drops all attacker C2 egress and lateral VPC traffic immediately while keeping the instance/pod powered on (do NOT terminate or stop with ephemeral storage).',
                    },
                    {
                      from: 'ir',
                      to: 'node',
                      label: '2. Capture Volatile RAM (AVML) & /proc/<pid> Artifacts',
                      detail: 'Streams RAM, /proc/<pid>/exe, open socket tables, and container layer metadata to a cross-account write-once forensic bucket with SHA-256 chain-of-custody hashes.',
                    },
                    {
                      from: 'ir',
                      to: 'node',
                      label: '3. Create & Tag Forensic EBS Snapshots',
                      detail: 'Calls aws ec2 create-snapshot tagged incident-id + chain-of-custody, copying encrypted snapshots to the dedicated forensics AWS account for offline analysis.',
                    },
                    {
                      from: 'ir',
                      to: 'iam',
                      label: '4. Revoke STS Sessions, Rotate Keys & Quarantine Role',
                      detail: 'Attaches explicit DateLessThan / aws:TokenIssueTime revoke policy to the compromised IAM role, rotates exposed API keys/DB passwords, and then proceeds to Eradication.',
                      kind: 'return',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.6rem',
                  }}
                >
                  <div
                    style={{
                      minWidth: 0,
                      padding: '0.58rem 0.72rem',
                      borderRadius: 8,
                      border: '1px solid var(--danger-border)',
                      background: 'var(--danger-soft)',
                      fontSize: '0.78rem',
                      lineHeight: 1.42,
                    }}
                  >
                    <strong style={{ color: 'var(--danger)' }}>Trap: Revoking Credentials First</strong>
                    <div style={{ marginTop: 3, color: 'var(--text-secondary)' }}>
                      Sudden <code>403 AccessDenied</code> errors tip off an attacker still on the box — automated scripts may wipe local logs or trigger a backup backdoor. Worse, revoking one short-lived STS role misses long-lived <code>AKIA</code> keys, pre-signed S3 URLs, KMS grants, and active OAuth refresh tokens!
                    </div>
                  </div>
                  <div
                    style={{
                      minWidth: 0,
                      padding: '0.58rem 0.72rem',
                      borderRadius: 8,
                      border: '1px solid var(--ok-border)',
                      background: 'var(--ok-soft)',
                      fontSize: '0.78rem',
                      lineHeight: 1.42,
                    }}
                  >
                    <strong style={{ color: 'var(--ok)' }}>Safe: Isolate -&gt; Snapshot -&gt; Revoke</strong>
                    <div style={{ marginTop: 3, color: 'var(--text-secondary)' }}>
                      Cutting network egress first locks the attacker out of the live host silently so RAM and snapshots stay untouched. <strong>Exception:</strong> if CloudTrail proves stolen IAM keys are already exfiltrating data from an <em>external IP outside your VPC</em>, revoke STS simultaneously with isolation.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Chain of Custody & The Shared-Pod Outage Trap">
                  Compute and record a SHA-256 hash for every captured memory dump and snapshot, and tag EBS forensic copies (<code>Retention=LegalHold</code>, <code>IncidentId=INC-2026-041</code>) so automated cleanup jobs never delete evidence mid-investigation. When attaching AWS&apos;s <code>AWSRevokeOlderSessions</code> policy (explicit <code>Deny *</code> where <code>aws:TokenIssueTime &lt; timestamp</code>), remember it invalidates <strong>every</strong> healthy pod sharing that IAM role until they re-assume — and still leaves long-lived static keys untouched.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the four-step sequence diagram carefully from top to bottom. First, you talk to the <em>network plane</em> (Security Group or Kubernetes NetworkPolicy) — not the server itself — to silently sever outbound C2 and sideways VPC movement while keeping power on. Second, you pull volatile evidence (RAM via AVML and <code>/proc/&lt;pid&gt;</code> artifacts) straight into a separate, write-once forensics AWS account. Third, you snapshot and tag the persistent EBS disk so automated retention rules cannot purge it.
              </p>
              <p>
                Only at Step 4 do you touch the identity plane to revoke <strong>STS</strong> (Security Token Service) sessions and rotate keys. The two comparison cards explain <em>why</em> ordering matters: revoking tokens while the attacker still has a live SSH/C2 shell inside your VPC produces sudden <code>403</code> errors that act like a burglar alarm, prompting automated malware to delete logs or jump through a second, unmonitored refresh token or static <code>AKIA</code> key.
              </p>
              <p>
                Always check the exception rule: if CloudTrail shows stolen credentials already hitting S3 from a completely external IP outside your VPC, a Security Group around the EC2 box will not stop them — in that case, revoke STS immediately alongside network isolation, and inventory <em>every</em> persistent credential type (refresh tokens, pre-signed URLs, KMS grants, API keys).
              </p>
            </>
          ),
          references: [
            {
              label: 'AWS Security Incident Response Guide & IAM Session Revocation',
              venue: 'Amazon Web Services',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-picerl-volatility',
          title: 'Retrieval Check · Order of Volatility & Cloud Containment',
          subtitle: 'Select the containment action that stops lateral spread without destroying volatile forensic evidence',
          tag: 'Check · Section 11.2',
          takeaway:
            'Quarantine network egress first while keeping the workload alive to capture volatile RAM and /proc descriptors, snapshot persistent disks, and then revoke credentials and eradicate.',
          visual: (
            <CheckQuestion
              scenario="Falco alerts that a production EC2 worker pod running an in-memory payload is beaconing to an unknown external IP and querying cloud metadata."
              prompt="Following PICERL and the RFC 3227 Order of Volatility, which sequence of responder actions best stops lateral spread while preserving root-cause evidence?"
              options={[
                {
                  id: 'a',
                  label: 'Run kill -9 on the process first, reboot the EC2 host, and then inspect disk logs.',
                },
                {
                  id: 'b',
                  label: 'Delete the Kubernetes pod immediately so the scheduler spins up a fresh replica.',
                },
                {
                  id: 'c',
                  label: 'Isolate egress network traffic first, dump RAM and /proc, snapshot EBS, then revoke STS.',
                },
                {
                  id: 'd',
                  label: 'Snapshot the EBS volume first, run rm on suspicious files, and leave egress open.',
                },
              ]}
              correctId="c"
              explanation="Network isolation halts C2 exfiltration and lateral movement immediately without powering off RAM. Capturing volatile memory (AVML) and /proc/<pid> handles next obeys RFC 3227 before taking tagged EBS snapshots and revoking compromised STS sessions for clean eradication."
            />
          ),
          notes: (
            <>
              <p>
                Match each option against the two rules you just learned: <em>stop the bleeding silently</em> and <em>save fragile evidence before durable evidence</em>. <strong>Option C</strong> is the only sequence that checks both boxes: cutting egress stops C2 traffic without powering off RAM, capturing RAM and <code>/proc</code> obeys RFC 3227, EBS snapshotting saves disk state, and STS revocation prepares clean eradication.
              </p>
              <p>
                Why do the other choices fail? <strong>Option A</strong> (<code>kill -9</code> + reboot) instantly destroys the in-memory payload and <code>/proc/&lt;pid&gt;/exe</code> inode before anyone reads it. <strong>Option B</strong> (deleting the pod) tricks Kubernetes into replacing the container and garbage-collecting the compromised layer. <strong>Option D</strong> makes two mistakes at once: it leaves outbound C2 wide open while collecting a slower disk snapshot, and it runs <code>rm</code> on evidence!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
