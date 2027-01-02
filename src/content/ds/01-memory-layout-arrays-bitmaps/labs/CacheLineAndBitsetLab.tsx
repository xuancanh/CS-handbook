import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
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

type LabMode = 'cache' | 'roaring';
type CachePresetId = 'aos-x' | 'soa-x' | 'aosoa-xy';
type CachePrediction = '1' | '2' | '8';

type RoaringPresetId = 'sparse' | 'dense' | 'runs';
type RoaringPrediction = 'array' | 'bitmap' | 'run';

interface CachePreset {
  id: CachePresetId;
  shortLabel: string;
  title: string;
  layoutKind: 'AoS' | 'SoA' | 'AoSoA';
  fieldsRead: string;
  totalLines: number;
  fetchedLines: number;
  usefulBytes: number;
  fetchedBytes: number;
  truth: CachePrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

interface RoaringPreset {
  id: RoaringPresetId;
  shortLabel: string;
  title: string;
  chunkKey: string;
  cardinality: number;
  runCount: number;
  sampleDesc: string;
  truth: RoaringPrediction;
  stepSummaries: [string, string, string];
  intersectionNote: string;
}

const CACHE_PRESETS: Record<CachePresetId, CachePreset> = {
  'aos-x': {
    id: 'aos-x',
    shortLabel: '1. AoS (32 B struct, read x)',
    title: 'Array of Structures (AoS) — Scanning particle[i].x across 16 particles',
    layoutKind: 'AoS',
    fieldsRead: 'x only (4 B per particle, stride = 32 B)',
    totalLines: 8,
    fetchedLines: 8,
    usefulBytes: 64,
    fetchedBytes: 512,
    truth: '8',
    stepSummaries: [
      'Predict: Each Particle is 32 B (8 floats: x,y,z,vx,vy,vz,mass,flags), so 2 particles share each 64 B cache line. How many 64 B lines must the Level-1 Data Cache (L1D) fetch to read x for 16 particles?',
      'Trace: Reading p[0].x pulls CL 0 (64 B), which wastes 56 B on unread fields; reading p[2].x pulls CL 1, and so on across all 8 cache lines (512 B transferred).',
      'Explain: 8 cache lines fetched (512 B) for 64 B of x data = 12.5% cache-line efficiency. Vectorizing x requires gather instructions or shuffling.',
    ],
    verdict: '8 cache lines (512 B fetched, 64 B useful = 12.5% efficiency)',
  },
  'soa-x': {
    id: 'soa-x',
    shortLabel: '2. SoA (4 B stride, read x)',
    title: 'Structure of Arrays (SoA) — Scanning float x[16] contiguously',
    layoutKind: 'SoA',
    fieldsRead: 'x only (4 B per particle, unit stride = 4 B)',
    totalLines: 8,
    fetchedLines: 1,
    usefulBytes: 64,
    fetchedBytes: 64,
    truth: '1',
    stepSummaries: [
      'Predict: All 16 float x values sit contiguously in x[0..15] (16 × 4 B = 64 B), separated from y[], z[], etc. How many 64 B cache lines must L1D fetch to read x[0..15]?',
      'Trace: Reading x[0] loads CL 0 (64 B), which already brings x[0] through x[15] into L1D at once. Zero bytes of y, z, or mass enter the cache.',
      'Explain: 1 cache line fetched (64 B) for 64 B of x data = 100% cache-line efficiency, 8× fewer line fills than AoS, and aligned for AVX2 / NEON SIMD loads.',
    ],
    verdict: '1 cache line (64 B fetched, 64 B useful = 100% efficiency)',
  },
  'aosoa-xy': {
    id: 'aosoa-xy',
    shortLabel: '3. AoSoA-8 (tiled, read x & y)',
    title: 'Array of Structures of Arrays (AoSoA, W = 8) — Scanning (x, y) across 16 particles',
    layoutKind: 'AoSoA',
    fieldsRead: 'x and y (8 B per particle, packed in W=8 SIMD tiles)',
    totalLines: 8,
    fetchedLines: 2,
    usefulBytes: 128,
    fetchedBytes: 128,
    truth: '2',
    stepSummaries: [
      'Predict: Each Tile8 packs float x[8] (32 B) followed immediately by float y[8] (32 B), then z[8]..flags[8]. How many 64 B lines must L1D fetch to read (x, y) for 16 particles (2 tiles)?',
      'Trace: Tile 0 places x[0..7] + y[0..7] in CL 0 (64 B); Tile 1 places x[8..15] + y[8..15] in CL 4 (64 B). Only those 2 cache lines are loaded (128 B total).',
      'Explain: 2 cache lines (128 B) for 128 B of (x, y) = 100% efficiency on touched lines, zero cross-array TLB thrashing, and full 8-wide SIMD register alignment.',
    ],
    verdict: '2 cache lines (128 B fetched, 128 B useful = 100% efficiency)',
  },
};

const ROARING_PRESETS: Record<RoaringPresetId, RoaringPreset> = {
  sparse: {
    id: 'sparse',
    shortLabel: '1. Sparse (k = 128, r = 120)',
    title: 'Sparse 16-bit Chunk (k = 128 IDs out of 65,536; 120 disjoint runs)',
    chunkKey: '0x0001 (IDs 65,536..131,071)',
    cardinality: 128,
    runCount: 120,
    sampleDesc: 'Sorted low-16 values: [14, 92, 405, 1029, ..., 64910]',
    truth: 'array',
    stepSummaries: [
      'Predict: A 65,536-value chunk holds k = 128 scattered IDs forming r = 120 runs. Which Roaring Bitmap container minimizes memory?',
      'Measure: Array Container = 2 × 128 = 256 B; Bitmap Container = fixed 8,192 B (1,024 × uint64_t); Run Container = 2 + 4 × 120 = 482 B.',
      'Explain: Array Container wins at 256 B (32× smaller than Bitmap). Whenever k < 4,096 and 2k < 2 + 4r, Roaring stores a sorted uint16_t array.',
    ],
    intersectionNote: 'Array ∩ Array uses SIMD/galloping merge; Array ∩ Bitmap checks bit index (1 << (v & 63)) in O(k).',
  },
  dense: {
    id: 'dense',
    shortLabel: '2. Dense Random (k = 12,000, r = 9,800)',
    title: 'Dense Random 16-bit Chunk (k = 12,000 IDs out of 65,536; 9,800 runs)',
    chunkKey: '0x0002 (IDs 131,072..196,607)',
    cardinality: 12000,
    runCount: 9800,
    sampleDesc: 'Pseudo-random ~18.3% density across 1,024 64-bit words',
    truth: 'bitmap',
    stepSummaries: [
      'Predict: A 65,536-value chunk holds k = 12,000 pseudo-random IDs forming r = 9,800 fragmented runs. Which Roaring container minimizes memory?',
      'Measure: Array Container = 2 × 12,000 = 24,000 B; Bitmap Container = fixed 8,192 B; Run Container = 2 + 4 × 9,800 = 39,202 B.',
      'Explain: Bitmap Container wins at 8,192 B! Above the 4,096-element threshold (4,096 × 2 B = 8,192 B), a fixed 65,536-bit bitset is smaller than an array.',
    ],
    intersectionNote: 'Bitmap ∩ Bitmap runs 1,024 word-wide (w1[i] & w2[i]) ops + hardware POPCNT (or AVX2 VPAND + vpopcnt) in ~1,000 cycles.',
  },
  runs: {
    id: 'runs',
    shortLabel: '3. Contiguous Runs (k = 20,000, r = 4)',
    title: 'Contiguous 16-bit Chunk (k = 20,000 IDs in 4 dense intervals)',
    chunkKey: '0x0007 (IDs 458,752..524,287)',
    cardinality: 20000,
    runCount: 4,
    sampleDesc: 'Intervals: [0..4999], [10000..14999], [25000..29999], [40000..44999]',
    truth: 'run',
    stepSummaries: [
      'Predict: A 65,536-value chunk holds k = 20,000 IDs grouped into just r = 4 contiguous intervals. Which Roaring container minimizes memory?',
      'Measure: Array Container = 40,000 B; Bitmap Container = 8,192 B; Run Container = 2 + 4 × 4 = 18 B (nbrruns + 4 (start, len−1) pairs).',
      'Explain: Run Container wins at 18 B (455× smaller than Bitmap)! runOptimize() converts dense contiguous segments into RLE pairs.',
    ],
    intersectionNote: 'Run ∩ Run sweeps interval endpoints in O(r1 + r2) time—touching 1 cache line instead of 128 cache lines for an 8 KiB bitmap.',
  },
};

const STEP_LABELS = ['1. Predict', '2. Observe Trace', '3. Explain'] as const;

export function CacheLineAndBitsetLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('cache');
  const [cachePresetId, setCachePresetId] = useState<CachePresetId>('aos-x');
  const [roaringPresetId, setRoaringPresetId] = useState<RoaringPresetId>('sparse');
  const [step, setStep] = useState<number>(0);
  const [cachePred, setCachePred] = useState<CachePrediction | null>(null);
  const [roaringPred, setRoaringPred] = useState<RoaringPrediction | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const cachePreset = CACHE_PRESETS[cachePresetId];
  const roaringPreset = ROARING_PRESETS[roaringPresetId];

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
    setCachePred(null);
    setRoaringPred(null);
  };

  const selectCachePreset = (id: CachePresetId) => {
    setCachePresetId(id);
    setStep(0);
    setCachePred(null);
  };

  const selectRoaringPreset = (id: RoaringPresetId) => {
    setRoaringPresetId(id);
    setStep(0);
    setRoaringPred(null);
  };

  const resetCurrent = () => {
    setStep(0);
    setCachePred(null);
    setRoaringPred(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ds-lab-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, cachePresetId, roaringPresetId, step, reducedMotion] }
  );

  const showTrace = step >= 1;
  const showExplain = step >= 2;

  const isPredictionMatched =
    mode === 'cache'
      ? cachePred !== null && cachePred === cachePreset.truth
      : roaringPred !== null && roaringPred === roaringPreset.truth;

  const hasPrediction = mode === 'cache' ? cachePred !== null : roaringPred !== null;

  const bannerClass = !showExplain
    ? ''
    : mode === 'cache' && cachePreset.truth === '8'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  // Roaring byte calculations (official Roaring format spec)
  const arrayBytes = 2 * roaringPreset.cardinality;
  const bitmapBytes = 8192;
  const runBytes = 2 + 4 * roaringPreset.runCount;
  const maxBytes = Math.max(arrayBytes, bitmapBytes, runBytes);

  return (
    <CustomLab
      title="Cache-Line Layout & Roaring Container Simulator"
      badge="Hardware & Bitset · POE"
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
          <button type="button" className="step-btn" onClick={resetCurrent} title="Reset to Step 0">
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Mode Switcher + Presets */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${mode === 'cache' ? 'active' : ''}`}
              onClick={() => switchMode('cache')}
            >
              Mode A: 64 B Cache Lines (AoS / SoA / AoSoA)
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'roaring' ? 'active' : ''}`}
              onClick={() => switchMode('roaring')}
            >
              Mode B: Roaring Bitmap Containers
            </button>
          </div>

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
        </div>

        {/* Presets */}
        <div className="step-pills">
          {mode === 'cache'
            ? (Object.keys(CACHE_PRESETS) as CachePresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${cachePresetId === id ? 'active' : ''}`}
                  onClick={() => selectCachePreset(id)}
                >
                  {CACHE_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(ROARING_PRESETS) as RoaringPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${roaringPresetId === id ? 'active' : ''}`}
                  onClick={() => selectRoaringPreset(id)}
                >
                  {ROARING_PRESETS[id].shortLabel}
                </button>
              ))}
        </div>

        {/* Step-0 POE Question Stem directly ABOVE Predict Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.7rem',
            borderColor: 'var(--accent-border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', lineHeight: 1.4 }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>
              {mode === 'cache' ? cachePreset.stepSummaries[0] : roaringPreset.stepSummaries[0]}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {mode === 'cache'
              ? (
                  [
                    { id: '1', label: '1 line (100%)' },
                    { id: '2', label: '2 lines (100%)' },
                    { id: '8', label: '8 lines (12.5%)' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${cachePred === opt.id ? 'active' : ''}`}
                    onClick={() => setCachePred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))
              : (
                  [
                    { id: 'array', label: 'Array' },
                    { id: 'bitmap', label: 'Bitmap' },
                    { id: 'run', label: 'Run (RLE)' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${roaringPred === opt.id ? 'active' : ''}`}
                    onClick={() => setRoaringPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
          </div>
        </div>

        {/* Interactive Visualization Box */}
        {mode === 'cache' ? (
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.4rem',
                marginBottom: '0.35rem',
                fontSize: '0.78rem',
              }}
            >
              <strong className="mono" style={{ color: 'var(--text)' }}>
                {cachePreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                Target: {cachePreset.fieldsRead}
              </span>
            </div>

            <svg
              viewBox="0 0 840 218"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`64-byte cache line trace for ${cachePreset.layoutKind} layout scanning ${cachePreset.fieldsRead}`}
            >
              <rect
                x="10"
                y="6"
                width="820"
                height="206"
                rx="9"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <text x="24" y="27" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                512-Byte Particle Buffer = 8 Cache Lines (CL 0..CL 7, 64 Bytes each)
              </text>
              <text x="814" y="27" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showTrace
                  ? `Fetched: ${cachePreset.fetchedLines}/8 lines (${cachePreset.fetchedBytes} B) · Useful: ${cachePreset.usefulBytes} B`
                  : 'Step 0: Predict how many 64 B lines the L1D cache fetches'}
              </text>

              {Array.from({ length: 8 }, (_, cl) => {
                const y = 38 + cl * 21;
                const isFetchedAoS = cachePreset.id === 'aos-x';
                const isFetchedSoA = cachePreset.id === 'soa-x' && cl === 0;
                const isFetchedAoSoA = cachePreset.id === 'aosoa-xy' && (cl === 0 || cl === 4);
                const isLineFetched = showTrace && (isFetchedAoS || isFetchedSoA || isFetchedAoSoA);
                const isLineDimmed = showTrace && !isLineFetched;

                return (
                  <g
                    key={`cl-${cl}`}
                    className="ds-lab-anim"
                    opacity={isLineDimmed ? 0.42 : 1}
                  >
                    <text
                      x="24"
                      y={y + 13}
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={isLineFetched ? 'var(--accent)' : 'var(--text-muted)'}
                    >
                      CL {cl}
                    </text>

                    {/* 16 4-byte float slots inside each 64 B cache line */}
                    {Array.from({ length: 16 }, (_, slot) => {
                      const sx = 72 + slot * 42;
                      let slotLabel = '';
                      let isUseful = false;
                      if (cachePreset.id === 'aos-x') {
                        const fieldNames = ['x', 'y', 'z', 'vx', 'vy', 'vz', 'm', 'fl'];
                        const f = slot % 8;
                        slotLabel = fieldNames[f];
                        isUseful = f === 0;
                      } else if (cachePreset.id === 'soa-x') {
                        if (cl === 0) {
                          slotLabel = `x${slot}`;
                          isUseful = true;
                        } else if (cl === 1) {
                          slotLabel = `y${slot}`;
                        } else if (cl === 2) {
                          slotLabel = `z${slot}`;
                        } else {
                          slotLabel = '·';
                        }
                      } else {
                        // AoSoA-8: CL0=tile0(x0..7,y0..7), CL1..3=tile0 rest; CL4=tile1(x8..15,y8..15)
                        if (cl === 0 || cl === 4) {
                          const base = cl === 0 ? 0 : 8;
                          if (slot < 8) {
                            slotLabel = `x${base + slot}`;
                            isUseful = true;
                          } else {
                            slotLabel = `y${base + (slot - 8)}`;
                            isUseful = true;
                          }
                        } else {
                          slotLabel = 'z..fl';
                        }
                      }

                      const fill = !showTrace
                        ? 'var(--bg-subtle)'
                        : isUseful
                        ? 'var(--ok-soft)'
                        : isLineFetched
                        ? 'var(--danger-soft)'
                        : 'var(--bg-subtle)';
                      const stroke = !showTrace
                        ? 'var(--border)'
                        : isUseful
                        ? 'var(--ok)'
                        : isLineFetched
                        ? 'var(--danger-border)'
                        : 'var(--border)';

                      return (
                        <g key={`cl-${cl}-slot-${slot}`}>
                          <rect
                            x={sx}
                            y={y}
                            width="39"
                            height="17"
                            rx="3"
                            fill={fill}
                            stroke={stroke}
                            strokeWidth={isUseful && showTrace ? '1.3' : '0.9'}
                          />
                          <text
                            x={sx + 19.5}
                            y={y + 12}
                            textAnchor="middle"
                            fontSize="8.8"
                            fontWeight={isUseful ? '700' : '500'}
                            fontFamily="var(--font-mono)"
                            fill={
                              !showTrace
                                ? 'var(--text-secondary)'
                                : isUseful
                                ? 'var(--ok)'
                                : isLineFetched
                                ? 'var(--danger)'
                                : 'var(--text-muted)'
                            }
                          >
                            {slotLabel}
                          </text>
                        </g>
                      );
                    })}

                    <text
                      x="752"
                      y={y + 12}
                      fontSize="9.2"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={
                        !showTrace
                          ? 'var(--text-muted)'
                          : isLineFetched
                          ? cachePreset.id === 'aos-x'
                            ? 'var(--warn)'
                            : 'var(--ok)'
                          : 'var(--text-faint)'
                      }
                    >
                      {!showTrace
                        ? '64 B'
                        : isLineFetched
                        ? cachePreset.id === 'aos-x'
                          ? 'HIT 12.5%'
                          : 'HIT 100%'
                        : 'skipped'}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        ) : (
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.4rem',
                marginBottom: '0.35rem',
                fontSize: '0.78rem',
              }}
            >
              <strong className="mono" style={{ color: 'var(--text)' }}>
                {roaringPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                Chunk {roaringPreset.chunkKey}
              </span>
            </div>

            <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.45rem 0.65rem', marginBottom: '0.5rem' }}>
              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                <strong>Low-16 Payload:</strong> k = {roaringPreset.cardinality.toLocaleString()} elements · r ={' '}
                {roaringPreset.runCount.toLocaleString()} contiguous runs · {roaringPreset.sampleDesc}
              </div>
            </div>

            <svg
              viewBox="0 0 840 166"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Roaring Bitmap container byte budget comparison for ${roaringPreset.title}`}
            >
              <rect
                x="10"
                y="6"
                width="820"
                height="154"
                rx="9"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <text x="26" y="28" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showTrace
                  ? 'Exact Container Size Comparison (2-byte Array, 8,192-byte Bitmap, 2 + 4r Run)'
                  : 'Step 0: Predict which Roaring container minimizes memory for this 65,536-value chunk'}
              </text>

              {[
                {
                  id: 'array' as const,
                  label: 'Array Container (2 × k)',
                  formula: `2 × ${roaringPreset.cardinality.toLocaleString()} B`,
                  bytes: arrayBytes,
                  y: 44,
                },
                {
                  id: 'bitmap' as const,
                  label: 'Bitmap Container (65,536 bits)',
                  formula: '1,024 × 8 B = 8,192 B',
                  bytes: bitmapBytes,
                  y: 82,
                },
                {
                  id: 'run' as const,
                  label: 'Run Container (2 + 4 × r)',
                  formula: `2 + 4 × ${roaringPreset.runCount.toLocaleString()} B`,
                  bytes: runBytes,
                  y: 120,
                },
              ].map((row) => {
                const isWinner = row.id === roaringPreset.truth;
                const barW = showTrace ? Math.max(14, (row.bytes / maxBytes) * 355) : 0;
                const stroke = showTrace && isWinner ? 'var(--ok)' : 'var(--border)';
                const fill = showTrace && isWinner ? 'var(--ok-soft)' : 'var(--bg-subtle)';
                return (
                  <g key={row.id} className="ds-lab-anim">
                    <rect
                      x="24"
                      y={row.y}
                      width="792"
                      height="30"
                      rx="6"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={showTrace && isWinner ? '1.6' : '1'}
                    />
                    <text
                      x="36"
                      y={row.y + 19}
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={showTrace && isWinner ? 'var(--ok)' : 'var(--text)'}
                    >
                      {row.label}
                    </text>

                    <rect
                      x="295"
                      y={row.y + 7}
                      width="360"
                      height="16"
                      rx="4"
                      fill="var(--bg-elevated)"
                      stroke="var(--border)"
                    />
                    {showTrace && (
                      <rect
                        x="297"
                        y={row.y + 9}
                        width={barW}
                        height="12"
                        rx="3"
                        fill={isWinner ? 'var(--ok)' : 'var(--accent)'}
                      />
                    )}

                    <text
                      x="804"
                      y={row.y + 19}
                      textAnchor="end"
                      fontSize="10.2"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={showTrace && isWinner ? 'var(--ok)' : 'var(--text-secondary)'}
                    >
                      {showTrace
                        ? `${row.bytes.toLocaleString()} B${isWinner ? ' ★ WINNER' : ''}`
                        : row.formula}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        )}

        {/* POE Summary + Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showExplain && (mode === 'roaring' || cachePreset.truth !== '8') && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showExplain && mode === 'cache' && cachePreset.truth === '8' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong>{' '}
                {step === 0
                  ? 'Commit a prediction above, then press Next to observe the trace.'
                  : mode === 'cache'
                  ? cachePreset.stepSummaries[step]
                  : roaringPreset.stepSummaries[step]}
              </div>
            </div>

            {showExplain && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Result:</strong>{' '}
                  {mode === 'cache' ? cachePreset.verdict : roaringPreset.intersectionNote}
                </span>
                {hasPrediction && (
                  <span style={{ color: isPredictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {isPredictionMatched ? 'Prediction matched ✓' : 'Prediction differed — inspect Step 2 & 3'}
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
