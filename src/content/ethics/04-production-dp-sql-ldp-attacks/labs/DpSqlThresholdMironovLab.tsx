import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ShieldAlert, ShieldCheck, Database, Cpu, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'threshold' | 'mironov';

interface PartitionRow {
  name: string;
  trueUsers: number;
}

const PARTITIONS: PartitionRow[] = [
  { name: 'Flu (common)', trueUsers: 420 },
  { name: 'Asthma', trueUsers: 115 },
  { name: 'Rare Genetic Condition X', trueUsers: 18 },
  { name: 'Ultra-Rare Patient Zero', trueUsers: 1 },
];

function sampleLaplace(scale: number): number {
  const u = Math.random() - 0.5;
  return -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u));
}

// Compute simplified exact binary mantissa display for a float64
function toFloat64BitsSummary(val: number): { hex: string; lsbParity: number } {
  const buf = new ArrayBuffer(8);
  const view = new DataView(buf);
  view.setFloat64(0, val, false);
  const hi = view.getUint32(0, false);
  const lo = view.getUint32(4, false);
  const hex = `${hi.toString(16).padStart(8, '0')}_${lo.toString(16).padStart(8, '0')}`;
  return { hex, lsbParity: lo & 1 };
}

export function DpSqlThresholdMironovLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('threshold');

  // DP-SQL state
  const [epsCount, setEpsCount] = useState<number>(0.5);
  const [l0Bound, setL0Bound] = useState<number>(1);
  const [deltaExp, setDeltaExp] = useState<number>(6); // 10^-deltaExp
  const [noisyCounts, setNoisyCounts] = useState<number[]>([421.2, 113.8, 17.4, 2.1]);

  // Mironov LSB state
  const [samplerMode, setSamplerMode] = useState<'naive-float' | 'discrete-safe'>('naive-float');
  const [trueValue, setTrueValue] = useState<number>(100);
  const [mironovScale, setMironovScale] = useState<number>(1.0);
  const [sampleOutput, setSampleOutput] = useState<number>(100.69314718055995);

  const threshLineRef = useRef<HTMLDivElement>(null);

  const delta = Math.pow(10, -deltaExp);
  // Tau-threshold formula for L_0=1 Laplace partition selection:
  // For Laplace(L_0 / eps): tau = 1 + (L_0 / eps) * ln(1 / (2 * delta_per_part)) -> standard bound 1 + (L_0 / eps) * ln(L_0 / delta)
  const tau = 1 + (l0Bound / epsCount) * Math.log(l0Bound / delta);

  useEffect(() => {
    if (!threshLineRef.current || reducedMotion) return;
    gsap.fromTo(
      threshLineRef.current,
      { opacity: 0.5 },
      { opacity: 1, duration: 0.25, ease: 'power1.out' }
    );
  }, [tau, reducedMotion]);

  const rerunSqlNoise = () => {
    const scale = l0Bound / epsCount;
    setNoisyCounts(PARTITIONS.map((p) => p.trueUsers + sampleLaplace(scale)));
  };

  const drawMironovSample = () => {
    if (samplerMode === 'naive-float') {
      // Simulate naive float64 inversion where adding integer c aligns onto coarse ULP subgrid
      const u = Math.random() - 0.5;
      const noise = -mironovScale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u));
      // Demonstrate exact representable output on float64
      setSampleOutput(trueValue + noise);
    } else {
      // Discrete Laplace (Geometric difference) outputs strictly on integer grid Z
      const p = 1 - Math.exp(-1 / mironovScale);
      const geom = () => Math.floor(Math.log(Math.max(1e-12, Math.random())) / Math.log(1 - p));
      const dLap = geom() - geom();
      setSampleOutput(trueValue + dLap);
    }
  };

  const bits = toFloat64BitsSummary(sampleOutput);
  // Check whether single-user partition (1 user) could leak under missing/low threshold
  const singleUserLeak = tau < 5;

  return (
    <CustomLab
      title="Production DP Lab: DP-SQL Thresholding & Mironov Floating-Point LSBs"
      badge="Interactive Production Audit"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'threshold' ? 'active' : ''}`}
            onClick={() => setTab('threshold')}
          >
            <Database size={13} /> 1. DP-SQL τ-Thresholding
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'mironov' ? 'active' : ''}`}
            onClick={() => setTab('mironov')}
          >
            <Cpu size={13} /> 2. Mironov Float64 LSBs
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setEpsCount(0.5);
              setL0Bound(1);
              setDeltaExp(6);
              setNoisyCounts([421.2, 113.8, 17.4, 2.1]);
              setSamplerMode('naive-float');
              setTrueValue(100);
              setMironovScale(1.0);
              setSampleOutput(100.69314718055995);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'threshold' ? (
        <>
          <div className={`lab-banner ${singleUserLeak ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.83rem' }}>
              {singleUserLeak ? (
                <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
              ) : (
                <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
              )}
              <span>
                <strong>Partition Selection Threshold:</strong>{' '}
                <span className="mono">τ = {tau.toFixed(1)}</span> (for{' '}
                <span className="mono">L₀={l0Bound}, ε={epsCount.toFixed(2)}, δ=10⁻{deltaExp}</span>). Any
                group whose noisy count &lt; <span className="mono">τ</span> is <strong>dropped</strong> so
                1 unique user never creates an observable key!
              </span>
            </div>
            <button type="button" className="step-btn primary" onClick={rerunSqlNoise}>
              Re-Run DP-SQL Query
            </button>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Contribution Bounding &amp; Budget Controls
              </div>

              <label className="slider-control">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Per-Query Epsilon (ε)</span>
                  <strong className="mono">{epsCount.toFixed(2)}</strong>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={2.0}
                  step={0.1}
                  value={epsCount}
                  onChange={(e) => setEpsCount(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Max Partitions Contributed per User (L₀)</span>
                  <strong className="mono">L₀ = {l0Bound}</strong>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={l0Bound}
                  onChange={(e) => setL0Bound(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Partition Failure Tail δ (10⁻ˣ)</span>
                  <strong className="mono">δ = 10⁻{deltaExp}</strong>
                </div>
                <input
                  type="range"
                  min={4}
                  max={9}
                  step={1}
                  value={deltaExp}
                  onChange={(e) => setDeltaExp(Number(e.target.value))}
                />
              </label>

              <div ref={threshLineRef} style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Notice: increasing <span className="mono">L₀</span> (letting 1 user appear in more SQL{' '}
                <code>GROUP BY</code> buckets) multiplies Laplace sensitivity <span className="mono">Δ₁=L₀</span>{' '}
                and forces a higher survival threshold <span className="mono">τ</span>!
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">
                GROUP BY diagnosis Output (Filtered at τ = {tau.toFixed(1)})
              </div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Partition Key</th>
                    <th>True Users</th>
                    <th>Noisy Count</th>
                    <th>DP-SQL Decision</th>
                  </tr>
                </thead>
                <tbody>
                  {PARTITIONS.map((p, idx) => {
                    const noisy = noisyCounts[idx] ?? p.trueUsers;
                    const kept = noisy >= tau;
                    return (
                      <tr key={p.name} className={`state-trace-row ${!kept ? 'changed' : ''}`}>
                        <td style={{ fontSize: '0.77rem', fontWeight: 600 }}>{p.name}</td>
                        <td className="mono">{p.trueUsers}</td>
                        <td className="mono">{noisy.toFixed(1)}</td>
                        <td style={{ fontSize: '0.76rem', fontWeight: 650 }}>
                          {kept ? (
                            <span style={{ color: 'var(--ok)' }}>EMIT ({Math.round(noisy)})</span>
                          ) : (
                            <span style={{ color: 'var(--warn)' }}>DROPPED (&lt; τ)</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <>
          <div
            className={`lab-banner ${
              samplerMode === 'naive-float' ? 'lab-banner--danger' : 'lab-banner--ok'
            }`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.83rem' }}>
              {samplerMode === 'naive-float' ? (
                <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
              ) : (
                <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
              )}
              <span>
                {samplerMode === 'naive-float'
                  ? 'VULNERABLE float64 Naive Laplace: IEEE-754 rounding maps outputs onto non-overlapping bit sub-grids—breaking ε-DP (effective ε = ∞)!'
                  : 'SAFE Exact Integer Discrete Laplace: samples integer noise over Z directly so c and c+1 share identical support everywhere.'}
              </span>
            </div>
            <button type="button" className="step-btn primary" onClick={drawMironovSample}>
              Sample Output
            </button>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Sampler &amp; Secret Count Controls
              </div>

              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`step-btn ${samplerMode === 'naive-float' ? 'danger-active' : ''}`}
                  onClick={() => setSamplerMode('naive-float')}
                >
                  Naive float64 (-b·ln(1-2|u|))
                </button>
                <button
                  type="button"
                  className={`step-btn ${samplerMode === 'discrete-safe' ? 'active' : ''}`}
                  onClick={() => setSamplerMode('discrete-safe')}
                >
                  Safe Discrete Laplace (Z)
                </button>
              </div>

              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Secret Count:</span>
                {[100, 101].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-pill ${trueValue === v ? 'active' : ''}`}
                    onClick={() => setTrueValue(v)}
                  >
                    D{v === 100 ? '' : "'"} = {v}
                  </button>
                ))}
              </div>

              <label className="slider-control">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Noise Scale (b)</span>
                  <strong className="mono">b = {mironovScale.toFixed(1)}</strong>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={4.0}
                  step={0.5}
                  value={mironovScale}
                  onChange={(e) => setMironovScale(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">IEEE-754 Output &amp; LSB Analysis</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>True Secret Input:</span>
                  <strong className="mono">{trueValue}</strong>
                </div>
                <div className="kv-row">
                  <span>Returned Output:</span>
                  <strong className="mono">
                    {samplerMode === 'naive-float' ? sampleOutput.toPrecision(17) : Math.round(sampleOutput)}
                  </strong>
                </div>
                <div className="kv-row">
                  <span>IEEE-754 Hex (64-bit):</span>
                  <strong className="mono">{bits.hex}</strong>
                </div>
                <div className="kv-row">
                  <span>Mantissa LSB / Support Check:</span>
                  <strong
                    className="mono"
                    style={{ color: samplerMode === 'naive-float' ? 'var(--danger)' : 'var(--ok)' }}
                  >
                    {samplerMode === 'naive-float'
                      ? `LSB=${bits.lsbParity} (Sparse grid leaks c vs c+1!)`
                      : 'Integer Z (100% overlapping support)'}
                  </strong>
                </div>
              </div>
              <p style={{ margin: '0.55rem 0 0', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Why it breaks: in IEEE-754 float64, adding a non-integer or shifted value rounds unevenly
                across power-of-2 boundaries, leaving specific bit patterns achievable ONLY from{' '}
                <code>c=100</code> and impossible from <code>c=101</code>!
              </p>
            </div>
          </div>
        </>
      )}
    </CustomLab>
  );
}
