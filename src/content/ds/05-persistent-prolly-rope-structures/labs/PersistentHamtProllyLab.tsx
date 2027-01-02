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

type LabMode = 'hamt' | 'prolly';
type HamtPresetId = 'sparse-insert' | 'path-overwrite' | 'depth7-collision';
type HamtPrediction = 'popcnt-copy' | 'overwrite-path' | 'collision-leaf';

type ProllyPresetId = 'fixed-shift' | 'prolly-insert' | 'prolly-merkle-diff';
type ProllyPrediction = 'cascade-rehash' | 'local-resync' | 'subtree-skip';

interface HamtPreset {
  id: HamtPresetId;
  shortLabel: string;
  title: string;
  keyLabel: string;
  hashHex: string;
  levelChunkBits: string;
  slotIdx: number;
  bitmapBeforeHex: string;
  bitmapBeforePopcnt: number;
  bitmapAfterHex: string;
  bitmapAfterPopcnt: number;
  popcntMaskPopcnt: number;
  arrayBefore: string[];
  arrayAfter: string[];
  nodesCopied: string;
  truth: HamtPrediction;
  stepSummaries: [string, string, string];
  note: string;
}

interface ProllyChunk {
  id: string;
  keys: string;
  hash: string;
  changed: boolean;
  edgeTag: string;
}

interface ProllyPreset {
  id: ProllyPresetId;
  shortLabel: string;
  title: string;
  operation: string;
  treeA: ProllyChunk[];
  treeB: ProllyChunk[];
  rehashedChunks: string;
  syncCost: string;
  truth: ProllyPrediction;
  stepSummaries: [string, string, string];
  note: string;
}

