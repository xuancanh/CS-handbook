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

type PresetId = 'numa-trap' | 'stencil-tiling' | 'spmv-skew' | 'custom-sandbox';
type SandboxMode = 'numa' | 'stencil' | 'spmv';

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
  'numa-trap': {
    id: 'numa-trap',
    shortLabel: '1. NUMA First-Touch',
    title: 'Dual-Socket Non-Uniform Memory Access (NUMA): Serial vs. Parallel First-Touch',
    mode: 'numa',
    question:
      'A 64-core server (32 cores/socket, 200 GB/s local DRAM per socket, 80 GB/s UPI link) initializes a 32 GiB array on Thread 0 before a 64-thread parallel loop. What limits total bandwidth?',
    options: [
      { id: 'full400', label: 'Reaches 400 GB/s (both memory controllers aggregate)' },
      { id: 'upi-wall', label: 'Caps near ~180–200 GB/s (Socket 0 pinned; Socket 1 chokes on UPI)' },
      { id: 'cache', label: 'L3 cache holds the 32 GiB array so DRAM is unused' },
      { id: 'os-auto', label: 'Linux malloc() splits virtual pages 50/50 automatically' },
    ],
    correctOptionId: 'upi-wall',
    stepSummaries: [
      'Inspect the dual-socket topology before stepping: virtual memory is allocated via malloc(), then Thread 0 on Socket 0 runs a serial memset/for-loop. Predict aggregate memory bandwidth.',
      'Linux First-Touch page-fault policy maps 100% of physical 4 KiB pages to Socket 0 DRAM because Thread 0 touched every page first. Node 1 holds 0% of the working set.',
      'When all 64 threads run the parallel compute loop, Socket 1 (32 cores) must fetch every cache line across the 80 GB/s UPI bridge, queuing behind Socket 0 traffic at IMC 0.',
      'Verdict: Serial first-touch caps a 400 GB/s dual-socket machine below ~200 GB/s. Parallel first-touch (matching the compute schedule with OMP_PROC_BIND=true) splits pages 50/50 for ~380+ GB/s.',
    ],
    verdictSummary:
      'Serial initialization pins 100% of pages on Node 0; parallel first-touch with pinned threads places 50% on Node 0 and 50% on Node 1, unlocking both Integrated Memory Controllers.',
  },
  'stencil-tiling': {
    id: 'stencil-tiling',
    shortLabel: '2. Stencil Cache Tiling',
    title: '2D 5-Point Stencil (4096 × 4096 float64): Row Streaming vs. Spatial Cache Blocking',
    mode: 'stencil',
    question:
      'For N = 4096 doubles (32 KiB per row) on a core with 512 KiB L2 cache, why does naive full-row sweeping trigger 3× DRAM reads per grid point while spatial tiling (Bx = 512, By = 32) drops it to ~1×?',
    options: [
      { id: 'fewer-flops', label: 'Tiling eliminates half the floating-point additions' },
      { id: 'row-evict', label: 'Unblocked 3-row window exceeds L1 and crowds L2, evicting row i−1 before row i+1' },
      { id: 'no-halo', label: 'Tiled stencils do not read halo boundary cells' },
      { id: 'simd-only', label: 'Tiling only helps when N is smaller than 64 elements' },
    ],
    correctOptionId: 'row-evict',
    stepSummaries: [
      'Inspect the 2D 5-point stencil sweep (reading rows i−1, i, i+1). With N = 4096 doubles (32 KiB/row), the 3-row active window is 96 KiB (> 32 KiB L1) and competes with output/prefetch lines.',
      'Compare working sets: naive row-sweeping (Bx = 4096) forces L1 eviction on every row and suffers DRAM streaming pressure across large 2D/3D grids, multiplying DRAM reads toward 3×.',
      'Apply spatial blocking (Bx = 512, By = 32): the 3-row slice within the tile is only 3 × 514 × 8 B ≈ 12.3 KiB, fitting cleanly inside the 32 KiB L1 cache while keeping wide 512-element HWPF streams!',
      'Verdict: Spatial tiling keeps row i−1 hot in L1/L2 until row i+1 reuses it, cutting DRAM read multiplier from ~3.0× down to ~1.04× (4% halo overhead) without tiny-tile cache-line waste.',
    ],
    verdictSummary:
      'A wide-X, bounded-Y tile (Bx = 512, By = 32) keeps the active 3-row stencil strip inside L1/L2 cache (~12–136 KiB) while preserving contiguous 64-byte hardware prefetch streams.',
  },
  'spmv-skew': {
    id: 'spmv-skew',
    shortLabel: '3. SpMV Skew & Merge',
    title: 'Sparse Matrix–Vector Multiply (SpMV): Power-Law Row Skew (M = 8, nnz = 28, P = 4)',
    mode: 'spmv',
    question:
      'Row 2 of an 8-row matrix is a hub with 18 non-zeros while the other 7 rows have 1–2 non-zeros (total nnz = 28). On P = 4 threads, how does Merge-Based SpMV eliminate the straggler?',
    options: [
      { id: 'pad-ell', label: 'Pads every row to length 18 like ELLPACK' },
      { id: 'drop-hub', label: 'Skips the hub row and estimates its dot product' },
      { id: 'merge-path', label: '2-path binary searches (M + nnz) = 36 items into exact 9-unit slices per thread' },
      { id: 'row-static', label: 'Assigns 2 rows per thread so Thread 1 finishes at the same time' },
    ],
    correctOptionId: 'merge-path',
    stepSummaries: [
      'Inspect the power-law Compressed Sparse Row (CSR) matrix: M = 8 rows, nnz = 28 non-zeros, and Row 2 alone holds 18 non-zeros (64% of all work!). Predict how 4 threads partition it.',
      'Row-Static CSR gives 2 rows/thread: Thread 1 receives Row 2 + Row 3 (19 non-zeros!) while Threads 0, 2, 3 get only 2–4 non-zeros—68% idle wait behind one straggler!',
      'Merge-Based SpMV treats row_ptr (8 transitions) + val/col_idx (28 non-zeros) as 36 logical work steps and runs a O(log M) MergePath binary search so each of the 4 threads executes exactly 9 steps.',
      'Verdict: Merge-Based SpMV balances work across all 4 threads (9 units each, max non-zeros/thread = 8 vs. 19) with zero ELLPACK padding bloat and deterministic split-row carry-out.',
    ],
    verdictSummary:
      'Row-static CSR suffers a 19-nnz straggler on Thread 1 (2.7× slower than ideal 7 nnz/thread). Merge-Based SpMV partitions M + nnz = 36 items into 4 exact 9-step slices across all threads.',
  },
  'custom-sandbox': {
    id: 'custom-sandbox',
    shortLabel: '4. Custom Sandbox',
    title: 'Interactive Sandbox: Tune NUMA Placement, Stencil Tile & SpMV Hub Skew',
    mode: 'numa',
    question:
      'Select a focus domain (NUMA / Stencil / SpMV) and sweep the hardware parameter below. Predict whether your chosen configuration stays bottlenecked or hits balanced efficiency.',
    options: [
      { id: 'bottlenecked', label: 'Bottlenecked (UPI saturation / cache spill / straggler skew)' },
      { id: 'balanced', label: 'Balanced / Cache-friendly (> 80% hardware efficiency)' },
    ],
    correctOptionId: 'balanced',
    stepSummaries: [
      'Tune Node-0 page placement %, Stencil tile width Bx, or SpMV hub-row nnz. Predict whether your operating point is bottlenecked or balanced.',
      'Observe the active hardware pressure: cross-socket UPI utilization, 3-row working set vs. L1/L2 cache capacity, or max thread work share under power-law skew.',
      'Compare the bottleneck metric against the ideal hardware target (2× local IMC bandwidth, ~1.0× DRAM read multiplier, or 1/P merge-balanced work share).',
      'Verdict computed live from your current sandbox configuration.',
    ],
    verdictSummary: 'Live hardware efficiency evaluation from your custom parameters.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Hardware State',
  '3. Cost & Traffic',
  '4. Verdict',
] as const;

