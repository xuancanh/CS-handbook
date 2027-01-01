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
          id: 'daemon-primer-and-lifecycle',
          title: 'Production Daemons: Lifecycle, Privilege & Socket Primer',
          subtitle:
            'How does a background service survive terminal logout, bind port 443 without staying root, and restart with zero dropped client connections?',
          tag: 'Vocabulary & Problem Primer',
          fragments: 1,
          takeaway:
            'Modern daemons stay foregrounded under systemd: PID 1 passes pre-bound listening sockets at FD 3 (SD_LISTEN_FDS_START), receives readiness over NOTIFY_SOCKET, and expects strict privilege dropping and graceful SIGTERM draining.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    The Production Daemon Problem
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Imagine deploying an HTTPS reverse proxy on port <strong>443</strong>. If you launch it from an
                    SSH shell, closing your terminal sends <code>SIGHUP</code> and kills it. Binding port 443 requires
                    root privileges, yet parsing untrusted network bytes as <code>uid=0</code> turns any buffer bug into
                    a full system compromise. And during a rolling deploy, restarting the binary must not drop incoming
                    TCP <code>SYN</code> packets or sever in-flight client responses.
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Supervision &amp; Socket Activation Terms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Daemon &amp; Legacy SysV Double-Fork:</strong> A background service detached from any
                        interactive terminal (<code>TTY</code>). Legacy Unix init scripts called <code>fork()</code>{' '}
                        &rarr; <code>setsid()</code> &rarr; <code>fork()</code> and wrote a <code>.pid</code> file so
                        the process could never re-acquire a TTY.
                      </li>
                      <li>
                        <strong>systemd Type=notify &amp; sd_notify:</strong> Modern services stay in the foreground
                        under PID 1 (<code>systemd</code>) and send status datagrams (<code>READY=1</code>,{' '}
                        <code>WATCHDOG=1</code>, <code>STOPPING=1</code>) over the Unix socket named in{' '}
                        <code>NOTIFY_SOCKET</code>.
                      </li>
                      <li>
                        <strong>Socket Activation (SD_LISTEN_FDS_START = 3):</strong> <code>systemd</code> binds port
                        443 before <code>exec()</code> and hands the already-open listening socket to the service as{' '}
                        <strong>FD 3</strong>, so the kernel buffers connections across worker restarts.
                      </li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      Graceful Drain &amp; Privilege-Drop Terms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Graceful SIGTERM Draining:</strong> On shutdown, stop accepting new connections, finish
                        active requests, call <code>shutdown(fd, SHUT_WR)</code> to send a clean TCP <code>FIN</code>,
                        and exit before <code>TimeoutStopSec</code>.
                      </li>
                      <li>
                        <strong>SO_LINGER Hazard:</strong> A socket option that alters <code>close()</code>. Setting{' '}
                        <code>{'{l_onoff=1, l_linger=0}'}</code> sends an immediate <code>TCP RST</code> that discards
                        unread response bytes; <code>l_linger &gt; 0</code> blocks the event loop.
                      </li>
                      <li>
                        <strong>Privilege Dropping (setgroups, setresgid, setresuid, CAP_NET_BIND_SERVICE):</strong>{' '}
                        Irreversibly shedding root UID, GID, and supplementary root groups after startup — or avoiding
                        UID 0 entirely via <code>CAP_NET_BIND_SERVICE</code> or socket activation.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: [
            'double-fork',
            'Type=notify',
            'sd_notify',
            'NOTIFY_SOCKET',
            'SD_LISTEN_FDS_START',
            'SO_LINGER',
            'setgroups',
            'setresgid',
            'setresuid',
            'CAP_NET_BIND_SERVICE',
          ],
          notes: (
            <>
              <p>
                Think of a production daemon lifecycle in three phases: <strong>startup</strong> (getting the listening
                socket on port 443 and shedding privileges), <strong>steady state</strong> (proving to the supervisor
                that the event loop is healthy rather than deadlocked), and <strong>shutdown</strong> (handing off new
                connections while draining active ones cleanly).
              </p>
              <p>
                In the next two slides, we will first compare why legacy SysV double-forking broke supervision and how{' '}
                <code>systemd Type=notify</code> + socket activation fixes both startup and restarts, and then walk
                through the exact syscall sequence required for graceful draining and irreversible privilege dropping.
              </p>
            </>
          ),
        },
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
                Start on the <strong>left box</strong> of the diagram (Legacy SysV Double-Fork Daemonization). Why did
                classic Unix daemons jump through these four hoops? First, <code>fork()</code> let the original shell
                command return immediately while the child kept running. Second, <code>setsid()</code> created a new
                session with no controlling terminal so terminal logout (<code>SIGHUP</code>) would not kill the
                daemon, and the <em>second</em> <code>fork()</code> guaranteed the process was no longer a session leader
                (preventing it from accidentally re-acquiring a controlling TTY if it opened <code>/dev/ttyS0</code>).
                Third, <code>chdir(&quot;/&quot;)</code> avoided pinning mount points, <code>umask(0)</code> reset file
                masks, and redirecting FDs 0–2 to <code>/dev/null</code> silenced terminal output. Fourth, the daemon
                wrote <code>/var/run/app.pid</code> so scripts could find it. Look at the red warning box at the bottom:
                double-forking hides startup errors (stderr is gone!), severs the parent-child tree, and forces the
                supervisor to poll a race-prone PID file.
              </p>
              <p>
                Now follow the <strong>right box</strong> (Modern Foreground + <code>systemd Type=notify</code>).
                Instead of detaching, PID 1 binds port <code>:443</code> once, spawns the daemon in the foreground with
                the open socket at <strong>FD 3</strong> (<code>LISTEN_FDS=1</code>), and captures stdout/stderr
                directly into <code>journald</code>. When the daemon finishes loading caches or TLS certs, it calls{' '}
                <code>sd_notify(&quot;READY=1&quot;)</code>; during steady state, its real event loop sends{' '}
                <code>sd_notify(&quot;WATCHDOG=1&quot;)</code>. Notice the green box at the bottom: because FD 3 stays
                open in PID 1 across daemon restarts, the kernel continues queuing incoming TCP connections with zero
                dropped SYNs and zero root privileges needed inside the worker!
              </p>
              <p>
                Finally, scan the two cards underneath the diagram: <code>sd_notify()</code> requires no heavy library
                dependency because it is just a plain <code>sendto()</code> datagram over the <code>AF_UNIX</code>{' '}
                socket path in <code>NOTIFY_SOCKET</code>, and when consuming socket-activated FDs, always verify{' '}
                <code>LISTEN_PID == getpid()</code> and set <code>FD_CLOEXEC</code> so child helpers never inherit your
                listening socket.
              </p>
            </>
          ),
        },
        {
          id: 'graceful-draining-and-privilege-drop',
          title: 'Graceful SIGTERM/SIGHUP Draining & Safe Privilege Dropping',
          subtitle: 'Avoiding dropped in-flight responses, SO_LINGER RST traps, and un-cleared root supplementary groups.',
          tag: 'Production Lifecycle',
          fragments: 2,
          takeaway: 'On SIGTERM: stop accept(), signal STOPPING=1, drain active requests up to a deadline, and never use SO_LINGER={1,0} unless you intentionally want TCP RSTs. Drop privileges via setgroups(0,NULL) -> setresgid -> setresuid.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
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
                      <li>Calling <code>setresuid(uid)</code> BEFORE <code>setgroups(0, NULL)</code> fails with <code>EPERM</code> — leaving root’s <code>wheel/sudo/disk</code> GIDs attached!</li>
                      <li>Using <code>setuid()</code>/<code>seteuid()</code> wrong can leave <code>saved-set-UID = 0</code>! Always use <code>setresuid/setresgid</code>.</li>
                      <li>Or bind port 443 via systemd <code>AmbientCapabilities=CAP_NET_BIND_SERVICE</code> or socket activation so the binary never starts as UID 0 at all!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                    Worked Concrete Trace: Why Dropping UID Before setgroups() Fails With EPERM
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.76rem' }}>
                    <div style={{ minWidth: 0, background: 'var(--danger-soft)', padding: '0.45rem 0.55rem', borderRadius: 6 }}>
                      <strong style={{ color: 'var(--danger)' }}>Broken Order (UID first):</strong>
                      <div className="mono" style={{ marginTop: 4, lineHeight: 1.4, color: 'var(--text-secondary)' }}>
                        Start: ruid=0 euid=0 suid=0, groups=[0(root), 27(sudo)]<br />
                        1. setresuid(998,998,998) &rarr; OK (euid=998, CAP_SETGID lost!)<br />
                        2. setgroups(0, NULL) &rarr; <strong>-1 (EPERM)</strong>! groups=[0, 27] STILL HELD!
                      </div>
                    </div>
                    <div style={{ minWidth: 0, background: 'var(--ok-soft)', padding: '0.45rem 0.55rem', borderRadius: 6 }}>
                      <strong style={{ color: 'var(--ok)' }}>Safe Order (groups &rarr; GID &rarr; UID):</strong>
                      <div className="mono" style={{ marginTop: 4, lineHeight: 1.4, color: 'var(--text-secondary)' }}>
                        1. setgroups(0, NULL) while euid=0 &rarr; OK (groups=[])<br />
                        2. setresgid(998,998,998) &rarr; OK (rgid=egid=sgid=998)<br />
                        3. setresuid(998,998,998) &rarr; OK; setuid(0) returns -1 (EPERM)
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['SIGTERM', 'SIGHUP', 'SO_LINGER', 'shutdown', 'setresuid', 'setresgid', 'setgroups', 'CAP_NET_BIND_SERVICE'],
          notes: (
            <>
              <p>
                Walk through the <strong>left card</strong> first: when <code>systemd</code> stops or restarts your
                service, it sends <code>SIGTERM</code>. Your signal handler sets an atomic flag (or writes to an{' '}
                <code>eventfd</code> to wake <code>epoll_wait</code>), sends <code>sd_notify(&quot;STOPPING=1&quot;)</code>,
                and immediately stops calling <code>accept()</code> so new traffic goes to a replacement worker. For
                existing clients, flush queued response bytes and call <code>shutdown(fd, SHUT_WR)</code> to send a clean
                TCP <code>FIN</code> while still reading any final client bytes until your drain deadline expires.
                Avoid <code>SO_LINGER</code>: setting <code>l_linger=0</code> triggers an immediate <code>TCP RST</code>{' '}
                that wipes out unread responses sitting in the client’s socket buffer, while <code>l_linger &gt; 0</code>{' '}
                turns <code>close()</code> into a blocking call that stalls your entire single-threaded event loop!
                (On <code>SIGHUP</code>, follow the same pattern: swap an immutable config pointer atomically or spawn a
                replacement worker inheriting FD 3 while draining old connections.)
              </p>
              <p>
                Now inspect the <strong>right card</strong> and the <strong>worked concrete trace</strong> at the bottom.
                Clearing supplementary groups via <code>setgroups(0, NULL)</code> requires the <code>CAP_SETGID</code>{' '}
                kernel capability. When a root-started process drops its UID first via <code>setresuid(998, 998, 998)</code>,
                the kernel immediately revokes <code>CAP_SETGID</code> from its effective and permitted capability sets.
                The very next call to <code>setgroups(0, NULL)</code> fails with <code>-EPERM</code>, silently leaving
                supplementary groups like <code>0(root)</code> or <code>27(sudo)</code> attached to UID 998! Always
                clear groups first while <code>euid == 0</code>, then drop GID (real, effective, saved), then drop UID
                (real, effective, saved), and assert that <code>setuid(0)</code> fails.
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
          fragments: 2,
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
                      <li><strong><code>seccomp-bpf</code> (cBPF syscall gate):</strong> An immutable classic-BPF bytecode program attached to the task via <code>prctl(PR_SET_SECCOMP)</code> or <code>seccomp(SECCOMP_SET_MODE_FILTER)</code> that inspects every syscall before the kernel dispatches it.</li>
                      <li><strong><code>prctl(PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0)</code>:</strong> Required for unprivileged processes; guarantees <code>execve()</code> can never gain setuid/capability bits after filtering starts.</li>
                      <li><strong>Arch Check FIRST:</strong> Inspect <code>seccomp_data.arch</code> (<code>AUDIT_ARCH_X86_64</code> / <code>AUDIT_ARCH_AARCH64</code>) and reject <code>__X32_SYSCALL_BIT</code> (<code>0x40000000</code>) before comparing syscall numbers.</li>
                    </ol>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      SECCOMP_RET_* Return Actions &amp; Limits
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><code>SECCOMP_RET_ALLOW</code>: Execute the syscall normally.</li>
                      <li><code>SECCOMP_RET_ERRNO | EPERM</code>: Fail cleanly with <code>errno</code> (or <code>ENOSYS</code> for safe fallback like <code>clone3</code>).</li>
                      <li><code>SECCOMP_RET_KILL_PROCESS</code>: Terminates the entire thread group immediately with <code>SIGSYS</code> (prefer over legacy <code>KILL_THREAD</code>).</li>
                      <li><code>SECCOMP_RET_USER_NOTIF</code>: Hands syscall decision to a supervisor FD (used by container runtimes).</li>
                      <li><strong>Fundamental limit:</strong> BPF cannot dereference user pointers (e.g., pathname strings in <code>openat</code>) — that requires <strong>Landlock LSM</strong>.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                    Worked Example: The int 0x80 Syscall #11 Architecture-Confusion Trap
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.76rem' }}>
                    <div style={{ minWidth: 0, background: 'var(--bg-subtle)', padding: '0.45rem 0.55rem', borderRadius: 6 }}>
                      <strong style={{ color: 'var(--ok)' }}>Native x86-64 ABI (<code>syscall</code>):</strong>
                      <div className="mono" style={{ marginTop: 4, lineHeight: 1.4, color: 'var(--text-secondary)' }}>
                        arch = AUDIT_ARCH_X86_64 (0xc000003e)<br />
                        nr = 11 &rarr; <strong>munmap()</strong> (harmless; allowlisted!)
                      </div>
                    </div>
                    <div style={{ minWidth: 0, background: 'var(--danger-soft)', padding: '0.45rem 0.55rem', borderRadius: 6 }}>
                      <strong style={{ color: 'var(--danger)' }}>32-bit Compat ABI (<code>int 0x80</code>):</strong>
                      <div className="mono" style={{ marginTop: 4, lineHeight: 1.4, color: 'var(--text-secondary)' }}>
                        arch = AUDIT_ARCH_I386 (0x40000003)<br />
                        nr = 11 &rarr; <strong>execve(&quot;/bin/sh&quot;)</strong> (FULL SHELL!)
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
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
                Walk through the <strong>left card</strong> first: <code>seccomp-bpf</code> installs a small, immutable
                classic-BPF (<code>cBPF</code>) program inside the kernel that runs on every syscall entry. Before an
                unprivileged process can install a filter, it must call <code>prctl(PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0)</code>{' '}
                so it cannot later execute a <code>setuid</code> binary with a restricted syscall environment (for
                example, blocking <code>drop_privs</code> or forcing an error inside a privileged binary).
              </p>
              <p>
                Next, look at the <strong>worked example in the middle</strong>: on x86-64 Linux, the kernel still
                supports legacy 32-bit <code>int 0x80</code> system calls alongside native 64-bit <code>syscall</code>.
                If your filter checks <code>nr == 11</code> without checking <code>seccomp_data.arch == AUDIT_ARCH_X86_64</code>{' '}
                first, an attacker inside a compromised worker can execute <code>int 0x80</code> with <code>eax = 11</code>.
                In native 64-bit Linux, syscall #11 is <code>munmap()</code> (often allowlisted), but under 32-bit compat
                ABI, syscall #11 is <code>execve()</code>! Always kill immediately on unexpected <code>arch</code> or
                x32 bit (<code>0x40000000</code>).
              </p>
              <p>
                Finally, inspect the <strong>right card</strong> and <strong>pitfall callout</strong>: choose{' '}
                <code>SECCOMP_RET_KILL_PROCESS</code> for impossible syscalls (since legacy <code>KILL_THREAD</code>{' '}
                leaves sibling threads running), use <code>SECCOMP_RET_ERRNO | ENOSYS</code> for safe glibc wrapper
                probes like <code>clone3</code> so glibc falls back cleanly to <code>clone</code>, and never try to
                filter filenames in <code>seccomp-bpf</code> because pointer arguments live in mutable user memory.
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
                Follow the three steps of the <strong>Landlock</strong> walkthrough above: in <strong>Step 1</strong>,{' '}
                <code>handled_access_fs</code> declares the opt-in restriction mask — any access right listed there (such
                as <code>READ_FILE</code>, <code>WRITE_FILE</code>, or <code>EXECUTE</code>) is denied with{' '}
                <code>-EACCES</code> across the entire filesystem unless explicitly allowed by a rule. In{' '}
                <strong>Step 2</strong>, opening <code>/var/lib/app</code> with <code>O_PATH | O_CLOEXEC</code> pins
                the rule to the kernel’s resolved directory inode rather than a mutable string path, eliminating symlink
                TOCTOU races. In <strong>Step 3</strong>, calling <code>PR_SET_NO_NEW_PRIVS</code> followed by{' '}
                <code>landlock_restrict_self()</code> locks the ruleset in place without needing root; any subsequent
                rulesets stacked by libraries can only intersect (narrow), never widen permissions.
              </p>
              <p>
                Notice the operational rule for both <code>seccomp-bpf</code> and <code>Landlock</code> (as well as
                OpenBSD’s higher-level <code>pledge()</code> and <code>unveil()</code>): load TLS certificates, shared
                libraries (<code>dlopen</code>), DNS/locale files, and listening sockets <em>first</em> during startup,
                then lock down the process right before entering the untrusted network request loop. Remember that{' '}
                <code>landlock_restrict_self()</code> applies to the calling thread and future children, whereas{' '}
                <code>seccomp</code> offers <code>SECCOMP_FILTER_FLAG_TSYNC</code> to synchronize across all existing
                threads at once.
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
              Take a moment to connect all three layers before moving to live forensics: production defense in depth
              combines <strong>systemd socket activation</strong> (so the service never starts as <code>uid=0</code> at
              all, or drops <code>setgroups</code> &rarr; <code>setresgid</code> &rarr; <code>setresuid</code>),{' '}
              <strong>Landlock LSM</strong> for kernel VFS path and TCP-port scoping, and an{' '}
              <strong>arch-verified seccomp-bpf allowlist</strong> as the last-line syscall gate.
            </p>
          ),
        },
      ],
    },
  ],
};
