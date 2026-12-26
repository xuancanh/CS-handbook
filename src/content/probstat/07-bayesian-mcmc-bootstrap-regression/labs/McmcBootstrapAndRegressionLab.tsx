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

type PresetId = 'beta-shrinkage' | 'mcmc-mixing' | 'p99-bootstrap' | 'collider-bias';
type PredictionChoice =
  | 'shrinkage-ranks-y-higher'
  | 'hmc-beats-mh-mixing'
  | 'iid-underestimates-ci'
  | 'collider-induces-spurious-slope';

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
  { id: 'shrinkage-ranks-y-higher', label: 'Shrinkage ranks Ad Y > Ad X' },
  { id: 'hmc-beats-mh-mixing', label: 'HMC–NUTS mixes fast; MH stalls' },
  { id: 'iid-underestimates-ci', label: 'i.i.d. CI too narrow (under-covers)' },
  { id: 'collider-induces-spurious-slope', label: 'Collider creates spurious −0.62 slope' },
];

const PRESETS: Record<PresetId, LabPreset> = {
  'beta-shrinkage': {
    id: 'beta-shrinkage',
    shortLabel: '1. Beta–Binomial Shrinkage',
    title: 'Empirical Bayes Beta–Binomial Updating for Click-Through Rate (CTR) Ranking',
    subtitleMeta: 'Prior Beta(2, 18) · Mean 10.0% · Pseudo-count = 20',
    questionStem:
      'Ad X has 1/2 clicks (50.0% raw Maximum Likelihood Estimation [MLE]) and Ad Y has 150/1,000 clicks (15.0% raw MLE) under a Beta(2, 18) prior (mean 10%). Which ad earns the higher posterior mean CTR?',
    truth: 'shrinkage-ranks-y-higher',
    stepSummaries: [
      'Compare raw sample proportions: Ad X sits at 1/2 = 50.0% and Ad Y sits at 150/1,000 = 15.0%. Predict which ad ranks higher after a conjugate Beta(2, 18) update.',
      'Under MLE alone, Ad X looks 3.3× better—yet n = 2 gives huge sampling variance (a single lucky click drives 50%). Meanwhile, Beta(2, 18) encodes 20 prior pseudo-impressions at 10.0% CTR.',
      'Conjugate update Beta(α₀ + k, β₀ + n − k): Ad X moves to Beta(3, 19) with posterior mean 3/22 = 13.6% (95% Credible Interval [3.1%, 30.1%]); Ad Y moves to Beta(152, 868) with mean 152/1,020 = 14.9% (95% Credible Interval [12.8%, 17.2%]).',
      'Verdict: Posterior shrinkage pulls small-sample Ad X strongly toward the 10% prior, ranking steady Ad Y (14.9%) above noisy Ad X (13.6%) while preserving exact uncertainty intervals.',
    ],
    verdictDetail:
      'E[p_X | D] = (2+1)/(20+2) = 13.6% < E[p_Y | D] = (2+150)/(20+1000) = 14.9% — shrinkage weight scales as n/(n + α₀ + β₀).',
  },
  'mcmc-mixing': {
    id: 'mcmc-mixing',
    shortLabel: '2. MH vs. HMC–NUTS Mixing',
    title: 'Markov Chain Monte Carlo (MCMC): Random-Walk Metropolis–Hastings (MH) vs. HMC–NUTS',
    subtitleMeta: 'Correlated Posterior (d = 50, ρ = 0.95) · Cold Start (−2.6, −2.4)',
    questionStem:
      'Both samplers start at (−2.6, −2.4) in a strongly correlated d = 50 posterior (ρ = 0.95). Predict which sampler mixes cleanly to high Effective Sample Size (ESS) and split-R̂ ≤ 1.01:',
    truth: 'hmc-beats-mh-mixing',
    stepSummaries: [
      'Inspect the tilted ρ = 0.95 posterior ridge and the cold start (−2.6, −2.4). Predict how isotropic random-walk Metropolis–Hastings (MH) compares against gradient-guided Hamiltonian Monte Carlo with No-U-Turn Sampler (HMC–NUTS).',
      'Random-walk MH proposes blind isotropic steps: large steps hit the narrow valley wall and get rejected, forcing tiny O(1/d) steps. After 1,000 draws, MH barely crawls along the ridge (R̂ = 1.48, ESS = 19).',
      'HMC–NUTS augments θ with momentum r and integrates Hamiltonian dynamics using gradients ∇ log π(θ), gliding end-to-end across the curved ridge in O(d^(1/4)) evaluations (R̂ = 1.002, ESS = 780).',
      'Verdict: Random-walk MH suffers an O(d²) mixing bottleneck in high-dimensional correlated geometries; HMC–NUTS exploits gradient geometry to eliminate diffusive wandering.',
    ],
    verdictDetail:
      'MH achieves only ESS = 19 / 1,000 (R̂ = 1.48, failed convergence); HMC–NUTS achieves ESS = 780 / 1,000 (R̂ = 1.002).',
  },
  'p99-bootstrap': {
    id: 'p99-bootstrap',
    shortLabel: '3. p99 Latency Bootstrap',
    title: 'Nonparametric 99th Percentile (p99) Latency Bootstrap: Naive i.i.d. vs. Cluster Resampling',
    subtitleMeta: 'n = 200 requests across 20 sessions (ρ_session = 0.65) · Observed p99 = 184 ms',
    questionStem:
      'Requests within a user session share connection and cache state (ρ = 0.65), and you bootstrap a 95% Confidence Interval (CI) for p99 latency (184 ms). What happens if you resample individual requests (i.i.d.) instead of whole sessions?',
    truth: 'iid-underestimates-ci',
    stepSummaries: [
      'Observed latency has p99 = 184 ms across 20 user sessions (10 requests/session). Predict how a naive independent and identically distributed (i.i.d.) request bootstrap compares to a Session-Cluster Bootstrap.',
      'Naive i.i.d. bootstrap breaks within-session correlation, pretending you observed 200 independent draws instead of ~20 correlated clusters—producing a deceptively tight resampling distribution.',
      'Comparison (B = 2,000 resamples): i.i.d. 95% CI is [166, 204] ms (width 38 ms, actual coverage ~71%!), whereas Cluster Bootstrap resamples whole sessions to give [148, 238] ms (width 90 ms, ~94.8% coverage).',
      'Verdict: Always resample at the independent unit (user, session, or time block). Naive i.i.d. bootstrap on clustered/time-series telemetry severely underestimates tail uncertainty.',
    ],
    verdictDetail:
      'Naive i.i.d. CI [166, 204] ms misses the true tail spread (~71% coverage); Cluster Bootstrap [148, 238] ms restores ~95% coverage.',
  },
  'collider-bias': {
    id: 'collider-bias',
    shortLabel: '4. Collider / Berkson Bias',
    title: 'Regression Diagnostics: Collider Conditioning (Berkson’s Paradox) in a Causal DAG',
    subtitleMeta: 'n = 400 Services · True Slope β(Q → S) = 0.00 · Screening Collider C',
    questionStem:
      'In the true Directed Acyclic Graph (DAG), Code Quality (Q) and System Speed (S) are independent (slope = 0.00), and both boost Passing Screening (C). If you regress S on Q while conditioning on C = 1, what slope appears?',
    truth: 'collider-induces-spurious-slope',
    stepSummaries: [
      'Inspect the Causal DAG (Q → C ← S) and all n = 400 services. Predict what happens to the estimated Ordinary Least Squares (OLS) slope of S on Q if you filter or control for collider C = 1.',
      'Across the full unconditional population (n = 400), Q and S are uncorrelated: the OLS line is flat at β̂_all = +0.02 (p = 0.74), matching the true zero causal effect.',
      'Conditioning on C = 1 (keeping only services passing threshold Q + S > τ) truncates the lower-left corner. Among survivors, low Q requires high S, inducing a spurious negative slope β̂_{|C=1} = −0.62 (p < 0.001)!',
      'Verdict: Never condition on a collider (common effect) in regression or sample selection! Unlike confounders (which must be adjusted), adjusting for a collider fabricates bias.',
    ],
    verdictDetail:
      'Unconditional slope β̂ = +0.02 (true 0.00); conditioning on collider C = 1 induces spurious β̂ = −0.62 (Berkson’s Paradox).',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Baseline / Mechanism',
  '3. Compare & Diagnose',
  '4. Verdict & Explain',
] as const;

// Deterministic MH vs HMC trajectories in normalized [-3, 3]^2 coordinates
const MH_POINTS: [number, number][] = [
  [-2.6, -2.4],
  [-2.48, -2.35],
  [-2.42, -2.28],
  [-2.35, -2.32],
  [-2.25, -2.18],
  [-2.18, -2.05],
  [-2.08, -2.10],
  [-1.95, -1.92],
  [-1.88, -1.80],
  [-1.75, -1.78],
  [-1.68, -1.60],
  [-1.56, -1.52],
  [-1.48, -1.42],
  [-1.40, -1.35],
  [-1.32, -1.24],
  [-1.22, -1.18],
];

const HMC_POINTS: [number, number][] = [
  [-2.6, -2.4],
  [-1.3, -1.2],
  [0.2, 0.3],
  [1.7, 1.55],
  [0.9, 1.05],
  [-0.55, -0.45],
  [-1.8, -1.7],
  [-0.2, -0.35],
  [1.25, 1.15],
  [0.45, 0.55],
  [-0.95, -0.85],
  [0.15, 0.05],
];

// Deterministic scatter points for Collider / Berkson's Paradox (Q in [0,10], S in [0,10])
const COLLIDER_POINTS: { q: number; s: number; selected: boolean }[] = Array.from({ length: 64 }, (_, i) => {
  // Deterministic low-discrepancy grid + jitter
  const gx = (i % 8) + 0.5;
  const gy = Math.floor(i / 8) + 0.5;
  const jx = Math.sin(i * 1.93) * 0.42;
  const jy = Math.cos(i * 2.71) * 0.42;
  const q = Math.max(0.4, Math.min(9.6, gx * 1.18 + jx));
  const s = Math.max(0.4, Math.min(9.6, gy * 1.18 + jy));
  return { q, s, selected: q + s > 10.6 };
});

export function McmcBootstrapAndRegressionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('beta-shrinkage');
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
        '.ch7-lab-anim',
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
      title="Interactive Computational Inference Lab: Shrinkage, MCMC, p99 Bootstrap & Colliders"
      badge="Computational Inference · Predict–Observe–Explain (POE)"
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
        {/* Preset & Step Selectors */}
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

        {/* Prediction Question Stem Directly ABOVE Predict: Buttons */}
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

        {/* Preset-Specific Interactive SVG Panel */}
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

          {presetId === 'beta-shrinkage' && (
            <BetaShrinkageSvg showBaseline={showBaseline} showComparison={showComparison} showVerdict={showVerdict} />
          )}
          {presetId === 'mcmc-mixing' && (
            <McmcMixingSvg showBaseline={showBaseline} showComparison={showComparison} />
          )}
          {presetId === 'p99-bootstrap' && (
            <P99BootstrapSvg showBaseline={showBaseline} showComparison={showComparison} showVerdict={showVerdict} />
          )}
          {presetId === 'collider-bias' && (
            <ColliderBiasSvg showBaseline={showBaseline} showComparison={showComparison} />
          )}
        </div>

        {/* Step Explanation & Verdict Banner */}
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
              <div
                className="mono"
                style={{
                  fontSize: '0.77rem',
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
                      : `Your prediction (${PREDICTION_OPTIONS.find((o) => o.id === prediction)?.label}) differed — Answer: ${truthLabel}`}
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

function BetaShrinkageSvg({
  showBaseline,
  showComparison,
  showVerdict,
}: {
  showBaseline: boolean;
  showComparison: boolean;
  showVerdict: boolean;
}) {
  // CTR axis 0%..60% mapped to x in [62..540]
  const mapX = (ctrPct: number) => 62 + (ctrPct / 60) * 478;
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Beta-Binomial shrinkage comparing raw MLE vs posterior means for Ad X (1/2) and Ad Y (150/1000)"
    >
      <rect x="10" y="8" width="552" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
        Posterior CTR Densities &amp; Shrinkage Toward Beta(2, 18) Prior (Mean 10.0%)
      </text>

      {/* Baseline axis */}
      <line x1="62" y1="184" x2="540" y2="184" stroke="var(--border-strong)" strokeWidth="1.4" />
      {[0, 10, 20, 30, 40, 50, 60].map((pct) => (
        <g key={pct}>
          <line x1={mapX(pct)} y1="42" x2={mapX(pct)} y2="184" stroke="var(--border)" strokeDasharray="3 3" />
          <text x={mapX(pct)} y="199" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {pct}%
          </text>
        </g>
      ))}

      {/* Prior curve Beta(2,18) peaking near 5-10% */}
      <path
        d="M 62 184 Q 96 108 142 132 Q 204 176 286 184 Z"
        fill="var(--accent-soft)"
        fillOpacity="0.55"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
      />
      <text x="148" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Prior Beta(2,18): 10%
      </text>

      {/* Raw MLE markers (Step >= 1) */}
      {showBaseline && (
        <g className="ch7-lab-anim">
          <line x1={mapX(50)} y1="48" x2={mapX(50)} y2="184" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
          <rect x={mapX(50) - 52} y="44" width="104" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
          <text x={mapX(50)} y="56" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            Ad X MLE: 50.0%
          </text>

          <line x1={mapX(15)} y1="68" x2={mapX(15)} y2="184" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="4 3" />
        </g>
      )}

      {/* Posterior curves (Step >= 2) */}
      {showComparison && (
        <g className="ch7-lab-anim">
          {/* Ad X Posterior Beta(3,19): wide, mean 13.6% */}
          <path
            d="M 68 184 Q 134 94 170 112 Q 252 162 346 184 Z"
            fill="var(--warn-soft)"
            fillOpacity="0.58"
            stroke="var(--warn)"
            strokeWidth="2.2"
          />
          <line x1={mapX(13.6)} y1="104" x2={mapX(13.6)} y2="184" stroke="var(--warn)" strokeWidth="2" />
          <rect x={mapX(13.6) + 12} y="82" width="136" height="18" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
          <text x={mapX(13.6) + 80} y="94" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            Ad X Post: 13.6%
          </text>

          {/* Ad Y Posterior Beta(152,868): tall narrow spike at 14.9% */}
          <path
            d={`M ${mapX(11.5)} 184 Q ${mapX(14.0)} 76 ${mapX(14.9)} 54 Q ${mapX(15.8)} 76 ${mapX(18.5)} 184 Z`}
            fill="var(--ok-soft)"
            fillOpacity="0.72"
            stroke="var(--ok)"
            strokeWidth="2.4"
          />
          <rect x={mapX(14.9) + 14} y="52" width="136" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={mapX(14.9) + 82} y="64" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            Ad Y Post: 14.9%
          </text>
        </g>
      )}

      {/* Right Summary Panel */}
      <rect x="574" y="8" width="236" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="590" y="28" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Shrinkage Accounting
      </text>

      <rect x="588" y="42" width="208" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="598" y="59" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Ad X: 1 / 2 clicks (n = 2)
      </text>
      <text x="598" y="75" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Raw MLE: 50.0% (noisy)
      </text>
      <text x="598" y="90" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {showComparison ? 'Post: (2+1)/(20+2) = 13.6%' : 'Post: waiting for update'}
      </text>
      <text x="598" y="105" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        {showComparison ? '95% Credible: [3.1%, 30.1%]' : 'Prior weight = 20 / 22 (91%)'}
      </text>

      <rect x="588" y="122" width="208" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="598" y="139" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ad Y: 150 / 1,000 clicks
      </text>
      <text x="598" y="155" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Raw MLE: 15.0%
      </text>
      <text x="598" y="170" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {showComparison ? 'Post: (2+150)/1020 = 14.9%' : 'Post: waiting for update'}
      </text>
      <text x="598" y="185" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        {showComparison ? '95% Credible: [12.8%, 17.2%]' : 'Data weight = 1000/1020 (98%)'}
      </text>

      {showVerdict && (
        <text x="692" y="210" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          Rank Flipped: Ad Y (14.9%) &gt; Ad X (13.6%)
        </text>
      )}
    </svg>
  );
}

function McmcMixingSvg({
  showBaseline,
  showComparison,
}: {
  showBaseline: boolean;
  showComparison: boolean;
}) {
  const toSvgX = (u: number) => 285 + u * 72;
  const toSvgY = (v: number) => 122 - v * 28;
  const mhPath = MH_POINTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toSvgX(p[0]).toFixed(1)} ${toSvgY(p[1]).toFixed(1)}`).join(' ');
  const hmcPath = HMC_POINTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toSvgX(p[0]).toFixed(1)} ${toSvgY(p[1]).toFixed(1)}`).join(' ');

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Correlated 2D posterior ridge showing Random-Walk Metropolis-Hastings stalling vs HMC-NUTS mixing rapidly"
    >
      <rect x="10" y="8" width="540" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
        Correlated Posterior Geometry (ρ = 0.95): Random-Walk vs. Gradient Trajectory
      </text>

      {/* Tilted Gaussian contour ellipses centered at (285, 122) */}
      <g transform="translate(285 122) rotate(-21)">
        <ellipse cx="0" cy="0" rx="220" ry="42" fill="var(--accent-soft)" fillOpacity="0.45" stroke="var(--accent-border)" strokeWidth="1.3" />
        <ellipse cx="0" cy="0" rx="145" ry="26" fill="var(--accent-soft)" fillOpacity="0.55" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="4 3" />
        <ellipse cx="0" cy="0" rx="70" ry="12" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
      </g>

      {/* Cold start marker */}
      <circle cx={toSvgX(-2.6)} cy={toSvgY(-2.4)} r="5.5" fill="var(--danger)" />
      <text x={toSvgX(-2.6) + 10} y={toSvgY(-2.4) + 14} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Cold start (−2.6, −2.4)
      </text>

      {/* Random-walk MH path (Step >= 1) */}
      {showBaseline && (
        <g className="ch7-lab-anim">
          <path d={mhPath} fill="none" stroke="var(--warn)" strokeWidth="2.4" />
          {MH_POINTS.map((p, idx) => (
            <circle key={idx} cx={toSvgX(p[0])} cy={toSvgY(p[1])} r="2.6" fill="var(--warn)" />
          ))}
          <rect x="66" y="138" width="142" height="19" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
          <text x="137" y="151" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            MH: Trapped in tail!
          </text>
        </g>
      )}

      {/* HMC-NUTS path (Step >= 2) */}
      {showComparison && (
        <g className="ch7-lab-anim">
          <path d={hmcPath} fill="none" stroke="var(--teal)" strokeWidth="2.2" />
          {HMC_POINTS.map((p, idx) => (
            <circle key={idx} cx={toSvgX(p[0])} cy={toSvgY(p[1])} r="3.4" fill="var(--teal)" />
          ))}
          <rect x="336" y="42" width="194" height="19" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
          <text x="433" y="55" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
            HMC–NUTS: Traverses full ridge
          </text>
        </g>
      )}

      {/* Right Diagnostics Panel */}
      <rect x="562" y="8" width="248" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="578" y="28" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Convergence Diagnostics (1,000 draws)
      </text>

      <rect x="576" y="42" width="220" height="76" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="586" y="59" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Metropolis–Hastings (Random Walk)
      </text>
      <text x="586" y="76" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showBaseline ? 'Split R̂ = 1.48  (FAIL > 1.01)' : 'Split R̂ = evaluating...'}
      </text>
      <text x="586" y="92" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        {showBaseline ? 'ESS = 19 / 1,000 (1.9% eff.)' : 'ESS = evaluating...'}
      </text>
      <text x="586" y="108" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Mixing cost: O(d²) steps
      </text>

      <rect x="576" y="128" width="220" height="80" rx="7" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="586" y="145" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        HMC–NUTS (Gradient + Momentum)
      </text>
      <text x="586" y="162" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        {showComparison ? 'Split R̂ = 1.002 (PASS ≤ 1.01)' : 'Split R̂ = waiting for Step 3'}
      </text>
      <text x="586" y="178" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        {showComparison ? 'ESS = 780 / 1,000 (41× MH!)' : 'ESS = waiting for Step 3'}
      </text>
      <text x="586" y="194" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Mixing cost: O(d^(1/4)) evals
      </text>
    </svg>
  );
}