const SPARSE_ROW_NNZ = [2, 1, 18, 1, 2, 1, 2, 1]; // M = 8, sum = 28

export function StencilTilingAndSpmvLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('numa-trap');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 4 custom sandbox controls
  const [sandboxMode, setSandboxMode] = useState<SandboxMode>('numa');
  const [numaNode0Pct, setNumaNode0Pct] = useState<number>(50);
  const [numaParallelFix, setNumaParallelFix] = useState<boolean>(false);
  const [tileBx, setTileBx] = useState<number>(512);
  const [tileBy, setTileBy] = useState<number>(32);
  const [hubRowNnz, setHubRowNnz] = useState<number>(18);
  const [useMergeSpmv, setUseMergeSpmv] = useState<boolean>(false);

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
        '.stsp-anim',
        { opacity: 0.52, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, sandboxMode, numaNode0Pct, numaParallelFix, tileBx, tileBy, hubRowNnz, useMergeSpmv, reducedMotion] }
  );

  const showHardware = step >= 1;
  const showCost = step >= 2;
  const showVerdict = step >= 3;

  // Derived NUMA metrics (2 sockets x 200 GB/s local DRAM, 80 GB/s UPI link)
  const effectiveNode0Pct =
    presetId === 'numa-trap' ? (showVerdict ? 50 : 100) : numaNode0Pct;
  const showParallelFixedNuma =
    (presetId === 'numa-trap' && showVerdict) ||
    (presetId === 'custom-sandbox' && numaNode0Pct >= 40 && numaNode0Pct <= 60);
  const node1Pct = 100 - effectiveNode0Pct;
  // Socket 0 accesses 50% of array; Socket 1 accesses 50% of array.
  // Cross-socket fraction = |effectiveNode0Pct - 50| / 100 of total traffic!
  const remoteTrafficFrac = Math.abs(effectiveNode0Pct - 50) / 100;
  // Remote socket cannot exceed 80 GB/s UPI link; local node IMC caps at 200 GB/s
  const dominantNodeFrac = Math.max(effectiveNode0Pct, node1Pct) / 100;
  const maxByImc = dominantNodeFrac > 0 ? 200 / dominantNodeFrac : 400;
  const maxByUpi = remoteTrafficFrac > 0 ? 80 / remoteTrafficFrac : 400;
  const estBwGbs = Math.min(400, maxByImc, maxByUpi);

  // Derived Stencil metrics (N = 4096, 32 KiB L1, 512 KiB L2, 64B cache line = 8 doubles)
  const activeBx =
    presetId === 'stencil-tiling' ? (showCost ? 512 : 4096) : tileBx;
  const activeBy =
    presetId === 'stencil-tiling' ? (showCost ? 32 : 4096) : tileBy;
  // Active 3-row working set in L1/L2 (3 rows * (Bx + 2) * 8 bytes + 1 output row)
  const activeStripBytes = 3 * (activeBx + 2) * 8;
  const activeTileTotalBytes = ((activeBx + 2) * (activeBy + 2) + activeBx * activeBy) * 8;
  const fitsL1Strip = activeStripBytes <= 32 * 1024;
  const fitsL2Tile = activeTileTotalBytes <= 512 * 1024;
  const haloWaste = ((activeBx + 2) * (activeBy + 2)) / (activeBx * activeBy);
  // If Bx < 8 doubles (64B line), cache-line partial waste penalty
  const cacheLinePenalty = activeBx < 8 ? 8 / activeBx : 1;
  const dramReadMultiplier =
    (!fitsL1Strip && activeBx >= 2048 ? 2.85 : fitsL2Tile ? 1.0 : 1.75) *
    haloWaste *
    cacheLinePenalty;

  // Derived SpMV metrics (M = 8 rows, P = 4 threads)
  const activeHubNnz = presetId === 'spmv-skew' ? 18 : hubRowNnz;
  const activeRowNnz = SPARSE_ROW_NNZ.map((v, idx) => (idx === 2 ? activeHubNnz : v));
  const totalNnz = activeRowNnz.reduce((a, b) => a + b, 0);
  const totalMergeWork = activeRowNnz.length + totalNnz; // M + nnz
  const isMergeActive =
    (presetId === 'spmv-skew' && showCost) ||
    (presetId === 'custom-sandbox' && useMergeSpmv);
  // Row-static (2 rows per thread) vs Merge-Based (totalMergeWork / 4)
  const rowStaticPerThread = [
    activeRowNnz[0] + activeRowNnz[1],
    activeRowNnz[2] + activeRowNnz[3],
    activeRowNnz[4] + activeRowNnz[5],
    activeRowNnz[6] + activeRowNnz[7],
  ];
  const mergePerThreadNnz = (() => {
    // Distribute M + nnz items evenly across 4 threads, count nnz steps per thread
    const workPerT = Math.ceil(totalMergeWork / 4);
    const counts = [0, 0, 0, 0];
    let cursor = 0;
    for (let r = 0; r < activeRowNnz.length; r++) {
      // 1 row boundary step + activeRowNnz[r] nnz steps
      cursor += 1;
      for (let k = 0; k < activeRowNnz[r]; k++) {
        const tid = Math.min(3, Math.floor(cursor / workPerT));
        counts[tid] += 1;
        cursor += 1;
      }
    }
    return counts;
  })();
  const displayedThreadNnz = isMergeActive ? mergePerThreadNnz : rowStaticPerThread;
  const maxThreadNnz = Math.max(...displayedThreadNnz);
  const idealThreadNnz = totalNnz / 4;
  const spmvParallelEff = (idealThreadNnz / Math.max(1, maxThreadNnz)) * 100;

  // Sandbox truth evaluation
  const sandboxIsBalanced =
    activeMode === 'numa'
      ? estBwGbs >= 320
      : activeMode === 'stencil'
      ? dramReadMultiplier <= 1.25
      : spmvParallelEff >= 80;

  const effectiveTruth =
    presetId === 'custom-sandbox'
      ? sandboxIsBalanced
        ? 'balanced'
        : 'bottlenecked'
      : preset.correctOptionId;
  const predictionMatched = prediction !== null && prediction === effectiveTruth;

  const bannerClass = !showVerdict
    ? ''
    : presetId === 'custom-sandbox' && !sandboxIsBalanced
    ? 'lab-banner--danger'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="NUMA First-Touch, Stencil Cache Tiling & SpMV Skew Lab"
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
                Focus Domain:
              </span>
              {(['numa', 'stencil', 'spmv'] as SandboxMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${sandboxMode === m ? 'active' : ''}`}
                  onClick={() => setSandboxMode(m)}
                >
                  {m === 'numa' ? 'NUMA First-Touch' : m === 'stencil' ? '2D Stencil Tiling' : 'CSR vs. Merge-SpMV'}
                </button>
              ))}
            </div>

            {sandboxMode === 'numa' && (
              <div className="lab-grid-2">
                <label className="slider-control">
                  <span className="mono">
                    Pages Pinned on Socket 0: <strong>{numaNode0Pct}%</strong> (Node 1: {100 - numaNode0Pct}%)
                  </span>
                  <input
                    type="range"
                    min={50}
                    max={100}
                    step={5}
                    value={numaNode0Pct}
                    onChange={(e) => setNumaNode0Pct(Number(e.target.value))}
                  />
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${!numaParallelFix ? 'active' : ''}`}
                    onClick={() => {
                      setNumaParallelFix(false);
                      setNumaNode0Pct(100);
                    }}
                  >
                    Serial Init (100% N0)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${numaParallelFix ? 'active' : ''}`}
                    onClick={() => {
                      setNumaParallelFix(true);
                      setNumaNode0Pct(50);
                    }}
                  >
                    Parallel First-Touch (50/50)
                  </button>
                </div>
              </div>
            )}

            {sandboxMode === 'stencil' && (
              <div className="lab-grid-2">
                <label className="slider-control">
                  <span className="mono">
                    Tile Width Bx: <strong>{tileBx}</strong> doubles ({((tileBx * 8) / 1024).toFixed(2)} KiB/row)
                  </span>
                  <input
                    type="range"
                    min={4}
                    max={4096}
                    step={tileBx < 64 ? 4 : 64}
                    value={tileBx}
                    onChange={(e) => setTileBx(Number(e.target.value))}
                  />
                </label>
                <label className="slider-control">
                  <span className="mono">
                    Tile Height By: <strong>{tileBy}</strong> rows
                  </span>
                  <input
                    type="range"
                    min={4}
                    max={512}
                    step={4}
                    value={tileBy}
                    onChange={(e) => setTileBy(Number(e.target.value))}
                  />
                </label>
              </div>
            )}

            {sandboxMode === 'spmv' && (
              <div className="lab-grid-2">
                <label className="slider-control">
                  <span className="mono">
                    Hub Row 2 Degree: <strong>{hubRowNnz}</strong> non-zeros
                  </span>
                  <input
                    type="range"
                    min={2}
                    max={36}
                    step={2}
                    value={hubRowNnz}
                    onChange={(e) => setHubRowNnz(Number(e.target.value))}
                  />
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${!useMergeSpmv ? 'active' : ''}`}
                    onClick={() => setUseMergeSpmv(false)}
                  >
                    Row-Static CSR
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${useMergeSpmv ? 'active' : ''}`}
                    onClick={() => setUseMergeSpmv(true)}
                  >
                    Merge-Based SpMV
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Prediction Stem directly ABOVE Predict buttons */}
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
              {activeMode === 'numa'
                ? `Est. Bandwidth: ${estBwGbs.toFixed(0)} / 400 GB/s`
                : activeMode === 'stencil'
                ? `DRAM Read Traffic: ${dramReadMultiplier.toFixed(2)}× ideal`
                : `Thread Balance Efficiency: ${spmvParallelEff.toFixed(0)}%`}
            </span>
          </div>

          {/* 1. NUMA SVG */}
          {activeMode === 'numa' && (
            <svg
              viewBox="0 0 820 264"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Dual-socket NUMA topology showing Socket 0 and Socket 1 local Integrated Memory Controllers, QPI/UPI cross-socket link, and page placement distribution"
            >
              <defs>
                <marker id="numa-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
                <marker id="numa-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              {/* Socket 0 Container */}
              <rect x="16" y="12" width="328" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
              <text x="32" y="34" fontSize="11.5" fontWeight="700" fill="var(--accent)">
                Socket 0 (NUMA Node 0 · Cores 0–31)
              </text>

              <rect x="32" y="48" width="296" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
              <text x="180" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                32 Compute Threads (50% of loop reads)
              </text>

              {/* IMC 0 */}
              <rect x="32" y="100" width="296" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
              <text x="180" y="121" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                IMC 0 (200 GB/s Local DRAM Controller)
              </text>

              {/* Local DRAM 0 */}
              <rect x="32" y="150" width="296" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="44" y="169" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                DRAM Node 0 Pages: {showHardware ? `${effectiveNode0Pct}%` : 'Pending First-Touch'}
              </text>
              <rect x="44" y="178" width="272" height="18" rx="4" fill="var(--bg-muted)" />
              {showHardware && (
                <rect
                  className="stsp-anim"
                  x="44"
                  y="178"
                  width={(272 * effectiveNode0Pct) / 100}
                  height="18"
                  rx="4"
                  fill={effectiveNode0Pct > 70 ? 'var(--danger)' : 'var(--ok)'}
                />
              )}
              <text x="180" y="232" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showCost && effectiveNode0Pct > 70 ? 'var(--danger)' : 'var(--ok)'}>
                {showCost
                  ? `Node 0 Load: ${Math.min(200, (estBwGbs * effectiveNode0Pct) / 100).toFixed(0)} / 200 GB/s`
                  : 'Step 2 reveals physical page pinning'}
              </text>

              {/* UPI / QPI Interconnect */}
              <rect
                x="356"
                y="92"
                width="108"
                height="62"
                rx="8"
                fill={showCost && remoteTrafficFrac > 0.1 ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={showCost && remoteTrafficFrac > 0.1 ? 'var(--danger)' : 'var(--ok-border)'}
                strokeWidth="1.5"
              />
              <text x="410" y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showCost && remoteTrafficFrac > 0.1 ? 'var(--danger)' : 'var(--ok)'}>
                UPI / QPI Link
              </text>
              <text x="410" y="130" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                80 GB/s cap
              </text>
              <text x="410" y="145" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showCost && remoteTrafficFrac > 0.1 ? 'var(--danger)' : 'var(--ok)'}>
                {showCost
                  ? remoteTrafficFrac > 0.1
                    ? 'SATURATED!'
                    : '0 GB/s idle'
                  : 'Cross-socket'}
              </text>

              {/* Socket 1 Container */}
              <rect x="476" y="12" width="328" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
              <text x="492" y="34" fontSize="11.5" fontWeight="700" fill="var(--teal)">
                Socket 1 (NUMA Node 1 · Cores 32–63)
              </text>

              <rect x="492" y="48" width="296" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.3" />
              <text x="640" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                32 Compute Threads (50% of loop reads)
              </text>

              {/* IMC 1 */}
              <rect x="492" y="100" width="296" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
              <text x="640" y="121" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                IMC 1 (200 GB/s Local DRAM Controller)
              </text>

              {/* Local DRAM 1 */}
              <rect x="492" y="150" width="296" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="504" y="169" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                DRAM Node 1 Pages: {showHardware ? `${node1Pct}%` : 'Pending First-Touch'}
              </text>
              <rect x="504" y="178" width="272" height="18" rx="4" fill="var(--bg-muted)" />
              {showHardware && node1Pct > 0 && (
                <rect
                  className="stsp-anim"
                  x="504"
                  y="178"
                  width={(272 * node1Pct) / 100}
                  height="18"
                  rx="4"
                  fill="var(--ok)"
                />
              )}
              <text x="640" y="232" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showCost && node1Pct === 0 ? 'var(--warn)' : 'var(--ok)'}>
                {showCost
                  ? `Node 1 Load: ${Math.min(200, (estBwGbs * node1Pct) / 100).toFixed(0)} / 200 GB/s`
                  : 'Step 3 shows IMC utilization'}
              </text>

              {/* Traffic arrows */}
              {showCost && remoteTrafficFrac > 0.1 && (
                <g className="stsp-anim">
                  <line x1="492" y1="74" x2="466" y2="110" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#numa-arr-warn)" />
                  <line x1="354" y1="120" x2="330" y2="120" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#numa-arr-warn)" />
                </g>
              )}
              {showCost && showParallelFixedNuma && (
                <g className="stsp-anim">
                  <line x1="180" y1="84" x2="180" y2="98" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#numa-arr-ok)" />
                  <line x1="640" y1="84" x2="640" y2="98" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#numa-arr-ok)" />
                </g>
              )}
            </svg>
          )}

          {/* 2. STENCIL SVG */}
          {activeMode === 'stencil' && (
            <svg
              viewBox="0 0 820 264"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="2D 5-point stencil grid comparing full-row eviction versus cache-blocked spatial tiling and working set size relative to L1 and L2 cache"
            >
              {/* Left panel: 2D Stencil Grid */}
              <rect x="16" y="12" width="404" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
              <text x="32" y="34" fontSize="11.5" fontWeight="700" fill="var(--accent)">
                A. 2D Grid (4096 × 4096) &amp; Active Tile ({activeBx} × {activeBy})
              </text>

              {/* Outer 2D Grid representation */}
              <rect x="44" y="48" width="220" height="162" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              {/* Row lines */}
              {[1, 2, 3, 4, 5].map((r) => (
                <line key={r} x1="44" y1={48 + r * 27} x2="264" y2={48 + r * 27} stroke="var(--border)" strokeDasharray="2 2" />
              ))}

              {/* Active tile + halo */}
              {(() => {
                const wFrac = Math.min(1, Math.max(0.14, activeBx / 4096));
                const hFrac = Math.min(1, Math.max(0.16, activeBy / 512));
                const boxW = Math.round(206 * wFrac);
                const boxH = Math.round(146 * hFrac);
                return (
                  <g className="stsp-anim">
                    {/* Halo ring */}
                    <rect
                      x={52 - 5}
                      y={56 - 5}
                      width={boxW + 10}
                      height={boxH + 10}
                      rx="4"
                      fill="var(--warn-soft)"
                      stroke="var(--warn)"
                      strokeWidth="1.3"
                      strokeDasharray="3 2"
                    />
                    {/* Interior Tile */}
                    <rect
                      x="52"
                      y="56"
                      width={boxW}
                      height={boxH}
                      rx="3"
                      fill={fitsL2Tile ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                      stroke={fitsL2Tile ? 'var(--ok)' : 'var(--danger)'}
                      strokeWidth="1.7"
                    />
                  </g>
                );
              })()}

              {/* 5-point Stencil Cross Legend on Right of Grid */}
              <rect x="282" y="54" width="122" height="148" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="343" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
                5-Point Cross
              </text>
              {/* Cross cells */}
              <rect x="331" y="86" width="24" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
              <text x="343" y="101" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">i-1</text>
              <rect x="303" y="112" width="24" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
              <text x="315" y="127" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">j-1</text>
              <rect x="331" y="112" width="24" height="22" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
              <text x="343" y="127" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">i,j</text>
              <rect x="359" y="112" width="24" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
              <text x="371" y="127" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">j+1</text>
              <rect x="331" y="138" width="24" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
              <text x="343" y="153" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">i+1</text>
              <text x="343" y="186" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
                --- 1-cell Halo
              </text>

              <text x="218" y="234" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Active 3-row strip: {(activeStripBytes / 1024).toFixed(1)} KiB (L1 = 32 KiB)
              </text>

              {/* Right panel: Cache Hierarchy & Miss Ratio */}
              <rect x="434" y="12" width="370" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
              <text x="450" y="34" fontSize="11.5" fontWeight="700" fill="var(--teal)">
                B. Cache Working Set &amp; DRAM Traffic Multiplier
              </text>

              {/* L1 Strip Bar */}
              <text x="450" y="64" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                3-Row Strip vs. L1 (32 KiB): {(activeStripBytes / 1024).toFixed(1)} KiB
              </text>
              <rect x="450" y="72" width="336" height="22" rx="5" fill="var(--bg-muted)" />
              {showHardware && (
                <rect
                  className="stsp-anim"
                  x="450"
                  y="72"
                  width={Math.min(336, (336 * activeStripBytes) / (64 * 1024))}
                  height="22"
                  rx="5"
                  fill={fitsL1Strip ? 'var(--ok)' : 'var(--danger)'}
                />
              )}
              <line x1={450 + 336 * 0.5} y1="68" x2={450 + 336 * 0.5} y2="98" stroke="var(--text)" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x={450 + 336 * 0.5} y="110" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                32 KiB L1 Cap
              </text>

              {/* L2 Tile Bar */}
              <text x="450" y="138" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Full Tile + Halo vs. L2 (512 KiB): {(activeTileTotalBytes / 1024).toFixed(1)} KiB
              </text>
              <rect x="450" y="146" width="336" height="22" rx="5" fill="var(--bg-muted)" />
              {showHardware && (
                <rect
                  className="stsp-anim"
                  x="450"
                  y="146"
                  width={Math.min(336, (336 * activeTileTotalBytes) / (1024 * 1024))}
                  height="22"
                  rx="5"
                  fill={fitsL2Tile ? 'var(--ok)' : 'var(--warn)'}
                />
              )}
              <line x1={450 + 336 * 0.5} y1="142" x2={450 + 336 * 0.5} y2="172" stroke="var(--text)" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x={450 + 336 * 0.5} y="184" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                512 KiB L2 Cap
              </text>

              {/* Result Pill */}
              <rect
                x="450"
                y="198"
                width="336"
                height="40"
                rx="7"
                fill={showCost && dramReadMultiplier <= 1.25 ? 'var(--ok-soft)' : 'var(--warn-soft)'}
                stroke={showCost && dramReadMultiplier <= 1.25 ? 'var(--ok-border)' : 'var(--warn-border)'}
              />
              <text
                x="618"
                y="222"
                textAnchor="middle"
                fontSize="10.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={showCost && dramReadMultiplier <= 1.25 ? 'var(--ok)' : 'var(--warn)'}
              >
                {showCost
                  ? `DRAM Read Multiplier: ${dramReadMultiplier.toFixed(2)}× (${
                      activeBx < 8 ? '64B cache-line waste!' : fitsL1Strip ? 'L1/L2 reuse!' : 'Row eviction spill!'
                    })`
                  : 'Step 3 computes DRAM traffic multiplier'}
              </text>
            </svg>
          )}

          {/* 3. SPMV SVG */}
          {activeMode === 'spmv' && (
            <svg
              viewBox="0 0 820 264"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Sparse Matrix-Vector Multiply comparison showing power-law CSR row skew on Row 2 versus balanced Merge-Based SpMV across 4 threads"
            >
              {/* Left panel: 8-row CSR Sparsity */}
              <rect x="16" y="12" width="350" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
              <text x="32" y="34" fontSize="11.5" fontWeight="700" fill="var(--accent)">
                A. Power-Law CSR Rows (M = 8, nnz = {totalNnz})
              </text>

              {activeRowNnz.map((cnt, r) => {
                const y = 48 + r * 22;
                const isHub = r === 2 && cnt >= 10;
                const barW = Math.min(220, cnt * 7);
                return (
                  <g key={`row-${r}`}>
                    <text x="32" y={y + 13} fontSize="9.5" fontFamily="var(--font-mono)" fill={isHub ? 'var(--danger)' : 'var(--text-muted)'} fontWeight={isHub ? '700' : '500'}>
                      Row {r}
                    </text>
                    <rect x="82" y={y + 2} width="224" height="14" rx="3" fill="var(--bg-subtle)" />
                    <rect
                      x="82"
                      y={y + 2}
                      width={barW}
                      height="14"
                      rx="3"
                      fill={isHub ? 'var(--danger)' : 'var(--accent)'}
                    />
                    <text x="314" y={y + 13} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={isHub ? 'var(--danger)' : 'var(--text)'}>
                      {cnt} nnz
                    </text>
                  </g>
                );
              })}
              <text x="191" y="238" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Ideal work/thread: {idealThreadNnz.toFixed(1)} nnz · Merge work: M+nnz = {totalMergeWork}
              </text>

              {/* Right panel: 4-Thread Load Balance */}
              <rect x="380" y="12" width="424" height="240" rx="10" fill="var(--bg-elevated)" stroke={isMergeActive ? 'var(--ok)' : 'var(--danger)'} strokeWidth="1.6" />
              <text x="396" y="34" fontSize="11.5" fontWeight="700" fill={isMergeActive ? 'var(--ok)' : 'var(--danger)'}>
                {isMergeActive
                  ? 'B. Merge-Based SpMV (2-Path Binary Search)'
                  : 'B. Row-Static CSR (2 Rows / Thread)'}
              </text>

              {displayedThreadNnz.map((cnt, tid) => {
                const y = 56 + tid * 36;
                const maxScale = Math.max(24, maxThreadNnz + 2);
                const w = (cnt / maxScale) * 280;
                const isStraggler = !isMergeActive && cnt >= idealThreadNnz * 1.8;
                return (
                  <g key={`tid-${tid}`} className="stsp-anim">
                    <text x="396" y={y + 16} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      Thread {tid}
                    </text>
                    <rect x="462" y={y + 2} width="280" height="22" rx="4" fill="var(--bg-subtle)" />
                    {showHardware && (
                      <rect
                        x="462"
                        y={y + 2}
                        width={w}
                        height="22"
                        rx="4"
                        fill={isStraggler ? 'var(--danger)' : isMergeActive ? 'var(--ok)' : 'var(--accent)'}
                      />
                    )}
                    <text x="750" y={y + 17} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={isStraggler ? 'var(--danger)' : 'var(--text)'}>
                      {showHardware ? `${cnt} nnz` : '?'}
                    </text>
                  </g>
                );
              })}

              {/* Ideal dashed line */}
              {showHardware && (
                <g>
                  <line
                    x1={462 + (idealThreadNnz / Math.max(24, maxThreadNnz + 2)) * 280}
                    y1="52"
                    x2={462 + (idealThreadNnz / Math.max(24, maxThreadNnz + 2)) * 280}
                    y2="194"
                    stroke="var(--teal)"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                </g>
              )}

              <rect
                x="396"
                y="202"
                width="392"
                height="36"
                rx="6"
                fill={spmvParallelEff >= 80 ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                stroke={spmvParallelEff >= 80 ? 'var(--ok-border)' : 'var(--danger-border)'}
              />
              <text
                x="592"
                y="224"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={spmvParallelEff >= 80 ? 'var(--ok)' : 'var(--danger)'}
              >
                {showCost
                  ? `Makespan Bottleneck: ${maxThreadNnz} nnz · Balance Eff: ${spmvParallelEff.toFixed(0)}%`
                  : 'Step 3 evaluates straggler makespan'}
              </text>
            </svg>
          )}
        </div>

        {/* Step-2/3 Compact Live Breakdown Bar */}
        {showCost && (
          <div className="panel-box stsp-anim" style={{ padding: '0.55rem 0.85rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Activity size={14} style={{ color: 'var(--accent)' }} />
              {activeMode === 'numa'
                ? `Local IMC Ceiling: ${maxByImc.toFixed(0)} GB/s · UPI Link Ceiling: ${maxByUpi >= 400 ? 'Unlimited (0 remote)' : maxByUpi.toFixed(0) + ' GB/s'}`
                : activeMode === 'stencil'
                ? `Halo Overhead: ${((haloWaste - 1) * 100).toFixed(1)}% · Line Penalty: ${cacheLinePenalty.toFixed(2)}× · L1 Strip Fit: ${fitsL1Strip ? 'YES' : 'NO'}`
                : `ELLPACK Size: ${activeRowNnz.length * activeHubNnz} slots (${(((activeRowNnz.length * activeHubNnz - totalNnz) / (activeRowNnz.length * activeHubNnz)) * 100).toFixed(0)}% zero padding) vs. CSR ${totalNnz} nnz`}
            </span>
          </div>
        )}

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (presetId !== 'custom-sandbox' || sandboxIsBalanced) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && presetId === 'custom-sandbox' && !sandboxIsBalanced && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div className="mono" style={{ fontSize: '0.77rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span>
                  <strong>Verdict:</strong>{' '}
                  {presetId === 'custom-sandbox'
                    ? activeMode === 'numa'
                      ? `With ${numaNode0Pct}% on Node 0, aggregate bandwidth is ${estBwGbs.toFixed(0)} GB/s (${sandboxIsBalanced ? 'balanced' : 'UPI/IMC bottlenecked'}).`
                      : activeMode === 'stencil'
                      ? `Tile (${tileBx}×${tileBy}) gives ${dramReadMultiplier.toFixed(2)}× DRAM read traffic (${sandboxIsBalanced ? 'L1/L2 cache-resident' : 'cache spill or halo/line waste'}).`
                      : `${useMergeSpmv ? 'Merge-Based SpMV' : 'Row-Static CSR'} achieves ${spmvParallelEff.toFixed(0)}% balance efficiency (max ${maxThreadNnz} nnz/thread).`
                    : preset.verdictSummary}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — inspect step 3'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
