import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Layers,
  Network,
  Timer,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ModelId = '7B' | '70B' | '405B';
type StrategyId = 'ddp' | 'zero1' | 'zero2' | 'zero3' | '3d';
type GpuCount = 8 | 64 | 512;

interface ModelSpec {
  id: ModelId;
  label: string;
  paramsB: number;
  layers: number;
  hidden: number;
  refName: string;
}

const MODELS: Record<ModelId, ModelSpec> = {
  '7B': {
    id: '7B',
    label: '7B',
    paramsB: 7,
    layers: 32,
    hidden: 4096,
    refName: 'Llama-class 7B (L=32, h=4096)',
  },
  '70B': {
    id: '70B',
    label: '70B',
    paramsB: 70,
    layers: 80,
    hidden: 8192,
    refName: 'Llama-3-70B (L=80, h=8192)',
  },
  '405B': {
    id: '405B',
    label: '405B',
    paramsB: 405,
    layers: 126,
    hidden: 16384,
    refName: 'Llama-3-405B (L=126, h=16384)',
  },
};

const STRATEGIES: { id: StrategyId; label: string; short: string }[] = [
  { id: 'ddp', label: 'DDP', short: 'Full replica' },
  { id: 'zero1', label: 'ZeRO-1', short: 'Shard Opt' },
  { id: 'zero2', label: 'ZeRO-2', short: 'Shard Opt+Grad' },
  { id: 'zero3', label: 'ZeRO-3 / FSDP', short: 'Shard All' },
  { id: '3d', label: '3D (DP×TP×PP)', short: 'Megatron 3D+SP' },
];

const GPU_COUNTS: GpuCount[] = [8, 64, 512];

const H100_LIMIT_GIB = 80;
const GIB = 1024 ** 3;
const MICRO_BATCH = 2;
const SEQ_LEN = 8192;
const PP_MICROBATCHES = 64;

interface PlanMetrics {
  tp: number;
  pp: number;
  dp: number;
  weightsGiB: number;
  gradsGiB: number;
  optGiB: number;
  actGiB: number;
  totalGiB: number;
  isOom: boolean;
  commFormula: string;
  commBytesPerGpuGiB: number;
  commSublabel: string;
  bubblePct: number;
  bubbleFormula: string;
  fabricStatus: 'ok' | 'warn' | 'danger';
  fabricHeadline: string;
  fabricDetail: string;
}

function get3DGrid(model: ModelId, gpus: GpuCount): { tp: number; pp: number; dp: number } {
  if (model === '7B') {
    if (gpus === 8) return { tp: 2, pp: 1, dp: 4 };
    if (gpus === 64) return { tp: 2, pp: 2, dp: 16 };
    return { tp: 2, pp: 2, dp: 128 };
  }
  if (model === '70B') {
    if (gpus === 8) return { tp: 8, pp: 1, dp: 1 };
    if (gpus === 64) return { tp: 8, pp: 4, dp: 2 };
    return { tp: 8, pp: 4, dp: 16 };
  }
  // 405B
  if (gpus === 8) return { tp: 8, pp: 1, dp: 1 };
  if (gpus === 64) return { tp: 8, pp: 8, dp: 1 };
  return { tp: 8, pp: 16, dp: 4 };
}

