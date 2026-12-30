import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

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
          fragments: 1,
          takeaway:
            'PICERL (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned) prevents panic-driven remediation from destroying forensic evidence or leaving attacker persistence behind.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                <Callout kind="production" title="NIST SP 800-61 Alignment &amp; Cloud Evidence Discipline">
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <li>
                      <strong>Six-Phase Cadence:</strong> <strong>PICERL</strong> (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned) operationalizes NIST SP 800-61 so teams separate Containment from Eradication.
                    </li>
                    <li>
                      <strong>Immutable Acquisition:</strong> Capture live memory (<code>AVML</code>) and <code>EBS</code> volume snapshots into a cross-account <code>WORM</code> bucket before terminating hosts or rotating IAM/STS credentials.
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A common rookie mistake during an outage is jumping straight from Identification to Eradication (rebooting servers or deleting pods). Without Containment + forensic capture first, responders often fail to discover how the attacker got in—leading to repeat compromise hours later.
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
          fragments: 1,
          takeaway:
            'RFC 3227 dictates collecting evidence from shortest-lived to longest-lived: registers/network/RAM and /proc file descriptors first, then disks, then remote immutable logs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="RFC 3227 Evidence Persistence Lifetime (Log Scale — Collect Shortest-Lived First!)"
                  defaultScale="log"
                  items={[
                    {
                      label: '1. CPU Registers, Caches & Live Network Flows',
                      sublabel: 'Lost on next context switch or socket close',
                      value: 1,
                      displayValue: 'ms – seconds',
                      tone: 'danger',
                    },
                    {
                      label: '2. RAM, /proc/<pid>/exe & Open File Descriptors',
                      sublabel: 'Lost immediately on kill, pod delete, or reboot',
                      value: 300,
                      displayValue: 'minutes (volatile)',
                      tone: 'warn',
                    },
                    {
                      label: '3. Ephemeral Container Overlay & Instance NVMe',
                      sublabel: 'Lost when container exits or instance terminates',
                      value: 7200,
                      displayValue: 'hours (ephemeral)',
                      tone: 'accent',
                    },
                    {
                      label: '4. Persistent Block Disk (EBS Snapshot)',
                      sublabel: 'Survives reboot; retained until snapshot deleted',
                      value: 2592000,
                      displayValue: 'days – months',
                      tone: 'teal',
                    },
                    {
                      label: '5. WORM Remote Audit Logs (CloudTrail / SIEM)',
                      sublabel: 'Immutable cross-account log retention',
                      value: 31536000,
                      displayValue: 'years (archival)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="RFC 3227 Order of Volatility: always acquire volatile kernel/process/RAM artifacts before touching persistent disks or terminating workloads."
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Never Run Destructive Hygiene on a Live Crime Scene">
                  Running <code>rm</code> on suspicious scripts, <code>docker rm -f</code>, or <code>aws ec2 terminate-instances</code> before capture destroys unlinked <code>/proc/&lt;pid&gt;/fd</code> handles, decrypted keys in heap memory, and <code>memfd_create</code> implants. Worse, logging in interactively and running untrusted host binaries can overwrite page-cache timestamps or trigger attacker anti-forensic traps.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>RFC 3227</strong> (<em>Guidelines for Evidence Collection and Archiving</em>, Brezinski &amp; Killalea, 2002) remains the foundational rulebook for host forensics. On Linux cloud hosts, tools like Microsoft <strong>AVML</strong> (Acquire Volatile Memory for Linux) or <strong>LiME</strong> (Linux Memory Extractor) stream physical RAM directly to an isolated forensic S3 bucket without writing large dumps onto the compromised root disk.
              </p>
              <p>
                In Kubernetes, cordon and isolate the pod first, then use an ephemeral debug container or host-level forensic capture rather than restarting the Deployment, which causes the ReplicaSet controller to schedule a clean replacement and garbage-collect the compromised container filesystem.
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
          fragments: 1,
          takeaway:
            'In cloud containment, sever network egress and tag forensic snapshots before triggering noisy credential/host sweeps unless active external exfiltration forces immediate STS revocation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                <Callout kind="invariant" title="Chain of Custody & Why Revocation Follows Isolation">
                  If an attacker sees active credentials fail or watches an instance terminate before egress isolation, automated implants may wipe local logs or pivot via secondary backdoors. Isolating network egress first cuts off attacker control <em>and</em> protects volatile memory; only if stolen IAM credentials are already being abused externally from outside the VPC should responders revoke STS sessions simultaneously with network isolation.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how AWS IAM revokes existing short-lived <strong>Security Token Service (STS)</strong> sessions: attaching <code>AWSRevokeOlderSessions</code> (an inline <code>Deny *</code> where <code>aws:TokenIssueTime &lt; revocation_timestamp</code>) invalidates every prior session for that role immediately—but beware the <strong>shared-pod outage trap</strong>: attaching it to a shared production role breaks all healthy pods using that role until they re-assume, and does <em>not</em> revoke long-lived <code>AKIA</code> keys, S3 pre-signed URLs, or active KMS grants.
              </p>
              <p>
                Tagging forensic snapshots (<code>Retention=LegalHold</code>, <code>IncidentId=INC-2026-041</code>) prevents automated lifecycle cleaners from pruning evidence mid-investigation.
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
                Options A and B destroy volatile memory and <code>memfd_create</code> binaries before capture. Option D leaves active egress open during analysis and deletes artifacts on disk—violating evidence preservation.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
