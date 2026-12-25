import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, Shield, ShieldOff } from 'lucide-react';
import { CustomLab } from '@/primitives';

interface DekkerStep {
  id: string;
  title: string;
  core0Line: number;
  core1Line: number;
  core0Buf: string;
  core1Buf: string;
  memState: 'RUNNING' | 'SLEEPING';
  memCond: '0' | '1';
  core0RegCond: string;
  core1RegState: string;
  runqueue: string;
  bannerTone: 'info' | 'warn' | 'danger' | 'ok';
  explanation: string;
}

const SLEEPER_LINES_NO_MB = [
  '1. task_state = SLEEPING;',
  '2. /* NO smp_mb()! */',
  '3. r_cond = cond;',
  '4. if (r_cond == 0) schedule();',
];

const WAKER_LINES_NO_MB = [
  '1. cond = 1;',
  '2. /* NO smp_mb()! */',
  '3. r_state = task_state;',
  '4. if (r_state == SLEEPING) wake();',
];

const SLEEPER_LINES_MB = [
  '1. task_state = SLEEPING;',
  '2. smp_mb();  // flush store buf',
  '3. r_cond = cond;',
  '4. if (r_cond == 0) schedule();',
];

const WAKER_LINES_MB = [
  '1. cond = 1;',
  '2. smp_mb();  // flush store buf',
  '3. r_state = task_state;',
  '4. if (r_state == SLEEPING) wake();',
];

const STEPS_WITHOUT_BARRIER: DekkerStep[] = [
  {
    id: 'init',
    title: 'Initial State',
    core0Line: 0,
    core1Line: 0,
    core0Buf: 'empty',
    core1Buf: 'empty',
    memState: 'RUNNING',
    memCond: '0',
    core0RegCond: '—',
    core1RegState: '—',
    runqueue: 'Task 0: ON_RQ (on runqueue)',
    bannerTone: 'info',
    explanation:
      'Sleeper (Core 0) wants to wait until cond == 1. Waker (Core 1) is about to publish cond = 1 and wake Sleeper if it went to sleep. Shared coherent memory starts at task_state = RUNNING, cond = 0.',
  },
  {
    id: 'both-store',
    title: 'Both Cores Issue Stores',
    core0Line: 1,
    core1Line: 1,
    core0Buf: 'task_state ← SLEEPING (buffered!)',
    core1Buf: 'cond ← 1 (buffered!)',
    memState: 'RUNNING',
    memCond: '0',
    core0RegCond: '—',
    core1RegState: '—',
    runqueue: 'Task 0: ON_RQ (on runqueue)',
    bannerTone: 'warn',
    explanation:
      'To hide L1/L2 cache-miss latency (Read-For-Ownership / RFO stalls), x86-TSO commits each core’s store into its private FIFO Store Buffer first. Neither write has drained to coherent L3 cache yet!',
  },
  {
    id: 'store-load-reorder',
    title: 'Store-Load Reordering!',
    core0Line: 3,
    core1Line: 3,
    core0Buf: 'task_state ← SLEEPING (still buffered)',
    core1Buf: 'cond ← 1 (still buffered)',
    memState: 'RUNNING',
    memCond: '0',
    core0RegCond: '0  (STALE!)',
    core1RegState: 'RUNNING  (STALE!)',
    runqueue: 'Task 0: ON_RQ (on runqueue)',
    bannerTone: 'danger',
    explanation:
      'Without smp_mb(), x86-TSO explicitly allows a later Load to bypass an older buffered Store to a DIFFERENT address. Core 0 loads cond = 0 from L3; Core 1 loads task_state = RUNNING from L3. Both miss each other’s store!',
  },
  {
    id: 'drain-and-deadlock',
    title: 'Permanent Lost Wakeup',
    core0Line: 4,
    core1Line: 4,
    core0Buf: 'drained → L3',
    core1Buf: 'drained → L3',
    memState: 'SLEEPING',
    memCond: '1',
    core0RegCond: '0 → calls schedule()',
    core1RegState: 'RUNNING → skips wake()',
    runqueue: 'Task 0: SLEEPING FOREVER (DEADLOCK)',
    bannerTone: 'danger',
    explanation:
      'Store buffers finally drain (L3 now has task_state=SLEEPING and cond=1), but both branches already took the fatal path: Core 1 thinks Task 0 is still RUNNING so it sends NO wakeup; Core 0 thinks cond == 0 so it deschedules itself forever!',
  },
];