function computePlan(
  modelId: ModelId,
  strategy: StrategyId,
  gpus: GpuCount,
  checkpointing: boolean
): PlanMetrics {
  const m = MODELS[modelId];
  const totalParams = m.paramsB * 1e9;
  // All HBM capacities use binary GiB (1024^3 bytes) to match the 80 GiB H100 HBM3 ceiling
  const psiBF16GiB = (totalParams * 2) / GIB; // 2 bytes/param in BF16
  const optTotalGiB = (totalParams * 12) / GIB; // 4B FP32 master + 4B m + 4B v
  const layerBF16GiB = ((totalParams / m.layers) * 2) / GIB;

  // Activation memory with FlashAttention (b=2, S=8192):
  // Full saved activations per layer ≈ 18 * b * S * h bytes (no S^2 score matrix stored)
  // Full layer checkpointing stores 1 BF16 input tensor per layer (2 * b * S * h) + 1 active layer recompute
  const bytesPerLayerFull = 18 * MICRO_BATCH * SEQ_LEN * m.hidden;
  const fullActGiB = (m.layers * bytesPerLayerFull) / GIB;
  const ckptActGiB =
    (m.layers * 2 * MICRO_BATCH * SEQ_LEN * m.hidden + bytesPerLayerFull) / GIB;

  let tp = 1;
  let pp = 1;
  let dp: number = gpus;

  let weightsGiB = psiBF16GiB;
  let gradsGiB = psiBF16GiB;
  let optGiB = optTotalGiB;
  let actGiB = checkpointing ? ckptActGiB : fullActGiB;

  let commFormula = '2Ψ (Ring AllReduce)';
  let commBytesPerGpuGiB = 2 * ((gpus - 1) / gpus) * psiBF16GiB;
  let commSublabel = 'Gradients averaged once per step';

  if (strategy === 'ddp') {
    // Full replication across all GPUs
  } else if (strategy === 'zero1') {
    optGiB = optTotalGiB / gpus;
    commFormula = '2Ψ (RS grads + AG weights)';
    commBytesPerGpuGiB = 2 * ((gpus - 1) / gpus) * psiBF16GiB;
    commSublabel = 'Same 2Ψ volume as DDP; optimizer sharded';
  } else if (strategy === 'zero2') {
    optGiB = optTotalGiB / gpus;
    gradsGiB = psiBF16GiB / gpus;
    commFormula = '2Ψ (RS grads + AG weights)';
    commBytesPerGpuGiB = 2 * ((gpus - 1) / gpus) * psiBF16GiB;
    commSublabel = 'Grads freed right after ReduceScatter';
  } else if (strategy === 'zero3') {
    // FSDP / ZeRO-3 holds sharded state PLUS active + prefetched unsharded layer buffers (2*W_l + 1*dW_l)
    weightsGiB = psiBF16GiB / gpus + 2 * layerBF16GiB;
    gradsGiB = psiBF16GiB / gpus + layerBF16GiB;
    optGiB = optTotalGiB / gpus;
    commFormula = '3Ψ (2×AG weights + 1×RS grads)';
    commBytesPerGpuGiB = 3 * ((gpus - 1) / gpus) * psiBF16GiB;
    commSublabel = `1.5× DDP; +${fmtGiB(3 * layerBF16GiB)} unsharded layer & prefetch buffers`;
  } else {
    // 3D Parallelism (Megatron DP × TP × PP + Sequence Parallelism + ZeRO-1 over DP)
    const grid = get3DGrid(modelId, gpus);
    tp = grid.tp;
    pp = grid.pp;
    dp = grid.dp;

    const modelShard = tp * pp;
    weightsGiB = psiBF16GiB / modelShard;
    gradsGiB = psiBF16GiB / modelShard;
    // Standard Megatron-Core distributed optimizer (ZeRO-1) across DP replicas
    optGiB = optTotalGiB / (modelShard * dp);
    // Sequence Parallelism shards activations by TP; under 1F1B stage 0 holds p micro-batches × L/p layers = L layers
    actGiB = (checkpointing ? ckptActGiB : fullActGiB) / tp;

    const dpVolGiB = dp > 1 ? 2 * ((dp - 1) / dp) * (psiBF16GiB / modelShard) : 0;
    // Full-step TP traffic across all PP_MICROBATCHES: 4 AllReduces/layer (2 fwd + 2 bwd) over L/pp layers of [b, S, h] BF16
    const actTensorGiB = (MICRO_BATCH * SEQ_LEN * m.hidden * 2) / GIB;
    const tpVolGiB =
      tp > 1 ? PP_MICROBATCHES * 4 * (m.layers / pp) * 2 * ((tp - 1) / tp) * actTensorGiB : 0;
    // PP P2P boundary traffic across PP_MICROBATCHES: 1 fwd activation + 1 bwd grad tensor per micro-batch
    const ppVolGiB = pp > 1 ? 2 * PP_MICROBATCHES * actTensorGiB : 0;
    commBytesPerGpuGiB = dpVolGiB + tpVolGiB + ppVolGiB;
    commFormula = `TP=${tp} (${PP_MICROBATCHES}×μB) + PP=${pp} P2P${dp > 1 ? ` + DP=${dp}` : ''}`;
    commSublabel = `NVLink: ${fmtGiB(tpVolGiB)} · IB: ${fmtGiB(ppVolGiB + dpVolGiB)} (${tp}×${pp}×${dp})`;
  }

  const totalGiB = weightsGiB + gradsGiB + optGiB + actGiB;
  const isOom = totalGiB > H100_LIMIT_GIB;

  const bubbleFrac = pp > 1 ? (pp - 1) / (PP_MICROBATCHES + pp - 1) : 0;
  const bubblePct = bubbleFrac * 100;
  const bubbleFormula =
    pp > 1
      ? `(${pp}−1) / (${PP_MICROBATCHES}+${pp}−1) · 1F1B`
      : '0 / m (PP=1, no pipeline stages)';

  // Interconnect / Fabric fit diagnosis
  const nodes = gpus / 8;
  let fabricStatus: 'ok' | 'warn' | 'danger' = 'ok';
  let fabricHeadline = '';
  let fabricDetail = '';

  if (gpus === 8) {
    fabricStatus = isOom ? 'danger' : 'ok';
    fabricHeadline = 'Single Node · 900 GB/s NVLink';
    fabricDetail = isOom
      ? `Cluster total is 640 GiB; ${m.label} needs ${(psiBF16GiB * 2 + optTotalGiB).toFixed(0)} GiB static alone — add nodes.`
      : 'All collectives stay inside the 8-GPU NVSwitch fabric (zero InfiniBand hops).';
  } else if (strategy === 'zero3') {
    fabricStatus = 'warn';
    fabricHeadline = `Inter-Node IB Bottleneck (${nodes} nodes)`;
    fabricDetail =
      'Flat ZeRO-3 runs per-layer AllGather over 50 GB/s uni (100 GB/s bidir) IB. Use HSDP (8-GPU NVLink shard) or 3D to avoid stalls.';
  } else if (strategy === '3d') {
    fabricStatus = isOom ? 'danger' : 'ok';
    fabricHeadline = `Topology-Matched (${nodes} nodes)`;
    fabricDetail = `TP=${tp} stays strictly inside 900 GB/s NVLink; only lightweight PP P2P & once-per-step DP cross 50 GB/s uni IB.`;
  } else {
    fabricStatus = isOom ? 'danger' : 'warn';
    fabricHeadline = `Inter-Node IB Ring (${nodes} nodes)`;
    fabricDetail = isOom
      ? `${strategy.toUpperCase()} still replicates weights/grads across GPUs — OOM on 80 GiB H100.`
      : 'Single once-per-step 2Ψ gradient sync crosses 50 GB/s uni IB; overlaps cleanly with backward pass.';
  }

  return {
    tp,
    pp,
    dp,
    weightsGiB,
    gradsGiB,
    optGiB,
    actGiB,
    totalGiB,
    isOom,
    commFormula,
    commBytesPerGpuGiB,
    commSublabel,
    bubblePct,
    bubbleFormula,
    fabricStatus,
    fabricHeadline,
    fabricDetail,
  };
}

