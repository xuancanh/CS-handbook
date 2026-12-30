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

type PresetId = 'zipf-zero-mle' | 'dirichlet-vs-jm' | 'rm3-query-drift' | 'zipf-skew-sizing';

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

// --- Preset 1: Zipf / Heaps / Unsmoothed MLE Zero-Frequency Trap ---
// Query: "distributed consensus"
// Doc A (40 words): tf("distributed")=4, tf("consensus")=3
// Doc B (50 words): tf("distributed")=6, tf("consensus")=0 (uses synonym "raft" instead)
const DOC_A_MLE_DIST = 4 / 40; // 0.10
const DOC_A_MLE_CONS = 3 / 40; // 0.075
const DOC_A_MLE_JOINT = DOC_A_MLE_DIST * DOC_A_MLE_CONS; // 0.0075
const DOC_B_MLE_DIST = 6 / 50; // 0.12
const DOC_B_MLE_CONS = 0 / 50; // 0
const DOC_B_MLE_JOINT = DOC_B_MLE_DIST * DOC_B_MLE_CONS; // 0

// With Dirichlet smoothing (mu=100, P(dist|C)=0.005, P(cons|C)=0.002):
const dirichletProb = (tf: number, dl: number, pc: number, mu = 100) =>
  (tf + mu * pc) / (dl + mu);
const DOC_A_DIR_JOINT =
  dirichletProb(4, 40, 0.005) * dirichletProb(3, 40, 0.002);
const DOC_B_DIR_JOINT =
  dirichletProb(6, 50, 0.005) * dirichletProb(0, 50, 0.002);

// --- Preset 2: Dirichlet mu vs. Jelinek-Mercer lambda Length Normalization ---
// Query Q = "raft consensus" (2 terms), P(raft|C)=0.002, P(consensus|C)=0.002
// Compare Short Doc S (|S|=50, tf_raft=2, tf_cons=0) vs Long Doc L (|L|=2000, tf_raft=2, tf_cons=0)
// Wait: if both have 1 match and 1 miss, let's see how mu=2000 vs lambda=0.1 scores them!
// Better: Query Q = "raft consensus", Doc S (|S|=100, tf_raft=2, tf_cons=1), Doc L (|L|=2000, tf_raft=4, tf_cons=2) -> same relative density for L? Wait:
// Let's compare: Doc S (|S|=100, tf=(2, 1)) vs Doc L (|L|=1000, tf=(2, 1)) — identical raw tf, 10x longer doc!
const P_RAFT_C = 0.002;
const P_CONS_C = 0.002;
const jmScore = (tf1: number, tf2: number, dl: number, lambda: number) => {
  const p1 = (1 - lambda) * (tf1 / dl) + lambda * P_RAFT_C;
  const p2 = (1 - lambda) * (tf2 / dl) + lambda * P_CONS_C;
  return Math.log(p1) + Math.log(p2);
};
const dirScore = (tf1: number, tf2: number, dl: number, mu: number) => {
  const p1 = dirichletProb(tf1, dl, P_RAFT_C, mu);
  const p2 = dirichletProb(tf2, dl, P_CONS_C, mu);
  return Math.log(p1) + Math.log(p2);
};
const JM_SHORT = jmScore(2, 1, 100, 0.2);
const JM_LONG = jmScore(2, 1, 1000, 0.2);
const DIR_SHORT_MU2000 = dirScore(2, 1, 100, 2000);
const DIR_LONG_MU2000 = dirScore(2, 1, 1000, 2000);

// --- Preset 3: RM1 vs RM3 Query Drift on polysemous query "apple" ---
// Top-3 pseudo-relevant docs for "apple":
// D1 (weight 0.50): {"apple": 0.10, "orchard": 0.12, "harvest": 0.10, "cider": 0.08}
// D2 (weight 0.30): {"apple": 0.08, "orchard": 0.10, "pie": 0.09, "cider": 0.07}
// D3 (weight 0.20): {"apple": 0.12, "silicon": 0.14, "m4": 0.10, "gpu": 0.08}
const RM1_APPLE = 0.5 * 0.10 + 0.3 * 0.08 + 0.2 * 0.12; // 0.098
const RM1_ORCHARD = 0.5 * 0.12 + 0.3 * 0.10; // 0.090
const RM1_HARVEST = 0.5 * 0.10; // 0.050
const RM1_SILICON = 0.2 * 0.14; // 0.028
// With RM3 interpolation (alpha = 0.6 original MLE, 0.4 RM1):
const RM3_APPLE = 0.6 * 1.0 + 0.4 * RM1_APPLE; // 0.6392
const RM3_ORCHARD = 0.6 * 0.0 + 0.4 * RM1_ORCHARD; // 0.0360
const RM3_SILICON = 0.6 * 0.0 + 0.4 * RM1_SILICON; // 0.0112

