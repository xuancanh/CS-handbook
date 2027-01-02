import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, CheckCircle2, Layers, Link2, Play, RotateCcw, Share2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'stack' | 'passing' | 'closure';

interface StackFrame {
  fn: string;
  arg: string;
  local: string;
  retAddr: string;
  bytes: number;
  note: string;
}

interface TraceEvent {
  frames: StackFrame[];
  event: string;
  overflow?: boolean;
}

function buildFactTrace(n: number): TraceEvent[] {
  const events: TraceEvent[] = [{ frames: [], event: `Program enters main(), prepares to call fact(${n}).` }];
  const stack: StackFrame[] = [
    { fn: 'main', arg: '—', local: 'res = ?', retAddr: 'exit', bytes: 48, note: 'Caller frame' },
  ];
  events.push({ frames: [...stack], event: `Pushed main() frame.` });
  for (let k = n; k >= 1; k--) {
    stack.push({
      fn: 'fact',
      arg: `n=${k}`,
      local: k === 1 ? 'ret 1' : `wait fact(${k - 1})`,
      retAddr: k === n ? 'main+0x14' : 'fact+0x28',
      bytes: 64,
      note: k === 1 ? 'Base case!' : 'Recursive call',
    });
    events.push({
      frames: [...stack],
      event: `Called fact(${k}): SP moves down 64 B → depth ${stack.length}.`,
    });
  }
  let acc = 1;
  for (let k = 1; k <= n; k++) {
    acc *= k;
    const popped = stack.pop();
    if (popped && stack.length > 0) {
      stack[stack.length - 1] = {
        ...stack[stack.length - 1],
        local: stack[stack.length - 1].fn === 'main' ? `res = ${acc}` : `got ${acc}`,
      };
    }
    events.push({
      frames: [...stack],
      event: `fact(${k}) returned ${acc}: popped frame, SP moves up 64 B.`,
    });
  }
  return events;
}

function buildOverflowTrace(): TraceEvent[] {
  const limitFrames = 6;
  const events: TraceEvent[] = [];
  const stack: StackFrame[] = [{ fn: 'main', arg: '—', local: '—', retAddr: 'exit', bytes: 48, note: 'Entry' }];
  for (let i = 1; i <= limitFrames + 1; i++) {
    stack.push({
      fn: 'inf_recurse',
      arg: `depth=${i}`,
      local: 'buf[1024]',
      retAddr: 'inf+0x18',
      bytes: 1088,
      note: i > limitFrames ? 'GUARD PAGE HIT!' : 'Missing base case',
    });
    events.push({
      frames: [...stack],
      overflow: i > limitFrames,
      event:
        i > limitFrames
          ? 'STACK OVERFLOW! Frame crossed into PROT_NONE guard page → SIGSEGV.'
          : `Unbounded call #${i}: consumed ${stack.reduce((s, f) => s + f.bytes, 0)} B.`,
    });
  }
  return events;
}

