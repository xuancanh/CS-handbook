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

type LabMode = 'classic' | 'matching-ml';

type ClassicPresetId = 'ski-rental' | 'paging-marking' | 'adaptive-trap';
type ClassicPrediction = 'det-2-rand-158' | 'marking-2hk' | 'adaptive-forces-k' | 'rand-stays-hk';

type MatchingMlPresetId = 'secretary-vs-prophet' | 'adwords-primal-dual' | 'ml-ski-pareto';
type MatchingMlPrediction = 'sec-1e-proph-12' | 'exp-price-1-1e' | 'lambda-cons-rob' | 'always-buy-day1';

interface ClassicPreset {
  id: ClassicPresetId;
  shortLabel: string;
  title: string;
  modelBadge: string;
  kind: 'ski' | 'paging' | 'adaptive';
  topPill: string;
  bottomPill: string;
  questionStem: string;
  options: { id: ClassicPrediction; label: string }[];
  truth: ClassicPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

interface MatchingMlPreset {
  id: MatchingMlPresetId;
  shortLabel: string;
  title: string;
  modelBadge: string;
  kind: 'secretary' | 'adwords' | 'ml-ski';
  topPill: string;
  bottomPill: string;
  questionStem: string;
  options: { id: MatchingMlPrediction; label: string }[];
  truth: MatchingMlPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

const CLASSIC_PRESETS: Record<ClassicPresetId, ClassicPreset> = {
  'ski-rental': {
    id: 'ski-rental',
    shortLabel: '1. Ski Rental (Det vs. Rand)',
    title: 'Ski Rental (r = $1/day, Buy B = $10): Deterministic vs. Karlin Randomized',
    modelBadge: 'Oblivious Adversary · Rent $1/day vs. Buy $10',
    kind: 'ski',
    topPill: 'Deterministic threshold: rent 9 days ($9), buy on day 10 ($10) -> worst-case $19 vs OPT $10',
    bottomPill: 'Karlin et al. randomized schedule p(x) = e^(x/B)/(B(e-1)) cuts expected ratio to e/(e-1) ~ 1.582',
    questionStem:
      'Predict: For Ski Rental with rent r = $1/day and purchase cost B = $10, what are the tight worst-case competitive ratios for the optimal deterministic rule (buy on day 10) vs. Karlin et al. randomized distribution against an oblivious adversary?',
    options: [
      { id: 'det-2-rand-158', label: 'Det <= 2 (1.90 at B=10), Rand <= e/(e-1) ~ 1.58' },
      { id: 'marking-2hk', label: 'Det = 1.50, Rand = 1.10' },
      { id: 'adaptive-forces-k', label: 'Det = B = 10, Rand = log2(B)' },
      { id: 'rand-stays-hk', label: 'Both achieve 1.00 after 5 days' },
    ],
    truth: 'det-2-rand-158',
    stepSummaries: [
      'Inspect the break-even horizon at T = B = 10 days: buying before day 10 risks T = buyDay; waiting past day 10 pays excessive cumulative rent.',
      'Observe: Deterministic buy-at-day-10 pays $9 rent + $10 buy = $19 if the season lasts >= 10 days (OPT = $10 -> ratio 1.90 < 2). Karlin randomized distribution mixes early and late buy dates, balancing expected ratio across every horizon T to e/(e-1) ~ 1.582.',
      'Explain: Randomization defeats the oblivious adversary because the adversary must commit to T without knowing which day x the coin flip chose to buy.',
    ],
    verdict: 'Det worst-case = 2 - 1/B = 1.90 (<= 2); Randomized optimal = e/(e-1) ~ 1.582',
  },
  'paging-marking': {
    id: 'paging-marking',
    shortLabel: '2. Paging (LRU vs. Marking)',
    title: 'Online Paging (Cache k = 3, Universe k+1 = 4 Pages): Deterministic LRU vs. Marking',
    modelBadge: 'Cache k = 3 · Belady MIN Offline vs. Randomized Marking',
    kind: 'paging',
    topPill: 'Deterministic LRU/FIFO on cyclic 4-page sequence (A,B,C,D,A,B,C,D...): 100% miss rate vs OPT 1/3',
    bottomPill: 'Randomized Marking evicts uniformly among unmarked pages -> <= 2 H_k = 2(1 + 1/2 + 1/3) = 3.67x vs k=3',
    questionStem:
      'Predict: For cache size k against an oblivious adversary, how does Fiat et al. Randomized Marking beat the deterministic paging lower bound rho >= k?',
    options: [
      { id: 'marking-2hk', label: '2 H_k = O(log k) expected competitive ratio' },
      { id: 'det-2-rand-158', label: 'Constant 2-competitive independent of k' },
      { id: 'adaptive-forces-k', label: 'Exactly k-competitive, same as LRU' },
      { id: 'rand-stays-hk', label: 'O(sqrt(k)) via harmonic reservoir' },
    ],
    truth: 'marking-2hk',
    stepSummaries: [
      'Trace cache size k = 3 over universe {A, B, C, D}: every deterministic rule always has 1 missing page that an adversary can request next.',
      'Observe: Marking groups arrivals into phases of k distinct pages. Keeping marked pages protects clean hits, while evicting a uniformly random unmarked page ensures an oblivious adversary misses an unmarked page with probability 1/(k-j) -> harmonic sum H_k.',
      'Explain: Across adjacent phases with c_i new pages, Belady MIN faults >= c_i / 2 while Marking pays at most c_i * H_k, yielding 2 H_k = O(log k) (tightened to H_k by Partition).',
    ],
    verdict: 'Randomized Marking achieves <= 2 H_k = O(log k) against oblivious adversaries (vs. >= k deterministic)',
  },
  'adaptive-trap': {
    id: 'adaptive-trap',
    shortLabel: '3. Adaptive Adversary Trap',
    title: 'Adaptive-Online Adversary Breaking Randomized Paging Back to >= k',
    modelBadge: 'Adaptive-Online Adversary · Observes Evictions at Step t',
    kind: 'adaptive',
    topPill: 'Randomized cache {A, B, C} evicts unmarked page X at step t -> adversary reads ALG eviction and asks X next!',
    bottomPill: 'Seeing past random choices collapses O(log k) randomized paging back down to >= k misses per OPT fault',
    questionStem:
      'Predict: If an adversary can inspect which page your randomized cache evicted at step t before choosing request sigma_{t+1} (Adaptive-Online Adversary), what happens to the O(log k) Marking guarantee?',
    options: [
      { id: 'adaptive-forces-k', label: 'Collapses to >= k (no better than deterministic)' },
      { id: 'rand-stays-hk', label: 'Stays 2 H_k because evictions are uniform' },
      { id: 'det-2-rand-158', label: 'Improves to e/(e-1) via Yao Minimax' },
      { id: 'marking-2hk', label: 'Drops to 1 + o(1) after one phase' },
    ],
    truth: 'adaptive-forces-k',
    stepSummaries: [
      'Compare Oblivious (fixes full request trace before coins are flipped) vs. Adaptive-Online (picks sigma_{t+1} after observing ALG state at step t).',
      'Observe: Whenever Randomized Marking evicts a random unmarked page p_evict, the adaptive-online adversary immediately requests p_evict next—forcing a miss on every single step over k+1 pages, while offline OPT faults once per k steps.',
      'Explain: Randomization ONLY helps against an Adaptive-Online adversary up to Ben-David et al. quadratic bound; for paging, adaptive-online competitive ratio is strictly >= k.',
    ],
    verdict: 'Adaptive-Online adversary forces >= k competitive ratio on randomized paging',
  },
};

const MATCHING_ML_PRESETS: Record<MatchingMlPresetId, MatchingMlPreset> = {
  'secretary-vs-prophet': {
    id: 'secretary-vs-prophet',
    shortLabel: '1. Secretary vs. Prophet',
    title: 'Optimal Stopping: Secretary Problem (1/e) vs. Prophet Inequality (1/2)',
    modelBadge: 'Random-Order Ranks (1/e) vs. Known Distributions (1/2)',
    kind: 'secretary',
    topPill: 'Secretary (ranks only): skip r = floor(n/e) ~ 37% as baseline, hire first candidate beating sample max',
    bottomPill: 'Prophet (known distributions X_i): single threshold T = 0.5 E[max X_i] guarantees E[ALG] >= 0.5 E[max X_i]',
    questionStem:
      'Predict: What tight optimal competitive guarantees hold for the classic Secretary Problem (random order, no value priors) and the single-item Prophet Inequality (known independent distributions X_1..X_n)?',
    options: [
      { id: 'sec-1e-proph-12', label: 'Secretary = 1/e (~36.8%), Prophet = 1/2 (50%)' },
      { id: 'exp-price-1-1e', label: 'Secretary = 1 - 1/e (~63.2%), Prophet = 1/e' },
      { id: 'lambda-cons-rob', label: 'Both achieve 1/2 via sample median' },
      { id: 'always-buy-day1', label: 'Secretary = 1/n, Prophet = 2/3' },
    ],
    truth: 'sec-1e-proph-12',
    stepSummaries: [
      'Contrast information models: Secretary knows only relative rank among seen items; Prophet knows exact value distributions X_1..X_n upfront.',
      'Observe: Skipping floor(n/e) items in Secretary captures the true max with probability sum_{i=r+1}^n (1/n)*(r/(i-1)) -> 1/e ~ 0.3679. In Prophet, setting threshold T so Pr[max X_i >= T] = 1/2 (or T = 0.5 E[max]) balances missed-max vs. premature-stop to >= 1/2.',
      'Explain: Distribution knowledge lifts optimal stopping from 1/e (0.368) to 1/2 (0.500), and both thresholds are tight!',
    ],
    verdict: 'Secretary achieves 1/e (~0.368) best-choice prob; Prophet achieves 1/2 (0.500) expected value',
  },
  'adwords-primal-dual': {
    id: 'adwords-primal-dual',
    shortLabel: '2. AdWords Primal-Dual',
    title: 'Online AdWords & Bipartite Matching: Exponential Dual Pricing (1 - 1/e)',
    modelBadge: 'Small Bids b_{u,v} << B_u · Exponential Penalty psi(f_u)',
    kind: 'adwords',
    topPill: 'Bidder u spends fraction f_u of budget B_u -> dual shadow price p_u = (e^(f_u) - 1) / (e - 1) rises 0 -> 1',
    bottomPill: 'Assign arriving query v to argmax_u b_{u,v}(1 - p_u): preserves weak duality and yields (1 - 1/e) ~ 63.2%',
    questionStem:
      'Predict: In Online AdWords (b_{u,v} << B_u), why does scaling bidder u marginal price via psi(f_u) = (e^{f_u} - 1)/(e - 1) beat greedy 1/2 and achieve 1 - 1/e?',
    options: [
      { id: 'exp-price-1-1e', label: 'Protects unspent budgets via convex dual pricing -> (1 - 1/e)' },
      { id: 'sec-1e-proph-12', label: 'Pauses all bidders until n/e queries pass -> 1/e' },
      { id: 'always-buy-day1', label: 'Exhausts highest-bidder budget first -> 1/2' },
      { id: 'lambda-cons-rob', label: 'Solves full future LP offline -> 1.00' },
    ],
    truth: 'exp-price-1-1e',
    stepSummaries: [
      'Trace greedy AdWords failure: greedy matches high-bidder u_1 early, exhausting B_{u1} so late queries exclusive to u_1 must be dropped -> 1/2 competitive.',
      'Observe: Exponential dual shadow price p_u = (e^{f_u} - 1)/(e - 1) discounts saturated bidders smoothly, routing contested queries to less-spent bidders u_2 while keeping primal/dual ratio >= 1 - 1/e.',
      'Explain: By Buchbinder–Naor online primal-dual invariant Delta P >= (1 - 1/e) Delta D at every arrival, final revenue is >= (1 - 1/e) OPT ~ 63.2%.',
    ],
    verdict: 'Exponential dual pricing psi(f_u) = (e^{f_u}-1)/(e-1) yields (1 - 1/e) ~ 63.2% competitive ratio',
  },
  'ml-ski-pareto': {
    id: 'ml-ski-pareto',
    shortLabel: '3. ML-Augmented Ski Pareto',
    title: '2024–2026 SOTA: Learning-Augmented Ski Rental (Consistency vs. Robustness)',
    modelBadge: 'Untrusted ML Prediction T_hat · Trust Parameter lambda in (0, 1]',
    kind: 'ml-ski',
    topPill: 'If ML predicts long season (T_hat >= B=10), buy at ceil(lambda * B) = 4 (for lambda = 0.4) instead of day 10',
    bottomPill: 'Achieves (1 + lambda) = 1.40x Consistency when ML is right, and (1 + 1/lambda) = 3.50x Robustness if ML lies!',
    questionStem:
      'Predict: Using Kumar–Purohit–Svitkina lambda-trusted Ski Rental with B = 10 and trust lambda = 0.4 when ML predicts T_hat = 25 (>= B), what are the exact Consistency (if T = 25) and Worst-Case Robustness (if T = 4)?',
    options: [
      { id: 'lambda-cons-rob', label: 'Consistency <= 1 + lambda = 1.40, Robustness <= 1 + 1/lambda = 3.50' },
      { id: 'sec-1e-proph-12', label: 'Consistency = 1.00, Robustness = 1.58' },
      { id: 'always-buy-day1', label: 'Consistency = 1.00, Robustness = infinity (unbounded)' },
      { id: 'exp-price-1-1e', label: 'Consistency = 2.00, Robustness = 2.00' },
    ],
    truth: 'lambda-cons-rob',
    stepSummaries: [
      'Compare blind trust (buy day 1: Consistency 1.0, Robustness B = 10x!) vs. ignoring ML (buy day 10: Consistency 1.9, Robustness 1.9).',
      'Observe: Buying at day ceil(lambda * B) = 4 pays $3 rent + $10 buy = $13. If ML is right (T >= 10, OPT = $10), cost is $13/10 = 1.30 <= 1 + lambda = 1.40! If ML lied and T = 4 (OPT = $4), cost is $13/4 = 3.25 <= 1 + 1/lambda = 3.50!',
      'Explain: Tuning lambda traces the optimal Pareto frontier between near-1.0 ML consistency and bounded worst-case robustness against distribution shift.',
    ],
    verdict: 'lambda = 0.4 caps Consistency <= 1 + lambda (1.40) and Robustness <= 1 + 1/lambda (3.50)',
  },
};

const STEP_LABELS = ['0. Predict', '1. Observe Trace', '2. Explain'] as const;

export function OnlineCompetitiveLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('classic');
  const [classicId, setClassicId] = useState<ClassicPresetId>('ski-rental');
  const [mlId, setMlId] = useState<MatchingMlPresetId>('secretary-vs-prophet');
  const [step, setStep] = useState<number>(0);
  const [classicPred, setClassicPred] = useState<ClassicPrediction | null>(null);
  const [mlPred, setMlPred] = useState<MatchingMlPrediction | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const classicPreset = CLASSIC_PRESETS[classicId];
  const mlPreset = MATCHING_ML_PRESETS[mlId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.algo13-lab-anim',
        { opacity: 0.52, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, step, classicId, mlId, reducedMotion] }
  );

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
    setClassicPred(null);
    setMlPred(null);
  };

  const selectClassic = (id: ClassicPresetId) => {
    setClassicId(id);
    setStep(0);
    setClassicPred(null);
  };

  const selectMl = (id: MatchingMlPresetId) => {
    setMlId(id);
    setStep(0);
    setMlPred(null);
  };

  const showObserve = step >= 1;
  const showExplain = step >= 2;
  const hasPred = mode === 'classic' ? classicPred !== null : mlPred !== null;
  const matched = mode === 'classic' ? classicPred === classicPreset.truth : mlPred === mlPreset.truth;

  const bannerClass = !showExplain ? '' : !hasPred || matched ? 'lab-banner--ok' : 'lab-banner--warn';
  const currentTopPill = mode === 'classic' ? classicPreset.topPill : mlPreset.topPill;
  const currentBottomPill = mode === 'classic' ? classicPreset.bottomPill : mlPreset.bottomPill;

  return (
    <CustomLab
      title="Interactive Lab: Online Algorithms, Adversaries & Learning-Augmented Pareto Bounds"
      badge="Trace Lab · POE"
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
              setClassicPred(null);
              setMlPred(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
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
              className={`step-btn ${mode === 'classic' ? 'active' : ''}`}
              onClick={() => switchMode('classic')}
            >
              Mode A: Classic Online &amp; Adversaries
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'matching-ml' ? 'active' : ''}`}
              onClick={() => switchMode('matching-ml')}
            >
              Mode B: Matching, AdWords &amp; ML Pareto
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

        <div className="step-pills">
          {mode === 'classic'
            ? (Object.keys(CLASSIC_PRESETS) as ClassicPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${classicId === id ? 'active' : ''}`}
                  onClick={() => selectClassic(id)}
                >
                  {CLASSIC_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(MATCHING_ML_PRESETS) as MatchingMlPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${mlId === id ? 'active' : ''}`}
                  onClick={() => selectMl(id)}
                >
                  {MATCHING_ML_PRESETS[id].shortLabel}
                </button>
              ))}
        </div>

        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            borderColor: 'var(--accent-border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', lineHeight: 1.45 }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{mode === 'classic' ? classicPreset.questionStem : mlPreset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {mode === 'classic'
              ? classicPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${classicPred === opt.id ? 'active' : ''}`}
                    onClick={() => setClassicPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))
              : mlPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${mlPred === opt.id ? 'active' : ''}`}
                    onClick={() => setMlPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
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
              {mode === 'classic' ? classicPreset.title : mlPreset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>
              {mode === 'classic' ? classicPreset.modelBadge : mlPreset.modelBadge}
            </span>
          </div>

          <svg
            viewBox="0 0 840 318"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive trace for ${mode === 'classic' ? classicPreset.title : mlPreset.title}`}
          >
            <rect
              x="10"
              y="8"
              width="820"
              height="302"
              rx="10"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            <rect x="26" y="20" width="788" height="24" rx="12" fill="var(--accent-soft)" stroke="var(--accent-border)" />
            <text x="420" y="36" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {currentTopPill}
            </text>

            {/* MODE A.1: Ski Rental */}
            {mode === 'classic' && classicPreset.kind === 'ski' && (
              <g className="algo13-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--warn)">
                  Deterministic Threshold (Buy on Day 10)
                </text>
                <rect x="44" y="92" width="346" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="110" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Days 1..9: Rent $1/day (cumul $9) | Day 10: Buy ($10)
                </text>
                <text x="217" y="127" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'If T = 10: ALG = $19, OPT = $10 -> Ratio = 1.90' : 'Step 1 reveals worst-case season horizon T = 10'}
                </text>

                <rect x="44" y="148" width="346" height="92" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                <text x="217" y="169" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  {showObserve ? 'Why Any Det Rule Hits >= 2 - 1/B' : 'Adversarial Horizon Selection'}
                </text>
                <text x="217" y="191" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Buy early at k < 10 -> T = k yields (k-1+10)/k > 1.9' : 'Adversary stops season right after you buy'}
                </text>
                <text x="217" y="212" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Buy late at k > 10 -> T = 10 pays rent > 2 * OPT' : 'Or rents forever if you delay past B'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  Karlin Randomized Schedule (e/(e-1) ~ 1.582)
                </text>
                <rect x="450" y="92" width="346" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="110" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Sample buy-day X in [1..10] ~ exp(X/B) density
                </text>
                <text x="623" y="127" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'E[ALG(T)] / OPT(T) <= e/(e-1) = 1.582 for ALL T' : 'Oblivious adversary cannot see random X'}
                </text>

                <rect x="450" y="148" width="346" height="92" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="169" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Probability Mass Ramps Up Toward Day B' : 'Minimax Balance Across T'}
                </text>
                <text x="623" y="191" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Early days: small buy prob -> low regret if T small' : 'Balances early-buy regret vs. late-buy rent'}
                </text>
                <text x="623" y="212" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Day 10: cum prob hits 1 -> zero risk of endless rent' : 'Advance to Step 1 to reveal ratio'}
                </text>
              </g>
            )}

            {/* MODE A.2: Online Paging Marking */}
            {mode === 'classic' && classicPreset.kind === 'paging' && (
              <g className="algo13-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--danger)">
                  Deterministic LRU / FIFO Trap (k = 3)
                </text>
                <rect x="44" y="92" width="346" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                <text x="217" y="113" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  Cache holds [B, C, D] -&gt; Request A (MISS!)
                </text>
                <text x="217" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Evicts B -> Next request B (MISS!) -> 12/12 misses' : 'Deterministic eviction is 100% predictable'}
                </text>

                <rect x="44" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="185" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Belady Offline MIN: faults only 4 times (1 per k)' : 'Offline MIN clairvoyant schedule'}
                </text>
                <text x="217" y="208" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'Competitive Ratio = 12 / 4 = 3.0 = k (Tight!)' : 'Lower bound rho >= k for any deterministic rule'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  Fiat et al. Randomized Marking (2 H_k)
                </text>
                <rect x="450" y="92" width="346" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="113" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Phase of k=3 distinct pages | Evict random UNMARKED
                </text>
                <text x="623" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'c_i clean pages + (k - c_i) stale pages in phase' : 'Marked pages stay locked until phase reset'}
                </text>

                <rect x="450" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="185" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'E[misses] <= c_i * (1 + 1/2 + ... + 1/k) = c_i * H_k' : 'Harmonic probability of hitting evicted slot'}
                </text>
                <text x="623" y="208" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'OPT >= c_i / 2 -> Expected Ratio <= 2 H_k = O(log k)' : 'Advance to Step 1 to see harmonic bound'}
                </text>
              </g>
            )}

            {/* MODE A.3: Adaptive Adversary Trap */}
            {mode === 'classic' && classicPreset.kind === 'adaptive' && (
              <g className="algo13-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--accent)">
                  Step t: Randomized Cache Eviction
                </text>
                <rect x="44" y="92" width="346" height="60" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                <text x="217" y="114" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Cache holds {'{'}A, B, C{'}'} -&gt; Request D arrives
                </text>
                <text x="217" y="135" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Coin flip evicts page B (now missing from cache)' : 'Random eviction hides choice from Oblivious only'}
                </text>

                <rect x="44" y="164" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="187" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'New Cache: {A, C, D} | Evicted: B' : 'Cache state after step t'}
                </text>
                <text x="217" y="210" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Adaptive adversary observes eviction B immediately' : 'Wait for adversary response at step t+1'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--danger)">
                  Step t+1: Adaptive-Online Counter-Move
                </text>
                <rect x="450" y="92" width="346" height="60" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                <text x="623" y="114" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'Adversary picks sigma_{t+1} = B (100% MISS!)' : 'Adversary chooses next page dynamically'}
                </text>
                <text x="623" y="135" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Marking randomizes B, yet gets caught on next step' : 'Every eviction creates the next targeted miss'}
                </text>

                <rect x="450" y="164" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="187" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'ALG misses every step; Offline OPT faults 1 per k' : 'Ratio comparison vs. OPT'}
                </text>
                <text x="623" y="210" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'O(log k) collapses back to >= k competitive ratio' : 'Advance to Step 1 to see adaptive collapse'}
                </text>
              </g>
            )}

            {/* MODE B.1: Secretary vs Prophet */}
            {mode === 'matching-ml' && mlPreset.kind === 'secretary' && (
              <g className="algo13-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--accent)">
                  Secretary Problem (Ranks Only -&gt; 1/e)
                </text>
                <rect x="44" y="92" width="346" height="60" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                <text x="217" y="114" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Sample r = floor(n/e) ~ 37% (Reject All, Record M*)
                </text>
                <text x="217" y="135" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Hire first candidate i > r with rank(i) > M*' : 'No prior distributions known'}
                </text>

                <rect x="44" y="164" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="187" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Pr[Pick Global Best] -> 1/e ~ 36.79%' : 'Asymptotic success probability'}
                </text>
                <text x="217" y="210" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Too small r hires decoy; too large r skips best' : 'Optimal r/n = 1/e balances both errors'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  Prophet Inequality (Known X_i -&gt; 1/2)
                </text>
                <rect x="450" y="92" width="346" height="60" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="114" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Static Threshold T = 0.5 * E[max_i X_i]
                </text>
                <text x="623" y="135" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Accept first X_i >= T (or median threshold Pr[accept]=1/2)' : 'Distributions X_1..X_n known upfront'}
                </text>

                <rect x="450" y="164" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="187" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'E[ALG] >= 0.50 * E[max X_i] (Tight 1/2 bound!)' : 'Expected value vs. clairvoyant prophet'}
                </text>
                <text x="623" y="210" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Tight example: X1 = 1 w.p. 1, X2 = 1/eps w.p. eps' : 'Advance to Step 1 to compare bounds'}
                </text>
              </g>
            )}

            {/* MODE B.2: AdWords Primal-Dual */}
            {mode === 'matching-ml' && mlPreset.kind === 'adwords' && (
              <g className="algo13-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--warn)">
                  Greedy AdWords Failure (1/2 Ratio)
                </text>
                <rect x="44" y="92" width="346" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                <text x="217" y="113" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  Bidders u1 (B=100), u2 (B=100) | Contested q1..q100
                </text>
                <text x="217" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Greedy drains u1 on q1..q100 (bid $1 vs $0.99)' : 'Ignores remaining budget fraction f_u'}
                </text>

                <rect x="44" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="185" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Late queries q101..q200 only want u1 -> DROPPED!' : 'Late exclusive demand for u1'}
                </text>
                <text x="217" y="208" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">
                  {showObserve ? 'Greedy gets $100 vs OPT $199 (~0.50 ratio)' : '1/2 worst-case trap'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  MSVV Exponential Dual Pricing (1 - 1/e)
                </text>
                <rect x="450" y="92" width="346" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Price p_u = (e^(f_u) - 1)/(e - 1), f_u = spent / B_u
                </text>
                <text x="623" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'As u1 fills, 1*(1-p_u1) drops below 0.99*(1-p_u2)' : 'Dynamic reduced bid balances budgets'}
                </text>

                <rect x="450" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="185" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Balances u1 & u2 -> preserves u1 for late queries' : 'Online Primal-Dual invariant'}
                </text>
                <text x="623" y="208" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Weak duality certifies >= (1 - 1/e) ~ 0.632 OPT' : 'Advance to Step 1 to see dual pivot'}
                </text>
              </g>
            )}

            {/* MODE B.3: ML-Augmented Ski Pareto */}
            {mode === 'matching-ml' && mlPreset.kind === 'ml-ski' && (
              <g className="algo13-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  Consistency Case (ML Prediction Correct: T = 25)
                </text>
                <rect x="44" y="92" width="346" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="217" y="113" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  lambda = 0.4, B = 10 -&gt; Buy Day ceil(0.4 * 10) = 4
                </text>
                <text x="217" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Rent Days 1..3 ($3) + Buy Day 4 ($10) = $13 total' : 'ML says T_hat = 25 >= 10, so buy earlier'}
                </text>

                <rect x="44" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="185" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'OPT(25) = $10 -> Ratio = 13 / 10 = 1.30 <= 1 + lambda' : 'Near-optimal when ML is accurate'}
                </text>
                <text x="217" y="208" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Beats Det 1.90 & Karlin 1.58 whenever ML holds!' : 'Consistency bound = 1 + lambda = 1.40'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--purple)">
                  Robustness Case (ML Lies: True T = 4)
                </text>
                <rect x="450" y="92" width="346" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
                <text x="623" y="113" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                  Season ends Day 4 -&gt; OPT(4) = $4, ALG paid $13
                </text>
                <text x="623" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Worst-case ratio = 13 / 4 = 3.25 <= 1 + 1/lambda' : 'Bounded worst-case under distribution shift'}
                </text>

                <rect x="450" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="185" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Bounded at 3.50x (vs. 10x if blindly buying day 1!)' : 'Pareto frontier via lambda in (0, 1]'}
                </text>
                <text x="623" y="208" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">
                  {showObserve ? 'Smooth interpolation: lambda -> 1 recovers Det 2.0' : 'Advance to Step 1 to see Pareto proof'}
                </text>
              </g>
            )}

            <rect x="26" y="272" width="788" height="24" rx="12" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x="420" y="288" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              {showObserve ? currentBottomPill : 'Step 0 (Predict): Commit to an answer above before advancing to Step 1'}
            </text>
          </svg>
        </div>

        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {showExplain ? (
              !hasPred || matched ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : null}
            <div>
              <strong>{STEP_LABELS[step]}:</strong>{' '}
              {mode === 'classic' ? classicPreset.stepSummaries[step] : mlPreset.stepSummaries[step]}
              {showExplain && (
                <div style={{ marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                  Verdict: {mode === 'classic' ? classicPreset.verdict : mlPreset.verdict}
                  {hasPred && !matched && (
                    <span style={{ color: 'var(--warn)', marginLeft: '0.5rem' }}>
                      (Your Step-0 prediction differed — compare the trace above!)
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