const STEPS_WITH_BARRIER: DekkerStep[] = [
  {
    id: 'mb-init',
    title: 'Initial State',
    core0Line: 0,
    core1Line: 0,
    core0Buf: 'empty',
    core1Buf: 'empty',
    memState: 'RUNNING',
    memCond: '0',
    core0RegCond: '—',
    core1RegState: '—',
    runqueue: 'Task 0: ON_RQ (running)',
    bannerTone: 'info',
    explanation:
      'Now both sides follow the Linux wait-queue Dekker invariant: Sleeper uses set_current_state(TASK_INTERRUPTIBLE) (which wraps smp_store_mb()), and Waker calls smp_mb() inside wake_up() before testing task_state.',
  },
  {
    id: 'mb-stores',
    title: 'Both Cores Issue Stores',
    core0Line: 1,
    core1Line: 1,
    core0Buf: 'task_state ← SLEEPING',
    core1Buf: 'cond ← 1',
    memState: 'RUNNING',
    memCond: '0',
    core0RegCond: '—',
    core1RegState: '—',
    runqueue: 'Task 0: ON_RQ (running)',
    bannerTone: 'info',
    explanation:
      'Core 0 writes task_state = SLEEPING and Core 1 writes cond = 1. Both stores enter their respective private store buffers.',
  },
  {
    id: 'mb-fence',
    title: 'smp_mb() Drains Buffers',
    core0Line: 2,
    core1Line: 2,
    core0Buf: 'FLUSHED → L3 (LOCK/MFENCE)',
    core1Buf: 'FLUSHED → L3 (LOCK/MFENCE)',
    memState: 'SLEEPING',
    memCond: '1',
    core0RegCond: '—',
    core1RegState: '—',
    runqueue: 'Task 0: ON_RQ (running)',
    bannerTone: 'ok',
    explanation:
      'smp_mb() (on x86-64: LOCK XCHG in set_current_state() and MFENCE/LOCK in wake_up()) stalls each core’s subsequent load until its store buffer has completely drained into coherent MESI memory.',
  },
  {
    id: 'mb-loads',
    title: 'At Least One Core Sees Store',
    core0Line: 3,
    core1Line: 3,
    core0Buf: 'empty',
    core1Buf: 'empty',
    memState: 'SLEEPING',
    memCond: '1',
    core0RegCond: '1 (FRESH!)',
    core1RegState: 'SLEEPING (FRESH!)',
    runqueue: 'Task 0: ON_RQ (safe)',
    bannerTone: 'ok',
    explanation:
      'Even if one core’s barrier finishes slightly before the other, total order over coherent memory guarantees (r_cond == 0 && r_state == RUNNING) is MATHEMATICALLY IMPOSSIBLE: either Core 0 sees cond == 1, or Core 1 sees SLEEPING, or both!',
  },
  {
    id: 'mb-safe',
    title: 'Zero Lost Wakeups',
    core0Line: 4,
    core1Line: 4,
    core0Buf: 'empty',
    core1Buf: 'empty',
    memState: 'RUNNING',
    memCond: '1',
    core0RegCond: '1 → skips schedule()',
    core1RegState: 'SLEEPING → safe wake()',
    runqueue: 'Task 0: RUNNING (Processes cond=1)',
    bannerTone: 'ok',
    explanation:
      'Core 0 observes cond == 1, restores task_state = RUNNING, and processes the event without ever sleeping. (If Core 0 had read cond == 0 before Core 1 stored, Core 1’s barrier guarantees Core 1 sees SLEEPING and wakes Task 0!)',
  },
];

