import { useMemo, useState } from 'react';
import { Radio, Cpu, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { CustomLab } from '@/primitives';

type Reliability = 'RELIABLE' | 'BEST_EFFORT';
type Durability = 'VOLATILE' | 'TRANSIENT_LOCAL';
type Transport = 'DDS_UDP' | 'ICEORYX_SHM' | 'ZENOH_SHM';

export function Ros2DdsQosRtLoopLab() {
  const [pubRel, setPubRel] = useState<Reliability>('BEST_EFFORT');
  const [subRel, setSubRel] = useState<Reliability>('RELIABLE');
  const [pubDur, setPubDur] = useState<Durability>('VOLATILE');
  const [subDur, setSubDur] = useState<Durability>('VOLATILE');
  const [msgKb, setMsgKb] = useState(2048); // 2 MB camera frame
  const [transport, setTransport] = useState<Transport>('DDS_UDP');
  const [preemptRt, setPreemptRt] = useState(false);
  const [mlockall, setMlockall] = useState(false);

  const qosCheck = useMemo(() => {
    const relOk = !(pubRel === 'BEST_EFFORT' && subRel === 'RELIABLE');
    const durOk = !(pubDur === 'VOLATILE' && subDur === 'TRANSIENT_LOCAL');
    const matched = relOk && durOk;
    const reason = !relOk
      ? 'Incompatible Reliability: BEST_EFFORT publisher cannot serve RELIABLE subscriber (silent zero-message bug!).'
      : !durOk
      ? 'Incompatible Durability: VOLATILE publisher cannot guarantee late-joiner history for TRANSIENT_LOCAL subscriber.'
      : 'QoS Matched! Data flows between publisher and subscriber.';
    return { relOk, durOk, matched, reason };
  }, [pubRel, subRel, pubDur, subDur]);

  const perf = useMemo(() => {
    // Realistic latency budget (microseconds) for publishing msgKb between 2 local processes
    const serializeUs = transport === 'DDS_UDP' ? msgKb * 0.14 + 35 : 0;
    const copyUs = transport === 'DDS_UDP' ? msgKb * 0.18 + 20 : 1.5; // pointer/handle pass only for SHM
    const kernelUs = transport === 'DDS_UDP' ? 42 + Math.ceil(msgKb / 60) * 3.5 : 8;
    const totalUs = serializeUs + copyUs + kernelUs;

    // 1 kHz control loop jitter estimate (period = 1000 us)
    const baseExecUs = 240;
    const worstJitterUs =
      (preemptRt ? 38 : 680) + (mlockall ? 0 : 420) + (transport === 'DDS_UDP' ? 110 : 12);
    const worstCycleUs = baseExecUs + worstJitterUs;
    const missedDeadline = worstCycleUs > 1000;

    return { serializeUs, copyUs, kernelUs, totalUs, baseExecUs, worstJitterUs, worstCycleUs, missedDeadline };
  }, [msgKb, transport, preemptRt, mlockall]);

  // Jitter bar visualization
  const maxBarUs = 1500;
  const barPct = (v: number) => Math.min(100, (v / maxBarUs) * 100);
  const deadlinePct = (1000 / maxBarUs) * 100;

  return (
    <CustomLab
      title="ROS 2 DDS QoS Matcher, Zero-Copy SHM & 1 kHz Real-Time Jitter Budget"
      badge="Interactive Middleware Lab"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {/* QoS Matrix Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Radio size={13} /> DDS Publisher / Subscriber QoS
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.76rem' }}>
              <div>
                <div style={{ fontWeight: 650, marginBottom: '0.25rem' }}>Publisher (Sensor)</div>
                <select
                  value={pubRel}
                  onChange={(e) => setPubRel(e.target.value as Reliability)}
                  style={{ width: '100%', marginBottom: '0.35rem', padding: '0.25rem' }}
                >
                  <option value="BEST_EFFORT">BEST_EFFORT</option>
                  <option value="RELIABLE">RELIABLE</option>
                </select>
                <select
                  value={pubDur}
                  onChange={(e) => setPubDur(e.target.value as Durability)}
                  style={{ width: '100%', padding: '0.25rem' }}
                >
                  <option value="VOLATILE">VOLATILE</option>
                  <option value="TRANSIENT_LOCAL">TRANSIENT_LOCAL</option>
                </select>
              </div>
              <div>
                <div style={{ fontWeight: 650, marginBottom: '0.25rem' }}>Subscriber (Node)</div>
                <select
                  value={subRel}
                  onChange={(e) => setSubRel(e.target.value as Reliability)}
                  style={{ width: '100%', marginBottom: '0.35rem', padding: '0.25rem' }}
                >
                  <option value="RELIABLE">RELIABLE</option>
                  <option value="BEST_EFFORT">BEST_EFFORT</option>
                </select>
                <select
                  value={subDur}
                  onChange={(e) => setSubDur(e.target.value as Durability)}
                  style={{ width: '100%', padding: '0.25rem' }}
                >
                  <option value="VOLATILE">VOLATILE</option>
                  <option value="TRANSIENT_LOCAL">TRANSIENT_LOCAL</option>
                </select>
              </div>
            </div>
            <div
              className={`lab-banner ${qosCheck.matched ? 'lab-banner--ok' : 'lab-banner--danger'}`}
              style={{ marginTop: '0.55rem', padding: '0.45rem 0.6rem', fontSize: '0.75rem' }}
            >
              {qosCheck.matched ? (
                <span style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                  <CheckCircle2 size={14} style={{ color: 'var(--ok)', flexShrink: 0 }} /> {qosCheck.reason}
                </span>
              ) : (
                <span style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                  <AlertTriangle size={14} style={{ color: 'var(--danger)', flexShrink: 0 }} /> {qosCheck.reason}
                </span>
              )}
            </div>
          </div>

          {/* Transport + RT Config */}
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Cpu size={13} /> IPC Transport &amp; Linux Real-Time Hardening
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
              <button type="button" className={`step-pill ${transport === 'DDS_UDP' ? 'active' : ''}`} onClick={() => setTransport('DDS_UDP')}>
                DDS UDP Loopback
              </button>
              <button type="button" className={`step-pill ${transport === 'ICEORYX_SHM' ? 'active' : ''}`} onClick={() => setTransport('ICEORYX_SHM')}>
                iceoryx Zero-Copy SHM
              </button>
              <button type="button" className={`step-pill ${transport === 'ZENOH_SHM' ? 'active' : ''}`} onClick={() => setTransport('ZENOH_SHM')}>
                Zenoh SHM
              </button>
            </div>
            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.15rem', marginBottom: '0.4rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Payload size (e.g., IMU 1 KB vs. Image 4 MB)</span>
                <strong className="mono">{msgKb >= 1024 ? `${(msgKb / 1024).toFixed(1)} MB` : `${msgKb} KB`}</strong>
              </span>
              <input type="range" min={1} max={8192} step={64} value={msgKb} onChange={(e) => setMsgKb(Number(e.target.value))} />
            </label>
            <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.76rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={preemptRt} onChange={(e) => setPreemptRt(e.target.checked)} />
                <code>PREEMPT_RT</code> + <code>SCHED_FIFO</code>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={mlockall} onChange={(e) => setMlockall(e.target.checked)} />
                <code>mlockall()</code> (no page faults)
              </label>
            </div>
          </div>
        </div>

        {/* Latency & 1 kHz Deadline Meter */}
        <div className="panel-box">
          <div className="panel-box-title">
            1 kHz ros2_control Cycle Budget (1000 µs Hard Deadline) &amp; IPC Publish Latency
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.9rem', alignItems: 'center' }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: '0.2rem' }}>
                <span>Worst-case cycle (exec + jitter)</span>
                <strong className="mono" style={{ color: perf.missedDeadline ? 'var(--danger)' : 'var(--ok)' }}>
                  {perf.worstCycleUs.toFixed(0)} µs / 1000 µs
                </strong>
              </div>
              <div style={{ position: 'relative', height: 26, borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${barPct(perf.baseExecUs)}%`,
                    background: 'var(--accent)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: `${barPct(perf.baseExecUs)}%`,
                    top: 0,
                    bottom: 0,
                    width: `${barPct(perf.worstJitterUs)}%`,
                    background: perf.missedDeadline ? 'var(--danger)' : 'var(--warn)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: `${deadlinePct}%`,
                    top: 0,
                    bottom: 0,
                    width: 2,
                    background: 'var(--text)',
                  }}
                  title="1000 µs (1 kHz) Deadline"
                />
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Blue: controller compute ({perf.baseExecUs} µs) · Amber/Red: worst-case tail jitter ({perf.worstJitterUs} µs) · Line: 1 ms deadline
              </div>
            </div>

            <div className="kv-list" style={{ fontSize: '0.76rem', minWidth: 0 }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>CDR Serialization</span>
                <span className="mono">{perf.serializeUs.toFixed(1)} µs</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Memory Copy / Loan Pass</span>
                <span className="mono">{perf.copyUs.toFixed(1)} µs</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Kernel / Socket Fragmentation</span>
                <span className="mono">{perf.kernelUs.toFixed(1)} µs</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Total Intra-Host Latency</span>
                <strong className="mono" style={{ color: transport === 'DDS_UDP' && msgKb > 512 ? 'var(--danger)' : 'var(--ok)' }}>
                  {perf.totalUs.toFixed(1)} µs
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
