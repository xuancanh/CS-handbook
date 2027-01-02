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

type LabMode = 'art' | 'search';
type ArtPresetId = 'node4-to-16' | 'node16-to-48' | 'node48-to-256';
type ArtPrediction = 'node16' | 'node48' | 'node256';

type SearchPresetId = 'rbt' | 'btree' | 'eytzinger';
type SearchPrediction = 'serial-miss' | 'fanout-scan' | 'prefetch-cmov';

interface ArtPreset {
  id: ArtPresetId;
  shortLabel: string;
  title: string;
  beforeNode: string;
  beforeFill: string;
  beforeBytes: number;
  incomingByte: string;
  afterNode: string;
  afterFill: string;
  afterBytes: number;
  lookupMech: string;
  cacheLinesPerNode: string;
  truth: ArtPrediction;
  stepSummaries: [string, string, string];
  note: string;
}

interface SearchPreset {
  id: SearchPresetId;
  shortLabel: string;
  title: string;
  nKeys: string;
  heightOrHops: string;
  cacheLinesTouched: string;
  branchBehavior: string;
  estLatency: string;
  truth: SearchPrediction;
  stepSummaries: [string, string, string];
  hops: { tag: string; detail: string; edgeNote: string; tone: 'danger' | 'accent' | 'ok' }[];
}

const ART_PRESETS: Record<ArtPresetId, ArtPreset> = {
  'node4-to-16': {
    id: 'node4-to-16',
    shortLabel: '1. 5th Child (Node4 → ?)',
    title: 'Adaptive Radix Tree (ART) Promotion — Inserting 5th distinct child byte 0x6E',
    beforeNode: 'Node4',
    beforeFill: '4 / 4 slots [0x2F, 0x41, 0x61, 0x7A]',
    beforeBytes: 52,
    incomingByte: '0x6E',
    afterNode: 'Node16',
    afterFill: '5 / 16 [0x2F, 0x41, 0x61, 0x6E, 0x7A]',
    afterBytes: 160,
    lookupMech: 'SSE2 _mm_cmpeq_epi8 + movemask + TZCNT',
    cacheLinesPerNode: '1 CL (Node4, 52 B) → 3 CLs (Node16, 160 B)',
    truth: 'node16',
    stepSummaries: [
      'Predict: A Node4 holds 4 sorted key bytes and 4 child pointers (52 B). When a 5th distinct byte 0x6E arrives under this prefix, which ART node class takes over and how is it searched?',
      'Observe: Node4 overflows (4 → 5 children) and promotes to Node16 (160 B). All 16 key bytes fit in one 128-bit XMM register for parallel Single Instruction, Multiple Data (SIMD) comparison.',
      'Explain: _mm_cmpeq_epi8 compares all 16 key bytes in parallel in 1 instruction and _mm_movemask_epi8 returns a 16-bit match mask (read via TZCNT)—beating binary search while avoiding a 2,064 B Node256.',
    ],
    note: 'Path compression keeps shared prefix bytes inline in the node header so 1-child chains never allocate extra nodes.',
  },
  'node16-to-48': {
    id: 'node16-to-48',
    shortLabel: '2. 17th Child (Node16 → ?)',
    title: 'Adaptive Radix Tree (ART) Promotion — Inserting 17th distinct child byte 0x3D',
    beforeNode: 'Node16',
    beforeFill: '16 / 16 slots (128-bit XMM vector full)',
    beforeBytes: 160,
    incomingByte: '0x3D',
    afterNode: 'Node48',
    afterFill: 'childIndex[256] + child[48] (17/48 used)',
    afterBytes: 656,
    lookupMech: 'O(1) lookup: child[childIndex[byte]]',
    cacheLinesPerNode: '3 CLs (Node16, 160 B) → 11 CLs (Node48, 656 B)',
    truth: 'node48',
    stepSummaries: [
      'Predict: A Node16 holds 16 keys (one 128-bit SIMD vector). When a 17th distinct byte 0x3D arrives, which ART node class is allocated to avoid jumping straight to 256 pointers?',
      'Observe: Node16 promotes to Node48 (656 B). Instead of 256 × 8 B pointers, it stores a 256-byte childIndex[256] lookup array (0..47 or 0xFF empty) plus only 48 child pointers.',
      'Explain: childIndex[byte] gives O(1) lookup without SIMD scanning, saving 1,408 bytes per node vs. Node256 (656 B vs. 2,064 B) whenever fanout is 17..48.',
    ],
    note: 'Deletion shrinks symmetrically (e.g., Node48 → Node16 at 16 children) with hysteresis if desired.',
  },
  'node48-to-256': {
    id: 'node48-to-256',
    shortLabel: '3. 49th Child (Node48 → ?)',
    title: 'Adaptive Radix Tree (ART) Promotion — Inserting 49th distinct child byte 0x7E',
    beforeNode: 'Node48',
    beforeFill: '48 / 48 slots (childIndex[256] full)',
    beforeBytes: 656,
    incomingByte: '0x7E',
    afterNode: 'Node256',
    afterFill: 'child[256] direct array (49/256 used)',
    afterBytes: 2064,
    lookupMech: 'O(1) direct index: child[byte]',
    cacheLinesPerNode: '11 CLs (Node48, 656 B) → 33 CLs (Node256, 2,064 B)',
    truth: 'node256',
    stepSummaries: [
      'Predict: A Node48 has filled all 48 child pointer slots. When a 49th distinct byte 0x7E arrives, which ART node class handles dense fanout (49..256 children)?',
      'Observe: Node48 promotes to Node256 (2,064 B: 16 B header + 256 × 8 B pointers). Every byte 0x00..0xFF maps directly to child[byte], removing the childIndex indirection.',
      'Explain: Above 48 children, indirection overhead plus 48 pointers approaches direct indexing, and hot upper-level radix nodes (like root) benefit from zero-indirection child[byte] dispatch.',
    ],
    note: 'Only dense inner nodes ever reach 2 KiB; most nodes near leaves remain Node4 (52 B) or lazy-expanded leaves.',
  },
};

