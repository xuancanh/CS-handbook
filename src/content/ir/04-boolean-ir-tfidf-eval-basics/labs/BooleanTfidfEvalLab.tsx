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

type PresetId = 'postings-merge' | 'tfidf-cosine' | 'map-ndcg' | 'unjudged-bpref';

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

// --- Preset 1: Postings List Two-Pointer Merge + df Ordering ---
const LIST_RUST = [2, 5, 8, 12, 17, 21, 24, 30] as const; // df = 8, skip stride floor(sqrt(8)) = 2
const LIST_LUCENE = [1, 5, 10, 12, 24, 31] as const; // df = 6, skip stride floor(sqrt(6)) = 2
const LIST_SKIP = [5, 12, 28] as const; // df = 3

// --- Preset 2: Sublinear TF-IDF & L2 Cosine Similarity ---
// Corpus N = 1,000; Query = "vector index" (tf=1 each)
const N_CORPUS = 1000;
const DF_VECTOR = 10;
const DF_INDEX = 100;
const IDF_VECTOR = Math.log10(N_CORPUS / DF_VECTOR); // 2.0
const IDF_INDEX = Math.log10(N_CORPUS / DF_INDEX); // 1.0
const Q_L2 = Math.sqrt(IDF_VECTOR * IDF_VECTOR + IDF_INDEX * IDF_INDEX); // sqrt(5) = 2.2361
const Q_HAT = [IDF_VECTOR / Q_L2, IDF_INDEX / Q_L2] as const;

// Doc A: focused note ("vector" x1, "index" x1, 0 other terms), lnc doc weighting (1 + log10(tf))
const DOC_A_RAW_DOT = 1 * IDF_VECTOR + 1 * IDF_INDEX; // 3.0
const DOC_A_L2 = Math.sqrt(1 * 1 + 1 * 1); // sqrt(2) = 1.4142
const DOC_A_COS = (1 / DOC_A_L2) * Q_HAT[0] + (1 / DOC_A_L2) * Q_HAT[1]; // 0.9487

// Doc B: verbose log ("vector" x1, "index" x100, plus 10 unrelated terms each tf=1)
const DOC_B_RAW_DOT = 1 * IDF_VECTOR + 100 * IDF_INDEX; // 102.0
const DOC_B_TF_SUB_INDEX = 1 + Math.log10(100); // 3.0
const DOC_B_L2 = Math.sqrt(1 * 1 + DOC_B_TF_SUB_INDEX * DOC_B_TF_SUB_INDEX + 10 * 1); // sqrt(20) = 4.4721
const DOC_B_COS = (1 / DOC_B_L2) * Q_HAT[0] + (DOC_B_TF_SUB_INDEX / DOC_B_L2) * Q_HAT[1]; // 0.5000

// --- Preset 3: Precision@4 vs MAP & NDCG@4 ---
const dcgAtK = (rels: number[]) =>
  rels.reduce((sum, rel, idx) => sum + (Math.pow(2, rel) - 1) / Math.log2(idx + 2), 0);

const IDEAL_RELS = [3, 2, 1, 0];
const RANKER_X_RELS = [0, 1, 2, 3];
const RANKER_Y_RELS = [3, 0, 2, 1];
const IDCG_4 = dcgAtK(IDEAL_RELS); // 9.3928
const DCG_X = dcgAtK(RANKER_X_RELS); // 5.1456
const DCG_Y = dcgAtK(RANKER_Y_RELS); // 8.9307
const NDCG_X = DCG_X / IDCG_4; // 0.5478
const NDCG_Y = DCG_Y / IDCG_4; // 0.9508
const MAP_X = (1 / 2 + 2 / 3 + 3 / 4) / 3; // 0.6389
const MAP_Y = (1 / 1 + 2 / 3 + 3 / 4) / 3; // 0.8056

// --- Preset 4: Unjudged Documents & bpref ---
// Judged pool: |R| = 2 (D1 rel=1, D2 rel=2), |N| = 2 (N1 rel=0, N2 rel=0)
const IDCG_POOL_4 = dcgAtK([2, 1, 0, 0]); // 3.6309
const DCG_POOLED_P = dcgAtK([1, 0, 0, 2]); // 2.2920 (N1, N2 at ranks 2,3; D2 at rank 4)
const NDCG_POOLED_P = DCG_POOLED_P / IDCG_POOL_4; // 0.6312
const DCG_NEW_Z = dcgAtK([0, 0, 1, 2]); // 1.7920 (2 unjudged treated as 0 at ranks 1,2)
const NDCG_NEW_Z = DCG_NEW_Z / IDCG_POOL_4; // 0.4935
const BPREF_P = (1 - 0 / 2 + (1 - 2 / 2)) / 2; // 0.500
const BPREF_Z = (1 - 0 / 2 + (1 - 0 / 2)) / 2; // 1.000