// --- Preset 4: Zipf Posting Skew & Heaps Vocabulary Sizing ---
// Corpus: T = 10^10 tokens, Heaps parameters k = 35, b = 0.49 -> M = 35 * (10^10)^0.49 = 2.78M terms
const HEAPS_T = 1e10;
const HEAPS_M = Math.round(35 * Math.pow(HEAPS_T, 0.49)); // 2,779,956 -> ~2.78M

const PRESETS: Record<PresetId, LabPreset> = {
  'zipf-zero-mle': {
    id: 'zipf-zero-mle',
    shortLabel: '1. Zipf & Zero-Freq MLE',
    title: 'Zipf Heavy Tail vs. Unsmoothed MLE Zero-Probability Cliff',
    modeBadge: 'Q = "distributed consensus" · Zipf α=1.05',
    predictionQuestion:
      'Doc B mentions "distributed" 6 times (plus "raft" 5 times) but never uses the exact word "consensus". Under unsmoothed MLE Query Likelihood P(Q|D), what happens to Doc B’s score—and why?',
    options: [
      {
        id: 'mle-zero-collapse',
        label: 'Doc B collapses to P(Q|B) = 0.0000 exactly; smoothing injects μ·P(t|C) > 0 to preserve partial matches',
      },
      {
        id: 'mle-partial-credit',
        label: 'Doc B still scores 0.12 from "distributed" because MLE averages per-term probabilities',
      },
      {
        id: 'zipf-eliminates-zeros',
        label: 'Zipf’s Law guarantees every 100-word document contains all common query words at least once',
      },
    ],
    truth: 'mle-zero-collapse',
    stepSummaries: [
      'Inspect Zipf’s tail: thousands of domain synonyms (consensus, raft, paxos) occur rarely per doc, so even relevant docs routinely miss 1 query term.',
      'Unsmoothed MLE computes P("distributed"|B) = 6/50 = 0.120 and P("consensus"|B) = 0/50 = 0.000.',
      'Multiplying independent unigram likelihoods turns 0.120 × 0.000 into 0.0000 (log P = -∞), discarding Doc B completely!',
      'Verdict: Dirichlet smoothing lifts P("consensus"|B) to (0 + μ·P(t|C))/(50+μ) = 0.00133, giving Doc B a finite non-zero score below Doc A.',
    ],
    verdictDetail: `Unsmoothed MLE forces Doc B to 0 (log = -∞); Dirichlet smoothing rescues partial-match ranking (${DOC_A_DIR_JOINT.toFixed(6)} vs ${DOC_B_DIR_JOINT.toFixed(6)}).`,
  },
  'dirichlet-vs-jm': {
    id: 'dirichlet-vs-jm',
    shortLabel: '2. Dirichlet μ vs. JM λ',
    title: 'Dirichlet Prior Smoothing (μ) vs. Jelinek–Mercer (λ) Length Normalization',
    modeBadge: 'tf=(2,1) in Short |S|=100 vs Long |L|=1000',
    predictionQuestion:
      'Doc S (100 words) and Doc L (1,000 words) both contain "raft" 2x and "consensus" 1x. Which smoother penalizes the verbose Doc L more gently—and how does Dirichlet μ relate to query length?',
    options: [
      {
        id: 'dirichlet-adaptive',
        label: 'Dirichlet’s effective weight μ/(|D|+μ) adapts smoothly with |D|; short docs trust μ·P(t|C) more while log scores stay negative-bounded',
      },
      {
        id: 'jm-ignores-dl',
        label: 'Jelinek–Mercer (λ) ignores document length |D| completely because λ is fixed',
      },
      {
        id: 'larger-mu-shorter',
        label: 'Increasing Dirichlet μ to 50,000 makes document length |D| dominate over collection background P(t|C)',
      },
    ],
    truth: 'dirichlet-adaptive',
    stepSummaries: [
      'Compare Doc S (|S|=100) and Doc L (|L|=1000) with identical tf=(2,1) on Q="raft consensus".',
      `Jelinek–Mercer (λ=0.2) computes P_MLE = tf/|D|, shrinking Doc L’s MLE 10x: log P(Q|S)=${JM_SHORT.toFixed(2)} vs log P(Q|L)=${JM_LONG.toFixed(2)} (gap ${(JM_SHORT - JM_LONG).toFixed(2)}).`,
      `Dirichlet (μ=2000) adds μ=2000 pseudo-counts: |S|+μ=2100 vs |L|+μ=3000, yielding log P(Q|S)=${DIR_SHORT_MU2000.toFixed(2)} vs log P(Q|L)=${DIR_LONG_MU2000.toFixed(2)} (gap ${(DIR_SHORT_MU2000 - DIR_LONG_MU2000).toFixed(2)}).`,
      'Verdict: Dirichlet acts like Bayesian shrinkage (less variance on short docs, adaptive length penalty |Q|·log(μ/(|D|+μ))), whereas JM excels on long verbose queries with higher λ.',
    ],
    verdictDetail: `Dirichlet μ=2000 yields adaptive length gap ${(DIR_SHORT_MU2000 - DIR_LONG_MU2000).toFixed(2)} vs JM λ=0.2’s ${(JM_SHORT - JM_LONG).toFixed(2)}; short queries favor Dirichlet, verbose queries favor higher JM λ.`,
  },
  'rm3-query-drift': {
    id: 'rm3-query-drift',
    shortLabel: '3. RM1 vs. RM3 Drift',
    title: 'Pseudo-Relevance Feedback: RM1 Expansion Drift vs. RM3 Anchor Interpolation',
    modeBadge: 'Q₀ = "apple" · Top-3 Pseudo-Feedback Docs',
    predictionQuestion:
      'For ambiguous query "apple", 2 of the top-3 pseudo-relevant docs are about cider orchards and 1 is about Apple M4 silicon. What happens under pure RM1 vs. RM3 (α=0.6 original anchor)?',
    options: [
      {
        id: 'rm3-anchors-original',
        label: 'Pure RM1 lets "orchard" (0.090) rival "apple" (0.098), drifting the query; RM3 anchors "apple" at 0.639',
      },
      {
        id: 'rm1-ignores-weights',
        label: 'RM1 forces the original query term "apple" to always keep weight >= 0.80 without interpolation',
      },
      {
        id: 'rm3-drops-silicon',
        label: 'RM3 removes all expansion terms completely, reverting identically to unexpanded BM25',
      },
    ],
    truth: 'rm3-anchors-original',
    stepSummaries: [
      'Inspect initial top-3 PRF pool: D1 (w=0.50) and D2 (w=0.30) discuss apple orchards; D3 (w=0.20) discusses Apple M4 silicon.',
      `RM1 marginalizes P(w|R) = Σ P(w|D)·P(D|Q): "apple"=${RM1_APPLE.toFixed(3)}, "orchard"=${RM1_ORCHARD.toFixed(3)}, "harvest"=${RM1_HARVEST.toFixed(3)}, "silicon"=${RM1_SILICON.toFixed(3)}.`,
      `Notice "orchard" + "harvest" + "cider" overwhelm the original intent! RM3 mixes (0.6·P_MLE(w|Q₀) + 0.4·RM1): "apple" jumps to ${RM3_APPLE.toFixed(3)} vs "orchard"=${RM3_ORCHARD.toFixed(3)}.`,
      'Verdict: Always interpolate RM3 (α ∈ [0.5, 0.7]) in production; pure RM1 suffers severe blind-PRF query drift on polysemous queries.',
    ],
    verdictDetail: `RM3 interpolation keeps "apple" dominant (${RM3_APPLE.toFixed(3)} vs "orchard" ${RM3_ORCHARD.toFixed(3)}), curbing blind PRF drift while retaining useful expansion terms.`,
  },
  'zipf-skew-sizing': {
    id: 'zipf-skew-sizing',
    shortLabel: '4. Zipf Skew & Lucene μ',
    title: 'Heaps Vocabulary Growth, Posting Skew & Lucene LMDirichletSimilarity Sizing',
    modeBadge: 'T = 10¹⁰ tokens · k=35, b=0.49',
    predictionQuestion:
      'A 10-billion-token corpus follows Heaps’ Law (k=35, b=0.49) and Zipf’s Law (α≈1.05). Roughly how large is the unique term vocabulary M, and where do most posting-list bytes live?',
    options: [
      {
        id: 'heaps-sublinear-head-skew',
        label: 'M ≈ 2.78M terms (sublinear); top ~1,000 Zipf head terms hold >40% of all posting entries',
      },
      {
        id: 'linear-vocab-uniform',
        label: 'M ≈ 500M terms (linear in T); postings split uniformly ~20 entries per term',
      },
      {
        id: 'tail-terms-dominate-bytes',
        label: 'Hapax legomena (df=1 terms) hold 90% of posting bytes while head terms take negligible disk',
      },
    ],
    truth: 'heaps-sublinear-head-skew',
    stepSummaries: [
      `Apply Heaps’ Law to T = 10¹⁰ tokens: M = 35 × (10¹⁰)^0.49 ≈ ${(HEAPS_M / 1e6).toFixed(2)}M unique terms (compact FST dictionary!).`,
      'Examine Zipf distribution: half of all 2.78M terms are hapax legomena (df=1, tiny 4-byte postings), while top 1,000 terms dominate posting volume.',
      'In Apache Lucene, configure LMDirichletSimilarity(mu): short titles/SKUs need μ ≈ 200–500 (high tf sensitivity); full web articles use μ ≈ 2000.',
      'Verdict: Zipf skew justifies pinning hot head skip tables in OS mmap Page Cache and tuning Lucene μ per field length.',
    ],
    verdictDetail: `Heaps predicts M ≈ ${(HEAPS_M / 1e6).toFixed(2)}M terms (~80 MB FST); Zipf head terms dominate posting bytes while tail terms dominate FST keys.`,
  },
};

