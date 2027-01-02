import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, RotateCcw, Cpu, AlertTriangle, CheckCircle2, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type EvalMode = 'callByName' | 'callByNeed' | 'leakyFold' | 'strictFold';

interface GraphStep {
  label: string;
  expr: string;
  evalsDone: number;
  thunkNodes: number;
  heapBytes: number;
  note: string;
  tone: 'default' | 'ok' | 'warn' | 'danger';
}

const MODES: Record<
  EvalMode,
  {
    title: string;
    subtitle: string;
    steps: GraphStep[];
  }
> = {
  callByName: {
    title: 'Call-by-Name (No Sharing)',
    subtitle: 'sq(1 + 2) where sq(x) = x * x — recomputes x twice!',
    steps: [
      {
        label: 'Initial call',
        expr: 'sq(1 + 2)',
        evalsDone: 0,
        thunkNodes: 1,
        heapBytes: 32,
        note: 'Argument (1 + 2) is passed unevaluated by text substitution.',
        tone: 'default',
      },
      {
        label: 'Expand sq body',
        expr: '(1 + 2) * (1 + 2)',
        evalsDone: 0,
        thunkNodes: 2,
        heapBytes: 64,
        note: 'Two independent copies of (1 + 2) now exist! No shared pointer.',
        tone: 'warn',
      },
      {
        label: 'Evaluate left arg',
        expr: '3 * (1 + 2)',
        evalsDone: 1,
        thunkNodes: 1,
        heapBytes: 32,
        note: 'Left (1 + 2) reduced to 3; right copy is untouched.',
        tone: 'warn',
      },
      {
        label: 'Evaluate right arg (DUPLICATE!)',
        expr: '3 * 3 = 9',
        evalsDone: 2,
        thunkNodes: 0,
        heapBytes: 0,
        note: 'Computed (1 + 2) TWICE! Exponential blowup if nested deeply.',
        tone: 'danger',
      },
    ],
  },
  callByNeed: {
    title: 'Call-by-Need (Memoized Graph)',
    subtitle: 'sq(1 + 2) — GHC shares 1 thunk pointer and overwrites it with 3!',
    steps: [
      {
        label: 'Allocate shared thunk',
        expr: 'let t = THUNK(1 + 2) in  t * t',
        evalsDone: 0,
        thunkNodes: 1,
        heapBytes: 32,
        note: 'Both occurrences of x point to the exact SAME heap closure t.',
        tone: 'default',
      },
      {
        label: 'Force left t (enters thunk)',
        expr: 't := BLACKHOLE -> 3   |   t * t',
        evalsDone: 1,
        thunkNodes: 1,
        heapBytes: 32,
        note: 'GHC marks t as BLACKHOLE (detects self-loops), evaluates 1+2=3, overwrites t in place (indirection)!',
        tone: 'ok',
      },
      {
        label: 'Force right t (hits memoized 3!)',
        expr: '3 * 3 = 9   (cached!)',
        evalsDone: 1,
        thunkNodes: 0,
        heapBytes: 0,
        note: 'Second read jumps straight to 3 — evaluated at MOST once!',
        tone: 'ok',
      },
    ],
  },
  leakyFold: {
    title: 'Space Leak: Lazy Accumulator',
    subtitle: 'mean([10, 20, 30, 40]) storing (sum, count) as lazy thunks',
    steps: [
      {
        label: 'Step 1 (x = 10)',
        expr: 'acc = (THUNK(0+10), THUNK(0+1))',
        evalsDone: 0,
        thunkNodes: 2,
        heapBytes: 64,
        note: 'Tuple constructor ( , ) IS in WHNF — so fields stay unevaluated!',
        tone: 'warn',
      },
      {
        label: 'Step 2 (x = 20)',
        expr: 'acc = (THUNK((0+10)+20), THUNK((0+1)+1))',
        evalsDone: 0,
        thunkNodes: 4,
        heapBytes: 128,
        note: 'Both tuple slots silently accumulate nested closure chains.',
        tone: 'warn',
      },
      {
        label: 'Step 3 (x = 30)',
        expr: 'acc = (THUNK(((0+10)+20)+30), THUNK(((0+1)+1)+1))',
        evalsDone: 0,
        thunkNodes: 6,
        heapBytes: 192,
        note: 'At N = 10M items, heap explodes to ~640 MB before division even runs!',
        tone: 'danger',
      },
      {
        label: 'Step 4 (x = 40) & divide',
        expr: 'sum=100, count=4  ->  mean = 25.0  (peak: 8 thunks)',
        evalsDone: 8,
        thunkNodes: 0,
        heapBytes: 0,
        note: 'All 8 thunks finally collapse — huge GC pause & OOM risk at scale.',
        tone: 'danger',
      },
    ],
  },
  strictFold: {
    title: 'Fixed: Bang Patterns (!s, !c)',
    subtitle: 'Forcing inner tuple fields to WHNF on every step -> O(1) space!',
    steps: [
      {
        label: 'Step 1 (x = 10)',
        expr: 'acc = Pair(!10, !1)',
        evalsDone: 2,
        thunkNodes: 0,
        heapBytes: 0,
        note: 'Strict fields (`!`) force 0+10=10 and 0+1=1 immediately.',
        tone: 'ok',
      },
      {
        label: 'Step 2 (x = 20)',
        expr: 'acc = Pair(!30, !2)',
        evalsDone: 4,
        thunkNodes: 0,
        heapBytes: 0,
        note: 'Still 0 heap thunks! Old numbers unboxed in CPU registers.',
        tone: 'ok',
      },
      {
        label: 'Step 3 (x = 30)',
        expr: 'acc = Pair(!60, !3)',
        evalsDone: 6,
        thunkNodes: 0,
        heapBytes: 0,
        note: 'Constant O(1) memory even for a 100-GB streaming input file.',
        tone: 'ok',
      },
      {
        label: 'Step 4 (x = 40) & divide',
        expr: 'Pair(100, 4) -> mean = 25.0  (peak: 0 thunks!)',
        evalsDone: 8,
        thunkNodes: 0,
        heapBytes: 0,
        note: 'Same exact answer, zero GC thrashing, C-like throughput.',
        tone: 'ok',
      },
    ],
  },
};

