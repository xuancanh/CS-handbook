import { useEffect, useState } from 'react';
import { Moon, Pause, Play, RotateCcw, SkipForward, Sun, Zap } from 'lucide-react';
import { CustomLab, MathFormula } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

const NICE_0_LOAD = 1024;

// Exact Linux kernel sched_prio_to_weight values for selected nice levels
const NICE_OPTIONS: { nice: number; weight: number; label: string }[] = [
  { nice: -5, weight: 3121, label: 'nice -5 (w=3121)' },
  { nice: 0, weight: 1024, label: 'nice 0 (w=1024)' },
  { nice: 5, weight: 335, label: 'nice +5 (w=335)' },
  { nice: 10, weight: 110, label: 'nice +10 (w=110)' },
];

const SLICE_OPTIONS = [1, 2, 4, 8, 12];

interface EevdfTask {
  id: string;
  name: string;
  role: string;
  nice: number;
  weight: number;
  slice: number; // requested slice r_i (ms)
  sliceLeft: number; // remaining slice in current request (ms)
  ve: number; // virtual eligible time (se->vruntime)
  vd: number; // virtual deadline (se->deadline)
  sleeping: boolean;
  savedLag: number; // preserved clamped se->vlag across sleep
  cpuTicks: number; // total real ms executed
  colorVar: string;
  softVar: string;
}

interface SimState {
  tick: number;
  vClock: number; // system virtual clock V
  tasks: EevdfTask[];
  runningId: string | null;
  history: { tick: number; taskId: string; colorVar: string; shortName: string }[];
  lastDecision: string;
}

type PresetId = 'latency-vs-batch' | 'weighted-nice' | 'equal-fair';

function weightForNice(nice: number): number {
  return NICE_OPTIONS.find((o) => o.nice === nice)?.weight ?? NICE_0_LOAD;
}

function calcVirtualDelta(realMs: number, weight: number): number {
  return (realMs * NICE_0_LOAD) / weight;
}

function computeWeightedVClock(tasks: EevdfTask[], fallbackV = 0): number {
  const runnable = tasks.filter((t) => !t.sleeping);
  const totalW = runnable.reduce((acc, t) => acc + t.weight, 0);
  if (totalW === 0) return fallbackV;
  const weightedSum = runnable.reduce((acc, t) => acc + t.weight * t.ve, 0);
  return weightedSum / totalW;
}

function makeTask(
  id: string,
  name: string,
  role: string,
  nice: number,
  slice: number,
  colorVar: string,
  softVar: string
): EevdfTask {
  const weight = weightForNice(nice);
  return {
    id,
    name,
    role,
    nice,
    weight,
    slice,
    sliceLeft: slice,
    ve: 0,
    vd: calcVirtualDelta(slice, weight),
    sleeping: false,
    savedLag: 0,
    cpuTicks: 0,
    colorVar,
    softVar,
  };
}

function buildPreset(preset: PresetId): SimState {
  let tasks: EevdfTask[];
  if (preset === 'weighted-nice') {
    tasks = [
      makeTask('A', 'DB Primary', 'High Weight', -5, 4, 'var(--accent)', 'var(--accent-soft)'),
      makeTask('B', 'API Worker', 'Default', 0, 4, 'var(--ok)', 'var(--ok-soft)'),
      makeTask('C', 'Log Indexer', 'Low Weight', 5, 4, 'var(--warn)', 'var(--warn-soft)'),
    ];
  } else if (preset === 'equal-fair') {
    tasks = [
      makeTask('A', 'Worker A', 'Equal Slice', 0, 4, 'var(--accent)', 'var(--accent-soft)'),
      makeTask('B', 'Worker B', 'Equal Slice', 0, 4, 'var(--ok)', 'var(--ok-soft)'),
      makeTask('C', 'Worker C', 'Equal Slice', 0, 4, 'var(--purple)', 'var(--purple-soft)'),
    ];
  } else {
    tasks = [
      makeTask('A', 'RPC / Audio', 'Latency-Sensitive', 0, 1, 'var(--accent)', 'var(--accent-soft)'),
      makeTask('B', 'Web Server', 'Balanced', 0, 4, 'var(--ok)', 'var(--ok-soft)'),
      makeTask('C', 'Batch Build', 'Throughput', 0, 8, 'var(--purple)', 'var(--purple-soft)'),
      makeTask('D', 'Backup Sync', 'Background', 5, 12, 'var(--warn)', 'var(--warn-soft)'),
    ];
  }

  return {
    tick: 0,
    vClock: 0,
    tasks,
    runningId: null,
    history: [],
    lastDecision:
      'All tasks start at v_e = 0 (lag = 0, eligible). Click "Step Tick" to watch EEVDF select the eligible task with the earliest virtual deadline v_d.',
  };
}

