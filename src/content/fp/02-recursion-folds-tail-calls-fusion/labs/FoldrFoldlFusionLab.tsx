import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, RotateCcw, Layers, Flame, Zap, CheckCircle2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type FoldKind = 'foldr' | 'foldl' | 'foldlStrict' | 'fused';

interface TraceFrame {
  step: number;
  expression: string;
  stackDepth: number;
  heapThunks: number;
  intermediateLists: number;
  note: string;
}

const INPUT_LIST = [1, 2, 3, 4];

const TRACES: Record<
  FoldKind,
  {
    label: string;
    subtitle: string;
    tone: 'accent' | 'danger' | 'ok' | 'purple';
    spaceBigO: string;
    handlesInfinite: string;
    frames: TraceFrame[];
  }
> = {
  foldr: {
    label: 'foldr (+)',
    subtitle: 'Right-associative: replaces Cons with (+) and Nil with 0',
    tone: 'accent',
    spaceBigO: 'O(n) stack for (+); O(1) for short-circuit ops (&&, ||, :)',
    handlesInfinite: 'Yes (when op is lazy in its 2nd arg)',
    frames: [
      {
        step: 0,
        expression: 'foldr (+) 0 [1, 2, 3, 4]',
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Inspect head 1; defer combining until tail is folded.',
      },
      {
        step: 1,
        expression: '1 + foldr (+) 0 [2, 3, 4]',
        stackDepth: 2,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Frame 1 waits on the call stack for the result of the right tail.',
      },
      {
        step: 2,
        expression: '1 + (2 + foldr (+) 0 [3, 4])',
        stackDepth: 3,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Strict (+) forces recursion all the way to the empty list.',
      },
      {
        step: 3,
        expression: '1 + (2 + (3 + (4 + 0)))',
        stackDepth: 4,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Peak stack depth = n (4 frames). On n = 10^6 this overflows the stack!',
      },
      {
        step: 4,
        expression: '1 + (2 + (3 + 4)) = 1 + (2 + 7) = 10',
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Unwinds right-to-left: 4+0=4, 3+4=7, 2+7=9, 1+9=10.',
      },
    ],
  },
  foldl: {
    label: 'foldl (+) (lazy)',
    subtitle: 'Left-associative WITHOUT forcing accumulator -> thunk cliff!',
    tone: 'danger',
    spaceBigO: 'O(n) heap thunk chain + O(n) force stack (space leak!)',
    handlesInfinite: 'No (walks forever before returning)',
    frames: [
      {
        step: 0,
        expression: 'foldl (+) 0 [1, 2, 3, 4]',
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Tail-recursive call! Looks O(1) — but in a lazy runtime it does NOT add yet.',
      },
      {
        step: 1,
        expression: 'foldl (+) (0 + 1) [2, 3, 4]',
        stackDepth: 1,
        heapThunks: 1,
        intermediateLists: 0,
        note: 'Allocates thunk #1 on the heap: (0 + 1).',
      },
      {
        step: 2,
        expression: 'foldl (+) ((0 + 1) + 2) [3, 4]',
        stackDepth: 1,
        heapThunks: 2,
        intermediateLists: 0,
        note: 'Allocates thunk #2 wrapping thunk #1!',
      },
      {
        step: 3,
        expression: 'foldl (+) (((0 + 1) + 2) + 3) [4]',
        stackDepth: 1,
        heapThunks: 3,
        intermediateLists: 0,
        note: 'Heap thunk chain grows linearly while stack looks flat.',
      },
      {
        step: 4,
        expression: '((((0 + 1) + 2) + 3) + 4)  --[NOW force!]-->  10',
        stackDepth: 4,
        heapThunks: 4,
        intermediateLists: 0,
        note: 'CLIFF: forcing the outer (+) walks 4 nested thunks on the stack (OOM / stack overflow at 10^6)!',
      },
    ],
  },
  foldlStrict: {
    label: "foldl' (+) (strict)",
    subtitle: 'Tail-recursive accumulator forced to WHNF on every step',
    tone: 'ok',
    spaceBigO: 'O(1) stack & O(1) heap (true constant-space loop)',
    handlesInfinite: 'No (must reach Nil to return total)',
    frames: [
      {
        step: 0,
        expression: "foldl' (+) 0 [1, 2, 3, 4]",
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Initial strict accumulator acc = 0.',
      },
      {
        step: 1,
        expression: "acc = 1  ->  foldl' (+) 1 [2, 3, 4]",
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Evaluates 0 + 1 = 1 immediately, tail-calls with same stack frame (TCO).',
      },
      {
        step: 2,
        expression: "acc = 3  ->  foldl' (+) 3 [3, 4]",
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Evaluates 1 + 2 = 3 immediately. Zero heap thunks allocated.',
      },
      {
        step: 3,
        expression: "acc = 6  ->  foldl' (+) 6 [4]",
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Evaluates 3 + 3 = 6 immediately. Still 1 frame!',
      },
      {
        step: 4,
        expression: 'acc = 10  ->  10',
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Compiles to a tight register loop (add rax, [rdi]) with O(1) memory.',
      },
    ],
  },
  fused: {
    label: 'Fused map+filter+sum',
    subtitle: 'Deforestation rewrites 3 passes into 1 strict loop (0 temp lists)',
    tone: 'purple',
    spaceBigO: 'O(1) stack, O(1) heap, 0 intermediate lists',
    handlesInfinite: 'Yes if pulled lazily (e.g., take k)',
    frames: [
      {
        step: 0,
        expression: 'sum . map (*2) . filter even $ [1, 2, 3, 4]',
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Unfused version would build [2,4] AND [4,8] (2 extra lists!). Fused loop runs in 1 pass.',
      },
      {
        step: 1,
        expression: 'x = 1: even(1) = False -> skip  (acc = 0)',
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Element 1 stays in a CPU register and is discarded immediately.',
      },
      {
        step: 2,
        expression: 'x = 2: even(2) = True -> 2*2=4 -> acc = 0 + 4 = 4',
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'filter, map, and fold run back-to-back on x = 2 with zero allocation.',
      },
      {
        step: 3,
        expression: 'x = 3: even(3) = False -> skip  (acc = 4)',
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'No cons cell allocated for skipped elements.',
      },
      {
        step: 4,
        expression: 'x = 4: even(4) = True -> 4*2=8 -> acc = 4 + 8 = 12',
        stackDepth: 1,
        heapThunks: 0,
        intermediateLists: 0,
        note: 'Single pass complete: final sum = 12, 0 intermediate lists!',
      },
    ],
  },
};

