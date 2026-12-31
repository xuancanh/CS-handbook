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

type PresetId =
  | 'inspection-paradox'
  | 'ost-peeking-eprocess'
  | 'kelly-drawdown'
  | 'aipw-positivity';

type PredictionChoice =
  | 'wait-exceeds-half-mean'
  | 'eprocess-bounds-peeking'
  | 'double-kelly-zero-growth'
  | 'extreme-propensity-blows-ipw';

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitleMeta: string;
  questionStem: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'wait-exceeds-half-mean', label: 'Bursty bus wait jumps to 16.25 min (> 3× naive 5 min)' },
  { id: 'eprocess-bounds-peeking', label: 'Unbounded OST fails; E-process caps peeking ≤ α' },
  { id: 'double-kelly-zero-growth', label: 'Half-Kelly keeps 75% growth; 2× Kelly hits 0% net growth' },
  { id: 'extreme-propensity-blows-ipw', label: 'e(x)=0.02 gives 50× IPW weight; AIPW + trim stabilizes' },
];

const PRESETS: Record<PresetId, LabPreset> = {
  'inspection-paradox': {
    id: 'inspection-paradox',
    shortLabel: '1. Inspection Paradox & PASTA',
    title: 'Renewal Residual Life: Deterministic Headway vs. Bursty Bus Intervals',
    subtitleMeta: 'Mean Headway E[S] = 10.0 min · Deterministic (C_v² = 0) vs. 80%×2.5m + 20%×40m (C_v² = 2.25)',
    questionStem:
      'Both bus schedules average E[S] = 10.0 min between buses. If you arrive at a random uniform time, predict your expected wait E[W] under the bursty schedule (80% at 2.5 min, 20% at 40 min):',
    truth: 'wait-exceeds-half-mean',
    stepSummaries: [
      'Compare two schedules with identical E[S] = 10.0 min. A naive guess assumes E[W] = E[S]/2 = 5.0 min for both. Predict what happens when headways have variance.',
      'Deterministic 10-min schedule (C_v² = 0): every interval has length 10, so uniform arrival yields E[W] = E[S²]/(2E[S]) = 100/20 = 5.00 min exactly.',
      'Bursty schedule (80% × 2.5m, 20% × 40m): E[S] = 0.8(2.5) + 0.2(40) = 10.0 min, yet 80% of wall-clock time sits inside the 40-min gaps! E[S²] = 0.8(6.25) + 0.2(1600) = 325, giving E[W] = 325 / 20 = 16.25 min!',
      'Verdict: Length-biased inspection inflates expected wait by (1 + C_v²)/2 = (1 + 2.25)/2 = 1.625× above 10/2? Wait: 16.25 / 5.0 = 3.25×! Meanwhile, Poisson arrivals sample uniformly over time (PASTA).',
    ],
    verdictDetail:
      'Inspection Paradox: E[W] = E[S²]/(2E[S]) = (E[S]/2)(1 + C_v²) = 5.0 × (1 + 2.25) = 16.25 min — 3.25× longer than half the mean!',
  },
  'ost-peeking-eprocess': {
    id: 'ost-peeking-eprocess',
    shortLabel: '2. Doob OST vs. E-Process',
    title: 'Optional Stopping Failure on Unbounded τ vs. Always-Valid E-Process (Ville)',
    subtitleMeta: 'Fair Walk S_n vs. Continuous Peeking (α = 0.05, Threshold 1/α = 20)',
    questionStem:
      'A gambler stops a fair symmetric coin walk at τ = inf{t : S_t = +1} (E[S_τ] = +1 ≠ 0), while an engineer peeks 20 times with a fixed z-test. Predict how OST fails and how an E-process fixes peeking:',
    truth: 'eprocess-bounds-peeking',
    stepSummaries: [
      'Inspect a symmetric martingale S_t (E[S_{t+1}|F_t] = S_t, S_0 = 0) and a continuous A/B monitor checking 20 interim checkpoints at α = 0.05.',
      'For τ = inf{t : S_t = +1}, P(τ < ∞) = 1 so S_τ = +1 almost surely, violating E[S_τ] = S_0 = 0! Why? E[τ] = ∞ and |S_{t∧τ}| is unbounded below, breaking Doob OST.',
      'Similarly, peeking 20 times with fixed |Z_t| > 1.96 inflates false positives from 5% to ~26.4%. By contrast, a nonnegative E-process M_t ≥ 0 with E_{H0}[M_0] = 1 obeys Ville’s inequality: P(∃t: M_t ≥ 20) ≤ 1/20 = 5%!',
      'Verdict: Doob OST requires bounded τ (or bounded increments + E[τ] < ∞). Nonnegative supermartingales (e-processes) turn Ville’s inequality into safe anytime-valid sequential tests.',
    ],
    verdictDetail:
      'Unbounded τ breaks Doob OST (E[τ]=∞); nonnegative e-process M_t ≥ 0 guarantees P(sup_t M_t ≥ 1/α) ≤ α at ANY data-dependent stopping time.',
  },
  'kelly-drawdown': {
    id: 'kelly-drawdown',
    shortLabel: '3. Kelly vs. Half-Kelly',
    title: 'Log-Utility Growth g(f) = r + fμ − ½f²σ²: Half-Kelly vs. Full vs. 2× Overbetting',
    subtitleMeta: 'Edge μ = 8%, Volatility σ = 20% (r = 0%) · Full Kelly f* = μ/σ² = 2.0 vs. Half-Kelly 1.0 vs. 2f* = 4.0',
    questionStem:
      'With excess edge μ = 8% and σ = 20%, Full Kelly is f* = μ/σ² = 2.0 (max log-growth g* = 8.0%/step). Predict the geometric growth and variance of Half-Kelly (0.5 f*) and Double-Kelly (2.0 f*):',
    truth: 'double-kelly-zero-growth',
    stepSummaries: [
      'Compare wealth trajectories W_t across leverage fractions f ∈ {0.5 f*, f*, 2 f*}. Notice the quadratic volatility drag −½ f²σ² in expected log-wealth.',
      'Full Kelly (f* = 2.0) peaks at g(f*) = 0.08 × 2 − 0.5 × 4 × 0.04 = +8.0%/period, yet portfolio std is f*σ = 40%/period, causing frequent 35–50% drawdowns!',
      'Half-Kelly (0.5 f* = 1.0) yields g = 0.08 − 0.5(0.04) = +6.0%/period (75% of max log-growth!) while cutting variance 4× (std = 20%). Double-Kelly (2f* = 4.0) gives g = 0.32 − 0.5(16)(0.04) = 0.00% net growth and negative trajectory under heavy tails!',
      'Verdict: Because g(f) is parabolic around f*, Half-Kelly sacrifices only 25% of growth for 75% less variance, whereas any overestimation > 2f* destroys wealth almost surely.',
    ],
    verdictDetail:
      'Half-Kelly achieves ¾ of peak log-growth (6% vs. 8%) at ¼ the variance; 2× Kelly suffers 100% volatility drag (g(2f*) = 0%) and severe ruin drawdowns.',
  },
  'aipw-positivity': {
    id: 'aipw-positivity',
    shortLabel: '4. AIPW & Positivity Trap',
    title: 'Propensity Score IPW Explosion vs. Doubly Robust AIPW & Overlap Trimming',
    subtitleMeta: 'Observational Confounded Telemetry · Low-Overlap Stratum e(x) = 0.02 (w = 1/0.02 = 50×)',
    questionStem:
      'In a high-latency enterprise stratum, only 2% of users receive treatment (propensity e(x) = 0.02). Predict what happens to raw Inverse Probability Weighting (IPW) versus Doubly Robust AIPW with overlap trimming:',
    truth: 'extreme-propensity-blows-ipw',
    stepSummaries: [
      'Inspect an observational study where Treated (T=1) and Control (T=0) overlap cleanly at e(x) ∈ [0.25, 0.75], except an enterprise tail stratum has e(x) = 0.02.',
      'Raw Horvitz–Thompson IPW assigns weight 1/e(x) = 50× to that single treated user! One noisy outcome spike blows up the variance of τ̂_IPW by > 25×.',
      'Doubly Robust AIPW combines outcome regression μ̂_t(x) with weighted residuals (Y − μ̂_t(X))/e(X): it stays consistent if EITHER μ̂ or ê is correct, and trimming/overlap-weighting (e ∈ [0.05, 0.95]) caps leverage.',
      'Verdict: Always plot propensity overlap histograms before estimating causal lift; if positivity fails for a single unit/geo, switch to Synthetic Control donor weights!',
    ],
    verdictDetail:
      'Positivity violation e(x) = 0.02 creates 50× IPW weights; Doubly Robust AIPW + overlap trimming (or Synthetic Control for single units) prevents variance collapse.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Baseline / Mechanism',
  '3. Stress / Comparison',
  '4. Verdict & Explain',
] as const;

function InspectionParadoxSvg({
  showBaseline,
  showComparison,
  showVerdict,
}: {
  showBaseline: boolean;
  showComparison: boolean;
  showVerdict: boolean;
}) {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Inspection paradox comparing deterministic 10 minute headways versus bursty 2.5 minute and 40 minute headways"
    >
      {/* Left: Deterministic */}
      <rect x="10" y="10" width="390" height="185" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        A. Deterministic Headway: S = 10 min (C_v² = 0)
      </text>
      <text x="24" y="46" fontSize="8.2" fill="var(--text-muted)">
        Equal 10m intervals → uniform arrival sees E[W] = 5.00 min
      </text>

      {/* Timeline blocks */}
      {[0, 1, 2, 3].map((i) => {
        const bx = 28 + i * 88;
        return (
          <g key={i}>
            <rect x={bx} y="74" width="84" height="32" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.2" />
            <text x={bx + 42} y="94" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
              10m
            </text>
          </g>
        );
      })}
      {showBaseline && (
        <g className="ch6-new-anim">
          <rect x="28" y="124" width="352" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--teal-border)" />
          <text x="204" y="144" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
            E[W] = E[S²] / (2·E[S]) = 100 / 20 = 5.00 min
          </text>
          <text x="204" y="164" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
            All intervals equal → zero length-bias distortion
          </text>
        </g>
      )}

      {/* Right: Bursty */}
      <rect
        x="420"
        y="10"
        width="390"
        height="185"
        rx="9"
        fill="var(--bg-elevated)"
        stroke={showComparison ? 'var(--danger)' : 'var(--border-strong)'}
        strokeWidth="1.5"
      />
      <text x="434" y="30" fontSize="10.5" fontWeight="700" fill={showComparison ? 'var(--danger)' : 'var(--text)'}>
        B. Bursty Headway: 80%×2.5m + 20%×40m (E[S] = 10m)
      </text>
      <text x="434" y="46" fontSize="8.2" fill="var(--text-muted)">
        4 short gaps occupy 10m total; 1 huge 40m gap eats 80% of clock time!
      </text>

      {/* 4 short 2.5m blocks = 70px total, 1 long 40m block = 280px */}
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={438 + i * 18}
          y="74"
          width="15"
          height="32"
          rx="3"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1.1"
        />
      ))}
      <rect x="514" y="74" width="278" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="653" y="94" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        40 min gap (80% probability of landing here!)
      </text>

      {showComparison && (
        <g className="ch6-new-anim">
          <rect x="438" y="124" width="354" height="54" rx="6" fill={showVerdict ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke="var(--danger-border)" />
          <text x="615" y="144" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            E[W] = (0.8·6.25 + 0.2·1600) / 20 = 325/20 = 16.25 min
          </text>
          <text x="615" y="164" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
            3.25× naive 5m! Meanwhile Poisson arrivals see true time avg (PASTA)
          </text>
        </g>
      )}
    </svg>
  );
}

