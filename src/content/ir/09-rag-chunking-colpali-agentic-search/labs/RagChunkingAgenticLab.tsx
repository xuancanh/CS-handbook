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

type PresetId = 'chunking-context' | 'mrl-binary-muvera' | 'colpali-vs-ocr' | 'agentic-ragas';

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

// --- Preset 2: Storage & Latency Math (10M chunks, 1024-d float32 vs MRL-256 binary + rescore vs ColPali) ---
// 10M * 1024 * 4B = 40.96 GB -> ~38.15 GiB
const RAW_FP32_GB = (10e6 * 1024 * 4) / 1e9; // 40.96 GB
// MRL 256-d 1-bit binary in RAM: 10M * (256 / 8) = 320 MB (0.32 GB) + HNSW overhead; fp16 1024-d on NVMe = 20.48 GB
const MRL_BIN_RAM_GB = (10e6 * (256 / 8)) / 1e9; // 0.32 GB
const COMPRESSION_RATIO = Math.round(RAW_FP32_GB / MRL_BIN_RAM_GB); // 128x!

// --- Preset 3: ColPali vs Broken OCR ---
// Suppose 1024 visual patches per page, binary 128-d = 16 KB/page vs fp16 128-d = 262 KB/page
const COLPALI_FP16_KB = (1024 * 128 * 2) / 1024; // 256 KiB
const COLPALI_BIN_KB = (1024 * 128) / 8 / 1024; // 16 KiB

