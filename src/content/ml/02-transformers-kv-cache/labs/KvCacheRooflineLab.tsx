import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AlertTriangle, Cpu, Gauge, Layers, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ModelId = 'llama3-8b' | 'llama3-70b' | 'frontier-405b';
type AttnVariant = 'mha' | 'gqa' | 'mqa';
type SeqLen = 2048 | 8192 | 32768 | 131072;
type BatchSize = 1 | 8 | 64 | 256;

interface ModelSpec {
  id: ModelId;
  label: string;
  shortLabel: string;
  paramsB: number; // Total parameters in billions (for HBM weight footprint)
  gemmParamsB: number; // Non-input-embedding parameters in billions (for GEMM FLOPs)
  layers: number;
  dModel: number;
  nQ: number;
  nativeNKv: number;
  dHead: number;
  nativeNote: string;
}

const H100_PEAK_TFLOPS = 989; // Dense BF16 Tensor Core peak
const H100_HBM_TB_S = 3.35; // HBM3 bandwidth (TB/s)
const H100_HBM_GIB = 80; // 80 GiB HBM3 per H100 SXM5
const H100_RIDGE_POINT = (H100_PEAK_TFLOPS * 1e12) / (H100_HBM_TB_S * 1e12); // ~295.2 FLOPs/Byte
const BYTES_BF16 = 2;
const GIB = 1024 ** 3;

const MODELS: Record<ModelId, ModelSpec> = {
  'llama3-8b': {
    id: 'llama3-8b',
    label: 'Llama-3 8B',
    shortLabel: '8B',
    paramsB: 8.03,
    gemmParamsB: 7.505,
    layers: 32,
    dModel: 4096,
    nQ: 32,
    nativeNKv: 8,
    dHead: 128,
    nativeNote: 'L=32 · 32 Q / 8 KV (4:1 GQA) · d_h=128 · 15.0 GiB BF16 weights (1 GiB = 1.074 GB)',
  },
  'llama3-70b': {
    id: 'llama3-70b',
    label: 'Llama-3 70B',
    shortLabel: '70B',
    paramsB: 70.6,
    gemmParamsB: 69.55,
    layers: 80,
    dModel: 8192,
    nQ: 64,
    nativeNKv: 8,
    dHead: 128,
    nativeNote: 'L=80 · 64 Q / 8 KV (8:1 GQA) · d_h=128 · 131.5 GiB BF16 weights (1 GiB = 1.074 GB)',
  },
  'frontier-405b': {
    id: 'frontier-405b',
    label: '405B Frontier',
    shortLabel: '405B',
    paramsB: 405,
    gemmParamsB: 402.9,
    layers: 126,
    dModel: 16384,
    nQ: 128,
    nativeNKv: 8,
    dHead: 128,
    nativeNote: 'L=126 · 128 Q / 8 KV (16:1 GQA) · d_h=128 · 754.4 GiB BF16 weights (1 GiB = 1.074 GB)',
  },
};

const MODEL_IDS: ModelId[] = ['llama3-8b', 'llama3-70b', 'frontier-405b'];
const ATTN_VARIANTS: { id: AttnVariant; label: string }[] = [
  { id: 'mha', label: 'MHA (1:1)' },
  { id: 'gqa', label: 'Native GQA' },
  { id: 'mqa', label: 'MQA (All:1)' },
];
const SEQ_LENS: { value: SeqLen; label: string }[] = [
  { value: 2048, label: '2K' },
  { value: 8192, label: '8K' },
  { value: 32768, label: '32K' },
  { value: 131072, label: '128K' },
];
const BATCH_SIZES: BatchSize[] = [1, 8, 64, 256];

interface Preset {
  label: string;
  model: ModelId;
  attn: AttnVariant;
  seq: SeqLen;
  batch: BatchSize;
}