const HAMT_PRESETS: Record<HamtPresetId, HamtPreset> = {
  'sparse-insert': {
    id: 'sparse-insert',
    shortLabel: '1. Sparse Insert (slot 7)',
    title: 'HAMT Level 2 Insert — 5-bit chunk 0b00111 (slot 7) into 4-entry compressed array',
    keyLabel: '"user:42"',
    hashHex: '0x9A3E_1C07',
    levelChunkBits: 'bits [9:5] = 0b00111 (slot 7 of 32)',
    slotIdx: 7,
    bitmapBeforeHex: '0x0001_0422',
    bitmapBeforePopcnt: 4,
    bitmapAfterHex: '0x0001_04A2',
    bitmapAfterPopcnt: 5,
    popcntMaskPopcnt: 2,
    arrayBefore: ['s1:kA', 's5:kB', 's10:nC', 's16:kD'],
    arrayAfter: ['s1:kA', 's5:kB', 's7:new', 's10:nC', 's16:kD'],
    nodesCopied: 'Copy 4 -> 5 pointers in this node + O(depth <= 7) path nodes',
    truth: 'popcnt-copy',
    stepSummaries: [
      'Predict: Slot 7 is currently 0 in the 32-bit bitmap (0x0001_0422 has 4 set bits: slots 1, 5, 10, 16). How does HAMT compute the compact array index and preserve immutability?',
      'Observe: Masking bits below slot 7 leaves slots 1 and 5, so popcnt(bitmap & ((1 << 7) - 1)) = 2. A fresh 5-slot node is allocated, inserting "s7:new" at index 2 while leaving the old 4-slot node untouched.',
      'Explain: Sparse bitmap compression shrinks a 32-pointer node (256 B) down to 5 pointers (40 B) + 4 B bitmap, while path copying clones only <= 7 ancestor nodes so prior snapshots stay valid.',
    ],
    note: 'In Clojure and Rust rpds/im, only the path from root to the modified leaf (at most 7 nodes for 32-bit hashes) is cloned.',
  },
  'path-overwrite': {
    id: 'path-overwrite',
    shortLabel: '2. Overwrite (slot 10)',
    title: 'HAMT Value Update — 5-bit chunk 0b01010 (slot 10) already present in bitmap',
    keyLabel: '"cfg:ttl"',
    hashHex: '0x4F20_814B',
    levelChunkBits: 'bits [9:5] = 0b01010 (slot 10 of 32)',
    slotIdx: 10,
    bitmapBeforeHex: '0x0001_0422',
    bitmapBeforePopcnt: 4,
    bitmapAfterHex: '0x0001_0422',
    bitmapAfterPopcnt: 4,
    popcntMaskPopcnt: 2,
    arrayBefore: ['s1:kA', 's5:kB', 's10:v1', 's16:kD'],
    arrayAfter: ['s1:kA', 's5:kB', 's10:v2', 's16:kD'],
    nodesCopied: 'Clone 4-slot node (same bitmap), swap index 2 pointer, share siblings',
    truth: 'overwrite-path',
    stepSummaries: [
      'Predict: Slot 10 is already 1 in the 32-bit bitmap (slots 1, 5, 10, 16). When updating the value at slot 10, what happens to the bitmap and sibling subtrees?',
      'Observe: popcnt(bitmap & ((1 << 10) - 1)) = 2. The bitmap stays 0x0001_0422 (popcnt = 4); the new node copies the 4-pointer array and replaces only slot index 2 with the updated child.',
      'Explain: Sibling subtrees at slots 1, 5, and 16 are shared by pointer without copying. Old readers traversing the previous root still see s10:v1 locklessly.',
    ],
    note: 'Transients (Clojure) or Arc::make_mut (Rust) mutate a newly owned node in place when refcount == 1 during batch builds.',
  },
  'depth7-collision': {
    id: 'depth7-collision',
    shortLabel: '3. Depth-7 Hash Collision',
    title: 'HAMT Exhausted 32-bit Hash — Distinct keys share all 32 hash bits at depth 7',
    keyLabel: '"k_alpha" vs "k_beta"',
    hashHex: '0xD811_F204',
    levelChunkBits: '6×5b + 2b tail = all 32 hash bits exhausted',
    slotIdx: 3,
    bitmapBeforeHex: '0x0000_0008',
    bitmapBeforePopcnt: 1,
    bitmapAfterHex: '0x0000_0008',
    bitmapAfterPopcnt: 1,
    popcntMaskPopcnt: 0,
    arrayBefore: ['s3:k_alpha'],
    arrayAfter: ['s3:CollisionNode(2)'],
    nodesCopied: 'Wrap colliding entries in a small immutable CollisionNode array at depth 7',
    truth: 'collision-leaf',
    stepSummaries: [
      'Predict: After 6 x 5-bit slices + 1 x 2-bit slice (depth 7), all 32 hash bits are exhausted, yet two distinct keys share hash 0xD811_F204. How does HAMT terminate?',
      'Observe: HAMT cannot branch further on 32 hash bits. It allocates an immutable HashCollisionNode holding [k_alpha, k_beta] and scans linearly with full key equality.',
      'Explain: Bounding depth to ceil(32 / 5) = 7 guarantees O(1) worst-case trie height (<= 7 pointer hops), falling back to tiny collision arrays only on true 32-bit hash collisions.',
    ],
    note: '64-bit HAMTs (13 levels max) make accidental collisions astronomically rare (~2^-64), while keyed hashes prevent adversarial floods.',
  },
};

