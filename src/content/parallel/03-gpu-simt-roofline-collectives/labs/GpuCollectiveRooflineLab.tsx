import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'simt-bank-conflict'
  | 'roofline-hbm-fusion'
  | 'roofline-pcie-cliff'
  | 'ring-vs-tree-nvls'
  | 'custom-sandbox';

type LabMode = 'simt' | 'roofline' | 'collective';
type InterconnectKind = 'hbm3' | 'pcie5';

interface PredictOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  mode: LabMode;
  question: string;
  options: PredictOption[];
  correctOptionId: string;
  // Roofline / Collective defaults
  ai: number;
  interconnect: InterconnectKind;
  gpuCount: number;
  msgMb: number;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
}

// NVIDIA H100 SXM5 reference constants:
// Dense FP16/BF16 Tensor Core peak = 989.4 TFLOPS (~989)
// HBM3 bandwidth = 3.35 TB/s (3350 GB/s) -> Ridge I* = 989 / 3.35 = 295.2 FLOP/B
// PCIe Gen5 x16 unidirectional bandwidth = 64 GB/s (0.064 TB/s) -> Ridge I* = 989 / 0.064 = 15453 FLOP/B
const H100_PEAK_TFLOPS = 989;
const HBM3_BW_TBS = 3.35;
const PCIE5_BW_TBS = 0.064;
const NVLINK_BW_GBS = 450; // 450 GB/s unidirectional per GPU on Hopper NVLink 4.0 (900 GB/s bidirectional)
const HOP_LATENCY_US = 1.5; // ~1.5 us per GPU-to-GPU NVLink hop

