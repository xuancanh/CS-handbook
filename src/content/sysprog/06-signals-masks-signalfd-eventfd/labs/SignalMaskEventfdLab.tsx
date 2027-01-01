import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Activity,
  AlertOctagon,
  BellRing,
  Clock,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'signals' | 'epoll';

interface RtItem {
  id: number;
  val: number;
}

export function SignalMaskEventfdLab() {
  const { reducedMotion } = useSlidePlayback();
  const rootRef = useRef<HTMLDivElement>(null);

  const [tab, setTab] = useState<LabTab>('signals');

  // --- Tab 1: Coalescing, Masks & Async-Signal-Safety ---
  const [maskSigint, setMaskSigint] = useState<boolean>(true);
  const [maskSigchld, setMaskSigchld] = useState<boolean>(true);
  const [maskSigrt, setMaskSigrt] = useState<boolean>(true);

  const [pendingSigint, setPendingSigint] = useState<boolean>(false);
  const [pendingSigchld, setPendingSigchld] = useState<boolean>(false);
  const [sentSigchldCount, setSentSigchldCount] = useState<number>(0);
  const [deliveredSigchldCount, setDeliveredSigchldCount] = useState<number>(0);
  const [rtQueue, setRtQueue] = useState<RtItem[]>([]);
  const [nextRtVal, setNextRtVal] = useState<number>(101);
  const [reentrancyMode, setReentrancyMode] = useState<'unsafe' | 'selfpipe'>('unsafe');
  const [reentrancyState, setReentrancyState] = useState<'idle' | 'deadlocked' | 'safe'>('idle');
  const [sigBanner, setSigBanner] = useState<string>(
    'Toggle Blocked Mask bits, fire standard signals (watch bitmask coalescing!) vs. sigqueue(SIGRTMIN+0), or test interrupting malloc().'
  );

  // --- Tab 2: Unified Event Descriptors (signalfd, eventfd, timerfd) ---
  const [efdSemaphore, setEfdSemaphore] = useState<boolean>(false);
  const [efdCounter, setEfdCounter] = useState<number>(0);
  const [timerTicks, setTimerTicks] = useState<number>(0);
  const [sfdQueue, setSfdQueue] = useState<string[]>([]);
  const [epollLog, setEpollLog] = useState<string>(
    'All 3 descriptors registered in one epoll_wait() loop (non-blocking). Trigger events, then click "Run epoll_wait()".'
  );
  const [pulseKey, setPulseKey] = useState<number>(0);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-sigpulse="1"]',
        { boxShadow: '0 0 0 3px var(--accent)' },
        { boxShadow: '0 0 0 0px transparent', duration: 0.4, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [pulseKey, reducedMotion]);

  const sendStandard = (which: 'SIGINT' | 'SIGCHLD') => {
    setPulseKey((k) => k + 1);
    if (which === 'SIGINT') {
      if (maskSigint) {
        const already = pendingSigint;
        setPendingSigint(true);
        setSigBanner(
          already
            ? 'SIGINT coalesced! Pending bitmask bit #2 was already 1 — second SIGINT dropped.'
            : 'SIGINT masked in pthread_sigmask: pending bit #2 set to 1.'
        );
      } else {
        setSigBanner('SIGINT unmasked: delivered immediately to sigaction handler.');
      }
    } else {
      setSentSigchldCount((c) => c + 1);
      if (maskSigchld) {
        const already = pendingSigchld;
        setPendingSigchld(true);
        setSigBanner(
          already
            ? 'SIGCHLD COALESCED! Multiple children exited, but bit #17 is only 1 bit -> handler MUST loop waitpid(-1, &st, WNOHANG)!'
            : 'SIGCHLD masked: pending bit #17 set to 1.'
        );
      } else {
        setDeliveredSigchldCount((d) => d + 1);
        setSigBanner('SIGCHLD unmasked: delivered 1 signal invocation (must still loop waitpid!).');
      }
    }
  };

  const sendRealtime = () => {
    setPulseKey((k) => k + 1);
    const val = nextRtVal;
    setNextRtVal((v) => v + 1);
    if (maskSigrt) {
      setRtQueue((q) => [...q, { id: val, val }]);
      setSigBanner(
        `sigqueue(pid, SIGRTMIN+0, {sival_int=${val}}): queued in kernel sigqueue (FIFO, NOT coalesced! Depth = ${rtQueue.length + 1}).`
      );
    } else {
      setSigBanner(`SIGRTMIN+0 unmasked: delivered payload sival_int=${val} immediately.`);
    }
  };

  const toggleMask = (which: 'SIGINT' | 'SIGCHLD' | 'SIGRT') => {
    setPulseKey((k) => k + 1);
    if (which === 'SIGINT') {
      const next = !maskSigint;
      setMaskSigint(next);
      if (!next && pendingSigint) {
        setPendingSigint(false);
        setSigBanner('Unblocked SIGINT: kernel flushed pending bit #2 -> delivered exactly 1 SIGINT.');
      }
    } else if (which === 'SIGCHLD') {
      const next = !maskSigchld;
      setMaskSigchld(next);
      if (!next && pendingSigchld) {
        setPendingSigchld(false);
        setDeliveredSigchldCount((d) => d + 1);
        setSigBanner(
          `Unblocked SIGCHLD: kernel delivered ONLY 1 signal even though ${sentSigchldCount} were sent while masked!`
        );
      }
    } else {
      const next = !maskSigrt;
      setMaskSigrt(next);
      if (!next && rtQueue.length > 0) {
        const count = rtQueue.length;
        const vals = rtQueue.map((i) => i.val).join(', ');
        setRtQueue([]);
        setSigBanner(
          `Unblocked SIGRTMIN+0: kernel delivered ALL ${count} queued instances in FIFO order (${vals})!`
        );
      }
    }
  };

  const testMallocInterrupt = () => {
    setPulseKey((k) => k + 1);
    if (reentrancyMode === 'unsafe') {
      setReentrancyState('deadlocked');
      setSigBanner(
        'DEADLOCK! Main thread held glibc malloc arena_lock -> SIGINT preempted thread -> handler called printf()/malloc() -> spins forever on arena_lock owned by itself!'
      );
    } else {
      setReentrancyState('safe');
      setSigBanner(
        'SAFE! Handler saved errno, executed async-signal-safe write(pipe_wfd, "I", 1), restored errno, and returned. Main epoll loop wakes cleanly to run malloc/printf.'
      );
    }
  };

  const resetSignals = () => {
    setMaskSigint(true);
    setMaskSigchld(true);
    setMaskSigrt(true);
    setPendingSigint(false);
    setPendingSigchld(false);
    setSentSigchldCount(0);
    setDeliveredSigchldCount(0);
    setRtQueue([]);
    setReentrancyState('idle');
    setSigBanner('Reset signal masks (SIGINT, SIGCHLD, SIGRTMIN+0 all blocked) and pending state.');
  };

  // --- Tab 2: epoll_wait drain ---
  const handleRunEpollWait = () => {
    setPulseKey((k) => k + 1);
    const events: string[] = [];

    if (sfdQueue.length > 0) {
      events.push(
        `signalfd: read ${sfdQueue.length} struct signalfd_siginfo (${sfdQueue.join(', ')}) synchronously — zero async stack frame!`
      );
      setSfdQueue([]);
    }

    if (efdCounter > 0) {
      if (efdSemaphore) {
        events.push(
          `eventfd (EFD_SEMAPHORE): read() returned 1 token; counter decremented ${efdCounter} -> ${efdCounter - 1}.`
        );
        setEfdCounter((c) => c - 1);
      } else {
        events.push(
          `eventfd (default counter): read() drained total accumulated count = ${efdCounter} in ONE 8-byte syscall -> reset to 0.`
        );
        setEfdCounter(0);
      }
    }

    if (timerTicks > 0) {
      events.push(
        `timerfd: read() returned uint64_t expirations = ${timerTicks} (exact overrun count preserved) -> reset to 0.`
      );
      setTimerTicks(0);
    }

    if (events.length === 0) {
      setEpollLog('epoll_wait() returned 0 ready FDs (nothing pending). Trigger signalfd, eventfd, or timerfd first.');
    } else {
      setEpollLog(`epoll_wait() woke up! ${events.join(' | ')}`);
    }
  };

  return (
    <CustomLab
      title="Signal Coalescing, Re-Entrancy & Unified Event Descriptor Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'signals' ? 'active' : ''}`}
            onClick={() => setTab('signals')}
          >
            <ShieldAlert size={13} /> Masks &amp; Async-Signal-Safety
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'epoll' ? 'active' : ''}`}
            onClick={() => setTab('epoll')}
          >
            <Activity size={13} /> signalfd / eventfd / timerfd
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {tab === 'signals' ? (
          <>
            <div
              className={`lab-banner ${
                reentrancyState === 'deadlocked'
                  ? 'lab-banner--danger'
                  : reentrancyState === 'safe'
                  ? 'lab-banner--ok'
                  : ''
              }`}
            >
              <div style={{ fontSize: '0.84rem', color: 'var(--text)', flex: '1 1 360px' }}>
                {sigBanner}
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button type="button" className="step-btn" onClick={() => sendStandard('SIGINT')}>
                  Send SIGINT
                </button>
                <button type="button" className="step-btn" onClick={() => sendStandard('SIGCHLD')}>
                  Send SIGCHLD
                </button>
                <button type="button" className="step-btn primary" onClick={sendRealtime}>
                  sigqueue(SIGRTMIN+0)
                </button>
                <button type="button" className="step-btn" onClick={resetSignals}>
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>Per-Thread Mask vs. Pending Bitmask / sigqueue</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.8rem' }}>
                  <div
                    data-sigpulse={pendingSigint ? '1' : undefined}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.42rem 0.6rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                      background: pendingSigint ? 'var(--warn-soft)' : 'var(--bg-subtle)',
                    }}
                  >
                    <span>
                      <strong>SIGINT (2):</strong> pending = <code>{pendingSigint ? '1' : '0'}</code>
                    </span>
                    <button type="button" className={`step-pill ${maskSigint ? 'active' : ''}`} onClick={() => toggleMask('SIGINT')}>
                      {maskSigint ? 'Blocked (Unblock)' : 'Unblocked (Block)'}
                    </button>
                  </div>

                  <div
                    data-sigpulse={pendingSigchld ? '1' : undefined}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.42rem 0.6rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                      background: pendingSigchld ? 'var(--warn-soft)' : 'var(--bg-subtle)',
                    }}
                  >
                    <span>
                      <strong>SIGCHLD (17):</strong> pending = <code>{pendingSigchld ? '1' : '0'}</code>{' '}
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.73rem' }}>
                        (sent {sentSigchldCount}, delivered {deliveredSigchldCount})
                      </span>
                    </span>
                    <button type="button" className={`step-pill ${maskSigchld ? 'active' : ''}`} onClick={() => toggleMask('SIGCHLD')}>
                      {maskSigchld ? 'Blocked (Unblock)' : 'Unblocked (Block)'}
                    </button>
                  </div>

                  <div
                    data-sigpulse={rtQueue.length > 0 ? '1' : undefined}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.42rem 0.6rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                      background: rtQueue.length > 0 ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    }}
                  >
                    <span>
                      <strong>SIGRTMIN+0:</strong> queue ={' '}
                      <code>[{rtQueue.map((r) => r.val).join(', ')}]</code>
                    </span>
                    <button type="button" className={`step-pill ${maskSigrt ? 'active' : ''}`} onClick={() => toggleMask('SIGRT')}>
                      {maskSigrt ? 'Blocked (Unblock)' : 'Unblocked (Block)'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>Async-Signal-Safety: Interrupt Inside malloc()</div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
                  <button
                    type="button"
                    className={`step-pill ${reentrancyMode === 'unsafe' ? 'active' : ''}`}
                    onClick={() => {
                      setReentrancyMode('unsafe');
                      setReentrancyState('idle');
                    }}
                  >
                    Unsafe Handler (printf / malloc)
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${reentrancyMode === 'selfpipe' ? 'active' : ''}`}
                    onClick={() => {
                      setReentrancyMode('selfpipe');
                      setReentrancyState('idle');
                    }}
                  >
                    Self-Pipe Safe Handler (write)
                  </button>
                </div>

                <div
                  style={{
                    padding: '0.55rem 0.65rem',
                    borderRadius: 'var(--radius-xs)',
                    border: `1px solid ${
                      reentrancyState === 'deadlocked'
                        ? 'var(--danger)'
                        : reentrancyState === 'safe'
                        ? 'var(--ok)'
                        : 'var(--border)'
                    }`,
                    background:
                      reentrancyState === 'deadlocked'
                        ? 'var(--danger-soft)'
                        : reentrancyState === 'safe'
                        ? 'var(--ok-soft)'
                        : 'var(--bg-subtle)',
                    fontSize: '0.79rem',
                    marginBottom: '0.55rem',
                  }}
                >
                  {reentrancyMode === 'unsafe' ? (
                    <span style={{ display: 'flex', gap: '0.4rem', alignItems: 'flex-start' }}>
                      <AlertOctagon size={15} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                      <span>
                        Main thread acquires <code>glibc_arena_lock</code> inside <code>malloc()</code>. Signal handler preempts the SAME thread and calls <code>printf()</code> → needs <code>arena_lock</code> → self-deadlock!
                      </span>
                    </span>
                  ) : (
                    <span style={{ display: 'flex', gap: '0.4rem', alignItems: 'flex-start' }}>
                      <ShieldCheck size={15} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                      <span>
                        Handler ONLY touches <code>errno</code> backup + async-signal-safe <code>write(self_pipe_wfd, &amp;b, 1)</code> (<code>O_NONBLOCK</code>) and returns immediately.
                      </span>
                    </span>
                  )}
                </div>

                <button type="button" className="step-btn primary" onClick={testMallocInterrupt}>
                  <Play size={13} /> Trigger Signal Mid-malloc()
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="lab-banner lab-banner--ok">
              <div style={{ fontSize: '0.84rem', color: 'var(--text)', flex: '1 1 360px' }}>
                {epollLog}
              </div>
              <button type="button" className="step-btn primary" onClick={handleRunEpollWait}>
                <Play size={13} /> Run epoll_wait()
              </button>
            </div>

            <div className="lab-grid-3">
              <div className="panel-box" data-sigpulse={sfdQueue.length > 0 ? '1' : undefined}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>1. signalfd (Masked Signals)</div>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                  Signals blocked via <code>pthread_sigmask(SIG_BLOCK)</code> become readable <code>signalfd_siginfo</code> records.
                </div>
                <div className="mono" style={{ fontSize: '0.79rem', marginBottom: '0.5rem' }}>
                  Queued: <strong>{sfdQueue.length > 0 ? sfdQueue.join(', ') : 'empty'}</strong>
                </div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => {
                      setSfdQueue((q) => [...q, 'SIGTERM']);
                      setPulseKey((k) => k + 1);
                    }}
                  >
                    + SIGTERM
                  </button>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => {
                      setSfdQueue((q) => [...q, 'SIGHUP']);
                      setPulseKey((k) => k + 1);
                    }}
                  >
                    + SIGHUP
                  </button>
                </div>
              </div>

              <div className="panel-box" data-sigpulse={efdCounter > 0 ? '1' : undefined}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>2. eventfd (8-Byte Wakeup Counter)</div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.77rem', marginBottom: '0.4rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={efdSemaphore}
                    onChange={(e) => setEfdSemaphore(e.target.checked)}
                  />
                  <span><code>EFD_SEMAPHORE</code> (read returns 1)</span>
                </label>
                <div className="mono" style={{ fontSize: '0.82rem', marginBottom: '0.5rem' }}>
                  uint64_t counter = <strong style={{ color: 'var(--accent)' }}>{efdCounter}</strong>
                </div>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => {
                    setEfdCounter((c) => c + 1);
                    setPulseKey((k) => k + 1);
                  }}
                >
                  <BellRing size={13} /> eventfd_write(fd, 1)
                </button>
              </div>

              <div className="panel-box" data-sigpulse={timerTicks > 0 ? '1' : undefined}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>3. timerfd (CLOCK_MONOTONIC)</div>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                  Returns <code>uint64_t</code> expiration count — missed ticks accumulate cleanly without <code>SIGALRM</code>.
                </div>
                <div className="mono" style={{ fontSize: '0.82rem', marginBottom: '0.5rem' }}>
                  Expirations = <strong style={{ color: 'var(--ok)' }}>{timerTicks}</strong>
                </div>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => {
                    setTimerTicks((t) => t + 1);
                    setPulseKey((k) => k + 1);
                  }}
                >
                  <Clock size={13} /> Fire Timer Tick
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
