import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';

function SystemdNotifyVsSysVSvg() {
  return (
    <svg
      viewBox="0 0 800 195"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of legacy SysV double-fork daemonization vs modern systemd Type=notify with socket activation and watchdog heartbeats"
    >
      {/* Left: Legacy SysV Double-Fork */}
      <rect x="14" y="14" width="376" height="168" rx="9" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="202" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Legacy SysV Double-Fork Daemonization
      </text>
      <text x="28" y="56" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        1. fork() -&gt; parent _exit()
      </text>
      <text x="28" y="74" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        2. setsid() (detach TTY) -&gt; fork() again!
      </text>
      <text x="28" y="92" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        3. chdir(&quot;/&quot;); umask(0); dup2(/dev/null, 0..2)
      </text>
      <text x="28" y="110" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        4. Write /var/run/app.pid (race-prone!)
      </text>
      <rect x="28" y="124" width="348" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="40" y="142" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        Why Modern Supervisors Hate This:
      </text>
      <text x="40" y="157" fontSize="7.9" fill="var(--text-secondary)">
        Breaks supervision, loses startup stderr, races PID files!
      </text>

      {/* Right: systemd Type=notify + Socket Activation */}
      <rect x="410" y="14" width="376" height="168" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="598" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Modern Foreground + systemd Type=notify
      </text>
      <text x="424" y="56" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        1. PID 1 binds :443 -&gt; passes FD 3 (LISTEN_FDS=1)
      </text>
      <text x="424" y="74" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Daemon stays foreground, logs to stderr/journal
      </text>
      <text x="424" y="92" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        3. sd_notify(&quot;READY=1&quot;) when sockets/caches ready
      </text>
      <text x="424" y="110" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        4. sd_notify(&quot;WATCHDOG=1&quot;) proves event-loop live
      </text>
      <rect x="424" y="124" width="348" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="436" y="142" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        Zero-Downtime + Zero-Root Port Binding:
      </text>
      <text x="436" y="157" fontSize="7.9" fill="var(--text-secondary)">
        Kernel buffers connections across daemon restarts in FD 3!
      </text>
    </svg>
  );
}

