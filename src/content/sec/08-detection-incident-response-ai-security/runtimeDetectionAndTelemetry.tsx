import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function EbpfFalcoTelemetrySvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Kernel eBPF telemetry architecture showing Falco and Tetragon attaching to Linux tracepoints and LSM hooks to stream execve, ptrace, memfd_create, and socket events over a zero-copy per-CPU ring buffer versus legacy auditd and bypassable user-space logs"
    >
      <defs>
        <marker id="ebpf-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ebpf-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ebpf-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Panel: Kernel eBPF Telemetry Path */}
      <rect
        x="10"
        y="8"
        width="820"
        height="162"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="26" y="29" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Kernel eBPF Security Telemetry (Falco / Cilium Tetragon) — Non-Bypassable Syscall Visibility
      </text>

      <rect x="22" y="44" width="188" height="110" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="116" y="66" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        1. Container / Host Process
      </text>
      <text x="116" y="84" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        memfd_create / execveat
      </text>
      <rect x="32" y="96" width="168" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="116" y="115" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Even raw syscalls bypassing
      </text>
      <text x="116" y="131" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        libc MUST trap to kernel
      </text>

      <line x1="210" y1="99" x2="238" y2="99" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#ebpf-arr-danger)" />

      <rect x="242" y="44" width="268" height="110" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="376" y="66" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        2. Kernel Tracepoints &amp; BPF LSM
      </text>
      <text x="376" y="84" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        execve · ptrace · connect · openat
      </text>
      <rect x="252" y="96" width="248" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="376" y="115" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        eBPF Verifier proves bounded loops;
      </text>
      <text x="376" y="131" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        enriches PID, UID, cgroup &amp; pod ID
      </text>

      <line x1="510" y1="99" x2="538" y2="99" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ebpf-arr-ok)" />

      <rect x="542" y="44" width="276" height="110" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="680" y="66" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        3. Ring Buffer -&gt; Falco / SIEM
      </text>
      <text x="680" y="84" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero-copy per-CPU BPF_MAP_TYPE_RINGBUF
      </text>
      <rect x="552" y="96" width="256" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="680" y="115" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Evaluates behavioral rules in user space
      </text>
      <text x="680" y="131" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        (or Tetragon enforces SIGKILL inline)
      </text>

      {/* Bottom Panel: Architecture Trade-Offs */}
      <rect
        x="10"
        y="182"
        width="820"
        height="150"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="204" fontSize="11.5" fontWeight="700" fill="var(--text)">
        B. Telemetry Layer Comparison: Why Kernel eBPF Displaced User-Space Hooks &amp; Heavy auditd
      </text>

      <rect x="22" y="218" width="250" height="100" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="147" y="239" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        User-Space Logs / LD_PRELOAD
      </text>
      <text x="147" y="257" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Lives in attacker-controlled memory.
      </text>
      <text x="147" y="274" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Bypassed by static Go/Rust ELF
      </text>
      <text x="147" y="291" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        or direct syscall instructions.
      </text>

      <rect x="294" y="218" width="252" height="100" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="420" y="239" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Linux auditd (Netlink Queue)
      </text>
      <text x="420" y="257" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Serializes string records over Netlink.
      </text>
      <text x="420" y="274" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        High CPU cost on fork/exec storms;
      </text>
      <text x="420" y="291" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--warn)">
        drops events if backlog fills.
      </text>

      <rect x="568" y="218" width="250" height="100" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="693" y="239" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        eBPF (Falco / Tetragon)
      </text>
      <text x="693" y="257" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Filters in-kernel before copying.
      </text>
      <text x="693" y="274" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Captures cgroup, parent PID,
      </text>
      <text x="693" y="291" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        and /proc/&lt;pid&gt;/exe (deleted).
      </text>
    </svg>
  );
}