const PRESETS: Record<PresetId, LabPreset> = {
  'simt-bank-conflict': {
    id: 'simt-bank-conflict',
    shortLabel: '1. SIMT & 32-Bank Swizzle',
    title: '32-Thread Warp Execution & 32-Bank Shared-Memory (SRAM) Tile Access',
    mode: 'simt',
    question:
      'A 32-thread warp sweeps column 0 of a 32×32 float tile (s[tid][0]) with 32 memory banks. How many serial bank-conflict replays occur without padding, and what does s[32][33] achieve?',
    options: [
      { id: 'c1', label: '1 transaction either way (same bank broadcasts)' },
      { id: 'c16', label: '16 replays unpadded → 2 replays with +1 padding' },
      { id: 'c32', label: '32-way conflict unpadded → 1 conflict-free transaction with +1 padding' },
      { id: 'c0', label: 'Shared memory has no banks; latency is always 1 cycle' },
    ],
    correctOptionId: 'c32',
    ai: 32,
    interconnect: 'hbm3',
    gpuCount: 8,
    msgMb: 128,
    stepSummaries: [
      'Inspect a 32-thread Single Instruction, Multiple Threads (SIMT) warp reading column 0 of a 32×32 4-byte float shared-memory tile. Notice every row stride is 32 words. Predict the bank conflict degree.',
      'In unpadded s[32][32], word address of s[r][0] is 32·r, so bank(r) = (32·r) mod 32 = 0 for ALL 32 threads! Because each thread requests a DIFFERENT row address in Bank 0, hardware cannot broadcast and serializes 32 replays.',
      'Now apply +1 column padding (s[32][33]) or XOR swizzle (col ^ row): word address of s[r][0] becomes 33·r, so bank(r) = (33·r) mod 32 = r mod 32. All 32 lanes hit distinct banks 0..31 simultaneously!',
      'Verdict: Unpadded stride-32 column access suffers a worst-case 32-way bank conflict; adding 1 padding column (or XOR swizzle) restores 32-way parallel bank throughput (1 transaction, 32× speedup).',
    ],
    verdictSummary:
      'Hardware broadcasts only when threads in a warp read the EXACT same address. Distinct addresses in the same bank (32·r mod 32 = 0) serialize 32×; s[32][33] maps thread r to bank r.',
  },
  'roofline-hbm-fusion': {
    id: 'roofline-hbm-fusion',
    shortLabel: '2. Roofline: Fusion vs. HBM3',
    title: 'Roofline Model on H100 (989 TeraFLOPS FP16, 3.35 TB/s HBM3): Unfused vs. Tiled',
    mode: 'roofline',
    question:
      'On an H100 Graphics Processing Unit (GPU) with 989 TeraFLOPS (TFLOPS) peak and 3.35 TB/s High Bandwidth Memory Generation 3 (HBM3), a fused tiled kernel reaches 320 Floating-Point Operations per Byte (FLOP/B) while an unfused kernel sits at 16 FLOP/B. Which ceiling governs the 320 FLOP/B kernel?',
    options: [
      { id: 'mem', label: 'HBM3 memory-bound (~53.6 TFLOPS)' },
      { id: 'compute', label: 'Compute-bound at 989 TFLOPS (exceeds the 295.2 FLOP/B ridge)' },
      { id: 'pcie', label: 'PCIe-bound at 20.5 TFLOPS' },
      { id: 'linear', label: '1,072 TFLOPS (exceeds peak because 320 > 295)' },
    ],
    correctOptionId: 'compute',
    ai: 320,
    interconnect: 'hbm3',
    gpuCount: 8,
    msgMb: 128,
    stepSummaries: [
      'Inspect the log–log Roofline plot: HBM3 bandwidth (3.35 TB/s) rises diagonally until intersecting the 989 TFLOPS Tensor Core roof at Ridge Point I* = 989 / 3.35 = 295.2 FLOP/B. Predict the regime at 320 FLOP/B.',
      'At 16 FLOP/B (unfused elementwise/attention), performance is pinned to the sloped memory ceiling: 3.35 TB/s × 16 FLOP/B = 53.6 TFLOPS (only 5.4% of compute peak!).',
      'Fusing operators and tiling in on-chip Static Random-Access Memory (SRAM) raises Operational Intensity 20× to 320 FLOP/B—past the 295.2 FLOP/B ridge point!',
      'Verdict: Compute-bound at 989 TFLOPS! Once I ≥ I*, further HBM3 bandwidth gains cannot raise speed; only higher Tensor Core throughput or sparsity helps.',
    ],
    verdictSummary:
      'Ridge Point I* = 989 TFLOPS / 3.35 TB/s = 295.2 FLOP/B. At 16 FLOP/B → 53.6 TFLOPS (memory-bound); at 320 FLOP/B → min(989, 3.35×320) = 989 TFLOPS (compute-bound).',
  },
  'roofline-pcie-cliff': {
    id: 'roofline-pcie-cliff',
    shortLabel: '3. HBM3 vs. PCIe Gen5 Cliff',
    title: 'Memory Interconnect Shift: Streaming 100 FLOP/B Over PCIe Gen5 x16 (64 GB/s)',
    mode: 'roofline',
    question:
      'A 100 FLOP/B General Matrix Multiply (GEMM) achieves 335 TFLOPS when weights reside in HBM3 (3.35 TB/s). If activations/weights must stream from host Central Processing Unit (CPU) RAM over Peripheral Component Interconnect Express Gen5 (PCIe Gen5 x16, 64 GB/s), what happens to peak TFLOPS?',
    options: [
      { id: 'same', label: 'Stays at 335 TFLOPS (FLOP/B is unchanged)' },
      { id: 'drop', label: 'Collapses ~52× to 6.4 TFLOPS (PCIe ridge moves to 15,453 FLOP/B)' },
      { id: 'half', label: 'Drops by 2× to ~167.5 TFLOPS' },
      { id: 'peak', label: 'Hits 989 TFLOPS via asynchronous copy' },
    ],
    correctOptionId: 'drop',
    ai: 100,
    interconnect: 'pcie5',
    gpuCount: 8,
    msgMb: 128,
    stepSummaries: [
      'Compare two memory boundaries for the exact same 100 FLOP/B kernel: resident HBM3 (3.35 TB/s) vs. Peripheral Component Interconnect Express Gen5 x16 (PCIe Gen5, 64 GB/s). Predict the PCIe ceiling.',
      'Dropping bandwidth 52.3× from 3.35 TB/s to 0.064 TB/s shifts the diagonal Roofline downward and pushes the Ridge Point out from 295.2 FLOP/B to 989 / 0.064 = 15,453 FLOP/B!',
      'At I = 100 FLOP/B over PCIe Gen5, P = min(989, 0.064 × 100) = 6.4 TFLOPS—less than 0.65% of the GPU’s Tensor Core capability!',
      'Verdict: Offloading weights/KV-cache across PCIe collapses throughput 52× to 6.4 TFLOPS unless batch size raises Arithmetic Intensity above 15,453 FLOP/B.',
    ],
    verdictSummary:
      'Same kernel (100 FLOP/B), two ceilings: HBM3 yields 3.35 × 100 = 335 TFLOPS; PCIe Gen5 yields 0.064 × 100 = 6.4 TFLOPS (52.3× slower).',
  },
  'ring-vs-tree-nvls': {
    id: 'ring-vs-tree-nvls',
    shortLabel: '4. Ring vs. Tree vs. NVLS',
    title: 'Multi-GPU Collectives Across N = 8 GPUs (M = 256 MB, NVLink 450 GB/s)',
    mode: 'collective',
    question:
      'For an N = 8 GPU AllReduce of M = 256 MB over 450 GB/s NVIDIA High-Speed Interconnect (NVLink), how much data does each GPU send in Ring AllReduce versus NVLink Scalable Hierarchical Aggregation and Reduction Protocol (NVLS) in-switch reduction?',
    options: [
      { id: 'r1', label: 'Ring sends 256 MB; NVLS sends 1,792 MB' },
      { id: 'r2', label: 'Ring sends 448 MB (2·7/8·M, 14 hops); NVLS sends 256 MB (1·M into NVSwitch)' },
      { id: 'r3', label: 'Ring sends 1,792 MB (7·M); NVLS sends 448 MB' },
      { id: 'r4', label: 'Both send 32 MB (M/N) regardless of algorithm' },
    ],
    correctOptionId: 'r2',
    ai: 256,
    interconnect: 'hbm3',
    gpuCount: 8,
    msgMb: 256,
    stepSummaries: [
      'Inspect an N = 8 GPU collective reducing a 256 MB gradient tensor. Compare Ring AllReduce (Reduce-Scatter + AllGather), Double Binary Tree, and NVSwitch NVLink SHARP (NVLS). Predict per-GPU traffic.',
      'Ring AllReduce executes 2(N − 1) = 14 sequential neighbor steps of chunk size M/N = 32 MB. Total bytes sent per GPU = 14 × 32 = 448 MB (2(N−1)/N · M = 1.75M), achieving bandwidth optimality for peer-to-peer rings.',
      'Double Binary Tree shrinks latency steps from O(N) = 14 hops to O(log₂ N) = 6 tree steps while still transferring ~2M bytes for large tensors. NVLS offloads the sum to NVSwitch arithmetic logic units: each GPU sends M = 256 MB once and receives M = 256 MB once!',
      'Verdict: Ring sends 448 MB over 14 hops (bandwidth-optimal on rings, latency-bound on tiny M); NVLS cuts host-link volume nearly in half (256 MB each way) with 1 switch hop.',
    ],
    verdictSummary:
      'Ring per-GPU bytes = 2(7/8)×256 = 448 MB (14 hops); Double Tree = O(log N) latency; NVLS in-switch reduction = 256 MB send + 256 MB recv (1.75× less link traffic).',
  },
  'custom-sandbox': {
    id: 'custom-sandbox',
    shortLabel: '5. Custom Roofline & Collective',
    title: 'Live GPU Roofline (FLOP/B, HBM3/PCIe) & Multi-GPU Collective Explorer',
    mode: 'roofline',
    question:
      'Tune Arithmetic Intensity (FLOP/B), memory interconnect, GPU count N, and tensor size M below. Predict whether your kernel sits in the Memory-Bound slope or Compute-Bound roof!',
    options: [
      { id: 'memory-bound', label: 'Memory-Bound (I < Ridge I*)' },
      { id: 'compute-bound', label: 'Compute-Bound (I ≥ Ridge I*, hits 989 TFLOPS)' },
    ],
    correctOptionId: 'memory-bound',
    ai: 64,
    interconnect: 'hbm3',
    gpuCount: 16,
    msgMb: 128,
    stepSummaries: [
      'Adjust Arithmetic Intensity, Interconnect (HBM3 vs. PCIe Gen5), GPU count N, and tensor size M. Predict whether the active kernel is Memory-Bound or Compute-Bound.',
      'Observe the active dot on the Roofline curve relative to the Ridge Point I* = π_peak / β_mem, and check the corresponding AllReduce traffic across N GPUs.',
      'Inspect the quantitative breakdown: attained TFLOPS, percentage of peak silicon utilization, Ring vs. NVLS collective time, and latency vs. bandwidth share.',
      'Verdict computed live from your current Roofline and collective fabric configuration.',
    ],
    verdictSummary: 'Live Roofline and multi-GPU collective simulation across your chosen parameters.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Bottleneck Trace',
  '3. Quantitative Breakdown',
  '4. Verdict',
] as const;

export function GpuCollectiveRooflineLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('roofline-hbm-fusion');
  const [step, setStep] = useState<number>(0); // Step-0 POE start
  const [prediction, setPrediction] = useState<string | null>(null);

  // Live sandbox state (used in Preset 5)
  const [customAi, setCustomAi] = useState<number>(64);
  const [customInterconnect, setCustomInterconnect] = useState<InterconnectKind>('hbm3');
  const [customGpus, setCustomGpus] = useState<number>(16);
  const [customMsgMb, setCustomMsgMb] = useState<number>(128);
  const [simtPadded, setSimtPadded] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const ai = presetId === 'custom-sandbox' ? customAi : preset.ai;
  const interconnect = presetId === 'custom-sandbox' ? customInterconnect : preset.interconnect;
  const gpuCount = presetId === 'custom-sandbox' ? customGpus : preset.gpuCount;
  const msgMb = presetId === 'custom-sandbox' ? customMsgMb : preset.msgMb;

  const activeBwTbs = interconnect === 'hbm3' ? HBM3_BW_TBS : PCIE5_BW_TBS;
  const ridgePoint = H100_PEAK_TFLOPS / activeBwTbs;
  const attainedTflops = Math.min(H100_PEAK_TFLOPS, activeBwTbs * ai);
  const isComputeBound = ai >= ridgePoint;
  const utilizationPct = (attainedTflops / H100_PEAK_TFLOPS) * 100;

  // Collective math (M in MB, BW in GB/s -> ms)
  const ringFactor = (2 * (gpuCount - 1)) / gpuCount;
  const ringBytesMb = ringFactor * msgMb;
  const ringHops = 2 * (gpuCount - 1);
  const ringLatUs = ringHops * HOP_LATENCY_US;
  const ringBwUs = ((ringBytesMb / 1024) / NVLINK_BW_GBS) * 1e6;
  const ringTotalUs = ringLatUs + ringBwUs;

  const treeHops = 2 * Math.ceil(Math.log2(gpuCount));
  const treeLatUs = treeHops * HOP_LATENCY_US;
  const treeTotalUs = treeLatUs + ringBwUs;

  const nvlsBytesMb = msgMb; // 1x send into NVSwitch (1x recv concurrently over bidirectional fabric)
  const nvlsLatUs = 2 * HOP_LATENCY_US; // GPU -> NVSwitch -> GPU
  const nvlsBwUs = ((nvlsBytesMb / 1024) / NVLINK_BW_GBS) * 1e6;
  const nvlsTotalUs = nvlsLatUs + nvlsBwUs;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'simt-bank-conflict') {
      setSimtPadded(false);
    }
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.gpu-lab-anim',
        { opacity: 0.55, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    {
      scope: containerRef,
      dependencies: [step, presetId, ai, interconnect, gpuCount, msgMb, simtPadded, reducedMotion],
    }
  );

  const showDetail = step >= 1;
  const showBreakdown = step >= 2;
  const showVerdict = step >= 3;

  // In Preset 1, automatically toggle padded preview once step >= 2 unless user toggles manually
  const effectivePadded = presetId === 'simt-bank-conflict' ? (step >= 2 ? true : simtPadded) : simtPadded;

  const effectiveTruth =
    presetId === 'custom-sandbox'
      ? isComputeBound
        ? 'compute-bound'
        : 'memory-bound'
      : preset.correctOptionId;

  const predictionMatched = prediction !== null && prediction === effectiveTruth;

  // Roofline SVG log-log mapping
  const svgW = 820;
  const svgH = 264;
  const padL = 64;
  const padR = 28;
  const padT = 28;
  const padB = 38;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const minLogX = Math.log10(0.25);
  const maxLogX = Math.log10(2048);
  const minLogY = Math.log10(0.5);
  const maxLogY = Math.log10(2048);

  const xOfAi = (val: number) => {
    const clamped = Math.max(0.25, Math.min(2048, val));
    return padL + ((Math.log10(clamped) - minLogX) / (maxLogX - minLogX)) * plotW;
  };
  const yOfTflops = (val: number) => {
    const clamped = Math.max(0.5, Math.min(2048, val));
    return padT + plotH - ((Math.log10(clamped) - minLogY) / (maxLogY - minLogY)) * plotH;
  };

  const buildRooflinePath = (bwTbs: number) => {
    const r = H100_PEAK_TFLOPS / bwTbs;
    const x0 = xOfAi(0.25);
    const y0 = yOfTflops(bwTbs * 0.25);
    if (r <= 2048) {
      const xr = xOfAi(r);
      const yr = yOfTflops(H100_PEAK_TFLOPS);
      const xEnd = xOfAi(2048);
      return `M ${x0.toFixed(1)} ${y0.toFixed(1)} L ${xr.toFixed(1)} ${yr.toFixed(1)} L ${xEnd.toFixed(1)} ${yr.toFixed(1)}`;
    }
    const xEnd = xOfAi(2048);
    const yEnd = yOfTflops(bwTbs * 2048);
    return `M ${x0.toFixed(1)} ${y0.toFixed(1)} L ${xEnd.toFixed(1)} ${yEnd.toFixed(1)}`;
  };

  const bannerClass = !showVerdict
    ? ''
    : preset.mode === 'roofline' && !isComputeBound && interconnect === 'pcie5'
    ? 'lab-banner--danger'
    : preset.mode === 'roofline' && !isComputeBound
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="GPU SIMT Banking, Roofline Model & Multi-GPU Collective Lab"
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
              setSimtPadded(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset selector */}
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

        {/* Step indicator pills */}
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

        {/* Preset 5 Live Sliders */}
        {presetId === 'custom-sandbox' && (
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div className="lab-grid-4">
              <label className="slider-control">
                <span className="mono">
                  AI (FLOP/B): <strong>{customAi}</strong>
                </span>
                <input
                  type="range"
                  min={1}
                  max={512}
                  step={1}
                  value={customAi}
                  onChange={(e) => setCustomAi(Number(e.target.value))}
                />
              </label>
              <div className="slider-control">
                <span className="mono">Memory Boundary:</span>
                <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.15rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${customInterconnect === 'hbm3' ? 'active' : ''}`}
                    onClick={() => setCustomInterconnect('hbm3')}
                  >
                    HBM3 (3.35 TB/s)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${customInterconnect === 'pcie5' ? 'active' : ''}`}
                    onClick={() => setCustomInterconnect('pcie5')}
                  >
                    PCIe5 (64 GB/s)
                  </button>
                </div>
              </div>
              <label className="slider-control">
                <span className="mono">
                  GPUs (N): <strong>{customGpus}</strong>
                </span>
                <input
                  type="range"
                  min={2}
                  max={64}
                  step={2}
                  value={customGpus}
                  onChange={(e) => setCustomGpus(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono">
                  Tensor M: <strong>{customMsgMb} MB</strong>
                </span>
                <input
                  type="range"
                  min={1}
                  max={512}
                  step={1}
                  value={customMsgMb}
                  onChange={(e) => setCustomMsgMb(Number(e.target.value))}
                />
              </label>
            </div>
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

        {/* Mode A: SIMT 32-Bank Shared-Memory Visualizer */}
        {preset.mode === 'simt' && (
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem', gap: '0.4rem' }}>
              <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
                {preset.title}
              </strong>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <button
                  type="button"
                  className={`step-btn ${!effectivePadded ? 'active' : ''}`}
                  onClick={() => setSimtPadded(false)}
                >
                  s[32][32] Unpadded (Stride 32)
                </button>
                <button
                  type="button"
                  className={`step-btn ${effectivePadded ? 'active' : ''}`}
                  onClick={() => setSimtPadded(true)}
                >
                  s[32][33] +1 Padding (Stride 33)
                </button>
              </div>
            </div>

            <svg
              viewBox="0 0 820 218"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="32-bank shared memory mapping for warp column access showing 32-way conflict on stride 32 versus conflict-free access on stride 33"
            >
              <rect x="10" y="10" width="800" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
                Warp Threads (tid = 0..7 shown of 32) → Shared-Memory Bank Mapping: bank = word_addr mod 32
              </text>

              {/* Thread boxes on top row (0..7) */}
              {Array.from({ length: 8 }, (_, tid) => {
                const bx = 28 + tid * 72;
                const stride = effectivePadded ? 33 : 32;
                const targetBank = (tid * stride) % 32;
                return (
                  <g key={tid} className="gpu-lab-anim">
                    <rect
                      x={bx}
                      y={48}
                      width={62}
                      height={34}
                      rx={6}
                      fill="var(--accent-soft)"
                      stroke="var(--accent)"
                      strokeWidth="1.4"
                    />
                    <text x={bx + 31} y={64} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      T{tid}
                    </text>
                    <text x={bx + 31} y={77} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      s[{tid}][0]
                    </text>

                    {/* Arrow down to target bank */}
                    {showDetail && (
                      <line
                        x1={bx + 31}
                        y1={82}
                        x2={effectivePadded ? bx + 31 : 59}
                        y2={132}
                        stroke={effectivePadded ? 'var(--ok)' : 'var(--danger)'}
                        strokeWidth={effectivePadded ? 1.8 : 1.5}
                        strokeDasharray={effectivePadded ? undefined : '4 2'}
                      />
                    )}
                    {showDetail && (
                      <text
                        x={bx + 31}
                        y={108}
                        textAnchor="middle"
                        fontSize="8.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={effectivePadded ? 'var(--ok)' : 'var(--danger)'}
                      >
                        B{targetBank}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* 8 visible Banks (0..7) */}
              {Array.from({ length: 8 }, (_, bank) => {
                const bx = 28 + bank * 72;
                const isConflict = showDetail && !effectivePadded && bank === 0;
                const isOk = showDetail && effectivePadded;
                return (
                  <g key={bank} className="gpu-lab-anim">
                    <rect
                      x={bx}
                      y={134}
                      width={62}
                      height={44}
                      rx={6}
                      fill={
                        isConflict
                          ? 'var(--danger-soft)'
                          : isOk
                          ? 'var(--ok-soft)'
                          : 'var(--bg-subtle)'
                      }
                      stroke={
                        isConflict
                          ? 'var(--danger)'
                          : isOk
                          ? 'var(--ok)'
                          : 'var(--border-strong)'
                      }
                      strokeWidth={isConflict || isOk ? 1.8 : 1.2}
                    />
                    <text x={bx + 31} y={154} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      Bank {bank}
                    </text>
                    <text
                      x={bx + 31}
                      y={170}
                      textAnchor="middle"
                      fontSize="8.6"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={isConflict ? 'var(--danger)' : isOk ? 'var(--ok)' : 'var(--text-muted)'}
                    >
                      {!showDetail
                        ? 'idle'
                        : isConflict
                        ? '32 hits!'
                        : isOk
                        ? '1 hit'
                        : '0 hits'}
                    </text>
                  </g>
                );
              })}

              {/* Right-hand status card clear of nodes */}
              <rect
                x="616"
                y="48"
                width="176"
                height="130"
                rx="8"
                fill="var(--bg-subtle)"
                stroke={!showDetail ? 'var(--border-strong)' : effectivePadded ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="1.5"
              />
              <text x="704" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                Warp Memory Replay
              </text>
              <text
                x="704"
                y="102"
                textAnchor="middle"
                fontSize="15"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={!showDetail ? 'var(--text-muted)' : effectivePadded ? 'var(--ok)' : 'var(--danger)'}
              >
                {!showDetail ? 'Step 1+ →' : effectivePadded ? '1 Cycle' : '32 Cycles'}
              </text>
              <text x="704" y="126" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
                {effectivePadded ? 'Stride 33: coprime to 32' : 'Stride 32: all mod 32 = 0'}
              </text>
              <text x="704" y="144" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {effectivePadded ? 'Throughput: 100% (128 B/cyc)' : 'Throughput: 3.1% (1/32)'}
              </text>
              <text x="704" y="164" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                Padding overhead: +3.1% SRAM
              </text>
            </svg>
          </div>
        )}

        {/* Mode B: Roofline Log-Log Visualizer */}
        {preset.mode === 'roofline' && (
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem', gap: '0.4rem' }}>
              <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
                {preset.title}
              </strong>
              <div style={{ display: 'flex', gap: '0.65rem', fontSize: '0.72rem' }} className="mono">
                <span style={{ color: 'var(--ok)' }}>— HBM3 Roof (3.35 TB/s)</span>
                <span style={{ color: 'var(--danger)' }}>-- PCIe Gen5 Roof (64 GB/s)</span>
                <span style={{ color: 'var(--accent)' }}>● Active Kernel</span>
              </div>
            </div>

            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
              role="img"
              aria-label="Log-log Roofline plot comparing H100 HBM3 ceiling versus PCIe Gen5 ceiling and active kernel arithmetic intensity"
            >
              <rect x="8" y="8" width={svgW - 16} height={svgH - 16} rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />

              {/* Y-axis ticks */}
              {[1, 10, 100, 989].map((yv) => (
                <g key={yv}>
                  <line x1={padL} y1={yOfTflops(yv)} x2={svgW - padR} y2={yOfTflops(yv)} stroke="var(--border)" strokeDasharray="3 3" />
                  <text x={padL - 8} y={yOfTflops(yv) + 3.5} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    {yv === 989 ? '989T' : `${yv}T`}
                  </text>
                </g>
              ))}

              {/* X-axis ticks */}
              {[0.25, 1, 4, 16, 64, 295, 1024].map((xv) => (
                <g key={xv}>
                  <line x1={xOfAi(xv)} y1={padT} x2={xOfAi(xv)} y2={padT + plotH} stroke="var(--border)" strokeDasharray="2 4" />
                  <text x={xOfAi(xv)} y={svgH - 14} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    {xv === 295 ? '295*' : xv}
                  </text>
                </g>
              ))}
              <text x={padL + plotW / 2} y={svgH - 2} textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
                Arithmetic Intensity (FLOP / Byte, log scale)
              </text>

              {/* HBM3 Roofline */}
              <path d={buildRooflinePath(HBM3_BW_TBS)} fill="none" stroke="var(--ok)" strokeWidth="2.6" />
              {/* PCIe Gen5 Roofline */}
              <path d={buildRooflinePath(PCIE5_BW_TBS)} fill="none" stroke="var(--danger)" strokeWidth="2.1" strokeDasharray="5 3" />

              {/* HBM3 Ridge marker */}
              {showDetail && (
                <g className="gpu-lab-anim">
                  <line
                    x1={xOfAi(295.2)}
                    y1={yOfTflops(H100_PEAK_TFLOPS)}
                    x2={xOfAi(295.2)}
                    y2={padT + plotH}
                    stroke="var(--warn)"
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                  />
                  <rect x={xOfAi(295.2) - 58} y={padT + plotH - 26} width={116} height={20} rx={5} fill="var(--warn-soft)" stroke="var(--warn-border)" />
                  <text x={xOfAi(295.2)} y={padT + plotH - 12} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    I* = 295.2 FLOP/B
                  </text>
                </g>
              )}

              {/* Active Operating Point */}
              <g className="gpu-lab-anim">
                <line
                  x1={xOfAi(ai)}
                  y1={yOfTflops(attainedTflops)}
                  x2={xOfAi(ai)}
                  y2={padT + plotH}
                  stroke="var(--accent)"
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={xOfAi(ai)}
                  cy={yOfTflops(attainedTflops)}
                  r="6"
                  fill={isComputeBound ? 'var(--ok)' : interconnect === 'pcie5' ? 'var(--danger)' : 'var(--accent)'}
                  stroke="#ffffff"
                  strokeWidth="1.6"
                />
                {showDetail && (
                  <g>
                    <rect
                      x={Math.min(svgW - padR - 188, Math.max(padL + 6, xOfAi(ai) - 92))}
                      y={Math.max(padT + 4, yOfTflops(attainedTflops) - 32)}
                      width={184}
                      height={22}
                      rx={5}
                      fill="var(--bg-subtle)"
                      stroke="var(--accent-border)"
                    />
                    <text
                      x={Math.min(svgW - padR - 96, Math.max(padL + 98, xOfAi(ai)))}
                      y={Math.max(padT + 18, yOfTflops(attainedTflops) - 18)}
                      textAnchor="middle"
                      fontSize="9.3"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {ai} FLOP/B → {attainedTflops.toFixed(1)} TFLOPS
                    </text>
                  </g>
                )}
              </g>

              {/* Preset 2 secondary unfused reference marker (16 FLOP/B) */}
              {presetId === 'roofline-hbm-fusion' && showDetail && (
                <g className="gpu-lab-anim">
                  <circle cx={xOfAi(16)} cy={yOfTflops(16 * HBM3_BW_TBS)} r="5" fill="var(--warn)" stroke="#ffffff" strokeWidth="1.3" />
                  <rect x={xOfAi(16) - 66} y={yOfTflops(16 * HBM3_BW_TBS) + 10} width={132} height={20} rx={5} fill="var(--warn-soft)" stroke="var(--warn-border)" />
                  <text x={xOfAi(16)} y={yOfTflops(16 * HBM3_BW_TBS) + 23} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    Unfused: 16 → 53.6T
                  </text>
                </g>
              )}
            </svg>
          </div>
        )}

        {/* Mode C: Multi-GPU Collective Visualizer (Preset 4) */}
        {preset.mode === 'collective' && (
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)', display: 'block', marginBottom: '0.4rem' }}>
              {preset.title}
            </strong>
            <svg
              viewBox="0 0 820 212"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Comparison of 8-GPU Ring AllReduce versus Double Binary Tree versus NVSwitch NVLS AllReduce"
            >
              {/* Card A: Ring AllReduce */}
              <rect x="12" y="10" width="256" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="140" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
                1. Ring AllReduce (2 Phases)
              </text>
              <circle cx="140" cy="102" r="46" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 3" />
              {Array.from({ length: 8 }, (_, i) => {
                const ang = (i / 8) * Math.PI * 2 - Math.PI / 2;
                const cx = 140 + 46 * Math.cos(ang);
                const cy = 102 + 46 * Math.sin(ang);
                return (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
                    <text x={cx} y={cy + 3.5} textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      G{i}
                    </text>
                  </g>
                );
              })}
              <text x="140" y="172" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showDetail ? `${ringBytesMb.toFixed(0)} MB/GPU · ${ringHops} hops` : '2(N−1)/N · M bytes/GPU'}
              </text>
              <text x="140" y="188" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                Reduce-Scatter + AllGather
              </text>

              {/* Card B: Double Binary Tree */}
              <rect x="282" y="10" width="256" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
              <text x="410" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
                2. Double Binary Tree
              </text>
              <line x1="410" y1="64" x2="355" y2="104" stroke="var(--purple)" strokeWidth="1.6" />
              <line x1="410" y1="64" x2="465" y2="104" stroke="var(--purple)" strokeWidth="1.6" />
              <line x1="355" y1="104" x2="325" y2="140" stroke="var(--purple)" strokeWidth="1.4" />
              <line x1="355" y1="104" x2="385" y2="140" stroke="var(--purple)" strokeWidth="1.4" />
              <line x1="465" y1="104" x2="435" y2="140" stroke="var(--purple)" strokeWidth="1.4" />
              <line x1="465" y1="104" x2="495" y2="140" stroke="var(--purple)" strokeWidth="1.4" />
              {[
                { x: 410, y: 64, lbl: 'G0' },
                { x: 355, y: 104, lbl: 'G1' },
                { x: 465, y: 104, lbl: 'G2' },
                { x: 325, y: 140, lbl: 'G3' },
                { x: 385, y: 140, lbl: 'G4' },
                { x: 435, y: 140, lbl: 'G5' },
                { x: 495, y: 140, lbl: 'G6' },
              ].map((n) => (
                <g key={n.lbl}>
                  <circle cx={n.x} cy={n.y} r="10.5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
                  <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {n.lbl}
                  </text>
                </g>
              ))}
              <text x="410" y="172" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showDetail ? `${ringBytesMb.toFixed(0)} MB/GPU · ${treeHops} hops` : 'O(log₂ N) latency depth'}
              </text>
              <text x="410" y="188" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                2 complementary trees keep full BW
              </text>

              {/* Card C: NVSwitch NVLS */}
              <rect x="552" y="10" width="256" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
              <text x="680" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
                3. NVSwitch NVLS (In-Fabric)
              </text>
              <rect x="612" y="56" width="136" height="34" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
              <text x="680" y="77" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                NVSwitch SHARP ALU
              </text>
              {[590, 626, 662, 698, 734, 770].map((gx, idx) => (
                <g key={idx}>
                  <line x1={gx} y1="132" x2="680" y2="90" stroke="var(--ok)" strokeWidth="1.4" />
                  <rect x={gx - 13} y="132" width="26" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
                  <text x={gx} y="145" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    G{idx}
                  </text>
                </g>
              ))}
              <text x="680" y="172" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showDetail ? `${nvlsBytesMb} MB send + ${nvlsBytesMb} MB recv` : '1·M send · 1 switch hop'}
              </text>
              <text x="680" y="188" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                Switch hardware sums &amp; multicasts
              </text>
            </svg>
          </div>
        )}

        {/* Step 2+ Quantitative Metrics Row */}
        {showBreakdown && (
          <div className="lab-grid-3 gpu-lab-anim">
            <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
              <div className="panel-box-title" style={{ fontSize: '0.78rem' }}>
                Roofline Operating Point
              </div>
              <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: isComputeBound ? 'var(--ok)' : 'var(--warn)' }}>
                {attainedTflops.toFixed(1)} TFLOPS ({utilizationPct.toFixed(1)}% peak)
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Ridge I* = {ridgePoint.toFixed(1)} FLOP/B · {isComputeBound ? 'Compute-Bound' : 'Memory-Bound'}
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
              <div className="panel-box-title" style={{ fontSize: '0.78rem' }}>
                Ring vs. Tree ({gpuCount} GPUs, {msgMb} MB)
              </div>
              <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)' }}>
                Ring: {ringTotalUs.toFixed(0)} µs ({ringBytesMb.toFixed(0)} MB)
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Tree: {treeTotalUs.toFixed(0)} µs ({treeHops} hops vs. {ringHops})
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
              <div className="panel-box-title" style={{ fontSize: '0.78rem' }}>
                NVLS In-Switch AllReduce
              </div>
              <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ok)' }}>
                NVLS: {nvlsTotalUs.toFixed(0)} µs ({nvlsBytesMb} MB send)
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                {(ringTotalUs / nvlsTotalUs).toFixed(2)}× faster than Ring on this tensor
              </div>
            </div>
          </div>
        )}

        {/* Step Summary Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            {showVerdict && <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />}
            <div style={{ fontSize: '0.82rem', lineHeight: 1.45 }}>
              <strong>{STEP_LABELS[step]}:</strong>{' '}
              {presetId === 'custom-sandbox' && step === 3
                ? `At AI = ${ai} FLOP/B on ${interconnect === 'hbm3' ? 'HBM3 (3.35 TB/s)' : 'PCIe Gen5 (64 GB/s)'}, ridge I* = ${ridgePoint.toFixed(1)} FLOP/B → ${
                    isComputeBound ? 'Compute-Bound' : 'Memory-Bound'
                  } at ${attainedTflops.toFixed(1)} TFLOPS. Across ${gpuCount} GPUs (${msgMb} MB), Ring sends ${ringBytesMb.toFixed(
                    0
                  )} MB (${ringTotalUs.toFixed(0)} µs) vs. NVLS ${nvlsBytesMb} MB (${nvlsTotalUs.toFixed(0)} µs).`
                : preset.stepSummaries[step]}
            </div>
          </div>
        </div>

        {/* Verdict POE Check */}
        {showVerdict && (
          <div className={`lab-banner gpu-lab-anim ${prediction === null ? '' : predictionMatched ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
            <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
              <strong>
                {prediction === null
                  ? 'POE Check (no prediction selected): '
                  : predictionMatched
                  ? 'Prediction Confirmed: '
                  : 'Prediction Mismatch — Observe Why: '}
              </strong>
              {presetId === 'custom-sandbox'
                ? `Your active point (${ai} FLOP/B, ${interconnect.toUpperCase()}) is ${
                    isComputeBound ? 'Compute-Bound' : 'Memory-Bound'
                  } (${attainedTflops.toFixed(1)} / ${H100_PEAK_TFLOPS} TFLOPS).`
                : preset.verdictSummary}
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
