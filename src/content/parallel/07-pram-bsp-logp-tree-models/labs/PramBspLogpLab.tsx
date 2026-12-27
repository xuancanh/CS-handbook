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

type PresetId = 'erew-vs-crcw' | 'wyllie-pointer-jumping' | 'bsp-logp-cliff' | 'custom-sandbox';
type LabMode = 'pram' | 'wyllie' | 'bsp';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  mode: LabMode;
  p: number;
  workUs: number;
  msgKiB: number;
  latUs: number;
  gapUsPerKiB: number;
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'erew-vs-crcw': {
    id: 'erew-vs-crcw',
    shortLabel: '1. EREW vs CRCW OR',
    title: '8-Input Boolean OR: EREW Binary Tree (3 Rounds) vs. CRCW Common (1 Round)',
    mode: 'pram',
    p: 8,
    workUs: 1000,
    msgKiB: 64,
    latUs: 10,
    gapUsPerKiB: 0.08,
    question:
      'Eight processors hold bits [0, 0, 1, 0, 0, 1, 0, 0]. How many synchronous PRAM steps do EREW vs. CRCW (Common) need to compute the 8-way OR?',
    options: [
      { id: 'both-1', label: 'Both finish in 1 step using shared registers' },
      { id: 'erew3-crcw1', label: 'EREW takes 3 steps (log₂ 8); CRCW Common takes 1 step' },
      { id: 'erew8-crcw3', label: 'EREW takes 8 steps; CRCW Common takes 3 steps' },
      { id: 'crew1', label: 'CREW finishes in 1 step without concurrent writes' },
    ],
    correctOptionId: 'erew3-crcw1',
    stepSummaries: [
      'Inspect the 8-bit input array x[0..7] = [0, 0, 1, 0, 0, 1, 0, 0]. Under EREW/CREW, no two processors may write the same cell simultaneously; under CRCW Common, processors may concurrently write the identical value 1.',
      'Round 1: EREW reduces adjacent pairs (x[0]∨x[1], x[2]∨x[3], x[4]∨x[5], x[6]∨x[7]) -> [0, 1, 1, 0]. Meanwhile, CRCW Common has every processor with x[i]=1 write 1 to out=1 in ONE step!',
      'Round 2 & 3 (EREW only): Round 2 halves [0, 1, 1, 0] -> [1, 1]; Round 3 produces final out = 1. Even CREW cannot beat Ω(log n) for n-way OR (Cook–Dwork–Reischuk theorem).',
      'Verdict: Strict model separation! EREW/CREW require Θ(log n) = 3 steps, whereas CRCW (Common) finishes in O(1) = 1 step. On real silicon, hardware arbitrates concurrent writes via bus/cache-coherence stalls.',
    ],
    verdictSummary:
      'EREW needs log₂(8) = 3 synchronous rounds (Cook–Dwork–Reischuk lower bound Ω(log n) even for CREW), while CRCW Common solves n-way OR in O(1) = 1 round.',
  },
  'wyllie-pointer-jumping': {
    id: 'wyllie-pointer-jumping',
    shortLabel: '2. Wyllie List Ranking',
    title: 'Wyllie Pointer Jumping on 8-Node Linked List (O(log n) Span, O(n log n) Work)',
    mode: 'wyllie',
    p: 8,
    workUs: 1000,
    msgKiB: 64,
    latUs: 10,
    gapUsPerKiB: 0.08,
    question:
      'An 8-node linked list (0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → nil) has unit edge weights. After Round 2 of Wyllie Pointer Jumping, what is dist[0] and how many work steps have run?',
    options: [
      { id: 'd2-w8', label: 'dist[0] = 2 (work = 8)' },
      { id: 'd4-w16', label: 'dist[0] = 4 (jumps 4 hops; 16 work ops across 2 rounds)' },
      { id: 'd7-w24', label: 'dist[0] = 7 (already complete in Round 2)' },
      { id: 'd8-w64', label: 'dist[0] = 8 (work = 64)' },
    ],
    correctOptionId: 'd4-w16',
    stepSummaries: [
      'Inspect initial list state (Round 0): each node i ≠ 7 holds next[i] = i + 1 and rank[i] = 1; tail node 7 holds next[7] = nil and rank[7] = 0. Total list ranks to find: [7, 6, 5, 4, 3, 2, 1, 0].',
      'Round 1 (jump 1 → 2 hops): every node with next[i] ≠ nil executes rank[i] += rank[next[i]]; next[i] = next[next[i]]. Nodes 0..5 now jump 2 hops (rank = 2); node 6 hits nil with rank = 1.',
      'Round 2 (jump 2 → 4 hops): nodes 0..3 add rank[next[i]], doubling span to 4 hops! Node 0 now points to node 4 with rank[0] = 4; nodes 4..6 have reached nil with final ranks [3, 2, 1]. Work so far = 16 ops.',
      'Round 3 (jump 4 → 8 hops, Verdict): all remaining nodes reach nil with exact ranks [7, 6, 5, 4, 3, 2, 1, 0] in log₂(8) = 3 rounds! Total work = n log₂ n = 24 ops (Helman–JáJá cuts this to O(n)).',
    ],
    verdictSummary:
      'Wyllie Pointer Jumping doubles hop distance every round (1 → 2 → 4 → 8), completing 8-node list ranking in 3 rounds (O(log n) span) at O(n log n) = 24 work operations.',
  },
  'bsp-logp-cliff': {
    id: 'bsp-logp-cliff',
    shortLabel: '3. BSP/LogGP Cliff',
    title: 'Strong-Scaling Cliff: W = 2,400 μs Compute vs. BSP/LogGP AllReduce Barrier (h·g + l)',
    mode: 'bsp',
    p: 64,
    workUs: 2400,
    msgKiB: 512,
    latUs: 18,
    gapUsPerKiB: 0.12,
    question:
      'A superstep has W = 2,400 μs total work and a 512 KiB AllReduce per step (L = 18 μs, o = 2 μs, G = 0.12 μs/KiB). Using LogGP tree-barrier + ring-bandwidth bounds, where does scaling stall?',
    options: [
      { id: 'linear-256', label: 'Scales linearly up to P = 256 nodes' },
      { id: 'cliff-16-32', label: 'Peaks around P = 16–32 (~13×), then degrades as L·log₂P + 2mG dominates w = W/P' },
      { id: 'zero-comm', label: 'Communication drops to 0 as P increases' },
      { id: 'no-benefit', label: 'Never beats P = 1 even at P = 2' },
    ],
    correctOptionId: 'cliff-16-32',
    stepSummaries: [
      'Inspect parameters before stepping: W = 2,400 μs serial compute, m = 512 KiB AllReduce per superstep, network latency L = 18 μs, CPU injection overhead o = 2 μs, bulk gap G = 0.12 μs/KiB (~8.3 GiB/s).',
      'Plot strong scaling P ∈ [1, 128]: local compute w = W/P falls hyperbolically (2400 → 150 → 37.5 μs), while BSP/LogGP barrier + bulk transfer 2⌈log₂P⌉(L + 2o) + 2((P−1)/P)mG rises past 340 μs!',
      'Decompose P = 64: compute is only 37.5 μs (10%), whereas LogGP latency 12×22 = 264 μs plus bulk gap 121 μs consumes 385 μs (91% communication/barrier)! Optimum was P* = 16 (total ~341 μs vs. 422 μs at P=64).',
      'Verdict: Analytical BSP/LogGP catches the P = 16 strong-scaling cliff BEFORE writing MPI/CUDA code! Coarsening supersteps (larger W) or fusing barriers is mandatory past P = 16.',
    ],
    verdictSummary:
      'At P = 64, w = 37.5 μs is dwarfed by barrier latency 264 μs + bulk transfer 121 μs (total 422.5 μs), which is slower than P = 16 (341 μs). Strong scaling collapses past P* = 16.',
  },
  'custom-sandbox': {
    id: 'custom-sandbox',
    shortLabel: '4. Custom LogGP Sandbox',
    title: 'Interactive BSP + LogGP Strong-Scaling Predictor (Tune P, W, m, L, G)',
    mode: 'bsp',
    p: 32,
    workUs: 3200,
    msgKiB: 256,
    latUs: 12,
    gapUsPerKiB: 0.10,
    question:
      'Adjust P, superstep work W, payload m, latency L, and gap G below. Predict whether your chosen node count P stays compute-dominated (w > comm+barrier) or crosses into the synchronization cliff.',
    options: [
      { id: 'compute-dom', label: 'Compute-dominated (w ≥ comm + barrier, healthy scaling)' },
      { id: 'comm-cliff', label: 'Communication/barrier cliff (comm + barrier > w)' },
    ],
    correctOptionId: 'comm-cliff',
    stepSummaries: [
      'Configure your target cluster P, superstep work W, AllReduce size m, LogP latency L, and LogGP bulk gap G. Predict whether compute or barrier+communication dominates at P.',
      'Compare ideal linear speedup against the analytical BSP/LogGP runtime curve T(P) = W/P + 2⌈log₂P⌉(L + 2o) + 2((P−1)/P)mG across P ∈ [1, 256].',
      'Inspect the three-way superstep budget at your active P: Compute (W/P), LogP Barrier Latency (2⌈log₂P⌉(L + 2o)), and Bulk Gap Transfer (2((P−1)/P)mG).',
      'Verdict evaluated live from your current (P, W, m, L, G) parameters.',
    ],
    verdictSummary: 'Live BSP + LogGP strong-scaling analysis across your selected hardware and workload parameters.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Model Step / Curve',
  '3. Cost / State Trace',
  '4. Verdict',
] as const;

