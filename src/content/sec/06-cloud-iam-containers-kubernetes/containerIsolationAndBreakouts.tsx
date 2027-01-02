import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';

const INSPECT_CONTAINER_BASH = `# 1. Inspect process identity, effective capabilities & seccomp inside a Pod
grep -E '^(Uid|Gid|CapEff|CapBnd|Seccomp|NoNewPrivs):' /proc/self/status

# 2. Decode the 64-bit CapEff hex mask into human-readable Linux Capabilities
capsh --decode=00000000a80425fb

# 3. Verify from outside using kubectl (Pod SecurityContext & capabilities)
kubectl get pod api-7f9d -n prod -o jsonpath='{.spec.containers[0].securityContext}'

# 4. Audit Kubernetes RBAC permissions for the Pod's ServiceAccount
kubectl auth can-i --as=system:serviceaccount:prod:api-sa --list -n prod`;

function VmVsContainerSvg() {
  return (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of Virtual Machines with separate guest OS kernels over a hypervisor versus Containers sharing a single host Linux kernel isolated by namespaces, cgroups, capabilities, seccomp-bpf, and OverlayFS"
    >
      {/* Left: Virtual Machines */}
      <rect x="14" y="10" width="398" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="213" y="34" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        Virtual Machines (VMs) — Separate Guest Kernels
      </text>
      <text x="213" y="50" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Strong hardware boundary · Heavier RAM &amp; slower boot (seconds)
      </text>

      {/* VM A */}
      <rect x="30" y="66" width="174" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="117" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        App A + Libs
      </text>
      <text x="117" y="100" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        Virtual RAM / Disk
      </text>
      <rect x="30" y="116" width="174" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="117" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Guest OS Kernel A
      </text>
      <text x="117" y="150" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Isolated kernel memory
      </text>

      {/* VM B */}
      <rect x="222" y="66" width="174" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="309" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        App B + Libs
      </text>
      <text x="309" y="100" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--purple)">
        Virtual RAM / Disk
      </text>
      <rect x="222" y="116" width="174" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="309" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Guest OS Kernel B
      </text>
      <text x="309" y="150" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Isolated kernel memory
      </text>

      {/* Hypervisor */}
      <rect x="30" y="172" width="366" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="213" y="195" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Hypervisor (Hardware VT-x / AMD-V Enforcement)
      </text>

      {/* Hardware */}
      <rect x="30" y="218" width="366" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="213" y="239" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text-secondary)">
        Physical Server Hardware (CPU / RAM / Disk / NIC)
      </text>

      {/* Right: Containers */}
      <rect x="428" y="10" width="398" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="627" y="34" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        Linux Containers — One Shared Host Kernel
      </text>
      <text x="627" y="50" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Fast startup (~50 ms), tiny footprint · Shared kernel blast radius
      </text>

      {/* Container A */}
      <rect x="444" y="66" width="174" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="531" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Container A + Libs
      </text>
      <text x="531" y="100" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">
        NS + cgroup + OverlayFS
      </text>
      <text x="531" y="114" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Caps + seccomp-bpf
      </text>

      {/* Container B */}
      <rect x="636" y="66" width="174" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="723" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Container B + Libs
      </text>
      <text x="723" y="100" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--purple)">
        NS + cgroup + OverlayFS
      </text>
      <text x="723" y="114" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Caps + seccomp-bpf
      </text>

      {/* Syscall arrows */}
      <line x1="531" y1="124" x2="531" y2="146" stroke="var(--danger)" strokeWidth="1.8" />
      <line x1="723" y1="124" x2="723" y2="146" stroke="var(--danger)" strokeWidth="1.8" />
      <rect x="466" y="129" width="322" height="16" rx="3" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="627" y="140.5" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        BOTH call syscalls directly into ONE Host Kernel
      </text>

      {/* Shared Host Kernel */}
      <rect x="444" y="150" width="366" height="60" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="627" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Shared Host Linux Kernel (Host OS)
      </text>
      <text x="627" y="194" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        1 kernel exploit in Container A compromises Container B &amp; Host
      </text>

      {/* Hardware */}
      <rect x="444" y="218" width="366" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="627" y="239" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text-secondary)">
        Physical Server Hardware (CPU / RAM / Disk / NIC)
      </text>
    </svg>
  );
}

function OverlayFsTraceSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="OverlayFS layered filesystem diagram comparing default writable UpperDir copy-on-write against hardened readOnlyRootFilesystem with explicit writable tmpfs mount at /tmp"
    >
      <rect x="10" y="8" width="820" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="11.8" fontWeight="700" fill="var(--text)">
        OverlayFS &amp; Read-Only Root Filesystem: How Container Disk Layers Work
      </text>
      <text x="26" y="47" fontSize="9.4" fill="var(--text-muted)">
        Containers stack immutable image layers (LowerDir) beneath one writable layer (UpperDir) using Copy-on-Write (CoW).
      </text>

      {/* Left: Default Writable RootFS */}
      <rect x="26" y="64" width="380" height="158" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="216" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Default: Writable UpperDir (Riskier)
      </text>

      <rect x="44" y="96" width="344" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="216" y="116" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Merged View (/) seen by container process
      </text>

      <rect x="44" y="136" width="344" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="216" y="151" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        UpperDir (RW): CoW copies modified files here
      </text>
      <text x="216" y="164" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Attacker writes backdoor to /etc/nginx.conf or /usr/local/bin
      </text>

      <rect x="44" y="178" width="344" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="216" y="198" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        LowerDir (RO): Shared immutable image layers
      </text>

      {/* Right: Hardened Read-Only RootFS */}
      <rect x="434" y="64" width="380" height="158" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="624" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Hardened: readOnlyRootFilesystem: true
      </text>

      <rect x="452" y="96" width="344" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="624" y="116" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Merged View (/): Read-only across entire rootfs
      </text>

      <rect x="452" y="136" width="210" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="557" y="151" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        UpperDir Writes: EROFS
      </text>
      <text x="557" y="164" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Cannot drop binaries or edit /etc
      </text>

      <rect x="670" y="136" width="126" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="733" y="151" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        /tmp (tmpfs)
      </text>
      <text x="733" y="164" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        noexec, size-capped
      </text>

      <rect x="452" y="178" width="344" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="624" y="198" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        LowerDir (RO): Immutable signed image (distroless)
      </text>
    </svg>
  );
}