export function CallStackClosureLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('stack');
  const stageRef = useRef<HTMLDivElement>(null);

  // Stack tab
  const [scenario, setScenario] = useState<'fact' | 'overflow'>('fact');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const trace = useMemo(
    () => (scenario === 'fact' ? buildFactTrace(4) : buildOverflowTrace()),
    [scenario]
  );
  const cur = trace[Math.min(stepIdx, trace.length - 1)] ?? trace[0];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [scenario]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= trace.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStepIdx((s) => s + 1), reducedMotion ? 220 : 650);
    return () => window.clearTimeout(id);
  }, [playing, stepIdx, trace.length, reducedMotion]);

  // Passing semantics tab
  const [passMode, setPassMode] = useState<'value' | 'ref' | 'sharing'>('sharing');
  const [ranOp, setRanOp] = useState<'none' | 'mutate' | 'reassign'>('none');

  const passState = useMemo(() => {
    if (ranOp === 'none') {
      return { caller: '[1, 2]', param: '[1, 2]', note: 'Before calling fn(xs): choose mutate or reassign to compare.' };
    }
    if (ranOp === 'mutate') {
      if (passMode === 'value') {
        return { caller: '[1, 2]', param: '[1, 2, 99]', note: 'By Value (deep struct copy): callee mutated its private copy; caller stays [1, 2].' };
      }
      if (passMode === 'ref') {
        return { caller: '[1, 2, 99]', param: '[1, 2, 99] (alias)', note: 'By Reference: callee shares the caller variable slot directly, so caller sees [1, 2, 99].' };
      }
      return { caller: '[1, 2, 99]', param: '[1, 2, 99] (same obj)', note: 'By Sharing (Python/JS/Java): both slots point to the same heap list, so mutation IS visible to caller!' };
    }
    // reassign
    if (passMode === 'value') {
      return { caller: '[1, 2]', param: '[9]', note: 'By Value: reassigning param only overwrites the local copy; caller stays [1, 2].' };
    }
    if (passMode === 'ref') {
      return { caller: '[9]', param: '[9] (alias)', note: 'By Reference (C++ T& / C# ref): reassigning param rebinds the CALLER’s variable to [9]!' };
    }
    return { caller: '[1, 2]', param: '[9] (rebound local)', note: 'By Sharing (Python/JS/Java): reassigning param only points the local slot to a new list; caller STILL holds [1, 2]!' };
  }, [passMode, ranOp]);

  // Closure tab
  const [captureMode, setCaptureMode] = useState<'var' | 'let'>('var');
  const [calledIdx, setCalledIdx] = useState<number | null>(null);

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.72, y: 5 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out', overwrite: 'auto' }
    );
  }, [tab, reducedMotion]);

  const totalBytes = cur.frames.reduce((s, f) => s + f.bytes, 0);

  return (
    <CustomLab
      title="Call Stack, Passing Semantics & Closure Capture Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setScenario('fact');
            setStepIdx(0);
            setPlaying(false);
            setPassMode('sharing');
            setRanOp('none');
            setCaptureMode('var');
            setCalledIdx(null);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="step-pills">
        <button type="button" className={`step-pill ${tab === 'stack' ? 'active' : ''}`} onClick={() => setTab('stack')}>
          <Layers size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
          1. Call Stack Frames
        </button>
        <button type="button" className={`step-pill ${tab === 'passing' ? 'active' : ''}`} onClick={() => setTab('passing')}>
          <Share2 size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
          2. Value vs. Ref vs. Sharing
        </button>
        <button type="button" className={`step-pill ${tab === 'closure' ? 'active' : ''}`} onClick={() => setTab('closure')}>
          <Link2 size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
          3. Closure Loop Trap
        </button>
      </div>

      <div ref={stageRef}>
        {tab === 'stack' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={`lab-banner ${cur.overflow ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', fontWeight: 650 }}>
                {cur.overflow ? (
                  <AlertTriangle size={15} style={{ color: 'var(--danger)' }} />
                ) : (
                  <CheckCircle2 size={15} style={{ color: 'var(--ok)' }} />
                )}
                <span>{cur.event}</span>
              </div>
              <div className="prim-controls">
                <button type="button" className={`step-btn ${scenario === 'fact' ? 'active' : ''}`} onClick={() => setScenario('fact')}>
                  fact(4)
                </button>
                <button type="button" className={`step-btn ${scenario === 'overflow' ? 'danger-active' : ''}`} onClick={() => setScenario('overflow')}>
                  Stack Overflow
                </button>
                <button type="button" className="step-btn" onClick={() => setPlaying((p) => !p)}>
                  <Play size={13} /> {playing ? 'Pause' : 'Play'}
                </button>
                <button type="button" className="step-btn" disabled={stepIdx === 0} onClick={() => setStepIdx((s) => Math.max(0, s - 1))}>
                  Prev
                </button>
                <button type="button" className="step-btn primary" disabled={stepIdx >= trace.length - 1} onClick={() => setStepIdx((s) => Math.min(trace.length - 1, s + 1))}>
                  Next
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <p className="panel-box-title">Active Stack (High Addr Top → Low Addr Bottom)</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', minHeight: 200 }}>
                  {cur.frames.length === 0 ? (
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Stack empty — ready to start.</div>
                  ) : (
                    cur.frames.map((f, i) => {
                      const isTop = i === cur.frames.length - 1;
                      const isFault = cur.overflow && isTop;
                      return (
                        <div
                          key={`${f.fn}-${i}`}
                          style={{
                            padding: '0.45rem 0.65rem',
                            borderRadius: 6,
                            border: `1.5px solid ${isFault ? 'var(--danger)' : isTop ? 'var(--accent)' : 'var(--border-strong)'}`,
                            background: isFault ? 'var(--danger-soft)' : isTop ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.8rem',
                          }}
                        >
                          <span className="mono" style={{ fontWeight: 700 }}>
                            {f.fn}({f.arg}) {isTop ? '← SP' : ''}
                          </span>
                          <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                            {f.local} · {f.bytes}B
                          </span>
                        </div>
                      );
                    })
                  )}
                  <div
                    style={{
                      marginTop: 'auto',
                      padding: '0.3rem 0.6rem',
                      borderRadius: 5,
                      border: '1px dashed var(--danger-border)',
                      background: cur.overflow ? 'var(--danger-soft)' : 'transparent',
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--danger)',
                      textAlign: 'center',
                    }}
                  >
                    PROT_NONE Guard Page (triggers SIGSEGV on touch)
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <p className="panel-box-title">Frame Telemetry</p>
                <div className="kv-list">
                  <div className="kv-row"><span>Step</span><strong className="mono">{stepIdx + 1} / {trace.length}</strong></div>
                  <div className="kv-row"><span>Call depth</span><strong className="mono">{cur.frames.length} frames</strong></div>
                  <div className="kv-row"><span>Stack bytes used</span><strong className="mono">{totalBytes} B</strong></div>
                  <div className="kv-row">
                    <span>Top return address</span>
                    <strong className="mono">{cur.frames[cur.frames.length - 1]?.retAddr ?? '—'}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Status</span>
                    <strong style={{ color: cur.overflow ? 'var(--danger)' : 'var(--ok)' }}>
                      {cur.overflow ? 'SIGSEGV (Overflow)' : 'Healthy'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'passing' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="prim-controls">
              {(['value', 'ref', 'sharing'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${passMode === m ? 'active' : ''}`}
                  onClick={() => {
                    setPassMode(m);
                    setRanOp('none');
                  }}
                >
                  {m === 'value' ? 'Pass by Value' : m === 'ref' ? 'Pass by Reference' : 'Pass by Sharing (Py/JS/Java)'}
                </button>
              ))}
              <button type="button" className="step-btn primary" onClick={() => setRanOp('mutate')}>
                Run xs.push(99)
              </button>
              <button type="button" className="step-btn primary" onClick={() => setRanOp('reassign')}>
                Run xs = [9]
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <p className="panel-box-title">Caller Frame: items</p>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)' }}>
                  items = {passState.caller}
                </div>
              </div>
              <div className="panel-box">
                <p className="panel-box-title">Callee Frame: param xs</p>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--purple)' }}>
                  xs = {passState.param}
                </div>
              </div>
            </div>
            <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.84rem' }}>
              {passState.note}
            </div>
          </div>
        )}

        {tab === 'closure' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${captureMode === 'var' ? 'danger-active' : ''}`}
                onClick={() => {
                  setCaptureMode('var');
                  setCalledIdx(null);
                }}
              >
                Shared cell (JS var / Python loop)
              </button>
              <button
                type="button"
                className={`step-btn ${captureMode === 'let' ? 'active' : ''}`}
                onClick={() => {
                  setCaptureMode('let');
                  setCalledIdx(null);
                }}
              >
                Per-iteration binding (JS let / default arg)
              </button>
            </div>

            <div className="mono" style={{ padding: '0.55rem 0.75rem', borderRadius: 6, background: 'var(--bg-code)', border: '1px solid var(--border)', fontSize: '0.8rem' }}>
              for ({captureMode} i = 0; i &lt; 3; i++) fns.push(() =&gt; i);
            </div>

            <div className="lab-grid-3">
              {[0, 1, 2].map((i) => {
                const returned = captureMode === 'var' ? 3 : i;
                const isCalled = calledIdx === i;
                return (
                  <button
                    key={i}
                    type="button"
                    className="panel-box"
                    style={{
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderColor: isCalled ? (captureMode === 'var' ? 'var(--danger)' : 'var(--ok)') : undefined,
                      background: isCalled ? (captureMode === 'var' ? 'var(--danger-soft)' : 'var(--ok-soft)') : undefined,
                    }}
                    onClick={() => setCalledIdx(i)}
                  >
                    <p className="panel-box-title">Call fns[{i}]()</p>
                    <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                      returns {returned}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      {captureMode === 'var' ? 'Points to shared cell i (now 3!)' : `Captures own cell i=${i}`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