const SEARCH_PRESETS: Record<SearchPresetId, SearchPreset> = {
  rbt: {
    id: 'rbt',
    shortLabel: '1. Red-Black Tree (N=1M)',
    title: 'Pointer-Chasing Red-Black Tree (RBT) — N = 1,048,576 keys (2^20)',
    nKeys: '1,048,576 (2^20)',
    heightOrHops: '~20 levels (worst case ≤ 40)',
    cacheLinesTouched: '~20 scattered 64 B lines (12.5% useful key bytes)',
    branchBehavior: '~10 unpredictable 50/50 branch mispredictions (~150–200 cycles penalty)',
    estLatency: '~400–900 ns (DRAM/LLC latency bound)',
    truth: 'serial-miss',
    stepSummaries: [
      'Predict: Searching 1,048,576 8-byte keys in a pointer-based Red-Black Tree touches ~20 heap nodes. What dominates lookup time on modern Out-of-Order (OoO) CPUs?',
      'Observe: Each node (40–48 B) sits on a separate heap cache line. The CPU cannot know left vs. right until the pointer load returns, serializing ~20 L3/DRAM misses plus ~50% branch mispredictions.',
      'Explain: Dependent pointer chasing defeats both the hardware stride prefetcher and OoO execution. 90%+ of fetched cache-line bytes are unused neighbor fields or sibling pointers.',
    ],
    hops: [
      { tag: 'Root (L0)', detail: '64 B CL · 1 key', edgeNote: '50% mispred', tone: 'danger' },
      { tag: 'Node (L1)', detail: 'Serial ptr load', edgeNote: 'L3/DRAM stall', tone: 'danger' },
      { tag: 'Node (L8)', detail: '12.5% CL used', edgeNote: 'No prefetch', tone: 'danger' },
      { tag: 'Leaf (L19)', detail: '20th CL hop', edgeNote: '~400-900 ns', tone: 'danger' },
    ],
  },
  btree: {
    id: 'btree',
    shortLabel: '2. In-RAM B-Tree (B=6)',
    title: 'Cache-Conscious In-RAM B-Tree (Rust BTreeMap, B=6, max 11 keys/node) — N = 1,048,576',
    nKeys: '1,048,576 (2^20)',
    heightOrHops: '~6 tree levels (fanout 7..12)',
    cacheLinesTouched: '~12–18 cache lines (2–3 CLs per node, 6–7 hops)',
    branchBehavior: 'Sequential intra-node key scan / unrolled SIMD compare (low misprediction)',
    estLatency: '~90–160 ns (3×–6× faster than RBT)',
    truth: 'fanout-scan',
    stepSummaries: [
      'Predict: Packing 11 sorted keys per contiguous node (like Rust std::collections::BTreeMap) cuts tree height from 20 to ~6. How does intra-node search behave on CPU cache?',
      'Observe: Each node occupies 2–3 adjacent 64 B cache lines (~192 B), so L1/L2 stream buffers pull the node together and a short sequential/SIMD scan finds the child slot with minimal branching.',
      'Explain: Wide fanout trades ~11 cheap L1D key comparisons per level (under 5 ns) to eliminate ~14 expensive L3/DRAM pointer-chasing stalls—the core trade-off of cache-conscious B-trees.',
    ],
    hops: [
      { tag: 'Root (L0)', detail: '11 keys · 3 CLs', edgeNote: 'L1D scan', tone: 'accent' },
      { tag: 'Inner (L2)', detail: 'Adjacent CLs', edgeNote: 'Fanout ~10', tone: 'accent' },
      { tag: 'Inner (L4)', detail: 'Few ptr hops', edgeNote: 'Low mispred', tone: 'accent' },
      { tag: 'Leaf (L5)', detail: '6th level', edgeNote: '~90-160 ns', tone: 'ok' },
    ],
  },
  eytzinger: {
    id: 'eytzinger',
    shortLabel: '3. Eytzinger + cmov',
    title: 'Eytzinger BFS Array Layout + Branchless cmov & Prefetch — N = 1,048,576',
    nKeys: '1,048,576 (2^20)',
    heightOrHops: '20 index steps (zero pointers stored!)',
    cacheLinesTouched: '~6–7 cold CLs (top 4 levels in 1 CL; rest prefetched 4 steps ahead)',
    branchBehavior: '0 branch mispredictions (CMP + CMOVcc conditional move)',
    estLatency: '~45–90 ns (memory-parallel + branch-free)',
    truth: 'prefetch-cmov',
    stepSummaries: [
      'Predict: Storing 1,048,576 keys in a 1-indexed Breadth-First Search (BFS) Eytzinger array uses i = 2*i + (a[i] < x) with __builtin_prefetch(a + i * 16). What eliminates stalls?',
      'Observe: Top 4 tree levels (15 keys) fit inside a single 64 B cache line, CMP + CMOVcc removes all conditional branches, and prefetching i*16 overlaps future DRAM loads with current work.',
      'Explain: Zero pointer storage overhead (100% key density), zero branch mispredictions, and explicit 4-level lookahead prefetching saturate Memory-Level Parallelism (MLP).',
    ],
    hops: [
      { tag: 'a[1..15]', detail: 'Levels 0-3 in 1 CL', edgeNote: '1 CL = 4 lvls', tone: 'ok' },
      { tag: 'a[2i + cmp]', detail: 'Branchless cmov', edgeNote: '0 mispredicts', tone: 'ok' },
      { tag: 'prefetch(16i)', detail: '4 levels ahead', edgeNote: 'MLP overlap', tone: 'ok' },
      { tag: 'i >> tzcnt', detail: 'Recover lower_bnd', edgeNote: '~45-90 ns', tone: 'ok' },
    ],
  },
};

