import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FastForward,
  Play,
  RotateCcw,
  Shuffle,
  Square,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Outcome = 'T' | 'N';
type WorkloadId = 'loop' | 'alternating' | 'correlated' | 'random';

const FLUSH_PENALTY_CYCLES = 16;
const DEMO_PC_HEX = '0x4010a4';
const DEMO_PC_LOW4 = 0b1001; // PC[5:2] = 0x9 (4-bit fold for 16-entry PHT)

const COUNTER_LABELS = ['00 SN', '01 WN', '10 WT', '11 ST'] as const;
const COUNTER_FULL = [
  'Strongly Not Taken',
  'Weakly Not Taken',
  'Weakly Taken',
  'Strongly Taken',
] as const;

interface WorkloadDef {
  id: WorkloadId;
  label: string;
  shortPattern: string;
  description: string;
  outcomes: Outcome[];
}

function generatePseudoRandom(seed: number, length: number): Outcome[] {
  let state = seed >>> 0;
  const out: Outcome[] = [];
  for (let i = 0; i < length; i++) {
    // xorshift32
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    out.push((state & 1) === 1 ? 'T' : 'N');
  }
  return out;
}

const STATIC_WORKLOADS: Record<Exclude<WorkloadId, 'random'>, WorkloadDef> = {
  loop: {
    id: 'loop',
    label: 'Tight Loop (T,T,T,T,N)',
    shortPattern: 'T,T,T,T,N × 4',
    description:
      '5-iteration inner loop back-edge. 1-bit mispredicts twice per loop (exit + re-entry); 2-bit halves this to once; Gshare learns the exact 5-step phase via 4-bit GHR.',
    outcomes: [
      'T', 'T', 'T', 'T', 'N',
      'T', 'T', 'T', 'T', 'N',
      'T', 'T', 'T', 'T', 'N',
      'T', 'T', 'T', 'T', 'N',
    ],
  },
  alternating: {
    id: 'alternating',
    label: 'Alternating (T,N,T,N,T,N)',
    shortPattern: 'T,N × 10',
    description:
      'Pathological ping-pong pattern (e.g., even/odd check). Both 1-bit and 2-bit (from WN) thrash at 100% misprediction, while Gshare separates GHR=0101 vs 1010 and locks to 0% steady-state error.',
    outcomes: [
      'T', 'N', 'T', 'N', 'T', 'N', 'T', 'N', 'T', 'N',
      'T', 'N', 'T', 'N', 'T', 'N', 'T', 'N', 'T', 'N',
    ],
  },
  correlated: {
    id: 'correlated',
    label: 'Stride-3 / Correlated (T,T,N)',
    shortPattern: 'T,T,N × 7',
    description:
      'Single-PC stride-3 repeating stream (models the same history-tracking mechanism Gshare uses across multiple correlated PCs). 1-bit misses 2 of every 3 (67%); 2-bit misses every N (33%); Gshare maps each 4-bit history to its own PHT slot.',
    outcomes: [
      'T', 'T', 'N',
      'T', 'T', 'N',
      'T', 'T', 'N',
      'T', 'T', 'N',
      'T', 'T', 'N',
      'T', 'T', 'N',
      'T', 'T', 'N',
    ],
  },
};

interface StepSnapshot {
  index: number;
  actual: Outcome;
  oneBit: {
    stateBefore: 0 | 1;
    stateAfter: 0 | 1;
    pred: Outcome;
    hit: boolean;
    missesSoFar: number;
  };
  twoBit: {
    stateBefore: number; // 0..3
    stateAfter: number;
    pred: Outcome;
    hit: boolean;
    missesSoFar: number;
  };
  gshare: {
    ghrBefore: number; // 4-bit 0..15
    ghrAfter: number;
    phtIdx: number;
    counterBefore: number;
    counterAfter: number;
    phtAfter: number[]; // snapshot of all 16 2-bit counters
    pred: Outcome;
    hit: boolean;
    missesSoFar: number;
  };
}