function stepSimulation(prev: SimState): SimState {
  const EPS = 1e-6;
  const runnable = prev.tasks.filter((t) => !t.sleeping);
  if (runnable.length === 0) return prev;

  const V = computeWeightedVClock(prev.tasks, prev.vClock);
  const totalW = runnable.reduce((acc, t) => acc + t.weight, 0);

  // Eligible tasks satisfy lag = V - v_e >= 0 (i.e. v_e <= V + EPS)
  const eligible = runnable.filter((t) => V - t.ve >= -EPS);

  // Pick eligible task with smallest virtual deadline v_d (tie-break by smaller v_e)
  const bestEligible = [...eligible].sort((a, b) => {
    if (Math.abs(a.vd - b.vd) > EPS) return a.vd - b.vd;
    if (Math.abs(a.ve - b.ve) > EPS) return a.ve - b.ve;
    return a.id.localeCompare(b.id);
  })[0];

  // Check if any ineligible runnable task had an even smaller deadline (great teaching moment!)
  const ineligibleEarlier = runnable
    .filter((t) => V - t.ve < -EPS)
    .sort((a, b) => a.vd - b.vd)[0];

  // Determine who runs on this 1 ms tick:
  // If a current runnable task still has remaining slice AND no eligible task has a strictly earlier deadline,
  // it continues its current slice; otherwise pick bestEligible.
  const currentTask = prev.runningId ? runnable.find((t) => t.id === prev.runningId) ?? null : null;
  let chosen = bestEligible;
  let decisionNote = '';

  if (
    currentTask &&
    currentTask.sliceLeft > 0 &&
    bestEligible &&
    bestEligible.id !== currentTask.id &&
    bestEligible.vd < currentTask.vd - EPS
  ) {
    chosen = bestEligible;
    decisionNote = `Tick ${prev.tick} → ${prev.tick + 1}: ${chosen.name} became eligible (lag ${(V - chosen.ve).toFixed(2)} ≥ 0) with earlier v_d (${chosen.vd.toFixed(2)} < ${currentTask.vd.toFixed(2)}) → preempted ${currentTask.name}!`;
  } else if (currentTask && currentTask.sliceLeft > 0) {
    chosen = currentTask;
    decisionNote = `Tick ${prev.tick} → ${prev.tick + 1}: ${chosen.name} continues its slice (${chosen.sliceLeft} ms left; no eligible task has an earlier v_d than ${chosen.vd.toFixed(2)}).`;
  } else if (chosen) {
    if (ineligibleEarlier && ineligibleEarlier.vd < chosen.vd - EPS) {
      decisionNote = `Tick ${prev.tick} → ${prev.tick + 1}: Skipped ${ineligibleEarlier.name} (v_d = ${ineligibleEarlier.vd.toFixed(2)} is earlier, but lag = ${(V - ineligibleEarlier.ve).toFixed(2)} < 0 → INELIGIBLE). Picked ${chosen.name} (earliest eligible v_d = ${chosen.vd.toFixed(2)}).`;
    } else {
      decisionNote = `Tick ${prev.tick} → ${prev.tick + 1}: Picked ${chosen.name} — eligible (lag = ${(V - chosen.ve).toFixed(2)} ≥ 0) with earliest virtual deadline v_d = ${chosen.vd.toFixed(2)}.`;
    }
  }

  if (!chosen) return prev;

  const dt = 1; // 1 ms tick
  const nextTasks = prev.tasks.map((t) => {
    if (t.id !== chosen.id) return t;
    const nextVe = t.ve + calcVirtualDelta(dt, t.weight);
    const nextSliceLeft = t.sliceLeft - dt;
    if (nextSliceLeft <= 0) {
      // Request finished: start a fresh request with new virtual deadline
      return {
        ...t,
        ve: nextVe,
        vd: nextVe + calcVirtualDelta(t.slice, t.weight),
        sliceLeft: t.slice,
        cpuTicks: t.cpuTicks + dt,
      };
    }
    return {
      ...t,
      ve: nextVe,
      sliceLeft: nextSliceLeft,
      cpuTicks: t.cpuTicks + dt,
    };
  });

  const nextRunningId =
    nextTasks.find((t) => t.id === chosen.id)?.sliceLeft === chosen.slice ? null : chosen.id;
  const nextV = totalW > 0 ? computeWeightedVClock(nextTasks, V) : V;

  const nextHistory = [
    ...prev.history.slice(-23),
    {
      tick: prev.tick,
      taskId: chosen.id,
      colorVar: chosen.colorVar,
      shortName: chosen.id,
    },
  ];

  return {
    tick: prev.tick + dt,
    vClock: nextV,
    tasks: nextTasks,
    runningId: nextRunningId,
    history: nextHistory,
    lastDecision: decisionNote,
  };
}

