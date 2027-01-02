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

type LabMode = 'swisstable' | 'filters';
type SwissPresetId = 'direct-hit' | 'h2-collision' | 'empty-stop' | 'erase-reuse';
type SwissPrediction = '1-match' | '2-probes' | 'stop-empty' | 'write-empty';

type FilterPresetId = 'sst-1pct' | 'cache-deletable' | 'lsm-01pct';
type FilterPrediction = 'bloom' | 'cuckoo' | 'xor' | 'ribbon';

interface SwissSlot {
  idx: number;
  ctrlHex: string;
  ctrlLabel: string;
  kind: 'empty' | 'deleted' | 'full';
  keyName: string;
  h2Val: number;
}

interface SwissPreset {
  id: SwissPresetId;
  shortLabel: string;
  title: string;
  operation: string;
  targetKey: string;
  targetH2Hex: string;
  targetH2Val: number;
  slots: SwissSlot[];
  matchIndices: number[];
  emptyIndices: number[];
  probeSequence: number[];
  afterEraseCtrl?: { idx: number; newHex: string; newLabel: string };
  truth: SwissPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

interface FilterRow {
  id: FilterPrediction;
  name: string;
  bitsPerKey: number;
  cacheMisses: string;
  supportsDelete: boolean;
  buildOverhead: string;
  notes: string;
}

interface FilterPreset {
  id: FilterPresetId;
  shortLabel: string;
  title: string;
  targetFprLabel: string;
  infoFloorBits: number;
  workloadConstraint: string;
  rows: FilterRow[];
  truth: FilterPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

function makeSlot(
  idx: number,
  kind: 'empty' | 'deleted' | 'full',
  keyName: string,
  h2Val: number
): SwissSlot {
  if (kind === 'empty') {
    return { idx, ctrlHex: '0x80', ctrlLabel: 'EMPTY', kind, keyName: '—', h2Val: -1 };
  }
  if (kind === 'deleted') {
    return { idx, ctrlHex: '0xFE', ctrlLabel: 'DEL', kind, keyName: 'tomb', h2Val: -2 };
  }
  const hex = `0x${h2Val.toString(16).toUpperCase().padStart(2, '0')}`;
  return { idx, ctrlHex: hex, ctrlLabel: hex, kind, keyName, h2Val };
}

const SWISS_PRESETS: Record<SwissPresetId, SwissPreset> = {
  'direct-hit': {
    id: 'direct-hit',
    shortLabel: '1. Direct H2 Hit',
    title: 'Lookup("order:84") — H2 = 0x3A matches a single slot in the 16-byte control group',
    operation: 'find("order:84")',
    targetKey: 'order:84',
    targetH2Hex: '0x3A',
    targetH2Val: 0x3a,
    slots: [
      makeSlot(0, 'full', 'user:12', 0x11),
      makeSlot(1, 'full', 'acct:07', 0x5c),
      makeSlot(2, 'full', 'order:84', 0x3a),
      makeSlot(3, 'full', 'item:44', 0x09),
      makeSlot(4, 'deleted', 'tomb', -2),
      makeSlot(5, 'full', 'sess:91', 0x71),
      makeSlot(6, 'empty', '—', -1),
      makeSlot(7, 'full', 'cart:19', 0x24),
      makeSlot(8, 'empty', '—', -1),
      makeSlot(9, 'full', 'node:03', 0x4f),
      makeSlot(10, 'empty', '—', -1),
      makeSlot(11, 'empty', '—', -1),
      makeSlot(12, 'full', 'key:65', 0x62),
      makeSlot(13, 'empty', '—', -1),
      makeSlot(14, 'empty', '—', -1),
      makeSlot(15, 'empty', '—', -1),
    ],
    matchIndices: [2],
    emptyIndices: [6, 8, 10, 11, 13, 14, 15],
    probeSequence: [2],
    truth: '1-match',
    stepSummaries: [
      'Predict: Broadcasting H2 = 0x3A across all 16 control bytes via SSE2 _mm_cmpeq_epi8 yields a 16-bit bitmask. How many key slots in the data array must be dereferenced?',
      'Trace: _mm_movemask_epi8 returns bitmask 0x0004 (only bit 2 is set). Trailing Zero Count (TZCNT) jumps directly to slot 2, skipping 15 other slots.',
      'Explain: 1 control-byte load (16 B) + 1 data-slot comparison finds "order:84" immediately. Zero slots 0..1 or 3..15 are touched in the data array.',
    ],
    verdict: 'Bitmask = 0x0004 → exactly 1 data slot checked (slot 2), immediate hit',
  },
  'h2-collision': {
    id: 'h2-collision',
    shortLabel: '2. H2 Collision + Match',
    title: 'Lookup("token:55") — Two keys share 7-bit tag H2 = 0x4B in the same group',
    operation: 'find("token:55")',
    targetKey: 'token:55',
    targetH2Hex: '0x4B',
    targetH2Val: 0x4b,
    slots: [
      makeSlot(0, 'full', 'auth:10', 0x18),
      makeSlot(1, 'full', 'log:22', 0x4b),
      makeSlot(2, 'full', 'cfg:08', 0x6e),
      makeSlot(3, 'empty', '—', -1),
      makeSlot(4, 'full', 'rate:90', 0x05),
      makeSlot(5, 'full', 'token:55', 0x4b),
      makeSlot(6, 'full', 'host:31', 0x2d),
      makeSlot(7, 'empty', '—', -1),
      makeSlot(8, 'empty', '—', -1),
      makeSlot(9, 'empty', '—', -1),
      makeSlot(10, 'full', 'pid:77', 0x7a),
      makeSlot(11, 'empty', '—', -1),
      makeSlot(12, 'empty', '—', -1),
      makeSlot(13, 'empty', '—', -1),
      makeSlot(14, 'empty', '—', -1),
      makeSlot(15, 'empty', '—', -1),
    ],
    matchIndices: [1, 5],
    emptyIndices: [3, 7, 8, 9, 11, 12, 13, 14, 15],
    probeSequence: [1, 5],
    truth: '2-probes',
    stepSummaries: [
      'Predict: Both slot 1 ("log:22") and slot 5 ("token:55") happen to have 7-bit tag H2 = 0x4B (~1/128 chance per slot). How many data slots are compared?',
      'Trace: _mm_movemask_epi8 returns bitmask 0x0022 (bits 1 and 5). Slot 1 fails full-key equality; mask &= mask - 1 clears bit 1 and TZCNT visits slot 5 → hit!',
      'Explain: 2 data-slot comparisons (slots 1 then 5). Even with a 7-bit H2 false match, 14 other slots are filtered out in 1 SIMD cycle.',
    ],
    verdict: 'Bitmask = 0x0022 → 2 data slots checked (slot 1 mismatch, slot 5 hit)',
  },
  'empty-stop': {
    id: 'empty-stop',
    shortLabel: '3. Miss Stopped by EMPTY',
    title: 'Lookup("absent:99") — Zero H2 = 0x1F matches, and EMPTY (0x80) ends probing',
    operation: 'find("absent:99")',
    targetKey: 'absent:99',
    targetH2Hex: '0x1F',
    targetH2Val: 0x1f,
    slots: [
      makeSlot(0, 'full', 'k0', 0x04),
      makeSlot(1, 'deleted', 'tomb', -2),
      makeSlot(2, 'full', 'k2', 0x67),
      makeSlot(3, 'full', 'k3', 0x52),
      makeSlot(4, 'full', 'k4', 0x31),
      makeSlot(5, 'empty', '—', -1),
      makeSlot(6, 'full', 'k6', 0x44),
      makeSlot(7, 'full', 'k7', 0x12),
      makeSlot(8, 'empty', '—', -1),
      makeSlot(9, 'empty', '—', -1),
      makeSlot(10, 'empty', '—', -1),
      makeSlot(11, 'empty', '—', -1),
      makeSlot(12, 'empty', '—', -1),
      makeSlot(13, 'empty', '—', -1),
      makeSlot(14, 'empty', '—', -1),
      makeSlot(15, 'empty', '—', -1),
    ],
    matchIndices: [],
    emptyIndices: [5, 8, 9, 10, 11, 12, 13, 14, 15],
    probeSequence: [],
    truth: 'stop-empty',
    stepSummaries: [
      'Predict: Searching for missing key "absent:99" (H2 = 0x1F) in a group with 1 tombstone (0xFE) and EMPTY (0x80) bytes. Does SwissTable probe the next group?',
      'Trace: H2 match mask is 0x0000 (zero key slots touched!). MatchEmpty() detects 0x80 at bit 5 (and 8..15), proving "absent:99" never overflowed to group g + 1.',
      'Explain: Lookup terminates immediately in 1 group with ZERO data-slot cache misses—even though slot 1 was DELETED (0xFE), EMPTY bytes still exist in this group.',
    ],
    verdict: 'H2 mask = 0x0000 and Empty mask != 0 → stop in group g with 0 slot reads',
  },
  'erase-reuse': {
    id: 'erase-reuse',
    shortLabel: '4. Erase Without Tombstone',
    title: 'Erase("user:12") at slot 0 — Group already contains EMPTY (0x80) at slot 14',
    operation: 'erase("user:12")',
    targetKey: 'user:12',
    targetH2Hex: '0x2C',
    targetH2Val: 0x2c,
    slots: [
      makeSlot(0, 'full', 'user:12', 0x2c),
      makeSlot(1, 'full', 'acct:07', 0x5c),
      makeSlot(2, 'full', 'order:84', 0x3a),
      makeSlot(3, 'full', 'item:44', 0x09),
      makeSlot(4, 'full', 'sess:91', 0x71),
      makeSlot(5, 'full', 'cart:19', 0x24),
      makeSlot(6, 'full', 'node:03', 0x4f),
      makeSlot(7, 'full', 'key:65', 0x62),
      makeSlot(8, 'full', 'tag:11', 0x15),
      makeSlot(9, 'full', 'job:33', 0x3d),
      makeSlot(10, 'full', 'url:02', 0x41),
      makeSlot(11, 'full', 'ip:88', 0x50),
      makeSlot(12, 'full', 'db:04', 0x6b),
      makeSlot(13, 'full', 'rpc:77', 0x19),
      makeSlot(14, 'empty', '—', -1),
      makeSlot(15, 'full', 'mem:99', 0x74),
    ],
    matchIndices: [0],
    emptyIndices: [14],
    probeSequence: [0],
    afterEraseCtrl: { idx: 0, newHex: '0x80', newLabel: 'EMPTY' },
    truth: 'write-empty',
    stepSummaries: [
      'Predict: We erase slot 0 ("user:12") from a group that has 15 full slots and 1 EMPTY (0x80) at slot 14. Does erase() write DELETED (0xFE) or EMPTY (0x80)?',
      'Trace: Because slot 14 is already EMPTY (0x80), no inserted key could ever have overflowed past this group during quadratic/triangular probing.',
      'Explain: SwissTable writes EMPTY (0x80) directly! Only if a 16-slot group had zero EMPTY bytes must erase() write DELETED (0xFE) to preserve overflow probe chains.',
    ],
    verdict: 'Group has EMPTY at slot 14 → erase() writes EMPTY (0x80), avoiding a tombstone!',
  },
};

const FILTER_PRESETS: Record<FilterPresetId, FilterPreset> = {
  'sst-1pct': {
    id: 'sst-1pct',
    shortLabel: '1. Immutable SST (0.1% FPR)',
    title: 'RocksDB Static SSTable Filter — 100M keys, immutable file, target FPR = 0.1% (10-bit floor)',
    targetFprLabel: '0.1% (2^-10)',
    infoFloorBits: 10.0,
    workloadConstraint: 'Read-only immutable SSTable (no dynamic inserts or deletes); minimize RAM/block-cache footprint.',
    rows: [
      {
        id: 'ribbon',
        name: 'Ribbon Filter (w=128)',
        bitsPerKey: 10.3,
        cacheMisses: '1 contiguous span',
        supportsDelete: false,
        buildOverhead: 'Higher (banded Gauss elim)',
        notes: '3% above theoretical floor; RocksDB default SST filter (~28% smaller than Bloom)',
      },
      {
        id: 'xor',
        name: 'XOR Filter (3-wise)',
        bitsPerKey: 12.3,
        cacheMisses: '3 random reads',
        supportsDelete: false,
        buildOverhead: 'Moderate (peeling)',
        notes: '23% above floor; fastest branchless lookup (~3 XOR ops)',
      },
      {
        id: 'cuckoo',
        name: 'Cuckoo Filter (b=4, 95%)',
        bitsPerKey: 13.7,
        cacheMisses: '2 bucket reads',
        supportsDelete: true,
        buildOverhead: 'Incremental kicks',
        notes: '13-bit fingerprints at 95% load; pays extra tag bits for delete support',
      },
      {
        id: 'bloom',
        name: 'Standard Bloom (k=10)',
        bitsPerKey: 14.4,
        cacheMisses: 'Up to 10 (or 1 blocked)',
        supportsDelete: false,
        buildOverhead: 'Lowest (streaming OR)',
        notes: '44% above floor (1 / ln 2 = 1.4427x); no deletion',
      },
    ],
    truth: 'ribbon',
    stepSummaries: [
      'Predict: For an immutable 100M-key RocksDB SSTable at 0.1% False Positive Rate (FPR), which filter achieves the smallest memory footprint (closest to the 10.0 bits/key floor)?',
      'Measure: Ribbon uses 10.3 bits/key vs. XOR (12.3), Cuckoo (13.7), and Bloom (14.4). Over 100M keys, Ribbon saves ~51 MB over Bloom!',
      'Explain: Ribbon packs sparse linear equations into a width-128 band matrix, approaching the information-theoretic limit (~1.03x) for immutable SSTs.',
    ],
    verdict: 'Ribbon Filter wins at 10.3 bits/key (28.5% smaller than Bloom)',
  },
  'cache-deletable': {
    id: 'cache-deletable',
    shortLabel: '2. Dynamic Cache w/ Deletes',
    title: 'In-Memory LRU Admission Filter — Keys are frequently inserted and deleted (0.1% FPR)',
    targetFprLabel: '0.1% (2^-10)',
    infoFloorBits: 10.0,
    workloadConstraint: 'Must support O(1) delete(key) without rebuilding the entire filter.',
    rows: [
      {
        id: 'cuckoo',
        name: 'Cuckoo Filter (b=4, 95%)',
        bitsPerKey: 13.7,
        cacheMisses: '2 bucket reads',
        supportsDelete: true,
        buildOverhead: 'Incremental kicks',
        notes: 'i2 = i1 XOR hash(fp) enables safe fingerprint removal in O(1)',
      },
      {
        id: 'bloom',
        name: 'Standard Bloom (k=10)',
        bitsPerKey: 14.4,
        cacheMisses: 'Up to 10',
        supportsDelete: false,
        buildOverhead: 'Incremental',
        notes: 'Cannot delete! Counting Bloom needs 4x bits (~57.7 bits/key)',
      },
      {
        id: 'xor',
        name: 'XOR Filter (3-wise)',
        bitsPerKey: 12.3,
        cacheMisses: '3 reads',
        supportsDelete: false,
        buildOverhead: 'Static batch only',
        notes: 'Static construction only; cannot add or delete individual keys',
      },
      {
        id: 'ribbon',
        name: 'Ribbon Filter (w=128)',
        bitsPerKey: 10.3,
        cacheMisses: '1 span',
        supportsDelete: false,
        buildOverhead: 'Static batch only',
        notes: 'Static construction only; cannot delete individual keys',
      },
    ],
    truth: 'cuckoo',
    stepSummaries: [
      'Predict: An admission filter must support dynamic delete(key) when cache items expire at 0.1% FPR. Which filter supports deletion compactly?',
      'Measure: XOR (12.3) and Ribbon (10.3) are static-only; Standard Bloom (14.4) cannot delete without 4-bit counters (~57.7 bits/key). Cuckoo supports delete at 13.7 bits/key.',
      'Explain: Cuckoo Filters store compact fingerprints in 2 candidate buckets linked by i2 = i1 XOR hash(fp), allowing O(1) deletion and beating even Standard Bloom at 0.1% FPR.',
    ],
    verdict: 'Cuckoo Filter wins at 13.7 bits/key with native O(1) delete support',
  },
  'lsm-01pct': {
    id: 'lsm-01pct',
    shortLabel: '3. Ultra-Fast Query (No Delete)',
    title: 'Static Read-Heavy Index — Need minimal build CPU & branchless 3-read lookup (0.1% FPR)',
    targetFprLabel: '0.1% (2^-10)',
    infoFloorBits: 10.0,
    workloadConstraint: 'Static key set; minimize construction CPU relative to Ribbon while staying smaller than Bloom.',
    rows: [
      {
        id: 'xor',
        name: 'XOR Filter (3-wise)',
        bitsPerKey: 12.3,
        cacheMisses: '3 parallel reads',
        supportsDelete: false,
        buildOverhead: 'Fast O(n) peeling',
        notes: 'Simpler & faster build than Ribbon Gaussian elimination; branchless 3 XORs',
      },
      {
        id: 'ribbon',
        name: 'Ribbon Filter (w=128)',
        bitsPerKey: 10.3,
        cacheMisses: '1 span (w-bit dot)',
        supportsDelete: false,
        buildOverhead: '2-3x slower build',
        notes: 'Best space, but banded elimination costs more CPU & temp RAM during build',
      },
      {
        id: 'cuckoo',
        name: 'Cuckoo Filter (b=4, 95%)',
        bitsPerKey: 13.7,
        cacheMisses: '2 bucket reads',
        supportsDelete: true,
        buildOverhead: 'Random kicks',
        notes: 'Unnecessary mutability overhead; 11% larger than XOR',
      },
      {
        id: 'bloom',
        name: 'Standard Bloom (k=10)',
        bitsPerKey: 14.4,
        cacheMisses: 'Up to 10',
        supportsDelete: false,
        buildOverhead: 'Fastest build',
        notes: '17% larger than XOR and up to 10 memory probes unless cache-line blocked',
      },
    ],
    truth: 'xor',
    stepSummaries: [
      'Predict: You build a static filter frequently on tight CPU budgets and want branchless 3-read queries smaller than Bloom. Which filter fits best?',
      'Measure: XOR Filter uses 12.3 bits/key (15% smaller than Bloom’s 14.4) with linear-time peeling construction and a fixed 3-XOR branchless lookup.',
      'Explain: XOR Filters trade ~20% extra space vs. Ribbon for simpler O(n) hypergraph peeling and fixed 3-probe branchless queries.',
    ],
    verdict: 'XOR Filter hits the sweet spot: 12.3 bits/key, fast peeling build, 3 branchless probes',
  },
};

const STEP_LABELS = ['1. Predict', '2. Observe Trace', '3. Explain'] as const;

export function SwissTableAndFilterLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('swisstable');
  const [swissPresetId, setSwissPresetId] = useState<SwissPresetId>('direct-hit');
  const [filterPresetId, setFilterPresetId] = useState<FilterPresetId>('sst-1pct');
  const [step, setStep] = useState<number>(0);
  const [swissPred, setSwissPred] = useState<SwissPrediction | null>(null);
  const [filterPred, setFilterPred] = useState<FilterPrediction | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const swissPreset = SWISS_PRESETS[swissPresetId];
  const filterPreset = FILTER_PRESETS[filterPresetId];

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
    setSwissPred(null);
    setFilterPred(null);
  };