function simulateTrace(outcomes: Outcome[]): StepSnapshot[] {
  // Cold-start initialization: 1-bit = 0 (NT), 2-bit = 1 (WN), Gshare GHR = 0000 & PHT = all 1 (WN)
  let oneBitState: 0 | 1 = 0;
  let twoBitState = 1; // 01 = Weakly Not Taken
  let ghr = 0;
  const pht = new Array<number>(16).fill(1);

  let oneBitMisses = 0;
  let twoBitMisses = 0;
  let gshareMisses = 0;

  const trace: StepSnapshot[] = [];

  for (let i = 0; i < outcomes.length; i++) {
    const actual = outcomes[i];
    const actualBit: 0 | 1 = actual === 'T' ? 1 : 0;

    // 1-Bit Predictor
    const oneBitPred: Outcome = oneBitState === 1 ? 'T' : 'N';
    const oneBitHit = oneBitPred === actual;
    if (!oneBitHit) oneBitMisses++;
    const oneBitBefore = oneBitState;
    oneBitState = actualBit;

    // 2-Bit Saturating Counter (0=SN, 1=WN, 2=WT, 3=ST)
    const twoBitPred: Outcome = twoBitState >= 2 ? 'T' : 'N';
    const twoBitHit = twoBitPred === actual;
    if (!twoBitHit) twoBitMisses++;
    const twoBitBefore = twoBitState;
    twoBitState =
      actual === 'T' ? Math.min(3, twoBitState + 1) : Math.max(0, twoBitState - 1);

    // Gshare (4-bit GHR XOR PC[5:2] -> 16-entry 2-bit PHT)
    const ghrBefore = ghr;
    const phtIdx = (ghrBefore ^ DEMO_PC_LOW4) & 0xf;
    const counterBefore = pht[phtIdx];
    const gsharePred: Outcome = counterBefore >= 2 ? 'T' : 'N';
    const gshareHit = gsharePred === actual;
    if (!gshareHit) gshareMisses++;
    const counterAfter =
      actual === 'T'
        ? Math.min(3, counterBefore + 1)
        : Math.max(0, counterBefore - 1);
    pht[phtIdx] = counterAfter;
    ghr = ((ghrBefore << 1) | actualBit) & 0xf;

    trace.push({
      index: i,
      actual,
      oneBit: {
        stateBefore: oneBitBefore,
        stateAfter: oneBitState,
        pred: oneBitPred,
        hit: oneBitHit,
        missesSoFar: oneBitMisses,
      },
      twoBit: {
        stateBefore: twoBitBefore,
        stateAfter: twoBitState,
        pred: twoBitPred,
        hit: twoBitHit,
        missesSoFar: twoBitMisses,
      },
      gshare: {
        ghrBefore,
        ghrAfter: ghr,
        phtIdx,
        counterBefore,
        counterAfter,
        phtAfter: [...pht],
        pred: gsharePred,
        hit: gshareHit,
        missesSoFar: gshareMisses,
      },
    });
  }

  return trace;
}

function fmtBin4(val: number): string {
  return (val & 0xf).toString(2).padStart(4, '0');
}

function CounterFsmBar({ state }: { state: number }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '0.25rem',
        marginTop: '0.35rem',
      }}
    >
      {COUNTER_LABELS.map((lbl, idx) => {
        const isActive = idx === state;
        const isTakenSide = idx >= 2;
        return (
          <div
            key={lbl}
            className="mono"
            style={{
              textAlign: 'center',
              fontSize: '0.68rem',
              padding: '0.22rem 0.15rem',
              borderRadius: 'var(--radius-xs)',
              border: `1px solid ${
                isActive
                  ? isTakenSide
                    ? 'var(--ok)'
                    : 'var(--warn)'
                  : 'var(--border)'
              }`,
              background: isActive
                ? isTakenSide
                  ? 'var(--ok-soft)'
                  : 'var(--warn-soft)'
                : 'var(--bg-subtle)',
              color: isActive
                ? isTakenSide
                  ? 'var(--ok)'
                  : 'var(--warn)'
                : 'var(--text-faint)',
              fontWeight: isActive ? 700 : 500,
            }}
          >
            {lbl}
          </div>
        );
      })}
    </div>
  );
}