export function EevdfSchedulerLab() {
  const { reducedMotion } = useSlidePlayback();
  const [preset, setPreset] = useState<PresetId>('latency-vs-batch');
  const [sim, setSim] = useState<SimState>(() => buildPreset('latency-vs-batch'));
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (reducedMotion) setPlaying(false);
  }, [reducedMotion]);

  useEffect(() => {
    if (!playing || reducedMotion) return;
    const id = window.setInterval(() => {
      setSim((s) => stepSimulation(s));
    }, 650);
    return () => window.clearInterval(id);
  }, [playing, reducedMotion]);

  const handleSelectPreset = (nextPreset: PresetId) => {
    setPlaying(false);
    setPreset(nextPreset);
    setSim(buildPreset(nextPreset));
  };

  const handleReset = () => {
    setPlaying(false);
    setSim(buildPreset(preset));
  };

  const handleStep = (count = 1) => {
    setSim((s) => {
      let cur = s;
      for (let i = 0; i < count; i += 1) {
        cur = stepSimulation(cur);
      }
      return cur;
    });
  };

  const updateTaskNice = (taskId: string, nextNice: number) => {
    setSim((prev) => {
      const nextWeight = weightForNice(nextNice);
      const nextTasks = prev.tasks.map((t) => {
        if (t.id !== taskId) return t;
        return {
          ...t,
          nice: nextNice,
          weight: nextWeight,
          vd: t.ve + calcVirtualDelta(t.sliceLeft, nextWeight),
        };
      });
      return {
        ...prev,
        tasks: nextTasks,
        vClock: computeWeightedVClock(nextTasks, prev.vClock),
        lastDecision: `Updated Task ${taskId} to nice ${nextNice} (weight ${nextWeight}) and recomputed V and v_d.`,
      };
    });
  };

  const updateTaskSlice = (taskId: string, nextSlice: number) => {
    setSim((prev) => {
      const nextTasks = prev.tasks.map((t) => {
        if (t.id !== taskId) return t;
        return {
          ...t,
          slice: nextSlice,
          sliceLeft: nextSlice,
          vd: t.ve + calcVirtualDelta(nextSlice, t.weight),
        };
      });
      return {
        ...prev,
        tasks: nextTasks,
        lastDecision: `Changed Task ${taskId} requested slice r_i → ${nextSlice} ms (new v_d = ${(
          nextTasks.find((t) => t.id === taskId)?.vd ?? 0
        ).toFixed(2)}).`,
      };
    });
  };

  const toggleLatencyTaskSlice = () => {
    const first = sim.tasks[0];
    if (!first) return;
    const nextSlice = first.slice <= 2 ? 8 : 1;
    updateTaskSlice(first.id, nextSlice);
  };

  const toggleSleepTask = (taskId: string) => {
    setSim((prev) => {
      const target = prev.tasks.find((t) => t.id === taskId);
      if (!target) return prev;

      const runnableCount = prev.tasks.filter((t) => !t.sleeping).length;
      if (!target.sleeping && runnableCount <= 1) {
        return prev;
      }

      if (!target.sleeping) {
        // Put task to sleep and preserve clamped lag se->vlag
        const rawLag = prev.vClock - target.ve;
        const maxLag = calcVirtualDelta(target.slice, target.weight);
        const clampedLag = Math.max(-maxLag, Math.min(maxLag, rawLag));
        const nextTasks = prev.tasks.map((t) =>
          t.id === taskId ? { ...t, sleeping: true, savedLag: clampedLag } : t
        );
        const nextV = computeWeightedVClock(nextTasks, prev.vClock);
        return {
          ...prev,
          tasks: nextTasks,
          vClock: nextV,
          runningId: prev.runningId === taskId ? null : prev.runningId,
          lastDecision: `${target.name} blocked (SLEEP): saved clamped lag se->vlag = ${
            clampedLag >= 0 ? `+${clampedLag.toFixed(2)}` : clampedLag.toFixed(2)
          }. Step a few ticks while V advances, then click Wake to see EEVDF restore its lag!`,
        };
      }

      // Wake task: place_entity() restores v_e = V - savedLag so owed CPU is preserved cleanly
      const restoredVe = prev.vClock - target.savedLag;
      const restoredVd = restoredVe + calcVirtualDelta(target.slice, target.weight);
      const nextTasks = prev.tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              sleeping: false,
              ve: restoredVe,
              vd: restoredVd,
              sliceLeft: t.slice,
            }
          : t
      );
      const nextV = computeWeightedVClock(nextTasks, prev.vClock);
      return {
        ...prev,
        tasks: nextTasks,
        vClock: nextV,
        lastDecision: `${target.name} woke up (WAKE): EEVDF restored preserved se->vlag (${
          target.savedLag >= 0 ? `+${target.savedLag.toFixed(2)}` : target.savedLag.toFixed(2)
        }) → placed at v_e = ${restoredVe.toFixed(2)}, v_d = ${restoredVd.toFixed(2)} (no CFS sleeper-bonus hack needed!).`,
      };
    });
  };

  const runnableTasks = sim.tasks.filter((t) => !t.sleeping);
  const totalWeight = runnableTasks.reduce((acc, t) => acc + t.weight, 0);
  const weightedLagSum = runnableTasks.reduce((acc, t) => acc + t.weight * (sim.vClock - t.ve), 0);
  const EPS = 1e-6;

  // Determine who will be picked next (preview highlight)
  const eligibleNow = runnableTasks.filter((t) => sim.vClock - t.ve >= -EPS);
  const nextBest = [...eligibleNow].sort((a, b) => {
    if (Math.abs(a.vd - b.vd) > EPS) return a.vd - b.vd;
    return a.ve - b.ve;
  })[0];
  const activeCurr = sim.runningId ? runnableTasks.find((t) => t.id === sim.runningId) ?? null : null;
  const nextToRunId =
    activeCurr &&
    activeCurr.sliceLeft > 0 &&
    !(nextBest && nextBest.id !== activeCurr.id && nextBest.vd < activeCurr.vd - EPS)
      ? activeCurr.id
      : nextBest?.id ?? null;

  // Compute virtual-time interval scale for [v_e, v_d] bar chart
  const activeBounds = runnableTasks.flatMap((t) => [t.ve, t.vd]);
  const rawMin = activeBounds.length > 0 ? Math.min(sim.vClock, ...activeBounds) : 0;
  const rawMax = activeBounds.length > 0 ? Math.max(sim.vClock + 1, ...activeBounds) : 12;
  const span = Math.max(4, rawMax - rawMin);
  const axisMin = rawMin - span * 0.06;
  const axisMax = rawMax + span * 0.08;
  const pctOf = (val: number) => Math.max(0, Math.min(100, ((val - axisMin) / (axisMax - axisMin)) * 100));
  const vLinePct = pctOf(sim.vClock);

  return (
    <CustomLab
      title="Linux 6.6+ EEVDF Scheduler Simulator"
      badge="Live Kernel Math"
      actions={
        <>
          <button
            type="button"
            className="step-btn primary"
            onClick={() => handleStep(1)}
          >
            <SkipForward size={13} /> Step Tick
          </button>
          <button type="button" className="step-btn" onClick={() => handleStep(5)}>
            +5 Ticks
          </button>
          <button
            type="button"
            className={`step-btn ${playing ? 'active' : ''}`}
            disabled={reducedMotion}
            title={reducedMotion ? 'Auto-play disabled under reduced motion; use Step Tick' : 'Toggle auto-step simulation'}
            onClick={() => !reducedMotion && setPlaying((p) => !p)}
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? 'Pause' : 'Auto'}
          </button>
          <button type="button" className="step-btn" onClick={handleReset} title="Reset simulation">
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {/* Preset & Quick Toggle Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <div className="step-pills" style={{ margin: 0 }}>
          {(
            [
              ['latency-vs-batch', 'Latency vs. Batch'],
              ['weighted-nice', 'Weighted Nice (-5 / 0 / +5)'],
              ['equal-fair', 'Equal Slices'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${preset === id ? 'active' : ''}`}
              onClick={() => handleSelectPreset(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="step-btn"
          onClick={toggleLatencyTaskSlice}
          title="Flip Task A between latency-sensitive 1 ms slice and batch 8 ms slice"
        >
          <Zap size={13} />
          Task A: {sim.tasks[0]?.slice <= 2 ? 'Switch to Batch (8 ms)' : 'Switch to Latency (1 ms)'}
        </button>
      </div>

      {/* Live Virtual Clock & Invariant Strip */}
      <div
        className="lab-grid-3"
        style={{
          gap: '0.6rem',
        }}
      >
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Real Time / Virtual Clock
          </div>
          <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent)' }}>
            t = {sim.tick} ms &nbsp;|&nbsp; V = {sim.vClock.toFixed(2)}
          </div>
        </div>
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Zero-Sum Weighted Lag Invariant
          </div>
          <div className="mono" style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ok)' }}>
            <MathFormula tex="\sum w_i (V - v_{e,i})" /> = {Math.abs(weightedLagSum) < 1e-4 ? '0.00' : weightedLagSum.toFixed(2)}
          </div>
        </div>
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Deadline Formula (W₀ = 1024)
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--text)' }}>
            <MathFormula tex="v_{d,i} = v_{e,i} + r_i \cdot \frac{W_0}{w_i}" />
          </div>
        </div>
      </div>

      {/* Decision Explanation Banner */}
      <div
        style={{
          padding: '0.45rem 0.7rem',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--accent-soft)',
          border: '1px solid var(--accent-border)',
          fontSize: '0.79rem',
          color: 'var(--text)',
          lineHeight: 1.38,
        }}
      >
        <strong>Scheduler Trace:</strong> {sim.lastDecision}
      </div>

      {/* Virtual-Time [v_e, v_d] Interval Bar Visualization */}
      <div
        style={{
          padding: '0.5rem 0.7rem',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            marginBottom: '0.35rem',
          }}
        >
          <span>
            <strong>Virtual-Time Intervals [v_e, v_d]</strong> — Bars starting left of dashed{' '}
            <strong style={{ color: 'var(--purple)' }}>V(t) = {sim.vClock.toFixed(2)}</strong> are eligible; leftmost{' '}
            <code>v_d</code> wins!
          </span>
          <span className="mono">
            [{axisMin.toFixed(1)} .. {axisMax.toFixed(1)}]
          </span>
        </div>

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
          {/* Vertical V(t) Eligibility Line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `calc(72px + (100% - 72px) * ${vLinePct / 100})`,
              width: 2,
              borderLeft: '2px dashed var(--purple)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          />

          {sim.tasks.map((task) => {
            const lag = sim.vClock - task.ve;
            const isEligible = !task.sleeping && lag >= -EPS;
            const isNext = task.id === nextToRunId;
            const leftPct = pctOf(task.ve);
            const rightPct = pctOf(task.vd);
            const widthPct = Math.max(2, rightPct - leftPct);

            return (
              <div
                key={task.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '68px 1fr',
                  alignItems: 'center',
                  gap: '0.25rem',
                  opacity: task.sleeping ? 0.45 : 1,
                }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: task.sleeping ? 'var(--text-faint)' : isNext ? task.colorVar : 'var(--text-secondary)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {task.id} {task.sleeping ? '(SLP)' : isNext ? '★' : ''}
                </span>
                <div
                  style={{
                    position: 'relative',
                    height: 16,
                    borderRadius: 3,
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border)',
                    overflow: 'hidden',
                  }}
                >
                  {task.sleeping ? (
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.65rem',
                        color: 'var(--text-muted)',
                        paddingLeft: '0.35rem',
                        lineHeight: '14px',
                      }}
                    >
                      Sleeping (saved se-&gt;vlag = {task.savedLag >= 0 ? `+${task.savedLag.toFixed(2)}` : task.savedLag.toFixed(2)})
                    </div>
                  ) : (
                    <div
                      title={`${task.name}: v_e=${task.ve.toFixed(2)}, v_d=${task.vd.toFixed(2)} (${isEligible ? 'ELIGIBLE' : 'INELIGIBLE'})`}
                      style={{
                        position: 'absolute',
                        top: 2,
                        bottom: 2,
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                        borderRadius: 3,
                        background: isEligible ? task.colorVar : 'var(--danger-soft)',
                        border: isEligible ? 'none' : '1px dashed var(--danger)',
                        opacity: isNext ? 1 : isEligible ? 0.72 : 0.85,
                      }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Per-Task EEVDF Runqueue Table */}
      <div style={{ overflowX: 'auto' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '0.78rem',
          }}
        >
          <thead>
            <tr
              style={{
                borderBottom: '1px solid var(--border-strong)',
                textAlign: 'left',
                color: 'var(--text-muted)',
                fontSize: '0.71rem',
              }}
            >
              <th style={{ padding: '0.35rem 0.4rem' }}>Task</th>
              <th style={{ padding: '0.35rem 0.4rem' }}>Nice / wᵢ</th>
              <th style={{ padding: '0.35rem 0.4rem' }}>Slice (rᵢ)</th>
              <th style={{ padding: '0.35rem 0.4rem' }}>v_e</th>
              <th style={{ padding: '0.35rem 0.4rem' }}>Lag</th>
              <th style={{ padding: '0.35rem 0.4rem' }}>Status</th>
              <th style={{ padding: '0.35rem 0.4rem' }}>v_d</th>
              <th style={{ padding: '0.35rem 0.4rem' }}>Sleep/Wake</th>
              <th style={{ padding: '0.35rem 0.4rem', textAlign: 'right' }}>CPU Share</th>
            </tr>
          </thead>
          <tbody>
            {sim.tasks.map((task) => {
              const lag = task.sleeping ? task.savedLag : sim.vClock - task.ve;
              const isEligible = !task.sleeping && lag >= -EPS;
              const isNext = task.id === nextToRunId;
              const idealPct = !task.sleeping && totalWeight > 0 ? (task.weight / totalWeight) * 100 : 0;
              const actualPct = sim.tick > 0 ? (task.cpuTicks / sim.tick) * 100 : 0;
              const disableSleep = !task.sleeping && runnableTasks.length <= 1;

              return (
                <tr
                  key={task.id}
                  style={{
                    borderBottom: '1px solid var(--border)',
                    background: isNext ? task.softVar : 'transparent',
                    opacity: task.sleeping ? 0.65 : 1,
                    transition: reducedMotion ? 'none' : 'background 150ms ease',
                  }}
                >
                  <td style={{ padding: '0.38rem 0.4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: 3,
                          background: task.colorVar,
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text)' }}>
                          {task.id}: {task.name}
                          {isNext && (
                            <span
                              className="mono"
                              style={{
                                marginLeft: '0.35rem',
                                fontSize: '0.66rem',
                                padding: '0.04rem 0.3rem',
                                borderRadius: 4,
                                background: task.colorVar,
                                color: '#fff',
                              }}
                            >
                              NEXT
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.69rem', color: 'var(--text-muted)' }}>
                          {task.role} ({task.sliceLeft}/{task.slice} ms left)
                        </div>
                      </div>
                    </div>
                  </td>

                  <td style={{ padding: '0.38rem 0.4rem' }}>
                    <select
                      aria-label={`Nice value for ${task.name}`}
                      value={task.nice}
                      onChange={(e) => updateTaskNice(task.id, Number(e.target.value))}
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        padding: '0.18rem 0.3rem',
                        borderRadius: 'var(--radius-xs)',
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg-elevated)',
                        color: 'var(--text)',
                      }}
                    >
                      {NICE_OPTIONS.map((o) => (
                        <option key={o.nice} value={o.nice}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td style={{ padding: '0.38rem 0.4rem' }}>
                    <select
                      aria-label={`Requested slice for ${task.name}`}
                      value={task.slice}
                      onChange={(e) => updateTaskSlice(task.id, Number(e.target.value))}
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        padding: '0.18rem 0.3rem',
                        borderRadius: 'var(--radius-xs)',
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg-elevated)',
                        color: 'var(--text)',
                      }}
                    >
                      {SLICE_OPTIONS.map((ms) => (
                        <option key={ms} value={ms}>
                          {ms} ms
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="mono" style={{ padding: '0.38rem 0.4rem', color: 'var(--text)' }}>
                    {task.sleeping ? '—' : task.ve.toFixed(2)}
                  </td>

                  <td
                    className="mono"
                    style={{
                      padding: '0.38rem 0.4rem',
                      fontWeight: 650,
                      color: task.sleeping ? 'var(--text-muted)' : isEligible ? 'var(--ok)' : 'var(--danger)',
                    }}
                  >
                    {lag >= 0 ? `+${lag.toFixed(2)}` : lag.toFixed(2)}
                  </td>

                  <td style={{ padding: '0.38rem 0.4rem' }}>
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        padding: '0.1rem 0.36rem',
                        borderRadius: 'var(--radius-xs)',
                        background: task.sleeping
                          ? 'var(--bg-subtle)'
                          : isEligible
                            ? 'var(--ok-soft)'
                            : 'var(--danger-soft)',
                        color: task.sleeping ? 'var(--text-muted)' : isEligible ? 'var(--ok)' : 'var(--danger)',
                        border: `1px solid ${
                          task.sleeping
                            ? 'var(--border-strong)'
                            : isEligible
                              ? 'var(--ok-border)'
                              : 'var(--danger-border)'
                        }`,
                      }}
                    >
                      {task.sleeping ? 'SLEEPING' : isEligible ? 'ELIGIBLE' : 'INELIGIBLE'}
                    </span>
                  </td>

                  <td
                    className="mono"
                    style={{
                      padding: '0.38rem 0.4rem',
                      fontWeight: isNext ? 700 : 500,
                      color: isNext ? 'var(--accent)' : 'var(--text)',
                    }}
                  >
                    {task.sleeping ? '—' : task.vd.toFixed(2)}
                  </td>

                  <td style={{ padding: '0.38rem 0.4rem' }}>
                    <button
                      type="button"
                      className="step-btn"
                      disabled={disableSleep}
                      onClick={() => toggleSleepTask(task.id)}
                      title={
                        disableSleep
                          ? 'Keep at least 1 runnable task'
                          : task.sleeping
                            ? `Wake ${task.name} and restore preserved se->vlag`
                            : `Put ${task.name} to sleep and save clamped se->vlag`
                      }
                      style={{
                        padding: '0.16rem 0.42rem',
                        fontSize: '0.7rem',
                        opacity: disableSleep ? 0.45 : 1,
                      }}
                    >
                      {task.sleeping ? <Sun size={11} /> : <Moon size={11} />}
                      {task.sleeping ? 'Wake' : 'Sleep'}
                    </button>
                  </td>

                  <td className="mono" style={{ padding: '0.38rem 0.4rem', textAlign: 'right' }}>
                    <strong>{task.cpuTicks} ms</strong>{' '}
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                      ({sim.tick > 0 ? `${actualPct.toFixed(0)}%` : '0%'} / {idealPct.toFixed(0)}%)
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Execution Gantt Strip */}
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.73rem',
            color: 'var(--text-muted)',
            marginBottom: '0.3rem',
          }}
        >
          <span>CPU Execution Timeline (1 ms ticks, most recent 24 ms)</span>
          <span className="mono">
            {sim.history.length === 0 ? 'Idle (step forward)' : `Ticks ${sim.history[0].tick}..${sim.tick}`}
          </span>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(24, minmax(0, 1fr))',
            gap: 3,
            minHeight: 28,
            padding: 4,
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
          }}
        >
          {Array.from({ length: 24 }).map((_, idx) => {
            const entry = sim.history[idx];
            if (!entry) {
              return (
                <div
                  key={idx}
                  style={{
                    height: 22,
                    borderRadius: 3,
                    background: 'var(--bg-muted)',
                    opacity: 0.45,
                  }}
                />
              );
            }
            return (
              <div
                key={`${entry.tick}-${entry.taskId}`}
                title={`Tick ${entry.tick}→${entry.tick + 1}: Task ${entry.taskId}`}
                className="mono"
                style={{
                  height: 22,
                  borderRadius: 3,
                  background: entry.colorVar,
                  color: '#fff',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {entry.shortName}
              </div>
            );
          })}
        </div>
      </div>
    </CustomLab>
  );
}
