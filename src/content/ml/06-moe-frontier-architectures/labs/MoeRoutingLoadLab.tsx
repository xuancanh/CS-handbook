import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Activity, AlertTriangle, ArrowLeftRight, CheckCircle2, Cpu, Gauge, Layers } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type RoutingMode = 'collapse' | 'aux-loss' | 'aux-free';
type CapacityFactor = 1.0 | 1.25 | 2.0 | 'dropless';

interface TokenRoute {
  tokenId: number;
  label: string;
  homeGpu: number;
  experts: [number, number]; // Top-2 expert indices (0..7)
}

interface ExpertState {
  id: number;
  gpu: number;
  rawSlots: number;
  processedSlots: number;
  droppedSlots: number;
  remoteIn: number;
  localIn: number;
  bias: number;
}

interface GpuState {
  id: number;
  experts: [ExpertState, ExpertState];
  rawSlots: number;
  processedSlots: number;
  droppedSlots: number;
  remoteRecv: number;
  remoteSend: number;
  computeMs: number;
  commMs: number;
  totalMs: number;
}

const TOKEN_LABELS = [
  'def', 'sort', '(', 'arr',
  '):', 'if', 'len', '<=',
  '1:', 'return', 'mid', '=',
  'pivot', 'left', 'right', 'merge',
];

// 16 tokens (4 originating per GPU), Top-2 experts out of 8 (GPU g owns experts 2g, 2g+1).
// Every token has 2 distinct expert assignments -> 32 total slots (ideal = 4/expert, 8/GPU).
const ROUTING_TABLES: Record<RoutingMode, [number, number][]> = {
  // Collapse: ALL 16 tokens pick E1 (GPU 0) as Top-1 -> 16 slots on E1 (4.0x ideal!)
  // Top-2 piles 10 tokens onto E0 (GPU 0) and trickles 1 each onto E2..E7 -> GPU 0 has 26/32 slots!
  collapse: [
    [1, 0], [1, 0], [1, 0], [1, 2], // GPU 0 tokens
    [1, 0], [1, 0], [1, 3], [1, 4], // GPU 1 tokens
    [1, 0], [1, 0], [1, 0], [1, 5], // GPU 2 tokens
    [1, 0], [1, 0], [1, 6], [1, 7], // GPU 3 tokens
  ],
  // Aux-Loss: Much better balance ([5,4,3,5,4,3,4,4]), but still slight variance requiring CF >= 1.25
  // and introducing gradient interference (+0.18 PPL).
  'aux-loss': [
    [0, 3], [1, 6], [0, 4], [2, 7], // GPU 0 tokens
    [3, 1], [0, 5], [3, 6], [4, 7], // GPU 1 tokens
    [0, 2], [4, 1], [3, 5], [6, 7], // GPU 2 tokens
    [0, 1], [3, 4], [2, 6], [5, 7], // GPU 3 tokens
  ],
  // Aux-Loss-Free Bias (DeepSeek-V3): Dynamic per-expert bias b_i yields exact [4,4,4,4,4,4,4,4]
  // with symmetric uniform EP=4 All-to-All traffic (6 remote, 2 local per GPU -> exact 1.00x ideal!),
  // zero gradient pollution (0.00 PPL penalty), and zero drops even at CF = 1.0!
  'aux-free': [
    [0, 2], [1, 4], [3, 6], [5, 7], // GPU 0 tokens (2 local, 6 remote)
    [2, 4], [3, 6], [5, 0], [7, 1], // GPU 1 tokens (2 local, 6 remote)
    [4, 6], [5, 0], [7, 2], [1, 3], // GPU 2 tokens (2 local, 6 remote)
    [6, 0], [7, 2], [1, 4], [3, 5], // GPU 3 tokens (2 local, 6 remote)
  ],
};

const BIAS_TABLE: Record<RoutingMode, number[]> = {
  collapse: [0, 0, 0, 0, 0, 0, 0, 0],
  'aux-loss': [0, 0, 0, 0, 0, 0, 0, 0],
  'aux-free': [-0.04, -0.06, +0.02, +0.01, +0.03, +0.02, +0.01, +0.01],
};

