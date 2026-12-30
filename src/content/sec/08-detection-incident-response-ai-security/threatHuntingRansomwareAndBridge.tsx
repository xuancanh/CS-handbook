import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { IrDetectionAndForensicsLab } from './labs/IrDetectionAndForensicsLab';

const SIGMA_DAC_RULE_CODE = `# rules/linux/lnx_memfd_or_web_lolbin.yml (Detection-as-Code Sigma Rule)
title: Web Worker Spawning Network Utility or Memfd Payload
id: 9b7c2f10-4e19-4a12-9f44-01a8e4c21099
status: stable
logsource:
  product: linux
  category: process_creation
detection:
  selection_parent:
    ParentImage|endswith: ['/nginx', '/node', '/gunicorn', '/java']
  selection_child:
    Image|endswith: ['/curl', '/wget', '/sh', '/bash']
  selection_memfd:
    CommandLine|contains: '/memfd:'
  filter_healthcheck:
    CommandLine|contains: 'http://127.0.0.1:8080/healthz'
  condition: (selection_parent and selection_child and not filter_healthcheck) or selection_memfd
level: high
# CI Gate: sigma convert -t splunk ... && python tests/replay_fixtures.py`;

function ThreatHuntingCoverageSvg() {
  return (
    <svg
      viewBox="0 0 840 326"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Hypothesis-driven Threat Hunting and Telemetry Coverage Matrix correlating Kernel eBPF, CloudTrail/IAM, Kubernetes Audit, and DNS/NetFlow logs to catch adversary dwell time before ransomware or exfiltration"
    >
      <rect x="10" y="8" width="820" height="310" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        Hypothesis-Driven Threat Hunting &amp; Telemetry Coverage Matrix (Minimizing Dwell Time)
      </text>

      <rect x="24" y="48" width="186" height="128" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="117" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. Kernel eBPF (Falco)
      </text>
      <text x="117" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        execve · memfd · ptrace
      </text>
      <text x="117" y="108" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Catches: Fileless implants,
      </text>
      <text x="117" y="124" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        LOLBins, container drift
      </text>
      <text x="117" y="156" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        Blind: Cloud IAM API calls
      </text>

      <rect x="226" y="48" width="186" height="128" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="319" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        2. CloudTrail / STS
      </text>
      <text x="319" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        AssumeRole · GetSecret
      </text>
      <text x="319" y="108" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Catches: Token replay from
      </text>
      <text x="319" y="124" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        external ASNs, PassRole
      </text>
      <text x="319" y="156" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        Blind: In-host memory tampering
      </text>

      <rect x="428" y="48" width="186" height="128" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="521" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        3. K8s API Audit Log
      </text>
      <text x="521" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        pods/exec · ClusterRole
      </text>
      <text x="521" y="108" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Catches: Interactive pod exec,
      </text>
      <text x="521" y="124" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        privileged daemonset deploy
      </text>
      <text x="521" y="156" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        Blind: App-layer SQLi / BOLA
      </text>

      <rect x="630" y="48" width="186" height="128" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="723" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        4. DNS / VPC Flow Logs
      </text>
      <text x="723" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        NXDOMAIN · C2 Beacons
      </text>
      <text x="723" y="108" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Catches: DNS tunneling,
      </text>
      <text x="723" y="124" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        unexpected egress bursts
      </text>
      <text x="723" y="156" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        Blind: Encrypted TLS payload
      </text>

      <rect x="24" y="194" width="792" height="110" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="216" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Structured Hunt Loop (Beyond Automated Alerts):
      </text>
      <text x="40" y="237" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        Hypothesis (ATT&amp;CK T1078/T1059) -&gt; Query Data Lake (Cross-Correlate eBPF + CloudTrail) -&gt;
      </text>
      <text x="40" y="256" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Confirm Dwell Time / Lateral Scope -&gt; Codify Findings into Tested Sigma Rule in Git CI!
      </text>
      <text x="40" y="282" fontSize="9.1" fill="var(--text-secondary)">
        Rule of thumb: Every successful hunt must graduate into a low-SNR Detection-as-Code test so the team never hunts the same blind spot twice.
      </text>
    </svg>
  );
}

