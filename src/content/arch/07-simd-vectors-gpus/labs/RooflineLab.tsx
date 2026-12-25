import { useState } from 'react';
import { CustomLab, MathFormula } from '@/primitives';

type HardwarePresetId = 'cpu-avx512' | 'h100-sxm' | 'm3-max';

interface HardwarePreset {
  id: HardwarePresetId;
  name: string;
  shortLabel: string;
  peakTflops: number;
  bwGBs: number; // GB/s
  precisionLabel: string;
  memoryLabel: string;
  color: string;
}

const HARDWARE_PRESETS: Record<HardwarePresetId, HardwarePreset> = {
  'cpu-avx512': {
    id: 'cpu-avx512',
    name: 'Server CPU (32-Core AVX-512 FP32)',
    shortLabel: 'Server CPU AVX-512',
    peakTflops: 4.0,
    bwGBs: 300,
    precisionLabel: 'FP32 FMA (512-bit)',
    memoryLabel: '8-ch DDR5 (300 GB/s)',
    color: 'var(--teal)',
  },
  'h100-sxm': {
    id: 'h100-sxm',
    name: 'NVIDIA H100 SXM5 (FP16 Tensor Core)',
    shortLabel: 'NVIDIA H100 SXM FP16',
    peakTflops: 989.0,
    bwGBs: 3350,
    precisionLabel: 'FP16/BF16 Tensor (dense)',
    memoryLabel: 'HBM3 (3.35 TB/s)',
    color: 'var(--accent)',
  },
  'm3-max': {
    id: 'm3-max',
    name: 'Apple M3 Max (40-Core GPU FP32)',
    shortLabel: 'Apple M3 Max',
    peakTflops: 14.2,
    bwGBs: 400,
    precisionLabel: 'FP32 Shader ALU',
    memoryLabel: 'Unified LPDDR5 (400 GB/s)',
    color: 'var(--purple)',
  },
};

interface WorkloadPreset {
  label: string;
  ai: number;
  note: string;
}

const WORKLOAD_PRESETS: WorkloadPreset[] = [
  {
    label: 'Vector Add FP32 (0.083)',
    ai: 1 / 12,
    note: 'c[i] = a[i] + b[i] in FP32: 2 loads + 1 store (12 B) for 1 FLOP → AI = 1/12 ≈ 0.083 FLOP/B (FP16 is 1/6 ≈ 0.17). Permanently memory-bound on every machine.',
  },
  {
    label: 'LLM Decode GEMV b=1 (1.0)',
    ai: 1.0,
    note: 'FP16 weight matrix read once per generated token: 2 FLOPs / 2 B = 1 FLOP/byte → severely HBM-bandwidth bound!',
  },
  {
    label: '2D Conv / Stencil (10)',
    ai: 10,
    note: 'Moderate spatial data reuse: near CPU ridge point, still deep in memory-bound slope on H100.',
  },
  {
    label: 'Batched GEMM b=64 (64)',
    ai: 64,
    note: 'Compute-bound on Server CPU and Apple M3 Max, yet STILL memory-bound on H100 (ridge ≈ 295 FLOP/B)!',
  },
  {
    label: 'Large GEMM / FlashAttn Prefill (320)',
    ai: 320,
    note: 'Tiled matrix multiply / FlashAttention prefill exceeds H100’s 295 FLOP/B ridge → saturates Peak Tensor Core FLOP/s!',
  },
];

// Log-log SVG plot coordinate bounds
const PLOT_W = 760;
const PLOT_H = 310;
const PAD_L = 68;
const PAD_R = 26;
const PAD_T = 22;
const PAD_B = 46;
const INNER_W = PLOT_W - PAD_L - PAD_R;
const INNER_H = PLOT_H - PAD_T - PAD_B;

const AI_MIN_LOG = Math.log10(0.0625); // 2^-4 = 0.0625 (fits FP32 Vector Add at 0.083 cleanly)
const AI_MAX_LOG = Math.log10(1024); // 2^10 = 1024 (fits large 4096×4096 GEMM)
const PERF_MIN_LOG = Math.log10(0.01); // 0.01 TFLOP/s = 10 GFLOP/s
const PERF_MAX_LOG = Math.log10(2000); // 2000 TFLOP/s

const xForAi = (ai: number) => {
  const clamped = Math.max(0.0625, Math.min(1024, ai));
  const frac = (Math.log10(clamped) - AI_MIN_LOG) / (AI_MAX_LOG - AI_MIN_LOG);
  return PAD_L + frac * INNER_W;
};

