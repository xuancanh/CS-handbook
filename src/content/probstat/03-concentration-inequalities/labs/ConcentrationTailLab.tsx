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

type PresetId = 'fair-coin-40' | 'rare-event-sketch' | 'large-n-pac' | 'union-bound-scale';
type PredictionChoice =
  | 'exp-beats-poly'
  | 'chernoff-beats-hoeffding'
  | 'hoeffding-matches-chernoff'
  | 'union-survives-exp';

interface TailPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  n: number;
  p: number;
  kMin: number;
  hypotheses: number;
  exactTail: number;
  questionStem: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, TailPreset> = {
  'fair-coin-40': {
    id: 'fair-coin-40',
    title: 'Moderate Sample Fair Coins (n = 40, p = 0.50, X ≥ 30)',
    shortLabel: '1. Moderate n (n=40)',
    n: 40,
    p: 0.5,
    kMin: 30,
    hypotheses: 1,
    exactTail: 0.0011107,
    questionStem:
      'For n = 40 fair coin flips (mean μ = 20, variance σ² = 10), you bound P(X ≥ 30) (ε = 0.25, δ = 0.50). Predict how Markov, Chebyshev, and Hoeffding/Chernoff rank:',
    truth: 'exp-beats-poly',
    stepSummaries: [
      'Inspect the distribution: n = 40 Bernoulli(0.5) trials give μ = 20 and σ = √10 ≈ 3.16. Threshold X ≥ 30 is +3.16σ above the mean. Predict how polynomial bounds compare to exponential bounds.',
      'Polynomial bounds: Markov only uses μ = 20 to yield 20 / 30 = 66.7%. Chebyshev uses σ² = 10 to yield 10 / 10² = 10.0% — tighter, yet still orders of magnitude loose.',
      'Exponential Moment Generating Function (MGF) bounds drop rapidly: Hoeffding gives exp(-2·40·0.25²) = 0.674%, and the exact MGF-infimum Chernoff bound gives 0.534% (>14× tighter than Chebyshev).',
      'Exact Binomial upper tail P(X ≥ 30) = 0.111%. Even at n = 40, exponential concentration separates from polynomial bounds while staying safely above the true tail.',
    ],
    verdictDetail:
      'Markov (66.7%) > Chebyshev (10.0%) >> Hoeffding (0.674%) > Chernoff MGF (0.534%) > Exact (0.111%).',
  },
  'rare-event-sketch': {
    id: 'rare-event-sketch',
    title: 'Rare-Event / Sketch Collision Spike (n = 1000, p = 0.01, X ≥ 25)',
    shortLabel: '2. Rare Event (p=0.01)',
    n: 1000,
    p: 0.01,
    kMin: 25,
    hypotheses: 1,
    exactTail: 0.00004203,
    questionStem:
      'With rare probability p = 0.01 over n = 1000 events (μ = 10, σ² = 9.9), you bound P(X ≥ 25) (ε = 0.015, δ = 1.50). Predict how variance-blind Hoeffding compares to Chebyshev and Chernoff:',
    truth: 'chernoff-beats-hoeffding',
    stepSummaries: [
      'Inspect this rare-event regime: μ = 10, but ε = (25 - 10) / 1000 = 0.015 is tiny while relative excess δ = 1.50 (2.5× the mean) is large. Predict Hoeffding vs. Chebyshev vs. Chernoff.',
      'Polynomial bounds: Markov gives 10 / 25 = 40.0%. Chebyshev sees the small variance σ² = 9.9 and drops to 9.9 / 15² = 4.40%!',
      'Surprise! Variance-blind Hoeffding assumes worst-case variance 1/4 per variable, yielding exp(-2·1000·0.015²) = 63.8% (worse than BOTH Markov and Chebyshev!). Multiplicative Chernoff uses μ = 10 to hit 0.0368% (MGF KL: 0.0328%).',
      'Exact tail P(X ≥ 25) = 0.0042%. When p ≪ 0.5, Hoeffding loses because 2nε² ignores small variance np(1-p), whereas multiplicative Chernoff scales with μ and beats Hoeffding by ~1,940×.',
    ],
    verdictDetail:
      'Hoeffding (63.8%) is ~14× WORSE than Chebyshev (4.40%) here; Chernoff MGF (0.0328%) wins by ~1,940×!',
  },
  'large-n-pac': {
    id: 'large-n-pac',
    title: 'Large-Sample Empirical Mean (n = 1000, p = 0.50, X ≥ 550)',
    shortLabel: '3. Max Variance (p=0.5)',
    n: 1000,
    p: 0.5,
    kMin: 550,
    hypotheses: 1,
    exactTail: 0.0008653,
    questionStem:
      'At maximum Bernoulli variance p = 0.50 with n = 1000 (μ = 500, ε = 0.05), you bound P(X ≥ 550). Predict how Hoeffding exp(-2nε²) compares to the exact MGF Chernoff bound:',
    truth: 'hoeffding-matches-chernoff',
    stepSummaries: [
      'Inspect p = 0.50, n = 1000: every Bernoulli trial has maximum bounded-interval variance σ_i² = 0.25. Threshold X ≥ 550 sets ε = 0.05 and δ = 0.10. Predict Hoeffding vs. Chernoff.',
      'Markov is nearly vacuous at 500 / 550 = 90.9%. Chebyshev cuts the two-sided bound to 250 / 50² = 10.0% — still far too loose for high-confidence ML or systems SLAs.',
      'Both Hoeffding (exp(-2·1000·0.05²) = 0.674%) and exact MGF-infimum Chernoff (exp(-1000·KL(0.55||0.50)) = 0.668%) converge to ~0.67%! (Note: the simplified Poisson-style multiplicative Chernoff gives 8.89%.)',
      'Exact tail P(X ≥ 550) = 0.0865%. Because p = 0.50 maximizes sub-Gaussian variance at 1/4, Hoeffding’s variance proxy is tight and nearly matches the exact KL exponent.',
    ],
    verdictDetail:
      'At p = 0.50, Hoeffding (0.674%) tightly matches Exact MGF Chernoff (0.668%) and beats Chebyshev (10.0%) by ~15×.',
  },
  'union-bound-scale': {
    id: 'union-bound-scale',
    title: 'PAC Union Bound Over M = 1000 Hypotheses (n = 800, p = 0.50, X ≥ 480)',
    shortLabel: '4. Union Bound (M=1000)',
    n: 800,
    p: 0.5,
    kMin: 480,
    hypotheses: 1000,
    exactTail: 8.518e-9,
    questionStem:
      'To certify M = 1000 hypotheses simultaneously via a Union Bound (n = 800, p = 0.50, ε = 0.10), you multiply a single-event tail bound by M = 1000. Predict which bounds survive < 1% failure:',
    truth: 'union-survives-exp',
    stepSummaries: [
      'Inspect the Union Bound test: we need M · P(error ≥ ε) ≤ 0.01 across M = 1000 hypotheses with n = 800 samples at ε = 0.10 (X ≥ 480). Predict whether Chebyshev or Hoeffding/Chernoff survives.',
      'Single-event Chebyshev is 200 / 80² = 3.125%, which looks decent alone — until the Union Bound multiplies by M = 1000 to get 31.25 (capped at 100% failure, completely vacuous!).',
      'Single-event Hoeffding hits exp(-2·800·0.10²) = 1.13×10⁻⁷ (Chernoff MGF: 1.01×10⁻⁷). Multiplying by M = 1000 gives 0.0113% total failure — easily clearing the 1% bar!',
      'Exact single-event tail is 8.52×10⁻⁹ (M·tail = 8.52×10⁻⁶). Exponential decay turns O(M) union-bound blows into tiny O(log M) sample complexity overhead.',
    ],
    verdictDetail:
      'Union Bound ×1000: Chebyshev explodes to 100% (vacuous), while Hoeffding stays 0.0113% (Chernoff MGF 0.0101%).',
  },
};

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'exp-beats-poly', label: 'Markov & Chebyshev stay ≥10%, while Hoeffding/Chernoff drop <1%' },
  { id: 'chernoff-beats-hoeffding', label: 'Hoeffding blows up (>Chebyshev), while Chernoff drops <0.1%' },
  { id: 'hoeffding-matches-chernoff', label: 'Hoeffding tightly matches MGF Chernoff (~0.67%)' },
  { id: 'union-survives-exp', label: 'Chebyshev × M explodes to 100%; Hoeffding × M stays <0.02%' },
];

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Polynomial Bounds',
  '3. Exponential MGF Tails',
  '4. Exact Tail & Verdict',
] as const;

