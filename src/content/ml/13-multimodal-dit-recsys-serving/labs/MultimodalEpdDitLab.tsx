import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Film,
  Image as ImageIcon,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'epd' | 'dit' | 'dlrm';
type VlmResolution = 'single' | 'anyres' | 'video';
type EpdTopology = 'colocated' | 'epd';
type DitParallelism = 'single' | 'ulysses' | 'ring' | 'distrifusion';
type DitCacheMode = 'none' | 'teacache' | 'fbcache';
type DlrmSkew = 'uniform' | 'zipf';
type DlrmSharding = 'tablewise' | 'colwise_cache';

export interface MultimodalEpdDitLabProps {
  /** Restrict visible simulator tabs so Topic 11.1 focuses on VLM EPD before DiT/RecSys are introduced. */
  allowedTabs?: LabTab[];
  defaultTab?: LabTab;
}

interface VlmSpec {
  id: VlmResolution;
  label: string;
  sublabel: string;
  tiles: number;
  visionTokens: number;
  vitTflops: number;
  vitMsL40s: number;
  vitMsH100: number;
  prefillMsH100: number;
  embedMiB: number;
}

const VLM_SPECS: Record<VlmResolution, VlmSpec> = {
  single: {
    id: 'single',
    label: 'Single Tile 336²',
    sublabel: '576 vision tokens',
    tiles: 1,
    visionTokens: 576,
    vitTflops: 0.3,
    vitMsL40s: 11,
    vitMsH100: 5,
    prefillMsH100: 22,
    embedMiB: 4.5,
  },
  anyres: {
    id: 'anyres',
    label: 'AnyRes 2×2+1',
    sublabel: '2,880 vision tokens',
    tiles: 5,
    visionTokens: 2880,
    vitTflops: 1.5,
    vitMsL40s: 34,
    vitMsH100: 16,
    prefillMsH100: 84,
    embedMiB: 22.5,
  },
  video: {
    id: 'video',
    label: '16-Frame Video NaViT',
    sublabel: '4,608 vision tokens',
    tiles: 16,
    visionTokens: 4608,
    vitTflops: 9.6,
    vitMsL40s: 118,
    vitMsH100: 58,
    prefillMsH100: 152,
    embedMiB: 36.0,
  },
};

