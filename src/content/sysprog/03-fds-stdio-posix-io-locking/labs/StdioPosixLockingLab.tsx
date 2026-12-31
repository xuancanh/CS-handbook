import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  FileText,
  GitFork,
  Lock,
  Play,
  RotateCcw,
  ShieldAlert,
  Terminal,
  Unlock,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'stdio' | 'locking';
type BufMode = '_IOFBF' | '_IOLBF' | '_IONBF';
type LockKind = 'flock' | 'fcntl_posix' | 'fcntl_ofd';

interface StdioProc {
  pid: number;
  label: string;
  userBuf: string;
  exited: boolean;
}

interface StdioState {
  bufMode: BufMode;
  bufCap: number;
  procs: StdioProc[];
  ofdOffset: number;
  fileChunks: { text: string; source: string; anomaly?: boolean }[];
  lastMsg: string;
  msgTone: 'default' | 'ok' | 'warn' | 'danger';
  revision: number;
}

function createInitialStdio(bufMode: BufMode = '_IOFBF'): StdioState {
  return {
    bufMode,
    bufCap: 16,
    procs: [{ pid: 1000, label: 'Parent', userBuf: '', exited: false }],
    ofdOffset: 0,
    fileChunks: [],
    lastMsg: `stdio initialized in ${bufMode} mode (capacity 16B). Parent fd 3 / FILE* fp open at OFD f_pos = 0.`,
    msgTone: 'default',
    revision: 0,
  };
}

interface LockState {
  kind: LockKind;
  // Active holders in the simulator
  procAOwnerFds: { fd: number; ofdId: number; label: string }[];
  procAExtraOpenFd: number | null;
  ofd1Locked: boolean;
  pid100InodeLocked: boolean;
  childForked: boolean;
  procBBlocked: boolean;
  procBAcquired: boolean;
  lastMsg: string;
  msgTone: 'default' | 'ok' | 'warn' | 'danger';
  revision: number;
}

function createInitialLock(kind: LockKind = 'fcntl_posix'): LockState {
  return {
    kind,
    procAOwnerFds: [{ fd: 3, ofdId: 1, label: 'primary lock fd' }],
    procAExtraOpenFd: null,
    ofd1Locked: false,
    pid100InodeLocked: false,
    childForked: false,
    procBBlocked: false,
    procBAcquired: false,
    lastMsg: `Selected ${
      kind === 'flock'
        ? 'BSD flock() [tied to OFD #1]'
        : kind === 'fcntl_posix'
        ? 'POSIX fcntl(F_SETLK) [tied to (PID, Inode) — close hazard!]'
        : 'Linux fcntl(F_OFD_SETLK) [tied to OFD #1, byte-range]'
    }. Click "1. Acquire Lock (PID 100)" to begin.`,
    msgTone: 'default',
    revision: 0,
  };
}