export const threatHuntingRansomwareAndBridgeTopic: Topic = {
  id: 'threat-hunting-ransomware-and-bridge',
  number: '11.3',
  title: 'Detection-as-Code, Threat Hunting, Ransomware Recovery & Lab',
  summary:
    'Operationalize Sigma Detection-as-Code CI pipelines, run hypothesis-driven threat hunts across telemetry layers, execute enterprise ransomware clean-room recovery, and bridge traditional IR telemetry to AI/Agentic Security (Ch 12).',
  status: 'ready',
  sections: [
    {
      id: 'detection-as-code-hunting-and-ransomware',
      number: '11.3.1',
      title: 'Detection-as-Code, Threat Hunting, Ransomware Recovery & Bridge to AI Security',
      depth: 'sota',
      summary:
        'Test Sigma rules in CI with telemetry replay, close telemetry blind spots via multi-plane hunting, rebuild cleanly from ransomware via WORM backups, and explore the Chapter 11 POE lab.',
      prerequisites: ['11.1.1', '11.2.1'],
      terms: [
        'Detection-as-Code (DaC)',
        'Hypothesis-Driven Threat Hunting',
        'Living-off-the-Land Binaries (LOLBins)',
        'S3 Object Lock (WORM) Backups',
        'Clean-Room Recovery',
      ],
      slides: [
        {
          id: 'detection-as-code-sigma-ci',
          title: 'Detection-as-Code (DaC): Versioned Sigma Rules & Replay Testing in CI',
          subtitle: 'Treating SIEM/Falco detections with unit tests, benign telemetry regression checks, and Git review',
          tag: '11.3 · SOTA · Detection Engineering',
          fragments: 1,
          takeaway:
            'Detection-as-Code compiles versioned Sigma rules in CI and replays both attack fixtures and production benign baselines to prevent broken syntax and alert storms before deployment.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Portable Sigma Detection-as-Code Rule With Ancestry & Benign Filtering"
                  filename="rules/linux/lnx_memfd_or_web_lolbin.yml"
                  language="bash"
                  code={SIGMA_DAC_RULE_CODE}
                  steps={[
                    {
                      title: 'Bind Behavioral Process Ancestry',
                      lines: [9, 10, 11, 12],
                      tag: 'ANCESTRY',
                      explanation:
                        'Detects web/application runtimes (nginx, node, gunicorn, java) spawning unexpected interactive shells or network download utilities (LOLBins).',
                    },
                    {
                      title: 'Catch Fileless memfd Execution & Prune Known Healthchecks',
                      lines: [13, 14, 15, 16, 17],
                      tag: 'SNR TUNING',
                      explanation:
                        'Explicitly filters documented local healthcheck invocations while flagging any /memfd: execution path, keeping false positives near zero.',
                    },
                    {
                      title: 'Compile & Replay Telemetry Fixtures in CI',
                      lines: [18, 19],
                      tag: 'CI REPLAY',
                      explanation:
                        'CI translates the Sigma YAML to target SIEM syntax (Splunk/Elastic/OpenSearch) and runs automated replay fixtures asserting true-positive detection and 0 benign regressions.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="production" title="Detection Engineering Metrics That Matter">
                  Track three operational metrics per rule: <strong>True-Positive Precision</strong> (actionable alerts / total alerts), <strong>Mean Time to Detect (MTTD)</strong> measured via periodic purple-team atomic tests, and <strong>Rule Drift / Schema Breakage</strong> (catching upstream log-field renames in CI before silent detection blindness occurs).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Without Detection-as-Code, SOC rules rot silently: a Kubernetes log-schema upgrade renames <code>process.parent.executable</code> and dozens of SIEM rules quietly stop firing for months. Versioned Sigma pipelines + automated purple-team smoke tests ensure every detection remains alive and accurate.
              </p>
            </div>
          ),
        },
        {
          id: 'threat-hunting-coverage-matrix',
          title: 'Hypothesis-Driven Threat Hunting & Telemetry Coverage Matrices',
          subtitle: 'Correlating kernel eBPF, CloudTrail IAM, Kubernetes Audit, and DNS/NetFlow to shrink attacker dwell time',
          tag: '11.3 · Mechanism · Threat Hunting',
          fragments: 1,
          takeaway:
            'Every single sensor has blind spots; hypothesis-driven threat hunting correlates host eBPF, cloud IAM, K8s audit, and egress telemetry to uncover silent dwell time and graduate hunts into Sigma rules.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <ThreatHuntingCoverageSvg />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="invariant" title="LOLBins & Credential-Based Lateral Movement Leave Subtle Trails">
                  Sophisticated adversaries avoid dropping custom malware and instead use built-in <strong>Living-off-the-Land Binaries (LOLBins)</strong> (<code>curl</code>, <code>ssh</code>, <code>aws</code> CLI, PowerShell) with stolen credentials. Individual calls look normal in isolation, so threat hunters look for rare <em>combinations</em>: e.g., an EC2 IAM role called from a residential ASN outside the VPC, or <code>kubectl exec</code> followed immediately by <code>tar</code> over <code>/var/run/secrets</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how Threat Hunting differs from alert triage: alerting waits for known bad signatures/behaviors to fire; hunting proactively assumes compromise (&ldquo;Assume Breach&rdquo; from Zero Trust, Ch 1) and tests a concrete hypothesis across 30–90 days of historical telemetry—often uncovering multi-week attacker dwell time before ransomware detonation.
              </p>
            </div>
          ),
        },
        {
          id: 'ransomware-containment-clean-room-recovery',
          title: 'Ransomware Containment, Identity Purge & Clean-Room Recovery',
          subtitle: 'Why paying ransom or restoring onto infected hosts fails—and how WORM backups + identity rebuild succeed',
          tag: '11.3 · Production · Ransomware IR',
          fragments: 1,
          takeaway:
            'Safe ransomware recovery isolates lateral network paths, resets compromised identity planes (KRBTGT/IdP/STS), verifies immutable WORM backups predate dwell time, and rebuilds onto clean-room compute.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Enterprise Ransomware Recovery Sequence (Stop Spread -> Purge Identity -> Clean-Room)"
                  columns={['Phase', 'Critical Action', 'Trap to Avoid']}
                  steps={[
                    {
                      label: '1. Network Containment',
                      summary: 'Sever SMB/445, RDP/SSH, VPN, and cross-VPC peering while leaving encrypted hosts isolated for forensic triage.',
                      status: 'normal',
                      state: {
                        'Action': 'Block lateral ports + isolate infected subnets',
                        'Trap Avoided': 'Do NOT wipe/reimage before determining initial entry vector',
                        'Telemetry': 'Identify ransomware variant & earliest patient-zero timestamp',
                      },
                    },
                    {
                      label: '2. Identity Plane Reset',
                      summary: 'Double-rotate Active Directory KRBTGT (twice, >10h apart), revoke all IdP/SSO sessions & IAM STS tokens.',
                      status: 'normal',
                      state: {
                        'Action': 'Invalidate Golden Tickets, SAML/OIDC refresh tokens & SSH CAs',
                        'Trap Avoided': 'Restoring servers while attacker holds Domain Admin / OAuth tokens',
                        'Telemetry': 'Verify zero anomalous AssumeRole / Kerberos TGT minting',
                      },
                    },
                    {
                      label: '3. Immutable WORM Verify',
                      summary: 'Select backups in cross-account S3 Object Lock (Compliance Mode) / air-gapped vault predating attacker dwell time.',
                      status: 'ok',
                      state: {
                        'Action': 'Mount snapshot in isolated clean-room & scan for sleepers',
                        'Trap Avoided': 'Do NOT store backup admin creds in the same IdP/AD domain!',
                        'Telemetry': 'Confirm backup hash & zero persistence scripts inside snapshot',
                      },
                    },
                    {
                      label: '4. Clean-Room Rebuild',
                      summary: 'Provision fresh infrastructure via Terraform + SLSA-verified gold images; restore data only onto clean compute.',
                      status: 'ok',
                      state: {
                        'Action': 'Deploy patched images + Falco eBPF before restoring data',
                        'Trap Avoided': 'Never restore full OS disk images onto production without audit',
                        'Telemetry': 'Staged cutover under heightened SIEM & egress monitoring',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="The Shared-Control-Plane Backup Wipe Trap">
                  Modern ransomware operators target backup consoles and cloud snapshot deletion APIs <em>first</em> before deploying file encryptors. Protect backups in a <strong>separate cloud account / organization</strong> with <strong>S3 Object Lock (Compliance Mode)</strong> or offline immutable snapshots so even compromised root/Domain Admin credentials cannot delete historical recovery points.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why Active Directory <code>KRBTGT</code> requires a <strong>double rotation</strong>: Kerberos stores both the current and previous <code>KRBTGT</code> key version so in-flight tickets don&apos;t break immediately; rotating only once leaves Golden Tickets signed with the previous key valid! Waiting for replication and rotating a second time permanently invalidates all forged TGTs.
              </p>
            </div>
          ),
        },
        {
          id: 'lab-ir-detection-and-forensics',
          title: 'Interactive Lab · eBPF Kill-Chain Forensics, Sigma DaC & Ransomware Recovery',
          subtitle: 'Predict the IR or recovery outcome at Step 0, then trace syscall capture, RFC 3227 preservation, and clean-room rebuilds',
          tag: '11.3 · Interactive POE Lab',
          takeaway:
            'Resilient incident response combines kernel eBPF visibility, versioned Sigma CI rules, RFC 3227 Order-of-Volatility preservation, and clean-room WORM recovery.',
          visual: <IrDetectionAndForensicsLab />,
          notes: (
            <div>
              <p>
                Use all four presets starting from Step 0: contrast hasty pod deletion against Falco eBPF + PICERL preservation in Mode A, then trace Detection-as-Code Sigma replay and clean-room ransomware recovery in Mode B.
              </p>
            </div>
          ),
        },
        {
          id: 'bridge-ir-to-ai-security-ch10',
          title: 'Bridge to Chapter 12: Why Host & Cloud Telemetry Alone Miss AI Agent Attacks',
          subtitle: 'From OS syscalls and IAM audit trails to semantic token-stream poisoning and capability quarantine',
          tag: '11.3 · Bridge -> Chapter 12',
          fragments: 1,
          takeaway:
            'Traditional SIEM and eBPF sensors flag unauthorized binaries and syscalls—but when an LLM agent misuses legitimate MCP tools via Indirect Prompt Injection, security requires Chapter 12 AI & Capability Quarantine.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Telemetry Blind Spot When Enterprise Workloads Gain Autonomous LLM Agents"
                  columns={['Layer', 'Traditional Host / Cloud IR (Ch 11)', 'New AI / Agentic Attack Surface (Ch 12)']}
                  steps={[
                    {
                      label: '1. Model Weights',
                      summary: 'eBPF sees Python loading a .pt checkpoint—until pickle __reduce__ runs inside the normal worker PID.',
                      status: 'normal',
                      state: {
                        'Ch 11 Telemetry': 'Sees authorized python3 reading model.pt from HuggingFace',
                        'Ch 12 Risk': 'Malicious pickle opcodes execute RCE before inference; cure = safetensors',
                      },
                    },
                    {
                      label: '2. Context & RAG Plane',
                      summary: 'Untrusted PDFs, GitHub issues, and emails enter the LLM prompt with valid user intent.',
                      status: 'fault',
                      state: {
                        'Ch 11 Telemetry': 'Valid HTTPS 200 OK fetch; zero OS syscall anomaly!',
                        'Ch 12 Risk': 'Indirect Prompt Injection hijacks the single-LLM control plane',
                      },
                    },
                    {
                      label: '3. MCP Tool Sinks',
                      summary: 'Agent invokes legitimate OAuth tools (send_email, post_slack) with tainted arguments.',
                      status: 'fault',
                      state: {
                        'Ch 11 Telemetry': 'Looks like normal authorized OAuth API call from agent service',
                        'Ch 12 Risk': 'Requires CaMeL Dual-LLM quarantine, provenance taint & Garak red-teaming',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="research" title="Next Stop: Chapter 12 · AI, LLM & Agentic Security">
                  Chapter 12 expands this frontier completely: formal adversarial ML threat models (<code>FGSM</code>/<code>PGD</code>, Extraction, Membership Inference, Poisoning), weight supply-chain RCE (<code>pickle</code> vs. <code>safetensors</code>), RAG/memory &amp; MCP Confused-Deputy chains, and 2024–2026 SOTA defenses (<strong>CaMeL Dual-LLM</strong>, Instruction Hierarchy, Constitutional Classifiers, Firecracker tool sandboxes, and <code>Garak</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how Chapter 11 and Chapter 12 complement each other in production: Chapter 11&apos;s eBPF and SIEM telemetry still catches if an agent&apos;s code-execution sandbox tries to escape or contact unauthorized C2 IPs, while Chapter 12&apos;s provenance tracking and CaMeL capability isolation catch semantic tool-argument hijacking *before* the authorized API call fires.
              </p>
            </div>
          ),
        },
        {
          id: 'check-sec-9-3',
          title: 'Retrieval Check · Threat Hunting & Ransomware Clean-Room Recovery',
          subtitle: 'Identify the mandatory sequence that prevents immediate re-encryption during ransomware recovery',
          tag: 'Check · Section 11.3',
          takeaway:
            'Effective ransomware recovery separates backup admin domains with immutable Object-Lock WORM storage, resets identity planes (KRBTGT/IdP/STS), and rebuilds fresh compute before restoring data.',
          visual: (
            <CheckQuestion
              scenario="A company suffers a ransomware incident traced to a compromised Domain Admin + AWS SSO session. They hold S3 Object-Lock backups from 14 days ago, and SIEM hunts confirm the attacker first entered 10 days ago."
              prompt="Which recovery action guarantees the organization will not be immediately re-compromised during restoration?"
              options={[
                {
                  id: 'a',
                  label: 'Reset AD KRBTGT twice, revoke IdP/STS sessions, rebuild fresh hosts, and restore the 14-day WORM backup.',
                },
                {
                  id: 'b',
                  label: 'Mount the 14-day backup onto the existing encrypted servers without rotating AD or SSO tokens.',
                },
                {
                  id: 'c',
                  label: 'Pay the ransom for a decryptor key and leave the compromised Domain Admin accounts active.',
                },
                {
                  id: 'd',
                  label: 'Restore yesterday’s snapshot (1 day old) because it minimizes data loss even though dwell time is 10 days.',
                },
              ]}
              correctId="a"
              explanation="Because the attacker held access starting 10 days ago, yesterday's snapshot (Option D) likely contains persisted backdoors, and restoring without resetting KRBTGT/SSO tokens (Options B and C) lets the attacker re-enter immediately. Resetting the identity plane first, rebuilding clean compute from gold images, and restoring verified WORM backups older than the 10-day dwell time (14 days ago) guarantees a clean recovery."
            />
          ),
          notes: (
            <div>
              <p>
                Always preserve forensic evidence from patient zero before wiping hosts so root cause is patched prior to bringing rebuilt workloads back online.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
