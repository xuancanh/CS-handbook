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

type PresetId = 'layout-balance' | 'summa-vs-25d' | 'lookahead-panel' | 'custom-sandbox';
type LabMode = 'layout' | 'comm25d' | 'lookahead';
type MatrixLayout = '1d-row' | '2d-block' | '2d-cyclic';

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
  'layout-balance': {
    id: 'layout-balance',
    shortLabel: '1. 1D vs 2D Block-Cyclic',
    title: 'Trailing-Matrix Active Workers & Fabric Traffic (8×8 Tiles, P = 4 Ranks)',
    mode: 'layout',
    question:
      'During LU/Cholesky factorization at step k = 4 (half the matrix already factored), how many of P = 4 ranks stay active under 1D Row-Split vs. 2D Block vs. 2D Block-Cyclic?',
    options: [
      { id: 'a', label: 'All three layouts keep 4/4 ranks active because LU touches every row' },
      {
        id: 'b',
        label: '1D Row-Split drops to 2/4 active ranks and 2D Block drops to 1/4, while 2D Block-Cyclic keeps 4/4 active AND cuts GEMM communication by √P',
      },
      { id: 'c', label: '2D Block keeps 4/4 active while 2D Block-Cyclic drops to 1/4' },
      { id: 'd', label: '1D Row-Split moves O(N² / √P) words per rank while 2D moves O(N²)' },
    ],
    correctOptionId: 'b',
    stepSummaries: [
      'Step 0 (Full 8×8 Matrix): all 4 ranks own active tiles in 1D Row-Split, 2D Contiguous Block, and 2D Block-Cyclic (NB = 1 tile).',
      'Factorization Progresses (k = 4): rows/cols 0..3 are finished. In 1D Row-Split, Ranks 0–1 go permanently idle (50% utilization). In 2D Contiguous Block, Ranks 0, 1, and 2 are ALL idle—leaving only Rank 3 (25% utilization)!',
      '2D Block-Cyclic Wrap: cyclic assignment (p = ⌊i/NB⌋ mod 2, q = ⌊j/NB⌋ mod 2) interleaves all 4 ranks across the remaining bottom-right 4×4 trailing submatrix—keeping 4/4 ranks active!',
      'Verdict: 2D Block-Cyclic combines the O(N²/√P) communication reduction of a 2D processor grid with near-perfect cyclic load balance across shrinking trailing updates.',
    ],
    verdictSummary:
      '2D Contiguous Block collapses to 1/4 active workers by step k = N/2; 2D Block-Cyclic maintains 4/4 active workers and retains the O(N²/√P) 2D communication bound.',
  },
  'summa-vs-25d': {
    id: 'summa-vs-25d',
    shortLabel: '2. 2D SUMMA vs 2.5D',
    title: 'Ballard–Demmel Lower Bound & 2.5D Replication (N = 131,072, P = 64 GPUs)',
    mode: 'comm25d',
    question:
      'You have P = 64 GPUs (80 GiB HBM each) multiplying FP64 matrices (A, B, C ≈ 128 GiB each, 384 GiB total). Setting 2.5D replication c = 4 raises total matrix footprint to ~1.15 TiB across 5.12 TiB cluster HBM. What happens to inter-node bandwidth?',
    options: [
      { id: 'a', label: 'Bandwidth increases 4× because c = 4 copies send 4× more bytes' },
      { id: 'b', label: 'Bandwidth stays unchanged because 2D SUMMA already hits the 3D lower bound' },
      {
        id: 'c',
        label: 'Per-rank inter-node traffic drops by √c = 2× (from 2·N²/√P to 2·N²/√(cP) plus C AllReduce), saturating the Ballard–Demmel Ω(N³/(P√M)) bound',
      },
      { id: 'd', label: 'HBM capacity drops to 1/4 per GPU, causing an out-of-memory crash' },
    ],
    correctOptionId: 'c',
    stepSummaries: [
      'Baseline 2D SUMMA (c = 1, 8×8 grid): minimum memory per rank (≈ 6 GiB/GPU). Each rank receives row/col panels of total size 2·N²/√P ≈ 32 GiB across the 8×8 grid.',
      '2.5D Processor Grid (p×p×c = 4×4×4): A and B are replicated across c = 4 layers (using c× extra HBM for inputs), shrinking each layer to a 4×4 grid with only 1/4 of the K-depth!',
      'Lower-Bound Convergence: per-rank SUMMA broadcast drops by 1/√c = 0.5× (to 16 GiB/rank, plus a small N²/p² = 8 GiB reduction along the c=4 fiber—total ~24 GiB vs 32 GiB, and at larger P/c approaches √c× speedup!).',
      'Verdict: 2.5D trades surplus HBM/DRAM capacity (c× memory) for √c× fewer transferred words and c^(3/2)× fewer latency messages—trading space for interconnect speed.',
    ],
    verdictSummary:
      'Replicating operands c× across a p×p×c grid reduces per-rank SUMMA communication by √c while matching the Ballard–Demmel Ω(N³/(P√M)) lower bound.',
  },
  'lookahead-panel': {
    id: 'lookahead-panel',
    shortLabel: '3. Panel Look-Ahead LU',
    title: 'Critical-Path Panel Stalls vs. Pipelined Look-Ahead Depth (d = 1)',
    mode: 'lookahead',
    question:
      'In a 2D LU factorization on a 4×4 grid, factoring one panel takes T_panel = 2.0 ms on 1 process column (3 columns idle) and updating the trailing matrix takes T_gemm = 6.0 ms across all 4 columns. What step speedup does look-ahead depth d = 1 deliver?',
    options: [
      { id: 'a', label: 'No speedup: panel k+1 mathematically depends on ALL of trailing GEMM k' },
      {
        id: 'b',
        label: 'Panel k+1 only depends on column k+1 of trailing GEMM k; pipelining it concurrently with the remaining trailing GEMM hides nearly the entire 2.0 ms panel stall (8.0 ms → 6.5 ms)',
      },
      { id: 'c', label: 'Look-ahead eliminates pivot exchanges, cutting FLOPs by 50%' },
      { id: 'd', label: 'Step time increases to 10.0 ms due to extra MPI_Bcast calls' },
    ],
    correctOptionId: 'b',
    stepSummaries: [
      'Lockstep Baseline: Column k factors Panel k (2.0 ms while 3 columns sit idle!), broadcasts L/U panels, then all 4 columns run Trailing GEMM (6.0 ms). Total per-step critical path = 8.0 ms.',
      'Critical-Path Dependency Check: Column k+1 only needs its OWN slice of Trailing GEMM k (≈ 1.5 ms) before it can start factoring Panel k+1!',
      'Look-Ahead Depth d = 1: Column k+1 updates its local slice first (0.5 ms priority update), immediately runs Panel k+1 (2.0 ms) IN PARALLEL while Columns k+2..k+3 finish their 6.0 ms Trailing GEMM!',
      'Verdict: Overlapping Panel k+1 behind Step-k Trailing GEMM removes the exposed 2.0 ms critical-path stall, collapsing step latency from 8.0 ms down to ~6.5 ms (~1.23× step speedup).',
    ],
    verdictSummary:
      'Because Panel k+1 only depends on Column k+1 of the trailing update, high-priority look-ahead hides panel factorization and pivot barriers inside the remaining columns’ GEMM.',
  },
  'custom-sandbox': {
    id: 'custom-sandbox',
    shortLabel: '4. HBM vs Fabric Sizing',
    title: 'Interactive Sizing Sandbox: N × N Dense Factorization on P GPUs',
    mode: 'comm25d',
    question:
      'Adjust matrix dimension N, GPU count P, 2.5D replication c, HBM capacity, and fabric bandwidth below. Predict whether your chosen c fits in HBM and whether the step is compute-bound or interconnect-bound.',
    options: [
      { id: 'a', label: 'Configuration fits in HBM and stays Compute-Bound (>70% Tensor Core efficiency)' },
      { id: 'b', label: 'Configuration either overflows HBM (OOM) or becomes Interconnect-Bound' },
    ],
    correctOptionId: 'a',
    stepSummaries: [
      'Inspect problem inputs: matrix N × N in FP64 (8 B/elem), cluster size P GPUs, 2.5D depth c, per-GPU HBM GiB, and unidirectional fabric bandwidth (GB/s).',
      'Memory Capacity Check: each rank stores c·(3·N²·8 / P) bytes for replicated A, B, and partial C (plus 15% workspace). If per-GPU memory exceeds HBM capacity, c must be lowered!',
      'Roofline / Communication Balance: compare local DGEMM compute time T_comp = (2N³/P) / Peak_TFLOPS against 2.5D inter-node transfer time T_comm.',
      'Verdict: Ideal Staff sizing picks the largest feasible power-of-two c ≤ P^(1/3) that fits cleanly inside ≤80% HBM while keeping T_comm ≤ T_comp.',
    ],
    verdictSummary:
      '2.5D sizing balances HBM footprint (scales linearly with c) against fabric transfer time (drops as 1/√c); never exceed ~80% HBM headroom for LU/QR workspace.',
  },
};

