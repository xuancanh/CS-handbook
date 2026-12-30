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

type PresetId = 'rma-consistency' | 'nvshmem-doorbell' | 'sfc-amr-balance' | 'custom-sandbox';
type LabMode = 'rma' | 'nvshmem' | 'sfc';
type SfcMode = 'static-2d' | 'morton' | 'hilbert';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  mode: LabMode;
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'rma-consistency': {
    id: 'rma-consistency',
    shortLabel: '1. MPI-3 RMA Consistency',
    title: 'One-Sided MPI-3 RMA: Win_flush_local vs. Win_flush & Async Progress',
    mode: 'rma',
    question:
      'Rank 0 calls MPI_Win_lock(SHARED, 1) and MPI_Put(buf → Rank 1), then calls MPI_Win_flush_local(1) and immediately notifies Rank 1 via a flag or barrier to read the target window. What happens?',
    options: [
      { id: 'a', label: 'Safe: MPI_Win_flush_local guarantees Rank 1’s target window already received the bytes' },
      {
        id: 'b',
        label: 'DATA RACE! Win_flush_local only guarantees Rank 0 can reuse its local send buf; remote target visibility requires MPI_Win_flush(1) or MPI_Win_unlock(1)',
      },
      { id: 'c', label: 'Deadlock: Rank 1 must call a matching MPI_Recv inside the exposure epoch' },
      { id: 'd', label: 'MPI_Put blocks until Rank 1 finishes reading the window' },
    ],
    correctOptionId: 'b',
    stepSummaries: [
      'Origin Rank 0 holds lock on Rank 1’s MPI_Win and issues non-blocking MPI_Put(src_buf, target=1). Packets are queued in the NIC / UCX buffer.',
      'After MPI_Win_flush_local(1): local DMA copy from src_buf completed, so Rank 0 may overwrite src_buf safely—HOWEVER bytes may still be in-flight across InfiniBand / PCIe!',
      'Race vs. Flush: If Rank 1 reads its window now without MPI_Win_flush(1), it observes stale or torn bytes (RMA Window Race)! Calling MPI_Win_flush(1) drains remote RDMA completion + NIC ACK.',
      'Verdict: Always distinguish Local Completion (flush_local: origin buffer reusable) from Remote Completion (flush / unlock / fence: target memory globally visible).',
    ],
    verdictSummary:
      'MPI_Win_flush_local only frees the origin buffer; remote target visibility requires MPI_Win_flush (or Win_unlock / Win_fence) plus an async progress engine if Rank 1 computes without entering MPI.',
  },
  'nvshmem-doorbell': {
    id: 'nvshmem-doorbell',
    shortLabel: '2. NVSHMEM IBGDA',
    title: 'GPU-Initiated Communication: CPU-MPI Proxy vs. NVSHMEM Per-Thread vs. Warp-Coalesced IBGDA',
    mode: 'nvshmem',
    question:
      'A GPU kernel sends 1,024 small 256-byte halo messages per step across nodes. Why does naive per-thread nvshmem_put() stall on PCIe MMIO doorbells, and how does warp-coalesced IBGDA fix it?',
    options: [
      { id: 'a', label: 'CPU-MPI proxy is faster because CUDA streams bypass PCIe completely' },
      {
        id: 'b',
        label: '1,024 threads each ring separate NIC WQEs/doorbells over PCIe (~1,024 serialized MMIO writes); coalescing to 1 warp-leader IBGDA WQE cuts PCIe doorbells 32× and eliminates CPU launch overhead',
      },
      { id: 'c', label: 'NVSHMEM cannot send messages smaller than 64 KiB over InfiniBand' },
      { id: 'd', label: 'Warp coalescing turns RDMA into TCP sockets' },
    ],
    correctOptionId: 'b',
    stepSummaries: [
      'CPU-MPI Proxy Baseline: GPU must synchronize (cudaStreamSynchronize), wake host thread (~8 µs), post MPI_Isend (~4 µs), and re-launch next GPU kernel (~7 µs) → ~19 µs fixed round-trip floor!',
      'Naive Per-Thread NVSHMEM: eliminates CPU round-trip, BUT 1,024 individual threads each emit separate 64-byte WQE + PCIe MMIO doorbell writes—saturating PCIe doorbell bandwidth and NIC QP locks.',
      'Warp-Coalesced IBGDA (InfiniBand GPUDirect Async): dedicated per-warp Queue Pairs + warp-leader doorbell batching (nvshmemx_putmem_nbi_warp) packs contiguous tile bytes into 32× fewer WQEs directly from GPU SM!',
      'Verdict: GPU-initiated warp/CTA-coalesced IBGDA slashes 256-byte step overhead from ~19 µs (CPU proxy) or ~11 µs (per-thread doorbell storm) down to ~2.4 µs.',
    ],
    verdictSummary:
      'NVSHMEM IBGDA eliminates CPU synchronization latency, and warp/block-level WQE coalescing avoids PCIe MMIO doorbell saturation.',
  },
  'sfc-amr-balance': {
    id: 'sfc-amr-balance',
    shortLabel: '3. Morton vs Hilbert AMR',
    title: 'Adaptive Mesh Refinement (AMR): Static 2D Grid vs. Morton Z-Order vs. Hilbert Curve (8×8 Cells)',
    mode: 'sfc',
    question:
      'An 8×8 AMR mesh refines intensely around a shockwave corner (bottom-right 4×4 cells cost 4× work each, while outer cells cost 1×). How do Static 2D, Morton Z-Order, and Hilbert 1D interval slicing compare across P = 4 ranks?',
    options: [
      { id: 'a', label: 'Static 2D Grid balances both work and halo cuts evenly' },
      { id: 'b', label: 'Morton Z-Order cuts zero diagonal jumps, beating Hilbert on halo surface area' },
      {
        id: 'c',
        label: 'Static 2D puts 100% of the shockwave on Rank 3 (2.29× imbalance!), while both Morton & Hilbert balance work (~1.05×) and Hilbert beats Morton on inter-rank halo boundary cuts (no Z-jumps!)',
      },
      { id: 'd', label: 'Hilbert requires O(N³) global MPI_Alltoall per coordinate lookup' },
    ],
    correctOptionId: 'c',
    stepSummaries: [
      'Inspect the 8×8 AMR grid: 48 coarse cells (weight = 1) + 16 shockwave cells in bottom-right 4×4 quadrant (weight = 4). Total work = 112 units → ideal per rank = 28 units.',
      'Static 2D Checkerboard (4×4 quadrants): Ranks 0, 1, 2 each get 16 units, while Rank 3 owns the entire shockwave = 64 units (Imbalance max/avg = 64 / 28 = 2.29×)!',
      'Morton Z-Order vs. Hilbert SFC: sorting cells along a 1D space-filling curve and slicing into 4 equal-weight intervals drops imbalance near 1.0×! However, Morton Z-Order makes non-local diagonal jumps, creating more cross-rank halo boundary edges than continuous Hilbert!',
      'Verdict: SFC 1D weighted partitioning solves AMR work skew in O(N) scan time, and Hilbert minimizes inter-rank halo communication by guaranteeing adjacent 1D cells share a 2D face.',
    ],
    verdictSummary:
      'Static 2D suffers 2.29× load skew under localized AMR; Morton & Hilbert curves balance weights to ~1.0×, with Hilbert cutting ~15–30% fewer halo boundaries than Morton Z-jumps.',
  },
  'custom-sandbox': {
    id: 'custom-sandbox',
    shortLabel: '4. AMT + RMA Sandbox',
    title: 'Interactive Sandbox: Task Granularity Overhead, Trace Memoization & IBGDA Coalescing',
    mode: 'nvshmem',
    question:
      'Tune task duration (μs), runtime analysis overhead (μs), Legion trace memoization, and NVSHMEM coalescing below. Predict whether runtime scheduling overhead stays under 10% of execution time.',
    options: [
      { id: 'a', label: 'Healthy: runtime scheduling/doorbell overhead stays ≤ 10% of task execution' },
      { id: 'b', label: 'Overhead Cliff: runtime DAG analysis or PCIe doorbell storms consume > 10%!' },
    ],
    correctOptionId: 'a',
    stepSummaries: [
      'Inspect task runtime parameters: mean leaf task compute duration T_task (μs), unmemoized DAG/region analysis overhead T_sched (μs), Legion trace replay toggle, and GPU communication mode.',
      'Task Granularity Check: without trace memoization, Legion/StarPU spends ~T_sched per task checking Logical Region dependencies. If T_task = 25 μs and T_sched = 15 μs, 37.5% of wall-clock is pure runtime overhead!',
      'Trace Memoization & Coalescing: enabling Legion Trace Replay cuts effective per-task scheduling from ~15 μs down to ~1.5 μs, and warp-coalesced IBGDA avoids CPU launch barriers.',
      'Verdict: Keep leaf task granularity ≥ 10× effective runtime overhead (coarsen tasks or enable trace memoization on iterative loops).',
    ],
    verdictSummary:
      'Task-based dataflow runtimes eliminate global barriers, provided leaf tasks stay coarse enough (or traced/memoized) so DAG scheduling never exceeds ~5–10% of step time.',
  },
};