const STEP_LABELS = [
  '1. Baseline State',
  '2. Compute Probabilities',
  '3. Compare Cliff / Drift',
  '4. Production Verdict',
];

export function QueryLikelihoodFeedbackLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('zipf-zero-mle');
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
        containerRef.current.querySelectorAll('.ir4-ql-anim'),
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

  const renderZipfZeroMleSvg = () => (
    <svg
      viewBox="0 0 840 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Zipf heavy tail causing zero-frequency collapse in unsmoothed MLE Query Likelihood versus Dirichlet smoothing rescue"
    >
      <rect x="10" y="10" width="820" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Query: &quot;distributed consensus&quot; — Unsmoothed MLE Collapse vs. Dirichlet Smoothing (μ=100)
      </text>

      {/* Left panel: Unsmoothed MLE */}
      <rect x="26" y="48" width="386" height="170" rx="8" fill={s2 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="42" y="70" fontSize="10.2" fontWeight="700" fill={s2 ? 'var(--danger)' : 'var(--text)'}>
        Unsmoothed MLE: P(t|D) = tf(t,D) / |D|
      </text>

      <rect x="42" y="84" width="354" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="54" y="104" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)" fontWeight="700">
        Doc A (|D|=40, tf=(4,3)):
      </text>
      <text x="54" y="124" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        {s1 ? `0.100 × 0.075 = ${DOC_A_MLE_JOINT.toFixed(4)} (Rank #1)` : 'P(dist|A)=4/40, P(cons|A)=3/40'}
      </text>

      <rect x="42" y="148" width="354" height="56" rx="6" fill="var(--bg-elevated)" stroke={s2 ? 'var(--danger)' : 'var(--border)'} strokeWidth="1.2" />
      <text x="54" y="168" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)" fontWeight="700">
        Doc B (|D|=50, tf=(6,0), &quot;raft&quot;=5):
      </text>
      <text x="54" y="188" fontSize="8.5" fontFamily="var(--font-mono)" fill={s2 ? 'var(--danger)' : 'var(--text-secondary)'} fontWeight="700">
        {s2 ? `0.120 × 0.000 = ${DOC_B_MLE_JOINT.toFixed(4)} -> DROPPED (-inf)!` : 'P(dist|B)=6/50, P(cons|B)=0/50'}
      </text>

      {/* Right panel: Dirichlet Smoothing */}
      <rect x="428" y="48" width="386" height="170" rx="8" fill={s3 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={s3 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="444" y="70" fontSize="10.2" fontWeight="700" fill={s3 ? 'var(--ok)' : 'var(--text)'}>
        Dirichlet Prior (μ=100): (tf + μ·P(t|C)) / (|D|+μ)
      </text>

      <rect x="444" y="84" width="354" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="456" y="104" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)" fontWeight="700">
        Doc A: (4+0.5)/140 × (3+0.2)/140
      </text>
      <text x="456" y="124" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        {s3 ? `= ${DOC_A_DIR_JOINT.toFixed(6)} (Rank #1, both match)` : 'Collection priors: P(dist|C)=0.005, P(cons|C)=0.002'}
      </text>

      <rect x="444" y="148" width="354" height="56" rx="6" fill="var(--bg-elevated)" stroke={s3 ? 'var(--ok)' : 'var(--border)'} strokeWidth="1.2" />
      <text x="456" y="168" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)" fontWeight="700">
        Doc B: (6+0.5)/150 × (0+0.2)/150
      </text>
      <text x="456" y="188" fontSize="8.5" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'} fontWeight="700">
        {s3 ? `= ${DOC_B_DIR_JOINT.toFixed(6)} (Rank #2, rescued!)` : 'Injects nonzero μ·P(cons|C) = 0.2 pseudo-count'}
      </text>

      <text x="420" y="244" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'Zipf tail guarantees missing exact terms; smoothing turns conjunctive AND failure into soft probabilistic ranking.'
          : 'Step forward to watch unsmoothed MLE zero-out Doc B and Dirichlet smoothing rescue it.'}
      </text>
    </svg>
  );

  const renderDirichletVsJmSvg = () => (
    <svg
      viewBox="0 0 840 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Jelinek-Mercer linear smoothing and Dirichlet prior smoothing across short and long documents"
    >
      <rect x="10" y="10" width="820" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Length Normalization: Short Doc S (|S|=100, tf=2,1) vs. Long Doc L (|L|=1000, tf=2,1)
      </text>

      {/* Left: Jelinek-Mercer */}
      <rect x="26" y="48" width="386" height="170" rx="8" fill={s1 ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke={s1 ? 'var(--warn)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="42" y="70" fontSize="10.2" fontWeight="700" fill={s1 ? 'var(--warn)' : 'var(--text)'}>
        Jelinek–Mercer (λ = 0.2): Linear Mixture
      </text>
      <rect x="42" y="86" width="354" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="54" y="106" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Short |S|=100: (0.8)(2/100)+0.2(0.002) = 0.0164
      </text>
      <text x="54" y="124" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        {s1 ? `log P(Q|S) = ${JM_SHORT.toFixed(3)}` : 'High density -> strong MLE term'}
      </text>
      <rect x="42" y="148" width="354" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="54" y="168" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Long |L|=1000: (0.8)(2/1000)+0.2(0.002) = 0.0020
      </text>
      <text x="54" y="186" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)" fontWeight="700">
        {s1 ? `log P(Q|L) = ${JM_LONG.toFixed(3)} (Δ = ${(JM_SHORT - JM_LONG).toFixed(2)})` : '10x longer doc dilutes tf/|D| linearly'}
      </text>

      {/* Right: Dirichlet */}
      <rect x="428" y="48" width="386" height="170" rx="8" fill={s2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="444" y="70" fontSize="10.2" fontWeight="700" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
        Dirichlet Prior (μ = 2000): Bayesian Shrinkage
      </text>
      <rect x="444" y="86" width="354" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="456" y="106" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Short |S|=100: (2 + 4.0) / 2100 = 0.00286
      </text>
      <text x="456" y="124" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        {s2 ? `log P(Q|S) = ${DIR_SHORT_MU2000.toFixed(3)}` : 'Denominator dominated by μ=2000'}
      </text>
      <rect x="444" y="148" width="354" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="456" y="168" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Long |L|=1000: (2 + 4.0) / 3000 = 0.00200
      </text>
      <text x="456" y="186" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        {s2 ? `log P(Q|L) = ${DIR_LONG_MU2000.toFixed(3)} (Δ = ${(DIR_SHORT_MU2000 - DIR_LONG_MU2000).toFixed(2)})` : 'Smooth penalty: |Q|·log(μ / (|D|+μ))'}
      </text>

      <text x="420" y="244" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'Rule: Short keyword queries -> Dirichlet (μ≈1000-2000); Verbose natural queries -> JM (λ≈0.6-0.8) or Two-Stage.'
          : 'Step forward to compare fixed-λ JM vs. document-adaptive Dirichlet μ.'}
      </text>
    </svg>
  );

  const renderRm3DriftSvg = () => (
    <svg
      viewBox="0 0 840 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="RM1 pure relevance feedback drifting toward orchard terms versus RM3 preserving original query anchor"
    >
      <rect x="10" y="10" width="820" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Blind PRF on Q₀ = &quot;apple&quot;: RM1 Drift vs. RM3 Anchor Interpolation (α = 0.6)
      </text>

      {/* Top feedback docs */}
      <rect x="26" y="48" width="248" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="40" y="68" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Top-3 Feedback Docs (F)
      </text>
      <text x="40" y="92" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        D1 (w=0.50): orchard 0.12, apple 0.10
      </text>
      <text x="40" y="114" fontSize="8.3" fontFamily="var(--warn)">
        D2 (w=0.30): orchard 0.10, apple 0.08
      </text>
      <text x="40" y="136" fontSize="8.3" fontFamily="var(--accent)">
        D3 (w=0.20): silicon 0.14, apple 0.12
      </text>
      <text x="40" y="170" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s1 ? '2/3 docs are fruit -> fruit drift!' : 'Mixed intent in top-3 hits'}
      </text>

      {/* RM1 */}
      <rect x="292" y="48" width="254" height="168" rx="8" fill={s1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={s1 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="306" y="68" fontSize="9.8" fontWeight="700" fill={s1 ? 'var(--danger)' : 'var(--text)'}>
        Pure RM1 (α = 0)
      </text>
      <text x="306" y="94" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        apple:   {s1 ? RM1_APPLE.toFixed(3) : '—'}
      </text>
      <text x="306" y="116" fontSize="8.5" fontFamily="var(--font-mono)" fill={s1 ? 'var(--danger)' : 'var(--text)'} fontWeight="700">
        orchard: {s1 ? `${RM1_ORCHARD.toFixed(3)} (DRIFT!)` : '—'}
      </text>
      <text x="306" y="138" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        harvest: {s1 ? RM1_HARVEST.toFixed(3) : '—'}
      </text>
      <text x="306" y="160" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        silicon: {s1 ? RM1_SILICON.toFixed(3) : '—'}
      </text>
      <text x="306" y="192" fontSize="8.1" fontFamily="var(--font-mono)" fill={s1 ? 'var(--danger)' : 'var(--text-secondary)'}>
        {s1 ? 'Cider terms hijack query weights!' : 'No original query anchor'}
      </text>

      {/* RM3 */}
      <rect x="564" y="48" width="250" height="168" rx="8" fill={s2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="578" y="68" fontSize="9.8" fontWeight="700" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
        RM3 Anchor (α = 0.6)
      </text>
      <text x="578" y="94" fontSize="8.5" fontFamily="var(--font-mono)" fill={s2 ? 'var(--ok)' : 'var(--text)'} fontWeight="700">
        apple:   {s2 ? `${RM3_APPLE.toFixed(3)} (ANCHORED)` : '—'}
      </text>
      <text x="578" y="116" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        orchard: {s2 ? RM3_ORCHARD.toFixed(3) : '—'}
      </text>
      <text x="578" y="138" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        harvest: {s2 ? (0.4 * RM1_HARVEST).toFixed(3) : '—'}
      </text>
      <text x="578" y="160" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        silicon: {s2 ? RM3_SILICON.toFixed(3) : '—'}
      </text>
      <text x="578" y="192" fontSize="8.1" fontFamily="var(--font-mono)" fill={s2 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s2 ? '0.6·P_MLE(Q₀) + 0.4·RM1' : 'Interpolates Q₀ + RM1'}
      </text>

      <text x="420" y="244" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'RM3 preserves original user intent while still adding high-signal terms—mandatory for safe production PRF.'
          : 'Step forward to trace RM1 query drift versus RM3 anchor stabilization.'}
      </text>
    </svg>
  );

  const renderZipfSizingSvg = () => (
    <svg
      viewBox="0 0 840 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Heaps vocabulary growth and Zipf posting skew for Lucene LMDirichletSimilarity production sizing"
    >
      <rect x="10" y="10" width="820" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Production Sizing: T = 10¹⁰ Tokens → Heaps M ≈ 2.78M Terms &amp; Zipf Posting Skew
      </text>

      <rect x="26" y="50" width="252" height="162" rx="8" fill={s1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={s1 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.4" />
      <text x="40" y="72" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Heaps’ Law Vocabulary
      </text>
      <text x="40" y="96" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        M = 35 × (10¹⁰)^0.49
      </text>
      <text x="40" y="118" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        {s1 ? `M = 2,779,956 terms` : 'Compute M = k·T^b'}
      </text>
      <text x="40" y="144" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s1 ? 'FST (.tip/.tim) ~80 MB RAM' : 'Sublinear growth b < 0.5'}
      </text>
      <text x="40" y="164" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s1 ? '~50% are hapax (df=1)' : 'Tail dominates key count'}
      </text>

      <rect x="294" y="50" width="252" height="162" rx="8" fill={s2 ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke={s2 ? 'var(--warn)' : 'var(--border-strong)'} strokeWidth="1.4" />
      <text x="308" y="72" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Zipf Posting-List Skew
      </text>
      <text x="308" y="96" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        cf_r ∝ r⁻¹·⁰⁵ (head heavy)
      </text>
      <text x="308" y="118" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)" fontWeight="700">
        {s2 ? 'Top 1K terms > 42% bytes' : 'Pin hot skip blocks in RAM'}
      </text>
      <text x="308" y="144" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s2 ? 'Long lists need BMW skips' : 'Short lists decode in 1 block'}
      </text>
      <text x="308" y="164" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s2 ? 'OS mmap keeps head hot' : 'Zero GC overhead'}
      </text>

      <rect x="562" y="50" width="252" height="162" rx="8" fill={s3 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={s3 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.4" />
      <text x="576" y="72" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Lucene / Indri μ Tuning
      </text>
      <text x="576" y="96" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        LMDirichletSimilarity(μ)
      </text>
      <text x="576" y="118" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        {s3 ? 'Titles/SKUs: μ = 200–500' : 'Short fields need small μ'}
      </text>
      <text x="576" y="144" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s3 ? 'Web articles: μ = 2000' : 'Default Lucene μ = 2000'}
      </text>
      <text x="576" y="164" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {s3 ? 'Long legal docs: μ = 2500+' : 'Match μ ~ 3× to 5× avgdl'}
      </text>

      <text x="420" y="244" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="600" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
        {s3
          ? 'Rule: Size FST RAM via Heaps M, protect OS mmap for Zipf head postings, and scale Dirichlet μ with field avgdl.'
          : 'Step forward to compute Heaps vocabulary size, Zipf skew, and Lucene μ presets.'}
      </text>
    </svg>
  );

  const renderSvg = () => {
    if (presetId === 'zipf-zero-mle') return renderZipfZeroMleSvg();
    if (presetId === 'dirichlet-vs-jm') return renderDirichletVsJmSvg();
    if (presetId === 'rm3-query-drift') return renderRm3DriftSvg();
    return renderZipfSizingSvg();
  };

  return (
    <CustomLab
      title="Interactive Lab: Zipf/Heaps Laws, Dirichlet vs. JM Smoothing & RM3 Feedback"
      badge="Corpus Stats & Language Models · POE"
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

        <div className="panel-box ir4-ql-anim" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)' }}>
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

        <div className="panel-box ir4-ql-anim" style={{ padding: '0.5rem 0.65rem' }}>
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