const PRAM_INPUT = [0, 0, 1, 0, 0, 1, 0, 0];

interface WyllieRound {
  round: number;
  label: string;
  next: Array<number | null>;
  rank: number[];
  opsThisRound: number;
}

const WYLLIE_ROUNDS: WyllieRound[] = [
  {
    round: 0,
    label: 'Init (1-hop)',
    next: [1, 2, 3, 4, 5, 6, 7, null],
    rank: [1, 1, 1, 1, 1, 1, 1, 0],
    opsThisRound: 0,
  },
  {
    round: 1,
    label: 'Round 1 (2-hop)',
    next: [2, 3, 4, 5, 6, 7, null, null],
    rank: [2, 2, 2, 2, 2, 2, 1, 0],
    opsThisRound: 8,
  },
  {
    round: 2,
    label: 'Round 2 (4-hop)',
    next: [4, 5, 6, 7, null, null, null, null],
    rank: [4, 4, 4, 4, 3, 2, 1, 0],
    opsThisRound: 16,
  },
  {
    round: 3,
    label: 'Round 3 (8-hop Done)',
    next: [null, null, null, null, null, null, null, null],
    rank: [7, 6, 5, 4, 3, 2, 1, 0],
    opsThisRound: 24,
  },
];

function computeBspLoggp(p: number, workUs: number, msgKiB: number, latUs: number, gapUsPerKiB: number) {
  if (p <= 1) {
    return { computeUs: workUs, barrierUs: 0, bwUs: 0, totalUs: workUs };
  }
  const oUs = 2.0; // LogP per-message send/recv CPU overhead
  const log2P = Math.ceil(Math.log2(p));
  const computeUs = workUs / p;
  const barrierUs = 2 * log2P * (latUs + 2 * oUs);
  const bwUs = 2 * ((p - 1) / p) * msgKiB * gapUsPerKiB;
  return {
    computeUs,
    barrierUs,
    bwUs,
    totalUs: computeUs + barrierUs + bwUs,
  };
}

