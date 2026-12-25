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
  | 'soc-rare-intrusion'
  | 'two-stage-corroboration'
  | 'spam-prior-shift'
  | 'uninformative-evidence';

type PredictionChoice =
  | 'minority-fp'
  | 'two-stage-majority'
  | 'prior-sensitive'
  | 'unchanged-prior';

interface BayesPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  populationN: number;
  prior: number;
  tpr: number;
  fpr: number;
  secondStage?: {
    label: string;
    tpr: number;
    fpr: number;
  };
  comparisonPrior?: number;
  hypothesisLabel: string;
  evidenceLabel: string;
  questionStem: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, BayesPreset> = {
  'soc-rare-intrusion': {
    id: 'soc-rare-intrusion',
    title: 'Intrusion Detection System (IDS) Alert at 0.1% Base Rate',
    shortLabel: '1. Rare Intrusion (0.1%)',
    populationN: 100000,
    prior: 0.001,
    tpr: 0.99,
    fpr: 0.01,
    hypothesisLabel: 'True Intrusion (H)',
    evidenceLabel: 'Alert Fires (E)',
    questionStem:
      'True intrusions occur in 0.1% of 100,000 requests. The detector has 99% True Positive Rate (TPR) and 1% False Positive Rate (FPR). Given an alert fires, predict P(Intrusion | Alert):',
    truth: 'minority-fp',
    stepSummaries: [
      'Inspect the 0.1% prior (100 attacks vs. 99,900 benign requests in 100,000) and the 99% TPR / 1% FPR detector. Predict whether an alert mostly signals a real attack or a false alarm.',
      'Natural frequencies out of 100,000 requests: 99 of 100 attacks trigger the alert (True Positives = 99), while 1% of 99,900 benign requests ALSO trigger it (False Positives = 999).',
      'Law of Total Probability gives P(Alert) = (99 + 999) / 100,000 = 1.098%. Conditioning on the 1,098 alerts yields P(Intrusion | Alert) = 99 / 1,098 = 9.02%!',
      'Base-Rate Fallacy confirmed: despite 99% sensitivity and 99% specificity, 90.98% of all alerts are false alarms because the benign class is 999x larger than the attack class.',
    ],
    verdictDetail:
      'P(H | E) = 99 / (99 + 999) = 9.02% — False Positives (999) outnumber True Positives (99) by 10:1.',
  },
  'two-stage-corroboration': {
    id: 'two-stage-corroboration',
    title: 'Two Conditionally Independent Alerts (Sequential Bayes Update)',
    shortLabel: '2. Two-Stage Alerts',
    populationN: 100000,
    prior: 0.001,
    tpr: 0.99,
    fpr: 0.01,
    secondStage: {
      label: 'Alert B (TPR=90%, FPR=5%)',
      tpr: 0.9,
      fpr: 0.05,
    },
    hypothesisLabel: 'True Intrusion (H)',
    evidenceLabel: 'Alert A & B (E₁ ∧ E₂)',
    questionStem:
      'Starting from the same 0.1% prior (P(H | A) = 9.02%), a second conditionally independent detector B (TPR = 90%, FPR = 5%, Likelihood Ratio = 18) also fires. Predict P(Intrusion | A, B):',
    truth: 'two-stage-majority',
    stepSummaries: [
      'Inspect Stage 1 (Alert A: Likelihood Ratio = 99, lifting 0.1% prior to 9.02%) followed by an independent Stage 2 detector B (TPR = 90%, FPR = 5%, Likelihood Ratio = 18). Predict the combined posterior P(H | A, B).',
      'Out of the 1,098 Stage-1 alerts (99 attacks, 999 benign), Stage 2 keeps 90% of true attacks (89.1) and only 5% of benign false alarms (49.95).',
      'Using Bayes Odds: Prior Odds (1 : 999) x LR_A (99) x LR_B (18) = 1,782 : 999 = 1.784. Converting odds back gives P(H | A, B) = 1,782 / 2,781 = 64.08%!',
      'Independent corroboration overcomes the 0.1% base rate: multiplying Likelihood Ratios (99 x 18 = 1,782x lift) pushes the posterior from 0.1% -> 9.02% -> 64.08%.',
    ],
    verdictDetail:
      'Posterior Odds = (1/999) x 99 x 18 = 1.784 -> P(H | A, B) = 64.08% (up from 9.02% after Alert A alone).',
  },
  'spam-prior-shift': {
    id: 'spam-prior-shift',
    title: 'Identical Spam Signal Across 50% vs. 1% Prior Inboxes',
    shortLabel: '3. Prior Shift (50% vs 1%)',
    populationN: 10000,
    prior: 0.01,
    tpr: 0.8,
    fpr: 0.04,
    comparisonPrior: 0.5,
    hypothesisLabel: 'Spam Email (H)',
    evidenceLabel: 'Token "urgent" (E)',
    questionStem:
      'Token "urgent" has TPR = 80% and FPR = 4% (Likelihood Ratio = 20). On a 50%-spam inbox it yields 95.24% posterior. Predict P(Spam | token) on a cleaner 1%-spam corporate inbox:',
    truth: 'prior-sensitive',
    stepSummaries: [
      'Inspect the exact same token rule (TPR = 80%, FPR = 4%, LR = 20) deployed in a 1%-spam corporate inbox (100 spam vs. 9,900 ham in 10,000 emails). Predict the new posterior.',
      'Natural counts in 10,000 emails: 80% of 100 spam trigger the token (TP = 80), while 4% of 9,900 ham also contain it (FP = 396).',
      'Conditioning on all 476 flagged emails gives P(Spam | token) = 80 / (80 + 396) = 80 / 476 = 16.81% — compared with 95.24% when the spam prior was 50%!',
      'Same Likelihood Ratio (20x), wildly different posteriors (95.24% vs. 16.81%): calibrated thresholds depend on deployment prevalence P(H), not just classifier TPR/FPR.',
    ],
    verdictDetail:
      'Same 20x Likelihood Ratio drops from 95.24% (at 50% prior) to 16.81% (at 1% prior) — prior prevalence shifts the decision boundary.',
  },
  'uninformative-evidence': {
    id: 'uninformative-evidence',
    title: 'Zero-Lift Evidence: When TPR Equals FPR (Independence)',
    shortLabel: '4. Zero Lift (TPR=FPR)',
    populationN: 10000,
    prior: 0.25,
    tpr: 0.4,
    fpr: 0.4,
    hypothesisLabel: 'Spam Email (H)',
    evidenceLabel: 'Feature E (40% / 40%)',
    questionStem:
      'In a 25%-spam stream (10,000 emails), feature E appears in 40% of Spam AND 40% of Ham (TPR = 40%, FPR = 40%). Given feature E is observed, predict P(Spam | E):',
    truth: 'unchanged-prior',
    stepSummaries: [
      'Inspect the 25% prior (2,500 spam vs. 7,500 ham) and feature E with TPR = 40% and FPR = 40%. Predict how observing E changes your belief about Spam.',
      'Natural counts in 10,000 emails: 40% of 2,500 spam fire (TP = 1,000) and 40% of 7,500 ham also fire (FP = 3,000).',
      'Conditioning on the 4,000 matching emails gives P(Spam | E) = 1,000 / (1,000 + 3,000) = 1,000 / 4,000 = 25.00% — identical to the prior P(Spam) = 25%!',
      'Zero information gain: TPR = FPR means Likelihood Ratio = 1.00, which proves P(E | H) = P(E) and therefore E and H are statistically independent.',
    ],
    verdictDetail:
      'P(H | E) = 1,000 / 4,000 = 25.00% = P(H): when TPR = FPR (LR = 1), observing E provides zero Bayesian update.',
  },
};

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  {
    id: 'minority-fp',
    label: 'Posterior < 15% — False Positives outnumber True Positives',
  },
  {
    id: 'two-stage-majority',
    label: 'Posterior jumps > 60% as independent Likelihood Ratios multiply',
  },
  {
    id: 'prior-sensitive',
    label: 'Drops from 95.24% to ~16.8% purely from the 1% prior',
  },
  {
    id: 'unchanged-prior',
    label: 'Stays equal to 25% prior (Likelihood Ratio = 1)',
  },
];

