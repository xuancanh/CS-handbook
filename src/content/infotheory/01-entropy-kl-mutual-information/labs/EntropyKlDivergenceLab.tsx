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

type PresetId = 'dyadic-excess' | 'zero-support' | 'mode-asymmetry' | 'identical-gibbs';
type PredictionChoice = 'exact-quarter' | 'forward-inf' | 'fwd-gt-rev' | 'gibbs-zero';

interface DistributionPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  symbols: [string, string, string, string];
  p: [number, number, number, number];
  q: [number, number, number, number];
  questionStem: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, DistributionPreset> = {
  'dyadic-excess': {
    id: 'dyadic-excess',
    title: 'Skewed Source P vs. Uniform Model Q',
    shortLabel: '1. Skewed vs Uniform',
    symbols: ['A', 'B', 'C', 'D'],
    p: [0.5, 0.25, 0.125, 0.125],
    q: [0.25, 0.25, 0.25, 0.25],
    questionStem:
      'Given true source P = [0.50, 0.25, 0.125, 0.125] (H(P) = 1.75 bits) and uniform model Q = [0.25, 0.25, 0.25, 0.25], predict H(P, Q) and D_KL(P || Q):',
    truth: 'exact-quarter',
    stepSummaries: [
      'Inspect P (dyadic skew: 1/2, 1/4, 1/8, 1/8) and uniform Q (1/4 each). Every Q-symbol costs -log2(0.25) = 2.00 bits. Predict the Cross-Entropy H(P, Q) and excess KL cost.',
      'Pointwise surprisal: true source P needs [1, 2, 3, 3] bits (average H(P) = 1.750 bits), whereas uniform Q allocates a flat 2.000 bits to every symbol.',
      'Cross-Entropy H(P, Q) = 0.5(2) + 0.25(2) + 0.125(2) + 0.125(2) = 2.000 bits. Subtracting H(P) leaves excess code length D_KL(P || Q) = 2.000 - 1.750 = 0.250 bits.',
      'Exact match: coding P-samples with uniform Q wastes 0.250 bits/symbol on average (here D_KL(Q || P) also equals 0.250 bits, a special symmetry of this dyadic pair).',
    ],
    verdictDetail: 'H(P, Q) = 2.000 bits = H(P) (1.750) + D_KL(P || Q) (0.250 bits/symbol overhead).',
  },
  'zero-support': {
    id: 'zero-support',
    title: 'Zero-Probability Blind Spot (Q(D) = 0)',
    shortLabel: '2. Zero Support (Q=0)',
    symbols: ['A', 'B', 'C', 'D'],
    p: [0.5, 0.25, 0.125, 0.125],
    q: [0.5, 0.25, 0.25, 0.0],
    questionStem:
      'Model Q = [0.50, 0.25, 0.25, 0.00] assigns zero probability to D while P(D) = 0.125 > 0. Predict Forward KL D_KL(P || Q) vs. Reverse KL D_KL(Q || P):',
    truth: 'forward-inf',
    stepSummaries: [
      'Inspect P and Q: Q matches A and B, doubles C, and assigns Q(D) = 0.00 even though P(D) = 0.125 happens 12.5% of the time. Predict both KL directions.',
      'Pointwise surprisal at D: -log2 P(D) = 3.00 bits, but -log2 Q(D) = +∞! Assigning Q(x) = 0 means your code allocates NO codeword to symbol D.',
      'Forward KL D_KL(P || Q) contains 0.125 * log2(0.125 / 0) = +∞, so Cross-Entropy H(P, Q) also explodes to +∞. Forward KL is zero-avoiding!',
      'Reverse KL D_KL(Q || P) integrates over Q: since Q(D) = 0 and 0 * log2(0 / 0.125) = 0 by convention, Reverse KL stays finite at 0.250 bits!',
    ],
    verdictDetail: 'Support mismatch P(D) > 0, Q(D) = 0 drives D_KL(P || Q) = +∞ while D_KL(Q || P) = 0.250 bits.',
  },
  'mode-asymmetry': {
    id: 'mode-asymmetry',
    title: 'Bimodal Source P vs. Mode-Seeking Q',
    shortLabel: '3. Mode Asymmetry',
    symbols: ['A', 'B', 'C', 'D'],
    p: [0.45, 0.05, 0.05, 0.45],
    q: [0.8, 0.1, 0.05, 0.05],
    questionStem:
      'True source P = [0.45, 0.05, 0.05, 0.45] is bimodal, while Q = [0.80, 0.10, 0.05, 0.05] locks onto mode A and starves mode D. Predict how D_KL(P || Q) and D_KL(Q || P) compare:',
    truth: 'fwd-gt-rev',
    stepSummaries: [
      'Inspect bimodal P (peaks 0.45 at A and D) vs. unimodal Q (0.80 at A, only 0.05 at D). Both distributions have full positive support. Predict which KL direction is larger.',
      'Pointwise surprisal at D: P emits D 45% of the time (-log2 P(D) = 1.15 bits), whereas Q expects D only 5% of the time (-log2 Q(D) = 4.32 bits).',
      'Forward KL D_KL(P || Q) weights D by P(D) = 0.45 (+1.426 bits), while A (-0.374) and B (-0.050) partially offset it to yield 1.003 bits total (H(P, Q) = 2.472 bits).',
      'Reverse KL D_KL(Q || P) weights D by Q(D) = 0.05, paying only 0.606 bits total! Thus D_KL(P || Q) = 1.003 > D_KL(Q || P) = 0.606 bits.',
    ],
    verdictDetail: 'Forward KL (1.003 bits) > Reverse KL (0.606 bits): forward KL forces mode covering; reverse KL tolerates dropped modes.',
  },
  'identical-gibbs': {
    id: 'identical-gibbs',
    title: "Exact Distribution Match (Gibbs' Equality)",
    shortLabel: '4. Exact Match (Q=P)',
    symbols: ['A', 'B', 'C', 'D'],
    p: [0.5, 0.25, 0.125, 0.125],
    q: [0.5, 0.25, 0.125, 0.125],
    questionStem:
      'True source P = [0.50, 0.25, 0.125, 0.125] and learned model Q = [0.50, 0.25, 0.125, 0.125] are identical. Predict H(P, Q), D_KL(P || Q), and D_KL(Q || P):',
    truth: 'gibbs-zero',
    stepSummaries: [
      'Inspect P and Q: every symbol probability matches exactly (Q(x) = P(x)). Predict the resulting Cross-Entropy and both KL Divergences.',
      'Pointwise surprisal matches at every symbol: -log2 P(x) = -log2 Q(x) = [1, 2, 3, 3] bits, so log2(P(x) / Q(x)) = 0 everywhere.',
      "Cross-Entropy hits its global minimum H(P, Q) = H(P) = 1.750 bits, and Forward KL vanishes: D_KL(P || Q) = 0.000 bits.",
      "Gibbs' Inequality equality case: D_KL(P || Q) = D_KL(Q || P) = 0 holds if and only if P = Q almost everywhere.",
    ],
    verdictDetail: "Gibbs' Equality: Q = P achieves H(P, Q) = H(P) = 1.750 bits and D_KL(P || Q) = D_KL(Q || P) = 0.000 bits.",
  },
};

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'exact-quarter', label: 'H(P, Q) = 2.00 bits, D_KL(P || Q) = 0.25 bits' },
  { id: 'forward-inf', label: 'D_KL(P || Q) = +∞, while D_KL(Q || P) is finite' },
  { id: 'fwd-gt-rev', label: 'Both finite, with D_KL(P || Q) > D_KL(Q || P) > 0' },
  { id: 'gibbs-zero', label: 'D_KL(P || Q) = D_KL(Q || P) = 0 and H(P, Q) = H(P)' },
];

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Pointwise Bits',
  '3. Cross-Entropy & KL',
  '4. Asymmetry & Verdict',
] as const;

