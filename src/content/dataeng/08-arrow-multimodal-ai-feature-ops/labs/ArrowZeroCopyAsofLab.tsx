import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  Binary,
  CheckCircle2,
  Clock,
  Cpu,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ArrowTab = 'ipc-flight' | 'asof-join';
type TransportMode = 'jdbc-row' | 'py4j-pickle' | 'arrow-ffi' | 'arrow-flight' | 'adbc';
type JoinPolicy = 'naive-latest' | 'asof-event-ts' | 'asof-avail-ts';

const TRANSPORT_METRICS: Record<
  TransportMode,
  {
    name: string;
    copiesPerRow: number;
    serdeNsPerRow: number;
    wireFormat: string;
    bandwidthGbps: number;
    note: string;
  }
> = {
  'jdbc-row': {
    name: 'Legacy Row-Wise JDBC / ODBC',
    copiesPerRow: 5,
    serdeNsPerRow: 420,
    wireFormat: 'Row-major tuples + type boxing',
    bandwidthGbps: 0.45,
    note: 'Boxes every scalar into heap objects, chases pointers row-by-row, and transposes columnar warehouse pages into row buffers.',
  },
  'py4j-pickle': {
    name: 'JVM ↔ Python Pickle / Py4J',
    copiesPerRow: 4,
    serdeNsPerRow: 310,
    wireFormat: 'Row-wise Pickle byte stream over local socket',
    bandwidthGbps: 0.7,
    note: 'Classic Spark UDF bottleneck before Arrow: JVM allocates objects → serializes → socket → Python unpickles into PyObject dicts.',
  },
  'arrow-ffi': {
    name: 'Arrow C Data Interface / PyCapsule (In-Process)',
    copiesPerRow: 0,
    serdeNsPerRow: 0.4,
    wireFormat: '64B-aligned ArrowArray + ArrowSchema C structs',
    bandwidthGbps: 48.0,
    note: 'Passes raw memory pointers across DuckDB / Polars / PyArrow / PyTorch in-process via FFI with zero byte copies.',
  },
  'arrow-flight': {
    name: 'Arrow Flight (Parallel gRPC Streams)',
    copiesPerRow: 1,
    serdeNsPerRow: 8,
    wireFormat: 'Columnar IPC RecordBatch frames over N HTTP/2 streams',
    bandwidthGbps: 18.5,
    note: 'GetFlightInfo returns partitioned endpoints; clients pull RecordBatches in parallel directly into Arrow memory.',
  },
  adbc: {
    name: 'ADBC (Arrow Database Connectivity)',
    copiesPerRow: 1,
    serdeNsPerRow: 6,
    wireFormat: 'Native Arrow RecordBatch stream (C / Go / Python ABI)',
    bandwidthGbps: 21.0,
    note: 'Replaces row-wise ODBC/JDBC APIs so Postgres, DuckDB, Snowflake, and FlightSQL return columnar Arrow streams directly.',
  },
};

interface FeatureUpdate {
  id: string;
  eventTsMin: number; // relative minutes from 12:00
  label: string;
  txCount1h: number;
}

const FEATURE_UPDATES: FeatureUpdate[] = [
  { id: 'f1', eventTsMin: 10, label: '12:10', txCount1h: 2 },
  { id: 'f2', eventTsMin: 28, label: '12:28', txCount1h: 5 },
  { id: 'f3', eventTsMin: 42, label: '12:42', txCount1h: 14 },
  { id: 'f4', eventTsMin: 55, label: '12:55', txCount1h: 19 },
];

export function ArrowZeroCopyAsofLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<ArrowTab>('ipc-flight');
  const [transport, setTransport] = useState<TransportMode>('arrow-ffi');
  const [millionRows, setMillionRows] = useState(10);
  const [highlightRowIdx, setHighlightRowIdx] = useState<number>(1);

  // ASOF Join state
  const [predictionMin, setPredictionMin] = useState(44); // 12:44
  const [ingestDelayMin, setIngestDelayMin] = useState(5); // 5 min CDC lag
  const [joinPolicy, setJoinPolicy] = useState<JoinPolicy>('asof-avail-ts');

  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panelRef.current || reducedMotion) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0.75, y: 4 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }
    );
  }, [tab, transport, joinPolicy, reducedMotion]);

  const m = TRANSPORT_METRICS[transport];
  const totalCpuMs = Math.round((millionRows * 1_000_000 * m.serdeNsPerRow) / 1_000_000);
  // Assume 100 bytes/row logical payload = millionRows * 100 MB
  const payloadGb = Number(((millionRows * 100) / 1000).toFixed(2));
  const bytesCopiedGb = Number((payloadGb * m.copiesPerRow).toFixed(2));

  // Arrow utf8 example: ["alpha", null, "ai", "z"]
  const sampleStrings = ['"alpha"', 'null', '"ai"', '"z"'];
  const validityBits = [1, 0, 1, 1];
  const offsets = [0, 5, 5, 7, 8];
  const dataChars = ['a', 'l', 'p', 'h', 'a', 'a', 'i', 'z'];

  // ASOF Join calculation
  const selectedFeature = (() => {
    if (joinPolicy === 'naive-latest') {
      return FEATURE_UPDATES[FEATURE_UPDATES.length - 1];
    }
    if (joinPolicy === 'asof-event-ts') {
      const valid = FEATURE_UPDATES.filter((f) => f.eventTsMin <= predictionMin);
      return valid[valid.length - 1] ?? null;
    }
    // asof-avail-ts: feature only visible online at eventTsMin + ingestDelayMin
    const valid = FEATURE_UPDATES.filter((f) => f.eventTsMin + ingestDelayMin <= predictionMin);
    return valid[valid.length - 1] ?? null;
  })();

  const hasFutureLeak =
    selectedFeature !== null && selectedFeature.eventTsMin > predictionMin;
  const hasAvailabilitySkew =
    selectedFeature !== null &&
    selectedFeature.eventTsMin <= predictionMin &&
    selectedFeature.eventTsMin + ingestDelayMin > predictionMin;

  return (
    <CustomLab
      title="Arrow Zero-Copy Buffer & Point-in-Time ASOF Feature Bench"
      badge="Ch 8 Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'ipc-flight' ? 'active' : ''}`}
            onClick={() => setTab('ipc-flight')}
          >
            <Binary size={13} /> Arrow IPC &amp; Transports
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'asof-join' ? 'active' : ''}`}
            onClick={() => setTab('asof-join')}
          >
            <Clock size={13} /> ASOF Leakage Simulator
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setTransport('arrow-ffi');
              setMillionRows(10);
              setPredictionMin(44);
              setIngestDelayMin(5);
              setJoinPolicy('asof-avail-ts');
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={panelRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {tab === 'ipc-flight' && (
          <>
            <div className="lab-banner">
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 650 }}>Transport:</span>
                {(Object.keys(TRANSPORT_METRICS) as TransportMode[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`step-pill ${transport === key ? 'active' : ''}`}
                    onClick={() => setTransport(key)}
                  >
                    {TRANSPORT_METRICS[key].name.split(' (')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">O(N) Copy &amp; Serialization Cost Calculator</div>
                <label className="slider-control">
                  <span>
                    Batch Size: <strong className="mono">{millionRows}M rows</strong> (~{payloadGb} GB columnar payload)
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={50}
                    value={millionRows}
                    onChange={(e) => setMillionRows(Number(e.target.value))}
                  />
                </label>
                <div className="kv-list" style={{ marginTop: '0.65rem' }}>
                  <div className="kv-row">
                    <span>Memory Copies / Row</span>
                    <strong className="mono" style={{ color: m.copiesPerRow === 0 ? 'var(--ok)' : m.copiesPerRow >= 4 ? 'var(--danger)' : 'var(--accent)' }}>
                      {m.copiesPerRow}x ({bytesCopiedGb} GB copied)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>SerDe CPU Overhead</span>
                    <strong className="mono">{totalCpuMs.toLocaleString()} ms single-core eq.</strong>
                  </div>
                  <div className="kv-row">
                    <span>Effective Throughput</span>
                    <strong className="mono">{m.bandwidthGbps} GB/s</strong>
                  </div>
                  <div className="kv-row">
                    <span>Wire / ABI</span>
                    <span className="mono" style={{ fontSize: '0.76rem' }}>{m.wireFormat}</span>
                  </div>
                </div>
                <p style={{ margin: '0.55rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {m.note}
                </p>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Arrow UTF-8 Array Memory Inspector (64B-Aligned Buffers)</div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                  {sampleStrings.map((s, idx) => (
                    <button
                      key={s}
                      type="button"
                      className={`step-pill ${highlightRowIdx === idx ? 'active' : ''}`}
                      onClick={() => setHighlightRowIdx(idx)}
                    >
                      row[{idx}] = {s}
                    </button>
                  ))}
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>1. Validity Bitmap (LSB)</span>
                    <span className="mono">
                      [{validityBits.map((b, i) => (
                        <span
                          key={i}
                          style={{
                            padding: '0 4px',
                            borderRadius: 3,
                            background: i === highlightRowIdx ? 'var(--accent-soft)' : 'transparent',
                            fontWeight: i === highlightRowIdx ? 700 : 400,
                            color: b === 0 ? 'var(--danger)' : 'var(--ok)',
                          }}
                        >
                          {b}
                        </span>
                      ))}]
                    </span>
                  </div>
                  <div className="kv-row">
                    <span>2. Offsets (int32[N+1])</span>
                    <span className="mono">
                      [{offsets.map((off, i) => (
                        <span
                          key={i}
                          style={{
                            padding: '0 3px',
                            borderRadius: 3,
                            background:
                              i === highlightRowIdx || i === highlightRowIdx + 1
                                ? 'var(--warn-soft)'
                                : 'transparent',
                            fontWeight: i === highlightRowIdx || i === highlightRowIdx + 1 ? 700 : 400,
                          }}
                        >
                          {off}
                        </span>
                      ))}]
                    </span>
                  </div>
                  <div className="kv-row">
                    <span>3. Contiguous Data Buffer</span>
                    <span className="mono">
                      [{dataChars.map((ch, i) => {
                        const start = offsets[highlightRowIdx];
                        const end = offsets[highlightRowIdx + 1];
                        const active = i >= start && i < end;
                        return (
                          <span
                            key={i}
                            style={{
                              padding: '0 3px',
                              borderRadius: 3,
                              background: active ? 'var(--accent-soft)' : 'transparent',
                              color: active ? 'var(--accent)' : 'var(--text)',
                              fontWeight: active ? 700 : 400,
                            }}
                          >
                            {ch}
                          </span>
                        );
                      })}]
                    </span>
                  </div>
                </div>
                <p style={{ margin: '0.55rem 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Row {highlightRowIdx}:{' '}
                  {validityBits[highlightRowIdx] === 0
                    ? 'Validity bit = 0 (NULL). Offsets [5, 5] span 0 bytes—no sentinel string allocation needed.'
                    : `Slice data[${offsets[highlightRowIdx]}:${offsets[highlightRowIdx + 1]}] → ${sampleStrings[highlightRowIdx]} directly via O(1) pointer arithmetic!`}
                </p>
              </div>
            </div>
          </>
        )}

        {tab === 'asof-join' && (
          <>
            <div className="lab-banner">
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 650 }}>Join Strategy:</span>
                <button
                  type="button"
                  className={`step-pill ${joinPolicy === 'naive-latest' ? 'active' : ''}`}
                  onClick={() => setJoinPolicy('naive-latest')}
                >
                  Naive Equi-Join (Latest State)
                </button>
                <button
                  type="button"
                  className={`step-pill ${joinPolicy === 'asof-event-ts' ? 'active' : ''}`}
                  onClick={() => setJoinPolicy('asof-event-ts')}
                >
                  ASOF (feature_event_ts &le; t_pred)
                </button>
                <button
                  type="button"
                  className={`step-pill ${joinPolicy === 'asof-avail-ts' ? 'active' : ''}`}
                  onClick={() => setJoinPolicy('asof-avail-ts')}
                >
                  Strict ASOF (avail_ts &le; t_pred)
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Timeline Controls (User 1042)</div>
                <label className="slider-control">
                  <span>
                    Prediction / Checkout Time <strong className="mono">t_pred = 12:{String(predictionMin).padStart(2, '0')}</strong>
                  </span>
                  <input
                    type="range"
                    min={15}
                    max={58}
                    value={predictionMin}
                    onChange={(e) => setPredictionMin(Number(e.target.value))}
                  />
                </label>
                <label className="slider-control" style={{ marginTop: '0.55rem' }}>
                  <span>
                    CDC / Feature Pipeline Ingestion Lag <strong className="mono">Δ = {ingestDelayMin} min</strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={15}
                    value={ingestDelayMin}
                    onChange={(e) => setIngestDelayMin(Number(e.target.value))}
                  />
                </label>

                <div style={{ marginTop: '0.7rem', display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
                  {FEATURE_UPDATES.map((f) => {
                    const availMin = f.eventTsMin + ingestDelayMin;
                    const isSelected = selectedFeature?.id === f.id;
                    return (
                      <div
                        key={f.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '0.35rem 0.55rem',
                          borderRadius: 6,
                          fontSize: '0.78rem',
                          border: isSelected ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                          background: isSelected ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                        }}
                      >
                        <span className="mono">
                          event=<strong>{f.label}</strong> (avail=12:{String(availMin).padStart(2, '0')})
                        </span>
                        <span className="mono">
                          tx_count_1h = <strong>{f.txCount1h}</strong>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                className="panel-box"
                style={{
                  borderColor: hasFutureLeak
                    ? 'var(--danger)'
                    : hasAvailabilitySkew
                    ? 'var(--warn)'
                    : 'var(--ok)',
                  background: hasFutureLeak
                    ? 'var(--danger-soft)'
                    : hasAvailabilitySkew
                    ? 'var(--warn-soft)'
                    : 'var(--ok-soft)',
                }}
              >
                <div className="panel-box-title">Training-Serving Parity Diagnosis</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Offline Training Feature Value</span>
                    <strong className="mono">
                      tx_count_1h = {selectedFeature ? selectedFeature.txCount1h : 'NULL (cold start)'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>What Online Redis Actually Held at 12:{String(predictionMin).padStart(2, '0')}</span>
                    <strong className="mono">
                      {(() => {
                        const online = FEATURE_UPDATES.filter((f) => f.eventTsMin + ingestDelayMin <= predictionMin);
                        const lastOnline = online[online.length - 1];
                        return lastOnline ? `${lastOnline.txCount1h} (from ${lastOnline.label})` : 'NULL';
                      })()}
                    </strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', marginTop: '0.7rem', fontSize: '0.82rem' }}>
                  {hasFutureLeak ? (
                    <>
                      <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <strong>SEVERE FUTURE LEAKAGE!</strong> Training joined feature update from{' '}
                        <code>{selectedFeature?.label}</code>, which occurred AFTER prediction time{' '}
                        <code>12:{String(predictionMin).padStart(2, '0')}</code>. Offline AUC will be artificially
                        inflated while online precision collapses.
                      </div>
                    </>
                  ) : hasAvailabilitySkew ? (
                    <>
                      <Cpu size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <strong>TRAINING-SERVING SKEW (Ingestion Lag):</strong> Feature event{' '}
                        <code>{selectedFeature?.label}</code> happened before prediction, but with{' '}
                        <code>Δ = {ingestDelayMin}m</code> CDC lag it had not landed in online Redis until{' '}
                        <code>12:{String((selectedFeature?.eventTsMin ?? 0) + ingestDelayMin).padStart(2, '0')}</code>!
                        Join on <code>feature_avail_ts &le; t_pred</code> for zero-skew parity.
                      </div>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <strong>PARITY VERIFIED:</strong> Both offline ASOF join and online Feature Store serve the exact
                        same feature snapshot (<code>tx_count_1h = {selectedFeature?.txCount1h ?? 'NULL'}</code>) with
                        zero future leakage and zero ingestion-lag skew.
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