const PRESETS: Preset[] = [
  { label: 'B=1 Starved Decode', model: 'llama3-8b', attn: 'gqa', seq: 2048, batch: 1 },
  { label: '128K MHA OOM', model: 'llama3-8b', attn: 'mha', seq: 131072, batch: 1 },
  { label: 'B=256 Roofline Climb', model: 'llama3-8b', attn: 'gqa', seq: 2048, batch: 256 },
  { label: '70B 128K Cliff', model: 'llama3-70b', attn: 'gqa', seq: 131072, batch: 8 },
];

// Log-log Roofline SVG coordinate helpers
const PLOT = {
  xMin: 50,
  xMax: 396,
  yTop: 22,
  yBottom: 176,
  aiMin: 0.5,
  aiMax: 4096,
  perfMin: 1,
  perfMax: 1500,
};

function aiToX(ai: number): number {
  const clamped = Math.max(PLOT.aiMin, Math.min(PLOT.aiMax, ai));
  const t =
    (Math.log10(clamped) - Math.log10(PLOT.aiMin)) /
    (Math.log10(PLOT.aiMax) - Math.log10(PLOT.aiMin));
  return PLOT.xMin + t * (PLOT.xMax - PLOT.xMin);
}

function perfToY(tflops: number): number {
  const clamped = Math.max(PLOT.perfMin, Math.min(PLOT.perfMax, tflops));
  const t =
    (Math.log10(clamped) - Math.log10(PLOT.perfMin)) /
    (Math.log10(PLOT.perfMax) - Math.log10(PLOT.perfMin));
  return PLOT.yBottom - t * (PLOT.yBottom - PLOT.yTop);
}

function formatGiB(gib: number): string {
  if (gib >= 1000) return `${(gib / 1024).toFixed(2)} TiB`;
  if (gib >= 100) return `${gib.toFixed(0)} GiB`;
  if (gib >= 10) return `${gib.toFixed(1)} GiB`;
  return `${gib.toFixed(2)} GiB`;
}

function formatIntensity(ai: number): string {
  if (ai >= 1000) return `${(ai / 1000).toFixed(1)}K`;
  if (ai >= 100) return `${ai.toFixed(0)}`;
  if (ai >= 10) return `${ai.toFixed(1)}`;
  return `${ai.toFixed(2)}`;
}