function safeEntropy(dist: readonly number[]): number {
  return dist.reduce((acc, p) => (p > 0 ? acc - p * Math.log2(p) : acc), 0);
}

function safeCrossEntropy(p: readonly number[], q: readonly number[]): number {
  let sum = 0;
  for (let i = 0; i < p.length; i++) {
    if (p[i] > 0) {
      if (q[i] <= 0) return Infinity;
      sum -= p[i] * Math.log2(q[i]);
    }
  }
  return sum;
}

function safeKl(p: readonly number[], q: readonly number[]): number {
  let sum = 0;
  for (let i = 0; i < p.length; i++) {
    if (p[i] > 0) {
      if (q[i] <= 0) return Infinity;
      sum += p[i] * Math.log2(p[i] / q[i]);
    }
  }
  return Math.max(0, sum);
}

function fmtBits(val: number): string {
  if (!Number.isFinite(val)) return '+∞ bits';
  return `${val.toFixed(3)} bits`;
}

export function EntropyKlDivergenceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('dyadic-excess');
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
        '.info-lab-anim',
        { opacity: 0.58, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const hP = safeEntropy(preset.p);
  const crossEnt = safeCrossEntropy(preset.p, preset.q);
  const klFwd = safeKl(preset.p, preset.q);
  const klRev = safeKl(preset.q, preset.p);

  const showSurprisal = step >= 1;
  const showCrossAndFwdKl = step >= 2;
  const showVerdict = step >= 3;

  const isInfinityCase = !Number.isFinite(klFwd);
  const bannerClass = !showVerdict
    ? ''
    : isInfinityCase
    ? 'lab-banner--danger'
    : klFwd === 0
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = PREDICTION_OPTIONS.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  // SVG layout coordinates (820 x 268)
  const svgW = 820;
  const svgH = 268;
  const baselineY = 184;
  const maxBarH = 104;

  return (
    <CustomLab
      title="Interactive Lab: Shannon Entropy, Cross-Entropy & Forward vs. Reverse KL Divergence"
      badge="Distribution Lab · Predict–Observe–Explain (POE)"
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

        {/* POE Question Stem Directly ABOVE Predict: Buttons */}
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
              {'Alphabet 𝒳 = {A, B, C, D} · Base-2 logarithm (bits/symbol)'}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Probability bars and information-theoretic metrics for ${preset.title}`}
          >
            {/* Left Panel: Probability Bars & Pointwise Surprisal */}
            <rect
              x="12"
              y="8"
              width="496"
              height="250"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
              True Source P(x) vs. Model Q(x)
            </text>

            {/* Legend Pills (top right of left panel) */}
            <rect x="314" y="16" width="84" height="20" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
            <text x="356" y="29" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              P(x) true
            </text>
            <rect x="406" y="16" width="88" height="20" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
            <text x="450" y="29" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
              Q(x) model
            </text>

            {/* Baseline */}
            <line x1="34" y1={baselineY} x2="488" y2={baselineY} stroke="var(--border-strong)" strokeWidth="1.4" />

            {preset.symbols.map((sym, idx) => {
              const groupCenter = 86 + idx * 112;
              const pVal = preset.p[idx];
              const qVal = preset.q[idx];
              const pBarH = Math.max(2, pVal * maxBarH);
              const qBarH = qVal > 0 ? Math.max(2, qVal * maxBarH) : 2;
              const pTop = baselineY - pBarH;
              const qTop = baselineY - qBarH;
              const isBlindSpot = pVal > 0 && qVal === 0;

              const pBits = pVal > 0 ? (-Math.log2(pVal)).toFixed(2) : '—';
              const qBits = qVal > 0 ? (-Math.log2(qVal)).toFixed(2) : '+∞';

              return (
                <g key={sym} className="info-lab-anim">
                  {/* P bar */}
                  <rect
                    x={groupCenter - 36}
                    y={pTop}
                    width="32"
                    height={pBarH}
                    rx="4"
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="1.6"
                  />
                  <text
                    x={groupCenter - 20}
                    y={pTop - 6}
                    textAnchor="middle"
                    fontSize="9.6"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--accent)"
                  >
                    {pVal.toFixed(3).replace(/0$/, '')}
                  </text>

                  {/* Q bar */}
                  <rect
                    x={groupCenter + 4}
                    y={qTop}
                    width="32"
                    height={qBarH}
                    rx="4"
                    fill={isBlindSpot && showSurprisal ? 'var(--danger-soft)' : 'var(--teal-soft)'}
                    stroke={isBlindSpot && showSurprisal ? 'var(--danger)' : 'var(--teal)'}
                    strokeWidth="1.6"
                  />
                  <text
                    x={groupCenter + 20}
                    y={qTop - 6}
                    textAnchor="middle"
                    fontSize="9.6"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={isBlindSpot && showSurprisal ? 'var(--danger)' : 'var(--teal)'}
                  >
                    {qVal.toFixed(3).replace(/0$/, '')}
                  </text>

                  {/* Symbol Label */}
                  <text
                    x={groupCenter}
                    y={baselineY + 18}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {sym}
                  </text>

                  {/* Pointwise Surprisal Pill (Step >= 1) */}
                  {showSurprisal ? (
                    <g>
                      <rect
                        x={groupCenter - 49}
                        y={baselineY + 25}
                        width="98"
                        height="34"
                        rx="5"
                        fill={isBlindSpot ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                        stroke={isBlindSpot ? 'var(--danger-border)' : 'var(--border)'}
                      />
                      <text
                        x={groupCenter}
                        y={baselineY + 39}
                        textAnchor="middle"
                        fontSize="8.8"
                        fontFamily="var(--font-mono)"
                        fill="var(--text-secondary)"
                      >
                        -log₂p: {pBits}b
                      </text>
                      <text
                        x={groupCenter}
                        y={baselineY + 52}
                        textAnchor="middle"
                        fontSize="8.8"
                        fontWeight={isBlindSpot ? '700' : '500'}
                        fontFamily="var(--font-mono)"
                        fill={isBlindSpot ? 'var(--danger)' : 'var(--teal)'}
                      >
                        -log₂q: {qBits}
                      </text>
                    </g>
                  ) : (
                    <text
                      x={groupCenter}
                      y={baselineY + 40}
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-faint)"
                    >
                      bits: ?
                    </text>
                  )}
                </g>
              );
            })}

            {/* Right Panel: Summary Metrics */}
            <rect
              x="522"
              y="8"
              width="286"
              height="250"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="538" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Information Metrics (bits/symbol)
            </text>

            {/* Metric 1: H(P) */}
            <g className="info-lab-anim">
              <rect
                x="536"
                y="44"
                width="258"
                height="44"
                rx="7"
                fill={showSurprisal ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                stroke={showSurprisal ? 'var(--accent-border)' : 'var(--border)'}
              />
              <text x="548" y="62" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
                Shannon Entropy H(P)
              </text>
              <text x="548" y="78" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showSurprisal ? fmtBits(hP) : '? (Reveal at Step 2)'}
              </text>
            </g>

            {/* Metric 2: H(P, Q) */}
            <g className="info-lab-anim">
              <rect
                x="536"
                y="96"
                width="258"
                height="44"
                rx="7"
                fill={
                  !showCrossAndFwdKl
                    ? 'var(--bg-subtle)'
                    : Number.isFinite(crossEnt)
                    ? 'var(--teal-soft)'
                    : 'var(--danger-soft)'
                }
                stroke={
                  !showCrossAndFwdKl
                    ? 'var(--border)'
                    : Number.isFinite(crossEnt)
                    ? 'var(--teal-border)'
                    : 'var(--danger-border)'
                }
              />
              <text x="548" y="114" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
                Cross-Entropy H(P, Q)
              </text>
              <text
                x="548"
                y="130"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={
                  !showCrossAndFwdKl
                    ? 'var(--text-faint)'
                    : Number.isFinite(crossEnt)
                    ? 'var(--teal)'
                    : 'var(--danger)'
                }
              >
                {showCrossAndFwdKl ? fmtBits(crossEnt) : '? (Reveal at Step 3)'}
              </text>
            </g>

            {/* Metric 3: D_KL(P || Q) */}
            <g className="info-lab-anim">
              <rect
                x="536"
                y="148"
                width="258"
                height="44"
                rx="7"
                fill={
                  !showCrossAndFwdKl
                    ? 'var(--bg-subtle)'
                    : !Number.isFinite(klFwd)
                    ? 'var(--danger-soft)'
                    : klFwd === 0
                    ? 'var(--ok-soft)'
                    : 'var(--warn-soft)'
                }
                stroke={
                  !showCrossAndFwdKl
                    ? 'var(--border)'
                    : !Number.isFinite(klFwd)
                    ? 'var(--danger-border)'
                    : klFwd === 0
                    ? 'var(--ok-border)'
                    : 'var(--warn-border)'
                }
              />
              <text x="548" y="166" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
                Forward KL D_KL(P || Q)
              </text>
              <text
                x="548"
                y="182"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={
                  !showCrossAndFwdKl
                    ? 'var(--text-faint)'
                    : !Number.isFinite(klFwd)
                    ? 'var(--danger)'
                    : klFwd === 0
                    ? 'var(--ok)'
                    : 'var(--warn)'
                }
              >
                {showCrossAndFwdKl ? fmtBits(klFwd) : '? (Reveal at Step 3)'}
              </text>
            </g>

            {/* Metric 4: D_KL(Q || P) */}
            <g className="info-lab-anim">
              <rect
                x="536"
                y="200"
                width="258"
                height="44"
                rx="7"
                fill={showVerdict ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
                stroke={showVerdict ? 'var(--purple-border)' : 'var(--border)'}
              />
              <text x="548" y="218" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
                Reverse KL D_KL(Q || P)
              </text>
              <text
                x="548"
                y="234"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={showVerdict ? 'var(--purple)' : 'var(--text-faint)'}
              >
                {showVerdict ? fmtBits(klRev) : '? (Reveal at Step 4)'}
              </text>
            </g>
          </svg>
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && klFwd === 0 && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && klFwd > 0 && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: isInfinityCase ? 'var(--danger)' : 'var(--warn)',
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
                      : `Your prediction differed (Expected: ${truthLabel})`}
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
