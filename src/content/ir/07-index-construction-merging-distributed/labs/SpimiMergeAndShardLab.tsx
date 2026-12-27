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

type PresetId = 'spimi-vs-bsbi' | 'tiered-merge' | 'shard-idf-skew' | 'heap-vs-mmap';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  modeBadge: string;
  predictionQuestion: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

// --- Preset 1: SPIMI vs BSBI exact counts ---
// Stream: 8 postings across 2 blocks (RAM cap = 4 postings per block)
// Block 1: ("cache", d1), ("index", d1), ("bm25", d2), ("cache", d2) -> 3 unique terms
// Block 2: ("wand", d3), ("cache", d3), ("fst", d4), ("wand", d4) -> 3 unique terms
// Total unique vocabulary V = 5 ("bm25", "cache", "fst", "index", "wand"), total postings T = 8
const SPIMI_BLOCK1_TERMS = [
  { term: 'bm25', docs: '[d2]' },
  { term: 'cache', docs: '[d1, d2]' },
  { term: 'index', docs: '[d1]' },
];
const SPIMI_BLOCK2_TERMS = [
  { term: 'cache', docs: '[d3]' },
  { term: 'fst', docs: '[d4]' },
  { term: 'wand', docs: '[d3, d4]' },
];

// --- Preset 2: TieredMergePolicy exact math ---
// Assume 10 segments of 10 MB each (100 MB total), plus 25% deleted docs in segs 0..3
const MERGE_NAIVE_WA_MULTIPLIER = 5.5; // O(N / B) sequential re-merges
const TIERED_WA_MULTIPLIER = 2.1; // log_10(N / B) bounded writes

// --- Preset 3: Local IDF vs Global IDF (dfs_query_then_fetch) exact BM25 math ---
// Shard A: N_A = 1000 docs, df_A("k8s") = 900 (cluster docs shard)
// Shard B: N_B = 1000 docs, df_B("k8s") = 2   (mostly unrelated logs shard)
// Lucene BM25 IDF = ln(1 + (N - df + 0.5) / (df + 0.5))
const idfLucene = (n: number, df: number) => Math.log(1 + (n - df + 0.5) / (df + 0.5));
const LOCAL_IDF_A = idfLucene(1000, 900); // ln(1 + 100.5/900.5) = 0.1058
const LOCAL_IDF_B = idfLucene(1000, 2); // ln(1 + 998.5/2.5) = 5.9925
const GLOBAL_IDF = idfLucene(2000, 902); // ln(1 + 1098.5/902.5) = 0.7962

// Suppose k1=1.2, b=0.75, dl=avgdl (norm B=1.0)
// Doc A1 on Shard A has tf=5 ("k8s" mentioned 5x); Doc B1 on Shard B has tf=1 ("k8s" once)
const bm25TfFactor = (tf: number, k1 = 1.2) => (tf * (k1 + 1)) / (tf + k1);
const DOC_A1_LOCAL = LOCAL_IDF_A * bm25TfFactor(5); // 0.1058 * 1.7742 = 0.1877
const DOC_B1_LOCAL = LOCAL_IDF_B * bm25TfFactor(1); // 5.9925 * 1.0000 = 5.9925
const DOC_A1_GLOBAL = GLOBAL_IDF * bm25TfFactor(5); // 0.7962 * 1.7742 = 1.4126
const DOC_B1_GLOBAL = GLOBAL_IDF * bm25TfFactor(1); // 0.7962 * 1.0000 = 0.7962

// --- Preset 4: 64 GB Search Node Sizing ---
// Config X (bad): 48 GB JVM Heap (Compressed OOPs OFF -> 8-byte pointers) + 16 GB OS Page Cache
// Config Y (good): 30 GB JVM Heap (Compressed OOPs ON -> 4-byte pointers) + 34 GB OS Page Cache
const HOT_INDEX_FOOTPRINT_GB = 28; // .tim + .doc + .dvd working set

