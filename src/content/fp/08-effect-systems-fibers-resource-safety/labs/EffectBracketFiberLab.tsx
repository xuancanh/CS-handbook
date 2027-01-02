import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ShieldCheck, AlertTriangle, Zap, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Scenario = 'success' | 'error' | 'cancel';
type Mode = 'bracket' | 'backpressure';

interface TimelineRow {
  step: string;
  phase: 'acquire' | 'use' | 'release';
  mask: 'Uninterruptible' | 'Interruptible';
  detail: string;
  tone: 'ok' | 'warn' | 'danger' | 'accent';
}

function buildTrace(scenario: Scenario, useBracket: boolean): TimelineRow[] {
  const rows: TimelineRow[] = [
    {
      step: '1. Fiber A acquires DB socket',
      phase: 'acquire',
      mask: useBracket ? 'Uninterruptible' : 'Interruptible',
      detail: useBracket
        ? 'Cancel signals are deferred until acquire returns a live handle.'
        : 'Unsafe gap! A cancel signal here can leak the socket before finally registers.',
      tone: useBracket ? 'ok' : 'warn',
    },
  ];

  if (scenario === 'success') {
    rows.push({
      step: '2. use(conn) queries rows',
      phase: 'use',
      mask: 'Interruptible',
      detail: 'Normal work runs interruptibly so callers can cancel slow queries.',
      tone: 'accent',
    });
    rows.push({
      step: '3. release(conn, Completed)',
      phase: 'release',
      mask: 'Uninterruptible',
      detail: 'Socket returned to pool cleanly. Leaked handles: 0.',
      tone: 'ok',
    });
  } else if (scenario === 'error') {
    rows.push({
      step: '2. use(conn) raises QueryTimeout',
      phase: 'use',
      mask: 'Interruptible',
      detail: 'Failure unwinds to the enclosing Bracket/Scope finalizer.',
      tone: 'danger',
    });
    rows.push({
      step: '3. release(conn, Errored)',
      phase: 'release',
      mask: 'Uninterruptible',
      detail: 'Cleanup still executes masked even after failure; error is re-raised afterwards.',
      tone: 'ok',
    });
  } else {
    rows.push({
      step: '2. race() cancels Fiber A mid-query',
      phase: 'use',
      mask: 'Interruptible',
      detail: useBracket
        ? 'Interruption triggers Bracket exit handler with ExitCase.Canceled.'
        : 'Without masked release, cancellation aborts straight past naive cleanup!',
      tone: useBracket ? 'warn' : 'danger',
    });
    rows.push({
      step: useBracket ? '3. release(conn, Canceled)' : '3. SOCKET LEAKED',
      phase: 'release',
      mask: useBracket ? 'Uninterruptible' : 'Interruptible',
      detail: useBracket
        ? 'Finalizer completes without being cut off, then Fiber A signals Canceled.'
        : 'File descriptor stays open until GC/process exit — classic production exhaustion.',
      tone: useBracket ? 'ok' : 'danger',
    });
  }

  return rows;
}

