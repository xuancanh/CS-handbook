import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Database, GitMerge, RotateCcw, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'hyrum' | 'nplusone';

interface ApiChange {
  id: string;
  label: string;
  semverLook: string;
  sourceCompat: string;
  binaryCompat: string;
  behavioralBreak: string;
  risk: 'low' | 'medium' | 'high';
  mitigation: string;
}

const API_CHANGES: ApiChange[] = [
  {
    id: 'enum-variant',
    label: 'Add variant to public Enum',
    semverLook: 'MINOR (looks additive)',
    sourceCompat: 'BREAKS exhaustive match/switch',
    binaryCompat: 'Safe unless serialized by ordinal',
    behavioralBreak: 'Downstream switch default throws IllegalStateException',
    risk: 'high',
    mitigation: 'Use Rust #[non_exhaustive], Java sealed + planned default, or extensible string-backed value class.',
  },
  {
    id: 'map-order',
    label: 'Switch HashMap → faster hash seed',
    semverLook: 'PATCH (internal optimization)',
    sourceCompat: '100% compatible',
    binaryCompat: '100% compatible',
    behavioralBreak: '21% of callers depended on accidental iteration order in tests & diffs (Hyrum’s Law)!',
    risk: 'high',
    mitigation: 'Document unordered contracts explicitly or preserve insertion order (LinkedHashMap) on public APIs.',
  },
  {
    id: 'interface-default',
    label: 'Add default method to interface',
    semverLook: 'MINOR',
    sourceCompat: 'Risk of signature clash with implementers',
    binaryCompat: 'Safe if no conflict',
    behavioralBreak: 'Overridden equals/toString assumptions or unimplemented delegate wrappers skip the new hook',
    risk: 'medium',
    mitigation: 'Prefer sealed/abstract base classes or versioned SPI interfaces for callbacks.',
  },
  {
    id: 'optional-builder',
    label: 'Add optional field to Builder/Options',
    semverLook: 'MINOR (strictly additive)',
    sourceCompat: '100% compatible',
    binaryCompat: '100% compatible',
    behavioralBreak: 'Lowest risk when default preserves prior behavior exactly',
    risk: 'low',
    mitigation: 'Standard pattern in Stripe, AWS SDK v2, gRPC, and Go functional options.',
  },
];

type FetchStrategy = 'nplus1' | 'batch' | 'join';