const PROLLY_PRESETS: Record<ProllyPresetId, ProllyPreset> = {
  'fixed-shift': {
    id: 'fixed-shift',
    shortLabel: '1. Fixed B-Tree (Insert @0)',
    title: 'Fixed-Count B-Tree (fanout = 3 keys/chunk) — Inserting key k00 at the start',
    operation: 'INSERT k00 before [k01..k09]',
    treeA: [
      { id: 'A1', keys: 'k01, k02, k03', hash: 'h:81a', changed: false, edgeTag: 'count=3' },
      { id: 'A2', keys: 'k04, k05, k06', hash: 'h:3c4', changed: false, edgeTag: 'count=3' },
      { id: 'A3', keys: 'k07, k08, k09', hash: 'h:9f2', changed: false, edgeTag: 'count=3' },
    ],
    treeB: [
      { id: 'B1', keys: 'k00, k01, k02', hash: 'h:4e0', changed: true, edgeTag: 'SHIFTED!' },
      { id: 'B2', keys: 'k03, k04, k05', hash: 'h:7b9', changed: true, edgeTag: 'SHIFTED!' },
      { id: 'B3', keys: 'k06, k07, k08', hash: 'h:1d5', changed: true, edgeTag: 'SHIFTED!' },
    ],
    rehashedChunks: '3 / 3 chunks changed (100% cascade across entire table!)',
    syncCost: 'O(N) Merkle diff — every chunk hash differs despite 1 key inserted',
    truth: 'cascade-rehash',
    stepSummaries: [
      'Predict: A persistent B-Tree splits strictly every 3 keys. If you insert k00 at the very front, how many downstream chunks change their Merkle content hash?',
      'Observe: Fixed-count boundaries shift k03 into chunk 2 and k06 into chunk 3. Every single chunk hash changes (h:81a->h:4e0, h:3c4->h:7b9, h:9f2->h:1d5)!',
      'Explain: Position-based chunking is history-dependent: a 1-key prepend destroys structural sharing and forces O(N) synchronization across remote Merkle replicas.',
    ],
    note: 'This is why fixed-size 4 KiB pages cannot deduplicate shifted offsets cleanly across independent Git/Dolt histories.',
  },
  'prolly-insert': {
    id: 'prolly-insert',
    shortLabel: '2. Prolly CDC (Insert @0)',
    title: 'Prolly Tree (Rolling Content-Defined Chunking) — Inserting key k00 at the start',
    operation: 'INSERT k00 (split where rollingHash(k, v) & 0x3 == 0)',
    treeA: [
      { id: 'PA1', keys: 'k01, k02, k03*', hash: 'h:81a', changed: false, edgeTag: 'h(k03)&3==0' },
      { id: 'PA2', keys: 'k04, k05*', hash: 'h:5a1', changed: false, edgeTag: 'h(k05)&3==0' },
      { id: 'PA3', keys: 'k06, k07, k08*', hash: 'h:e2c', changed: false, edgeTag: 'h(k08)&3==0' },
    ],
    treeB: [
      { id: 'PB1', keys: 'k00, k01, k02, k03*', hash: 'h:2f7', changed: true, edgeTag: 'h(k03)&3==0' },
      { id: 'PB2', keys: 'k04, k05*', hash: 'h:5a1', changed: false, edgeTag: 'SAME HASH' },
      { id: 'PB3', keys: 'k06, k07, k08*', hash: 'h:e2c', changed: false, edgeTag: 'SAME HASH' },
    ],
    rehashedChunks: '1 / 3 chunks changed (chunks 2 and 3 keep identical hashes h:5a1, h:e2c!)',
    syncCost: 'O(log N) boundary resync — edits stay localized regardless of insert position',
    truth: 'local-resync',
    stepSummaries: [
      'Predict: In a Prolly Tree, chunk splits occur whenever rollingHash(k, v) matches a bitmask (marked * on k03, k05, k08). What happens downstream after inserting k00?',
      'Observe: k00 joins chunk 1, changing its hash (h:81a -> h:2f7), UNTIL k03 triggers the exact same rolling split condition. Chunks 2 (h:5a1) and 3 (h:e2c) remain 100% identical!',
      'Explain: Content-defined boundaries depend only on local key-value bytes, making the tree shape history-independent: two replicas inserting keys in any order converge to identical Merkle DAGs.',
    ],
    note: 'Dolt and Noms use rolling hash chunking at every tree level so tables of millions of rows diff in milliseconds.',
  },
  'prolly-merkle-diff': {
    id: 'prolly-merkle-diff',
    shortLabel: '3. Merkle O(diff) Sync',
    title: 'Prolly Tree Two-Way Sync — Skipping unchanged internal Merkle subtrees',
    operation: 'DIFF(Root_v1, Root_v2) after updating k04 -> k04_v2',
    treeA: [
      { id: 'MA1', keys: 'Subtree L [k01..k03]', hash: 'h:81a', changed: false, edgeTag: 'match' },
      { id: 'MA2', keys: 'Subtree M [k04..k05]', hash: 'h:5a1', changed: false, edgeTag: 'differs' },
      { id: 'MA3', keys: 'Subtree R [k06..k99]', hash: 'h:e2c', changed: false, edgeTag: 'match' },
    ],
    treeB: [
      { id: 'MB1', keys: 'Subtree L [k01..k03]', hash: 'h:81a', changed: false, edgeTag: 'SKIP O(1)' },
      { id: 'MB2', keys: 'Subtree M [k04_v2..k05]', hash: 'h:c09', changed: true, edgeTag: 'DESCEND' },
      { id: 'MB3', keys: 'Subtree R [k06..k99]', hash: 'h:e2c', changed: false, edgeTag: 'SKIP O(1)' },
    ],
    rehashedChunks: 'Only root-to-k04 path descended; Subtrees L & R skipped in O(1)',
    syncCost: 'O(d * log N) for d changed keys — independent of total table size N',
    truth: 'subtree-skip',
    stepSummaries: [
      'Predict: Two 10-million-row Dolt databases differ only on key k04 inside Subtree M. How does a Prolly Tree diff find k04 without scanning 10M rows?',
      'Observe: Comparing Root_v1 and Root_v2 sees h:81a == h:81a (Subtree L) and h:e2c == h:e2c (Subtree R). Both subtrees are pruned immediately; only Subtree M (h:5a1 != h:c09) is fetched.',
      'Explain: Because content-defined boundaries localize edits and store Merkle hashes in every internal node, structural diffing runs in O(d * log N) time and network round trips.',
    ],
    note: 'Combining history-independent CDC boundaries with Merkle hashes delivers Git-like O(diff) replication for structured B-tree tables.',
  },
};

