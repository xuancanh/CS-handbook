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

type PresetId = 'peeking-null' | 'msprt-null' | 'obf-true-lift' | 'srm-confounded';
type PredictionChoice =
  | 'peeking-inflates-fwer'
  | 'sequential-controls-alpha'
  | 'obf-conservative-early'
  | 'srm-invalidates-test';

interface TrajectoryPoint {
  look: number;
  nPerArm: number;
  z: number;
}

interface AbPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  mode: 'msprt' | 'obf' | 'srm';
  trueLiftPct: number;
  nTarget: number;
  nA: number;
  nB: number;
  questionStem: string;
  truth: PredictionChoice;
  trajectory: TrajectoryPoint[];
  naiveCrossLook: number | null;
  seqCrossLook: number | null;
  srmChi2?: number;
  srmPValLabel?: string;
  naiveFprLabel: string;
  seqFprLabel: string;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

// Exact mSPRT critical boundary |Z_n| for two-sample test with baseline p=0.10 (2*sigma^2 = 0.18),
// Gaussian mixing prior tau = 0.015, alpha = 0.05.
function msprtBoundaryZ(nPerArm: number): number {
  const s2 = 0.18 / nPerArm;
  const tau2 = 0.015 * 0.015;
  const alpha = 0.05;
  const ratio = (s2 + tau2) / tau2;
  const logTerm = 2 * Math.log(1 / alpha) + Math.log((s2 + tau2) / s2);
  return Math.sqrt(ratio * logTerm);
}

// Group Sequential O'Brien-Fleming (OBF) approximate critical boundary across 20 looks (C_OBF = 2.08).
function obfBoundaryZ(look: number, totalLooks = 20): number {
  const t = Math.max(0.05, look / totalLooks);
  return Math.min(4.8, 2.08 / Math.sqrt(t));
}

