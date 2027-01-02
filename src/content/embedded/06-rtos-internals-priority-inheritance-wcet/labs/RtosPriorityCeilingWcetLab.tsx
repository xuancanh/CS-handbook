import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, RotateCcw, ShieldAlert, ShieldCheck, Timer } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Protocol = 'none' | 'pip' | 'pcp';

interface TaskSpec {
  id: 'H' | 'M' | 'L';
  name: string;
  basePriority: number;
  periodMs: number;
  deadlineMs: number;
  wcetMs: number;
  usesLock: boolean;
  lockStartMs: number;
  lockLenMs: number;
  color: string;
  stackAllocBytes: number;
  stackUsedBytes: number;
}

const TASKS: TaskSpec[] = [
  {
    id: 'H',
    name: 'H: Flight Control',
    basePriority: 3,
    periodMs: 10,
    deadlineMs: 10,
    wcetMs: 3,
    usesLock: true,
    lockStartMs: 1,
    lockLenMs: 1,
    color: 'var(--danger)',
    stackAllocBytes: 1024,
    stackUsedBytes: 760,
  },
  {
    id: 'M',
    name: 'M: Telemetry',
    basePriority: 2,
    periodMs: 20,
    deadlineMs: 20,
    wcetMs: 4,
    usesLock: false,
    lockStartMs: 0,
    lockLenMs: 0,
    color: 'var(--warn)',
    stackAllocBytes: 1024,
    stackUsedBytes: 620,
  },
  {
    id: 'L',
    name: 'L: Bus Logger',
    basePriority: 1,
    periodMs: 30,
    deadlineMs: 30,
    wcetMs: 5,
    usesLock: true,
    lockStartMs: 1,
    lockLenMs: 3,
    color: 'var(--teal)',
    stackAllocBytes: 1024,
    stackUsedBytes: 896,
  },
];

interface TickCell {
  t: number;
  running: 'H' | 'M' | 'L' | 'IDLE';
  lockOwner: 'H' | 'L' | null;
  hWaiting: boolean;
  hBlocked: boolean;
  lEffPrio: number;
  note: string;
}

const TOTAL_TICKS = 14;
const H_RELEASE = 2;
const M_RELEASE = 3;
const L_RELEASE = 0;

