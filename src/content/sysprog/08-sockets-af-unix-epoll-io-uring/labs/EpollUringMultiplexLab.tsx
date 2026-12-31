import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Activity,
  AlertTriangle,
  Layers,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type MultiplexMode = 'epoll' | 'uring';
type EpollPolicy = 'lt' | 'et-naive' | 'et-drain';

interface EpollState {
  policy: EpollPolicy;
  rxBufferBytes: number;
  edgePending: boolean;
  readChunkSize: number;
  totalReadBytes: number;
  syscalls: number;
  status: 'ready' | 'sleeping-stalled' | 'drained-eagain' | 'reading';
  message: string;
  tone: 'default' | 'ok' | 'warn' | 'danger';
  rev: number;
}

interface SqeItem {
  id: number;
  op: 'RECV_FIXED' | 'ACCEPT_MULTI' | 'WRITE_FIXED';
  detail: string;
  multishot?: boolean;
}

interface CqeItem {
  id: number;
  op: string;
  res: string;
  more: boolean;
}

interface UringState {
  sqpoll: boolean;
  sq: SqeItem[];
  inflight: SqeItem[];
  cq: CqeItem[];
  nextId: number;
  syscalls: number;
  opsCompleted: number;
  message: string;
  tone: 'default' | 'ok' | 'warn' | 'danger';
  rev: number;
}

function initialEpoll(policy: EpollPolicy = 'et-naive'): EpollState {
  return {
    policy,
    rxBufferBytes: 2500,
    edgePending: true,
    readChunkSize: 1024,
    totalReadBytes: 0,
    syscalls: 0,
    status: 'ready',
    message:
      'Kernel socket rx buffer received 2,500 B (e.g., two pipelined RPC messages). Edge-arrival triggered epoll_wait() once.',
    tone: 'default',
    rev: 0,
  };
}

function initialUring(sqpoll = false): UringState {
  return {
    sqpoll,
    sq: [],
    inflight: [],
    cq: [],
    nextId: 1,
    syscalls: 0,
    opsCompleted: 0,
    message:
      'Queue multiple SQEs in userspace shared ring memory, then flush the entire batch in ONE io_uring_enter() (or 0 syscalls with SQPOLL).',
    tone: 'default',
    rev: 0,
  };
}