const yForPerf = (tflops: number) => {
  const clamped = Math.max(0.01, Math.min(2000, tflops));
  const frac = (Math.log10(clamped) - PERF_MIN_LOG) / (PERF_MAX_LOG - PERF_MIN_LOG);
  return PAD_T + INNER_H - frac * INNER_H;
};

const X_TICKS = [0.0625, 0.25, 1, 4, 16, 64, 256, 1024];
const Y_TICKS = [0.01, 0.1, 1, 10, 100, 1000];

export function RooflineLab() {
  const [presetId, setPresetId] = useState<HardwarePresetId>('h100-sxm');
  // Store slider in log2(AI) across [-3.6 .. 10] -> ~0.082 .. 1024 FLOP/byte
  const [log2Ai, setLog2Ai] = useState<number>(0); // 2^0 = 1.0 FLOP/byte (LLM Decode!)

  const ai = Math.pow(2, log2Ai);
  const hw = HARDWARE_PRESETS[presetId];
  const bwTBps = hw.bwGBs / 1000;
  const ridgePoint = (hw.peakTflops * 1000) / hw.bwGBs; // FLOP / byte
  const memCeilingTflops = ai * bwTBps;
  const attainableTflops = Math.min(hw.peakTflops, memCeilingTflops);
  const isMemoryBound = ai < ridgePoint;

  const peakComputeUtilPct = (attainableTflops / hw.peakTflops) * 100;
  const achievedBwGBs = (attainableTflops * 1000) / ai;
  const peakBwUtilPct = Math.min(100, (achievedBwGBs / hw.bwGBs) * 100);

  const buildRoofPath = (p: HardwarePreset) => {
    const rp = (p.peakTflops * 1000) / p.bwGBs;
    const xStart = xForAi(0.0625);
    const yStart = yForPerf(Math.min(p.peakTflops, 0.0625 * (p.bwGBs / 1000)));
    const xRidge = xForAi(rp);
    const yRidge = yForPerf(p.peakTflops);
    const xEnd = xForAi(1024);
    return {
      path: `M ${xStart.toFixed(1)} ${yStart.toFixed(1)} L ${xRidge.toFixed(1)} ${yRidge.toFixed(1)} L ${xEnd.toFixed(1)} ${yRidge.toFixed(1)}`,
      xStart,
      yStart,
      xRidge,
      yRidge,
      xEnd,
      rp,
    };
  };

  const activeRoof = buildRoofPath(hw);
  const ptX = xForAi(ai);
  const ptY = yForPerf(attainableTflops);

  const formatPerf = (tflops: number) => {
    if (tflops >= 10) return `${tflops.toFixed(1)} TFLOP/s`;
    if (tflops >= 1) return `${tflops.toFixed(2)} TFLOP/s`;
    return `${(tflops * 1000).toFixed(0)} GFLOP/s`;
  };

  const formatAi = (val: number) => {
    if (val >= 100) return val.toFixed(0);
    if (val >= 10) return val.toFixed(1);
    if (val < 0.2) return val.toFixed(3);
    return val.toFixed(2);
  };

  const activeWorkloadMatch = WORKLOAD_PRESETS.find((w) => Math.abs(Math.log2(w.ai) - log2Ai) < 0.08);

  return (
    <CustomLab title="Hardware Roofline Model Calculator (Williams et al., CACM 2009)" badge="Log-Log Roofline Plot">
      {/* Hardware Preset Selector */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
        <div className="step-pills" style={{ margin: 0 }}>
          {(Object.keys(HARDWARE_PRESETS) as HardwarePresetId[]).map((id) => {
            const p = HARDWARE_PRESETS[id];
            return (
              <button
                key={id}
                type="button"
                className={`step-pill ${presetId === id ? 'active' : ''}`}
                onClick={() => setPresetId(id)}
              >
                {p.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Workload Quick Presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginRight: '0.2rem' }}>
            Workloads:
          </span>
          {WORKLOAD_PRESETS.map((w) => {
            const selected = Math.abs(Math.log2(w.ai) - log2Ai) < 0.08;
            return (
              <button
                key={w.label}
                type="button"
                className={`step-btn ${selected ? 'active' : ''}`}
                style={{ fontSize: '0.74rem', padding: '0.2rem 0.55rem' }}
                onClick={() => setLog2Ai(Math.log2(w.ai))}
              >
                {w.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Arithmetic Intensity Slider */}
      <label className="slider-control">
        <span>
          Workload Arithmetic Intensity (<strong className="mono">AI</strong>):{' '}
          <strong className="mono" style={{ color: 'var(--accent)' }}>
            {formatAi(ai)} FLOP / byte
          </strong>{' '}
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            (Ridge Point on {hw.shortLabel}: {ridgePoint.toFixed(1)} FLOP/byte)
          </span>
        </span>
        <input
          type="range"
          min={-3.6}
          max={10}
          step={0.05}
          value={log2Ai}
          onChange={(e) => setLog2Ai(Number(e.target.value))}
        />
      </label>

      {/* Log-Log Roofline SVG */}
      <div className="panel-box" style={{ padding: '0.55rem 0.65rem' }}>
        <svg
          viewBox={`0 0 ${PLOT_W} ${PLOT_H}`}
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Log-log Roofline plot showing memory-bandwidth slope, compute ceiling, ridge point, and workload operating point"
        >
          {/* Shaded Memory-Bound vs Compute-Bound regions for active preset */}
          <polygon
            points={`${activeRoof.xStart},${PAD_T + INNER_H} ${activeRoof.xStart},${activeRoof.yStart} ${activeRoof.xRidge},${activeRoof.yRidge} ${activeRoof.xRidge},${PAD_T + INNER_H}`}
            fill="var(--warn-soft)"
            opacity="0.45"
          />
          <polygon
            points={`${activeRoof.xRidge},${PAD_T + INNER_H} ${activeRoof.xRidge},${activeRoof.yRidge} ${activeRoof.xEnd},${activeRoof.yRidge} ${activeRoof.xEnd},${PAD_T + INNER_H}`}
            fill="var(--ok-soft)"
            opacity="0.42"
          />

          {/* Gridlines & Axis Ticks */}
          {X_TICKS.map((tick) => {
            const x = xForAi(tick);
            return (
              <g key={`x-${tick}`}>
                <line x1={x} y1={PAD_T} x2={x} y2={PAD_T + INNER_H} stroke="var(--border)" strokeWidth="1" />
                <text
                  x={x}
                  y={PAD_T + INNER_H + 17}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  {tick === 0.0625 ? '0.06' : tick}
                </text>
              </g>
            );
          })}

          {Y_TICKS.map((tick) => {
            const y = yForPerf(tick);
            return (
              <g key={`y-${tick}`}>
                <line x1={PAD_L} y1={y} x2={PAD_L + INNER_W} y2={y} stroke="var(--border)" strokeWidth="1" />
                <text
                  x={PAD_L - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  {tick >= 1 ? tick : tick === 0.01 ? '0.01' : tick.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Axes border */}
          <rect
            x={PAD_L}
            y={PAD_T}
            width={INNER_W}
            height={INNER_H}
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />

          {/* Inactive Hardware Presets (subtle reference lines) */}
          {(Object.keys(HARDWARE_PRESETS) as HardwarePresetId[])
            .filter((id) => id !== presetId)
            .map((id) => {
              const p = HARDWARE_PRESETS[id];
              const r = buildRoofPath(p);
              return (
                <g key={id} opacity="0.34">
                  <path d={r.path} fill="none" stroke={p.color} strokeWidth="1.6" strokeDasharray="5 4" />
                  <text
                    x={r.xEnd - 6}
                    y={r.yRidge - 5}
                    textAnchor="end"
                    fontSize="9.5"
                    fontFamily="var(--font-mono)"
                    fill={p.color}
                  >
                    {p.shortLabel} ({p.peakTflops} TFLOP/s)
                  </text>
                </g>
              );
            })}

          {/* Active Hardware Roofline */}
          <path d={activeRoof.path} fill="none" stroke={hw.color} strokeWidth="3" strokeLinejoin="round" />

          {/* Ridge Point Vertical Line & Marker */}
          <line
            x1={activeRoof.xRidge}
            y1={activeRoof.yRidge}
            x2={activeRoof.xRidge}
            y2={PAD_T + INNER_H}
            stroke="var(--text-muted)"
            strokeWidth="1.3"
            strokeDasharray="4 3"
          />
          <circle cx={activeRoof.xRidge} cy={activeRoof.yRidge} r="4.5" fill="var(--bg-elevated)" stroke={hw.color} strokeWidth="2.2" />
          <text
            x={Math.min(activeRoof.xRidge, PAD_L + INNER_W - 65)}
            y={Math.max(PAD_T + 12, activeRoof.yRidge - 8)}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={hw.color}
          >
            Ridge AI* = {ridgePoint.toFixed(1)}
          </text>

          {/* Region Labels */}
          <text
            x={PAD_L + 10}
            y={PAD_T + INNER_H - 10}
            fontSize="10"
            fontWeight="700"
            fill="var(--warn)"
          >
            MEMORY-BANDWIDTH BOUND ({hw.memoryLabel})
          </text>
          <text
            x={PAD_L + INNER_W - 10}
            y={PAD_T + INNER_H - 10}
            textAnchor="end"
            fontSize="10"
            fontWeight="700"
            fill="var(--ok)"
          >
            COMPUTE BOUND ({hw.peakTflops} TFLOP/s)
          </text>

          {/* Workload Operating Point Crosshairs */}
          <line
            x1={ptX}
            y1={ptY}
            x2={ptX}
            y2={PAD_T + INNER_H}
            stroke={isMemoryBound ? 'var(--danger)' : 'var(--ok)'}
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <line
            x1={PAD_L}
            y1={ptY}
            x2={ptX}
            y2={ptY}
            stroke={isMemoryBound ? 'var(--danger)' : 'var(--ok)'}
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <circle
            cx={ptX}
            cy={ptY}
            r="7"
            fill={isMemoryBound ? 'var(--danger)' : 'var(--ok)'}
            stroke="var(--bg-elevated)"
            strokeWidth="2.2"
          />
          <text
            x={ptX > PAD_L + INNER_W - 120 ? ptX - 12 : ptX + 12}
            y={ptY < PAD_T + 28 ? ptY + 18 : ptY - 10}
            textAnchor={ptX > PAD_L + INNER_W - 120 ? 'end' : 'start'}
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={isMemoryBound ? 'var(--danger)' : 'var(--ok)'}
          >
            {formatPerf(attainableTflops)}
          </text>

          {/* Axis Titles */}
          <text
            x={PAD_L + INNER_W / 2}
            y={PLOT_H - 8}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="var(--text)"
          >
            Arithmetic Intensity (FLOP / byte) — Log Scale
          </text>
          <text
            x={16}
            y={PAD_T + INNER_H / 2}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="var(--text)"
            transform={`rotate(-90 16 ${PAD_T + INNER_H / 2})`}
          >
            Attainable TFLOP/s (Log)
          </text>
        </svg>
      </div>

      {/* Diagnostic Telemetry Cards */}
      <div className="lab-grid-2">
        <div className="panel-box">
          <div className="panel-box-title">Bottleneck Diagnosis ({hw.shortLabel})</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.82rem',
                fontWeight: 800,
                padding: '0.2rem 0.6rem',
                borderRadius: 'var(--radius-full)',
                background: isMemoryBound ? 'var(--danger-soft)' : 'var(--ok-soft)',
                color: isMemoryBound ? 'var(--danger)' : 'var(--ok)',
                border: `1px solid ${isMemoryBound ? 'var(--danger-border)' : 'var(--ok-border)'}`,
              }}
            >
              {isMemoryBound ? 'MEMORY-BANDWIDTH BOUND' : 'COMPUTE BOUND'}
            </span>
            <span className="mono" style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)' }}>
              {formatPerf(attainableTflops)}
            </span>
          </div>
          <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            {activeWorkloadMatch
              ? activeWorkloadMatch.note
              : isMemoryBound
              ? `Arithmetic intensity (${formatAi(ai)} FLOP/B) is below the ridge point (${ridgePoint.toFixed(1)} FLOP/B). Faster ALUs will yield ZERO speedup; optimize data reuse, SRAM tiling, or quantization.`
              : `Arithmetic intensity (${formatAi(ai)} FLOP/B) exceeds the ridge point (${ridgePoint.toFixed(1)} FLOP/B). Memory bandwidth is sufficient; performance is capped by ${hw.precisionLabel} throughput.`}
          </p>
        </div>

        <div className="panel-box">
          <div className="panel-box-title">Utilization & Roofline Equation</div>
          <div className="kv-list">
            <div className="kv-row">
              <span>Compute ceiling utilization</span>
              <strong className="mono" style={{ color: peakComputeUtilPct > 80 ? 'var(--ok)' : 'var(--warn)' }}>
                {peakComputeUtilPct.toFixed(1)}% of {hw.peakTflops} TFLOP/s
              </strong>
            </div>
            <div className="kv-row">
              <span>Memory bandwidth utilization</span>
              <strong className="mono" style={{ color: isMemoryBound ? 'var(--danger)' : 'var(--text)' }}>
                {peakBwUtilPct.toFixed(1)}% ({achievedBwGBs.toFixed(0)} / {hw.bwGBs} GB/s)
              </strong>
            </div>
            <div style={{ marginTop: '0.3rem', fontSize: '0.78rem' }}>
              <MathFormula
                tex={`P = \\min\\!\\big(${hw.peakTflops}\\text{ TF/s},\\; ${formatAi(ai)} \\times ${bwTBps.toFixed(2)}\\text{ TB/s}\\big)`}
              />
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