const STEP_LABELS = ['Step 0 · Setup', 'Step 1 · Trace', 'Step 2 · Mechanism', 'Step 3 · Verdict'];

// Exact 8x8 Morton Z-order index: interleave 3 bits of y and x
function mortonCode(x: number, y: number): number {
  let z = 0;
  for (let b = 0; b < 3; b++) {
    z |= ((x >> b) & 1) << (2 * b);
    z |= ((y >> b) & 1) << (2 * b + 1);
  }
  return z;
}

// Exact 8x8 Hilbert distance (n = 8)
function hilbertCode(x: number, y: number): number {
  let d = 0;
  let px = x;
  let py = y;
  for (let s = 4; s >= 1; s >>= 1) {
    const rx = (px & s) > 0 ? 1 : 0;
    const ry = (py & s) > 0 ? 1 : 0;
    d += s * s * ((3 * rx) ^ ry);
    if (ry === 0) {
      if (rx === 1) {
        px = 7 - px;
        py = 7 - py;
      }
      const t = px;
      px = py;
      py = t;
    }
  }
  return d;
}

export function PgasTaskDataflowLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('rma-consistency');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Mode 1: RMA toggles
  const [useRemoteFlush, setUseRemoteFlush] = useState(true);
  const [asyncProgressOn, setAsyncProgressOn] = useState(true);

  // Mode 2 / Sandbox: NVSHMEM & Task Runtime sliders
  const [taskUs, setTaskUs] = useState(120);
  const [schedUs, setSchedUs] = useState(15);
  const [traceMemoOn, setTraceMemoOn] = useState(true);
  const [ibgdaCoalesced, setIbgdaCoalesced] = useState(true);

  // Mode 3: SFC selector
  const [sfcMode, setSfcMode] = useState<SfcMode>('hilbert');
  const [hotWeight, setHotWeight] = useState(4);

  const visualRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];
  const activeMode: LabMode = presetId === 'custom-sandbox' ? 'nvshmem' : preset.mode;

  // Derived Task / NVSHMEM metrics
  const effectiveSchedUs = traceMemoOn ? Math.max(1.2, schedUs * 0.1) : schedUs;
  const commCostUs = ibgdaCoalesced ? 2.4 : 18.5;
  const totalUnitUs = taskUs + effectiveSchedUs + commCostUs;
  const overheadPct = ((effectiveSchedUs + (ibgdaCoalesced ? 0.6 : 14.0)) / totalUnitUs) * 100;
  const healthyRuntime = overheadPct <= 10;

  // Derived 8x8 AMR partitioning stats (bottom-right 4x4 quadrant has weight = hotWeight)
  const cells: { x: number; y: number; w: number; rank: number }[] = [];
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const w = x >= 4 && y >= 4 ? hotWeight : 1;
      cells.push({ x, y, w, rank: 0 });
    }
  }
  const totalWork = cells.reduce((acc, c) => acc + c.w, 0);
  if (sfcMode === 'static-2d') {
    for (const c of cells) {
      c.rank = (c.y < 4 ? 0 : 2) + (c.x < 4 ? 0 : 1);
    }
  } else {
    const ordered = [...cells].sort((a, b) =>
      sfcMode === 'morton'
        ? mortonCode(a.x, a.y) - mortonCode(b.x, b.y)
        : hilbertCode(a.x, a.y) - hilbertCode(b.x, b.y)
    );
    const targetPerRank = totalWork / 4;
    let cum = 0;
    for (const c of ordered) {
      const r = Math.min(3, Math.floor((cum + c.w * 0.45) / targetPerRank));
      c.rank = r;
      cum += c.w;
    }
  }

  const rankLoads = [0, 1, 2, 3].map((r) =>
    cells.filter((c) => c.rank === r).reduce((acc, c) => acc + c.w, 0)
  );
  const maxLoad = Math.max(...rankLoads);
  const avgLoad = totalWork / 4;
  const imbalance = maxLoad / avgLoad;

  // Count inter-rank boundary edges (right & down neighbors)
  const rankGrid = Array.from({ length: 8 }, (_, y) =>
    Array.from({ length: 8 }, (__, x) => cells[y * 8 + x].rank)
  );
  let cutEdges = 0;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      if (x < 7 && rankGrid[y][x] !== rankGrid[y][x + 1]) cutEdges++;
      if (y < 7 && rankGrid[y][x] !== rankGrid[y + 1][x]) cutEdges++;
    }
  }

  useGSAP(
    () => {
      if (reducedMotion || !visualRef.current) return;
      gsap.fromTo(
        visualRef.current.querySelectorAll('.pgas-anim'),
        { opacity: 0.72, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { dependencies: [presetId, step, useRemoteFlush, asyncProgressOn, sfcMode, hotWeight, traceMemoOn, ibgdaCoalesced, reducedMotion] }
  );

  function selectPreset(id: PresetId) {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'rma-consistency') {
      setUseRemoteFlush(false);
      setAsyncProgressOn(true);
    } else if (id === 'nvshmem-doorbell') {
      setTaskUs(120);
      setSchedUs(15);
      setTraceMemoOn(true);
      setIbgdaCoalesced(true);
    } else if (id === 'sfc-amr-balance') {
      setSfcMode('hilbert');
      setHotWeight(4);
    }
  }

  const showVerdict = step === 3;
  const effectiveCorrect =
    presetId === 'custom-sandbox'
      ? healthyRuntime
        ? 'a'
        : 'b'
      : preset.correctOptionId;
  const predictionMatched = prediction !== null && prediction === effectiveCorrect;

  const rmaSafe = useRemoteFlush && asyncProgressOn;
  const bannerClass = showVerdict
    ? (activeMode === 'rma' && !rmaSafe) || (presetId === 'custom-sandbox' && !healthyRuntime)
      ? 'lab-banner--danger'
      : 'lab-banner--ok'
    : 'lab-banner';

  const RANK_COLORS = ['var(--accent)', 'var(--ok)', 'var(--warn)', 'var(--purple)'];
  const RANK_SOFT = ['var(--accent-soft)', 'var(--ok-soft)', 'var(--warn-soft)', 'var(--purple-soft)'];

  return (
    <CustomLab
      title="PGAS, One-Sided RMA & Task-Based Dataflow Lab"
      badge="POE + AMR Simulator"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">{step + 1} / 4</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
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
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div className="lab-card" ref={visualRef}>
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

        {/* POE Box */}
        <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
            <HelpCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <strong style={{ fontSize: '0.84rem', color: 'var(--text)' }}>{preset.title}</strong>
          </div>
          <p style={{ margin: '0 0 0.55rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            {preset.question}
          </p>
          <div className="lab-grid-2">
            {preset.options.map((opt) => {
              const isChosen = prediction === opt.id;
              const isRight = opt.id === effectiveCorrect;
              let bg = 'var(--bg-subtle)';
              let border = 'var(--border)';
              if (showVerdict) {
                if (isRight) {
                  bg = 'var(--ok-soft)';
                  border = 'var(--ok)';
                } else if (isChosen) {
                  bg = 'var(--danger-soft)';
                  border = 'var(--danger)';
                }
              } else if (isChosen) {
                bg = 'var(--accent-soft)';
                border = 'var(--accent)';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPrediction(opt.id)}
                  style={{
                    textAlign: 'left',
                    padding: '0.48rem 0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    border: `1.5px solid ${border}`,
                    background: bg,
                    color: 'var(--text)',
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    minWidth: 0,
                  }}
                >
                  <strong className="mono" style={{ marginRight: '0.4rem' }}>
                    {opt.id.toUpperCase()}.
                  </strong>
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mode Controls */}
        {activeMode === 'rma' && (
          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">RMA Completion Primitive</div>
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${!useRemoteFlush ? 'active' : ''}`}
                  onClick={() => setUseRemoteFlush(false)}
                >
                  MPI_Win_flush_local only (RACE!)
                </button>
                <button
                  type="button"
                  className={`step-pill ${useRemoteFlush ? 'active' : ''}`}
                  onClick={() => setUseRemoteFlush(true)}
                >
                  MPI_Win_flush + Unlock (SAFE)
                </button>
              </div>
            </div>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Target Progress Engine</div>
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${asyncProgressOn ? 'active' : ''}`}
                  onClick={() => setAsyncProgressOn(true)}
                >
                  RDMA / MPICH_ASYNC_PROGRESS=1
                </button>
                <button
                  type="button"
                  className={`step-pill ${!asyncProgressOn ? 'active' : ''}`}
                  onClick={() => setAsyncProgressOn(false)}
                >
                  Disabled (Target Busy Compute Stall)
                </button>
              </div>
            </div>
          </div>
        )}

        {activeMode === 'nvshmem' && (
          <div className="panel-box">
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Task Granularity (μs), Trace Memoization &amp; GPU-Initiated Transport
            </div>
            <div className="lab-grid-3">
              <label className="slider-control">
                <div className="kv-row">
                  <span>Leaf Task Compute</span>
                  <span className="mono">{taskUs} μs</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={400}
                  step={10}
                  value={taskUs}
                  onChange={(e) => setTaskUs(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Unmemoized DAG Overhead</span>
                  <span className="mono">{schedUs} μs</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={40}
                  step={2}
                  value={schedUs}
                  onChange={(e) => setSchedUs(Number(e.target.value))}
                />
              </label>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div className="step-pills">
                  <button
                    type="button"
                    className={`step-pill ${traceMemoOn ? 'active' : ''}`}
                    onClick={() => setTraceMemoOn((v) => !v)}
                  >
                    Legion Trace: {traceMemoOn ? 'ON (~1.5μs)' : 'OFF'}
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${ibgdaCoalesced ? 'active' : ''}`}
                    onClick={() => setIbgdaCoalesced((v) => !v)}
                  >
                    {ibgdaCoalesced ? 'Warp IBGDA' : 'CPU Proxy'}
                  </button>
                </div>
                <div className="mono" style={{ fontSize: '0.76rem', color: healthyRuntime ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                  Overhead: {overheadPct.toFixed(1)}% {healthyRuntime ? '(Healthy ≤10%)' : '(Overhead Cliff!)'}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeMode === 'sfc' && (
          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Partitioning Curve (8×8 AMR Grid, P = 4)</div>
              <div className="step-pills">
                {(
                  [
                    ['static-2d', 'Static 2D Grid'],
                    ['morton', 'Morton Z-Order'],
                    ['hilbert', 'Hilbert Curve'],
                  ] as [SfcMode, string][]
                ).map(([m, label]) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-pill ${sfcMode === m ? 'active' : ''}`}
                    onClick={() => setSfcMode(m)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Shockwave Corner Refinement Weight</div>
              <label className="slider-control">
                <div className="kv-row">
                  <span>Refined cell cost: {hotWeight}×</span>
                  <span className="mono" style={{ fontWeight: 700, color: imbalance <= 1.25 ? 'var(--ok)' : 'var(--danger)' }}>
                    Imbalance: {imbalance.toFixed(2)}× · Cuts: {cutEdges} edges
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={1}
                  value={hotWeight}
                  onChange={(e) => setHotWeight(Number(e.target.value))}
                />
              </label>
            </div>
          </div>
        )}

        {/* Visualization Canvas */}
        <div className="panel-box" style={{ padding: '0.75rem' }}>
          {activeMode === 'rma' && (
            <svg
              viewBox="0 0 820 198"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="MPI-3 RMA timeline comparing local flush versus remote flush and async progress engine visibility"
            >
              <text x="18" y="24" fontSize="10.4" fontWeight="700" fill="var(--text)">
                MPI-3 Passive-Target RMA Timeline (Origin Rank 0 → Target Rank 1 Window)
              </text>

              {/* Origin timeline */}
              <text x="18" y="64" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                Rank 0 (Origin)
              </text>
              <line x1="125" y1="60" x2="795" y2="60" stroke="var(--border-strong)" strokeWidth="1.5" />

              <rect x="135" y="45" width="98" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
              <text x="184" y="63" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                Win_lock(1)
              </text>

              <rect x="242" y="45" width="108" height="28" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
              <text x="296" y="63" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                MPI_Put(buf)
              </text>

              <rect
                x="359"
                y="45"
                width="148"
                height="28"
                rx="4"
                fill={useRemoteFlush ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                stroke={useRemoteFlush ? 'var(--ok)' : 'var(--danger)'}
              />
              <text
                x="433"
                y="63"
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={useRemoteFlush ? 'var(--ok)' : 'var(--danger)'}
              >
                {useRemoteFlush ? 'Win_flush(1) + Unlock' : 'Win_flush_local ONLY!'}
              </text>

              {/* Fabric arrow */}
              <path
                d="M 296 73 L 526 116"
                fill="none"
                stroke={rmaSafe ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2"
                strokeDasharray={useRemoteFlush ? undefined : '4 3'}
              />
              <text x="392" y="101" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {asyncProgressOn ? 'RDMA NIC async write' : 'Stuck waiting for Rank 1 MPI call!'}
              </text>

              {/* Target timeline */}
              <text x="18" y="134" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                Rank 1 (Target)
              </text>
              <line x1="125" y1="130" x2="795" y2="130" stroke="var(--border-strong)" strokeWidth="1.5" />

              <rect
                x="250"
                y="115"
                width="160"
                height="28"
                rx="4"
                fill={asyncProgressOn ? 'var(--bg-subtle)' : 'var(--danger-soft)'}
                stroke={asyncProgressOn ? 'var(--border)' : 'var(--danger)'}
              />
              <text
                x="330"
                y="133"
                textAnchor="middle"
                fontSize="7.9"
                fontFamily="var(--font-mono)"
                fill={asyncProgressOn ? 'var(--text-secondary)' : 'var(--danger)'}
              >
                {asyncProgressOn ? 'Compute (Zero MPI calls)' : 'Busy Compute (Progress STALL!)'}
              </text>

              <rect
                x="520"
                y="115"
                width="260"
                height="28"
                rx="4"
                fill={rmaSafe ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                stroke={rmaSafe ? 'var(--ok)' : 'var(--danger)'}
              />
              <text
                x="650"
                y="133"
                textAnchor="middle"
                fontSize="8.1"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={rmaSafe ? 'var(--ok)' : 'var(--danger)'}
              >
                {rmaSafe
                  ? 'Target Window Read: CONSISTENT!'
                  : !useRemoteFlush
                  ? 'Target Read: TORN / STALE RACE!'
                  : 'Target Read: STALLED (No Async Progress)'}
              </text>

              <text x="410" y="176" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={rmaSafe ? 'var(--ok)' : 'var(--danger)'}>
                {rmaSafe
                  ? 'Invariant satisfied: Win_flush ensures remote DRAM visibility; hardware RDMA advances without Rank 1 polling.'
                  : 'Violation detected: flip both toggles above to see how Win_flush + Async Progress restore safety.'}
              </text>
            </svg>
          )}

          {activeMode === 'nvshmem' && (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Per-Step Breakdown (μs): {ibgdaCoalesced ? 'NVSHMEM Warp IBGDA' : 'CPU-MPI Proxy Launch'}
                </div>
                {[
                  { label: 'Leaf Task Compute', us: taskUs, color: 'var(--accent)' },
                  {
                    label: traceMemoOn ? 'Legion Trace Replay' : 'DAG Region Analysis (Unmemoized)',
                    us: effectiveSchedUs,
                    color: effectiveSchedUs > 8 ? 'var(--danger)' : 'var(--ok)',
                  },
                  {
                    label: ibgdaCoalesced ? 'Warp-Coalesced IBGDA Put+Signal' : 'CPU Sync + MPI + Kernel Relaunch',
                    us: commCostUs,
                    color: ibgdaCoalesced ? 'var(--ok)' : 'var(--warn)',
                  },
                ].map((bar) => {
                  const maxUs = Math.max(taskUs, effectiveSchedUs, commCostUs, 1);
                  return (
                    <div key={bar.label} style={{ marginBottom: '0.45rem' }} className="pgas-anim">
                      <div className="kv-row" style={{ fontSize: '0.76rem', marginBottom: '0.15rem' }}>
                        <span>{bar.label}</span>
                        <span className="mono" style={{ fontWeight: 700 }}>
                          {bar.us.toFixed(1)} μs
                        </span>
                      </div>
                      <div className="metric-track" style={{ height: 14 }}>
                        <div className="metric-fill" style={{ width: `${Math.max(4, (bar.us / maxUs) * 100)}%`, background: bar.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Doorbell &amp; Runtime Efficiency Summary
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Effective Sched / Task:</span>
                    <strong className="mono">{effectiveSchedUs.toFixed(1)} μs</strong>
                  </div>
                  <div className="kv-row">
                    <span>Doorbells (1,024-thread block):</span>
                    <strong className="mono" style={{ color: ibgdaCoalesced ? 'var(--ok)' : 'var(--warn)' }}>
                      {ibgdaCoalesced ? '32 warp WQEs (32× fewer)' : '1,024 or CPU proxy stall'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Total Step Latency:</span>
                    <strong className="mono">{totalUnitUs.toFixed(1)} μs</strong>
                  </div>
                  <div className="kv-row">
                    <span>Control / Launch Overhead:</span>
                    <strong className="mono" style={{ color: healthyRuntime ? 'var(--ok)' : 'var(--danger)' }}>
                      {overheadPct.toFixed(1)}%
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeMode === 'sfc' && (
            <svg
              viewBox="0 0 820 220"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="8x8 adaptive mesh grid comparing Static 2D, Morton Z-order, and Hilbert space-filling curve partitioning across 4 ranks"
            >
              <text x="18" y="22" fontSize="10.4" fontWeight="700" fill="var(--text)">
                8×8 AMR Mesh ({sfcMode.toUpperCase()}): Bottom-Right 4×4 Cells Have {hotWeight}× Work Weight
              </text>

              {cells.map((c) => {
                const px = 22 + c.x * 24;
                const py = 34 + c.y * 22;
                const isHot = c.w > 1;
                return (
                  <g key={`amr-${c.x}-${c.y}`} className="pgas-anim">
                    <rect
                      x={px}
                      y={py}
                      width="22"
                      height="20"
                      rx="3"
                      fill={RANK_SOFT[c.rank]}
                      stroke={isHot ? RANK_COLORS[c.rank] : 'var(--border)'}
                      strokeWidth={isHot ? 1.8 : 0.9}
                    />
                    <text
                      x={px + 11}
                      y={py + 13}
                      textAnchor="middle"
                      fontSize="7.4"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={RANK_COLORS[c.rank]}
                    >
                      {isHot ? `${c.w}x` : `P${c.rank}`}
                    </text>
                  </g>
                );
              })}

              {/* Right Metrics Panel */}
              <rect x="234" y="34" width="570" height="176" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="252" y="56" fontSize="10" fontWeight="700" fill="var(--text)">
                Per-Rank AMR Work Balance &amp; Inter-Rank Halo Boundary Cuts
              </text>

              {rankLoads.map((load, r) => {
                const by = 70 + r * 26;
                const pct = Math.max(4, (load / Math.max(totalWork * 0.65, 1)) * 260);
                return (
                  <g key={`rload-${r}`} className="pgas-anim">
                    <text x="252" y={by + 12} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={RANK_COLORS[r]}>
                      Rank P{r}
                    </text>
                    <rect x="310" y={by} width="260" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                    <rect x="310" y={by} width={Math.min(260, pct)} height="16" rx="4" fill={RANK_COLORS[r]} />
                    <text x="582" y={by + 12} fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
                      {load} units (ideal {avgLoad.toFixed(0)})
                    </text>
                  </g>
                );
              })}

              <text x="252" y="192" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={imbalance <= 1.25 ? 'var(--ok)' : 'var(--danger)'}>
                Max/Avg Imbalance: {imbalance.toFixed(2)}× · Cross-Rank Halo Cuts: {cutEdges} edges ({sfcMode === 'hilbert' ? 'minimal surface!' : sfcMode === 'morton' ? 'Z-jumps add extra cuts' : 'severe hot-corner skew!'})
              </text>
            </svg>
          )}
        </div>

        {/* Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict ? (
              (activeMode === 'rma' && !rmaSafe) || (presetId === 'custom-sandbox' && !healthyRuntime) ? (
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
                      [{predictionMatched ? 'Prediction matched!' : 'Prediction differed — inspect step 2 above'}]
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
