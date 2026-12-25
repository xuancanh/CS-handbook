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

type PresetId = 'bi-vs-cross' | 'hybrid-rrf' | 'colbert-maxsim' | 'ndcg-eval';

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

// --- Exact Precomputed Math for Preset 2: Hybrid BM25 + HNSW RRF (k=60) ---
const RRF_K = 60;
const rrfScore = (rankA: number | null, rankB: number | null) =>
  (rankA !== null ? 1 / (RRF_K + rankA) : 0) +
  (rankB !== null ? 1 / (RRF_K + rankB) : 0);

interface HybridDoc {
  id: string;
  title: string;
  bm25Score: number;
  bm25Rank: number | null;
  hnswCosine: number;
  hnswRank: number | null;
  naiveSum: number;
  rrf: number;
}

const HYBRID_DOCS: HybridDoc[] = [
  {
    id: 'D1',
    title: '503 HNSW Pool Timeout Fix',
    bm25Score: 18.4,
    bm25Rank: 2,
    hnswCosine: 0.81,
    hnswRank: 3,
    naiveSum: 0.5 * 18.4 + 0.5 * 0.81,
    rrf: rrfScore(2, 3),
  },
  {
    id: 'D2',
    title: 'Raw "timeout" Log Dump (Spam)',
    bm25Score: 34.2,
    bm25Rank: 1,
    hnswCosine: 0.62,
    hnswRank: null, // outside top-50 dense
    naiveSum: 0.5 * 34.2 + 0.5 * 0.62,
    rrf: rrfScore(1, null),
  },
  {
    id: 'D3',
    title: 'Service Unavailable Retry Guide',
    bm25Score: 2.1,
    bm25Rank: null, // outside top-50 lexical
    hnswCosine: 0.89,
    hnswRank: 1,
    naiveSum: 0.5 * 2.1 + 0.5 * 0.89,
    rrf: rrfScore(null, 1),
  },
  {
    id: 'D4',
    title: 'HNSW Socket Timeout Config',
    bm25Score: 11.0,
    bm25Rank: 8,
    hnswCosine: 0.74,
    hnswRank: 9,
    naiveSum: 0.5 * 11.0 + 0.5 * 0.74,
    rrf: rrfScore(8, 9),
  },
];

// --- Exact Precomputed Math for Preset 3: ColBERT MaxSim ---
const COLBERT_QUERY = ['"gpu"', '"memory"', '"leak"'] as const;
const DOC_A_TOKENS = ['"cuda"', '"vram"', '"alloc"', '"leak"'] as const;
const DOC_A_SIMS: number[][] = [
  [0.91, 0.38, 0.22, 0.14], // gpu
  [0.25, 0.88, 0.44, 0.18], // memory
  [0.15, 0.19, 0.27, 0.97], // leak
];
const DOC_A_MAX = DOC_A_SIMS.map((row) => Math.max(...row));
const DOC_A_TOTAL = DOC_A_MAX.reduce((acc, v) => acc + v, 0);

const DOC_B_TOKENS = ['"gpu"', '"memory"', '"width"', '"trace"'] as const;
const DOC_B_SIMS: number[][] = [
  [0.96, 0.31, 0.18, 0.16], // gpu
  [0.29, 0.95, 0.33, 0.21], // memory
  [0.14, 0.22, 0.17, 0.28], // leak -> misses!
];
const DOC_B_MAX = DOC_B_SIMS.map((row) => Math.max(...row));
const DOC_B_TOTAL = DOC_B_MAX.reduce((acc, v) => acc + v, 0);

// --- Exact Precomputed Math for Preset 4: NDCG@4 ---
const dcgAtK = (rels: number[]) =>
  rels.reduce((sum, rel, idx) => sum + (Math.pow(2, rel) - 1) / Math.log2(idx + 2), 0);

const IDEAL_RELS = [3, 2, 1, 0];
const RANKER_X_RELS = [0, 1, 2, 3];
const RANKER_Y_RELS = [3, 0, 2, 1];
const IDCG_4 = dcgAtK(IDEAL_RELS);
const DCG_X = dcgAtK(RANKER_X_RELS);
const DCG_Y = dcgAtK(RANKER_Y_RELS);
const NDCG_X = DCG_X / IDCG_4;
const NDCG_Y = DCG_Y / IDCG_4;