const PRESETS: Record<PresetId, LabPreset> = {
  'postings-merge': {
    id: 'postings-merge',
    shortLabel: '1. Postings Merge & df',
    title: 'Boolean AND Intersection: Ascending Document Frequency (df) & Skip Pointers',
    modeBadge: 'Boolean IR · O(x + y) Merge',
    predictionQuestion:
      'For query "rust AND lucene AND skip" (df: rust=8, lucene=6, skip=3), how does intersecting smallest-df first ("skip" -> "lucene" -> "rust") with stride-2 skip pointers compare to left-to-right?',
    options: [
      {
        id: 'smallest-first-wins',
        label: 'Smallest-df first + skips finishes in 12 pointer checks (vs 18 naive) and halts early at docID 12',
      },
      {
        id: 'order-identical',
        label: 'Query term order makes zero difference because Boolean AND is commutative on total steps',
      },
      {
        id: 'largest-first-wins',
        label: 'Intersecting "rust" (df=8) and "lucene" (df=6) first shrinks the intermediate candidate set faster',
      },
    ],
    truth: 'smallest-first-wins',
    stepSummaries: [
      'Inspect the three sorted Document Identifier (docID) postings lists. Predict whether ascending Document Frequency (df) ordering + skip pointers reduces total comparisons.',
      'Naive left-to-right ("rust" AND "lucene") scans 13 steps to build intermediate [5, 12, 24], then 5 more steps against "skip" (18 comparisons total) before finding [5, 12].',
      'Ascending df ("skip" df=3 AND "lucene" df=6) produces [5, 12] in 7 steps. Next, intersecting [5, 12] with "rust" uses stride-2 skip pointers and stops as soon as [5, 12] ends (5 steps, skipping [17..30]!).',
      'Verdict: Ordering by ascending df + sqrt(L) skip pointers cuts work from 18 to 12 checks here—and by 100x+ on million-document production postings lists!',
    ],
    verdictDetail: 'Ascending df ("skip" -> "lucene" -> "rust") + skip pointers yields [5, 12] in 12 checks vs. 18 naive.',
  },
  'tfidf-cosine': {
    id: 'tfidf-cosine',
    shortLabel: '2. TF-IDF & L2 Cosine',
    title: 'Sublinear Term Frequency (1 + log10 tf) & L2 Cosine Length Normalization',
    modeBadge: 'Vector Space Model · ltc.lnc',
    predictionQuestion:
      'Query "vector index" (idf: vector=2.0, index=1.0). Doc A has tf=(1, 1) and 0 extra terms; Doc B stuffs "index" 100 times plus 10 fluff terms. Who wins raw TF-IDF dot product vs. sublinear L2 Cosine?',
    options: [
      {
        id: 'doc-b-raw-doc-a-cos',
        label: `Doc B wins raw dot (${DOC_B_RAW_DOT.toFixed(1)} vs ${DOC_A_RAW_DOT.toFixed(1)}); Doc A wins L2 Cosine (${DOC_A_COS.toFixed(3)} vs ${DOC_B_COS.toFixed(3)})`,
      },
      {
        id: 'doc-b-wins-both',
        label: 'Doc B wins both metrics because 100 occurrences of "index" outweigh a single hit on "vector"',
      },
      {
        id: 'doc-a-wins-raw',
        label: 'Doc A wins raw dot product because Inverse Document Frequency (idf) cancels tf=100',
      },
    ],
    truth: 'doc-b-raw-doc-a-cos',
    stepSummaries: [
      'Compare focused Doc A ("vector index") against keyword-stuffed Doc B (100x "index" + 10 fluff terms). Predict which document wins raw dot product vs. sublinear L2 Cosine.',
      `Raw TF-IDF Dot Product: Doc B explodes to 1*2.0 + 100*1.0 = ${DOC_B_RAW_DOT.toFixed(1)}, crushing focused Doc A (${DOC_A_RAW_DOT.toFixed(1)}) purely via repetition spam!`,
      `Sublinear TF (1 + log10 tf) dampens 100 -> ${DOC_B_TF_SUB_INDEX.toFixed(1)}, and L2 normalization divides by ||d_B||_2 = ${DOC_B_L2.toFixed(2)} (vs ||d_A||_2 = ${DOC_A_L2.toFixed(2)}).`,
      `Cosine Verdict: Doc A achieves ${DOC_A_COS.toFixed(3)} vs. Doc B's ${DOC_B_COS.toFixed(3)}—defeating both keyword stuffing and verbose document length bias!`,
    ],
    verdictDetail: `Raw dot favors spam Doc B (${DOC_B_RAW_DOT.toFixed(1)}), while sublinear L2 Cosine promotes focused Doc A (${DOC_A_COS.toFixed(3)} vs ${DOC_B_COS.toFixed(3)}).`,
  },
  'map-ndcg': {
    id: 'map-ndcg',
    shortLabel: '3. MAP & NDCG@4',
    title: 'Precision@4 Ties vs. Mean Average Precision (MAP) & Graded NDCG@4',
    modeBadge: 'Cranfield Eval · DCG / IDCG',
    predictionQuestion:
      'Ranker X returns grades [0, 1, 2, 3] and Ranker Y returns [3, 0, 2, 1] (3 total relevant docs). Both score Precision@4 = 0.750. How do MAP and NDCG@4 rank them?',
    options: [
      {
        id: 'y-wins-both-rank-metrics',
        label: `Ranker Y beats X on both AP (${MAP_Y.toFixed(3)} vs ${MAP_X.toFixed(3)}) and NDCG@4 (${NDCG_Y.toFixed(3)} vs ${NDCG_X.toFixed(3)})`,
      },
      {
        id: 'all-three-tie',
        label: 'MAP and NDCG@4 also tie because all 3 relevant docs appear inside the top-4 cutoff',
      },
      {
        id: 'map-ties-ndcg-separates',
        label: 'MAP ties at 0.750 (binary relevance), while only NDCG@4 separates X and Y',
      },
    ],
    truth: 'y-wins-both-rank-metrics',
    stepSummaries: [
      'Inspect Ranker X [0, 1, 2, 3] and Ranker Y [3, 0, 2, 1] against Ideal [3, 2, 1, 0]. Predict how Precision@4, Average Precision (AP), and NDCG@4 behave.',
      'Order-blind Precision@4 = 3/4 = 0.750 for BOTH rankers! It cannot distinguish burying rel=3 at rank 4 from placing it at rank 1.',
      `Binary AP averages Precision@k at each relevant hit: X = (1/2 + 2/3 + 3/4)/3 = ${MAP_X.toFixed(3)}, while Y = (1/1 + 2/3 + 3/4)/3 = ${MAP_Y.toFixed(3)}. Graded DCG@4 weights (2^rel - 1)/log2(i+1).`,
      `Verdict: Ranker Y leads on AP (+${(MAP_Y - MAP_X).toFixed(3)}) and surges on NDCG@4 (${NDCG_Y.toFixed(3)} vs ${NDCG_X.toFixed(3)}) because exponential gain rewards placing rel=3 at rank 1!`,
    ],
    verdictDetail: `Precision@4 ties (0.750), while AP (${MAP_Y.toFixed(3)} vs ${MAP_X.toFixed(3)}) and NDCG@4 (${NDCG_Y.toFixed(3)} vs ${NDCG_X.toFixed(3)}) reward top placement.`,
  },
  'unjudged-bpref': {
    id: 'unjudged-bpref',
    shortLabel: '4. Unjudged Pool & bpref',
    title: 'Incomplete Judgments Trap: Naive NDCG@4 vs. Binary Preference (bpref)',
    modeBadge: 'Eval Trap · Judged Pairs Only',
    predictionQuestion:
      'Old Ranker P outputs [D1(rel=1), N1(rel=0), N2(rel=0), D2(rel=2)]. New Ranker Z retrieves [Unjudged, Unjudged, D1(rel=1), D2(rel=2)]. How do naive NDCG@4 (unjudged=0) vs. bpref judge them?',
    options: [
      {
        id: 'ndcg-flips-bpref-rescues',
        label: `Naive NDCG@4 penalizes Z (${NDCG_NEW_Z.toFixed(3)} < ${NDCG_POOLED_P.toFixed(3)}); bpref scores Z = ${BPREF_Z.toFixed(3)} vs P = ${BPREF_P.toFixed(3)}`,
      },
      {
        id: 'both-favor-z',
        label: 'Both naive NDCG@4 and bpref rank Z higher because unjudged docs are ignored by NDCG',
      },
      {
        id: 'bpref-penalizes-z',
        label: 'bpref scores Z = 0.000 because unjudged docs count as judged non-relevant errors',
      },
    ],
    truth: 'ndcg-flips-bpref-rescues',
    stepSummaries: [
      'Old Ranker P participated in the Cranfield pooling pass; New Ranker Z surfaced two unjudged top-2 synonyms. Predict how naive NDCG@4 and bpref evaluate Z vs P.',
      `Naive NDCG@4 treats unjudged slots 1 and 2 as rel=0: Ranker Z drops to ${NDCG_NEW_Z.toFixed(3)}, losing to Ranker P (${NDCG_POOLED_P.toFixed(3)}) even though P put two known irrelevant docs above D2!`,
      'Binary Preference (bpref, Buckley & Voorhees 2004) ignores unjudged documents and measures the fraction of judged non-relevant docs ranked above each judged relevant doc.',
      `Verdict: In P, N1 & N2 sit above D2 (bpref = ${BPREF_P.toFixed(3)}); in Z, 0 judged non-relevant docs sit above D1 or D2 (bpref = ${BPREF_Z.toFixed(3)})—avoiding pooling bias until new judgments arrive!`,
    ],
    verdictDetail: `Naive NDCG@4 flips P > Z (${NDCG_POOLED_P.toFixed(3)} vs ${NDCG_NEW_Z.toFixed(3)}), whereas bpref measures judged pairs cleanly (Z=${BPREF_Z.toFixed(3)} vs P=${BPREF_P.toFixed(3)}).`,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Baseline Behavior',
  '3. Mechanism Trace',
  '4. Verdict & Exactness',
] as const;

export function BooleanTfidfEvalLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('postings-merge');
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
        '.bte-anim',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const chosenOptLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';

  // --- SVG 1: Postings Merge ---
  const renderPostingsMergeSvg = () => {
    const showNaive = step >= 1;
    const showOptimal = step >= 2;
    const showFinal = step >= 3;

    const renderPostingRow = (
      y: number,
      term: string,
      docs: readonly number[],
      accentColor: string,
      highlights: number[],
      skippedAfter?: number
    ) => (
      <g className="bte-anim">
        <text x="28" y={y + 18} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={accentColor}>
          {term} (df={docs.length})
        </text>
        {docs.map((docId, idx) => {
          const bx = 176 + idx * 72;
          const isMatch = highlights.includes(docId);
          const isSkippedTail = skippedAfter !== undefined && docId > skippedAfter;
          return (
            <g key={docId}>
              <rect
                x={bx}
                y={y}
                width="58"
                height="26"
                rx="5"
                fill={isMatch ? 'var(--ok-soft)' : isSkippedTail ? 'var(--bg-subtle)' : 'var(--bg-elevated)'}
                stroke={isMatch ? 'var(--ok)' : isSkippedTail ? 'var(--border)' : 'var(--border-strong)'}
                strokeWidth={isMatch ? 1.8 : 1.2}
                opacity={isSkippedTail ? 0.5 : 1}
              />
              <text
                x={bx + 29}
                y={y + 17}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={isMatch ? 'var(--ok)' : 'var(--text)'}
              >
                {docId}
              </text>
            </g>
          );
        })}
      </g>
    );

    return (
      <svg
        viewBox="0 0 840 330"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Sorted docID postings lists for rust, lucene, and skip comparing naive left-to-right intersection against ascending df order with skip pointers"
      >
        <rect x="12" y="10" width="816" height="310" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
          Sorted Postings Lists: Query = &quot;rust AND lucene AND skip&quot;
        </text>
        <text x="812" y="34" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill={showFinal ? 'var(--ok)' : 'var(--accent)'}>
          {showOptimal ? 'Optimal df order: 12 checks' : showNaive ? 'Naive order: 18 checks' : 'Step 0: Predict merge cost'}
        </text>

        {renderPostingRow(54, '"rust"', LIST_RUST, 'var(--warn)', showOptimal ? [5, 12] : showNaive ? [5, 12, 24] : [], showOptimal ? 12 : undefined)}
        {renderPostingRow(94, '"lucene"', LIST_LUCENE, 'var(--accent)', showOptimal ? [5, 12] : showNaive ? [5, 12, 24] : [], showOptimal ? 12 : undefined)}
        {renderPostingRow(134, '"skip"', LIST_SKIP, 'var(--ok)', showNaive || showOptimal ? [5, 12] : [])}

        {/* Skip pointer arc visual on rust when optimal shown */}
        {showOptimal && (
          <g className="bte-anim">
            <path
              d="M 205 54 Q 277 38 349 54"
              fill="none"
              stroke="var(--purple)"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <path
              d="M 349 54 Q 421 38 493 54"
              fill="none"
              stroke="var(--purple)"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <text x="760" y="71" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
              [17..30] skipped!
            </text>
          </g>
        )}

        {/* Comparison Cards Bottom */}
        <g className="bte-anim">
          <rect
            x="28"
            y="182"
            width="380"
            height="120"
            rx="8"
            fill={showNaive ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
            stroke={showNaive ? 'var(--warn)' : 'var(--border-strong)'}
            strokeWidth="1.5"
          />
          <text x="44" y="204" fontSize="10.8" fontWeight="700" fill="var(--warn)">
            Naive Left-to-Right: (rust AND lucene) AND skip
          </text>
          <text x="44" y="226" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {showNaive ? '1. rust(8) ∩ lucene(6) -> [5, 12, 24] (13 steps)' : '1. Intersect largest lists first (8 + 6)'}
          </text>
          <text x="44" y="246" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {showNaive ? '2. [5, 12, 24] ∩ skip(3) -> [5, 12] (+5 steps)' : '2. Build larger intermediate array'}
          </text>
          <text x="44" y="274" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            {showNaive ? 'Total: 18 pointer comparisons' : '[Step to trace naive merge]'}
          </text>
        </g>

        <g className="bte-anim">
          <rect
            x="432"
            y="182"
            width="380"
            height="120"
            rx="8"
            fill={showOptimal ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={showOptimal ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth="1.6"
          />
          <text x="448" y="204" fontSize="10.8" fontWeight="700" fill="var(--ok)">
            Optimal Ascending df: (skip AND lucene) AND rust
          </text>
          <text x="448" y="226" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {showOptimal ? '1. skip(3) ∩ lucene(6) -> [5, 12] (7 steps)' : '1. Start with rarest term: df("skip") = 3'}
          </text>
          <text x="448" y="246" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {showOptimal ? '2. [5, 12] ∩ rust(8) + skips -> [5, 12] (+5 steps)' : '2. Halts once smallest list hits end'}
          </text>
          <text x="448" y="274" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {showOptimal ? 'Total: 12 checks (-33% here, 100x+ at scale!)' : '[Step to trace ascending df + skips]'}
          </text>
        </g>
      </svg>
    );
  };

  // --- SVG 2: TF-IDF & L2 Cosine ---
  const renderTfidfCosineSvg = () => {
    const showRaw = step >= 1;
    const showNorm = step >= 2;
    const showFinal = step >= 3;

    return (
      <svg
        viewBox="0 0 840 330"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Comparison of raw TF-IDF dot product against sublinear L2 normalized Cosine Similarity for Doc A and keyword-stuffed Doc B"
      >
        <rect x="12" y="10" width="816" height="310" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
          Query: &quot;vector index&quot; · N = 1,000 · idf(vector) = 2.00 · idf(index) = 1.00
        </text>
        <text x="812" y="34" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--accent)">
          q̂ = [{Q_HAT[0].toFixed(3)}, {Q_HAT[1].toFixed(3)}]
        </text>

        {/* Doc A Card */}
        <g className="bte-anim">
          <rect
            x="28"
            y="54"
            width="380"
            height="208"
            rx="8"
            fill={showFinal ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={showFinal ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={showFinal ? 1.8 : 1.4}
          />
          <text x="44" y="78" fontSize="11.2" fontWeight="700" fill={showFinal ? 'var(--ok)' : 'var(--text)'}>
            Doc A: Focused Note (0 extra fluff terms)
          </text>
          <text x="44" y="100" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            tf(vector) = 1   |   tf(index) = 1
          </text>
          <rect x="44" y="114" width="348" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="56" y="133" fontSize="9.8" fontFamily="var(--font-mono)" fill={showRaw ? 'var(--warn)' : 'var(--text-muted)'}>
            {showRaw ? `Raw TF-IDF Dot = 1(2.0) + 1(1.0) = ${DOC_A_RAW_DOT.toFixed(1)}` : 'Raw TF-IDF Dot = ?'}
          </text>
          <text x="56" y="150" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {showRaw ? 'Loses 34x to Doc B on raw counts' : 'No dampening or length penalty'}
          </text>

          <rect x="44" y="170" width="348" height="74" rx="6" fill="var(--bg-elevated)" stroke={showNorm ? 'var(--ok)' : 'var(--border)'} />
          <text x="56" y="191" fontSize="9.8" fontFamily="var(--font-mono)" fill={showNorm ? 'var(--text)' : 'var(--text-muted)'}>
            {showNorm ? `Sublinear wf = [1.0, 1.0], ||d_A||_2 = ${DOC_A_L2.toFixed(3)}` : 'Sublinear L2 Norm = ?'}
          </text>
          <text x="56" y="210" fontSize="9.8" fontFamily="var(--font-mono)" fill={showNorm ? 'var(--text-secondary)' : 'var(--text-muted)'}>
            {showNorm ? 'd̂_A = [0.707, 0.707]' : 'Wait for Step 3'}
          </text>
          <text x="56" y="232" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={showNorm ? 'var(--ok)' : 'var(--text-muted)'}>
            {showNorm ? `Cosine(q, A) = ${DOC_A_COS.toFixed(3)} (WINNER)` : '[Compute L2 Cosine]'}
          </text>
        </g>

        {/* Doc B Card */}
        <g className="bte-anim">
          <rect
            x="432"
            y="54"
            width="380"
            height="208"
            rx="8"
            fill={showRaw && !showNorm ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={showRaw && !showNorm ? 'var(--danger)' : 'var(--border-strong)'}
            strokeWidth="1.4"
          />
          <text x="448" y="78" fontSize="11.2" fontWeight="700" fill="var(--text)">
            Doc B: Verbose Log (100x &quot;index&quot; + 10 fluff terms)
          </text>
          <text x="448" y="100" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            tf(vector) = 1   |   tf(index) = 100   |   +10 fluff (tf=1)
          </text>
          <rect x="448" y="114" width="348" height="44" rx="6" fill="var(--bg-elevated)" stroke={showRaw ? 'var(--danger)' : 'var(--border)'} />
          <text x="460" y="133" fontSize="9.8" fontFamily="var(--font-mono)" fill={showRaw ? 'var(--danger)' : 'var(--text-muted)'}>
            {showRaw ? `Raw TF-IDF Dot = 1(2.0) + 100(1.0) = ${DOC_B_RAW_DOT.toFixed(1)} (SPAM!)` : 'Raw TF-IDF Dot = ?'}
          </text>
          <text x="460" y="150" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {showRaw ? 'Linear tf lets keyword stuffing hijack rank #1' : '100x repetition multiplies score 100x'}
          </text>

          <rect x="448" y="170" width="348" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="460" y="191" fontSize="9.8" fontFamily="var(--font-mono)" fill={showNorm ? 'var(--text)' : 'var(--text-muted)'}>
            {showNorm ? `wf(index) = 1+log10(100) = 3.0, ||d_B||_2 = ${DOC_B_L2.toFixed(3)}` : 'Sublinear L2 Norm = ?'}
          </text>
          <text x="460" y="210" fontSize="9.8" fontFamily="var(--font-mono)" fill={showNorm ? 'var(--text-secondary)' : 'var(--text-muted)'}>
            {showNorm ? 'd̂_B = [0.224, 0.671, ...]' : 'Wait for Step 3'}
          </text>
          <text x="460" y="232" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={showNorm ? 'var(--warn)' : 'var(--text-muted)'}>
            {showNorm ? `Cosine(q, B) = ${DOC_B_COS.toFixed(3)} (Demoted)` : '[Compute L2 Cosine]'}
          </text>
        </g>

        <rect x="28" y="274" width="784" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="294" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showFinal ? 'var(--ok)' : 'var(--text-muted)'}>
          {showFinal
            ? `Sublinear 1+log10(tf) + L2 Normalization flips Doc B (${DOC_B_COS.toFixed(3)}) below Doc A (${DOC_A_COS.toFixed(3)})`
            : 'SMART ltc.lnc: Logarithmic TF + IDF on query + L2 Cosine length normalization'}
        </text>
      </svg>
    );
  };

  // --- SVG 3: MAP & NDCG@4 ---
  const renderMapNdcgSvg = () => {
    const showPrec = step >= 1;
    const showMetrics = step >= 2;
    const showFinal = step >= 3;

    const renderRankerCard = (
      x: number,
      title: string,
      rels: number[],
      mapVal: number,
      dcg: number,
      ndcg: number,
      isWinner: boolean
    ) => (
      <g className="bte-anim">
        <rect
          x={x}
          y="54"
          width="380"
          height="210"
          rx="8"
          fill={showFinal && isWinner ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
          stroke={showFinal && isWinner ? 'var(--ok)' : 'var(--border-strong)'}
          strokeWidth={showFinal && isWinner ? 1.8 : 1.3}
        />
        <text x={x + 14} y="76" fontSize="11" fontWeight="700" fill={showFinal && isWinner ? 'var(--ok)' : 'var(--text)'}>
          {title}
        </text>

        {rels.map((rel, idx) => {
          const rank = idx + 1;
          const ry = 88 + idx * 30;
          const gain = Math.pow(2, rel) - 1;
          const disc = Math.log2(rank + 1);
          const contrib = gain / disc;
          return (
            <g key={rank}>
              <rect
                x={x + 14}
                y={ry}
                width="352"
                height="24"
                rx="5"
                fill="var(--bg-elevated)"
                stroke={rel === 3 ? 'var(--ok)' : rel === 0 ? 'var(--danger-border)' : 'var(--border)'}
              />
              <text x={x + 24} y={ry + 16} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Rank {rank}: rel={rel}
              </text>
              <text x={x + 354} y={ry + 16} textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showMetrics
                  ? `gain ${gain} / log2(${rank + 1})=${disc.toFixed(2)} -> +${contrib.toFixed(3)}`
                  : `binary: ${rel > 0 ? 'Relevant' : 'Non-rel'}`}
              </text>
            </g>
          );
        })}

        <text x={x + 14} y="226" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {showPrec ? `Precision@4 = 0.750   |   AP = ${showMetrics ? mapVal.toFixed(3) : '?'}` : 'Precision@4 = 3/4 = 0.750'}
        </text>
        <text
          x={x + 14}
          y="248"
          fontSize="10.6"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={showMetrics ? (isWinner ? 'var(--ok)' : 'var(--warn)') : 'var(--text-muted)'}
        >
          {showMetrics ? `DCG@4 = ${dcg.toFixed(3)}   ->   NDCG@4 = ${ndcg.toFixed(3)}` : '[Compute AP & NDCG@4]'}
        </text>
      </g>
    );

    return (
      <svg
        viewBox="0 0 840 330"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Precision@4 tie versus AP and NDCG@4 separation between Ranker X and Ranker Y"
      >
        <rect x="12" y="10" width="816" height="310" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
          Cranfield Rank Sensitivity: Ideal [3, 2, 1, 0] -&gt; IDCG@4 = {IDCG_4.toFixed(3)}
        </text>

        {renderRankerCard(28, 'Ranker X: Buries Best Doc [0, 1, 2, 3]', RANKER_X_RELS, MAP_X, DCG_X, NDCG_X, false)}
        {renderRankerCard(432, 'Ranker Y: Best Doc at #1 [3, 0, 2, 1]', RANKER_Y_RELS, MAP_Y, DCG_Y, NDCG_Y, true)}

        <rect x="28" y="274" width="784" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="294" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showFinal ? 'var(--ok)' : 'var(--text-muted)'}>
          {showFinal
            ? `Precision@4 ties (0.750); AP (+${(MAP_Y - MAP_X).toFixed(3)}) and NDCG@4 (+${(NDCG_Y - NDCG_X).toFixed(3)}) capture rank order`
            : 'Normalized Discounted Cumulative Gain (NDCG@K) = DCG@K / IDCG@K'}
        </text>
      </svg>
    );
  };

  // --- SVG 4: Unjudged Pool & bpref ---
  const renderUnjudgedBprefSvg = () => {
    const showNaive = step >= 1;
    const showBpref = step >= 2;
    const showFinal = step >= 3;

    const renderList = (
      x: number,
      title: string,
      items: { slot: string; label: string; tone: 'ok' | 'danger' | 'warn' }[],
      naiveText: string,
      bprefText: string,
      isBetter: boolean
    ) => (
      <g className="bte-anim">
        <rect
          x={x}
          y="54"
          width="380"
          height="210"
          rx="8"
          fill={showFinal && isBetter ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
          stroke={showFinal && isBetter ? 'var(--ok)' : 'var(--border-strong)'}
          strokeWidth={showFinal && isBetter ? 1.8 : 1.3}
        />
        <text x={x + 14} y="76" fontSize="11" fontWeight="700" fill={showFinal && isBetter ? 'var(--ok)' : 'var(--text)'}>
          {title}
        </text>
        {items.map((it, idx) => {
          const ry = 88 + idx * 30;
          const strokeCol =
            it.tone === 'ok' ? 'var(--ok)' : it.tone === 'danger' ? 'var(--danger-border)' : 'var(--warn)';
          return (
            <g key={it.slot}>
              <rect x={x + 14} y={ry} width="352" height="24" rx="5" fill="var(--bg-elevated)" stroke={strokeCol} />
              <text x={x + 24} y={ry + 16} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {it.slot}
              </text>
              <text x={x + 354} y={ry + 16} textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill={strokeCol}>
                {it.label}
              </text>
            </g>
          );
        })}
        <text x={x + 14} y="226" fontSize="9.8" fontFamily="var(--font-mono)" fill={showNaive ? 'var(--warn)' : 'var(--text-muted)'}>
          {showNaive ? naiveText : 'Naive NDCG@4 (unjudged = 0): ?'}
        </text>
        <text
          x={x + 14}
          y="248"
          fontSize="10.6"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={showBpref ? (isBetter ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
        >
          {showBpref ? bprefText : '[Compute bpref over judged pairs]'}
        </text>
      </g>
    );

    return (
      <svg
        viewBox="0 0 840 330"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Comparison of naive NDCG@4 penalizing unjudged documents versus bpref evaluating strictly over judged relevant and non-relevant pairs"
      >
        <rect x="12" y="10" width="816" height="310" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
          Incomplete qrels Pool (|R|=2: D1, D2; |N|=2: N1, N2) -&gt; Unjudged Synonym Bias
        </text>

        {renderList(
          28,
          'Old Pooled Ranker P',
          [
            { slot: 'Rank 1: D1', label: 'Judged rel=1', tone: 'ok' },
            { slot: 'Rank 2: N1', label: 'Judged rel=0 (bad)', tone: 'danger' },
            { slot: 'Rank 3: N2', label: 'Judged rel=0 (bad)', tone: 'danger' },
            { slot: 'Rank 4: D2', label: 'Judged rel=2', tone: 'ok' },
          ],
          `Naive NDCG@4 = ${NDCG_POOLED_P.toFixed(3)} (falsely wins!)`,
          `bpref(P) = (1.0 + 0.0) / 2 = ${BPREF_P.toFixed(3)}`,
          false
        )}

        {renderList(
          432,
          'New Unpooled Ranker Z',
          [
            { slot: 'Rank 1: U1', label: 'UNJUDGED (new hit)', tone: 'warn' },
            { slot: 'Rank 2: U2', label: 'UNJUDGED (new hit)', tone: 'warn' },
            { slot: 'Rank 3: D1', label: 'Judged rel=1', tone: 'ok' },
            { slot: 'Rank 4: D2', label: 'Judged rel=2', tone: 'ok' },
          ],
          `Naive NDCG@4 = ${NDCG_NEW_Z.toFixed(3)} (penalized!)`,
          `bpref(Z) = (1.0 + 1.0) / 2 = ${BPREF_Z.toFixed(3)} (WINNER)`,
          true
        )}

        <rect x="28" y="274" width="784" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="294" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showFinal ? 'var(--ok)' : 'var(--text-muted)'}>
          {showFinal
            ? 'bpref ignores unjudged U1/U2 and penalizes P for placing N1, N2 above D2!'
            : 'Binary Preference (bpref): robust when new rankers surface unpooled documents'}
        </text>
      </svg>
    );
  };

  const renderSvgStage = () => {
    if (presetId === 'postings-merge') return renderPostingsMergeSvg();
    if (presetId === 'tfidf-cosine') return renderTfidfCosineSvg();
    if (presetId === 'map-ndcg') return renderMapNdcgSvg();
    return renderUnjudgedBprefSvg();
  };

  return (
    <CustomLab
      title="Interactive Lab: Boolean Postings Merge, TF-IDF Cosine & NDCG@K / bpref"
      badge="Foundations · POE"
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

        <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
          {renderSvgStage()}
        </div>

        <div className={`lab-banner ${showVerdict ? 'lab-banner--ok' : ''}`} style={{ fontSize: '0.84rem' }}>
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