export const daemonsAndSandboxingTopic: Topic = {
  id: 'daemons-and-sandboxing',
  number: '9.1',
  title: 'Production Daemons, Privilege Drop & Self-Sandboxing',
  summary:
    'SysV double-fork vs systemd Type=notify & socket activation, graceful SIGTERM draining, safe privilege dropping, seccomp-bpf allowlists, Landlock LSM, and OpenBSD pledge/unveil.',
  status: 'ready',
  sections: [
    {
      id: 'systemd-drain-and-privilege-drop',
      number: '9.1.1',
      title: 'Daemons, systemd Type=notify, Graceful Drain & Privilege Drop',
      depth: 'concept',
      summary:
        'Why modern daemons stay foregrounded under systemd, socket activation, graceful connection draining, SO_LINGER hazards, and safe UID/GID/capability dropping.',
      terms: [
        'double-fork',
        'Type=notify',
        'sd_notify',
        'SD_LISTEN_FDS_START',
        'SO_LINGER',
        'setresuid',
        'setgroups',
        'CAP_NET_BIND_SERVICE',
      ],
      slides: [
        {
          id: 'sysv-vs-systemd-notify-activation',
          title: 'SysV Double-Fork vs. systemd Type=notify & Socket Activation',
          subtitle: 'Replacing fragile PID-file guessing with kernel-inherited listening sockets and explicit readiness.',
          tag: 'Daemon Architecture',
          fragments: 1,
          takeaway: 'Stay foregrounded under systemd Type=notify, use SD_LISTEN_FDS_START (FD 3) for socket activation without root, and signal READY=1 / WATCHDOG=1 / STOPPING=1 over NOTIFY_SOCKET.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <SystemdNotifyVsSysVSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      sd_notify() Protocol (Pure AF_UNIX DGRAM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      You don’t even need <code>libsystemd.so</code> to implement <code>sd_notify</code>! Read{' '}
                      <code>getenv(&quot;NOTIFY_SOCKET&quot;)</code> (abstract or path <code>AF_UNIX</code>{' '}
                      <code>SOCK_DGRAM</code>) and <code>sendto()</code> strings:{' '}
                      <code>&quot;READY=1&quot;</code>, <code>&quot;RELOADING=1&quot;</code>,{' '}
                      <code>&quot;STOPPING=1&quot;</code>, and <code>&quot;WATCHDOG=1&quot;</code>. Watchdog heartbeats
                      must come from the <em>real</em> worker event loop, not a dedicated background thread (else a
                      deadlocked worker keeps heartbeating!).
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Socket Activation (SD_LISTEN_FDS_START = 3)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>systemd</code> binds port 80/443 and passes listening FDs starting at <strong>FD 3</strong>,
                      setting <code>LISTEN_FDS=N</code> and <code>LISTEN_PID=getpid()</code>. Always verify{' '}
                      <code>LISTEN_PID == getpid()</code>, mark FDs <code>FD_CLOEXEC</code>, and start accepting
                      immediately — zero dropped SYNs during rolling restarts and zero root privileges needed!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['double-fork', 'Type=notify', 'sd_notify', 'NOTIFY_SOCKET', 'SD_LISTEN_FDS_START', 'WatchdogSec'],
          notes: (
            <>
              <p>
                Why did classic Unix daemons double-fork? First <code>fork()</code> detached from the shell so the parent
                could exit; <code>setsid()</code> created a new session with no controlling terminal; the second{' '}
                <code>fork()</code> guaranteed the daemon was not a session leader so it could never accidentally re-acquire
                a controlling TTY upon opening <code>/dev/ttyS0</code>.
              </p>
              <p>
                Under modern supervisors (<code>systemd</code>, Kubernetes/container init, <code>launchd</code>),
                double-forking severs parent-child supervision, breaks cgroup/journal attribution, and forces unreliable
                PID-file polling. Keep modern services in the foreground!
              </p>
            </>
          ),
        },
        {
          id: 'graceful-draining-and-privilege-drop',
          title: 'Graceful SIGTERM/SIGHUP Draining & Safe Privilege Dropping',
          subtitle: 'Avoiding dropped in-flight responses, SO_LINGER RST traps, and un-cleared root supplementary groups.',
          tag: 'Production Lifecycle',
          fragments: 1,
          takeaway: 'On SIGTERM: stop accept(), signal STOPPING=1, drain active requests up to a deadline, and never use SO_LINGER={1,0} unless you intentionally want TCP RSTs. Drop privileges via setresgid -> setgroups(0,NULL) -> setresuid.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    Graceful SIGTERM/SIGHUP Drain &amp; SO_LINGER
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>Set atomic/eventfd flag from <code>SIGTERM</code> handler; call <code>sd_notify(&quot;STOPPING=1&quot;)</code>.</li>
                    <li><strong>Close listening socket immediately</strong> (or stop <code>accept()</code>) so load balancers / sibling workers take new connections.</li>
                    <li>Finish active requests, flush writes, call <code>shutdown(fd, SHUT_WR)</code> to send clean FIN, and drain peer EOF until deadline (<code>TimeoutStopSec</code>).</li>
                    <li><strong><code>SO_LINGER</code> hazard:</strong> <code>l_onoff=1, l_linger=0</code> sends an immediate <code>TCP RST</code> discarding unread kernel buffer data; <code>l_onoff=1, l_linger&gt;0</code> makes <code>close()</code> <em>block</em> the event loop! Prefer async <code>shutdown(SHUT_WR)</code> + deadline.</li>
                  </ol>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                    Safe Privilege-Drop Sequence (Strict Order!)
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.72rem',
                      background: 'var(--bg-code)',
                      padding: '0.45rem',
                      borderRadius: 5,
                      marginBottom: '0.45rem',
                      lineHeight: 1.45,
                    }}
                  >
                    setgroups(0, NULL); // 1. CLEAR root supp groups FIRST!<br />
                    setresgid(gid, gid, gid); // 2. Real, Effective, Saved GID<br />
                    setresuid(uid, uid, uid); // 3. Real, Effective, Saved UID<br />
                    // 4. Verify irreversibility: setuid(0) MUST fail (-1)!
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>If you call <code>setresuid(uid)</code> BEFORE <code>setgroups(0, NULL)</code>, clearing groups fails with <code>EPERM</code> — leaving root’s <code>wheel/sudo/disk</code> GIDs attached!</li>
                    <li>Using <code>setuid()</code>/<code>seteuid()</code> wrong can leave <code>saved-set-UID = 0</code>! Always use <code>setresuid/setresgid</code>.</li>
                    <li>Or bind port 443 via systemd <code>AmbientCapabilities=CAP_NET_BIND_SERVICE</code> or socket activation so the binary never starts as UID 0 at all!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['SIGTERM', 'SIGHUP', 'SO_LINGER', 'shutdown', 'setresuid', 'setresgid', 'setgroups', 'CAP_NET_BIND_SERVICE'],
          notes: (
            <>
              <p>
                Notice how cleanly <code>SIGHUP</code> pairs with socket activation or multi-worker supervision: on{' '}
                <code>SIGHUP</code>, a daemon re-reads immutable configuration, swaps its config pointer atomically (or
                spawns a replacement worker inheriting the listening FD), and drains old connections gracefully without
                dropping a single incoming TCP SYN.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'self-sandboxing-seccomp-landlock-pledge',
      number: '9.1.2',
      title: 'Self-Sandboxing: seccomp-bpf, Landlock LSM & pledge/unveil',
      depth: 'mechanism',
      summary:
        'Why processes should drop capabilities and lock down syscalls and paths after startup initialization — comparing Linux seccomp-bpf & Landlock with OpenBSD pledge/unveil.',
      terms: [
        'seccomp-bpf',
        'PR_SET_NO_NEW_PRIVS',
        'AUDIT_ARCH_X86_64',
        'SECCOMP_RET_KILL_PROCESS',
        'SECCOMP_RET_USER_NOTIF',
        'Landlock',
        'pledge',
        'unveil',
      ],
      slides: [
        {
          id: 'seccomp-bpf-architecture-traps',
          title: 'seccomp-bpf Syscall Filtering & Classic Architecture Traps',
          subtitle: 'Installing an immutable cBPF filter in the kernel to enforce an exact syscall allowlist after initialization.',
          tag: 'Kernel Syscall Filter',
          fragments: 1,
          takeaway: 'Always set PR_SET_NO_NEW_PRIVS, verify seccomp_data.arch == AUDIT_ARCH_X86_64 FIRST in your BPF program to stop compat/x32 syscall confusion, and default-deny everything not on the allowlist.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Mandatory seccomp-bpf Invariants
                    </div>
                    <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><strong><code>prctl(PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0)</code>:</strong> Required for unprivileged processes; guarantees <code>execve()</code> can never gain setuid/cap bits.</li>
                      <li><strong>Arch Check FIRST:</strong> Inspect <code>seccomp_data.arch</code> (<code>AUDIT_ARCH_X86_64</code> / <code>AUDIT_ARCH_AARCH64</code>). Without this, an attacker on x86-64 executes <code>int 0x80</code> (32-bit ABI!) where syscall #11 is <code>execve</code> instead of <code>munmap</code>!</li>
                      <li><strong>x32 Mask Trap:</strong> Also reject <code>__X32_SYSCALL_BIT</code> (<code>0x40000000</code>) if checking syscall numbers directly.</li>
                    </ol>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      seccomp Return Actions &amp; Limitations
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><code>SECCOMP_RET_ALLOW</code>: Execute syscall normally.</li>
                      <li><code>SECCOMP_RET_ERRNO | EPERM</code>: Fail cleanly (careful: legacy apps ignoring errors may misbehave).</li>
                      <li><code>SECCOMP_RET_KILL_PROCESS</code>: Terminates entire thread group immediately (prefer over legacy <code>KILL_THREAD</code>!).</li>
                      <li><code>SECCOMP_RET_USER_NOTIF</code>: Hands syscall decision to a supervisor FD (used by container runtimes).</li>
                      <li><strong>Fundamental limit:</strong> BPF cannot dereference user pointers (e.g. pathname strings in <code>openat</code>) — doing so in userspace would be a TOCTOU race! That’s why <strong>Landlock</strong> exists.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Why seccomp-bpf Alone Cannot Restrict File Paths">
                  Classic BPF filters only see the 64-bit register values inside <code>struct seccomp_data</code> (syscall
                  number + <code>args[0..5]</code>). For <code>openat(dirfd, pathname_ptr, flags)</code>,{' '}
                  <code>args[1]</code> is merely a userspace virtual address — another thread could overwrite the string
                  at that address right after BPF inspection! Path-based sandboxing MUST happen inside kernel VFS hooks
                  using <strong>Landlock LSM</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          terms: ['seccomp-bpf', 'PR_SET_NO_NEW_PRIVS', 'AUDIT_ARCH_X86_64', 'int 0x80', 'SECCOMP_RET_KILL_PROCESS', 'SECCOMP_RET_USER_NOTIF'],
          notes: (
            <>
              <p>
                Notice also how <code>seccomp</code> interacts with glibc upgrades: if you build a tight allowlist (using{' '}
                <code>libseccomp</code> or raw BPF), remember that newer glibc versions silently switch syscalls (for
                example from <code>open</code> to <code>openat</code>, <code>clone</code> to <code>clone3</code>, or{' '}
                <code>stat</code> to <code>newfstatat</code> / <code>statx</code>). Returning <code>ENOSYS</code> (rather
                than killing the process) for safe unimplemented wrapper syscalls like <code>clone3</code> lets glibc
                fall back cleanly to <code>clone</code>!
              </p>
            </>
          ),
        },
        {
          id: 'landlock-lsm-and-openbsd-pledge',
          title: 'Landlock LSM (Linux) vs. OpenBSD pledge() & unveil()',
          subtitle: 'Unprivileged, composable filesystem & network sandboxing right inside your binary.',
          tag: '2024–2026 Self-Sandboxing',
          fragments: 1,
          takeaway: 'Linux Landlock (5.13+ -> ABI v5/v6) brings unprivileged, composable path and TCP-port sandboxing directly to application code without root or mount namespaces — complementing OpenBSD’s pledge/unveil model.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <CodeWalkthrough
                  title="Unprivileged Linux Landlock Path Sandboxing (C / Linux 5.13+)"
                  filename="landlock_sandbox.c"
                  language="c"
                  code={`struct landlock_ruleset_attr attr = {
    .handled_access_fs = LANDLOCK_ACCESS_FS_READ_FILE |
                         LANDLOCK_ACCESS_FS_WRITE_FILE |
                         LANDLOCK_ACCESS_FS_EXECUTE,
};
int ruleset = landlock_create_ruleset(&attr, sizeof(attr), 0);

int dir_fd = open("/var/lib/app", O_PATH | O_CLOEXEC);
struct landlock_path_beneath_attr rule = {
    .allowed_access = LANDLOCK_ACCESS_FS_READ_FILE | LANDLOCK_ACCESS_FS_WRITE_FILE,
    .parent_fd = dir_fd,
};
landlock_add_rule(ruleset, LANDLOCK_RULE_PATH_BENEATH, &rule, 0);
close(dir_fd);

prctl(PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0);
landlock_restrict_self(ruleset, 0); // immutable for this thread & future children!
close(ruleset);`}
                  steps={[
                    {
                      title: 'Declare Handled Access Mask (Graceful ABI Degrade)',
                      lines: [1, 2, 3, 4, 5, 6],
                      tag: 'ABI Version',
                      explanation:
                        'handled_access_fs declares which operations Landlock will restrict (anything in this mask NOT granted by a rule becomes -EACCES). Query ABI version via LANDLOCK_CREATE_RULESET_VERSION for backward compatibility.',
                    },
                    {
                      title: 'Pin Directory Inode with O_PATH (Zero TOCTOU!)',
                      lines: [8, 9, 10, 11, 12, 13, 14],
                      tag: 'Inode Binding',
                      explanation:
                        'Passing an O_PATH FD rather than a string path binds the rule to the kernel’s resolved dentry/inode cleanly — immune to symlink/path-string races.',
                    },
                    {
                      title: 'Enforce Immutably via landlock_restrict_self()',
                      lines: [16, 17, 18],
                      tag: 'Composable',
                      explanation:
                        'Requires NO_NEW_PRIVS (no root needed!). Subsequent libraries can stack even tighter Landlock layers (rulesets intersect monotonically, never widen).',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Landlock Evolution (Linux 6.7–6.12+)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Recent Linux kernels extended Landlock beyond filesystems to <strong>TCP port restrictions</strong>{' '}
                      (ABI v4: <code>LANDLOCK_ACCESS_NET_BIND_TCP</code> / <code>CONNECT_TCP</code>),{' '}
                      <strong><code>ioctl</code> device restriction</strong> (ABI v5), and{' '}
                      <strong>abstract UNIX socket / signal scoping</strong> across Landlock domains (ABI v6)!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      OpenBSD Gold Standard: pledge() &amp; unveil()
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      OpenBSD’s <code>pledge(&quot;stdio rpath inet&quot;, NULL)</code> shrinks syscalls to high-level
                      semantic promises (killing violators with <code>SIGABRT</code>), while{' '}
                      <code>unveil(&quot;/etc/ssl&quot;, &quot;r&quot;)</code> + <code>unveil(NULL, NULL)</code> locks
                      the entire filesystem view in two lines of C!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Landlock', 'landlock_create_ruleset', 'landlock_add_rule', 'landlock_restrict_self', 'O_PATH', 'pledge', 'unveil'],
          notes: (
            <>
              <p>
                Notice an essential operational rule for both <code>seccomp-bpf</code> and <code>Landlock</code>:
                initialize TLS certificates, shared libraries (<code>dlopen</code>), locale/DNS resolvers, and listening
                sockets <em>first</em>, and install the sandbox right before entering the untrusted network request loop
                (or per-thread after <code>pthread_create</code>; note <code>landlock_restrict_self</code> applies to the
                calling thread and its descendants, whereas <code>seccomp</code> has <code>SECCOMP_FILTER_FLAG_TSYNC</code>{' '}
                to synchronize across all existing threads).
              </p>
            </>
          ),
        },
        {
          id: 'check-daemon-sandboxing',
          title: 'Retrieval Check: Privilege Drop, seccomp-bpf & Landlock',
          subtitle: 'Identify security gaps in daemon startup and syscall sandboxing.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A root-started C daemon binds port 443, calls setresuid(998, 998, 998) then setgroups(0, NULL), and installs a seccomp-bpf filter that checks syscall numbers directly without inspecting seccomp_data.arch. It relies solely on seccomp-bpf to stop a compromised parser thread from opening /etc/shadow."
              prompt="Which diagnosis identifies ALL security flaws in this startup sequence?"
              options={[
                {
                  id: 'a',
                  label: 'Double-forking fixes all three issues; SO_LINGER={1,0} guarantees clean socket shutdown',
                  detail: 'Double-forking drops supplementary groups automatically',
                },
                {
                  id: 'b',
                  label: 'setgroups(0, NULL) fails with EPERM after setresuid(998) (must run BEFORE setresuid); skipping seccomp_data.arch allows x86 compat/x32 syscall-number confusion; seccomp cannot safely inspect pathname pointers (use Landlock LSM or O_PATH/chroot)',
                  detail: 'Fixes group-drop ordering, compat ABI bypass, and pointer-TOCTOU path restriction',
                },
                {
                  id: 'c',
                  label: 'seccomp-bpf should use SECCOMP_RET_ALLOW as the default action and only block execve; Landlock requires CAP_SYS_ADMIN',
                  detail: 'Blocklist seccomp and privileged Landlock',
                },
                {
                  id: 'd',
                  label: 'sd_notify("READY=1") drops privileges automatically so setresuid() is unnecessary',
                  detail: 'systemd drops privileges when receiving READY=1',
                },
              ]}
              correctId="b"
              explanation="Once setresuid(998) drops effective UID to non-root, setgroups(0, NULL) fails with EPERM and leaves root’s supplementary groups attached! Always call setgroups(0, NULL) -> setresgid -> setresuid. Second, a seccomp-bpf filter that omits the seccomp_data.arch check lets an attacker invoke 32-bit int 0x80 or x32 syscalls with completely different syscall numbers. Third, seccomp cannot dereference pathname pointers safely; use Linux Landlock LSM (or OpenBSD unveil) to restrict openat() paths."
            />
          ),
          terms: ['setgroups', 'setresuid', 'AUDIT_ARCH_X86_64', 'seccomp-bpf', 'Landlock'],
          notes: (
            <p>
              Defense in depth combines systemd socket activation (never starting as root in the first place), strict
              <code>Landlock</code> filesystem/network rules, and an arch-verified <code>seccomp-bpf</code> allowlist.
            </p>
          ),
        },
      ],
    },
  ],
};
