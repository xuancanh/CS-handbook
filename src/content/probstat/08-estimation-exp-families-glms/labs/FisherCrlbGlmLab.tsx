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
  | 'cauchy-vs-gaussian'
  | 'crlb-efficiency'
  | 'irls-separation'
  | 'poisson-overdispersion';

type PredictionChoice =
  | 'median-beats-mean-on-cauchy'
  | 'rb-hits-near-crlb'
  | 'separation-breaks-wald-se'
  | 'poisson-underestimates-se';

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
  { id: 'median-beats-mean-on-cauchy', label: 'Mean diverges on Cauchy; Median converges' },
  { id: 'rb-hits-near-crlb', label: 'Rao–Blackwell cuts Var ~60× near CRLB' },
  { id: 'separation-breaks-wald-se', label: 'Separation sends β̂→∞ & Wald SE→∞' },
  { id: 'poisson-underestimates-se', label: 'Raw Poisson SE shrinks 2.05× too small' },
];

const PRESETS: Record<PresetId, LabPreset> = {
  'cauchy-vs-gaussian': {
    id: 'cauchy-vs-gaussian',
    shortLabel: '1. Mean vs. Median (Cauchy)',
    title: 'Sample Mean vs. Sample Median: Gaussian Efficiency vs. Cauchy Tail Collapse',
    subtitleMeta: 'N(0, 1) vs. Cauchy(0, 1) · Sample Sizes n = 25 → 100 → 400',
    questionStem:
      'The sample mean beats the sample median on Gaussian data (variance 1/n vs. 1.571/n). What happens to both estimators as n grows from 25 to 400 on heavy-tailed Cauchy(0, 1) data?',
    truth: 'median-beats-mean-on-cauchy',
    stepSummaries: [
      'Compare sample mean (blue) and sample median (teal) across increasing sample sizes n = 25, 100, 400. Predict how Cauchy(0, 1) outliers affect the mean vs. median.',
      'On clean Gaussian N(0, 1) samples, the sample mean achieves the Cramér–Rao bound Var = 1/n (0.0025 at n=400), beating the sample median (Var ≈ π/(2n) = 0.0039, 63.7% efficiency).',
      'On Cauchy(0, 1) tails, the sample mean X̄ itself follows Cauchy(0, 1) for ANY n — its interquartile spread stays fixed at ±1.00! Meanwhile, the sample median shrinks cleanly as Var ≈ π²/(4n) = 0.0062 at n = 400.',
      'Verdict: Efficiency depends on the data-generating tail! Mean dominates on thin-tailed Gaussians, whereas Median resists infinite-variance outliers completely.',
    ],
    verdictDetail:
      'Gaussian relative efficiency(Median/Mean) = 2/π ≈ 63.7%; on Cauchy(0,1), Mean never concentrates while Median converges at O(1/√n).',
  },
  'crlb-efficiency': {
    id: 'crlb-efficiency',
    shortLabel: '2. Rao–Blackwell & CRLB',
    title: 'Sufficiency, Rao–Blackwell UMVUE & Cramér–Rao Lower Bound (CRLB)',
    subtitleMeta: 'Poisson(λ = 2.0), n = 20 · Target θ = P(X = 0) = e⁻² = 0.1353',
    questionStem:
      'To estimate zero-request probability θ = e⁻² from n = 20 Poisson counts, you condition naive unbiased θ̃ = 1{X₁=0} on sufficient statistic S = ∑Xᵢ. Predict the variance reduction vs. CRLB:',
    truth: 'rb-hits-near-crlb',
    stepSummaries: [
      'Compare naive single-bucket indicator θ̃ = 1{X₁=0} against Rao–Blackwell conditioning on S = ∑Xᵢ (total count). Predict how close the conditioned variance gets to the CRLB.',
      'Naive θ̃ = 1{X₁=0} discards 19 of 20 observations! Though unbiased (E[θ̃] = 0.1353), its Bernoulli variance is θ(1−θ) = 0.1170 (SE = 0.342 — useless for SLO gating!).',
      'Rao–Blackwellization yields Uniformly Minimum Variance Unbiased Estimator (UMVUE) θ̂_RB = (1 − 1/n)^S = 0.95^S. Variance plunges 60.7× from 0.1170 to 0.00193 (SE = 0.0439), sitting right above CRLB = 0.00183 (SE = 0.0428)!',
      'Verdict: Conditioning any unbiased estimator on a complete sufficient statistic removes all nuisance noise, collapsing variance right toward the Cramér–Rao floor.',
    ],
    verdictDetail:
      'Naive Var = 0.1170 (64× CRLB) → Rao–Blackwell UMVUE Var = 0.00193 (~5% above finite-sample CRLB = 0.00183).',
  },
  'irls-separation': {
    id: 'irls-separation',
    shortLabel: '3. IRLS & Separation Trap',
    title: 'Logistic GLM Iteratively Reweighted Least Squares (IRLS) & Linear Separation',
    subtitleMeta: 'Canonical Logit Link · Unregularized MLE vs. L2/MAP Penalty (λ = 0.5)',
    questionStem:
      'A binary feature cleanly separates y = 0 (x ≤ 0) from y = 1 (x > 0) in Logistic Regression. Predict what happens to β̂ and the Wald p-value during unregularized IRLS iterations:',
    truth: 'separation-breaks-wald-se',
    stepSummaries: [
      'Inspect a linearly separable dataset (all negatives at x ≤ 0, all positives at x > 0). Predict how Iteratively Reweighted Least Squares (IRLS) behaves without regularization.',
      'In well-mixed overlapping data, IRLS weights Wᵢᵢ = pᵢ(1−pᵢ) remain positive and Newton steps converge in 4 iterations to β̂ = 1.42 (Wald SE = 0.31, p < 10⁻⁵).',
      'Under separation, IRLS drives β̂ → +∞ (2.1 → 4.8 → 9.3 → 16.4) to push σ(βx) → 0/1. Weights pᵢ(1−pᵢ) → 0, Fisher Information collapses to 0, and Wald SE explodes to 2,450 — causing the Hauck–Donner false p = 0.99!',
      'Verdict: Always inspect Likelihood Ratio Tests (LRT) over Wald tests under extreme slopes, and add L2/Ridge (MAP Gaussian prior) or Firth penalization to keep β̂ finite.',
    ],
    verdictDetail:
      'Separation pushes β̂ → ∞ and Wᵢᵢ → 0, making Wald p = 0.99 even when Deviance drops ΔD = 24.8; L2 penalty (λ = 0.5) stabilizes β̂ = 2.64.',
  },
  'poisson-overdispersion': {
    id: 'poisson-overdispersion',
    shortLabel: '4. Poisson Overdispersion',
    title: 'Count Telemetry Overdispersion: Raw Poisson vs. Quasi-Poisson & Negative Binomial',
    subtitleMeta: 'Hourly Error Counts (μ = 12.0, Sample Var s² = 50.4, φ̂ = 4.20)',
    questionStem:
      'Service error counts average μ = 12/hr with bursty variance s² = 50.4 (dispersion φ̂ = 4.20). Predict the distortion in standard errors (SEs) if you fit a standard Poisson GLM:',
    truth: 'poisson-underestimates-se',
    stepSummaries: [
      'Inspect bursty error-rate telemetry where sample variance (50.4) is 4.2× larger than the mean (12.0). Predict how a raw Poisson GLM misstates regression uncertainty.',
      'Standard Poisson GLM locks Var(Y) = μ = 12.0, pretending bursts do not exist. It reports a tight 95% slope CI [+0.12, +0.28] (SE = 0.041, p < 10⁻⁵) — triggering false-alarm deploy rollbacks!',
      'Quasi-Poisson scales Var(Y) = φ̂·μ by φ̂ = 4.20 (widening SE by √4.20 = 2.05× to 0.084), and Negative Binomial (Var = μ + αμ², α = 0.27) yields calibrated 95% CI [+0.03, +0.37], accurately reflecting burst variance.',
      'Verdict: Always compute Pearson dispersion φ̂ = χ²_Pearson/(n−p) after fitting a Poisson GLM; if φ̂ > 1.5, switch to Quasi-Poisson or Negative Binomial.',
    ],
    verdictDetail:
      'Poisson ignores φ̂ = 4.20 overdispersion, underestimating SE by √4.20 = 2.05×; NegBin / Quasi-Poisson restores calibrated intervals.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Baseline / Thin Tail',
  '3. Stress / Comparison',
  '4. Verdict & Explain',
] as const;

export function FisherCrlbGlmLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('cauchy-vs-gaussian');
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
        '.ch6-lab-anim',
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
      title="Interactive Estimation & GLM Lab: Cauchy Tails, CRLB, IRLS Separation & Overdispersion"
      badge="Estimation Theory & GLMs · Predict–Observe–Explain (POE)"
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

          {presetId === 'cauchy-vs-gaussian' && (
            <CauchyGaussianSvg showBaseline={showBaseline} showComparison={showComparison} showVerdict={showVerdict} />
          )}
          {presetId === 'crlb-efficiency' && (
            <CrlbEfficiencySvg showBaseline={showBaseline} showComparison={showComparison} showVerdict={showVerdict} />
          )}
          {presetId === 'irls-separation' && (
            <IrlsSeparationSvg showBaseline={showBaseline} showComparison={showComparison} showVerdict={showVerdict} />
          )}
          {presetId === 'poisson-overdispersion' && (
            <OverdispersionSvg showBaseline={showBaseline} showComparison={showComparison} showVerdict={showVerdict} />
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

function CauchyGaussianSvg({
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
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Sample Mean vs Sample Median dispersion across n=25, 100, 400 under Gaussian vs Cauchy distributions"
    >
      {/* Left: Gaussian N(0,1) */}
      <rect x="10" y="8" width="390" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="28" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Gaussian N(0, 1): Mean Wins (63.7% Rel. Eff.)
      </text>
      <text x="26" y="43" fontSize="8.8" fill="var(--text-muted)">
        Mean Var = 1/n vs. Median Var ≈ π/(2n) = 1.571/n
      </text>

      {[
        { n: 'n = 25', meanW: 112, medW: 140, meanLbl: 'SE 0.200', medLbl: 'SE 0.251', y: 66 },
        { n: 'n = 100', meanW: 56, medW: 70, meanLbl: 'SE 0.100', medLbl: 'SE 0.125', y: 114 },
        { n: 'n = 400', meanW: 28, medW: 35, meanLbl: 'SE 0.050', medLbl: 'SE 0.063', y: 162 },
      ].map((row) => (
        <g key={row.n}>
          <text x="26" y={row.y + 13} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.n}
          </text>
          {showBaseline ? (
            <g className="ch6-lab-anim">
              <rect x="92" y={row.y} width={row.meanW} height="13" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
              <text x={98 + row.meanW} y={row.y + 10} fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
                Mean: {row.meanLbl}
              </text>
              <rect x="92" y={row.y + 16} width={row.medW} height="13" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.3" />
              <text x={98 + row.medW} y={row.y + 26} fontSize="8" fontFamily="var(--font-mono)" fill="var(--teal)">
                Med: {row.medLbl}
              </text>
            </g>
          ) : (
            <text x="92" y={row.y + 14} fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              Click Next to inspect Gaussian variance scaling…
            </text>
          )}
        </g>
      ))}

      {/* Right: Cauchy(0,1) */}
      <rect x="420" y="8" width="390" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="436" y="28" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        B. Cauchy(0, 1): Mean Diverges; Median Converges
      </text>
      <text x="436" y="43" fontSize="8.8" fill="var(--text-muted)">
        Mean stays Cauchy(0,1) (IQR = 2.00 ∀n); Median SE = π/(2√n)
      </text>

      {[
        { n: 'n = 25', meanW: 214, medW: 118, meanLbl: 'IQR 2.00 (∞ Var)', medLbl: 'SE 0.314', y: 66 },
        { n: 'n = 100', meanW: 214, medW: 59, meanLbl: 'IQR 2.00 (∞ Var)', medLbl: 'SE 0.157', y: 114 },
        { n: 'n = 400', meanW: 214, medW: 30, meanLbl: 'IQR 2.00 (STUCK!)', medLbl: 'SE 0.079', y: 162 },
      ].map((row) => (
        <g key={row.n}>
          <text x="436" y={row.y + 13} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.n}
          </text>
          {showComparison ? (
            <g className="ch6-lab-anim">
              <rect x="502" y={row.y} width={row.meanW} height="13" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
              <text x="510" y={row.y + 10} fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                Mean: {row.meanLbl}
              </text>
              <rect x="502" y={row.y + 16} width={row.medW} height="13" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.3" />
              <text x={508 + row.medW} y={row.y + 26} fontSize="8" fontFamily="var(--font-mono)" fill="var(--teal)">
                Med: {row.medLbl}
              </text>
            </g>
          ) : (
            <text x="502" y={row.y + 14} fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              Revealed in Step 3 (Cauchy tail regime)…
            </text>
          )}
        </g>
      ))}

      {showVerdict && (
        <g className="ch6-lab-anim">
          <rect x="436" y="196" width="358" height="16" rx="4" fill="var(--teal-soft)" stroke="var(--teal-border)" />
          <text x="615" y="207" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
            Zero finite mean ⇒ Sample Mean never obeys LLN or CLT!
          </text>
        </g>
      )}
    </svg>
  );
}

function CrlbEfficiencySvg({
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
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Rao-Blackwell variance reduction from naive indicator estimator to UMVUE near the Cramer-Rao Lower Bound"
    >
      <rect x="10" y="8" width="504" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="28" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Sampling Variance of Unbiased Estimators for θ = P(X=0) = e⁻² (n = 20)
      </text>

      {/* CRLB floor line */}
      <line x1="60" y1="176" x2="492" y2="176" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="492" y="192" textAnchor="end" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cramér–Rao Lower Bound (CRLB) = 1/I_n(θ) = 0.00183 (SE = 0.0428)
      </text>

      {/* Naive estimator bar */}
      {showBaseline && (
        <g className="ch6-lab-anim">
          <rect x="86" y="54" width="142" height="122" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
          <text x="157" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            Naive θ̃ = 1&#123;X₁=0&#125;
          </text>
          <text x="157" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
            Var = 0.1170
          </text>
          <text x="157" y="114" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
            SE = 0.342 (64× CRLB!)
          </text>
          <text x="157" y="138" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
            Ignores X₂…X₂₀
          </text>
        </g>
      )}

      {/* Rao-Blackwell UMVUE bar */}
      {showComparison && (
        <g className="ch6-lab-anim">
          <path d="M 238 112 L 290 156" stroke="var(--teal)" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="298" y="156" width="174" height="20" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
          <rect x="298" y="74" width="174" height="72" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
          <text x="385" y="93" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
            RB UMVUE: (1−1/n)^S
          </text>
          <text x="385" y="111" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
            Var = 0.00193 (÷60.7!)
          </text>
          <text x="385" y="128" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
            SE = 0.0439 (≈ CRLB)
          </text>
        </g>
      )}

      {/* Right panel */}
      <rect x="528" y="8" width="282" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="544" y="28" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Information &amp; Sufficiency Math
      </text>

      <rect x="544" y="42" width="250" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="554" y="59" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Neyman–Fisher Sufficiency
      </text>
      <text x="554" y="75" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        S = ∑Xᵢ captures 100% of Fisher Info
      </text>
      <text x="554" y="89" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        I_S(λ) = I_data(λ) = n/λ = 10.0
      </text>

      <rect x="544" y="104" width="250" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="554" y="121" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. Rao–Blackwell Identity
      </text>
      <text x="554" y="137" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        E[1&#123;X₁=0&#125; | S=s] = (1 − 1/n)^s
      </text>
      <text x="554" y="151" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Var(θ̂_RB) = Var(θ̃) − E[Var(θ̃|S)]
      </text>

      <rect x="544" y="166" width="250" height="40" rx="6" fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={showVerdict ? 'var(--ok)' : 'var(--border)'} />
      <text x="669" y="183" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
        {showVerdict ? 'Lehmann–Scheffé: Unique UMVUE!' : 'Waiting for Step 4 verdict…'}
      </text>
      <text x="669" y="198" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        No unbiased estimator beats θ̂_RB
      </text>
    </svg>
  );
}

function IrlsSeparationSvg({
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
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Logistic GLM IRLS convergence on overlapping data vs slope explosion under linear separation and stabilization with L2 Ridge"
    >
      {/* Left: IRLS Iteration Trace */}
      <rect x="10" y="8" width="460" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="28" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Logistic IRLS Trajectory β̂^(t): Overlapping vs. Separable Data
      </text>

      <line x1="56" y1="184" x2="446" y2="184" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="56" y1="48" x2="56" y2="184" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="48" y="186" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0
      </text>
      <text x="48" y="148" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        3
      </text>
      <text x="48" y="64" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        16+
      </text>

      {/* Overlapping data curve */}
      {showBaseline && (
        <g className="ch6-lab-anim">
          <path d="M 62 182 L 138 168 L 214 162 L 290 161 L 366 161 L 436 161" fill="none" stroke="var(--ok)" strokeWidth="2.4" />
          {[62, 138, 214, 290, 366, 436].map((cx, idx) => (
            <circle key={cx} cx={cx} cy={idx === 0 ? 182 : idx === 1 ? 168 : 161} r="3.4" fill="var(--ok)" />
          ))}
          <text x="436" y="152" textAnchor="end" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            Overlapping: β̂ = 1.42 (converged t=4)
          </text>
        </g>
      )}

      {/* Separated MLE blow-up + L2 regularized */}
      {showComparison && (
        <g className="ch6-lab-anim">
          <path d="M 62 182 L 138 156 L 214 128 L 290 92 L 366 64 L 436 48" fill="none" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="5 3" />
          <text x="334" y="60" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            Separated MLE → +∞ (Wᵢᵢ → 0!)
          </text>

          <path d="M 62 182 L 138 158 L 214 148 L 290 146 L 366 146 L 436 146" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
          <text x="436" y="137" textAnchor="end" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
            L2 / Ridge (λ=0.5): β̂ = 2.64 (stable)
          </text>
        </g>
      )}

      {/* Right diagnostic cards */}
      <rect x="484" y="8" width="326" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="500" y="28" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Hauck–Donner Wald Collapse Audit
      </text>

      <rect x="500" y="42" width="294" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="512" y="59" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Unregularized Separated Logit
      </text>
      <text x="512" y="75" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showComparison ? 'β̂ = 16.4 (diverging), I(β̂) ≈ 1.7×10⁻⁷' : 'Waiting for Step 3…'}
      </text>
      <text x="512" y="90" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        {showComparison ? 'Wald SE = 2,450 → Wald p = 0.99 (TRAP!)' : 'Wald SE: evaluating…'}
      </text>
      <text x="512" y="105" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        {showComparison ? 'Wilks LRT ΔD = 24.8 (p = 6×10⁻⁷!)' : ''}
      </text>

      <rect x="500" y="126" width="294" height="80" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="512" y="143" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        MAP / Ridge Penalty (XᵀWX + λI)⁻¹
      </text>
      <text x="512" y="159" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showVerdict ? 'Adds λI to Fisher Info → invertible!' : 'Fix: Penalized IRLS / Firth'}
      </text>
      <text x="512" y="175" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        {showVerdict ? 'β̂ = 2.64, SE = 0.68 (calibrated)' : 'Keeps log-odds bounded'}
      </text>
      <text x="512" y="191" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Standard in Ads CTR &amp; sparse GLMs
      </text>
    </svg>
  );
}

