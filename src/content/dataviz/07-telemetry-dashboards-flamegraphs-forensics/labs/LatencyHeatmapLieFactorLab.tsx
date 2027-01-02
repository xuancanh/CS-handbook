import { useMemo, useState } from 'react';
import { AlertTriangle, Flame, RotateCcw, Scale } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ForensicsTab = 'bimodal' | 'lieFactor';

const LATENCY_BUCKETS = [
  { label: '5-10ms', mid: 7.5 },
  { label: '10-20ms', mid: 15 },
  { label: '20-40ms', mid: 30 },
  { label: '40-80ms', mid: 60 },
  { label: '80-160ms', mid: 120 },
  { label: '160-320ms', mid: 240 },
];

const TIME_SLICES = ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7'];

export function LatencyHeatmapLieFactorLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<ForensicsTab>('bimodal');

  // Tab 1: Bimodal latency simulator
  const [slowModeSharePct, setSlowModeSharePct] = useState<number>(18);
  const [slowModeMs, setSlowModeMs] = useState<number>(240);

  // Tab 2: Lie Factor & Axis Truncation simulator
  const [baselineMin, setBaselineMin] = useState<number>(92); // 0 = honest, 92 = truncated
  const [valA, setValA] = useState<number>(96);
  const [valB, setValB] = useState<number>(100);

  const bimodalSim = useMemo(() => {
    const pSlow = slowModeSharePct / 100;
    const fastMs = 12;
    const meanMs = (1 - pSlow) * fastMs + pSlow * slowModeMs;
    const p50Ms = pSlow >= 0.5 ? slowModeMs : fastMs;
    const p95Ms = pSlow >= 0.05 ? slowModeMs : fastMs;

    // 8 time slices x 6 log-latency buckets
    const grid = TIME_SLICES.map((_, tIdx) => {
      // Slight temporal jitter in slow-mode density around t4-t5
      const localSlow = Math.min(0.95, Math.max(0.02, pSlow + (tIdx === 4 || tIdx === 5 ? 0.08 : -0.02)));
      const slowBucketIdx = slowModeMs >= 160 ? 5 : slowModeMs >= 80 ? 4 : 3;
      return LATENCY_BUCKETS.map((__, bIdx) => {
        if (bIdx === 1) return Math.round((1 - localSlow) * 85);
        if (bIdx === 0) return Math.round((1 - localSlow) * 15);
        if (bIdx === slowBucketIdx) return Math.round(localSlow * 100);
        return 1;
      });
    });

    return { meanMs, p50Ms, p95Ms, grid };
  }, [slowModeSharePct, slowModeMs]);

  const lieSim = useMemo(() => {
    const dataMax = Math.max(valA, valB, 100);
    const clampedBase = Math.min(baselineMin, Math.min(valA, valB) - 1);
    const span = Math.max(1, dataMax - clampedBase);
    const hA = ((valA - clampedBase) / span) * 100;
    const hB = ((valB - clampedBase) / span) * 100;

    const dataPctChange = ((valB - valA) / Math.max(1, valA)) * 100;
    const visualPctChange = ((hB - hA) / Math.max(0.1, hA)) * 100;
    const lieFactor =
      Math.abs(dataPctChange) < 0.01 ? 1 : visualPctChange / dataPctChange;

    return { clampedBase, hA, hB, dataPctChange, visualPctChange, lieFactor };
  }, [baselineMin, valA, valB]);

  const transitionCss = reducedMotion ? 'none' : 'all 0.2s ease';

  const handleReset = () => {
    setSlowModeSharePct(18);
    setSlowModeMs(240);
    setBaselineMin(92);
    setValA(96);
    setValB(100);
  };

  return (
    <CustomLab
      title="Interactive Lab: Bimodal Latency Heatmaps & Lie-Factor Forensics"
      badge="Telemetry Forensics"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'bimodal' ? 'active' : ''}`}
            onClick={() => setTab('bimodal')}
          >
            <Flame size={13} /> Bimodal Heatmap vs. Mean/P50
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'lieFactor' ? 'active' : ''}`}
            onClick={() => setTab('lieFactor')}
          >
            <Scale size={13} /> Lie-Factor &amp; Truncated Axis
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'bimodal' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-banner lab-banner--warn">
            <span style={{ fontSize: '0.82rem' }}>
              <strong>The Bimodal Trap:</strong> Requests either hit Redis (<strong>12 ms</strong>)
              or hit cold DB fallback (<strong>{slowModeMs} ms</strong>). Notice how the{' '}
              <strong>Mean ({bimodalSim.meanMs.toFixed(0)} ms)</strong> sits in an empty valley where
              almost zero real requests land!
            </span>
          </div>

          <div className="lab-grid-2">
            <label className="slider-control panel-box">
              <span>
                Cache-Miss / Slow Mode Share:{' '}
                <strong className="mono">{slowModeSharePct}%</strong>
              </span>
              <input
                type="range"
                min={2}
                max={45}
                step={1}
                value={slowModeSharePct}
                onChange={(e) => setSlowModeSharePct(Number(e.target.value))}
              />
            </label>
            <label className="slider-control panel-box">
              <span>
                Slow Mode Latency: <strong className="mono">{slowModeMs} ms</strong>
              </span>
              <input
                type="range"
                min={90}
                max={300}
                step={10}
                value={slowModeMs}
                onChange={(e) => setSlowModeMs(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="lab-grid-2">
            {/* Heatmap */}
            <div className="panel-box">
              <div className="panel-box-title">Log-Latency Density Heatmap (Time &times; Bucket)</div>
              <svg
                viewBox="0 0 380 185"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Time by log-latency heatmap revealing two distinct horizontal latency bands"
              >
                {LATENCY_BUCKETS.map((b, bIdx) => {
                  const rowIdx = LATENCY_BUCKETS.length - 1 - bIdx;
                  const y = 14 + rowIdx * 23;
                  return (
                    <g key={b.label}>
                      <text x="68" y={y + 15} textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
                        {b.label}
                      </text>
                      {TIME_SLICES.map((t, tIdx) => {
                        const density = bimodalSim.grid[tIdx][bIdx];
                        const alpha = Math.max(0.06, Math.min(0.95, density / 90));
                        return (
                          <rect
                            key={`${t}-${b.label}`}
                            x={76 + tIdx * 36}
                            y={y}
                            width={33}
                            height={20}
                            rx="3"
                            fill="var(--accent)"
                            fillOpacity={alpha}
                            stroke="var(--border)"
                            strokeWidth="0.6"
                            style={{ transition: transitionCss }}
                          />
                        );
                      })}
                    </g>
                  );
                })}
                {TIME_SLICES.map((t, idx) => (
                  <text
                    key={t}
                    x={92 + idx * 36}
                    y="168"
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="var(--text-muted)"
                  >
                    {t}
                  </text>
                ))}
              </svg>
            </div>

            {/* Summary Stats */}
            <div className="panel-box">
              <div className="panel-box-title">Single-Number Summaries Hide the Split</div>
              <div className="kv-list" style={{ marginBottom: '0.7rem' }}>
                <div className="kv-row">
                  <span>Fast Mode (Redis Hit)</span>
                  <strong className="mono" style={{ color: 'var(--ok)' }}>
                    12 ms ({100 - slowModeSharePct}% of traffic)
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Slow Mode (DB Fallback)</span>
                  <strong className="mono" style={{ color: 'var(--danger)' }}>
                    {slowModeMs} ms ({slowModeSharePct}% of traffic)
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Arithmetic Mean (Ghost Valley!)</span>
                  <strong className="mono" style={{ color: 'var(--warn)' }}>
                    {bimodalSim.meanMs.toFixed(1)} ms
                  </strong>
                </div>
                <div className="kv-row">
                  <span>P50 (Median)</span>
                  <strong className="mono">{bimodalSim.p50Ms} ms</strong>
                </div>
                <div className="kv-row">
                  <span>P95</span>
                  <strong className="mono">{bimodalSim.p95Ms} ms</strong>
                </div>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                At {slowModeSharePct}% miss rate, P50 stays flat at 12 ms while{' '}
                {slowModeSharePct}% of users endure {slowModeMs} ms stalls. Only a{' '}
                <strong>log-scaled latency heatmap</strong> (or HDR histogram) shows both modes!
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-banner">
            <span style={{ fontSize: '0.82rem' }}>
              Adjust the <strong>Y-Axis Baseline</strong> from <strong>0 (honest)</strong> up to{' '}
              <strong>92 (truncated)</strong> and compute Tufte&apos;s exact{' '}
              <strong>Lie Factor = (% Visual Change) / (% Data Change)</strong>.
            </span>
          </div>

          <div className="lab-grid-3">
            <label className="slider-control panel-box">
              <span>
                Y-Axis Baseline: <strong className="mono">{lieSim.clampedBase}</strong>
              </span>
              <input
                type="range"
                min={0}
                max={95}
                step={1}
                value={baselineMin}
                onChange={(e) => setBaselineMin(Number(e.target.value))}
              />
            </label>
            <label className="slider-control panel-box">
              <span>
                Model A Accuracy: <strong className="mono">{valA}%</strong>
              </span>
              <input
                type="range"
                min={80}
                max={99}
                step={1}
                value={valA}
                onChange={(e) => setValA(Number(e.target.value))}
              />
            </label>
            <label className="slider-control panel-box">
              <span>
                Model B Accuracy: <strong className="mono">{valB}%</strong>
              </span>
              <input
                type="range"
                min={85}
                max={100}
                step={1}
                value={valB}
                onChange={(e) => setValB(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Rendered Bar Chart (Length Encoding)</div>
              <svg
                viewBox="0 0 340 175"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Side-by-side bar chart demonstrating visual exaggeration from truncated baseline"
              >
                <line x1="48" y1="14" x2="48" y2="145" stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1="48" y1="145" x2="310" y2="145" stroke="var(--border-strong)" strokeWidth="1.2" />
                <text x="42" y="148" textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
                  {lieSim.clampedBase}%
                </text>
                <text x="42" y="22" textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
                  100%
                </text>

                {/* Bar A */}
                <rect
                  x="96"
                  y={145 - (lieSim.hA / 100) * 124}
                  width="64"
                  height={Math.max(2, (lieSim.hA / 100) * 124)}
                  rx="4"
                  fill="var(--text-faint)"
                  style={{ transition: transitionCss }}
                />
                <text x="128" y="162" textAnchor="middle" fontSize="10" fill="var(--text)">
                  Model A ({valA}%)
                </text>

                {/* Bar B */}
                <rect
                  x="206"
                  y={145 - (lieSim.hB / 100) * 124}
                  width="64"
                  height={Math.max(2, (lieSim.hB / 100) * 124)}
                  rx="4"
                  fill="var(--accent)"
                  style={{ transition: transitionCss }}
                />
                <text x="238" y="162" textAnchor="middle" fontSize="10" fill="var(--text)">
                  Model B ({valB}%)
                </text>
              </svg>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Forensic Audit Metrics</div>
              <div className="kv-list" style={{ marginBottom: '0.7rem' }}>
                <div className="kv-row">
                  <span>Actual Data Change (B vs A)</span>
                  <strong className="mono">{lieSim.dataPctChange.toFixed(1)}%</strong>
                </div>
                <div className="kv-row">
                  <span>Visual Bar-Height Change</span>
                  <strong className="mono">{lieSim.visualPctChange.toFixed(1)}%</strong>
                </div>
                <div className="kv-row">
                  <span>Tufte Lie Factor</span>
                  <strong
                    className="mono"
                    style={{
                      color:
                        Math.abs(lieSim.lieFactor - 1) <= 0.05 ? 'var(--ok)' : 'var(--danger)',
                    }}
                  >
                    {lieSim.lieFactor.toFixed(2)}x
                  </strong>
                </div>
              </div>
              <div
                className={`lab-banner ${
                  Math.abs(lieSim.lieFactor - 1) <= 0.05 ? 'lab-banner--ok' : 'lab-banner--danger'
                }`}
              >
                <span style={{ fontSize: '0.79rem' }}>
                  <AlertTriangle size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  {Math.abs(lieSim.lieFactor - 1) <= 0.05
                    ? 'Honest length encoding (0.95 <= Lie Factor <= 1.05).'
                    : `Distorted bar chart! Visual height exaggerates the difference by ${lieSim.lieFactor.toFixed(1)}x.`}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
