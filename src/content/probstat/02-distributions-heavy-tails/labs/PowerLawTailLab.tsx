import { useMemo, useRef, useState } from 'react';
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

type PresetId = 'gaussian' | 'exponential' | 'pareto-inf-var' | 'pareto-inf-mean';
type PredictionChoice = 'finite-clt' | 'inf-var' | 'inf-mean';

interface TailPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  formulaLabel: string;
  questionStem: string;
  truth: PredictionChoice;
  alpha?: number;
  xMin?: number;
  mu?: number;
  sigma?: number;
  lambda?: number;
  meanLabel: string;
  varLabel: string;
  p50: number;
  p99: number;
  p999: number;
  ccdf: (x: number) => number;
  sampleAt: (u: number) => number;
  momentProof: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
}

/** Complementary error function approximation (Abramowitz & Stegun 7.1.26, max error 1.5e-7). */
function erfcApprox(x: number): number {
  if (x < 0) return 2 - erfcApprox(-x);
  const t = 1 / (1 + 0.3275911 * x);
  const poly =
    t *
    (0.254829592 +
      t *
        (-0.284496736 +
          t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  return poly * Math.exp(-x * x);
}

/** Normal survival function P(Z > z) = 0.5 * erfc(z / sqrt(2)). */
function normalCcdf(z: number): number {
  return 0.5 * erfcApprox(z / Math.SQRT2);
}

/** Deterministic Park-Miller PRNG so sample traces are reproducible across renders. */
function makeDeterministicUniforms(seed: number, count: number): number[] {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    state = (state * 16807) % 2147483647;
    out.push((state - 1) / 2147483646);
  }
  return out;
}

/** Box-Muller transform for standard normal sample from two uniforms. */
function boxMullerZ(u1: number, u2: number): number {
  const safeU1 = Math.max(1e-9, Math.min(1 - 1e-9, u1));
  return Math.sqrt(-2 * Math.log(safeU1)) * Math.cos(2 * Math.PI * u2);
}

const PRESETS: Record<PresetId, TailPreset> = {
  gaussian: {
    id: 'gaussian',
    shortLabel: '1. Gaussian N(3, 0.6²)',
    title: 'Gaussian Normal: μ = 3.0 ms, σ = 0.6 ms',
    formulaLabel: 'P(X > x) = ½ erfc((x − 3) / (0.6√2))',
    questionStem:
      'For this Gaussian Remote Procedure Call (RPC) latency model N(3.0, 0.6²), do the theoretical mean, variance, and Central Limit Theorem (CLT) hold?',
    truth: 'finite-clt',
    mu: 3.0,
    sigma: 0.6,
    meanLabel: '3.00 ms (finite)',
    varLabel: '0.36 ms² (finite)',
    p50: 3.0,
    p99: 4.4,
    p999: 4.85,
    ccdf: (x) => normalCcdf((x - 3.0) / 0.6),
    sampleAt: (u) => {
      // Approximate inverse normal via Beasley-Springer-Moro style rational clamp for trace demo
      const p = Math.max(1e-6, Math.min(1 - 1e-6, u));
      const sign = p < 0.5 ? -1 : 1;
      const r = Math.sqrt(-2 * Math.log(p < 0.5 ? p : 1 - p));
      const z =
        sign *
        (r -
          (2.515517 + 0.802853 * r + 0.010328 * r * r) /
            (1 + 1.432788 * r + 0.189269 * r * r + 0.001308 * r * r * r));
      return Math.max(0.4, 3.0 + 0.6 * z);
    },
    momentProof: 'All moments E[Xᵏ] < ∞ because exp(−z²/2) decays faster than every polynomial xᵏ.',
    stepSummaries: [
      'Inspect the log-log Complementary Cumulative Distribution Function (CCDF) P(X > x) for N(3.0, 0.6²). Predict whether mean, variance, and CLT hold.',
      'Moment integral converges for every order k ≥ 1: exp(−(x−μ)² / 2σ²) collapses quadratically on log-log axes, bounding every tail.',
      'Across N = 1,000 draws, the running empirical mean locks onto 3.00 ms and the sample variance stabilizes cleanly at 0.36 ms² with zero cliff spikes.',
      'Finite Mean & Variance (CLT Applies): P99.9 / P50 is only 1.62× (4.85 ms vs 3.00 ms). Sample averages converge at rate σ/√N.',
    ],
    verdictSummary:
      'All moments finite; P99.9/P50 = 1.62×; running mean & variance stabilize smoothly.',
  },
  exponential: {
    id: 'exponential',
    shortLabel: '2. Exponential (μ=3)',
    title: 'Exponential Inter-Arrival: λ = 1/3 ms⁻¹ (μ = 3.0 ms)',
    formulaLabel: 'P(X > x) = exp(−x / 3), x ≥ 0',
    questionStem:
      'For this memoryless Exponential(λ = 1/3) distribution, do the theoretical mean, variance, and Central Limit Theorem (CLT) hold?',
    truth: 'finite-clt',
    lambda: 1 / 3,
    meanLabel: '3.00 ms (finite)',
    varLabel: '9.00 ms² (finite)',
    p50: 2.08,
    p99: 13.82,
    p999: 20.72,
    ccdf: (x) => Math.exp(-Math.max(0, x) / 3),
    sampleAt: (u) => -3 * Math.log(Math.max(1e-9, 1 - u)),
    momentProof: '∫ xᵏ λe^(−λx) dx = k! / λᵏ < ∞ for all integer k ≥ 1 (light exponential tail).',
    stepSummaries: [
      'Inspect Exponential(λ = 1/3), which shares the exact same mean (3.00 ms) as the Gaussian preset. Predict its moment finiteness and CLT behavior.',
      'Although heavier than Gaussian, exp(−x/3) still dominates every polynomial xᵏ: E[X] = 3.00 ms and Var(X) = 1/λ² = 9.00 ms² are both finite.',
      'Over N = 1,000 samples, the running mean converges to 3.00 ms and the sample variance settles near 9.00 ms² despite larger early fluctuations.',
      'Finite Mean & Variance (CLT Applies): P99.9 / P50 = 9.97× (20.72 ms vs 2.08 ms). CLT holds because σ² = 9.00 < ∞.',
    ],
    verdictSummary:
      'All moments finite (E[X]=3, Var=9); P99.9/P50 = 9.97×; CLT holds.',
  },
  'pareto-inf-var': {
    id: 'pareto-inf-var',
    shortLabel: '3. Pareto α = 1.5',
    title: 'Pareto Power Law: x_min = 1.0 ms, α = 1.5',
    formulaLabel: 'P(X > x) = x^(−1.5), x ≥ 1',
    questionStem:
      'For Pareto(x_min = 1.0, α = 1.5) (notice α ∈ (1, 2]), what happens to the theoretical mean, variance, and Central Limit Theorem (CLT)?',
    truth: 'inf-var',
    alpha: 1.5,
    xMin: 1.0,
    meanLabel: '3.00 ms (finite)',
    varLabel: '∞ (DIVERGES: α ≤ 2)',
    p50: 1.59,
    p99: 21.54,
    p999: 100.0,
    ccdf: (x) => (x <= 1 ? 1 : Math.pow(x, -1.5)),
    sampleAt: (u) => Math.pow(Math.max(1e-9, 1 - u), -1 / 1.5),
    momentProof:
      'E[X] = α/(α−1) = 3.00 < ∞ (α > 1), but E[X²] = ∫ 1.5 x^(2−1.5−1) dx = ∫ 1.5 x^(−0.5) dx = +∞!',
    stepSummaries: [
      'Inspect Pareto(α = 1.5) — STILL having exact theoretical mean 3.00 ms! On log-log axes its CCDF is a straight line of slope −1.5. Predict its moments.',
      'Threshold check: α = 1.5 > 1 gives finite E[X] = 3.00 ms, yet α = 1.5 ≤ 2 makes ∫ x² f(x) dx diverge — theoretical variance is INFINITE!',
      'Watch the empirical sample variance S² in the trace: it does NOT settle! Every rare tail spike launches S² onto a brand-new higher plateau.',
      'Finite Mean, Infinite Variance: P99.9 / P50 = 63.0× (100 ms vs 1.59 ms). Standard CLT fails (converges instead to a stable α-law with width N^(1/1.5−1)).',
    ],
    verdictSummary:
      'Mean = 3.00 ms is finite, but Var(X) = ∞ (α ≤ 2); P99.9/P50 = 63.0×; sample σ never converges.',
  },
  'pareto-inf-mean': {
    id: 'pareto-inf-mean',
    shortLabel: '4. Pareto α = 0.8',
    title: 'Extreme Pareto Power Law: x_min = 1.0 ms, α = 0.8',
    formulaLabel: 'P(X > x) = x^(−0.8), x ≥ 1',
    questionStem:
      'For extreme Pareto(x_min = 1.0, α = 0.8) (notice α ≤ 1), what happens to the theoretical mean, variance, and empirical sample average?',
    truth: 'inf-mean',
    alpha: 0.8,
    xMin: 1.0,
    meanLabel: '∞ (DIVERGES: α ≤ 1)',
    varLabel: '∞ (DIVERGES: α ≤ 2)',
    p50: 2.38,
    p99: 316.23,
    p999: 5623.41,
    ccdf: (x) => (x <= 1 ? 1 : Math.pow(x, -0.8)),
    sampleAt: (u) => Math.pow(Math.max(1e-9, 1 - u), -1 / 0.8),
    momentProof:
      'E[X] = ∫₁^∞ 0.8 x^(−0.8) dx = [4 x^(0.2)]₁^∞ = +∞! Both E[X] and Var(X) diverge.',
    stepSummaries: [
      'Inspect extreme Pareto(α = 0.8) modeling catastrophic file sizes or unmitigated GC/network pauses. Predict its mean and variance finiteness.',
      'Threshold check: α = 0.8 ≤ 1 causes EVEN the first moment integral ∫ x f(x) dx to diverge — there is NO finite population mean or variance!',
      'Single Big Jump principle: in N = 1,000 draws, the single largest sample accounts for a massive fraction of the cumulative sum, causing the running mean to drift upward forever.',
      'Infinite Mean & Variance: P99.9 / P50 explodes to 2,364× (5,623 ms vs 2.38 ms)! Reporting "average latency" is meaningless; report median & P99/P99.9.',
    ],
    verdictSummary:
      'Both Mean = ∞ and Var = ∞ (α ≤ 1); P99.9/P50 = 2,364×; single outlier dominates the sum.',
  },
};

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'finite-clt', label: 'Finite Mean & Variance (CLT Holds)' },
  { id: 'inf-var', label: 'Finite Mean, Infinite Variance (Var = ∞)' },
  { id: 'inf-mean', label: 'Infinite Mean & Variance (Mean = ∞)' },
];

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Moment Integral',
  '3. Empirical Trace',
  '4. P99.9 & Verdict',
] as const;