const PRESETS: Record<PresetId, AbPreset> = {
  'peeking-null': {
    id: 'peeking-null',
    shortLabel: '1. Null Peeking (20×)',
    title: 'A/A Null Effect (Δ = 0%) With 20 Uncorrected Peeks at ±1.96',
    mode: 'msprt',
    trueLiftPct: 0,
    nTarget: 10000,
    nA: 10000,
    nB: 10000,
    questionStem:
      'Under a true zero effect (Δ = 0%), you inspect a running z-statistic across 20 checkpoints (n = 500 to 10,000 per arm) and stop whenever |Z| ≥ 1.96. Predict the Type I error (false-positive) outcome:',
    truth: 'peeking-inflates-fwer',
    trajectory: [
      { look: 1, nPerArm: 500, z: 0.42 },
      { look: 2, nPerArm: 1000, z: 0.95 },
      { look: 3, nPerArm: 1500, z: 0.68 },
      { look: 4, nPerArm: 2000, z: 1.38 },
      { look: 5, nPerArm: 2500, z: 1.71 },
      { look: 6, nPerArm: 3000, z: 1.84 },
      { look: 7, nPerArm: 3500, z: 2.14 },
      { look: 8, nPerArm: 4000, z: 1.92 },
      { look: 9, nPerArm: 4500, z: 1.54 },
      { look: 10, nPerArm: 5000, z: 1.18 },
      { look: 11, nPerArm: 5500, z: 1.41 },
      { look: 12, nPerArm: 6000, z: 1.05 },
      { look: 13, nPerArm: 6500, z: 0.82 },
      { look: 14, nPerArm: 7000, z: 0.96 },
      { look: 15, nPerArm: 7500, z: 0.64 },
      { look: 16, nPerArm: 8000, z: 0.49 },
      { look: 17, nPerArm: 8500, z: 0.77 },
      { look: 18, nPerArm: 9000, z: 0.58 },
      { look: 19, nPerArm: 9500, z: 0.83 },
      { look: 20, nPerArm: 10000, z: 0.72 },
    ],
    naiveCrossLook: 7,
    seqCrossLook: null,
    naiveFprLabel: '~25.4% (inflated >5×)',
    seqFprLabel: '≤ 5.0% (always-valid)',
    stepSummaries: [
      'Observe the running z-statistic Z_t across 20 checkpoints under a true null (Δ = 0%). Predict whether stopping at fixed ±1.96 keeps false positives at 5%.',
      'Fixed-horizon trap! At Look 7 (n = 3,500), random noise spikes Z₇ = +2.14 (naive p = 0.032 < 0.05). A peeking team ships a phantom winner, even though by n = 10,000 the statistic regresses to Z₂₀ = +0.72.',
      'Repeatedly testing at ±1.96 turns a single 5% tail into a union over 20 correlated looks, inflating the empirical Family-Wise Error Rate (FWER) to ~25.4% (and → 100% as looks → ∞ by the Law of the Iterated Logarithm).',
      'Verdict: Optional stopping at a fixed ±1.96 threshold invalidates p-values. Never combine continuous peeking with fixed-horizon critical values.',
    ],
    verdictDetail:
      'Look 7 hits Z = +2.14 (naive p = 0.032) under Δ = 0%; 20-look peeking inflates false positives from 5.0% to ~25.4%.',
  },
  'msprt-null': {
    id: 'msprt-null',
    shortLabel: '2. mSPRT Always-Valid',
    title: 'Mixture SPRT (mSPRT) Martingale Boundary Under Continuous Peeking (Δ = 0%)',
    mode: 'msprt',
    trueLiftPct: 0,
    nTarget: 10000,
    nA: 10000,
    nB: 10000,
    questionStem:
      'On the exact same 20-look null trajectory (peaking at Z₇ = +2.14), you replace ±1.96 with the Mixture Sequential Probability Ratio Test (mSPRT) boundary. Predict what happens to false positives:',
    truth: 'sequential-controls-alpha',
    trajectory: [
      { look: 1, nPerArm: 500, z: 0.42 },
      { look: 2, nPerArm: 1000, z: 0.95 },
      { look: 3, nPerArm: 1500, z: 0.68 },
      { look: 4, nPerArm: 2000, z: 1.38 },
      { look: 5, nPerArm: 2500, z: 1.71 },
      { look: 6, nPerArm: 3000, z: 1.84 },
      { look: 7, nPerArm: 3500, z: 2.14 },
      { look: 8, nPerArm: 4000, z: 1.92 },
      { look: 9, nPerArm: 4500, z: 1.54 },
      { look: 10, nPerArm: 5000, z: 1.18 },
      { look: 11, nPerArm: 5500, z: 1.41 },
      { look: 12, nPerArm: 6000, z: 1.05 },
      { look: 13, nPerArm: 6500, z: 0.82 },
      { look: 14, nPerArm: 7000, z: 0.96 },
      { look: 15, nPerArm: 7500, z: 0.64 },
      { look: 16, nPerArm: 8000, z: 0.49 },
      { look: 17, nPerArm: 8500, z: 0.77 },
      { look: 18, nPerArm: 9000, z: 0.58 },
      { look: 19, nPerArm: 9500, z: 0.83 },
      { look: 20, nPerArm: 10000, z: 0.72 },
    ],
    naiveCrossLook: 7,
    seqCrossLook: null,
    naiveFprLabel: '~25.4% (naive ±1.96)',
    seqFprLabel: '≤ 5.0% (Ville’s inequality)',
    stepSummaries: [
      'Inspect the same noisy A/A trajectory (Z₇ = +2.14). Predict how the Mixture Sequential Probability Ratio Test (mSPRT) critical curve behaves at early vs. later sample sizes.',
      'For reference, the dashed ±1.96 fixed-horizon line is crossed at Look 7 (Z₇ = +2.14), triggering a false alarm if peeking is uncorrected.',
      'The teal mSPRT boundary sits at ±4.10 at n = 500 and ±3.07 at Look 7 (n = 3,500), safely containing Z₇ = +2.14! Because the mixture likelihood ratio Λ_n is a non-negative martingale with E[Λ_n] = 1 under H₀, Ville’s inequality guarantees P(∃n: Λ_n ≥ 1/α) ≤ α.',
      'Verdict: mSPRT supports unlimited peeking at any stopping time while strictly capping Type I error at ≤ 5.0% — trading a wider critical bar for always-valid p-values.',
    ],
    verdictDetail:
      'At Look 7 (n = 3,500), mSPRT requires |Z| ≥ 3.07 (vs. Z₇ = 2.14), holding lifetime Type I error ≤ 5.0% by Ville’s Martingale Inequality.',
  },
  'obf-true-lift': {
    id: 'obf-true-lift',
    shortLabel: '3. OBF True Lift (+1.2%)',
    title: "True Treatment Lift (Δ = +1.2%) Under O'Brien–Fleming (OBF) Alpha-Spending",
    mode: 'obf',
    trueLiftPct: 1.2,
    nTarget: 10000,
    nA: 10000,
    nB: 10000,
    questionStem:
      "With a real +1.2% lift (10.0% → 11.2%), you run O'Brien–Fleming (OBF) Group Sequential alpha-spending across scheduled checkpoints. Predict when OBF stops compared to fixed ±1.96:",
    truth: 'obf-conservative-early',
    trajectory: [
      { look: 1, nPerArm: 500, z: 0.92 },
      { look: 2, nPerArm: 1000, z: 1.28 },
      { look: 3, nPerArm: 1500, z: 1.51 },
      { look: 4, nPerArm: 2000, z: 1.88 },
      { look: 5, nPerArm: 2500, z: 2.09 },
      { look: 6, nPerArm: 3000, z: 2.26 },
      { look: 7, nPerArm: 3500, z: 2.45 },
      { look: 8, nPerArm: 4000, z: 2.52 },
      { look: 9, nPerArm: 4500, z: 2.68 },
      { look: 10, nPerArm: 5000, z: 2.86 },
      { look: 11, nPerArm: 5500, z: 2.98 },
      { look: 12, nPerArm: 6000, z: 3.11 },
      { look: 13, nPerArm: 6500, z: 3.24 },
      { look: 14, nPerArm: 7000, z: 3.31 },
      { look: 15, nPerArm: 7500, z: 3.44 },
      { look: 16, nPerArm: 8000, z: 3.51 },
      { look: 17, nPerArm: 8500, z: 3.59 },
      { look: 18, nPerArm: 9000, z: 3.66 },
      { look: 19, nPerArm: 9500, z: 3.74 },
      { look: 20, nPerArm: 10000, z: 3.82 },
    ],
    naiveCrossLook: 5,
    seqCrossLook: 11,
    naiveFprLabel: 'Crosses ±1.96 at Look 5',
    seqFprLabel: 'OBF stops at Look 11 (Z=2.98)',
    stepSummaries: [
      'A real +1.2% lift drives Z_t upward as √n grows. Predict how O’Brien–Fleming (OBF) balances early stopping against protecting the final alpha budget.',
      'Naive ±1.96 is crossed at Look 5 (n = 2,500, Z₅ = 2.09). However, early stopping on small n risks exaggerating effect size (Winner’s Curse) and forfeits Type I control.',
      'O’Brien–Fleming spends almost zero α early (|Z| ≥ 4.16 at n = 2,500), waiting until Look 11 (55% of traffic, Z₁₁ = +2.98 ≥ 2.80) to declare a valid early win — while keeping the final threshold near ±2.08!',
      'Verdict: OBF preserves ~99% of fixed-horizon power at the end while still allowing clean early wins for genuinely large effects.',
    ],
    verdictDetail:
      'OBF rejects early spikes (Look 5 Z=2.09 < 4.16) and cleanly stops at Look 11 (Z=2.98 ≥ 2.80), saving 45% of experiment runtime.',
  },
  'srm-confounded': {
    id: 'srm-confounded',
    shortLabel: '4. SRM Skew (52/48%)',
    title: 'Apparent +1.1% Lift (p = 0.008) With 52.0% / 48.0% Sample Ratio Mismatch (SRM)',
    mode: 'srm',
    trueLiftPct: 1.1,
    nTarget: 10000,
    nA: 10400,
    nB: 9600,
    questionStem:
      'A 50/50 split logs n_A = 10,400 vs. n_B = 9,600 users while reporting a "significant" +1.1% lift (p = 0.008). Predict the correct production action:',
    truth: 'srm-invalidates-test',
    trajectory: [
      { look: 1, nPerArm: 500, z: 0.78 },
      { look: 2, nPerArm: 1000, z: 1.04 },
      { look: 3, nPerArm: 1500, z: 1.29 },
      { look: 4, nPerArm: 2000, z: 1.48 },
      { look: 5, nPerArm: 2500, z: 1.66 },
      { look: 6, nPerArm: 3000, z: 1.81 },
      { look: 7, nPerArm: 3500, z: 1.93 },
      { look: 8, nPerArm: 4000, z: 2.02 },
      { look: 9, nPerArm: 4500, z: 2.11 },
      { look: 10, nPerArm: 5000, z: 2.19 },
      { look: 11, nPerArm: 5500, z: 2.26 },
      { look: 12, nPerArm: 6000, z: 2.34 },
      { look: 13, nPerArm: 6500, z: 2.41 },
      { look: 14, nPerArm: 7000, z: 2.47 },
      { look: 15, nPerArm: 7500, z: 2.52 },
      { look: 16, nPerArm: 8000, z: 2.57 },
      { look: 17, nPerArm: 8500, z: 2.61 },
      { look: 18, nPerArm: 9000, z: 2.63 },
      { look: 19, nPerArm: 9500, z: 2.64 },
      { look: 20, nPerArm: 10000, z: 2.65 },
    ],
    naiveCrossLook: 8,
    seqCrossLook: null,
    srmChi2: 32.0,
    srmPValLabel: '1.54 × 10⁻⁸ (CRITICAL SRM)',
    naiveFprLabel: 'Lift p = 0.008 (Z = +2.65)',
    seqFprLabel: 'SRM χ² = 32.0 (p = 1.54e-8)',
    stepSummaries: [
      'Inspect the headline result: Z₂₀ = +2.65 (p = 0.008) on 20,000 total users, but Control has 10,400 users while Treatment has 9,600 under a 50/50 design. Predict whether to ship.',
      'Looking only at the conversion metric, both fixed ±1.96 and naive dashboards scream "statistically significant win (+1.1%, p = 0.008)!"',
      'Now run the Sample Ratio Mismatch (SRM) goodness-of-fit check: expected counts are 10,000 vs. 10,000, giving χ² = (400²/10000) + (-400²/10000) = 32.0 (df = 1), p = 1.54 × 10⁻⁸! Missing 800 Treatment users (e.g., slow Treatment redirect dropping low-intent clicks) creates severe selection bias.',
      'Verdict: DO NOT SHIP. Any SRM with p_SRM < 0.001 breaks randomization exchangeability and completely invalidates the metric p-value (p = 0.008).',
    ],
    verdictDetail:
      'SRM χ² = 32.0 (p = 1.54×10⁻⁸ ≪ 0.001) proves broken randomization; the apparent +1.1% lift (p = 0.008) is selection-biased.',
  },
};

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'peeking-inflates-fwer', label: 'Peeking at ±1.96 inflates false positives far above 5%' },
  { id: 'sequential-controls-alpha', label: 'mSPRT raises early bars to hold Type I error ≤ 5%' },
  { id: 'obf-conservative-early', label: 'OBF blocks noisy early peeks, then stops cleanly once Z is strong' },
  { id: 'srm-invalidates-test', label: 'Reject lift: Sample Ratio Mismatch (SRM) invalidates p = 0.008' },
];

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Fixed ±1.96 View',
  '3. Sequential / SRM Audit',
  '4. Verdict & Math',
] as const;