function bernoulliKl(q: number, p: number): number {
  const term1 = q > 0 ? q * Math.log(q / p) : 0;
  const term2 = q < 1 ? (1 - q) * Math.log((1 - q) / (1 - p)) : 0;
  return term1 + term2;
}

function fmtProb(val: number): string {
  const clamped = Math.min(1, Math.max(0, val));
  if (clamped >= 0.01) return `${(clamped * 100).toFixed(2)}%`;
  if (clamped >= 0.0001) return `${(clamped * 100).toFixed(4)}%`;
  return clamped.toExponential(2);
}

export function ConcentrationTailLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('fair-coin-40');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const mu = preset.n * preset.p;
  const variance = preset.n * preset.p * (1 - preset.p);
  const t = preset.kMin - mu;
  const eps = t / preset.n;
  const delta = t / mu;

  const markovRaw = mu / preset.kMin;
  const chebRaw = Math.min(1, variance / (t * t));
  const hoeffRaw = Math.exp(-2 * preset.n * eps * eps);
  const chernoffKlRaw = Math.exp(-preset.n * bernoulliKl(preset.p + eps, preset.p));
  const exactRaw = preset.exactTail;

  // Apply Union Bound multiplier M when M > 1
  const m = preset.hypotheses;
  const markovEff = Math.min(1, m * markovRaw);
  const chebEff = Math.min(1, m * chebRaw);
  const hoeffEff = Math.min(1, m * hoeffRaw);
  const chernoffEff = Math.min(1, m * chernoffKlRaw);
  const exactEff = Math.min(1, m * exactRaw);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.conc-tail-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showPoly = step >= 1;
  const showExp = step >= 2;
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

  // Log10 track scale: [10^-9, 10^0]
  const svgW = 820;
  const svgH = 262;
  const trackLeft = 204;
  const trackRight = 684;
  const trackW = trackRight - trackLeft;
  const minLog = -9;

  const probToWidth = (prob: number) => {
    const p = Math.min(1, Math.max(1e-9, prob));
    const logVal = Math.max(minLog, Math.log10(p));
    const frac = (logVal - minLog) / (0 - minLog);
    return Math.max(8, frac * trackW);
  };

  const rows = [
    {
      key: 'markov',
      label: m > 1 ? 'Markov × M' : 'Markov',
      sub: `μ / a = ${mu} / ${preset.kMin}`,
      val: markovEff,
      visible: showPoly,
      color: 'var(--warn)',
      bg: 'var(--warn-soft)',
    },
    {
      key: 'cheb',
      label: m > 1 ? 'Chebyshev × M' : 'Chebyshev',
      sub: `σ² / t² = ${variance.toFixed(1)} / ${t}²`,
      val: chebEff,
      visible: showPoly,
      color: 'var(--danger)',
      bg: 'var(--danger-soft)',
    },
    {
      key: 'hoeff',
      label: m > 1 ? 'Hoeffding × M' : 'Hoeffding',
      sub: `exp(-2nε²), ε=${eps.toFixed(3)}`,
      val: hoeffEff,
      visible: showExp,
      color: 'var(--accent)',
      bg: 'var(--accent-soft)',
    },
    {
      key: 'chern',
      label: m > 1 ? 'Chernoff MGF × M' : 'Chernoff (MGF KL)',
      sub: `exp(-n·KL), δ=${delta.toFixed(2)}`,
      val: chernoffEff,
      visible: showExp,
      color: 'var(--teal)',
      bg: 'var(--teal-soft)',
    },
    {
      key: 'exact',
      label: m > 1 ? 'Exact Tail × M' : 'Exact Binomial',
      sub: `P(X ≥ ${preset.kMin})`,
      val: exactEff,
      visible: showVerdict,
      color: 'var(--ok)',
      bg: 'var(--ok-soft)',
    },
  ];

  return (
    <CustomLab
      title="Interactive Lab: Polynomial vs. Exponential Tail Decay (Markov, Chebyshev, Chernoff, Hoeffding)"
      badge="Concentration Lab · Predict–Observe–Explain (POE)"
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

        {/* Main SVG Visualization */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem', fontSize: '0.78rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              μ = {mu} · σ = {Math.sqrt(variance).toFixed(2)} · t = {t} · ε = {eps.toFixed(3)} · δ = {delta.toFixed(2)}
              {m > 1 ? ` · Union M = ${m}` : ''}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Log-scale tail probability comparison for ${preset.title}`}
          >
            <rect
              x="12"
              y="8"
              width="796"
              height="246"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="28" y="28" fontSize="11.2" fontWeight="700" fill="var(--text)">
              Upper-Tail Probability Bound (Log₁₀ Scale: 10⁻⁹ on left → 10⁰ = 100% on right)
            </text>

            {/* Log-scale grid ticks */}
            {[-9, -6, -3, -2, 0].map((exp) => {
              const gx = trackLeft + ((exp - minLog) / (0 - minLog)) * trackW;
              return (
                <g key={exp}>
                  <line
                    x1={gx}
                    y1={42}
                    x2={gx}
                    y2={224}
                    stroke={exp === -2 ? 'var(--ok-border)' : 'var(--border)'}
                    strokeDasharray={exp === 0 ? undefined : '3 3'}
                    strokeWidth={exp === -2 ? 1.4 : 1}
                  />
                  <text
                    x={gx}
                    y={240}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="var(--font-mono)"
                    fill={exp === -2 ? 'var(--ok)' : 'var(--text-muted)'}
                  >
                    {exp === 0 ? '100%' : exp === -2 ? '1%' : `10^${exp}`}
                  </text>
                </g>
              );
            })}

            {/* Rows */}
            {rows.map((r, idx) => {
              const yTop = 48 + idx * 35;
              const barW = probToWidth(r.val);

              return (
                <g key={r.key} className="conc-tail-anim">
                  {/* Left label */}
                  <text x="28" y={yTop + 12} fontSize="10.6" fontWeight="700" fill="var(--text)">
                    {r.label}
                  </text>
                  <text x="28" y={yTop + 24} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {r.sub}
                  </text>

                  {/* Track background */}
                  <rect
                    x={trackLeft}
                    y={yTop + 2}
                    width={trackW}
                    height="24"
                    rx="5"
                    fill="var(--bg-subtle)"
                    stroke="var(--border)"
                  />

                  {r.visible ? (
                    <>
                      <rect
                        x={trackLeft}
                        y={yTop + 2}
                        width={barW}
                        height="24"
                        rx="5"
                        fill={r.bg}
                        stroke={r.color}
                        strokeWidth="1.6"
                      />
                      <rect
                        x="696"
                        y={yTop + 2}
                        width="96"
                        height="24"
                        rx="5"
                        fill={r.bg}
                        stroke={r.color}
                      />
                      <text
                        x="744"
                        y={yTop + 18}
                        textAnchor="middle"
                        fontSize="10.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={r.color}
                      >
                        {fmtProb(r.val)}
                      </text>
                    </>
                  ) : (
                    <>
                      <rect
                        x="696"
                        y={yTop + 2}
                        width="96"
                        height="24"
                        rx="5"
                        fill="var(--bg-subtle)"
                        stroke="var(--border)"
                      />
                      <text
                        x="744"
                        y={yTop + 18}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="600"
                        fontFamily="var(--font-mono)"
                        fill="var(--text-faint)"
                      >
                        ? predict
                      </text>
                    </>
                  )}
                </g>
              );
            })}
          </svg>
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
                {prediction !== null ? (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Predicted outcome differed — truth: ${truthLabel}`}
                  </span>
                ) : (
                  <span style={{ color: 'var(--warn)', fontWeight: 700 }}>
                    Tip: pick a Predict option at Step 1 to test your intuition!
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
