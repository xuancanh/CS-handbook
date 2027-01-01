import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabView = 'pipeline' | 'jobcontrol';

interface PipeLeakConfig {
  parentClosesPipe1Write: boolean;
  parentClosesPipe2Write: boolean;
  grepClosesPipe1Write: boolean;
  wcClosesPipe2Write: boolean;
}

interface ProcJob {
  pid: number;
  pgid: number;
  cmd: string;
  state: 'Running' | 'Stopped (SIGTSTP)' | 'Stopped (SIGTTIN)' | 'Terminated (SIGINT)';
}

export function PipelineTtyJobControlLab() {
  const { reducedMotion } = useSlidePlayback();
  const rootRef = useRef<HTMLDivElement>(null);

  const [view, setView] = useState<LabView>('pipeline');

  // --- View 1: Multi-stage pipeline FD wiring ---
  const [leaks, setLeaks] = useState<PipeLeakConfig>({
    parentClosesPipe1Write: true,
    parentClosesPipe2Write: true,
    grepClosesPipe1Write: true,
    wcClosesPipe2Write: true,
  });
  const [pipeStage, setPipeStage] = useState<'idle' | 'running' | 'done' | 'hung'>('idle');
  const [pipeLog, setPipeLog] = useState<string>(
    'Pipeline: ls (PID 201) | grep (PID 202) | wc -l (PID 203). Toggle FD close hygiene and click "Run Pipeline".'
  );

  // --- View 2: TTY Job Control & termios ---
  const [fgPgid, setFgPgid] = useState<number>(200); // 100 = shell, 200 = pipeline
  const [termiosMode, setTermiosMode] = useState<'canonical' | 'raw'>('canonical');
  const [jobs, setJobs] = useState<ProcJob[]>([
    { pid: 100, pgid: 100, cmd: '-bash (session leader, SID 100)', state: 'Running' },
    { pid: 201, pgid: 200, cmd: 'cat /dev/urandom | grep foo', state: 'Running' },
    { pid: 202, pgid: 200, cmd: 'grep foo (pipeline member)', state: 'Running' },
  ]);
  const [ttyBanner, setTtyBanner] = useState<{
    tone: 'default' | 'ok' | 'warn' | 'danger';
    text: string;
  }>({
    tone: 'default',
    text: 'TTY /dev/pts/3 foreground PGID = 200. Try Ctrl+C (SIGINT), Ctrl+Z (SIGTSTP), or switch tcsetpgrp to Shell (100) and let job 200 read TTY.',
  });
  const [animRev, setAnimRev] = useState<number>(0);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-highlight="yes"]',
        { boxShadow: '0 0 0 3px var(--accent)' },
        { boxShadow: '0 0 0 0px transparent', duration: 0.45, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [pipeStage, animRev, reducedMotion]);

  const pipe1WriteRefs =
    (leaks.parentClosesPipe1Write ? 0 : 1) +
    (leaks.grepClosesPipe1Write ? 0 : 1); // after ls exits, ls closes its copy
  const pipe2WriteRefs =
    (leaks.parentClosesPipe2Write ? 0 : 1) +
    (leaks.wcClosesPipe2Write ? 0 : 1); // after grep exits, grep closes its copy

  const handleRunPipeline = () => {
    if (pipe1WriteRefs > 0) {
      setPipeStage('hung');
      const holders: string[] = [];
      if (!leaks.parentClosesPipe1Write) holders.push('Parent shell (fd 4)');
      if (!leaks.grepClosesPipe1Write) holders.push('grep itself (fd 4)');
      setPipeLog(
        `HANG! ls exited, but pipe1 write-end refcount = ${pipe1WriteRefs} (still open in ${holders.join(' & ')}). grep's read(STDIN) blocks forever instead of receiving EOF!`
      );
    } else if (pipe2WriteRefs > 0) {
      setPipeStage('hung');
      const holders: string[] = [];
      if (!leaks.parentClosesPipe2Write) holders.push('Parent shell (fd 6)');
      if (!leaks.wcClosesPipe2Write) holders.push('wc itself (fd 6)');
      setPipeLog(
        `HANG! ls and grep finished, but pipe2 write-end refcount = ${pipe2WriteRefs} (still open in ${holders.join(' & ')}). wc -l blocks forever waiting for EOF!`
      );
    } else {
      setPipeStage('done');
      setPipeLog(
        'SUCCESS! Every unused pipe write-end was closed before/after dup3(). When ls exits -> pipe1 write refcount drops to 0 -> grep gets EOF -> grep exits -> wc gets EOF -> clean waitpid()!'
      );
    }
    setAnimRev((r) => r + 1);
  };

  const handleSendSignalKey = (sig: 'SIGINT' | 'SIGTSTP') => {
    setJobs((prev) =>
      prev.map((j) =>
        j.pgid === fgPgid
          ? {
              ...j,
              state: sig === 'SIGINT' ? 'Terminated (SIGINT)' : 'Stopped (SIGTSTP)',
            }
          : j
      )
    );
    setTtyBanner({
      tone: sig === 'SIGINT' ? 'danger' : 'warn',
      text: `TTY line discipline (${termiosMode === 'canonical' ? 'ISIG enabled' : 'raw mode only if ISIG kept'}) broadcast ${sig} to every process in foreground PGID ${fgPgid}!`,
    });
    setAnimRev((r) => r + 1);
  };

  const handleBackgroundTtyRead = () => {
    if (fgPgid === 200) {
      setTtyBanner({
        tone: 'ok',
        text: 'PGID 200 IS the foreground process group (tcgetpgrp == 200), so read(STDIN) succeeds directly from /dev/pts/3.',
      });
    } else {
      setJobs((prev) =>
        prev.map((j) =>
          j.pgid === 200 ? { ...j, state: 'Stopped (SIGTTIN)' } : j
        )
      );
      setTtyBanner({
        tone: 'warn',
        text: 'SIGTTIN! Background PGID 200 tried to read /dev/pts/3 while tcgetpgrp == 100 (bash). Kernel stopped PGID 200 so background jobs cannot steal interactive keystrokes.',
      });
    }
    setAnimRev((r) => r + 1);
  };

  const handleResetJobs = () => {
    setFgPgid(200);
    setTermiosMode('canonical');
    setJobs([
      { pid: 100, pgid: 100, cmd: '-bash (session leader, SID 100)', state: 'Running' },
      { pid: 201, pgid: 200, cmd: 'cat /dev/urandom | grep foo', state: 'Running' },
      { pid: 202, pgid: 200, cmd: 'grep foo (pipeline member)', state: 'Running' },
    ]);
    setTtyBanner({
      tone: 'default',
      text: 'Reset TTY /dev/pts/3 job table: foreground PGID = 200, all processes Running.',
    });
    setAnimRev((r) => r + 1);
  };

  return (
    <CustomLab
      title="Pipeline FD Wiring, TTY Job Control & PTY Simulator"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${view === 'pipeline' ? 'active' : ''}`}
            onClick={() => setView('pipeline')}
          >
            <GitBranch size={13} /> Pipeline FD Wiring
          </button>
          <button
            type="button"
            className={`step-btn ${view === 'jobcontrol' ? 'active' : ''}`}
            onClick={() => setView('jobcontrol')}
          >
            <Terminal size={13} /> TTY Job Control &amp; termios
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {view === 'pipeline' ? (
          <>
            <div
              className={`lab-banner ${
                pipeStage === 'hung'
                  ? 'lab-banner--danger'
                  : pipeStage === 'done'
                  ? 'lab-banner--ok'
                  : ''
              }`}
            >
              <div style={{ fontSize: '0.84rem', color: 'var(--text)', flex: '1 1 360px' }}>
                {pipeLog}
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button type="button" className="step-btn primary" onClick={handleRunPipeline}>
                  <Play size={13} /> Run Pipeline
                </button>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => {
                    setLeaks({
                      parentClosesPipe1Write: true,
                      parentClosesPipe2Write: true,
                      grepClosesPipe1Write: true,
                      wcClosesPipe2Write: true,
                    });
                    setPipeStage('idle');
                    setPipeLog('Reset all pipe close() hygiene checks to safe.');
                  }}
                >
                  <RotateCcw size={13} /> Reset Safe
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Parent &amp; Child FD Close Discipline</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.8rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={leaks.parentClosesPipe1Write}
                      onChange={(e) => {
                        setLeaks((p) => ({ ...p, parentClosesPipe1Write: e.target.checked }));
                        setPipeStage('idle');
                      }}
                    />
                    <span>Parent closes <code>pipe1[1]</code> (write end) after forking <code>grep</code></span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={leaks.grepClosesPipe1Write}
                      onChange={(e) => {
                        setLeaks((p) => ({ ...p, grepClosesPipe1Write: e.target.checked }));
                        setPipeStage('idle');
                      }}
                    />
                    <span>Child <code>grep</code> closes inherited <code>pipe1[1]</code> before <code>execve</code></span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={leaks.parentClosesPipe2Write}
                      onChange={(e) => {
                        setLeaks((p) => ({ ...p, parentClosesPipe2Write: e.target.checked }));
                        setPipeStage('idle');
                      }}
                    />
                    <span>Parent closes <code>pipe2[1]</code> (write end) after forking <code>wc</code></span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={leaks.wcClosesPipe2Write}
                      onChange={(e) => {
                        setLeaks((p) => ({ ...p, wcClosesPipe2Write: e.target.checked }));
                        setPipeStage('idle');
                      }}
                    />
                    <span>Child <code>wc -l</code> closes inherited <code>pipe2[1]</code> before <code>execve</code></span>
                  </label>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Kernel Pipe Write-End Reference Counts (EOF Rule)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.45rem', marginBottom: '0.6rem' }}>
                  {[
                    { name: '1. ls', stdin: 'tty', stdout: 'pipe1[1]' },
                    { name: '2. grep', stdin: 'pipe1[0]', stdout: 'pipe2[1]' },
                    { name: '3. wc -l', stdin: 'pipe2[0]', stdout: 'tty' },
                  ].map((proc) => (
                    <div
                      key={proc.name}
                      data-highlight={pipeStage !== 'idle' ? 'yes' : undefined}
                      style={{
                        padding: '0.5rem 0.4rem',
                        borderRadius: 'var(--radius-sm)',
                        border: `1.5px solid ${
                          pipeStage === 'hung'
                            ? 'var(--danger)'
                            : pipeStage === 'done'
                            ? 'var(--ok)'
                            : 'var(--border-strong)'
                        }`,
                        background:
                          pipeStage === 'hung'
                            ? 'var(--danger-soft)'
                            : pipeStage === 'done'
                            ? 'var(--ok-soft)'
                            : 'var(--bg-subtle)',
                        textAlign: 'center',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700 }}>{proc.name}</div>
                      <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--text-muted)' }}>
                        0 ← {proc.stdin}
                      </div>
                      <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--accent)' }}>
                        1 → {proc.stdout}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span><code>pipe1</code> leaked write refs after <code>ls</code> exits:</span>
                    <strong className="mono" style={{ color: pipe1WriteRefs === 0 ? 'var(--ok)' : 'var(--danger)' }}>
                      {pipe1WriteRefs} {pipe1WriteRefs === 0 ? '(EOF delivered)' : '(Blocks grep!)'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span><code>pipe2</code> leaked write refs after <code>grep</code> exits:</span>
                    <strong className="mono" style={{ color: pipe2WriteRefs === 0 ? 'var(--ok)' : 'var(--danger)' }}>
                      {pipe2WriteRefs} {pipe2WriteRefs === 0 ? '(EOF delivered)' : '(Blocks wc!)'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div
              className={`lab-banner ${
                ttyBanner.tone === 'danger'
                  ? 'lab-banner--danger'
                  : ttyBanner.tone === 'warn'
                  ? 'lab-banner--warn'
                  : ttyBanner.tone === 'ok'
                  ? 'lab-banner--ok'
                  : ''
              }`}
            >
              <div style={{ fontSize: '0.84rem', color: 'var(--text)', flex: '1 1 360px' }}>
                {ttyBanner.text}
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button type="button" className="step-btn" onClick={() => handleSendSignalKey('SIGINT')}>
                  Send Ctrl+C (SIGINT)
                </button>
                <button type="button" className="step-btn" onClick={() => handleSendSignalKey('SIGTSTP')}>
                  Send Ctrl+Z (SIGTSTP)
                </button>
                <button type="button" className="step-btn primary" onClick={handleBackgroundTtyRead}>
                  Job 200 read(TTY)
                </button>
                <button type="button" className="step-btn" onClick={handleResetJobs}>
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">PTY Master ↔ Line Discipline ↔ Foreground PGID</div>
                <div className="kv-list" style={{ marginBottom: '0.55rem' }}>
                  <div className="kv-row">
                    <span><code>tcsetpgrp(tty_fd, pgid)</code>:</span>
                    <div style={{ display: 'flex', gap: '0.3rem' }}>
                      <button
                        type="button"
                        className={`step-pill ${fgPgid === 100 ? 'active' : ''}`}
                        onClick={() => {
                          setFgPgid(100);
                          setTtyBanner({
                            tone: 'default',
                            text: 'tcsetpgrp(tty_fd, 100): Bash shell is now in foreground; pipeline PGID 200 is in background.',
                          });
                        }}
                      >
                        PGID 100 (Shell)
                      </button>
                      <button
                        type="button"
                        className={`step-pill ${fgPgid === 200 ? 'active' : ''}`}
                        onClick={() => {
                          setFgPgid(200);
                          setJobs((prev) =>
                            prev.map((j) =>
                              j.pgid === 200 && j.state.startsWith('Stopped')
                                ? { ...j, state: 'Running' }
                                : j
                            )
                          );
                          setTtyBanner({
                            tone: 'ok',
                            text: 'fg %1 -> tcsetpgrp(tty_fd, 200) + kill(-200, SIGCONT): Pipeline PGID 200 owns /dev/pts/3 foreground.',
                          });
                        }}
                      >
                        PGID 200 (Pipeline)
                      </button>
                    </div>
                  </div>
                  <div className="kv-row">
                    <span><code>termios</code> Input Discipline:</span>
                    <div style={{ display: 'flex', gap: '0.3rem' }}>
                      <button
                        type="button"
                        className={`step-pill ${termiosMode === 'canonical' ? 'active' : ''}`}
                        onClick={() => setTermiosMode('canonical')}
                      >
                        Canonical (ICANON|ECHO|ISIG)
                      </button>
                      <button
                        type="button"
                        className={`step-pill ${termiosMode === 'raw' ? 'active' : ''}`}
                        onClick={() => setTermiosMode('raw')}
                      >
                        Raw (cfmakeraw)
                      </button>
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', padding: '0.45rem 0.6rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-xs)', border: '1px solid var(--border)' }}>
                  {termiosMode === 'canonical' ? (
                    <span>
                      <strong>Canonical mode:</strong> Kernel buffers input until <code>\n</code>, handles Backspace, echoes characters, and converts <code>0x03</code> (Ctrl+C) into <code>SIGINT</code> instead of passing raw byte <code>0x03</code>.
                    </span>
                  ) : (
                    <span>
                      <strong>Raw mode (<code>cfmakeraw</code>):</strong> Disables <code>ICANON</code>, <code>ECHO</code>, and <code>ISIG</code> — bytes (including <code>0x03</code>) pass straight to <code>vim</code>/<code>ssh</code> without kernel buffering or signal translation.
                    </span>
                  )}
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Session 100 (/dev/pts/3) Process Group Table
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {jobs.map((j) => {
                    const isFg = j.pgid === fgPgid;
                    const stopped = j.state !== 'Running';
                    return (
                      <div
                        key={j.pid}
                        data-highlight={isFg ? 'yes' : undefined}
                        style={{
                          padding: '0.45rem 0.65rem',
                          borderRadius: 'var(--radius-xs)',
                          border: `1px solid ${
                            stopped
                              ? 'var(--warn-border)'
                              : isFg
                              ? 'var(--accent)'
                              : 'var(--border)'
                          }`,
                          background: stopped
                            ? 'var(--warn-soft)'
                            : isFg
                            ? 'var(--accent-soft)'
                            : 'var(--bg-subtle)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.78rem',
                        }}
                      >
                        <div>
                          <div className="mono" style={{ fontWeight: 700 }}>
                            PID {j.pid} · PGID {j.pgid} {isFg ? '(FG)' : '(BG)'}
                          </div>
                          <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>{j.cmd}</div>
                        </div>
                        <span
                          className="mono"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontSize: '0.72rem',
                            fontWeight: 650,
                            color: stopped ? 'var(--danger)' : 'var(--ok)',
                          }}
                        >
                          {stopped ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />}
                          {j.state}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
