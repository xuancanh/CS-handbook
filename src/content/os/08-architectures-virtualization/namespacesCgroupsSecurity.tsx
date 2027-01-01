import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, SequenceDiagram } from '@/primitives';
import { CgroupCpuThrottleLab } from './labs/CgroupCpuThrottleLab';

function LinuxNamespacesVisual() {
  const nsItems = [
    { name: 'mnt', flag: 'CLONE_NEWNS', isolates: 'Mount points & VFS (Virtual File System) root (§9.4.1)', where: 'nsproxy' },
    { name: 'pid', flag: 'CLONE_NEWPID', isolates: 'Process ID numbering (container gets PID 1)', where: 'nsproxy' },
    { name: 'net', flag: 'CLONE_NEWNET', isolates: 'Network stack: NICs, veth (virtual Ethernet), routing (§9.4.2)', where: 'nsproxy' },
    { name: 'ipc', flag: 'CLONE_NEWIPC', isolates: 'SysV IPC (System V Inter-Process Comm) & POSIX queues/shm', where: 'nsproxy' },
    { name: 'uts', flag: 'CLONE_NEWUTS', isolates: 'Hostname & NIS (Network Info Service) domain (uname)', where: 'nsproxy' },
    { name: 'cgroup', flag: 'CLONE_NEWCGROUP', isolates: 'Virtualizes /proc/self/cgroup & /sys/fs/cgroup root view', where: 'nsproxy' },
    { name: 'time', flag: 'CLONE_NEWTIME', isolates: 'Per-container CLOCK_MONOTONIC / BOOTTIME offsets (Linux 5.6+)', where: 'nsproxy' },
    { name: 'user', flag: 'CLONE_NEWUSER', isolates: 'UID/GID maps & scoped POSIX capabilities (lives in struct cred)', where: 'cred->user_ns' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <div
        className="panel-box"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
          padding: '0.55rem 0.8rem',
          borderLeft: '3px solid var(--accent)',
        }}
      >
        <div className="mono" style={{ fontSize: '0.78rem' }}>
          <strong>task_struct</strong> → <code>nsproxy</code> (7 namespaces) + <code>cred-&gt;user_ns</code> (UID/GID &amp; caps)
        </div>
        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
          Syscalls: <code>clone()</code> · <code>unshare()</code> · <code>setns()</code>
        </div>
      </div>

      <div className="lab-grid-4">
        {nsItems.map((ns) => (
          <div
            key={ns.name}
            className="panel-box"
            style={{
              padding: '0.55rem 0.65rem',
              borderTop: `2.5px solid ${ns.name === 'user' ? 'var(--purple)' : 'var(--accent)'}`,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong className="mono" style={{ fontSize: '0.84rem', color: ns.name === 'user' ? 'var(--purple)' : 'var(--accent)' }}>
                {ns.name}
              </strong>
              <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-faint)' }}>
                {ns.where}
              </span>
            </div>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              {ns.flag}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.35 }}>
              {ns.isolates}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContainerBirthAndPid1Visual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <SequenceDiagram
        title="How runc / crun Creates a Container (6 Kernel Syscall Stages)"
        actors={[
          { id: 'runc', label: 'OCI Runtime (runc)', sublabel: 'Open Container Initiative' },
          { id: 'kernel', label: 'Linux Kernel', sublabel: 'VFS · cgroup · LSM' },
          { id: 'init', label: 'Container PID 1', sublabel: 'Isolated task_struct' },
        ]}
        steps={[
          {
            from: 'runc',
            to: 'kernel',
            label: '1. clone(CLONE_NEWPID | NEWNS | NEWNET | NEWIPC | NEWUTS | NEWCGROUP)',
            detail: 'Kernel allocates fresh nsproxy tables and spawns child as PID 1 inside the new PID namespace (while holding a global host PID).',
          },
          {
            from: 'runc',
            to: 'kernel',
            label: '2. Write child PID → /sys/fs/cgroup/.../cgroup.procs',
            detail: 'Attaches the container task to its cgroup v2 leaf before user code runs so CPU, memory, and pids limits apply from instruction 0.',
          },
          {
            from: 'init',
            to: 'kernel',
            label: '3. mount(overlayfs) + pivot_root(new_root, old_root) + umount2(old_root)',
            detail: 'Atomically swaps the root mount and detaches the host rootfs — unlike chroot(), there is no host root directory left to escape into.',
          },
          {
            from: 'init',
            to: 'kernel',
            label: '4. Drop POSIX caps + prctl(PR_SET_NO_NEW_PRIVS) + load seccomp-BPF',
            detail: 'Drops dangerous capabilities (CAP_SYS_ADMIN, etc.), disables setuid privilege gain, and attaches the kernel syscall allowlist (§9.3.2).',
          },
          {
            from: 'init',
            to: 'init',
            label: '5. execve("/app/server") → App runs as Container PID 1',
            detail: 'Replaces runc-init with the user entrypoint binary inside the sealed namespaces, cgroups, and seccomp sandbox.',
            kind: 'return',
          },
        ]}
      />

      <div className="lab-grid-2" style={{ fontSize: '0.77rem' }}>
        <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)', padding: '0.5rem 0.7rem' }}>
          <strong style={{ color: 'var(--danger)' }}>PID 1 Trap #1 — Ignored SIGTERM (30 s Deploy Stalls):</strong>{' '}
          Linux protects PID 1 from accidental death by suppressing default fatal actions for <code>SIGTERM</code> /{' '}
          <code>SIGINT</code>. If your app (e.g., a shell script or Python/Node entrypoint) doesn’t register an explicit
          signal handler, <code>kubectl delete pod</code> hangs for the full 30 s grace period before <code>SIGKILL</code>!
        </div>
        <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)', padding: '0.5rem 0.7rem' }}>
          <strong style={{ color: 'var(--warn)' }}>PID 1 Trap #2 — Unreaped Zombies:</strong>{' '}
          Orphaned grandchildren are reparented to container PID 1. If PID 1 never calls <code>waitpid(-1, ...)</code>,
          exited children accumulate as zombie <code>task_struct</code>s until <code>pids.max</code> is exhausted.{' '}
          <strong>Fix:</strong> Use a lightweight init (<code>tini</code> / <code>dumb-init</code> / <code>docker run --init</code>).
        </div>
      </div>
    </div>
  );
}