const PRESETS: Record<PresetId, LabPreset> = {
  'bi-vs-cross': {
    id: 'bi-vs-cross',
    shortLabel: '1. Bi vs. Cross Funnel',
    title: 'Bi-Encoder O(1) ANN vs. Cross-Encoder O(N) Attention Funnel',
    modeBadge: 'Funnel · 50 ms SLA Budget',
    predictionQuestion:
      'Corpus has 10,000,000 docs (50 ms Service-Level Agreement (SLA)). Query is "intended behavior not a bug". Which setup meets 50 ms while preserving token negation?',
    options: [
      { id: 'funnel', label: 'Bi-Encoder ANN (10M -> 100 in 6 ms) + Cross-Encoder (100 -> 10 in 32 ms)' },
      { id: 'cross-all', label: 'Run Cross-Encoder directly across all 10,000,000 docs inside 50 ms' },
      { id: 'bi-only', label: 'Bi-Encoder alone separates negation without cross-attention' },
    ],
    truth: 'funnel',
    stepSummaries: [
      'Inspect the 10M-document corpus and 50 ms SLA budget. Predict which architecture satisfies both sub-50 ms latency and fine-grained negation accuracy.',
      'Stage 1 (Bi-Encoder + HNSW): Query vector encodes once in 2 ms and Hierarchical Navigable Small World (HNSW) ANN returns top-100 in 4 ms (6 ms total)—but single-vector pooling ties D_lex (0.84) above D_top (0.83).',
      'Exhaustive Cross-Encoder over 10M docs requires ~3,500 seconds (70,000x over SLA!). Running Cross-Encoder ONLY on the 100 Bi-Encoder survivors costs 32 ms on GPU and lets "not" attend directly to "intended".',
      'Final Funnel Verdict: 6 ms + 32 ms = 38 ms (< 50 ms SLA), elevating D_top (0.94) to #1 and demoting D_lex (0.21) with 100,000x less compute!',
    ],
    verdictDetail: '2-Stage Funnel hits 38 ms (< 50 ms SLA) and recovers negation accuracy via top-100 Cross-Encoder reranking.',
  },
  'hybrid-rrf': {
    id: 'hybrid-rrf',
    shortLabel: '2. Hybrid BM25 + HNSW RRF',
    title: 'Reciprocal Rank Fusion (RRF, k=60) vs. Naive Score Summation',
    modeBadge: 'Fusion · Scale Invariance',
    predictionQuestion:
      'Okapi BM25 scores span [0, 34.2] while HNSW cosines cluster in [0.62, 0.89]. D2 is BM25 #1 (34.2, absent from HNSW top-50); D1 is BM25 #2 (18.4) and HNSW #3 (0.81). Who wins Naive Sum vs. RRF?',
    options: [
      { id: 'd2-naive-d1-rrf', label: 'D2 wins Naive Sum (scale bias); D1 wins RRF (0.0320 vs 0.0164)' },
      { id: 'd2-wins-both', label: 'D2 wins both Naive Sum and RRF because BM25 #1 dominates' },
      { id: 'd3-wins-rrf', label: 'D3 wins RRF because its dense cosine 0.89 is highest overall' },
    ],
    truth: 'd2-naive-d1-rrf',
    stepSummaries: [
      'Compare raw Okapi BM25 scores against HNSW cosine similarities for query "Error 503 HNSW timeout". Predict #1 under Naive Sum vs. RRF (k=60).',
      `Naive Sum (0.5*BM25 + 0.5*Cosine): BM25's unbounded tail dwarfs cosine [0.62, 0.89], so D2 scores ${HYBRID_DOCS[1].naiveSum.toFixed(2)} and crushes D1 (${HYBRID_DOCS[0].naiveSum.toFixed(2)}) and D3 (${HYBRID_DOCS[2].naiveSum.toFixed(2)})!`,
      `RRF (1 / (60 + rank)) discards incompatible raw magnitudes: D1 earns 1/62 + 1/63 = ${HYBRID_DOCS[0].rrf.toFixed(4)}, while single-list Rank-1 docs (D2, D3) earn only 1/61 = ${HYBRID_DOCS[1].rrf.toFixed(4)}.`,
      `RRF Consensus Verdict: D1 (#1, 0.0320) and even D4 (rank 8+9 = ${HYBRID_DOCS[3].rrf.toFixed(4)}) beat single-retriever outliers D2 & D3 (0.0164) with zero calibration!`,
    ],
    verdictDetail: `D2 wins Naive Sum (${HYBRID_DOCS[1].naiveSum.toFixed(2)}), but RRF promotes dual-consensus D1 (${HYBRID_DOCS[0].rrf.toFixed(4)}) to #1.`,
  },
  'colbert-maxsim': {
    id: 'colbert-maxsim',
    shortLabel: '3. ColBERT MaxSim',
    title: 'ColBERT Late Interaction: Per-Token MaxSim vs. Pooled Bi-Encoder',
    modeBadge: 'Multi-Vector · Σ max(qᵢ · dⱼ)',
    predictionQuestion:
      'Query is ["gpu", "memory", "leak"]. Pooled Bi-Encoder favors Doc B ("gpu memory width trace", 0.79 vs 0.74). Under ColBERT MaxSim, how does Doc A ("cuda vram alloc leak") score?',
    options: [
      { id: 'a-wins-maxsim', label: `Doc A wins (${DOC_A_TOTAL.toFixed(2)} vs ${DOC_B_TOTAL.toFixed(2)}): MaxSim matches every query token` },
      { id: 'b-wins-maxsim', label: 'Doc B still wins because "gpu" and "memory" have higher peak dots' },
      { id: 'tie-maxsim', label: 'Both tie because MaxSim averages every entry in the token matrix' },
    ],
    truth: 'a-wins-maxsim',
    stepSummaries: [
      'Inspect the 3x4 query-to-document token similarity matrices for Doc A and Doc B. Predict which document wins under ColBERT MaxSim.',
      'Step 1 (Bi-Encoder Pooling Trap): Averaging all tokens into 1 vector dilutes "leak", letting Doc B (0.79) outrank Doc A (0.74) despite lacking any leak semantics.',
      'Step 2 (Row-wise MaxSim): Each query token selects ONLY its maximum alignment across document tokens: Doc A maps "gpu"->"cuda" (0.91), "memory"->"vram" (0.88), "leak"->"leak" (0.97).',
      `Final MaxSim Verdict: Doc A sums to ${DOC_A_TOTAL.toFixed(2)} vs. Doc B's ${DOC_B_TOTAL.toFixed(2)} (penalized by 0.28 on missing "leak"), preserving token precision with precomputed doc matrices!`,
    ],
    verdictDetail: `Doc A wins MaxSim (${DOC_A_TOTAL.toFixed(2)} vs ${DOC_B_TOTAL.toFixed(2)}) because "leak" matches 0.97 in Doc A vs. 0.28 in Doc B.`,
  },
  'ndcg-eval': {
    id: 'ndcg-eval',
    shortLabel: '4. NDCG@4 Sensitivity',
    title: 'Offline Ranking Evaluation: Precision@4 vs. Graded NDCG@4',
    modeBadge: 'Evaluation · DCG@4 / IDCG@4',
    predictionQuestion:
      'Ranker X outputs [rel: 0, 1, 2, 3] and Ranker Y outputs [rel: 3, 0, 2, 1]. Both retrieve the exact same 3 relevant docs in top-4 (Precision@4 = 0.75). How do their NDCG@4 scores compare?',
    options: [
      { id: 'y-much-higher', label: `Ranker Y wins (${NDCG_Y.toFixed(3)} vs ${NDCG_X.toFixed(3)}) via (2^rel - 1) / log2(i+1)` },
      { id: 'identical-ndcg', label: 'Both score NDCG@4 = 0.750 because the top-4 set is identical' },
      { id: 'x-higher', label: 'Ranker X scores higher because placing rel=3 at rank 4 maximizes sum' },
    ],
    truth: 'y-much-higher',
    stepSummaries: [
      'Inspect Ranker X [0, 1, 2, 3] and Ranker Y [3, 0, 2, 1] against Ideal [3, 2, 1, 0]. Predict how Precision@4, Mean Reciprocal Rank (MRR), and NDCG@4 separate them.',
      `Unranked Precision@4 = 3/4 = 0.75 for BOTH rankers! MRR notices Ranker Y hits first relevant doc at rank 1 (1.00) vs Ranker X at rank 2 (0.50), but ignores graded quality.`,
      `Discounted Cumulative Gain (DCG@4) weights gains (2^rel - 1) by 1 / log2(rank + 1): Ideal IDCG@4 = ${IDCG_4.toFixed(3)}; Ranker X = ${DCG_X.toFixed(3)}; Ranker Y = ${DCG_Y.toFixed(3)}.`,
      `Final NDCG@4 Verdict: Ranker Y achieves ${NDCG_Y.toFixed(3)} vs Ranker X's ${NDCG_X.toFixed(3)}—a +${(NDCG_Y - NDCG_X).toFixed(3)} gap completely invisible to Precision@4!`,
    ],
    verdictDetail: `Precision@4 ties (0.75 vs 0.75), while NDCG@4 separates Ranker Y (${NDCG_Y.toFixed(3)}) from Ranker X (${NDCG_X.toFixed(3)}).`,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Baseline / Stage 1',
  '3. Mechanism / Stage 2',
  '4. Verdict & Exactness',
] as const;

export function HybridRrfNdcgLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('bi-vs-cross');
  const [step, setStep] = useState<number>(0); // Step-0 POE initialization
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
        '.hrl-anim',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const chosenOptLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';

  const bannerClass = !showVerdict ? '' : 'lab-banner--ok';

  // --- SVG 1: Bi-Encoder vs Cross-Encoder Funnel ---
  const renderBiVsCrossSvg = () => {
    const showStage1 = step >= 1;
    const showStage2 = step >= 2;
    const showFinal = step >= 3;

    return (
      <svg
        viewBox="0 0 840 340"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Multi-stage retrieval funnel comparing Bi-Encoder HNSW ANN Stage 1 and Cross-Encoder GPU reranking Stage 2 against 50 ms SLA"
      >
        <defs>
          <marker id="hrl-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
          <marker id="hrl-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
        </defs>

        <rect x="12" y="10" width="816" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--text)">
          Query: &quot;intended behavior not a bug&quot; · Corpus N = 10,000,000 · Budget = 50 ms SLA
        </text>
        <text x="812" y="34" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill={showFinal ? 'var(--ok)' : 'var(--accent)'}>
          {showFinal ? 'Total: 38 ms (< 50 ms SLA)' : showStage1 ? 'Stage 1: 6 ms elapsed' : 'Step 0: Predict architecture'}
        </text>

        {/* Funnel Nodes: Row y=78..182 */}
        <g className="hrl-anim">
          <rect x="28" y="84" width="166" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="111" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            Corpus Pool
          </text>
          <text x="111" y="130" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            10,000,000 docs
          </text>
          <text x="111" y="152" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
            D_top (negation)
          </text>
          <text x="111" y="166" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
            D_lex (keyword trap)
          </text>
        </g>

        {/* Connector 1 -> 2 with pill ABOVE line */}
        <line x1="194" y1="130" x2="262" y2="130" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#hrl-arr-accent)" />
        <rect x="196" y="56" width="64" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="228" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          O(1) ANN
        </text>

        <g className="hrl-anim">
          <rect
            x="268"
            y="84"
            width="236"
            height="92"
            rx="8"
            fill={showStage1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={showStage1 ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1.6"
          />
          <text x="386" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
            Stage 1: Bi-Encoder + HNSW
          </text>
          <text x="386" y="126" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
            {showStage1 ? '10M -> 100 docs in 6 ms' : 'Single vector dot(E_q, E_d)'}
          </text>
          <text x="386" y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
            {showStage1 ? 'D_lex=0.84 ties/beats D_top=0.83!' : '[Pooling blurs "not" vs "bug"]'}
          </text>
          <text x="386" y="164" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
            Zero token cross-attention
          </text>
        </g>

        {/* Connector 2 -> 3 with pill ABOVE line */}
        <line x1="504" y1="130" x2="572" y2="130" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#hrl-arr-ok)" />
        <rect x="506" y="56" width="66" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="539" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          K = 100
        </text>

        <g className="hrl-anim">
          <rect
            x="578"
            y="84"
            width="234"
            height="92"
            rx="8"
            fill={showStage2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={showStage2 ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth="1.6"
          />
          <text x="695" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
            Stage 2: Cross-Encoder (GPU)
          </text>
          <text x="695" y="126" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
            {showStage2 ? '100 -> 10 docs in 32 ms' : '[CLS] Q [SEP] D [SEP]'}
          </text>
          <text x="695" y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
            {showStage2 ? 'D_top = 0.94 (#1) | D_lex = 0.21' : '[Predict latency & accuracy]'}
          </text>
          <text x="695" y="164" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
            Full token-to-token attention
          </text>
        </g>

        {/* Bottom Comparison Panel */}
        <rect x="28" y="200" width="784" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
        <text x="44" y="222" fontSize="11" fontWeight="700" fill="var(--text)">
          Latency &amp; Compute Budget Comparison (50 ms SLA Threshold)
        </text>

        <text x="44" y="246" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
          Exhaustive Cross-Encoder (10M docs):
        </text>
        <rect x="300" y="235" width="430" height="14" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
        <text x="740" y="246" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
          {showStage2 ? '~3,500 s (FAIL)' : 'O(N) passes'}
        </text>

        <text x="44" y="272" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">
          Bi-Encoder Only (10M ANN):
        </text>
        <rect x="300" y="261" width="38" height="14" rx="3" fill="var(--warn)" />
        <text x="348" y="272" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
          {showStage1 ? '6 ms · Fast, but ranks D_lex above D_top' : 'O(1) ANN'}
        </text>

        <text x="44" y="298" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          2-Stage Funnel (ANN + Cross):
        </text>
        <rect x="300" y="287" width="160" height="14" rx="3" fill={showFinal ? 'var(--ok)' : 'var(--accent)'} />
        <text x="470" y="298" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showFinal ? 'var(--ok)' : 'var(--accent)'}>
          {showFinal ? '38 ms total (< 50 ms SLA) · D_top #1!' : '6 ms + 32 ms = 38 ms'}
        </text>
      </svg>
    );
  };

  // --- SVG 2: Hybrid BM25 + HNSW RRF ---
  const renderHybridRrfSvg = () => {
    const showNaive = step >= 1;
    const showRrf = step >= 2;
    const showFinal = step >= 3;

    return (
      <svg
        viewBox="0 0 840 340"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Comparison of raw BM25 and HNSW cosine scores under naive linear sum versus Reciprocal Rank Fusion with k=60"
      >
        <rect x="12" y="10" width="816" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--text)">
          Query: &quot;Error 503 HNSW timeout&quot; · Reciprocal Rank Fusion: RRF(d) = Σ 1 / (60 + rankᵢ(d))
        </text>

        {/* Table Header */}
        <rect x="26" y="48" width="788" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="40" y="66" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          DOC
        </text>
        <text x="255" y="66" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
          BM25 (Score / Rank)
        </text>
        <text x="425" y="66" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          HNSW (Cosine / Rank)
        </text>
        <text x="588" y="66" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
          Naive 0.5*Sum
        </text>
        <text x="708" y="66" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          RRF (k=60)
        </text>

        {/* 4 Document Rows */}
        {HYBRID_DOCS.map((doc, idx) => {
          const y = 84 + idx * 46;
          const isRrfWinner = doc.id === 'D1' && showFinal;
          const isNaiveTrap = doc.id === 'D2' && showNaive;
          return (
            <g key={doc.id} className="hrl-anim">
              <rect
                x="26"
                y={y}
                width="788"
                height="40"
                rx="6"
                fill={
                  isRrfWinner
                    ? 'var(--ok-soft)'
                    : isNaiveTrap && !showRrf
                    ? 'var(--danger-soft)'
                    : 'var(--bg-elevated)'
                }
                stroke={
                  isRrfWinner
                    ? 'var(--ok)'
                    : isNaiveTrap && !showRrf
                    ? 'var(--danger)'
                    : 'var(--border)'
                }
                strokeWidth={isRrfWinner ? 1.7 : 1.1}
              />
              <text x="40" y={y + 17} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {doc.id}
              </text>
              <text x="40" y={y + 32} fontSize="9.4" fill="var(--text-secondary)">
                {doc.title}
              </text>

              <text x="255" y={y + 24} fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
                {doc.bm25Score.toFixed(1)} ({doc.bm25Rank ? `#${doc.bm25Rank}` : '>50'})
              </text>

              <text x="425" y={y + 24} fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
                {doc.hnswCosine.toFixed(2)} ({doc.hnswRank ? `#${doc.hnswRank}` : '>50'})
              </text>

              <text
                x="588"
                y={y + 24}
                fontSize="10.4"
                fontWeight={doc.id === 'D2' ? '700' : '400'}
                fontFamily="var(--font-mono)"
                fill={showNaive ? (doc.id === 'D2' ? 'var(--danger)' : 'var(--text-secondary)') : 'var(--text-muted)'}
              >
                {showNaive ? `${doc.naiveSum.toFixed(2)}${doc.id === 'D2' ? ' (#1!)' : ''}` : '[Predict]'}
              </text>

              <text
                x="708"
                y={y + 24}
                fontSize="10.4"
                fontWeight={doc.id === 'D1' ? '700' : '400'}
                fontFamily="var(--font-mono)"
                fill={showRrf ? (doc.id === 'D1' ? 'var(--ok)' : 'var(--text)') : 'var(--text-muted)'}
              >
                {showRrf
                  ? `${doc.rrf.toFixed(4)}${doc.id === 'D1' ? ' (#1)' : doc.id === 'D4' ? ' (#2)' : ' (#3)'}`
                  : '[Step 3]'}
              </text>
            </g>
          );
        })}

        {/* Bottom Invariant Box */}
        <rect x="26" y="274" width="788" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="420" y="294" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          {showRrf
            ? 'D1 (1/62 + 1/63 = 0.0320) & D4 (1/68 + 1/69 = 0.0292) beat single-list #1 (1/61 = 0.0164)'
            : 'Notice scale gap: BM25 max = 34.2 vs HNSW cosine max = 0.89 (38x range ratio!)'}
        </text>
        <text x="420" y="310" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
          {showFinal
            ? 'Scale-invariant rank decay rewards multi-retriever consensus without tuning fragile weights'
            : 'Predict which document wins Naive Sum vs. RRF (k=60) before stepping'}
        </text>
      </svg>
    );
  };

  // --- SVG 3: ColBERT MaxSim ---
  const renderColbertMaxSimSvg = () => {
    const showPooled = step >= 1;
    const showMaxSim = step >= 2;
    const showFinal = step >= 3;

    const renderMatrix = (
      title: string,
      xOffset: number,
      tokens: readonly string[],
      sims: number[][],
      rowMax: number[],
      total: number,
      pooledScore: number,
      isWinner: boolean
    ) => {
      const boxW = 376;
      const cellW = 54;
      const cellH = 30;
      const startX = xOffset + 126;
      const startY = 104;

      return (
        <g className="hrl-anim">
          <rect
            x={xOffset}
            y="54"
            width={boxW}
            height="222"
            rx="8"
            fill={showFinal && isWinner ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={showFinal && isWinner ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={showFinal && isWinner ? 1.8 : 1.3}
          />
          <text x={xOffset + 14} y="75" fontSize="11" fontWeight="700" fill={showFinal && isWinner ? 'var(--ok)' : 'var(--text)'}>
            {title}
          </text>
          <text x={xOffset + 14} y="91" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {showPooled ? `Pooled Bi-Encoder cos = ${pooledScore.toFixed(2)}` : 'Token dot-products qᵢ · dⱼ'}
          </text>

          {/* Column headers (doc tokens) */}
          {tokens.map((tok, colIdx) => (
            <text
              key={tok}
              x={startX + colIdx * (cellW + 4) + cellW / 2}
              y={startY + 14}
              textAnchor="middle"
              fontSize="9.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text-secondary)"
            >
              {tok}
            </text>
          ))}

          {/* Rows (query tokens) */}
          {COLBERT_QUERY.map((qTok, rowIdx) => {
            const ry = startY + 22 + rowIdx * (cellH + 6);
            const maxVal = rowMax[rowIdx];
            return (
              <g key={qTok}>
                <text
                  x={xOffset + 14}
                  y={ry + 19}
                  fontSize="9.8"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--accent)"
                >
                  q={qTok}
                </text>
                {sims[rowIdx].map((val, colIdx) => {
                  const isMax = showMaxSim && val === maxVal;
                  const isWeakMax = isMax && val < 0.4;
                  const cx = startX + colIdx * (cellW + 4);
                  return (
                    <g key={`${rowIdx}-${colIdx}`}>
                      <rect
                        x={cx}
                        y={ry}
                        width={cellW}
                        height={cellH}
                        rx="4"
                        fill={
                          isWeakMax
                            ? 'var(--danger-soft)'
                            : isMax
                            ? 'var(--ok-soft)'
                            : 'var(--bg-elevated)'
                        }
                        stroke={
                          isWeakMax
                            ? 'var(--danger)'
                            : isMax
                            ? 'var(--ok)'
                            : 'var(--border)'
                        }
                        strokeWidth={isMax ? 1.8 : 1}
                      />
                      <text
                        x={cx + cellW / 2}
                        y={ry + 19}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight={isMax ? '700' : '400'}
                        fontFamily="var(--font-mono)"
                        fill={isWeakMax ? 'var(--danger)' : isMax ? 'var(--ok)' : 'var(--text)'}
                      >
                        {val.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Sum line */}
          <text
            x={xOffset + 14}
            y="258"
            fontSize="10.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={showMaxSim ? (isWinner ? 'var(--ok)' : 'var(--warn)') : 'var(--text-muted)'}
          >
            {showMaxSim
              ? `MaxSim = ${rowMax.map((v) => v.toFixed(2)).join(' + ')} = ${total.toFixed(2)}`
              : 'MaxSim = max(row0) + max(row1) + max(row2)'}
          </text>
        </g>
      );
    };

    return (
      <svg
        viewBox="0 0 840 340"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="ColBERT Late Interaction MaxSim token alignment matrix comparing Doc A with leak semantics against Doc B missing leak"
      >
        <rect x="12" y="10" width="816" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--text)">
          ColBERT Late Interaction (128-dim Token Vectors): S = Σᵢ maxⱼ (qᵢ · dⱼ)
        </text>

        {renderMatrix('Doc A: "cuda vram alloc leak"', 28, DOC_A_TOKENS, DOC_A_SIMS, DOC_A_MAX, DOC_A_TOTAL, 0.74, true)}
        {renderMatrix('Doc B: "gpu memory width trace"', 436, DOC_B_TOKENS, DOC_B_SIMS, DOC_B_MAX, DOC_B_TOTAL, 0.79, false)}

        <rect x="28" y="286" width="784" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="306" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showFinal ? 'var(--ok)' : 'var(--text-muted)'}>
          {showFinal
            ? `Doc A (${DOC_A_TOTAL.toFixed(2)}) > Doc B (${DOC_B_TOTAL.toFixed(2)}): Late interaction catches missing "leak" token (0.28)!`
            : 'Precomputed document token matrices allow exact token matching without Cross-Encoder O(N) joint pass'}
        </text>
      </svg>
    );
  };

  // --- SVG 4: NDCG@4 ---
  const renderNdcgSvg = () => {
    const showPrec = step >= 1;
    const showDcg = step >= 2;
    const showFinal = step >= 3;

    const renderRankerCard = (
      x: number,
      title: string,
      rels: number[],
      dcg: number,
      ndcg: number,
      mrr: number,
      isWinner: boolean
    ) => (
      <g className="hrl-anim">
        <rect
          x={x}
          y="54"
          width="380"
          height="214"
          rx="8"
          fill={showFinal && isWinner ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
          stroke={showFinal && isWinner ? 'var(--ok)' : 'var(--border-strong)'}
          strokeWidth={showFinal && isWinner ? 1.8 : 1.3}
        />
        <text x={x + 14} y="76" fontSize="11.2" fontWeight="700" fill={showFinal && isWinner ? 'var(--ok)' : 'var(--text)'}>
          {title}
        </text>

        {rels.map((rel, idx) => {
          const rank = idx + 1;
          const ry = 88 + idx * 32;
          const gain = Math.pow(2, rel) - 1;
          const disc = Math.log2(rank + 1);
          const contrib = gain / disc;
          return (
            <g key={rank}>
              <rect
                x={x + 14}
                y={ry}
                width="352"
                height="26"
                rx="5"
                fill="var(--bg-elevated)"
                stroke={rel === 3 ? 'var(--ok)' : rel === 0 ? 'var(--danger-border)' : 'var(--border)'}
              />
              <text x={x + 26} y={ry + 17} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Rank {rank}: rel={rel}
              </text>
              <text x={x + 354} y={ry + 17} textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showDcg
                  ? `(2^${rel}-1)/log₂(${rank + 1}) = ${gain}/${disc.toFixed(2)} = +${contrib.toFixed(3)}`
                  : `gain = 2^${rel}-1 = ${gain}`}
              </text>
            </g>
          );
        })}

        <text x={x + 14} y="232" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {showPrec ? `Precision@4 = 0.75   |   MRR = ${mrr.toFixed(2)}` : 'Precision@4 = 3 / 4 = 0.75'}
        </text>
        <text
          x={x + 14}
          y="254"
          fontSize="10.8"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={showDcg ? (isWinner ? 'var(--ok)' : 'var(--warn)') : 'var(--text-muted)'}
        >
          {showDcg
            ? `DCG@4 = ${dcg.toFixed(3)}   ->   NDCG@4 = ${ndcg.toFixed(3)}`
            : '[Compute DCG@4 / IDCG@4]'}
        </text>
      </g>
    );

    return (
      <svg
        viewBox="0 0 840 340"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="NDCG@4 rank sensitivity comparing Ranker X and Ranker Y with identical Precision@4 of 0.75"
      >
        <rect x="12" y="10" width="816" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--text)">
          Graded Relevance Evaluation: Ideal [3, 2, 1, 0] -&gt; IDCG@4 = {IDCG_4.toFixed(3)}
        </text>

        {renderRankerCard(28, 'Ranker X: Buries Best Doc [0, 1, 2, 3]', RANKER_X_RELS, DCG_X, NDCG_X, 0.5, false)}
        {renderRankerCard(432, 'Ranker Y: Puts Best Doc #1 [3, 0, 2, 1]', RANKER_Y_RELS, DCG_Y, NDCG_Y, 1.0, true)}

        <rect x="28" y="280" width="784" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="302" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showFinal ? 'var(--ok)' : 'var(--text-muted)'}>
          {showFinal
            ? `Precision@4 ties (0.75), while NDCG@4 rewards Ranker Y (+${(NDCG_Y - NDCG_X).toFixed(3)}) for placing rel=3 at Rank 1!`
            : 'Normalized Discounted Cumulative Gain (NDCG@K) = DCG@K / IDCG@K'}
        </text>
      </svg>
    );
  };

  const renderSvgStage = () => {
    if (presetId === 'bi-vs-cross') return renderBiVsCrossSvg();
    if (presetId === 'hybrid-rrf') return renderHybridRrfSvg();
    if (presetId === 'colbert-maxsim') return renderColbertMaxSimSvg();
    return renderNdcgSvg();
  };

  return (
    <CustomLab
      title="Interactive Lab: Hybrid RRF Fusion, ColBERT MaxSim & NDCG@K Evaluation"
      badge="Hybrid & Evaluation · POE"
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

        {/* Step Pills */}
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

        {/* Prediction Question Stem DIRECTLY ABOVE Predict: buttons */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)' }}>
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

        {/* SVG Stage */}
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
          {renderSvgStage()}
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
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