export function HyrumSeamRefactorLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('hyrum');
  const [selectedChangeId, setSelectedChangeId] = useState(API_CHANGES[0].id);
  const [ordersN, setOrdersN] = useState(120);
  const [strategy, setStrategy] = useState<FetchStrategy>('nplus1');
  const [rttMs, setRttMs] = useState(1.2);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    gsap.fromTo(ref.current, { opacity: 0.78, y: 4 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' });
  }, [mode, selectedChangeId, strategy, reducedMotion]);

  const change = API_CHANGES.find((c) => c.id === selectedChangeId) ?? API_CHANGES[0];

  const queries =
    strategy === 'nplus1'
      ? 1 + ordersN
      : strategy === 'batch'
      ? 2
      : 1;
  const totalMs =
    strategy === 'nplus1'
      ? +(queries * rttMs + ordersN * 0.08).toFixed(1)
      : strategy === 'batch'
      ? +(2 * rttMs + ordersN * 0.05).toFixed(1)
      : +(rttMs + ordersN * 0.14).toFixed(1);
  const payloadNote =
    strategy === 'nplus1'
      ? 'Severe round-trip cliff (latency grows linearly with N).'
      : strategy === 'batch'
      ? '2 queries total: SELECT orders + SELECT items WHERE order_id IN (...). Zero Cartesian duplication.'
      : '1 query total, but watch for Cartesian row explosion when joining 2+ has-many collections.';

  const actions = (
    <>
      <button
        type="button"
        className={`step-btn ${mode === 'hyrum' ? 'active' : ''}`}
        onClick={() => setMode('hyrum')}
      >
        <GitMerge size={13} /> Hyrum’s Law Matrix
      </button>
      <button
        type="button"
        className={`step-btn ${mode === 'nplusone' ? 'active' : ''}`}
        onClick={() => setMode('nplusone')}
      >
        <Database size={13} /> ORM N+1 Cliff
      </button>
      <button
        type="button"
        className="step-btn"
        onClick={() => {
          setSelectedChangeId(API_CHANGES[0].id);
          setOrdersN(120);
          setStrategy('nplus1');
          setRttMs(1.2);
        }}
      >
        <RotateCcw size={13} /> Reset
      </button>
    </>
  );

  return (
    <CustomLab title="Hyrum’s Law & ORM N+1 Cliff Simulator" badge="Interactive Lab" actions={actions}>
      <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {mode === 'hyrum' ? (
          <>
            <div className="step-pills">
              {API_CHANGES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`step-pill ${item.id === selectedChangeId ? 'active' : ''}`}
                  onClick={() => setSelectedChangeId(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.7rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">SemVer Label</div>
                <div style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '0.92rem' }}>{change.semverLook}</div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Source Compatibility</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{change.sourceCompat}</div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Binary Compatibility</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{change.binaryCompat}</div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Hyrum’s Law / Behavioral Impact</div>
                <div
                  style={{
                    fontSize: '0.84rem',
                    color: change.risk === 'high' ? 'var(--danger)' : change.risk === 'medium' ? 'var(--warn)' : 'var(--ok)',
                    fontWeight: 600,
                  }}
                >
                  {change.behavioralBreak}
                </div>
              </div>
            </div>

            <div
              style={{
                fontSize: '0.82rem',
                padding: '0.55rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                background:
                  change.risk === 'high'
                    ? 'var(--danger-soft)'
                    : change.risk === 'medium'
                    ? 'var(--warn-soft)'
                    : 'var(--ok-soft)',
                border: `1px solid var(--${change.risk === 'high' ? 'danger' : change.risk === 'medium' ? 'warn' : 'ok'}-border)`,
                color: change.risk === 'high' ? 'var(--danger)' : change.risk === 'medium' ? 'var(--warn)' : 'var(--ok)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              {change.risk === 'low' ? <ShieldCheck size={15} /> : <ShieldAlert size={15} />}
              <span>
                <strong>SDK Mitigation:</strong> {change.mitigation}
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="step-pills">
              <button type="button" className={`step-pill ${strategy === 'nplus1' ? 'active' : ''}`} onClick={() => setStrategy('nplus1')}>
                Lazy ORM (N+1 queries)
              </button>
              <button type="button" className={`step-pill ${strategy === 'batch' ? 'active' : ''}`} onClick={() => setStrategy('batch')}>
                Batch IN Fetch (2 queries)
              </button>
              <button type="button" className={`step-pill ${strategy === 'join' ? 'active' : ''}`} onClick={() => setStrategy('join')}>
                Eager JOIN (1 query)
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.7rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.79rem', marginBottom: '0.25rem' }}>
                  <span style={{ fontWeight: 650 }}>Parent Orders (N)</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{ordersN}</span>
                </div>
                <input type="range" min={10} max={500} step={10} value={ordersN} onChange={(e) => setOrdersN(Number(e.target.value))} style={{ width: '100%' }} />
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.79rem', marginBottom: '0.25rem' }}>
                  <span style={{ fontWeight: 650 }}>DB Round-Trip Latency (RTT)</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{rttMs.toFixed(1)} ms</span>
                </div>
                <input type="range" min={0.2} max={5.0} step={0.2} value={rttMs} onChange={(e) => setRttMs(Number(e.target.value))} style={{ width: '100%' }} />
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '0.6rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">SQL Round-Trips</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: queries > 10 ? 'var(--danger)' : 'var(--ok)' }}>
                  {queries}
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Endpoint Latency</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: totalMs > 50 ? 'var(--danger)' : totalMs > 15 ? 'var(--warn)' : 'var(--ok)' }}>
                  {totalMs} ms
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">vs. Batch Fetch</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {strategy === 'nplus1'
                    ? `${Math.max(1, Math.round(totalMs / Math.max(0.1, 2 * rttMs + ordersN * 0.05)))}× slower`
                    : strategy === 'batch'
                    ? '1× baseline'
                    : 'watch dupes'}
                </div>
              </div>
            </div>

            <div
              style={{
                fontSize: '0.8rem',
                padding: '0.5rem 0.7rem',
                borderRadius: 'var(--radius-sm)',
                background: strategy === 'nplus1' ? 'var(--danger-soft)' : strategy === 'batch' ? 'var(--ok-soft)' : 'var(--warn-soft)',
                border: `1px solid var(--${strategy === 'nplus1' ? 'danger' : strategy === 'batch' ? 'ok' : 'warn'}-border)`,
                color: strategy === 'nplus1' ? 'var(--danger)' : strategy === 'batch' ? 'var(--ok)' : 'var(--warn)',
              }}
            >
              {payloadNote}
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