function OverdispersionSvg({
  showBaseline,
  showComparison,
  showVerdict,
}: {
  showBaseline: boolean;
  showComparison: boolean;
  showVerdict: boolean;
}) {
  // Slope CI axis [0.00..0.40] mapped to x in [72..444]
  const mapB = (b: number) => 72 + (b / 0.4) * 372;
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Poisson overdispersion comparing falsely narrow Poisson confidence interval against Quasi-Poisson and Negative Binomial intervals"
    >
      <rect x="10" y="8" width="468" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="28" fontSize="10.8" fontWeight="700" fill="var(--text)">
        95% Confidence Intervals for Error-Rate Slope (β̂ = +0.20, φ̂ = 4.20)
      </text>

      <line x1="72" y1="184" x2="452" y2="184" stroke="var(--border-strong)" strokeWidth="1.4" />
      {[0.0, 0.1, 0.2, 0.3, 0.4].map((v) => (
        <g key={v}>
          <line x1={mapB(v)} y1="48" x2={mapB(v)} y2="184" stroke="var(--border)" strokeDasharray="3 3" />
          <text x={mapB(v)} y="199" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {v.toFixed(1)}
          </text>
        </g>
      ))}
      <line x1={mapB(0.2)} y1="48" x2={mapB(0.2)} y2="184" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />

      {/* Raw Poisson CI [0.12, 0.28] */}
      {showBaseline && (
        <g className="ch6-lab-anim">
          <text x="26" y="76" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            Poisson
          </text>
          <line x1={mapB(0.12)} y1="73" x2={mapB(0.28)} y2="73" stroke="var(--danger)" strokeWidth="4" />
          <circle cx={mapB(0.2)} cy="73" r="4.5" fill="var(--danger)" />
          <text x={mapB(0.28) + 8} y="76" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            [0.12, 0.28] (SE=0.041)
          </text>
        </g>
      )}

      {/* Quasi-Poisson & NegBin CIs */}
      {showComparison && (
        <g className="ch6-lab-anim">
          <text x="26" y="118" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            Quasi-P
          </text>
          <line x1={mapB(0.035)} y1="115" x2={mapB(0.365)} y2="115" stroke="var(--warn)" strokeWidth="4" />
          <circle cx={mapB(0.2)} cy="115" r="4.5" fill="var(--warn)" />
          <text x={mapB(0.2)} y="104" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            [0.035, 0.365] (SE×√4.20 = 0.084)
          </text>

          <text x="26" y="160" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
            NegBin
          </text>
          <line x1={mapB(0.03)} y1="157" x2={mapB(0.37)} y2="157" stroke="var(--teal)" strokeWidth="4" />
          <circle cx={mapB(0.2)} cy="157" r="4.5" fill="var(--teal)" />
          <text x={mapB(0.2)} y="146" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
            [0.030, 0.370] (Var = μ + αμ²)
          </text>
        </g>
      )}

      {/* Right summary */}
      <rect x="492" y="8" width="318" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="508" y="28" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Telemetry Dispersion Gate
      </text>

      <rect x="508" y="42" width="286" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="518" y="59" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Pearson Dispersion Check
      </text>
      <text x="518" y="75" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        φ̂ = χ²_Pearson / (n − p) = 50.4 / 12 = 4.20
      </text>
      <text x="518" y="90" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        {showBaseline ? 'Raw Poisson z = 4.88 (2.05× inflated!)' : 'Mean μ = 12.0, Var s² = 50.4'}
      </text>
      <text x="518" y="105" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        False positives on bursty traffic
      </text>

      <rect x="508" y="126" width="286" height="80" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="518" y="143" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Production Fix Selection
      </text>
      <text x="518" y="159" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Quasi-Poisson: Var = φμ (same β̂, wider SE)
      </text>
      <text x="518" y="175" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--teal)">
        NegBin: Var = μ + αμ² (full likelihood)
      </text>
      <text x="518" y="191" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
        {showVerdict ? 'Rule: φ̂ > 1.5 ⇒ Switch to NegBin!' : 'Wait for Step 4 verdict…'}
      </text>
    </svg>
  );
}