export const containerIsolationAndBreakoutsTopic: Topic = {
  id: 'container-isolation-and-breakouts',
  number: '8.2',
  title: 'Linux Container Isolation Internals & Breakouts',
  summary:
    'Deconstruct Linux namespaces, cgroups v2, Linux Capabilities, seccomp-bpf syscall filtering, OverlayFS, and Linux Security Modules (LSM)—then trace classic container escapes via privileged/docker.sock, hostPath/hostPID, shared-kernel CVEs, and capability abuse.',
  status: 'ready',
  sections: [
    {
      id: 'linux-container-internals-breakouts',
      number: '8.2.1',
      title: 'Namespaces, Capabilities, seccomp-bpf, LSM & Container Escapes',
      depth: 'internals',
      summary:
        'Understand why containers share one host kernel, how Linux isolation primitives constrain processes, how to audit them with bash/kubectl, and how misconfigurations or kernel bugs collapse into host root.',
      prerequisites: ['5.1.1', '8.1.1'],
      terms: [
        'Linux Namespaces',
        'Control Groups v2 (cgroups v2)',
        'Linux Capabilities',
        'CAP_SYS_ADMIN',
        'seccomp-bpf',
        'OverlayFS',
        'Linux Security Module (LSM)',
        'cgroups release_agent',
      ],
      slides: [
        {
          id: 'container-isolation-layers',
          title: 'Containers Are Not VMs: Five Kernel Isolation Primitives',
          subtitle: 'Every containerized process still executes system calls directly on the shared host Linux kernel',
          tag: 'Concept · Kernel Isolation',
          fragments: 1,
          takeaway:
            'A Linux container is an ordinary host process isolated by Namespaces (visibility), cgroups v2 (quotas), Capabilities, seccomp-bpf, and LSM Mandatory Access Control.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <VmVsContainerSvg />

                  <StateTrace
                    title="Inside a Linux Container: Five Isolation Layers Working Together"
                    columns={['Kernel Layer', 'Plain-English Job', 'Concrete Setting / Example']}
                    steps={[
                      {
                        label: '1. Namespaces (Visibility)',
                        summary:
                          'Partitions what a process can SEE across 7 kernel views: pid (process IDs), net (IP/ports), mnt (filesystems), ipc (shared memory), uts (hostname), user (UID mapping), and cgroup.',
                        status: 'normal',
                        state: {
                          'Inside Container': 'Sees PID 1 (nginx) & eth0 10.244.0.9 only',
                          'Host Kernel Reality': 'Actually tracks PID 48219 on host veth3a',
                          'Syscall Surface': 'Full host Linux syscall table (~350 calls)',
                        },
                      },
                      {
                        label: '2. cgroups v2 (Quotas)',
                        summary:
                          'Control Groups v2 enforce strict CPU, memory, disk I/O, and process-count ceilings so one noisy or attacked app cannot starve the host node.',
                        status: 'normal',
                        state: {
                          'Inside Container': 'Sees normal RAM/CPU allocation',
                          'Host Kernel Reality': 'memory.max=512Mi, pids.max=128 enforced',
                          'Syscall Surface': 'Unified v2 tree removes cgroup v1 escape hook',
                        },
                      },
                      {
                        label: '3. Caps + seccomp-bpf + LSM',
                        summary:
                          'Capabilities split root (UID 0) into smaller rights. A syscall is an app’s request to the kernel; seccomp-bpf uses a small safe filter (BPF) to block risky syscalls. LSMs (AppArmor/SELinux) label which host files/ports a process may touch.',
                        status: 'ok',
                        state: {
                          'Inside Container': 'UID 1000, CapEff=0 (drop ALL), Seccomp: 2',
                          'Host Kernel Reality': 'LSM label blocks host paths outside container',
                          'Syscall Surface': 'seccomp-bpf blocks ~44 risky calls (bpf, kexec, ptrace)',
                        },
                      },
                    ]}
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Shared Kernel = Shared Memory-Corruption Blast Radius">
                  Unlike a hardware Virtual Machine (VM), a standard Linux container shares the{' '}
                  <strong>single host Linux kernel</strong>. If an attacker hits a bug in an allowed syscall—for example{' '}
                  <strong>Dirty Pipe (CVE-2022-0847)</strong>, where an uninitialized pipe-buffer flag lets an
                  unprivileged process overwrite read-only host files cached in memory—a single container compromises{' '}
                  <em>every container on that node</em>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the left and right halves of the diagram carefully. A <strong>Virtual Machine</strong> runs a
                complete second operating system kernel inside hardware-enforced walls (VT-x or AMD-V). If App A crashes
                or exploits its guest kernel, App B&apos;s guest kernel is untouched. A <strong>Linux container</strong>,
                by contrast, is simply a regular Linux process running on the <em>same</em> host kernel—which is why
                containers boot in ~50 milliseconds instead of several seconds.
              </p>
              <p>
                Because there is no hypervisor between App A and the host kernel, Linux stacks five software guardrails
                shown in the trace below the diagram: <strong>Namespaces</strong> (7 separate views so the container
                cannot see host processes or files), <strong>cgroups v2</strong> (resource quotas preventing fork bombs
                or memory exhaustion), <strong>Capabilities</strong> (breaking all-powerful root into separate switches),{' '}
                <strong>seccomp-bpf</strong> (a fast allowlist filter checking every system call number before the
                kernel executes it), and <strong>Linux Security Modules (LSMs)</strong> such as AppArmor, SELinux, or BPF
                LSM (mandatory rules restricting file paths and network sockets even for privileged code).
              </p>
              <p>
                One extra gem worth knowing: <strong>User Namespaces</strong> map container <code>UID 0</code> (root
                inside the container) to an unprivileged host ID like <code>UID 100000</code>—so even if a process
                escapes a file check, the host treats it as an ordinary low-privilege user.
              </p>
            </>
          ),
        },
        {
          id: 'overlayfs-and-readonly-rootfs',
          title: 'OverlayFS & Read-Only Root Filesystems (Immutable Containers)',
          subtitle: 'Stopping attackers from modifying app binaries or dropping persistent tools on disk',
          tag: 'Mechanism · Filesystem Layers',
          fragments: 1,
          takeaway:
            'Setting readOnlyRootFilesystem: true disables writable OverlayFS UpperDir layers, blocking disk-based persistence while permitting narrow noexec /tmp mounts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <OverlayFsTraceSvg />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Immutable Rootfs + Distroless Images Cut Post-Exploitation">
                  Pair <code>readOnlyRootFilesystem: true</code> with minimal <strong>distroless</strong> images (no{' '}
                  <code>bash</code>, <code>curl</code>, or package manager inside the image) and mount writable{' '}
                  <code>tmpfs</code> / <code>emptyDir</code> volumes only where apps truly write (such as{' '}
                  <code>/tmp</code>). Even if an attacker achieves code execution, they receive <code>EROFS</code>{' '}
                  (Read-only file system) when trying to alter config files or drop binaries onto disk.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                How can 50 containers run the same 100 MB web image without wasting 5 GB of disk space? Through{' '}
                <strong>OverlayFS</strong>, a layered union filesystem using <em>Copy-on-Write (CoW)</em>. The base
                container image sits in read-only <code>LowerDir</code> layers shared across every container on the host.
              </p>
              <p>
                Look at the left panel: by default, Docker and Kubernetes add a writable <code>UpperDir</code> layer on
                top. If an attacker exploits a web bug and runs <code>echo &quot;evil&quot; &gt;&gt; /etc/nginx.conf</code>,
                Linux silently copies <code>nginx.conf</code> up into <code>UpperDir</code> and edits the copy—leaving
                the base image untouched, yet persisting the attacker&apos;s backdoor for the lifetime of that container.
              </p>
              <p>
                Now look at the right panel: flipping <code>readOnlyRootFilesystem: true</code> disables writes to{' '}
                <code>UpperDir</code> entirely. Any attempt to write outside an explicitly mounted volume fails
                immediately with the kernel error <code>EROFS</code>. Apps that legitimately need scratch space (like
                file uploads or sockets) receive a tiny, memory-backed <code>tmpfs</code> mounted only at{' '}
                <code>/tmp</code>, ideally with <code>noexec</code> so dropped scripts cannot run directly.
              </p>
            </>
          ),
        },
        {
          id: 'capabilities-seccomp-walkthrough',
          title: 'Inspecting Capabilities, seccomp-bpf & Pod Security in Bash',
          subtitle: 'Auditing live /proc/self/status bitmasks and Kubernetes SecurityContext with CLI tools',
          tag: 'Internals · CLI Inspection',
          fragments: 1,
          takeaway:
            'Inspect /proc/self/status (CapEff, Seccomp, NoNewPrivs) and drop ALL Linux capabilities while enabling seccomp-bpf and NoNewPrivs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <CodeWalkthrough
                    title="Auditing Container Isolation & RBAC from Shell + kubectl"
                    filename="audit-container.sh"
                    language="bash"
                    code={INSPECT_CONTAINER_BASH}
                    steps={[
                      {
                        title: 'Read /proc/self/status security fields',
                        lines: [1, 2],
                        tag: 'PROCFS',
                        explanation:
                          'Checks numeric UID/GID, Effective Capabilities (CapEff), Bounding Set (CapBnd), Seccomp mode (0=disabled, 1=strict, 2=seccomp-bpf filter), and NoNewPrivs (1 prevents setuid/file-cap privilege escalation across execve).',
                      },
                      {
                        title: 'Decode the 64-bit CapEff bitmask',
                        lines: [4, 5],
                        tag: 'CAPABILITIES',
                        explanation:
                          'Default Docker/containerd mask 00000000a80425fb keeps ~14 capabilities (including CAP_NET_RAW for packet crafting) while dropping CAP_SYS_ADMIN. Hardened pods set capabilities.drop: ["ALL"] so CapEff becomes 0000000000000000.',
                      },
                      {
                        title: 'Verify Kubernetes Pod securityContext',
                        lines: [7, 8],
                        tag: 'KUBECTL',
                        explanation:
                          'Uses kubectl jsonpath to confirm runAsNonRoot: true, allowPrivilegeEscalation: false (which sets PR_SET_NO_NEW_PRIVS), drop: ["ALL"], and seccompProfile.type: RuntimeDefault.',
                      },
                      {
                        title: 'Audit Pod ServiceAccount RBAC scope',
                        lines: [10, 11],
                        tag: 'RBAC',
                        explanation:
                          'Lists every Kubernetes API verb/resource reachable by the Pod’s ServiceAccount token—checking for dangerous cluster-wide read/exec/escalate rights.',
                      },
                    ]}
                  />

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                      gap: '0.45rem',
                    }}
                  >
                    {[
                      { name: 'CAP_SYS_ADMIN', tone: 'var(--danger)', desc: '“New root”: unlocks mount(), setns(), bpf(), and cgroup edits—enough to escape most containers.' },
                      { name: 'CAP_NET_RAW', tone: 'var(--warn)', desc: 'Enabled by default in Docker. Lets apps forge raw ARP/DNS/ICMP packets to spoof traffic on a bridge.' },
                      { name: 'CAP_NET_BIND_SERVICE', tone: 'var(--ok)', desc: 'Safe narrow right: binds ports below 1024 (like 80/443) without keeping full root power.' },
                    ].map((cap) => (
                      <div
                        key={cap.name}
                        style={{
                          minWidth: 0,
                          padding: '0.4rem 0.55rem',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg-subtle)',
                          border: '1px solid var(--border)',
                          borderTop: `2.5px solid ${cap.tone}`,
                          fontSize: '0.72rem',
                          lineHeight: 1.38,
                        }}
                      >
                        <div className="mono" style={{ fontWeight: 700, color: cap.tone }}>{cap.name}</div>
                        <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{cap.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Production Default: Drop ALL, Then Add Back Sparingly">
                  Hardened Kubernetes Pods set <code>capabilities.drop: [&quot;ALL&quot;]</code>,{' '}
                  <code>allowPrivilegeEscalation: false</code>, <code>runAsNonRoot: true</code>, and{' '}
                  <code>seccompProfile.type: RuntimeDefault</code>—re-adding only <code>CAP_NET_BIND_SERVICE</code> if
                  the app must listen on port 80 or 443.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four audit commands in order. Command 1 reads <code>/proc/self/status</code>, a virtual
                file the Linux kernel generates showing the exact security flags of your current process. Look at{' '}
                <code>Seccomp</code>: mode <code>0</code> means NO filter at all (unconfined); mode <code>1</code> is
                legacy strict mode allowing only four basic syscalls (<code>read</code>, <code>write</code>,{' '}
                <code>_exit</code>, <code>sigreturn</code>); and mode <code>2</code> runs a custom{' '}
                <code>seccomp-bpf</code> filter program that inspects syscall numbers and plain scalar arguments—never
                dereferencing user-space pointers, which stops time-of-check/time-of-use (TOCTOU) tampering inside the
                filter.
              </p>
              <p>
                Command 2 decodes the hexadecimal <code>CapEff</code> bitmask with <code>capsh</code>. A healthy hardened
                container prints zero capabilities (<code>0000000000000000</code>). Notice the three capability cards
                below: <code>CAP_SYS_ADMIN</code> is practically equivalent to host root, <code>CAP_NET_RAW</code> is
                silently left on by default in Docker and enables packet spoofing, while{' '}
                <code>CAP_NET_BIND_SERVICE</code> is safe to re-add when binding low ports.
              </p>
              <p>
                Finally, Commands 3 and 4 zoom out to Kubernetes: verify the Pod&apos;s <code>securityContext</code> (in
                particular <code>NoNewPrivs: 1</code>, which stops <code>setuid</code> binaries like <code>sudo</code>{' '}
                from regaining root) and check which Kubernetes API actions the Pod&apos;s ServiceAccount can invoke.
              </p>
            </>
          ),
          references: [
            {
              label: 'Linux Programmer’s Manual: capabilities(7) & seccomp(2)',
              venue: 'The Linux Kernel Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'container-breakout-vectors',
          title: 'Four Classic Container Breakout Mechanics',
          subtitle: 'Privileged / docker.sock, hostPath / hostPID, shared-kernel CVEs, and capability escapes',
          tag: 'Internals · Escape Mechanics',
          fragments: 1,
          takeaway:
            'Every classic container breakout either exposes host objects (/dev, hostPath, hostPID), hands over docker.sock, exploits the shared kernel, or abuses CAP_SYS_ADMIN.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Forensic Comparison of the Four Classic Container Escape Paths"
                  columns={['Breakout Vector', 'Exact Exploit Primitive', 'Host-Root Consequence & Fix']}
                  steps={[
                    {
                      label: '1. Privileged / docker.sock',
                      summary:
                        'privileged: true turns off seccomp/LSM, grants every capability, and exposes host disks (/dev/nvme*). Mounting /var/run/docker.sock gives direct HTTP/UNIX control over the host root container daemon.',
                      status: 'fault',
                      state: {
                        'Exposed Surface': 'All 41 caps + /dev/* OR host root dockerd socket',
                        'Exploit Step': 'mount /dev/nvme0n1p1 /mnt  OR  POST /containers/create (bind /)',
                        'Defense': 'Forbid privileged: true; use rootless BuildKit/Kaniko for builds',
                      },
                    },
                    {
                      label: '2. hostPath / hostPID',
                      summary:
                        'Mounting host folders (like /etc or /var/log) leaks host secrets and SSH keys. Sharing hostPID: true exposes host PID 1 (systemd) and kubelet inside the container’s /proc.',
                      status: 'fault',
                      state: {
                        'Exposed Surface': 'Host filesystem paths OR /proc/1/ns/* + env vars',
                        'Exploit Step': 'Overwrite host cron/SSH key OR nsenter -t 1 -m -n -p /bin/sh',
                        'Defense': 'Block hostPath, hostPID, hostIPC, hostNetwork via admission',
                      },
                    },
                    {
                      label: '3. Shared-Kernel CVE',
                      summary:
                        'Even an unprivileged container calls the host kernel directly. Bugs like Dirty Pipe (CVE-2022-0847: an uninitialized pipe-buffer flag) let unprivileged code overwrite read-only host files cached in memory.',
                      status: 'fault',
                      state: {
                        'Exposed Surface': 'Shared host Linux kernel (~300+ reachable syscalls)',
                        'Exploit Step': 'Overwrite cached host SUID binary (/usr/bin/su) or runc',
                        'Defense': 'Patch host kernel promptly; isolate untrusted code in MicroVMs/gVisor',
                      },
                    },
                    {
                      label: '4. Capability Escape',
                      summary:
                        'Granting CAP_SYS_ADMIN on cgroups v1 lets an attacker mount a writable cgroup, set release_agent to a script inside the container’s OverlayFS upperdir, and exit a process—triggering host-root execution.',
                      status: 'ok',
                      state: {
                        'Exposed Surface': 'CAP_SYS_ADMIN + writable cgroups v1 (Wilhelm 2019)',
                        'Exploit Step': 'Host kernel invokes release_agent script as root in host NS',
                        'Defense': 'Use cgroups v2 (no release_agent) + capabilities.drop: ["ALL"]',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="The CI Runner docker.sock Trap">
                  Teams often mount <code>/var/run/docker.sock</code> into CI pods to build container images faster. Even
                  with <code>privileged: false</code>, <code>capabilities.drop: [&quot;ALL&quot;]</code>, and{' '}
                  <code>seccomp</code> enabled inside the pod, any untrusted PR build script can ask the host daemon to
                  spawn a privileged sibling container mounting <code>/</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four classic breakout families—every real-world container escape fits into one of these
                four buckets. First, <strong>privileged mode and <code>docker.sock</code></strong>: setting{' '}
                <code>privileged: true</code> effectively removes the container walls, while mounting{' '}
                <code>docker.sock</code> lets a locked-down container ask the host&apos;s root-level Docker daemon to
                launch a brand-new privileged container on its behalf.
              </p>
              <p>
                Second, <strong><code>hostPath</code> and <code>hostPID</code></strong>: mounting a host folder pokes a
                literal hole in the mount namespace (allowing cron-job or SSH-key tampering), and enabling{' '}
                <code>hostPID</code> lets the container inspect host PID 1 and enter host namespaces using{' '}
                <code>nsenter</code>.
              </p>
              <p>
                Third, <strong>shared-kernel CVEs</strong>: unlike the first two vectors, this requires <em>zero</em>{' '}
                misconfiguration. Because every container shares one Linux kernel, a bug like Dirty Pipe (CVE-2022-0847)
                lets an ordinary non-root container overwrite read-only host binaries cached in RAM. Patching quickly
                helps, and sandboxing untrusted workloads in gVisor or Firecracker (Section 8.3) shrinks the risk even
                further.
              </p>
              <p>
                Fourth, <strong>capability escape</strong>: in Felix Wilhelm&apos;s 2019 <code>release_agent</code>{' '}
                breakout, an attacker with <code>CAP_SYS_ADMIN</code> read the container&apos;s host-side OverlayFS{' '}
                <code>upperdir</code> path from <code>/etc/mtab</code>, wrote a shell script there, and asked the host
                kernel to run it as root when a cgroup v1 subgroup emptied. Migrating nodes to <strong>cgroups v2</strong>{' '}
                removed <code>release_agent</code> completely.
              </p>
            </>
          ),
        },
        {
          id: 'check-container-isolation',
          title: 'Diagnostic Check: Container Isolation & Breakout Mechanics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2',
          takeaway:
            'Pod namespaces, capabilities, and seccomp only govern processes inside the Pod; mounting docker.sock delegates host-root execution to the host daemon.',
          visual: (
            <CheckQuestion
              scenario="A Continuous Integration (CI) Pod runs with privileged: false, runAsNonRoot: true, capabilities.drop: [ALL], and RuntimeDefault seccomp. To let builds run `docker build`, the team adds volumeMount hostPath: /var/run/docker.sock."
              prompt="Why can a malicious pull-request build script inside this hardened Pod still gain full root execution on the Kubernetes worker node?"
              options={[
                {
                  id: 'a',
                  label: 'RuntimeDefault seccomp automatically disables user namespaces whenever hostPath is present',
                  detail: 'Kubernetes disables seccomp filtering on any container with non-empty volumeMounts.',
                },
                {
                  id: 'b',
                  label: 'Dropping ALL capabilities forces the kernel to fall back to Discretionary Access Control',
                  detail: 'Without capabilities, processes inherit the host node UID 0 file descriptors via /proc.',
                },
                {
                  id: 'c',
                  label: 'The cgroups v2 release_agent triggers host root execution whenever the build exits',
                  detail: 'Exiting a cgroups v2 subgroup executes the release_agent script on the host node.',
                },
                {
                  id: 'd',
                  label: 'The UNIX socket lets the Pod instruct the host root dockerd daemon to mount /',
                  detail: 'Host dockerd runs outside the Pod’s namespaces and launches privileged sibling containers.',
                },
              ]}
              correctId="d"
              explanation="Capabilities, seccomp-bpf, and namespaces only restrict syscalls issued inside the Pod. Sending HTTP requests over /var/run/docker.sock delegates container creation to the host’s dockerd process, which runs as root in the host namespaces and happily mounts the host root filesystem (/) into a new privileged sibling container. (Note also that cgroups v2 has no release_agent.)"
            />
          ),
          notes: (
            <>
              <p>
                Walk through why each distractor fails before celebrating the right answer. <strong>Option A</strong> is
                false: adding a <code>hostPath</code> mount never turns off <code>seccomp-bpf</code> or user namespaces.{' '}
                <strong>Option B</strong> is false: dropping all capabilities removes privileges cleanly; it never hands
                out host UID 0 descriptors. <strong>Option C</strong> is doubly wrong: the <code>release_agent</code>{' '}
                escape hook existed only in <code>cgroups v1</code> (not <code>v2</code>) and required{' '}
                <code>CAP_SYS_ADMIN</code>.
              </p>
              <p>
                <strong>Option D</strong> captures the real architectural lesson: Pod security controls only govern code
                executing <em>inside</em> the Pod&apos;s own namespaces. Sending a single HTTP-over-UNIX request to{' '}
                <code>/var/run/docker.sock</code> simply asks the host&apos;s root-privileged <code>dockerd</code> daemon
                to spawn a brand-new privileged container mounting <code>/</code>—completely bypassing every guardrail
                inside the CI Pod. Use rootless BuildKit or Kaniko instead of mounting the host daemon socket.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