function P99BootstrapSvg({
  showBaseline,
  showComparison,
  showVerdict,
}: {
  showBaseline: boolean;
  showComparison: boolean;
  showVerdict: boolean;
}) {
  // Latency ms [130..255] mapped to x in [52..540]
  const mapMs = (ms: number) => 52 + ((ms - 130) / 125) * 488;
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Bootstrap p99 sampling distributions comparing narrow i.i.d. bootstrap CI against wider session-cluster bootstrap CI"
    >
      <rect x="10" y="8" width="546" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
        Bootstrap Sampling Distribution of 99th Percentile Latency (B = 2,000)
      </text>

      {/* Axis */}
      <line x1="52" y1="184" x2="540" y2="184" stroke="var(--border-strong)" strokeWidth="1.4" />
      {[140, 160, 180, 200, 220, 240].map((ms) => (
        <g key={ms}>
          <line x1={mapMs(ms)} y1="42" x2={mapMs(ms)} y2="184" stroke="var(--border)" strokeDasharray="3 3" />
          <text x={mapMs(ms)} y="199" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {ms} ms
          </text>
        </g>
      ))}

      {/* Observed p99 vertical line */}
      <line x1={mapMs(184)} y1="44" x2={mapMs(184)} y2="184" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x={mapMs(184) - 52} y="42" width="104" height="17" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x={mapMs(184)} y="54" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Obs p99 = 184 ms
      </text>

      {/* Naive i.i.d. curve (Step >= 1) */}
      {showBaseline && (
        <g className="ch7-lab-anim">
          <path
            d={`M ${mapMs(155)} 184 Q ${mapMs(170)} 110 ${mapMs(184)} 68 Q ${mapMs(198)} 110 ${mapMs(214)} 184 Z`}
            fill="var(--danger-soft)"
            fillOpacity="0.58"
            stroke="var(--danger)"
            strokeWidth="2.2"
            strokeDasharray="5 3"
          />
          {/* i.i.d. CI bracket */}
          <line x1={mapMs(166)} y1="168" x2={mapMs(204)} y2="168" stroke="var(--danger)" strokeWidth="3" />
          <line x1={mapMs(166)} y1="162" x2={mapMs(166)} y2="174" stroke="var(--danger)" strokeWidth="2.2" />
          <line x1={mapMs(204)} y1="162" x2={mapMs(204)} y2="174" stroke="var(--danger)" strokeWidth="2.2" />
          <text x={mapMs(208)} y="102" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            i.i.d.: [166, 204]
          </text>
        </g>
      )}

      {/* Cluster Bootstrap curve (Step >= 2) */}
      {showComparison && (
        <g className="ch7-lab-anim">
          <path
            d={`M ${mapMs(136)} 184 Q ${mapMs(162)} 126 ${mapMs(186)} 106 Q ${mapMs(216)} 126 ${mapMs(248)} 184 Z`}
            fill="var(--teal-soft)"
            fillOpacity="0.5"
            stroke="var(--teal)"
            strokeWidth="2.4"
          />
          <line x1={mapMs(148)} y1="150" x2={mapMs(238)} y2="150" stroke="var(--teal)" strokeWidth="3" />
          <line x1={mapMs(148)} y1="144" x2={mapMs(148)} y2="156" stroke="var(--teal)" strokeWidth="2.2" />
          <line x1={mapMs(238)} y1="144" x2={mapMs(238)} y2="156" stroke="var(--teal)" strokeWidth="2.2" />
          <rect x={mapMs(212)} y="114" width="128" height="18" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
          <text x={mapMs(212) + 64} y="126" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
            Cluster: [148, 238]
          </text>
        </g>
      )}

      {/* Right Summary Panel */}
      <rect x="568" y="8" width="242" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="582" y="28" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Resampling Coverage Audit
      </text>

      <rect x="582" y="42" width="214" height="76" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="592" y="59" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Naive i.i.d. (Resample Requests)
      </text>
      <text x="592" y="75" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showBaseline ? '95% CI: [166, 204] ms (w=38)' : '95% CI: computing...'}
      </text>
      <text x="592" y="91" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        {showBaseline ? 'True coverage: ~71% (FAIL!)' : 'Ignores ρ_session = 0.65'}
      </text>
      <text x="592" y="107" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Overconfident tail bounds
      </text>

      <rect x="582" y="126" width="214" height="82" rx="7" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="592" y="143" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Cluster Bootstrap (Resample Sessions)
      </text>
      <text x="592" y="159" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        {showComparison ? '95% CI: [148, 238] ms (w=90)' : '95% CI: waiting for Step 3'}
      </text>
      <text x="592" y="175" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        {showComparison ? 'True coverage: ~94.8% (PASS)' : 'Preserves session correlation'}
      </text>
      {showVerdict && (
        <text x="592" y="196" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
          Resample independent units!
        </text>
      )}
    </svg>
  );
}