function simulateTimeline(protocol: Protocol, mWcetBoost: number): {
  ticks: TickCell[];
  hStartExec: number;
  hFinish: number;
  hResponse: number;
  hDeadlineMiss: boolean;
  blockingMs: number;
  preemptions: number;
} {
  const hNeed = 3;
  const mNeed = 4 + mWcetBoost;
  const lNeed = 5;

  let hDone = 0;
  let mDone = 0;
  let lDone = 0;
  let lockOwner: 'H' | 'L' | null = null;
  let lHasCeiling = false;
  let prevRunner: 'H' | 'M' | 'L' | 'IDLE' = 'IDLE';
  let preemptions = 0;
  let hStartExec = -1;
  let hFinish = -1;
  let blockingMs = 0;

  const ticks: TickCell[] = [];

  for (let t = 0; t < TOTAL_TICKS; t++) {
    const hReady = t >= H_RELEASE && hDone < hNeed;
    const mReady = t >= M_RELEASE && mDone < mNeed;
    const lReady = t >= L_RELEASE && lDone < lNeed;

    const hWantsLock = hReady && hDone >= 1 && hDone < 2;
    const lWantsLock = lReady && lDone >= 1 && lDone < 4;

    // Effective priorities
    let lEffPrio = 1;
    if (lockOwner === 'L') {
      if (protocol === 'pcp' && lHasCeiling) {
        lEffPrio = 3; // Ceiling of mutex = max(prio(H), prio(L)) = 3
      } else if (protocol === 'pip' && hReady && hWantsLock) {
        lEffPrio = 3; // Boosted when H actually blocks on lock
      }
    }

    const candidates: Array<{ id: 'H' | 'M' | 'L'; prio: number }> = [];
    let hBlocked = false;

    if (hReady) {
      if (hWantsLock && lockOwner === 'L') {
        hBlocked = true;
      } else {
        candidates.push({ id: 'H', prio: 3 });
      }
    }
    if (mReady) {
      candidates.push({ id: 'M', prio: 2 });
    }
    if (lReady) {
      candidates.push({ id: 'L', prio: lEffPrio });
    }

    candidates.sort((a, b) => b.prio - a.prio);
    const chosen: 'H' | 'M' | 'L' | 'IDLE' = candidates[0]?.id ?? 'IDLE';

    const chosenId: string = chosen;
    if (prevRunner !== 'IDLE' && chosenId !== prevRunner && chosenId !== 'IDLE') {
      preemptions += 1;
    }

    // Track lock ownership & progress
    let note = '';
    if (chosen === 'L') {
      if (lWantsLock && lockOwner === null) {
        lockOwner = 'L';
        if (protocol === 'pcp') lHasCeiling = true;
        note =
          protocol === 'pcp'
            ? 'L takes mutex; priority raised immediately to ceiling 3.'
            : 'L acquires shared mutex S at base priority 1.';
      } else if (lDone === 1 && protocol === 'pip' && hBlocked) {
        note = 'PIP boosts L to priority 3 so M cannot preempt it.';
      } else if (lEffPrio === 3) {
        note =
          protocol === 'pcp'
            ? 'L runs at ceiling priority 3; M is blocked from preempting.'
            : 'L runs at inherited priority 3 until mutex release.';
      } else {
        note = 'L executes non-critical or uncontested code.';
      }

      lDone += 1;
      if (lDone === 4 && lockOwner === 'L') {
        lockOwner = null;
        lHasCeiling = false;
        note += ' L releases S and drops back to priority 1.';
      }
    } else if (chosen === 'M') {
      mDone += 1;
      if (hBlocked) {
        note = 'UNBOUNDED INVERSION! M preempts L while H waits for S.';
      } else {
        note = 'M runs at priority 2 (no shared mutex dependency).';
      }
    } else if (chosen === 'H') {
      if (hStartExec === -1) hStartExec = t;
      if (hWantsLock && lockOwner === null) {
        lockOwner = 'H';
        note = 'H acquires mutex S and runs its critical section.';
      } else {
        note = 'H executes critical flight-control work.';
      }
      hDone += 1;
      if (hDone === 2 && lockOwner === 'H') {
        lockOwner = null;
        note += ' H releases S.';
      }
      if (hDone === hNeed) {
        hFinish = t + 1;
        note += ' H completes!';
      }
    } else {
      note = 'CPU enters tickless idle (WFI sleep) until next wake IRQ.';
    }

    if (hBlocked) blockingMs += 1;
    prevRunner = chosen;

    ticks.push({
      t,
      running: chosen,
      lockOwner,
      hWaiting: hReady && chosen !== 'H',
      hBlocked,
      lEffPrio,
      note,
    });
  }

  const hResponse = hFinish >= 0 ? hFinish - H_RELEASE : TOTAL_TICKS - H_RELEASE;
  const hDeadlineMiss = hResponse > TASKS[0].deadlineMs || hFinish === -1;

  return { ticks, hStartExec, hFinish, hResponse, hDeadlineMiss, blockingMs, preemptions };
}

