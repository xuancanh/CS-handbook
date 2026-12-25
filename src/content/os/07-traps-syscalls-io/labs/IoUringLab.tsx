import { useState } from 'react';
import { ArrowRight, CheckCircle2, Cpu, Layers, Play, Plus, RotateCcw, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';

const RING_SIZE = 8;
const RING_MASK = RING_SIZE - 1;

type OpKind = 'READ' | 'WRITE';

interface SqeEntry {
  id: number;
  op: OpKind;
  fd: number;
  bytes: number;
  status: 'staged' | 'submitted' | 'consumed';
}

interface CqeEntry {
  id: number;
  op: OpKind;
  res: number;
  reaped: boolean;
}

interface BarrierEvent {
  actor: 'Userspace' | 'Kernel' | 'SQPOLL kthread';
  action: string;
  barrier: string;
  syscallDelta: number;
  tone: 'accent' | 'ok' | 'warn' | 'purple';
}

export function IoUringLab() {
  const [sqPoll, setSqPoll] = useState(false);

  // Monotonic u32-style ring indices (indexed via & RING_MASK)
  const [sqHead, setSqHead] = useState(0); // Kernel-owned: next SQE for kernel to consume
  const [sqTailPublished, setSqTailPublished] = useState(0); // Visible to kernel after release store
  const [sqTailStaged, setSqTailStaged] = useState(0); // Local userspace tail before release/enter

  const [cqHead, setCqHead] = useState(0); // User-owned: next CQE for user to reap
  const [cqTail, setCqTail] = useState(0); // Kernel-owned: next CQE slot kernel will publish

  const [sqSlots, setSqSlots] = useState<(SqeEntry | null)[]>(Array(RING_SIZE).fill(null));
  const [cqSlots, setCqSlots] = useState<(CqeEntry | null)[]>(Array(RING_SIZE).fill(null));
  const [inFlight, setInFlight] = useState<SqeEntry[]>([]);

  const [nextReqId, setNextReqId] = useState(1);
  const [totalSyscalls, setTotalSyscalls] = useState(0);
  const [totalSubmitted, setTotalSubmitted] = useState(0);
  const [totalReaped, setTotalReaped] = useState(0);

  const [lastEvent, setLastEvent] = useState<BarrierEvent>({
    actor: 'Userspace',
    action: 'Shared SQ/CQ rings mmap’d via io_uring_setup(8). Ready to stage SQEs with 0 syscalls.',
    barrier: 'Initial state: sq_head = sq_tail = 0, cq_head = cq_tail = 0',
    syscallDelta: 0,
    tone: 'accent',
  });

  const stagedCount = sqTailStaged - sqTailPublished;
  const pendingKernelConsume = sqTailPublished - sqHead;
  const unreadCqes = cqTail - cqHead;
  const sqUsed = sqTailStaged - sqHead;
  const sqFull = sqUsed >= RING_SIZE;

  const amortizedSyscalls =
    totalSubmitted > 0 ? (totalSyscalls / totalSubmitted).toFixed(2) : '0.00';

  const pushSqes = (op: OpKind, count: number) => {
    const freeSlots = RING_SIZE - (sqTailStaged - sqHead);
    const actual = Math.min(count, freeSlots);
    if (actual <= 0) {
      setLastEvent({
        actor: 'Userspace',
        action: 'SQ ring full — submit and let kernel consume entries before pushing more SQEs.',
        barrier: 'sq_tail - sq_head == RING_SIZE (backpressure)',
        syscallDelta: 0,
        tone: 'warn',
      });
      return;
    }

    const nextSq = [...sqSlots];
    const startTail = sqTailStaged;
    const newEntries: SqeEntry[] = [];

    for (let i = 0; i < actual; i++) {
      const idx = (startTail + i) & RING_MASK;
      const reqId = nextReqId + i;
      const entry: SqeEntry = {
        id: reqId,
        op,
        fd: op === 'READ' ? 4 : 7,
        bytes: op === 'READ' ? 4096 : 16384,
        status: sqPoll ? 'submitted' : 'staged',
      };
      nextSq[idx] = entry;
      newEntries.push(entry);
    }

    const newStaged = startTail + actual;
    setSqSlots(nextSq);
    setSqTailStaged(newStaged);
    setNextReqId(nextReqId + actual);

    if (sqPoll) {
      // In SQPOLL mode, user publishes sq_tail immediately with release barrier; 0 syscalls!
      setSqTailPublished(newStaged);
      setTotalSubmitted((n) => n + actual);
      setLastEvent({
        actor: 'Userspace',
        action: `Wrote ${actual} ${op} SQE${actual > 1 ? 's' : ''} (id #${newEntries[0].id}${
          actual > 1 ? `..#${newEntries[actual - 1].id}` : ''
        }) and published sq_tail → ${newStaged} with 0 syscalls (SQPOLL active).`,
        barrier: `smp_store_release(&sq->tail, ${newStaged})  /* 0 syscalls: kthread polls sq->tail */`,
        syscallDelta: 0,
        tone: 'ok',
      });
    } else {
      setLastEvent({
        actor: 'Userspace',
        action: `Staged ${actual} ${op} SQE${actual > 1 ? 's' : ''} in shared userspace SQ ring (id #${
          newEntries[0].id
        }${actual > 1 ? `..#${newEntries[actual - 1].id}` : ''}) — 0 syscalls so far.`,
        barrier: `Write SQE[${startTail & RING_MASK}${
          actual > 1 ? `..${(newStaged - 1) & RING_MASK}` : ''
        }] in RAM; sq->tail still ${sqTailPublished} until batch submit`,
        syscallDelta: 0,
        tone: 'accent',
      });
    }
  };

  const submitBatch = () => {
    if (sqPoll) {
      // SQPOLL kthread polls sq_tail without any syscall
      if (pendingKernelConsume === 0) {
        setLastEvent({
          actor: 'SQPOLL kthread',
          action: 'Polled sq_tail == sq_head: no new SQEs to pick up.',
          barrier: `smp_load_acquire(&sq->tail) == ${sqHead} (idle spin)`,
          syscallDelta: 0,
          tone: 'purple',
        });
        return;
      }
      const nextSq = [...sqSlots];
      const consumed: SqeEntry[] = [];
      for (let t = sqHead; t < sqTailPublished; t++) {
        const slot = nextSq[t & RING_MASK];
        if (slot) {
          consumed.push({ ...slot, status: 'consumed' });
          nextSq[t & RING_MASK] = { ...slot, status: 'consumed' };
        }
      }
      setSqSlots(nextSq);
      setSqHead(sqTailPublished);
      setInFlight((prev) => [...prev, ...consumed]);
      setLastEvent({
        actor: 'SQPOLL kthread',
        action: `Kernel polling thread observed sq_tail=${sqTailPublished}, consumed ${consumed.length} SQE${
          consumed.length > 1 ? 's' : ''
        } into NVMe/net queue — 0 syscalls!`,
        barrier: `smp_load_acquire(&sq->tail) → read SQEs → smp_store_release(&sq->head, ${sqTailPublished})`,
        syscallDelta: 0,
        tone: 'ok',
      });
      return;
    }

    if (stagedCount === 0) {
      setLastEvent({
        actor: 'Userspace',
        action: 'No staged SQEs to submit. Push 1–4 SQEs first to amortize a single syscall.',
        barrier: 'No-op (sq_tail unchanged)',
        syscallDelta: 0,
        tone: 'warn',
      });
      return;
    }

    // Standard mode: 1 release store + 1 io_uring_enter() syscall submits the entire batch and kernel consumes it
    const nextSq = [...sqSlots];
    const consumed: SqeEntry[] = [];
    for (let t = sqHead; t < sqTailStaged; t++) {
      const slot = nextSq[t & RING_MASK];
      if (slot) {
        consumed.push({ ...slot, status: 'consumed' });
        nextSq[t & RING_MASK] = { ...slot, status: 'consumed' };
      }
    }

    const batchSize = stagedCount;
    setSqSlots(nextSq);
    setSqTailPublished(sqTailStaged);
    setSqHead(sqTailStaged);
    setInFlight((prev) => [...prev, ...consumed]);
    setTotalSyscalls((s) => s + 1);
    setTotalSubmitted((n) => n + batchSize);

    setLastEvent({
      actor: 'Kernel',
      action: `1 × io_uring_enter(to_submit=${batchSize}) submitted & consumed ${batchSize} SQE${
        batchSize > 1 ? 's' : ''
      } in a single Ring 0 crossing!`,
      barrier: `User: smp_store_release(&sq->tail, ${sqTailStaged}) → Kernel: smp_load_acquire(&sq->tail) → sq->head = ${sqTailStaged}`,
      syscallDelta: 1,
      tone: 'accent',
    });
  };

  const kernelComplete = () => {
    // If SQPOLL has unconsumed published SQEs, consume them first seamlessly
    let queue = inFlight;
    let updatedSqHead = sqHead;
    let updatedSqSlots = sqSlots;

    if (sqPoll && pendingKernelConsume > 0) {
      updatedSqSlots = [...sqSlots];
      const consumed: SqeEntry[] = [];
      for (let t = sqHead; t < sqTailPublished; t++) {
        const slot = updatedSqSlots[t & RING_MASK];
        if (slot) {
          consumed.push({ ...slot, status: 'consumed' });
          updatedSqSlots[t & RING_MASK] = { ...slot, status: 'consumed' };
        }
      }
      queue = [...inFlight, ...consumed];
      updatedSqHead = sqTailPublished;
      setSqSlots(updatedSqSlots);
      setSqHead(updatedSqHead);
    }

    if (queue.length === 0) {
      setLastEvent({
        actor: 'Kernel',
        action: 'No in-flight I/O requests. Push & submit SQEs first.',
        barrier: 'Device completion queue empty',
        syscallDelta: 0,
        tone: 'warn',
      });
      return;
    }

    const cqFree = RING_SIZE - (cqTail - cqHead);
    if (cqFree <= 0) {
      setLastEvent({
        actor: 'Kernel',
        action: 'CQ ring full — userspace must reap CQEs to avoid CQ overflow.',
        barrier: 'cq_tail - cq_head == RING_SIZE (IORING_SQ_CQ_OVERFLOW)',
        syscallDelta: 0,
        tone: 'warn',
      });
      return;
    }

    // Complete all in-flight ops that fit in CQ (up to 4 at once to feel crisp)
    const count = Math.min(queue.length, cqFree);
    const completed = queue.slice(0, count);
    const remaining = queue.slice(count);

    const nextCq = [...cqSlots];
    for (let i = 0; i < completed.length; i++) {
      const idx = (cqTail + i) & RING_MASK;
      nextCq[idx] = {
        id: completed[i].id,
        op: completed[i].op,
        res: completed[i].bytes,
        reaped: false,
      };
    }

    const newCqTail = cqTail + completed.length;
    setInFlight(remaining);
    setCqSlots(nextCq);
    setCqTail(newCqTail);

    setLastEvent({
      actor: 'Kernel',
      action: `NVMe/NIC interrupt completed ${completed.length} op${
        completed.length > 1 ? 's' : ''
      } (#${completed[0].id}${completed.length > 1 ? `..#${completed[completed.length - 1].id}` : ''}) and posted CQE${
        completed.length > 1 ? 's' : ''
      } to shared CQ ring.`,
      barrier: `Write CQE[${cqTail & RING_MASK}${
        completed.length > 1 ? `..${(newCqTail - 1) & RING_MASK}` : ''
      }] → smp_store_release(&cq->tail, ${newCqTail})`,
      syscallDelta: 0,
      tone: 'purple',
    });
  };

  const reapCqes = () => {
    if (unreadCqes === 0) {
      setLastEvent({
        actor: 'Userspace',
        action: 'No completed CQEs ready to reap yet.',
        barrier: `smp_load_acquire(&cq->tail) == cq->head (${cqHead})`,
        syscallDelta: 0,
        tone: 'warn',
      });
      return;
    }

    const nextCq = [...cqSlots];
    for (let c = cqHead; c < cqTail; c++) {
      const entry = nextCq[c & RING_MASK];
      if (entry) {
        nextCq[c & RING_MASK] = { ...entry, reaped: true };
      }
    }

    const reapedCount = unreadCqes;
    setCqSlots(nextCq);
    setCqHead(cqTail);
    setTotalReaped((n) => n + reapedCount);

    setLastEvent({
      actor: 'Userspace',
      action: `Reaped ${reapedCount} CQE${reapedCount > 1 ? 's' : ''} purely in userspace memory — 0 syscalls!`,
      barrier: `smp_load_acquire(&cq->tail) → read CQEs → smp_store_release(&cq->head, ${cqTail})`,
      syscallDelta: 0,
      tone: 'ok',
    });
  };

  const resetAll = (nextSqPoll = sqPoll) => {
    setSqPoll(nextSqPoll);
    setSqHead(0);
    setSqTailPublished(0);
    setSqTailStaged(0);
    setCqHead(0);
    setCqTail(0);
    setSqSlots(Array(RING_SIZE).fill(null));
    setCqSlots(Array(RING_SIZE).fill(null));
    setInFlight([]);
    setNextReqId(1);
    setTotalSyscalls(0);
    setTotalSubmitted(0);
    setTotalReaped(0);
    setLastEvent({
      actor: 'Userspace',
      action: nextSqPoll
        ? 'Reset with IORING_SETUP_SQPOLL enabled: kernel thread polls sq_tail for true 0-syscall I/O.'
        : 'Reset in standard batch mode: stage multiple SQEs, then submit all with 1 io_uring_enter().',
      barrier: 'sq_head = sq_tail = 0, cq_head = cq_tail = 0',
      syscallDelta: 0,
      tone: 'accent',
    });
  };

  const bannerClass =
    lastEvent.tone === 'ok'
      ? 'lab-banner--ok'
      : lastEvent.tone === 'warn'
      ? 'lab-banner--danger'
      : '';

  return (
    <CustomLab
      title="io_uring Shared-Memory SQ / CQ Ring Simulator"
      badge={sqPoll ? 'SQPOLL · 0-Syscall Mode' : 'Batch Submit Mode'}
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${sqPoll ? 'active' : ''}`}
            onClick={() => resetAll(!sqPoll)}
            title="Toggle IORING_SETUP_SQPOLL kernel polling thread"
          >
            <Zap size={13} /> SQPOLL: {sqPoll ? 'ON' : 'OFF'}
          </button>
          <button type="button" className="step-btn" onClick={() => resetAll(sqPoll)}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.45rem',
          alignItems: 'center',
          marginBottom: '0.75rem',
        }}
      >
        <button
          type="button"
          className="step-btn"
          disabled={sqFull}
          onClick={() => pushSqes('READ', 1)}
        >
          <Plus size={13} /> Push READ SQE
        </button>
        <button
          type="button"
          className="step-btn"
          disabled={sqFull}
          onClick={() => pushSqes('WRITE', 1)}
        >
          <Plus size={13} /> Push WRITE SQE
        </button>
        <button
          type="button"
          className="step-btn"
          disabled={sqFull}
          onClick={() => pushSqes('READ', 4)}
        >
          <Layers size={13} /> Batch +4 SQEs (0 syscalls)
        </button>

        <button
          type="button"
          className="step-btn primary"
          disabled={sqPoll ? pendingKernelConsume === 0 : stagedCount === 0}
          onClick={submitBatch}
        >
          <Play size={13} />{' '}
          {sqPoll
            ? `SQPOLL Pick Up (${pendingKernelConsume}) · 0 syscalls`
            : `Submit Batch (${stagedCount}) · 1 io_uring_enter()`}
        </button>

        <button
          type="button"
          className="step-btn"
          disabled={inFlight.length === 0 && !(sqPoll && pendingKernelConsume > 0)}
          onClick={kernelComplete}
        >
          <Cpu size={13} /> Kernel Complete ({inFlight.length + (sqPoll ? pendingKernelConsume : 0)})
        </button>

        <button
          type="button"
          className="step-btn"
          disabled={unreadCqes === 0}
          onClick={reapCqes}
        >
          <CheckCircle2 size={13} /> Reap CQE ({unreadCqes}) · 0 syscalls
        </button>
      </div>

      {/* Ring Visualization Grid */}
      <div className="lab-grid-3" style={{ gap: '0.65rem', marginBottom: '0.7rem' }}>
        {/* SQ Ring */}
        <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
            <div className="panel-box-title" style={{ marginBottom: 0 }}>
              1. Submission Queue (SQ Ring)
            </div>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              User → Kernel
            </span>
          </div>
          <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
            sq_head=<strong style={{ color: 'var(--purple)' }}>{sqHead}</strong> · sq_tail=
            <strong style={{ color: 'var(--accent)' }}>{sqTailPublished}</strong>
            {!sqPoll && stagedCount > 0 && (
              <span style={{ color: 'var(--warn)' }}> (+{stagedCount} staged)</span>
            )}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.3rem' }}>
            {sqSlots.map((slot, i) => {
              const isHead = (sqHead & RING_MASK) === i;
              const isTail = (sqTailStaged & RING_MASK) === i;
              const isStaged = slot?.status === 'staged';
              const isSubmitted = slot?.status === 'submitted';
              const bg = isStaged
                ? 'color-mix(in srgb, var(--warn) 18%, var(--bg-subtle))'
                : isSubmitted
                ? 'color-mix(in srgb, var(--accent) 20%, var(--bg-subtle))'
                : 'var(--bg-subtle)';
              const border = isStaged
                ? '1px solid var(--warn)'
                : isSubmitted
                ? '1px solid var(--accent)'
                : '1px solid var(--border)';
              return (
                <div
                  key={i}
                  style={{
                    padding: '0.32rem 0.28rem',
                    borderRadius: 'var(--radius-xs)',
                    background: bg,
                    border,
                    textAlign: 'center',
                    opacity: slot?.status === 'consumed' ? 0.45 : 1,
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-faint)' }}>
                    [{i}] {isHead ? 'H' : ''}
                    {isTail ? 'T' : ''}
                  </div>
                  <div className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text)' }}>
                    {slot ? `${slot.op[0]}#${slot.id}` : '—'}
                  </div>
                  <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                    {slot ? slot.status : 'empty'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Kernel / SQPOLL Engine */}
        <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
            <div className="panel-box-title" style={{ marginBottom: 0 }}>
              2. {sqPoll ? 'SQPOLL kthread + NVMe/NIC' : 'Kernel I/O Engine'}
            </div>
            <ArrowRight size={14} style={{ color: 'var(--purple)' }} />
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
            {sqPoll
              ? 'Dedicated kernel thread polls sq->tail continuously — no io_uring_enter() syscall while active.'
              : 'Woken once per batch by io_uring_enter(). Executes ops asynchronously via NVMe/socket queues.'}
          </div>
          <div
            style={{
              minHeight: '4.6rem',
              padding: '0.4rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.3rem',
              alignContent: 'flex-start',
            }}
          >
            {inFlight.length === 0 ? (
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>
                {sqPoll && pendingKernelConsume > 0
                  ? `${pendingKernelConsume} SQE(s) visible to SQPOLL kthread…`
                  : 'No ops currently in flight'}
              </span>
            ) : (
              inFlight.map((req) => (
                <span
                  key={req.id}
                  className="mono"
                  style={{
                    fontSize: '0.71rem',
                    padding: '0.16rem 0.4rem',
                    borderRadius: 4,
                    background: 'color-mix(in srgb, var(--purple) 20%, transparent)',
                    border: '1px solid var(--purple)',
                    color: 'var(--text)',
                  }}
                >
                  {req.op} #{req.id} (fd={req.fd})
                </span>
              ))
            )}
          </div>
        </div>

        {/* CQ Ring */}
        <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
            <div className="panel-box-title" style={{ marginBottom: 0 }}>
              3. Completion Queue (CQ Ring)
            </div>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              Kernel → User
            </span>
          </div>
          <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
            cq_head=<strong style={{ color: 'var(--ok)' }}>{cqHead}</strong> · cq_tail=
            <strong style={{ color: 'var(--purple)' }}>{cqTail}</strong>
            {unreadCqes > 0 && <span style={{ color: 'var(--ok)' }}> ({unreadCqes} ready)</span>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.3rem' }}>
            {cqSlots.map((slot, i) => {
              const isHead = (cqHead & RING_MASK) === i;
              const isTail = (cqTail & RING_MASK) === i;
              const isReady = slot !== null && !slot.reaped;
              return (
                <div
                  key={i}
                  style={{
                    padding: '0.32rem 0.28rem',
                    borderRadius: 'var(--radius-xs)',
                    background: isReady
                      ? 'color-mix(in srgb, var(--ok) 20%, var(--bg-subtle))'
                      : 'var(--bg-subtle)',
                    border: isReady ? '1px solid var(--ok)' : '1px solid var(--border)',
                    textAlign: 'center',
                    opacity: slot?.reaped ? 0.45 : 1,
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-faint)' }}>
                    [{i}] {isHead ? 'H' : ''}
                    {isTail ? 'T' : ''}
                  </div>
                  <div className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text)' }}>
                    {slot ? `#${slot.id}` : '—'}
                  </div>
                  <div className="mono" style={{ fontSize: '0.64rem', color: isReady ? 'var(--ok)' : 'var(--text-muted)' }}>
                    {slot ? (slot.reaped ? 'reaped' : `+${slot.res / 1024}K`) : 'empty'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Memory Ordering Barrier Banner + Amortized Telemetry */}
      <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
        <div className={`state-step-summary ${bannerClass}`} style={{ margin: 0 }}>
          <div style={{ fontSize: '0.8rem', marginBottom: '0.25rem' }}>
            <strong>{lastEvent.actor}:</strong> {lastEvent.action}
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.73rem',
              padding: '0.25rem 0.45rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              color: 'var(--accent)',
            }}
          >
            {lastEvent.barrier}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
          <div className="kv-list" style={{ gap: '0.28rem' }}>
            <div className="kv-row">
              <span>Ops Submitted / Reaped</span>
              <strong className="mono">
                {totalSubmitted} / {totalReaped}
              </strong>
            </div>
            <div className="kv-row">
              <span>Total Syscalls Executed</span>
              <strong className="mono" style={{ color: totalSyscalls === 0 ? 'var(--ok)' : 'var(--accent)' }}>
                {totalSyscalls}
              </strong>
            </div>
            <div className="kv-row">
              <span>Amortized Syscalls / Op</span>
              <strong
                className="mono"
                style={{
                  color:
                    Number(amortizedSyscalls) <= 0.25
                      ? 'var(--ok)'
                      : Number(amortizedSyscalls) <= 0.5
                      ? 'var(--accent)'
                      : 'var(--warn)',
                }}
              >
                {amortizedSyscalls} (vs. 1.0–2.0 in epoll+read)
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Kernel SQ Indirection Footnote */}
      <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
        <strong>Kernel implementation note:</strong> Classic <code>io_uring</code> indexes SQEs through an extra
        indirection array (<code>sq-&gt;array[tail &amp; mask] → sqe_idx</code>) so apps can submit out-of-order SQE
        slots; Linux 6.6+ adds <code>IORING_SETUP_NO_SQARRAY</code> to drop that indirection and index SQEs directly
        just like this simulator.
      </div>
    </CustomLab>
  );
}
