import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Activity, AlertTriangle, CheckCircle2, Gauge, Pause, Play, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

interface BandwidthOption {
  id: string;
  label: string;
  bps: number;
  pipeHeight: number;
}

interface RttOption {
  id: string;
  label: string;
  shortLabel: string;
  rttMs: number;
  distanceLabel: string;
  animDurationSec: number;
}

interface PacketSizeOption {
  id: string;
  label: string;
  bytes: number;
  pillWidth: number;
}

interface UtilizationOption {
  id: string;
  label: string;
  rho: number;
}

const BANDWIDTH_OPTIONS: BandwidthOption[] = [
  { id: '10m', label: '10 Mbps', bps: 10e6, pipeHeight: 28 },
  { id: '100m', label: '100 Mbps', bps: 100e6, pipeHeight: 42 },
  { id: '1g', label: '1 Gbps', bps: 1e9, pipeHeight: 58 },
  { id: '10g', label: '10 Gbps', bps: 10e9, pipeHeight: 74 },
];

const RTT_OPTIONS: RttOption[] = [
  {
    id: '2ms',
    label: '2 ms (Cross-AZ)',
    shortLabel: '2 ms',
    rttMs: 2,
    distanceLabel: '≤ 200 km metro / AZ',
    animDurationSec: 0.9,
  },
  {
    id: '30ms',
    label: '30 ms (Regional)',
    shortLabel: '30 ms',
    rttMs: 30,
    distanceLabel: '~3,000 km fiber',
    animDurationSec: 1.5,
  },
  {
    id: '100ms',
    label: '100 ms (Ocean)',
    shortLabel: '100 ms',
    rttMs: 100,
    distanceLabel: '~10,000 km cross-ocean',
    animDurationSec: 2.3,
  },
  {
    id: '200ms',
    label: '200 ms (Global)',
    shortLabel: '200 ms',
    rttMs: 200,
    distanceLabel: '~20,000 km subsea',
    animDurationSec: 3.1,
  },
];

const PACKET_SIZE_OPTIONS: PacketSizeOption[] = [
  { id: '64', label: '64 B', bytes: 64, pillWidth: 16 },
  { id: '1500', label: '1,500 B', bytes: 1500, pillWidth: 28 },
  { id: '9000', label: '9,000 B Jumbo', bytes: 9000, pillWidth: 44 },
];

const UTILIZATION_OPTIONS: UtilizationOption[] = [
  { id: '20', label: '20%', rho: 0.2 },
  { id: '60', label: '60%', rho: 0.6 },
  { id: '90', label: '90%', rho: 0.9 },
  { id: '98', label: '98%', rho: 0.98 },
];

function formatDurationMs(ms: number): string {
  if (ms >= 100) return `${ms.toFixed(1)} ms`;
  if (ms >= 1) return `${ms.toFixed(2)} ms`;
  const us = ms * 1000;
  if (us >= 10) return `${us.toFixed(1)} µs`;
  if (us >= 1) return `${us.toFixed(2)} µs`;
  return `${(us * 1000).toFixed(0)} ns`;
}

function formatBytes(bytes: number): string {
  if (bytes >= 1e6) {
    const mb = bytes / 1e6;
    return `${mb >= 100 ? mb.toFixed(0) : mb >= 10 ? mb.toFixed(1) : mb.toFixed(2)} MB`;
  }
  if (bytes >= 1e3) {
    const kb = bytes / 1e3;
    return `${kb >= 100 ? kb.toFixed(0) : kb.toFixed(1)} KB`;
  }
  return `${bytes.toFixed(0)} B`;
}

function formatPackets(count: number): string {
  if (count >= 1000) return `${Math.round(count).toLocaleString()} pkts`;
  if (count >= 10) return `${count.toFixed(0)} pkts`;
  return `${count.toFixed(1)} pkts`;
}

function formatRate(bps: number): string {
  if (bps >= 1e9) return `${(bps / 1e9).toFixed(2)} Gbps`;
  if (bps >= 1e6) return `${(bps / 1e6).toFixed(2)} Mbps`;
  return `${(bps / 1e3).toFixed(1)} kbps`;
}

