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

export const containerIsolationAndBreakoutsTopic: Topic = {
  id: 'container-isolation-and-breakouts',
  number: '6.2',
  title: 'Linux Container Isolation Internals & Breakouts',
  summary:
    'Deconstruct Linux namespaces, cgroups v2, Linux Capabilities, seccomp-bpf syscall filtering, and Linux Security Modules (LSM)—then trace classic container escapes via privileged mode, hostPID, docker.sock, and cgroup release_agent.',
  status: 'ready',
  sections: [
    {
      id: 'linux-container-internals-breakouts',
      number: '6.2.1',
      title: 'Namespaces, Capabilities, seccomp-bpf, LSM & Container Escapes',
      depth: 'internals',
      summary:
        'Understand why containers share one host kernel, how five Linux isolation primitives constrain processes, how to audit them with bash/kubectl, and how misconfigurations collapse into host root.',
      prerequisites: ['4.1.1', '6.1.1'],
      terms: [
        'Linux Namespaces',
        'Control Groups v2 (cgroups v2)',
        'Linux Capabilities',
        'CAP_SYS_ADMIN',
        'seccomp-bpf',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Containerized Process View vs. Shared Host Kernel Reality"
                  columns={['Kernel Isolation Layer', 'Inside Container View', 'Host Kernel Mechanism']}
                  steps={[
                    {
                      label: '1. Namespaces (Visibility)',
                      summary:
                        'Linux Namespaces partition global kernel views: Process ID (pid), Network (net), Mount (mnt), Inter-Process Communication (ipc), UNIX Time-Sharing hostname (uts), User/Group ID (user), and cgroup.',
                      status: 'normal',
                      state: {
                        'Process & Network': 'PID 1 (nginx), eth0 10.244.0.9, isolated /etc',
                        'Resource Limits': 'Unbounded unless cgroups v2 limits attached',
                        'Syscall Surface': 'Full host Linux kernel syscall table (~350+ calls)',
                      },
                    },
                    {
                      label: '2. cgroups v2 (Quotas)',
                      summary:
                        'Control Groups v2 (cgroups v2) enforce hierarchical CPU, memory, I/O, and PID limits so one noisy tenant cannot trigger host Out-of-Memory (OOM) starvation or fork bombs.',
                      status: 'normal',
                      state: {
                        'Process & Network': 'Host kernel actually tracks PID 48219 on veth3a',
                        'Resource Limits': 'cgroups v2: memory.max=512Mi, pids.max=128',
                        'Syscall Surface': 'Unified hierarchy prevents cgroup v1 escape tricks',
                      },
                    },
                    {
                      label: '3. Caps + seccomp-bpf + LSM',
                      summary:
                        'Linux Capabilities split UID 0 power; seccomp-bpf (Secure Computing Mode with Berkeley Packet Filter) allowlists syscalls; Linux Security Modules (AppArmor, SELinux, BPF LSM) enforce Mandatory Access Control (MAC).',
                      status: 'ok',
                      state: {
                        'Process & Network': 'Capabilities: drop ALL (no CAP_SYS_ADMIN / CAP_NET_RAW)',
                        'Resource Limits': 'LSM label: svirt_lxc_net_t blocks host file paths',
                        'Syscall Surface': 'seccomp-bpf blocks ~44 risky syscalls (kexec, ptrace, bpf)',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Shared Kernel = Shared Memory-Corruption Blast Radius">
                  Unlike a hardware Virtual Machine (VM), an Open Container Initiative (OCI) container shares the{' '}
                  <strong>single host Linux kernel</strong>. If an attacker bypasses <code>seccomp-bpf</code> or hits an
                  allowed syscall bug (like Dirty Pipe from Chapter 4), a kernel exploit compromises{' '}
                  <em>every container on the node</em>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two underused hardening controls deserve emphasis: (1) <strong>User Namespaces</strong> (<code>user</code>)
                map container <code>UID 0</code> to an unprivileged host UID (e.g., <code>100000</code>), neutralizing
                many host-file ownership attacks; and (2) <strong>BPF LSM</strong> (introduced in Linux 5.7) lets runtime
                security agents attach programmable extended Berkeley Packet Filter (eBPF) hooks directly into kernel
                LSM authorization points to block exploits inline.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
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
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Why CAP_SYS_ADMIN &amp; CAP_NET_RAW Matter">
                  <strong>CAP_SYS_ADMIN</strong> is &ldquo;the new root&rdquo;: it unlocks <code>mount()</code>,{' '}
                  <code>setns()</code>, <code>bpf()</code>, and cgroup/namespace manipulation—enough to escape most
                  containers. Even <strong>CAP_NET_RAW</strong> (enabled by default in Docker) lets an attacker craft raw
                  ARP/DNS/ICMP spoofing packets on bridge networks, so production Kubernetes Pods should drop{' '}
                  <code>ALL</code> and re-add only <code>CAP_NET_BIND_SERVICE</code> if needed.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice <code>Seccomp: 2</code> in <code>/proc/self/status</code>: mode <code>0</code> means unconfined,
                mode <code>1</code> allows only <code>read</code>, <code>write</code>, <code>_exit</code>, and{' '}
                <code>sigreturn</code>, and mode <code>2</code> attaches a custom <code>seccomp-bpf</code> filter program
                that inspects syscall numbers and scalar arguments (never dereferencing user-space pointers, preventing
                TOCTOU races inside the filter itself).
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
          subtitle: 'How privileged flags, hostPID, docker.sock, and cgroups v1 release_agent shatter isolation',
          tag: 'Internals · Escape Mechanics',
          fragments: 1,
          takeaway:
            'Every classic container breakout either exposes host kernel objects (/dev, hostPID, cgroup release_agent) or hands over a host root daemon socket (docker.sock).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Forensic Comparison of Four Container Escape Paths"
                  columns={['Breakout Vector', 'Exact Exploit Primitive', 'Host-Root Consequence & Fix']}
                  steps={[
                    {
                      label: '1. privileged: true',
                      summary:
                        'Setting privileged: true disables seccomp-bpf, removes LSM confinement, grants every Linux capability (CapEff=all), and exposes host /dev/* block devices.',
                      status: 'fault',
                      state: {
                        'Exposed Surface': 'All 41 capabilities + /dev/nvme0n1p1 + Seccomp: 0',
                        'Exploit Step': 'mount /dev/nvme0n1p1 /mnt/host && chroot /mnt/host',
                        'Defense': 'Forbid privileged: true; never grant CAP_SYS_ADMIN',
                      },
                    },
                    {
                      label: '2. hostPID: true',
                      summary:
                        'Sharing the host PID namespace exposes host PID 1 (systemd) and kubelet processes inside the container’s /proc filesystem.',
                      status: 'fault',
                      state: {
                        'Exposed Surface': 'Host /proc/1/ns/* + process memory/env vars',
                        'Exploit Step': 'nsenter -t 1 -m -u -i -n -p /bin/sh (with CAP_SYS_PTRACE/ADMIN)',
                        'Defense': 'Forbid hostPID, hostIPC, and hostNetwork via admission policy',
                      },
                    },
                    {
                      label: '3. hostPath: docker.sock',
                      summary:
                        'Mounting /var/run/docker.sock (or containerd.sock) gives the container direct HTTP/UNIX API access to the host container daemon running as root.',
                      status: 'fault',
                      state: {
                        'Exposed Surface': 'Unauthenticated UNIX socket to host root dockerd',
                        'Exploit Step': 'POST /containers/create {"Binds":["/:/host"],"Privileged":true}',
                        'Defense': 'Use rootless BuildKit/Kaniko instead of mounting docker.sock',
                      },
                    },
                    {
                      label: '4. cgroups v1 release_agent',
                      summary:
                        'With CAP_SYS_ADMIN on cgroups v1, an attacker mounts a writable cgroup, sets notify_on_release=1 and release_agent to a host-visible script, and exits a process.',
                      status: 'ok',
                      state: {
                        'Exposed Surface': 'Writable cgroups v1 root + CAP_SYS_ADMIN (Wilhelm 2019)',
                        'Exploit Step': 'Host kernel executes release_agent as root in initial NS',
                        'Defense': 'Migrate to cgroups v2 (no release_agent) + drop CAP_SYS_ADMIN',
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
                In Felix Wilhelm&apos;s famous 2019 <code>release_agent</code> breakout, notice why it worked even without
                explicitly mounting host disks: the container&apos;s overlayfs upperdir path on the host was visible inside{' '}
                <code>/etc/mtab</code> (<code>upperdir=/var/lib/docker/overlay2/.../diff</code>), so writing an exploit
                script inside the container simultaneously placed it at a known host path that the host kernel invoked
                when the empty cgroup released! Moving modern Linux distributions and Kubernetes nodes to{' '}
                <strong>cgroups v2</strong> eliminated <code>release_agent</code> completely.
              </p>
            </>
          ),
        },
        {
          id: 'check-container-isolation',
          title: 'Diagnostic Check: Container Isolation & Breakout Mechanics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2',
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
                Distractor check: Option C is doubly wrong—<code>release_agent</code> only existed in <code>cgroups v1</code>{' '}
                (and required <code>CAP_SYS_ADMIN</code>), not <code>cgroups v2</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