function ColliderBiasSvg({
  showBaseline,
  showComparison,
}: {
  showBaseline: boolean;
  showComparison: boolean;
}) {
  // Scatter plot coordinates: Q in [0..10] -> x in [335..788], S in [0..10] -> y in [186..38]
  const mapQ = (q: number) => 335 + (q / 10) * 453;
  const mapS = (s: number) => 186 - (s / 10) * 146;

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Causal DAG Q -> C <- S and scatter plot showing zero population correlation vs negative slope after conditioning on collider C"
    >
      {/* Left: Causal DAG */}
      <rect x="10" y="8" width="272" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="28" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Causal DAG (Q → C ← S)
      </text>
      <text x="24" y="44" fontSize="9" fill="var(--text-muted)">
        {showComparison ? 'Conditioning on [C] opens collider path!' : 'Unconditional path Q — C — S is blocked'}
      </text>

      <defs>
        <marker id="ch7-dag-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Nodes Q and S */}
      <rect x="28" y="64" width="96" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="76" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Quality (Q)
      </text>
      <text x="76" y="93" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Independent
      </text>

      <rect x="168" y="64" width="96" height="36" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="216" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Speed (S)
      </text>
      <text x="216" y="93" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Independent
      </text>

      {/* Arrows to Collider C */}
      <line x1="88" y1="100" x2="128" y2="146" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ch7-dag-arr)" />
      <line x1="204" y1="100" x2="164" y2="146" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ch7-dag-arr)" />

      {/* Collider Node C */}
      <rect
        x="80"
        y="148"
        width="132"
        height="40"
        rx="7"
        fill={showComparison ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
        stroke={showComparison ? 'var(--danger)' : 'var(--border-strong)'}
        strokeWidth={showComparison ? 2.2 : 1.5}
      />
      <text
        x="146"
        y="165"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill={showComparison ? 'var(--danger)' : 'var(--text)'}
      >
        {showComparison ? '[C = 1] Conditioned!' : 'Collider C (Q + S > τ)'}
      </text>
      <text x="146" y="179" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        {showComparison ? 'Spurious link Q ↔ S opened' : 'Blocked by default'}
      </text>

      {/* Right: Scatter Plot */}
      <rect x="294" y="8" width="516" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="310" y="28" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Scatter &amp; Regression Slope: All Services vs. Filtered Collider C = 1
      </text>

      {/* Axes */}
      <line x1="335" y1="186" x2="788" y2="186" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="335" y1="38" x2="335" y2="186" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="562" y="206" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Code Quality (Q) →
      </text>
      <text x="315" y="116" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)" transform="rotate(-90 315 116)">
        Speed (S) →
      </text>

      {/* Selection boundary Q + S = 10.6 */}
      {showComparison && (
        <line
          x1={mapQ(0.6)}
          y1={mapS(10)}
          x2={mapQ(10)}
          y2={mapS(0.6)}
          stroke="var(--danger)"
          strokeWidth="1.5"
          strokeDasharray="5 3"
        />
      )}

      {/* Scatter points */}
      {COLLIDER_POINTS.map((pt, idx) => {
        const dimmed = showComparison && !pt.selected;
        const highlighted = showComparison && pt.selected;
        return (
          <circle
            key={idx}
            cx={mapQ(pt.q)}
            cy={mapS(pt.s)}
            r={highlighted ? 3.8 : 2.9}
            fill={highlighted ? 'var(--danger)' : 'var(--accent)'}
            fillOpacity={dimmed ? 0.16 : highlighted ? 0.85 : 0.6}
          />
        );
      })}

      {/* Unconditional flat line (Step >= 1) */}
      {showBaseline && (
        <g className="ch7-lab-anim">
          <line x1={mapQ(0.8)} y1={mapS(5.1)} x2={mapQ(9.2)} y2={mapS(5.25)} stroke="var(--ok)" strokeWidth="2.4" />
          <rect x="632" y="96" width="158" height="19" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x="711" y="109" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            All n=400: β̂ = +0.02
          </text>
        </g>
      )}

      {/* Conditioned negative line (Step >= 2) */}
      {showComparison && (
        <g className="ch7-lab-anim">
          <line x1={mapQ(2.4)} y1={mapS(9.2)} x2={mapQ(9.4)} y2={mapS(4.85)} stroke="var(--danger)" strokeWidth="2.6" />
          <rect x="614" y="42" width="176" height="19" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
          <text x="702" y="55" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            Given C=1: β̂ = −0.62!
          </text>
        </g>
      )}
    </svg>
  );
}