export function PramBspLogpLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('bsp-logp-cliff');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  const [customP, setCustomP] = useState<number>(32);
  const [customW, setCustomW] = useState<number>(3200);
  const [customM, setCustomM] = useState<number>(256);
  const [customL, setCustomL] = useState<number>(12);
  const [customG, setCustomG] = useState<number>(0.1);

  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const activeP = presetId === 'custom-sandbox' ? customP : preset.p;
  const activeW = presetId === 'custom-sandbox' ? customW : preset.workUs;
  const activeM = presetId === 'custom-sandbox' ? customM : preset.msgKiB;
  const activeL = presetId === 'custom-sandbox' ? customL : preset.latUs;
  const activeG = presetId === 'custom-sandbox' ? customG : preset.gapUsPerKiB;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.pram-anim-target',
        { opacity: 0.52, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, activeP, activeW, activeM, activeL, activeG, reducedMotion] }
  );

  const activeBsp = computeBspLoggp(activeP, activeW, activeM, activeL, activeG);
  const commTotal = activeBsp.barrierUs + activeBsp.bwUs;
  const isCommCliff = commTotal > activeBsp.computeUs;

  // Sweep P = 1..256 to find optimal P* for BSP presets
  const pSamples = [1, 2, 4, 8, 16, 32, 64, 128, 256];
  let bestP = 1;
  let bestTime = activeW;
  for (const ps of pSamples) {
    const res = computeBspLoggp(ps, activeW, activeM, activeL, activeG);
    if (res.totalUs < bestTime) {
      bestTime = res.totalUs;
      bestP = ps;
    }
  }

  const effectiveTruth =
    presetId === 'custom-sandbox'
      ? isCommCliff
        ? 'comm-cliff'
        : 'compute-dom'
      : preset.correctOptionId;
  const predictionMatched = prediction !== null && prediction === effectiveTruth;

  const showDetails = step >= 1;
  const showTrace = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.mode === 'bsp' && isCommCliff
    ? 'lab-banner--danger'
    : 'lab-banner--ok';

  // SVG scaling curve coordinates for BSP mode
  const svgW = 820;
  const svgH = 224;
  const padL = 56;
  const padR = 26;
  const padT = 24;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const maxSpeedupY = Math.max(
    16,
    ...pSamples.map((ps) => activeW / computeBspLoggp(ps, activeW, activeM, activeL, activeG).totalUs)
  );
  const ceilY = Math.ceil(maxSpeedupY / 4) * 4;
  const idxToX = (idx: number) => padL + (idx / (pSamples.length - 1)) * plotW;
  const spToY = (sp: number) => padT + plotH - Math.min(1, Math.max(0, sp / ceilY)) * plotH;

  const bspPath = pSamples
    .map((ps, idx) => {
      const sp = activeW / computeBspLoggp(ps, activeW, activeM, activeL, activeG).totalUs;
      return `${idx === 0 ? 'M' : 'L'} ${idxToX(idx).toFixed(1)} ${spToY(sp).toFixed(1)}`;
    })
    .join(' ');

  const activeSpeedup = activeW / activeBsp.totalUs;
  const activeIdxFloat = Math.log2(Math.max(1, activeP));
  const activeX = padL + (activeIdxFloat / 8) * plotW;

  return (
    <CustomLab
      title="PRAM Hierarchy, Wyllie Pointer Jumping & BSP/LogGP Strong-Scaling Lab"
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

        {/* Step pills */}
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

        {/* Custom sandbox sliders */}
        {presetId === 'custom-sandbox' && (
          <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
            <div className="lab-grid-3">
              <label className="slider-control">
                <span className="mono">
                  Nodes P: <strong>{customP}</strong>
                </span>
                <input
                  type="range"
                  min={2}
                  max={256}
                  step={2}
                  value={customP}
                  onChange={(e) => setCustomP(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono">
                  Work W: <strong>{customW} μs</strong>
                </span>
                <input
                  type="range"
                  min={400}
                  max={10000}
                  step={200}
                  value={customW}
                  onChange={(e) => setCustomW(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono">
                  Payload m: <strong>{customM} KiB</strong>
                </span>
                <input
                  type="range"
                  min={16}
                  max={2048}
                  step={16}
                  value={customM}
                  onChange={(e) => setCustomM(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono">
                  Latency L: <strong>{customL} μs</strong>
                </span>
                <input
                  type="range"
                  min={2}
                  max={40}
                  step={1}
                  value={customL}
                  onChange={(e) => setCustomL(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono">
                  Gap G: <strong>{customG.toFixed(2)} μs/KiB</strong>
                </span>
                <input
                  type="range"
                  min={0.02}
                  max={0.5}
                  step={0.02}
                  value={customG}
                  onChange={(e) => setCustomG(Number(e.target.value))}
                />
              </label>
            </div>
          </div>
        )}

        {/* Prediction box at Step 0 */}
        {step === 0 && (
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.45rem' }}>
              <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              <span style={{ fontSize: '0.84rem', fontWeight: 700 }}>{preset.question}</span>
            </div>
            <div className="check-options" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              {preset.options.map((opt) => {
                const chosen = prediction === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`check-option ${chosen ? 'active' : ''}`}
                    style={{
                      borderColor: chosen ? 'var(--accent)' : undefined,
                      background: chosen ? 'var(--accent-soft)' : undefined,
                      padding: '0.45rem 0.65rem',
                    }}
                    onClick={() => setPrediction(opt.id)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <span className="check-opt-badge mono">{opt.id.slice(0, 1).toUpperCase()}</span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{opt.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Mode 1: PRAM EREW vs CRCW SVG */}
        {preset.mode === 'pram' && (
          <div className="panel-box pram-anim-target" style={{ padding: '0.55rem 0.75rem' }}>
            <svg
              viewBox="0 0 820 220"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="EREW 3-round binary tree OR versus CRCW Common 1-round concurrent write OR"
            >
              {/* Left: EREW Tree */}
              <rect x="12" y="8" width="440" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--accent)">
                A. EREW Binary Tree OR (log₂ 8 = 3 Rounds)
              </text>
              {PRAM_INPUT.map((bit, i) => {
                const x = 32 + i * 50;
                return (
                  <g key={`in-${i}`}>
                    <rect
                      x={x}
                      y="44"
                      width="36"
                      height="24"
                      rx="4"
                      fill={bit === 1 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                      stroke={bit === 1 ? 'var(--ok)' : 'var(--border-strong)'}
                    />
                    <text x={x + 18} y="60" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      x{i}:{bit}
                    </text>
                  </g>
                );
              })}
              {/* Round 1 */}
              {showDetails &&
                [0, 1, 1, 0].map((val, i) => {
                  const x = 57 + i * 100;
                  return (
                    <g key={`r1-${i}`}>
                      <line x1={50 + i * 100} y1="68" x2={x + 18} y2="90" stroke="var(--accent)" strokeWidth="1.2" />
                      <line x1={100 + i * 100} y1="68" x2={x + 18} y2="90" stroke="var(--accent)" strokeWidth="1.2" />
                      <rect x={x} y="90" width="36" height="24" rx="4" fill={val ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke="var(--accent)" />
                      <text x={x + 18} y="106" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        R1:{val}
                      </text>
                    </g>
                  );
                })}
              {/* Round 2 & 3 */}
              {showTrace && (
                <g>
                  {[1, 1].map((val, i) => {
                    const x = 107 + i * 200;
                    return (
                      <g key={`r2-${i}`}>
                        <line x1={75 + i * 200} y1="114" x2={x + 18} y2="134" stroke="var(--accent)" strokeWidth="1.2" />
                        <line x1={175 + i * 200} y1="114" x2={x + 18} y2="134" stroke="var(--accent)" strokeWidth="1.2" />
                        <rect x={x} y="134" width="36" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
                        <text x={x + 18} y="150" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          R2:{val}
                        </text>
                      </g>
                    );
                  })}
                  <line x1="125" y1="158" x2="225" y2="176" stroke="var(--ok)" strokeWidth="1.4" />
                  <line x1="325" y1="158" x2="225" y2="176" stroke="var(--ok)" strokeWidth="1.4" />
                  <rect x="195" y="176" width="60" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                  <text x="225" y="192" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    R3: 1
                  </text>
                </g>
              )}

              {/* Right: CRCW Common */}
              <rect x="468" y="8" width="340" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
              <text x="482" y="29" fontSize="11" fontWeight="700" fill="var(--warn)">
                B. CRCW Common OR (O(1) = 1 Round)
              </text>
              <text x="482" y="45" fontSize="9.3" fill="var(--text-muted)">
                All processors with x[i] = 1 write 1 concurrently to res
              </text>
              {PRAM_INPUT.map((bit, i) => {
                const x = 486 + i * 39;
                return (
                  <g key={`cw-${i}`}>
                    <rect
                      x={x}
                      y="62"
                      width="32"
                      height="24"
                      rx="4"
                      fill={bit === 1 ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                      stroke={bit === 1 ? 'var(--warn)' : 'var(--border)'}
                    />
                    <text x={x + 16} y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      P{i}:{bit}
                    </text>
                    {showDetails && bit === 1 && (
                      <line x1={x + 16} y1="86" x2="638" y2="138" stroke="var(--warn)" strokeWidth="1.7" />
                    )}
                  </g>
                );
              })}
              <rect x="572" y="138" width="132" height="32" rx="6" fill={showDetails ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke="var(--warn)" strokeWidth="1.6" />
              <text x="638" y="158" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showDetails ? 'res = 1 (Step 1!)' : 'res = 0 (init)'}
              </text>
              <text x="638" y="192" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
                {showDetails ? 'P2 & P5 both write identical value 1' : 'Step 1+ reveals concurrent writes'}
              </text>
            </svg>
          </div>
        )}

        {/* Mode 2: Wyllie Pointer Jumping */}
        {preset.mode === 'wyllie' && (
          <div className="panel-box pram-anim-target" style={{ padding: '0.55rem 0.75rem' }}>
            {(() => {
              const rState = WYLLIE_ROUNDS[Math.min(step, 3)];
              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>
                      {rState.label} · Cumulative Work = {rState.opsThisRound} ops (n log₂ n = 24)
                    </span>
                    <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      Hop stride = {Math.pow(2, rState.round)}
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 820 146"
                    style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
                    role="img"
                    aria-label="Wyllie pointer jumping state across nodes 0 through 7"
                  >
                    {rState.next.map((nxt, i) => {
                      const x = 22 + i * 98;
                      const done = nxt === null;
                      return (
                        <g key={`wy-${i}`}>
                          <rect
                            x={x}
                            y="46"
                            width="80"
                            height="64"
                            rx="7"
                            fill={done ? 'var(--ok-soft)' : 'var(--accent-soft)'}
                            stroke={done ? 'var(--ok)' : 'var(--accent)'}
                            strokeWidth="1.5"
                          />
                          <text x={x + 40} y="65" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                            Node {i}
                          </text>
                          <text x={x + 40} y="82" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
                            next: {done ? 'nil' : nxt}
                          </text>
                          <text x={x + 40} y="99" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={done ? 'var(--ok)' : 'var(--text)'}>
                            rank: {rState.rank[i]}
                          </text>
                          {nxt !== null && (
                            <path
                              d={`M ${x + 40} 46 Q ${(x + 40 + (22 + nxt * 98 + 40)) / 2} ${Math.max(8, 42 - (nxt - i) * 7)} ${22 + nxt * 98 + 40} 46`}
                              fill="none"
                              stroke="var(--warn)"
                              strokeWidth="1.4"
                            />
                          )}
                        </g>
                      );
                    })}
                    <text x="410" y="134" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      Rule: if next[i] ≠ nil → rank[i] += rank[next[i]]; next[i] = next[next[i]] (synchronous lockstep)
                    </text>
                  </svg>
                </div>
              );
            })()}
          </div>
        )}

        {/* Mode 3: BSP / LogGP Strong Scaling */}
        {preset.mode === 'bsp' && (
          <>
            <div className="panel-box pram-anim-target" style={{ padding: '0.55rem 0.75rem' }}>
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
                role="img"
                aria-label="BSP and LogGP strong scaling speedup curve showing compute versus barrier cliff"
              >
                <rect x={padL} y={padT} width={plotW} height={plotH} rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                {[0.25, 0.5, 0.75, 1].map((frac) => {
                  const y = padT + plotH * (1 - frac);
                  return (
                    <g key={frac}>
                      <line x1={padL} y1={y} x2={svgW - padR} y2={y} stroke="var(--border)" strokeDasharray="3 3" />
                      <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {(ceilY * frac).toFixed(0)}×
                      </text>
                    </g>
                  );
                })}
                {pSamples.map((ps, idx) => (
                  <text key={ps} x={idxToX(idx)} y={svgH - 12} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    P={ps}
                  </text>
                ))}
                <text x={padL + 8} y={padT + 15} fontSize="10" fontWeight="700" fill="var(--text)">
                  Strong-Scaling Speedup S(P) = W / (W/P + Barrier + Bulk Gap)
                </text>
                {showDetails && (
                  <>
                    <path d={bspPath} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
                    <line
                      x1={idxToX(pSamples.indexOf(bestP))}
                      y1={padT + 20}
                      x2={idxToX(pSamples.indexOf(bestP))}
                      y2={padT + plotH}
                      stroke="var(--ok)"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <text
                      x={idxToX(pSamples.indexOf(bestP))}
                      y={padT + 16}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--ok)"
                    >
                      Optimum P*={bestP} ({(activeW / bestTime).toFixed(1)}×)
                    </text>
                  </>
                )}
                <line x1={activeX} y1={padT} x2={activeX} y2={padT + plotH} stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="3 3" />
                {showDetails && (
                  <circle
                    cx={activeX}
                    cy={spToY(activeSpeedup)}
                    r="5.5"
                    fill={isCommCliff ? 'var(--danger)' : 'var(--ok)'}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                )}
              </svg>
            </div>

            {showTrace && (
              <div className="panel-box pram-anim-target" style={{ padding: '0.6rem 0.85rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: '0.4rem', gap: '0.4rem' }}>
                  <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Activity size={14} style={{ color: 'var(--accent)' }} />
                    P = {activeP} Superstep Total: {activeBsp.totalUs.toFixed(1)} μs ({activeSpeedup.toFixed(2)}× speedup)
                  </span>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    Compute = {activeBsp.computeUs.toFixed(1)} μs · Barrier = {activeBsp.barrierUs.toFixed(1)} μs · Bulk = {activeBsp.bwUs.toFixed(1)} μs
                  </span>
                </div>
                <div style={{ display: 'flex', height: 22, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)' }}>
                  <div
                    style={{
                      width: `${(activeBsp.computeUs / activeBsp.totalUs) * 100}%`,
                      background: 'var(--ok)',
                      color: '#fff',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                    }}
                  >
                    {activeBsp.computeUs / activeBsp.totalUs > 0.14 ? `w=${activeBsp.computeUs.toFixed(0)}μs` : ''}
                  </div>
                  <div
                    style={{
                      width: `${(activeBsp.barrierUs / activeBsp.totalUs) * 100}%`,
                      background: 'var(--danger)',
                      color: '#fff',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                    }}
                  >
                    {activeBsp.barrierUs / activeBsp.totalUs > 0.14 ? `l=${activeBsp.barrierUs.toFixed(0)}μs` : ''}
                  </div>
                  <div
                    style={{
                      width: `${(activeBsp.bwUs / activeBsp.totalUs) * 100}%`,
                      background: 'var(--warn)',
                      color: '#fff',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                    }}
                  >
                    {activeBsp.bwUs / activeBsp.totalUs > 0.14 ? `h·g=${activeBsp.bwUs.toFixed(0)}μs` : ''}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Step explanation & verdict banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && !(preset.mode === 'bsp' && isCommCliff) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.mode === 'bsp' && isCommCliff && (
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
                    ? `At P = ${activeP}, total = ${activeBsp.totalUs.toFixed(1)} μs (${activeSpeedup.toFixed(2)}× speedup); ${
                        isCommCliff ? 'COMMUNICATION CLIFF (barrier+gap > compute)' : 'COMPUTE-DOMINATED'
                      }. Optimum P* = ${bestP}.`
                    : preset.verdictSummary}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — review trace'}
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
