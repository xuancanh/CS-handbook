import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Activity, AlertTriangle, Clock, Play, RotateCcw, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type P1Mode = 'active' | 'straggler' | 'idle';
type CheckpointMode = 'aligned' | 'unaligned';

interface StreamEvent {
  id: number;
  partition: 'P0' | 'P1';
  eventTime: number;
  outcome: 'accepted' | 're-fired' | 'side-output';
}

interface WindowBucket {
  start: number;
  end: number;
  count: number;
  status: 'OPEN' | 'EMITTED' | 'PURGED';
  fires: number;
}

export function StreamingWatermarkStateLab() {
  const { reducedMotion } = useSlidePlayback();
  const [slackSec, setSlackSec] = useState<number>(3);
  const [p1Mode, setP1Mode] = useState<P1Mode>('active');
  const [withIdleness, setWithIdleness] = useState<boolean>(false);
  const [allowedLatenessSec, setAllowedLatenessSec] = useState<number>(0);
  const [ckptMode, setCkptMode] = useState<CheckpointMode>('aligned');
  const [backpressure, setBackpressure] = useState<boolean>(false);

  const [maxP0, setMaxP0] = useState<number>(8);
  const [maxP1, setMaxP1] = useState<number>(7);
  const [events, setEvents] = useState<StreamEvent[]>([
    { id: 1, partition: 'P0', eventTime: 4, outcome: 'accepted' },
    { id: 2, partition: 'P1', eventTime: 7, outcome: 'accepted' },
    { id: 3, partition: 'P0', eventTime: 8, outcome: 'accepted' },
  ]);
  const [ckptStatus, setCkptStatus] = useState<string>(
    'Idle: Click "Inject Checkpoint Barrier" to simulate Chandy–Lamport snapshot.'
  );
  const [ckptTone, setCkptTone] = useState<'default' | 'ok' | 'warn' | 'danger'>('default');
  const [revision, setRevision] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const watermarks = useMemo(() => {
    const w0 = Math.max(0, maxP0 - slackSec);
    const w1 = Math.max(0, maxP1 - slackSec);
    const p1Excluded = p1Mode === 'idle' && withIdleness;
    const globalW = p1Excluded ? w0 : Math.min(w0, w1);
    return { w0, w1, p1Excluded, globalW };
  }, [maxP0, maxP1, slackSec, p1Mode, withIdleness]);

  const windows = useMemo<WindowBucket[]>(() => {
    const starts = [0, 10, 20];
    return starts.map((start) => {
      const end = start + 10;
      const inBucket = events.filter(
        (e) => e.eventTime >= start && e.eventTime < end && e.outcome !== 'side-output'
      );
      const emitted = watermarks.globalW >= end;
      const purged = watermarks.globalW >= end + allowedLatenessSec;
      const refires = inBucket.filter((e) => e.outcome === 're-fired').length;
      const status: WindowBucket['status'] = purged && emitted ? 'PURGED' : emitted ? 'EMITTED' : 'OPEN';
      return {
        start,
        end,
        count: inBucket.length,
        status,
        fires: (emitted ? 1 : 0) + refires,
      };
    });
  }, [events, watermarks.globalW, allowedLatenessSec]);

  const sideOutputCount = useMemo(
    () => events.filter((e) => e.outcome === 'side-output').length,
    [events]
  );

  useEffect(() => {
    if (reducedMotion || revision === 0 || !boxRef.current) return;
    gsap.fromTo(
      boxRef.current.querySelectorAll('[data-wm-pulse]'),
      { scale: 0.98, opacity: 0.86 },
      { scale: 1, opacity: 1, duration: 0.25, ease: 'power2.out' }
    );
  }, [revision, reducedMotion]);

  const ingestEvent = (partition: 'P0' | 'P1', eventTime: number) => {
    const wBefore = watermarks.globalW;
    const bucketEnd = Math.floor(eventTime / 10) * 10 + 10;

    let outcome: StreamEvent['outcome'] = 'accepted';
    if (eventTime < wBefore) {
      if (wBefore < bucketEnd + allowedLatenessSec) {
        outcome = 're-fired';
      } else {
        outcome = 'side-output';
      }
    }

    if (partition === 'P0') {
      setMaxP0((prev) => Math.max(prev, eventTime));
    } else {
      setMaxP1((prev) => Math.max(prev, eventTime));
    }

    setEvents((prev) => [
      ...prev.slice(-9),
      { id: prev.length + 1 + revision, partition, eventTime, outcome },
    ]);
    setRevision((r) => r + 1);
  };

  const triggerCheckpoint = () => {
    if (ckptMode === 'aligned' && backpressure) {
      setCkptTone('danger');
      setCkptStatus(
        'ALIGNED BARRIER STALLED: Fast channel P0 reached barrier #42, blocked waiting for backpressured P1 buffers to drain → checkpoint duration spikes & may time out!'
      );
    } else if (ckptMode === 'unaligned' && backpressure) {
      setCkptTone('warn');
      setCkptStatus(
        'UNALIGNED CHECKPOINT SUCCEEDED: Barrier #42 overtook queued buffers in P1; operator immediately snapshotted in-flight channel buffers to S3/RocksDB (higher checkpoint bytes, zero backpressure stall).'
      );
    } else {
      setCkptTone('ok');
      setCkptStatus(
        `CHECKPOINT #42 COMPLETE (${ckptMode.toUpperCase()}): Barriers aligned cleanly across P0 & P1; RocksDB SSTable deltas + Kafka offsets committed.`
      );
    }
    setRevision((r) => r + 1);
  };

  const reset = () => {
    setSlackSec(3);
    setP1Mode('active');
    setWithIdleness(false);
    setAllowedLatenessSec(0);
    setCkptMode('aligned');
    setBackpressure(false);
    setMaxP0(8);
    setMaxP1(7);
    setEvents([
      { id: 1, partition: 'P0', eventTime: 4, outcome: 'accepted' },
      { id: 2, partition: 'P1', eventTime: 7, outcome: 'accepted' },
      { id: 3, partition: 'P0', eventTime: 8, outcome: 'accepted' },
    ]);
    setCkptStatus('Idle: Click "Inject Checkpoint Barrier" to simulate Chandy–Lamport snapshot.');
    setCkptTone('default');
    setRevision(0);
  };

  return (
    <CustomLab
      title="Stateful Watermark Propagation, Late-Data & Checkpoint Barrier Lab"
      badge="Flink Event-Time Simulator"
      actions={
        <button type="button" className="step-btn" onClick={reset}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div ref={boxRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {/* Controls */}
        <div className="lab-grid-2">
          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div className="panel-box-title">Watermark &amp; Late-Data Policy</div>

            <label className="slider-control">
              <div className="kv-row">
                <span>Out-of-Orderness Slack (δ)</span>
                <strong className="mono">{slackSec}s</strong>
              </div>
              <input
                type="range"
                min={0}
                max={6}
                step={1}
                value={slackSec}
                onChange={(e) => setSlackSec(Number(e.target.value))}
              />
            </label>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Partition P1:</span>
              {(['active', 'straggler', 'idle'] as P1Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`step-pill ${p1Mode === m ? 'active' : ''}`}
                  onClick={() => setP1Mode(m)}
                >
                  {m === 'active' ? 'Active' : m === 'straggler' ? 'Straggler (Slow)' : 'Idle (No Traffic)'}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              <button
                type="button"
                className={`step-btn ${withIdleness ? 'primary' : ''}`}
                onClick={() => setWithIdleness((v) => !v)}
              >
                withIdleness(): {withIdleness ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={`step-btn ${allowedLatenessSec > 0 ? 'primary' : ''}`}
                onClick={() => setAllowedLatenessSec((v) => (v === 0 ? 10 : 0))}
              >
                allowedLateness: {allowedLatenessSec}s
              </button>
            </div>
          </div>

          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div className="panel-box-title">Inject Stream Events &amp; Checkpoint Barriers</div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              <button
                type="button"
                className="step-btn primary"
                onClick={() => ingestEvent('P0', maxP0 + 4)}
              >
                <Play size={13} /> + P0 Event (t={maxP0 + 4}s)
              </button>
              <button
                type="button"
                className="step-btn"
                disabled={p1Mode !== 'active'}
                onClick={() => ingestEvent('P1', maxP1 + 4)}
              >
                <Play size={13} /> + P1 Event (t={maxP1 + 4}s)
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => ingestEvent('P0', 6)}
              >
                + Late Event (t=6s → [0,10))
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <button
                type="button"
                className={`step-btn ${ckptMode === 'aligned' ? 'active' : ''}`}
                onClick={() => setCkptMode('aligned')}
              >
                Aligned Ckpt
              </button>
              <button
                type="button"
                className={`step-btn ${ckptMode === 'unaligned' ? 'active' : ''}`}
                onClick={() => setCkptMode('unaligned')}
              >
                Unaligned Ckpt
              </button>
              <button
                type="button"
                className={`step-btn ${backpressure ? 'danger-active' : ''}`}
                onClick={() => setBackpressure((v) => !v)}
              >
                Backpressure: {backpressure ? 'HIGH' : 'LOW'}
              </button>
              <button type="button" className="step-btn primary" onClick={triggerCheckpoint}>
                Inject Checkpoint Barrier
              </button>
            </div>
          </div>
        </div>

        {/* Watermark & Window Readouts */}
        <div className="lab-grid-3">
          <div className="panel-box" data-wm-pulse>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Clock size={13} /> Partition &amp; Global Watermark
            </div>
            <div className="kv-list">
              <div className="kv-row">
                <span>W(P0) = {maxP0}s − {slackSec}s</span>
                <strong className="mono">{watermarks.w0}s</strong>
              </div>
              <div className="kv-row">
                <span>W(P1) = {maxP1}s − {slackSec}s</span>
                <strong className="mono" style={{ color: watermarks.p1Excluded ? 'var(--text-faint)' : undefined }}>
                  {watermarks.p1Excluded ? 'IDLE (ignored)' : `${watermarks.w1}s`}
                </strong>
              </div>
              <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.25rem' }}>
                <strong>W_global = min(W_i)</strong>
                <strong className="mono" style={{ color: 'var(--accent)', fontSize: '1rem' }}>
                  {watermarks.globalW}s
                </strong>
              </div>
            </div>
          </div>

          <div className="panel-box" data-wm-pulse>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Activity size={13} /> 10s Tumbling Windows (RocksDB)
            </div>
            <div className="kv-list">
              {windows.map((w) => (
                <div key={w.start} className="kv-row">
                  <span className="mono">[{w.start}s, {w.end}s)</span>
                  <span className="mono">
                    cnt={w.count} ·{' '}
                    <strong
                      style={{
                        color:
                          w.status === 'PURGED'
                            ? 'var(--text-muted)'
                            : w.status === 'EMITTED'
                            ? 'var(--ok)'
                            : 'var(--accent)',
                      }}
                    >
                      {w.status}
                    </strong>{' '}
                    (fires:{w.fires})
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-box" data-wm-pulse>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <AlertTriangle size={13} /> Late Data &amp; Side Output
            </div>
            <div className="kv-list">
              <div className="kv-row">
                <span>Late Side-Output Count</span>
                <strong className="mono" style={{ color: sideOutputCount > 0 ? 'var(--warn)' : 'var(--ok)' }}>
                  {sideOutputCount}
                </strong>
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                {p1Mode !== 'active' && !withIdleness && maxP0 > 12
                  ? 'Warning: P1 stalled/idle is freezing W_global! Window state in RocksDB cannot fire or purge.'
                  : 'Events arriving with eventTime < W_global either re-fire (within allowedLateness) or route to side output.'}
              </div>
            </div>
          </div>
        </div>

        {/* Checkpoint Barrier Status */}
        <div
          className={`lab-banner ${
            ckptTone === 'ok'
              ? 'lab-banner--ok'
              : ckptTone === 'warn'
              ? 'lab-banner--warn'
              : ckptTone === 'danger'
              ? 'lab-banner--danger'
              : ''
          }`}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            <ShieldCheck size={17} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: '0.83rem' }}>{ckptStatus}</div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
