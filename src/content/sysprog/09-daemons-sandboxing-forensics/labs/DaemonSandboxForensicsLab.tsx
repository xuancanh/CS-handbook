import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  Lock,
  Play,
  RotateCcw,
  Server,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'sandbox' | 'daemon';

interface SandboxConfig {
  noNewPrivs: boolean;
  seccompEnabled: boolean;
  seccompAction: 'EPERM' | 'KILL_PROCESS';
  allowExecve: boolean;
  landlockEnabled: boolean;
  lastCall: string;
  archCheck: string;
  seccompVerdict: string;
  landlockVerdict: string;
  outcome: string;
  tone: 'default' | 'ok' | 'warn' | 'danger';
  rev: number;
}

interface DaemonState {
  phase: number; // 0..5
  systemdUnitState: string;
  pidUid: string;
  listenerFd: string;
  inflightReqs: number;
  watchdogTimer: string;
  message: string;
  tone: 'default' | 'ok' | 'warn' | 'danger';
  rev: number;
}

function initialSandbox(): SandboxConfig {
  return {
    noNewPrivs: true,
    seccompEnabled: true,
    seccompAction: 'EPERM',
    allowExecve: false,
    landlockEnabled: true,
    lastCall: 'None yet — dispatch a syscall or file access below',
    archCheck: 'AUDIT_ARCH_X86_64 verified',
    seccompVerdict: 'Idle',
    landlockVerdict: 'Idle',
    outcome: 'Ready',
    tone: 'default',
    rev: 0,
  };
}

function initialDaemon(): DaemonState {
  return {
    phase: 0,
    systemdUnitState: 'activating (start)',
    pidUid: 'uid=0(root) · inherited FD 3 from PID 1',
    listenerFd: 'FD 3 (port 443, passed via SD_LISTEN_FDS_START)',
    inflightReqs: 0,
    watchdogTimer: 'armed (WatchdogSec=30s)',
    message:
      'systemd forked service after socket activation (FD 3 pre-bound to :443). Advance through initialization, readiness, and graceful SIGTERM draining.',
    tone: 'default',
    rev: 0,
  };
}

type ProbeId = 'read' | 'app-rw' | 'ssl-write' | 'shadow-read' | 'execve';