function fmtGiB(val: number): string {
  if (val >= 100) return `${val.toFixed(0)} GiB`;
  if (val >= 10) return `${val.toFixed(1)} GiB`;
  return `${val.toFixed(2)} GiB`;
}

export function ParallelismMemoryLab() {
  const { reducedMotion } = useSlidePlayback();
  const [modelId, setModelId] = useState<ModelId>('70B');
  const [strategy, setStrategy] = useState<StrategyId>('3d');
  const [gpus, setGpus] = useState<GpuCount>(64);
  const [checkpointing, setCheckpointing] = useState<boolean>(true);

  const plan = useMemo(
    () => computePlan(modelId, strategy, gpus, checkpointing),
    [modelId, strategy, gpus, checkpointing]
  );

  const barWrapRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  // Scale bar cleanly: 100% track = max(100 GiB, totalGiB * 1.08) so 80 GiB limit line always sits inside the track
  const scaleMaxGiB = Math.max(100, Math.min(plan.totalGiB * 1.08, 1600));
  const limitPct = Math.min(96, (H100_LIMIT_GIB / scaleMaxGiB) * 100);
  const wPct = Math.min(100, (plan.weightsGiB / scaleMaxGiB) * 100);
  const gPct = Math.min(100 - wPct, (plan.gradsGiB / scaleMaxGiB) * 100);
  const oPct = Math.min(100 - wPct - gPct, (plan.optGiB / scaleMaxGiB) * 100);
  const aPct = Math.min(100 - wPct - gPct - oPct, (plan.actGiB / scaleMaxGiB) * 100);

  useGSAP(
    () => {
      if (reducedMotion || !bannerRef.current) return;
      if (plan.isOom) {
        gsap.fromTo(
          bannerRef.current,
          { x: -4 },
          { x: 0, duration: 0.28, ease: 'elastic.out(1.2, 0.35)' }
        );
      } else {
        gsap.fromTo(
          bannerRef.current,
          { scale: 0.99 },
          { scale: 1, duration: 0.22, ease: 'power2.out' }
        );
      }
    },
    { dependencies: [modelId, strategy, gpus, checkpointing, plan.isOom, reducedMotion] }
  );

  return (
    <CustomLab
      title="3D/4D Distributed Training Memory & Communication Planner (H100 80 GiB Cluster)"
      badge="Live Simulator"
          actions={
        <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
          {MODELS[modelId].refName} · b={MICRO_BATCH}, S={SEQ_LEN}, m={PP_MICROBATCHES}
        </span>
      }
    >
      {/* Controls Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto auto',
          gap: '0.65rem',
          alignItems: 'end',
          padding: '0.55rem 0.75rem',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <div>
          <div style={{ fontSize: '0.69rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.28rem' }}>
            Model Size
          </div>
          <div className="step-pills">
            {(['7B', '70B', '405B'] as ModelId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-btn ${modelId === id ? 'active' : ''}`}
                onClick={() => setModelId(id)}
              >
                {id}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.69rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.28rem' }}>
            Parallelism Strategy
          </div>
          <div className="step-pills">
            {STRATEGIES.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`step-btn ${strategy === s.id ? 'active' : ''}`}
                onClick={() => setStrategy(s.id)}
                title={s.short}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.69rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.28rem' }}>
            H100 GPUs
          </div>
          <div className="step-pills">
            {GPU_COUNTS.map((n) => (
              <button
                key={n}
                type="button"
                className={`step-btn ${gpus === n ? 'active' : ''}`}
                onClick={() => setGpus(n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.69rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.28rem' }}>
            Act. Checkpointing
          </div>
          <div className="step-pills">
            <button
              type="button"
              className={`step-btn ${!checkpointing ? 'danger-active' : ''}`}
              onClick={() => setCheckpointing(false)}
            >
              Off
            </button>
            <button
              type="button"
              className={`step-btn ${checkpointing ? 'active' : ''}`}
              onClick={() => setCheckpointing(true)}
            >
              On
            </button>
          </div>
        </div>
      </div>

      {/* Status Banner */}
      <div
        ref={bannerRef}
        className={`lab-banner ${plan.isOom ? 'lab-banner--danger' : 'lab-banner--ok'}`}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {plan.isOom ? (
            <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0 }} />
          ) : (
            <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0 }} />
          )}
          <div style={{ fontSize: '0.84rem', fontWeight: 650, color: 'var(--text)' }}>
            {plan.isOom ? (
              <>
                CUDA OOM — Requires <span className="mono" style={{ color: 'var(--danger)' }}>{fmtGiB(plan.totalGiB)}</span> / GPU (exceeds 80 GiB HBM3 by{' '}
                <span className="mono">{fmtGiB(plan.totalGiB - H100_LIMIT_GIB)}</span>)
              </>
            ) : (
              <>
                FITS IN H100 HBM3 — Uses <span className="mono" style={{ color: 'var(--ok)' }}>{fmtGiB(plan.totalGiB)}</span> / 80 GiB (
                <span className="mono">{fmtGiB(H100_LIMIT_GIB - plan.totalGiB)}</span> headroom for CUDA/NCCL buffers)
              </>
            )}
          </div>
        </div>
        <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          {gpus} GPUs ({gpus / 8} {gpus === 8 ? 'node' : 'nodes'}) · TP={plan.tp} × PP={plan.pp} × DP={plan.dp}
        </span>
      </div>

      {/* Stacked Per-GPU VRAM Breakdown Bar */}
      <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.45rem' }}>
          <span className="panel-box-title" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Layers size={13} /> Per-GPU HBM3 Memory Footprint vs. 80 GiB Limit
          </span>
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            Total: <strong style={{ color: plan.isOom ? 'var(--danger)' : 'var(--text)' }}>{fmtGiB(plan.totalGiB)}</strong> / 80 GiB
          </span>
        </div>

        <div
          ref={barWrapRef}
          style={{
            position: 'relative',
            height: 34,
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-subtle)',
            border: `1px solid ${plan.isOom ? 'var(--danger-border)' : 'var(--border-strong)'}`,
            overflow: 'hidden',
            display: 'flex',
          }}
        >
          <div
            style={{
              width: `${wPct}%`,
              background: 'var(--accent)',
              transition: reducedMotion ? 'none' : 'width 0.32s ease',
              height: '100%',
            }}
            title={`Weights (BF16): ${fmtGiB(plan.weightsGiB)}`}
          />
          <div
            style={{
              width: `${gPct}%`,
              background: 'var(--teal)',
              transition: reducedMotion ? 'none' : 'width 0.32s ease',
              height: '100%',
            }}
            title={`Gradients (BF16): ${fmtGiB(plan.gradsGiB)}`}
          />
          <div
            style={{
              width: `${oPct}%`,
              background: 'var(--purple)',
              transition: reducedMotion ? 'none' : 'width 0.32s ease',
              height: '100%',
            }}
            title={`Optimizer State (FP32 master + m,v): ${fmtGiB(plan.optGiB)}`}
          />
          <div
            style={{
              width: `${aPct}%`,
              background: 'var(--warn)',
              transition: reducedMotion ? 'none' : 'width 0.32s ease',
              height: '100%',
            }}
            title={`Activations: ${fmtGiB(plan.actGiB)}`}
          />

          {/* 80 GiB HBM3 Threshold Line */}
          <div
            style={{
              position: 'absolute',
              left: `${limitPct}%`,
              top: 0,
              bottom: 0,
              borderLeft: '2.5px dashed var(--danger)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          />
          <span
            className="mono"
            style={{
              position: 'absolute',
              left: `calc(${limitPct}% + 5px)`,
              top: 3,
              fontSize: '0.68rem',
              fontWeight: 700,
              color: 'var(--danger)',
              background: 'var(--bg-elevated)',
              padding: '0.05rem 0.28rem',
              borderRadius: 3,
              border: '1px solid var(--danger-border)',
              zIndex: 3,
            }}
          >
            80 GiB HBM
          </span>
        </div>

        {/* Legend with exact live numbers */}
        <div
          className="lab-grid-4"
          style={{ marginTop: '0.55rem', gap: '0.5rem', fontSize: '0.78rem' }}
        >
          {[
            { label: 'Weights (BF16)', val: plan.weightsGiB, color: 'var(--accent)' },
            { label: 'Gradients (BF16)', val: plan.gradsGiB, color: 'var(--teal)' },
            { label: 'Optimizer (12 B/p)', val: plan.optGiB, color: 'var(--purple)' },
            { label: 'Activations', val: plan.actGiB, color: 'var(--warn)' },
          ].map((seg) => (
            <div
              key={seg.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.32rem 0.5rem',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-secondary)' }}>
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 2,
                    background: seg.color,
                    flexShrink: 0,
                  }}
                />
                {seg.label}
              </span>
              <span className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                {fmtGiB(seg.val)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 3 Telemetry Cards */}
      <div className="lab-grid-3">
        <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
            <Network size={13} /> Collective Comm Volume
          </div>
          <div className="mono" style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--accent)' }}>
            {plan.commFormula}
          </div>
          <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--text)', marginTop: '0.18rem' }}>
            ~{fmtGiB(plan.commBytesPerGpuGiB)} / GPU per step
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.18rem' }}>
            {plan.commSublabel}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
            <Timer size={13} /> Pipeline Bubble Fraction
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.92rem',
              fontWeight: 700,
              color: plan.bubblePct > 12 ? 'var(--warn)' : 'var(--ok)',
            }}
          >
            {plan.bubblePct.toFixed(1)}% idle time
          </div>
          <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text)', marginTop: '0.18rem' }}>
            {plan.bubbleFormula}
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.18rem' }}>
            {plan.pp > 1
              ? `Interleaved (v=4) cuts to ${(plan.bubblePct / 4).toFixed(1)}%; ZB → ~0%`
              : 'No pipeline fill/drain penalty (PP=1)'}
          </div>
        </div>

        <div
          className="panel-box"
          style={{
            padding: '0.7rem 0.85rem',
            borderColor:
              plan.fabricStatus === 'danger'
                ? 'var(--danger-border)'
                : plan.fabricStatus === 'warn'
                ? 'var(--warn-border)'
                : 'var(--ok-border)',
            background:
              plan.fabricStatus === 'danger'
                ? 'var(--danger-soft)'
                : plan.fabricStatus === 'warn'
                ? 'var(--warn-soft)'
                : 'var(--ok-soft)',
          }}
        >
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
            <Cpu size={13} /> Fabric Fit (NVLink vs. IB)
          </div>
          <div
            style={{
              fontSize: '0.84rem',
              fontWeight: 700,
              color:
                plan.fabricStatus === 'danger'
                  ? 'var(--danger)'
                  : plan.fabricStatus === 'warn'
                  ? 'var(--warn)'
                  : 'var(--ok)',
            }}
          >
            {plan.fabricHeadline}
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.2rem', lineHeight: 1.4 }}>
            {plan.fabricDetail}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
