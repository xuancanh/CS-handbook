import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'false-sharing' | 'alignas-64' | 'aos-gather' | 'soa-avx2-fma';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  mode: 'coherence' | 'simd';
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
  metrics: {
    l1HitOrDensity: string;
    rfoOrLoads: string;
    speedup: string;
    isHealthy: boolean;
  };
}

const PRESETS: Record<PresetId, LabPreset> = {
  'false-sharing': {
    id: 'false-sharing',
    shortLabel: '1. False Sharing (Unpadded 64B)',
    title: 'Two Threads Writing Adjacent 8B Counters on One 64-Byte Cache Line',
    mode: 'coherence',
    question:
      'Core 0 only writes counters[0] (+0B) and Core 1 only writes counters[1] (+8B) for 100M iterations each—zero shared variables. How does 2-core runtime compare to 1 core?',
    options: [
      { id: 'a', label: 'Nearly 2.0× faster (no logical dependency)' },
      { id: 'b', label: '1.0× (same speed as 1 core)' },
      { id: 'c', label: 'Much SLOWER (~0.25× speedup) due to MESI ping-pong' },
      { id: 'd', label: 'Silent lost updates without a mutex' },
    ],
    correctOptionId: 'c',
    stepSummaries: [
      'Inspect the 64-byte L1 data cache line (0x7f00..0x7f3f). Both counters[0] (+0B) and counters[1] (+8B) sit inside the SAME coherence unit. Predict 2-core throughput before stepping.',
      'Core 0 increments counters[0]: to transition its copy from Shared (S) to Modified (M), it issues a Read-For-Ownership (RFO) invalidate across the interconnect, forcing Core 1’s line to Invalid (I).',
      'Core 1 immediately increments counters[1]: it suffers an L1 coherence miss (State = I), fires an RFO back at Core 0, downgrades Core 0 to Invalid (I), and transfers the entire 64B line.',
      'Catastrophic ping-pong! Every increment pays a ~45 ns cross-core RFO round-trip instead of a ~1 ns L1 hit, turning 2 cores into ~0.25× of single-core speed (4×–10× slower!).',
    ],
    verdictSummary:
      'Correctness is preserved (no lost updates), but hardware enforces coherence at 64B cache-line granularity: ~200M RFO invalidations crush throughput below 1 core.',
    metrics: {
      l1HitOrDensity: 'L1D Hit Rate: ~0.0% (Coherence Misses)',
      rfoOrLoads: 'Cross-Core RFOs: ~200,000,000',
      speedup: '0.25× vs. 1 Core (4× Slower!)',
      isHealthy: false,
    },
  },
  'alignas-64': {
    id: 'alignas-64',
    shortLabel: '2. Padded Cache Lines (alignas(64))',
    title: 'Separating Counters onto Independent 64-Byte Cache Lines via alignas(64)',
    mode: 'coherence',
    question:
      'After padding each counter with alignas(64) so counters[0] sits at +0B (Line A) and counters[1] sits at +64B (Line B), what MESI states do Core 0 and Core 1 hold?',
    options: [
      { id: 'a', label: 'Both cores stay in Modified (M) locally (~1.98× speedup)' },
      { id: 'b', label: 'Both stay in Shared (S) and broadcast every store' },
      { id: 'c', label: 'Still ping-pong at L1 because arrays share a page' },
      { id: 'd', label: 'Hardware merges both lines into one 128B line' },
    ],
    correctOptionId: 'a',
    stepSummaries: [
      'Inspect the padded layout: counters[0] occupies Line A (0x..00–0x..3f) while counters[1] occupies Line B (0x..40–0x..7f). Predict the resulting MESI states and speedup.',
      'On iteration 1, Core 0 acquires Line A in Modified (M) and Core 1 acquires Line B in Modified (M). Neither core caches the other’s line.',
      'For the remaining 99,999,999 iterations, every write hits local L1D in ~1 ns (3–4 cycles) with ZERO RFO traffic or interconnect invalidations.',
      'Near-ideal linear scaling (~1.98×)! Eliminating false sharing removes the quadratic coherence penalty β from the critical loop.',
    ],
    verdictSummary:
      'With separate 64B cache lines (or 128B on Intel spatial-prefetcher / Apple Silicon architectures), both cores keep their line in Modified (M) and run at full L1 store bandwidth.',
    metrics: {
      l1HitOrDensity: 'L1D Hit Rate: 99.999%',
      rfoOrLoads: 'Cross-Core RFOs: 2 (Cold Start Only)',
      speedup: '1.98× vs. 1 Core (Near-Linear)',
      isHealthy: true,
    },
  },
  'aos-gather': {
    id: 'aos-gather',
    shortLabel: '3. AoS Layout (AVX2 Gather)',
    title: 'Array-of-Structures (AoS): 32B Stride Forces AVX2 vgatherdps',
    mode: 'simd',
    question:
      'In Array-of-Structures (AoS) layout (32B per Particle), how does an AVX2 256-bit core load 8 consecutive x[i] and vx[i] floats to compute x[i] += vx[i] * dt?',
    options: [
      { id: 'a', label: 'One unit-stride vmovaps load (100% cache-line density)' },
      { id: 'b', label: 'Strided vgatherdps touching 4 cache lines (256B) for 64B of useful data' },
      { id: 'c', label: 'L1D hardware automatically transposes structs in 1 cycle' },
      { id: 'd', label: 'Compiler fuses all 8 structs into one 64B line' },
    ],
    correctOptionId: 'b',
    stepSummaries: [
      'Inspect AoS in L1 memory: each 64B cache line holds 2 Particle structs (8 floats each). Only x (+0B) and vx (+12B) are needed; y, z, vy, vz, mass, id sit between them. Predict the load mechanism.',
      'Because x[0], x[1], ..., x[7] are 32 bytes apart, they span 4 separate 64B cache lines (256B loaded from memory for just 32B of x + 32B of vx = 25% density!).',
      'The CPU must issue micro-coded vgatherdps instructions (multiple L1D port lookups) to assemble x[0..7] into ymm0 and vx[0..7] into ymm1 before multiplying.',
      'Memory-bandwidth & gather-port bottleneck! 75% of cache-line bytes are wasted on unused fields, capping speedup around ~1.6×–2.3× instead of 8×.',
    ],
    verdictSummary:
      'AoS scatters identical fields every 32B across 4 cache lines, wasting 75% of L1/DRAM bandwidth and forcing expensive vgatherdps micro-ops.',
    metrics: {
      l1HitOrDensity: 'Cache-Line Density: 25% (16B / 64B used)',
      rfoOrLoads: 'Load Mechanism: 2× vgatherdps (4 Cache Lines)',
      speedup: '~1.8× over Scalar (Memory/Gather Bound)',
      isHealthy: false,
    },
  },
  'soa-avx2-fma': {
    id: 'soa-avx2-fma',
    shortLabel: '4. SoA Layout (AVX2 8-Wide FMA)',
    title: 'Structure-of-Arrays (SoA): Contiguous 256-Bit vmovaps + vfmadd213ps',
    mode: 'simd',
    question:
      'Reorganizing the same particles into Structure-of-Arrays (SoA) with 32-byte alignment gives what vector load and compute density on AVX2 with Fused Multiply-Add (FMA)?',
    options: [
      { id: 'a', label: 'Still requires vgatherdps because x and vx are separate arrays' },
      { id: 'b', label: '8-wide unit-stride vmovaps + single vfmadd213ps (100% cache-line density)' },
      { id: 'c', label: 'Drops to 4-wide SSE because FMA only works on 128-bit lanes' },
      { id: 'd', label: 'Prevents dual-issue because arrays are contiguous' },
    ],
    correctOptionId: 'b',
    stepSummaries: [
      'Inspect SoA in L1 memory: all x[0..15] sit contiguously in Line X (64B) and all vx[0..15] sit contiguously in Line VX (64B). Predict the AVX2 load and FMA efficiency.',
      'A single 256-bit unit-stride load (vmovaps ymm0, [x]) pulls x[0..7] in 1 cycle; the other half of the same 64B cache line serves x[8..15] with 100% byte utilization.',
      'A single vfmadd213ps ymm0, ymm1, ymm2 executes 8 multiplies + 8 adds (16 FP32 FLOPs) in one instruction, and vmovaps stores all 8 updated x values back.',
      'Peak vector throughput (~6.8×–7.8× over scalar)! Every byte fetched into L1D feeds active FMA lanes with zero gather stalls.',
    ],
    verdictSummary:
      'SoA packs 16 consecutive floats per 64B cache line (100% density), replacing gather micro-ops with unit-stride vmovaps + 8-wide vfmadd213ps.',
    metrics: {
      l1HitOrDensity: 'Cache-Line Density: 100% (64B / 64B used)',
      rfoOrLoads: 'Load + Compute: vmovaps + vfmadd213ps (16 FLOPs)',
      speedup: '~7.4× over Scalar (8-Wide FMA Peak)',
      isHealthy: true,
    },
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Issue Request',
  '3. Hardware Action',
  '4. Metrics & Verdict',
] as const;

export function ThreadsSimdFalseSharingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('false-sharing');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showIssue = step >= 1;
  const showHardware = step >= 2;
  const showVerdict = step >= 3;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.tsf-anim',
        { opacity: 0.52, scale: 0.985 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.24,
          stagger: 0.035,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  // MESI state strings per step for coherence mode
  const core0Mesi =
    presetId === 'false-sharing'
      ? step === 0
        ? 'S'
        : step === 1
        ? 'M'
        : 'I'
      : step === 0
      ? 'I'
      : 'M';

  const core1Mesi =
    presetId === 'false-sharing'
      ? step === 0
        ? 'S'
        : step === 1
        ? 'I'
        : 'M'
      : step === 0
      ? 'I'
      : 'M';

  const mesiTone = (state: string) => {
    if (state === 'M') return { bg: 'var(--ok-soft)', fg: 'var(--ok)', bd: 'var(--ok)' };
    if (state === 'I') return { bg: 'var(--danger-soft)', fg: 'var(--danger)', bd: 'var(--danger)' };
    return { bg: 'var(--accent-soft)', fg: 'var(--accent)', bd: 'var(--accent)' };
  };

  const c0Tone = mesiTone(core0Mesi);
  const c1Tone = mesiTone(core1Mesi);

  const predictionMatched = prediction !== null && prediction === preset.correctOptionId;
  const correctLabel =
    preset.options.find((o) => o.id === preset.correctOptionId)?.label ?? '';

  const bannerClass = !showVerdict
    ? ''
    : preset.metrics.isHealthy
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Cache-Line False Sharing (MESI) & AoS vs. SoA AVX2 Throughput Explorer"
      badge="Hardware Trace · POE"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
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

        {/* Main SVG Hardware Stage */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', gap: '0.4rem' }}>
            <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Cpu size={14} style={{ color: 'var(--accent)' }} />
              {preset.title}
            </strong>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {preset.mode === 'coherence'
                ? '64-Byte L1 Data Cache Line · MESI Protocol'
                : '256-Bit AVX2 YMM Registers (8 × float)'}
            </span>
          </div>

          {preset.mode === 'coherence' ? (
            <svg
              viewBox="0 0 820 256"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label={`Hardware cache coherence trace for ${preset.title}`}
            >
              <defs>
                <marker id="tsf-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
                <marker id="tsf-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              {/* Core 0 Box */}
              <g className="tsf-anim">
                <rect x="14" y="10" width="248" height="78" rx="9" fill="var(--bg-elevated)" stroke={c0Tone.bd} strokeWidth="1.7" />
                <text x="28" y="31" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Core 0 · L1D Cache
                </text>
                <rect x="180" y="16" width="70" height="22" rx="5" fill={c0Tone.bg} stroke={c0Tone.bd} />
                <text x="215" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={c0Tone.fg}>
                  MESI: {core0Mesi}
                </text>
                <text x="28" y="54" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  counters[0]++ (addr +0B)
                </text>
                <text x="28" y="73" fontSize="9.6" fill={core0Mesi === 'I' ? 'var(--danger)' : 'var(--ok)'} fontWeight="600">
                  {presetId === 'false-sharing'
                    ? step === 0
                      ? 'Shared copy of Line 0x..00'
                      : step === 1
                      ? 'Issues RFO → owns Line (M)'
                      : 'Invalidated (I) by Core 1 RFO!'
                    : step === 0
                    ? 'Cold cache prior to loop'
                    : 'Owns Line A exclusively (0 RFOs)'}
                </text>
              </g>

              {/* Interconnect / L3 Coherence Ring */}
              <g className="tsf-anim">
                <rect
                  x="294"
                  y="10"
                  width="232"
                  height="78"
                  rx="9"
                  fill={
                    presetId === 'false-sharing' && showIssue
                      ? 'var(--danger-soft)'
                      : 'var(--bg-subtle)'
                  }
                  stroke={
                    presetId === 'false-sharing' && showIssue
                      ? 'var(--danger)'
                      : 'var(--border-strong)'
                  }
                  strokeWidth="1.6"
                />
                <text x="410" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                  L3 Directory / Interconnect
                </text>
                <text
                  x="410"
                  y="53"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={
                    presetId === 'false-sharing' && showIssue
                      ? 'var(--danger)'
                      : 'var(--ok)'
                  }
                >
                  {presetId === 'false-sharing'
                    ? step === 0
                      ? 'Idle (Both cores hold S)'
                      : step === 1
                      ? 'C0 RFO → Invalidate C1'
                      : 'C1 RFO → Bounce 64B Line!'
                    : step === 0
                    ? '2 Independent Lines (A, B)'
                    : 'Zero Steady-State Traffic'}
                </text>
                <text x="410" y="72" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
                  {presetId === 'false-sharing'
                    ? showIssue
                      ? '~45 ns cross-core latency per write'
                      : 'Waiting for first store upgrade'
                    : '~1 ns local L1D store hit'}
                </text>
              </g>

              {/* Core 1 Box */}
              <g className="tsf-anim">
                <rect x="558" y="10" width="248" height="78" rx="9" fill="var(--bg-elevated)" stroke={c1Tone.bd} strokeWidth="1.7" />
                <text x="572" y="31" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Core 1 · L1D Cache
                </text>
                <rect x="724" y="16" width="70" height="22" rx="5" fill={c1Tone.bg} stroke={c1Tone.bd} />
                <text x="759" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={c1Tone.fg}>
                  MESI: {core1Mesi}
                </text>
                <text x="572" y="54" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {presetId === 'false-sharing' ? 'counters[1]++ (addr +8B)' : 'counters[1]++ (addr +64B)'}
                </text>
                <text x="572" y="73" fontSize="9.6" fill={core1Mesi === 'I' ? 'var(--danger)' : 'var(--ok)'} fontWeight="600">
                  {presetId === 'false-sharing'
                    ? step === 0
                      ? 'Shared copy of Line 0x..00'
                      : step === 1
                      ? 'Invalidated (I) by Core 0 RFO!'
                      : 'Miss (I) → RFO grabs Line (M)'
                    : step === 0
                    ? 'Cold cache prior to loop'
                    : 'Owns Line B exclusively (0 RFOs)'}
                </text>
              </g>

              {/* Interconnect Arrows */}
              {presetId === 'false-sharing' && showIssue && (
                <>
                  <line
                    x1={step === 1 ? 262 : 294}
                    y1={49}
                    x2={step === 1 ? 292 : 264}
                    y2={49}
                    stroke="var(--danger)"
                    strokeWidth="2.2"
                    markerEnd="url(#tsf-arr-warn)"
                  />
                  <line
                    x1={step >= 2 ? 558 : 526}
                    y1={49}
                    x2={step >= 2 ? 528 : 556}
                    y2={49}
                    stroke="var(--danger)"
                    strokeWidth="2.2"
                    markerEnd="url(#tsf-arr-warn)"
                  />
                </>
              )}
              {presetId === 'alignas-64' && showIssue && (
                <>
                  <line x1="262" y1="49" x2="292" y2="49" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="3 3" />
                  <line x1="526" y1="49" x2="556" y2="49" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="3 3" />
                </>
              )}

              {/* Cache-Line Physical Layout (Bottom) */}
              {presetId === 'false-sharing' ? (
                <g className="tsf-anim">
                  <rect x="14" y="106" width="792" height="140" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <text x="30" y="128" fontSize="11" fontWeight="700" fill="var(--text)">
                    Physical 64-Byte Cache Line (0x7f00..0x7f3f) — Single Coherence Unit
                  </text>
                  <text x="790" y="128" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill={showHardware ? 'var(--danger)' : 'var(--text-muted)'}>
                    {showHardware ? 'Coherence Granularity = 64B (Ping-Pong!)' : '8 × 8-byte uint64_t slots'}
                  </text>

                  {Array.from({ length: 8 }, (_, idx) => {
                    const x = 30 + idx * 96;
                    const isC0 = idx === 0;
                    const isC1 = idx === 1;
                    const fill = isC0
                      ? 'var(--accent-soft)'
                      : isC1
                      ? 'var(--teal-soft)'
                      : 'var(--bg-subtle)';
                    const stroke = isC0
                      ? 'var(--accent)'
                      : isC1
                      ? 'var(--teal)'
                      : 'var(--border)';
                    return (
                      <g key={idx}>
                        <rect x={x} y="144" width="88" height="68" rx="6" fill={fill} stroke={stroke} strokeWidth={isC0 || isC1 ? 1.8 : 1.1} />
                        <text x={x + 44} y="161" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                          +{idx * 8}B..+{idx * 8 + 7}B
                        </text>
                        <text x={x + 44} y="181" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          {isC0 ? 'c[0]' : isC1 ? 'c[1]' : 'unused'}
                        </text>
                        <text
                          x={x + 44}
                          y="199"
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="600"
                          fill={isC0 ? 'var(--accent)' : isC1 ? 'var(--teal)' : 'var(--text-faint)'}
                        >
                          {isC0 ? 'Core 0 writes' : isC1 ? 'Core 1 writes' : '—'}
                        </text>
                      </g>
                    );
                  })}

                  <text x="410" y="233" textAnchor="middle" fontSize="10" fontWeight="600" fill={showHardware ? 'var(--danger)' : 'var(--text-secondary)'}>
                    {showHardware
                      ? 'Even though c[0] and c[1] never overlap, MESI tracks ownership of all 64 bytes together!'
                      : 'c[0] (+0B) and c[1] (+8B) share the exact same 64-byte hardware cache line.'}
                  </text>
                </g>
              ) : (
                <g className="tsf-anim">
                  {/* Line A */}
                  <rect x="14" y="106" width="388" height="140" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
                  <text x="28" y="128" fontSize="10.8" fontWeight="700" fill="var(--accent)">
                    Cache Line A (0x..00–0x..3f, 64B) — Core 0 Only
                  </text>
                  <rect x="28" y="144" width="88" height="66" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                  <text x="72" y="162" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    +0B..+7B
                  </text>
                  <text x="72" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    c[0]
                  </text>
                  <text x="72" y="199" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--accent)">
                    MESI: M
                  </text>

                  <rect x="124" y="144" width="264" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="4 3" />
                  <text x="256" y="174" textAnchor="middle" fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    56 bytes padding (alignas(64))
                  </text>
                  <text x="256" y="193" textAnchor="middle" fontSize="9.2" fill="var(--text-faint)">
                    +8B..+63B reserved — zero Core 1 writes
                  </text>
                  <text x="208" y="233" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--ok)">
                    Line A stays pinned in Core 0 L1D (Modified)
                  </text>

                  {/* Line B */}
                  <rect x="418" y="106" width="388" height="140" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
                  <text x="432" y="128" fontSize="10.8" fontWeight="700" fill="var(--teal)">
                    Cache Line B (0x..40–0x..7f, 64B) — Core 1 Only
                  </text>
                  <rect x="432" y="144" width="88" height="66" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
                  <text x="476" y="162" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    +64B..+71B
                  </text>
                  <text x="476" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    c[1]
                  </text>
                  <text x="476" y="199" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--teal)">
                    MESI: M
                  </text>

                  <rect x="528" y="144" width="264" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="4 3" />
                  <text x="660" y="174" textAnchor="middle" fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    56 bytes padding (alignas(64))
                  </text>
                  <text x="660" y="193" textAnchor="middle" fontSize="9.2" fill="var(--text-faint)">
                    +72B..+127B reserved — zero Core 0 writes
                  </text>
                  <text x="612" y="233" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--ok)">
                    Line B stays pinned in Core 1 L1D (Modified)
                  </text>
                </g>
              )}
            </svg>
          ) : (
            <svg
              viewBox="0 0 820 264"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label={`SIMD memory layout and AVX2 execution trace for ${preset.title}`}
            >
              {/* Top: L1D Memory Layout */}
              <g className="tsf-anim">
                <rect x="14" y="10" width="792" height="146" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                  {presetId === 'aos-gather'
                    ? 'A. AoS Memory Layout: 4 × 64B Cache Lines (256B Touched for 64B Useful Data)'
                    : 'A. SoA Memory Layout: Contiguous 64B Cache Lines (100% Cache-Line Utilization)'}
                </text>

                {presetId === 'aos-gather' ? (
                  <>
                    {[0, 1, 2, 3].map((lineIdx) => {
                      const rowY = 42 + lineIdx * 27;
                      const fields = ['x', 'y', 'z', 'vx', 'vy', 'vz', 'm', 'id'];
                      return (
                        <g key={lineIdx}>
                          <text x="28" y={rowY + 16} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                            Line {lineIdx} (64B)
                          </text>
                          {[0, 1].map((pInLine) =>
                            fields.map((f, fIdx) => {
                              const cellIdx = pInLine * 8 + fIdx;
                              const cx = 114 + cellIdx * 42;
                              const isX = f === 'x';
                              const isVx = f === 'vx';
                              const active = showIssue && (isX || isVx);
                              return (
                                <g key={`${lineIdx}-${cellIdx}`}>
                                  <rect
                                    x={cx}
                                    y={rowY + 2}
                                    width="39"
                                    height="21"
                                    rx="4"
                                    fill={
                                      active && isX
                                        ? 'var(--accent-soft)'
                                        : active && isVx
                                        ? 'var(--teal-soft)'
                                        : 'var(--bg-subtle)'
                                    }
                                    stroke={
                                      active && isX
                                        ? 'var(--accent)'
                                        : active && isVx
                                        ? 'var(--teal)'
                                        : 'var(--border)'
                                    }
                                    strokeWidth={active ? 1.6 : 1}
                                  />
                                  <text
                                    x={cx + 19.5}
                                    y={rowY + 16}
                                    textAnchor="middle"
                                    fontSize="9"
                                    fontWeight={active ? 700 : 500}
                                    fontFamily="var(--font-mono)"
                                    fill={active ? 'var(--text)' : 'var(--text-faint)'}
                                  >
                                    {f}
                                    {lineIdx * 2 + pInLine}
                                  </text>
                                </g>
                              );
                            })
                          )}
                        </g>
                      );
                    })}
                  </>
                ) : (
                  <>
                    {/* SoA Line X */}
                    <text x="28" y="66" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                      Line X (64B)
                    </text>
                    {Array.from({ length: 16 }, (_, i) => {
                      const cx = 114 + i * 42;
                      const inBatch = i < 8;
                      return (
                        <g key={`x-${i}`}>
                          <rect
                            x={cx}
                            y="48"
                            width="39"
                            height="28"
                            rx="4"
                            fill={inBatch ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                            stroke={inBatch ? 'var(--accent)' : 'var(--border)'}
                            strokeWidth={inBatch ? 1.7 : 1}
                          />
                          <text
                            x={cx + 19.5}
                            y="66"
                            textAnchor="middle"
                            fontSize="9.2"
                            fontWeight={inBatch ? 700 : 500}
                            fontFamily="var(--font-mono)"
                            fill={inBatch ? 'var(--text)' : 'var(--text-muted)'}
                          >
                            x{i}
                          </text>
                        </g>
                      );
                    })}

                    {/* SoA Line VX */}
                    <text x="28" y="106" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                      Line VX (64B)
                    </text>
                    {Array.from({ length: 16 }, (_, i) => {
                      const cx = 114 + i * 42;
                      const inBatch = i < 8;
                      return (
                        <g key={`vx-${i}`}>
                          <rect
                            x={cx}
                            y="88"
                            width="39"
                            height="28"
                            rx="4"
                            fill={inBatch ? 'var(--teal-soft)' : 'var(--bg-subtle)'}
                            stroke={inBatch ? 'var(--teal)' : 'var(--border)'}
                            strokeWidth={inBatch ? 1.7 : 1}
                          />
                          <text
                            x={cx + 19.5}
                            y="106"
                            textAnchor="middle"
                            fontSize="9.2"
                            fontWeight={inBatch ? 700 : 500}
                            fontFamily="var(--font-mono)"
                            fill={inBatch ? 'var(--text)' : 'var(--text-muted)'}
                          >
                            vx{i}
                          </text>
                        </g>
                      );
                    })}

                    <text x="450" y="140" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--ok)">
                      x[0..7] and vx[0..7] load in 1 unit-stride vmovaps each; x[8..15] already sit hot in L1D!
                    </text>
                  </>
                )}
              </g>

              {/* Bottom: 256-bit AVX2 YMM Vector Lanes */}
              <g className="tsf-anim">
                <rect
                  x="14"
                  y="168"
                  width="792"
                  height="88"
                  rx="10"
                  fill={showHardware ? (presetId === 'soa-avx2-fma' ? 'var(--ok-soft)' : 'var(--warn-soft)') : 'var(--bg-subtle)'}
                  stroke={showHardware ? (presetId === 'soa-avx2-fma' ? 'var(--ok)' : 'var(--warn)') : 'var(--border-strong)'}
                  strokeWidth="1.6"
                />
                <text x="28" y="188" fontSize="10.8" fontWeight="700" fill="var(--text)">
                  {presetId === 'aos-gather'
                    ? 'B. AVX2 256-bit YMM Execution (vgatherdps → stall on strided loads)'
                    : 'B. AVX2 256-bit YMM Execution (vmovaps + vfmadd213ps → 16 FLOPs / cycle)'}
                </text>

                {Array.from({ length: 8 }, (_, lane) => {
                  const lx = 28 + lane * 96;
                  return (
                    <g key={`lane-${lane}`}>
                      <rect
                        x={lx}
                        y="198"
                        width="88"
                        height="44"
                        rx="6"
                        fill="var(--bg-elevated)"
                        stroke={showHardware ? (presetId === 'soa-avx2-fma' ? 'var(--ok)' : 'var(--warn)') : 'var(--border-strong)'}
                        strokeWidth="1.4"
                      />
                      <text x={lx + 44} y="214" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                        Lane {lane} [32b]
                      </text>
                      <text x={lx + 44} y="231" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {showHardware ? `x${lane}+vx${lane}·dt` : `ymm[${lane}]`}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          )}
        </div>

        {/* Metrics Strip */}
        <div className="lab-grid-3">
          <div className="panel-box" style={{ padding: '0.5rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
              {preset.mode === 'coherence' ? 'Cache Efficiency' : 'Cache-Line Utilization'}
            </div>
            <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: showVerdict ? (preset.metrics.isHealthy ? 'var(--ok)' : 'var(--danger)') : 'var(--text)' }}>
              {showVerdict ? preset.metrics.l1HitOrDensity : 'Step to Stage 4 to measure'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.5rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
              {preset.mode === 'coherence' ? 'Interconnect Traffic' : 'Vector ISA Execution'}
            </div>
            <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>
              {showHardware ? preset.metrics.rfoOrLoads : 'Pending hardware trace'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.5rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
              Net Speedup
            </div>
            <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: showVerdict ? (preset.metrics.isHealthy ? 'var(--ok)' : 'var(--danger)') : 'var(--accent)' }}>
              {showVerdict ? preset.metrics.speedup : 'Predict outcome above'}
            </div>
          </div>
        </div>

        {/* Step Explanation & POE Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.metrics.isHealthy && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !preset.metrics.isHealthy && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.3rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong> {preset.verdictSummary}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction differed — Answer: ${correctLabel}`}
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
