import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'send-deadlock' | 'halo-overlap' | 'allreduce-crossover' | 'custom-sandbox';
type SandboxMode = 'deadlock' | 'overlap' | 'allreduce';
type CommPattern = 'naive-send-first' | 'sendrecv-safe';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  mode: SandboxMode;
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'send-deadlock': {
    id: 'send-deadlock',
    shortLabel: '1. Send/Recv Deadlock',
    title: 'Point-to-Point Protocol: Eager Bounce Buffer vs. Rendezvous Deadlock',
    mode: 'deadlock',
    question:
      'Rank 0 and Rank 1 both call blocking MPI_Send before MPI_Recv. At 4 KiB it succeeds, but at 64 KiB (eager limit = 16 KiB) the job hangs forever. Why?',
    options: [
      { id: 'a', label: '64 KiB exceeds the network Maximum Transmission Unit (MTU) so Ethernet silently drops the frames' },
      {
        id: 'b',
        label: '64 KiB switches from Eager buffering to Rendezvous Request-to-Send / Clear-to-Send (RTS/CTS); both ranks block waiting for an MPI_Recv that neither reaches',
      },
      { id: 'c', label: 'InfiniBand RDMA only supports odd message counts' },
      { id: 'd', label: 'MPI_Send converts to MPI_Bcast above 16 KiB' },
    ],
    correctOptionId: 'b',
    stepSummaries: [
      'Inspect both ranks before stepping: Rank 0 and Rank 1 both execute blocking MPI_Send(peer, 64 KiB) before calling MPI_Recv(peer). Eager threshold = 16 KiB.',
      'Protocol switch: messages <= 16 KiB use Eager buffering (sender copies into a pre-allocated eager buffer and returns). Above 16 KiB, MPI enters Rendezvous: sending Request-to-Send (RTS) and awaiting Clear-to-Send (CTS).',
      'Deadlock state: Rank 0 waits inside MPI_Send for Rank 1’s MPI_Recv to post CTS; Rank 1 waits inside MPI_Send for Rank 0’s MPI_Recv. Circular wait hangs permanently until replaced by MPI_Sendrecv or MPI_Irecv + MPI_Isend.',
      'Verdict: Never rely on Eager buffering for correctness. Always post MPI_Irecv first, use MPI_Sendrecv, or order odd/even ranks so every Rendezvous RTS meets a posted receive.',
    ],
    verdictSummary:
      'Eager buffering hides reciprocal-send bugs only below the MPI implementation threshold; above it, Rendezvous RTS/CTS creates an immediate circular-wait deadlock.',
  },
  'halo-overlap': {
    id: 'halo-overlap',
    shortLabel: '2. Isend/Irecv Overlap',
    title: '2D Ghost Halo Exchange: Blocking Step vs. Non-Blocking Overlap',
    mode: 'overlap',
    question:
      'A rank has T_comm = 1.2 ms for 4-neighbor ghost halos, T_interior = 1.8 ms, and T_boundary = 0.4 ms. Blocking MPI_Sendrecv takes 3.4 ms. With MPI_Irecv + MPI_Isend before interior compute and async RDMA progress, what is the step time?',
    options: [
      { id: 'a', label: '0.4 ms (RDMA eliminates boundary compute too)' },
      { id: 'b', label: '3.4 ms (MPI_Isend still blocks until the halo arrives)' },
      { id: 'c', label: '2.2 ms (max(1.2, 1.8) + 0.4 — halo DMA hides completely behind 1.8 ms interior work)' },
      { id: 'd', label: '4.6 ms (overlap adds extra wait overhead)' },
    ],
    correctOptionId: 'c',
    stepSummaries: [
      'Inspect the baseline blocking step: T_comm (1.2 ms) + T_interior (1.8 ms) + T_boundary (0.4 ms) = 3.4 ms because the CPU sits idle during network transfer.',
      'Non-blocking post: Rank posts MPI_Irecv and MPI_Isend descriptors to the Network Interface Controller (NIC) in ~4 µs, then immediately starts computing interior cells that do not read ghost halos.',
      'Concurrent execution: While CPU computes 1.8 ms of interior stencil points, the Remote Direct Memory Access (RDMA) engine transfers all 1.2 ms of halo faces in parallel. MPI_Waitall completes near 0 ms wait, then boundary cells finish in 0.4 ms.',
      'Verdict: Overlapping non-blocking halo exchange with interior computation cuts step latency from 3.4 ms to max(1.2, 1.8) + 0.4 = 2.2 ms (1.55x faster) when async NIC progress is active.',
    ],
    verdictSummary:
      'Posting MPI_Irecv/MPI_Isend before interior grid updates hides halo communication behind interior compute: T_step = max(T_comm, T_interior) + T_boundary.',
  },
  'allreduce-crossover': {
    id: 'allreduce-crossover',
    shortLabel: '3. AllReduce Crossover',
    title: 'Alpha-Beta Crossover (P = 64 Ranks): Binomial Tree vs. Ring vs. Rabenseifner',
    mode: 'allreduce',
    question:
      'At P = 64 ranks (alpha = 2 us, 25 GB/s RDMA link), why does Ring AllReduce beat Binomial Tree at 64 MiB yet lose badly at 4 KiB?',
    options: [
      {
        id: 'a',
        label: 'Ring pays 2(P−1) = 126 latency steps (252 us) on small messages, but only 2(P−1)/P ~ 2x bandwidth on 64 MiB; Rabenseifner gets 2 log2 P = 12 latency steps AND ~2x bandwidth',
      },
      { id: 'b', label: 'Ring transfers O(P * m) bytes per rank while Binomial transfers O(m / P) bytes' },
      { id: 'c', label: 'Binomial Tree eliminates all alpha latency terms at 64 MiB' },
      { id: 'd', label: 'Rabenseifner requires P^2 switch hops across the fabric' },
    ],
    correctOptionId: 'a',
    stepSummaries: [
      'Inspect the three collectives for P = 64 ranks: alpha = 2.0 us, link bandwidth = 25 GB/s (beta = 0.04 us/KiB), compute gamma = 0.005 us/KiB. Compare small (4 KiB) vs. large (64 MiB) payloads.',
      'Message-count vs. data-volume trade-off: Binomial Tree takes 2 * log2(64) = 12 steps but sends full m bytes every step (6m each way). Ring takes 2 * 63 = 126 sequential steps but sends only m/64 per step.',
      'Crossover observed: At 4 KiB, Ring spends 252 us in pure latency while Binomial/Rabenseifner finish in ~14–24 us. At 64 MiB, Ring (~5.49 ms) and Rabenseifner (~5.27 ms) crush Binomial (~30.7 ms)!',
      'Verdict: Latency term (steps * alpha) dominates small messages; bandwidth term (bytes * beta) dominates large AI gradients. Modern MPI/NCCL switch algorithms dynamically at crossover thresholds.',
    ],
    verdictSummary:
      'Small payloads are alpha-bound (choose O(log P) Tree/Recursive-Doubling); large payloads are beta-bound (choose O(m) Ring or O(log P) + O(m) Rabenseifner).',
  },
  'custom-sandbox': {
    id: 'custom-sandbox',
    shortLabel: '4. Custom Sandbox',
    title: 'Interactive Sandbox: Deadlock Threshold, Halo Overlap & Alpha-Beta Crossover',
    mode: 'deadlock',
    question:
      'Pick a subsystem below and tune message size, eager threshold, halo overlap, or rank count P. Predict whether your configuration avoids bottlenecks/deadlocks or hits a stall.',
    options: [
      { id: 'healthy', label: 'Optimal / Deadlock-Free (safe progress or minimal collective time)' },
      { id: 'stalled', label: 'Deadlocked / Suboptimal (Rendezvous hang, unhidden comm, or wrong regime)' },
    ],
    correctOptionId: 'healthy',
    stepSummaries: [
      'Adjust the sliders or pattern toggles below, then predict whether your live cluster configuration runs cleanly or hits a bottleneck/hang.',
      'Observe the active protocol path, RDMA overlap schedule, or alpha-latency vs. beta-bandwidth breakdown computed directly from your parameters.',
      'Inspect the quantitative latency and bottleneck ratio compared to the optimal strategy for your chosen message size and rank count.',
      'Verdict computed live from your current sandbox configuration.',
    ],
    verdictSummary: 'Live distributed-cluster evaluation from your custom parameters.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Protocol State',
  '3. Timeline & Cost',
  '4. Verdict',
] as const;