// Precompute smooth M/M/1 hockey-stick path for SVG (x: rho 0..0.98, y: rho/(1-rho) clamped at 50)
function buildHockeyStickPath(): string {
  const pts: string[] = [];
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const rho = (i / steps) * 0.98;
    const mult = rho / (1 - rho); // 0 to 49
    const x = 36 + rho * 218;
    const y = 166 - (Math.min(mult, 50) / 50) * 134;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

const HOCKEY_PATH = buildHockeyStickPath();

export function PacketDelayBdpLab() {
  const { reducedMotion } = useSlidePlayback();

  const [bwId, setBwId] = useState<string>('10g');
  const [rttId, setRttId] = useState<string>('100ms');
  const [pktId, setPktId] = useState<string>('1500');
  const [utilId, setUtilId] = useState<string>('60');
  const [playing, setPlaying] = useState<boolean>(true);

  const scopeRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  const bw = BANDWIDTH_OPTIONS.find((o) => o.id === bwId) ?? BANDWIDTH_OPTIONS[3];
  const rtt = RTT_OPTIONS.find((o) => o.id === rttId) ?? RTT_OPTIONS[2];
  const pkt = PACKET_SIZE_OPTIONS.find((o) => o.id === pktId) ?? PACKET_SIZE_OPTIONS[1];
  const util = UTILIZATION_OPTIONS.find((o) => o.id === utilId) ?? UTILIZATION_OPTIONS[1];

  const metrics = useMemo(() => {
    const bits = pkt.bytes * 8;
    const dTransMs = (bits / bw.bps) * 1000;
    const dPropMs = rtt.rttMs / 2;
    const queueMult = util.rho / (1 - util.rho);
    const dQueueMs = queueMult * dTransMs;
    const avgQueuePkts = (util.rho * util.rho) / (1 - util.rho);
    const dProcMs = 0.01; // ~10 µs typical hardware header lookup
    const oneWayTotalMs = dProcMs + dQueueMs + dTransMs + dPropMs;

    // BDP = R * RTT
    const bdpBits = bw.bps * (rtt.rttMs / 1000);
    const bdpBytes = bdpBits / 8;
    const bdpPackets = bdpBytes / pkt.bytes;

    // Compare against a naive 64 KB unacknowledged window
    const naiveWindowBytes = 64000;
    const naiveThroughputBps = Math.min(bw.bps, (naiveWindowBytes * 8) / (rtt.rttMs / 1000));
    const naiveUtilPct = (naiveThroughputBps / bw.bps) * 100;

    // Dominant one-way delay
    let dominant: 'propagation' | 'transmission' | 'queueing' = 'propagation';
    if (dQueueMs >= dPropMs && dQueueMs >= dTransMs) {
      dominant = 'queueing';
    } else if (dTransMs >= dPropMs && dTransMs >= dQueueMs) {
      dominant = 'transmission';
    }

    return {
      dTransMs,
      dPropMs,
      queueMult,
      dQueueMs,
      avgQueuePkts,
      oneWayTotalMs,
      bdpBytes,
      bdpPackets,
      naiveThroughputBps,
      naiveUtilPct,
      dominant,
    };
  }, [bw, rtt, pkt, util]);

  // Visual packet count inside the animated pipe (scales cleanly 2..8 based on BDP)
  const visiblePipePackets = useMemo(() => {
    const logVal = Math.log10(Math.max(1, metrics.bdpPackets));
    return Math.min(8, Math.max(2, Math.round(logVal * 1.45) + 1));
  }, [metrics.bdpPackets]);

  // Queue slot visual fill (0..10 slots)
  const queueFilledSlots = useMemo(() => {
    if (util.rho <= 0.25) return 1;
    if (util.rho <= 0.65) return 3;
    if (util.rho <= 0.92) return 7;
    return 10;
  }, [util.rho]);

  const queueTone =
    util.rho >= 0.95 ? 'var(--danger)' : util.rho >= 0.85 ? 'var(--warn)' : 'var(--ok)';

  useGSAP(
    () => {
      const pills = gsap.utils.toArray<SVGGElement>('.pipe-packet-pill');
      const travelDistance = 285 - pkt.pillWidth;

      if (reducedMotion || !playing) {
        pills.forEach((pill, i) => {
          const staticOffset = 2 + (i / Math.max(1, pills.length)) * travelDistance;
          gsap.set(pill, { x: staticOffset, opacity: 0.95 });
        });
        return;
      }

      const dur = rtt.animDurationSec;

      pills.forEach((pill, i) => {
        const tl = gsap.timeline({ repeat: -1 });
        tl.fromTo(
          pill,
          { x: 0, opacity: 0.95 },
          {
            x: travelDistance,
            opacity: 1,
            duration: dur,
            ease: 'none',
          }
        );
        // Offset each packet cleanly along the pipe
        tl.progress(i / pills.length);
      });

      if (bannerRef.current) {
        gsap.fromTo(
          bannerRef.current,
          { opacity: 0.78, y: 3 },
          { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
        );
      }
    },
    {
      scope: scopeRef,
      dependencies: [bwId, rttId, pktId, utilId, playing, reducedMotion, visiblePipePackets],
    }
  );

  // Active point on the hockey-stick curve
  const pointX = 36 + util.rho * 218;
  const pointY = 166 - (Math.min(metrics.queueMult, 50) / 50) * 134;

  // Pipe geometry
  const pipeCenterY = 104;
  const pipeTopY = pipeCenterY - bw.pipeHeight / 2;

  const isSevereQueue = util.rho >= 0.95;
  const isFatPipe = bw.bps >= 1e9 && rtt.rttMs >= 100;

  return (
    <div ref={scopeRef}>
      <CustomLab
        title="Packet Delay Anatomy & Bandwidth–Delay Product (BDP) Pipe Simulator"
        badge="Live Physics"
        actions={
          <>
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                setBwId('10g');
                setRttId('100ms');
                setPktId('1500');
                setUtilId('60');
              }}
            >
              <Gauge size={13} /> 10G × 100ms (125 MB)
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                setBwId('10m');
                setRttId('30ms');
                setPktId('1500');
                setUtilId('98');
              }}
            >
              <Zap size={13} /> 98% Queue Blowup
            </button>
            <button
              type="button"
              className={`step-btn ${playing && !reducedMotion ? 'active' : ''}`}
              disabled={reducedMotion}
              onClick={() => setPlaying((p) => !p)}
              title={reducedMotion ? 'Paused due to reduced-motion preference' : 'Play/Pause pipe motion'}
            >
              {playing && !reducedMotion ? <Pause size={13} /> : <Play size={13} />}
              {playing && !reducedMotion ? 'Pause' : 'Play'}
            </button>
          </>
        }
      >
        {/* 4-Group Interactive Control Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.45rem 0.85rem',
            padding: '0.5rem 0.75rem',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Link Bandwidth (R) — Pipe Width
            </span>
            <div className="step-pills">
              {BANDWIDTH_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-pill mono ${bwId === opt.id ? 'active' : ''}`}
                  onClick={() => setBwId(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Distance / RTT — Pipe Length
            </span>
            <div className="step-pills">
              {RTT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-pill mono ${rttId === opt.id ? 'active' : ''}`}
                  onClick={() => setRttId(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Packet Size (L_pkt)
            </span>
            <div className="step-pills">
              {PACKET_SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-pill mono ${pktId === opt.id ? 'active' : ''}`}
                  onClick={() => setPktId(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Link Utilization <span style={{ textTransform: 'none' }}>(ρ = λ / μ)</span> — Router Load
            </span>
            <div className="step-pills">
              {UTILIZATION_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-pill mono ${utilId === opt.id ? 'active' : ''}`}
                  style={
                    utilId === opt.id && opt.rho >= 0.95
                      ? {
                          background: 'var(--danger-soft)',
                          borderColor: 'var(--danger-border)',
                          color: 'var(--danger)',
                        }
                      : utilId === opt.id && opt.rho >= 0.85
                      ? {
                          background: 'var(--warn-soft)',
                          borderColor: 'var(--warn-border)',
                          color: 'var(--warn)',
                        }
                      : undefined
                  }
                  onClick={() => setUtilId(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Dual Visual: Animated Pipe + Queueing Hockey-Stick */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.75fr) minmax(220px, 1fr)',
            gap: '0.75rem',
            alignItems: 'stretch',
          }}
        >
          {/* Left: Animated Network Pipe */}
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <span className="panel-box-title" style={{ margin: 0 }}>
                1. Network Pipe: Queue → Wire Serialization → Propagation
              </span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {rtt.distanceLabel} · {bw.label} · d_proc = 10 µs
              </span>
            </div>

            <svg
              viewBox="0 0 620 198"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Animated network pipe illustrating router queue, transmission delay L/R, propagation delay d/s, and bandwidth-delay product"
            >
              {/* Sender Box */}
              <rect x="8" y="64" width="84" height="80" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="50" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Sender
              </text>
              <text x="50" y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                L_pkt = {pkt.bytes} B
              </text>
              <text x="50" y="129" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
                ({(pkt.bytes * 8).toLocaleString()} b)
              </text>

              {/* Arrow Sender -> Router */}
              <line x1="92" y1="104" x2="112" y2="104" stroke="var(--border-strong)" strokeWidth="2" />
              <polygon points="110,99 118,104 110,109" fill="var(--border-strong)" />

              {/* Router Queue Buffer */}
              <rect
                x="118"
                y="54"
                width="98"
                height="100"
                rx="8"
                fill="var(--bg-elevated)"
                stroke={queueTone}
                strokeWidth="1.8"
              />
              <text x="167" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                Router Queue
              </text>
              <text x="167" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={queueTone}>
                ρ = {(util.rho * 100).toFixed(0)}% ({metrics.avgQueuePkts.toFixed(1)} pkts)
              </text>

              {/* 10 Queue Slots */}
              {Array.from({ length: 10 }).map((_, idx) => {
                const isFilled = idx < queueFilledSlots;
                const slotX = 126 + idx * 8.4;
                return (
                  <rect
                    key={idx}
                    x={slotX}
                    y="96"
                    width="6.4"
                    height="36"
                    rx="2"
                    fill={isFilled ? queueTone : 'var(--bg-subtle)'}
                    opacity={isFilled ? 0.85 : 0.65}
                    stroke="var(--border)"
                    strokeWidth="0.6"
                  />
                );
              })}

              <text x="167" y="146" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                d_queue ≈ {formatDurationMs(metrics.dQueueMs)}
              </text>

              {/* Pipe Body (width = bandwidth R, length = propagation delay) */}
              <rect
                x="216"
                y={pipeTopY}
                width="298"
                height={bw.pipeHeight}
                rx="6"
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth="1.8"
              />

              {/* Pipe Dimension Callouts */}
              <text x="365" y={Math.max(18, pipeTopY - 22)} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
                BDP Volume = {formatBytes(metrics.bdpBytes)} ({formatPackets(metrics.bdpPackets)} in flight)
              </text>
              <text x="365" y={Math.max(32, pipeTopY - 8)} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                One-way prop d/s = {formatDurationMs(metrics.dPropMs)} · RTT = {rtt.shortLabel}
              </text>

              {/* Animated Packets Flowing Inside Pipe */}
              <clipPath id="bdp-pipe-clip">
                <rect x="218" y={pipeTopY + 2} width="294" height={bw.pipeHeight - 4} rx="4" />
              </clipPath>
              <g clipPath="url(#bdp-pipe-clip)">
                {Array.from({ length: visiblePipePackets }).map((_, i) => {
                  const rowCount = bw.pipeHeight >= 58 ? 2 : 1;
                  const rowIdx = i % rowCount;
                  const pillH = rowCount === 2 ? 17 : Math.min(20, bw.pipeHeight - 10);
                  const yOffset =
                    rowCount === 2
                      ? pipeCenterY - pillH - 3 + rowIdx * (pillH + 6)
                      : pipeCenterY - pillH / 2;

                  return (
                    <g
                      key={`${bwId}-${rttId}-${pktId}-${i}`}
                      className="pipe-packet-pill"
                    >
                      <rect
                        x="220"
                        y={yOffset}
                        width={pkt.pillWidth}
                        height={pillH}
                        rx="4"
                        fill="var(--accent)"
                        stroke="var(--bg-elevated)"
                        strokeWidth="1"
                      />
                      {pkt.pillWidth >= 26 && (
                        <text
                          x={220 + pkt.pillWidth / 2}
                          y={yOffset + pillH / 2 + 3}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="#ffffff"
                        >
                          P{i + 1}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Bottom Annotation Under Pipe */}
              <line x1="218" y1="168" x2="512" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
              <text x="278" y="184" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">
                Serialization L_pkt/R = {formatDurationMs(metrics.dTransMs)}
              </text>
              <text x="448" y="184" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
                1-Way (+10 µs proc) ≈ {formatDurationMs(metrics.oneWayTotalMs)}
              </text>

              {/* Receiver Box */}
              <rect x="514" y="64" width="98" height="80" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
              <text x="563" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
                Receiver
              </text>
              <text x="563" y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                ACK returns
              </text>
              <text x="563" y="129" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                in {rtt.shortLabel} RTT
              </text>
            </svg>
          </div>

          {/* Right: Hockey-Stick Queueing Delay Curve */}
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <span className="panel-box-title" style={{ margin: 0 }}>
                2. Queueing Hockey Stick
              </span>
              <span className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: queueTone }}>
                {metrics.queueMult.toFixed(metrics.queueMult >= 10 ? 0 : 2)}× L/R
              </span>
            </div>

            <svg
              viewBox="0 0 270 198"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Queueing delay curve showing nonlinear hockey-stick explosion as link utilization rho approaches 100 percent"
            >
              {/* Grid lines */}
              <line x1="36" y1="32" x2="36" y2="166" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="36" y1="166" x2="256" y2="166" stroke="var(--border-strong)" strokeWidth="1.2" />
              {/* Vertical danger zone > 85% */}
              <rect x="221" y="32" width="35" height="134" fill="var(--danger-soft)" opacity="0.55" />
              <text x="238" y="45" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
                CLIFF
              </text>

              {/* Y-axis ticks */}
              <text x="31" y="169" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0×</text>
              <text x="31" y="102" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">25×</text>
              <text x="31" y="37" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">50×</text>

              {/* X-axis ticks */}
              <text x="36" y="180" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0%</text>
              <text x="145" y="180" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">50%</text>
              <text x="250" y="180" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">98%</text>
              <text x="145" y="194" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
                Link Utilization ρ = λ / μ
              </text>

              {/* Curve */}
              <path d={HOCKEY_PATH} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />

              {/* Guide lines to active point */}
              <line x1={pointX} y1={pointY} x2={pointX} y2="166" stroke={queueTone} strokeWidth="1.2" strokeDasharray="3 2" />
              <line x1="36" y1={pointY} x2={pointX} y2={pointY} stroke={queueTone} strokeWidth="1.2" strokeDasharray="3 2" />

              {/* Active operating point */}
              <circle cx={pointX} cy={pointY} r="7" fill={queueTone} opacity="0.22" />
              <circle cx={pointX} cy={pointY} r="4.5" fill={queueTone} stroke="var(--bg-elevated)" strokeWidth="1.5" />

              {/* Formula annotation */}
              <text x="50" y="52" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text-secondary)">
                W_q ≈ [ρ / (1−ρ)] · (L/R)
              </text>
              <text x="50" y="67" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                ρ={(util.rho * 100).toFixed(0)}% → {metrics.queueMult.toFixed(metrics.queueMult >= 10 ? 0 : 2)}× wait
              </text>
            </svg>
          </div>
        </div>

        {/* 4 Computed Quantitative Readouts */}
        <div className="lab-grid-4">
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderTop: '3px solid var(--teal)' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--teal)', textTransform: 'uppercase' }}>
              Transmission (L_pkt / R)
            </div>
            <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '0.15rem', color: 'var(--text)' }}>
              {formatDurationMs(metrics.dTransMs)}
            </div>
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
              {(pkt.bytes * 8).toLocaleString()} b ÷ {bw.label}
            </div>
          </div>

          <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderTop: '3px solid var(--accent)' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>
              Propagation (d / s)
            </div>
            <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '0.15rem', color: 'var(--text)' }}>
              {formatDurationMs(metrics.dPropMs)}
            </div>
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
              One-way ({rtt.shortLabel} RTT)
            </div>
          </div>

          <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderTop: `3px solid ${queueTone}` }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: queueTone, textTransform: 'uppercase' }}>
              Queueing Delay
            </div>
            <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '0.15rem', color: 'var(--text)' }}>
              {formatDurationMs(metrics.dQueueMs)}
            </div>
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
              {metrics.queueMult.toFixed(metrics.queueMult >= 10 ? 0 : 2)}× L/R (~{metrics.avgQueuePkts.toFixed(1)} queued)
            </div>
          </div>

          <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderTop: '3px solid var(--purple)' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--purple)', textTransform: 'uppercase' }}>
              BDP (R × RTT)
            </div>
            <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '0.15rem', color: 'var(--text)' }}>
              {formatBytes(metrics.bdpBytes)}
            </div>
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
              {formatPackets(metrics.bdpPackets)} in flight
            </div>
          </div>
        </div>

        {/* Dynamic Engineering Diagnosis Banner */}
        <div
          ref={bannerRef}
          className={`lab-banner ${
            isSevereQueue ? 'lab-banner--danger' : isFatPipe ? 'lab-banner--warn' : 'lab-banner--ok'
          }`}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {isSevereQueue ? (
              <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : isFatPipe ? (
              <Activity size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
              {isSevereQueue ? (
                <>
                  <strong>Queueing Cliff at 98% Load:</strong> Average wait jumps to{' '}
                  <strong className="mono">49× transmission time ({formatDurationMs(metrics.dQueueMs)})</strong> with ~48
                  packets stacked in the router buffer. Running links above ~80–85% causes tail latency to explode and
                  triggers buffer-overflow drops.
                </>
              ) : isFatPipe ? (
                <>
                  <strong>Long Fat Pipe ({bw.label} × {rtt.shortLabel}):</strong> Saturating this wire requires{' '}
                  <strong className="mono">
                    {formatBytes(metrics.bdpBytes)} ({formatPackets(metrics.bdpPackets)})
                  </strong>{' '}
                  continuously in flight! A sender capped at an old 64 KB unacknowledged window achieves only{' '}
                  <strong className="mono">
                    {formatRate(metrics.naiveThroughputBps)} ({metrics.naiveUtilPct.toFixed(2)}% utilization)
                  </strong>{' '}
                  — leaving {(100 - metrics.naiveUtilPct).toFixed(2)}% of the fiber completely empty.
                </>
              ) : (
                <>
                  <strong>
                    Dominant Delay:{' '}
                    {metrics.dominant === 'propagation'
                      ? 'Propagation (Distance / Speed of Light)'
                      : metrics.dominant === 'queueing'
                      ? 'Queueing (Router Backlog)'
                      : 'Transmission (Serialization L/R)'}
                    .
                  </strong>{' '}
                  Full pipe capacity is <strong className="mono">{formatBytes(metrics.bdpBytes)}</strong> (
                  <span className="mono">{formatPackets(metrics.bdpPackets)}</span>). A 64 KB in-flight window would
                  achieve <strong className="mono">{formatRate(metrics.naiveThroughputBps)}</strong> (
                  {metrics.naiveUtilPct >= 99.9 ? '100%' : `${metrics.naiveUtilPct.toFixed(1)}%`} of {bw.label}).
                </>
              )}
            </div>
          </div>
        </div>
      </CustomLab>
    </div>
  );
}