const STEP_LABELS = ['1. Predict', '2. Observe State', '3. Explain'] as const;

export function ArtAndInRamBtreeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('art');
  const [artPresetId, setArtPresetId] = useState<ArtPresetId>('node4-to-16');
  const [searchPresetId, setSearchPresetId] = useState<SearchPresetId>('rbt');
  const [step, setStep] = useState<number>(0);
  const [artPred, setArtPred] = useState<ArtPrediction | null>(null);
  const [searchPred, setSearchPred] = useState<SearchPrediction | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const artPreset = ART_PRESETS[artPresetId];
  const searchPreset = SEARCH_PRESETS[searchPresetId];

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
    setArtPred(null);
    setSearchPred(null);
  };

  const selectArtPreset = (id: ArtPresetId) => {
    setArtPresetId(id);
    setStep(0);
    setArtPred(null);
  };

  const selectSearchPreset = (id: SearchPresetId) => {
    setSearchPresetId(id);
    setStep(0);
    setSearchPred(null);
  };

  const resetCurrent = () => {
    setStep(0);
    setArtPred(null);
    setSearchPred(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ds3-lab-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, artPresetId, searchPresetId, step, reducedMotion] }
  );

  const showTrace = step >= 1;
  const showExplain = step >= 2;

  const hasPrediction = mode === 'art' ? artPred !== null : searchPred !== null;
  const isPredictionMatched =
    mode === 'art'
      ? artPred !== null && artPred === artPreset.truth
      : searchPred !== null && searchPred === searchPreset.truth;

  const bannerClass = !showExplain
    ? ''
    : mode === 'search' && searchPreset.id === 'rbt'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="ART Node Promotion & In-RAM Search Cache Simulator"
      badge="Trees & Tries · POE"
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
        {/* Mode Switcher + Step Pills */}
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
              className={`step-btn ${mode === 'art' ? 'active' : ''}`}
              onClick={() => switchMode('art')}
            >
              Mode A: ART Dynamic Node Promotion
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'search' ? 'active' : ''}`}
              onClick={() => switchMode('search')}
            >
              Mode B: RBT vs. B-Tree vs. Eytzinger Trace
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
          {mode === 'art'
            ? (Object.keys(ART_PRESETS) as ArtPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${artPresetId === id ? 'active' : ''}`}
                  onClick={() => selectArtPreset(id)}
                >
                  {ART_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(SEARCH_PRESETS) as SearchPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${searchPresetId === id ? 'active' : ''}`}
                  onClick={() => selectSearchPreset(id)}
                >
                  {SEARCH_PRESETS[id].shortLabel}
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
              {mode === 'art' ? artPreset.stepSummaries[0] : searchPreset.stepSummaries[0]}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {mode === 'art'
              ? (
                  [
                    { id: 'node16', label: 'Node16 (SIMD)' },
                    { id: 'node48', label: 'Node48 (256B idx)' },
                    { id: 'node256', label: 'Node256 (Direct)' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${artPred === opt.id ? 'active' : ''}`}
                    onClick={() => setArtPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))
              : (
                  [
                    { id: 'serial-miss', label: 'Serial misses + mispred' },
                    { id: 'fanout-scan', label: '6 hops + L1D scan' },
                    { id: 'prefetch-cmov', label: '0 mispred + prefetch' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${searchPred === opt.id ? 'active' : ''}`}
                    onClick={() => setSearchPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
          </div>
        </div>

        {/* Visualization Canvas */}
        {mode === 'art' ? (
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
                {artPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                Insert byte: {artPreset.incomingByte}
              </span>
            </div>

            <svg
              viewBox="0 0 840 218"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Adaptive Radix Tree node promotion diagram for ${artPreset.beforeNode} overflowing on byte ${artPreset.incomingByte}`}
            >
              <defs>
                <marker id="ds3-lab-art-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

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

              {/* Left Box: Current Node Before Insert */}
              <rect
                x="28"
                y="34"
                width="310"
                height="112"
                rx="8"
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth="1.6"
              />
              <text x="44" y="57" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                BEFORE: {artPreset.beforeNode} ({artPreset.beforeBytes} B)
              </text>
              <text x="44" y="79" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                {artPreset.beforeFill}
              </text>
              <rect x="44" y="96" width="278" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
              <text x="183" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                + Incoming byte {artPreset.incomingByte} exceeds capacity!
              </text>

              {/* Center Transition Arrow + Pill positioned cleanly ABOVE the arrow */}
              <rect x="352" y="58" width="136" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
              <text x="420" y="73" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showTrace ? `${artPreset.beforeNode} → ${artPreset.afterNode}` : 'Step 0: Predict target'}
              </text>
              <line
                x1="344"
                y1="92"
                x2="490"
                y2="92"
                stroke="var(--accent)"
                strokeWidth="2"
                markerEnd="url(#ds3-lab-art-arr)"
              />

              {/* Right Box: Target Node After Promotion */}
              <rect
                x="502"
                y="34"
                width="310"
                height="112"
                rx="8"
                fill={showTrace ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={showTrace ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth="1.6"
                className="ds3-lab-anim"
              />
              {showTrace ? (
                <>
                  <text x="518" y="57" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    AFTER: {artPreset.afterNode} ({artPreset.afterBytes} B)
                  </text>
                  <text x="518" y="79" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
                    {artPreset.afterFill}
                  </text>
                  <rect x="518" y="96" width="278" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                  <text x="657" y="118" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {artPreset.lookupMech}
                  </text>
                </>
              ) : (
                <>
                  <text x="657" y="84" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">
                    Promoted Node Hidden at Step 0
                  </text>
                  <text x="657" y="106" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                    Choose a prediction above, then click Next
                  </text>
                </>
              )}

              {/* Bottom Telemetry Strip */}
              <rect x="28" y="160" width="784" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="44" y="184" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showTrace
                  ? `Footprint transition: ${artPreset.cacheLinesPerNode}`
                  : 'Rule: ART chooses the smallest container fitting fanout (4 / 16 / 48 / 256).'}
              </text>
              <text x="798" y="184" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showTrace ? `Node256 saved? ${artPreset.afterBytes < 2064 ? `Yes (-${2064 - artPreset.afterBytes} B)` : 'Dense O(1) table'}` : 'vs. 2,064 B static array'}
              </text>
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
                {searchPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                {showTrace ? `Est. lookup: ${searchPreset.estLatency}` : 'Step 0: Predict dominant bottleneck'}
              </span>
            </div>

            <svg
              viewBox="0 0 840 218"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Memory and branch lookup pipeline trace for ${searchPreset.title}`}
            >
              <defs>
                <marker id="ds3-lab-hop-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
                </marker>
              </defs>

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
              <text x="24" y="27" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Lookup Pipeline for N = {searchPreset.nKeys} Keys
              </text>
              <text x="814" y="27" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showTrace ? searchPreset.heightOrHops : 'Select prediction above & step to Next'}
              </text>

              {searchPreset.hops.map((hop, idx) => {
                const x = 28 + idx * 204;
                const strokeColor =
                  !showTrace
                    ? 'var(--border-strong)'
                    : hop.tone === 'danger'
                    ? 'var(--danger)'
                    : hop.tone === 'accent'
                    ? 'var(--accent)'
                    : 'var(--ok)';
                const fillColor =
                  !showTrace
                    ? 'var(--bg-subtle)'
                    : hop.tone === 'danger'
                    ? 'var(--danger-soft)'
                    : hop.tone === 'accent'
                    ? 'var(--accent-soft)'
                    : 'var(--ok-soft)';

                return (
                  <g key={hop.tag} className="ds3-lab-anim">
                    {/* Edge pill cleanly ABOVE node box row (y=42..60, node box starts y=68) */}
                    {showTrace && (
                      <>
                        <rect
                          x={x + 12}
                          y="40"
                          width="148"
                          height="20"
                          rx="5"
                          fill="var(--bg-subtle)"
                          stroke={strokeColor}
                          strokeWidth="1"
                        />
                        <text
                          x={x + 86}
                          y="54"
                          textAnchor="middle"
                          fontSize="9.2"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill={strokeColor}
                        >
                          {hop.edgeNote}
                        </text>
                      </>
                    )}

                    <rect
                      x={x}
                      y="68"
                      width="172"
                      height="68"
                      rx="8"
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth="1.6"
                    />
                    <text
                      x={x + 86}
                      y="96"
                      textAnchor="middle"
                      fontSize="11.2"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {hop.tag}
                    </text>
                    <text
                      x={x + 86}
                      y="117"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-secondary)"
                    >
                      {showTrace ? hop.detail : '??? (Step 1 reveals)'}
                    </text>

                    {idx < searchPreset.hops.length - 1 && (
                      <line
                        x1={x + 174}
                        y1="102"
                        x2={x + 198}
                        y2="102"
                        stroke="var(--text-muted)"
                        strokeWidth="1.8"
                        markerEnd="url(#ds3-lab-hop-arr)"
                      />
                    )}
                  </g>
                );
              })}

              {/* Bottom summary */}
              <rect x="28" y="150" width="784" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="44" y="171" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showTrace
                  ? `Cache lines: ${searchPreset.cacheLinesTouched}`
                  : 'Compare: 1 key/CL (RBT) vs. 11 keys/node (BTreeMap) vs. 0 pointers (Eytzinger).'}
              </text>
              <text x="44" y="188" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showTrace
                  ? `Branches: ${searchPreset.branchBehavior}`
                  : 'Click Predict above, then press Next to trace cache & branch penalties.'}
              </text>
            </svg>
          </div>
        )}

        {/* Step Summary Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            {showExplain ? (
              mode === 'search' && searchPreset.id === 'rbt' ? (
                <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : (
              <HelpCircle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.84rem', lineHeight: 1.45 }}>
              <div>
                <strong>{STEP_LABELS[step]}:</strong>{' '}
                {step === 0
                  ? 'Select a prediction above, then click Next to observe the trace.'
                  : mode === 'art'
                  ? artPreset.stepSummaries[step]
                  : searchPreset.stepSummaries[step]}
              </div>
              {showExplain && (
                <div style={{ marginTop: '0.3rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {hasPrediction ? (
                    <span>
                      Your prediction:{' '}
                      <strong style={{ color: isPredictionMatched ? 'var(--ok)' : 'var(--danger)' }}>
                        {isPredictionMatched ? 'Matched ✓' : 'Mismatch — review observed trace above'}
                      </strong>{' '}
                      ·{' '}
                    </span>
                  ) : (
                    <span>Tip: Select a Predict button at Step 0 to test yourself · </span>
                  )}
                  <span>
                    {mode === 'art' ? artPreset.note : `Estimated latency: ${searchPreset.estLatency}`}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