export function EffectBracketFiberLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<Mode>('bracket');
  const [scenario, setScenario] = useState<Scenario>('cancel');
  const [useBracket, setUseBracket] = useState<boolean>(true);
  const [producerRate, setProducerRate] = useState<number>(80);
  const [consumerRate, setConsumerRate] = useState<number>(30);
  const [chunkSize, setChunkSize] = useState<number>(4);
  const panelRef = useRef<HTMLDivElement>(null);

  const trace = buildTrace(scenario, useBracket);
  const effectivePullRate = Math.min(producerRate, consumerRate);
  const droppedOrBuffered = Math.max(0, producerRate - consumerRate);

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current.children,
      { opacity: 0.35, y: 5 },
      { opacity: 1, y: 0, duration: 0.2, stagger: 0.04, ease: 'power2.out', clearProps: 'transform' }
    );
  }, [mode, scenario, useBracket, producerRate, consumerRate, chunkSize, reducedMotion]);

  return (
    <CustomLab
      title="Effect Bracket, Cancellation & Backpressure Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className={`step-btn ${mode === 'bracket' ? 'active' : ''}`}
            onClick={() => setMode('bracket')}
          >
            Bracket &amp; Fibers
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'backpressure' ? 'active' : ''}`}
            onClick={() => setMode('backpressure')}
          >
            FS2 Pull Backpressure
          </button>
        </div>
      }
    >
      <div style={{ padding: 14, display: 'grid', gap: 12 }}>
        {mode === 'bracket' && (
          <>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              {(['success', 'error', 'cancel'] as Scenario[]).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  className={`step-btn ${scenario === sc ? 'active' : ''}`}
                  onClick={() => setScenario(sc)}
                >
                  <Zap size={12} /> {sc === 'success' ? 'Normal Exit' : sc === 'error' ? 'Error in use()' : 'Race Cancel'}
                </button>
              ))}
              <button
                type="button"
                className={`step-btn ${useBracket ? 'active' : ''}`}
                onClick={() => setUseBracket((v) => !v)}
              >
                {useBracket ? 'Protected: Bracket / Scope' : 'Unsafe: try / finally'}
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => { setScenario('cancel'); setUseBracket(true); }}
              >
                <RotateCcw size={12} /> Reset
              </button>
            </div>

            <div ref={panelRef} style={{ display: 'grid', gap: 8 }}>
              {trace.map((row) => (
                <div
                  key={row.step}
                  style={{
                    border: `1px solid var(--${row.tone}-border)`,
                    background: `var(--${row.tone}-soft)`,
                    borderRadius: 8,
                    padding: '9px 12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 10,
                    alignItems: 'center',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text)' }}>{row.step}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{row.detail}</div>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: 999,
                      border: '1px solid var(--border-strong)',
                      background: 'var(--bg-elevated)',
                      color: row.mask === 'Uninterruptible' ? 'var(--ok)' : 'var(--warn)',
                    }}
                  >
                    {row.mask}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, color: scenario === 'cancel' && !useBracket ? 'var(--danger)' : 'var(--ok)' }}>
              {scenario === 'cancel' && !useBracket ? <AlertTriangle size={14} /> : <ShieldCheck size={14} />}
              <span>
                {scenario === 'cancel' && !useBracket
                  ? 'Verdict: Resource leaked under async fiber cancellation!'
                  : 'Verdict: Finalizer guaranteed to execute exactly once (masked).'}
              </span>
            </div>
          </>
        )}

        {mode === 'backpressure' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
              <label style={{ fontSize: 12, color: 'var(--text-secondary)', minWidth: 0 }}>
                Source capacity: <strong style={{ fontFamily: 'var(--font-mono)' }}>{producerRate}/s</strong>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={producerRate}
                  onChange={(e) => setProducerRate(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </label>
              <label style={{ fontSize: 12, color: 'var(--text-secondary)', minWidth: 0 }}>
                Sink demand: <strong style={{ fontFamily: 'var(--font-mono)' }}>{consumerRate}/s</strong>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={consumerRate}
                  onChange={(e) => setConsumerRate(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </label>
              <label style={{ fontSize: 12, color: 'var(--text-secondary)', minWidth: 0 }}>
                Chunk size: <strong style={{ fontFamily: 'var(--font-mono)' }}>{chunkSize}</strong>
                <input
                  type="range"
                  min={1}
                  max={16}
                  value={chunkSize}
                  onChange={(e) => setChunkSize(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </label>
            </div>

            <div ref={panelRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <div style={{ border: '1px solid var(--ok-border)', background: 'var(--ok-soft)', borderRadius: 8, padding: 10, minWidth: 0 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ok)' }}>Pull Stream (FS2) — Bounded</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, marginTop: 4 }}>
                  {effectivePullRate} items/s pulled ({Math.ceil(effectivePullRate / chunkSize)} chunks/s)
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Upstream pauses naturally because nobody pulls more than {consumerRate}/s. Heap usage stays O(chunkSize).
                </div>
              </div>
              <div style={{ border: `1px solid ${droppedOrBuffered > 0 ? 'var(--danger-border)' : 'var(--border)'}`, background: droppedOrBuffered > 0 ? 'var(--danger-soft)' : 'var(--bg-subtle)', borderRadius: 8, padding: 10, minWidth: 0 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: droppedOrBuffered > 0 ? 'var(--danger)' : 'var(--text-muted)' }}>
                  Unbounded Push Stream
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, marginTop: 4 }}>
                  +{droppedOrBuffered} items/s accumulating
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                  {droppedOrBuffered > 0
                    ? `Without backpressure, memory grows without bound at ${droppedOrBuffered} items/s until OOM.`
                    : 'Sink keeps up right now, so queue stays near zero.'}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