export function AbSequentialTestingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('peeking-null');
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
        '.ab-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showNaive = step >= 1;
  const showSequentialOrSrm = step >= 2;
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

  // SVG chart geometry for running z-statistic & boundaries
  const svgW = 820;
  const svgH = 248;
  const plotL = 62;
  const plotR = 590;
  const plotT = 40;
  const plotB = 204;
  const plotW = plotR - plotL;
  const plotH = plotB - plotT;
  const maxZ = 4.6;
  const minZ = -1.2;

  const xForLook = (look: number) => plotL + ((look - 1) / 19) * plotW;
  const yForZ = (z: number) => plotB - ((z - minZ) / (maxZ - minZ)) * plotH;

  const zPathD = preset.trajectory
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xForLook(pt.look).toFixed(1)} ${yForZ(pt.z).toFixed(1)}`)
    .join(' ');

  const seqBoundaryD = preset.trajectory
    .map((pt, idx) => {
      const bz = preset.mode === 'obf' ? obfBoundaryZ(pt.look, 20) : msprtBoundaryZ(pt.nPerArm);
      const clamped = Math.min(maxZ - 0.1, bz);
      return `${idx === 0 ? 'M' : 'L'} ${xForLook(pt.look).toFixed(1)} ${yForZ(clamped).toFixed(1)}`;
    })
    .join(' ');

  const yZero = yForZ(0);
  const yNaive = yForZ(1.96);

  const naivePt = preset.naiveCrossLook ? preset.trajectory[preset.naiveCrossLook - 1] : null;
  const seqPt = preset.seqCrossLook ? preset.trajectory[preset.seqCrossLook - 1] : null;

  return (
    <CustomLab
      title="Interactive Lab: Peeking Inflation, Alpha-Spending, mSPRT & Sample Ratio Mismatch (SRM)"
      badge="Sequential A/B Lab · Predict–Observe–Explain (POE)"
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
              n_A = {preset.nA.toLocaleString()} · n_B = {preset.nB.toLocaleString()} · True Δ = {preset.trueLiftPct >= 0 ? `+${preset.trueLiftPct.toFixed(1)}%` : `${preset.trueLiftPct.toFixed(1)}%`}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Running z-statistic and sequential stopping boundaries for ${preset.title}`}
          >
            {/* Outer container */}
            <rect
              x="10"
              y="8"
              width="800"
              height="232"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            {/* Left plot header */}
            <text x="26" y="27" fontSize="11" fontWeight="700" fill="var(--text)">
              Running Test Statistic Z_t Across 20 Checkpoints (n = 500 → 10,000 / arm)
            </text>

            {/* Plot gridlines */}
            {[0, 1, 2, 3, 4].map((zv) => {
              const gy = yForZ(zv);
              return (
                <g key={zv}>
                  <line
                    x1={plotL}
                    y1={gy}
                    x2={plotR}
                    y2={gy}
                    stroke={zv === 0 ? 'var(--border-strong)' : 'var(--border)'}
                    strokeDasharray={zv === 0 ? undefined : '3 3'}
                    strokeWidth={zv === 0 ? 1.3 : 1}
                  />
                  <text
                    x={plotL - 8}
                    y={gy + 3.5}
                    textAnchor="end"
                    fontSize="9.2"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {zv > 0 ? `+${zv}σ` : '0'}
                  </text>
                </g>
              );
            })}

            {/* X-axis ticks */}
            {[1, 5, 10, 15, 20].map((lk) => {
              const gx = xForLook(lk);
              return (
                <g key={lk}>
                  <line x1={gx} y1={plotT} x2={gx} y2={plotB} stroke="var(--border)" strokeDasharray="2 3" />
                  <text
                    x={gx}
                    y={plotB + 15}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    L{lk} ({lk * 0.5}k)
                  </text>
                </g>
              );
            })}

            {/* Baseline Z = 0 axis label */}
            <line x1={plotL} y1={yZero} x2={plotR} y2={yZero} stroke="var(--border-strong)" strokeWidth="1.2" />

            {/* Fixed-horizon +/-1.96 threshold (Step >= 1) */}
            {showNaive && (
              <g className="ab-lab-anim">
                <line
                  x1={plotL}
                  y1={yNaive}
                  x2={plotR}
                  y2={yNaive}
                  stroke="var(--danger)"
                  strokeWidth="1.8"
                  strokeDasharray="6 4"
                />
                <rect x={plotR - 134} y={yNaive - 17} width="130" height="15" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
                <text x={plotR - 69} y={yNaive - 6.5} textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  Fixed z = +1.96 (α=5%)
                </text>
              </g>
            )}

            {/* Sequential Boundary Curve (Step >= 2, mSPRT or OBF) */}
            {showSequentialOrSrm && preset.mode !== 'srm' && (
              <g className="ab-lab-anim">
                <path
                  d={seqBoundaryD}
                  fill="none"
                  stroke="var(--teal)"
                  strokeWidth="2.4"
                />
                <rect
                  x={plotL + 8}
                  y={plotT + 4}
                  width={preset.mode === 'obf' ? 196 : 188}
                  height="16"
                  rx="4"
                  fill="var(--teal-soft)"
                  stroke="var(--teal)"
                />
                <text
                  x={plotL + 102}
                  y={plotT + 15}
                  textAnchor="middle"
                  fontSize="8.7"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--teal)"
                >
                  {preset.mode === 'obf'
                    ? "O'Brien–Fleming (OBF) Boundary"
                    : 'mSPRT Always-Valid Boundary'}
                </text>
              </g>
            )}

            {/* Running Z_t Curve (Always visible) */}
            <path d={zPathD} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
            {preset.trajectory.map((pt) => (
              <circle
                key={pt.look}
                cx={xForLook(pt.look)}
                cy={yForZ(pt.z)}
                r={pt.look === 20 ? 3.8 : 2.3}
                fill="var(--accent)"
              />
            ))}

            {/* Highlight Naive crossing point */}
            {showNaive && naivePt && (
              <g className="ab-lab-anim">
                <circle
                  cx={xForLook(naivePt.look)}
                  cy={yForZ(naivePt.z)}
                  r="5.5"
                  fill="var(--danger-soft)"
                  stroke="var(--danger)"
                  strokeWidth="2"
                />
                <text
                  x={xForLook(naivePt.look)}
                  y={yForZ(naivePt.z) - 10}
                  textAnchor="middle"
                  fontSize="8.6"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--danger)"
                >
                  Look {naivePt.look}: Z={naivePt.z.toFixed(2)}
                </text>
              </g>
            )}

            {/* Highlight Sequential crossing point (Preset 3 OBF) */}
            {showSequentialOrSrm && seqPt && (
              <g className="ab-lab-anim">
                <circle
                  cx={xForLook(seqPt.look)}
                  cy={yForZ(seqPt.z)}
                  r="5.5"
                  fill="var(--ok-soft)"
                  stroke="var(--ok)"
                  strokeWidth="2"
                />
                <text
                  x={xForLook(seqPt.look)}
                  y={yForZ(seqPt.z) + 16}
                  textAnchor="middle"
                  fontSize="8.6"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--ok)"
                >
                  OBF Win L{seqPt.look}: Z={seqPt.z.toFixed(2)}
                </text>
              </g>
            )}

            {/* Right Audit Card */}
            <rect
              x="608"
              y="26"
              width="188"
              height="198"
              rx="8"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
            />
            <text x="620" y="46" fontSize="10.4" fontWeight="700" fill="var(--text)">
              Experiment Audit
            </text>

            {/* Box 1: Sample Balance / SRM */}
            <rect
              x="618"
              y="56"
              width="168"
              height="52"
              rx="6"
              fill={
                showSequentialOrSrm && preset.mode === 'srm'
                  ? 'var(--danger-soft)'
                  : 'var(--bg-elevated)'
              }
              stroke={
                showSequentialOrSrm && preset.mode === 'srm'
                  ? 'var(--danger)'
                  : 'var(--border)'
              }
            />
            <text x="626" y="72" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
              Traffic Split (Expected 50/50)
            </text>
            <text x="626" y="87" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              A: {preset.nA.toLocaleString()} · B: {preset.nB.toLocaleString()}
            </text>
            <text
              x="626"
              y="101"
              fontSize="8.6"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={
                showSequentialOrSrm && preset.mode === 'srm'
                  ? 'var(--danger)'
                  : 'var(--ok)'
              }
            >
              {preset.mode === 'srm'
                ? showSequentialOrSrm
                  ? 'SRM χ²=32.0 (FAIL!)'
                  : 'SRM check: pending...'
                : 'SRM χ²=0.0 (50/50 OK)'}
            </text>

            {/* Box 2: Fixed +/- 1.96 Outcome */}
            <rect
              x="618"
              y="114"
              width="168"
              height="48"
              rx="6"
              fill={showNaive ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
              stroke={showNaive ? 'var(--warn)' : 'var(--border)'}
            />
            <text x="626" y="130" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
              Fixed ±1.96 (Unadjusted)
            </text>
            <text
              x="626"
              y="148"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={showNaive ? 'var(--danger)' : 'var(--text-faint)'}
            >
              {showNaive ? preset.naiveFprLabel : '? predict first'}
            </text>

            {/* Box 3: Sequential / Final Gate */}
            <rect
              x="618"
              y="168"
              width="168"
              height="48"
              rx="6"
              fill={
                showSequentialOrSrm
                  ? preset.mode === 'srm'
                    ? 'var(--danger-soft)'
                    : 'var(--teal-soft)'
                  : 'var(--bg-elevated)'
              }
              stroke={
                showSequentialOrSrm
                  ? preset.mode === 'srm'
                    ? 'var(--danger)'
                    : 'var(--teal)'
                  : 'var(--border)'
              }
            />
            <text x="626" y="184" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
              {preset.mode === 'srm' ? 'Validity Gate' : 'Sequential Guarantee'}
            </text>
            <text
              x="626"
              y="202"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={
                showSequentialOrSrm
                  ? preset.mode === 'srm'
                    ? 'var(--danger)'
                    : 'var(--teal)'
                  : 'var(--text-faint)'
              }
            >
              {showSequentialOrSrm ? preset.seqFprLabel : '? predict first'}
            </text>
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