function CpuWeightVsMaxSvg() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 860 218"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
        role="img"
        aria-label="Comparison of cgroup v2 work-conserving cpu.weight proportional share versus non-work-conserving cpu.max token-bucket quota and Kubernetes requests versus limits mapping"
      >
        {/* Left: cpu.weight */}
        <rect x="10" y="10" width="414" height="198" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
        <text x="217" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
          1. cpu.weight — Work-Conserving Proportional Share
        </text>
        <text x="217" y="47" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          Range 1–10000 (default 100) · K8s: resources.requests.cpu
        </text>

        <rect x="24" y="58" width="386" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
        <text x="36" y="75" fontSize="9.2" fontWeight="700" fill="var(--text)">Host Has Idle Cores (Uncontended):</text>
        <rect x="36" y="83" width="362" height="22" rx="4" fill="var(--ok)" opacity="0.88" />
        <text x="217" y="98" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--bg)" fontFamily="var(--font-mono)">
          Pod A bursts freely across idle cores (0 ms throttle stall!)
        </text>

        <rect x="24" y="124" width="386" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="36" y="141" fontSize="9.2" fontWeight="700" fill="var(--text)">Host Saturated (Contended):</text>
        <rect x="36" y="149" width="242" height="20" rx="4" fill="var(--accent)" />
        <text x="157" y="162" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--bg)" fontFamily="var(--font-mono)">
          Pod A (weight 200) → 67%
        </text>
        <rect x="282" y="149" width="116" height="20" rx="4" fill="var(--warn)" />
        <text x="340" y="162" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--bg)" fontFamily="var(--font-mono)">
          Pod B (100) → 33%
        </text>
        <text x="36" y="186" fontSize="8" fill="var(--text-muted)">
          EEVDF/CFS (Linux CPU schedulers) split time by w_i / Σw.
        </text>

        {/* Right: cpu.max */}
        <rect x="436" y="10" width="414" height="198" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
        <text x="643" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
          2. cpu.max — Non-Work-Conserving Token Bucket
        </text>
        <text x="643" y="47" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          Format: QUOTA PERIOD (µs) · K8s: resources.limits.cpu
        </text>

        <rect x="450" y="58" width="386" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
        <text x="462" y="75" fontSize="9.2" fontWeight="700" fill="var(--text)">Example: limits.cpu = 2 → cpu.max = 200000 100000</text>
        <text x="462" y="92" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
          Bucket refills 200 ms CPU budget every 100 ms wall period
        </text>
        <text x="462" y="107" fontSize="8.2" fill="var(--text-secondary)">
          Shared across ALL threads in the cgroup simultaneously!
        </text>

        <rect x="450" y="124" width="386" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
        <text x="462" y="141" fontSize="9.2" fontWeight="700" fill="var(--danger)">Once 200 ms Bucket Hits 0 (Even on Idle 64-Core Host):</text>
        <rect x="462" y="149" width="60" height="20" rx="4" fill="var(--accent)" />
        <text x="492" y="162" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--bg)" fontFamily="var(--font-mono)">Burn</text>
        <rect x="526" y="149" width="298" height="20" rx="4" fill="var(--danger)" opacity="0.25" stroke="var(--danger)" strokeDasharray="3 2" />
        <text x="675" y="162" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)" fontFamily="var(--font-mono)">
          ALL THREADS FROZEN UNTIL NEXT PERIOD REFILL!
        </text>
        <text x="462" y="186" fontSize="8.2" fill="var(--text-muted)">
          Non-work-conserving: wastes idle host cores to enforce hard tenant ceiling.
        </text>
      </svg>

      <div className="panel-box" style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
        <span>
          <strong>Kubernetes Mapping:</strong> <code>requests.cpu: 2</code> → <code>cpu.weight</code> (proportional floor)
          &nbsp;|&nbsp; <code>limits.cpu: 2</code> → <code>cpu.max = 200000 100000</code> (hard 100 ms bucket)
        </span>
        <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
          Next slide: simulate 16 threads hitting this bucket!
        </span>
      </div>
    </div>
  );
}

function SeccompBpfInternalsSvg() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 860 202"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
        role="img"
        aria-label="Linux seccomp-BPF syscall filtering pipeline showing struct seccomp_data fields, cBPF filter evaluation, return actions, and why user pointer dereferencing is forbidden due to TOCTOU races"
      >
        <defs>
          <marker id="secArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
          <marker id="secOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
          <marker id="secWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
          </marker>
          <marker id="secDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
          </marker>
        </defs>

        {/* Step 1: User syscall */}
        <rect x="10" y="34" width="144" height="96" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="82" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Container Thread</text>
        <text x="82" y="72" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">syscall instruction</text>
        <text x="82" y="90" textAnchor="middle" fontSize="8" fill="var(--text-muted)">RAX = syscall nr</text>
        <text x="82" y="104" textAnchor="middle" fontSize="8" fill="var(--text-muted)">RDI..R9 = 6 raw args</text>
        <text x="82" y="118" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">(values / ptr addrs)</text>

        <line x1="154" y1="82" x2="180" y2="82" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#secArr)" />

        {/* Step 2: struct seccomp_data */}
        <rect x="184" y="16" width="212" height="132" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
        <text x="290" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)" fontFamily="var(--font-mono)">
          struct seccomp_data
        </text>
        <rect x="196" y="46" width="188" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="204" y="59" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">int nr; // e.g. __NR_bpf</text>
        <rect x="196" y="70" width="188" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="204" y="83" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">u32 arch; // AUDIT_ARCH_X86_64</text>
        <rect x="196" y="94" width="188" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="204" y="107" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">u64 instruction_pointer;</text>
        <rect x="196" y="118" width="188" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="204" y="131" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">u64 args[6]; // scalars only!</text>

        <line x1="396" y1="82" x2="422" y2="82" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#secArr)" />

        {/* Step 3: cBPF Filter */}
        <rect x="426" y="34" width="166" height="96" rx="7" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.6" />
        <text x="509" y="54" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">seccomp cBPF Filter</text>
        <text x="509" y="66" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">(classic Berkeley Packet Filter)</text>
        <text x="509" y="81" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">1. Check arch == X86_64</text>
        <text x="509" y="95" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">2. Match nr + flag bits</text>
        <text x="509" y="110" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">NO pointer deref!</text>
        <text x="509" y="123" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">(prevents TOCTOU race)</text>

        {/* Actions on right */}
        <line x1="592" y1="54" x2="634" y2="34" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#secOk)" />
        <rect x="638" y="14" width="212" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="648" y="29" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">SECCOMP_RET_ALLOW</text>
        <text x="648" y="42" fontSize="7.8" fill="var(--text-secondary)">Proceed into kernel syscall handler</text>

        <line x1="592" y1="82" x2="634" y2="82" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#secWarn)" />
        <rect x="638" y="62" width="212" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
        <text x="648" y="77" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">SECCOMP_RET_ERRNO(EPERM)</text>
        <text x="648" y="90" fontSize="7.8" fill="var(--text-secondary)">Reject cleanly (Docker default deny)</text>

        <line x1="592" y1="110" x2="634" y2="128" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#secDanger)" />
        <rect x="638" y="110" width="212" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
        <text x="648" y="125" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">SECCOMP_RET_KILL_PROCESS</text>
        <text x="648" y="138" fontSize="7.8" fill="var(--text-secondary)">Terminate process immediately (SIGSYS)</text>

        {/* Bottom bar: Default blocked syscalls */}
        <rect x="10" y="160" width="840" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="24" y="181" fontSize="8.8" fill="var(--text-secondary)">
          <tspan fontWeight="700" fill="var(--danger)">Default OCI/Docker Profile Blocks ~44+ Syscalls: </tspan>
          <tspan fontFamily="var(--font-mono)" fontSize="8.3">
            kexec_load · init_module · ptrace · bpf · mount · unshare · reboot · keyctl · io_uring_setup · userfaultfd
          </tspan>
        </text>
      </svg>

      <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)', padding: '0.45rem 0.7rem', fontSize: '0.78rem' }}>
        <strong>Why seccomp-BPF Cannot Inspect File Paths (TOCTOU Invariant):</strong> Because a syscall argument like{' '}
        <code>openat(fd, &quot;/etc/shadow&quot;, ...)</code> passes only a <em>user-space pointer</em> in{' '}
        <code>args[1]</code>, a sibling thread could swap the string in RAM <em>between</em> seccomp reading it and the
        kernel’s <code>copy_from_user()</code> (<strong>TOCTOU</strong> — Time-of-Check to Time-of-Use). Path-level
        access control therefore belongs to <strong>LSMs</strong> (Linux Security Modules — e.g., AppArmor / SELinux /
        Landlock), not seccomp!
      </div>
    </div>
  );
}

