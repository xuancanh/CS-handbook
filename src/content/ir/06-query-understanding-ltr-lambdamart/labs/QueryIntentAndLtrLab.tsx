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

type PresetId = 'symspell-deletes' | 'trie-autocomplete' | 'lambdamart-ndcg' | 'cascade-sla-circuit';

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

// --- Exact Precomputed Math for Preset 1: SymSpell Deletes ---
const SYM_QUERY = 'kubernets'; // length 9
const SYM_DICT_WORD = 'kubernetes'; // length 10, Damerau-Levenshtein d = 1
const SYM_Q_DEL0 = 1;
const SYM_Q_DEL1 = 9; // C(9, 1)
const SYM_Q_DEL2 = 36; // C(9, 2)
const SYM_Q_TOTAL_PROBES = SYM_Q_DEL0 + SYM_Q_DEL1 + SYM_Q_DEL2; // 46
const NORVIG_D1 = 54 * 9 + 25; // 511
const NORVIG_D2_APPROX = 130000;

// --- Exact Precomputed Math for Preset 2: Weighted Prefix Trie Decay ---
const TRIE_HALF_LIFE_DAYS = 7;
const TRIE_ELAPSED_DAYS = 21;
const TRIE_DECAY_FACTOR = Math.pow(2, -TRIE_ELAPSED_DAYS / TRIE_HALF_LIFE_DAYS); // 0.125
const PYTHONIC_RAW = 180;
const PYTHONIC_DECAYED = PYTHONIC_RAW * TRIE_DECAY_FACTOR; // 22.5
const PYTYPED_SURGE = 400;

// --- Exact Precomputed Math for Preset 3: LambdaMART |Delta NDCG| ---
const gain = (y: number) => Math.pow(2, y) - 1;
const discount = (rank1Based: number) => 1 / Math.log2(rank1Based + 1);
const computeDcg = (labels: readonly number[]) =>
  labels.reduce((acc, y, idx) => acc + gain(y) * discount(idx + 1), 0);

const IDEAL_LABELS = [3, 2, 0] as const;
const CURR_LABELS = [0, 2, 3] as const;
const SWAP_HIGH_LOW = [3, 2, 0] as const;
const SWAP_MID_LOW = [2, 0, 3] as const;

const IDCG_3 = computeDcg(IDEAL_LABELS); // 8.89279
const CURR_DCG_3 = computeDcg(CURR_LABELS); // 5.39279
const CURR_NDCG_3 = CURR_DCG_3 / IDCG_3; // 0.60642
const DELTA_NDCG_HIGH_LOW = (computeDcg(SWAP_HIGH_LOW) - CURR_DCG_3) / IDCG_3; // 0.39358
const DELTA_NDCG_MID_LOW = (computeDcg(SWAP_MID_LOW) - CURR_DCG_3) / IDCG_3; // 0.12451
const GRADIENT_RATIO = DELTA_NDCG_HIGH_LOW / DELTA_NDCG_MID_LOW; // 3.161x

// --- Exact Precomputed Math for Preset 4: Multi-Stage Cascade SLA ---
const SLA_BUDGET_MS = 80;
const QU_MS = 5;
const L0_MS = 14; // BM25 + HNSW ANN scatter/gather (1,000 candidates)
const L1_MS = 16; // LambdaMART GBDT (1,000 -> 100 candidates)
const L2_NORMAL_MS = 36; // Cross-Encoder GPU (top 20 candidates)
const L2_SPIKE_MS = 118; // GPU queue overload
const NORMAL_TOTAL_MS = QU_MS + L0_MS + L1_MS + L2_NORMAL_MS; // 71 ms
const SPIKE_TOTAL_MS = QU_MS + L0_MS + L1_MS + L2_SPIKE_MS; // 153 ms
const CIRCUIT_TOTAL_MS = QU_MS + L0_MS + L1_MS; // 35 ms (graceful L2 skip)