const STEP_LABELS = ['Step 0 · Setup', 'Step 1 · Trace', 'Step 2 · Mechanism', 'Step 3 · Verdict'];

export function DenseLinAlgCommLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('layout-balance');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Interactive controls
  const [layoutMode, setLayoutMode] = useState<MatrixLayout>('2d-cyclic');
  const [factStepK, setFactStepK] = useState(4); // 0..6 on 8x8 tile grid

  const [matN, setMatN] = useState(131072);
  const [numGpus, setNumGpus] = useState(64);
  const [repC, setRepC] = useState(4);
  const [hbmGiB, setHbmGiB] = useState(80);
  const [fabricGBps, setFabricGBps] = useState(50);

  const [lookaheadOn, setLookaheadOn] = useState(true);

  const visualRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  const activeMode: LabMode =
    presetId === 'custom-sandbox' ? 'comm25d' : preset.mode;

  // Derived 2.5D / HBM Sizing Math (FP64, H100-class 34 TFLOPS FP64 Tensor Core)
  const effectiveC = Math.min(repC, Math.max(1, Math.floor(Math.cbrt(numGpus))));
  const gridP2d = Math.sqrt(numGpus);
  const gridP25 = Math.sqrt(numGpus / effectiveC);
  const singleMatrixGiB = (matN * matN * 8) / (1024 ** 3);
  const perGpuMem2DGiB = (3 * singleMatrixGiB) / numGpus * 1.15;
  const perGpuMem25DGiB = ((2 * effectiveC + 1) * singleMatrixGiB) / numGpus * 1.15;
  const fitsHbm = perGpuMem25DGiB <= hbmGiB * 0.9;

  // Communication volume per rank (bytes) for one GEMM / trailing step
  const bytes2DSummaPerRank = (2 * matN * matN * 8) / gridP2d;
  const bytes25DPerRank =
    (2 * matN * matN * 8) / Math.sqrt(effectiveC * numGpus) +
    (effectiveC > 1 ? (matN * matN * 8) / (gridP25 * gridP25) : 0);

  const comm2DSec = bytes2DSummaPerRank / (fabricGBps * 1e9);
  const comm25DSec = bytes25DPerRank / (fabricGBps * 1e9);
  // Compute time at 34 TFLOPS/GPU effective (85% peak = 28.9 TFLOPS)
  const compSec = (2 * Math.pow(matN, 3)) / (numGpus * 28.9e12);
  const isComputeBound = compSec >= comm25DSec;
  const effPct = (compSec / Math.max(compSec, comm25DSec)) * 100;

  useGSAP(
    () => {
      if (reducedMotion || !visualRef.current) return;
      gsap.fromTo(
        visualRef.current.querySelectorAll('.dla-anim'),
        { opacity: 0.72, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { dependencies: [presetId, step, layoutMode, factStepK, effectiveC, lookaheadOn, reducedMotion] }
  );

  function selectPreset(id: PresetId) {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'layout-balance') {
      setLayoutMode('2d-cyclic');
      setFactStepK(4);
    } else if (id === 'summa-vs-25d') {
      setMatN(131072);
      setNumGpus(64);
      setRepC(4);
      setHbmGiB(80);
      setFabricGBps(50);
    } else if (id === 'lookahead-panel') {
      setLookaheadOn(true);
    }
  }

  // Compute active worker counts for 8x8 tile grid at step factStepK across P=4 ranks
  function getTileOwner(r: number, c: number, mode: MatrixLayout): number {
    if (mode === '1d-row') return Math.floor(r / 2); // Ranks 0..3 own 2 rows each
    if (mode === '2d-block') {
      const pr = r < 4 ? 0 : 1;
      const pc = c < 4 ? 0 : 1;
      return pr * 2 + pc;
    }
    // 2D Block-Cyclic NB=1 tile
    return (r % 2) * 2 + (c % 2);
  }

  const activeRanksSet = new Set<number>();
  for (let r = factStepK; r < 8; r++) {
    for (let c = factStepK; c < 8; c++) {
      activeRanksSet.add(getTileOwner(r, c, layoutMode));
    }
  }

  const showVerdict = step === 3;
  const effectiveCorrect =
    presetId === 'custom-sandbox'
      ? fitsHbm && isComputeBound
        ? 'a'
        : 'b'
      : preset.correctOptionId;
  const predictionMatched = prediction !== null && prediction === effectiveCorrect;

  const bannerClass = showVerdict
    ? presetId === 'custom-sandbox' && !fitsHbm
      ? 'lab-banner--danger'
      : 'lab-banner--ok'
    : 'lab-banner';

  const RANK_COLORS = [
    'var(--accent)',
    'var(--ok)',
    'var(--warn)',
    'var(--purple)',
  ];
  const RANK_SOFT = [
    'var(--accent-soft)',
    'var(--ok-soft)',
    'var(--warn-soft)',
    'var(--purple-soft)',
  ];

  return (
    <CustomLab
      title="Dense Linear Algebra Lab: 2D Block-Cyclic, 2.5D Bounds & Look-Ahead LU"
      badge="POE + Sizing"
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
          <span className="slide-counter">
            {step + 1} / 4
          </span>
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
            title="Reset lab step"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div className="lab-card" ref={visualRef}>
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

        {/* POE Prediction Box */}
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
        {activeMode === 'layout' && (
          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Partitioning Strategy (P = 4 Ranks)</div>
              <div className="step-pills">
                {(
                  [
                    ['1d-row', '1D Row-Split'],
                    ['2d-block', '2D Block'],
                    ['2d-cyclic', '2D Block-Cyclic'],
                  ] as [MatrixLayout, string][]
                ).map(([m, label]) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-pill ${layoutMode === m ? 'active' : ''}`}
                    onClick={() => setLayoutMode(m)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Factorization Step k (Active Trailing Matrix)</div>
              <label className="slider-control">
                <div className="kv-row">
                  <span>Eliminated prefix k = {factStepK} / 8</span>
                  <span className="mono" style={{ fontWeight: 700, color: activeRanksSet.size === 4 ? 'var(--ok)' : 'var(--danger)' }}>
                    Active Ranks: {activeRanksSet.size} / 4
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={6}
                  step={1}
                  value={factStepK}
                  onChange={(e) => setFactStepK(Number(e.target.value))}
                />
              </label>
            </div>
          </div>
        )}

        {activeMode === 'comm25d' && (
          <div className="panel-box">
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Cluster &amp; Matrix Parameters (FP64 · H100-class 28.9 TFLOPS effective/GPU)
            </div>
            <div className="lab-grid-3">
              <label className="slider-control">
                <div className="kv-row">
                  <span>Matrix N</span>
                  <span className="mono">{(matN / 1024).toFixed(0)}k × {(matN / 1024).toFixed(0)}k</span>
                </div>
                <input
                  type="range"
                  min={32768}
                  max={262144}
                  step={32768}
                  value={matN}
                  onChange={(e) => setMatN(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>GPUs P</span>
                  <span className="mono">{numGpus} GPUs</span>
                </div>
                <input
                  type="range"
                  min={16}
                  max={256}
                  step={16}
                  value={numGpus}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    // Snap to nearest perfect square 16, 64, 144, 256 for clean 2D grid
                    const snaps = [16, 64, 256];
                    const best = snaps.reduce((a, b) =>
                      Math.abs(b - val) < Math.abs(a - val) ? b : a
                    );
                    setNumGpus(best);
                  }}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>2.5D Depth c</span>
                  <span className="mono">c = {effectiveC} (max {Math.floor(Math.cbrt(numGpus))})</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={Math.max(1, Math.floor(Math.cbrt(numGpus)))}
                  step={1}
                  value={effectiveC}
                  onChange={(e) => setRepC(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>HBM / GPU</span>
                  <span className="mono">{hbmGiB} GiB</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={192}
                  step={16}
                  value={hbmGiB}
                  onChange={(e) => setHbmGiB(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Fabric BW / GPU</span>
                  <span className="mono">{fabricGBps} GB/s</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={400}
                  step={25}
                  value={fabricGBps}
                  onChange={(e) => setFabricGBps(Number(e.target.value))}
                />
              </label>

              <div className="kv-list" style={{ justifyContent: 'center' }}>
                <div className="kv-row">
                  <span>Per-GPU HBM:</span>
                  <strong className="mono" style={{ color: fitsHbm ? 'var(--ok)' : 'var(--danger)' }}>
                    {perGpuMem25DGiB.toFixed(1)} / {hbmGiB} GiB {fitsHbm ? '✓' : '(OOM!)'}
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Regime:</span>
                  <strong className="mono" style={{ color: isComputeBound ? 'var(--ok)' : 'var(--warn)' }}>
                    {isComputeBound ? 'Compute-Bound' : 'Fabric-Bound'} ({effPct.toFixed(0)}%)
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeMode === 'lookahead' && (
          <div className="panel-box">
            <div className="panel-box-title">LU Pipeline Schedule Mode (4×4 Process Grid)</div>
            <div className="step-pills">
              <button
                type="button"
                className={`step-pill ${!lookaheadOn ? 'active' : ''}`}
                onClick={() => setLookaheadOn(false)}
              >
                Lockstep (Depth d = 0 · Stalls on Panel)
              </button>
              <button
                type="button"
                className={`step-pill ${lookaheadOn ? 'active' : ''}`}
                onClick={() => setLookaheadOn(true)}
              >
                Look-Ahead (Depth d = 1 · Overlaps Next Panel)
              </button>
            </div>
          </div>
        )}

        {/* Visualization Canvas */}
        <div className="panel-box" style={{ padding: '0.75rem' }}>
          {activeMode === 'layout' && (
            <svg
              viewBox="0 0 820 220"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="8x8 tile matrix showing active vs finished tiles across 4 ranks under 1D, 2D Block, and 2D Block-Cyclic distributions"
            >
              <text x="20" y="24" fontSize="10.5" fontWeight="700" fill="var(--text)">
                8×8 Matrix Tiles at Step k = {factStepK} ({layoutMode.toUpperCase()})
              </text>
              <text x="20" y="40" fontSize="8.6" fill="var(--text-muted)">
                Dimmed tiles = already factored; highlighted tiles = active trailing update
              </text>

              {Array.from({ length: 8 }).map((_, r) =>
                Array.from({ length: 8 }).map((__, c) => {
                  const owner = getTileOwner(r, c, layoutMode);
                  const active = r >= factStepK && c >= factStepK;
                  const x = 22 + c * 22;
                  const y = 50 + r * 20;
                  return (
                    <g key={`tile-${r}-${c}`} className="dla-anim">
                      <rect
                        x={x}
                        y={y}
                        width="19"
                        height="17"
                        rx="3"
                        fill={active ? RANK_SOFT[owner] : 'var(--bg-subtle)'}
                        stroke={active ? RANK_COLORS[owner] : 'var(--border)'}
                        strokeWidth={active ? 1.4 : 0.8}
                        opacity={active ? 1 : 0.42}
                      />
                      <text
                        x={x + 9.5}
                        y={y + 11.5}
                        textAnchor="middle"
                        fontSize="7.6"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={active ? RANK_COLORS[owner] : 'var(--text-faint)'}
                      >
                        P{owner}
                      </text>
                    </g>
                  );
                })
              )}

              {/* Right-side Metrics Breakdown */}
              <rect x="228" y="46" width="574" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="246" y="68" fontSize="10" fontWeight="700" fill="var(--text)">
                Per-Rank Active Tile Count &amp; Asymptotic Communication
              </text>

              {[0, 1, 2, 3].map((p) => {
                let count = 0;
                for (let r = factStepK; r < 8; r++) {
                  for (let c = factStepK; c < 8; c++) {
                    if (getTileOwner(r, c, layoutMode) === p) count++;
                  }
                }
                const bx = 246;
                const by = 84 + p * 26;
                const barW = Math.max(4, (count / 16) * 240);
                return (
                  <g key={`bar-${p}`} className="dla-anim">
                    <text x={bx} y={by + 12} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={RANK_COLORS[p]}>
                      Rank P{p}
                    </text>
                    <rect x={bx + 62} y={by} width="240" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                    <rect x={bx + 62} y={by} width={count === 0 ? 0 : barW} height="16" rx="4" fill={RANK_COLORS[p]} />
                    <text x={bx + 314} y={by + 12} fontSize="8.4" fontFamily="var(--font-mono)" fill={count === 0 ? 'var(--danger)' : 'var(--text)'}>
                      {count} active tiles {count === 0 ? '(IDLE!)' : ''}
                    </text>
                  </g>
                );
              })}

              <text x="246" y="198" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={layoutMode === '2d-cyclic' ? 'var(--ok)' : 'var(--warn)'}>
                {layoutMode === '1d-row'
                  ? '1D Comm/rank = O(N²) words (no √P scaling) · Load balance collapses'
                  : layoutMode === '2d-block'
                  ? '2D Block Comm/rank = O(N²/√P) · BUT 75% of cluster idles by k = N/2!'
                  : '2D Block-Cyclic Comm/rank = O(N²/√P) · 4/4 ranks stay balanced to the end'}
              </text>
            </svg>
          )}

          {activeMode === 'comm25d' && (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                <div className="panel-box-title">2D SUMMA (c = 1) vs. 2.5D (c = {effectiveC})</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Processor Grid:</span>
                    <strong className="mono">
                      {Math.round(gridP2d)}×{Math.round(gridP2d)} vs. {gridP25.toFixed(1)}×{gridP25.toFixed(1)}×{effectiveC}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>2D SUMMA HBM / GPU:</span>
                    <strong className="mono">{perGpuMem2DGiB.toFixed(1)} GiB</strong>
                  </div>
                  <div className="kv-row">
                    <span>2.5D HBM / GPU:</span>
                    <strong className="mono" style={{ color: fitsHbm ? 'var(--ok)' : 'var(--danger)' }}>
                      {perGpuMem25DGiB.toFixed(1)} GiB ({((perGpuMem25DGiB / hbmGiB) * 100).toFixed(0)}%)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>2D Fabric Bytes / Rank:</span>
                    <strong className="mono">{(bytes2DSummaPerRank / 1024 ** 3).toFixed(2)} GiB</strong>
                  </div>
                  <div className="kv-row">
                    <span>2.5D Fabric Bytes / Rank:</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>
                      {(bytes25DPerRank / 1024 ** 3).toFixed(2)} GiB
                    </strong>
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                <div className="panel-box-title">Compute vs. Interconnect Time (1 GEMM)</div>
                {[
                  {
                    label: 'Compute (FP64 Tensor)',
                    sec: compSec,
                    color: 'var(--accent)',
                  },
                  {
                    label: '2D SUMMA Transfer',
                    sec: comm2DSec,
                    color: 'var(--warn)',
                  },
                  {
                    label: `2.5D Transfer (c=${effectiveC})`,
                    sec: comm25DSec,
                    color: 'var(--ok)',
                  },
                ].map((row) => {
                  const maxS = Math.max(compSec, comm2DSec, comm25DSec, 0.001);
                  const pct = Math.max(4, (row.sec / maxS) * 100);
                  return (
                    <div key={row.label} style={{ marginBottom: '0.45rem' }} className="dla-anim">
                      <div className="kv-row" style={{ fontSize: '0.77rem', marginBottom: '0.15rem' }}>
                        <span>{row.label}</span>
                        <span className="mono" style={{ fontWeight: 700 }}>
                          {row.sec.toFixed(3)} s
                        </span>
                      </div>
                      <div className="metric-track" style={{ height: 14 }}>
                        <div className="metric-fill" style={{ width: `${pct}%`, background: row.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeMode === 'lookahead' && (
            <svg
              viewBox="0 0 820 198"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Timeline comparing Lockstep LU panel stalls against Pipelined Look-Ahead LU hiding panel factorization behind trailing GEMM"
            >
              <text x="18" y="24" fontSize="10.4" fontWeight="700" fill="var(--text)">
                {lookaheadOn
                  ? 'Pipelined Look-Ahead (Depth d = 1): Panel k+1 Overlaps Trailing GEMM k (Total = 13.0 ms for 2 steps)'
                  : 'Naïve Lockstep LU (Depth d = 0): 3 Columns Idle During Every Panel (Total = 16.0 ms for 2 steps)'}
              </text>

              {[0, 1, 2, 3].map((col) => {
                const y = 44 + col * 34;
                return (
                  <g key={`col-${col}`}>
                    <text x="18" y={y + 17} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      Proc Col {col}
                    </text>

                    {!lookaheadOn ? (
                      <>
                        {/* Lockstep Step k */}
                        {col === 0 ? (
                          <rect x="104" y={y} width="110" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
                        ) : (
                          <rect x="104" y={y} width="110" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 2" />
                        )}
                        <text x="159" y={y + 15} textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={col === 0 ? 'var(--warn)' : 'var(--text-faint)'}>
                          {col === 0 ? 'Panel k (2ms)' : 'IDLE STALL'}
                        </text>

                        <rect x="220" y={y} width="260" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
                        <text x="350" y={y + 15} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                          Trailing GEMM k (6.0 ms)
                        </text>

                        {/* Lockstep Step k+1 */}
                        {col === 1 ? (
                          <rect x="486" y={y} width="110" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
                        ) : (
                          <rect x="486" y={y} width="110" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 2" />
                        )}
                        <text x="541" y={y + 15} textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={col === 1 ? 'var(--warn)' : 'var(--text-faint)'}>
                          {col === 1 ? 'Panel k+1 (2ms)' : 'IDLE STALL'}
                        </text>

                        <rect x="602" y={y} width="198" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
                        <text x="701" y={y + 15} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                          Trailing GEMM k+1 (6.0 ms)
                        </text>
                      </>
                    ) : (
                      <>
                        {/* Lookahead Step k */}
                        {col === 0 ? (
                          <rect x="104" y={y} width="110" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
                        ) : (
                          <rect x="104" y={y} width="110" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 2" />
                        )}
                        <text x="159" y={y + 15} textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={col === 0 ? 'var(--warn)' : 'var(--text-faint)'}>
                          {col === 0 ? 'Panel k (2ms)' : 'Initial'}
                        </text>

                        {col === 1 ? (
                          <>
                            <rect x="220" y={y} width="70" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
                            <text x="255" y={y + 15} textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                              Prio Update
                            </text>
                            <rect x="294" y={y} width="110" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
                            <text x="349" y={y + 15} textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                              Panel k+1 (2ms)
                            </text>
                            <rect x="408" y={y} width="100" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
                            <text x="458" y={y + 15} textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                              Rest GEMM k
                            </text>
                          </>
                        ) : (
                          <>
                            <rect x="220" y={y} width="260" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
                            <text x="350" y={y + 15} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                              Trailing GEMM k (6.0 ms)
                            </text>
                          </>
                        )}

                        <rect x="514" y={y} width="220" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
                        <text x="624" y={y + 15} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                          Trailing GEMM k+1 starts early! (6.0 ms)
                        </text>
                      </>
                    )}
                  </g>
                );
              })}

              <text x="410" y="188" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={lookaheadOn ? 'var(--ok)' : 'var(--danger)'}>
                {lookaheadOn
                  ? 'Critical path hides Panel k+1 inside Trailing GEMM k → 1.23× step speedup!'
                  : 'Every panel stalls 75% of columns behind a global barrier → Toggle Look-Ahead above!'}
              </text>
            </svg>
          )}
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict ? (
              presetId === 'custom-sandbox' && !fitsHbm ? (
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
