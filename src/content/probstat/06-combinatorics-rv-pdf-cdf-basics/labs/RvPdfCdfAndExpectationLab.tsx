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
  | 'birthday-collision'
  | 'pdf-vs-cdf-density'
  | 'inverse-cdf-sampling'
  | 'zero-corr-nonlinear';

type PredictionChoice =
  | 'birthday-half'
  | 'pdf-area-only'
  | 'inverse-cdf-quantile'
  | 'zero-cov-dependent';

interface LabPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  questionStem: string;
  truth: PredictionChoice;
  bannerTone: 'ok' | 'warn' | 'danger';
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'birthday-collision': {
    id: 'birthday-collision',
    title: 'Birthday Paradox Hazard: O(√N) Hash Bucket Collisions',
    shortLabel: '1. Birthday Hazard (N=64)',
    questionStem:
      'You insert k = 10 keys uniformly into N = 64 hash buckets (only 15.6% table occupancy). Predict the probability that at least two keys collide:',
    truth: 'birthday-half',
    bannerTone: 'warn',
    stepSummaries: [
      'Inspect N = 64 buckets and k = 10 keys. Linear intuition says 10/64 = 15.6%, but collisions depend on unordered pairs. Predict P(at least 1 collision).',
      'Count unordered key pairs: C(10, 2) = 10 × 9 / 2 = 45 distinct collision opportunities, giving expected colliding pairs = 45 / 64 = 0.703.',
      'Exact survival product: ∏(1 − i/64) for i = 0..9 equals 47.66%, so P(collision) = 52.34% (exponential bound 1 − e^(−45/64) = 50.50%).',
      'O(√N) threshold confirmed: 1.177 × √64 = 9.4 keys already hits 50% collision risk—long before the 64-bucket table looks full!',
    ],
    verdictDetail:
      'At k = 10 keys in N = 64 buckets: C(10, 2) = 45 pairs ⇒ P(collision) = 52.34% (k₅₀% ≈ 1.177√N = 9.4).',
  },
  'pdf-vs-cdf-density': {
    id: 'pdf-vs-cdf-density',
    title: 'Probability Density Function (PDF) f(x) > 1 vs. Cumulative Distribution Function (CDF)',
    shortLabel: '2. PDF f(x)>1 vs CDF',
    questionStem:
      'Continuous Random Variable (RV) X ~ Uniform(0, 0.25) has constant Probability Density Function (PDF) f(x) = 4 on [0, 0.25]. Predict P(X = 0.10) and P(0 ≤ X ≤ 0.10):',
    truth: 'pdf-area-only',
    bannerTone: 'ok',
    stepSummaries: [
      'Inspect the PDF f(x) = 4 on [0, 0.25]. Notice f(x) exceeds 1! Predict both the point probability P(X = 0.10) and interval probability P(0 ≤ X ≤ 0.10).',
      'Density is probability per unit length, not probability itself: width 0.25 × height 4 = 1.00 total area. A single point x = 0.10 has zero width, so area = 0.',
      'Integrating from 0 to x = 0.10 accumulates area F(0.10) = ∫₀⁰·¹⁰ 4 dt = 4 × 0.10 = 0.40, matching the Cumulative Distribution Function (CDF) curve height.',
      'Continuous probability lives strictly in intervals (areas under f), never at isolated points: f(x) > 1 is valid whenever total integral ∫ f(x) dx = 1.',
    ],
    verdictDetail:
      'f(x) = 4 > 1 is valid on width 0.25 (area = 1.00); P(X = 0.10) = 0 exactly, and P(0 ≤ X ≤ 0.10) = F(0.10) = 0.40.',
  },
  'inverse-cdf-sampling': {
    id: 'inverse-cdf-sampling',
    title: 'Inverse Transform Sampling: Mapping Uniform U to X = F⁻¹(U)',
    shortLabel: '3. Inverse-CDF Sampling',
    questionStem:
      'We draw Uniform U = 0.80 from [0, 1) and apply the Inverse Cumulative Distribution Function (Inverse CDF) X = F⁻¹(U) = −ln(1 − U) for Exponential(λ = 1). Predict X:',
    truth: 'inverse-cdf-quantile',
    bannerTone: 'ok',
    stepSummaries: [
      'Inspect the Exponential(λ = 1) CDF F(x) = 1 − e^(−x) and the uniform random draw U = 0.80 on the vertical probability axis. Predict where X lands.',
      'Set F(X) = U = 0.80: solving 1 − e^(−X) = 0.80 gives survival e^(−X) = 0.20, stretching the upper tail where F(x) flattens.',
      'Taking the natural log yields X = −ln(1 − 0.80) = −ln(0.20) = 1.6094. Checking back: F(1.6094) = 1 − e^(−1.6094) = 0.8000.',
      'Probability Integral Transform confirmed: passing U ~ Uniform(0, 1) through F⁻¹ maps uniform vertical slices into exact target-distribution quantiles!',
    ],
    verdictDetail:
      'U = 0.80 maps via F⁻¹(U) = −ln(1 − U) to X = 1.6094 (the exact 80th percentile of Exponential(λ = 1)).',
  },
  'zero-corr-nonlinear': {
    id: 'zero-corr-nonlinear',
    title: 'Zero Correlation with Deterministic Dependence: Y = X²',
    shortLabel: '4. Cov=0 Dependent Y=X²',
    questionStem:
      'Discrete X takes values {−2, −1, 0, 1, 2} with equal probability 1/5, and Y = X² is deterministically computed from X. Predict Cov(X, Y) and independence:',
    truth: 'zero-cov-dependent',
    bannerTone: 'danger',
    stepSummaries: [
      'Inspect the 5 symmetric points (x, y = x²): (−2, 4), (−1, 1), (0, 0), (1, 1), (2, 4). Predict Covariance Cov(X, Y) and whether X and Y are independent.',
      'Compute means: E[X] = (−2 − 1 + 0 + 1 + 2)/5 = 0 and E[Y] = (4 + 1 + 0 + 1 + 4)/5 = 2. Notice left and right branches have opposite signs on X.',
      'Compute cross-product E[XY] = E[X³] = (−8 − 1 + 0 + 1 + 8)/5 = 0! Positive (+2·4) and negative (−2·4) terms cancel exactly, giving Cov(X, Y) = 0 and ρ = 0.',
      'Trap exposed: Cov(X, Y) = 0 only rules out a linear trend. Y is 100% determined by X: P(Y = 4 | X = −2) = 1 ≠ P(Y = 4) = 0.40!',
    ],
    verdictDetail:
      'Cov(X, Y) = E[X³] − E[X]E[Y] = 0 − 0 = 0 (ρ = 0), yet P(Y = 4 | X = −2) = 1 ≠ 0.40 proves strict nonlinear dependence!',
  },
};

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  {
    id: 'birthday-half',
    label: '> 50% collision — quadratic C(k, 2) pairs hit the O(√N) knee',
  },
  {
    id: 'pdf-area-only',
    label: 'P(X = 0.10) = 0 and P(0 ≤ X ≤ 0.10) = 0.40 (density > 1 is valid)',
  },
  {
    id: 'inverse-cdf-quantile',
    label: 'X = −ln(0.20) ≈ 1.61 — exact 80th percentile of Exponential(1)',
  },
  {
    id: 'zero-cov-dependent',
    label: 'Cov(X, Y) = 0 by symmetry, yet X and Y are 100% dependent',
  },
];

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Compute Quantities',
  '3. Observe Curve / Points',
  '4. Explain & Verdict',
] as const;