const PRESETS: Record<PresetId, LabPreset> = {
  'chunking-context': {
    id: 'chunking-context',
    shortLabel: '1. Late & Contextual Chunking',
    title: 'Naive Fixed Chunking vs. Late Chunking vs. Anthropic Contextual Retrieval',
    modeBadge: 'Doc: "ACME Q3 Filing" · Pronoun & Missing Header Trap',
    predictionQuestion:
      'Chunk #7 reads: "Its operating margin rose 4% to $312M in Q3." Under naive 256-token fixed chunking, what fails when a user asks "What was ACME Cloud Q3 margin?"—and how do Late Chunking vs. Contextual Retrieval fix it?',
    options: [
      {
        id: 'context-header-and-late',
        label: 'Naive chunking drops "ACME Cloud" & "Its" referent; Late Chunking pools after full-doc attention, while Contextual Retrieval prepends an LLM header for dense + BM25',
      },
      {
        id: 'fixed-chunk-preserves-anaphora',
        label: 'Fixed chunking keeps full cross-chunk attention automatically if overlap=32 tokens is enabled',
      },
      {
        id: 'late-chunking-fixes-bm25',
        label: 'Late Chunking rewrites raw chunk text strings so BM25 lexical matching recovers missing entity names',
      },
    ],
    truth: 'context-header-and-late',
    stepSummaries: [
      'Inspect Chunk #7 isolated from Page 1 header ("ACME Cloud Segment"): neither "ACME" nor "Cloud" appears in Chunk #7!',
      'Naive fixed chunking embeds Chunk #7 alone—dense similarity misses "ACME Cloud", and BM25 scores 0 on both keywords.',
      'Late Chunking runs an 8K-token encoder over the full doc BEFORE span mean-pooling (fixing dense anaphora at 0 LLM cost); Contextual Retrieval prepends "[ACME Cloud Q3 Segment]" (fixing BOTH dense and BM25!).',
      'Verdict: Use Late Chunking for cheap dense anaphora resolution, or Contextual Retrieval (+ prompt caching) when BM25 hybrid recall also needs missing entity context.',
    ],
    verdictDetail:
      'Late Chunking preserves cross-chunk dense semantics post-attention; Contextual Retrieval prepends cached LLM context so both dense + BM25 match isolated chunks.',
  },
  'mrl-binary-muvera': {
    id: 'mrl-binary-muvera',
    shortLabel: '2. MRL Binary & MUVERA',
    title: 'Matryoshka (MRL) + Binary Rescoring & MUVERA Fixed-Dimensional Compression',
    modeBadge: '10M × 1024-d float32 (40.96 GB) -> 0.32 GB RAM',
    predictionQuestion:
      'Storing 10M × 1024-d float32 embeddings requires 40.96 GB RAM. Truncating to MRL-256d + 1-bit binary quantization shrinks index RAM to 0.32 GB (128x smaller!). What restores top-10 recall lost by binary quantization?',
    options: [
      {
        id: 'rescore-top-k-fp16',
        label: 'Oversample top-200 candidates via fast SIMD Hamming distance in RAM, then rescore exact fp16/fp32 vectors from NVMe',
      },
      {
        id: 'drop-rescore-keep-1bit',
        label: 'Keep pure 1-bit Hamming top-10 without rescoring because sign bits preserve exact cosine ordering',
      },
      {
        id: 'muvera-needs-cross-encoder',
        label: 'Replace rescoring with exhaustive Cross-Encoder evaluation across all 10M documents',
      },
    ],
    truth: 'rescore-top-k-fp16',
    stepSummaries: [
      `Baseline: 10M × 1024-d fp32 vectors = ${RAW_FP32_GB.toFixed(2)} GB RAM (exceeds 32 GB node budget!).`,
      `Matryoshka prefix truncation (1024->256-d) + 1-bit sign quantization packs each doc into 32 bytes: ${MRL_BIN_RAM_GB.toFixed(2)} GB RAM (${COMPRESSION_RATIO}x smaller!).`,
      'Stage 1 scans 256-bit Hamming distances (SIMD popcnt) to pull top-200 candidates; Stage 2 reads 200 × 2 KB fp16 vectors from NVMe (400 KB) to restore ~99% of full-precision recall!',
      'Verdict: MRL + Binary + NVMe Rescore (for single-vec) and MUVERA FDE + PLAID (for multi-vec ColBERT) cut RAM 32x–128x while keeping <10 ms recall@10.',
    ],
    verdictDetail: `MRL-256 binary slashes RAM ${COMPRESSION_RATIO}x (${RAW_FP32_GB.toFixed(1)} GB -> ${MRL_BIN_RAM_GB.toFixed(2)} GB); Stage-2 NVMe fp16 rescoring of top-200 recovers ~99% recall.`,
  },
  'colpali-vs-ocr': {
    id: 'colpali-vs-ocr',
    shortLabel: '3. ColPali Visual IR',
    title: 'OCR-Free Visual Document Retrieval (ColPali VLM Patches) vs. Brittle PDF OCR',
    modeBadge: '1024 visual patches/page · MaxSim',
    predictionQuestion:
      'A financial PDF holds a multi-column revenue chart and merged table cells. Traditional OCR scrambles reading order and drops bar-chart labels. How does ColPali index and score this page?',
    options: [
      {
        id: 'vlm-patch-maxsim',
        label: 'ColPali embeds the raw page image into 1024 VLM patch vectors (128-d) and scores query tokens via ColBERT MaxSim without OCR',
      },
      {
        id: 'colpali-runs-tesseract-first',
        label: 'ColPali runs Tesseract OCR to extract text, then pools the text into one 768-d dense vector',
      },
      {
        id: 'colpali-only-1-vector',
        label: 'ColPali compresses each entire PDF page screenshot into a single 128-d global image embedding',
      },
    ],
    truth: 'vlm-patch-maxsim',
    stepSummaries: [
      'Inspect legacy pipeline: PDF -> Tesseract/layout parser -> scrambled column text + empty chart placeholder -> RAG misses exact figure!',
      'ColPali renders page at ~448×448 into a Vision-Language Model (PaliGemma-style), emitting 1,024 patch embeddings projected to 128-d.',
      `At query time, query text tokens compute row-wise MaxSim against visual patches directly! Binary 1-bit patch quantization compresses ${COLPALI_FP16_KB} KiB/page -> ${COLPALI_BIN_KB} KiB/page.`,
      'Verdict: ColPali eliminates brittle OCR/table-extraction failure modes on charts & multi-column PDFs, trading higher per-page vector count (mitigated via binary/MUVERA) for visual fidelity.',
    ],
    verdictDetail: `ColPali bypasses OCR via 1,024 VLM patch vectors + MaxSim; 1-bit quantization shrinks page footprint from ${COLPALI_FP16_KB} KiB to ${COLPALI_BIN_KB} KiB.`,
  },
  'agentic-ragas': {
    id: 'agentic-ragas',
    shortLabel: '4. Agentic & RAGAS Eval',
    title: 'Single-Shot Top-k Failure vs. Iterative IRCoT/FLARE & RAGAS Faithfulness',
    modeBadge: 'Multi-hop Query · RAGAS Triad',
    predictionQuestion:
      'A multi-hop query asks: "Which subsidiary acquired by the maker of Chip-X reported higher Q4 margin?" Single-shot top-k knows "Chip-X" but not the subsidiary’s name yet. What fixes Context Recall & Faithfulness?',
    options: [
      {
        id: 'ircot-flare-hop',
        label: 'Iterative IRCoT/FLARE issues Hop-1 ("Chip-X maker -> NovaSemi"), then Hop-2 ("NovaSemi subsidiary Q4 margin"), raising RAGAS Context Recall & Faithfulness',
      },
      {
        id: 'dump-top-100-context',
        label: 'Stuff top-100 noisy chunks (50K tokens) into single-shot prompt so Lost-in-the-Middle improves faithfulness',
      },
      {
        id: 'disable-citation-grounding',
        label: 'Allow the LLM to answer from parametric memory whenever retrieved context recall is low',
      },
    ],
    truth: 'ircot-flare-hop',
    stepSummaries: [
      'Single-shot top-k retrieves Chip-X hardware specs (0 mentions of the subsidiary), yielding RAGAS Context Recall = 0.25 and Faithfulness = 0.40 (hallucination!).',
      'IRCoT / FLARE interleaves reasoning & search: Hop-1 confirms "Chip-X is built by NovaSemi"; FLARE detects low-confidence token next and triggers Hop-2.',
      'Hop-2 queries "NovaSemi acquired subsidiary Q4 margin", retrieving the exact 10-K table while an injection filter strips untrusted HTML comments.',
      'Verdict: Bounded 2-hop agentic search raises RAGAS Context Recall (0.25 -> 0.95) and Faithfulness (0.40 -> 0.94) while keeping prompt context tight and cited.',
    ],
    verdictDetail:
      'Multi-hop IRCoT/FLARE resolves bridge entities dynamically, boosting RAGAS Context Recall & Faithfulness without stuffing noisy 50K contexts.',
  },
};