export function BranchPredictorLab() {
  const { reducedMotion } = useSlidePlayback();
  const [workloadId, setWorkloadId] = useState<WorkloadId>('loop');
  const [randomSeed, setRandomSeed] = useState(0x5a7f19c3);
  const [stepCount, setStepCount] = useState(6); // number of branches executed (0..N)
  const [playing, setPlaying] = useState(false);

  const workload: WorkloadDef = useMemo(() => {
    if (workloadId === 'random') {
      return {
        id: 'random',
        label: 'Unpredictable 50/50 Random',
        shortPattern: 'PRNG 50/50 × 24',
        description:
          'High-entropy coin-flip branch (e.g., unsorted key comparisons or random selectivity). No history pattern exists — every dynamic predictor hovers near ~50% misprediction, proving when branchless CMOV is mandatory.',
        outcomes: generatePseudoRandom(randomSeed, 24),
      };
    }
    return STATIC_WORKLOADS[workloadId];
  }, [workloadId, randomSeed]);

  const trace = useMemo(() => simulateTrace(workload.outcomes), [workload.outcomes]);
  const totalBranches = trace.length;
  const clampedStep = Math.min(stepCount, totalBranches);
  const current = clampedStep > 0 ? trace[clampedStep - 1] : null;

  useEffect(() => {
    if (!playing || reducedMotion) {
      if (reducedMotion && playing) setPlaying(false);
      return;
    }
    if (clampedStep >= totalBranches) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setStepCount((s) => Math.min(totalBranches, s + 1));
    }, 520);
    return () => window.clearTimeout(id);
  }, [playing, clampedStep, totalBranches, reducedMotion]);

  const selectWorkload = (id: WorkloadId) => {
    setPlaying(false);
    setWorkloadId(id);
    setStepCount(id === 'loop' ? 6 : id === 'random' ? 24 : 8);
  };

  const reseedRandom = () => {
    setPlaying(false);
    setRandomSeed((s) => ((s * 1664525 + 1013904223) >>> 0) || 1);
    setStepCount(24);
  };

  const oneBitMisses = current?.oneBit.missesSoFar ?? 0;
  const twoBitMisses = current?.twoBit.missesSoFar ?? 0;
  const gshareMisses = current?.gshare.missesSoFar ?? 0;

  const pct = (misses: number) =>
    clampedStep === 0 ? 0 : (misses / clampedStep) * 100;

  const activePht = current?.gshare.phtAfter ?? new Array<number>(16).fill(1);
  const activeGhr = current?.gshare.ghrAfter ?? 0;

  return (
    <CustomLab
      title="Dynamic Branch Predictor Simulator (1-Bit vs. 2-Bit vs. Gshare)"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPlaying(false);
              setStepCount(0);
            }}
            disabled={clampedStep === 0}
          >
            <RotateCcw size={13} /> Reset
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPlaying(false);
              setStepCount((s) => Math.max(0, s - 1));
            }}
            disabled={clampedStep === 0}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <button
            type="button"
            className="step-btn primary"
            onClick={() => {
              setPlaying(false);
              setStepCount((s) => Math.min(totalBranches, s + 1));
            }}
            disabled={clampedStep >= totalBranches}
          >
            Step <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className={`step-btn ${playing ? 'active' : ''}`}
            onClick={() => {
              if (reducedMotion) {
                setPlaying(false);
                setStepCount((s) => (s >= totalBranches ? 0 : s + 1));
                return;
              }
              if (clampedStep >= totalBranches) setStepCount(0);
              setPlaying((p) => !p);
            }}
            title={reducedMotion ? 'Auto-play disabled in reduced motion; steps forward one branch' : undefined}
          >
            {playing ? <Square size={12} /> : <Play size={12} />}
            {reducedMotion ? 'Step +1' : playing ? 'Stop' : 'Play'}
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPlaying(false);
              setStepCount(totalBranches);
            }}
            disabled={clampedStep >= totalBranches}
          >
            <FastForward size={13} /> Run All
          </button>
        </>
      }
    >
      {/* Workload selector */}
      <div className="step-pills" style={{ alignItems: 'center' }}>
        {(
          [
            ['loop', 'Tight Loop (T,T,T,T,N)'],
            ['alternating', 'Alternating (T,N,T,N,T,N)'],
            ['correlated', 'Stride-3 / Correlated (T,T,N)'],
            ['random', 'Unpredictable 50/50 Random'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`step-pill ${workloadId === id ? 'active' : ''}`}
            onClick={() => selectWorkload(id)}
          >
            {label}
          </button>
        ))}
        {workloadId === 'random' && (
          <button
            type="button"
            className="step-btn"
            style={{ marginLeft: 'auto' }}
            onClick={reseedRandom}
          >
            <Shuffle size={13} /> New Random Stream
          </button>
        )}
      </div>

      <div
        style={{
          fontSize: '0.82rem',
          color: 'var(--text-secondary)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '0.5rem',
          alignItems: 'center',
        }}
      >
        <span>{workload.description}</span>
        <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          PC={DEMO_PC_HEX} (PC[5:2]={fmtBin4(DEMO_PC_LOW4)}) · Flush={FLUSH_PENALTY_CYCLES} cyc · Executed{' '}
          <strong>
            {clampedStep}/{totalBranches}
          </strong>
        </span>
      </div>

      {/* Branch stream timeline */}
      <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.45rem',
            fontSize: '0.74rem',
            color: 'var(--text-muted)',
          }}
        >
          <span style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Dynamic Branch Execution Stream (click any step to inspect)
          </span>
          <span className="mono">Rows: Outcome · 1b · 2b · Gs</span>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${totalBranches}, minmax(26px, 1fr))`,
            gap: '0.2rem',
            overflowX: 'auto',
          }}
        >
          {trace.map((snap, idx) => {
            const isPast = idx < clampedStep;
            const isCurrent = idx === clampedStep - 1;
            const dot = (hit: boolean) => (
              <span
                style={{
                  display: 'block',
                  width: 7,
                  height: 7,
                  borderRadius: '999px',
                  margin: '2px auto 0',
                  background: isPast
                    ? hit
                      ? 'var(--ok)'
                      : 'var(--danger)'
                    : 'var(--border)',
                }}
              />
            );
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepCount(idx + 1);
                }}
                title={`Branch #${idx + 1}: Actual ${snap.actual === 'T' ? 'Taken' : 'Not Taken'}`}
                style={{
                  cursor: 'pointer',
                  padding: '0.28rem 0.1rem',
                  borderRadius: 'var(--radius-xs)',
                  border: `1px solid ${
                    isCurrent
                      ? 'var(--accent)'
                      : isPast
                      ? 'var(--border-strong)'
                      : 'var(--border)'
                  }`,
                  background: isCurrent
                    ? 'var(--accent-soft)'
                    : isPast
                    ? 'var(--bg-elevated)'
                    : 'var(--bg-subtle)',
                  opacity: isPast ? 1 : 0.48,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <span style={{ fontSize: '0.62rem', color: 'var(--text-faint)' }}>
                  {idx + 1}
                </span>
                <span
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: snap.actual === 'T' ? 'var(--accent)' : 'var(--purple)',
                  }}
                >
                  {snap.actual}
                </span>
                {dot(snap.oneBit.hit)}
                {dot(snap.twoBit.hit)}
                {dot(snap.gshare.hit)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Side-by-side predictor comparison */}
      <div className="lab-grid-3">
        {/* 1-Bit Predictor */}
        <div
          className="panel-box"
          style={{
            borderTop: `3px solid ${
              current
                ? current.oneBit.hit
                  ? 'var(--ok)'
                  : 'var(--danger)'
                : 'var(--border-strong)'
            }`,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.35rem',
            }}
          >
            <div className="panel-box-title" style={{ margin: 0 }}>
              1-Bit Last-Outcome
            </div>
            {current && (
              <span
                className="mono"
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '0.1rem 0.4rem',
                  borderRadius: 'var(--radius-xs)',
                  background: current.oneBit.hit ? 'var(--ok-soft)' : 'var(--danger-soft)',
                  color: current.oneBit.hit ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {current.oneBit.hit ? 'HIT' : `MISS (-${FLUSH_PENALTY_CYCLES}c)`}
              </span>
            )}
          </div>

          <div className="kv-list">
            <div className="kv-row">
              <span>Prediction / Actual</span>
              <strong className="mono">
                {current ? `${current.oneBit.pred} / ${current.actual}` : '— (cold: 0 NT)'}
              </strong>
            </div>
            <div className="kv-row">
              <span>FSM Transition</span>
              <strong className="mono">
                {current
                  ? `${current.oneBit.stateBefore === 1 ? '1 (T)' : '0 (N)'} → ${
                      current.oneBit.stateAfter === 1 ? '1 (T)' : '0 (N)'
                    }`
                  : '0 (N)'}
              </strong>
            </div>
            <div className="kv-row">
              <span>Misprediction Rate</span>
              <strong
                className="mono"
                style={{ color: pct(oneBitMisses) > 25 ? 'var(--danger)' : 'var(--ok)' }}
              >
                {pct(oneBitMisses).toFixed(1)}% ({oneBitMisses}/{clampedStep})
              </strong>
            </div>
            <div className="kv-row">
              <span>Flush Cycles Wasted</span>
              <strong className="mono" style={{ color: 'var(--danger)' }}>
                {oneBitMisses * FLUSH_PENALTY_CYCLES} cyc
              </strong>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.25rem',
              marginTop: '0.45rem',
            }}
          >
            {(['0 (Not Taken)', '1 (Taken)'] as const).map((lbl, idx) => {
              const active = (current?.oneBit.stateAfter ?? 0) === idx;
              return (
                <div
                  key={lbl}
                  className="mono"
                  style={{
                    textAlign: 'center',
                    fontSize: '0.7rem',
                    padding: '0.24rem',
                    borderRadius: 'var(--radius-xs)',
                    border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                    background: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    color: active ? 'var(--accent)' : 'var(--text-faint)',
                    fontWeight: active ? 700 : 500,
                  }}
                >
                  {lbl}
                </div>
              );
            })}
          </div>
        </div>

        {/* 2-Bit Saturating Counter */}
        <div
          className="panel-box"
          style={{
            borderTop: `3px solid ${
              current
                ? current.twoBit.hit
                  ? 'var(--ok)'
                  : 'var(--danger)'
                : 'var(--border-strong)'
            }`,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.35rem',
            }}
          >
            <div className="panel-box-title" style={{ margin: 0 }}>
              2-Bit Saturating FSM
            </div>
            {current && (
              <span
                className="mono"
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '0.1rem 0.4rem',
                  borderRadius: 'var(--radius-xs)',
                  background: current.twoBit.hit ? 'var(--ok-soft)' : 'var(--danger-soft)',
                  color: current.twoBit.hit ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {current.twoBit.hit ? 'HIT' : `MISS (-${FLUSH_PENALTY_CYCLES}c)`}
              </span>
            )}
          </div>

          <div className="kv-list">
            <div className="kv-row">
              <span>Prediction / Actual</span>
              <strong className="mono">
                {current ? `${current.twoBit.pred} / ${current.actual}` : '— (cold: 01 WN)'}
              </strong>
            </div>
            <div className="kv-row">
              <span>FSM Transition</span>
              <strong className="mono">
                {current
                  ? `${COUNTER_LABELS[current.twoBit.stateBefore]} → ${
                      COUNTER_LABELS[current.twoBit.stateAfter]
                    }`
                  : COUNTER_LABELS[1]}
              </strong>
            </div>
            <div className="kv-row">
              <span>Misprediction Rate</span>
              <strong
                className="mono"
                style={{
                  color:
                    pct(twoBitMisses) > 30
                      ? 'var(--danger)'
                      : pct(twoBitMisses) > 15
                      ? 'var(--warn)'
                      : 'var(--ok)',
                }}
              >
                {pct(twoBitMisses).toFixed(1)}% ({twoBitMisses}/{clampedStep})
              </strong>
            </div>
            <div className="kv-row">
              <span>Flush Cycles Wasted</span>
              <strong className="mono" style={{ color: 'var(--warn)' }}>
                {twoBitMisses * FLUSH_PENALTY_CYCLES} cyc
              </strong>
            </div>
          </div>

          <CounterFsmBar state={current?.twoBit.stateAfter ?? 1} />
        </div>

        {/* Gshare Predictor */}
        <div
          className="panel-box"
          style={{
            borderTop: `3px solid ${
              current
                ? current.gshare.hit
                  ? 'var(--ok)'
                  : 'var(--danger)'
                : 'var(--border-strong)'
            }`,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.35rem',
            }}
          >
            <div className="panel-box-title" style={{ margin: 0 }}>
              Gshare (4b GHR ⊕ PC)
            </div>
            {current && (
              <span
                className="mono"
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '0.1rem 0.4rem',
                  borderRadius: 'var(--radius-xs)',
                  background: current.gshare.hit ? 'var(--ok-soft)' : 'var(--danger-soft)',
                  color: current.gshare.hit ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {current.gshare.hit ? 'HIT' : `MISS (-${FLUSH_PENALTY_CYCLES}c)`}
              </span>
            )}
          </div>

          <div className="kv-list">
            <div className="kv-row">
              <span>GHR → PHT Index</span>
              <strong className="mono" style={{ color: 'var(--accent)' }}>
                {current
                  ? `${fmtBin4(current.gshare.ghrBefore)} ⊕ ${fmtBin4(DEMO_PC_LOW4)} = [${
                      current.gshare.phtIdx
                    }]`
                  : `0000 ⊕ ${fmtBin4(DEMO_PC_LOW4)} = [${DEMO_PC_LOW4}]`}
              </strong>
            </div>
            <div className="kv-row">
              <span>PHT Slot Update</span>
              <strong className="mono">
                {current
                  ? `${COUNTER_LABELS[current.gshare.counterBefore]} → ${
                      COUNTER_LABELS[current.gshare.counterAfter]
                    }`
                  : '01 WN'}
              </strong>
            </div>
            <div className="kv-row">
              <span>Misprediction Rate</span>
              <strong
                className="mono"
                style={{
                  color:
                    pct(gshareMisses) > 30
                      ? 'var(--danger)'
                      : pct(gshareMisses) > 15
                      ? 'var(--warn)'
                      : 'var(--ok)',
                }}
              >
                {pct(gshareMisses).toFixed(1)}% ({gshareMisses}/{clampedStep})
              </strong>
            </div>
            <div className="kv-row">
              <span>Flush Cycles Wasted</span>
              <strong className="mono" style={{ color: 'var(--ok)' }}>
                {gshareMisses * FLUSH_PENALTY_CYCLES} cyc
              </strong>
            </div>
          </div>

          <CounterFsmBar state={current?.gshare.counterAfter ?? 1} />
        </div>
      </div>

      {/* Gshare 16-entry Pattern History Table (PHT) Live Heatmap */}
      <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.4rem',
            marginBottom: '0.45rem',
            fontSize: '0.75rem',
          }}
        >
          <span style={{ fontWeight: 650, color: 'var(--text)' }}>
            Gshare 16-Entry Pattern History Table (PHT)
          </span>
          <span className="mono" style={{ color: 'var(--text-muted)' }}>
            Next GHR = <strong>{fmtBin4(activeGhr)}</strong> → Next PHT idx ={' '}
            <strong>[{(activeGhr ^ DEMO_PC_LOW4) & 0xf}]</strong>
            {current &&
              ` · Last updated slot [${current.gshare.phtIdx}] (${
                COUNTER_FULL[current.gshare.counterAfter]
              })`}
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
            gap: '0.28rem',
          }}
        >
          {activePht.map((val, idx) => {
            const wasJustUpdated = current?.gshare.phtIdx === idx;
            const isNextIdx = ((activeGhr ^ DEMO_PC_LOW4) & 0xf) === idx;
            const taken = val >= 2;
            return (
              <div
                key={idx}
                className="mono"
                style={{
                  padding: '0.26rem 0.35rem',
                  borderRadius: 'var(--radius-xs)',
                  fontSize: '0.7rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: `1px solid ${
                    wasJustUpdated
                      ? 'var(--accent)'
                      : isNextIdx
                      ? 'var(--purple)'
                      : 'var(--border)'
                  }`,
                  background: wasJustUpdated
                    ? 'var(--accent-soft)'
                    : taken
                    ? 'var(--ok-soft)'
                    : 'var(--bg-subtle)',
                  color: taken ? 'var(--ok)' : 'var(--text-secondary)',
                }}
              >
                <span style={{ opacity: 0.7 }}>[{idx}]</span>
                <strong style={{ fontWeight: 700 }}>{COUNTER_LABELS[val].slice(3)}</strong>
              </div>
            );
          })}
        </div>
      </div>
    </CustomLab>
  );
}