export function EpollUringMultiplexLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<MultiplexMode>('epoll');
  const [ep, setEp] = useState<EpollState>(() => initialEpoll('et-naive'));
  const [ur, setUr] = useState<UringState>(() => initialUring(false));
  const rootRef = useRef<HTMLDivElement>(null);

  const pulseKey = `${tab}-${ep.rev}-${ur.rev}`;

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    if (ep.rev === 0 && ur.rev === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-ring-pulse="active"]',
        { boxShadow: '0 0 0 2px var(--accent)', scale: 1.01 },
        { boxShadow: '0 0 0 0px transparent', scale: 1, duration: 0.42, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [pulseKey, reducedMotion, ep.rev, ur.rev]);

  /* --- epoll handlers --- */
  const handleRunEpollTick = () => {
    setEp((prev) => {
      const canWake =
        prev.policy === 'lt' ? prev.rxBufferBytes > 0 : prev.edgePending;

      if (!canWake) {
        if (prev.rxBufferBytes > 0) {
          return {
            ...prev,
            syscalls: prev.syscalls + 1,
            status: 'sleeping-stalled',
            message: `DEADLOCKED IN epoll_wait()! ${prev.rxBufferBytes} B remain stranded in the kernel rx buffer, but EPOLLET only fires on NEW data arrival edges — which never come while the peer waits for our reply!`,
            tone: 'danger',
            rev: prev.rev + 1,
          };
        }
        return {
          ...prev,
          syscalls: prev.syscalls + 1,
          status: 'drained-eagain',
          message: 'Buffer is empty (0 B); epoll_wait() sleeps cleanly waiting for new network packets.',
          tone: 'ok',
          rev: prev.rev + 1,
        };
      }

      if (prev.policy === 'et-drain') {
        const drained = prev.rxBufferBytes;
        const readsNeeded = Math.max(1, Math.ceil(drained / prev.readChunkSize)) + 1; // +1 for final EAGAIN
        return {
          ...prev,
          rxBufferBytes: 0,
          edgePending: false,
          totalReadBytes: prev.totalReadBytes + drained,
          syscalls: prev.syscalls + 1 + readsNeeded,
          status: 'drained-eagain',
          message: `EPOLLET drain loop called read() ${readsNeeded} times until errno == EAGAIN! Drained all ${drained} B cleanly; nothing stranded.`,
          tone: 'ok',
          rev: prev.rev + 1,
        };
      }

      // lt or et-naive: single read(fd, buf, 1024)
      const chunk = Math.min(prev.rxBufferBytes, prev.readChunkSize);
      const remaining = prev.rxBufferBytes - chunk;

      if (prev.policy === 'et-naive') {
        return {
          ...prev,
          rxBufferBytes: remaining,
          edgePending: false, // edge consumed!
          totalReadBytes: prev.totalReadBytes + chunk,
          syscalls: prev.syscalls + 2, // epoll_wait + 1 read
          status: remaining > 0 ? 'sleeping-stalled' : 'drained-eagain',
          message:
            remaining > 0
              ? `Read ${chunk} B and returned to epoll_wait() WITHOUT hitting EAGAIN! Edge is now consumed while ${remaining} B stay stranded in kernel RAM.`
              : `Lucky: ${chunk} B fit in 1 read, so buffer hit 0 B (still unsafe if >1024 B arrives).`,
          tone: remaining > 0 ? 'danger' : 'ok',
          rev: prev.rev + 1,
        };
      }

      // EPOLLLT
      return {
        ...prev,
        rxBufferBytes: remaining,
        edgePending: remaining > 0,
        totalReadBytes: prev.totalReadBytes + chunk,
        syscalls: prev.syscalls + 2,
        status: remaining > 0 ? 'ready' : 'drained-eagain',
        message:
          remaining > 0
            ? `EPOLLLT read ${chunk} B; ${remaining} B still remain, so next epoll_wait() WILL wake immediately (level-triggered). Safe, though extra syscalls.`
            : `EPOLLLT drained the final ${chunk} B. Socket rx buffer is empty (0 B).`,
        tone: 'ok',
        rev: prev.rev + 1,
      };
    });
  };

  const handlePacketArrive = () => {
    setEp((prev) => ({
      ...prev,
      rxBufferBytes: prev.rxBufferBytes + 1200,
      edgePending: true,
      status: 'ready',
      message:
        'Network NIC delivered +1,200 B! Kernel rx buffer grew -> new EPOLLET arrival edge triggered.',
      tone: 'warn',
      rev: prev.rev + 1,
    }));
  };

  /* --- io_uring handlers --- */
  const handleQueueSqe = (op: SqeItem['op']) => {
    setUr((prev) => {
      if (prev.sq.length >= 4) {
        return {
          ...prev,
          message: 'SQ ring preview full (4/4 slots) — click Submit Batch to flush to kernel!',
          tone: 'warn',
          rev: prev.rev + 1,
        };
      }
      const id = prev.nextId;
      const detail =
        op === 'ACCEPT_MULTI'
          ? 'IOSQE_FIXED_FILE · multishot accept'
          : op === 'RECV_FIXED'
          ? 'buf_idx=0 · provided buf ring'
          : 'buf_idx=1 · zero-copy fixed';
      return {
        ...prev,
        sq: [...prev.sq, { id, op, detail, multishot: op === 'ACCEPT_MULTI' }],
        nextId: id + 1,
        message: `Appended SQE #${id} (${op}) into userspace mmap SQ ring. Zero syscalls made yet!`,
        tone: 'default',
        rev: prev.rev + 1,
      };
    });
  };

  const handleSubmitBatch = () => {
    setUr((prev) => {
      if (prev.sq.length === 0) {
        return {
          ...prev,
          message: 'SQ ring is empty — queue 1+ SQEs first.',
          tone: 'warn',
          rev: prev.rev + 1,
        };
      }
      const count = prev.sq.length;
      const syscallsAdded = prev.sqpoll ? 0 : 1;
      const newCqes: CqeItem[] = prev.sq.flatMap((sqe): CqeItem[] => {
        if (sqe.multishot) {
          return [
            { id: sqe.id, op: sqe.op, res: 'fd=12 (F_MORE)', more: true },
            { id: sqe.id, op: sqe.op, res: 'fd=13 (F_MORE)', more: true },
          ];
        }
        return [
          {
            id: sqe.id,
            op: sqe.op,
            res: sqe.op === 'RECV_FIXED' ? '1448 B' : '512 B sent',
            more: false,
          },
        ];
      });
      return {
        ...prev,
        sq: [],
        inflight: [],
        cq: [...prev.cq, ...newCqes],
        syscalls: prev.syscalls + syscallsAdded,
        opsCompleted: prev.opsCompleted + newCqes.length,
        message: prev.sqpoll
          ? `SQPOLL kernel thread polled all ${count} SQEs with 0 syscalls and posted ${newCqes.length} CQEs (including multishot IORING_CQE_F_MORE)!`
          : `Single io_uring_enter(to_submit=${count}) submitted ${count} ops in 1 syscall; kernel posted ${newCqes.length} CQEs to CQ ring.`,
        tone: 'ok',
        rev: prev.rev + 1,
      };
    });
  };

  const handleReapCq = () => {
    setUr((prev) => {
      if (prev.cq.length === 0) return prev;
      const count = prev.cq.length;
      return {
        ...prev,
        cq: [],
        message: `Userspace reaped ${count} CQEs directly from shared mmap CQ ring (advance cq_head — 0 syscalls!).`,
        tone: 'ok',
        rev: prev.rev + 1,
      };
    });
  };

  const activeTone = tab === 'epoll' ? ep.tone : ur.tone;
  const activeMsg = tab === 'epoll' ? ep.message : ur.message;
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
      title="I/O Multiplexing Lab: EPOLLLT vs. EPOLLET Trap & io_uring SQ/CQ Batching"
      badge="Interactive Kernel Rings"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'epoll' ? 'primary' : ''}`}
            onClick={() => setTab('epoll')}
          >
            <Layers size={13} /> epoll LT vs. ET
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'uring' ? 'primary' : ''}`}
            onClick={() => setTab('uring')}
          >
            <Zap size={13} /> io_uring SQ/CQ
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.82rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            {activeTone === 'danger' ? (
              <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : activeTone === 'ok' ? (
              <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <Activity size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{activeMsg}</span>
          </div>
        </div>

        {tab === 'epoll' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className={`step-btn ${ep.policy === 'lt' ? 'primary' : ''}`}
                onClick={() => setEp(initialEpoll('lt'))}
              >
                EPOLLLT (Level)
              </button>
              <button
                type="button"
                className={`step-btn ${ep.policy === 'et-naive' ? 'primary' : ''}`}
                onClick={() => setEp(initialEpoll('et-naive'))}
              >
                EPOLLET (Naive 1-Read)
              </button>
              <button
                type="button"
                className={`step-btn ${ep.policy === 'et-drain' ? 'primary' : ''}`}
                onClick={() => setEp(initialEpoll('et-drain'))}
              >
                EPOLLET (Drain-to-EAGAIN)
              </button>
              <span style={{ flex: 1 }} />
              <button type="button" className="step-btn" onClick={handlePacketArrive}>
                <Send size={13} /> +1,200 B Packet
              </button>
              <button type="button" className="step-btn primary" onClick={handleRunEpollTick}>
                <Play size={13} /> Run epoll_wait() + read()
              </button>
              <button type="button" className="step-btn" onClick={() => setEp(initialEpoll(ep.policy))}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" data-ring-pulse="active">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Kernel Socket Receive Buffer (sk_receive_queue)
                </div>
                <div className="kv-list" style={{ marginBottom: '0.5rem' }}>
                  <div className="kv-row">
                    <span>Unread Bytes in Kernel</span>
                    <strong
                      className="mono"
                      style={{ color: ep.rxBufferBytes > 0 ? 'var(--warn)' : 'var(--ok)' }}
                    >
                      {ep.rxBufferBytes} B
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>EPOLLET Edge Latched?</span>
                    <span className="mono">{ep.edgePending ? 'YES (new data arrived)' : 'NO (consumed)'}</span>
                  </div>
                </div>
                <div
                  style={{
                    height: 12,
                    borderRadius: 5,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${Math.min(100, (ep.rxBufferBytes / 4096) * 100)}%`,
                      height: '100%',
                      background: ep.status === 'sleeping-stalled' ? 'var(--danger)' : 'var(--warn)',
                      transition: 'width 0.2s ease',
                    }}
                  />
                </div>
              </div>

              <div className="panel-box" data-ring-pulse="active">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Userspace Event Loop Telemetry (1,024 B buf)
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Loop Status</span>
                    <strong
                      className="mono"
                      style={{
                        color:
                          ep.status === 'sleeping-stalled'
                            ? 'var(--danger)'
                            : ep.status === 'drained-eagain'
                            ? 'var(--ok)'
                            : 'var(--accent)',
                      }}
                    >
                      {ep.status.toUpperCase()}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Bytes Delivered to App</span>
                    <span className="mono">{ep.totalReadBytes} B</span>
                  </div>
                  <div className="kv-row">
                    <span>Total Kernel Syscalls</span>
                    <span className="mono">{ep.syscalls}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'uring' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className={`step-btn ${!ur.sqpoll ? 'primary' : ''}`}
                onClick={() => setUr(initialUring(false))}
              >
                Standard io_uring_enter()
              </button>
              <button
                type="button"
                className={`step-btn ${ur.sqpoll ? 'primary' : ''}`}
                onClick={() => setUr(initialUring(true))}
              >
                IORING_SETUP_SQPOLL
              </button>
              <span style={{ flex: 1 }} />
              <button type="button" className="step-btn" onClick={() => handleQueueSqe('ACCEPT_MULTI')}>
                + ACCEPT (multishot)
              </button>
              <button type="button" className="step-btn" onClick={() => handleQueueSqe('RECV_FIXED')}>
                + RECV (fixed buf)
              </button>
              <button type="button" className="step-btn" onClick={() => handleQueueSqe('WRITE_FIXED')}>
                + WRITE (fixed buf)
              </button>
              <button type="button" className="step-btn primary" onClick={handleSubmitBatch}>
                Submit Batch
              </button>
              <button type="button" className="step-btn" disabled={ur.cq.length === 0} onClick={handleReapCq}>
                Reap CQ ({ur.cq.length})
              </button>
              <button type="button" className="step-btn" onClick={() => setUr(initialUring(ur.sqpoll))}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" data-ring-pulse="active">
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Submission Queue (SQ) Ring — User → Kernel
                </div>
                {ur.sq.length === 0 ? (
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-faint)', padding: '0.4rem 0' }}>
                    SQ empty — click + ACCEPT / + RECV / + WRITE to stage ops in shared mmap memory.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    {ur.sq.map((s) => (
                      <div
                        key={s.id}
                        className="kv-row"
                        style={{
                          background: 'var(--accent-soft)',
                          padding: '0.28rem 0.5rem',
                          borderRadius: 5,
                          fontSize: '0.76rem',
                        }}
                      >
                        <strong className="mono">SQE #{s.id}: {s.op}</strong>
                        <span className="mono" style={{ color: 'var(--text-muted)' }}>{s.detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="panel-box" data-ring-pulse="active">
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                  Completion Queue (CQ) Ring — Kernel → User
                </div>
                {ur.cq.length === 0 ? (
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-faint)', padding: '0.4rem 0' }}>
                    CQ empty (Ops completed: {ur.opsCompleted} · Total syscalls: {ur.syscalls}).
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    {ur.cq.map((c, idx) => (
                      <div
                        key={`${c.id}-${idx}`}
                        className="kv-row"
                        style={{
                          background: 'var(--ok-soft)',
                          padding: '0.28rem 0.5rem',
                          borderRadius: 5,
                          fontSize: '0.76rem',
                        }}
                      >
                        <strong className="mono">CQE #{c.id}: {c.op}</strong>
                        <span className="mono" style={{ color: 'var(--ok)' }}>{c.res}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