export function MultimodalEpdDitLab({
  allowedTabs = ['epd', 'dit', 'dlrm'],
  defaultTab,
}: MultimodalEpdDitLabProps = {}) {
  const { reducedMotion } = useSlidePlayback();
  const safeTabs: LabTab[] = allowedTabs.length > 0 ? allowedTabs : ['epd'];
  const initialTab: LabTab =
    defaultTab && safeTabs.includes(defaultTab) ? defaultTab : safeTabs[0];
  const [activeTab, setActiveTab] = useState<LabTab>(initialTab);

  // Tab 1: VLM EPD state
  const [vlmRes, setVlmRes] = useState<VlmResolution>('anyres');
  const [topology, setTopology] = useState<EpdTopology>('colocated');
  const [imageCacheHit, setImageCacheHit] = useState<boolean>(false);

  // Tab 2: DiT Video SP & TeaCache state
  const [ditSp, setDitSp] = useState<DitParallelism>('ulysses');
  const [ditCache, setDitCache] = useState<DitCacheMode>('teacache');
  const [batchedCfg, setBatchedCfg] = useState<boolean>(true);
  const [vaeTiling, setVaeTiling] = useState<boolean>(true);

  // Tab 3: DLRM All-to-All state
  const [dlrmBatch, setDlrmBatch] = useState<512 | 2048>(2048);
  const [dlrmSkew, setDlrmSkew] = useState<DlrmSkew>('zipf');
  const [dlrmSharding, setDlrmSharding] = useState<DlrmSharding>('tablewise');

  const panelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!panelRef.current) return;
      const bars = panelRef.current.querySelectorAll('.mm-anim-bar');
      gsap.fromTo(
        bars,
        { opacity: 0.45, scaleX: 0.94, transformOrigin: 'left center' },
        {
          opacity: 1,
          scaleX: 1,
          duration: reducedMotion ? 0 : 0.28,
          stagger: reducedMotion ? 0 : 0.03,
          ease: 'power2.out',
        }
      );
    },
    {
      dependencies: [
        activeTab,
        vlmRes,
        topology,
        imageCacheHit,
        ditSp,
        ditCache,
        batchedCfg,
        vaeTiling,
        dlrmBatch,
        dlrmSkew,
        dlrmSharding,
        reducedMotion,
      ],
    }
  );

  // Tab 1 metrics
  const epdMetrics = useMemo(() => {
    const spec = VLM_SPECS[vlmRes];
    const rdmaMs = imageCacheHit ? 0 : Number((spec.embedMiB / 45.0).toFixed(2)); // 45 GB/s effective 400G RoCEv2
    const encodeMs = imageCacheHit
      ? 0.4
      : topology === 'colocated'
      ? spec.vitMsH100
      : spec.vitMsL40s;
    const prefillMs = imageCacheHit ? 12 : spec.prefillMsH100;
    const baseTextItl = 14.0; // B=32 H100 text decode baseline ms
    const colocatedItlSpike = imageCacheHit
      ? baseTextItl + 12
      : baseTextItl + spec.vitMsH100 + spec.prefillMsH100;
    const p99DecodeItl = topology === 'colocated' ? colocatedItlSpike : 14.4;
    const totalTtft = Number((encodeMs + rdmaMs + prefillMs + (topology === 'colocated' ? 8 : 3)).toFixed(1));
    const decodePoolProtected = topology === 'epd';
    return {
      spec,
      rdmaMs,
      encodeMs,
      prefillMs,
      p99DecodeItl,
      totalTtft,
      decodePoolProtected,
    };
  }, [vlmRes, topology, imageCacheHit]);

  // Tab 2 metrics (720p, 49 frames -> ~32K latent spatiotemporal tokens, 50 steps)
  const ditMetrics = useMemo(() => {
    const baseStepComputeMs = batchedCfg ? 460 : 562; // 2x CFG batched saves ~18% kernel/weight-load tax
    const numGpus = ditSp === 'single' ? 1 : 4;
    const perGpuComputeMs =
      ditSp === 'single' ? baseStepComputeMs : baseStepComputeMs / 3.72;
    const perStepCommMs =
      ditSp === 'single'
        ? 0
        : ditSp === 'ulysses'
        ? 7.5
        : ditSp === 'ring'
        ? 10.5
        : 1.2; // DistriFusion overlaps AllGather with stale KV

    const fullStepMs = perGpuComputeMs + perStepCommMs;
    let activeFullSteps = 50;
    let block0OnlySteps = 0;
    if (ditCache === 'teacache') {
      activeFullSteps = 22; // skips 28 steps cleanly
    } else if (ditCache === 'fbcache') {
      activeFullSteps = 28;
      block0OnlySteps = 22; // ~8% of full DiT cost
    }
    const ditTotalSec =
      (activeFullSteps * fullStepMs + block0OnlySteps * fullStepMs * 0.08) / 1000;
    const vaePeakGiB = vaeTiling ? 11.4 : 42.6;
    const vaeDecodeSec = vaeTiling ? 1.45 : 1.15;
    const totalSec = Number((ditTotalSec + vaeDecodeSec).toFixed(2));
    const baselineSec = Number(((50 * 562) / 1000 + 1.15).toFixed(2)); // 29.25s single unbatched
    const speedup = Number((baselineSec / totalSec).toFixed(2));

    return {
      numGpus,
      perGpuComputeMs: Number(perGpuComputeMs.toFixed(1)),
      perStepCommMs,
      activeFullSteps,
      block0OnlySteps,
      ditTotalSec: Number(ditTotalSec.toFixed(2)),
      vaePeakGiB,
      vaeOomRisk: !vaeTiling,
      totalSec,
      speedup,
    };
  }, [ditSp, ditCache, batchedCfg, vaeTiling]);

  // Tab 3 metrics (4-GPU DLRM All-to-All)
  const dlrmMetrics = useMemo(() => {
    const scale = dlrmBatch === 2048 ? 1.0 : 0.32;
    let rankLoadsMs: number[];
    let note: string;

    if (dlrmSkew === 'uniform') {
      rankLoadsMs = [1.15 * scale, 1.18 * scale, 1.14 * scale, 1.17 * scale];
      note = 'Uniform categorical IDs distribute lookup & All-to-All payloads evenly (~1.18 ms barrier).';
    } else if (dlrmSharding === 'tablewise') {
      rankLoadsMs = [0.75 * scale, 0.82 * scale, 5.4 * scale, 0.78 * scale];
      note =
        'Hot categorical item #4291 pins Rank 2 (38% of batch hits one table shard!): Ranks 0, 1, 3 finish early and block at the synchronous NCCL All-to-All barrier.';
    } else {
      rankLoadsMs = [1.35 * scale, 1.38 * scale, 1.52 * scale, 1.36 * scale];
      note =
        'Column-Wise sharding splits embedding dim across all 4 GPUs + L1 Hot-ID cache absorbs repeated lookups locally, collapsing All-to-All tail wait by ~3.5×!';
    }

    const maxRankMs = Math.max(...rankLoadsMs);
    const minRankMs = Math.min(...rankLoadsMs);
    const avgWaitMs =
      rankLoadsMs.reduce((acc, v) => acc + (maxRankMs - v), 0) / rankLoadsMs.length;
    const imbalanceRatio = Number((maxRankMs / minRankMs).toFixed(2));

    return {
      rankLoadsMs: rankLoadsMs.map((v) => Number(v.toFixed(2))),
      maxRankMs: Number(maxRankMs.toFixed(2)),
      avgWaitMs: Number(avgWaitMs.toFixed(2)),
      imbalanceRatio,
      note,
    };
  }, [dlrmBatch, dlrmSkew, dlrmSharding]);

  return (
    <CustomLab
      title="Multimodal EPD, DiT Sequence Parallelism & DLRM Straggler Lab"
      badge="Ch 11 Interactive"
      actions={
        safeTabs.length > 1 ? (
          <div className="step-pills" style={{ gap: '0.3rem' }}>
            {safeTabs.includes('epd') && (
              <button
                type="button"
                className={`step-btn ${activeTab === 'epd' ? 'active' : ''}`}
                onClick={() => setActiveTab('epd')}
              >
                <ImageIcon size={13} /> 1. VLM EPD
              </button>
            )}
            {safeTabs.includes('dit') && (
              <button
                type="button"
                className={`step-btn ${activeTab === 'dit' ? 'active' : ''}`}
                onClick={() => setActiveTab('dit')}
              >
                <Film size={13} /> 2. DiT &amp; TeaCache
              </button>
            )}
            {safeTabs.includes('dlrm') && (
              <button
                type="button"
                className={`step-btn ${activeTab === 'dlrm' ? 'active' : ''}`}
                onClick={() => setActiveTab('dlrm')}
              >
                <Database size={13} /> 3. DLRM All-to-All
              </button>
            )}
          </div>
        ) : undefined
      }
    >
      <div ref={panelRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        {activeTab === 'epd' && (
          <>
            <div
              className="lab-grid-3"
              style={{
                gap: '0.55rem',
                padding: '0.55rem 0.7rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.69rem' }}>
                  Vision Input Resolution
                </div>
                <div className="step-pills" style={{ gap: '0.25rem' }}>
                  {(['single', 'anyres', 'video'] as VlmResolution[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-btn ${vlmRes === id ? 'active' : ''}`}
                      style={{ padding: '0.22rem 0.45rem', fontSize: '0.71rem' }}
                      onClick={() => setVlmRes(id)}
                    >
                      {VLM_SPECS[id].label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.69rem' }}>
                  Serving Pool Topology
                </div>
                <div className="step-pills" style={{ gap: '0.25rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${topology === 'colocated' ? 'danger-active' : ''}`}
                    style={{ padding: '0.22rem 0.5rem', fontSize: '0.71rem' }}
                    onClick={() => setTopology('colocated')}
                  >
                    Colocated ViT+LLM
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${topology === 'epd' ? 'active' : ''}`}
                    style={{ padding: '0.22rem 0.5rem', fontSize: '0.71rem' }}
                    onClick={() => setTopology('epd')}
                  >
                    3-Tier EPD (L40S → H100)
                  </button>
                </div>
              </div>

              <div>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.69rem' }}>
                  Radix Image-Hash Cache
                </div>
                <div className="step-pills" style={{ gap: '0.25rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${!imageCacheHit ? 'active' : ''}`}
                    style={{ padding: '0.22rem 0.5rem', fontSize: '0.71rem' }}
                    onClick={() => setImageCacheHit(false)}
                  >
                    Cold Image (Miss)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${imageCacheHit ? 'active' : ''}`}
                    style={{ padding: '0.22rem 0.5rem', fontSize: '0.71rem' }}
                    onClick={() => setImageCacheHit(true)}
                  >
                    mm_hash Hit (Turn 2+)
                  </button>
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
              <div className="panel-box-title" style={{ fontSize: '0.74rem', marginBottom: '0.45rem' }}>
                Pipeline Stage Timing &amp; Co-Scheduled Text Decode Interference
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {[
                  {
                    label: topology === 'colocated' ? 'E: ViT Encode (H100)' : 'E: ViT Encode (L40S Pool)',
                    ms: epdMetrics.encodeMs,
                    color: 'var(--purple)',
                    maxMs: 240,
                  },
                  {
                    label: `RDMA Embed (${epdMetrics.spec.embedMiB} MiB)`,
                    ms: topology === 'epd' ? epdMetrics.rdmaMs : 0,
                    color: 'var(--teal)',
                    maxMs: 240,
                  },
                  {
                    label: topology === 'colocated' ? 'P: Shared Prefill' : 'P: Isolated Prefill H100',
                    ms: epdMetrics.prefillMs,
                    color: 'var(--accent)',
                    maxMs: 240,
                  },
                  {
                    label: 'Co-Scheduled Text User P99 ITL',
                    ms: epdMetrics.p99DecodeItl,
                    color: epdMetrics.decodePoolProtected ? 'var(--ok)' : 'var(--danger)',
                    maxMs: 240,
                  },
                ].map((row) => {
                  const pct = Math.max(2, Math.min(100, (row.ms / row.maxMs) * 100));
                  return (
                    <div
                      key={row.label}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '190px 1fr 78px',
                        alignItems: 'center',
                        gap: '0.55rem',
                      }}
                    >
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                        {row.label}
                      </span>
                      <div
                        style={{
                          height: 14,
                          borderRadius: 4,
                          background: 'var(--bg-subtle)',
                          border: '1px solid var(--border)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          className="mm-anim-bar"
                          style={{
                            width: `${pct}%`,
                            height: '100%',
                            background: row.color,
                            borderRadius: 3,
                          }}
                        />
                      </div>
                      <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, textAlign: 'right' }}>
                        {row.ms.toFixed(1)} ms
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>Vision Tokens Injected</div>
                <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--purple)' }}>
                  {epdMetrics.spec.visionTokens.toLocaleString()} tok
                </div>
                <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                  {epdMetrics.spec.tiles} tile(s) · {epdMetrics.spec.embedMiB} MiB BF16 tensor
                </div>
              </div>

              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>VLM End-to-End TTFT</div>
                <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--accent)' }}>
                  {epdMetrics.totalTtft} ms
                </div>
                <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                  {imageCacheHit ? 'Radix mm_hash skips ViT + 92% prefill' : `Includes ${epdMetrics.encodeMs} ms ViT + ${epdMetrics.rdmaMs} ms RDMA`}
                </div>
              </div>

              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>Text Decode P99 ITL</div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.08rem',
                    fontWeight: 800,
                    color: epdMetrics.decodePoolProtected ? 'var(--ok)' : 'var(--danger)',
                  }}
                >
                  {epdMetrics.p99DecodeItl.toFixed(1)} ms
                </div>
                <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                  {epdMetrics.decodePoolProtected ? 'SLO ≤ 25 ms MET (isolated D-pool)' : 'HoL BLOCKED by ViT + Prefill!'}
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${epdMetrics.decodePoolProtected ? 'lab-banner--ok' : 'lab-banner--danger'}`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem' }}
            >
              {epdMetrics.decodePoolProtected ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
              <span>
                {epdMetrics.decodePoolProtected
                  ? `3-Tier EPD runs ViT on cheaper L40S GPUs and streams only ${epdMetrics.spec.embedMiB} MiB over RDMA (${epdMetrics.rdmaMs} ms), completely isolating Decode P99 ITL at ${epdMetrics.p99DecodeItl.toFixed(1)} ms!`
                  : `Colocated serving stalls every active text decode stream for ${epdMetrics.p99DecodeItl.toFixed(0)} ms whenever a ${epdMetrics.spec.label} image/video enters the batch (Head-of-Line blocking).`}
              </span>
            </div>
          </>
        )}

        {activeTab === 'dit' && (
          <>
            <div
              className="lab-grid-2"
              style={{
                gap: '0.55rem',
                padding: '0.55rem 0.7rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.69rem' }}>
                  DiT Sequence Parallelism (720p · 49f · 32K tokens)
                </div>
                <div className="step-pills" style={{ gap: '0.25rem' }}>
                  {(
                    [
                      ['single', '1× H100'],
                      ['ulysses', 'Ulysses SP (4×)'],
                      ['ring', 'Ring SP (4×)'],
                      ['distrifusion', 'DistriFusion Async'],
                    ] as [DitParallelism, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-btn ${ditSp === id ? 'active' : ''}`}
                      style={{ padding: '0.22rem 0.44rem', fontSize: '0.71rem' }}
                      onClick={() => setDitSp(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.69rem' }}>
                  Step Caching &amp; CFG / 3D VAE Tiling
                </div>
                <div className="step-pills" style={{ gap: '0.25rem', flexWrap: 'wrap' }}>
                  {(
                    [
                      ['none', '50 Steps'],
                      ['teacache', 'TeaCache (CVPR25)'],
                      ['fbcache', 'FBCache'],
                    ] as [DitCacheMode, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-btn ${ditCache === id ? 'active' : ''}`}
                      style={{ padding: '0.22rem 0.44rem', fontSize: '0.71rem' }}
                      onClick={() => setDitCache(id)}
                    >
                      {label}
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`step-btn ${batchedCfg ? 'active' : ''}`}
                    style={{ padding: '0.22rem 0.44rem', fontSize: '0.71rem' }}
                    onClick={() => setBatchedCfg((b) => !b)}
                  >
                    {batchedCfg ? '2× Batched CFG' : 'Seq CFG'}
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${vaeTiling ? 'active' : 'danger-active'}`}
                    style={{ padding: '0.22rem 0.44rem', fontSize: '0.71rem' }}
                    onClick={() => setVaeTiling((v) => !v)}
                  >
                    {vaeTiling ? '3D VAE Tiled' : 'VAE Un-tiled'}
                  </button>
                </div>
              </div>
            </div>

            <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>End-to-End Video Latency</div>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ok)' }}>
                  {ditMetrics.totalSec} s ({ditMetrics.speedup}×)
                </div>
                <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                  DiT {ditMetrics.ditTotalSec} s + 3D VAE {vaeTiling ? '1.45' : '1.15'} s
                </div>
              </div>

              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>Evaluated Denoising Steps</div>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--accent)' }}>
                  {ditMetrics.activeFullSteps} / 50 full
                </div>
                <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                  {ditMetrics.block0OnlySteps > 0
                    ? `+ ${ditMetrics.block0OnlySteps} Block-0 checks`
                    : `${50 - ditMetrics.activeFullSteps} skipped via cache`}
                </div>
              </div>

              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>3D VAE Peak Activation VRAM</div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    color: ditMetrics.vaeOomRisk ? 'var(--danger)' : 'var(--teal)',
                  }}
                >
                  {ditMetrics.vaePeakGiB} GiB
                </div>
                <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                  {ditMetrics.vaeOomRisk ? 'Exceeds 40GB GPU + weights!' : 'Safe inside 12 GiB headroom'}
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title" style={{ fontSize: '0.73rem', marginBottom: '0.4rem' }}>
                Per-Step Compute vs. Sequence-Parallel Collective Breakdown ({ditMetrics.numGpus} GPU{ditMetrics.numGpus > 1 ? 's' : ''})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '165px 1fr 80px', gap: '0.5rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Per-Step Attention/MLP</span>
                  <div style={{ height: 14, borderRadius: 4, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                    <div
                      className="mm-anim-bar"
                      style={{
                        width: `${Math.min(100, (ditMetrics.perGpuComputeMs / 562) * 100)}%`,
                        height: '100%',
                        background: 'var(--accent)',
                      }}
                    />
                  </div>
                  <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, textAlign: 'right' }}>
                    {ditMetrics.perGpuComputeMs} ms
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '165px 1fr 80px', gap: '0.5rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                    {ditSp === 'ulysses'
                      ? 'All-to-All Comm'
                      : ditSp === 'ring'
                      ? 'Ring P2P Exposed'
                      : ditSp === 'distrifusion'
                      ? 'Stale-KV Exposed'
                      : 'No SP Comm'}
                  </span>
                  <div style={{ height: 14, borderRadius: 4, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                    <div
                      className="mm-anim-bar"
                      style={{
                        width: `${Math.max(1.5, Math.min(100, (ditMetrics.perStepCommMs / 40) * 100))}%`,
                        height: '100%',
                        background: ditSp === 'distrifusion' ? 'var(--ok)' : 'var(--purple)',
                      }}
                    />
                  </div>
                  <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, textAlign: 'right' }}>
                    {ditMetrics.perStepCommMs} ms
                  </span>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'dlrm' && (
          <>
            <div
              className="lab-grid-3"
              style={{
                gap: '0.55rem',
                padding: '0.55rem 0.7rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.69rem' }}>
                  Inference Batch Size
                </div>
                <div className="step-pills" style={{ gap: '0.25rem' }}>
                  {([512, 2048] as const).map((b) => (
                    <button
                      key={b}
                      type="button"
                      className={`step-btn ${dlrmBatch === b ? 'active' : ''}`}
                      style={{ padding: '0.22rem 0.5rem', fontSize: '0.71rem' }}
                      onClick={() => setDlrmBatch(b)}
                    >
                      B = {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.69rem' }}>
                  Categorical Key Distribution
                </div>
                <div className="step-pills" style={{ gap: '0.25rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${dlrmSkew === 'uniform' ? 'active' : ''}`}
                    style={{ padding: '0.22rem 0.5rem', fontSize: '0.71rem' }}
                    onClick={() => setDlrmSkew('uniform')}
                  >
                    Uniform Keys
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${dlrmSkew === 'zipf' ? 'danger-active' : ''}`}
                    style={{ padding: '0.22rem 0.5rem', fontSize: '0.71rem' }}
                    onClick={() => setDlrmSkew('zipf')}
                  >
                    Zipfian Hot Key
                  </button>
                </div>
              </div>

              <div>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.69rem' }}>
                  Embedding Sharding Policy
                </div>
                <div className="step-pills" style={{ gap: '0.25rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${dlrmSharding === 'tablewise' ? 'active' : ''}`}
                    style={{ padding: '0.22rem 0.5rem', fontSize: '0.71rem' }}
                    onClick={() => setDlrmSharding('tablewise')}
                  >
                    Table-Wise Naive
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${dlrmSharding === 'colwise_cache' ? 'active' : ''}`}
                    style={{ padding: '0.22rem 0.5rem', fontSize: '0.71rem' }}
                    onClick={() => setDlrmSharding('colwise_cache')}
                  >
                    Col-Wise + L1 Cache
                  </button>
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title" style={{ fontSize: '0.73rem', marginBottom: '0.45rem' }}>
                4-GPU Rank Lookup + All-to-All Barrier Time (Max Rank Dictates Batch Latency!)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {dlrmMetrics.rankLoadsMs.map((ms, idx) => {
                  const isStraggler = ms === dlrmMetrics.maxRankMs && dlrmMetrics.imbalanceRatio > 1.5;
                  return (
                    <div
                      key={idx}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '125px 1fr 78px',
                        alignItems: 'center',
                        gap: '0.55rem',
                      }}
                    >
                      <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, color: isStraggler ? 'var(--danger)' : 'var(--text-secondary)' }}>
                        GPU Rank {idx} {isStraggler ? '(HOT)' : ''}
                      </span>
                      <div
                        style={{
                          height: 14,
                          borderRadius: 4,
                          background: 'var(--bg-subtle)',
                          border: '1px solid var(--border)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          className="mm-anim-bar"
                          style={{
                            width: `${Math.min(100, (ms / 5.6) * 100)}%`,
                            height: '100%',
                            background: isStraggler ? 'var(--danger)' : 'var(--teal)',
                          }}
                        />
                      </div>
                      <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, textAlign: 'right' }}>
                        {ms.toFixed(2)} ms
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className={`lab-banner ${dlrmMetrics.imbalanceRatio > 1.5 ? 'lab-banner--danger' : 'lab-banner--ok'}`}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', flexWrap: 'wrap', fontSize: '0.78rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                {dlrmMetrics.imbalanceRatio > 1.5 ? <AlertTriangle size={15} /> : <CheckCircle2 size={15} />}
                <span>{dlrmMetrics.note}</span>
              </div>
              <span className="mono" style={{ fontWeight: 800 }}>
                Skew: {dlrmMetrics.imbalanceRatio}× · Avg Wait: {dlrmMetrics.avgWaitMs} ms
              </span>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