export function PowerLawTailLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('pareto-inf-var');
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
        '.tail-lab-anim',
        { opacity: 0.55, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  // Precompute deterministic 1000-sample running trace for the active preset
  const trace = useMemo(() => {
    const uniforms = makeDeterministicUniforms(4217, 1000);
    const checkpoints = [10, 25, 50, 100, 150, 200, 300, 400, 500, 650, 800, 1000];
    const points: Array<{ n: number; mean: number; variance: number; maxSharePct: number }> = [];

    let sum = 0;
    let sumSq = 0;
    let maxVal = 0;
    let cpIdx = 0;

    for (let i = 0; i < 1000; i++) {
      let val: number;
      if (presetId === 'gaussian') {
        const u2 = uniforms[(i + 313) % 1000];
        val = Math.max(0.4, 3.0 + 0.6 * boxMullerZ(uniforms[i], u2));
      } else {
        val = preset.sampleAt(uniforms[i]);
      }
      sum += val;
      sumSq += val * val;
      if (val > maxVal) maxVal = val;

      const n = i + 1;
      if (cpIdx < checkpoints.length && n === checkpoints[cpIdx]) {
        const mean = sum / n;
        const variance = Math.max(0, sumSq / n - mean * mean);
        const maxSharePct = (maxVal / sum) * 100;
        points.push({ n, mean, variance, maxSharePct });
        cpIdx++;
      }
    }
    return points;
  }, [presetId, preset]);

  // Left panel: Log-Log CCDF Plot (x from 1 to 1000, y = P(X > x) from 1 to 1e-4)
  const ccdfPoints = useMemo(() => {
    const pts: string[] = [];
    const xLeft = 64;
    const xRight = 382;
    const yTop = 58;
    const yBot = 216;
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const logX = (i / steps) * 3; // log10(x) in [0, 3] => x in [1, 1000]
      const xVal = Math.pow(10, logX);
      const p = Math.max(1e-5, Math.min(1, preset.ccdf(xVal)));
      const logP = Math.max(-4, Math.min(0, Math.log10(p)));
      const px = xLeft + (logX / 3) * (xRight - xLeft);
      const py = yTop + ((0 - logP) / 4) * (yBot - yTop);
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [preset]);

  // Right panel: Running empirical mean path over N = 10..1000
  const tracePath = useMemo(() => {
    const xLeft = 468;
    const xRight = 786;
    const yTop = 64;
    const yBot = 204;
    const maxMean = Math.max(...trace.map((t) => t.mean), 6);
    const minMean = 0;

    return trace
      .map((pt, idx) => {
        const px = xLeft + (idx / Math.max(1, trace.length - 1)) * (xRight - xLeft);
        const normY = (pt.mean - minMean) / Math.max(1, maxMean - minMean);
        const py = yBot - Math.min(1, normY) * (yBot - yTop);
        return { px, py, ...pt };
      });
  }, [trace]);

  const showMoment = step >= 1;
  const showTrace = step >= 2;
  const showVerdict = step >= 3;

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel: Record<PredictionChoice, string> = {
    'finite-clt': 'Finite Mean & Variance (CLT Holds)',
    'inf-var': 'Finite Mean, Infinite Variance (Var = ∞)',
    'inf-mean': 'Infinite Mean & Variance (Mean = ∞)',
  };

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'finite-clt'
    ? 'lab-banner--ok'
    : preset.truth === 'inf-var'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const lastPoint = trace[trace.length - 1];
  const ratio = (preset.p999 / preset.p50).toFixed(preset.p999 / preset.p50 >= 100 ? 0 : 2);

  return (
    <CustomLab
      title="Interactive Lab: Gaussian vs. Exponential vs. Pareto Heavy Tails"
      badge="Tail Physics · Predict–Observe–Explain (POE)"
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
        {/* Preset Selector + Step Pills */}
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

        {/* POE Prediction Question Stem Directly ABOVE Predict: Buttons */}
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

        {/* Dual-Panel SVG: Left = Log-Log CCDF P(X > x), Right = Running Sample Mean & Moment Check */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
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
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.73rem' }}>
              {preset.formulaLabel}
            </span>
          </div>

          <svg
            viewBox="0 0 820 264"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Log-log survival curve and running empirical trace for ${preset.title}`}
          >
            {/* Left Panel: Log-Log CCDF */}
            <rect
              x="12"
              y="8"
              width="392"
              height="248"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
              A. Log–Log Survival Curve: log₁₀ P(X &gt; x)
            </text>
            <text x="26" y="45" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Power-law appears as a straight line (slope = −α)
            </text>

            {/* Grid lines Left */}
            {[0, -1, -2, -3, -4].map((lp) => {
              const py = 58 + ((0 - lp) / 4) * (216 - 58);
              return (
                <g key={`lp-${lp}`}>
                  <line x1="64" y1={py} x2="382" y2={py} stroke="var(--border)" strokeDasharray="3 3" />
                  <text
                    x="58"
                    y={py + 3}
                    textAnchor="end"
                    fontSize="8.8"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    10^{lp}
                  </text>
                </g>
              );
            })}
            {[0, 1, 2, 3].map((lx) => {
              const px = 64 + (lx / 3) * (382 - 64);
              return (
                <g key={`lx-${lx}`}>
                  <line x1={px} y1="58" x2={px} y2="216" stroke="var(--border)" strokeDasharray="3 3" />
                  <text
                    x={px}
                    y="232"
                    textAnchor="middle"
                    fontSize="8.8"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {Math.pow(10, lx)} ms
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line x1="64" y1="58" x2="64" y2="216" stroke="var(--border-strong)" strokeWidth="1.4" />
            <line x1="64" y1="216" x2="382" y2="216" stroke="var(--border-strong)" strokeWidth="1.4" />

            {/* CCDF Curve */}
            <path
              d={ccdfPoints}
              fill="none"
              stroke={
                preset.truth === 'finite-clt'
                  ? 'var(--ok)'
                  : preset.truth === 'inf-var'
                  ? 'var(--warn)'
                  : 'var(--danger)'
              }
              strokeWidth="2.8"
              className="tail-lab-anim"
            />

            {/* Step >= 1: Slope / Decay Badge clear of line */}
            {showMoment && (
              <g className="tail-lab-anim">
                <rect
                  x="216"
                  y="66"
                  width="160"
                  height="36"
                  rx="6"
                  fill="var(--bg-subtle)"
                  stroke={
                    preset.truth === 'finite-clt'
                      ? 'var(--ok-border)'
                      : preset.truth === 'inf-var'
                      ? 'var(--warn-border)'
                      : 'var(--danger-border)'
                  }
                />
                <text
                  x="296"
                  y="81"
                  textAnchor="middle"
                  fontSize="9.3"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={
                    preset.truth === 'finite-clt'
                      ? 'var(--ok)'
                      : preset.truth === 'inf-var'
                      ? 'var(--warn)'
                      : 'var(--danger)'
                  }
                >
                  {preset.alpha ? `Slope = −${preset.alpha}` : 'Super-polynomial decay'}
                </text>
                <text x="296" y="95" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {preset.truth === 'finite-clt'
                    ? 'E[X], Var(X) < ∞'
                    : preset.truth === 'inf-var'
                    ? '1 < α ≤ 2 ⇒ Var = ∞'
                    : 'α ≤ 1 ⇒ Mean = ∞'}
                </text>
              </g>
            )}

            <text x="223" y="248" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Threshold x (log₁₀ scale)
            </text>

            {/* Right Panel: Empirical Running Mean Trace (N=1..1000) */}
            <rect
              x="416"
              y="8"
              width="392"
              height="248"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="430" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
              B. Running Sample Mean X̄ₙ (N = 10 → 1,000)
            </text>
            <text x="430" y="45" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {showTrace
                ? `N=1,000: X̄=${lastPoint.mean.toFixed(2)} ms · Max/Sum=${lastPoint.maxSharePct.toFixed(1)}%`
                : 'Advance to Step 3 to observe empirical sample stability'}
            </text>

            {/* Axes Right */}
            <line x1="468" y1="64" x2="468" y2="204" stroke="var(--border-strong)" strokeWidth="1.4" />
            <line x1="468" y1="204" x2="786" y2="204" stroke="var(--border-strong)" strokeWidth="1.4" />
            <text x="462" y="204" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              0
            </text>
            <text x="462" y="70" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {Math.max(...trace.map((t) => t.mean), 6).toFixed(0)}
            </text>
            <text x="468" y="220" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              N=10
            </text>
            <text x="627" y="220" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              N=200..500
            </text>
            <text x="786" y="220" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              N=1,000
            </text>

            {showTrace ? (
              <g className="tail-lab-anim">
                <path
                  d={tracePath.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.px.toFixed(1)} ${p.py.toFixed(1)}`).join(' ')}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                />
                {tracePath.map((p) => (
                  <circle
                    key={`pt-${p.n}`}
                    cx={p.px}
                    cy={p.py}
                    r="3.2"
                    fill="var(--bg-elevated)"
                    stroke="var(--accent)"
                    strokeWidth="1.8"
                  />
                ))}
                {/* Summary stat box at bottom of right panel */}
                <rect x="430" y="228" width="364" height="20" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="612" y="241" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
                  Sample S² = {lastPoint.variance.toFixed(1)} · P99.9 / P50 = {ratio}×
                </text>
              </g>
            ) : (
              <g>
                <rect x="488" y="106" width="276" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="626" y="131" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
                  Empirical Trace Hidden in Step {step + 1}
                </text>
                <text x="626" y="148" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
                  Lock in your prediction first, then click Next →
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Step Readout & Moment Metrics Row */}
        {showMoment && (
          <div className="lab-grid-3 tail-lab-anim">
            <div className="panel-box" style={{ padding: '0.5rem 0.7rem' }}>
              <div className="panel-box-title" style={{ fontSize: '0.78rem' }}>Theoretical Moments</div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                Mean: <strong>{preset.meanLabel}</strong>
                <br />
                Var: <strong>{preset.varLabel}</strong>
              </div>
            </div>
            <div className="panel-box" style={{ padding: '0.5rem 0.7rem' }}>
              <div className="panel-box-title" style={{ fontSize: '0.78rem' }}>Tail Quantiles</div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                P50 = {preset.p50.toFixed(2)} · P99 = {preset.p99.toFixed(1)}
                <br />
                P99.9 = {preset.p999.toFixed(1)} ms ({ratio}× P50)
              </div>
            </div>
            <div className="panel-box" style={{ padding: '0.5rem 0.7rem' }}>
              <div className="panel-box-title" style={{ fontSize: '0.78rem' }}>Integral Convergence</div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                {preset.momentProof}
              </div>
            </div>
          </div>
        )}

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth === 'finite-clt' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth !== 'finite-clt' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.truth === 'inf-var' ? 'var(--warn)' : 'var(--danger)',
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
                  <strong>Verdict:</strong> {truthLabel[preset.truth]} — {preset.verdictSummary}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${truthLabel[prediction]}) differed`}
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