const SIZE_CHOICES_KIB = [1, 4, 16, 64, 256, 1024, 4096, 16384, 65536];
const RANK_CHOICES = [4, 8, 16, 32, 64, 128, 256, 512];

function formatBytesKiB(kib: number): string {
  if (kib >= 1024) return `${(kib / 1024).toFixed(0)} MiB`;
  return `${kib} KiB`;
}

function formatDurationUs(us: number): string {
  if (us >= 1000) return `${(us / 1000).toFixed(2)} ms`;
  return `${us.toFixed(1)} µs`;
}

export function MpiCollectivesTopologyLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('send-deadlock');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Custom sandbox controls
  const [sandboxMode, setSandboxMode] = useState<SandboxMode>('deadlock');
  const [msgSizeKiB, setMsgSizeKiB] = useState<number>(64);
  const [eagerLimitKiB, setEagerLimitKiB] = useState<number>(16);
  const [commPattern, setCommPattern] = useState<CommPattern>('naive-send-first');

  const [tCommMs, setTCommMs] = useState<number>(1.2);
  const [tInteriorMs, setTInteriorMs] = useState<number>(1.8);
  const [asyncProgress, setAsyncProgress] = useState<boolean>(true);

  const [rankCountIdx, setRankCountIdx] = useState<number>(4); // P = 64
  const [sizeChoiceIdx, setSizeChoiceIdx] = useState<number>(8); // 64 MiB
  const [alphaUs, setAlphaUs] = useState<number>(2.0);

  const preset = PRESETS[presetId];
  const activeMode: SandboxMode = presetId === 'custom-sandbox' ? sandboxMode : preset.mode;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.mpi-lab-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    {
      scope: containerRef,
      dependencies: [
        step,
        presetId,
        sandboxMode,
        msgSizeKiB,
        eagerLimitKiB,
        commPattern,
        tCommMs,
        tInteriorMs,
        asyncProgress,
        rankCountIdx,
        sizeChoiceIdx,
        alphaUs,
        reducedMotion,
      ],
    }
  );

  const showProtocol = step >= 1;
  const showTimeline = step >= 2;
  const showVerdict = step >= 3;

  // 1. Deadlock derivations
  const activeMsgKiB = presetId === 'send-deadlock' ? 64 : msgSizeKiB;
  const activeEagerKiB = presetId === 'send-deadlock' ? 16 : eagerLimitKiB;
  const activePattern: CommPattern =
    presetId === 'send-deadlock' ? (showVerdict ? 'sendrecv-safe' : 'naive-send-first') : commPattern;
  const isRendezvous = activeMsgKiB > activeEagerKiB;
  const isDeadlocked = activePattern === 'naive-send-first' && isRendezvous;

  // 2. Halo overlap derivations
  const activeCommMs = presetId === 'halo-overlap' ? 1.2 : tCommMs;
  const activeIntMs = presetId === 'halo-overlap' ? 1.8 : tInteriorMs;
  const boundaryMs = 0.4;
  const activeOverlapOn =
    presetId === 'halo-overlap' ? showProtocol : asyncProgress;
  const blockingStepMs = activeCommMs + activeIntMs + boundaryMs;
  const overlapStepMs = activeOverlapOn
    ? Math.max(activeCommMs, activeIntMs) + boundaryMs
    : blockingStepMs;
  const overlapSpeedup = blockingStepMs / overlapStepMs;

  // 3. AllReduce alpha-beta derivations (25 GB/s RDMA => beta = 0.04 us/KiB, gamma = 0.005 us/KiB)
  const betaUsPerKiB = 0.04;
  const gammaUsPerKiB = 0.005;
  const activeP = presetId === 'allreduce-crossover' ? 64 : RANK_CHOICES[rankCountIdx];
  const log2P = Math.log2(activeP);
  const activeAllReduceKiB =
    presetId === 'allreduce-crossover'
      ? showTimeline
        ? 65536
        : 4
      : SIZE_CHOICES_KIB[sizeChoiceIdx];
  const activeAlphaUs = presetId === 'allreduce-crossover' ? 2.0 : alphaUs;

  // Binomial Tree (Reduce + Bcast): 2 * log2(P) * (alpha + beta * m) + log2(P) * gamma * m
  const binomialLatUs = 2 * log2P * activeAlphaUs;
  const binomialBwUs = 2 * log2P * betaUsPerKiB * activeAllReduceKiB + log2P * gammaUsPerKiB * activeAllReduceKiB;
  const binomialTotalUs = binomialLatUs + binomialBwUs;

  // Ring AllReduce (Reduce-Scatter + AllGather): 2(P-1) * alpha + 2((P-1)/P) * beta * m + ((P-1)/P) * gamma * m
  const bwFactor = (activeP - 1) / activeP;
  const ringLatUs = 2 * (activeP - 1) * activeAlphaUs;
  const ringBwUs = 2 * bwFactor * betaUsPerKiB * activeAllReduceKiB + bwFactor * gammaUsPerKiB * activeAllReduceKiB;
  const ringTotalUs = ringLatUs + ringBwUs;

  // Rabenseifner (Recursive Halving Reduce-Scatter + Recursive Doubling AllGather):
  // 2 * log2(P) * alpha + 2((P-1)/P) * beta * m + ((P-1)/P) * gamma * m
  const rabLatUs = 2 * log2P * activeAlphaUs;
  const rabBwUs = ringBwUs;
  const rabTotalUs = rabLatUs + rabBwUs;

  const minAllReduceUs = Math.min(binomialTotalUs, ringTotalUs, rabTotalUs);
  const bestAlgoName =
    minAllReduceUs === rabTotalUs
      ? 'Rabenseifner'
      : minAllReduceUs === binomialTotalUs
      ? 'Binomial Tree'
      : 'Ring';

  // Sandbox truth evaluation
  const sandboxHealthy =
    activeMode === 'deadlock'
      ? !isDeadlocked
      : activeMode === 'overlap'
      ? activeOverlapOn && overlapSpeedup >= 1.2
      : rabTotalUs <= minAllReduceUs * 1.15;

  const effectiveTruth =
    presetId === 'custom-sandbox'
      ? sandboxHealthy
        ? 'healthy'
        : 'stalled'
      : preset.correctOptionId;
  const predictionMatched = prediction !== null && prediction === effectiveTruth;

  const bannerClass = !showVerdict
    ? ''
    : presetId === 'custom-sandbox' && !sandboxHealthy
    ? 'lab-banner--danger'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="MPI Rendezvous Deadlock, Halo Overlap & Alpha-Beta AllReduce Lab"
      badge="Predict–Observe–Explain (POE)"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector */}
        <div className="step-pills">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Step Navigation Pills */}
        <div className="step-pills">
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Custom Sandbox Controls */}
        {presetId === 'custom-sandbox' && (
          <div className="panel-box" style={{ padding: '0.6rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
              <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                Focus Subsystem:
              </span>
              {(['deadlock', 'overlap', 'allreduce'] as SandboxMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${sandboxMode === m ? 'active' : ''}`}
                  onClick={() => setSandboxMode(m)}
                >
                  {m === 'deadlock'
                    ? 'Eager vs. Rendezvous'
                    : m === 'overlap'
                    ? 'Isend/Irecv Overlap'
                    : 'AllReduce Crossover'}
                </button>
              ))}
            </div>

            {sandboxMode === 'deadlock' && (
              <div className="lab-grid-3">
                <label className="slider-control">
                  <span className="mono">
                    Message Size: <strong>{msgSizeKiB} KiB</strong>
                  </span>
                  <input
                    type="range"
                    min={2}
                    max={128}
                    step={2}
                    value={msgSizeKiB}
                    onChange={(e) => setMsgSizeKiB(Number(e.target.value))}
                  />
                </label>
                <label className="slider-control">
                  <span className="mono">
                    Eager Limit: <strong>{eagerLimitKiB} KiB</strong>
                  </span>
                  <input
                    type="range"
                    min={4}
                    max={64}
                    step={4}
                    value={eagerLimitKiB}
                    onChange={(e) => setEagerLimitKiB(Number(e.target.value))}
                  />
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`step-btn ${commPattern === 'naive-send-first' ? 'active' : ''}`}
                    onClick={() => setCommPattern('naive-send-first')}
                  >
                    Naive Send First
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${commPattern === 'sendrecv-safe' ? 'active' : ''}`}
                    onClick={() => setCommPattern('sendrecv-safe')}
                  >
                    MPI_Sendrecv / Irecv
                  </button>
                </div>
              </div>
            )}

            {sandboxMode === 'overlap' && (
              <div className="lab-grid-3">
                <label className="slider-control">
                  <span className="mono">
                    Halo Comm T_comm: <strong>{tCommMs.toFixed(1)} ms</strong>
                  </span>
                  <input
                    type="range"
                    min={0.2}
                    max={3.6}
                    step={0.2}
                    value={tCommMs}
                    onChange={(e) => setTCommMs(Number(e.target.value))}
                  />
                </label>
                <label className="slider-control">
                  <span className="mono">
                    Interior Compute T_int: <strong>{tInteriorMs.toFixed(1)} ms</strong>
                  </span>
                  <input
                    type="range"
                    min={0.2}
                    max={3.6}
                    step={0.2}
                    value={tInteriorMs}
                    onChange={(e) => setTInteriorMs(Number(e.target.value))}
                  />
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`step-btn ${!asyncProgress ? 'active' : ''}`}
                    onClick={() => setAsyncProgress(false)}
                  >
                    Blocking Sendrecv
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${asyncProgress ? 'active' : ''}`}
                    onClick={() => setAsyncProgress(true)}
                  >
                    Async Irecv/Isend
                  </button>
                </div>
              </div>
            )}

            {sandboxMode === 'allreduce' && (
              <div className="lab-grid-3">
                <label className="slider-control">
                  <span className="mono">
                    Ranks P: <strong>{activeP}</strong> (log₂ P = {log2P})
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={RANK_CHOICES.length - 1}
                    step={1}
                    value={rankCountIdx}
                    onChange={(e) => setRankCountIdx(Number(e.target.value))}
                  />
                </label>
                <label className="slider-control">
                  <span className="mono">
                    Payload m: <strong>{formatBytesKiB(activeAllReduceKiB)}</strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={SIZE_CHOICES_KIB.length - 1}
                    step={1}
                    value={sizeChoiceIdx}
                    onChange={(e) => setSizeChoiceIdx(Number(e.target.value))}
                  />
                </label>
                <label className="slider-control">
                  <span className="mono">
                    Latency α: <strong>{alphaUs.toFixed(1)} µs</strong>
                  </span>
                  <input
                    type="range"
                    min={0.5}
                    max={8.0}
                    step={0.5}
                    value={alphaUs}
                    onChange={(e) => setAlphaUs(Number(e.target.value))}
                  />
                </label>
              </div>
            )}
          </div>
        )}

        {/* Prediction Question Stem directly ABOVE Predict buttons */}
        <div className="panel-box" style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', marginBottom: '0.45rem', fontSize: '0.82rem' }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Predict before stepping:</strong> {preset.question}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              Predict:
            </span>
            {preset.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Visualization Panel */}
        <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem', gap: '0.4rem' }}>
            <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              {activeMode === 'deadlock'
                ? `Protocol: ${isRendezvous ? 'Rendezvous (RTS/CTS)' : 'Eager Buffer'} · ${isDeadlocked ? 'HANG' : 'SAFE'}`
                : activeMode === 'overlap'
                ? `Step Time: ${overlapStepMs.toFixed(2)} ms (${overlapSpeedup.toFixed(2)}× vs blocking)`
                : `Best @ P=${activeP}, m=${formatBytesKiB(activeAllReduceKiB)}: ${bestAlgoName} (${formatDurationUs(minAllReduceUs)})`}
            </span>
          </div>

          {/* Mode 1 SVG: Eager vs Rendezvous Deadlock */}
          {activeMode === 'deadlock' && (
            <svg
              viewBox="0 0 820 206"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Diagram of Rank 0 and Rank 1 executing reciprocal MPI_Send and MPI_Recv across InfiniBand RDMA"
            >
              <defs>
                <marker id="mpi-lab-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="mpi-lab-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
              </defs>

              {/* Rank 0 Box */}
              <rect
                x="16"
                y="14"
                width="244"
                height="178"
                rx="10"
                fill="var(--bg-subtle)"
                stroke={isDeadlocked && showTimeline ? 'var(--danger)' : 'var(--accent)'}
                strokeWidth="1.6"
              />
              <text x="138" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
                Rank 0 (Node A · Private Heap)
              </text>
              <rect x="32" y="50" width="212" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="138" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {activePattern === 'sendrecv-safe'
                  ? '1. MPI_Irecv(from=1) + MPI_Isend'
                  : `1. MPI_Send(dst=1, ${activeMsgKiB} KiB)`}
              </text>
              <text
                x="138"
                y="80"
                textAnchor="middle"
                fontSize="8.4"
                fontFamily="var(--font-mono)"
                fill={isDeadlocked && showTimeline ? 'var(--danger)' : 'var(--ok)'}
              >
                {activePattern === 'sendrecv-safe'
                  ? 'Non-blocking: posts recv immediately'
                  : isRendezvous
                  ? 'Needs CTS from Rank 1!'
                  : 'Fits Eager buffer -> returns'}
              </text>

              <rect x="32" y="98" width="212" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="138" y="114" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {activePattern === 'sendrecv-safe' ? '2. MPI_Waitall(2, reqs)' : `2. MPI_Recv(src=1, ${activeMsgKiB} KiB)`}
              </text>
              <text x="138" y="128" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {isDeadlocked && showTimeline ? 'UNREACHABLE (blocked at line 1)' : 'Completes cleanly'}
              </text>

              <rect
                x="32"
                y="146"
                width="212"
                height="32"
                rx="6"
                fill={isDeadlocked && showTimeline ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={isDeadlocked && showTimeline ? 'var(--danger)' : 'var(--ok-border)'}
              />
              <text
                x="138"
                y="166"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={isDeadlocked && showTimeline ? 'var(--danger)' : 'var(--ok)'}
              >
                {isDeadlocked && showTimeline
                  ? 'STATE: BLOCKED ON CTS'
                  : activePattern === 'sendrecv-safe'
                  ? 'STATE: SAFE RDMA EXCHANGE'
                  : 'STATE: EAGER COPIED'}
              </text>

              {/* Center Fabric / Protocol Box */}
              <rect x="282" y="24" width="256" height="158" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="410" y="45" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
                InfiniBand / RoCEv2 (RDMA over Ethernet)
              </text>
              <text x="410" y="61" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Eager Limit = {activeEagerKiB} KiB · Payload = {activeMsgKiB} KiB
              </text>

              {showProtocol && (
                <>
                  <line
                    x1="286"
                    y1="88"
                    x2="528"
                    y2="88"
                    stroke={isDeadlocked ? 'var(--danger)' : 'var(--ok)'}
                    strokeWidth="2"
                    markerEnd={isDeadlocked ? 'url(#mpi-lab-warn)' : 'url(#mpi-lab-ok)'}
                  />
                  <rect x="330" y="74" width="160" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="410" y="86" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {isRendezvous ? '0 -> 1: RTS (waiting CTS)' : '0 -> 1: Eager Data + Header'}
                  </text>

                  <line
                    x1="534"
                    y1="126"
                    x2="292"
                    y2="126"
                    stroke={isDeadlocked ? 'var(--danger)' : 'var(--ok)'}
                    strokeWidth="2"
                    markerEnd={isDeadlocked ? 'url(#mpi-lab-warn)' : 'url(#mpi-lab-ok)'}
                  />
                  <rect x="330" y="112" width="160" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="410" y="124" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {isRendezvous ? '1 -> 0: RTS (waiting CTS)' : '1 -> 0: Eager Data + Header'}
                  </text>
                </>
              )}

              <rect
                x="300"
                y="146"
                width="220"
                height="26"
                rx="5"
                fill={isDeadlocked ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={isDeadlocked ? 'var(--danger)' : 'var(--ok-border)'}
              />
              <text
                x="410"
                y="163"
                textAnchor="middle"
                fontSize="8.8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={isDeadlocked ? 'var(--danger)' : 'var(--ok)'}
              >
                {isDeadlocked
                  ? 'CIRCULAR WAIT: Neither posts CTS'
                  : activePattern === 'sendrecv-safe'
                  ? 'CTS Posted -> Zero-Copy RDMA'
                  : 'Fits Pre-Allocated Bounce Buffer'}
              </text>

              {/* Rank 1 Box */}
              <rect
                x="560"
                y="14"
                width="244"
                height="178"
                rx="10"
                fill="var(--bg-subtle)"
                stroke={isDeadlocked && showTimeline ? 'var(--danger)' : 'var(--teal)'}
                strokeWidth="1.6"
              />
              <text x="682" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
                Rank 1 (Node B · Private Heap)
              </text>
              <rect x="576" y="50" width="212" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="682" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {activePattern === 'sendrecv-safe'
                  ? '1. MPI_Irecv(from=0) + MPI_Isend'
                  : `1. MPI_Send(dst=0, ${activeMsgKiB} KiB)`}
              </text>
              <text
                x="682"
                y="80"
                textAnchor="middle"
                fontSize="8.4"
                fontFamily="var(--font-mono)"
                fill={isDeadlocked && showTimeline ? 'var(--danger)' : 'var(--ok)'}
              >
                {activePattern === 'sendrecv-safe'
                  ? 'Non-blocking: posts recv immediately'
                  : isRendezvous
                  ? 'Needs CTS from Rank 0!'
                  : 'Fits Eager buffer -> returns'}
              </text>

              <rect x="576" y="98" width="212" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="682" y="114" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {activePattern === 'sendrecv-safe' ? '2. MPI_Waitall(2, reqs)' : `2. MPI_Recv(src=0, ${activeMsgKiB} KiB)`}
              </text>
              <text x="682" y="128" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {isDeadlocked && showTimeline ? 'UNREACHABLE (blocked at line 1)' : 'Completes cleanly'}
              </text>

              <rect
                x="576"
                y="146"
                width="212"
                height="32"
                rx="6"
                fill={isDeadlocked && showTimeline ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={isDeadlocked && showTimeline ? 'var(--danger)' : 'var(--ok-border)'}
              />
              <text
                x="682"
                y="166"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={isDeadlocked && showTimeline ? 'var(--danger)' : 'var(--ok)'}
              >
                {isDeadlocked && showTimeline
                  ? 'STATE: BLOCKED ON CTS'
                  : activePattern === 'sendrecv-safe'
                  ? 'STATE: SAFE RDMA EXCHANGE'
                  : 'STATE: EAGER COPIED'}
              </text>
            </svg>
          )}

          {/* Mode 2 SVG: Halo Exchange Overlap Timeline */}
          {activeMode === 'overlap' && (
            <svg
              viewBox="0 0 820 200"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Timeline comparing blocking Sendrecv stencil step against non-blocking MPI_Irecv and MPI_Isend overlapping halo RDMA with interior compute"
            >
              {(() => {
                const scalePx = 610 / Math.max(4.5, blockingStepMs);
                const wComm = activeCommMs * scalePx;
                const wInt = activeIntMs * scalePx;
                const wBnd = boundaryMs * scalePx;
                const x0 = 152;
                const waitMs = Math.max(0, activeCommMs - activeIntMs);
                const wWait = waitMs * scalePx;

                return (
                  <>
                    {/* Top: Blocking Baseline */}
                    <rect x="14" y="12" width="792" height="78" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                    <text x="28" y="34" fontSize="10.2" fontWeight="700" fill="var(--danger)">
                      A. Blocking (MPI_Sendrecv): Sequential Halo -&gt; Interior -&gt; Boundary
                    </text>
                    <text x="28" y="56" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      CPU + NIC
                    </text>

                    <rect x={x0} y="42" width={wComm} height="28" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
                    <text x={x0 + wComm / 2} y="60" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                      Halo {activeCommMs.toFixed(1)}ms
                    </text>

                    <rect x={x0 + wComm + 2} y="42" width={wInt} height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
                    <text x={x0 + wComm + 2 + wInt / 2} y="60" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                      Interior {activeIntMs.toFixed(1)}ms
                    </text>

                    <rect x={x0 + wComm + wInt + 4} y="42" width={wBnd} height="28" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
                    <text x={x0 + wComm + wInt + 4 + wBnd / 2} y="60" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                      Bnd
                    </text>

                    <text x={x0 + wComm + wInt + wBnd + 12} y="60" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      {blockingStepMs.toFixed(2)} ms
                    </text>

                    {/* Bottom: Non-blocking Overlap */}
                    <rect
                      x="14"
                      y="100"
                      width="792"
                      height="90"
                      rx="9"
                      fill="var(--bg-subtle)"
                      stroke={activeOverlapOn ? 'var(--ok)' : 'var(--border-strong)'}
                      strokeWidth="1.5"
                    />
                    <text x="28" y="120" fontSize="10.2" fontWeight="700" fill={activeOverlapOn ? 'var(--ok)' : 'var(--text-muted)'}>
                      {activeOverlapOn
                        ? 'B. Non-Blocking Overlap (MPI_Irecv + MPI_Isend -> Interior -> MPI_Waitall -> Boundary)'
                        : 'B. Non-Blocking Disabled (falls back to sequential blocking)'}
                    </text>

                    <text x="28" y="144" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      NIC RDMA
                    </text>
                    <text x="28" y="172" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      CPU Core
                    </text>

                    {activeOverlapOn ? (
                      <>
                        {/* NIC bar */}
                        <rect x={x0} y="128" width={wComm} height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
                        <text x={x0 + wComm / 2} y="143" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                          RDMA Halo {activeCommMs.toFixed(1)}ms
                        </text>

                        {/* CPU bar: Interior, optional Wait, Boundary */}
                        <rect x={x0} y="156" width={wInt} height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
                        <text x={x0 + wInt / 2} y="172" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                          Interior {activeIntMs.toFixed(1)}ms
                        </text>

                        {waitMs > 0.05 && (
                          <>
                            <rect x={x0 + wInt + 2} y="156" width={wWait} height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
                            <text x={x0 + wInt + 2 + wWait / 2} y="172" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                              Wait
                            </text>
                          </>
                        )}

                        <rect
                          x={x0 + Math.max(wInt, wComm) + 4}
                          y="156"
                          width={wBnd}
                          height="24"
                          rx="4"
                          fill="var(--teal-soft)"
                          stroke="var(--teal)"
                          strokeWidth="1.4"
                        />
                        <text
                          x={x0 + Math.max(wInt, wComm) + 4 + wBnd / 2}
                          y="172"
                          textAnchor="middle"
                          fontSize="8"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="var(--teal)"
                        >
                          Bnd
                        </text>

                        <text
                          x={x0 + Math.max(wInt, wComm) + wBnd + 12}
                          y="172"
                          fontSize="9.4"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="var(--ok)"
                        >
                          {overlapStepMs.toFixed(2)} ms ({overlapSpeedup.toFixed(2)}×)
                        </text>
                      </>
                    ) : (
                      <text x={x0} y="162" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        Enable Async Irecv/Isend above to overlap NIC RDMA with interior compute
                      </text>
                    )}
                  </>
                );
              })()}
            </svg>
          )}

          {/* Mode 3 SVG: Alpha-Beta Collective Comparison */}
          {activeMode === 'allreduce' && (
            <div className="lab-grid-3 mpi-lab-anim">
              {[
                {
                  name: 'Binomial Tree (Reduce + Bcast)',
                  latUs: binomialLatUs,
                  bwUs: binomialBwUs,
                  totalUs: binomialTotalUs,
                  stepsLabel: `2 log₂ P = ${2 * log2P} msgs`,
                  volLabel: `2 log₂ P · m = ${2 * log2P}× m`,
                  tone: 'var(--accent)',
                  soft: 'var(--accent-soft)',
                },
                {
                  name: 'Ring (Reduce-Scatter + AllGather)',
                  latUs: ringLatUs,
                  bwUs: ringBwUs,
                  totalUs: ringTotalUs,
                  stepsLabel: `2(P−1) = ${2 * (activeP - 1)} msgs`,
                  volLabel: `2(P−1)/P · m = ${(2 * bwFactor).toFixed(2)}× m`,
                  tone: 'var(--warn)',
                  soft: 'var(--warn-soft)',
                },
                {
                  name: 'Rabenseifner (Halving + Doubling)',
                  latUs: rabLatUs,
                  bwUs: rabBwUs,
                  totalUs: rabTotalUs,
                  stepsLabel: `2 log₂ P = ${2 * log2P} msgs`,
                  volLabel: `2(P−1)/P · m = ${(2 * bwFactor).toFixed(2)}× m`,
                  tone: 'var(--ok)',
                  soft: 'var(--ok-soft)',
                },
              ].map((alg) => {
                const maxBar = Math.max(binomialTotalUs, ringTotalUs, rabTotalUs, 1);
                const latPct = Math.max(2, (alg.latUs / maxBar) * 100);
                const bwPct = Math.max(2, (alg.bwUs / maxBar) * 100);
                const isWinner = alg.totalUs <= minAllReduceUs * 1.01;
                return (
                  <div
                    key={alg.name}
                    className="panel-box"
                    style={{
                      padding: '0.65rem 0.75rem',
                      borderColor: isWinner ? 'var(--ok)' : 'var(--border)',
                      background: isWinner ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <strong style={{ fontSize: '0.8rem', color: isWinner ? 'var(--ok)' : 'var(--text)' }}>
                        {alg.name}
                      </strong>
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                      <div>Latency steps: {alg.stepsLabel}</div>
                      <div>Data/rank: {alg.volLabel}</div>
                    </div>
                    <div
                      style={{
                        height: 16,
                        width: '100%',
                        borderRadius: 4,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        overflow: 'hidden',
                        display: 'flex',
                        marginBottom: '0.35rem',
                      }}
                    >
                      <div style={{ width: `${latPct}%`, background: 'var(--danger)' }} title={`Latency α: ${formatDurationUs(alg.latUs)}`} />
                      <div style={{ width: `${bwPct}%`, background: alg.tone }} title={`Bandwidth β+γ: ${formatDurationUs(alg.bwUs)}`} />
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text)' }}>
                      Total: {formatDurationUs(alg.totalUs)}
                    </div>
                    <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--text-muted)' }}>
                      α={formatDurationUs(alg.latUs)} · β+γ={formatDurationUs(alg.bwUs)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict ? (
              presetId === 'custom-sandbox' && !sandboxHealthy ? (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : (
              <Activity size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text)' }}>{STEP_LABELS[step]}: </strong>
              {preset.stepSummaries[step]}
              {showVerdict && (
                <div style={{ marginTop: '0.35rem', fontSize: '0.81rem' }}>
                  <strong>Outcome:</strong> {preset.verdictSummary}
                  {prediction !== null && (
                    <span
                      className="mono"
                      style={{
                        marginLeft: '0.5rem',
                        fontWeight: 700,
                        color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                      }}
                    >
                      [{predictionMatched ? 'Prediction matched!' : 'Prediction differed — inspect step 2–3 above'}]
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