const STEP_LABELS = [
  '1. Baseline Failure',
  '2. Mechanism Trace',
  '3. Compression / Hop',
  '4. Production Verdict',
];

export function RagChunkingAgenticLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('chunking-context');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const s1 = step >= 1;
  const s2 = step >= 2;
  const s3 = step >= 3;

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        containerRef.current.querySelectorAll('.ir9-lab-anim'),
        { opacity: 0.72, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { dependencies: [presetId, step, reducedMotion], scope: containerRef }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const chosenOptLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';
  const predictionMatched = prediction === preset.truth;
  const bannerClass = s3
    ? prediction === null
      ? 'lab-banner--ok'
      : predictionMatched
      ? 'lab-banner--ok'
      : 'lab-banner--danger'
    : '';

  const renderChunkingSvg = () => (
    <svg
      viewBox="0 0 840 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive fixed chunking failing on anaphora versus Late Chunking and Contextual Retrieval"
    >
      <rect x="10" y="10" width="820" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Chunk #7: &quot;Its operating margin rose 4% to $312M in Q3.&quot; (Query: &quot;ACME Cloud Q3 margin&quot;)
      </text>

      <rect x="26" y="50" width="250" height="162" rx="8" fill={s1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={s1 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.4" />
      <text x="40" y="72" fontSize="9.8" fontWeight="700" fill={s1 ? 'var(--danger)' : 'var(--text)'}>
        1. Naive Fixed Chunking
      </text>
      <text x="40" y="96" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Encodes Chunk #7 in isolation
      </text>
      <text x="40" y="118" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        {s1 ? 'Missing: "ACME", "Cloud"!' : 'Splits document before encoding'}
      </text>
      <text x="40" y="142" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s1 ? 'BM25 = 0; Dense cos = 0.28' : 'Pronoun "Its" unresolved'}
      </text>
      <text x="40" y="164" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        {s1 ? 'Rank #47 -> Missed by top-5!' : 'Recall@5 fails silently'}
      </text>

      <rect x="294" y="50" width="252" height="162" rx="8" fill={s2 ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.4" />
      <text x="308" y="72" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        2. Late Chunking (Jina AI)
      </text>
      <text x="308" y="96" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Full 8K doc transformer pass
      </text>
      <text x="308" y="118" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        {s2 ? 'Token vecs attend to "ACME"' : 'Pool spans AFTER attention'}
      </text>
      <text x="308" y="142" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s2 ? 'Dense cos = 0.78 (Rank #2!)' : 'Zero LLM generation cost'}
      </text>
      <text x="308" y="164" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        {s2 ? 'Note: raw text still lacks BM25' : 'Solves dense anaphora'}
      </text>

      <rect x="564" y="50" width="250" height="162" rx="8" fill={s2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="578" y="72" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        3. Contextual Retrieval
      </text>
      <text x="578" y="96" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Prepend cached LLM header:
      </text>
      <text x="578" y="118" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        {s2 ? '[ACME Cloud Q3 Filing] + text' : 'Uses prompt-cached doc prefix'}
      </text>
      <text x="578" y="142" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s2 ? 'BM25 HIT + Dense cos = 0.84' : 'Fixes BOTH sparse & dense'}
      </text>
      <text x="578" y="164" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        {s2 ? 'Rank #1 via Hybrid RRF!' : 'Cuts retrieval failures ~49–67%'}
      </text>

      <text x="420" y="244" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'Rule: Late Chunking gives free dense anaphora resolution; Contextual Retrieval upgrades both BM25 & dense.'
          : 'Step forward to watch isolated chunking fail and Late / Contextual Chunking recover Rank #1.'}
      </text>
    </svg>
  );

  const renderMrlBinarySvg = () => (
    <svg
      viewBox="0 0 840 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Matryoshka 256-d binary quantization shrinking 40.96 GB float32 vectors to 0.32 GB RAM with Stage-2 NVMe fp16 rescoring"
    >
      <rect x="10" y="10" width="820" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        10M Vectors × 1024-d: Raw Float32 RAM Wall vs. MRL-256 Binary + Top-200 NVMe Rescore
      </text>

      <rect x="26" y="52" width="248" height="160" rx="8" fill={s1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={s1 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.4" />
      <text x="40" y="74" fontSize="9.8" fontWeight="700" fill={s1 ? 'var(--danger)' : 'var(--text)'}>
        Raw Float32 HNSW
      </text>
      <text x="40" y="100" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        10M × 1024 × 4 B = {RAW_FP32_GB.toFixed(2)} GB
      </text>
      <text x="40" y="124" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        {s1 ? '+ HNSW edges -> ~52 GB RAM!' : 'Exceeds 32 GB node RAM'}
      </text>
      <text x="40" y="150" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s1 ? 'OOM / swap thrash cliff' : 'Expensive memory footprint'}
      </text>

      <rect x="294" y="52" width="252" height="160" rx="8" fill={s1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={s1 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.4" />
      <text x="308" y="74" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Stage 1: MRL-256 1-Bit RAM
      </text>
      <text x="308" y="100" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Truncate 1024-&gt;256d, sign(x)
      </text>
      <text x="308" y="124" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        {s1 ? `32 B/vec -> ${MRL_BIN_RAM_GB.toFixed(2)} GB (${COMPRESSION_RATIO}x!)` : '4 × uint64 SIMD popcnt'}
      </text>
      <text x="308" y="150" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s2 ? 'Fetch top-200 oversampled' : 'Sub-2 ms Hamming scan'}
      </text>

      <rect x="564" y="52" width="250" height="160" rx="8" fill={s2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="578" y="74" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Stage 2: NVMe fp16 Rescore
      </text>
      <text x="578" y="100" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Read 200 × 2 KB = 400 KB
      </text>
      <text x="578" y="124" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        {s2 ? 'Exact 1024-d dot product!' : '200 random NVMe reads (~1ms)'}
      </text>
      <text x="578" y="150" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        {s2 ? 'Restores ~99% Recall@10' : 'MUVERA does same for multi-vec'}
      </text>

      <text x="420" y="244" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'MRL+Binary+Rescore (single-vec) and MUVERA FDE+PLAID (multi-vec) keep tiny hot RAM without sacrificing exact top-10.'
          : 'Step forward to compute 128x RAM reduction and Stage-2 NVMe rescoring.'}
      </text>
    </svg>
  );

  const renderColpaliSvg = () => (
    <svg
      viewBox="0 0 840 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Brittle OCR pipeline failing on PDF charts versus ColPali Vision Language Model patch embeddings with MaxSim"
    >
      <rect x="10" y="10" width="820" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Visual PDF Retrieval: Broken OCR + Table Parser vs. OCR-Free ColPali Patch MaxSim
      </text>

      <rect x="26" y="50" width="386" height="162" rx="8" fill={s1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={s1 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.4" />
      <text x="42" y="72" fontSize="10.0" fontWeight="700" fill={s1 ? 'var(--danger)' : 'var(--text)'}>
        Legacy: PDF -&gt; OCR -&gt; Layout Parser -&gt; Chunk
      </text>
      <text x="42" y="98" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Two-column text merges horizontally
      </text>
      <text x="42" y="120" fontSize="8.3" fontFamily="var(--font-mono)" fill={s1 ? 'var(--danger)' : 'var(--text-secondary)'}>
        2. Bar chart &amp; merged table cells -&gt; garbled/lost
      </text>
      <text x="42" y="144" fontSize="8.3" fontFamily="var(--font-mono)" fill={s1 ? 'var(--danger)' : 'var(--text-secondary)'} fontWeight="700">
        {s1 ? '3. Pipeline latency: 1.5–4s/page + data loss!' : 'Slow multi-model OCR cascade'}
      </text>
      <text x="42" y="170" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s1 ? 'Recall on visual figures: < 30%' : 'Fails on charts, diagrams, scans'}
      </text>

      <rect x="428" y="50" width="386" height="162" rx="8" fill={s2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="444" y="72" fontSize="10.0" fontWeight="700" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
        ColPali: Page Image -&gt; VLM Patches -&gt; MaxSim
      </text>
      <text x="444" y="98" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Render PDF page directly to 32×32 VLM patches
      </text>
      <text x="444" y="120" fontSize="8.3" fontFamily="var(--font-mono)" fill={s2 ? 'var(--ok)' : 'var(--text-secondary)'} fontWeight="700">
        {s2 ? '2. 1,024 patch vecs (128-d) match text via MaxSim' : 'Late interaction over image regions'}
      </text>
      <text x="444" y="144" fontSize="8.3" fontFamily="var(--font-mono)" fill={s2 ? 'var(--accent)' : 'var(--text-secondary)'}>
        {s2 ? `3. 1-bit binary: ${COLPALI_FP16_KB} KiB -> ${COLPALI_BIN_KB} KiB/page` : 'Fast single GPU forward pass'}
      </text>
      <text x="444" y="170" fontSize="8.1" fontFamily="var(--font-mono)" fill={s2 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s2 ? 'Feed winning page PNG straight to multimodal LLM!' : 'Zero OCR errors on charts/tables'}
      </text>

      <text x="420" y="244" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'ColPali replaces fragile OCR + table parsing with unified VLM patch MaxSim and multimodal LLM generation.'
          : 'Step forward to trace ColPali patch embeddings and 1-bit binary page compression.'}
      </text>
    </svg>
  );

  const renderAgenticRagasSvg = () => (
    <svg
      viewBox="0 0 840 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Single-shot top-k retrieval failure versus 2-hop IRCoT and FLARE agentic search raising RAGAS Context Recall and Faithfulness"
    >
      <rect x="10" y="10" width="820" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Multi-Hop Query: Single-Shot Top-k vs. Bounded IRCoT / FLARE Agentic Search
      </text>

      <rect x="26" y="50" width="248" height="162" rx="8" fill={s1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={s1 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.4" />
      <text x="40" y="72" fontSize="9.8" fontWeight="700" fill={s1 ? 'var(--danger)' : 'var(--text)'}>
        Single-Shot Top-5
      </text>
      <text x="40" y="96" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Fetches &quot;Chip-X&quot; hardware docs
      </text>
      <text x="40" y="118" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        {s1 ? 'Misses subsidiary 10-K!' : 'Bridge entity unknown'}
      </text>
      <text x="40" y="144" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        {s1 ? 'Context Recall: 0.25' : '1-shot lexical/dense cap'}
      </text>
      <text x="40" y="164" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        {s1 ? 'Faithfulness: 0.40 (guesses!)' : 'LLM hallucinates gap'}
      </text>

      <rect x="294" y="50" width="252" height="162" rx="8" fill={s2 ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.4" />
      <text x="308" y="72" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Hop 1 -&gt; FLARE / IRCoT
      </text>
      <text x="308" y="96" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Hop-1: &quot;Chip-X maker&quot; -&gt; NovaSemi
      </text>
      <text x="308" y="118" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        {s2 ? 'Low-prob token triggers Hop-2' : 'Active confidence gate'}
      </text>
      <text x="308" y="144" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s2 ? 'Hop-2: "NovaSemi subsidiary Q4"' : 'Reformulates with bridge'}
      </text>
      <text x="308" y="164" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        {s2 ? 'Prompt-injection guard PASS' : 'ACL + delimiter sanitization'}
      </text>

      <rect x="564" y="50" width="250" height="162" rx="8" fill={s3 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={s3 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="578" y="72" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        RAGAS Evaluation Impact
      </text>
      <text x="578" y="98" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        {s3 ? 'Context Recall: 0.95 (+0.70)' : 'Measures gold coverage'}
      </text>
      <text x="578" y="122" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        {s3 ? 'Faithfulness: 0.94 (+0.54)' : 'Claim NLI entailment'}
      </text>
      <text x="578" y="148" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s3 ? 'Tight 4-chunk cited prompt' : 'Zero Lost-in-the-Middle'}
      </text>
      <text x="578" y="168" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s3 ? 'Bounded 2-hop SLA (<450 ms)' : 'Hard max_hops cap'}
      </text>

      <text x="420" y="244" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'Rule: Cap agentic hops (2–3 max), enforce ACL pre-filters + injection guards, and gate deploys on RAGAS Recall + Faithfulness.'
          : 'Step forward to watch multi-hop IRCoT/FLARE close the Context Recall & Faithfulness gap.'}
      </text>
    </svg>
  );

  const renderSvg = () => {
    if (presetId === 'chunking-context') return renderChunkingSvg();
    if (presetId === 'mrl-binary-muvera') return renderMrlBinarySvg();
    if (presetId === 'colpali-vs-ocr') return renderColpaliSvg();
    return renderAgenticRagasSvg();
  };

  return (
    <CustomLab
      title="Interactive Lab: Contextual/Late Chunking, MRL+Binary, ColPali & Agentic RAGAS"
      badge="RAG, Multimodal & Agentic Search · POE"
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

        <div className="panel-box ir9-lab-anim" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)' }}>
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

        <div className="panel-box ir9-lab-anim" style={{ padding: '0.5rem 0.65rem' }}>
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