export function DekkerWaitQueueLab() {
  const [barrierEnabled, setBarrierEnabled] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = barrierEnabled ? STEPS_WITH_BARRIER : STEPS_WITHOUT_BARRIER;
  const current = steps[Math.min(stepIdx, steps.length - 1)];
  const sleeperLines = barrierEnabled ? SLEEPER_LINES_MB : SLEEPER_LINES_NO_MB;
  const wakerLines = barrierEnabled ? WAKER_LINES_MB : WAKER_LINES_NO_MB;

  const toggleBarrier = (enabled: boolean) => {
    setBarrierEnabled(enabled);
    setStepIdx(0);
  };

  return (
    <CustomLab
      title="Wait-Queue Lost-Wakeup & Store-Buffer Reordering Lab"
      badge="Dekker Invariant"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {stepIdx + 1} / {steps.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={stepIdx === steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => setStepIdx(0)}
            title="Reset simulation"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      {/* Mode Toggle & Step Pills */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${!barrierEnabled ? 'danger-active' : ''}`}
            onClick={() => toggleBarrier(false)}
          >
            <ShieldOff size={13} /> Memory Barrier (smp_mb): OFF
          </button>
          <button
            type="button"
            className={`step-btn ${barrierEnabled ? 'active' : ''}`}
            onClick={() => toggleBarrier(true)}
          >
            <Shield size={13} /> Memory Barrier (smp_mb): ON
          </button>
        </div>

        <div className="step-pills">
          {steps.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={`step-pill ${idx === stepIdx ? 'active' : ''}`}
              onClick={() => setStepIdx(idx)}
            >
              {idx + 1}. {s.title}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Column Architecture View: Core 0 | Coherent Shared Memory | Core 1 */}
      <div className="lab-grid-3">
        {/* Core 0: Sleeper */}
        <div
          className="panel-box"
          style={{
            borderTop: `3px solid ${current.bannerTone === 'danger' ? 'var(--danger)' : 'var(--accent)'}`,
          }}
        >
          <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
            Core 0 — Sleeper (wait_event)
          </div>
          <div
            className="mono"
            style={{
              background: 'var(--bg-code)',
              borderRadius: 6,
              padding: '0.4rem 0.5rem',
              fontSize: '0.74rem',
              lineHeight: 1.55,
              marginBottom: '0.55rem',
            }}
          >
            {sleeperLines.map((line, i) => {
              const active = current.core0Line === i + 1;
              return (
                <div
                  key={line}
                  style={{
                    padding: '0.06rem 0.3rem',
                    borderRadius: 4,
                    background: active ? 'var(--bg-code-highlight)' : 'transparent',
                    fontWeight: active ? 700 : 400,
                    color:
                      !barrierEnabled && i === 1
                        ? 'var(--danger)'
                        : barrierEnabled && i === 1
                        ? 'var(--ok)'
                        : 'var(--text)',
                  }}
                >
                  {line}
                </div>
              );
            })}
          </div>
          <div className="kv-list" style={{ fontSize: '0.76rem' }}>
            <div className="kv-row">
              <span>Store Buffer</span>
              <strong
                className="mono"
                style={{
                  color: current.core0Buf.includes('buffered')
                    ? 'var(--warn)'
                    : current.core0Buf.includes('FLUSHED')
                    ? 'var(--ok)'
                    : 'var(--text-muted)',
                }}
              >
                {current.core0Buf}
              </strong>
            </div>
            <div className="kv-row">
              <span>Register r_cond</span>
              <strong
                className="mono"
                style={{
                  color: current.core0RegCond.includes('STALE') || current.core0RegCond.includes('schedule')
                    ? 'var(--danger)'
                    : current.core0RegCond.includes('FRESH') || current.core0RegCond.includes('skips')
                    ? 'var(--ok)'
                    : 'var(--text)',
                }}
              >
                {current.core0RegCond}
              </strong>
            </div>
          </div>
        </div>

        {/* Shared Coherent Memory (L3 / MESI) */}
        <div
          className="panel-box"
          style={{
            borderTop: `3px solid ${
              current.bannerTone === 'danger'
                ? 'var(--danger)'
                : current.bannerTone === 'ok'
                ? 'var(--ok)'
                : 'var(--purple)'
            }`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
              Coherent Shared Memory (L3 / MESI)
            </div>
            <div className="kv-list" style={{ fontSize: '0.79rem', marginTop: '0.4rem' }}>
              <div className="kv-row">
                <span className="mono">task_state</span>
                <strong
                  className="mono"
                  style={{
                    color: current.memState === 'SLEEPING' ? 'var(--warn)' : 'var(--accent)',
                  }}
                >
                  {current.memState}
                </strong>
              </div>
              <div className="kv-row">
                <span className="mono">cond</span>
                <strong
                  className="mono"
                  style={{
                    color: current.memCond === '1' ? 'var(--ok)' : 'var(--text)',
                  }}
                >
                  {current.memCond}
                </strong>
              </div>
              <div className="kv-row">
                <span>Scheduler RQ</span>
                <strong
                  className="mono"
                  style={{
                    fontSize: '0.73rem',
                    color: current.runqueue.includes('DEADLOCK')
                      ? 'var(--danger)'
                      : current.runqueue.includes('RUNNING')
                      ? 'var(--ok)'
                      : 'var(--text-secondary)',
                  }}
                >
                  {current.runqueue}
                </strong>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: '0.65rem',
              padding: '0.45rem 0.55rem',
              borderRadius: 6,
              background: 'var(--bg-subtle)',
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
            }}
          >
            <strong>Hardware Model:</strong> x86-TSO (FIFO Store Buffers). Loads bypass older buffered stores to{' '}
            <em>different</em> addresses unless separated by a full barrier (<code>MFENCE</code> / <code>LOCK</code>).
          </div>
        </div>

        {/* Core 1: Waker */}
        <div
          className="panel-box"
          style={{
            borderTop: `3px solid ${current.bannerTone === 'danger' ? 'var(--danger)' : 'var(--teal)'}`,
          }}
        >
          <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
            Core 1 — Waker (wake_up)
          </div>
          <div
            className="mono"
            style={{
              background: 'var(--bg-code)',
              borderRadius: 6,
              padding: '0.4rem 0.5rem',
              fontSize: '0.74rem',
              lineHeight: 1.55,
              marginBottom: '0.55rem',
            }}
          >
            {wakerLines.map((line, i) => {
              const active = current.core1Line === i + 1;
              return (
                <div
                  key={line}
                  style={{
                    padding: '0.06rem 0.3rem',
                    borderRadius: 4,
                    background: active ? 'var(--bg-code-highlight)' : 'transparent',
                    fontWeight: active ? 700 : 400,
                    color:
                      !barrierEnabled && i === 1
                        ? 'var(--danger)'
                        : barrierEnabled && i === 1
                        ? 'var(--ok)'
                        : 'var(--text)',
                  }}
                >
                  {line}
                </div>
              );
            })}
          </div>
          <div className="kv-list" style={{ fontSize: '0.76rem' }}>
            <div className="kv-row">
              <span>Store Buffer</span>
              <strong
                className="mono"
                style={{
                  color: current.core1Buf.includes('buffered')
                    ? 'var(--warn)'
                    : current.core1Buf.includes('FLUSHED')
                    ? 'var(--ok)'
                    : 'var(--text-muted)',
                }}
              >
                {current.core1Buf}
              </strong>
            </div>
            <div className="kv-row">
              <span>Register r_state</span>
              <strong
                className="mono"
                style={{
                  color: current.core1RegState.includes('STALE') || current.core1RegState.includes('skips')
                    ? 'var(--danger)'
                    : current.core1RegState.includes('FRESH') || current.core1RegState.includes('safe')
                    ? 'var(--ok)'
                    : 'var(--text)',
                }}
              >
                {current.core1RegState}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Compact 4-Cell Dekker Outcome Matrix */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '0.45rem',
        }}
      >
        {[
          {
            id: '0-sleeping',
            pair: '(r_cond=0, r_state=SLEEPING)',
            badge: 'VALID (Asymmetric)',
            detail: 'Sleeper finishes first & sleeps → Waker sees SLEEPING & wakes it!',
            tone: 'ok' as const,
            active: false,
          },
          {
            id: '1-running',
            pair: '(r_cond=1, r_state=RUNNING)',
            badge: 'VALID (Asymmetric)',
            detail: 'Waker finishes first → Sleeper sees cond==1 & skips schedule().',
            tone: 'ok' as const,
            active: false,
          },
          {
            id: '1-sleeping',
            pair: '(r_cond=1, r_state=SLEEPING)',
            badge: 'VALID (Symmetric)',
            detail: 'Both barriers drain → Sleeper skips sleep; harmless wakeup.',
            tone: 'ok' as const,
            active: barrierEnabled && stepIdx >= 3,
          },
          {
            id: '0-running',
            pair: '(r_cond=0, r_state=RUNNING)',
            badge: barrierEnabled ? 'FORBIDDEN BY smp_mb()' : 'HIT! LOST WAKEUP!',
            detail: 'Both miss each other’s store → Task 0 sleeps FOREVER (deadlock)!',
            tone: 'danger' as const,
            active: !barrierEnabled && stepIdx >= 2,
          },
        ].map((cell) => {
          const isDanger = cell.tone === 'danger';
          return (
            <div
              key={cell.id}
              style={{
                padding: '0.4rem 0.5rem',
                borderRadius: 6,
                border: cell.active
                  ? `2px solid ${isDanger ? 'var(--danger)' : 'var(--ok)'}`
                  : `1px solid ${isDanger ? 'var(--danger-border)' : 'var(--border)'}`,
                background: cell.active
                  ? isDanger
                    ? 'var(--danger-soft)'
                    : 'var(--ok-soft)'
                  : isDanger && barrierEnabled
                  ? 'var(--bg-subtle)'
                  : 'var(--bg-elevated)',
                opacity: isDanger && barrierEnabled ? 0.72 : 1,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.25rem',
                  marginBottom: '0.15rem',
                }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: '0.67rem',
                    fontWeight: 700,
                    color: isDanger ? 'var(--danger)' : 'var(--ok)',
                  }}
                >
                  {cell.badge}
                </span>
              </div>
              <div className="mono" style={{ fontSize: '0.68rem', fontWeight: 650, color: 'var(--text)', marginBottom: '0.15rem' }}>
                {cell.pair}
              </div>
              <div style={{ fontSize: '0.69rem', color: 'var(--text-muted)', lineHeight: 1.32 }}>
                {cell.detail}
              </div>
            </div>
          );
        })}
      </div>

      {/* Verdict / Step Explanation Banner */}
      <div
        className={`state-step-summary ${
          current.bannerTone === 'danger'
            ? 'lab-banner--danger'
            : current.bannerTone === 'ok'
            ? 'lab-banner--ok'
            : ''
        }`}
        style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}
      >
        {current.bannerTone === 'danger' ? (
          <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
        ) : current.bannerTone === 'ok' ? (
          <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
        ) : null}
        <div>
          <strong>
            Step {stepIdx + 1} ({current.title}):
          </strong>{' '}
          {current.explanation}
        </div>
      </div>
    </CustomLab>
  );
}