export function ThunkSpaceLeakLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<EvalMode>('callByNeed');
  const [stepIdx, setStepIdx] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const info = MODES[mode];
  const clamped = Math.min(stepIdx, info.steps.length - 1);
  const cur = info.steps[clamped];

  useEffect(() => {
    if (!boxRef.current || reducedMotion) return;
    gsap.fromTo(boxRef.current, { opacity: 0.45, y: 5 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' });
  }, [mode, clamped, reducedMotion]);

  const borderFor =
    cur.tone === 'ok'
      ? 'var(--ok-border)'
      : cur.tone === 'danger'
      ? 'var(--danger-border)'
      : cur.tone === 'warn'
      ? 'var(--warn-border)'
      : 'var(--border-strong)';

  return (
    <CustomLab
      title="Call-by-Need Graph Reduction & Thunk Space-Leak Lab"
      badge="Heap Inspector"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" onClick={() => setStepIdx(0)}>
            <RotateCcw size={13} /> Reset
          </button>
          <button
            type="button"
            className="step-btn primary"
            disabled={clamped >= info.steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(info.steps.length - 1, i + 1))}
          >
            <Play size={13} /> Step Eval
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div className="step-pills" style={{ margin: 0 }}>
          {(Object.keys(MODES) as EvalMode[]).map((m) => (
            <button
              key={m}
              type="button"
              className={`step-pill ${mode === m ? 'active' : ''}`}
              onClick={() => {
                setMode(m);
                setStepIdx(0);
              }}
            >
              {MODES[m].title}
            </button>
          ))}
        </div>

        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--text)' }}>Scenario:</strong> {info.subtitle}
        </div>

        <div
          ref={boxRef}
          className="panel-box"
          style={{ borderColor: borderFor, background: 'var(--bg-elevated)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)' }}>
              STEP {clamped + 1} / {info.steps.length} · {cur.label}
            </span>
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.93rem',
              fontWeight: 700,
              padding: '0.55rem 0.7rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              overflowX: 'auto',
            }}
          >
            {cur.expr}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            {cur.tone === 'ok' ? (
              <CheckCircle2 size={14} style={{ color: 'var(--ok)', flexShrink: 0 }} />
            ) : cur.tone === 'danger' ? (
              <AlertTriangle size={14} style={{ color: 'var(--danger)', flexShrink: 0 }} />
            ) : (
              <Sparkles size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            )}
            <span>{cur.note}</span>
          </div>
        </div>

        <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
          <div className="panel-box" style={{ minWidth: 0, background: 'var(--bg-subtle)' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Cpu size={12} /> Arithmetic Evals
            </div>
            <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent)' }}>
              {cur.evalsDone}
            </div>
          </div>
          <div className="panel-box" style={{ minWidth: 0, background: 'var(--bg-subtle)' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Live Heap Thunks</div>
            <div
              className="mono"
              style={{
                fontSize: '1.05rem',
                fontWeight: 700,
                color: cur.thunkNodes > 2 ? 'var(--danger)' : cur.thunkNodes > 0 ? 'var(--warn)' : 'var(--ok)',
              }}
            >
              {cur.thunkNodes}
            </div>
          </div>
          <div className="panel-box" style={{ minWidth: 0, background: 'var(--bg-subtle)' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Retained Thunk Bytes</div>
            <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: cur.heapBytes >= 128 ? 'var(--danger)' : 'var(--ok)' }}>
              {cur.heapBytes} B
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