function OstPeekingEprocessSvg({
  showBaseline,
  showComparison,
  showVerdict,
}: {
  showBaseline: boolean;
  showComparison: boolean;
  showVerdict: boolean;
}) {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Unbounded stopping time failure of Doob OST versus Ville inequality e-process"
    >
      {/* Left: Unbounded OST trap */}
      <rect x="10" y="10" width="390" height="185" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        A. Fair Walk S_t Stopped at τ = inf&#123;t : S_t = +1&#125;
      </text>
      <text x="24" y="46" fontSize="8.2" fill="var(--text-muted)">
        E[S_&#123;t+1&#125;|F_t] = S_t, yet E[S_τ] = +1 ≠ S_0 = 0
      </text>
      <line x1="32" y1="95" x2="380" y2="95" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="4 3" />
      <line x1="32" y1="68" x2="380" y2="68" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="376" y="63" textAnchor="end" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Target +1 (hit w.p. 1)
      </text>
      <path
        d="M 36 95 L 76 118 L 116 142 L 156 118 L 196 145 L 236 116 L 276 95 L 316 68"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2.2"
      />
      <circle cx="316" cy="68" r="4.5" fill="var(--ok)" />
      {showBaseline && (
        <g className="ch6-new-anim">
          <rect x="28" y="152" width="354" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
          <text x="205" y="172" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            E[τ] = ∞ &amp; unbounded downside ⇒ Doob OST invalidated!
          </text>
        </g>
      )}

      {/* Right: E-process vs Fixed z-test */}
      <rect x="420" y="10" width="390" height="185" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        B. Continuous Peeking: Fixed z-Test vs. E-Process M_t
      </text>
      <text x="434" y="46" fontSize="8.2" fill="var(--text-muted)">
        20 interim looks under H₀ at α = 0.05 (threshold 1/α = 20)
      </text>
      <rect x="438" y="64" width="354" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="450" y="85" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Naive fixed |Z_t| &gt; 1.96 (20 peeks): Type I Error = 26.4% (FAIL)
      </text>

      {showComparison && (
        <g className="ch6-new-anim">
          <rect x="438" y="106" width="354" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x="450" y="128" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            Betting E-Process M_t ≥ 0 (M_t ≥ 20): Type I Error ≤ 5.0%
          </text>
        </g>
      )}

      {showVerdict && (
        <g className="ch6-new-anim">
          <rect x="438" y="152" width="354" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
          <text x="615" y="172" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            Ville: P(∃t: M_t ≥ 1/α) ≤ E[M₀]·α = α ∀ stopping time τ
          </text>
        </g>
      )}
    </svg>
  );
}

