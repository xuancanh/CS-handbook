import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type StrategyId = 'tas' | 'ttas-backoff' | 'false-sharing' | 'sharded-padded';

interface StrategyProfile {
  id: StrategyId;
  short: string;
  title: string;
  alpha: number; // Serialization fraction (Amdahl contention)
  beta: number; // Coherence crosstalk penalty (USL retrograde term)
  rfoPerAttempt: number;
  lineMode: 'shared-lock' | 'quiet-spin' | 'false-shared-array' | 'padded-shards';
  summary: string;
  fixHint: string;
}

const STRATEGIES: Record<StrategyId, StrategyProfile> = {
  tas: {
    id: 'tas',
    short: 'Coarse TAS',
    title: 'Naive Test-and-Set Spinlock',
    alpha: 0.04,
    beta: 0.0085,
    rfoPerAttempt: 12.5,
    lineMode: 'shared-lock',
    summary:
      'Every spinning core executes atomic XCHG/CAS in a tight loop, firing Read-For-Ownership (RFO) invalidations even while the lock is held.',
    fixHint:
      'Replace TAS with TTAS + exponential backoff (spin in MESI Shared state) or an MCS queue lock so waiters spin on local cache lines.',
  },
  'ttas-backoff': {
    id: 'ttas-backoff',
    short: 'TTAS + Backoff',
    title: 'Test-and-Test-and-Set + Backoff',
    alpha: 0.035,
    beta: 0.0028,
    rfoPerAttempt: 2.2,
    lineMode: 'quiet-spin',
    summary:
      'Waiters poll with plain loads in MESI Shared state (0 bus RFOs while held), hitting a smaller thundering-herd burst only on unlock.',
    fixHint:
      'At 32–64 cores, single-lock serialization (alpha = 0.035) still caps speedup; shard the critical section or switch to Flat Combining / MCS.',
  },
  'false-sharing': {
    id: 'false-sharing',
    short: 'False-Shared Array',
    title: 'Lock-Free Counters Packed in One 64 B Line',
    alpha: 0.005,
    beta: 0.0095,
    rfoPerAttempt: 14.0,
    lineMode: 'false-shared-array',
    summary:
      'Threads touch distinct array slots counter[0..7], but 8 x 8-byte uint64_t values share one 64-byte cache line—causing constant M <-> I ping-pong!',
    fixHint:
      'Pad each per-core slot with alignas(64) (C++11) or CachePadded<T> (Rust crossbeam) so independent cores own distinct 64 B lines.',
  },
  'sharded-padded': {
    id: 'sharded-padded',
    short: '64 B Padded Shards',
    title: '8-Way Sharded Locks + alignas(64) Padding',
    alpha: 0.005,
    beta: 0.00018,
    rfoPerAttempt: 0.25,
    lineMode: 'padded-shards',
    summary:
      'Independent shards live on separate 64-byte cache lines; serialization drops 8x and coherence crosstalk stays minimal across 64 cores.',
    fixHint:
      'Optimal scaling for partitionable state. For read-mostly global state, pair with Left-Right double buffering or RCU.',
  },
};

const STEP_LABELS = [
  '0. Predict (Initial)',
  '1. Inspect 64 B Cache & MESI',
  '2. Measure USL Curve & N_peak',
  '3. Diagnose & Fix',
] as const;

function computeUsl(n: number, alpha: number, beta: number): number {
  return n / (1 + alpha * (n - 1) + beta * n * (n - 1));
}

function computeAmdahl(n: number, alpha: number): number {
  return n / (1 + alpha * (n - 1));
}