export function RtosPriorityCeilingWcetLab() {
  const { reducedMotion } = useSlidePlayback();
  const [protocol, setProtocol] = useState<Protocol>('none');
  const [mExtra, setMExtra] = useState(0);
  const [selectedTick, setSelectedTick] = useState<number>(4);
  const [playing, setPlaying] = useState(false);
  const [stackPatternMode, setStackPatternMode] = useState<'normal' | 'spike'>('normal');
  const bannerRef = useRef<HTMLDivElement>(null);

  const sim = simulateTimeline(protocol, mExtra);
  const activeCell = sim.ticks[selectedTick] ?? sim.ticks[0];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setSelectedTick((prev) => {
        if (prev >= TOTAL_TICKS - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 450);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (reducedMotion || !bannerRef.current) return;
    gsap.fromTo(
      bannerRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [protocol, mExtra, selectedTick, reducedMotion]);

  // Utilization U = sum(C_i / T_i) for RMS Liu-Layland bound check
  const utilH = 3 / 10;
  const utilM = (4 + mExtra) / 20;
  const utilL = 5 / 30;
  const utilTotal = utilH + utilM + utilL;
  const llBound = 3 * (Math.pow(2, 1 / 3) - 1); // ~0.7798

  // Exact worst-case response time (RTA) for H under current protocol
  const blockingBoundH = protocol === 'none' ? 3 + (4 + mExtra) : 3;
  const rtaH = 3 + blockingBoundH;

  const taskColor = (id: 'H' | 'M' | 'L' | 'IDLE') => {
    if (id === 'H') return 'var(--danger)';
    if (id === 'M') return 'var(--warn)';
    if (id === 'L') return 'var(--teal)';
    return 'var(--bg-subtle)';
  };

  return (
    <CustomLab
      title="Priority Inversion, PIP/PCP & WCET Simulator"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${playing ? 'active' : 'primary'}`}
            onClick={() => {
              if (!playing && selectedTick >= TOTAL_TICKS - 1) setSelectedTick(0);
              setPlaying((p) => !p);
            }}
          >
            <Play size={13} /> {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPlaying(false);
              setProtocol('none');
              setMExtra(0);
              setSelectedTick(0);
              setStackPatternMode('normal');
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div className="lab-grid-2" style={{ marginBottom: '0.75rem' }}>
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Mutex Locking Protocol
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {(
              [
                ['none', 'No Protocol (Naive)'],
                ['pip', 'Priority Inheritance (PIP)'],
                ['pcp', 'Priority Ceiling (PCP)'],
              ] as Array<[Protocol, string]>
            ).map(([p, label]) => (
              <button
                key={p}
                type="button"
                className={`step-btn ${protocol === p ? 'primary' : ''}`}
                onClick={() => setProtocol(p)}
              >
                {label}
              </button>
            ))}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
            H arrives at <strong>t = 2 ms</strong>, M arrives at <strong>t = 3 ms</strong>, L starts at <strong>t = 0 ms</strong> holding mutex S from t = 1..4 ms.
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Medium Task M Burst Extension (WCET Stress)
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <input
              type="range"
              min={0}
              max={4}
              step={1}
              value={mExtra}
              onChange={(e) => setMExtra(Number(e.target.value))}
              aria-label="Extra execution time for Medium task M in milliseconds"
              style={{ flex: 1 }}
            />
            <span className="mono" style={{ fontSize: '0.82rem', minWidth: 88, textAlign: 'right' }}>
              C_M = {4 + mExtra} ms
            </span>
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
            CPU Utilization U = <strong>{(utilTotal * 100).toFixed(1)}%</strong> (Liu-Layland 3-task bound = {(llBound * 100).toFixed(1)}%).
          </div>
        </div>
      </div>

      {/* Gantt timeline */}
      <div className="panel-box" style={{ marginBottom: '0.75rem' }}>
        <div className="panel-box-title" style={{ textTransform: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>1 ms Discrete Tick Gantt Chart (click any column to inspect)</span>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            D_H = 10 ms (relative from t = 2 ms)
          </span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <div style={{ minWidth: 620 }}>
            {(['H', 'M', 'L'] as const).map((taskId) => {
              const spec = TASKS.find((x) => x.id === taskId)!;
              return (
                <div
                  key={taskId}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '128px repeat(14, minmax(0, 1fr))',
                    gap: 3,
                    alignItems: 'center',
                    marginBottom: 4,
                  }}
                >
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {spec.name}
                  </div>
                  {sim.ticks.map((cell) => {
                    const isRunning = cell.running === taskId;
                    const isBlocked = taskId === 'H' && cell.hBlocked;
                    const isSelected = cell.t === selectedTick;
                    return (
                      <button
                        key={cell.t}
                        type="button"
                        onClick={() => setSelectedTick(cell.t)}
                        style={{
                          height: 26,
                          borderRadius: 4,
                          border: isSelected
                            ? '2px solid var(--text)'
                            : '1px solid var(--border)',
                          background: isRunning
                            ? taskColor(taskId)
                            : isBlocked
                            ? 'var(--danger-soft)'
                            : 'var(--bg-subtle)',
                          color: isRunning ? '#fff' : isBlocked ? 'var(--danger)' : 'var(--text-faint)',
                          fontSize: '0.68rem',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                          cursor: 'pointer',
                          padding: 0,
                        }}
                        title={`t=${cell.t}ms: ${cell.note}`}
                      >
                        {isRunning ? (taskId === 'L' && cell.lEffPrio === 3 ? 'L*' : taskId) : isBlocked ? 'B' : ''}
                      </button>
                    );
                  })}
                </div>
              );
            })}
            {/* Axis row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '128px repeat(14, minmax(0, 1fr))',
                gap: 3,
                marginTop: 2,
              }}
            >
              <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                t (ms)
              </div>
              {sim.ticks.map((cell) => (
                <div
                  key={cell.t}
                  className="mono"
                  style={{
                    textAlign: 'center',
                    fontSize: '0.68rem',
                    fontWeight: cell.t === selectedTick ? 700 : 400,
                    color: cell.t === selectedTick ? 'var(--accent)' : 'var(--text-faint)',
                  }}
                >
                  {cell.t}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '0.5rem', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
          <span><strong>H/M/L</strong> = running task</span>
          <span><strong>L*</strong> = L running boosted at priority 3</span>
          <span style={{ color: 'var(--danger)' }}><strong>B</strong> = H blocked waiting on mutex S</span>
        </div>
      </div>

      <div
        ref={bannerRef}
        className={`lab-banner ${
          activeCell.note.includes('UNBOUNDED')
            ? 'lab-banner--danger'
            : sim.hDeadlineMiss
            ? 'lab-banner--warn'
            : 'lab-banner--ok'
        }`}
        style={{ marginBottom: '0.75rem', fontSize: '0.84rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          {activeCell.note.includes('UNBOUNDED') ? (
            <ShieldAlert size={16} />
          ) : (
            <ShieldCheck size={16} />
          )}
          <span>
            <strong>t = {activeCell.t} ms (L eff. prio = {activeCell.lEffPrio}):</strong>{' '}
            {activeCell.note}
          </span>
        </div>
      </div>

      <div className="lab-grid-4" style={{ marginBottom: '0.75rem' }}>
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>H Blocking Time</div>
          <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: sim.blockingMs > 3 ? 'var(--danger)' : 'var(--ok)' }}>
            {sim.blockingMs} ms
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>H Response R_H</div>
          <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: sim.hDeadlineMiss ? 'var(--danger)' : 'var(--text)' }}>
            {sim.hResponse} ms
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>Worst-Case Bound</div>
          <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)' }}>
            {rtaH} ms
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>Context Switches</div>
          <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--purple)' }}>
            {sim.preemptions}
          </div>
        </div>
      </div>

      {/* Stack Watermark Inspector */}
      <div className="panel-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <div className="panel-box-title" style={{ margin: 0, textTransform: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Timer size={13} /> Static Stack High-Watermark Inspector (0xA5A5A5A5 Fill)
          </div>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button
              type="button"
              className={`step-btn ${stackPatternMode === 'normal' ? 'primary' : ''}`}
              onClick={() => setStackPatternMode('normal')}
            >
              Steady Load
            </button>
            <button
              type="button"
              className={`step-btn ${stackPatternMode === 'spike' ? 'primary' : ''}`}
              onClick={() => setStackPatternMode('spike')}
            >
              ISR + printf Spike
            </button>
          </div>
        </div>
        <div style={{ display: 'grid', gap: '0.45rem' }}>
          {TASKS.map((t) => {
            const used = Math.min(
              t.stackAllocBytes,
              t.stackUsedBytes + (stackPatternMode === 'spike' ? (t.id === 'L' ? 180 : 120) : 0)
            );
            const pct = Math.round((used / t.stackAllocBytes) * 100);
            const overflowRisk = pct >= 90;
            return (
              <div key={t.id} style={{ display: 'grid', gridTemplateColumns: '128px 1fr 120px', gap: '0.6rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{t.name}</span>
                <div style={{ height: 14, borderRadius: 7, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${pct}%`,
                      height: '100%',
                      background: overflowRisk ? 'var(--danger)' : pct > 75 ? 'var(--warn)' : 'var(--ok)',
                      transition: reducedMotion ? 'none' : 'width 260ms ease',
                    }}
                  />
                </div>
                <span className="mono" style={{ fontSize: '0.74rem', textAlign: 'right', color: overflowRisk ? 'var(--danger)' : 'var(--text-muted)' }}>
                  {used}/{t.stackAllocBytes} B ({pct}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </CustomLab>
  );
}
