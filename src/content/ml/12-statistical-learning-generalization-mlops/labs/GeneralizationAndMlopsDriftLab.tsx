import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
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

type LabModeId = 'double-descent' | 'pr-roc' | 'calibration' | 'psi-drift';
type ChoiceId = 'opt0' | 'opt1' | 'opt2';

interface PredictionOption {
  id: ChoiceId;
  label: string;
}

interface ModeSpec {
  id: LabModeId;
  shortLabel: string;
  title: string;
  subtitle: string;
  predictionPrompt: string;
  options: PredictionOption[];
  correctChoice: ChoiceId;
  stepLabels: [string, string, string, string];
  stepSummaries: [string, string, string, string];
  verdictNote: string;
}

const MODE_SPECS: Record<LabModeId, ModeSpec> = {
  'double-descent': {
    id: 'double-descent',
    shortLabel: '1. VC vs. Double Descent',
    title: 'Classical Bias–Variance U-Curve vs. Modern Double Descent',
    subtitle: 'Parameter-to-sample ratio p / n across underparameterized, interpolation (p = n), and overparameterized regimes',
    predictionPrompt:
      'Prediction Question: As model parameters p grow past sample count n (p/n > 1, driving training error to 0), what happens to test error under noisy labels?',
    options: [
      { id: 'opt0', label: 'Monotonic U-curve blowup forever' },
      { id: 'opt1', label: 'Spikes at p = n, then descends again' },
      { id: 'opt2', label: 'Drops smoothly to zero without a peak' },
    ],
    correctChoice: 'opt1',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Classical VC U-Curve',
      '3. Interpolation Peak (p = n)',
      '4. Double Descent & Verdict',
    ],
    stepSummaries: [
      'Observe training risk (dashed) dropping to 0 at p = n. Before revealing test risk past p/n = 0.8, predict how the test curve behaves once parameters exceed n.',
      'In the classical underparameterized regime (p < n), bias falls while variance rises, forming the familiar VC/bias–variance U-curve valley near p/n ≈ 0.55.',
      'At the interpolation threshold (p = n), there is only one rigid interpolating solution; fitting label noise forces huge parameter weights and spikes test risk!',
      'Past p/n > 1, infinitely many interpolators exist. Stochastic Gradient Descent (SGD) implicitly selects the minimum-L2-norm interpolator, lowering test risk again.',
    ],
    verdictNote:
      'Double Descent reconciles Vapnik–Chervonenkis (VC) theory (p < n) with modern Deep Neural Networks (p ≫ n): implicit minimum-norm bias prevents overfitting past p = n.',
  },
  'pr-roc': {
    id: 'pr-roc',
    shortLabel: '2. PR vs. ROC (Imbalance)',
    title: 'Precision–Recall (PR-AUC) vs. ROC-AUC Under Class Imbalance',
    subtitle: 'Receiver Operating Characteristic vs. Precision–Recall across N = 100,000 events at rare-event prevalence π',
    predictionPrompt:
      'Prediction Question: At 0.1% fraud prevalence (100 fraud / 99,900 legit), a model achieves ROC-AUC = 0.964 (True Positive Rate TPR = 80%, False Positive Rate FPR = 2%). Roughly what is its alert Precision?',
    options: [
      { id: 'opt0', label: '~80% Precision (matches high TPR/AUC)' },
      { id: 'opt1', label: '~3.8% Precision (false-alarm flood)' },
      { id: 'opt2', label: '~50% Precision (balanced errors)' },
    ],
    correctChoice: 'opt1',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Confusion Counts',
      '3. ROC vs. PR Curves',
      '4. Cost Threshold & Verdict',
    ],
    stepSummaries: [
      'Notice the ROC-AUC stays 0.964 regardless of fraud base rate π. Predict what happens to Precision at threshold τ when fraud is 0.1% (100 out of 100,000).',
      'Reveal exact Confusion Matrix counts: 2% FPR on 99,900 legitimate rows generates ~1,998 False Positives, dwarfing 80 True Positives (Precision ≈ 3.85%)!',
      'Compare curves side by side: ROC-AUC ignores π because TPR and FPR normalize within each class; PR-AUC directly exposes the false-positive collapse as π shrinks.',
      'Use an Expected-Cost threshold τ* = C_FP / (C_FP + C_FN) and optimize PR-AUC (or cost-weighted loss) rather than relying on Accuracy or raw ROC-AUC.',
    ],
    verdictNote:
      'ROC-AUC is prevalence-invariant; PR-AUC scales with base rate π. Never report Accuracy or ROC-AUC alone on 0.1% rare-event fraud/click pipelines.',
  },
  calibration: {
    id: 'calibration',
    shortLabel: '3. ECE & Calibration',
    title: 'Reliability Diagram, Expected Calibration Error (ECE) & Temperature Scaling',
    subtitle: 'Separating ranking quality (ROC-AUC) from probability calibration across M = 5 confidence bins',
    predictionPrompt:
      'Prediction Question: An overconfident model (ROC-AUC = 0.912) predicts mean 0.93 when true accuracy is 0.80. If we apply Temperature Scaling z / T with T > 1, what changes?',
    options: [
      { id: 'opt0', label: 'ROC-AUC drops sharply and ECE drops' },
      { id: 'opt1', label: 'ROC-AUC stays identical and ECE drops' },
      { id: 'opt2', label: 'Confidence rises and ECE worsens' },
    ],
    correctChoice: 'opt1',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Bin Calibration Gaps',
      '3. Weighted ECE Score',
      '4. Temp Scaling & Verdict',
    ],
    stepSummaries: [
      'Inspect the 5 predicted confidence bins vs. empirical accuracies for raw uncalibrated logits (T = 1.00). Predict how dividing logits by T > 1 affects ROC-AUC and ECE.',
      'Plot the vertical deviation |acc_m − conf_m| from the ideal y = x diagonal. Low bins under-predict risk while high bins are sharply overconfident.',
      'Sum sample-weighted bin gaps to compute Expected Calibration Error (ECE). Raw uncalibrated logits yield ECE = 0.123 despite clean 0.912 ranking!',
      'Because z ↦ z/T (T > 0) is strictly monotonic, sample rank order—and therefore ROC-AUC—remains identically 0.912 while optimal T* ≈ 1.85 cuts ECE to 0.014.',
    ],
    verdictNote:
      'Temperature Scaling (1 parameter) and Platt Scaling (2 parameters) fix calibration without hurting ROC-AUC, enabling accurate cost-matrix thresholding.',
  },
  'psi-drift': {
    id: 'psi-drift',
    shortLabel: '4. PSI Drift Alarm',
    title: 'Covariate Shift & Population Stability Index (PSI) Retraining Gate',
    subtitle: 'Quantile bin divergence between Training Baseline P_base and Production Window P_prod',
    predictionPrompt:
      'Prediction Question: Live traffic shifts right across 5 baseline quintiles (20% each), pushing Bin 5 above 40% and Bin 1 below 7%. Which PSI band triggers a critical drift alarm?',
    options: [
      { id: 'opt0', label: 'PSI < 0.10 (normal noise — ignore)' },
      { id: 'opt1', label: '0.10 ≤ PSI < 0.25 (moderate watch)' },
      { id: 'opt2', label: 'PSI ≥ 0.25 (critical covariate shift)' },
    ],
    correctChoice: 'opt2',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Per-Bin Log Ratios',
      '3. Sum PSI Contributions',
      '4. Alarm Gate & Verdict',
    ],
    stepSummaries: [
      'Compare baseline 20% quantile buckets against the live production window shifted by Δμ. Predict which Population Stability Index (PSI) threshold fires the critical alert.',
      'Compute each bin’s signed log-odds ratio ln(P_prod / P_base). Extreme tail shifts produce large positive or negative log ratios.',
      'Multiply (P_prod − P_base) × ln(P_prod / P_base) per bin so every shifted bucket adds a positive Jeffreys-divergence penalty.',
      'Evaluate the standard MLOps gate: PSI < 0.10 (Green), 0.10–0.25 (Amber warning), PSI ≥ 0.25 (Red critical drift — inspect upstream schema/pipeline & schedule retrain).',
    ],
    verdictNote:
      'PSI alerts on effect size (unlike raw Kolmogorov–Smirnov p-values that false-alarm at n = 10^6), detecting covariate shift before delayed labels arrive.',
  },
};