function exactBirthdayCollision(n: number, k: number): number {
  if (k <= 1) return 0;
  if (k > n) return 1;
  let noCollision = 1;
  for (let i = 0; i < k; i++) {
    noCollision *= (n - i) / n;
  }
  return 1 - noCollision;
}

export function RvPdfCdfAndExpectationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('birthday-collision');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [kKeys, setKKeys] = useState<number>(10);
  const [xCut, setXCut] = useState<number>(0.1);
  const [uDraw, setUDraw] = useState<number>(0.8);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setKKeys(10);
    setXCut(0.1);
    setUDraw(0.8);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.rv-lab-anim',
        { opacity: 0.58, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showQuantities = step >= 1;
  const showCurve = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.bannerTone === 'ok'
    ? 'lab-banner--ok'
    : preset.bannerTone === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = PREDICTION_OPTIONS.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  // Derived quantities for Birthday preset
  const bucketsN = 64;
  const pairsCount = (kKeys * (kKeys - 1)) / 2;
  const exactCollP = exactBirthdayCollision(bucketsN, kKeys);
  const approxCollP = 1 - Math.exp(-pairsCount / bucketsN);

  // Derived quantities for Inverse CDF preset
  const invX = -Math.log(1 - uDraw);

  return (
    <CustomLab
      title="Interactive Lab: Collisions, PDF vs. CDF, Inverse-CDF & Zero-Correlation Dependence"
      badge="Foundations Explorer · Predict–Observe–Explain (POE)"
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
              setKKeys(10);
              setXCut(0.1);
              setUDraw(0.8);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset & Step Selectors */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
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

        {/* POE Prediction Stem Directly ABOVE Predict: Buttons */}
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

        {/* Main Interactive SVG Canvas + Optional Parameter Explorer */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.4rem',
              gap: '0.5rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>

            {showQuantities && presetId === 'birthday-collision' && (
              <label
                className="mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.73rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>Keys k = {kKeys}:</span>
                <input
                  type="range"
                  min={2}
                  max={22}
                  step={1}
                  value={kKeys}
                  onChange={(e) => setKKeys(Number(e.target.value))}
                  style={{ width: 120 }}
                />
              </label>
            )}

            {showQuantities && presetId === 'pdf-vs-cdf-density' && (
              <label
                className="mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.73rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>Cutoff x = {xCut.toFixed(2)}:</span>
                <input
                  type="range"
                  min={0}
                  max={0.25}
                  step={0.01}
                  value={xCut}
                  onChange={(e) => setXCut(Number(e.target.value))}
                  style={{ width: 120 }}
                />
              </label>
            )}

            {showQuantities && presetId === 'inverse-cdf-sampling' && (
              <label
                className="mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.73rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>Uniform U = {uDraw.toFixed(2)}:</span>
                <input
                  type="range"
                  min={0.05}
                  max={0.95}
                  step={0.05}
                  value={uDraw}
                  onChange={(e) => setUDraw(Number(e.target.value))}
                  style={{ width: 120 }}
                />
              </label>
            )}
          </div>

          {presetId === 'birthday-collision' && (
            <svg
              viewBox="0 0 820 242"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Birthday Paradox collision probability curve versus number of inserted keys for N equals 64 hash buckets"
            >
              {/* Left Info Box */}
              <rect
                x="14"
                y="12"
                width="264"
                height="216"
                rx="10"
                fill="var(--bg-subtle)"
                stroke="var(--border-strong)"
              />
              <text x="28" y="34" fontSize="11" fontWeight="700" fill="var(--accent)">
                Hash Table Parameters (N = 64)
              </text>
              <text x="28" y="54" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                Buckets N = 64 | Keys k = {kKeys}
              </text>
              <text x="28" y="72" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Load factor k/N = {((kKeys / bucketsN) * 100).toFixed(1)}%
              </text>

              {showQuantities ? (
                <g className="rv-lab-anim">
                  <rect
                    x="26"
                    y="88"
                    width="240"
                    height="56"
                    rx="7"
                    fill="var(--accent-soft)"
                    stroke="var(--accent-border)"
                  />
                  <text x="38" y="108" fontSize="9.8" fontWeight="700" fill="var(--accent)">
                    Pairwise Opportunities: C(k, 2)
                  </text>
                  <text x="38" y="128" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {pairsCount} pairs ⇒ E[coll] = {(pairsCount / bucketsN).toFixed(3)}
                  </text>
                </g>
              ) : (
                <rect
                  x="26"
                  y="88"
                  width="240"
                  height="56"
                  rx="7"
                  fill="var(--bg-elevated)"
                  stroke="var(--border)"
                  strokeDasharray="4 3"
                />
              )}
              {!showQuantities && (
                <text x="146" y="120" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
                  Step 2 reveals C(k, 2) pairs
                </text>
              )}

              {showCurve ? (
                <g className="rv-lab-anim">
                  <rect
                    x="26"
                    y="156"
                    width="240"
                    height="58"
                    rx="7"
                    fill={exactCollP >= 0.5 ? 'var(--warn-soft)' : 'var(--ok-soft)'}
                    stroke={exactCollP >= 0.5 ? 'var(--warn-border)' : 'var(--ok-border)'}
                  />
                  <text
                    x="38"
                    y="176"
                    fontSize="9.8"
                    fontWeight="700"
                    fill={exactCollP >= 0.5 ? 'var(--warn)' : 'var(--ok)'}
                  >
                    Exact vs. 1 − e^(−C(k,2)/N)
                  </text>
                  <text x="38" y="196" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Exact: {(exactCollP * 100).toFixed(1)}% | Exp: {(approxCollP * 100).toFixed(1)}%
                  </text>
                </g>
              ) : (
                <rect
                  x="26"
                  y="156"
                  width="240"
                  height="58"
                  rx="7"
                  fill="var(--bg-elevated)"
                  stroke="var(--border)"
                  strokeDasharray="4 3"
                />
              )}
              {!showCurve && (
                <text x="146" y="189" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
                  Step 3 reveals collision curve
                </text>
              )}

              {/* Right Plot */}
              <rect
                x="294"
                y="12"
                width="512"
                height="216"
                rx="10"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
              />
              <text x="312" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
                Collision Hazard P(≥ 1 collision) vs. Keys k (N = 64)
              </text>

              {/* Plot axes: x in [348..778] for k=0..22, y in [192..54] for 0..100% */}
              <line x1="348" y1="192" x2="778" y2="192" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="348" y1="54" x2="348" y2="192" stroke="var(--border-strong)" strokeWidth="1.5" />

              {/* 50% horizontal guide */}
              <line x1="348" y1="123" x2="778" y2="123" stroke="var(--warn)" strokeDasharray="4 3" strokeWidth="1.2" />
              <text x="342" y="126" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
                50%
              </text>
              <text x="342" y="58" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                100%
              </text>
              <text x="342" y="195" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                0%
              </text>

              {/* X ticks */}
              {[0, 5, 10, 15, 20].map((kv) => {
                const x = 348 + (kv / 22) * 430;
                return (
                  <g key={kv}>
                    <line x1={x} y1="192" x2={x} y2="197" stroke="var(--border-strong)" />
                    <text x={x} y="210" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      k={kv}
                    </text>
                  </g>
                );
              })}

              {/* Linear naive k/N reference line */}
              <line
                x1="348"
                y1="192"
                x2="778"
                y2={192 - (22 / 64) * 138}
                stroke="var(--text-faint)"
                strokeDasharray="3 3"
                strokeWidth="1.4"
              />
              <text x="774" y={192 - (22 / 64) * 138 - 6} textAnchor="end" fontSize="8.8" fill="var(--text-muted)">
                Naive linear k/N
              </text>

              {showCurve && (
                <g className="rv-lab-anim">
                  {/* Exact Birthday curve polyline */}
                  <polyline
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.4"
                    points={Array.from({ length: 23 }, (_, kv) => {
                      const px = 348 + (kv / 22) * 430;
                      const py = 192 - exactBirthdayCollision(bucketsN, kv) * 138;
                      return `${px.toFixed(1)},${py.toFixed(1)}`;
                    }).join(' ')}
                  />
                  {/* Current k marker */}
                  <line
                    x1={348 + (kKeys / 22) * 430}
                    y1="54"
                    x2={348 + (kKeys / 22) * 430}
                    y2="192"
                    stroke="var(--warn)"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                  />
                  <circle
                    cx={348 + (kKeys / 22) * 430}
                    cy={192 - exactCollP * 138}
                    r="5.5"
                    fill="var(--warn)"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <rect
                    x={Math.min(640, 348 + (kKeys / 22) * 430 + 8)}
                    y={Math.max(46, 192 - exactCollP * 138 - 22)}
                    width="126"
                    height="20"
                    rx="4"
                    fill="var(--warn-soft)"
                    stroke="var(--warn-border)"
                  />
                  <text
                    x={Math.min(640, 348 + (kKeys / 22) * 430 + 8) + 63}
                    y={Math.max(46, 192 - exactCollP * 138 - 22) + 13}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--warn)"
                  >
                    k={kKeys}: {(exactCollP * 100).toFixed(1)}%
                  </text>
                </g>
              )}
            </svg>
          )}

          {presetId === 'pdf-vs-cdf-density' && (
            <svg
              viewBox="0 0 820 242"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Uniform 0 to 0.25 Probability Density Function with height 4 exceeding 1 versus Cumulative Distribution Function rising linearly to 1"
            >
              {/* Left: PDF f(x) = 4 on [0, 0.25] */}
              <rect x="14" y="12" width="388" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="30" y="34" fontSize="10.8" fontWeight="700" fill="var(--accent)">
                A. PDF f(x) = 4 on [0, 0.25] (Height &gt; 1, Area = 1!)
              </text>

              {/* Axes: x in [62..372] for 0..0.30; y in [188..58] for f=0..5 */}
              <line x1="62" y1="188" x2="372" y2="188" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="62" y1="58" x2="62" y2="188" stroke="var(--border-strong)" strokeWidth="1.5" />

              {/* f=1 reference dashed */}
              <line x1="62" y1={188 - (1 / 5) * 120} x2="372" y2={188 - (1 / 5) * 120} stroke="var(--text-faint)" strokeDasharray="3 3" />
              <text x="56" y={188 - (1 / 5) * 120 + 3} textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                1.0
              </text>
              <text x="56" y={188 - (4 / 5) * 120 + 3} textAnchor="end" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                4.0
              </text>
              <text x="56" y="191" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                0
              </text>

              {/* Full density box [0, 0.25] -> x: 62 to 62 + (0.25/0.30)*300 = 312, height (4/5)*120 = 96 */}
              <rect
                x="62"
                y={188 - 96}
                width="250"
                height="96"
                fill="var(--bg-subtle)"
                stroke="var(--accent)"
                strokeWidth="2"
              />
              <text x="62" y="203" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
              <text x="312" y="203" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.25</text>

              {showQuantities && (
                <g className="rv-lab-anim">
                  {/* Shaded interval [0, xCut] */}
                  <rect
                    x="62"
                    y={188 - 96}
                    width={Math.max(0, (xCut / 0.25) * 250)}
                    height="96"
                    fill="var(--ok-soft)"
                    stroke="var(--ok)"
                    strokeWidth="1.6"
                  />
                  {/* Zero-width spike at xCut */}
                  <line
                    x1={62 + (xCut / 0.25) * 250}
                    y1="76"
                    x2={62 + (xCut / 0.25) * 250}
                    y2="188"
                    stroke="var(--danger)"
                    strokeWidth="2"
                    strokeDasharray="3 2"
                  />
                  <text
                    x="208"
                    y="142"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--ok)"
                  >
                    Area = 4 × {xCut.toFixed(2)} = {(4 * xCut).toFixed(2)}
                  </text>
                  <text
                    x="216"
                    y="218"
                    textAnchor="middle"
                    fontSize="9.2"
                    fontFamily="var(--font-mono)"
                    fill="var(--danger)"
                  >
                    Point slice x={xCut.toFixed(2)} has width 0 ⇒ P(X={xCut.toFixed(2)})=0
                  </text>
                </g>
              )}

              {/* Right: CDF F(x) */}
              <rect x="418" y="12" width="388" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
              <text x="434" y="34" fontSize="10.8" fontWeight="700" fill="var(--teal)">
                B. CDF F(x) = P(X ≤ x) = 4x on [0, 0.25]
              </text>

              <line x1="468" y1="188" x2="778" y2="188" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="468" y1="58" x2="468" y2="188" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="462" y="72" textAnchor="end" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">1.0</text>
              <text x="462" y="130" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.5</text>
              <text x="462" y="191" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
              <text x="468" y="203" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
              <text x="718" y="203" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.25</text>

              {showCurve ? (
                <g className="rv-lab-anim">
                  {/* CDF polyline: (0,0) -> (0.25, 1) -> (0.30, 1) */}
                  <polyline
                    fill="none"
                    stroke="var(--teal)"
                    strokeWidth="2.5"
                    points="468,188 718,68 776,68"
                  />
                  <circle
                    cx={468 + (xCut / 0.25) * 250}
                    cy={188 - 4 * xCut * 120}
                    r="5.5"
                    fill="var(--ok)"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="468"
                    y1={188 - 4 * xCut * 120}
                    x2={468 + (xCut / 0.25) * 250}
                    y2={188 - 4 * xCut * 120}
                    stroke="var(--ok)"
                    strokeDasharray="3 2"
                  />
                  <rect
                    x="570"
                    y="142"
                    width="196"
                    height="36"
                    rx="6"
                    fill="var(--ok-soft)"
                    stroke="var(--ok-border)"
                  />
                  <text x="668" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    F({xCut.toFixed(2)}) = {(4 * xCut).toFixed(2)}
                  </text>
                </g>
              ) : (
                <text x="622" y="128" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                  Step 3 plots CDF F(x) = ∫₀ˣ f(t) dt
                </text>
              )}
            </svg>
          )}

          {presetId === 'inverse-cdf-sampling' && (
            <svg
              viewBox="0 0 820 242"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Inverse Cumulative Distribution Function sampling mapping uniform U on the vertical axis through F(x) equals 1 minus e to the minus x down to X"
            >
              <defs>
                <marker id="inv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              {/* Left Formula Card */}
              <rect x="14" y="12" width="268" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="28" y="34" fontSize="10.8" fontWeight="700" fill="var(--accent)">
                Inverse CDF Quantile Inversion
              </text>
              <text x="28" y="54" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
                Target: Exp(λ = 1)
              </text>
              <text x="28" y="72" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                F(x) = 1 − e^(−x) for x ≥ 0
              </text>

              {showQuantities && (
                <g className="rv-lab-anim">
                  <rect x="26" y="88" width="244" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                  <text x="38" y="108" fontSize="9.6" fontWeight="700" fill="var(--accent)">
                    Draw U = {uDraw.toFixed(2)} ∈ [0, 1)
                  </text>
                  <text x="38" y="128" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    1 − U = {(1 - uDraw).toFixed(2)} = e^(−X)
                  </text>
                </g>
              )}

              {showCurve && (
                <g className="rv-lab-anim">
                  <rect x="26" y="158" width="244" height="56" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="38" y="178" fontSize="9.6" fontWeight="700" fill="var(--ok)">
                    X = F⁻¹(U) = −ln(1 − U)
                  </text>
                  <text x="38" y="198" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    X = {invX.toFixed(4)}  (F(X) = {uDraw.toFixed(2)})
                  </text>
                </g>
              )}

              {/* Right CDF Inversion Plot */}
              <rect x="296" y="12" width="510" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="314" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
                F(x) = 1 − e^(−x): Horizontal Ray from U → Drop to X = F⁻¹(U)
              </text>

              {/* Axes: x in [356..776] for x=0..3.5; y in [188..54] for U=0..1 */}
              <line x1="356" y1="188" x2="776" y2="188" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="356" y1="54" x2="356" y2="188" stroke="var(--border-strong)" strokeWidth="1.5" />

              <text x="350" y="58" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>
              <text x="350" y="124" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.5</text>
              <text x="350" y="191" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.0</text>

              {[0, 1, 2, 3].map((xv) => {
                const px = 356 + (xv / 3.5) * 420;
                return (
                  <g key={xv}>
                    <line x1={px} y1="188" x2={px} y2="193" stroke="var(--border-strong)" />
                    <text x={px} y="207" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      x={xv}
                    </text>
                  </g>
                );
              })}

              {/* Asymptote F=1 */}
              <line x1="356" y1="54" x2="776" y2="54" stroke="var(--border)" strokeDasharray="3 3" />

              {/* CDF curve */}
              <polyline
                fill="none"
                stroke="var(--teal)"
                strokeWidth="2.4"
                points={Array.from({ length: 36 }, (_, idx) => {
                  const xv = idx * 0.1;
                  const px = 356 + (xv / 3.5) * 420;
                  const py = 188 - (1 - Math.exp(-xv)) * 134;
                  return `${px.toFixed(1)},${py.toFixed(1)}`;
                }).join(' ')}
              />

              {showCurve && (
                <g className="rv-lab-anim">
                  {/* Horizontal ray U -> curve */}
                  <line
                    x1="356"
                    y1={188 - uDraw * 134}
                    x2={356 + (Math.min(3.45, invX) / 3.5) * 420 - 4}
                    y2={188 - uDraw * 134}
                    stroke="var(--accent)"
                    strokeWidth="2"
                    markerEnd="url(#inv-arr)"
                  />
                  {/* Vertical drop curve -> x-axis */}
                  <line
                    x1={356 + (Math.min(3.45, invX) / 3.5) * 420}
                    y1={188 - uDraw * 134}
                    x2={356 + (Math.min(3.45, invX) / 3.5) * 420}
                    y2="184"
                    stroke="var(--ok)"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                  <circle
                    cx={356 + (Math.min(3.45, invX) / 3.5) * 420}
                    cy={188 - uDraw * 134}
                    r="5.5"
                    fill="var(--accent)"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="574"
                    y="138"
                    width="186"
                    height="36"
                    rx="6"
                    fill="var(--ok-soft)"
                    stroke="var(--ok-border)"
                  />
                  <text x="667" y="160" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    U={uDraw.toFixed(2)} ⇒ X={invX.toFixed(3)}
                  </text>
                </g>
              )}
            </svg>
          )}

          {presetId === 'zero-corr-nonlinear' && (
            <svg
              viewBox="0 0 820 242"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Scatter plot of Y equals X squared over symmetric points showing exact cancellation of covariance to zero despite deterministic nonlinear dependence"
            >
              {/* Left: Table of (X, Y, X*Y) */}
              <rect x="14" y="12" width="336" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="28" y="34" fontSize="10.8" fontWeight="700" fill="var(--accent)">
                Symmetric Law: Y = X² (Each Prob 1/5)
              </text>

              {[
                { x: '-2', y: '4', xy: '-8', yPos: 54, tone: 'var(--danger)' },
                { x: '-1', y: '1', xy: '-1', yPos: 82, tone: 'var(--warn)' },
                { x: ' 0', y: '0', xy: ' 0', yPos: 110, tone: 'var(--text-muted)' },
                { x: '+1', y: '1', xy: '+1', yPos: 138, tone: 'var(--warn)' },
                { x: '+2', y: '4', xy: '+8', yPos: 166, tone: 'var(--ok)' },
              ].map((row) => (
                <g key={row.x}>
                  <rect x="28" y={row.yPos} width="308" height="23" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x="44" y={row.yPos + 15} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    X = {row.x}  ⇒  Y = {row.y}
                  </text>
                  <text
                    x="322"
                    y={row.yPos + 15}
                    textAnchor="end"
                    fontSize="9.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={showQuantities ? row.tone : 'var(--text-faint)'}
                  >
                    {showQuantities ? `X·Y = ${row.xy}` : 'X·Y = ?'}
                  </text>
                </g>
              ))}

              <text x="182" y="212" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                {showQuantities
                  ? 'E[X]=0, E[Y]=2, E[XY]=0 ⇒ Cov(X,Y)=0!'
                  : 'Step 2 computes E[X], E[Y], and E[XY]'}
              </text>

              {/* Right: Parabola Scatter */}
              <rect x="366" y="12" width="440" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="384" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
                Best Linear Fit Has Slope 0 Despite Exact Curve Y = X²
              </text>

              {/* Axes: center x=586 (range -2..2 -> 426..746), y=188 (Y=0) to 58 (Y=4.5) */}
              <line x1="416" y1="188" x2="756" y2="188" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="586" y1="54" x2="586" y2="188" stroke="var(--border-strong)" strokeWidth="1.5" />

              {/* Best linear regression line Y = 2 (flat!) */}
              {showCurve && (
                <g className="rv-lab-anim">
                  <line
                    x1="416"
                    y1={188 - (2 / 4.5) * 124}
                    x2="756"
                    y2={188 - (2 / 4.5) * 124}
                    stroke="var(--danger)"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                  />
                  <rect x="614" y="106" width="174" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                  <text x="701" y="121" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Linear fit slope = 0 (ρ = 0)
                  </text>
                </g>
              )}

              {/* Parabola points */}
              {[
                { xv: -2, yv: 4 },
                { xv: -1, yv: 1 },
                { xv: 0, yv: 0 },
                { xv: 1, yv: 1 },
                { xv: 2, yv: 4 },
              ].map((pt) => {
                const px = 586 + pt.xv * 75;
                const py = 188 - (pt.yv / 4.5) * 124;
                return (
                  <g key={pt.xv}>
                    <circle cx={px} cy={py} r="6" fill="var(--accent)" stroke="#ffffff" strokeWidth="1.5" />
                    <text
                      x={px}
                      y={py - 10}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      ({pt.xv},{pt.yv})
                    </text>
                  </g>
                );
              })}

              <text x="586" y="210" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                X ∈ {'{-2, -1, 0, +1, +2}'} · Knowing X fixes Y with 100% certainty
              </text>
            </svg>
          )}
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.bannerTone === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.bannerTone !== 'ok' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.bannerTone === 'warn' ? 'var(--warn)' : 'var(--danger)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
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
                  <strong>Verdict:</strong> {truthLabel} — {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span
                    style={{
                      color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                      fontWeight: 700,
                    }}
                  >
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${
                          PREDICTION_OPTIONS.find((o) => o.id === prediction)?.label ?? prediction
                        }) differed`}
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