  const selectSwissPreset = (id: SwissPresetId) => {
    setSwissPresetId(id);
    setStep(0);
    setSwissPred(null);
  };

  const selectFilterPreset = (id: FilterPresetId) => {
    setFilterPresetId(id);
    setStep(0);
    setFilterPred(null);
  };

  const resetCurrent = () => {
    setStep(0);
    setSwissPred(null);
    setFilterPred(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ds2-lab-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    {
      scope: containerRef,
      dependencies: [mode, swissPresetId, filterPresetId, step, reducedMotion],
    }
  );

  const showTrace = step >= 1;
  const showExplain = step >= 2;

  const isPredictionMatched =
    mode === 'swisstable'
      ? swissPred !== null && swissPred === swissPreset.truth
      : filterPred !== null && filterPred === filterPreset.truth;

  const hasPrediction = mode === 'swisstable' ? swissPred !== null : filterPred !== null;

  const bannerClass = !showExplain ? '' : 'lab-banner--ok';

  const maxFilterBits = Math.max(...filterPreset.rows.map((r) => r.bitsPerKey), 15);

  return (
    <CustomLab
      title="SwissTable SIMD Probe & Filter Space Simulator"
      badge="Hashing & Filters · POE"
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
              className={`step-btn ${mode === 'swisstable' ? 'active' : ''}`}
              onClick={() => switchMode('swisstable')}
            >
              Mode A: SwissTable 16-Byte SIMD H2 Probe
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'filters' ? 'active' : ''}`}
              onClick={() => switchMode('filters')}
            >
              Mode B: Bloom vs. Cuckoo vs. XOR vs. Ribbon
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
          {mode === 'swisstable'
            ? (Object.keys(SWISS_PRESETS) as SwissPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${swissPresetId === id ? 'active' : ''}`}
                  onClick={() => selectSwissPreset(id)}
                >
                  {SWISS_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(FILTER_PRESETS) as FilterPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${filterPresetId === id ? 'active' : ''}`}
                  onClick={() => selectFilterPreset(id)}
                >
                  {FILTER_PRESETS[id].shortLabel}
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
              {mode === 'swisstable' ? swissPreset.stepSummaries[0] : filterPreset.stepSummaries[0]}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {mode === 'swisstable'
              ? (
                  [
                    { id: '1-match', label: '1 slot read' },
                    { id: '2-probes', label: '2 slot reads' },
                    { id: 'stop-empty', label: '0 reads (EMPTY stop)' },
                    { id: 'write-empty', label: 'Erase writes 0x80' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${swissPred === opt.id ? 'active' : ''}`}
                    onClick={() => setSwissPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))
              : (
                  [
                    { id: 'bloom', label: 'Bloom' },
                    { id: 'cuckoo', label: 'Cuckoo' },
                    { id: 'xor', label: 'XOR' },
                    { id: 'ribbon', label: 'Ribbon' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${filterPred === opt.id ? 'active' : ''}`}
                    onClick={() => setFilterPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
          </div>
        </div>

        {/* Visualization Panel */}
        {mode === 'swisstable' ? (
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
                {swissPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.73rem' }}>
                {swissPreset.operation} · Target H2 = {swissPreset.targetH2Hex}
              </span>
            </div>

            <svg
              viewBox="0 0 840 210"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`16-slot SwissTable control byte group and SIMD compare trace for ${swissPreset.operation}`}
            >
              <defs>
                <marker
                  id="ds2-lab-probe-arr"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              <rect
                x="10"
                y="6"
                width="820"
                height="198"
                rx="9"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <text x="24" y="26" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                ctrl[g..g+15] (16 B SSE2 Register) vs. Data Slots[g..g+15]
              </text>
              <text x="814" y="26" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showTrace
                  ? `SSE2 _mm_cmpeq_epi8(ctrl, ${swissPreset.targetH2Hex}) executed in 1 SIMD op`
                  : 'Step 0: Predict SIMD bitmask & data-slot probes'}
              </text>

              {swissPreset.slots.map((slot) => {
                const colX = 24 + slot.idx * 49.5;
                const isH2Match = showTrace && swissPreset.matchIndices.includes(slot.idx);
                const isEmptyStop =
                  showTrace &&
                  swissPreset.id === 'empty-stop' &&
                  slot.idx === 5;
                const isErasedSlot =
                  showTrace &&
                  swissPreset.afterEraseCtrl &&
                  slot.idx === swissPreset.afterEraseCtrl.idx;

                const ctrlFill = isErasedSlot
                  ? 'var(--ok-soft)'
                  : isH2Match
                  ? 'var(--ok-soft)'
                  : isEmptyStop
                  ? 'var(--warn-soft)'
                  : slot.kind === 'deleted'
                  ? 'var(--danger-soft)'
                  : slot.kind === 'empty'
                  ? 'var(--bg-subtle)'
                  : 'var(--accent-soft)';

                const ctrlStroke = isErasedSlot || isH2Match
                  ? 'var(--ok)'
                  : isEmptyStop
                  ? 'var(--warn)'
                  : slot.kind === 'deleted'
                  ? 'var(--danger)'
                  : slot.kind === 'empty'
                  ? 'var(--border)'
                  : 'var(--accent-border)';

                const displayHex = isErasedSlot
                  ? swissPreset.afterEraseCtrl!.newHex
                  : slot.ctrlHex;

                const maskBit = showTrace
                  ? swissPreset.matchIndices.includes(slot.idx)
                    ? '1'
                    : '0'
                  : '?';

                const slotTouched =
                  showTrace && swissPreset.probeSequence.includes(slot.idx);

                return (
                  <g key={`slot-${slot.idx}`} className="ds2-lab-anim">
                    {/* Slot Index */}
                    <text
                      x={colX + 22.5}
                      y="44"
                      textAnchor="middle"
                      fontSize="8.8"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-muted)"
                    >
                      [{slot.idx}]
                    </text>

                    {/* Control Byte Box */}
                    <rect
                      x={colX}
                      y="49"
                      width="45"
                      height="38"
                      rx="5"
                      fill={ctrlFill}
                      stroke={ctrlStroke}
                      strokeWidth={isH2Match || isErasedSlot || isEmptyStop ? '1.8' : '1.1'}
                    />
                    <text
                      x={colX + 22.5}
                      y="65"
                      textAnchor="middle"
                      fontSize="9.4"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={
                        isErasedSlot || isH2Match
                          ? 'var(--ok)'
                          : slot.kind === 'deleted'
                          ? 'var(--danger)'
                          : 'var(--text)'
                      }
                    >
                      {displayHex}
                    </text>
                    <text
                      x={colX + 22.5}
                      y="79"
                      textAnchor="middle"
                      fontSize="7.6"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-muted)"
                    >
                      {isErasedSlot
                        ? swissPreset.afterEraseCtrl!.newLabel
                        : slot.ctrlLabel === slot.ctrlHex
                        ? 'H2'
                        : slot.ctrlLabel}
                    </text>

                    {/* SIMD Match Bit Row */}
                    <rect
                      x={colX + 8}
                      y="95"
                      width="29"
                      height="18"
                      rx="4"
                      fill={maskBit === '1' ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                      stroke={maskBit === '1' ? 'var(--ok)' : 'var(--border)'}
                    />
                    <text
                      x={colX + 22.5}
                      y="108"
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={maskBit === '1' ? 'var(--ok)' : 'var(--text-muted)'}
                    >
                      {maskBit}
                    </text>

                    {/* Arrow if slot dereferenced */}
                    {slotTouched && (
                      <line
                        x1={colX + 22.5}
                        y1="113"
                        x2={colX + 22.5}
                        y2="132"
                        stroke="var(--ok)"
                        strokeWidth="1.6"
                        markerEnd="url(#ds2-lab-probe-arr)"
                      />
                    )}

                    {/* Data Array Slot */}
                    <rect
                      x={colX}
                      y="136"
                      width="45"
                      height="36"
                      rx="5"
                      fill={
                        slotTouched
                          ? 'var(--ok-soft)'
                          : showTrace
                          ? 'var(--bg-subtle)'
                          : 'var(--bg-elevated)'
                      }
                      stroke={slotTouched ? 'var(--ok)' : 'var(--border)'}
                      strokeWidth={slotTouched ? '1.6' : '1'}
                      opacity={showTrace && !slotTouched ? 0.45 : 1}
                    />
                    <text
                      x={colX + 22.5}
                      y="157"
                      textAnchor="middle"
                      fontSize="7.1"
                      fontWeight={slotTouched ? '700' : '500'}
                      fontFamily="var(--font-mono)"
                      fill={slotTouched ? 'var(--ok)' : 'var(--text-secondary)'}
                    >
                      {isErasedSlot ? '—' : slot.keyName}
                    </text>
                  </g>
                );
              })}

              <text x="24" y="193" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Row 1: 16 B ctrl[] cache-resident metadata · Row 2: 16-bit movemask result · Row 3: Data slots (only mask=1 slots loaded!)
              </text>
            </svg>
          </div>
        ) : (
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.4rem',
                marginBottom: '0.45rem',
                fontSize: '0.79rem',
              }}
            >
              <strong className="mono">{filterPreset.title}</strong>
              <span className="status-pill">
                Info Floor = {filterPreset.infoFloorBits.toFixed(1)} bits/key @ {filterPreset.targetFprLabel}
              </span>
            </div>

            <div className="panel-box" style={{ marginBottom: '0.5rem', padding: '0.45rem 0.65rem', fontSize: '0.79rem' }}>
              <strong>Workload constraint:</strong> {filterPreset.workloadConstraint}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
              {filterPreset.rows.map((row) => {
                const isWinner = showTrace && row.id === filterPreset.truth;
                const pct = Math.min(100, (row.bitsPerKey / maxFilterBits) * 100);
                return (
                  <div
                    key={row.id}
                    className="ds2-lab-anim"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '190px minmax(0, 1fr) 220px',
                      alignItems: 'center',
                      gap: '0.55rem',
                      padding: '0.35rem 0.55rem',
                      borderRadius: 7,
                      border: `1px solid ${isWinner ? 'var(--ok)' : 'var(--border)'}`,
                      background: isWinner ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="mono" style={{ fontSize: '0.79rem', fontWeight: 700 }}>
                        {row.name}
                      </div>
                      <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                        Delete: {row.supportsDelete ? 'Yes' : 'No'} · {row.cacheMisses}
                      </div>
                    </div>
                    <div className="metric-track" style={{ height: 12, minWidth: 0 }}>
                      <div
                        className="metric-fill"
                        style={{
                          width: showTrace ? `${pct}%` : '0%',
                          background: isWinner
                            ? 'var(--ok)'
                            : row.supportsDelete || filterPresetId !== 'cache-deletable'
                            ? 'var(--accent)'
                            : 'var(--danger)',
                        }}
                      />
                    </div>
                    <div className="mono" style={{ fontSize: '0.75rem', textAlign: 'right' }}>
                      {showTrace
                        ? `${row.bitsPerKey.toFixed(1)} bits/key (${(row.bitsPerKey / filterPreset.infoFloorBits).toFixed(2)}× floor)`
                        : 'Step 1+ reveals bits/key'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* POE Feedback Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showExplain ? (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertTriangle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <div>
                {step === 0
                  ? 'Commit a prediction above, then press Next to observe the trace.'
                  : mode === 'swisstable'
                  ? swissPreset.stepSummaries[step]
                  : filterPreset.stepSummaries[step]}
              </div>
              {showTrace && (
                <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <strong>Observed result:</strong>{' '}
                  {mode === 'swisstable' ? swissPreset.verdict : filterPreset.verdict}
                  {hasPrediction && (
                    <span
                      style={{
                        marginLeft: '0.5rem',
                        fontWeight: 700,
                        color: isPredictionMatched ? 'var(--ok)' : 'var(--danger)',
                      }}
                    >
                      [{isPredictionMatched ? 'Your prediction matched!' : 'Compare against your prediction'}]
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