export function StdioPosixLockingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('stdio');
  const [stdio, setStdio] = useState<StdioState>(() => createInitialStdio('_IOFBF'));
  const [lock, setLock] = useState<LockState>(() => createInitialLock('fcntl_posix'));
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const rev = tab === 'stdio' ? stdio.revision : lock.revision;
    if (rev === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-lab-pulse="1"]',
        { boxShadow: '0 0 0 3px var(--accent)' },
        { boxShadow: '0 0 0 0px transparent', duration: 0.45, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [tab, stdio.revision, lock.revision, reducedMotion]);

  // --- Stdio Actions ---
  const writeStdio = (text: string) => {
    setStdio((prev) => {
      const parent = prev.procs[0];
      if (parent.exited) return prev;
      const combined = parent.userBuf + text;
      const hasNewline = combined.includes('\n');
      const shouldFlush =
        prev.bufMode === '_IONBF' ||
        (prev.bufMode === '_IOLBF' && hasNewline) ||
        combined.length >= prev.bufCap;

      if (shouldFlush) {
        const nextChunks = [
          ...prev.fileChunks,
          { text: combined, source: `Parent fflush/write (${prev.bufMode})` },
        ];
        const nextProcs = prev.procs.map((p, i) => (i === 0 ? { ...p, userBuf: '' } : p));
        return {
          ...prev,
          procs: nextProcs,
          ofdOffset: prev.ofdOffset + combined.length,
          fileChunks: nextChunks,
          lastMsg: `fprintf("${text.replace('\n', '\\n')}") triggered write(fd, "${combined.replace('\n', '\\n')}", ${combined.length}) → OFD f_pos = ${prev.ofdOffset + combined.length}.`,
          msgTone: 'ok',
          revision: prev.revision + 1,
        };
      }

      const nextProcs = prev.procs.map((p, i) => (i === 0 ? { ...p, userBuf: combined } : p));
      return {
        ...prev,
        procs: nextProcs,
        lastMsg: `fprintf("${text.replace('\n', '\\n')}") stayed in Parent userspace FILE* buffer ("${combined.replace('\n', '\\n')}", ${combined.length}/${prev.bufCap}B). Kernel OFD f_pos is STILL ${prev.ofdOffset}!`,
        msgTone: 'warn',
        revision: prev.revision + 1,
      };
    });
  };

  const rawPosixWrite = () => {
    setStdio((prev) => {
      const parent = prev.procs[0];
      if (parent.exited) return prev;
      const payload = 'RAW!';
      const hasBuffered = parent.userBuf.length > 0;
      return {
        ...prev,
        ofdOffset: prev.ofdOffset + payload.length,
        fileChunks: [
          ...prev.fileChunks,
          { text: payload, source: 'write(fd, "RAW!", 4)', anomaly: hasBuffered },
        ],
        lastMsg: hasBuffered
          ? `OUT-OF-ORDER TRAP! write(fd, "RAW!", 4) bypassed FILE* buffer ("${parent.userBuf}") and hit kernel OFD directly—appearing BEFORE earlier fprintf() data!`
          : `write(fd, "RAW!", 4) wrote directly to kernel OFD → f_pos = ${prev.ofdOffset + payload.length}.`,
        msgTone: hasBuffered ? 'danger' : 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const fflushParent = () => {
    setStdio((prev) => {
      const parent = prev.procs[0];
      if (!parent.userBuf) {
        return {
          ...prev,
          lastMsg: 'fflush(fp): userspace FILE* buffer is already empty (0 syscall bytes written).',
          msgTone: 'default',
          revision: prev.revision + 1,
        };
      }
      const flushed = parent.userBuf;
      return {
        ...prev,
        procs: prev.procs.map((p, i) => (i === 0 ? { ...p, userBuf: '' } : p)),
        ofdOffset: prev.ofdOffset + flushed.length,
        fileChunks: [...prev.fileChunks, { text: flushed, source: 'Parent fflush(fp)' }],
        lastMsg: `fflush(fp) drained "${flushed}" (${flushed.length}B) to kernel OFD → f_pos = ${prev.ofdOffset + flushed.length}. Safe to fork() now!`,
        msgTone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const doFork = () => {
    setStdio((prev) => {
      if (prev.procs.length > 1) return prev;
      const parent = prev.procs[0];
      const child: StdioProc = {
        pid: 1001,
        label: 'Child (COW)',
        userBuf: parent.userBuf,
        exited: false,
      };
      const dirty = parent.userBuf.length > 0;
      return {
        ...prev,
        procs: [parent, child],
        lastMsg: dirty
          ? `fork() WITHOUT fflush! Child (PID 1001) cloned Parent's non-empty FILE* buffer ("${parent.userBuf}") via Copy-on-Write!`
          : 'fork() with empty FILE* buffer: clean separation between Parent and Child.',
        msgTone: dirty ? 'danger' : 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const exitBoth = (useUnderscoreExitInChild: boolean) => {
    setStdio((prev) => {
      const chunks = [...prev.fileChunks];
      let offset = prev.ofdOffset;
      let dupCount = 0;

      const updatedProcs = prev.procs.map((p) => {
        if (p.exited) return p;
        const skipStdioFlush = p.pid === 1001 && useUnderscoreExitInChild;
        if (!skipStdioFlush && p.userBuf.length > 0) {
          if (p.pid === 1001 && prev.procs[0].userBuf.length > 0) dupCount++;
          chunks.push({
            text: p.userBuf,
            source: `${p.label} exit() flush`,
            anomaly: p.pid === 1001 && prev.procs[0].userBuf.length > 0,
          });
          offset += p.userBuf.length;
        }
        return { ...p, userBuf: '', exited: true };
      });

      return {
        ...prev,
        procs: updatedProcs,
        ofdOffset: offset,
        fileChunks: chunks,
        lastMsg:
          dupCount > 0
            ? 'DOUBLE-FLUSH CORRUPTION! Both Parent and Child called exit(), flushing the cloned FILE* buffer TWICE into the shared OFD!'
            : useUnderscoreExitInChild && prev.procs.length > 1
            ? 'Child called _exit() (skipping stdio flush), while Parent called exit() → buffered bytes written exactly once!'
            : 'All pending stdio buffers flushed cleanly on exit().',
        msgTone: dupCount > 0 ? 'danger' : 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  // --- Locking Actions ---
  const isProcALockActive = (st: LockState) =>
    st.kind === 'fcntl_posix' ? st.pid100InodeLocked : st.ofd1Locked && st.procAOwnerFds.some((f) => f.ofdId === 1);

  const acquireProcALock = () => {
    setLock((prev) => ({
      ...prev,
      ofd1Locked: true,
      pid100InodeLocked: true,
      procBAcquired: false,
      procBBlocked: false,
      lastMsg:
        prev.kind === 'fcntl_posix'
          ? 'PID 100 acquired POSIX fcntl(F_SETLK, F_WRLCK) on fd 3 → Kernel records lock keyed by (PID 100, Inode #99).'
          : `PID 100 acquired ${prev.kind === 'flock' ? 'flock(LOCK_EX)' : 'fcntl(F_OFD_SETLK)'} on fd 3 → Kernel attaches lock to OFD #1.`,
      msgTone: 'ok',
      revision: prev.revision + 1,
    }));
  };

  const helperOpenCloseSameFile = () => {
    setLock((prev) => {
      const wasLocked = isProcALockActive(prev);
      if (prev.kind === 'fcntl_posix') {
        return {
          ...prev,
          pid100InodeLocked: false,
          lastMsg:
            'CLOSE HAZARD TRIGGERED! A library function opened fd 4 → OFD #9 → Inode #99 and called close(fd 4). POSIX fcntl() dropped PID 100’s lock on fd 3 WITHOUT touching fd 3!',
          msgTone: wasLocked ? 'danger' : 'warn',
          revision: prev.revision + 1,
        };
      }
      return {
        ...prev,
        lastMsg: `Helper opened & closed fd 4 → OFD #9 → Inode #99. Because ${
          prev.kind === 'flock' ? 'flock()' : 'F_OFD_SETLK'
        } is bound to OFD #1 (not PID+Inode), fd 3’s lock remains 100% SAFE!`,
        msgTone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const dupAndCloseOriginal = () => {
    setLock((prev) => {
      if (!prev.procAOwnerFds.some((f) => f.fd === 3)) {
        return {
          ...prev,
          lastMsg: 'fd 3 is already closed (only fd 5 remains). Reset to replay.',
          msgTone: 'warn',
          revision: prev.revision + 1,
        };
      }
      const nextFds = [{ fd: 5, ofdId: 1, label: 'dup(3) → OFD #1' }];
      if (prev.kind === 'fcntl_posix') {
        return {
          ...prev,
          procAOwnerFds: nextFds,
          pid100InodeLocked: false,
          lastMsg:
            'dup(3)→5 then close(3): Under POSIX fcntl(F_SETLK), closing ANY fd for that inode drops the lock immediately—even though dup fd 5 is still open!',
          msgTone: 'danger',
          revision: prev.revision + 1,
        };
      }
      return {
        ...prev,
        procAOwnerFds: nextFds,
        lastMsg: `dup(3)→5 then close(3): OFD #1 refcnt dropped 2→1 (not 0), so ${
          prev.kind === 'flock' ? 'flock()' : 'F_OFD_SETLK'
        } stays HELD via fd 5!`,
        msgTone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const procBTryLock = () => {
    setLock((prev) => {
      const heldByA = isProcALockActive(prev);
      if (heldByA) {
        return {
          ...prev,
          procBBlocked: true,
          procBAcquired: false,
          lastMsg:
            'Process B (PID 200, OFD #2) requested exclusive lock → EAGAIN / EWOULDBLOCK! Mutual exclusion held.',
          msgTone: 'ok',
          revision: prev.revision + 1,
        };
      }
      return {
        ...prev,
        procBBlocked: false,
        procBAcquired: true,
        lastMsg:
          'SPLIT-BRAIN CORRUPTION! Process B (PID 200) ACQUIRED the exclusive lock while Process A still thinks fd 3/5 owns it!',
        msgTone: 'danger',
        revision: prev.revision + 1,
      };
    });
  };

  const renderedFile = stdio.fileChunks.map((c) => c.text).join('');

  return (
    <CustomLab
      title="Interactive Lab: FILE* Buffering vs. Kernel Offset & Advisory File Locking"
      badge="POSIX I/O & Locks"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'stdio' ? 'primary' : ''}`}
            onClick={() => setTab('stdio')}
          >
            <FileText size={13} /> FILE* Buffer &amp; fork()
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'locking' ? 'primary' : ''}`}
            onClick={() => setTab('locking')}
          >
            <Lock size={13} /> flock vs. fcntl Close Hazard
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        {tab === 'stdio' ? (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              {(['_IOFBF', '_IOLBF', '_IONBF'] as BufMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${stdio.bufMode === m ? 'active' : ''}`}
                  onClick={() => setStdio(createInitialStdio(m))}
                >
                  {m} {m === '_IOFBF' ? '(Full 16B)' : m === '_IOLBF' ? '(Line \\n)' : '(Unbuf)'}
                </button>
              ))}
              <button type="button" className="step-btn" onClick={() => setStdio(createInitialStdio(stdio.bufMode))}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <button type="button" className="step-btn primary" onClick={() => writeStdio('hello ')}>
                <Play size={12} /> fprintf(&quot;hello &quot;)
              </button>
              <button type="button" className="step-btn" onClick={() => writeStdio('world\\n'.replace('\\n', '\n'))}>
                fprintf(&quot;world\n&quot;)
              </button>
              <button type="button" className="step-btn" onClick={rawPosixWrite}>
                <Terminal size={12} /> write(fd, &quot;RAW!&quot;, 4)
              </button>
              <button type="button" className="step-btn" onClick={fflushParent}>
                fflush(fp)
              </button>
              <button type="button" className="step-btn" disabled={stdio.procs.length > 1} onClick={doFork}>
                <GitFork size={12} /> fork()
              </button>
              <button type="button" className="step-btn danger-active" onClick={() => exitBoth(false)}>
                Both exit()
              </button>
              <button type="button" className="step-btn" disabled={stdio.procs.length < 2} onClick={() => exitBoth(true)}>
                Child _exit() / Parent exit()
              </button>
            </div>

            <div
              className={`lab-banner ${
                stdio.msgTone === 'danger'
                  ? 'lab-banner--danger'
                  : stdio.msgTone === 'warn'
                  ? 'lab-banner--warn'
                  : stdio.msgTone === 'ok'
                  ? 'lab-banner--ok'
                  : ''
              }`}
              style={{ fontSize: '0.82rem' }}
            >
              {stdio.lastMsg}
            </div>

            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div className="panel-box" data-lab-pulse="1">
                <div className="panel-box-title">Userspace FILE* Buffers (Per-Process RAM)</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {stdio.procs.map((p) => (
                    <div
                      key={p.pid}
                      style={{
                        padding: '0.45rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        border: `1.5px solid ${p.userBuf ? 'var(--warn)' : 'var(--border-strong)'}`,
                        background: p.userBuf ? 'var(--warn-soft)' : 'var(--bg-subtle)',
                        opacity: p.exited ? 0.55 : 1,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem' }}>
                        <strong className="mono">
                          {p.label} (PID {p.pid}) {p.exited ? '[EXITED]' : ''}
                        </strong>
                        <span className="mono" style={{ color: 'var(--text-muted)' }}>
                          {p.userBuf.length}/{stdio.bufCap} B buffered
                        </span>
                      </div>
                      <div className="mono" style={{ fontSize: '0.78rem', marginTop: '0.25rem', color: p.userBuf ? 'var(--warn)' : 'var(--text-faint)' }}>
                        buf = &quot;{p.userBuf.replace(/\n/g, '\\n')}&quot;
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel-box" data-lab-pulse="1">
                <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Kernel OFD #1 &amp; File Contents</span>
                  <span className="mono" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    f_pos = {stdio.ofdOffset} B
                  </span>
                </div>
                <div
                  className="mono"
                  style={{
                    padding: '0.5rem 0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-code)',
                    fontSize: '0.8rem',
                    minHeight: 44,
                    wordBreak: 'break-all',
                  }}
                >
                  {renderedFile ? `"${renderedFile.replace(/\n/g, '\\n')}"` : '(empty file — 0 bytes committed to kernel)'}
                </div>
                {stdio.fileChunks.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', marginTop: '0.4rem' }}>
                    {stdio.fileChunks.map((c, i) => (
                      <div
                        key={i}
                        className="mono"
                        style={{
                          fontSize: '0.71rem',
                          color: c.anomaly ? 'var(--danger)' : 'var(--text-muted)',
                        }}
                      >
                        #{i + 1} [{c.source}]: &quot;{c.text.replace(/\n/g, '\\n')}&quot; {c.anomaly ? '⚠ ANOMALY' : ''}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              {(
                [
                  { id: 'fcntl_posix', label: 'POSIX fcntl(F_SETLK) [PID+Inode]' },
                  { id: 'flock', label: 'BSD flock() [OFD]' },
                  { id: 'fcntl_ofd', label: 'Linux fcntl(F_OFD_SETLK) [OFD]' },
                ] as const
              ).map((k) => (
                <button
                  key={k.id}
                  type="button"
                  className={`step-btn ${lock.kind === k.id ? 'active' : ''}`}
                  onClick={() => setLock(createInitialLock(k.id))}
                >
                  {k.label}
                </button>
              ))}
              <button type="button" className="step-btn" onClick={() => setLock(createInitialLock(lock.kind))}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <button type="button" className="step-btn primary" onClick={acquireProcALock}>
                <Lock size={12} /> 1. PID 100 Acquire Lock (fd 3)
              </button>
              <button type="button" className="step-btn danger-active" onClick={helperOpenCloseSameFile}>
                <ShieldAlert size={12} /> 2. Helper open()+close(fd 4) same inode
              </button>
              <button type="button" className="step-btn" onClick={dupAndCloseOriginal}>
                3. dup(3)→5 &amp; close(3)
              </button>
              <button type="button" className="step-btn" onClick={procBTryLock}>
                4. PID 200 Try Exclusive Lock
              </button>
            </div>

            <div
              className={`lab-banner ${
                lock.msgTone === 'danger'
                  ? 'lab-banner--danger'
                  : lock.msgTone === 'warn'
                  ? 'lab-banner--warn'
                  : lock.msgTone === 'ok'
                  ? 'lab-banner--ok'
                  : ''
              }`}
              style={{ fontSize: '0.82rem' }}
            >
              {lock.lastMsg}
            </div>

            <div className="lab-grid-3" style={{ alignItems: 'start' }}>
              <div className="panel-box" data-lab-pulse="1">
                <div className="panel-box-title">Process A (PID 100)</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.76rem' }}>
                  {lock.procAOwnerFds.map((f) => (
                    <div
                      key={f.fd}
                      className="mono"
                      style={{
                        padding: '0.35rem 0.5rem',
                        borderRadius: 4,
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--accent-border)',
                      }}
                    >
                      fd {f.fd} → OFD #{f.ofdId} ({f.label})
                    </div>
                  ))}
                  <div className="mono" style={{ fontSize: '0.74rem', color: isProcALockActive(lock) ? 'var(--ok)' : 'var(--danger)' }}>
                    Thinks lock is held: {lock.ofd1Locked || lock.pid100InodeLocked ? 'YES' : 'NO'} | Kernel holds:{' '}
                    {isProcALockActive(lock) ? 'LOCKED' : 'DROPPED!'}
                  </div>
                </div>
              </div>

              <div className="panel-box" data-lab-pulse="1">
                <div className="panel-box-title">Kernel Lock Table (Inode #99)</div>
                <div className="kv-list" style={{ fontSize: '0.76rem' }}>
                  <div className="kv-row">
                    <span>Lock Ownership Key</span>
                    <strong className="mono">
                      {lock.kind === 'fcntl_posix' ? '(PID, Inode #99)' : 'OFD #1'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Active Kernel Lock</span>
                    <strong
                      className="mono"
                      style={{ color: isProcALockActive(lock) ? 'var(--ok)' : lock.procBAcquired ? 'var(--danger)' : 'var(--text-muted)' }}
                    >
                      {isProcALockActive(lock) ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <Lock size={12} /> Held by A
                        </span>
                      ) : lock.procBAcquired ? (
                        'Held by B (SPLIT-BRAIN!)'
                      ) : (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <Unlock size={12} /> Unlocked
                        </span>
                      )}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="panel-box" data-lab-pulse="1">
                <div className="panel-box-title">Process B (PID 200)</div>
                <div className="mono" style={{ fontSize: '0.76rem' }}>
                  fd 3 → OFD #2 → Inode #99
                </div>
                <div
                  className="mono"
                  style={{
                    marginTop: '0.4rem',
                    padding: '0.35rem 0.5rem',
                    borderRadius: 4,
                    background: lock.procBAcquired
                      ? 'var(--danger-soft)'
                      : lock.procBBlocked
                      ? 'var(--ok-soft)'
                      : 'var(--bg-subtle)',
                    color: lock.procBAcquired ? 'var(--danger)' : lock.procBBlocked ? 'var(--ok)' : 'var(--text-muted)',
                    fontSize: '0.75rem',
                  }}
                >
                  {lock.procBAcquired
                    ? 'ACQUIRED LOCK! Concurrent writes corrupting file!'
                    : lock.procBBlocked
                    ? 'EAGAIN — Blocked safely by A'
                    : 'Idle (click step 4 to contend)'}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