const TONE_COLOR = {
  accent: 'var(--accent)',
  danger: 'var(--danger)',
  ok: 'var(--ok)',
  purple: 'var(--purple)',
} as const;

export function FoldrFoldlFusionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [kind, setKind] = useState<FoldKind>('foldr');
  const [stepIdx, setStepIdx] = useState(0);
  const [nScale, setNScale] = useState<number>(100000);
  const panelRef = useRef<HTMLDivElement>(null);

  const trace = TRACES[kind];
  const clamped = Math.min(stepIdx, trace.frames.length - 1);
  const frame = trace.frames[clamped];

  useEffect(() => {
    if (!panelRef.current || reducedMotion) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0.5, y: 6 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [kind, clamped, reducedMotion]);

  const projected = useMemo(() => {
    if (kind === 'foldr') {
      return {
        stack: `${(nScale * 48 / 1024 / 1024).toFixed(1)} MB (${nScale.toLocaleString()} frames)`,
        thunks: '0 MB',
        status: nScale >= 100000 ? 'Stack overflow risk on 8 MB default stack!' : 'Fits in stack',
        tone: nScale >= 100000 ? 'var(--danger)' : 'var(--ok)',
      };
    }
    if (kind === 'foldl') {
      return {
        stack: `${(nScale * 32 / 1024 / 1024).toFixed(1)} MB on final force`,
        thunks: `${(nScale * 40 / 1024 / 1024).toFixed(1)} MB heap thunks`,
        status: nScale >= 100000 ? 'Heap thunk cliff + stack overflow on force!' : 'Hidden thunk chain',
        tone: 'var(--danger)',
      };
    }
    if (kind === 'foldlStrict') {
      return {
        stack: '48 B (1 frame, TCO)',
        thunks: '0 B',
        status: 'Safe at any list length (constant space)',
        tone: 'var(--ok)',
      };
    }
    return {
      stack: '48 B (1 frame, fused loop)',
      thunks: '0 B (0 intermediate lists)',
      status: 'Optimal cache locality & zero allocation',
      tone: 'var(--purple)',
    };
  }, [kind, nScale]);

  return (
    <CustomLab
      title="foldr vs. foldl vs. foldl' & Fusion Cost Simulator"
      badge="Interactive Trace"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" onClick={() => setStepIdx(0)}>
            <RotateCcw size={13} /> Reset
          </button>
          <button
            type="button"
            className="step-btn primary"
            disabled={clamped >= trace.frames.length - 1}
            onClick={() => setStepIdx((i) => Math.min(trace.frames.length - 1, i + 1))}
          >
            <Play size={13} /> Next Step
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div className="step-pills" style={{ margin: 0 }}>
          {(Object.keys(TRACES) as FoldKind[]).map((k) => (
            <button
              key={k}
              type="button"
              className={`step-pill ${kind === k ? 'active' : ''}`}
              onClick={() => {
                setKind(k);
                setStepIdx(0);
              }}
            >
              {TRACES[k].label}
            </button>
          ))}
        </div>

        <div
          ref={panelRef}
          className="panel-box"
          style={{
            borderColor: TONE_COLOR[trace.tone],
            background: 'var(--bg-elevated)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
            <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: TONE_COLOR[trace.tone] }}>
              {trace.label.toUpperCase()} · STEP {clamped + 1} / {trace.frames.length}
            </span>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              Input: [{INPUT_LIST.join(', ')}]
            </span>
          </div>

          <div
            className="mono"
            style={{
              fontSize: '0.96rem',
              fontWeight: 700,
              padding: '0.55rem 0.7rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              overflowX: 'auto',
            }}
          >
            {frame.expression}
          </div>

          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            {frame.note}
          </div>

          <div className="lab-grid-3" style={{ gap: '0.6rem', marginTop: '0.65rem' }}>
            <div style={{ padding: '0.45rem 0.6rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', minWidth: 0 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Layers size={12} /> Stack Depth
              </div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '0.92rem', color: frame.stackDepth > 2 ? 'var(--danger)' : 'var(--ok)' }}>
                {frame.stackDepth} frame{frame.stackDepth === 1 ? '' : 's'}
              </div>
            </div>
            <div style={{ padding: '0.45rem 0.6rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', minWidth: 0 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Flame size={12} /> Heap Thunks
              </div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '0.92rem', color: frame.heapThunks > 0 ? 'var(--danger)' : 'var(--ok)' }}>
                {frame.heapThunks}
              </div>
            </div>
            <div style={{ padding: '0.45rem 0.6rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', minWidth: 0 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Zap size={12} /> Temp Lists
              </div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--ok)' }}>
                {frame.intermediateLists}
              </div>
            </div>
          </div>
        </div>

        <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>
              Scale Projection — List Size N:
            </span>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {[1000, 100000, 1000000].map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`step-btn ${nScale === val ? 'active' : ''}`}
                  onClick={() => setNScale(val)}
                >
                  N = {val >= 1000000 ? '1M' : `${val / 1000}k`}
                </button>
              ))}
            </div>
          </div>

          <div className="lab-grid-2" style={{ gap: '0.6rem', fontSize: '0.8rem' }}>
            <div style={{ minWidth: 0 }}>
              <span style={{ color: 'var(--text-muted)' }}>Projected Stack:</span>{' '}
              <span className="mono" style={{ fontWeight: 600 }}>{projected.stack}</span>
              <br />
              <span style={{ color: 'var(--text-muted)' }}>Projected Thunks:</span>{' '}
              <span className="mono" style={{ fontWeight: 600 }}>{projected.thunks}</span>
            </div>
            <div style={{ minWidth: 0, display: 'flex', alignItems: 'center', gap: '0.4rem', color: projected.tone, fontWeight: 600 }}>
              <CheckCircle2 size={14} style={{ flexShrink: 0 }} />
              <span>{projected.status}</span>
            </div>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
            Space complexity: <span className="mono">{trace.spaceBigO}</span> · Infinite lists: <strong>{trace.handlesInfinite}</strong>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