export const runtimeDetectionAndTelemetryTopic: Topic = {
  id: 'runtime-detection-and-telemetry',
  number: '11.1',
  title: 'Runtime Detection & Kernel eBPF Telemetry',
  summary:
    'Map adversary behavior across the MITRE ATT&CK kill chain, contrast Linux auditd with kernel eBPF sensors (Falco and Tetragon), write portable Sigma behavioral rules without alert fatigue, and triage fileless binaries in /proc.',
  status: 'ready',
  sections: [
    {
      id: 'mitre-ebpf-sigma-and-triage',
      number: '11.1.1',
      title: 'Kill Chains, Kernel eBPF Telemetry, Sigma Hygiene & Syscall Triage',
      depth: 'internals',
      summary:
        'Detect post-compromise execution at the kernel syscall boundary using eBPF ring buffers, portable Sigma rules, and /proc/<pid>/exe forensics.',
      terms: [
        'MITRE ATT&CK',
        'eBPF (extended Berkeley Packet Filter)',
        'Falco',
        'Cilium Tetragon',
        'Sigma Rules',
        'memfd_create',
      ],
      slides: [
        {
          id: 'mitre-attack-kill-chain',
          title: 'The MITRE ATT&CK Kill Chain & Behavioral Detection',
          subtitle: 'Every preventive control fails eventually—runtime detection shrinks attacker dwell time',
          tag: 'Concept · Threat Detection',
          fragments: 1,
          takeaway:
            'Detection engineering shifts from brittle file hashes to adversary behaviors across the MITRE ATT&CK chain because attackers must invoke OS primitives to persist, steal credentials, and exfiltrate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="MITRE ATT&CK Post-Exploitation Chain Across Trust Boundaries"
                  actors={[
                    { id: 'ext', label: 'Adversary', sublabel: 'External origin' },
                    { id: 'pod', label: 'App Container', sublabel: 'Unprivileged workload' },
                    { id: 'host', label: 'Kernel / IAM', sublabel: 'Telemetry boundary' },
                  ]}
                  steps={[
                    {
                      from: 'ext',
                      to: 'pod',
                      label: 'Initial Access & Execution (Remote Code Execution)',
                      detail: 'Exploits application input or supply-chain hook to spawn an unexpected child shell (/bin/sh) inside a distroless or web container.',
                      kind: 'fault',
                    },
                    {
                      from: 'pod',
                      to: 'host',
                      label: 'Persistence & Defense Evasion (memfd_create)',
                      detail: 'Stages an Executable and Linkable Format (ELF) binary in anonymous memory via memfd_create() or tampers with crontab / systemd units to evade disk antivirus.',
                      kind: 'fault',
                    },
                    {
                      from: 'pod',
                      to: 'host',
                      label: 'Credential Access & Lateral Movement',
                      detail: 'Reads Kubernetes ServiceAccount tokens, queries cloud Instance Metadata Service (IMDS), or inspects /proc/<pid>/mem via ptrace.',
                      kind: 'fault',
                    },
                    {
                      from: 'host',
                      to: 'ext',
                      label: 'Exfiltration & Command-and-Control (C2)',
                      detail: 'Opens outbound TLS or DNS tunnel from a workload whose network profile normally serves inbound HTTP only.',
                      kind: 'fault',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Acronym Expansion & Detection First Principle">
                  <strong>MITRE ATT&amp;CK</strong> (Adversarial Tactics, Techniques, and Common Knowledge) catalogs adversary post-compromise behavior. While an attacker can recompile a binary to change its SHA-256 hash in milliseconds, they cannot easily avoid kernel system calls (<code>execve</code>, <code>ptrace</code>, <code>connect</code>) when executing code, inspecting credentials, or exfiltrating data.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                David Bianco&apos;s <strong>Pyramid of Pain</strong> explains why runtime telemetry focuses on Tactics, Techniques, and Procedures (TTPs): blocking IP addresses or file hashes is trivial for an adversary to rotate, whereas breaking behavioral invariants (e.g., an NGINX worker process spawning <code>curl</code> or calling <code>ptrace</code>) forces the attacker to redesign their entire toolchain.
              </p>
              <p>
                Every stage in the kill chain leaves distinct telemetry artifacts across process trees, kernel syscalls, cloud control-plane audit logs (CloudTrail / Kubernetes API audit), and egress flows.
              </p>
            </>
          ),
          references: [
            {
              label: 'MITRE ATT&CK: Design and Philosophy',
              authors: 'B. E. Strom, A. Applebaum, D. P. Miller, K. C. Nickels, A. G. Pennington, C. B. Thomas',
              venue: 'MITRE Technical Report',
              year: 2018,
            },
          ],
        },
        {
          id: 'ebpf-falco-tetragon-telemetry',
          title: 'Kernel Telemetry: auditd vs. eBPF (Falco & Cilium Tetragon)',
          subtitle: 'Observing execve, ptrace, memfd_create, and socket exits safely inside the Linux kernel',
          tag: 'Internals · Kernel Telemetry',
          fragments: 1,
          takeaway:
            'Kernel eBPF tracepoints and BPF Linux Security Module (LSM) hooks filter events in-kernel and stream structured metadata over a zero-copy ring buffer, avoiding auditd Netlink drops and user-space bypasses.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <EbpfFalcoTelemetrySvg />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Falco Detection vs. Tetragon Inline Enforcement">
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <li>
                      <strong>Async Telemetry (Falco):</strong> Verified <strong>Extended Berkeley Packet Filter (eBPF)</strong> probes enrich events with Process/User IDs and stream them over ring buffers to a <strong>Security Information and Event Management (SIEM)</strong> pipeline (<code>--modern-bpf</code> requires Linux <code>&gt;= 5.8</code> BTF/CO-RE).
                    </li>
                    <li>
                      <strong>Inline Enforcement &amp; Staging (Cilium Tetragon):</strong> Evaluates policies synchronously on <strong>Linux Security Module (LSM)</strong> hooks to issue <code>SIGKILL</code> before a forbidden syscall returns—always stage policies in observe/audit mode first and alert on ring-buffer drops so untuned rules do not kill production services.
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did cloud-native fleets migrate from <code>auditd</code> to eBPF? Traditional Linux <code>auditd</code> serializes rule matches over a single Netlink socket and evaluates string filters expensively; under heavy container scheduling or fork/exec workloads, Netlink buffers overflow and silently drop forensic records.
              </p>
              <p>
                Kernel eBPF runs directly on syscall tracepoints (<code>raw_syscalls/sys_enter</code>, <code>sched_process_exec</code>) and reads <code>task_struct</code>, namespace IDs, and cgroup paths directly in kernel memory, discarding benign events before copying a single byte to user space.
              </p>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation — eBPF & BPF LSM Hooks',
              venue: 'kernel.org',
              year: 2024,
            },
            {
              label: 'CNCF Falco & Cilium Tetragon Runtime Security Architecture',
              venue: 'CNCF / eBPF Foundation',
              year: 2024,
            },
          ],
        },
        {
          id: 'sigma-rules-and-snr-hygiene',
          title: 'Portable Sigma Rules & Alert Signal-to-Noise Hygiene',
          subtitle: 'Avoiding SOC alert fatigue by pairing behavioral invariants with strict baseline suppression',
          tag: 'Mechanism · Detection Engineering',
          fragments: 1,
          takeaway:
            'A noisy rule that fires 500 false positives a day is functionally disabled; portable Sigma rules must correlate process ancestry, container immutability, and unexpected egress.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Daily False-Positive Alert Volume per 1,000 Pods (Lower = Higher Signal)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Raw auditd execve logging (unfiltered)',
                      sublabel: 'Alerts on every shell/cron/healthcheck invocation',
                      value: 48000,
                      displayValue: '~48,000 / day',
                      tone: 'danger',
                    },
                    {
                      label: 'Naive Indicator of Compromise (IOC) / IP blocklist',
                      sublabel: 'High churn; misses novel infrastructure',
                      value: 1200,
                      displayValue: '~1,200 / day',
                      tone: 'warn',
                    },
                    {
                      label: 'Single-signal Falco rule (e.g. curl run)',
                      sublabel: 'Triggered by legitimate debug or init scripts',
                      value: 140,
                      displayValue: '~140 / day',
                      tone: 'accent',
                    },
                    {
                      label: 'Tuned Sigma + eBPF ancestry correlation',
                      sublabel: 'Web worker -> memfd_create + external connect()',
                      value: 3,
                      displayValue: '1–3 / day (high fidelity)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Illustrative production Security Operations Center (SOC) alert volume comparing unfiltered syscall auditing against behavioral ancestry + immutability rules."
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Sigma Portability & Rule-Tuning Discipline">
                  <strong>Sigma</strong> is an open, vendor-neutral YAML schema that compiles a single behavioral rule into queries for multiple <strong>Security Information and Event Management (SIEM)</strong> backends (Splunk, Elastic, OpenSearch). To preserve <strong>Signal-to-Noise Ratio (SNR)</strong>, every rule needs an explicit <em>false-positive owner</em>, ancestry exclusions (for example, allowing package updates only during ephemeral CI image builds, never inside production runtime pods), and container-drift checks (flagging any binary executed after container boot that was absent from the immutable image layer).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the key property of immutable containers: in production, a container image filesystem should never spawn newly downloaded binaries. Checking whether an executed binary originated from the read-only rootfs or an overlayfs upperdir / <code>memfd:</code> descriptor turns vague heuristics into near-zero-false-positive detections.
              </p>
            </>
          ),
          references: [
            {
              label: 'Sigma — Generic Signature Format for SIEM Systems',
              venue: 'SigmaHQ Open Specification',
              year: 2024,
            },
          ],
        },
        {
          id: 'falco-ebpf-proc-triage-cli',
          title: 'CLI Forensics: Falco eBPF Triage & /proc/<pid>/exe Inspection',
          subtitle: 'Recovering fileless memfd payloads and deleted binaries before the process exits',
          tag: 'Internals · Forensic Triage',
          fragments: 1,
          takeaway:
            'Even if an attacker unlinks their binary on disk or runs from memfd_create(), the kernel holds an open inode reference at /proc/<pid>/exe that responders can hash and extract while the process lives.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Triage a Suspicious Runtime Alert via Falco & /proc"
                  filename="triage_runtime_alert.sh"
                  language="bash"
                  code={`# 1. Run Falco with modern eBPF probe & print JSON alerts for container drift
falco --modern-bpf -o json_output=true -r /etc/falco/falco_rules.yaml

# 2. Inspect suspicious Process ID (PID) command line & deleted / memfd executable
ls -la /proc/4812/exe        # Shows -> /tmp/implant (deleted) or /memfd:x (deleted)
cat /proc/4812/cmdline | tr '\\0' ' '; echo

# 3. Hash & stream the unlinked binary off-host (WORM S3 / attached forensic volume)
sha256sum /proc/4812/exe
aws s3 cp /proc/4812/exe s3://ir-forensics-worm/inc-041/pid_4812.elf   # Requires root/CAP_SYS_PTRACE

# 4. Inspect open File Descriptors (FDs) & live network sockets before isolation
lsof -p 4812
ss -tunap | grep 4812`}
                  steps={[
                    {
                      title: 'Enable Kernel Modern eBPF Telemetry',
                      lines: [2],
                      tag: 'falco --modern-bpf',
                      explanation:
                        'Uses CO-RE (Compile Once – Run Everywhere) BPF ring buffers (Linux >= 5.8 BTF required) without kernel header compilation, emitting structured JSON alerts with container ID, user ID, and parent process.',
                    },
                    {
                      title: 'Spot Unlinked or Fileless Execution',
                      lines: [5, 6],
                      tag: '/proc/<pid>/exe',
                      explanation:
                        'When malware deletes its ELF file after execve() or runs via memfd_create(), /proc/<pid>/exe resolves with "(deleted)" or "/memfd:..."—an immediate high-signal IOC.',
                    },
                    {
                      title: 'Stream the In-Memory ELF Off-Host via procfs',
                      lines: [9, 10],
                      tag: 'sha256sum & WORM',
                      explanation:
                        'With CAP_SYS_PTRACE/root, /proc/<pid>/exe exposes the open memfd/unlinked inode bytes; stream evidence directly to an external forensic volume or Write-Once-Read-Many (WORM) S3 bucket rather than the compromised rootfs.',
                    },
                    {
                      title: 'Enumerate Open FDs & C2 Sockets',
                      lines: [13, 14],
                      tag: 'lsof & ss',
                      explanation:
                        'lsof reveals hidden pipes, deleted log handles, and credentials; ss -tunap maps the exact remote IP/port and socket state for containment.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Why Killing the Process Too Early Destroys /proc/<pid>/exe">
                  Once the last open <strong>File Descriptor (FD)</strong> and process reference close, the kernel immediately frees the anonymous <code>memfd</code> pages and unlinked disk inode—making recovery of a fileless payload impossible unless volatile memory was captured first.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <code>/proc/&lt;pid&gt;/fd/</code> and <code>/proc/&lt;pid&gt;/maps</code> complement <code>/proc/&lt;pid&gt;/exe</code>: <code>maps</code> reveals anonymous <code>rwxp</code> memory regions injected via <code>mmap</code> or <code>mprotect</code>, while <code>/proc/&lt;pid&gt;/environ</code> captures leaked environment secrets passed at spawn time. Reading <code>/proc/&lt;pid&gt;/exe</code> requires matching UID/root or <code>CAP_SYS_PTRACE</code>, and streaming captures straight to an external forensic volume or immutable S3 WORM bucket avoids tampering or disk exhaustion on a compromised host.
              </p>
            </>
          ),
          references: [
            {
              label: 'Linux Programmer’s Manual — proc(5) & memfd_create(2)',
              venue: 'Linux man-pages Project',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-ebpf-runtime-detection',
          title: 'Retrieval Check · eBPF Telemetry & Fileless Execution',
          subtitle: 'Diagnose why kernel eBPF catches stealthy payloads that evade disk antivirus and auditd',
          tag: 'Check · Section 11.1',
          takeaway:
            'Kernel eBPF tracepoints intercept every raw syscall including memfd_create() and execveat() at the kernel boundary without Netlink drops or user-space hook tampering.',
          visual: (
            <CheckQuestion
              scenario="An attacker compromises a Go microservice container and executes a statically linked payload using memfd_create() followed by execveat(), bypassing libc and never touching disk."
              prompt="Why do kernel eBPF sensors like Falco and Cilium Tetragon reliably detect this payload where LD_PRELOAD hooks and disk scanners fail?"
              options={[
                {
                  id: 'a',
                  label: 'eBPF injects a shared library into Go binaries to rewrite static syscall instructions.',
                },
                {
                  id: 'b',
                  label: 'Every process must trap into kernel syscalls, which eBPF tracepoints inspect in-kernel.',
                },
                {
                  id: 'c',
                  label: 'eBPF periodically scans container overlay disks for known SHA-256 malware signatures.',
                },
                {
                  id: 'd',
                  label: 'eBPF forces user processes to forward plaintext logs across an unbuffered Netlink port.',
                },
              ]}
              correctId="b"
              explanation="Statically compiled Go or Rust binaries bypass libc and LD_PRELOAD hooks, and memfd_create() avoids writing files to disk. However, every process must still trap into the Linux kernel for memfd_create(), execveat(), and connect(), where eBPF tracepoints capture the event in-kernel over a zero-copy ring buffer."
            />
          ),
          notes: (
            <>
              <p>
                Option A is false because eBPF never patches user-space ELF binaries; Option C describes static disk AV; Option D describes legacy <code>auditd</code> Netlink queuing rather than eBPF ring buffers.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