export function ContentionThroughputLab() {
  const { reducedMotion } = useSlidePlayback();
  const [strategyId, setStrategyId] = useState<StrategyId>('tas');
  const [cores, setCores] = useState<number>(32);
  const [step, setStep] = useState<number>(0); // Step 0 for POE Predict-Observe-Explain
  const containerRef = useRef<HTMLDivElement>(null);

  const profile = STRATEGIES[strategyId];

  const metrics = useMemo(() => {
    const usl = computeUsl(cores, profile.alpha, profile.beta);
    const amdahl = computeAmdahl(cores, profile.alpha);
    const nPeakRaw = Math.sqrt((1 - profile.alpha) / profile.beta);
    const nPeak = Math.max(1, Math.floor(nPeakRaw));
    const peakThroughput = computeUsl(nPeak, profile.alpha, profile.beta);
    const isRetrograde = cores > nPeak;
    const rfoRate = Math.round(cores * profile.rfoPerAttempt * (step >= 1 ? 1 : 0));
    const coherencePenaltyPct = Math.max(0, ((amdahl - usl) / amdahl) * 100);
    return {
      usl,
      amdahl,
      nPeak,
      peakThroughput,
      isRetrograde,
      rfoRate,
      coherencePenaltyPct,
    };
  }, [cores, profile, step]);

  // Precompute curve points for N = 1..64
  const chartData = useMemo(() => {
    const sampleNs = [1, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64];
    const uslPts = sampleNs.map((n) => ({
      n,
      y: computeUsl(n, profile.alpha, profile.beta),
    }));
    const amdahlPts = sampleNs.map((n) => ({
      n,
      y: computeAmdahl(n, profile.alpha),
    }));
    const maxY = Math.max(
      18,
      ...amdahlPts.map((p) => p.y),
      ...uslPts.map((p) => p.y)
    );
    return { uslPts, amdahlPts, maxY };
  }, [profile]);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ctl-anim-target',
        { opacity: 0.55, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, strategyId, reducedMotion] }
  );

  // SVG chart helpers (viewBox 420 x 190)
  const padL = 42;
  const padR = 16;
  const padT = 16;
  const padB = 30;
  const plotW = 420 - padL - padR;
  const plotH = 190 - padT - padB;
  const xForN = (n: number) => padL + ((n - 1) / 63) * plotW;
  const yForC = (c: number) => padT + plotH - Math.min(1, c / chartData.maxY) * plotH;

  const uslPath = chartData.uslPts
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xForN(p.n).toFixed(1)} ${yForC(p.y).toFixed(1)}`)
    .join(' ');
  const amdahlPath = chartData.amdahlPts
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xForN(p.n).toFixed(1)} ${yForC(p.y).toFixed(1)}`)
    .join(' ');

  const coreStates = useMemo(() => {
    if (profile.lineMode === 'shared-lock') {
      return [
        { name: 'Core 0', state: 'M', note: 'Holds lock (owns line)', tone: 'ok' },
        { name: 'Core 1', state: step >= 1 ? 'I / RFO' : 'Wait', note: 'XCHG invalidates line', tone: 'danger' },
        { name: 'Core 2', state: step >= 1 ? 'I / RFO' : 'Wait', note: 'XCHG invalidates line', tone: 'danger' },
        { name: 'Core 3', state: step >= 1 ? 'I / RFO' : 'Wait', note: 'Interconnect saturated', tone: 'danger' },
      ];
    }
    if (profile.lineMode === 'quiet-spin') {
      return [
        { name: 'Core 0', state: 'M', note: 'Holds lock', tone: 'ok' },
        { name: 'Core 1', state: 'S', note: 'Quiet local read', tone: 'accent' },
        { name: 'Core 2', state: 'S', note: 'Quiet local read', tone: 'accent' },
        { name: 'Core 3', state: 'S', note: '0 RFOs until unlock', tone: 'accent' },
      ];
    }
    if (profile.lineMode === 'false-shared-array') {
      return [
        { name: 'Core 0', state: 'M → I', note: 'Writes offset 0x00', tone: 'warn' },
        { name: 'Core 1', state: 'I → M', note: 'Writes offset 0x08', tone: 'danger' },
        { name: 'Core 2', state: 'I', note: 'Stalled on line 0x00', tone: 'danger' },
        { name: 'Core 3', state: 'I', note: '64 B line ping-pong', tone: 'danger' },
      ];
    }
    return [
      { name: 'Core 0', state: 'M', note: 'Line 0x000 (Shard 0)', tone: 'ok' },
      { name: 'Core 1', state: 'M', note: 'Line 0x040 (Shard 1)', tone: 'ok' },
      { name: 'Core 2', state: 'M', note: 'Line 0x080 (Shard 2)', tone: 'ok' },
      { name: 'Core 3', state: 'M', note: 'Zero line collisions', tone: 'ok' },
    ];
  }, [profile.lineMode, step]);

  const bannerTone =
    step === 0
      ? ''
      : strategyId === 'sharded-padded'
      ? 'lab-banner--ok'
      : metrics.isRetrograde
      ? 'lab-banner--danger'
      : 'lab-banner--warn';

  return (
    <CustomLab
      title="Contention Physics & Universal Scalability Law (USL) Simulator"
      badge="POE Simulator"
    >
      <div ref={containerRef} className="lab-card">
        {/* Top Controls: Strategy Pills & Core Count Slider */}
        <div className="prim-header">
          <div className="step-pills" role="group" aria-label="Synchronization Strategy">
            {(Object.keys(STRATEGIES) as StrategyId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${strategyId === id ? 'active' : ''}`}
                onClick={() => {
                  setStrategyId(id);
                  setStep(0);
                }}
              >
                {STRATEGIES[id].short}
              </button>
            ))}
          </div>

          <div className="prim-controls">
            <button
              type="button"
              className="step-btn"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <span className="slide-counter">{STEP_LABELS[step]}</span>
            <button
              type="button"
              className="step-btn primary"
              disabled={step === STEP_LABELS.length - 1}
              onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
            >
              Next <ChevronRight size={14} />
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                setStep(0);
                setCores(32);
              }}
              title="Reset lab to Step 0"
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>
        </div>

        {/* Core Count Slider + Step Pills */}
        <div className="lab-grid-2" style={{ alignItems: 'center' }}>
          <label className="slider-control">
            <div className="kv-row">
              <span>
                Active Hardware Cores (<span className="mono">N</span>)
              </span>
              <strong className="mono" style={{ color: 'var(--accent)' }}>
                {cores} cores
              </strong>
            </div>
            <input
              type="range"
              min={1}
              max={64}
              step={1}
              value={cores}
              onChange={(e) => setCores(Number(e.target.value))}
            />
          </label>

          <div className="step-pills" style={{ justifyContent: 'flex-end' }}>
            {STEP_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {idx}. {lbl.slice(3)}
              </button>
            ))}
          </div>
        </div>

        {/* Main 2-Column Interactive Stage */}
        <div className="lab-grid-2">
          {/* Left: 4-Core MESI & 64B Cache Line Inspector */}
          <div className="panel-box ctl-anim-target">
            <h4 className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Cpu size={14} /> 64-Byte Cache Line & MESI Coherence State
            </h4>
            <div className="lab-grid-2" style={{ gap: '0.5rem', marginBottom: '0.65rem' }}>
              {coreStates.map((c) => {
                const badgeColor =
                  c.tone === 'ok'
                    ? 'var(--ok)'
                    : c.tone === 'accent'
                    ? 'var(--accent)'
                    : c.tone === 'warn'
                    ? 'var(--warn)'
                    : 'var(--danger)';
                const badgeBg =
                  c.tone === 'ok'
                    ? 'var(--ok-soft)'
                    : c.tone === 'accent'
                    ? 'var(--accent-soft)'
                    : c.tone === 'warn'
                    ? 'var(--warn-soft)'
                    : 'var(--danger-soft)';
                return (
                  <div
                    key={c.name}
                    style={{
                      padding: '0.45rem 0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                      background: 'var(--bg-subtle)',
                    }}
                  >
                    <div className="kv-row" style={{ alignItems: 'center' }}>
                      <strong style={{ fontSize: '0.78rem' }}>{c.name}</strong>
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          color: step >= 1 ? badgeColor : 'var(--text-muted)',
                          background: step >= 1 ? badgeBg : 'var(--bg-elevated)',
                          padding: '0.08rem 0.4rem',
                          borderRadius: 4,
                        }}
                      >
                        {step >= 1 ? c.state : 'Predict?'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      {step >= 1 ? c.note : 'Advance to Step 1 to reveal MESI traffic'}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 64-byte Cache Line Layout Bar */}
            <div
              style={{
                padding: '0.5rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-code)',
                border: '1px solid var(--border)',
              }}
            >
              <div
                className="mono"
                style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}
              >
                {profile.lineMode === 'padded-shards'
                  ? 'Memory Layout: 64 B Isolated Cache Lines (0x000, 0x040, 0x080...)'
                  : profile.lineMode === 'false-shared-array'
                  ? 'Single 64 B Line [0x00..0x3F]: 8 independent u64 slots collide!'
                  : 'Single 64 B Line [0x00..0x3F]: Lock word + guarded fields'}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '0.22rem' }}>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((slot) => {
                  const isHot =
                    profile.lineMode === 'false-shared-array' ||
                    (profile.lineMode !== 'padded-shards' && slot === 0);
                  const isSeparated = profile.lineMode === 'padded-shards';
                  return (
                    <div
                      key={slot}
                      className="mono"
                      style={{
                        textAlign: 'center',
                        fontSize: '0.67rem',
                        padding: '0.24rem 0.1rem',
                        borderRadius: 4,
                        border: `1px solid ${
                          isSeparated
                            ? 'var(--ok-border)'
                            : isHot
                            ? 'var(--danger-border)'
                            : 'var(--border)'
                        }`,
                        background: isSeparated
                          ? 'var(--ok-soft)'
                          : isHot
                          ? 'var(--danger-soft)'
                          : 'var(--bg-elevated)',
                        color: 'var(--text)',
                      }}
                    >
                      {isSeparated ? `L${slot}` : profile.lineMode === 'false-shared-array' ? `c[${slot}]` : slot === 0 ? 'LOCK' : `+${slot * 8}B`}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Universal Scalability Law Plot */}
          <div className="panel-box ctl-anim-target">
            <h4 className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Activity size={14} /> Throughput C(N) = N / (1 + alpha(N-1) + beta·N(N-1))
            </h4>
            <svg
              viewBox="0 0 420 190"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Universal Scalability Law throughput curve comparing Amdahl ceiling and retrograde collapse across 1 to 64 cores"
            >
              {/* Grid lines */}
              {[0.25, 0.5, 0.75, 1].map((frac) => {
                const y = padT + plotH * (1 - frac);
                const val = (chartData.maxY * frac).toFixed(0);
                return (
                  <g key={frac}>
                    <line x1={padL} y1={y} x2={420 - padR} y2={y} stroke="var(--border)" strokeDasharray="3 3" />
                    <text x={padL - 6} y={y + 3} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {val}x
                    </text>
                  </g>
                );
              })}

              {/* Axes */}
              <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1={padL} y1={padT + plotH} x2={420 - padR} y2={padT + plotH} stroke="var(--border-strong)" strokeWidth="1.2" />

              {/* X-axis ticks */}
              {[1, 16, 32, 48, 64].map((tick) => (
                <text
                  key={tick}
                  x={xForN(tick)}
                  y={padT + plotH + 14}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  {tick}
                </text>
              ))}
              <text x={padL + plotW / 2} y={185} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                Cores (N)
              </text>

              {/* Step 0 placeholder or Step >= 2 full curve */}
              {step >= 2 ? (
                <>
                  {/* Amdahl Curve (dashed) */}
                  <path d={amdahlPath} fill="none" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="5 4" />
                  {/* USL Curve */}
                  <path
                    d={uslPath}
                    fill="none"
                    stroke={metrics.isRetrograde ? 'var(--danger)' : 'var(--ok)'}
                    strokeWidth="2.4"
                  />

                  {/* N_peak marker if <= 64 */}
                  {metrics.nPeak <= 64 && (
                    <g>
                      <line
                        x1={xForN(metrics.nPeak)}
                        y1={padT}
                        x2={xForN(metrics.nPeak)}
                        y2={padT + plotH}
                        stroke="var(--warn)"
                        strokeWidth="1.2"
                        strokeDasharray="3 2"
                      />
                      <text
                        x={Math.min(365, xForN(metrics.nPeak) + 4)}
                        y={padT + 12}
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--warn)"
                      >
                        Peak N={metrics.nPeak} ({metrics.peakThroughput.toFixed(1)}x)
                      </text>
                    </g>
                  )}

                  {/* Active N dot */}
                  <circle
                    cx={xForN(cores)}
                    cy={yForC(metrics.usl)}
                    r="5.5"
                    fill={metrics.isRetrograde ? 'var(--danger)' : 'var(--accent)'}
                    stroke="var(--bg-elevated)"
                    strokeWidth="2"
                  />
                </>
              ) : (
                <text
                  x={padL + plotW / 2}
                  y={padT + plotH / 2}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="600"
                  fill="var(--text-muted)"
                >
                  Predict throughput at N={cores}, then advance to Step 2
                </text>
              )}
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              <span>Dashed: Amdahl (beta = 0)</span>
              <span>Solid: USL (alpha = {profile.alpha}, beta = {profile.beta})</span>
            </div>
          </div>
        </div>

        {/* Bottom Metrics Strip */}
        <div className="lab-grid-4">
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>Effective Speedup C({cores})</div>
            <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: step >= 2 ? 'var(--text)' : 'var(--text-muted)' }}>
              {step >= 2 ? `${metrics.usl.toFixed(2)}x` : '? (Predict)'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>Retrograde Peak N_peak</div>
            <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: step >= 2 ? 'var(--warn)' : 'var(--text-muted)' }}>
              {step >= 2 ? (metrics.nPeak > 64 ? '> 64 cores' : `${metrics.nPeak} cores`) : '?'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>Coherence Loss vs Amdahl</div>
            <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: step >= 2 ? 'var(--danger)' : 'var(--text-muted)' }}>
              {step >= 2 ? `-${metrics.coherencePenaltyPct.toFixed(1)}%` : '?'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>Bus RFOs / 100 Attempts</div>
            <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: step >= 1 ? 'var(--accent)' : 'var(--text-muted)' }}>
              {step >= 1 ? `${metrics.rfoRate}` : '?'}
            </div>
          </div>
        </div>

        {/* POE Banner */}
        <div className={`lab-banner ${bannerTone}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.84rem' }}>
            {step === 3 && strategyId === 'sharded-padded' ? (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertTriangle
                size={17}
                style={{
                  color: step >= 2 && metrics.isRetrograde ? 'var(--danger)' : 'var(--accent)',
                  flexShrink: 0,
                  marginTop: 2,
                }}
              />
            )}
            <div>
              <strong>{profile.title}:</strong>{' '}
              {step === 0
                ? `Before stepping forward: with ${cores} cores active, will throughput keep rising toward Amdahl's ceiling or bend backward (retrograde)?`
                : step === 1
                ? profile.summary
                : step === 2
                ? `At N=${cores}, USL throughput is ${metrics.usl.toFixed(2)}x vs. Amdahl ceiling ${metrics.amdahl.toFixed(2)}x (${
                    metrics.isRetrograde
                      ? `RETROGRADE COLLAPSE past N_peak = ${metrics.nPeak} cores!`
                      : `peak is at N_peak = ${metrics.nPeak} cores`
                  }).`
                : profile.fixHint}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