const PRESETS: Record<PresetId, LabPreset> = {
  'symspell-deletes': {
    id: 'symspell-deletes',
    shortLabel: '1. SymSpell Edits',
    title: 'Symmetric Delete Spelling Correction (SymSpell) vs. Alphabet Expansion',
    modeBadge: 'Edit Distance d <= 2 · Hash Probes',
    predictionQuestion:
      'For misspelled query "kubernets" (length 9) against a 500,000-term dictionary containing "kubernetes", how many hash probes does SymSpell execute at edit distance d <= 2?',
    options: [
      {
        id: 'deletes-only',
        label: '46 deletes-only probes (1 + 9 + 36) hit "kubernetes" in O(1), vs. >130,000 alphabet edits',
      },
      {
        id: 'full-edits',
        label: 'SymSpell expands all 26-letter insertions, swaps, and replacements online (>130,000 probes)',
      },
      {
        id: 'linear-scan',
        label: 'SymSpell must run dynamic-programming Levenshtein scans across all 500,000 terms',
      },
    ],
    truth: 'deletes-only',
    stepSummaries: [
      'Inspect query "kubernets" (length 9). Both SymSpell and Peter Norvig\'s Noisy Channel rank candidates by P(w) P(q|w), but candidate generation differs by orders of magnitude.',
      `Index-time symmetry: "kubernetes" stores 1-deletes & 2-deletes (56 keys total), including key "kubernets". Query "kubernets" generates ONLY deletes: ${SYM_Q_DEL0} (0-del) + ${SYM_Q_DEL1} (1-del) + ${SYM_Q_DEL2} (2-del) = ${SYM_Q_TOTAL_PROBES} probes.`,
      `Probe 1 ("kubernets") hits bucket -> ["kubernetes"] immediately! Norvig alphabet expansion would test ${NORVIG_D1} (1-edit) + ~${NORVIG_D2_APPROX.toLocaleString()} (2-edit) strings—${Math.round(NORVIG_D2_APPROX / SYM_Q_TOTAL_PROBES)}x more probes.`,
      `Verify Damerau-Levenshtein d("kubernets", "kubernetes") = 1 (single deletion) and score via Noisy Channel P(w)P(q|w): common term "kubernetes" wins cleanly in ${SYM_Q_TOTAL_PROBES} O(1) lookups.`,
    ],
    verdictDetail: `SymSpell uses ${SYM_Q_TOTAL_PROBES} deletes-only probes (vs. >${NORVIG_D2_APPROX.toLocaleString()} Norvig alphabet edits) and verifies d=1 via Noisy Channel P(w)P(q|w).`,
  },
  'trie-autocomplete': {
    id: 'trie-autocomplete',
    shortLabel: '2. Prefix Trie Top-K',
    title: 'Weighted Prefix Trie Top-K Cache & Exponential Popularity Decay',
    modeBadge: '<50 ms p99 Autocomplete · O(|p|)',
    predictionQuestion:
      'A user types prefix "pyt" (|p|=3). How does a Weighted Prefix Trie return top-3 completions within a 50 ms 99th-percentile (p99) budget, and what happens to stale "pythonic" (180 clicks, 21 days old, half-life 7 days) vs. surging "pytyped" (400)?',
    options: [
      {
        id: 'precomputed-topk',
        label: '3 pointer hops read cached top-K in O(|p|); decay drops pythonic to 22.5 so pytyped (400) enters #3',
      },
      {
        id: 'dfs-runtime',
        label: 'Keystroke triggers a full Depth-First Search over all leaves under "pyt" on every request',
      },
      {
        id: 'no-decay',
        label: 'Prefix Tries use unweighted cumulative counts so stale "pythonic" stays locked at #3 forever',
      },
    ],
    truth: 'precomputed-topk',
    stepSummaries: [
      'Inspect the Weighted Prefix Trie for prefix "pyt". Storing counts only at leaves forces an expensive O(subtree) scan on short 1-to-3 character prefixes.',
      'Step down 3 edges (root -> p -> y -> t): node "pyt" materializes its top-K=3 array directly in Random-Access Memory (RAM), giving strict O(|p|) = 3 pointer hops (<2 ms server latency).',
      `Apply 7-day half-life decay after 21 days (2^-3 = ${TRIE_DECAY_FACTOR}): "pythonic" falls from ${PYTHONIC_RAW} to ${PYTHONIC_DECAYED.toFixed(1)}, while surging "pytyped" arrives with ${PYTYPED_SURGE.toFixed(0)}.`,
      `Nearline aggregator re-sorts node "pyt": #1 "python" (920), #2 "pytorch" (640), #3 "pytyped" (400) replaces stale "pythonic" (${PYTHONIC_DECAYED.toFixed(1)})—zero online DFS!`,
    ],
    verdictDetail: `Materialized node top-K yields O(|p|)=3 hops; 21-day decay (2^-3 = 0.125) drops pythonic to ${PYTHONIC_DECAYED.toFixed(1)} so pytyped (${PYTYPED_SURGE}) takes rank #3.`,
  },
  'lambdamart-ndcg': {
    id: 'lambdamart-ndcg',
    shortLabel: '3. LambdaMART |ΔNDCG|',
    title: 'LambdaMART Pairwise Gradients Weighted by |ΔNDCG| vs. Unweighted RankNet',
    modeBadge: 'Listwise LTR · |ΔNDCG| Scaling',
    predictionQuestion:
      'Ranked list is [D_low (y=0, pos 1), D_mid (y=2, pos 2), D_high (y=3, pos 3)]. Why does LambdaMART pull D_high (y=3) up toward pos 1 much more aggressively than D_mid (y=2)?',
    options: [
      {
        id: 'delta-ndcg-scales',
        label: '|ΔNDCG| scales pair gradients: swapping (y=3@3, y=0@1) gives |ΔNDCG|=0.394 vs. 0.125 for (y=2@2, y=0@1)',
      },
      {
        id: 'pointwise-mse',
        label: 'LambdaMART minimizes pointwise Mean Squared Error (MSE) without comparing document pairs',
      },
      {
        id: 'uniform-ranknet',
        label: 'LambdaMART assigns identical gradient magnitude to every inverted pair regardless of rank or gain',
      },
    ],
    truth: 'delta-ndcg-scales',
    stepSummaries: [
      `Current order [y=0, y=2, y=3] has DCG@3 = ${CURR_DCG_3.toFixed(3)} vs. IDCG@3 = ${IDCG_3.toFixed(3)} (NDCG@3 = ${CURR_NDCG_3.toFixed(3)}). Predict how LambdaMART prioritizes the two swaps.`,
      'Unweighted RankNet computes logistic pair error sigma(s_j - s_i) without knowing rank positions or exponential gains (2^y - 1), giving nearly flat priority across pairs.',
      `LambdaMART multiplies each pair lambda by |ΔNDCG_ij|: swapping (y=3@pos3, y=0@pos1) yields |ΔNDCG| = ${DELTA_NDCG_HIGH_LOW.toFixed(3)}, whereas (y=2@pos2, y=0@pos1) yields ${DELTA_NDCG_MID_LOW.toFixed(3)}.`,
      `D_high receives a ${GRADIENT_RATIO.toFixed(2)}x stronger pseudo-gradient than D_mid! Gradient Boosted Decision Trees (GBDT) fit this non-differentiable NDCG objective directly.`,
    ],
    verdictDetail: `|ΔNDCG(D_high, D_low)| = ${DELTA_NDCG_HIGH_LOW.toFixed(3)} is ${GRADIENT_RATIO.toFixed(2)}x larger than |ΔNDCG(D_mid, D_low)| = ${DELTA_NDCG_MID_LOW.toFixed(3)}.`,
  },
  'cascade-sla-circuit': {
    id: 'cascade-sla-circuit',
    shortLabel: '4. L0/L1/L2 SLA Cutoff',
    title: 'Multi-Stage Retrieval Funnel & Deadline-Aware L2 Cross-Encoder Circuit Breaker',
    modeBadge: '80 ms p99 SLA · Graceful Degradation',
    predictionQuestion:
      'Normal L0+L1+L2 cascade finishes in 71 ms (80 ms SLA). During a traffic surge, L2 Cross-Encoder GPU inference spikes from 36 ms to 118 ms. How does a deadline-aware circuit breaker keep p99 <= 80 ms?',
    options: [
      {
        id: 'l2-circuit-break',
        label: 'Detect <25 ms remaining RPC deadline / open breaker -> skip L2 and serve L1 LambdaMART top-20 in 35 ms',
      },
      {
        id: 'skip-l0-l1',
        label: 'Disable L0 BM25+ANN and L1 LambdaMART so the Cross-Encoder scores 10M documents directly',
      },
      {
        id: 'retry-l2',
        label: 'Retry failed or slow L2 Cross-Encoder Remote Procedure Calls (RPC) 3 times synchronously',
      },
    ],
    truth: 'l2-circuit-break',
    stepSummaries: [
      `Baseline pipeline: Query Understanding (${QU_MS} ms) + L0 Scatter/Gather (${L0_MS} ms) + L1 LambdaMART (${L1_MS} ms) + L2 Cross-Encoder (${L2_NORMAL_MS} ms) = ${NORMAL_TOTAL_MS} ms <= ${SLA_BUDGET_MS} ms SLA.`,
      `Load spike: L2 Cross-Encoder GPU batch queue swells to ${L2_SPIKE_MS} ms! End-to-end latency jumps to ${SPIKE_TOTAL_MS} ms, breaching the ${SLA_BUDGET_MS} ms SLA by ${SPIKE_TOTAL_MS - SLA_BUDGET_MS} ms.`,
      `Circuit breaker checks remaining RPC deadline after L1 (${SLA_BUDGET_MS - CIRCUIT_TOTAL_MS} ms left vs. ${L2_SPIKE_MS} ms predicted L2 p99) and trips open-circuit fast-path.`,
      `Graceful degradation serves L1 LambdaMART's calibrated top-20 in ${CIRCUIT_TOTAL_MS} ms (${SLA_BUDGET_MS - CIRCUIT_TOTAL_MS} ms headroom)—preserving availability with minor NDCG drop.`,
    ],
    verdictDetail: `L2 GPU spike (${SPIKE_TOTAL_MS} ms) breaches 80 ms SLA; tripping L2 circuit breaker serves calibrated L1 LambdaMART results in ${CIRCUIT_TOTAL_MS} ms.`,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Mechanism Trace',
  '3. Stress / Compute',
  '4. Verdict & Sizing',
] as const;

export function QueryIntentAndLtrLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('symspell-deletes');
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
        '.qil-anim',
        { opacity: 0.58, scale: 0.975 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const chosenOptLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';
  const bannerClass = !showVerdict ? '' : 'lab-banner--ok';

  // --- SVG 1: SymSpell Deletes vs Norvig Alphabet Edits ---
  const renderSymSpellSvg = () => {
    const s1 = step >= 1;
    const s2 = step >= 2;
    const s3 = step >= 3;
    const sampleDeletes = ['kubernets (0-del)', 'kuberets (1-del)', 'ubernets (1-del)', '... +43 more'];

    return (
      <svg
        viewBox="0 0 840 315"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="SymSpell deletes-only candidate lookup generating 46 probes versus Norvig 130,000 alphabet edit probes"
      >
        <defs>
          <marker id="qil-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
          <marker id="qil-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        <rect x="12" y="10" width="816" height="295" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
          SymSpell (Deletes-Only Index) vs. Brute-Force Alphabet Expansion (max d = 2)
        </text>
        <text x="812" y="34" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--accent)'}>
          {s3 ? 'd=1 Verified · kubernetes Wins' : s2 ? '46 Probes vs 130k!' : s1 ? 'Query: 46 Deletes' : 'Step 0: Predict'}
        </text>

        {/* Left Panel: Query Expansion */}
        <g className="qil-anim">
          <rect x="28" y="50" width="360" height="195" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="44" y="72" fontSize="10.6" fontWeight="700" fill="var(--accent)">
            Query: &quot;{SYM_QUERY}&quot; (len = 9)
          </text>

          <rect x="44" y="84" width="328" height="68" rx="6" fill={s1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={s1 ? 'var(--ok)' : 'var(--border)'} />
          <text x="56" y="102" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            SymSpell Deletes-Only: 1 + 9 + 36 = 46 probes
          </text>
          {sampleDeletes.map((d, i) => (
            <text
              key={d}
              x={i % 2 === 0 ? 56 : 210}
              y={i < 2 ? 121 : 139}
              fontSize="9.2"
              fontFamily="var(--font-mono)"
              fill="var(--text-secondary)"
            >
              {d}
            </text>
          ))}

          <rect x="44" y="164" width="328" height="66" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x="56" y="183" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            Norvig Full Edits (26-letter alphabet):
          </text>
          <text x="56" y="201" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            d=1: {NORVIG_D1} strings · d=2: ~{NORVIG_D2_APPROX.toLocaleString()} strings
          </text>
          <text x="56" y="218" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
            2,800x more hash lookups on long queries!
          </text>
        </g>

        {/* Arrow */}
        <line x1="392" y1="120" x2="444" y2="120" stroke={s2 ? 'var(--ok)' : 'var(--accent)'} strokeWidth="2" markerEnd={s2 ? 'url(#qil-arr-ok)' : 'url(#qil-arr-acc)'} />
        <text x="418" y="108" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={s2 ? 'var(--ok)' : 'var(--text-muted)'}>
          O(1)
        </text>

        {/* Right Panel: Precomputed Dictionary Delete Table */}
        <g className="qil-anim">
          <rect x="450" y="50" width="362" height="195" rx="8" fill="var(--bg-subtle)" stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
          <text x="466" y="72" fontSize="10.6" fontWeight="700" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
            Precomputed Delete Index (500k terms)
          </text>

          <rect x="466" y="84" width="330" height="58" rx="6" fill={s2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={s2 ? 'var(--ok)' : 'var(--border)'} />
          <text x="478" y="103" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            Key: &quot;kubernets&quot; -&gt; [&quot;{SYM_DICT_WORD}&quot;]
          </text>
          <text x="478" y="121" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {s2 ? 'HIT on 0-delete probe! (index stored 1-del of kubernetes)' : 'Waiting for hash probe...'}
          </text>

          <rect x="466" y="154" width="330" height="76" rx="6" fill="var(--bg-elevated)" stroke={s3 ? 'var(--ok)' : 'var(--border)'} />
          <text x="478" y="173" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--text)'}>
            Noisy Channel Rank: argmax_w P(w) P(q|w)
          </text>
          <text x="478" y="193" fontSize="9.2" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--text-muted)'}>
            {s3 ? '1. "kubernetes": d=1, P(w)=4.2e-4 -> WINNER' : '1. "kubernetes": pending verification...'}
          </text>
          <text x="478" y="212" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {s3 ? '2. "kubernet": d=1, P(w)=1.1e-8 (40,000x rarer)' : '2. Rare terms filtered by corpus prior P(w)'}
          </text>
        </g>

        <rect x="28" y="257" width="784" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="279" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
          {s3
            ? 'SymSpell trades offline index RAM (~56 keys/word) for 2,800x fewer runtime probes (<1 ms p99)!'
            : 'Key Insight: d(query, dict) <= 2 holds iff query_deletes(<=2) intersects dict_deletes(<=2).'}
        </text>
      </svg>
    );
  };

  // --- SVG 2: Weighted Prefix Trie Top-K & Time Decay ---
  const renderTrieSvg = () => {
    const s1 = step >= 1;
    const s2 = step >= 2;
    const s3 = step >= 3;

    const trieNodes = [
      { label: 'root', x: 52, y: 142 },
      { label: 'p', x: 144, y: 142 },
      { label: 'y', x: 236, y: 142 },
      { label: 't', x: 328, y: 142 },
    ];

    const topKRows = s3
      ? [
          { rank: '#1', term: 'python', score: '920.0', tone: 'var(--ok)' },
          { rank: '#2', term: 'pytorch', score: '640.0', tone: 'var(--ok)' },
          { rank: '#3', term: 'pytyped (NEW)', score: '400.0', tone: 'var(--accent)' },
        ]
      : [
          { rank: '#1', term: 'python', score: '920.0', tone: 'var(--text)' },
          { rank: '#2', term: 'pytorch', score: '640.0', tone: 'var(--text)' },
          {
            rank: '#3',
            term: s2 ? 'pythonic (decayed)' : 'pythonic',
            score: s2 ? '22.5' : '180.0',
            tone: s2 ? 'var(--danger)' : 'var(--text)',
          },
        ];

    return (
      <svg
        viewBox="0 0 840 315"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Weighted Prefix Trie O(|p|) lookup for prefix pyt with top-3 materialized cache and 7-day exponential decay"
      >
        <defs>
          <marker id="qil-arr-trie" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        <rect x="12" y="10" width="816" height="295" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
          Weighted Prefix Trie: O(|p|) Top-K Materialized Node Cache + Exponential Decay (H = 7d)
        </text>
        <text x="812" y="34" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--accent)'}>
          {s3 ? 'Cache Refreshed · <2 ms Server p99' : s2 ? '21d Decay: 180 -> 22.5' : s1 ? '3 Hops -> Node "pyt"' : 'Step 0: Predict'}
        </text>

        {/* Left: Prefix Trie Path */}
        <g className="qil-anim">
          <rect x="28" y="50" width="376" height="195" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="44" y="72" fontSize="10.6" fontWeight="700" fill="var(--accent)">
            Keystroke Prefix Traversal: &quot;pyt&quot; (|p| = 3 hops)
          </text>

          {trieNodes.map((n, idx) => {
            const active = s1 && idx <= 3;
            const isTarget = idx === 3;
            return (
              <g key={n.label}>
                {idx < trieNodes.length - 1 && (
                  <line
                    x1={n.x + 26}
                    y1={n.y}
                    x2={trieNodes[idx + 1].x - 28}
                    y2={trieNodes[idx + 1].y}
                    stroke={s1 ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth="2"
                    markerEnd="url(#qil-arr-trie)"
                  />
                )}
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="24"
                  fill={isTarget && s1 ? 'var(--ok-soft)' : active ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
                  stroke={isTarget && s1 ? 'var(--ok)' : active ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={isTarget && s1 ? 2.2 : 1.5}
                />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {n.label}
                </text>
              </g>
            );
          })}

          <rect x="44" y="184" width="344" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="56" y="203" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            O(|p|) = 3 hops (NO subtree DFS!)
          </text>
          <text x="56" y="220" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Full subtree under &quot;pyt&quot; has 14,200 leaves—never scanned online.
          </text>
        </g>

        {/* Right: Materialized Top-K Cache at Node "pyt" */}
        <g className="qil-anim">
          <rect x="424" y="50" width="388" height="195" rx="8" fill="var(--bg-subtle)" stroke={s3 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
          <text x="440" y="72" fontSize="10.6" fontWeight="700" fill={s3 ? 'var(--ok)' : 'var(--text)'}>
            Node &quot;pyt&quot; Pre-Sorted Top-K=3 Cache
          </text>

          {topKRows.map((r, idx) => {
            const y = 88 + idx * 36;
            return (
              <g key={r.rank}>
                <rect x="440" y={y} width="356" height="28" rx="5" fill="var(--bg-elevated)" stroke={r.tone === 'var(--accent)' || r.tone === 'var(--danger)' ? r.tone : 'var(--border)'} />
                <text x="454" y={y + 18} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {r.rank}
                </text>
                <text x="488" y={y + 18} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {r.term}
                </text>
                <text x="782" y={y + 18} textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>
                  score = {r.score}
                </text>
              </g>
            );
          })}

          <rect x="440" y="198" width="356" height="34" rx="5" fill={s2 ? 'var(--warn-soft)' : 'var(--bg-elevated)'} stroke={s2 ? 'var(--warn-border)' : 'var(--border)'} />
          <text x="454" y="219" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={s2 ? 'var(--warn)' : 'var(--text-muted)'}>
            {s2
              ? 'Incoming surge: "pytyped" = 400.0 vs decayed "pythonic" = 22.5'
              : 'Decay: S(c, t) = C_hist * 2^(-dt / 7d) + C_recent'}
          </text>
        </g>

        <rect x="28" y="257" width="784" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="279" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
          {s3
            ? 'Client edge cache + O(|p|) node Top-K + 7-day half-life decay sustains <50 ms p99 autocomplete!'
            : 'Precomputing Top-K at every Trie / Finite-State Transducer (FST) node trades ~3x memory for O(|p|) lookup.'}
        </text>
      </svg>
    );
  };

  // --- SVG 3: LambdaMART |Delta NDCG| Pair Swaps ---
  const renderLambdaMartSvg = () => {
    const s1 = step >= 1;
    const s2 = step >= 2;
    const s3 = step >= 3;

    const docs = [
      { id: 'D_low', rank: 1, y: 0, score: 0.80, gainVal: 0, disc: discount(1), color: 'var(--danger)' },
      { id: 'D_mid', rank: 2, y: 2, score: 0.65, gainVal: 3, disc: discount(2), color: 'var(--warn)' },
      { id: 'D_high', rank: 3, y: 3, score: 0.60, gainVal: 7, disc: discount(3), color: 'var(--ok)' },
    ];

    return (
      <svg
        viewBox="0 0 840 315"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="LambdaMART pairwise gradient scaling by absolute Delta NDCG comparing high-low swap 0.394 against mid-low swap 0.125"
      >
        <rect x="12" y="10" width="816" height="295" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
          LambdaMART Listwise Objective: Scaling Pairwise Gradients by |ΔNDCG|
        </text>
        <text x="812" y="34" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--accent)'}>
          Curr NDCG@3 = {CURR_NDCG_3.toFixed(3)} (Ideal IDCG = {IDCG_3.toFixed(2)})
        </text>

        {/* Left: Current Ranking */}
        <g className="qil-anim">
          <rect x="28" y="50" width="376" height="195" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="44" y="72" fontSize="10.6" fontWeight="700" fill="var(--text)">
            Current Ranking (Discounted Gain DCG@3 = {CURR_DCG_3.toFixed(3)})
          </text>

          {docs.map((d, idx) => {
            const yPos = 86 + idx * 48;
            return (
              <g key={d.id}>
                <rect x="44" y={yPos} width="344" height="38" rx="6" fill="var(--bg-elevated)" stroke={d.color} strokeWidth="1.4" />
                <text x="58" y={yPos + 16} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Pos {d.rank}: {d.id} (label y={d.y})
                </text>
                <text x="58" y={yPos + 31} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  gain = 2^{d.y}-1 = {d.gainVal} · disc = {d.disc.toFixed(3)}
                </text>
                <text x="374" y={yPos + 23} textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={d.color}>
                  s = {d.score.toFixed(2)}
                </text>
              </g>
            );
          })}
        </g>

        {/* Right: Pairwise Swap Gradients */}
        <g className="qil-anim">
          <rect x="424" y="50" width="388" height="195" rx="8" fill="var(--bg-subtle)" stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
          <text x="440" y="72" fontSize="10.6" fontWeight="700" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
            Pairwise Gradient Magnitude Comparison
          </text>

          {/* Pair 1: D_high vs D_low */}
          <rect x="440" y="88" width="356" height="68" rx="6" fill={s2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={s2 ? 'var(--ok)' : 'var(--border)'} />
          <text x="454" y="106" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            Pair A: Swap (D_high y=3@3, D_low y=0@1)
          </text>
          <text x="454" y="124" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {s1 ? 'RankNet unweighted: flat logistic sigmoid' : 'Unweighted RankNet ignores pos 1 vs 3 gain'}
          </text>
          <rect x="454" y="132" width={s2 ? 240 : 40} height="14" rx="3" fill="var(--ok)" />
          <text x="782" y="143" textAnchor="end" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {s2 ? `|ΔNDCG| = ${DELTA_NDCG_HIGH_LOW.toFixed(3)}` : 'pending'}
          </text>

          {/* Pair 2: D_mid vs D_low */}
          <rect x="440" y="166" width="356" height="68" rx="6" fill="var(--bg-elevated)" stroke={s2 ? 'var(--warn)' : 'var(--border)'} />
          <text x="454" y="184" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            Pair B: Swap (D_mid y=2@2, D_low y=0@1)
          </text>
          <text x="454" y="202" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {s1 ? 'Smaller gain diff (3 vs 7) -> smaller NDCG lift' : 'Smaller swap gain'}
          </text>
          <rect x="454" y="210" width={s2 ? Math.round(240 / GRADIENT_RATIO) : 40} height="14" rx="3" fill="var(--warn)" />
          <text x="782" y="221" textAnchor="end" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            {s2 ? `|ΔNDCG| = ${DELTA_NDCG_MID_LOW.toFixed(3)}` : 'pending'}
          </text>
        </g>

        <rect x="28" y="257" width="784" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="279" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
          {s3
            ? `LambdaMART pulls D_high toward Rank 1 with ${GRADIENT_RATIO.toFixed(2)}x stronger pseudo-gradient than D_mid!`
            : 'lambda_ij = (-sigma / (1 + exp(sigma*(s_i - s_j)))) * |ΔNDCG_ij| directly optimizes NDCG@K.'}
        </text>
      </svg>
    );
  };

  // --- SVG 4: Multi-Stage Cascade SLA Cutoff ---
  const renderCascadeSvg = () => {
    const s1 = step >= 1;
    const s2 = step >= 2;
    const s3 = step >= 3;

    const maxMs = 160;
    const barLeft = 180;
    const barWidth = 560;
    const msToW = (ms: number) => Math.round((ms / maxMs) * barWidth);
    const slaX = barLeft + msToW(SLA_BUDGET_MS);

    const rows = [
      {
        label: '1. Normal Cascade',
        segs: [
          { name: 'QU', ms: QU_MS, color: 'var(--teal)' },
          { name: 'L0', ms: L0_MS, color: 'var(--accent)' },
          { name: 'L1', ms: L1_MS, color: 'var(--purple)' },
          { name: 'L2 GPU', ms: L2_NORMAL_MS, color: 'var(--ok)' },
        ],
        total: NORMAL_TOTAL_MS,
        status: '71 ms <= 80 ms',
        statusColor: 'var(--ok)',
        visible: true,
      },
      {
        label: '2. GPU Queue Spike',
        segs: [
          { name: 'QU', ms: QU_MS, color: 'var(--teal)' },
          { name: 'L0', ms: L0_MS, color: 'var(--accent)' },
          { name: 'L1', ms: L1_MS, color: 'var(--purple)' },
          { name: 'L2 GPU Overload', ms: L2_SPIKE_MS, color: 'var(--danger)' },
        ],
        total: SPIKE_TOTAL_MS,
        status: '153 ms BREACH!',
        statusColor: 'var(--danger)',
        visible: s1,
      },
      {
        label: '3. Circuit-Broken',
        segs: [
          { name: 'QU', ms: QU_MS, color: 'var(--teal)' },
          { name: 'L0', ms: L0_MS, color: 'var(--accent)' },
          { name: 'L1 LambdaMART', ms: L1_MS, color: 'var(--ok)' },
        ],
        total: CIRCUIT_TOTAL_MS,
        status: '35 ms (L2 Skip)',
        statusColor: 'var(--ok)',
        visible: s2,
      },
    ];

    return (
      <svg
        viewBox="0 0 840 315"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Multi-stage retrieval funnel timeline showing normal 71 ms, GPU overload 153 ms SLA breach, and 35 ms L2 circuit-broken fallback"
      >
        <rect x="12" y="10" width="816" height="295" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
          Multi-Stage Retrieval Funnel Waterfall (80 ms p99 Service-Level Agreement)
        </text>
        <text x="812" y="34" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : s1 ? 'var(--danger)' : 'var(--accent)'}>
          {s3 ? 'Graceful L1 Fallback · 35 ms' : s2 ? 'Deadline Breaker Tripped' : s1 ? 'L2 GPU Queue = 118 ms!' : 'Baseline = 71 ms'}
        </text>

        {/* SLA Vertical Line */}
        <line x1={slaX} y1="54" x2={slaX} y2="236" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
        <rect x={slaX - 42} y="46" width="84" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
        <text x={slaX} y="59" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
          80 ms SLA
        </text>

        {rows.map((row, rIdx) => {
          const y = 84 + rIdx * 54;
          let curX = barLeft;
          return (
            <g key={row.label} className="qil-anim" style={{ opacity: row.visible ? 1 : 0.25 }}>
              <text x="28" y={y + 20} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {row.label}
              </text>
              {row.segs.map((seg) => {
                const w = msToW(seg.ms);
                const xStart = curX;
                curX += w;
                return (
                  <g key={seg.name}>
                    <rect x={xStart} y={y + 2} width={Math.max(12, w - 2)} height="28" rx="4" fill={seg.color} opacity="0.88" />
                    {w >= 38 && (
                      <text x={xStart + w / 2} y={y + 20} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
                        {seg.name}
                      </text>
                    )}
                  </g>
                );
              })}
              <text x="812" y={y + 20} textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={row.statusColor}>
                {row.visible ? row.status : 'waiting...'}
              </text>
            </g>
          );
        })}

        <rect x="28" y="254" width="784" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="277" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
          {s3
            ? 'Calibrated L1 LambdaMART fallback keeps 100% search availability inside 80 ms without GPU retry storms!'
            : 'L0 (1,000 docs, 14 ms) -> L1 GBDT (100 docs, 16 ms) -> L2 Cross-Encoder (20 docs, 36 ms).'}
        </text>
      </svg>
    );
  };

  const renderSvgStage = () => {
    if (presetId === 'symspell-deletes') return renderSymSpellSvg();
    if (presetId === 'trie-autocomplete') return renderTrieSvg();
    if (presetId === 'lambdamart-ndcg') return renderLambdaMartSvg();
    return renderCascadeSvg();
  };

  return (
    <CustomLab
      title="Interactive Lab: SymSpell Edits, Prefix Trie Top-K, LambdaMART |ΔNDCG| & Cascade SLA"
      badge="Query Understanding & Learning-to-Rank (LTR) · POE"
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