const PRESETS: Record<PresetId, LabPreset> = {
  'spimi-vs-bsbi': {
    id: 'spimi-vs-bsbi',
    shortLabel: '1. SPIMI vs. BSBI',
    title: 'Single-Pass In-Memory Indexing (SPIMI) vs. Blocked Sort-Based Indexing (BSBI)',
    modeBadge: 'Block Budget = 4 postings · V = 5 terms',
    predictionQuestion:
      'In a stream of billions of tokens with millions of unique UUID terms, why does SPIMI succeed in bounded RAM per block where BSBI hits a memory wall—and what is SPIMI’s merge complexity across sorted blocks?',
    options: [
      {
        id: 'spimi-local-linear',
        label: 'SPIMI uses per-block local hashes (freed on flush) + O(T) linear k-way merge; BSBI leaks global termID RAM',
      },
      {
        id: 'bsbi-no-dict',
        label: 'BSBI avoids any term dictionary in RAM while SPIMI keeps a single global hash across all blocks',
      },
      {
        id: 'spimi-nlogn-merge',
        label: 'SPIMI re-sorts all T raw (term, docID) tuples globally in O(T log T) during the final disk merge',
      },
    ],
    truth: 'spimi-local-linear',
    stepSummaries: [
      'Inspect the 2-block token stream (cap = 4 postings/block). BSBI maintains a shared global term -> termID table across blocks; SPIMI resets its dictionary per block.',
      'Block 1 & Block 2 fill independently. SPIMI appends docIDs into dynamic doubling arrays inside each block’s local dictionary, then sorts only V_block keys at flush.',
      'During final merge, SPIMI opens k sorted block streams and runs a k-way min-heap cursor merge over lexicographical terms in O(T) linear total posting work!',
      'Verdict: Dropping the global termID map keeps peak RAM strictly bounded per block, and pre-sorted block dictionaries eliminate global O(T log T) tuple sorting.',
    ],
    verdictDetail:
      'SPIMI bounds RAM per block via local dictionaries + dynamic postings arrays, flushing sorted blocks for an O(T) linear k-way merge.',
  },
  'tiered-merge': {
    id: 'tiered-merge',
    shortLabel: '2. TieredMerge & Tombstones',
    title: 'LSM Immutable Segments, .liv Tombstones & TieredMergePolicy Trade-Off',
    modeBadge: 'segments_per_tier = 10 · 25% deletes',
    predictionQuestion:
      'Ten 10 MB segments accumulate, and segments S0–S3 hold 25% deleted docs (marked in .liv bitsets). Compare eager "always merge to 1 segment" vs. TieredMergePolicy (10 segments/tier): what happens to write amplification and tombstones?',
    options: [
      {
        id: 'tiered-balanced',
        label: 'Eager single-segment merge causes O(N/B) write amplification; TieredMerge bounds WA logarithmically and purges .liv tombstones',
      },
      {
        id: 'eager-lower-wa',
        label: 'Merging every 10 MB flush into the giant root segment minimizes write amplification and skips .liv reclamation',
      },
      {
        id: 'liv-mutates-doc',
        label: 'Deleting a doc immediately overwrites compressed PFOR-DELTA .doc bytes in place without needing merges',
      },
    ],
    truth: 'tiered-balanced',
    stepSummaries: [
      'Inspect 10 immutable segments (S0–S9). Deletes flip bits to 0 in compact .liv bitsets—leaving dead postings inside compressed .doc blocks.',
      'Eagerly folding every new 10 MB flush into a growing 1 GB root rewrites old bytes repeatedly (~5.5x write amplification here, O(N/B) at scale).',
      'TieredMergePolicy picks similar-sized segments (preferring S0–S3 weighted by high reclaimable deletes) and merges them into one clean compacted segment.',
      'Verdict: Logarithmic tiering bounds write amplification to ~2.1x while capping open segments (protecting WAND fan-out) and purging dead tombstone postings.',
    ],
    verdictDetail:
      'TieredMergePolicy avoids O(N/B) write amplification while prioritizing high-tombstone segments to purge .liv dead postings.',
  },
  'shard-idf-skew': {
    id: 'shard-idf-skew',
    shortLabel: '3. Local vs. Global IDF',
    title: 'Scatter–Gather QUERY_THEN_FETCH vs. DFS_QUERY_THEN_FETCH Under Shard Skew',
    modeBadge: 'Shard A (df=900) vs. Shard B (df=2)',
    predictionQuestion:
      `Query "k8s" hits Doc A1 (tf=5) on Shard A (df=900/1000) and Doc B1 (tf=1) on Shard B (df=2/1000). Under default QUERY_THEN_FETCH (local shard IDF), who wins Rank #1—and what fixes it?`,
    options: [
      {
        id: 'b1-wins-local-dfs-fixes',
        label: `Doc B1 wins locally (${DOC_B1_LOCAL.toFixed(2)} vs ${DOC_A1_LOCAL.toFixed(2)}) via skewed IDF; dfs_query_then_fetch fixes it (+1 RTT)`,
      },
      {
        id: 'a1-always-wins',
        label: 'Doc A1 always wins Rank #1 locally because tf=5 beats tf=1 regardless of shard df',
      },
      {
        id: 'fetch-fixes-idf',
        label: 'Phase 2 FETCH automatically recomputes BM25 with global DF without needing an extra RTT',
      },
    ],
    truth: 'b1-wins-local-dfs-fixes',
    stepSummaries: [
      'Inspect the 2-shard tenant-skewed cluster: Shard A holds 900 "k8s" docs (IDF_A = 0.11); Shard B holds only 2 "k8s" docs (IDF_B = 5.99).',
      `Default QUERY_THEN_FETCH scores locally: Doc B1 (tf=1) gets ${DOC_B1_LOCAL.toFixed(2)} vs. Doc A1 (tf=5) getting ${DOC_A1_LOCAL.toFixed(2)} — a 32x inverted rank bug!`,
      `DFS_QUERY_THEN_FETCH adds 1 pre-scatter RTT to sum global DF = 902 / 2000 (IDF_global = ${GLOBAL_IDF.toFixed(2)}). Now Doc A1 scores ${DOC_A1_GLOBAL.toFixed(2)} > Doc B1 ${DOC_B1_GLOBAL.toFixed(2)}.`,
      'Verdict: Random hash routing normally keeps shard df balanced; when tenant/time routing skews df, dfs_query_then_fetch restores exact global BM25 order.',
    ],
    verdictDetail:
      `Local IDF ranks weak Doc B1 #1 (${DOC_B1_LOCAL.toFixed(2)} vs ${DOC_A1_LOCAL.toFixed(2)}); dfs_query_then_fetch pays +1 RTT for global IDF=${GLOBAL_IDF.toFixed(2)} so Doc A1 (${DOC_A1_GLOBAL.toFixed(2)}) wins.`,
  },
  'heap-vs-mmap': {
    id: 'heap-vs-mmap',
    shortLabel: '4. Heap vs. OS mmap',
    title: '64 GB Node Sizing: ≤ 31 GB Compressed OOPs Heap vs. OS mmap Page Cache',
    modeBadge: `64 GB RAM · ${HOT_INDEX_FOOTPRINT_GB} GB .doc/.tim/.dvd`,
    predictionQuestion:
      `A 64 GB RAM node serves a ${HOT_INDEX_FOOTPRINT_GB} GB hot Lucene working set (.tim, .doc, doc_values). Why does raising JVM -Xmx from 30 GB to 48 GB actually degrade throughput AND shrink usable heap?`,
    options: [
      {
        id: 'oops-and-pagecache-starve',
        label: 'Crossing ~32 GB disables 4 B Compressed OOPs (halving pointer density) AND starves OS mmap Page Cache to 16 GB (disk thrashing)',
      },
      {
        id: 'larger-heap-caches-doc',
        label: 'A 48 GB JVM heap caches .doc and doc_values faster inside JVM objects with zero GC overhead',
      },
      {
        id: 'mmap-uses-jvm-heap',
        label: 'Lucene MMapDirectory allocates .tim and .doc files directly inside JVM Heap rather than kernel page cache',
      },
    ],
    truth: 'oops-and-pagecache-starve',
    stepSummaries: [
      `Compare two 64 GB node layouts for a ${HOT_INDEX_FOOTPRINT_GB} GB hot Lucene index: Config X (-Xmx48g) vs. Config Y (-Xmx30g).`,
      'Above ~31–32 GB, the JVM cannot address objects with 32-bit shifted Compressed OOPs—pointers double from 4 B to 8 B, wasting ~15–20% heap and lengthening GC pauses.',
      'Worse, -Xmx48g leaves only 16 GB for the Linux Page Cache (< 28 GB working set), causing major page faults on every .doc / doc_values read!',
      'Verdict: Capping JVM heap at ≤ 30–31 GB (≤ 50% RAM) keeps Compressed OOPs active and leaves 34 GB OS mmap cache so 100% of hot segments stay memory-resident.',
    ],
    verdictDetail:
      '-Xmx30g preserves 4-byte Compressed OOPs and leaves 34 GB OS Page Cache (> 28 GB hot index), eliminating major page faults.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Trace Execution',
  '3. Measure Cost / Skew',
  '4. Verdict',
] as const;

export function SpimiMergeAndShardLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('spimi-vs-bsbi');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ir4-lab-anim',
        { opacity: 0.52, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const s1 = step >= 1;
  const s2 = step >= 2;
  const s3 = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const chosenOptLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';
  const bannerClass = s3 ? (predictionMatched ? 'ok' : prediction !== null ? 'danger' : 'ok') : 'info';

  const renderSpimiSvg = () => (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of BSBI global termID bottleneck versus SPIMI per-block local dictionary and O(T) k-way linear merge"
    >
      <defs>
        <marker id="ir4-lab-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ir4-lab-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="820" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.5" fontWeight="700" fill="var(--text)">
        BSBI (Global termID Map) vs. SPIMI (Local Block Dicts + O(T) Linear k-Way Merge)
      </text>

      {/* Top row: BSBI trap */}
      <rect
        x="26"
        y="48"
        width="788"
        height="58"
        rx="8"
        fill={s1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
        stroke={s1 ? 'var(--danger)' : 'var(--border-strong)'}
        strokeWidth="1.4"
      />
      <text x="40" y="69" fontSize="10.2" fontWeight="700" fill={s1 ? 'var(--danger)' : 'var(--text)'}>
        BSBI Bottleneck: Global term -&gt; termID Hash Table persists across ALL blocks
      </text>
      <text x="40" y="88" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s1
          ? 'UUID/hex tokens grow V unbounded -> global map OOMs RAM; tuples still sort in O(B log B) per block.'
          : 'Maintains shared term -> int32 dictionary across entire corpus; emits (termID, docID) sorted chunks.'}
      </text>

      {/* Bottom left: SPIMI Block 1 & Block 2 */}
      <rect
        x="26"
        y="120"
        width="238"
        height="112"
        rx="8"
        fill={s1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
        stroke={s1 ? 'var(--accent)' : 'var(--border-strong)'}
        strokeWidth="1.5"
      />
      <text x="40" y="140" fontSize="10" fontWeight="700" fill="var(--accent)">
        SPIMI Block 1 (cap=4, freed after flush)
      </text>
      {SPIMI_BLOCK1_TERMS.map((item, idx) => (
        <text
          key={item.term}
          x="42"
          y={160 + idx * 20}
          fontSize="9.5"
          fontFamily="var(--font-mono)"
          fill="var(--text)"
        >
          &quot;{item.term}&quot; -&gt; {item.docs}
        </text>
      ))}
      <text x="40" y="222" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sorted V_1=3 keys at flush
      </text>

      <rect
        x="284"
        y="120"
        width="238"
        height="112"
        rx="8"
        fill={s1 ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
        stroke={s1 ? 'var(--purple)' : 'var(--border-strong)'}
        strokeWidth="1.5"
      />
      <text x="298" y="140" fontSize="10" fontWeight="700" fill="var(--purple)">
        SPIMI Block 2 (fresh local hash)
      </text>
      {SPIMI_BLOCK2_TERMS.map((item, idx) => (
        <text
          key={item.term}
          x="300"
          y={160 + idx * 20}
          fontSize="9.5"
          fontFamily="var(--font-mono)"
          fill="var(--text)"
        >
          &quot;{item.term}&quot; -&gt; {item.docs}
        </text>
      ))}
      <text x="298" y="222" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sorted V_2=3 keys · dynamic 2x arrays
      </text>

      {/* Arrow into Merge */}
      <line x1="524" y1="176" x2="554" y2="176" stroke={s2 ? 'var(--ok)' : 'var(--accent)'} strokeWidth="2" markerEnd={s2 ? 'url(#ir4-lab-ok)' : 'url(#ir4-lab-arr)'} />

      {/* Right: Final k-way linear merge */}
      <rect
        x="560"
        y="120"
        width="254"
        height="112"
        rx="8"
        fill={s2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
        stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'}
        strokeWidth="1.6"
      />
      <text x="574" y="140" fontSize="10" fontWeight="700" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
        {s2 ? 'O(T) Linear k-Way Merge Output' : 'Pending Disk Merge'}
      </text>
      <text x="574" y="160" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        {s2 ? '"bm25"  -> [d2]' : 'Cursor 1 @ "bm25"'}
      </text>
      <text x="574" y="178" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        {s2 ? '"cache" -> [d1, d2] + [d3] = [d1,d2,d3]' : 'Cursor 2 @ "cache"'}
      </text>
      <text x="574" y="196" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        {s2 ? '"fst"   -> [d4] | "index" -> [d1]' : 'Concat disjoint docID blocks'}
      </text>
      <text x="574" y="214" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        {s2 ? '"wand"  -> [d3, d4]' : 'Zero global termID table!'}
      </text>

      <text x="420" y="254" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'SPIMI bounds per-block RAM and merges sorted block lists in O(T) linear posting time!'
          : 'Step forward to trace per-block sorting and O(T) linear merge across sorted segments.'}
      </text>
    </svg>
  );

  const renderTieredMergeSvg = () => (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="TieredMergePolicy merging segments with 25 percent live tombstone deletes compared against naive eager merging"
    >
      <rect x="10" y="10" width="820" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Immutable Segments, .liv Tombstones &amp; TieredMergePolicy (10 segments/tier)
      </text>

      {/* Segments row */}
      <text x="26" y="56" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        10 Flushed Segments (10 MB each): S0–S3 carry 25% .liv deletes (tombstones)
      </text>

      {Array.from({ length: 10 }, (_, idx) => {
        const x = 26 + idx * 79;
        const hasDeletes = idx < 4;
        const isMerged = s2 && hasDeletes;
        return (
          <g key={idx}>
            <rect
              x={x}
              y="66"
              width="71"
              height="68"
              rx="7"
              fill={
                isMerged
                  ? 'var(--ok-soft)'
                  : hasDeletes && s1
                  ? 'var(--warn-soft)'
                  : 'var(--bg-subtle)'
              }
              stroke={
                isMerged
                  ? 'var(--ok)'
                  : hasDeletes && s1
                  ? 'var(--warn)'
                  : 'var(--border-strong)'
              }
              strokeWidth="1.4"
            />
            <text x={x + 35.5} y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
              S{idx}
            </text>
            <text x={x + 35.5} y="103" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              10 MB
            </text>
            <text
              x={x + 35.5}
              y="121"
              textAnchor="middle"
              fontSize="8.2"
              fontFamily="var(--font-mono)"
              fill={hasDeletes ? 'var(--warn)' : 'var(--ok)'}
              fontWeight="700"
            >
              {isMerged ? 'PURGED' : hasDeletes ? '25% dead' : '0% dead'}
            </text>
          </g>
        );
      })}

      {/* Bottom comparison boxes */}
      <rect
        x="26"
        y="150"
        width="386"
        height="88"
        rx="8"
        fill={s1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
        stroke={s1 ? 'var(--danger)' : 'var(--border-strong)'}
        strokeWidth="1.5"
      />
      <text x="40" y="171" fontSize="10.2" fontWeight="700" fill={s1 ? 'var(--danger)' : 'var(--text)'}>
        Naive Eager Merge (Always 1 Root Segment)
      </text>
      <text x="40" y="191" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s1
          ? `Rewrites growing root on every flush -> WA = ${MERGE_NAIVE_WA_MULTIPLIER}x (O(N/B)!)`
          : 'Merges every 10 MB flush directly into the single giant root.'}
      </text>
      <text x="40" y="211" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Saturates NVMe disk bandwidth &amp; starves query OS Page Cache!
      </text>

      <rect
        x="428"
        y="150"
        width="386"
        height="88"
        rx="8"
        fill={s2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
        stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'}
        strokeWidth="1.6"
      />
      <text x="442" y="171" fontSize="10.2" fontWeight="700" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
        TieredMergePolicy (Reclaim Deletes Weight)
      </text>
      <text x="442" y="191" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s2
          ? `Merges S0..S3 (40 MB -> 30 MB clean!) · WA = ${TIERED_WA_MULTIPLIER}x (O(log N))`
          : 'Groups equal-tier segments; scores high-tombstone sets first.'}
      </text>
      <text x="442" y="211" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s2 ? 'Reclaims 10 MB dead postings; leaves S4..S9 untouched (7 segs).' : 'Drops dead .liv entries during sequential multi-way merge.'}
      </text>

      <text x="420" y="256" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'TieredMergePolicy balances O(log N) write amplification, bounded open segments, and tombstone purging!'
          : 'Step forward to compare write amplification and tombstone purging.'}
      </text>
    </svg>
  );

  const renderShardIdfSvg = () => (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of local shard IDF skew under query_then_fetch versus global IDF under dfs_query_then_fetch"
    >
      <rect x="10" y="10" width="820" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Query: &quot;k8s&quot; · Tenant-Skewed Shards: QUERY_THEN_FETCH vs. DFS_QUERY_THEN_FETCH
      </text>

      {/* Shard A */}
      <rect x="26" y="50" width="386" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="40" y="70" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Shard A (K8s Docs Tenant): N=1,000, df(&quot;k8s&quot;)=900
      </text>
      <text x="40" y="90" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Candidate Doc A1: tf = 5 (deep K8s runbook, avg length)
      </text>
      <text x="40" y="110" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s1
          ? `Local IDF_A = ${LOCAL_IDF_A.toFixed(4)} -> Local BM25 = ${DOC_A1_LOCAL.toFixed(2)}`
          : `Local IDF_A = ${LOCAL_IDF_A.toFixed(4)} (tiny because term is common on Shard A!)`}
      </text>

      {/* Shard B */}
      <rect x="428" y="50" width="386" height="84" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="442" y="70" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Shard B (General Logs Tenant): N=1,000, df(&quot;k8s&quot;)=2
      </text>
      <text x="442" y="90" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Candidate Doc B1: tf = 1 (passing mention in unrelated log)
      </text>
      <text x="442" y="110" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s1
          ? `Local IDF_B = ${LOCAL_IDF_B.toFixed(4)} -> Local BM25 = ${DOC_B1_LOCAL.toFixed(2)} (32x inflated!)`
          : `Local IDF_B = ${LOCAL_IDF_B.toFixed(4)} (huge because term is rare on Shard B!)`}
      </text>

      {/* Phase comparison */}
      <rect
        x="26"
        y="148"
        width="386"
        height="88"
        rx="8"
        fill={s1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
        stroke={s1 ? 'var(--danger)' : 'var(--border-strong)'}
        strokeWidth="1.5"
      />
      <text x="40" y="169" fontSize="10" fontWeight="700" fill={s1 ? 'var(--danger)' : 'var(--text)'}>
        1. Default QUERY_THEN_FETCH (2 Phases / 1 Search RTT)
      </text>
      <text x="40" y="189" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        {s1 ? `Coordinator Heap: #1 Doc B1 (${DOC_B1_LOCAL.toFixed(2)}) > #2 Doc A1 (${DOC_A1_LOCAL.toFixed(2)})` : 'Each shard scores using only local df_s.'}
      </text>
      <text x="40" y="210" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        {s1 ? 'BUG: Weak 1-hit Doc B1 beats 5-hit Doc A1!' : 'Fastest latency (no pre-scatter RTT).'}
      </text>

      <rect
        x="428"
        y="148"
        width="386"
        height="88"
        rx="8"
        fill={s2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
        stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'}
        strokeWidth="1.6"
      />
      <text x="442" y="169" fontSize="10" fontWeight="700" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
        2. DFS_QUERY_THEN_FETCH (+1 Pre-Scatter RTT)
      </text>
      <text x="442" y="189" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        {s2
          ? `Global DF=902/2000 -> IDF=${GLOBAL_IDF.toFixed(4)}`
          : 'Pre-scatter phase gathers df_s & N_s across shards.'}
      </text>
      <text x="442" y="210" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        {s2
          ? `FIXED: #1 Doc A1 (${DOC_A1_GLOBAL.toFixed(2)}) > #2 Doc B1 (${DOC_B1_GLOBAL.toFixed(2)})`
          : 'Broadcasts global IDF & avgdl before QUERY phase.'}
      </text>

      <text x="420" y="256" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'Use random routing for balanced df (save 1 RTT); enable dfs_query_then_fetch when custom routing skews shards!'
          : 'Step forward to compare local vs. global IDF priority-queue merging.'}
      </text>
    </svg>
  );

  const renderHeapMmapSvg = () => (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="64 GB RAM search node comparison between 48 GB JVM Heap breaking Compressed OOPs and starving OS mmap Page Cache versus 30 GB Heap leaving 34 GB Page Cache"
    >
      <rect x="10" y="10" width="820" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.5" fontWeight="700" fill="var(--text)">
        64 GB Node Memory Partition: JVM Heap (Compressed OOPs &lt;= 31 GB) vs. OS mmap Page Cache
      </text>

      {/* Config X: 48 GB Heap + 16 GB Page Cache */}
      <text x="26" y="60" fontSize="10" fontWeight="700" fill={s1 ? 'var(--danger)' : 'var(--text)'}>
        Config X: -Xmx48g (BAD — Exceeds 31 GB Compressed OOPs &amp; 50% RAM Cap)
      </text>
      <rect x="26" y="68" width="591" height="44" rx="6" fill={s1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={s1 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="321" y="94" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill={s1 ? 'var(--danger)' : 'var(--text)'} fontWeight="700">
        JVM Heap: 48 GB (8-byte uncompressed pointers! Long GC pauses)
      </text>
      <rect x="621" y="68" width="193" height="44" rx="6" fill={s2 ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--warn)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="717" y="88" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)" fontWeight="700">
        OS Page Cache: 16 GB
      </text>
      <text x="717" y="103" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        {s2 ? `< ${HOT_INDEX_FOOTPRINT_GB} GB hot -> THRASH!` : 'Hot index = 28 GB'}
      </text>

      {/* Config Y: 30 GB Heap + 34 GB Page Cache */}
      <text x="26" y="142" fontSize="10" fontWeight="700" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
        Config Y: -Xmx30g (OPTIMAL — 4 B Compressed OOPs + 34 GB OS Page Cache)
      </text>
      <rect x="26" y="150" width="369" height="44" rx="6" fill={s2 ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="210" y="170" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        JVM Heap: 30 GB (4 B OOPs ON)
      </text>
      <text x="210" y="185" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        WAND queues, segment metadata, FST stubs
      </text>

      <rect x="399" y="150" width="415" height="44" rx="6" fill={s2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.6" />
      <text x="606" y="170" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        OS mmap Page Cache: 34 GB (&gt; {HOT_INDEX_FOOTPRINT_GB} GB hot!)
      </text>
      <text x="606" y="185" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        .tim FST + .doc postings + .dvd doc_values (0 GC!)
      </text>

      {/* Compressed OOPs bar marker */}
      <line x1="408" y1="62" x2="408" y2="206" stroke="var(--purple)" strokeDasharray="4 3" strokeWidth="1.5" />
      <text x="414" y="218" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        ~31 GB Compressed OOPs Cliff (4 B -&gt; 8 B pointers)
      </text>

      <text x="420" y="254" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'Rule of thumb: cap JVM heap at min(50% RAM, 31 GB) so OS mmap holds hot .tim/.doc/.dvd with zero GC!'
          : 'Step forward to inspect pointer-compression cliff and OS page-cache residency.'}
      </text>
    </svg>
  );

  const renderSvg = () => {
    if (presetId === 'spimi-vs-bsbi') return renderSpimiSvg();
    if (presetId === 'tiered-merge') return renderTieredMergeSvg();
    if (presetId === 'shard-idf-skew') return renderShardIdfSvg();
    return renderHeapMmapSvg();
  };

  return (
    <CustomLab
      title="Interactive Lab: SPIMI Construction, TieredMergePolicy, Shard IDF Skew & JVM/mmap Sizing"
      badge="Index Construction & Distributed Search · POE"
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
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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
          <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--accent)', fontWeight: 600 }}>
            {preset.modeBadge}
          </span>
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

        <div className="panel-box ir4-lab-anim" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.45rem' }}>
            <strong>Predict before stepping:</strong> {preset.predictionQuestion}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
            >
              <HelpCircle size={13} /> Predict:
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

        <div className="panel-box ir4-lab-anim" style={{ padding: '0.5rem 0.65rem' }}>
          {renderSvg()}
        </div>

        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {s3 ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {s3 && (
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
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction ("${chosenOptLabel}") differed`}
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