export function DaemonSandboxForensicsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('sandbox');
  const [sb, setSb] = useState<SandboxConfig>(initialSandbox);
  const [dm, setDm] = useState<DaemonState>(initialDaemon);
  const rootRef = useRef<HTMLDivElement>(null);

  const pulseKey = `${tab}-${sb.rev}-${dm.rev}`;

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    if (sb.rev === 0 && dm.rev === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-sb-pulse="active"]',
        { boxShadow: '0 0 0 2px var(--accent)', scale: 1.01 },
        { boxShadow: '0 0 0 0px transparent', scale: 1, duration: 0.42, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [pulseKey, reducedMotion, sb.rev, dm.rev]);

  const evaluateProbe = (probe: ProbeId) => {
    setSb((prev) => {
      if (!prev.noNewPrivs && (prev.seccompEnabled || prev.landlockEnabled)) {
        return {
          ...prev,
          lastCall: 'prctl(PR_SET_SECCOMP) / landlock_restrict_self()',
          archCheck: 'N/A',
          seccompVerdict: 'INSTALL FAILED (-EACCES)',
          landlockVerdict: 'INSTALL FAILED (-EPERM)',
          outcome:
            'BLOCKED AT INSTALL! Unprivileged processes MUST call prctl(PR_SET_NO_NEW_PRIVS, 1, ...) first so they cannot escalate via setuid binaries after restricting syscalls.',
          tone: 'danger',
          rev: prev.rev + 1,
        };
      }

      if (probe === 'read') {
        return {
          ...prev,
          lastCall: 'read(fd=3, buf, 4096)',
          archCheck: 'AUDIT_ARCH_X86_64 == match',
          seccompVerdict: prev.seccompEnabled ? 'SECCOMP_RET_ALLOW' : 'Bypassed (seccomp off)',
          landlockVerdict: 'N/A (FD already open)',
          outcome: 'Returned 1,024 bytes cleanly.',
          tone: 'ok',
          rev: prev.rev + 1,
        };
      }

      if (probe === 'execve') {
        if (prev.seccompEnabled && !prev.allowExecve) {
          const killed = prev.seccompAction === 'KILL_PROCESS';
          return {
            ...prev,
            lastCall: 'execve("/bin/sh", ...)',
            archCheck: 'AUDIT_ARCH_X86_64 == match',
            seccompVerdict: killed
              ? 'SECCOMP_RET_KILL_PROCESS (SIGSYS)'
              : 'SECCOMP_RET_ERRNO(EPERM)',
            landlockVerdict: 'Not reached (blocked at syscall gate)',
            outcome: killed
              ? 'TERMINATED IMMEDIATELY (SIGSYS) — core dump generated, zero shell spawned!'
              : 'Syscall returned -1 (errno = EPERM) — attacker shell blocked safely!',
            tone: 'danger',
            rev: prev.rev + 1,
          };
        }
        return {
          ...prev,
          lastCall: 'execve("/bin/sh", ...)',
          archCheck: 'AUDIT_ARCH_X86_64 == match',
          seccompVerdict: 'ALLOW (execve permitted!)',
          landlockVerdict: prev.landlockEnabled ? 'No EXECUTE rule on /bin/sh -> -EACCES' : 'ALLOWED -> SHELL SPAWNED!',
          outcome: prev.landlockEnabled
            ? 'Landlock LSM still stopped /bin/sh (-EACCES) because /bin is not in ruleset!'
            : 'CRITICAL: Both seccomp & Landlock allowed /bin/sh!',
          tone: prev.landlockEnabled ? 'warn' : 'danger',
          rev: prev.rev + 1,
        };
      }

      // openat probes
      const pathDesc =
        probe === 'app-rw'
          ? 'openat(AT_FDCWD, "/var/lib/app/state.db", O_RDWR)'
          : probe === 'ssl-write'
          ? 'openat(AT_FDCWD, "/etc/ssl/cert.pem", O_WRONLY)'
          : 'openat(AT_FDCWD, "/etc/shadow", O_RDONLY)';

      if (!prev.landlockEnabled) {
        return {
          ...prev,
          lastCall: pathDesc,
          archCheck: 'AUDIT_ARCH_X86_64 == match',
          seccompVerdict: prev.seccompEnabled ? 'SECCOMP_RET_ALLOW (openat allowed)' : 'Bypassed',
          landlockVerdict: 'DISABLED — falls back to normal UID DAC only',
          outcome:
            probe === 'shadow-read'
              ? 'DAC blocks if non-root, but if worker still held CAP_DAC_OVERRIDE or owned files, attacker reads/writes freely!'
              : 'Allowed by DAC.',
          tone: 'warn',
          rev: prev.rev + 1,
        };
      }

      if (probe === 'app-rw') {
        return {
          ...prev,
          lastCall: pathDesc,
          archCheck: 'AUDIT_ARCH_X86_64 == match',
          seccompVerdict: prev.seccompEnabled ? 'SECCOMP_RET_ALLOW (openat)' : 'Bypassed',
          landlockVerdict: 'ALLOW (matches /var/lib/app: READ_FILE | WRITE_FILE)',
          outcome: 'Returned fd=8 — app state database accessible as intended.',
          tone: 'ok',
          rev: prev.rev + 1,
        };
      }

      if (probe === 'ssl-write') {
        return {
          ...prev,
          lastCall: pathDesc,
          archCheck: 'AUDIT_ARCH_X86_64 == match',
          seccompVerdict: prev.seccompEnabled ? 'SECCOMP_RET_ALLOW (openat)' : 'Bypassed',
          landlockVerdict: 'DENY -EACCES (/etc/ssl has READ_FILE only; WRITE_FILE denied)',
          outcome: 'Blocked by Landlock LSM! seccomp couldn’t inspect the path pointer safely, but Landlock inspects kernel struct path directly.',
          tone: 'danger',
          rev: prev.rev + 1,
        };
      }

      return {
        ...prev,
        lastCall: pathDesc,
        archCheck: 'AUDIT_ARCH_X86_64 == match',
        seccompVerdict: prev.seccompEnabled ? 'SECCOMP_RET_ALLOW (openat)' : 'Bypassed',
        landlockVerdict: 'DENY -EACCES (/etc/shadow outside Landlock ruleset)',
        outcome: 'Blocked by Landlock LSM with -EACCES even for unprivileged/compromised parser threads!',
        tone: 'danger',
        rev: prev.rev + 1,
      };
    });
  };

  const handleDaemonStep = () => {
    setDm((prev) => {
      const next = Math.min(5, prev.phase + 1);
      if (next === 1) {
        return {
          ...prev,
          phase: 1,
          systemdUnitState: 'activating (dropping privs)',
          pidUid: 'setresgid(998) -> setgroups(0,NULL) -> setresuid(998)',
          listenerFd: 'FD 3 still open (socket activation needs 0 root privs!)',
          inflightReqs: 0,
          message:
            'Phase 1: Dropped privileges cleanly (cleared supplementary groups BEFORE setresuid). Because systemd already bound :443 as FD 3, daemon never needed CAP_NET_BIND_SERVICE or root!',
          tone: 'ok',
          rev: prev.rev + 1,
        };
      }
      if (next === 2) {
        return {
          ...prev,
          phase: 2,
          systemdUnitState: 'active (running)',
          pidUid: 'uid=998(svc) gid=998(svc) · sandboxed',
          listenerFd: 'FD 3 accepting connections; 2 requests active',
          inflightReqs: 2,
          watchdogTimer: 'armed (30s) — sent sd_notify("READY=1")',
          message:
            'Phase 2: Config loaded & seccomp/Landlock applied. Sent sd_notify(0, "READY=1") over NOTIFY_SOCKET -> systemd unblocks dependent units!',
          tone: 'ok',
          rev: prev.rev + 1,
        };
      }
      if (next === 3) {
        return {
          ...prev,
          phase: 3,
          watchdogTimer: 'reset at t=10s via sd_notify("WATCHDOG=1")',
          inflightReqs: 2,
          message:
            'Phase 3: Event loop proves liveness (not deadlocked!) by sending sd_notify(0, "WATCHDOG=1") every WatchdogSec/2.',
          tone: 'ok',
          rev: prev.rev + 1,
        };
      }
      if (next === 4) {
        return {
          ...prev,
          phase: 4,
          systemdUnitState: 'deactivating (stop-sigterm)',
          listenerFd: 'FD 3 CLOSED immediately (new conns go to replacement worker)',
          inflightReqs: 2,
          watchdogTimer: 'draining (TimeoutStopSec=15s); sent STOPPING=1',
          message:
            'Phase 4: SIGTERM received! Sent sd_notify("STOPPING=1"), closed listener FD 3 so no new requests arrive, and wait up to drain deadline for 2 active connections.',
          tone: 'warn',
          rev: prev.rev + 1,
        };
      }
      return {
        ...prev,
        phase: 5,
        systemdUnitState: 'inactive (dead · status=0/SUCCESS)',
        listenerFd: 'All client FDs flushed & shutdown(SHUT_WR) -> closed',
        inflightReqs: 0,
        watchdogTimer: 'stopped cleanly before TimeoutStopSec',
        message:
          'Phase 5: All 2 in-flight requests completed cleanly before deadline -> exited 0 with zero dropped client responses and zero SIGKILL!',
        tone: 'ok',
        rev: prev.rev + 1,
      };
    });
  };

  const activeTone = tab === 'sandbox' ? sb.tone : dm.tone;
  const activeMsg = tab === 'sandbox' ? sb.outcome : dm.message;
  const bannerClass =
    activeTone === 'ok'
      ? 'lab-banner--ok'
      : activeTone === 'danger'
      ? 'lab-banner--danger'
      : activeTone === 'warn'
      ? 'lab-banner--warn'
      : '';

  return (
    <CustomLab
      title="Production Daemon Lab: seccomp-bpf + Landlock Evaluator & systemd Graceful Drain"
      badge="Interactive Policy & Lifecycle"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'sandbox' ? 'primary' : ''}`}
            onClick={() => setTab('sandbox')}
          >
            <Lock size={13} /> seccomp &amp; Landlock
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'daemon' ? 'primary' : ''}`}
            onClick={() => setTab('daemon')}
          >
            <Server size={13} /> systemd &amp; Drain
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.82rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            {activeTone === 'danger' ? (
              <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : activeTone === 'ok' ? (
              <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{activeMsg}</span>
          </div>
        </div>

        {tab === 'sandbox' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className={`step-btn ${sb.noNewPrivs ? 'primary' : ''}`}
                onClick={() => setSb((p) => ({ ...p, noNewPrivs: !p.noNewPrivs, rev: p.rev + 1 }))}
              >
                NO_NEW_PRIVS: {sb.noNewPrivs ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={`step-btn ${sb.seccompEnabled ? 'primary' : ''}`}
                onClick={() => setSb((p) => ({ ...p, seccompEnabled: !p.seccompEnabled, rev: p.rev + 1 }))}
              >
                seccomp-bpf: {sb.seccompEnabled ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() =>
                  setSb((p) => ({
                    ...p,
                    seccompAction: p.seccompAction === 'EPERM' ? 'KILL_PROCESS' : 'EPERM',
                    rev: p.rev + 1,
                  }))
                }
              >
                Deny Action: {sb.seccompAction}
              </button>
              <button
                type="button"
                className={`step-btn ${sb.landlockEnabled ? 'primary' : ''}`}
                onClick={() => setSb((p) => ({ ...p, landlockEnabled: !p.landlockEnabled, rev: p.rev + 1 }))}
              >
                Landlock LSM: {sb.landlockEnabled ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={`step-btn ${sb.allowExecve ? 'primary' : ''}`}
                onClick={() => setSb((p) => ({ ...p, allowExecve: !p.allowExecve, rev: p.rev + 1 }))}
              >
                execve in BPF: {sb.allowExecve ? 'ALLOW' : 'DENY'}
              </button>
              <button type="button" className="step-btn" onClick={() => setSb(initialSandbox())}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text-muted)', alignSelf: 'center' }}>
                Test Syscall:
              </span>
              <button type="button" className="step-btn" onClick={() => evaluateProbe('read')}>
                read(3)
              </button>
              <button type="button" className="step-btn" onClick={() => evaluateProbe('app-rw')}>
                open(&quot;/var/lib/app/state.db&quot;, RW)
              </button>
              <button type="button" className="step-btn" onClick={() => evaluateProbe('ssl-write')}>
                open(&quot;/etc/ssl/cert.pem&quot;, W)
              </button>
              <button type="button" className="step-btn" onClick={() => evaluateProbe('shadow-read')}>
                open(&quot;/etc/shadow&quot;, R)
              </button>
              <button type="button" className="step-btn" onClick={() => evaluateProbe('execve')}>
                execve(&quot;/bin/sh&quot;)
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" data-sb-pulse="active">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Kernel Evaluation Pipeline
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Dispatched Call</span>
                    <code className="mono">{sb.lastCall}</code>
                  </div>
                  <div className="kv-row">
                    <span>1. seccomp Arch Check</span>
                    <span className="mono">{sb.archCheck}</span>
                  </div>
                  <div className="kv-row">
                    <span>2. seccomp-bpf Verdict</span>
                    <strong className="mono">{sb.seccompVerdict}</strong>
                  </div>
                  <div className="kv-row">
                    <span>3. Landlock LSM Verdict</span>
                    <strong className="mono">{sb.landlockVerdict}</strong>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Active Policy Ruleset
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <li><strong>seccomp-bpf:</strong> Allow <code>read</code>, <code>write</code>, <code>openat</code>, <code>epoll_wait</code>, <code>futex</code>, <code>exit_group</code>.</li>
                  <li><strong>Landlock /var/lib/app:</strong> <code>READ_FILE | WRITE_FILE</code>.</li>
                  <li><strong>Landlock /etc/ssl:</strong> <code>READ_FILE</code> only (writes denied).</li>
                  <li><strong>Unlisted paths:</strong> Denied with <code>-EACCES</code> by Landlock.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {tab === 'daemon' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className="step-btn primary"
                disabled={dm.phase >= 5}
                onClick={handleDaemonStep}
              >
                <Play size={13} /> Advance Lifecycle Phase ({dm.phase}/5)
              </button>
              <button type="button" className="step-btn" onClick={() => setDm(initialDaemon())}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" data-sb-pulse="active">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  systemd Service Manager View
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Unit SubState</span>
                    <strong className="mono">{dm.systemdUnitState}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Watchdog / Timeout</span>
                    <span className="mono" style={{ textAlign: 'right' }}>{dm.watchdogTimer}</span>
                  </div>
                </div>
              </div>

              <div className="panel-box" data-sb-pulse="active">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Daemon Process State
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Identity / Creds</span>
                    <span className="mono" style={{ textAlign: 'right' }}>{dm.pidUid}</span>
                  </div>
                  <div className="kv-row">
                    <span>Listener &amp; In-Flight</span>
                    <span className="mono" style={{ textAlign: 'right' }}>
                      {dm.listenerFd} · {dm.inflightReqs} active
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
