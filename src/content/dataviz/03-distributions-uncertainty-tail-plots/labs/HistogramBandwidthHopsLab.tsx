import { useEffect, useMemo, useState } from 'react';
import { BarChart2, Pause, Play, RotateCcw, SkipForward, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'histogram' | 'hops';
type UncertaintyView = 'errorbar' | 'dotplot' | 'hops';

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randn(rng: () => number): number {
  const u1 = Math.max(1e-6, rng());
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

function percentile(sorted: number[], p: number): number {
  const idx = (sorted.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

// Normal inverse CDF approximation (Acklam / Beasley-Springer rational approx)
function invNorm(p: number): number {
  const a1 = -39.6968302866538, a2 = 220.946098424521, a3 = -275.928510446969;
  const a4 = 138.357751867269, a5 = -30.6647980661472, a6 = 2.50662827745924;
  const b1 = -54.4760987982241, b2 = 161.585836858041, b3 = -155.698979859887;
  const b4 = 66.8013118877197, b5 = -13.2806815528857;
  const c1 = -0.00778489400243029, c2 = -0.322396458041136, c3 = -2.40075827716184;
  const c4 = -2.54973253934373, c5 = 4.37466414146497, c6 = 2.93816398269878;
  const d1 = 0.00778469570904146, d2 = 0.32246712907004, d3 = 2.445134137143, d4 = 3.75440866190742;
  const pLow = 0.02425;
  const pHigh = 1 - pLow;
  if (p < pLow) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) / ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
  }
  if (p <= pHigh) {
    const q = p - 0.5;
    const r = q * q;
    return ((((((a1 * r + a2) * r + a3) * r + a4) * r + a5) * r + a6) * q) / (((((b1 * r + b2) * r + b3) * r + b4) * r + b5) * r + 1);
  }
  const q = Math.sqrt(-2 * Math.log(1 - p));
  return -(((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) / ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
}

const HOPS_DRAWS = [44, 67, 51, 38, 72, 56, 48, 63, 35, 59, 69, 41, 53, 61, 47, 74];

export function HistogramBandwidthHopsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('histogram');
  const [binWidth, setBinWidth] = useState<number>(6);
  const [kdeBw, setKdeBw] = useState<number>(3.5);
  const [showKde, setShowKde] = useState<boolean>(true);

  const [uncView, setUncView] = useState<UncertaintyView>('errorbar');
  const [hopIdx, setHopIdx] = useState<number>(0);
  const [hopPlaying, setHopPlaying] = useState<boolean>(false);

  // Bimodal latency sample (N=128): 76 cache hits around 14ms + 52 cache misses around 42ms
  const samples = useMemo(() => {
    const rng = mulberry32(2027);
    const arr: number[] = [];
    for (let i = 0; i < 76; i++) arr.push(Math.max(2, Math.min(68, 14 + randn(rng) * 3.8)));
    for (let i = 0; i < 52; i++) arr.push(Math.max(2, Math.min(68, 42 + randn(rng) * 5.2)));
    return arr.sort((a, b) => a - b);
  }, []);

  const stats = useMemo(() => {
    const n = samples.length;
    const min = samples[0];
    const max = samples[n - 1];
    const q1 = percentile(samples, 0.25);
    const q3 = percentile(samples, 0.75);
    const iqr = q3 - q1;
    const sturgesK = Math.ceil(Math.log2(n) + 1);
    const sturgesH = (max - min) / sturgesK;
    const fdH = 2 * iqr * Math.pow(n, -1 / 3);
    const fdK = Math.max(1, Math.round((max - min) / fdH));
    return { n, min, max, iqr, sturgesK, sturgesH, fdH, fdK };
  }, [samples]);

  const bins = useMemo(() => {
    const minX = 0;
    const maxX = 64;
    const count = Math.ceil((maxX - minX) / binWidth);
    const out: { start: number; end: number; n: number; density: number }[] = [];
    for (let i = 0; i < count; i++) {
      const start = minX + i * binWidth;
      const end = start + binWidth;
      const n = samples.filter((v) => v >= start && (i === count - 1 ? v <= end : v < end)).length;
      out.push({ start, end, n, density: n / (samples.length * binWidth) });
    }
    return out;
  }, [samples, binWidth]);

  const kdeCurve = useMemo(() => {
    const pts: { x: number; d: number }[] = [];
    const n = samples.length;
    const invSqrt2Pi = 1 / Math.sqrt(2 * Math.PI);
    for (let x = 0; x <= 64; x += 1) {
      let sum = 0;
      for (const xi of samples) {
        const z = (x - xi) / kdeBw;
        sum += invSqrt2Pi * Math.exp(-0.5 * z * z);
      }
      pts.push({ x, d: sum / (n * kdeBw) });
    }
    return pts;
  }, [samples, kdeBw]);

  const maxDensity = Math.max(
    ...bins.map((b) => b.density),
    ...kdeCurve.map((p) => p.d),
    0.04
  );

  // HOPs playback (respects reducedMotion)
  useEffect(() => {
    if (!hopPlaying || uncView !== 'hops' || reducedMotion) return;
    const timer = window.setInterval(() => {
      setHopIdx((i) => (i + 1) % HOPS_DRAWS.length);
    }, 650);
    return () => window.clearInterval(timer);
  }, [hopPlaying, uncView, reducedMotion]);

  // 20-dot quantile dotplot for N(52, 12^2)
  const quantileDots = useMemo(() => {
    const mu = 52;
    const sigma = 12;
    const vals: number[] = [];
    for (let i = 1; i <= 20; i++) {
      const p = (i - 0.5) / 20;
      vals.push(mu + sigma * invNorm(p));
    }
    return vals;
  }, []);

  const currentHop = HOPS_DRAWS[hopIdx];

  return (
    <CustomLab
      title="Interactive Bin Width, KDE Bandwidth & HOPs Uncertainty Lab"
      badge="Lab 3"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'histogram' ? 'primary' : ''}`}
            onClick={() => setTab('histogram')}
          >
            <BarChart2 size={13} /> Bin Width &amp; KDE
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'hops' ? 'primary' : ''}`}
            onClick={() => setTab('hops')}
          >
            <Sparkles size={13} /> Uncertainty &amp; HOPs
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setBinWidth(6);
              setKdeBw(3.5);
              setShowKde(true);
              setUncView('errorbar');
              setHopPlaying(false);
              setHopIdx(0);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'histogram' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="step-pills">
            <button type="button" className="step-pill" onClick={() => setBinWidth(1)}>
              Sawtooth (h = 1 ms)
            </button>
            <button
              type="button"
              className={`step-pill ${Math.abs(binWidth - stats.fdH) < 1.2 ? 'active' : ''}`}
              onClick={() => setBinWidth(Math.round(stats.fdH * 10) / 10)}
            >
              Freedman–Diaconis (h ≈ {stats.fdH.toFixed(1)} ms, k ≈ {stats.fdK})
            </button>
            <button
              type="button"
              className={`step-pill ${Math.abs(binWidth - stats.sturgesH) < 1.2 ? 'active' : ''}`}
              onClick={() => setBinWidth(Math.round(stats.sturgesH * 10) / 10)}
            >
              Sturges (k = {stats.sturgesK}, h ≈ {stats.sturgesH.toFixed(1)} ms)
            </button>
            <button type="button" className="step-pill" onClick={() => setBinWidth(22)}>
              Over-binned (h = 22 ms — hides valley!)
            </button>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <svg
                viewBox="0 0 380 205"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label={`Bimodal latency histogram with bin width ${binWidth} ms and optional KDE curve`}
              >
                <line x1="40" y1="18" x2="40" y2="170" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="40" y1="170" x2="365" y2="170" stroke="var(--border-strong)" strokeWidth="1.5" />

                {/* Bars */}
                {bins.map((b, i) => {
                  const x = 40 + (b.start / 64) * 320;
                  const w = Math.max(1.5, ((b.end - b.start) / 64) * 320 - 1);
                  const h = (b.density / maxDensity) * 142;
                  return (
                    <rect
                      key={i}
                      x={x}
                      y={170 - h}
                      width={w}
                      height={h}
                      fill="var(--accent-soft)"
                      stroke="var(--accent)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* KDE curve */}
                {showKde && (
                  <polyline
                    points={kdeCurve
                      .map((p) => `${(40 + (p.x / 64) * 320).toFixed(1)},${(170 - (p.d / maxDensity) * 142).toFixed(1)}`)
                      .join(' ')}
                    fill="none"
                    stroke="var(--purple)"
                    strokeWidth="2.4"
                  />
                )}

                {[0, 16, 32, 48, 64].map((tick) => {
                  const x = 40 + (tick / 64) * 320;
                  return (
                    <g key={tick}>
                      <line x1={x} y1="170" x2={x} y2="175" stroke="var(--border-strong)" />
                      <text x={x} y="187" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
                        {tick}ms
                      </text>
                    </g>
                  );
                })}
                <text x="200" y="200" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                  N = 128 bimodal requests (Cache Hit ~14 ms + Cache Miss ~42 ms)
                </text>
              </svg>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Histogram Bin Width h = <strong className="mono">{binWidth.toFixed(1)} ms</strong> ({bins.length} bins)
                <input
                  type="range"
                  min="1"
                  max="24"
                  step="0.5"
                  value={binWidth}
                  onChange={(e) => setBinWidth(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </label>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <input type="checkbox" checked={showKde} onChange={(e) => setShowKde(e.target.checked)} />
                  Overlay Gaussian KDE
                </label>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--purple)' }}>
                  b = {kdeBw.toFixed(1)} ms
                </span>
              </div>

              {showKde && (
                <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  KDE Bandwidth b (Under-smooth ← → Over-smooth)
                  <input
                    type="range"
                    min="0.8"
                    max="14"
                    step="0.4"
                    value={kdeBw}
                    onChange={(e) => setKdeBw(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </label>
              )}

              <div
                className={`lab-banner ${
                  binWidth >= 18 || kdeBw >= 11
                    ? 'lab-banner--danger'
                    : binWidth <= 1.5 || kdeBw <= 1.2
                    ? 'lab-banner--warn'
                    : 'lab-banner--ok'
                }`}
                style={{ fontSize: '0.79rem', marginTop: 'auto' }}
              >
                {binWidth >= 18
                  ? 'Over-smoothed Trap: Wide bins merge the 14 ms cache-hit and 42 ms cache-miss peaks into a single unimodal blob!'
                  : binWidth <= 1.5
                  ? 'Under-smoothed Trap: Narrow 1 ms bins create noisy finite-sample sawtooth spikes from just 128 samples.'
                  : 'Balanced Resolution: Freedman–Diaconis adapts h = 2·IQR·n^{-1/3} to spread (IQR = ' +
                    stats.iqr.toFixed(1) +
                    ' ms) without assuming Gaussian normality (unlike Sturges).'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="step-pills">
            {(
              [
                ['errorbar', '1. 95% Error Bar (Deterministic Cliff)'],
                ['dotplot', '2. Quantile Dotplot (20 Dots = 5% Each)'],
                ['hops', '3. Hypothetical Outcome Plot (HOPs)'],
              ] as [UncertaintyView, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${uncView === id ? 'active' : ''}`}
                onClick={() => {
                  setUncView(id);
                  if (id !== 'hops') setHopPlaying(false);
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <svg
                viewBox="0 0 380 190"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label={`Latency forecast distribution N(52, 12^2) rendered as ${uncView}`}
              >
                <line x1="30" y1="150" x2="355" y2="150" stroke="var(--border-strong)" strokeWidth="1.5" />
                {/* SLA threshold line at 65ms */}
                <line
                  x1={30 + ((65 - 15) / 70) * 320}
                  y1="16"
                  x2={30 + ((65 - 15) / 70) * 320}
                  y2="150"
                  stroke="var(--danger)"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
                <text
                  x={30 + ((65 - 15) / 70) * 320}
                  y="14"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="var(--danger)"
                >
                  SLA Breach &gt; 65 ms
                </text>

                {[20, 35, 50, 65, 80].map((v) => {
                  const x = 30 + ((v - 15) / 70) * 320;
                  return (
                    <g key={v}>
                      <line x1={x} y1="150" x2={x} y2="155" stroke="var(--border-strong)" />
                      <text x={x} y="168" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
                        {v}ms
                      </text>
                    </g>
                  );
                })}

                {uncView === 'errorbar' && (
                  <g>
                    {/* Mean bar from 15 to 52, plus 95% CI [28.5, 75.5] */}
                    <rect
                      x="30"
                      y="72"
                      width={((52 - 15) / 70) * 320}
                      height="26"
                      rx="4"
                      fill="var(--accent-soft)"
                      stroke="var(--accent)"
                      strokeWidth="1.6"
                    />
                    <line
                      x1={30 + ((28.5 - 15) / 70) * 320}
                      y1="85"
                      x2={30 + ((75.5 - 15) / 70) * 320}
                      y2="85"
                      stroke="var(--text)"
                      strokeWidth="2.4"
                    />
                    <line x1={30 + ((28.5 - 15) / 70) * 320} y1="77" x2={30 + ((28.5 - 15) / 70) * 320} y2="93" stroke="var(--text)" strokeWidth="2.4" />
                    <line x1={30 + ((75.5 - 15) / 70) * 320} y1="77" x2={30 + ((75.5 - 15) / 70) * 320} y2="93" stroke="var(--text)" strokeWidth="2.4" />
                    <circle cx={30 + ((52 - 15) / 70) * 320} cy="85" r="5" fill="var(--accent)" />
                    <text x="190" y="122" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
                      Mean = 52 ms ± 23.5 ms (95% CI)
                    </text>
                  </g>
                )}

                {uncView === 'dotplot' && (
                  <g>
                    {quantileDots.map((val, idx) => {
                      // stack dots falling in same 4ms column
                      const bucket = Math.round(val / 4.5) * 4.5;
                      const stackIdx = quantileDots
                        .slice(0, idx)
                        .filter((v) => Math.round(v / 4.5) * 4.5 === bucket).length;
                      const cx = 30 + ((bucket - 15) / 70) * 320;
                      const cy = 138 - stackIdx * 15;
                      const breach = val > 65;
                      return (
                        <circle
                          key={idx}
                          cx={cx}
                          cy={cy}
                          r="6"
                          fill={breach ? 'var(--danger)' : 'var(--accent)'}
                        />
                      );
                    })}
                    <text x="190" y="34" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
                      3 of 20 dots &gt; 65 ms → P(breach) ≈ 14–15%
                    </text>
                  </g>
                )}

                {uncView === 'hops' && (
                  <g>
                    <rect
                      x="30"
                      y="70"
                      width={((currentHop - 15) / 70) * 320}
                      height="32"
                      rx="5"
                      fill={currentHop > 65 ? 'var(--danger-soft)' : 'var(--accent-soft)'}
                      stroke={currentHop > 65 ? 'var(--danger)' : 'var(--accent)'}
                      strokeWidth="2"
                      style={{ transition: reducedMotion ? 'none' : 'width 0.28s ease' }}
                    />
                    <circle
                      cx={30 + ((currentHop - 15) / 70) * 320}
                      cy="86"
                      r="6"
                      fill={currentHop > 65 ? 'var(--danger)' : 'var(--accent)'}
                    />
                    <text x="190" y="52" textAnchor="middle" fontSize="10" fontWeight="700" fill={currentHop > 65 ? 'var(--danger)' : 'var(--text)'}>
                      Outcome Draw #{hopIdx + 1}: {currentHop} ms {currentHop > 65 ? '(BREACH!)' : '(OK)'}
                    </text>
                    <text x="190" y="126" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                      Each frame shows ONE simulated deploy outcome drawn from N(52, 12²)
                    </text>
                  </g>
                )}
              </svg>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {uncView === 'hops' && (
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  {!reducedMotion && (
                    <button
                      type="button"
                      className="step-btn primary"
                      onClick={() => setHopPlaying((p) => !p)}
                    >
                      {hopPlaying ? <Pause size={13} /> : <Play size={13} />}
                      {hopPlaying ? 'Pause HOPs' : 'Play HOPs'}
                    </button>
                  )}
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => {
                      setHopPlaying(false);
                      setHopIdx((i) => (i + 1) % HOPS_DRAWS.length);
                    }}
                  >
                    <SkipForward size={13} /> Next Outcome ({hopIdx + 1}/{HOPS_DRAWS.length})
                  </button>
                </div>
              )}

              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem', lineHeight: 1.55, marginTop: 'auto' }}>
                {uncView === 'errorbar' && (
                  <>
                    <strong>Deterministic Construal Error:</strong> Viewing a solid bar ending at 52 ms makes readers
                    intuitively feel values inside the bar are “safe” and anything outside the bar is “unlikely,”
                    underestimating the ~14% chance of breaching 65 ms!
                  </>
                )}
                {uncView === 'dotplot' && (
                  <>
                    <strong>Frequency Framing (Kay et al., CHI 2016):</strong> Counting 3 red dots out of 20 makes
                    <code>P(latency &gt; 65 ms) ≈ 15%</code> effortless without doing normal-CDF integration in your head.
                  </>
                )}
                {uncView === 'hops' && (
                  <>
                    <strong>Hypothetical Outcome Plots (Hullman et al., 2015):</strong> Instead of static intervals,
                    HOPs animate/step discrete draws from the posterior distribution — letting humans experience tail
                    events directly! {reducedMotion ? ' (Reduced-motion mode active: step manually with Next Outcome.)' : ''}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