function KellyDrawdownSvg({
  showBaseline,
  showComparison,
  showVerdict,
}: {
  showBaseline: boolean;
  showComparison: boolean;
  showVerdict: boolean;
}) {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kelly growth parabola g(f) comparing Half-Kelly, Full Kelly, and 2x Over-Kelly"
    >
      {/* Left: Parabolic growth curve */}
      <rect x="10" y="10" width="400" height="185" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        A. Log-Growth Parabola g(f) = fμ − ½f²σ²
      </text>
      <text x="24" y="45" fontSize="8.1" fill="var(--text-muted)">
        μ = 8%, σ = 20% ⇒ Full Kelly f* = μ/σ² = 2.0 (g* = +8%/yr)
      </text>
      <line x1="42" y1="145" x2="386" y2="145" stroke="var(--border-strong)" strokeWidth="1.3" />
      <path
        d="M 48 145 Q 204 20 360 145"
        fill="var(--accent-soft)"
        fillOpacity="0.35"
        stroke="var(--accent)"
        strokeWidth="2.2"
      />
      <path
        d="M 360 145 Q 372 158 384 174"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.2"
        strokeDasharray="4 3"
      />

      {/* Markers */}
      <circle cx="204" cy="82" r="4.5" fill="var(--accent)" />
      <text x="204" y="72" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        f*=2.0 (+8%)
      </text>

      {showBaseline && (
        <g className="ch6-new-anim">
          <circle cx="126" cy="98" r="4.5" fill="var(--ok)" />
          <text x="96" y="92" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            0.5f* (+6%)
          </text>
        </g>
      )}
      {showComparison && (
        <g className="ch6-new-anim">
          <circle cx="360" cy="145" r="4.5" fill="var(--danger)" />
          <text x="342" y="136" textAnchor="end" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            2f*=4.0 (g=0%!)
          </text>
        </g>
      )}

      <text x="210" y="176" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Leverage f: 0 → 0.5f* (1.0) → f* (2.0) → 2f* (4.0)
      </text>

      {/* Right: Metrics comparison */}
      <rect x="424" y="10" width="386" height="185" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="438" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
        B. Growth vs. Drawdown Stability
      </text>

      <rect x="438" y="46" width="358" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="450" y="62" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Half-Kelly (0.5 f*): g = +6.0% (75% max), σ_port = 20%
      </text>
      <text x="450" y="75" fontSize="7.7" fill="var(--text-secondary)">
        4× lower variance than Full Kelly; resilient to μ/σ² estimation error
      </text>

      {showBaseline && (
        <g className="ch6-new-anim">
          <rect x="438" y="90" width="358" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="450" y="106" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            Full Kelly (1.0 f*): g = +8.0% (100% max), σ_port = 40%
          </text>
          <text x="450" y="119" fontSize="7.7" fill="var(--text-secondary)">
            Brutal 35–50% drawdowns; zero margin for fat-tail or drift error
          </text>
        </g>
      )}

      {showComparison && (
        <g className="ch6-new-anim">
          <rect x="438" y="134" width="358" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x="450" y="152" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            Double-Kelly (2.0 f*): g = 0.0%, σ_port = 80% (RUIN TRAP)
          </text>
          <text x="450" y="168" fontSize="7.7" fill="var(--text-secondary)">
            {showVerdict
              ? 'Any f > 2f* has g(f) < 0: wealth decays to 0 almost surely!'
              : 'Arithmetic edge μ=+32% is erased completely by −½(4f*²σ²) drag'}
          </text>
        </g>
      )}
    </svg>
  );
}