function UserNamespaceVisual() {
  return (
    <div className="lab-grid-2">
      <Fragment index={0} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
            Unprivileged User Namespaces &amp; UID/GID Mapping
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.8rem' }}>
            <div
              className="mono"
              style={{
                padding: '0.45rem 0.6rem',
                borderRadius: 6,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                fontSize: '0.74rem',
              }}
            >
              /proc/&lt;pid&gt;/uid_map: <strong>0  100000  65536</strong>
            </div>
            <div className="kv-list" style={{ fontSize: '0.79rem' }}>
              <div>
                <strong>Inside container:</strong> Process sees UID <code>0</code> (root) and holds full capabilities (
                <code>CAP_NET_ADMIN</code>, <code>CAP_SYS_ADMIN</code>) <em>only</em> over resources owned by its{' '}
                <code>user_ns</code>.
              </div>
              <div>
                <strong>On the host:</strong> Exact same kernel <code>task_struct</code> has real host UID{' '}
                <code>100000</code> (unprivileged!). If it escapes to host VFS, it cannot write host{' '}
                <code>/etc/shadow</code> or signal host root processes.
              </div>
              <div>
                <strong>Enables:</strong> Rootless Podman/Docker, unprivileged buildah/BuildKit, and Kubernetes{' '}
                <code>hostUsers: false</code> pods.
              </div>
            </div>
          </div>
        </div>
      </Fragment>

      <Fragment index={1} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
            The Attack Surface Paradox of CLONE_NEWUSER
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem' }}>
            <div
              style={{
                padding: '0.5rem 0.6rem',
                borderRadius: 6,
                background: 'var(--danger-soft)',
                border: '1px solid var(--danger-border)',
              }}
            >
              <strong>Paradox:</strong> Allowing any unprivileged user to call <code>unshare(CLONE_NEWUSER)</code>{' '}
              grants them scoped <code>CAP_NET_ADMIN</code> / <code>CAP_SYS_ADMIN</code> inside newly created{' '}
              <code>net</code> and <code>mnt</code> namespaces.
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>
              That unlocks massive, historically root-only Linux kernel attack surfaces — most famously{' '}
              <code>nf_tables</code> (netfilter), <code>overlayfs</code>, and complex packet/filesystem parsers —
              turning them into local privilege escalation (LPE) targets for any unprivileged process.
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              <strong>Mitigation:</strong> Hardened distros gate unprivileged userns via AppArmor profiles (Ubuntu
              24.04+) or sysctl restrictions (<code>kernel.unprivileged_userns_clone=0</code>), and containers
              block <code>unshare</code> via seccomp-BPF.
            </div>
          </div>
        </div>
      </Fragment>
    </div>
  );
}

function CgroupV2HierarchyVisual() {
  return (
    <div className="lab-grid-2">
      <Fragment index={0} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
            Legacy cgroup v1: Split Controller Trees (Broken Accounting)
          </div>
          <div
            className="mono"
            style={{
              padding: '0.5rem',
              borderRadius: 6,
              background: 'var(--bg-subtle)',
              fontSize: '0.72rem',
              lineHeight: 1.5,
              marginBottom: '0.45rem',
            }}
          >
            /sys/fs/cgroup/cpu/appA/task-42{'\n'}
            /sys/fs/cgroup/memory/teamB/task-42{'\n'}
            /sys/fs/cgroup/blkio/misc/task-42
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
            <li>
              A single process could live in unrelated <code>memory</code> and <code>blkio</code> hierarchies.
            </li>
            <li>
              <strong>Fatal flaw:</strong> Asynchronous page-cache writeback (dirty pages flushed by kernel{' '}
              <code>flusher</code> threads) could not be attributed to the originating container’s I/O cgroup —
              causing massive noisy-neighbor disk stalls.
            </li>
            <li>
              Inconsistent interfaces (<code>cpu.shares</code>, <code>cpu.cfs_quota_us</code>,{' '}
              <code>memory.limit_in_bytes</code>) and race-prone process migration.
            </li>
          </ul>
        </div>
      </Fragment>

      <Fragment index={1} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
            cgroup v2: Single Unified Tree &amp; “No Internal Process” Rule
          </div>
          <div
            className="mono"
            style={{
              padding: '0.5rem',
              borderRadius: 6,
              background: 'var(--bg-subtle)',
              fontSize: '0.72rem',
              lineHeight: 1.5,
              marginBottom: '0.45rem',
            }}
          >
            /sys/fs/cgroup/ (cgroup.subtree_control: +cpu +memory +io +pids){'\n'}
            ├── kubepods.slice/ (internal node: NO processes!){'\n'}
            │   ├── pod-a/ (leaf: cgroup.procs = [pid 101, 102]){'\n'}
            │   └── pod-b/ (leaf: cgroup.procs = [pid 205])
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
            <li>
              <strong>Unified hierarchy:</strong> Every process belongs to <em>one</em> cgroup across all
              controllers, enabling accurate cgroup-aware buffered writeback (<code>memory</code> +{' '}
              <code>io</code>).
            </li>
            <li>
              <strong>“No Internal Process” rule:</strong> A non-root cgroup with enabled child controllers cannot
              hold live processes directly — eliminating ambiguous parent-process vs. child-cgroup competition.
            </li>
            <li>
              <strong>PSI (Pressure Stall Information):</strong> <code>cpu.pressure</code>, <code>memory.pressure</code>,{' '}
              <code>io.pressure</code> quantify exact stall fractions (<code>some</code> / <code>full</code>).
            </li>
          </ul>
        </div>
      </Fragment>
    </div>
  );
}