export function KvCacheRooflineLab() {
  const { reducedMotion } = useSlidePlayback();
  const [modelId, setModelId] = useState<ModelId>('llama3-8b');
  const [attn, setAttn] = useState<AttnVariant>('gqa');
  const [seqLen, setSeqLen] = useState<SeqLen>(2048);
  const [batchSize, setBatchSize] = useState<BatchSize>(1);

  const kvBarRef = useRef<HTMLDivElement>(null);
  const weightBarRef = useRef<HTMLDivElement>(null);
  const reserveBarRef = useRef<HTMLDivElement>(null);
  const decodeDotRef = useRef<SVGGElement>(null);
  const prefillDotRef = useRef<SVGGElement>(null);

  const metrics = useMemo(() => {
    const spec = MODELS[modelId];
    const nKv =
      attn === 'mha' ? spec.nQ : attn === 'gqa' ? spec.nativeNKv : 1;
    const gqaRatio = spec.nQ / nKv;

    // Exact weight & KV-cache memory in bytes & GiB
    const weightBytes = spec.paramsB * 1e9 * BYTES_BF16;
    const weightGiB = weightBytes / GIB;

    const kvBytesPerTok = 2 * spec.layers * nKv * spec.dHead * BYTES_BF16;
    const kvBytes = kvBytesPerTok * seqLen * batchSize;
    const kvGiB = kvBytes / GIB;

    // MHA reference KV bytes for comparison
    const mhaKvGiB =
      (2 * spec.layers * spec.nQ * spec.dHead * BYTES_BF16 * seqLen * batchSize) / GIB;

    // Total HBM needed (weights + KV + CUDA/activation working set)
    const runtimeReserveGiB = modelId === 'llama3-8b' ? 3.5 : modelId === 'llama3-70b' ? 6.0 : 12.0;
    const totalGiB = weightGiB + kvGiB + runtimeReserveGiB;
    const pctOfSingleH100 = (totalGiB / H100_HBM_GIB) * 100;
    const kvPctOfSingleH100 = (kvGiB / H100_HBM_GIB) * 100;
    const isSingleGpuOom = totalGiB > H100_HBM_GIB;
    const minH100s = Math.max(1, Math.ceil(totalGiB / (H100_HBM_GIB * 0.92)));

    // Prefill FLOPs & HBM Bytes (input embedding lookup has 0 GEMM FLOPs; FlashAttention avoids SxS HBM)
    const prefillFlops =
      2 * spec.gemmParamsB * 1e9 * batchSize * seqLen +
      2 * spec.layers * spec.dModel * batchSize * seqLen * seqLen;
    const prefillBytes = weightBytes + kvBytes;
    const prefillAI = prefillFlops / prefillBytes;
    const prefillTflops = Math.min(H100_PEAK_TFLOPS, prefillAI * H100_HBM_TB_S);
    const prefillUtilPct = (prefillTflops / H100_PEAK_TFLOPS) * 100;

    // Decode FLOPs & HBM Bytes (generating 1 new token per sequence in batch B)
    const decodeFlops =
      2 * spec.gemmParamsB * 1e9 * batchSize +
      4 * spec.layers * spec.dModel * seqLen * batchSize;
    const decodeBytes = weightBytes + kvBytes;
    const decodeAI = decodeFlops / decodeBytes;
    const decodeTflops = Math.min(H100_PEAK_TFLOPS, decodeAI * H100_HBM_TB_S);
    const decodeUtilPct = (decodeTflops / H100_PEAK_TFLOPS) * 100;

    // HBM bandwidth split during decode: Weights vs. KV-Cache
    const kvBwSharePct = (kvBytes / decodeBytes) * 100;
    const weightBwSharePct = 100 - kvBwSharePct;

    // Ideal per-GPU decode step time (assuming minH100s ideal Tensor Parallelism scaling)
    const clusterPeakTflops = H100_PEAK_TFLOPS * minH100s;
    const clusterHbmTbS = H100_HBM_TB_S * minH100s;
    const decodeTimeSec = Math.max(
      decodeFlops / (clusterPeakTflops * 1e12),
      decodeBytes / (clusterHbmTbS * 1e12)
    );
    const tpotMs = decodeTimeSec * 1000;
    const totalTokPerSec = batchSize / decodeTimeSec;
    const tokPerSecPerGpu = totalTokPerSec / minH100s;

    return {
      spec,
      nKv,
      gqaRatio,
      weightGiB,
      kvGiB,
      runtimeReserveGiB,
      mhaKvGiB,
      kvKiBPerTok: kvBytesPerTok / 1024,
      totalGiB,
      pctOfSingleH100,
      kvPctOfSingleH100,
      isSingleGpuOom,
      minH100s,
      prefillAI,
      prefillTflops,
      prefillUtilPct,
      decodeAI,
      decodeTflops,
      decodeUtilPct,
      kvBwSharePct,
      weightBwSharePct,
      tpotMs,
      tokPerSecPerGpu,
    };
  }, [modelId, attn, seqLen, batchSize]);

  const decodeX = aiToX(metrics.decodeAI);
  const decodeY = perfToY(metrics.decodeTflops);
  const prefillX = aiToX(metrics.prefillAI);
  const prefillY = perfToY(metrics.prefillTflops);
  const ridgeX = aiToX(H100_RIDGE_POINT);
  const ceilingY = perfToY(H100_PEAK_TFLOPS);

  // Stacked HBM bar widths capped at 100% visually while showing exact overflow text
  const weightBarPct = Math.min(100, (metrics.weightGiB / H100_HBM_GIB) * 100);
  const kvBarPct = Math.min(100 - weightBarPct, (metrics.kvGiB / H100_HBM_GIB) * 100);
  const reserveBarPct = Math.min(
    100 - weightBarPct - kvBarPct,
    (metrics.runtimeReserveGiB / H100_HBM_GIB) * 100
  );

  useGSAP(
    () => {
      const dur = reducedMotion ? 0 : 0.32;
      if (weightBarRef.current) {
        gsap.to(weightBarRef.current, { width: `${weightBarPct}%`, duration: dur, ease: 'power2.out' });
      }
      if (kvBarRef.current) {
        gsap.to(kvBarRef.current, { width: `${kvBarPct}%`, duration: dur, ease: 'power2.out' });
      }
      if (reserveBarRef.current) {
        gsap.to(reserveBarRef.current, { width: `${reserveBarPct}%`, duration: dur, ease: 'power2.out' });
      }
      if (decodeDotRef.current) {
        gsap.to(decodeDotRef.current, {
          attr: { transform: `translate(${decodeX.toFixed(1)}, ${decodeY.toFixed(1)})` },
          duration: dur,
          ease: 'power2.out',
        });
      }
      if (prefillDotRef.current) {
        gsap.to(prefillDotRef.current, {
          attr: { transform: `translate(${prefillX.toFixed(1)}, ${prefillY.toFixed(1)})` },
          duration: dur,
          ease: 'power2.out',
        });
      }
    },
    { dependencies: [weightBarPct, kvBarPct, reserveBarPct, decodeX, decodeY, prefillX, prefillY, reducedMotion] }
  );

  // Roofline curve path
  const rampStartX = aiToX(PLOT.aiMin);
  const rampStartY = perfToY(PLOT.aiMin * H100_HBM_TB_S);
  const rooflinePath = `M ${rampStartX.toFixed(1)} ${rampStartY.toFixed(1)} L ${ridgeX.toFixed(1)} ${ceilingY.toFixed(1)} L ${PLOT.xMax} ${ceilingY.toFixed(1)}`;
  const rooflineArea = `${rooflinePath} L ${PLOT.xMax} ${PLOT.yBottom} L ${rampStartX.toFixed(1)} ${PLOT.yBottom} Z`;

  const bannerTone = metrics.isSingleGpuOom
    ? 'lab-banner--danger'
    : metrics.decodeUtilPct < 5 || metrics.kvBwSharePct > 50
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  const regimeDiagnosis = useMemo(() => {
    if (modelId === 'llama3-8b' && attn === 'mha' && seqLen === 131072 && batchSize === 1) {
      return `OOM on 1× H100! Full MHA at 128K burns ${formatGiB(metrics.kvGiB)} just for ONE user’s KV-cache (+15.0 GiB weights + 3.5 GiB reserve > 80 GiB HBM). Switch to Native GQA (4:1, n_kv=8) to slash KV RAM 4× down to 16.0 GiB!`;
    }
    if (metrics.isSingleGpuOom) {
      const hgNote =
        metrics.nKv === 8 && metrics.minH100s === 7
          ? ' (8× on an HGX node aligns 1 KV head/GPU)'
          : '';
      return `Exceeds single 80 GiB H100 (${formatGiB(metrics.totalGiB)} total → needs ≥${metrics.minH100s}× H100s${hgNote}). ${
        metrics.kvBwSharePct > 50
          ? `KV-cache reads dominate (${metrics.kvBwSharePct.toFixed(0)}% of HBM traffic) — decode sits at ${formatIntensity(metrics.decodeAI)} FLOPs/B (asymptotic attention cap = ${metrics.gqaRatio} FLOPs/B as S→∞).`
          : `Model weights dominate memory; Roofline intensity stays scale-invariant across Tensor-Parallel GPUs (${formatIntensity(metrics.decodeAI)} FLOPs/B).`
      }`;
    }
    if (metrics.decodeUtilPct < 2) {
      return `Bandwidth-starved Decode! At B=${batchSize}, arithmetic intensity is ${formatIntensity(metrics.decodeAI)} FLOPs/B (${metrics.decodeUtilPct.toFixed(2)}% of H100 compute!). Tensor Cores sit >98% idle waiting on HBM3. Raise Batch Size B to climb the Roofline!`;
    }
    if (metrics.kvBwSharePct > 50) {
      return `KV-Cache Bandwidth Wall! At S=${seqLen / 1024}K, B=${batchSize}, reading the KV-cache consumes ${metrics.kvBwSharePct.toFixed(0)}% of HBM traffic — capping decode at ${formatIntensity(metrics.decodeAI)} FLOPs/B (${metrics.decodeUtilPct.toFixed(1)}% compute util).`;
    }
    return `Climbing the Roofline! Batching B=${batchSize} amortizes weight reads across ${batchSize} tokens → ${formatIntensity(metrics.decodeAI)} FLOPs/B (${metrics.decodeUtilPct.toFixed(1)}% compute util, ~${Math.round(metrics.tokPerSecPerGpu).toLocaleString()} tok/s per GPU).`;
  }, [modelId, attn, seqLen, batchSize, metrics]);

  const decodeColor =
    metrics.decodeUtilPct < 5
      ? 'var(--danger)'
      : metrics.decodeUtilPct < 40
      ? 'var(--warn)'
      : 'var(--ok)';

  return (
    <CustomLab
      title="NVIDIA H100 KV-Cache & Prefill-vs-Decode Roofline Calculator"
      badge="989 TFLOPS · 3.35 TB/s"
      actions={
        <div className="step-pills">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className="step-pill"
              onClick={() => {
                setModelId(p.model);
                setAttn(p.attn);
                setSeqLen(p.seq);
                setBatchSize(p.batch);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      }
    >
      {/* Compact Selector Bar */}
      <div
        className="lab-grid-4"
        style={{
          gap: '0.55rem',
          padding: '0.55rem 0.7rem',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <div>
          <div className="panel-box-title" style={{ marginBottom: '0.3rem', fontSize: '0.7rem' }}>
            Model (BF16)
          </div>
          <div className="step-pills" style={{ gap: '0.25rem' }}>
            {MODEL_IDS.map((id) => (
              <button
                key={id}
                type="button"
                className={`step-btn ${modelId === id ? 'active' : ''}`}
                style={{ padding: '0.22rem 0.48rem', fontSize: '0.73rem' }}
                onClick={() => setModelId(id)}
              >
                {MODELS[id].label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="panel-box-title" style={{ marginBottom: '0.3rem', fontSize: '0.7rem' }}>
            Attention Topology
          </div>
          <div className="step-pills" style={{ gap: '0.25rem' }}>
            {ATTN_VARIANTS.map((v) => (
              <button
                key={v.id}
                type="button"
                className={`step-btn ${attn === v.id ? 'active' : ''}`}
                style={{ padding: '0.22rem 0.48rem', fontSize: '0.73rem' }}
                onClick={() => setAttn(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="panel-box-title" style={{ marginBottom: '0.3rem', fontSize: '0.7rem' }}>
            Sequence Length (S)
          </div>
          <div className="step-pills" style={{ gap: '0.25rem' }}>
            {SEQ_LENS.map((s) => (
              <button
                key={s.value}
                type="button"
                className={`step-btn ${seqLen === s.value ? 'active' : ''}`}
                style={{ padding: '0.22rem 0.5rem', fontSize: '0.73rem' }}
                onClick={() => setSeqLen(s.value)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="panel-box-title" style={{ marginBottom: '0.3rem', fontSize: '0.7rem' }}>
            Batch Size (B)
          </div>
          <div className="step-pills" style={{ gap: '0.25rem' }}>
            {BATCH_SIZES.map((b) => (
              <button
                key={b}
                type="button"
                className={`step-btn ${batchSize === b ? 'active' : ''}`}
                style={{ padding: '0.22rem 0.52rem', fontSize: '0.73rem' }}
                onClick={() => setBatchSize(b)}
              >
                B={b}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main 2-Column Stage */}
      <div className="lab-grid-2" style={{ gap: '0.75rem', alignItems: 'stretch' }}>
        {/* Left: KV-Cache Footprint & HBM Budget */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', padding: '0.75rem 0.9rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <span className="panel-box-title" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Layers size={13} /> HBM3 Memory &amp; KV-Cache Footprint
            </span>
            <span
              className="mono"
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '0.12rem 0.45rem',
                borderRadius: 'var(--radius-xs)',
                background: metrics.isSingleGpuOom ? 'var(--danger-soft)' : 'var(--ok-soft)',
                color: metrics.isSingleGpuOom ? 'var(--danger)' : 'var(--ok)',
                border: `1px solid ${metrics.isSingleGpuOom ? 'var(--danger-border)' : 'var(--ok-border)'}`,
              }}
            >
              {metrics.isSingleGpuOom
                ? `OOM 1× H100 (≥${metrics.minH100s} GPUs)`
                : `Fits 1× H100 (${metrics.pctOfSingleH100.toFixed(0)}%)`}
            </span>
          </div>

          {/* Primary KV Metric Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
            <div style={{ padding: '0.45rem 0.55rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>KV-Cache RAM</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 750, color: metrics.kvPctOfSingleH100 > 60 ? 'var(--danger)' : 'var(--purple)' }}>
                {formatGiB(metrics.kvGiB)}
              </div>
              <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-faint)' }}>
                {metrics.kvPctOfSingleH100.toFixed(1)}% of 80 GiB
              </div>
            </div>

            <div style={{ padding: '0.45rem 0.55rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>BF16 Weights</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 750, color: 'var(--accent)' }}>
                {formatGiB(metrics.weightGiB)}
              </div>
              <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-faint)' }}>
                n_kv={metrics.nKv} ({metrics.gqaRatio}:1)
              </div>
            </div>

            <div style={{ padding: '0.45rem 0.55rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>vs. Full MHA</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 750, color: attn === 'mha' ? 'var(--warn)' : 'var(--ok)' }}>
                {attn === 'mha' ? '1× (Baseline)' : `${metrics.gqaRatio}× smaller`}
              </div>
              <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-faint)' }}>
                MHA: {formatGiB(metrics.mhaKvGiB)}
              </div>
            </div>
          </div>

          {/* 80 GiB H100 Stacked Bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', marginBottom: '0.22rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                Single H100 HBM3 Budget (80 GiB)
              </span>
              <span className="mono" style={{ color: metrics.isSingleGpuOom ? 'var(--danger)' : 'var(--text-muted)', fontWeight: 650 }}>
                {formatGiB(metrics.totalGiB)} / 80 GiB ({metrics.pctOfSingleH100.toFixed(0)}%)
              </span>
            </div>
            <div
              style={{
                height: 18,
                width: '100%',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-subtle)',
                border: `1px solid ${metrics.isSingleGpuOom ? 'var(--danger)' : 'var(--border-strong)'}`,
                overflow: 'hidden',
                display: 'flex',
              }}
            >
              <div
                ref={weightBarRef}
                style={{ width: `${weightBarPct}%`, height: '100%', background: 'var(--accent)' }}
                title={`Weights: ${formatGiB(metrics.weightGiB)}`}
              />
              <div
                ref={kvBarRef}
                style={{
                  width: `${kvBarPct}%`,
                  height: '100%',
                  background: metrics.isSingleGpuOom ? 'var(--danger)' : 'var(--purple)',
                }}
                title={`KV-Cache: ${formatGiB(metrics.kvGiB)}`}
              />
              <div
                ref={reserveBarRef}
                style={{
                  width: `${reserveBarPct}%`,
                  height: '100%',
                  background: 'var(--teal)',
                }}
                title={`Runtime Reserve (CUDA context & activations): ${formatGiB(metrics.runtimeReserveGiB)}`}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.69rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              <span>■ Blue: Weights · ■ Purple/Red: KV · ■ Teal: Reserve ({metrics.runtimeReserveGiB.toFixed(1)} GiB)</span>
              <span className="mono">{metrics.kvKiBPerTok.toFixed(0)} KiB/tok</span>
            </div>
          </div>

          {/* Decode HBM Read Split */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', marginBottom: '0.22rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                Decode HBM Bandwidth Split (per token step)
              </span>
              <span className="mono" style={{ color: metrics.kvBwSharePct > 50 ? 'var(--warn)' : 'var(--text-muted)', fontWeight: 650 }}>
                Weights {metrics.weightBwSharePct.toFixed(0)}% · KV {metrics.kvBwSharePct.toFixed(0)}%
              </span>
            </div>
            <div
              style={{
                height: 12,
                width: '100%',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-subtle)',
                overflow: 'hidden',
                display: 'flex',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ width: `${metrics.weightBwSharePct}%`, background: 'var(--accent)', transition: 'width 0.25s' }} />
              <div style={{ width: `${metrics.kvBwSharePct}%`, background: 'var(--warn)', transition: 'width 0.25s' }} />
            </div>
          </div>

          <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--text-faint)', marginTop: 'auto' }}>
            {metrics.spec.nativeNote}
          </div>
        </div>

        {/* Right: Mini Log-Log H100 Roofline Plot */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', padding: '0.75rem 0.9rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="panel-box-title" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Gauge size={13} /> H100 Roofline: Prefill vs. Decode
            </span>
            <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              I_ridge = P_peak / BW_HBM ≈ 295 F/B
            </span>
          </div>

          <svg
            viewBox="0 0 416 206"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Log-log NVIDIA H100 Roofline plot comparing Prefill and Decode arithmetic intensity"
          >
            {/* Shaded feasible region under roofline */}
            <path d={rooflineArea} fill="var(--accent-soft)" opacity="0.5" />

            {/* Axes */}
            <line x1={PLOT.xMin} y1={PLOT.yTop} x2={PLOT.xMin} y2={PLOT.yBottom} stroke="var(--border-strong)" strokeWidth="1.2" />
            <line x1={PLOT.xMin} y1={PLOT.yBottom} x2={PLOT.xMax} y2={PLOT.yBottom} stroke="var(--border-strong)" strokeWidth="1.2" />

            {/* Horizontal grid lines */}
            {[1, 10, 100, 989].map((val) => {
              const y = perfToY(val);
              return (
                <g key={val}>
                  <line
                    x1={PLOT.xMin}
                    y1={y}
                    x2={PLOT.xMax}
                    y2={y}
                    stroke={val === 989 ? 'var(--accent-border)' : 'var(--border)'}
                    strokeDasharray={val === 989 ? '4 3' : '2 3'}
                    strokeWidth="1"
                  />
                  <text
                    x={PLOT.xMin - 6}
                    y={y + 3}
                    textAnchor="end"
                    fontSize="8.5"
                    fontFamily="var(--font-mono)"
                    fill={val === 989 ? 'var(--accent)' : 'var(--text-faint)'}
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Vertical grid lines (AI) */}
            {[1, 10, 100, 1000].map((val) => {
              const x = aiToX(val);
              return (
                <g key={val}>
                  <line x1={x} y1={PLOT.yTop} x2={x} y2={PLOT.yBottom} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="1" />
                  <text x={x} y={PLOT.yBottom + 12} textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Ridge Point Vertical Marker */}
            <line x1={ridgeX} y1={ceilingY} x2={ridgeX} y2={PLOT.yBottom} stroke="var(--purple)" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x={ridgeX} y={PLOT.yTop - 5} textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
              Ridge 295
            </text>

            {/* Zone Labels */}
            <text x={(PLOT.xMin + ridgeX) / 2} y={PLOT.yBottom - 10} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
              HBM BANDWIDTH-BOUND
            </text>
            <text x={(ridgeX + PLOT.xMax) / 2} y={ceilingY + 14} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
              COMPUTE-BOUND (989 TFLOPS)
            </text>

            {/* Roofline Curve */}
            <path d={rooflinePath} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

            {/* Prefill Operating Point */}
            <g ref={prefillDotRef} transform={`translate(${prefillX.toFixed(1)}, ${prefillY.toFixed(1)})`}>
              <circle r="7.5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
              <circle r="3" fill="var(--ok)" />
              <text x="-8" y="-10" textAnchor="end" fontSize="8.5" fontWeight="750" fill="var(--ok)">
                Prefill ({formatIntensity(metrics.prefillAI)})
              </text>
            </g>

            {/* Decode Operating Point */}
            <g ref={decodeDotRef} transform={`translate(${decodeX.toFixed(1)}, ${decodeY.toFixed(1)})`}>
              <circle r="8.5" fill="var(--bg-elevated)" stroke={decodeColor} strokeWidth="2.2" />
              <circle r="3.5" fill={decodeColor} />
              <text
                x={decodeX > 250 ? -10 : 10}
                y={decodeY < 50 ? 15 : -8}
                textAnchor={decodeX > 250 ? 'end' : 'start'}
                fontSize="8.7"
                fontWeight="750"
                fill={decodeColor}
              >
                Decode ({formatIntensity(metrics.decodeAI)} FLOPs/B)
              </text>
            </g>

            {/* Axis Titles */}
            <text x={(PLOT.xMin + PLOT.xMax) / 2} y={201} textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
              Arithmetic Intensity (FLOPs / Byte — log₁₀)
            </text>
            <text
              x={13}
              y={(PLOT.yTop + PLOT.yBottom) / 2}
              textAnchor="middle"
              fontSize="8.5"
              fill="var(--text-muted)"
              transform={`rotate(-90 13 ${(PLOT.yTop + PLOT.yBottom) / 2})`}
            >
              TFLOPS (log₁₀)
            </text>
          </svg>

          {/* Compact Telemetry Readouts */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.4rem' }}>
            <div style={{ minWidth: 0, padding: '0.35rem 0.5rem', borderRadius: 'var(--radius-xs)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>Decode Util</div>
              <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 750, color: decodeColor }}>
                {metrics.decodeUtilPct < 1
                  ? `${metrics.decodeUtilPct.toFixed(2)}%`
                  : `${metrics.decodeUtilPct.toFixed(1)}%`}
              </div>
            </div>
            <div style={{ minWidth: 0, padding: '0.35rem 0.5rem', borderRadius: 'var(--radius-xs)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>Ideal TPOT</div>
              <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 750, color: 'var(--text)' }}>
                {metrics.tpotMs < 100
                  ? `${metrics.tpotMs.toFixed(1)} ms`
                  : `${metrics.tpotMs.toFixed(0)} ms`}
              </div>
            </div>
            <div style={{ minWidth: 0, padding: '0.35rem 0.5rem', borderRadius: 'var(--radius-xs)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>Throughput / GPU</div>
              <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 750, color: 'var(--ok)' }}>
                {Math.round(metrics.tokPerSecPerGpu).toLocaleString()} tok/s
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Diagnostic Regime Banner */}
      <div className={`lab-banner ${bannerTone}`} style={{ padding: '0.5rem 0.8rem', fontSize: '0.8rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {metrics.isSingleGpuOom ? (
            <AlertTriangle size={15} style={{ color: 'var(--danger)', flexShrink: 0 }} />
          ) : metrics.decodeUtilPct < 5 ? (
            <Cpu size={15} style={{ color: 'var(--warn)', flexShrink: 0 }} />
          ) : (
            <Zap size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />
          )}
          <span>{regimeDiagnosis}</span>
        </div>
      </div>
    </CustomLab>
  );
}