function AipwPositivitySvg({
  showBaseline,
  showComparison,
  showVerdict,
}: {
  showBaseline: boolean;
  showComparison: boolean;
  showVerdict: boolean;
}) {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Propensity positivity violation exploding IPW variance versus Doubly Robust AIPW and Synthetic Control"
    >
      {/* Left: Propensity overlap */}
      <rect x="10" y="10" width="390" height="185" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        A. Propensity Overlap e(x) = P(T=1 | X=x)
      </text>
      <text x="24" y="45" fontSize="8.1" fill="var(--text-muted)">
        Enterprise tail stratum has e(x) = 0.02 ⇒ 1/e(x) = 50× IPW spike!
      </text>
      <line x1="36" y1="138" x2="380" y2="138" stroke="var(--border-strong)" strokeWidth="1.3" />
      {/* Overlap core */}
      <rect x="110" y="66" width="180" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeDasharray="4 3" />
      <text x="200" y="82" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Good Overlap [0.25, 0.75]
      </text>
      <path d="M 116 138 Q 200 78 286 138" fill="var(--teal-soft)" fillOpacity="0.6" stroke="var(--teal)" strokeWidth="1.8" />
      {/* Violation tail */}
      <rect x="38" y="96" width="54" height="42" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="65" y="114" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        e=0.02
      </text>
      <text x="65" y="128" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        50× wt!
      </text>

      {showBaseline && (
        <g className="ch6-new-anim">
          <rect x="28" y="150" width="354" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x="205" y="170" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            Raw IPW SE explodes 5.2× from a single extreme unit!
          </text>
        </g>
      )}

      {/* Right: Remedies */}
      <rect x="420" y="10" width="390" height="185" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        B. Fixes: Doubly Robust AIPW + Overlap / Synthetic Control
      </text>

      <rect x="436" y="48" width="358" height="40" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="448" y="65" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        1. AIPW = μ̂₁−μ̂₀ + T(Y−μ̂₁)/e(X) − (1−T)(Y−μ̂₀)/(1−e(X))
      </text>
      <text x="448" y="79" fontSize="7.6" fill="var(--text-secondary)">
        Unbiased if EITHER outcome model μ̂ OR propensity ê is right
      </text>

      {showComparison && (
        <g className="ch6-new-anim">
          <rect x="436" y="96" width="358" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x="448" y="112" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            2. Crump Trimming e∈[0.05,0.95] / Overlap Weights e(1−e)
          </text>
          <text x="448" y="126" fontSize="7.6" fill="var(--text-secondary)">
            Bounds weights ≤ 20×; stabilizes AIPW variance by &gt; 10×
          </text>
        </g>
      )}

      {showVerdict && (
        <g className="ch6-new-anim">
          <rect x="436" y="142" width="358" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="448" y="159" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            3. Single-Unit Rollout (e=0 or 1)? Use Synthetic Control!
          </text>
          <text x="448" y="173" fontSize="7.6" fill="var(--text-secondary)">
            Convex donor combo w* ≥ 0, ∑w_j=1 matches pre-period trajectory
          </text>
        </g>
      )}
    </svg>
  );
}

