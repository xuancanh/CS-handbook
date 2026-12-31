import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Disc, HardDrive, Layers, Play, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'zbr' | 'smr' | 'tape';
type DriveArch = 'cmr' | 'dm-smr' | 'hm-smr';

function erlangC(c: number, rho: number): number {
  const a = c * rho;
  if (rho >= 1) return 1;
  let sum = 0;
  let term = 1;
  for (let k = 0; k < c; k++) {
    if (k > 0) term *= a / k;
    sum += term;
  }
  const lastTerm = term * (a / c) / (1 - rho);
  return lastTerm / (sum + lastTerm);
}

export function HddSmrTapeQueueLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('zbr');
  const rootRef = useRef<HTMLDivElement>(null);

  // Tab 1: ZBR & Seek/Rotation
  const [rpm, setRpm] = useState<number>(7200);
  const [zonePct, setZonePct] = useState<number>(10); // 0 = Outer Diameter, 100 = Inner Diameter
  const [seekMs, setSeekMs] = useState<number>(8.0);
  const [rvStress, setRvStress] = useState<boolean>(false);

  // Tab 2: CMR vs DM-SMR vs HM-SMR
  const [driveArch, setDriveArch] = useState<DriveArch>('dm-smr');
  const [writtenGiB, setWrittenGiB] = useState<number>(0);
  const [workload, setWorkload] = useState<'random' | 'sequential'>('random');
  const [smrRev, setSmrRev] = useState<number>(0);

  // Tab 3: LTO Tape M/M/c
  const [tapeDrives, setTapeDrives] = useState<number>(4);
  const [mountSec, setMountSec] = useState<number>(75);
  const [arrivalsPerMin, setArrivalsPerMin] = useState<number>(2.0);

  useEffect(() => {
    if (reducedMotion || smrRev === 0 || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-smr-pulse]',
        { scale: 0.985, opacity: 0.85 },
        { scale: 1, opacity: 1, duration: 0.28, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [smrRev, reducedMotion]);

  const zbrStats = useMemo(() => {
    // Outer zone max ~270 MB/s at 7200 RPM, dropping ~2.1x linearly across ZBR zones to inner ~128 MB/s
    const rpmScale = rpm / 7200;
    const zbrFactor = 1 - 0.52 * (zonePct / 100);
    const seqMbps = 270 * rpmScale * zbrFactor;
    const rotLatencyMs = 0.5 * (60000 / rpm);
    const rvPenaltyMs = rvStress ? (60000 / rpm) * 0.85 + 2.5 : 0; // missed revolution + off-track retry
    const xfer4kMs = (4096 / (seqMbps * 1e6)) * 1000;
    const total4kMs = seekMs + rotLatencyMs + rvPenaltyMs + xfer4kMs;
    const maxIops = 1000 / total4kMs;
    const randMbps = (maxIops * 4096) / 1e6;
    return { seqMbps, rotLatencyMs, rvPenaltyMs, total4kMs, maxIops, randMbps };
  }, [rpm, zonePct, seekMs, rvStress]);

  const smrStats = useMemo(() => {
    const cacheCapGiB = 20;
    if (driveArch === 'cmr') {
      const iops = workload === 'random' ? 145 : 62000;
      const latMs = workload === 'random' ? 8.9 : 0.25;
      return {
        cacheUsedPct: 0,
        latencyMs: latMs,
        effectiveMbps: workload === 'random' ? 0.59 : 250,
        iops,
        status: 'ok' as const,
        msg: 'CMR overwrites 4 KiB tracks directly in-place with zero shingle RMW cascade.',
      };
    }
    if (driveArch === 'hm-smr') {
      if (workload === 'random') {
        return {
          cacheUsedPct: 0,
          latencyMs: 0.2,
          effectiveMbps: 0,
          iops: 0,
          status: 'danger' as const,
          msg: 'HM-SMR (ZBC/ZAC) REJECTS random in-place overwrites (SCSI ILLEGAL REQUEST: Unaligned Write)! Host filesystem/ZNS/zonefs must append sequentially at Write Pointer (WP).',
        };
      }
      return {
        cacheUsedPct: 0,
        latencyMs: 0.35,
        effectiveMbps: 245,
        iops: 60000,
        status: 'ok' as const,
        msg: 'HM-SMR Zone Append hits full sequential platter speed (~245 MB/s) with zero hidden RMW stalls or surprise firmware GC.',
      };
    }
    // DM-SMR
    if (workload === 'sequential') {
      return {
        cacheUsedPct: Math.min(100, (writtenGiB / cacheCapGiB) * 35),
        latencyMs: 1.2,
        effectiveMbps: 210,
        iops: 51000,
        status: 'ok' as const,
        msg: 'Sequential streams bypass heavy media-cache fragmentation; DM-SMR sustains ~210 MB/s.',
      };
    }
    const cacheUsedPct = Math.min(100, (writtenGiB / cacheCapGiB) * 100);
    const stalled = writtenGiB >= cacheCapGiB;
    return {
      cacheUsedPct,
      latencyMs: stalled ? 1850 : 9.5,
      effectiveMbps: stalled ? 0.14 : 0.55,
      iops: stalled ? 35 : 135,
      status: stalled ? ('danger' as const) : writtenGiB >= 14 ? ('warn' as const) : ('ok' as const),
      msg: stalled
        ? 'RMW CLIFF HIT! Persistent 20 GiB CMR media cache is 100% full. Every write forces foreground 256 MiB shingled-zone Read-Modify-Write (~1.85 s stalls → ZFS/RAID drive timeouts!).'
        : `Absorbing random writes into hidden ${cacheCapGiB} GiB CMR media cache (${writtenGiB}/${cacheCapGiB} GiB used). Keep writing past 20 GiB to trigger the cliff!`,
    };
  }, [driveArch, workload, writtenGiB]);

  const tapeStats = useMemo(() => {
    const muPerMin = 60 / mountSec;
    const rho = arrivalsPerMin / (tapeDrives * muPerMin);
    if (rho >= 1) {
      return { rho, pWait: 1, wqSec: Infinity, totalSec: Infinity };
    }
    const pWait = erlangC(tapeDrives, rho);
    const wqMin = pWait / (tapeDrives * muPerMin - arrivalsPerMin);
    const wqSec = wqMin * 60;
    return { rho, pWait, wqSec, totalSec: mountSec + wqSec };
  }, [tapeDrives, mountSec, arrivalsPerMin]);

  // SVG radius for head position (outer = 68, inner = 26)
  const headRadius = 68 - (zonePct / 100) * 40;

  return (
    <CustomLab
      title="HDD ZBR Geometry, CMR/SMR RMW Cliff & Tape M/M/c Queueing Lab"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'zbr' ? 'active' : ''}`}
            onClick={() => setTab('zbr')}
          >
            <Disc size={13} /> 1. ZBR &amp; Seek/Rot
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'smr' ? 'active' : ''}`}
            onClick={() => setTab('smr')}
          >
            <HardDrive size={13} /> 2. CMR vs. SMR Cliff
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'tape' ? 'active' : ''}`}
            onClick={() => setTab('tape')}
          >
            <Layers size={13} /> 3. LTO Tape M/M/c
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setRpm(7200);
              setZonePct(10);
              setSeekMs(8.0);
              setRvStress(false);
              setDriveArch('dm-smr');
              setWrittenGiB(0);
              setWorkload('random');
              setTapeDrives(4);
              setMountSec(75);
              setArrivalsPerMin(2.0);
              setSmrRev((r) => r + 1);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef}>
        {tab === 'zbr' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Drive Mechanics &amp; Zone Controls</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    {[5400, 7200, 10000, 15000].map((val) => (
                      <button
                        key={val}
                        type="button"
                        className={`step-btn ${rpm === val ? 'primary' : ''}`}
                        onClick={() => setRpm(val)}
                      >
                        {val} RPM
                      </button>
                    ))}
                  </div>

                  <label className="slider-control">
                    <span>
                      ZBR LBA Position:{' '}
                      <strong className="mono">
                        {zonePct}% ({zonePct < 30 ? 'Outer Zone' : zonePct > 70 ? 'Inner Zone' : 'Mid Zone'})
                      </strong>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={zonePct}
                      onChange={(e) => setZonePct(Number(e.target.value))}
                    />
                  </label>

                  <label className="slider-control">
                    <span>
                      Mean Actuator Seek (T_seek): <strong className="mono">{seekMs.toFixed(1)} ms</strong>
                    </span>
                    <input
                      type="range"
                      min={3.0}
                      max={12.0}
                      step={0.5}
                      value={seekMs}
                      onChange={(e) => setSeekMs(Number(e.target.value))}
                    />
                  </label>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`step-btn ${rvStress ? 'danger-active' : ''}`}
                      onClick={() => setRvStress((v) => !v)}
                    >
                      {rvStress ? 'JBOD Vibration: ON (RV Retries)' : 'JBOD Vibration: OFF'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', flexWrap: 'wrap' }}>
                <svg viewBox="0 0 160 160" style={{ width: 148, height: 148, flexShrink: 0 }} role="img" aria-label="Platter ZBR head radius">
                  <circle cx="80" cy="80" r="72" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
                  <circle cx="80" cy="80" r="68" fill="none" stroke="var(--accent-border)" strokeWidth="6" />
                  <circle cx="80" cy="80" r="28" fill="none" stroke="var(--warn-border)" strokeWidth="6" />
                  <circle cx="80" cy="80" r="16" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <circle
                    cx="80"
                    cy="80"
                    r={headRadius}
                    fill="none"
                    stroke="var(--ok)"
                    strokeWidth="2.5"
                    strokeDasharray="4 2"
                  />
                  <line x1="142" y1="142" x2={80 + headRadius * 0.707} y2={80 + headRadius * 0.707} stroke="var(--text)" strokeWidth="3" strokeLinecap="round" />
                  <circle cx={80 + headRadius * 0.707} cy={80 + headRadius * 0.707} r="4.5" fill="var(--ok)" />
                  <text x="80" y="16" textAnchor="middle" fontSize="7.5" fill="var(--accent)">Outer (LBA 0)</text>
                  <text x="80" y="102" textAnchor="middle" fontSize="7.5" fill="var(--warn)">Inner</text>
                </svg>

                <div className="kv-list" style={{ flex: '1 1 190px' }}>
                  <div className="kv-row">
                    <span>ZBR Sequential BW</span>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      {zbrStats.seqMbps.toFixed(0)} MB/s
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Avg Half-Rotation</span>
                    <span className="mono">{zbrStats.rotLatencyMs.toFixed(2)} ms</span>
                  </div>
                  {rvStress && (
                    <div className="kv-row">
                      <span>RV Retry Penalty</span>
                      <span className="mono" style={{ color: 'var(--danger)' }}>
                        +{zbrStats.rvPenaltyMs.toFixed(2)} ms
                      </span>
                    </div>
                  )}
                  <div className="kv-row">
                    <span>Total 4 KiB Service Time</span>
                    <strong className="mono">{zbrStats.total4kMs.toFixed(2)} ms</strong>
                  </div>
                  <div className="kv-row">
                    <span>Max Random 4 KiB IOPS</span>
                    <strong className="mono" style={{ color: 'var(--warn)' }}>
                      {zbrStats.maxIops.toFixed(0)} IOPS ({zbrStats.randMbps.toFixed(2)} MB/s)
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'smr' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} data-smr-pulse>
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Drive Architecture &amp; Write Pattern</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    {(
                      [
                        ['cmr', 'CMR (Conventional)'],
                        ['dm-smr', 'DM-SMR (Drive-Managed)'],
                        ['hm-smr', 'HM-SMR (ZBC/ZAC)'],
                      ] as [DriveArch, string][]
                    ).map(([id, lbl]) => (
                      <button
                        key={id}
                        type="button"
                        className={`step-btn ${driveArch === id ? 'primary' : ''}`}
                        onClick={() => {
                          setDriveArch(id);
                          setSmrRev((r) => r + 1);
                        }}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`step-btn ${workload === 'random' ? 'active' : ''}`}
                      onClick={() => {
                        setWorkload('random');
                        setSmrRev((r) => r + 1);
                      }}
                    >
                      Random 4 KiB Overwrites
                    </button>
                    <button
                      type="button"
                      className={`step-btn ${workload === 'sequential' ? 'active' : ''}`}
                      onClick={() => {
                        setWorkload('sequential');
                        setSmrRev((r) => r + 1);
                      }}
                    >
                      Sequential Zone Append
                    </button>
                  </div>

                  {driveArch === 'dm-smr' && (
                    <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                      <button
                        type="button"
                        className="step-btn primary"
                        onClick={() => {
                          setWrittenGiB((w) => Math.min(36, w + 5));
                          setSmrRev((r) => r + 1);
                        }}
                      >
                        <Play size={13} /> Write +5 GiB Burst
                      </button>
                      <button
                        type="button"
                        className="step-btn"
                        onClick={() => {
                          setWrittenGiB(0);
                          setSmrRev((r) => r + 1);
                        }}
                      >
                        Drain Cache
                      </button>
                      <span className="mono" style={{ fontSize: '0.78rem' }}>
                        Written: {writtenGiB} GiB
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Observed Drive Behavior</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>DM-SMR Persistent Cache Fill</span>
                    <strong className="mono">{smrStats.cacheUsedPct.toFixed(0)}%</strong>
                  </div>
                  <div style={{ height: 10, borderRadius: 5, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${smrStats.cacheUsedPct}%`,
                        height: '100%',
                        background:
                          smrStats.cacheUsedPct >= 100
                            ? 'var(--danger)'
                            : smrStats.cacheUsedPct >= 70
                            ? 'var(--warn)'
                            : 'var(--ok)',
                        transition: reducedMotion ? 'none' : 'width 0.25s ease',
                      }}
                    />
                  </div>
                  <div className="kv-row">
                    <span>Write Latency (p99)</span>
                    <strong
                      className="mono"
                      style={{
                        color: smrStats.status === 'danger' ? 'var(--danger)' : 'var(--text)',
                      }}
                    >
                      {smrStats.latencyMs >= 1000
                        ? `${(smrStats.latencyMs / 1000).toFixed(2)} s`
                        : `${smrStats.latencyMs.toFixed(2)} ms`}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Effective Throughput</span>
                    <strong className="mono">
                      {smrStats.effectiveMbps.toFixed(2)} MB/s ({smrStats.iops} IOPS)
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div className={`lab-banner lab-banner--${smrStats.status}`}>
              <div style={{ fontSize: '0.84rem' }}>{smrStats.msg}</div>
            </div>
          </div>
        )}

        {tab === 'tape' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Robotic LTO Library Parameters (M/M/c)</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <label className="slider-control">
                    <span>
                      Physical LTO-9 Drives in Library (<em>c</em>):{' '}
                      <strong className="mono">{tapeDrives}</strong>
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={16}
                      step={1}
                      value={tapeDrives}
                      onChange={(e) => setTapeDrives(Number(e.target.value))}
                    />
                  </label>
                  <label className="slider-control">
                    <span>
                      Mount + Shuttle Seek Service Time (1/<em>μ</em>):{' '}
                      <strong className="mono">{mountSec} s</strong>
                    </span>
                    <input
                      type="range"
                      min={45}
                      max={120}
                      step={5}
                      value={mountSec}
                      onChange={(e) => setMountSec(Number(e.target.value))}
                    />
                  </label>
                  <label className="slider-control">
                    <span>
                      Recall Arrival Rate (<em>λ</em>):{' '}
                      <strong className="mono">{arrivalsPerMin.toFixed(1)} cartridges/min</strong>
                    </span>
                    <input
                      type="range"
                      min={0.5}
                      max={10.0}
                      step={0.5}
                      value={arrivalsPerMin}
                      onChange={(e) => setArrivalsPerMin(Number(e.target.value))}
                    />
                  </label>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  M/M/c Queueing Metrics (Erlang-C)
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Drive Utilization (ρ = λ / cμ)</span>
                    <strong
                      className="mono"
                      style={{ color: tapeStats.rho >= 1 ? 'var(--danger)' : tapeStats.rho > 0.75 ? 'var(--warn)' : 'var(--ok)' }}
                    >
                      {(tapeStats.rho * 100).toFixed(1)}%
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>P(All Drives Busy on Arrival)</span>
                    <span className="mono">{(tapeStats.pWait * 100).toFixed(1)}%</span>
                  </div>
                  <div className="kv-row">
                    <span>Mean Queue Wait (W_q)</span>
                    <strong className="mono">
                      {Number.isFinite(tapeStats.wqSec) ? `${tapeStats.wqSec.toFixed(1)} s` : '∞ (Unstable)'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Total Time to First Byte (W)</span>
                    <strong className="mono">
                      {Number.isFinite(tapeStats.totalSec)
                        ? `${(tapeStats.totalSec / 60).toFixed(2)} min (${tapeStats.totalSec.toFixed(0)} s)`
                        : '∞ (Queue Diverges!)'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${
                tapeStats.rho >= 1
                  ? 'lab-banner--danger'
                  : tapeStats.rho > 0.75
                  ? 'lab-banner--warn'
                  : 'lab-banner--ok'
              }`}
            >
              <div style={{ fontSize: '0.84rem' }}>
                {tapeStats.rho >= 1
                  ? `QUEUE UNSTABLE (ρ = ${(tapeStats.rho * 100).toFixed(0)}%): Recall arrivals exceed robotic drive capacity (${tapeDrives} drives × ${(60 / mountSec).toFixed(2)} mounts/min). Either add tape drives or batch objects by cartridge ID!`
                  : `With ${tapeDrives} LTO-9 drives at ${(tapeStats.rho * 100).toFixed(1)}% utilization, callers wait ${tapeStats.wqSec.toFixed(1)} s in queue + ${mountSec} s mount/seek = ${tapeStats.totalSec.toFixed(0)} s before 400 MB/s streaming begins.`}
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