function normCdf(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

function sigmoid(z: number): number {
  return 1 / (1 + Math.exp(-z));
}

function fmt(v: number, digits = 3): string {
  if (!Number.isFinite(v)) return '—';
  return v.toFixed(digits);
}

export function GeneralizationAndMlopsDriftLab() {
  const { reducedMotion } = useSlidePlayback();
  const [modeId, setModeId] = useState<LabModeId>('double-descent');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<ChoiceId | null>(null);

  // Mode 1: Double Descent controls
  const [paramRatio, setParamRatio] = useState<number>(2.4);
  const [labelNoise, setLabelNoise] = useState<number>(0.25);

  // Mode 2: PR vs ROC controls
  const [prevalencePct, setPrevalencePct] = useState<number>(0.1);
  const [cutoffT, setCutoffT] = useState<number>(2.05); // maps to FPR ~ 2% when mu+ = 2.89

  // Mode 3: Calibration controls
  const [tempScale, setTempScale] = useState<number>(1.0);

  // Mode 4: PSI Drift controls
  const [driftShift, setDriftShift] = useState<number>(0.75);

  const containerRef = useRef<HTMLDivElement>(null);
  const spec = MODE_SPECS[modeId];

  const switchMode = (nextMode: LabModeId) => {
    setModeId(nextMode);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.mlops-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    {
      scope: containerRef,
      dependencies: [modeId, step, paramRatio, labelNoise, prevalencePct, cutoffT, tempScale, driftShift, reducedMotion],
    }
  );

  // ==========================================================
  // Mode 1 computations: Double Descent
  // ==========================================================
  const calcTrainRisk = (r: number, sigma: number) =>
    r >= 1 ? 0 : Math.max(0, (1 - r) * (0.26 + 0.45 * sigma));

  const calcTestRisk = (r: number, sigma: number) => {
    const bias = 0.44 * Math.exp(-3.1 * r) + 0.04;
    const variance = Math.min(
      0.95,
      ((sigma * 0.264) / (Math.pow(1 - r, 2) + 0.07)) * (r < 1 ? r : 1)
    );
    return Math.min(1.08, bias + variance);
  };

  const ddRatios = Array.from({ length: 78 }, (_, idx) => 0.15 + idx * 0.05); // 0.15 .. 4.00
  const ddCurrentTrain = calcTrainRisk(paramRatio, labelNoise);
  const ddCurrentTest = calcTestRisk(paramRatio, labelNoise);

  // ==========================================================
  // Mode 2 computations: PR vs ROC
  // ==========================================================
  const muSignal = 2.55; // ROC-AUC = normCdf(2.55 / sqrt(2)) = 0.964
  const pi = prevalencePct / 100;
  const nTotal = 100000;
  const totalPos = Math.max(1, Math.round(nTotal * pi));
  const totalNeg = nTotal - totalPos;
  const tprAtCut = 1 - normCdf(cutoffT - muSignal);
  const fprAtCut = 1 - normCdf(cutoffT);
  const tpCount = Math.round(totalPos * tprAtCut);
  const fnCount = totalPos - tpCount;
  const fpCount = Math.round(totalNeg * fprAtCut);
  const tnCount = totalNeg - fpCount;
  const precisionAtCut = tpCount + fpCount > 0 ? tpCount / (tpCount + fpCount) : 1;
  const accuracyAtCut = (tpCount + tnCount) / nTotal;

  // Sweep curves for ROC and PR
  const curveSweep = Array.from({ length: 81 }, (_, i) => {
    const t = -2.2 + i * 0.095; // -2.2 .. +5.4
    const tpr = 1 - normCdf(t - muSignal);
    const fpr = 1 - normCdf(t);
    const prec = pi * tpr + (1 - pi) * fpr > 0 ? (pi * tpr) / (pi * tpr + (1 - pi) * fpr) : 1;
    return { t, tpr, fpr, prec };
  });

  // Trapezoidal AUCs
  let rocAuc = 0;
  let prAuc = 0;
  for (let i = 1; i < curveSweep.length; i++) {
    const a = curveSweep[i - 1];
    const b = curveSweep[i];
    rocAuc += Math.abs(a.fpr - b.fpr) * 0.5 * (a.tpr + b.tpr);
    prAuc += Math.abs(a.tpr - b.tpr) * 0.5 * (a.prec + b.prec);
  }
  const cFn = 500;
  const cFp = 15;
  const expectedCost = fnCount * cFn + fpCount * cFp;
  const bayesOptThreshold = cFp / (cFp + cFn);

  // ==========================================================
  // Mode 3 computations: Calibration & ECE
  // ==========================================================
  const rawBins = [
    { label: 'Bin 1', zTrue: -1.2, count: 180, jitter: -0.012 },
    { label: 'Bin 2', zTrue: -0.45, count: 220, jitter: 0.014 },
    { label: 'Bin 3', zTrue: 0.25, count: 240, jitter: -0.015 },
    { label: 'Bin 4', zTrue: 0.85, count: 200, jitter: 0.013 },
    { label: 'Bin 5', zTrue: 1.45, count: 160, jitter: -0.012 },
  ];
  const calBins = rawBins.map((b) => {
    const acc = Math.min(0.98, Math.max(0.02, sigmoid(b.zTrue) + b.jitter));
    const zRaw = 1.85 * b.zTrue; // uncalibrated overconfident network logits
    const conf = sigmoid(zRaw / tempScale);
    const gap = Math.abs(acc - conf);
    return { ...b, acc, conf, gap };
  });
  const calTotalN = calBins.reduce((s, b) => s + b.count, 0);
  const eceValue = calBins.reduce((s, b) => s + (b.count / calTotalN) * b.gap, 0);

  // ==========================================================
  // Mode 4 computations: PSI Drift
  // ==========================================================
  const quintileBounds = [-Infinity, -0.8416, -0.2533, 0.2533, 0.8416, Infinity];
  const binLabels = ['Q1 (≤−0.84σ)', 'Q2 (−0.84..−0.25σ)', 'Q3 (−0.25..+0.25σ)', 'Q4 (+0.25..+0.84σ)', 'Q5 (>+0.84σ)'];
  const psiBins = binLabels.map((lbl, idx) => {
    const lo = quintileBounds[idx];
    const hi = quintileBounds[idx + 1];
    const pBase = 0.2;
    const cdfHi = hi === Infinity ? 1 : normCdf(hi - driftShift);
    const cdfLo = lo === -Infinity ? 0 : normCdf(lo - driftShift);
    const pProd = Math.max(1e-4, cdfHi - cdfLo);
    const logRatio = Math.log(pProd / pBase);
    const contrib = (pProd - pBase) * logRatio;
    return { lbl, pBase, pProd, logRatio, contrib };
  });
  const totalPsi = psiBins.reduce((s, b) => s + b.contrib, 0);
  const psiBand = totalPsi >= 0.25 ? 'critical' : totalPsi >= 0.1 ? 'warn' : 'ok';

  const showVerdict = step === 3;
  const predictionMatched = prediction !== null && prediction === spec.correctChoice;

  const bannerTone = !showVerdict
    ? ''
    : modeId === 'psi-drift' && psiBand === 'critical'
    ? 'lab-banner--danger'
    : modeId === 'psi-drift' && psiBand === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="Interactive Lab: Generalization Bounds, Evaluation & Drift Telemetry"
      badge="4-in-1 Workbench · Step-0 POE"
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
            {step + 1} / {spec.stepLabels.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === spec.stepLabels.length - 1}
            onClick={() => setStep((s) => Math.min(spec.stepLabels.length - 1, s + 1))}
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
        {/* Mode Switcher */}
        <div className="step-pills">
          {(Object.keys(MODE_SPECS) as LabModeId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${modeId === id ? 'active' : ''}`}
              onClick={() => switchMode(id)}
            >
              {MODE_SPECS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Step Navigation Pills */}
        <div className="step-pills">
          {spec.stepLabels.map((lbl, idx) => (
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

        {/* Prediction Question Stem Directly ABOVE Predict: Buttons */}
        <div className="panel-box" style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-subtle)' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 650, color: 'var(--text)', marginBottom: '0.45rem' }}>
            {spec.predictionPrompt}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{ fontSize: '0.73rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {spec.options.map((opt) => (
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

        {/* Mode-Specific Controls & Visualization */}
        {modeId === 'double-descent' && (
          <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
              <div>
                <strong style={{ fontSize: '0.84rem', color: 'var(--text)' }}>{spec.title}</strong>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{spec.subtitle}</div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <label className="slider-control" style={{ minWidth: 148 }}>
                  <span className="mono">p / n = {paramRatio.toFixed(1)}</span>
                  <input
                    type="range"
                    min="0.2"
                    max="4.0"
                    step="0.1"
                    value={paramRatio}
                    onChange={(e) => setParamRatio(Number(e.target.value))}
                  />
                </label>
                <label className="slider-control" style={{ minWidth: 148 }}>
                  <span className="mono">Label Noise σ = {labelNoise.toFixed(2)}</span>
                  <input
                    type="range"
                    min="0.05"
                    max="0.40"
                    step="0.05"
                    value={labelNoise}
                    onChange={(e) => setLabelNoise(Number(e.target.value))}
                  />
                </label>
              </div>
            </div>

            <svg
              viewBox="0 0 820 250"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Double Descent curve plotting train risk and test risk across parameter-to-sample ratio p/n"
            >
              {/* Plot frame: x in [72..780], y in [34..206] */}
              <rect x="72" y="34" width="708" height="172" fill="var(--bg-subtle)" stroke="var(--border)" rx="4" />

              {/* Regime background bands */}
              <rect x="72" y="34" width="144" height="172" fill="var(--accent-soft)" opacity="0.45" />
              <rect x="216" y="34" width="52" height="172" fill="var(--danger-soft)" opacity="0.6" />
              <rect x="268" y="34" width="512" height="172" fill="var(--ok-soft)" opacity="0.32" />

              {/* Top regime labels clear of plot curves */}
              <text x="144" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
                Classical VC (p &lt; n)
              </text>
              <text x="242" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
                Peak (p = n)
              </text>
              <text x="524" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
                Overparameterized Double Descent (p ≫ n)
              </text>

              {/* Interpolation vertical line at p/n = 1.0 -> x = 72 + ((1.0 - 0.15)/3.85)*708 = 228.3 */}
              <line x1="228" y1="34" x2="228" y2="206" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />

              {/* Y gridlines */}
              {[0, 0.25, 0.5, 0.75, 1.0].map((v) => {
                const y = 206 - (v / 1.1) * 164;
                return (
                  <g key={`yg-${v}`}>
                    <line x1="72" y1={y} x2="780" y2={y} stroke="var(--border)" strokeDasharray="2 3" />
                    <text x="64" y={y + 3.5} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                      {v.toFixed(2)}
                    </text>
                  </g>
                );
              })}

              {/* X ticks */}
              {[0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0].map((r) => {
                const x = 72 + ((r - 0.15) / 3.85) * 708;
                return (
                  <g key={`xt-${r}`}>
                    <line x1={x} y1="206" x2={x} y2="211" stroke="var(--border-strong)" />
                    <text x={x} y="224" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {r.toFixed(1)}
                    </text>
                  </g>
                );
              })}
              <text x="426" y="241" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Model Complexity Ratio (p / n)
              </text>
              <text x="18" y="122" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)" transform="rotate(-90 18 122)">
                Risk / Error
              </text>

              {/* Train risk polyline (always visible) */}
              <polyline
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="2"
                strokeDasharray="5 3"
                points={ddRatios
                  .map((r) => {
                    const x = 72 + ((r - 0.15) / 3.85) * 708;
                    const y = 206 - (calcTrainRisk(r, labelNoise) / 1.1) * 164;
                    return `${x.toFixed(1)},${y.toFixed(1)}`;
                  })
                  .join(' ')}
              />

              {/* Masked prediction zone in Step 0 */}
              {step === 0 && (
                <g>
                  <rect x="195" y="42" width="577" height="156" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" opacity="0.92" />
                  <text x="484" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
                    ? Test Risk Hidden for p / n ≥ 0.8 ?
                  </text>
                  <text x="484" y="128" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
                    Commit a prediction above, then click Next to reveal the
                  </text>
                  <text x="484" y="145" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
                    VC, Interpolation Peak, and Double Descent regimes
                  </text>
                </g>
              )}

              {/* Test risk curve revealed progressively */}
              {step >= 1 && (
                <polyline
                  className="mlops-lab-anim"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.8"
                  points={ddRatios
                    .filter((r) => (step === 1 ? r <= 0.88 : step === 2 ? r <= 1.25 : true))
                    .map((r) => {
                      const x = 72 + ((r - 0.15) / 3.85) * 708;
                      const y = 206 - (calcTestRisk(r, labelNoise) / 1.1) * 164;
                      return `${x.toFixed(1)},${y.toFixed(1)}`;
                    })
                    .join(' ')}
                />
              )}

              {/* Active p/n cursor */}
              {(() => {
                const cx = 72 + ((paramRatio - 0.15) / 3.85) * 708;
                const cyTrain = 206 - (ddCurrentTrain / 1.1) * 164;
                const cyTest = 206 - (ddCurrentTest / 1.1) * 164;
                const showTestDot = step >= 3 || (step === 2 && paramRatio <= 1.25) || (step === 1 && paramRatio <= 0.88) || (step === 0 && paramRatio < 0.8);
                return (
                  <g>
                    <line x1={cx} y1="34" x2={cx} y2="206" stroke="var(--purple)" strokeWidth="1.2" strokeDasharray="3 3" />
                    <circle cx={cx} cy={cyTrain} r="4.5" fill="var(--text-muted)" />
                    {showTestDot && <circle cx={cx} cy={cyTest} r="5.5" fill="var(--accent)" stroke="#ffffff" strokeWidth="1.5" />}
                  </g>
                );
              })()}

              {/* Legend placed in clean top-right inside frame */}
              <rect x="546" y="42" width="222" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
              <line x1="558" y1="57" x2="584" y2="57" stroke="var(--accent)" strokeWidth="2.8" />
              <text x="592" y="61" fontSize="9.8" fontWeight="600" fill="var(--text)">
                Test Risk {step >= 3 ? `(${fmt(ddCurrentTest, 2)})` : ''}
              </text>
              <line x1="558" y1="74" x2="584" y2="74" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 2" />
              <text x="592" y="78" fontSize="9.8" fontWeight="600" fill="var(--text-muted)">
                Train Risk ({fmt(ddCurrentTrain, 2)})
              </text>
            </svg>
          </div>
        )}

        {modeId === 'pr-roc' && (
          <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
              <div>
                <strong style={{ fontSize: '0.84rem', color: 'var(--text)' }}>{spec.title}</strong>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{spec.subtitle}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <div className="prim-controls">
                  <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Prevalence π:</span>
                  {[0.1, 1, 10, 50].map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={`step-btn ${prevalencePct === p ? 'active' : ''}`}
                      onClick={() => setPrevalencePct(p)}
                    >
                      {p}%
                    </button>
                  ))}
                </div>
                <label className="slider-control" style={{ minWidth: 150 }}>
                  <span className="mono">Logit Cutoff t = {cutoffT.toFixed(2)}</span>
                  <input
                    type="range"
                    min="0.00"
                    max="3.50"
                    step="0.05"
                    value={cutoffT}
                    onChange={(e) => setCutoffT(Number(e.target.value))}
                  />
                </label>
              </div>
            </div>

            <div className="lab-grid-2" style={{ alignItems: 'stretch' }}>
              {/* Left: ROC & PR SVGs */}
              <div className="panel-box" style={{ padding: '0.55rem' }}>
                <svg
                  viewBox="0 0 400 210"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  role="img"
                  aria-label="Side-by-side ROC curve and Precision-Recall curve"
                >
                  {/* Panel A: ROC */}
                  <text x="102" y="16" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
                    ROC Curve (AUC = {fmt(rocAuc, 3)})
                  </text>
                  <rect x="36" y="26" width="136" height="136" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <line x1="36" y1="162" x2="172" y2="26" stroke="var(--border-strong)" strokeDasharray="3 3" />
                  {step >= 2 ? (
                    <>
                      <polyline
                        className="mlops-lab-anim"
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="2.4"
                        points={curveSweep
                          .map((pt) => `${(36 + pt.fpr * 136).toFixed(1)},${(162 - pt.tpr * 136).toFixed(1)}`)
                          .join(' ')}
                      />
                      <circle
                        cx={36 + fprAtCut * 136}
                        cy={162 - tprAtCut * 136}
                        r="4.5"
                        fill="var(--warn)"
                        stroke="#ffffff"
                        strokeWidth="1.4"
                      />
                    </>
                  ) : (
                    <text x="104" y="96" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                      TPR={(tprAtCut * 100).toFixed(0)}%, FPR={(fprAtCut * 100).toFixed(1)}%
                    </text>
                  )}
                  <text x="104" y="179" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    FPR (False Positive Rate)
                  </text>
                  <text x="16" y="94" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)" transform="rotate(-90 16 94)">
                    TPR (Recall)
                  </text>

                  {/* Panel B: Precision-Recall */}
                  <text x="302" y="16" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={step >= 2 ? 'var(--danger)' : 'var(--text-muted)'}>
                    PR Curve (PR-AUC = {step >= 2 ? fmt(prAuc, 3) : '???'})
                  </text>
                  <rect x="234" y="26" width="136" height="136" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <line
                    x1="234"
                    y1={162 - pi * 136}
                    x2="370"
                    y2={162 - pi * 136}
                    stroke="var(--border-strong)"
                    strokeDasharray="3 3"
                  />
                  {step >= 2 ? (
                    <>
                      <polyline
                        className="mlops-lab-anim"
                        fill="none"
                        stroke="var(--danger)"
                        strokeWidth="2.4"
                        points={curveSweep
                          .map((pt) => `${(234 + pt.tpr * 136).toFixed(1)},${(162 - pt.prec * 136).toFixed(1)}`)
                          .join(' ')}
                      />
                      <circle
                        cx={234 + tprAtCut * 136}
                        cy={162 - precisionAtCut * 136}
                        r="4.5"
                        fill="var(--warn)"
                        stroke="#ffffff"
                        strokeWidth="1.4"
                      />
                    </>
                  ) : (
                    <text x="302" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
                      ? Precision Hidden ?
                    </text>
                  )}
                  <text x="302" y="179" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Recall (TPR)
                  </text>
                  <text x="214" y="94" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)" transform="rotate(-90 214 94)">
                    Precision
                  </text>
                  <text x="200" y="200" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    Baseline π = {prevalencePct}% ({totalPos.toLocaleString()} pos / {totalNeg.toLocaleString()} neg)
                  </text>
                </svg>
              </div>

              {/* Right: Confusion Matrix & Cost Matrix */}
              <div className="panel-box" style={{ padding: '0.65rem 0.8rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.45rem' }}>
                <div className="panel-box-title" style={{ marginBottom: 0 }}>
                  Confusion Matrix &amp; Cost Gate (N = 100,000)
                </div>
                <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                  <div className="kv-row">
                    <span>True Positives (TP) / False Negatives (FN):</span>
                    <strong className="mono">{step >= 1 ? `${tpCount.toLocaleString()} / ${fnCount.toLocaleString()}` : '??? / ???'}</strong>
                  </div>
                  <div className="kv-row">
                    <span>False Positives (FP) / True Negatives (TN):</span>
                    <strong className="mono" style={{ color: step >= 1 && fpCount > tpCount * 3 ? 'var(--danger)' : 'var(--text)' }}>
                      {step >= 1 ? `${fpCount.toLocaleString()} / ${tnCount.toLocaleString()}` : '??? / ???'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Naive Accuracy vs. Precision:</span>
                    <strong className="mono">
                      {step >= 1 ? `${(accuracyAtCut * 100).toFixed(2)}% acc · ${(precisionAtCut * 100).toFixed(2)}% prec` : 'Hidden in Step 0'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>ROC-AUC (Invariant) vs. PR-AUC:</span>
                    <strong className="mono">
                      {fmt(rocAuc, 3)} vs. {step >= 2 ? fmt(prAuc, 3) : '???'}
                    </strong>
                  </div>
                  {step >= 3 && (
                    <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.35rem' }}>
                      <span>Expected Cost ($500·FN + $15·FP):</span>
                      <strong className="mono" style={{ color: 'var(--warn)' }}>
                        ${expectedCost.toLocaleString()} (Bayes τ* = {bayesOptThreshold.toFixed(4)})
                      </strong>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {modeId === 'calibration' && (
          <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
              <div>
                <strong style={{ fontSize: '0.84rem', color: 'var(--text)' }}>{spec.title}</strong>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{spec.subtitle}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`step-btn ${Math.abs(tempScale - 1.0) < 0.03 ? 'active' : ''}`}
                  onClick={() => setTempScale(1.0)}
                >
                  Raw Uncalibrated (T = 1.00)
                </button>
                <button
                  type="button"
                  className={`step-btn ${Math.abs(tempScale - 1.85) < 0.03 ? 'active' : ''}`}
                  onClick={() => setTempScale(1.85)}
                >
                  Optimal Temp Scaling (T* = 1.85)
                </button>
                <label className="slider-control" style={{ minWidth: 140 }}>
                  <span className="mono">Temperature T = {tempScale.toFixed(2)}</span>
                  <input
                    type="range"
                    min="0.50"
                    max="2.50"
                    step="0.05"
                    value={tempScale}
                    onChange={(e) => setTempScale(Number(e.target.value))}
                  />
                </label>
              </div>
            </div>

            <div className="lab-grid-2" style={{ alignItems: 'stretch' }}>
              <div className="panel-box" style={{ padding: '0.55rem' }}>
                <svg
                  viewBox="0 0 380 215"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  role="img"
                  aria-label="Reliability diagram comparing predicted confidence versus empirical accuracy"
                >
                  <text x="190" y="16" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    Reliability Diagram (Perfect Calibration: y = x)
                  </text>
                  <rect x="58" y="26" width="278" height="150" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <line x1="58" y1="176" x2="336" y2="26" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 3" />

                  {[0, 0.25, 0.5, 0.75, 1.0].map((v) => {
                    const y = 176 - v * 150;
                    const x = 58 + v * 278;
                    return (
                      <g key={`cal-g-${v}`}>
                        <text x="50" y={y + 3} textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                          {v.toFixed(2)}
                        </text>
                        <text x={x} y="190" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                          {v.toFixed(2)}
                        </text>
                      </g>
                    );
                  })}
                  <text x="197" y="206" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Mean Predicted Confidence p̂
                  </text>
                  <text x="17" y="101" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)" transform="rotate(-90 17 101)">
                    Empirical Accuracy
                  </text>

                  {step === 0 ? (
                    <text x="197" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
                      ? Reliability Curve Masked (Step 0) ?
                    </text>
                  ) : (
                    calBins.map((b) => {
                      const px = 58 + b.conf * 278;
                      const py = 176 - b.acc * 150;
                      const diagY = 176 - b.conf * 150;
                      return (
                        <g key={b.label} className="mlops-lab-anim">
                          {step >= 1 && (
                            <line
                              x1={px}
                              y1={py}
                              x2={px}
                              y2={diagY}
                              stroke="var(--danger)"
                              strokeWidth="2.2"
                            />
                          )}
                          <circle cx={px} cy={py} r="5" fill="var(--accent)" stroke="#ffffff" strokeWidth="1.4" />
                        </g>
                      );
                    })
                  )}
                </svg>
              </div>

              <div className="panel-box" style={{ padding: '0.6rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="panel-box-title" style={{ marginBottom: 0 }}>5-Bin Calibration Table</span>
                  <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ok)' }}>
                    ROC-AUC = 0.912 (Invariant)
                  </span>
                </div>
                <table className="state-trace-table" style={{ fontSize: '0.75rem' }}>
                  <thead>
                    <tr>
                      <th>Bin (n)</th>
                      <th>Mean p̂</th>
                      <th>True Acc</th>
                      <th>|Acc − p̂|</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calBins.map((b) => (
                      <tr key={b.label}>
                        <td className="mono">{b.label} ({b.count})</td>
                        <td className="mono">{fmt(b.conf, 3)}</td>
                        <td className="mono">{fmt(b.acc, 3)}</td>
                        <td className="mono" style={{ color: step >= 1 && b.gap > 0.05 ? 'var(--danger)' : 'var(--ok)' }}>
                          {step >= 1 ? fmt(b.gap, 3) : '???'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="kv-row mono" style={{ fontSize: '0.79rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)' }}>
                  <span>Weighted ECE = Σ (n_m / N) · |acc − conf|:</span>
                  <strong style={{ color: eceValue > 0.05 ? 'var(--danger)' : 'var(--ok)' }}>
                    {step >= 2 ? fmt(eceValue, 3) : '??? (Step 3)'}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {modeId === 'psi-drift' && (
          <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
              <div>
                <strong style={{ fontSize: '0.84rem', color: 'var(--text)' }}>{spec.title}</strong>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{spec.subtitle}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <button type="button" className="step-btn" onClick={() => setDriftShift(0.15)}>
                  Stable (+0.15σ)
                </button>
                <button type="button" className="step-btn" onClick={() => setDriftShift(0.38)}>
                  Moderate (+0.38σ)
                </button>
                <button type="button" className="step-btn" onClick={() => setDriftShift(0.75)}>
                  Critical (+0.75σ)
                </button>
                <label className="slider-control" style={{ minWidth: 145 }}>
                  <span className="mono">Mean Shift Δμ = +{driftShift.toFixed(2)}σ</span>
                  <input
                    type="range"
                    min="0.00"
                    max="1.50"
                    step="0.05"
                    value={driftShift}
                    onChange={(e) => setDriftShift(Number(e.target.value))}
                  />
                </label>
              </div>
            </div>

            <div className="lab-grid-2" style={{ alignItems: 'stretch' }}>
              <div className="panel-box" style={{ padding: '0.55rem' }}>
                <svg
                  viewBox="0 0 400 212"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  role="img"
                  aria-label="Baseline vs Production quantile bin percentages for PSI drift check"
                >
                  <text x="200" y="15" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    Baseline (20% Quintiles) vs. Production Traffic
                  </text>
                  {/* Baseline legend clear of bars and value labels at all Δμ */}
                  <line x1="44" y1="29" x2="62" y2="29" stroke="var(--accent)" strokeDasharray="4 3" strokeWidth="1.4" />
                  <text x="66" y="32" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                    Baseline = 20%
                  </text>
                  <line x1="40" y1="170" x2="386" y2="170" stroke="var(--border-strong)" />
                  {/* 20% baseline dashed marker */}
                  <line x1="40" y1={170 - 0.2 * 210} x2="386" y2={170 - 0.2 * 210} stroke="var(--accent)" strokeDasharray="4 3" strokeWidth="1.2" />
                  <text x="36" y={170 - 0.2 * 210 + 3} textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">
                    20%
                  </text>

                  {psiBins.map((b, idx) => {
                    const gx = 54 + idx * 66;
                    const hBase = Math.min(126, b.pBase * 210);
                    const hProd = Math.min(126, b.pProd * 210);
                    return (
                      <g key={b.lbl} className="mlops-lab-anim">
                        <rect x={gx} y={170 - hBase} width="20" height={hBase} rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
                        <rect
                          x={gx + 23}
                          y={170 - hProd}
                          width="20"
                          height={hProd}
                          rx="2"
                          fill={b.pProd > 0.28 || b.pProd < 0.1 ? 'var(--danger-soft)' : 'var(--warn-soft)'}
                          stroke={b.pProd > 0.28 || b.pProd < 0.1 ? 'var(--danger)' : 'var(--warn)'}
                        />
                        <text x={gx + 33} y={170 - hProd - 5} textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
                          {(b.pProd * 100).toFixed(0)}%
                        </text>
                        <text x={gx + 21} y="185" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                          Q{idx + 1}
                        </text>
                      </g>
                    );
                  })}
                  <text x="200" y="203" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    Blue = Training Baseline · Amber/Red = Live Production Window
                  </text>
                </svg>
              </div>

              <div className="panel-box" style={{ padding: '0.6rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="panel-box-title" style={{ marginBottom: 0 }}>PSI Per-Bin Breakdown</span>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    (P_prod − P_base) · ln(P_prod / P_base)
                  </span>
                </div>
                <table className="state-trace-table" style={{ fontSize: '0.74rem' }}>
                  <thead>
                    <tr>
                      <th>Bin</th>
                      <th>Base / Prod</th>
                      <th>ln(Prod/Base)</th>
                      <th>Bin PSI</th>
                    </tr>
                  </thead>
                  <tbody>
                    {psiBins.map((b, i) => (
                      <tr key={b.lbl}>
                        <td className="mono">Q{i + 1}</td>
                        <td className="mono">{(b.pBase * 100).toFixed(0)}% → {(b.pProd * 100).toFixed(1)}%</td>
                        <td className="mono">{step >= 1 ? fmt(b.logRatio, 3) : '???'}</td>
                        <td className="mono">{step >= 2 ? fmt(b.contrib, 4) : '???'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="kv-row mono" style={{ fontSize: '0.79rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)' }}>
                  <span>Total PSI = Σ Bin PSI:</span>
                  <strong
                    style={{
                      color:
                        step < 2
                          ? 'var(--text-muted)'
                          : psiBand === 'critical'
                          ? 'var(--danger)'
                          : psiBand === 'warn'
                          ? 'var(--warn)'
                          : 'var(--ok)',
                    }}
                  >
                    {step >= 2
                      ? `${fmt(totalPsi, 3)} (${psiBand === 'critical' ? 'CRITICAL ≥ 0.25' : psiBand === 'warn' ? 'MODERATE 0.10–0.25' : 'STABLE < 0.10'})`
                      : '??? (Reveal Step 3)'}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerTone}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict ? (
                bannerTone === 'lab-banner--ok' ? (
                  <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <AlertTriangle
                    size={17}
                    style={{ color: bannerTone === 'lab-banner--warn' ? 'var(--warn)' : 'var(--danger)', flexShrink: 0, marginTop: 2 }}
                  />
                )
              ) : (
                <Activity size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{spec.stepLabels[step]}:</strong> {spec.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.77rem',
                  paddingTop: '0.28rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Takeaway:</strong> {spec.verdictNote}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — inspect Step 3 takeaway'}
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