export function MartingalesRenewalKellyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('inspection-paradox');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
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
        '.ch6-new-anim',
        { opacity: 0.58, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showBaseline = step >= 1;
  const showComparison = step >= 2;
  const showVerdict = step >= 3;

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = PREDICTION_OPTIONS.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  const bannerClass = !showVerdict
    ? ''
    : prediction === null
    ? 'lab-banner--warn'
    : predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Interactive Stochastic & Quant/Causal Lab: Renewal, OST/E-Processes, Kelly & AIPW"
      badge="Martingales, Renewal, Kelly & Causal · Predict–Observe–Explain (POE)"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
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

        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.78rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
            borderColor: 'var(--accent-border)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {PREDICTION_OPTIONS.map((opt) => (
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

        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
              flexWrap: 'wrap',
              gap: '0.4rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.subtitleMeta}
            </span>
          </div>

          {presetId === 'inspection-paradox' && (
            <InspectionParadoxSvg showBaseline={showBaseline} showComparison={showComparison} showVerdict={showVerdict} />
          )}
          {presetId === 'ost-peeking-eprocess' && (
            <OstPeekingEprocessSvg showBaseline={showBaseline} showComparison={showComparison} showVerdict={showVerdict} />
          )}
          {presetId === 'kelly-drawdown' && (
            <KellyDrawdownSvg showBaseline={showBaseline} showComparison={showComparison} showVerdict={showVerdict} />
          )}
          {presetId === 'aipw-positivity' && (
            <AipwPositivitySvg showBaseline={showBaseline} showComparison={showComparison} showVerdict={showVerdict} />
          )}
        </div>

        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && predictionMatched && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !predictionMatched && (
                <AlertTriangle
                  size={17}
                  style={{ color: prediction === null ? 'var(--warn)' : 'var(--danger)', flexShrink: 0, marginTop: 2 }}
                />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>
            {showVerdict && (
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', paddingLeft: '1.45rem' }}>
                <strong>Prediction Check:</strong>{' '}
                {prediction === null
                  ? `No prediction selected — truth: "${truthLabel}".`
                  : predictionMatched
                  ? `Matched! ${preset.verdictDetail}`
                  : `Selected "${PREDICTION_OPTIONS.find((o) => o.id === prediction)?.label}", whereas truth is "${truthLabel}". ${preset.verdictDetail}`}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