const STEP_LABELS = ['1. Predict', '2. Observe State', '3. Explain'] as const;

export function PersistentHamtProllyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('hamt');
  const [hamtPresetId, setHamtPresetId] = useState<HamtPresetId>('sparse-insert');
  const [prollyPresetId, setProllyPresetId] = useState<ProllyPresetId>('fixed-shift');
  const [step, setStep] = useState<number>(0);
  const [hamtPred, setHamtPred] = useState<HamtPrediction | null>(null);
  const [prollyPred, setProllyPred] = useState<ProllyPrediction | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const hamtPreset = HAMT_PRESETS[hamtPresetId];
  const prollyPreset = PROLLY_PRESETS[prollyPresetId];

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
    setHamtPred(null);
    setProllyPred(null);
  };

  const selectHamtPreset = (id: HamtPresetId) => {
    setHamtPresetId(id);
    setStep(0);
    setHamtPred(null);
  };

  const selectProllyPreset = (id: ProllyPresetId) => {
    setProllyPresetId(id);
    setStep(0);
    setProllyPred(null);
  };

  const resetCurrent = () => {
    setStep(0);
    setHamtPred(null);
    setProllyPred(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ds5-lab-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, hamtPresetId, prollyPresetId, step, reducedMotion] }
  );

  const showTrace = step >= 1;
  const showExplain = step >= 2;

  const hasPrediction = mode === 'hamt' ? hamtPred !== null : prollyPred !== null;
  const isPredictionMatched =
    mode === 'hamt'
      ? hamtPred !== null && hamtPred === hamtPreset.truth
      : prollyPred !== null && prollyPred === prollyPreset.truth;

  const bannerClass = !showExplain
    ? ''
    : mode === 'prolly' && prollyPreset.id === 'fixed-shift'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="HAMT Bitmap popcnt & Prolly Tree Structural Diff Simulator"
      badge="Persistent & Merkle · POE"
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
              className={`step-btn ${mode === 'hamt' ? 'active' : ''}`}
              onClick={() => switchMode('hamt')}
            >
              Mode A: HAMT 5-bit popcnt &amp; Path Copy
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'prolly' ? 'active' : ''}`}
              onClick={() => switchMode('prolly')}
            >
              Mode B: Prolly CDC &amp; Merkle Diff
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
          {mode === 'hamt'
            ? (Object.keys(HAMT_PRESETS) as HamtPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${hamtPresetId === id ? 'active' : ''}`}
                  onClick={() => selectHamtPreset(id)}
                >
                  {HAMT_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(PROLLY_PRESETS) as ProllyPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${prollyPresetId === id ? 'active' : ''}`}
                  onClick={() => selectProllyPreset(id)}
                >
                  {PROLLY_PRESETS[id].shortLabel}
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
              {mode === 'hamt' ? hamtPreset.stepSummaries[0] : prollyPreset.stepSummaries[0]}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {mode === 'hamt'
              ? (
                  [
                    { id: 'popcnt-copy', label: 'popcnt idx + clone N->N+1' },
                    { id: 'overwrite-path', label: 'Same bitmap + share siblings' },
                    { id: 'collision-leaf', label: 'CollisionNode at depth 7' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${hamtPred === opt.id ? 'active' : ''}`}
                    onClick={() => setHamtPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))
              : (
                  [
                    { id: 'cascade-rehash', label: '100% chunk rehash cascade' },
                    { id: 'local-resync', label: 'Resyncs after 1 chunk' },
                    { id: 'subtree-skip', label: 'O(1) skip identical hashes' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${prollyPred === opt.id ? 'active' : ''}`}
                    onClick={() => setProllyPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
          </div>
        </div>

        {/* Visualization Canvas */}
        {mode === 'hamt' ? (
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
                {hamtPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>
                key={hamtPreset.keyLabel} · hash={hamtPreset.hashHex}
              </span>
            </div>

            <svg
              viewBox="0 0 840 236"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`HAMT sparse array popcnt trace for ${hamtPreset.keyLabel} at slot ${hamtPreset.slotIdx}`}
            >
              <defs>
                <marker id="ds5-lab-hamt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              <rect
                x="10"
                y="6"
                width="820"
                height="224"
                rx="9"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />

              {/* Left Box: Root v1 (Old Node) */}
              <rect
                x="26"
                y="24"
                width="318"
                height="136"
                rx="8"
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth="1.5"
              />
              <text x="40" y="45" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                BEFORE (v1 Immutable Node)
              </text>
              <text x="40" y="64" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
                bitmap = {hamtPreset.bitmapBeforeHex} (popcnt = {hamtPreset.bitmapBeforePopcnt})
              </text>
              <text x="40" y="81" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {hamtPreset.levelChunkBits}
              </text>

              {/* Compact slots in BEFORE node */}
              {hamtPreset.arrayBefore.map((item, i) => {
                const slotW = Math.min(72, Math.floor(284 / hamtPreset.arrayBefore.length) - 6);
                const sx = 40 + i * (slotW + 6);
                return (
                  <g key={`hb-${item}-${i}`}>
                    <rect
                      x={sx}
                      y="96"
                      width={slotW}
                      height="32"
                      rx="4"
                      fill="var(--bg-elevated)"
                      stroke="var(--accent-border)"
                    />
                    <text
                      x={sx + slotW / 2}
                      y="115"
                      textAnchor="middle"
                      fontSize="8.8"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {item}
                    </text>
                  </g>
                );
              })}
              <text x="40" y="148" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Prior snapshot readers retain this exact array untouched
              </text>

              {/* Center pill cleanly ABOVE connector line */}
              <rect x="352" y="54" width="136" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
              <text x="420" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showTrace ? `idx = popcnt = ${hamtPreset.popcntMaskPopcnt}` : 'Step 0: Predict'}
              </text>
              <line
                x1="348"
                y1="94"
                x2="486"
                y2="94"
                stroke="var(--accent)"
                strokeWidth="2"
                markerEnd="url(#ds5-lab-hamt-arr)"
              />

              {/* Right Box: Root v2 (Path-Copied Node) */}
              <rect
                x="496"
                y="24"
                width="318"
                height="136"
                rx="8"
                fill={showTrace ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={showTrace ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth="1.5"
                className="ds5-lab-anim"
              />
              {showTrace ? (
                <>
                  <text x="510" y="45" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    AFTER (v2 Cloned Node)
                  </text>
                  <text x="510" y="64" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
                    bitmap = {hamtPreset.bitmapAfterHex} (popcnt = {hamtPreset.bitmapAfterPopcnt})
                  </text>
                  <text x="510" y="81" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
                    slot {hamtPreset.slotIdx} -&gt; compact idx {hamtPreset.popcntMaskPopcnt}
                  </text>
                  {hamtPreset.arrayAfter.map((item, i) => {
                    const slotW = Math.min(180, Math.floor(286 / hamtPreset.arrayAfter.length) - 5);
                    const sx = 510 + i * (slotW + 5);
                    const isModified = item !== hamtPreset.arrayBefore[i];
                    return (
                      <g key={`ha-${item}-${i}`}>
                        <rect
                          x={sx}
                          y="96"
                          width={slotW}
                          height="32"
                          rx="4"
                          fill={isModified ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
                          stroke={isModified ? 'var(--ok)' : 'var(--border-strong)'}
                          strokeWidth={isModified ? '1.6' : '1'}
                        />
                        <text
                          x={sx + slotW / 2}
                          y="115"
                          textAnchor="middle"
                          fontSize="8.4"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill={isModified ? 'var(--ok)' : 'var(--text)'}
                        >
                          {item}
                        </text>
                      </g>
                    );
                  })}
                  <text x="510" y="148" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Unchanged slots share v1 pointers (zero subtree copy)
                  </text>
                </>
              ) : (
                <>
                  <text x="655" y="82" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text-muted)">
                    v2 Cloned Node Hidden at Step 0
                  </text>
                  <text x="655" y="104" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
                    Select a prediction above, then click Next
                  </text>
                </>
              )}

              {/* Bottom Telemetry Strip */}
              <rect x="26" y="174" width="788" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="40" y="199" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showTrace
                  ? `Action: ${hamtPreset.nodesCopied}`
                  : 'Formula: compact_idx = __builtin_popcount(bitmap & ((1u << slot) - 1))'}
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
                {prollyPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>
                {prollyPreset.operation}
              </span>
            </div>

            <svg
              viewBox="0 0 840 236"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Prolly tree structural diff comparison for ${prollyPreset.title}`}
            >
              <defs>
                <marker id="ds5-lab-prolly-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              <rect
                x="10"
                y="6"
                width="820"
                height="224"
                rx="9"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />

              {/* Row 1: Version 1 Chunks */}
              <text x="26" y="29" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Snapshot v1:
              </text>
              {prollyPreset.treeA.map((chunk, idx) => {
                const x = 136 + idx * 228;
                return (
                  <g key={chunk.id}>
                    <rect
                      x={x}
                      y="16"
                      width="206"
                      height="56"
                      rx="7"
                      fill="var(--bg-subtle)"
                      stroke="var(--border-strong)"
                      strokeWidth="1.4"
                    />
                    <text x={x + 12} y="35" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {chunk.keys}
                    </text>
                    <text x={x + 12} y="52" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
                      {chunk.hash} · {chunk.edgeTag}
                    </text>
                  </g>
                );
              })}

              {/* Connectors placed cleanly in the 38px vertical gap between rows */}
              {prollyPreset.treeB.map((chunk, idx) => {
                const cx = 239 + idx * 228;
                const changed = chunk.changed;
                return (
                  <g key={`conn-${chunk.id}`} className="ds5-lab-anim">
                    <line
                      x1={cx}
                      y1="74"
                      x2={cx}
                      y2="108"
                      stroke={!showTrace ? 'var(--border-strong)' : changed ? 'var(--warn)' : 'var(--ok)'}
                      strokeWidth="1.8"
                      markerEnd="url(#ds5-lab-prolly-arr)"
                    />
                    <rect
                      x={cx + 10}
                      y="81"
                      width="94"
                      height="18"
                      rx="4"
                      fill="var(--bg-elevated)"
                      stroke={!showTrace ? 'var(--border)' : changed ? 'var(--warn-border)' : 'var(--ok-border)'}
                    />
                    <text
                      x={cx + 57}
                      y="93"
                      textAnchor="middle"
                      fontSize="8.4"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={!showTrace ? 'var(--text-muted)' : changed ? 'var(--warn)' : 'var(--ok)'}
                    >
                      {showTrace ? chunk.edgeTag : 'Predict diff'}
                    </text>
                  </g>
                );
              })}

              {/* Row 2: Version 2 Chunks */}
              <text x="26" y="138" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Snapshot v2:
              </text>
              {prollyPreset.treeB.map((chunk, idx) => {
                const x = 136 + idx * 228;
                const strokeCol = !showTrace
                  ? 'var(--border-strong)'
                  : chunk.changed
                  ? 'var(--warn)'
                  : 'var(--ok)';
                const fillCol = !showTrace
                  ? 'var(--bg-subtle)'
                  : chunk.changed
                  ? 'var(--warn-soft)'
                  : 'var(--ok-soft)';
                return (
                  <g key={chunk.id} className="ds5-lab-anim">
                    <rect
                      x={x}
                      y="112"
                      width="206"
                      height="56"
                      rx="7"
                      fill={fillCol}
                      stroke={strokeCol}
                      strokeWidth="1.6"
                    />
                    {showTrace ? (
                      <>
                        <text x={x + 12} y="131" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          {chunk.keys}
                        </text>
                        <text
                          x={x + 12}
                          y="148"
                          fontSize="9"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill={chunk.changed ? 'var(--warn)' : 'var(--ok)'}
                        >
                          {chunk.hash} ({chunk.changed ? 'REHASHED' : 'IDENTICAL'})
                        </text>
                      </>
                    ) : (
                      <text x={x + 103} y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                        Hidden at Step 0
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Bottom Telemetry Strip */}
              <rect x="26" y="176" width="788" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              {showTrace ? (
                <>
                  <text x="40" y="194" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {prollyPreset.rehashedChunks}
                  </text>
                  <text x="40" y="210" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {prollyPreset.syncCost}
                  </text>
                </>
              ) : (
                <text x="40" y="202" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Choose a prediction above and advance to Step 2 to inspect Merkle hashes.
                </text>
              )}
            </svg>
          </div>
        )}

        {/* POE Summary Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showExplain ? (
              mode === 'prolly' && prollyPreset.id === 'fixed-shift' ? (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : (
              <HelpCircle size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
              <strong>{STEP_LABELS[step]}: </strong>
              {step === 0
                ? 'Commit a prediction above, then press Next to observe the trace.'
                : mode === 'hamt'
                ? hamtPreset.stepSummaries[step]
                : prollyPreset.stepSummaries[step]}
              {showTrace && (
                <div style={{ marginTop: '0.28rem', fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                  {mode === 'hamt' ? hamtPreset.note : prollyPreset.note}
                  {hasPrediction && (
                    <span
                      style={{
                        marginLeft: '0.55rem',
                        fontWeight: 700,
                        color: isPredictionMatched ? 'var(--ok)' : 'var(--warn)',
                      }}
                    >
                      {isPredictionMatched
                        ? 'Your prediction matched!'
                        : 'Compare with your Step 0 prediction above.'}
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