function CgroupMemoryWatermarksVisual() {
  const tiers = [
    {
      knob: 'memory.max (e.g., 4 GiB)',
      kind: 'Hard Ceiling → Cgroup OOM (Out-of-Memory) Kill',
      desc: 'Absolute ceiling. If synchronous reclaim fails, kernel invokes cgroup OOM (Out-of-Memory) killer (or kills entire group atomically with memory.oom.group=1).',
      accent: 'var(--danger)',
    },
    {
      knob: 'memory.high (e.g., 3.4 GiB)',
      kind: 'Soft Throttle → Direct Reclaim & PSI Spike',
      desc: 'No OOM kill! Allocating threads enter direct reclaim + sleep throttling, raising memory.pressure (PSI — Pressure Stall Info) so systemd-oomd sheds load gracefully.',
      accent: 'var(--warn)',
    },
    {
      knob: 'memory.low (e.g., 1.5 GiB)',
      kind: 'Best-Effort Protection (Soft Floor)',
      desc: 'Kernel avoids reclaiming pages below memory.low unless global memory pressure cannot be satisfied from unprotected sibling cgroups.',
      accent: 'var(--accent)',
    },
    {
      knob: 'memory.min (e.g., 512 MiB)',
      kind: 'Hard Protection (Guaranteed Floor)',
      desc: 'Kernel NEVER reclaims below memory.min — even under severe global OOM pressure. Guarantees critical working sets (sshd, DB indexes).',
      accent: 'var(--ok)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 290px) 1fr', gap: '0.75rem', alignItems: 'stretch' }}>
        {/* Left: Vertical Memory-Usage Gauge SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.65rem', display: 'flex', alignItems: 'center' }}>
          <svg
            viewBox="0 0 264 282"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Vertical cgroup v2 memory usage gauge from 0 through memory.min, memory.low, memory.high, and memory.max showing reclaim, PSI throttling, and OOM kill zones"
          >
            <text x="132" y="14" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
              cgroup memory.current Gauge
            </text>

            {/* Zone 5: Above memory.max -> OOM KILL */}
            <rect x="26" y="24" width="92" height="36" rx="4" fill="var(--danger)" opacity="0.28" stroke="var(--danger)" strokeWidth="1.5" />
            <text x="72" y="45" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">OOM KILL</text>

            {/* Threshold line: memory.max */}
            <line x1="20" y1="60" x2="132" y2="60" stroke="var(--danger)" strokeWidth="2.2" />
            <text x="138" y="57" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">memory.max</text>
            <text x="138" y="69" fontSize="7.8" fill="var(--text-muted)">4.0 GiB (Hard cap)</text>

            {/* Zone 4: high..max -> Direct Reclaim + PSI Throttle */}
            <rect x="26" y="62" width="92" height="54" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
            <text x="72" y="84" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">Direct Reclaim</text>
            <text x="72" y="98" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">+ PSI Sleep</text>

            {/* Threshold line: memory.high */}
            <line x1="20" y1="116" x2="132" y2="116" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="4 2" />
            <text x="138" y="113" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">memory.high</text>
            <text x="138" y="125" fontSize="7.8" fill="var(--text-muted)">3.4 GiB (Throttle)</text>

            {/* Zone 3: low..high -> Normal Allocation */}
            <rect x="26" y="118" width="92" height="52" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.1" />
            <text x="72" y="142" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text-secondary)">Normal Alloc</text>
            <text x="72" y="155" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">Reclaimable</text>

            {/* Threshold line: memory.low */}
            <line x1="20" y1="170" x2="132" y2="170" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 2" />
            <text x="138" y="167" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">memory.low</text>
            <text x="138" y="179" fontSize="7.8" fill="var(--text-muted)">1.5 GiB (Soft floor)</text>

            {/* Zone 2: min..low -> Soft Protection */}
            <rect x="26" y="172" width="92" height="46" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="72" y="193" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">Best-Effort</text>
            <text x="72" y="205" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Protected</text>

            {/* Threshold line: memory.min */}
            <line x1="20" y1="218" x2="132" y2="218" stroke="var(--ok)" strokeWidth="2.2" />
            <text x="138" y="215" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">memory.min</text>
            <text x="138" y="227" fontSize="7.8" fill="var(--text-muted)">512 MiB (Hard floor)</text>

            {/* Zone 1: 0..min -> Hard Protection */}
            <rect x="26" y="220" width="92" height="46" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
            <text x="72" y="241" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">Never</text>
            <text x="72" y="253" textAnchor="middle" fontSize="7.7" fill="var(--ok)">Reclaimed</text>

            {/* 0 MiB baseline */}
            <line x1="20" y1="266" x2="132" y2="266" stroke="var(--border-strong)" strokeWidth="1.4" />
            <text x="138" y="270" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">0 MiB</text>
          </svg>
        </div>

        {/* Right: Progressive Zone Callouts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', justifyContent: 'space-between' }}>
          {tiers.map((t, idx) => (
            <Fragment key={t.knob} index={idx} focusMode="highlight">
              <div
                className="panel-box"
                style={{
                  borderLeft: `4px solid ${t.accent}`,
                  padding: '0.45rem 0.68rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span className="mono" style={{ fontWeight: 700, fontSize: '0.82rem', color: t.accent }}>
                    {t.knob}
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>{t.kind}</span>
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.15rem', lineHeight: 1.35 }}>
                  {t.desc}
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>

      <div
        className="panel-box"
        style={{
          padding: '0.45rem 0.75rem',
          borderLeft: '4px solid var(--purple)',
          fontSize: '0.78rem',
        }}
      >
        <strong className="mono" style={{ color: 'var(--purple)' }}>
          memory.swap.max &amp; pids.max
        </strong>{' '}
        — Bound swap (often <code>0</code> for low-latency services) so leaks don’t thrash disk, and set{' '}
        <code>pids.max</code> so fork bombs fail fast with <code>-EAGAIN</code> before exhausting host PID tables.
      </div>
    </div>
  );
}

function DefenseInDepthVisual() {
  const models = [
    {
      name: 'Hardened Native Container',
      runtime: 'runc / crun (Go / C OCI runtimes)',
      boundary: 'Shared Host Linux Kernel (~350+ syscalls)',
      layers: [
        'Namespaces + cgroup v2 + non-root / userns',
        'Drop all capabilities (--cap-drop=ALL) + no-new-privileges',
        'seccomp-BPF allowlist (blocks bpf, ptrace, kexec_load, io_uring_setup)',
        'LSMs (Linux Security Modules: AppArmor / SELinux) + read-only rootfs',
      ],
      tradeoff: 'Near-zero overhead (~native); still vulnerable to a 0-day in an allowed host syscall.',
      accent: 'var(--accent)',
    },
    {
      name: 'gVisor (Userspace Kernel)',
      runtime: 'runsc (Sentry + Gofer)',
      boundary: 'Memory-safe Go Userspace Kernel (Sentry)',
      layers: [
        'Intercepts container syscalls via systrap (fast stub) or KVM',
        'Implements Linux ABI in Go (Sentry); forwards only ~50–70 host syscalls',
        'Isolated Gofer process mediates host file I/O over 9P / LISAFS RPC',
        'Strong defense against host kernel privilege-escalation CVEs',
      ],
      tradeoff: 'Fast start & low memory; noticeable CPU/latency tax on syscall-heavy or intensive file I/O apps.',
      accent: 'var(--warn)',
    },
    {
      name: 'Kata Containers (MicroVM)',
      runtime: 'kata-runtime (KVM + Cloud Hypervisor / Firecracker)',
      boundary: 'Hardware Intel VT-x / AMD-V + EPT + Dedicated Guest Kernel',
      layers: [
        'Each Kubernetes pod runs inside its own lightweight microVM',
        'Dedicated guest Linux kernel — guest root exploit stops at VT-x boundary',
        'virtio-fs (DAX — Direct Access) & virtio-net bridge OCI (Open Container Initiative) & CNI (Container Network Interface)',
        'Drop-in OCI / CRI (Container Runtime Interface) via RuntimeClass',
      ],
      tradeoff: 'Hardware-grade multi-tenant isolation; ~20–40 MiB memory overhead per pod & slightly slower boot.',
      accent: 'var(--ok)',
    },
  ];

  return (
    <div className="lab-grid-3">
      {models.map((m, idx) => (
        <Fragment key={m.name} index={idx} focusMode="highlight">
          <div
            className="panel-box"
            style={{
              borderTop: `3px solid ${m.accent}`,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.45rem',
              height: '100%',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.86rem', color: m.accent }}>{m.name}</div>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {m.runtime}
              </div>
            </div>
            <div
              style={{
                fontSize: '0.74rem',
                padding: '0.25rem 0.45rem',
                borderRadius: 4,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <strong>Boundary:</strong> {m.boundary}
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              {m.layers.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <div
              style={{
                marginTop: 'auto',
                paddingTop: '0.4rem',
                borderTop: '1px solid var(--border)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
              }}
            >
              <strong>Trade-off:</strong> {m.tradeoff}
            </div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export const namespacesCgroupsSecurityTopic: Topic = {
  id: 'namespaces-cgroups-containers',
  number: '9.3',
  title: 'Namespaces, Control Groups & Container Security',
  summary:
    'Linux struct nsproxy & unprivileged user namespaces, cgroup v2 unified hierarchy & "no internal process" rule, interactive cpu.max multi-thread throttling simulator, memory watermarks, seccomp-BPF, gVisor, and Kata.',
  status: 'ready',
  sections: [
    {
      id: 'namespaces-and-cgroup-v2',
      number: '9.3.1',
      title: 'Linux Namespaces and the cgroup v2 Unified Hierarchy',
      depth: 'mechanism',
      summary:
        'How Linux composes containers from struct nsproxy, UID/GID user-namespace mapping, and cgroup v2’s unified single tree and "no internal process" invariant.',
      prerequisites: ['Chapter 2 (Processes & task_struct)', 'Chapter 6 (VFS & Mounts)'],
      terms: [
        'namespace',
        'nsproxy',
        'pivot_root',
        'PID 1',
        'user namespace',
        'rootless container',
        'cgroup v2',
        'no internal process rule',
        'PSI',
      ],
      slides: [
        {
          id: 'linux-namespaces-nsproxy',
          title: 'Containers Are Not VMs: struct nsproxy & the 8 Linux Namespaces',
          subtitle: 'There is no “struct container” in Linux — a container is simply a host process with isolated kernel resource views.',
          tag: 'Kernel Mechanism',
          takeaway: 'Namespaces isolate what a process can SEE (visibility); cgroups limit what it can CONSUME (resources); both still share one host kernel.',
          visual: <LinuxNamespacesVisual />,
          terms: ['nsproxy', 'CLONE_NEWPID', 'CLONE_NEWNET', 'CLONE_NEWNS', 'CLONE_NEWUSER', 'CLONE_NEWTIME'],
          notes: (
            <>
              <p>
                Every process running inside Docker, containerd, or Kubernetes is an ordinary host{' '}
                <code>task_struct</code> scheduled directly by the host Linux kernel. Isolation of visibility is
                implemented by pointers off <code>task_struct-&gt;nsproxy</code> (which holds references to the{' '}
                <code>mnt</code>, <code>uts</code> [hostname &amp; legacy NIS Network Information Service domain],{' '}
                <code>ipc</code>, <code>pid_for_children</code>, <code>net</code> [virtual <code>veth</code> pairs &amp;{' '}
                <code>iptables</code>/<code>nftables</code>, §9.4.2], <code>cgroup</code>, and <code>time</code>{' '}
                namespaces), plus <code>cred-&gt;user_ns</code> for user/capability scoping.
              </p>
              <p>
                OCI (Open Container Initiative) runtimes — Go’s <code>runc</code> or lightweight C <code>crun</code> —
                assemble a container using three standard syscalls: <code>clone(CLONE_NEW*)</code> to spawn the init
                task in fresh namespaces, <code>unshare()</code> to disassociate an existing task, and{' '}
                <code>setns()</code> (used by <code>docker exec</code> / <code>kubectl exec</code>) to join an existing
                container’s namespaces via <code>/proc/&lt;pid&gt;/ns/*</code> file descriptors. For filesystem
                isolation, runtimes mount a layered <strong>OverlayFS</strong> root (§9.4.1) and invoke{' '}
                <code>pivot_root()</code> (which atomically swaps the mount tree root and unmounts the old host root —
                far stronger than legacy <code>chroot()</code>, which root processes can escape).
              </p>
              <Callout kind="invariant" title="PID Namespace Hierarchy">
                PID namespaces are strictly hierarchical: a container’s PID 1 also has a distinct global PID in the
                host’s root PID namespace. Host operators can inspect and signal container processes from the root
                namespace, whereas a process inside the child PID namespace cannot even see host or sibling
                container PIDs.
              </Callout>
            </>
          ),
        },
        {
          id: 'container-birth-and-pid1-trap',
          title: 'Anatomy of Container Creation (runc) & the PID 1 Signal Trap',
          subtitle: 'Step through the exact syscalls runc executes to spawn a container — and why container PID 1 breaks SIGTERM and leaks zombies.',
          tag: 'Syscall Walkthrough',
          takeaway: 'runc builds a container in 5 syscall stages (clone → cgroup.procs → pivot_root → cap-drop/seccomp → execve); because Linux exempts PID 1 from default fatal signals, apps without tini/dumb-init stall 30 s on shutdown.',
          visual: <ContainerBirthAndPid1Visual />,
          terms: ['runc', 'pivot_root', 'cgroup.procs', 'PID 1', 'SIGTERM', 'zombie reaping', 'tini', 'dumb-init'],
          notes: (
            <>
              <p>
                Seeing the exact syscall sequence demystifies containers permanently: there is no magic hypervisor call.
                <code>runc</code> forks a child with <code>clone(CLONE_NEW*)</code>, places the child PID into a leaf
                cgroup (<code>cgroup.procs</code>), switches its mount tree with <code>pivot_root()</code> +{' '}
                <code>umount2(old_root, MNT_DETACH)</code>, drops capabilities and locks down syscalls with{' '}
                <code>seccomp-BPF</code>, and finally replaces itself via <code>execve()</code> with the container’s
                entrypoint binary.
              </p>
              <Callout kind="pitfall" title="The Production PID 1 Deploy Stall & Zombie Leak">
                Inside a PID namespace, the entrypoint runs as <strong>PID 1</strong>. Linux treats PID 1 specially in
                two ways: (1) signals without an explicitly installed handler (including <code>SIGTERM</code> sent by{' '}
                <code>kubectl delete</code> / rolling updates) are <strong>silently ignored</strong>, forcing Kubernetes
                to wait the full 30-second <code>terminationGracePeriodSeconds</code> before firing{' '}
                <code>SIGKILL</code>; and (2) orphaned processes reparent to PID 1, leaking zombie{' '}
                <code>task_struct</code>s if PID 1 doesn’t loop on <code>waitpid(-1, ..., WNOHANG)</code>. Always run a
                minimal init wrapper (<code>tini</code>, <code>dumb-init</code>, or <code>shareProcessNamespace</code>)
                unless your binary explicitly handles PID 1 responsibilities.
              </Callout>
            </>
          ),
        },
        {
          id: 'unprivileged-user-namespaces',
          title: 'Unprivileged User Namespaces: Rootless Containers & Attack Surface',
          subtitle: 'Mapping container UID 0 to an unprivileged host UID shrinks container-escape blast radius — while opening a subtle kernel attack surface.',
          tag: 'Privilege Mapping',
          fragments: 1,
          takeaway: 'User namespaces make container root powerless on the host filesystem, but granting unprivileged CLONE_NEWUSER exposes root-only kernel subsystems (netfilter, overlayfs) to local exploits.',
          visual: <UserNamespaceVisual />,
          terms: ['user namespace', 'uid_map', 'init_user_ns', 'rootless container', 'CAP_SYS_ADMIN', 'CLONE_NEWUSER', 'hostUsers'],
          notes: (
            <>
              <p>
                Without a user namespace, UID 0 inside a container <em>is</em> UID 0 on the host kernel — so any
                mount misconfiguration or escape gives the attacker full host root. With a{' '}
                <strong>user namespace</strong> (<code>CLONE_NEWUSER</code>), the runtime writes a mapping such as{' '}
                <code>0 100000 65536</code> into <code>/proc/&lt;pid&gt;/uid_map</code> and <code>gid_map</code>{' '}
                (allocated from <code>/etc/subuid</code> and <code>/etc/subgid</code>).
              </p>
              <p>
                Inside the container, capability checks like <code>ns_capable(net-&gt;user_ns, CAP_NET_ADMIN)</code>{' '}
                succeed because the container’s network namespace is owned by its own <code>user_ns</code>. Against
                host-owned objects (owned by <strong><code>init_user_ns</code></strong> — the host’s root user
                namespace), those same capability checks fail, and the process’s host credentials are unprivileged UID
                100000.
              </p>
              <Callout kind="pitfall" title="Why Security Teams Treat CLONE_NEWUSER Carefully">
                Over the past decade, a huge share of Linux kernel Local Privilege Escalation (LPE) exploits (e.g.,
                bugs in <code>nf_tables</code>, <code>io_uring</code>, <code>overlayfs</code>, and net schedulers)
                relied on creating an unprivileged user + network namespace to reach code paths previously reachable
                only by host root. Production hosts therefore combine Kubernetes User Namespaces (
                <code>hostUsers: false</code>, stable in K8s 1.33) with aggressive <strong>seccomp-BPF</strong>{' '}
                syscall filtering (§9.3.2) that blocks nested <code>unshare</code>/<code>clone(CLONE_NEWUSER)</code>{' '}
                from inside containers.
              </Callout>
            </>
          ),
        },
        {
          id: 'cgroup-v2-unified-hierarchy',
          title: 'cgroup v2: Unified Single Hierarchy & “No Internal Process” Rule',
          subtitle: 'Why Linux replaced v1’s tangled per-controller trees with one clean hierarchy and explicit subtree delegation.',
          tag: 'Resource Accounting',
          fragments: 1,
          takeaway: 'cgroup v2’s single tree fixes buffered writeback accounting (memory ↔ io) and enforces that only leaf cgroups hold processes when child controllers are active.',
          visual: <CgroupV2HierarchyVisual />,
          terms: ['cgroup v2', 'cgroup.subtree_control', 'no internal process rule', 'PSI', 'folios', 'writeback'],
          notes: (
            <>
              <p>
                <strong>cgroup v1</strong> allowed mounting each controller (<code>cpu</code>, <code>memory</code>,{' '}
                <code>blkio</code>, <code>pids</code>) in completely independent directory trees. That flexibility
                proved disastrous in production: when a container wrote buffered files to the page cache, the kernel
                charged the pages to its <code>memory</code> cgroup, but when kernel background flusher threads
                later wrote those dirty pages to disk, the <code>blkio</code> controller had no reliable mapping
                back to the owning container — letting a noisy neighbor saturate shared NVMe bandwidth!
              </p>
              <p>
                <strong>cgroup v2</strong> (designed by Tejun Heo, merged in Linux 4.5 and now the default across
                modern Linux and Kubernetes) enforces two foundational invariants:
              </p>
              <ol>
                <li>
                  <strong>Single unified hierarchy:</strong> Every task belongs to exactly one cgroup node, so dirty
                  page-cache <strong>folios</strong> (modern Linux’s kernel descriptor for one or more physically
                  contiguous page-cache pages) carry a single cgroup identity across <code>memory</code> and{' '}
                  <code>io</code> writeback throttling.
                </li>
                <li>
                  <strong>“No Internal Process” rule:</strong> Except for the root cgroup, any cgroup that enables
                  controllers in <code>cgroup.subtree_control</code> for its children <em>cannot contain live
                  processes itself</em> (writing a PID to <code>cgroup.procs</code> returns <code>-EBUSY</code>).
                  This eliminates impossible fairness questions between a parent cgroup’s direct threads and its
                  child cgroups.
                </li>
              </ol>
              <Callout kind="production" title="Worked PSI Incident Reading (/sys/fs/cgroup/.../memory.pressure)">
                During a live memory-pressure incident, inspect <code>memory.pressure</code>:
                <div className="mono" style={{ margin: '0.35rem 0', fontSize: '0.78rem' }}>
                  some avg10=18.40 avg60=9.12 avg300=3.05 total=4821900<br />
                  full avg10=4.20  avg60=1.85 avg300=0.40 total=912400
                </div>
                <strong>How to read it:</strong> Over the last 10 seconds, <strong>at least one</strong> runnable
                thread was stalled waiting for page reclaim <strong>18.40%</strong> of the time (<code>some</code> —
                latency degradation warning), while <strong>all</strong> non-idle threads in the cgroup were
                simultaneously frozen waiting for memory <strong>4.20%</strong> of the time (<code>full</code> —
                direct throughput loss / thrashing). Meta’s <code>oomd</code> and <code>systemd-oomd</code> watch{' '}
                <code>full avg10</code> crossing a threshold (e.g., &gt;10–50% for 20 s) to kill a thrashing container{' '}
                <em>before</em> the host livelocks!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Control Group v2 — The Linux Kernel Documentation',
              authors: 'Tejun Heo',
              venue: 'Linux Kernel Docs (Documentation/admin-guide/cgroup-v2.rst)',
              year: 2015,
            },
          ],
        },
      ],
    },
    {
      id: 'throttling-memory-and-security',
      number: '9.3.2',
      title: 'CPU Throttling Cliffs, Memory Watermarks & Container Defense-in-Depth',
      depth: 'internals',
      summary:
        'Work-conserving cpu.weight vs. hard cpu.max token buckets, interactive multi-thread burst throttling simulator, graduated memory watermarks (min/low/high/max), seccomp-BPF internals, and gVisor/Kata isolation.',
      prerequisites: ['Section 9.3.1', 'Chapter 3 (CFS/EEVDF Scheduling)', 'Chapter 4 (Page Reclaim & OOM)'],
      terms: [
        'cpu.max',
        'cpu.weight',
        'CFS throttling',
        'memory.min',
        'memory.low',
        'memory.high',
        'memory.max',
        'pids.max',
        'seccomp-BPF',
        'TOCTOU',
        'gVisor',
        'Kata Containers',
      ],
      slides: [
        {
          id: 'cgroup-cpu-weight-vs-max',
          title: 'cgroup v2 CPU Controls: Work-Conserving cpu.weight vs. Hard cpu.max',
          subtitle: 'Before simulating multi-thread burst throttling, contrast Linux’s two fundamentally different CPU control models and how Kubernetes maps requests vs. limits.',
          tag: 'CPU Control Models',
          takeaway: 'cpu.weight (K8s requests.cpu) is work-conserving and lets bursts use idle cores; cpu.max (K8s limits.cpu) enforces a strict non-work-conserving period/quota token bucket shared across ALL threads.',
          visual: <CpuWeightVsMaxSvg />,
          terms: ['cpu.weight', 'cpu.max', 'work-conserving', 'token bucket', 'requests.cpu', 'limits.cpu'],
          notes: (
            <>
              <p>
                Linux cgroup v2 exposes two orthogonal CPU scheduling knobs illustrated side-by-side in the diagram
                above:
              </p>
              <ul>
                <li>
                  <strong>Left Panel — <code>cpu.weight</code> (Work-Conserving Proportional Share):</strong> Accepts an
                  integer from <code>1</code> to <code>10000</code> (default <code>100</code>; Kubernetes maps{' '}
                  <code>requests.cpu</code> here). When the host has idle cores (top bar), Pod A bursts freely across
                  them with 0 ms throttle stalls. Only when the host saturates does EEVDF/CFS apportion CPU in
                  proportion to weights (<span className="mono">w_i / Σw</span>): in the worked SVG example, Pod A (
                  <code>weight 200</code>) receives <span className="mono">200 / (200 + 100) = 67%</span> while Pod B (
                  <code>weight 100</code>) receives <code>33%</code>.
                </li>
                <li>
                  <strong>Right Panel — <code>cpu.max = QUOTA PERIOD</code> (Non-Work-Conserving Token Bucket):</strong>{' '}
                  Kubernetes <code>limits.cpu: 2</code> writes <code>cpu.max = 200000 100000</code>, refilling a
                  200 ms CPU budget every 100 ms wall-clock period. Because this bucket is shared across{' '}
                  <strong>every runnable thread</strong> in the cgroup, once those 200 ms burn to 0, the kernel freezes
                  all threads until the next 100 ms refill — wasting idle capacity even on a 64-core host!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'cgroup-cpu-throttle-lab',
          title: 'The cpu.max Multi-Thread Burst Throttling Pitfall',
          subtitle: 'Why a 2-core container with 16 worker threads suffers 87.5 ms p99 latency cliffs — even at 20% average CPU.',
          tag: 'Interactive Lab',
          takeaway: 'Hard cpu.max quotas sum CPU time across ALL threads simultaneously: 16 threads exhaust a 200 ms / 100 ms quota in 12.5 ms and freeze the entire container for 87.5 ms.',
          visual: <CgroupCpuThrottleLab />,
          terms: ['cpu.max', 'cpu.weight', 'CFS bandwidth control', 'nr_throttled', 'GOMAXPROCS', 'work-conserving'],
          notes: (
            <>
              <p>
                This is one of the most notorious production latency bugs in Kubernetes and containerized cloud
                services. A Kubernetes <code>resources.limits.cpu: 2</code> translates directly into cgroup v2{' '}
                <code>cpu.max = 200000 100000</code> (200 ms of total CPU time allowed per 100 ms wall-clock period).
              </p>
              <p>
                Now imagine a Go, JVM, Rust/Tokio, or Node.js service running on a <strong>64-core host</strong>. If
                its runtime sizes its thread pool or GC threads to the host core count (e.g., 16 or 64 active
                threads) instead of the container’s 2-core quota, a brief traffic burst or GC pause wakes 16 threads
                across 16 host cores simultaneously:
              </p>
              <ul>
                <li>
                  16 threads burn <strong>16 ms of quota per 1 ms of wall time</strong>, exhausting the entire
                  200 ms budget in just <strong>12.5 ms</strong>!
                </li>
                <li>
                  The kernel immediately throttles the entire cgroup (incrementing <code>nr_throttled</code> and{' '}
                  <code>throttled_usec</code> in <code>cpu.stat</code>), freezing <em>all</em> threads for the
                  remaining <strong>87.5 ms</strong> until the next 100 ms period refills.
                </li>
                <li>
                  Any fresh RPC arriving at <code>t = 13 ms</code> stalls for 87 ms — even though the container’s
                  1-minute average CPU dashboard shows a calm 20%!
                </li>
              </ul>
              <Callout kind="production" title="Real-World Kubernetes Fixes (Go GOMAXPROCS & JVM Container Mismatch)">
                <ol>
                  <li>
                    <strong>Prefer <code>cpu.weight</code> (work-conserving):</strong> In Kubernetes, set{' '}
                    <code>requests.cpu</code> (maps to <code>cpu.weight</code>) and omit hard{' '}
                    <code>limits.cpu</code> for latency-critical services so bursts can borrow idle host cores
                    without artificial period stalls.
                  </li>
                  <li>
                    <strong>Right-size Go &amp; JVM runtimes to quota:</strong> Historically, Go defaulted{' '}
                    <code>GOMAXPROCS</code> and older JVMs sized GC/ForkJoin pools to host <code>/proc/cpuinfo</code>{' '}
                    (64 cores!) inside a 2-core pod, causing catastrophic <code>cpu.max</code> burst throttling.
                    Always verify container-aware sizing (<code>uber-go/automaxprocs</code> or Go 1.25 native cgroup{' '}
                    <code>GOMAXPROCS</code>; JVM <code>-XX:+UseContainerSupport</code> /{' '}
                    <code>-XX:ActiveProcessorCount</code>).
                  </li>
                  <li>
                    <strong>Shorten CFS period:</strong> Dropping period from 100 ms → 10 ms cuts worst-case freeze
                    10× (87.5 ms → 8.75 ms) at modest scheduler overhead.
                  </li>
                  <li>
                    <strong>CFS Burst (<code>cpu.max.burst</code>, Linux 5.14+):</strong> Allows saving unused quota
                    from idle periods to absorb short spikes without triggering throttling.
                  </li>
                </ol>
              </Callout>
            </>
          ),
        },
        {
          id: 'cgroup-memory-watermarks-and-pids',
          title: 'cgroup v2 Memory Controls (min / low / high / max) & pids.max',
          subtitle: 'Replacing blunt OOM cliffs with graduated protection floors, soft reclaim throttling, and fork-bomb ceilings.',
          tag: 'Memory & Process Limits',
          fragments: 3,
          takeaway: 'Set memory.high below memory.max to convert sudden OOM kills into observable direct-reclaim throttling and PSI pressure signals.',
          visual: <CgroupMemoryWatermarksVisual />,
          terms: ['memory.min', 'memory.low', 'memory.high', 'memory.max', 'memory.oom.group', 'pids.max'],
          notes: (
            <>
              <p>
                Unlike cgroup v1 — which offered only a hard cliff (<code>memory.limit_in_bytes</code>) where
                containers ran at full speed until suddenly dying to the OOM killer — cgroup v2 gives operators four
                composable memory thresholds:
              </p>
              <ul>
                <li>
                  <strong><code>memory.min</code> &amp; <code>memory.low</code> (Protection):</strong> Protect a
                  cgroup’s hot working set (file page cache + anon pages) from global reclaim triggered by noisy
                  neighbors. <code>min</code> is a hard guarantee; <code>low</code> is best-effort.
                </li>
                <li>
                  <strong><code>memory.high</code> (Graceful Throttling):</strong> When a container crosses{' '}
                  <code>memory.high</code>, the kernel does <em>not</em> OOM-kill it. Instead, allocating threads
                  enter synchronous direct reclaim and are artificially delayed proportional to the overshoot —
                  driving up <code>memory.pressure</code> (PSI) so userspace watchdogs (<code>oomd</code>) or
                  application load-shedders can react cleanly.
                </li>
                <li>
                  <strong><code>memory.max</code> &amp; <code>memory.oom.group</code>:</strong> The absolute ceiling.
                  Setting <code>memory.oom.group = 1</code> tells the kernel to treat the cgroup as an indivisible
                  unit on OOM, killing all processes in the container rather than leaving a half-dead zombie
                  supervision tree behind.
                </li>
              </ul>
              <Callout kind="invariant" title="Don’t Forget memory.swap.max & pids.max">
                Always pair <code>memory.max</code> with <code>memory.swap.max</code> (often <code>0</code> for
                latency-critical workloads, or bounded) so a leaky container doesn’t silently spill into swap and
                thrash disk I/O. And always set <code>pids.max</code> (e.g., Kubernetes <code>podPidsLimit</code>)
                to neutralize fork bombs before they exhaust host PID tables.
              </Callout>
            </>
          ),
        },
        {
          id: 'seccomp-bpf-internals',
          title: 'seccomp-BPF Internals: Filtering Syscalls Inside the Kernel',
          subtitle: 'How Linux evaluates a classic BPF allowlist on every syscall entry — and why seccomp cannot inspect file paths.',
          tag: 'Syscall Sandbox',
          takeaway: 'seccomp-BPF filters struct seccomp_data (syscall nr, arch, 6 scalar register args) before kernel handlers run, but intentionally forbids user-pointer dereferencing to prevent TOCTOU races.',
          visual: <SeccompBpfInternalsSvg />,
          terms: ['seccomp-BPF', 'struct seccomp_data', 'TOCTOU', 'SECCOMP_RET_ALLOW', 'SECCOMP_RET_ERRNO', 'SECCOMP_RET_KILL_PROCESS'],
          notes: (
            <>
              <p>
                Linux exposes 350–450+ system calls on x86-64, many of which are obscure legacy interfaces or complex
                subsystems responsible for kernel privilege-escalation CVEs. <strong>seccomp-BPF</strong> (Secure
                Computing mode with classic BPF filters, enabled via <code>prctl(PR_SET_SECCOMP)</code> or{' '}
                <code>seccomp(2)</code> after setting <code>PR_SET_NO_NEW_PRIVS</code>) attaches an immutable filter
                program to a process and all its future children.
              </p>
              <ul>
                <li>
                  <strong>What the filter sees (<code>struct seccomp_data</code>):</strong> Only the syscall number (
                  <code>nr</code>), CPU architecture (<code>arch</code> — must be checked first so 32-bit compat
                  syscalls cannot bypass x86-64 numbers!), instruction pointer, and the 6 raw 64-bit register arguments
                  (<code>args[0..5]</code>).
                </li>
                <li>
                  <strong>Return actions:</strong> <code>SECCOMP_RET_ALLOW</code> proceeds normally;{' '}
                  <code>SECCOMP_RET_ERRNO(EPERM)</code> returns an error cleanly (used by Docker/containerd’s default
                  profile so apps fail gracefully); <code>SECCOMP_RET_KILL_PROCESS</code> terminates the entire process
                  immediately on violation; <code>SECCOMP_RET_TRAP</code> delivers <code>SIGSYS</code>.
                </li>
                <li>
                  <strong>Why pointer dereferencing is forbidden (TOCTOU):</strong> seccomp cannot inspect strings or
                  structs in user RAM (like a filename passed to <code>openat</code>) because a concurrent thread could
                  mutate the pointer target between seccomp’s check and the kernel’s <code>copy_from_user()</code>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'container-defense-in-depth',
          title: 'Container Defense-in-Depth: Seccomp-BPF, Capabilities, gVisor & Kata',
          subtitle: 'Choosing the right isolation boundary between trusted microservices and untrusted multi-tenant code.',
          tag: 'Security Architecture',
          fragments: 2,
          takeaway: 'Hardened native containers shrink syscall risk with capability drops and seccomp-BPF, but untrusted multi-tenant workloads require a second kernel boundary (gVisor Sentry or Kata/Firecracker microVMs).',
          visual: <DefenseInDepthVisual />,
          terms: ['seccomp-BPF', 'POSIX capabilities', 'OCI', 'CRI', 'CNI', 'gVisor', 'Sentry', 'Gofer', 'Kata Containers', 'virtio-fs', 'DAX', 'RuntimeClass'],
          notes: (
            <>
              <p>
                Because native Linux containers share one host kernel, <strong>namespaces and cgroups alone are not
                a strong security boundary</strong> against hostile code. Defense-in-depth hardens containers at
                three distinct levels of isolation:
              </p>
              <ol>
                <li>
                  <strong>Hardened Native Containers (Least Privilege — <code>runc</code> / <code>crun</code>):</strong>{' '}
                  Drop all Linux capabilities (<code>--cap-drop=ALL</code>), set <code>no-new-privileges</code>, attach
                  a <strong>seccomp-BPF</strong> allowlist blocking dangerous syscalls (<code>kexec_load</code>,{' '}
                  <code>ptrace</code>, <code>init_module</code>, <code>bpf</code>, <code>io_uring_setup</code>), and
                  enforce LSM MAC policies (AppArmor/SELinux) + read-only root filesystems.
                </li>
                <li>
                  <strong>gVisor (User-Space Kernel):</strong> Developed at Google (powering Cloud Run / GKE
                  Sandbox). Instead of letting container syscalls touch the host Linux kernel directly, gVisor’s{' '}
                  <strong>Sentry</strong> intercepts syscalls via <strong><code>systrap</code></strong> (a fast
                  userspace syscall-trapping stub) or KVM and implements ~250+ Linux syscalls in memory-safe Go,
                  forwarding only ~50–70 tightly filtered host syscalls. File I/O is delegated to an isolated{' '}
                  <strong>Gofer</strong> process over <strong>9P / LISAFS</strong> (file-forwarding RPC protocols).
                </li>
                <li>
                  <strong>Kata Containers (MicroVM Sandbox):</strong> Wraps each <strong>OCI</strong> (Open Container
                  Initiative) pod inside a dedicated KVM microVM with its own guest Linux kernel, exposing drop-in{' '}
                  <strong>CRI</strong> (Container Runtime Interface) compatibility for Kubernetes and bridging host
                  images &amp; <strong>CNI</strong> (Container Network Interface) networking via{' '}
                  <strong><code>virtio-fs</code> with DAX</strong> (Direct Access — mapping host page cache directly
                  into guest physical address space to avoid double caching) and <code>virtio-net</code>.
                </li>
              </ol>
              <Callout kind="research" title="Hardware vs. Software Isolation Decision Matrix (Chapter 9 Synthesis)">
                <ul>
                  <li>
                    <strong>Trusted first-party microservices:</strong> Hardened Native Container (<code>runc</code>/
                    <code>crun</code> + userns + <code>--cap-drop=ALL</code> + seccomp-BPF) — native speed &amp; max density.
                  </li>
                  <li>
                    <strong>Untrusted multi-tenant code, CI/CD runners &amp; AI agent code-execution sandboxes:</strong>{' '}
                    <strong>gVisor (<code>runsc</code>)</strong> or <strong>Firecracker / Kata MicroVM</strong> — stops
                    host-kernel 0-day escapes at a second kernel or VT-x boundary.
                  </li>
                  <li>
                    <strong>HFT, 400G networking &amp; ultra-low-latency databases:</strong> Bare metal or KVM VM with{' '}
                    <strong>VFIO SR-IOV passthrough</strong> + 1 GiB EPT huge pages + pinned vCPUs.
                  </li>
                  <li>
                    <strong>Regulated HIPAA/PCI workloads &amp; Confidential AI/LLM inference:</strong>{' '}
                    <strong>Confidential VM (AMD SEV-SNP / Intel TDX)</strong> + hardware remote attestation before
                    releasing tenant KMS keys.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'gVisor: Container Runtime Sandbox Architecture',
              authors: 'Google gVisor Team',
              venue: 'gVisor Documentation (gvisor.dev)',
              year: 2024,
            },
            {
              label: 'Kata Containers Architecture Overview',
              authors: 'OpenInfra Foundation',
              venue: 'Kata Containers Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'cgroup-throttling-check',
          title: 'Diagnostic Check: The 90 ms Latency Cliff at 25% CPU',
          subtitle: 'Diagnose a real-world Kubernetes tail-latency incident using cgroup v2 CPU mechanics.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A Go API service runs in Kubernetes on 64-core nodes with resources.limits.cpu: 2 (cgroup v2 cpu.max = 200000 100000) and GOMAXPROCS=32. Dashboards show only ~25% average container CPU utilization, yet p99 latency exhibits sharp ~90 ms stalls while /sys/fs/cgroup/.../cpu.stat shows nr_throttled climbing rapidly."
              prompt="What is causing the ~90 ms p99 stalls, and which change directly eliminates them?"
              options={[
                {
                  id: 'a',
                  label: 'The container is hitting memory.high direct reclaim because Go allocates 32 per-thread arenas.',
                  detail: 'Increasing memory.max will stop nr_throttled from incrementing.',
                },
                {
                  id: 'b',
                  label: '32 runnable Go threads burn the 200 ms CPU quota in ~6.25 ms of wall time, freezing the entire cgroup for ~93.75 ms until the next 100 ms period refills; fix by setting GOMAXPROCS=2 and/or removing hard cpu.max in favor of cpu.weight.',
                  detail: 'cpu.max caps cumulative CPU time across all threads within each 100 ms period.',
                },
                {
                  id: 'c',
                  label: 'cgroup v2’s “no internal process” rule migrates threads across cores every 100 ms, stalling Go’s scheduler.',
                  detail: 'Switching back to cgroup v1 resolves the 90 ms stalls.',
                },
                {
                  id: 'd',
                  label: 'seccomp-BPF filter checks add 90 ms of cumulative latency whenever 32 threads call epoll_wait concurrently.',
                  detail: 'Disabling seccomp eliminates nr_throttled.',
                },
              ]}
              correctId="b"
              explanation="cgroup v2 cpu.max enforces a hard aggregate budget (200 ms) per 100 ms period across ALL threads in the container. When a brief RPC burst wakes 32 threads simultaneously on a 64-core host, they burn 200 ms of CPU time in just 200 / 32 = 6.25 ms of wall clock time — triggering CFS throttling that freezes the entire container for 93.75 ms until the next period! Right-sizing GOMAXPROCS to match the quota (or using work-conserving cpu.weight without hard limits.cpu) eliminates the latency cliff."
            />
          ),
          terms: ['cpu.max', 'cpu.weight', 'nr_throttled', 'GOMAXPROCS', 'tail latency'],
          notes: (
            <>
              <p>
                Always inspect <code>/sys/fs/cgroup/.../cpu.stat</code> (specifically <code>nr_throttled</code> and{' '}
                <code>throttled_usec</code>) whenever a containerized service shows mysterious ~50–95 ms tail latency
                spikes despite calm 1-minute average CPU dashboards. Because <code>cpu.max = 200000 100000</code> sums
                CPU burn across every active thread simultaneously, 32 runnable Go threads exhaust the entire 200 ms
                budget in just <code>6.25 ms</code> of wall time and freeze the whole cgroup for the remaining{' '}
                <code>93.75 ms</code> until the next period refill. Eliminate these latency cliffs by right-sizing
                runtime worker concurrency (<code>GOMAXPROCS</code> or JVM processor counts) to the container quota, or
                relying on work-conserving <code>cpu.weight</code> without hard <code>limits.cpu</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