const STEP_LABELS = [
  '1. Prior & Predict',
  '2. Natural Counts',
  '3. Posterior Bayes',
  '4. Odds & Verdict',
] as const;

function fmtCount(val: number): string {
  return Number.isInteger(val) ? val.toLocaleString('en-US') : val.toFixed(1);
}

export function BayesPosteriorLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('soc-rare-intrusion');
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
        '.bayes-lab-anim',
        { opacity: 0.58, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  // Exact Bayesian quantities
  const nPos = preset.populationN * preset.prior;
  const nNeg = preset.populationN - nPos;

  const tp1 = nPos * preset.tpr;
  const fn1 = nPos - tp1;
  const fp1 = nNeg * preset.fpr;
  const tn1 = nNeg - fp1;

  const lr1 = preset.tpr / preset.fpr;
  const lr2 = preset.secondStage ? preset.secondStage.tpr / preset.secondStage.fpr : 1;
  const totalLr = lr1 * lr2;

  const effTp = preset.secondStage ? tp1 * preset.secondStage.tpr : tp1;
  const effFp = preset.secondStage ? fp1 * preset.secondStage.fpr : fp1;

  const totalAlerts = effTp + effFp;
  const evidenceProb = totalAlerts / preset.populationN;
  const posterior = totalAlerts > 0 ? effTp / totalAlerts : 0;

  const priorOdds = preset.prior / (1 - preset.prior);
  const posteriorOdds = priorOdds * totalLr;

  const compPosterior =
    preset.comparisonPrior !== undefined
      ? (preset.comparisonPrior * preset.tpr) /
        (preset.comparisonPrior * preset.tpr + (1 - preset.comparisonPrior) * preset.fpr)
      : null;

  const showCounts = step >= 1;
  const showPosterior = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'two-stage-majority'
    ? 'lab-banner--ok'
    : preset.truth === 'unchanged-prior'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = PREDICTION_OPTIONS.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  const svgW = 820;
  const svgH = 266;

  // Bar proportions inside right panel (max width 270px)
  const tpRatio = totalAlerts > 0 ? effTp / totalAlerts : 0;
  const fpRatio = 1 - tpRatio;
  const splitBarW = 292;
  const tpBarW = Math.max(4, Math.round(splitBarW * tpRatio));
  const fpBarW = Math.max(4, splitBarW - tpBarW);

  return (
    <CustomLab
      title="Interactive Lab: Bayes' Theorem, Natural Frequencies & Base-Rate Fallacy"
      badge="Posterior Explorer · Predict–Observe–Explain (POE)"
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

        {/* Main SVG Visualization */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.3rem',
              fontSize: '0.78rem',
              flexWrap: 'wrap',
              gap: '0.4rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              Population N = {preset.populationN.toLocaleString('en-US')} · Prior P(H) = {(preset.prior * 100).toFixed(1)}%
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Natural frequency tree and Bayesian posterior calculation for ${preset.title}`}
          >
            {/* Left Panel: Natural Frequency 2x2 Matrix */}
            <rect
              x="12"
              y="8"
              width="454"
              height="250"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
              A. Natural Frequency Partition (N = {preset.populationN.toLocaleString('en-US')})
            </text>
            <text x="26" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              TPR = {(preset.tpr * 100).toFixed(0)}% · FPR = {(preset.fpr * 100).toFixed(0)}%
              {preset.secondStage ? ` · + ${preset.secondStage.label}` : ''}
            </text>

            {/* Row 1: Hypothesis True (H) */}
            <rect x="26" y="58" width="132" height="78" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="92" y="80" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {preset.hypothesisLabel}
            </text>
            <text x="92" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {fmtCount(nPos)} cases
            </text>
            <text x="92" y="117" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Prior = {(preset.prior * 100).toFixed(1)}%
            </text>

            {/* Row 1 Splits: TP & FN */}
            <line x1="158" y1="97" x2="176" y2="97" stroke="var(--border-strong)" strokeWidth="1.5" />
            <g className="bayes-lab-anim">
              <rect
                x="178"
                y="58"
                width="136"
                height="78"
                rx="7"
                fill={showCounts ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={showCounts ? 'var(--ok)' : 'var(--border)'}
                strokeWidth={showCounts ? 1.8 : 1.2}
              />
              <text x="246" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showCounts ? 'var(--ok)' : 'var(--text-muted)'}>
                True Positive (TP)
              </text>
              <text x="246" y="101" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showCounts ? fmtCount(effTp) : '???'}
              </text>
              <text x="246" y="120" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showCounts ? (preset.secondStage ? `99 × 0.90` : `P(E|H) = ${(preset.tpr * 100).toFixed(0)}%`) : 'TPR × H'}
              </text>

              <rect x="322" y="58" width="130" height="78" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="387" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                False Neg. (FN)
              </text>
              <text x="387" y="101" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showCounts ? fmtCount(nPos - effTp) : '???'}
              </text>
              <text x="387" y="120" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showCounts ? `No ${preset.evidenceLabel.split(' ')[0]}` : '(1 − TPR) × H'}
              </text>
            </g>

            {/* Row 2: Hypothesis False (¬H) */}
            <rect x="26" y="152" width="132" height="78" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="92" y="174" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Benign / Null (¬H)
            </text>
            <text x="92" y="193" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {fmtCount(nNeg)} cases
            </text>
            <text x="92" y="211" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              1 − P(H) = {((1 - preset.prior) * 100).toFixed(1)}%
            </text>

            {/* Row 2 Splits: FP & TN */}
            <line x1="158" y1="191" x2="176" y2="191" stroke="var(--border-strong)" strokeWidth="1.5" />
            <g className="bayes-lab-anim">
              <rect
                x="178"
                y="152"
                width="136"
                height="78"
                rx="7"
                fill={showCounts ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                stroke={showCounts ? 'var(--danger)' : 'var(--border)'}
                strokeWidth={showCounts ? 1.8 : 1.2}
              />
              <text x="246" y="173" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showCounts ? 'var(--danger)' : 'var(--text-muted)'}>
                False Positive (FP)
              </text>
              <text x="246" y="195" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showCounts ? fmtCount(effFp) : '???'}
              </text>
              <text x="246" y="214" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showCounts ? (preset.secondStage ? `999 × 0.05` : `P(E|¬H) = ${(preset.fpr * 100).toFixed(0)}%`) : 'FPR × ¬H'}
              </text>

              <rect x="322" y="152" width="130" height="78" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="387" y="173" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                True Negative (TN)
              </text>
              <text x="387" y="195" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showCounts ? fmtCount(nNeg - effFp) : '???'}
              </text>
              <text x="387" y="214" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showCounts ? `Quiet majority` : `(1 − FPR) × ¬H`}
              </text>
            </g>

            {/* Note on fn1 / tn1 unused check: use subtle Stage-1 reference when secondStage exists */}
            {preset.secondStage && showCounts && (
              <text x="26" y="246" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                After Stage 1 alone: TP₁={fmtCount(tp1)}, FN₁={fmtCount(fn1)}, FP₁={fmtCount(fp1)}, TN₁={fmtCount(tn1)}
              </text>
            )}

            {/* Right Panel: Evidence Pool & Posterior Ratio */}
            <rect
              x="480"
              y="8"
              width="328"
              height="250"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="496" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
              B. Conditioning on Evidence ({preset.evidenceLabel})
            </text>
            <text x="496" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Restricted Universe = TP + FP (All Flagged Events)
            </text>

            {/* Stacked Posterior Share Bar */}
            {showPosterior ? (
              <g className="bayes-lab-anim">
                <rect x="498" y="62" width={tpBarW} height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                <rect x={498 + tpBarW} y="62" width={fpBarW} height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
                <text x="498" y="112" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  TP: {(posterior * 100).toFixed(2)}%
                </text>
                <text x="790" y="112" textAnchor="end" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  FP: {(fpRatio * 100).toFixed(2)}%
                </text>
              </g>
            ) : (
              <rect x="498" y="62" width={splitBarW} height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
            )}
            {!showPosterior && (
              <text x="644" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                TP / (TP + FP) = ? (Advance to Step 3)
              </text>
            )}

            {/* Bayes Metrics Cards */}
            <rect x="496" y="126" width="144" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="568" y="144" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Marginal P(E)
            </text>
            <text x="568" y="166" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {showPosterior ? `${(evidenceProb * 100).toFixed(3)}%` : '???'}
            </text>

            <rect
              x="648"
              y="126"
              width="144"
              height="54"
              rx="7"
              fill={showPosterior ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={showPosterior ? 'var(--accent)' : 'var(--border)'}
            />
            <text x="720" y="144" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              Posterior P(H | E)
            </text>
            <text x="720" y="166" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {showPosterior ? `${(posterior * 100).toFixed(2)}%` : '???'}
            </text>

            {/* Bottom Odds Form Box */}
            <rect
              x="496"
              y="190"
              width="296"
              height="54"
              rx="7"
              fill={showVerdict ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
              stroke={showVerdict ? 'var(--purple-border)' : 'var(--border)'}
            />
            <text x="508" y="209" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--purple)' : 'var(--text-muted)'}>
              {showVerdict
                ? `Odds Update: ${priorOdds.toFixed(4)} × LR (${totalLr.toFixed(1)}) = ${posteriorOdds.toFixed(3)}`
                : 'Odds Form: Prior Odds × Likelihood Ratio (LR = TPR / FPR)'}
            </text>
            <text x="508" y="229" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {showVerdict
                ? compPosterior !== null
                  ? `At 50% prior: ${(compPosterior * 100).toFixed(2)}% vs. here ${(posterior * 100).toFixed(2)}%`
                  : `Total flagged: ${fmtCount(totalAlerts)} (${fmtCount(effTp)} TP + ${fmtCount(effFp)} FP)`
                : 'Advance to Step 4 to inspect Odds Ratio & verdict'}
            </text>
          </svg>
        </div>

        {/* Step Explanation & POE Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth === 'two-stage-majority' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth !== 'two-stage-majority' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.truth === 'unchanged-prior' ? 'var(--warn)' : 'var(--danger)',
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
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${PREDICTION_OPTIONS.find((o) => o.id === prediction)?.label ?? prediction}) differed — Answer: ${truthLabel}`}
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
