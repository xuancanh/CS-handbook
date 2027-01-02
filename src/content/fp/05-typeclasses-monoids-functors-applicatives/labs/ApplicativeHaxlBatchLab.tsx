import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Zap, Clock, Layers, CheckCircle2, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Strategy = 'monadic' | 'applicative';

interface QueryNode {
  id: string;
  label: string;
  service: string;
  latencyMs: number;
}

const REQUEST_FIELDS: QueryNode[] = [
  { id: 'u1', label: 'getUser(101)', service: 'UserDB', latencyMs: 18 },
  { id: 'u2', label: 'getUser(204)', service: 'UserDB', latencyMs: 18 },
  { id: 'u3', label: 'getUser(101)  [dup!]', service: 'UserDB', latencyMs: 18 },
  { id: 'p1', label: 'getPrefs(101)', service: 'PrefsSvc', latencyMs: 22 },
  { id: 'f1', label: 'getFlags(org7)', service: 'FlagSvc', latencyMs: 12 },
];

export function ApplicativeHaxlBatchLab() {
  const { reducedMotion } = useSlidePlayback();
  const [strategy, setStrategy] = useState<Strategy>('monadic');
  const [round, setRound] = useState<number>(0);
  const [dedupEnabled, setDedupEnabled] = useState<boolean>(true);
  const cardRef = useRef<HTMLDivElement>(null);

  const uniqueRequests = dedupEnabled
    ? REQUEST_FIELDS.filter((q) => q.id !== 'u3')
    : REQUEST_FIELDS;

  const monadicTotalMs = REQUEST_FIELDS.reduce((s, q) => s + q.latencyMs, 0);
  const monadicRoundTrips = REQUEST_FIELDS.length;

  const applicativeRounds = 1;
  const applicativeTotalMs = Math.max(...uniqueRequests.map((q) => q.latencyMs));
  const userBatchCount = uniqueRequests.filter((q) => q.service === 'UserDB').length;

  useEffect(() => {
    if (!cardRef.current || reducedMotion) return;
    gsap.fromTo(cardRef.current, { opacity: 0.5, y: 5 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' });
  }, [strategy, round, dedupEnabled, reducedMotion]);

  const speedup = (monadicTotalMs / applicativeTotalMs).toFixed(1);

  return (
    <CustomLab
      title="Applicative Static Batching Simulator (Meta Haxl Style)"
      badge="Interactive Scheduler"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="step-btn"
            onClick={() => setDedupEnabled((v) => !v)}
          >
            Dedup Cache: {dedupEnabled ? 'ON' : 'OFF'}
          </button>
          <button type="button" className="step-btn" onClick={() => setRound(0)}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            className={`step-btn ${strategy === 'monadic' ? 'active' : ''}`}
            onClick={() => {
              setStrategy('monadic');
              setRound(0);
            }}
          >
            <Clock size={13} /> Sequential (Monad &gt;&gt;=)
          </button>
          <button
            type="button"
            className={`step-btn ${strategy === 'applicative' ? 'active' : ''}`}
            onClick={() => {
              setStrategy('applicative');
              setRound(0);
            }}
          >
            <Zap size={13} /> Batched (Applicative &lt;*&gt;)
          </button>
          <button
            type="button"
            className="step-btn primary"
            onClick={() => setRound((r) => r + 1)}
          >
            Simulate Run #{round + 1}
          </button>
        </div>

        <div ref={cardRef} className="panel-box" style={{ background: 'var(--bg-elevated)', borderColor: strategy === 'applicative' ? 'var(--ok-border)' : 'var(--danger-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: strategy === 'applicative' ? 'var(--ok)' : 'var(--danger)' }}>
              {strategy === 'applicative'
                ? `APPLICATIVE (liftA5): ALL ${uniqueRequests.length} INDEPENDENT FETCHES INSPECTED STATICALLY`
                : `MONADIC (>>=): EACH FETCH BLOCKS DISCOVERY OF THE NEXT`}
            </span>
          </div>

          {strategy === 'monadic' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {REQUEST_FIELDS.map((q, idx) => {
                const startMs = REQUEST_FIELDS.slice(0, idx).reduce((s, x) => s + x.latencyMs, 0);
                const leftPct = (startMs / monadicTotalMs) * 100;
                const widthPct = (q.latencyMs / monadicTotalMs) * 100;
                return (
                  <div key={q.id} style={{ display: 'grid', gridTemplateColumns: '165px 1fr 56px', gap: '0.5rem', alignItems: 'center' }}>
                    <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text)' }}>{q.label}</span>
                    <div style={{ height: 18, background: 'var(--bg-subtle)', borderRadius: 4, position: 'relative', overflow: 'hidden' }}>
                      <div
                        style={{
                          position: 'absolute',
                          left: `${leftPct}%`,
                          width: `${Math.max(4, widthPct)}%`,
                          top: 0,
                          bottom: 0,
                          background: q.id === 'u3' ? 'var(--danger)' : 'var(--warn)',
                          borderRadius: 4,
                        }}
                      />
                    </div>
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'right' }}>{q.latencyMs}ms</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '165px 1fr 56px', gap: '0.5rem', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ok)' }}>
                  UserDB batch ({userBatchCount} keys)
                </span>
                <div style={{ height: 20, background: 'var(--bg-subtle)', borderRadius: 4, position: 'relative' }}>
                  <div style={{ width: `${(18 / monadicTotalMs) * 100}%`, height: '100%', background: 'var(--ok)', borderRadius: 4 }} />
                </div>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ok)', textAlign: 'right' }}>18ms</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '165px 1fr 56px', gap: '0.5rem', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent)' }}>
                  PrefsSvc (1 key)
                </span>
                <div style={{ height: 20, background: 'var(--bg-subtle)', borderRadius: 4, position: 'relative' }}>
                  <div style={{ width: `${(22 / monadicTotalMs) * 100}%`, height: '100%', background: 'var(--accent)', borderRadius: 4 }} />
                </div>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)', textAlign: 'right' }}>22ms</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '165px 1fr 56px', gap: '0.5rem', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--purple)' }}>
                  FlagSvc (1 key)
                </span>
                <div style={{ height: 20, background: 'var(--bg-subtle)', borderRadius: 4, position: 'relative' }}>
                  <div style={{ width: `${(12 / monadicTotalMs) * 100}%`, height: '100%', background: 'var(--purple)', borderRadius: 4 }} />
                </div>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--purple)', textAlign: 'right' }}>12ms</span>
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                <CheckCircle2 size={13} style={{ display: 'inline', color: 'var(--ok)', marginRight: 4, verticalAlign: 'middle' }} />
                All 3 services run concurrently in Round 1! {dedupEnabled ? 'Duplicate getUser(101) deduplicated from the per-request Haxl cache.' : 'Turn Dedup ON to coalesce duplicate getUser(101).'}
              </div>
            </div>
          )}
        </div>

        <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
          <div className="panel-box" style={{ minWidth: 0, background: 'var(--bg-subtle)' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Clock size={12} /> Total Latency
            </div>
            <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: strategy === 'applicative' ? 'var(--ok)' : 'var(--danger)' }}>
              {strategy === 'applicative' ? `${applicativeTotalMs} ms` : `${monadicTotalMs} ms`}
            </div>
          </div>
          <div className="panel-box" style={{ minWidth: 0, background: 'var(--bg-subtle)' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Layers size={12} /> Network Rounds
            </div>
            <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: strategy === 'applicative' ? 'var(--ok)' : 'var(--danger)' }}>
              {strategy === 'applicative' ? `${applicativeRounds} round (batched)` : `${monadicRoundTrips} serial rounds`}
            </div>
          </div>
          <div className="panel-box" style={{ minWidth: 0, background: 'var(--bg-subtle)' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Speedup vs. Serial</div>
            <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent)' }}>
              {strategy === 'applicative' ? `${speedup}× faster` : '1.0× (baseline)'}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