const GPU_COLORS = [
  { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' },
  { fg: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' },
  { fg: 'var(--teal)', bg: 'var(--teal-soft)', bd: 'var(--teal-border)' },
  { fg: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' },
];

const MODE_META: Record<
  RoutingMode,
  {
    label: string;
    shortLabel: string;
    pplDelta: string;
    pplTone: 'danger' | 'warn' | 'ok';
    summary: string;
  }
> = {
  collapse: {
    label: 'Unbalanced Collapse (No Balancing)',
    shortLabel: 'Collapse (None)',
    pplDelta: '+1.45 PPL (dead experts)',
    pplTone: 'danger',
    summary:
      'Rich-get-richer feedback piles 16/16 tokens onto E1 (4.0× mean) and 10 onto E0—all on GPU 0. Tight capacity drops >50% of slots; loose/dropless capacity stalls GPUs 1–3 behind GPU 0 at the All-to-All barrier.',
  },
  'aux-loss': {
    label: 'Auxiliary Load-Balancing Loss',
    shortLabel: 'Aux Loss (L_aux)',
    pplDelta: '+0.18 PPL (grad interference)',
    pplTone: 'warn',
    summary:
      'Switch/GShard auxiliary loss spreads load ([3..5] slots/expert), eliminating severe collapse. However, residual variance still drops 6.3% of slots at CF=1.0, and ∇L_aux competes with language-modeling cross-entropy.',
  },
  'aux-free': {
    label: 'Aux-Loss-Free Bias (DeepSeek-V3)',
    shortLabel: 'Aux-Free Bias (V3)',
    pplDelta: '0.00 PPL (clean gradients)',
    pplTone: 'ok',
    summary:
      'Dynamic per-expert bias b_i nudges Top-k routing off hot experts without adding gradient terms to the loss. Achieves exact 4-slot balance per expert, 0% drops even at CF=1.0, and 1.00× ideal barrier latency.',
  },
};

const CF_OPTIONS: { value: CapacityFactor; label: string; capLabel: string }[] = [
  { value: 1.0, label: 'CF = 1.0', capLabel: 'C = 4' },
  { value: 1.25, label: 'CF = 1.25', capLabel: 'C = 5' },
  { value: 2.0, label: 'CF = 2.0', capLabel: 'C = 8' },
  { value: 'dropless', label: 'Dropless', capLabel: 'C = ∞' },
];

export function MoeRoutingLoadLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<RoutingMode>('collapse');
  const [cf, setCf] = useState<CapacityFactor>(1.25);
  const [selectedGpu, setSelectedGpu] = useState<number | null>(null);
  const [leftTab, setLeftTab] = useState<'gpus' | 'routes'>('gpus');

  const containerRef = useRef<HTMLDivElement>(null);

  const sim = useMemo(() => {
    const routes: TokenRoute[] = ROUTING_TABLES[mode].map((experts, idx) => ({
      tokenId: idx,
      label: TOKEN_LABELS[idx],
      homeGpu: Math.floor(idx / 4),
      experts,
    }));

    const cap = cf === 'dropless' ? 32 : Math.ceil(cf * 4);
    const biases = BIAS_TABLE[mode];

    // Track per-expert assignments in token arrival order
    const expertStates: ExpertState[] = Array.from({ length: 8 }, (_, id) => ({
      id,
      gpu: Math.floor(id / 2),
      rawSlots: 0,
      processedSlots: 0,
      droppedSlots: 0,
      remoteIn: 0,
      localIn: 0,
      bias: biases[id],
    }));

    const gpuRemoteSend = [0, 0, 0, 0];
    const gpuRemoteRecv = [0, 0, 0, 0];

    let totalLocalSlots = 0;
    let totalRemoteSlots = 0;
    let totalDropped = 0;

    for (const r of routes) {
      for (const eId of r.experts) {
        const exp = expertStates[eId];
        exp.rawSlots += 1;
        const isRemote = r.homeGpu !== exp.gpu;

        if (exp.processedSlots < cap) {
          exp.processedSlots += 1;
          if (isRemote) {
            exp.remoteIn += 1;
            gpuRemoteSend[r.homeGpu] += 1;
            gpuRemoteRecv[exp.gpu] += 1;
            totalRemoteSlots += 1;
          } else {
            exp.localIn += 1;
            totalLocalSlots += 1;
          }
        } else {
          exp.droppedSlots += 1;
          totalDropped += 1;
        }
      }
    }

    // Timing model (normalized to Ideal Balanced = 1.00 ms):
    // Ideal per GPU: 8 processed slots (0.50 ms compute @ 0.0625 ms/slot) +
    // 6 remote dispatch/combine slots (0.50 ms total All-to-All @ 0.0833 ms/remote-slot).
    // In static-buffer capacity mode (CF != dropless), padding adds small fixed overhead when CF > 1.
    const computeMsPerSlot = 0.0625;
    const commMsPerRemoteSlot = 0.083333;
    const padPenaltyFactor =
      cf === 'dropless' ? 1.0 : cf === 1.0 ? 1.0 : cf === 1.25 ? 1.08 : 1.35;

    const gpus: GpuState[] = Array.from({ length: 4 }, (_, gId) => {
      const eA = expertStates[gId * 2];
      const eB = expertStates[gId * 2 + 1];
      const rawSlots = eA.rawSlots + eB.rawSlots;
      const processedSlots = eA.processedSlots + eB.processedSlots;
      const droppedSlots = eA.droppedSlots + eB.droppedSlots;
      const remoteRecv = gpuRemoteRecv[gId];
      const remoteSend = gpuRemoteSend[gId];
      const linkPeakSlots = Math.max(remoteRecv, remoteSend);

      // Compute time: either proportional to packed slots (dropless) or capacity-padded slots
      const effectiveComputeSlots =
        cf === 'dropless' ? processedSlots : Math.max(processedSlots, Math.min(cap * 2, processedSlots * padPenaltyFactor));
      const computeMs = effectiveComputeSlots * computeMsPerSlot;
      const commMs = linkPeakSlots * commMsPerRemoteSlot;
      const totalMs = computeMs + commMs;

      return {
        id: gId,
        experts: [eA, eB],
        rawSlots,
        processedSlots,
        droppedSlots,
        remoteRecv,
        remoteSend,
        computeMs,
        commMs,
        totalMs,
      };
    });

    const maxGpuMs = Math.max(...gpus.map((g) => g.totalMs));
    const minGpuMs = Math.min(...gpus.map((g) => g.totalMs));
    const maxExpertRaw = Math.max(...expertStates.map((e) => e.rawSlots));
    const maxGpuProcessed = Math.max(...gpus.map((g) => g.processedSlots));
    const minGpuProcessed = Math.max(1, Math.min(...gpus.map((g) => g.processedSlots)));
    const stragglerRatio = maxGpuProcessed / minGpuProcessed;
    const maxIncast = Math.max(...gpus.map((g) => g.remoteRecv));
    const avgIdlePct =
      (gpus.reduce((acc, g) => acc + Math.max(0, maxGpuMs - g.totalMs), 0) / (4 * maxGpuMs)) * 100;

    // Cross-GPU All-to-All payload bytes for a realistic hidden dim d_model = 4096, BF16 (2 B):
    // 1 token activation = 8 KiB. Dispatch + Combine = 2 * remoteSlots * 8 KiB.
    const kbPerToken = 8;
    const totalAllToAllKiB = totalRemoteSlots * 2 * kbPerToken;

    return {
      routes,
      cap,
      expertStates,
      gpus,
      totalLocalSlots,
      totalRemoteSlots,
      totalDropped,
      dropPct: (totalDropped / 32) * 100,
      maxGpuMs,
      minGpuMs,
      maxExpertRaw,
      expertSkew: maxExpertRaw / 4,
      stragglerRatio,
      maxIncast,
      avgIdlePct,
      totalAllToAllKiB,
    };
  }, [mode, cf]);

  useGSAP(
    () => {
      if (!containerRef.current || reducedMotion) return;
      const bars = containerRef.current.querySelectorAll('.moe-bar-fill');
      const stalls = containerRef.current.querySelectorAll('.moe-timeline-fill');
      gsap.fromTo(
        bars,
        { scaleX: 0.72, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.28, ease: 'power2.out', stagger: 0.02, overwrite: 'auto' }
      );
      gsap.fromTo(
        stalls,
        { scaleX: 0.78, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.3, ease: 'power2.out', stagger: 0.03, overwrite: 'auto' }
      );
    },
    { dependencies: [mode, cf, reducedMotion], scope: containerRef }
  );

  const meta = MODE_META[mode];
  const maxBarScale = 16; // max possible slots on 1 expert (all 16 tokens)
  const capPct = cf === 'dropless' ? 100 : Math.min(100, (sim.cap / maxBarScale) * 100);
  const timelineScaleMs = Math.max(3.4, sim.maxGpuMs * 1.05);

  const bannerTone =
    sim.totalDropped > 0 || sim.maxGpuMs > 1.5
      ? 'lab-banner--danger'
      : mode === 'aux-loss'
      ? 'lab-banner--warn'
      : 'lab-banner--ok';

  return (
    <CustomLab
      title="Sparse MoE Router, Load Imbalance & EP All-to-All Simulator (8 Experts · 4 GPUs · 16 Tokens · Top-2)"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          {(['collapse', 'aux-loss', 'aux-free'] as RoutingMode[]).map((m) => (
            <button
              key={m}
              type="button"
              className={`step-btn ${
                mode === m ? (m === 'collapse' ? 'danger-active' : 'active') : ''
              }`}
              onClick={() => setMode(m)}
            >
              {MODE_META[m].shortLabel}
            </button>
          ))}
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
        {/* Controls Row: Capacity Factor + Architectural Invariant */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            padding: '0.38rem 0.7rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border)',
            background: 'var(--bg-subtle)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 650, color: 'var(--text-muted)' }}>
              Capacity Factor (C = ⌈CF·4⌉):
            </span>
            {CF_OPTIONS.map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                className={`step-pill ${cf === opt.value ? 'active' : ''}`}
                onClick={() => setCf(opt.value)}
              >
                <span className="mono">{opt.label}</span>{' '}
                <span style={{ opacity: 0.72 }}>({opt.capLabel})</span>
              </button>
            ))}
          </div>

          <div
            className="mono"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
            }}
          >
            <span>
              Active FFN FLOPs: <strong style={{ color: 'var(--ok)' }}>25%</strong> (Top-2/8)
            </span>
            <span>
              Total VRAM: <strong style={{ color: 'var(--purple)' }}>100%</strong> (8/8 resident)
            </span>
          </div>
        </div>

        {/* Status Banner */}
        <div className={`lab-banner ${bannerTone}`} style={{ padding: '0.42rem 0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.79rem', lineHeight: 1.4 }}>
            {bannerTone === 'lab-banner--ok' ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertTriangle
                size={16}
                style={{
                  color: bannerTone === 'lab-banner--danger' ? 'var(--danger)' : 'var(--warn)',
                  flexShrink: 0,
                  marginTop: 2,
                }}
              />
            )}
            <span>
              <strong>{meta.label}:</strong> {meta.summary}
            </span>
          </div>
        </div>

        {/* Main 2-Column Visualization: Left = Tabbed 4-GPU Bars / 16-Token Routes, Right = Barrier Timeline & All-to-All Telemetry */}
        <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
          {/* Left Panel: Tabbed between 4 GPUs x 2 Experts and 16-Token Dispatch Strip */}
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem', display: 'flex', flexDirection: 'column', gap: '0.48rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.4rem',
                flexWrap: 'wrap',
              }}
            >
              <div className="panel-box-title" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Cpu size={13} /> {leftTab === 'gpus' ? '4-GPU Expert Load' : '16-Token Dispatch Map'}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <button
                  type="button"
                  className={`step-pill ${leftTab === 'gpus' ? 'active' : ''}`}
                  onClick={() => setLeftTab('gpus')}
                  style={{ fontSize: '0.69rem', padding: '0.16rem 0.48rem' }}
                >
                  4 GPUs (8 Experts)
                </button>
                <button
                  type="button"
                  className={`step-pill ${leftTab === 'routes' ? 'active' : ''}`}
                  onClick={() => setLeftTab('routes')}
                  style={{ fontSize: '0.69rem', padding: '0.16rem 0.48rem' }}
                >
                  16 Tokens{selectedGpu !== null ? ` (GPU ${selectedGpu})` : ''}
                </button>
              </div>
            </div>

            {leftTab === 'gpus' ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  <span>Click a GPU to highlight its traffic in the 16-Token tab</span>
                  <span className="mono">Cap: {cf === 'dropless' ? '∞ (MegaBlocks)' : `${sim.cap} slots/exp`}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                  {sim.gpus.map((gpu) => {
                    const gc = GPU_COLORS[gpu.id];
                    const isSelected = selectedGpu === gpu.id;
                    const isStraggler = gpu.totalMs >= sim.maxGpuMs - 0.01 && sim.maxGpuMs > 1.05;

                    return (
                      <button
                        key={gpu.id}
                        type="button"
                        onClick={() => setSelectedGpu(isSelected ? null : gpu.id)}
                        style={{
                          textAlign: 'left',
                          padding: '0.48rem 0.6rem',
                          borderRadius: 'var(--radius-sm)',
                          border: `1.5px solid ${
                            isStraggler
                              ? 'var(--danger)'
                              : isSelected
                              ? gc.fg
                              : 'var(--border-strong)'
                          }`,
                          background: isStraggler ? 'var(--danger-soft)' : 'var(--bg-subtle)',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.34rem',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontSize: '0.74rem',
                            fontWeight: 700,
                          }}
                        >
                          <span className="mono" style={{ color: isStraggler ? 'var(--danger)' : gc.fg }}>
                            GPU {gpu.id}
                            {isStraggler ? ' · HOT!' : ''}
                          </span>
                          <span className="mono" style={{ fontSize: '0.69rem', color: 'var(--text-muted)' }}>
                            {gpu.processedSlots} run
                            {gpu.droppedSlots > 0 ? ` / ${gpu.droppedSlots} drop` : ''}
                          </span>
                        </div>

                        {gpu.experts.map((exp) => {
                          const procW = (exp.processedSlots / maxBarScale) * 100;
                          const dropW = (exp.droppedSlots / maxBarScale) * 100;
                          return (
                            <div key={exp.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.14rem' }}>
                              <div
                                className="mono"
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  fontSize: '0.7rem',
                                  color: 'var(--text-secondary)',
                                }}
                              >
                                <span>
                                  <strong>E{exp.id}</strong>
                                  {mode === 'aux-free' && (
                                    <span style={{ color: 'var(--ok)', marginLeft: '0.3rem', fontSize: '0.66rem' }}>
                                      b={exp.bias >= 0 ? `+${exp.bias.toFixed(2)}` : exp.bias.toFixed(2)}
                                    </span>
                                  )}
                                </span>
                                <span>
                                  {exp.rawSlots} tok
                                  {exp.droppedSlots > 0 && (
                                    <strong style={{ color: 'var(--danger)' }}> (-{exp.droppedSlots})</strong>
                                  )}
                                </span>
                              </div>

                              <div
                                style={{
                                  position: 'relative',
                                  height: 12,
                                  borderRadius: 3,
                                  background: 'var(--bg-elevated)',
                                  border: '1px solid var(--border)',
                                  overflow: 'hidden',
                                  display: 'flex',
                                }}
                              >
                                <div
                                  className="moe-bar-fill"
                                  style={{
                                    width: `${procW}%`,
                                    height: '100%',
                                    background: exp.rawSlots > 8 ? 'var(--danger)' : gc.fg,
                                  }}
                                />
                                {dropW > 0 && (
                                  <div
                                    className="moe-bar-fill"
                                    style={{
                                      width: `${dropW}%`,
                                      height: '100%',
                                      background:
                                        'repeating-linear-gradient(45deg, var(--danger), var(--danger) 3px, var(--danger-soft) 3px, var(--danger-soft) 6px)',
                                    }}
                                    title={`${exp.droppedSlots} overflow slots dropped!`}
                                  />
                                )}
                                {cf !== 'dropless' && (
                                  <div
                                    style={{
                                      position: 'absolute',
                                      top: 0,
                                      bottom: 0,
                                      left: `${capPct}%`,
                                      width: 2,
                                      background: 'var(--text)',
                                      opacity: 0.75,
                                    }}
                                    title={`Capacity cap C = ${sim.cap}`}
                                  />
                                )}
                              </div>
                            </div>
                          );
                        })}

                        <div
                          className="mono"
                          style={{
                            fontSize: '0.67rem',
                            color: 'var(--text-muted)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            borderTop: '1px dashed var(--border)',
                            paddingTop: '0.22rem',
                          }}
                        >
                          <span>A2A in: {gpu.remoteRecv}</span>
                          <span>A2A out: {gpu.remoteSend}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`step-pill ${selectedGpu === null ? 'active' : ''}`}
                      onClick={() => setSelectedGpu(null)}
                      style={{ fontSize: '0.67rem', padding: '0.14rem 0.42rem' }}
                    >
                      All
                    </button>
                    {[0, 1, 2, 3].map((g) => (
                      <button
                        key={g}
                        type="button"
                        className={`step-pill ${selectedGpu === g ? 'active' : ''}`}
                        onClick={() => setSelectedGpu(selectedGpu === g ? null : g)}
                        style={{ fontSize: '0.67rem', padding: '0.14rem 0.42rem' }}
                      >
                        GPU {g}
                      </button>
                    ))}
                  </div>
                  <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                    token → Top-1, Top-2
                  </span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                    gap: '0.36rem',
                  }}
                >
                  {sim.routes.map((r) => {
                    const gc = GPU_COLORS[r.homeGpu];
                    const touchesSelected =
                      selectedGpu === null ||
                      r.homeGpu === selectedGpu ||
                      Math.floor(r.experts[0] / 2) === selectedGpu ||
                      Math.floor(r.experts[1] / 2) === selectedGpu;

                    return (
                      <div
                        key={r.tokenId}
                        className="mono"
                        style={{
                          padding: '0.32rem 0.42rem',
                          borderRadius: 4,
                          border: `1px solid ${gc.bd}`,
                          background: gc.bg,
                          opacity: touchesSelected ? 1 : 0.25,
                          fontSize: '0.69rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.12rem',
                          transition: 'opacity 0.15s',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: 'var(--text)', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {r.label}
                          </span>
                          <span style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>G{r.homeGpu}</span>
                        </div>
                        <span style={{ color: gc.fg, fontWeight: 700 }}>
                          → E{r.experts[0]}, E{r.experts[1]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Panel: Straggler Barrier Timeline + Telemetry */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {/* Straggler Barrier Timeline */}
            <div className="panel-box" style={{ padding: '0.75rem 0.85rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem',
                }}
              >
                <div className="panel-box-title" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Activity size={13} /> Synchronous All-to-All Barrier Timeline
                </div>
                <span className="mono" style={{ fontSize: '0.72rem', color: sim.maxGpuMs > 1.25 ? 'var(--danger)' : 'var(--ok)', fontWeight: 700 }}>
                  Step: {sim.maxGpuMs.toFixed(2)}× ideal
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
                {sim.gpus.map((gpu) => {
                  const commW = (gpu.commMs / timelineScaleMs) * 100;
                  const compW = (gpu.computeMs / timelineScaleMs) * 100;
                  const waitMs = Math.max(0, sim.maxGpuMs - gpu.totalMs);
                  const waitW = (waitMs / timelineScaleMs) * 100;

                  return (
                    <div key={gpu.id} style={{ display: 'grid', gridTemplateColumns: '48px 1fr 56px', alignItems: 'center', gap: '0.45rem' }}>
                      <span className="mono" style={{ fontSize: '0.73rem', fontWeight: 650, color: GPU_COLORS[gpu.id].fg }}>
                        GPU {gpu.id}
                      </span>
                      <div
                        style={{
                          height: 18,
                          borderRadius: 4,
                          background: 'var(--bg-subtle)',
                          border: '1px solid var(--border)',
                          display: 'flex',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          className="moe-timeline-fill"
                          style={{
                            width: `${commW}%`,
                            background: 'var(--purple)',
                          }}
                          title={`All-to-All Dispatch+Combine: ${gpu.commMs.toFixed(2)} ms`}
                        />
                        <div
                          className="moe-timeline-fill"
                          style={{
                            width: `${compW}%`,
                            background: gpu.totalMs >= sim.maxGpuMs - 0.01 && sim.maxGpuMs > 1.2 ? 'var(--danger)' : 'var(--accent)',
                          }}
                          title={`Local Expert GEMM: ${gpu.computeMs.toFixed(2)} ms`}
                        />
                        {waitW > 0.5 && (
                          <div
                            style={{
                              width: `${waitW}%`,
                              background:
                                'repeating-linear-gradient(-45deg, var(--warn-soft), var(--warn-soft) 4px, transparent 4px, transparent 8px)',
                              borderLeft: '1px dashed var(--warn)',
                            }}
                            title={`Idle barrier stall waiting for straggler: ${waitMs.toFixed(2)} ms`}
                          />
                        )}
                      </div>
                      <span className="mono" style={{ fontSize: '0.72rem', textAlign: 'right', color: 'var(--text-secondary)' }}>
                        {gpu.totalMs.toFixed(2)}ms
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.7rem',
                  marginTop: '0.45rem',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}>
                  <span style={{ width: 9, height: 9, borderRadius: 2, background: 'var(--purple)', display: 'inline-block' }} />
                  All-to-All (Dispatch+Combine)
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}>
                  <span style={{ width: 9, height: 9, borderRadius: 2, background: 'var(--accent)', display: 'inline-block' }} />
                  Expert Grouped GEMM
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}>
                  <span style={{ width: 9, height: 9, borderRadius: 2, border: '1px dashed var(--warn)', background: 'var(--warn-soft)', display: 'inline-block' }} />
                  Barrier Stall (Idle)
                </span>
              </div>
            </div>

            {/* Live Cluster Telemetry */}
            <div className="panel-box" style={{ padding: '0.75rem 0.85rem' }}>
              <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Gauge size={13} /> Cluster Telemetry &amp; Quality Impact
              </div>
              <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.28rem' }}>
                <div
                  className="kv-row"
                  title="Slot count assumes 1 send per Top-k assignment; real EP runtimes (e.g., DeepEP) deduplicate tokens whose Top-k experts share the same remote GPU."
                >
                  <span style={{ color: 'var(--text-muted)' }}>
                    <ArrowLeftRight size={12} style={{ verticalAlign: -1, marginRight: 4 }} />
                    All-to-All Cross-GPU Traffic
                  </span>
                  <span className="mono" style={{ fontWeight: 650 }}>
                    {sim.totalRemoteSlots} remote ({sim.totalLocalSlots} local) · {sim.totalAllToAllKiB} KiB
                  </span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Max Single-GPU Incast</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 650,
                      color: sim.maxIncast > 8 ? 'var(--danger)' : 'var(--text)',
                    }}
                  >
                    {sim.maxIncast} remote slots (ideal: 6)
                  </span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Dropped Token Slots</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: sim.totalDropped > 0 ? 'var(--danger)' : 'var(--ok)',
                    }}
                  >
                    {sim.totalDropped} / 32 ({sim.dropPct.toFixed(1)}%)
                  </span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Expert Peak Skew / GPU Skew</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: sim.expertSkew >= 2 ? 'var(--danger)' : sim.expertSkew > 1 ? 'var(--warn)' : 'var(--ok)',
                    }}
                  >
                    {sim.expertSkew.toFixed(2)}× exp · {sim.stragglerRatio.toFixed(1)}× GPU ({sim.avgIdlePct.toFixed(0)}% idle)
                  </span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>
                    <Layers size={12} style={{ verticalAlign: -1, marginRight: 4 }} />
                    Language Quality Impact
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color:
                        meta.pplTone === 'danger'
                          ? 'var(--danger)'
                          : meta.pplTone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--ok)',
                    }}
                  >
                    {meta.pplDelta}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
