import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';

type LabTab = 'amdahl' | 'iron';

const CORE_PRESETS = [1, 4, 16, 64, 128, 256] as const;

export function AmdahlIronLawLab({ initialTab = 'amdahl' }: { initialTab?: LabTab } = {}) {
  const [tab, setTab] = useState<LabTab>(initialTab);

  // Amdahl state (defaults highlight the classic 5% serial bottleneck on a 128-core server)
  const [parallelPct, setParallelPct] = useState(95.0);
  const [cores, setCores] = useState(128);

  // Iron Law state
  const [icMillions, setIcMillions] = useState(1000); // 1.0B instructions
  const [cpi, setCpi] = useState(1.5);
  const [freqGhz, setFreqGhz] = useState(3.0);

  // Amdahl calculations
  const p = parallelPct / 100;
  const s = 1 - p;
  const parallelAfter = p / cores;
  const totalRelativeTime = s + parallelAfter;
  const speedup = 1 / totalRelativeTime;
  const maxSpeedup = 1 / s;
  const efficiencyPct = (speedup / cores) * 100;
  const serialShareNowPct = (s / totalRelativeTime) * 100;

  // Chart geometry for Amdahl curve
  const chart = useMemo(() => {
    const W = 460;
    const H = 200;
    const padL = 44;
    const padR = 16;
    const padT = 18;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const yMax = Math.max(10, Math.ceil(Math.min(maxSpeedup * 1.15, 220) / 5) * 5);
    const xOf = (n: number) => padL + ((n - 1) / 255) * plotW;
    const yOf = (val: number) => padT + plotH - (Math.min(val, yMax) / yMax) * plotH;

    const sampleNs = [
      1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 80, 96, 112, 128, 144, 160, 176, 192, 208, 224, 240,
      256,
    ];
    const pts = sampleNs
      .map((n) => {
        const sp = 1 / (s + p / n);
        return `${xOf(n).toFixed(1)},${yOf(sp).toFixed(1)}`;
      })
      .join(' ');

    const ceilingY = yOf(maxSpeedup);
    const showCeiling = maxSpeedup <= yMax;
    const curX = xOf(cores);
    const curY = yOf(speedup);

    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((frac) => ({
      val: Math.round(yMax * frac),
      y: padT + plotH * (1 - frac),
    }));

    return { W, H, padL, padR, padT, padB, plotW, plotH, yMax, pts, ceilingY, showCeiling, curX, curY, xOf, yTicks };
  }, [p, s, cores, speedup, maxSpeedup]);

  // Iron Law calculations
  const clockPeriodNs = 1 / freqGhz; // 1 GHz => 1 ns period
  const totalCyclesBillions = (icMillions * cpi) / 1000;
  const cpuTimeMs = (icMillions * cpi) / (freqGhz * 1000); // (10^6 * cycles) / (10^9 cyc/s) * 1000 ms/s = ms

  const resetCurrent = () => {
    if (tab === 'amdahl') {
      setParallelPct(95.0);
      setCores(128);
    } else {
      setIcMillions(1000);
      setCpi(1.5);
      setFreqGhz(3.0);
    }
  };

  return (
    <CustomLab
      title="Iron Law & Amdahl’s Law Explorer"
      badge="Live Calculator"
      actions={
        <button type="button" className="step-btn" onClick={resetCurrent} title="Reset sliders">
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="step-pills">
        <button
          type="button"
          className={`step-pill ${tab === 'amdahl' ? 'active' : ''}`}
          onClick={() => setTab('amdahl')}
        >
          1. Amdahl’s Law (Multicore Cap)
        </button>
        <button
          type="button"
          className={`step-pill ${tab === 'iron' ? 'active' : ''}`}
          onClick={() => setTab('iron')}
        >
          2. Iron Law (IC × CPI × Clock Period)
        </button>
      </div>

      {tab === 'amdahl' ? (
        <>
          <div className="lab-grid-2">
            {/* Controls + Time Breakdown */}
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Workload &amp; Server Parameters
              </div>

              <label className="slider-control">
                <div className="kv-row">
                  <span>
                    Parallelizable fraction (<strong>p</strong>)
                  </span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {parallelPct.toFixed(1)}%{' '}
                    <span style={{ color: 'var(--danger)' }}>(serial {(100 - parallelPct).toFixed(1)}%)</span>
                  </span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={99.5}
                  step={0.5}
                  value={parallelPct}
                  onChange={(e) => setParallelPct(parseFloat(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>
                    CPU Cores (<strong>N</strong>)
                  </span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>
                    {cores} {cores === 1 ? 'core' : 'cores'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={256}
                  step={1}
                  value={cores}
                  onChange={(e) => setCores(parseInt(e.target.value, 10))}
                />
              </label>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                {CORE_PRESETS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`step-pill ${cores === n ? 'active' : ''}`}
                    onClick={() => setCores(n)}
                    style={{ padding: '0.16rem 0.48rem', fontSize: '0.72rem' }}
                  >
                    {n}c
                  </button>
                ))}
              </div>

              {/* Execution Time Comparison Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', paddingTop: '0.2rem', borderTop: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                  Execution Time Breakdown (Normalized to 1 Core = 100%)
                </div>
                <div>
                  <div className="kv-row" style={{ fontSize: '0.73rem', marginBottom: '0.15rem' }}>
                    <span>1 Core (Baseline)</span>
                    <span className="mono">100.0%</span>
                  </div>
                  <div style={{ display: 'flex', height: 14, borderRadius: 4, overflow: 'hidden', border: '1px solid var(--border)' }}>
                    <div
                      style={{ width: `${s * 100}%`, background: 'var(--danger)' }}
                      title={`Serial: ${(s * 100).toFixed(1)}%`}
                    />
                    <div
                      style={{ width: `${p * 100}%`, background: 'var(--accent)' }}
                      title={`Parallel: ${(p * 100).toFixed(1)}%`}
                    />
                  </div>
                </div>
                <div>
                  <div className="kv-row" style={{ fontSize: '0.73rem', marginBottom: '0.15rem' }}>
                    <span>{cores} Cores</span>
                    <span className="mono">{(totalRelativeTime * 100).toFixed(1)}%</span>
                  </div>
                  <div style={{ display: 'flex', height: 14, borderRadius: 4, overflow: 'hidden', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                    <div
                      style={{ width: `${s * 100}%`, background: 'var(--danger)' }}
                      title={`Serial (unchanged): ${(s * 100).toFixed(1)}%`}
                    />
                    <div
                      style={{ width: `${parallelAfter * 100}%`, background: 'var(--ok)' }}
                      title={`Parallel ÷ ${cores}: ${(parallelAfter * 100).toFixed(2)}%`}
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                  <span>
                    <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: 'var(--danger)', marginRight: 4 }} />
                    Serial (1 − p)
                  </span>
                  <span>
                    <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: 'var(--ok)', marginRight: 4 }} />
                    Parallel (p / N)
                  </span>
                </div>
              </div>
            </div>

            {/* Live Speedup Curve SVG */}
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Speedup Curve: S(N) = 1 / ((1 − p) + p / N)
              </div>
              <svg
                viewBox={`0 0 ${chart.W} ${chart.H}`}
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label={`Amdahl speedup curve for ${parallelPct}% parallel workload up to 256 cores`}
              >
                {/* Horizontal gridlines */}
                {chart.yTicks.map((t) => (
                  <g key={t.val}>
                    <line
                      x1={chart.padL}
                      y1={t.y}
                      x2={chart.W - chart.padR}
                      y2={t.y}
                      stroke="var(--border)"
                      strokeWidth="1"
                    />
                    <text
                      x={chart.padL - 6}
                      y={t.y + 3.5}
                      textAnchor="end"
                      fontSize="9.5"
                      fill="var(--text-muted)"
                    >
                      {t.val}×
                    </text>
                  </g>
                ))}

                {/* X-axis ticks */}
                {[1, 64, 128, 192, 256].map((n) => (
                  <text
                    key={n}
                    x={chart.xOf(n)}
                    y={chart.H - 10}
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="var(--text-muted)"
                  >
                    {n}
                  </text>
                ))}

                {/* Asymptotic ceiling */}
                {chart.showCeiling && (
                  <>
                    <line
                      x1={chart.padL}
                      y1={chart.ceilingY}
                      x2={chart.W - chart.padR}
                      y2={chart.ceilingY}
                      stroke="var(--danger)"
                      strokeWidth="1.5"
                      strokeDasharray="5 4"
                    />
                    <text
                      x={chart.W - chart.padR - 4}
                      y={Math.max(12, chart.ceilingY - 5)}
                      textAnchor="end"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="var(--danger)"
                    >
                      Ceiling (∞ cores): {maxSpeedup.toFixed(1)}×
                    </text>
                  </>
                )}

                {/* Speedup Curve */}
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  points={chart.pts}
                />

                {/* Crosshair + Current Point */}
                <line
                  x1={chart.curX}
                  y1={chart.curY}
                  x2={chart.curX}
                  y2={chart.H - chart.padB}
                  stroke="var(--ok)"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={chart.curX}
                  cy={chart.curY}
                  r="5.5"
                  fill="var(--ok)"
                  stroke="var(--bg-elevated)"
                  strokeWidth="2"
                />
                <text
                  x={chart.curX > 310 ? chart.curX - 10 : chart.curX + 10}
                  y={Math.max(24, chart.curY - 8)}
                  textAnchor={chart.curX > 310 ? 'end' : 'start'}
                  fontSize="10.5"
                  fontWeight="700"
                  fill="var(--text)"
                >
                  {speedup.toFixed(2)}× @ {cores}c
                </text>
              </svg>

              {/* 4 Compact KPIs */}
              <div className="lab-grid-4" style={{ gap: '0.45rem' }}>
                <div style={{ padding: '0.35rem 0.5rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>Speedup</div>
                  <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent)' }}>
                    {speedup.toFixed(2)}×
                  </div>
                </div>
                <div style={{ padding: '0.35rem 0.5rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>Max (∞ cores)</div>
                  <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--danger)' }}>
                    {maxSpeedup.toFixed(1)}×
                  </div>
                </div>
                <div style={{ padding: '0.35rem 0.5rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>Core Efficiency</div>
                  <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: efficiencyPct < 25 ? 'var(--warn)' : 'var(--ok)' }}>
                    {efficiencyPct.toFixed(1)}%
                  </div>
                </div>
                <div style={{ padding: '0.35rem 0.5rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>Time in Serial</div>
                  <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text)' }}>
                    {serialShareNowPct.toFixed(0)}%
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={`lab-banner ${efficiencyPct < 25 ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
            <div style={{ fontSize: '0.84rem' }}>
              <strong>Insight:</strong> With a{' '}
              <span className="mono">{(100 - parallelPct).toFixed(1)}%</span> serial bottleneck, throwing{' '}
              <span className="mono">{cores}</span> cores at this workload yields only{' '}
              <strong className="mono">{speedup.toFixed(2)}×</strong> speedup —{' '}
              <strong>{serialShareNowPct.toFixed(0)}%</strong> of the remaining runtime is now spent waiting on
              the single unparallelized serial section!
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Iron Law Interactive Panel */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                setIcMillions(1000);
                setCpi(1.5);
                setFreqGhz(3.0);
              }}
            >
              Preset: Balanced (3.0 GHz, CPI 1.5)
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                setIcMillions(1000);
                setCpi(2.8);
                setFreqGhz(5.0);
              }}
            >
              Preset: Megahertz Trap (5.0 GHz, CPI 2.8)
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                setIcMillions(700);
                setCpi(1.4);
                setFreqGhz(3.0);
              }}
            >
              Preset: Smarter Algorithm (-30% IC)
            </button>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Three Factors of the Iron Law
              </div>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Instruction Count (<strong>IC</strong>)</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {(icMillions / 1000).toFixed(2)}B ins
                  </span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={2000}
                  step={50}
                  value={icMillions}
                  onChange={(e) => setIcMillions(parseInt(e.target.value, 10))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Cycles Per Instruction (<strong>CPI</strong>)</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>
                    {cpi.toFixed(1)} cyc/ins (IPC {(1 / cpi).toFixed(2)})
                  </span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={4.0}
                  step={0.1}
                  value={cpi}
                  onChange={(e) => setCpi(parseFloat(e.target.value))}
                />
                <span style={{ fontSize: '0.69rem', color: 'var(--text-faint)' }}>
                  {cpi < 1.0
                    ? 'CPI < 1.0: modern superscalar core completing >1 ins/tick (Ch. 4 preview)'
                    : cpi >= 2.2
                    ? `High CPI: at ${freqGhz.toFixed(1)} GHz, a 100 ns RAM miss stalls ~${Math.round(100 * freqGhz)} cycles!`
                    : 'CPI < 1.0 = superscalar (>1 ins/tick, Ch. 4); CPI > 1.0 = stalls & RAM waits'}
                </span>
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Clock Frequency (<strong>f</strong>)</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>
                    {freqGhz.toFixed(1)} GHz (T = {clockPeriodNs.toFixed(3)} ns)
                  </span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={6.0}
                  step={0.1}
                  value={freqGhz}
                  onChange={(e) => setFreqGhz(parseFloat(e.target.value))}
                />
              </label>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.65rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Computed Execution Time
              </div>

              <div className="mono" style={{ padding: '0.65rem 0.85rem', borderRadius: 8, background: 'var(--bg-code)', border: '1px solid var(--border)', fontSize: '0.8rem', lineHeight: 1.7 }}>
                <div>CPU Time = IC × CPI × Clock Period</div>
                <div>
                  = {(icMillions / 1000).toFixed(2)}B × {cpi.toFixed(1)} × {clockPeriodNs.toFixed(3)} ns
                </div>
                <div style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '1.05rem', marginTop: '0.2rem' }}>
                  = {cpuTimeMs.toFixed(1)} ms
                </div>
              </div>

              <div className="kv-list">
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Total Clock Cycles (IC × CPI)</span>
                  <strong className="mono">{totalCyclesBillions.toFixed(2)}B cycles</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Clock Period (1 / f)</span>
                  <strong className="mono">{clockPeriodNs.toFixed(3)} ns / cycle</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Effective Throughput (IPC = 1 / CPI)</span>
                  <strong className="mono">{(1 / cpi).toFixed(2)} ins / cycle</strong>
                </div>
              </div>
            </div>
          </div>

          <div className={`lab-banner ${freqGhz >= 4.5 && cpi >= 2.2 ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
            <div style={{ fontSize: '0.84rem' }}>
              {freqGhz >= 4.5 && cpi >= 2.2 ? (
                <>
                  <strong>Megahertz Trap Triggered:</strong> At{' '}
                  <span className="mono">{freqGhz.toFixed(1)} GHz</span> (only{' '}
                  <span className="mono">{clockPeriodNs.toFixed(3)} ns</span>/tick), every ~100 ns trip to RAM
                  burns <strong>~{Math.round(100 * freqGhz)} cycles</strong> — inflating CPI so this{' '}
                  <span className="mono">{cpuTimeMs.toFixed(1)} ms</span> run loses to a balanced 3.0 GHz core
                  (500.0 ms)!
                </>
              ) : (
                <>
                  <strong>Takeaway:</strong> Clock speed alone never tells you how fast a program runs — click{' '}
                  <strong>Megahertz Trap</strong> above to see a 5.0 GHz core (560 ms) lose to a 3.0 GHz core
                  (500 ms), or try <strong>Smarter Algorithm</strong> (-30% IC → 326.7 ms)!
                </>
              )}
            </div>
          </div>
        </>
      )}
    </CustomLab>
  );
}
