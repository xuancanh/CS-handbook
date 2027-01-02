import { useMemo, useState } from 'react';
import { Activity, Cpu, Layers, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'downsampling' | 'pipeline';
type DownsampleAlgo = 'lttb' | 'm4' | 'stride';
type RenderBackend = 'svg' | 'canvas2d' | 'webgl';

interface Pt {
  x: number;
  y: number;
}

// Deterministic 600-point synthetic telemetry trace with sharp latency spikes & dips
const RAW_SIGNAL: Pt[] = Array.from({ length: 600 }, (_, i) => {
  const base = 24 + 9 * Math.sin(i / 28) + 4 * Math.cos(i / 11);
  // Three narrow 1-2 sample spikes + one sharp drop
  if (i === 117) return { x: i, y: 96 };
  if (i === 118) return { x: i, y: 89 };
  if (i === 283) return { x: i, y: 92 };
  if (i === 419) return { x: i, y: 4 };
  if (i === 491) return { x: i, y: 98 };
  return { x: i, y: Number(base.toFixed(2)) };
});

function downsampleStride(data: Pt[], targetPoints: number): Pt[] {
  if (targetPoints >= data.length) return data;
  const out: Pt[] = [];
  const step = (data.length - 1) / Math.max(1, targetPoints - 1);
  for (let i = 0; i < targetPoints; i++) {
    out.push(data[Math.min(data.length - 1, Math.round(i * step))]);
  }
  return out;
}

function downsampleM4(data: Pt[], pixelColumns: number): Pt[] {
  if (pixelColumns * 4 >= data.length) return data;
  const out: Pt[] = [];
  const colWidth = data.length / pixelColumns;
  for (let c = 0; c < pixelColumns; c++) {
    const start = Math.floor(c * colWidth);
    const end = Math.min(data.length, Math.floor((c + 1) * colWidth));
    if (start >= end) continue;
    const first = data[start];
    const last = data[end - 1];
    let minPt = first;
    let maxPt = first;
    for (let k = start; k < end; k++) {
      if (data[k].y < minPt.y) minPt = data[k];
      if (data[k].y > maxPt.y) maxPt = data[k];
    }
    const candidates = [first, minPt, maxPt, last];
    // Deduplicate and preserve x-order so vertical excursions render accurately
    const seen = new Set<number>();
    const ordered = candidates
      .filter((p) => {
        if (seen.has(p.x)) return false;
        seen.add(p.x);
        return true;
      })
      .sort((a, b) => a.x - b.x);
    out.push(...ordered);
  }
  return out;
}

function downsampleLttb(data: Pt[], threshold: number): Pt[] {
  if (threshold >= data.length || threshold <= 2) return data;
  const sampled: Pt[] = [data[0]];
  const bucketSize = (data.length - 2) / (threshold - 2);
  let a = 0;

  for (let i = 0; i < threshold - 2; i++) {
    const avgRangeStart = Math.floor((i + 1) * bucketSize) + 1;
    const avgRangeEnd = Math.min(data.length, Math.floor((i + 2) * bucketSize) + 1);
    let avgX = 0;
    let avgY = 0;
    const avgLen = Math.max(1, avgRangeEnd - avgRangeStart);
    for (let j = avgRangeStart; j < avgRangeEnd; j++) {
      avgX += data[j].x;
      avgY += data[j].y;
    }
    avgX /= avgLen;
    avgY /= avgLen;

    const rangeOffs = Math.floor(i * bucketSize) + 1;
    const rangeTo = Math.min(data.length - 1, Math.floor((i + 1) * bucketSize) + 1);
    const ptA = data[a];
    let maxArea = -1;
    let nextA = rangeOffs;

    for (let j = rangeOffs; j < rangeTo; j++) {
      const area = Math.abs(
        (ptA.x - avgX) * (data[j].y - ptA.y) - (ptA.x - data[j].x) * (avgY - ptA.y)
      );
      if (area > maxArea) {
        maxArea = area;
        nextA = j;
      }
    }
    sampled.push(data[nextA]);
    a = nextA;
  }
  sampled.push(data[data.length - 1]);
  return sampled;
}

function toPolylinePoints(pts: Pt[], width: number, height: number, padX: number, padY: number): string {
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  return pts
    .map((p) => {
      const px = padX + (p.x / 599) * innerW;
      const py = padY + innerH - (p.y / 105) * innerH;
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(' ');
}

export function LttbWebglBudgetLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('downsampling');

  // Downsampling tab state
  const [algo, setAlgo] = useState<DownsampleAlgo>('lttb');
  const [budgetPts, setBudgetPts] = useState<number>(48);

  // Rendering budget tab state
  const [logPoints, setLogPoints] = useState<number>(4.7); // 10^4.7 ~= 50k points
  const [backend, setBackend] = useState<RenderBackend>('svg');
  const [useMosaicM4, setUseMosaicM4] = useState<boolean>(false);

  const downsampled = useMemo(() => {
    if (algo === 'stride') return downsampleStride(RAW_SIGNAL, budgetPts);
    if (algo === 'm4') {
      const cols = Math.max(4, Math.floor(budgetPts / 4));
      return downsampleM4(RAW_SIGNAL, cols);
    }
    return downsampleLttb(RAW_SIGNAL, budgetPts);
  }, [algo, budgetPts]);

  const metrics = useMemo(() => {
    const rawMax = Math.max(...RAW_SIGNAL.map((p) => p.y));
    const rawMin = Math.min(...RAW_SIGNAL.map((p) => p.y));
    const dsMax = Math.max(...downsampled.map((p) => p.y));
    const dsMin = Math.min(...downsampled.map((p) => p.y));
    const peakPreservedPct = (dsMax / rawMax) * 100;
    const dipPreserved = dsMin <= 8;
    const compressionRatio = RAW_SIGNAL.length / Math.max(1, downsampled.length);
    return { rawMax, rawMin, dsMax, dsMin, peakPreservedPct, dipPreserved, compressionRatio };
  }, [downsampled]);

  const pipelineSim = useMemo(() => {
    const rawN = Math.round(Math.pow(10, logPoints));
    const effectiveDrawn = useMosaicM4 ? Math.min(rawN, 4800) : rawN;

    let domNodes = 0;
    let frameMs = 0;
    let vramMb = 0;

    if (backend === 'svg') {
      domNodes = effectiveDrawn;
      // DOM style+layout+paint scales super-linearly past ~5k SVG nodes
      frameMs = 1.2 + effectiveDrawn * 0.0024 + Math.pow(effectiveDrawn / 12000, 1.45) * 18;
      vramMb = (effectiveDrawn * 1.4) / 1024;
    } else if (backend === 'canvas2d') {
      domNodes = 2; // display canvas + offscreen picking canvas
      frameMs = 0.8 + effectiveDrawn * 0.00018;
      vramMb = 16 + (effectiveDrawn * 16) / (1024 * 1024);
    } else {
      domNodes = 1;
      // Instanced WebGL/WebGPU: 1 draw call, ~0.000008 ms/instance after upload
      frameMs = 0.6 + effectiveDrawn * 0.0000065;
      // 16 bytes/point (x, y, colorPacked, size)
      vramMb = (effectiveDrawn * 16) / (1024 * 1024);
    }

    const fps = Math.min(60, Math.round(1000 / Math.max(16.67, frameMs)));
    const cliff =
      backend === 'svg' && effectiveDrawn > 15000
        ? 'SVG DOM Explosion Cliff (>15k nodes: layout & GC stall!)'
        : frameMs > 16.67
          ? 'Missed 60 FPS Frame Budget (>16.67 ms)'
          : 'Smooth 60 FPS Interactive Budget';

    return { rawN, effectiveDrawn, domNodes, frameMs, vramMb, fps, cliff };
  }, [logPoints, backend, useMosaicM4]);

  const rawPoly = useMemo(() => toPolylinePoints(RAW_SIGNAL, 620, 185, 34, 16), []);
  const dsPoly = useMemo(() => toPolylinePoints(downsampled, 620, 185, 34, 16), [downsampled]);
  const transitionCss = reducedMotion ? 'none' : 'all 0.2s ease';

  const handleReset = () => {
    setAlgo('lttb');
    setBudgetPts(48);
    setLogPoints(4.7);
    setBackend('svg');
    setUseMosaicM4(false);
  };

  return (
    <CustomLab
      title="Interactive Lab: LTTB/M4 Downsampling & Browser Render Cliffs"
      badge="Performance Simulator"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'downsampling' ? 'active' : ''}`}
            onClick={() => setTab('downsampling')}
          >
            <Activity size={13} /> LTTB vs. M4 vs. Stride
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'pipeline' ? 'active' : ''}`}
            onClick={() => setTab('pipeline')}
          >
            <Cpu size={13} /> SVG vs. Canvas vs. WebGL
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'downsampling' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-banner">
            <span style={{ fontSize: '0.82rem' }}>
              Compare how <strong>Naive Stride</strong>, <strong>LTTB</strong>, and{' '}
              <strong>M4</strong> compress <strong>600 raw telemetry samples</strong> (containing
              3 narrow latency spikes &amp; 1 sharp dip) down to your target point budget.
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {(
              [
                { id: 'lttb', label: 'LTTB (Triangle Area)' },
                { id: 'm4', label: 'M4 (Min/Max/First/Last per Col)' },
                { id: 'stride', label: 'Naive Nth-Point Stride' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-pill ${algo === opt.id ? 'active' : ''}`}
                onClick={() => setAlgo(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="panel-box">
            <label className="slider-control" style={{ marginBottom: '0.6rem' }}>
              <span>
                Target Output Budget:{' '}
                <strong className="mono">{budgetPts} points</strong> (actual emitted:{' '}
                <strong className="mono">{downsampled.length}</strong> &rarr;{' '}
                <strong className="mono">{metrics.compressionRatio.toFixed(1)}x</strong> compression)
              </span>
              <input
                type="range"
                min={20}
                max={160}
                step={4}
                value={budgetPts}
                onChange={(e) => setBudgetPts(Number(e.target.value))}
              />
            </label>

            <svg
              viewBox="0 0 620 185"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Comparison of raw telemetry trace against downsampled polyline"
            >
              <rect
                x="34"
                y="16"
                width="552"
                height="153"
                rx="4"
                fill="var(--bg-subtle)"
                stroke="var(--border)"
              />
              {/* Ground truth raw signal */}
              <polyline
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
                points={rawPoly}
              />
              {/* Downsampled overlay */}
              <polyline
                fill="none"
                stroke={algo === 'stride' ? 'var(--danger)' : 'var(--accent)'}
                strokeWidth="2.1"
                points={dsPoly}
              />
              {downsampled.map((p) => {
                const px = 34 + (p.x / 599) * 552;
                const py = 16 + 153 - (p.y / 105) * 153;
                return (
                  <circle
                    key={p.x}
                    cx={px}
                    cy={py}
                    r="2.4"
                    fill={algo === 'stride' ? 'var(--danger)' : 'var(--accent)'}
                    style={{ transition: transitionCss }}
                  />
                );
              })}
              <text x="44" y="30" fontSize="9.5" fill="var(--text-muted)">
                Gray = Raw 600 samples | Colored = {algo.toUpperCase()} ({downsampled.length} pts)
              </text>
            </svg>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Peak Spike Preserved</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: metrics.peakPreservedPct >= 95 ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {metrics.dsMax.toFixed(0)} / {metrics.rawMax.toFixed(0)} ms (
                {metrics.peakPreservedPct.toFixed(0)}%)
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Sharp Dip (4 ms) Preserved</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: metrics.dipPreserved ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {metrics.dsMin.toFixed(1)} ms ({metrics.dipPreserved ? 'CAPTURED' : 'MISSED'})
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Algorithm Guarantee</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                {algo === 'm4'
                  ? 'Strict pixel-column min/max invariance: zero extreme loss per bucket.'
                  : algo === 'lttb'
                    ? 'Maximizes triangle area per bucket; preserves visual shape & large spikes.'
                    : 'Drops intermediate samples blindly; aliases away 1-sample incidents!'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-banner">
            <span style={{ fontSize: '0.82rem' }}>
              Scale dataset size from <strong>1K to 10M points</strong> and compare{' '}
              <strong>SVG DOM</strong>, <strong>Canvas 2D</strong>, and{' '}
              <strong>WebGL/WebGPU Instancing</strong> with optional{' '}
              <strong>DuckDB-WASM / M4</strong> pre-aggregation.
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {(
              [
                { id: 'svg', label: 'SVG DOM (<circle>)' },
                { id: 'canvas2d', label: 'HTML5 2D Canvas + Color Pick' },
                { id: 'webgl', label: 'WebGL/WebGPU Instanced' },
              ] as const
            ).map((b) => (
              <button
                key={b.id}
                type="button"
                className={`step-pill ${backend === b.id ? 'active' : ''}`}
                onClick={() => setBackend(b.id)}
              >
                {b.label}
              </button>
            ))}
            <button
              type="button"
              className={`step-btn ${useMosaicM4 ? 'active' : ''}`}
              onClick={() => setUseMosaicM4((v) => !v)}
            >
              <Layers size={13} /> Mosaic / DuckDB-WASM M4 Pre-Agg: {useMosaicM4 ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="panel-box">
            <label className="slider-control">
              <span>
                Dataset Size (log10 scale):{' '}
                <strong className="mono">{pipelineSim.rawN.toLocaleString()} raw points</strong>{' '}
                (drawn on screen:{' '}
                <strong className="mono">{pipelineSim.effectiveDrawn.toLocaleString()}</strong>)
              </span>
              <input
                type="range"
                min={3}
                max={7}
                step={0.1}
                value={logPoints}
                onChange={(e) => setLogPoints(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="lab-grid-4">
            <div className="panel-box">
              <div className="panel-box-title">DOM Nodes</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                {pipelineSim.domNodes.toLocaleString()}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Frame Cost</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: pipelineSim.frameMs <= 16.67 ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {pipelineSim.frameMs.toFixed(1)} ms
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Achievable FPS</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: pipelineSim.fps >= 55 ? 'var(--ok)' : 'var(--warn)',
                }}
              >
                {pipelineSim.fps} FPS
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Est. Buffer Mem</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                {pipelineSim.vramMb.toFixed(1)} MB
              </div>
            </div>
          </div>

          <div
            className={`lab-banner ${
              pipelineSim.frameMs <= 16.67 ? 'lab-banner--ok' : 'lab-banner--danger'
            }`}
          >
            <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{pipelineSim.cliff}</span>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
