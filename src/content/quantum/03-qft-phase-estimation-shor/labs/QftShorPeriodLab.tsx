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

type PresetId = 'qpe-dyadic' | 'qpe-nondyadic' | 'shor-n15-a7' | 'shor-n15-a14';
type PredictionChoice = 'sharp-peak' | 'sinc-leakage' | 'harmonic-comb' | 'trivial-fail';

interface QftLabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  mode: 'qpe' | 'shor';
  Q: number; // 16 (t = 4 counting qubits)
  phi?: number; // for QPE mode
  N?: number;
  a?: number;
  period?: number;
  targetBin: number; // representative peak bin y* for phasor inspection
  distractorBin: number; // destructive bin for comparison
  predictionQuestion: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, QftLabPreset> = {
  'qpe-dyadic': {
    id: 'qpe-dyadic',
    shortLabel: '1. QPE Exact (φ = 5/8)',
    title: 'Quantum Phase Estimation (QPE): t = 4 Qubits (Q = 16), φ = 5/8 = 10/16',
    mode: 'qpe',
    Q: 16,
    phi: 5 / 8,
    targetBin: 10,
    distractorBin: 9,
    predictionQuestion:
      'With t = 4 counting qubits (Q = 16) and eigenphase φ = 5/8 (an exact multiple of 1/16), what does the Inverse Quantum Fourier Transform (QFT†) produce upon measurement?',
    truth: 'sharp-peak',
    stepSummaries: [
      'Controlled-U^(2^j) phase kickback prepares (1/4) Σ exp(2πi · (5/8)x) |x⟩. Every basis state |0⟩..|15⟩ has identical probability 1/16 (6.25%)—the phase φ = 5/8 is encoded purely in the winding rate!',
      'Inverse QFT (QFT†) multiplies each |x⟩ by exp(−2πi · xy/16) and sums. At y* = 10 (10/16 = 5/8), all 16 phase terms cancel to 0° and align constructively along +Re; at y = 9, phasors spiral symmetrically to 0.',
      'Measurement readout yields binary y = 1010₂ = 10 with 100.0% probability. Dividing by Q = 16 recovers φ̂ = 10/16 = 5/8 with zero approximation error.',
      'Exact dyadic phase match! Whenever φ = k / 2^t is an exact t-bit binary fraction, QFT† produces a deterministic Kronecker delta spike at y = k.',
    ],
    verdictDetail:
      'Single 100.0% spike at y = 10 (1010₂): φ̂ = 10/16 = 5/8 with zero spectral leakage.',
  },
  'qpe-nondyadic': {
    id: 'qpe-nondyadic',
    shortLabel: '2. QPE Leakage (φ = 1/3)',
    title: 'Non-Dyadic QPE: t = 4 Qubits (Q = 16), φ = 1/3 ≈ 5.333/16',
    mode: 'qpe',
    Q: 16,
    phi: 1 / 3,
    targetBin: 5,
    distractorBin: 12,
    predictionQuestion:
      'When φ = 1/3 cannot be written as k/16 for any integer k, what happens to the Inverse Quantum Fourier Transform (QFT†) probability distribution across the 16 bins?',
    truth: 'sinc-leakage',
    stepSummaries: [
      'Controlled-U^(2^j) winds the counting register at φ = 1/3 cycles per step (16·φ = 5.333). All 16 states still hold equal 6.25% probability before interference.',
      'In QFT†, no integer bin y cancels φ = 1/3 exactly. At the nearest bin y* = 5 (5/16 = 0.3125), the 16 phasors drift gently across a 120° arc and sum to large amplitude; at y = 12 they wrap rapidly and nearly cancel.',
      'Born-rule probabilities follow a Dirichlet (sinc²) kernel: P(5) = 68.4%, P(6) = 17.5%, and P(4) = 4.6%. Measuring y = 5 yields φ̂ = 5/16 = 0.3125 (within 1/(2Q) of 1/3).',
      'Sinc² spectral leakage! For non-dyadic phases, QPE requires t = m + ⌈log₂(2 + 1/(2ε))⌉ extra guard qubits to guarantee an m-bit estimate with probability ≥ 1 − ε.',
    ],
    verdictDetail:
      'Sinc² leakage around y = 5 (68.4%) and y = 6 (17.5%): total 85.9% within ±1 bin of 16/3 ≈ 5.33.',
  },
  'shor-n15-a7': {
    id: 'shor-n15-a7',
    shortLabel: '3. Shor N=15, a=7 (r=4)',
    title: 'Shor Order Finding: N = 15, Coprime Base a = 7 (Period r = 4, Q = 16)',
    mode: 'shor',
    Q: 16,
    N: 15,
    a: 7,
    period: 4,
    targetBin: 4,
    distractorBin: 6,
    predictionQuestion:
      'After the work register collapses to 7^0 ≡ 1 (mod 15), leaving the counting register in (|0⟩ + |4⟩ + |8⟩ + |12⟩)/2 (period r = 4 on Q = 16), which frequencies y does QFT† amplify?',
    truth: 'harmonic-comb',
    stepSummaries: [
      'Modular exponentiation |x⟩|7^x mod 15⟩ entangles the counting register with period r = 4 (7¹=7, 7²=4, 7³=13, 7⁴=1). Collapsing the work register to |1⟩ leaves a periodic comb at x ∈ {0, 4, 8, 12} (amplitude 0.50 each).',
      'QFT† transforms the time-domain comb of spacing r = 4 into a frequency-domain comb of spacing Q/r = 4! At y* = 4 (and 0, 8, 12), all 4 phasors align in phase; at y = 6 they point at 0°, 180°, 0°, 180° and cancel.',
      'Measuring y = 4 gives y/Q = 4/16 = 1/4 ⇒ Continued Fractions recovers denominator r = 4 (even!). Computing gcd(7^(4/2) ± 1, 15) gives gcd(48, 15) = 3 and gcd(50, 15) = 5.',
      'Non-trivial factorization 15 = 3 × 5! Because r = 4 is even and 7² ≡ 4 ≢ −1 (mod 15), classical GCD splits N cleanly.',
    ],
    verdictDetail:
      '4 harmonic spikes at y ∈ {0, 4, 8, 12} (25% each). From y = 4: 4/16 = 1/4 ⇒ r = 4 ⇒ gcd(48,15)=3, gcd(50,15)=5!',
  },
  'shor-n15-a14': {
    id: 'shor-n15-a14',
    shortLabel: '4. Shor Trap: a=14 (r=2)',
    title: 'Shor Trivial-Factor Trap: N = 15, Base a = 14 ≡ −1 (mod 15), r = 2',
    mode: 'shor',
    Q: 16,
    N: 15,
    a: 14,
    period: 2,
    targetBin: 8,
    distractorBin: 4,
    predictionQuestion:
      'Here a = 14 ≡ −1 (mod 15) has even period r = 2, and QFT† measures y = 8 (yielding r = 2). Does gcd(14^(r/2) ± 1, 15) split N = 15 into 3 × 5?',
    truth: 'trivial-fail',
    stepSummaries: [
      'Modular exponentiation gives 14^0 ≡ 1, 14^1 ≡ 14, 14^2 ≡ 1 (mod 15), so period r = 2. Work register collapse to |1⟩ leaves 8 evenly spaced amplitudes at x ∈ {0, 2, 4, …, 14}.',
      'QFT† focuses all 8 phasors at harmonics of Q/r = 16/2 = 8, namely y = 0 and y* = 8 (50% each). At y = 4, alternate phasors cancel pairwise to zero.',
      'From y = 8, Continued Fractions finds 8/16 = 1/2 ⇒ r = 2 (even!). However, a^(r/2) = 14¹ ≡ −1 (mod 15): gcd(14 − 1, 15) = 1 and gcd(14 + 1, 15) = 15!',
      'Trivial split {1, 15}! When a^(r/2) ≡ −1 (mod N), Shor’s algorithm must pick a fresh random coprime base a (probability of valid split is ≥ 1 − 2^(1−k) ≥ 50% for k ≥ 2 prime factors).',
    ],
    verdictDetail:
      'r = 2 is even, BUT 14^(2/2) = 14 ≡ −1 (mod 15) ⇒ gcd(13,15)=1 and gcd(15,15)=15. Retry with new random a!',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. QFT† Phasor Sum',
  '3. Measure & CFE/GCD',
  '4. Verdict',
] as const;

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'sharp-peak': 'Single 100% Spike',
  'sinc-leakage': 'Sinc² Peak Around 5/16 & 6/16',
  'harmonic-comb': '4 Harmonics k·Q/r (0, 4, 8, 12)',
  'trivial-fail': 'Trivial Factors 1 & 15 (Retry a)',
};

interface ComplexVal {
  re: number;
  im: number;
}

function computeQftSimulation(preset: QftLabPreset) {
  const Q = preset.Q;
  // Input state before QFT†
  const input: ComplexVal[] = Array.from({ length: Q }, (_, x) => {
    if (preset.mode === 'qpe') {
      const phi = preset.phi ?? 0;
      const angle = 2 * Math.PI * phi * x;
      const amp = 1 / Math.sqrt(Q);
      return { re: amp * Math.cos(angle), im: amp * Math.sin(angle) };
    }
    const r = preset.period ?? 4;
    if (x % r === 0) {
      const count = Math.ceil(Q / r);
      return { re: 1 / Math.sqrt(count), im: 0 };
    }
    return { re: 0, im: 0 };
  });

  // Output state after QFT†: b_y = (1/sqrt(Q)) * sum_x a_x * exp(-2*pi*i * x * y / Q)
  const outputProbs: number[] = Array.from({ length: Q }, (_, y) => {
    let re = 0;
    let im = 0;
    const invSqrtQ = 1 / Math.sqrt(Q);
    for (let x = 0; x < Q; x++) {
      const angle = (-2 * Math.PI * x * y) / Q;
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      re += input[x].re * c - input[x].im * s;
      im += input[x].re * s + input[x].im * c;
    }
    re *= invSqrtQ;
    im *= invSqrtQ;
    return re * re + im * im;
  });

  // Phasor contributions for targetBin & distractorBin
  const getPhasors = (y: number) => {
    const terms: ComplexVal[] = [];
    for (let x = 0; x < Q; x++) {
      const mag = Math.hypot(input[x].re, input[x].im);
      if (mag < 1e-9) continue;
      const angle = (-2 * Math.PI * x * y) / Q;
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      terms.push({
        re: input[x].re * c - input[x].im * s,
        im: input[x].re * s + input[x].im * c,
      });
    }
    return terms;
  };

  return {
    input,
    outputProbs,
    targetPhasors: getPhasors(preset.targetBin),
    distractorPhasors: getPhasors(preset.distractorBin),
  };
}

export function QftShorPeriodLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('qpe-dyadic');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const sim = useMemo(() => computeQftSimulation(preset), [preset]);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.qft-anim-target',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.26, stagger: 0.025, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showAfterQft = step >= 1;
  const showReadout = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'trivial-fail'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  // Left SVG: Pre-QFT† vs Post-QFT† 16-bin distribution (390 x 244)
  const barW = 390;
  const barH = 244;
  const plotLeft = 42;
  const plotRight = 376;
  const baseLineY = 198;
  const maxBarH = 148;
  const colStep = (plotRight - plotLeft) / preset.Q;
  const rectW = colStep * 0.68;

  const displayedProbs = showAfterQft
    ? sim.outputProbs
    : sim.input.map((c) => c.re * c.re + c.im * c.im);

  // Right SVG: Phasor tip-to-tail walk (Step <= 1) or Readout/CFE-GCD card (Step >= 2)
  const geoW = 390;
  const geoH = 244;

  // Build tip-to-tail path auto-scaled strictly inside sub-box bounds
  const buildWalk = (
    phasors: ComplexVal[],
    boxLeft: number,
    boxRight: number,
    boxTop: number,
    boxBottom: number
  ) => {
    const rawPts: Array<{ x: number; y: number }> = [{ x: 0, y: 0 }];
    let accRe = 0;
    let accIm = 0;
    for (const p of phasors) {
      accRe += p.re;
      accIm += p.im;
      rawPts.push({ x: accRe, y: -accIm });
    }
    const minX = Math.min(...rawPts.map((p) => p.x));
    const maxX = Math.max(...rawPts.map((p) => p.x));
    const minY = Math.min(...rawPts.map((p) => p.y));
    const maxY = Math.max(...rawPts.map((p) => p.y));
    const spanX = Math.max(0.5, maxX - minX);
    const spanY = Math.max(0.5, maxY - minY);
    const availW = boxRight - boxLeft;
    const availH = boxBottom - boxTop;
    const scale = Math.min(54, availW / spanX, availH / spanY);
    const offsetX = boxLeft + (availW - spanX * scale) / 2 - minX * scale;
    const offsetY = boxTop + (availH - spanY * scale) / 2 - minY * scale;
    const pts = rawPts.map((p) => ({
      x: offsetX + p.x * scale,
      y: offsetY + p.y * scale,
    }));
    return { pts };
  };

  const targetWalk = buildWalk(sim.targetPhasors, 26, 194, 58, 178);
  const distractorWalk = buildWalk(sim.distractorPhasors, 238, 364, 58, 178);

  return (
    <CustomLab
      title="Interactive Lab: QPE Eigenphase Readout & Shor Period Finder"
      badge="QFT / Shor · POE"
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
        {/* Preset Selector */}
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

        {/* Step Pills */}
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

        {/* Prediction Question Stem DIRECTLY ABOVE Predict: buttons */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.45rem' }}>
            <strong>Predict before stepping:</strong> {preset.predictionQuestion}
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
            {(['sharp-peak', 'sinc-leakage', 'harmonic-comb', 'trivial-fail'] as PredictionChoice[]).map(
              (choice) => (
                <button
                  key={choice}
                  type="button"
                  className={`step-btn ${prediction === choice ? 'active' : ''}`}
                  onClick={() => setPrediction(choice)}
                >
                  {PREDICTION_LABELS[choice]}
                </button>
              )
            )}
          </div>
        </div>

        {/* Side-by-side SVGs */}
        <div className="lab-grid-2">
          {/* Left: Probability Spectrum & Pre-QFT Phase Arrows */}
          <div className="panel-box" style={{ padding: '0.55rem 0.65rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.25rem',
              }}
            >
              <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text)' }}>
                {showAfterQft ? 'Post-QFT† Measurement P(y)' : 'Pre-QFT† State P(x) & Phase'}
              </span>
              <span className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent)' }}>
                Q = {preset.Q} (t = 4)
              </span>
            </div>

            <svg
              viewBox={`0 0 ${barW} ${barH}`}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label={`Counting register probability spectrum for ${preset.title}`}
            >
              {/* Y-axis grid */}
              {[0, 0.25, 0.5, 0.75, 1.0].map((p) => {
                const y = baseLineY - p * maxBarH;
                return (
                  <g key={`y-${p}`}>
                    <line
                      x1={plotLeft - 3}
                      y1={y}
                      x2={plotRight}
                      y2={y}
                      stroke={p === 0 ? 'var(--border-strong)' : 'var(--border)'}
                      strokeDasharray={p === 0 ? undefined : '2 3'}
                    />
                    <text
                      x={plotLeft - 6}
                      y={y + 3.5}
                      textAnchor="end"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-faint)"
                    >
                      {Math.round(p * 100)}%
                    </text>
                  </g>
                );
              })}

              {/* Bars */}
              {displayedProbs.map((prob, idx) => {
                const xCenter = plotLeft + (idx + 0.5) * colStep;
                const x = xCenter - rectW / 2;
                const h = Math.max(prob > 0.002 ? 2 : 0, prob * maxBarH);
                const y = baseLineY - h;
                const isPeak = showAfterQft && prob >= 0.15;
                const isLeak = showAfterQft && prob > 0.01 && prob < 0.15;
                const fill = isPeak
                  ? preset.truth === 'trivial-fail'
                    ? 'var(--warn-soft)'
                    : 'var(--ok-soft)'
                  : isLeak
                  ? 'var(--purple-soft)'
                  : 'var(--accent-soft)';
                const stroke = isPeak
                  ? preset.truth === 'trivial-fail'
                    ? 'var(--warn)'
                    : 'var(--ok)'
                  : isLeak
                  ? 'var(--purple)'
                  : 'var(--accent)';

                // Phase arrow on Step 0 for non-zero input states
                const c = sim.input[idx];
                const hasAmp = Math.hypot(c.re, c.im) > 1e-6;
                const phaseAngle = Math.atan2(c.im, c.re);

                return (
                  <g key={`bin-${idx}`} className="qft-anim-target">
                    <rect
                      x={x}
                      y={y}
                      width={rectW}
                      height={h}
                      rx={2.5}
                      fill={fill}
                      stroke={h > 0 ? stroke : 'none'}
                      strokeWidth={isPeak ? 1.8 : 1.2}
                    />
                    {!showAfterQft && hasAmp && (
                      <g transform={`translate(${xCenter}, ${y - 14})`}>
                        <circle cx={0} cy={0} r={7.5} fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth={1.1} />
                        <line
                          x1={0}
                          y1={0}
                          x2={6 * Math.cos(phaseAngle)}
                          y2={-6 * Math.sin(phaseAngle)}
                          stroke="var(--purple)"
                          strokeWidth={1.8}
                        />
                      </g>
                    )}
                    {isPeak && (
                      <text
                        x={xCenter}
                        y={y - 5}
                        textAnchor="middle"
                        fontSize="8.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={preset.truth === 'trivial-fail' ? 'var(--warn)' : 'var(--ok)'}
                      >
                        {(prob * 100).toFixed(0)}%
                      </text>
                    )}
                    <text
                      x={xCenter}
                      y={baseLineY + 13}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontFamily="var(--font-mono)"
                      fill={isPeak ? 'var(--text)' : 'var(--text-muted)'}
                      fontWeight={isPeak ? '700' : '400'}
                    >
                      {idx}
                    </text>
                  </g>
                );
              })}

              <text
                x={(plotLeft + plotRight) / 2}
                y={barH - 8}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
                fill="var(--text-muted)"
              >
                {showAfterQft ? 'Frequency Bin y ∈ [0..15]' : 'Time / Input Basis State x ∈ [0..15] (circle = phase)'}
              </text>
            </svg>
          </div>

          {/* Right: Phasor Interference Walk / CFE + GCD Panel */}
          <div className="panel-box" style={{ padding: '0.55rem 0.65rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.25rem',
              }}
            >
              <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text)' }}>
                {showReadout
                  ? preset.mode === 'qpe'
                    ? 'Phase Readout & Precision Bound'
                    : 'Continued Fractions & Classical GCD'
                  : 'Complex Phasor Sum (QFT† Interference)'}
              </span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--purple)', fontWeight: 700 }}>
                {showReadout ? `Sample y* = ${preset.targetBin}` : `Inspect y* = ${preset.targetBin}`}
              </span>
            </div>

            {!showReadout ? (
              <svg
                viewBox={`0 0 ${geoW} ${geoH}`}
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Complex phasor interference comparison between peak bin and destructive bin"
              >
                {/* Left sub-box: Constructive peak bin y* */}
                <rect
                  x={10}
                  y={10}
                  width={200}
                  height={222}
                  rx={8}
                  fill="var(--bg-elevated)"
                  stroke={showAfterQft ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeWidth={1.4}
                />
                <text
                  x={110}
                  y={28}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--ok)"
                >
                  Peak Bin y* = {preset.targetBin}
                </text>
                <text
                  x={110}
                  y={42}
                  textAnchor="middle"
                  fontSize="9"
                  fill="var(--text-muted)"
                >
                  {showAfterQft ? 'Phasors align constructively' : 'Awaiting QFT† step...'}
                </text>

                {showAfterQft && (
                  <g className="qft-anim-target">
                    <polyline
                      fill="none"
                      stroke="var(--ok)"
                      strokeWidth="2.2"
                      points={targetWalk.pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
                    />
                    {targetWalk.pts.map((p, i) => (
                      <circle
                        key={`tp-${i}`}
                        cx={p.x}
                        cy={p.y}
                        r={i === targetWalk.pts.length - 1 ? 4 : 2.3}
                        fill={i === targetWalk.pts.length - 1 ? 'var(--ok)' : 'var(--accent)'}
                      />
                    ))}
                    <line
                      x1={targetWalk.pts[0].x}
                      y1={targetWalk.pts[0].y}
                      x2={targetWalk.pts[targetWalk.pts.length - 1].x}
                      y2={targetWalk.pts[targetWalk.pts.length - 1].y}
                      stroke="var(--purple)"
                      strokeWidth="1.6"
                      strokeDasharray="4 2"
                    />
                  </g>
                )}

                <rect x={22} y={190} width={176} height={32} rx={5} fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text
                  x={110}
                  y={210}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--ok)"
                >
                  P(y*={preset.targetBin}) = {(sim.outputProbs[preset.targetBin] * 100).toFixed(1)}%
                </text>

                {/* Right sub-box: Destructive bin */}
                <rect
                  x={222}
                  y={10}
                  width={158}
                  height={222}
                  rx={8}
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                  strokeWidth={1.3}
                />
                <text
                  x={301}
                  y={28}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--danger)"
                >
                  Off-Peak y = {preset.distractorBin}
                </text>
                <text
                  x={301}
                  y={42}
                  textAnchor="middle"
                  fontSize="9"
                  fill="var(--text-muted)"
                >
                  {showAfterQft ? 'Loop cancels toward 0' : 'Awaiting QFT† step...'}
                </text>

                {showAfterQft && (
                  <g className="qft-anim-target">
                    <polyline
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="1.8"
                      points={distractorWalk.pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
                    />
                    <circle
                      cx={distractorWalk.pts[0].x}
                      cy={distractorWalk.pts[0].y}
                      r={3}
                      fill="var(--text-muted)"
                    />
                    <circle
                      cx={distractorWalk.pts[distractorWalk.pts.length - 1].x}
                      cy={distractorWalk.pts[distractorWalk.pts.length - 1].y}
                      r={3.5}
                      fill="var(--danger)"
                    />
                  </g>
                )}

                <rect x={232} y={190} width={138} height={32} rx={5} fill="var(--danger-soft)" stroke="var(--danger-border)" />
                <text
                  x={301}
                  y={210}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--danger)"
                >
                  P(y={preset.distractorBin}) = {(sim.outputProbs[preset.distractorBin] * 100).toFixed(1)}%
                </text>
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${geoW} ${geoH}`}
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Classical post-processing readout pipeline"
              >
                <rect x={10} y={10} width={370} height={58} rx={8} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.4} />
                <text x={24} y={31} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  1. Z-Basis Measurement Sample
                </text>
                <text x={24} y={51} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                  {`y = ${preset.targetBin} (${preset.targetBin.toString(2).padStart(4, '0')}₂)  ⇒  y / Q = ${preset.targetBin} / ${preset.Q}`}
                </text>

                <rect x={10} y={80} width={370} height={64} rx={8} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth={1.4} />
                <text x={24} y={101} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                  {preset.mode === 'qpe' ? '2. Dyadic Phase Estimate φ̂' : '2. Continued Fractions Expansion (CFE)'}
                </text>
                <text x={24} y={120} fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
                  {presetId === 'qpe-dyadic'
                    ? '10 / 16 = 5 / 8 = 0.6250 (exact match to φ = 5/8)'
                    : presetId === 'qpe-nondyadic'
                    ? '5 / 16 = 0.3125 vs φ = 1/3 ≈ 0.3333 (|φ̂ − φ| = 0.0208 < 1/32)'
                    : presetId === 'shor-n15-a7'
                    ? '4 / 16 = [0; 4] ⇒ convergent k/r = 1/4 ⇒ period r = 4'
                    : '8 / 16 = [0; 2] ⇒ convergent k/r = 1/2 ⇒ period r = 2'}
                </text>
                <text x={24} y={135} fontSize="9" fill="var(--text-muted)">
                  {preset.mode === 'qpe'
                    ? 'Error bounded by 1/(2Q) when rounding to closest Q-grid point'
                    : 'Convergent denominator r < N extracted in O(log³ N) classical steps'}
                </text>

                <rect
                  x={10}
                  y={156}
                  width={370}
                  height={74}
                  rx={8}
                  fill={preset.truth === 'trivial-fail' ? 'var(--warn-soft)' : 'var(--ok-soft)'}
                  stroke={preset.truth === 'trivial-fail' ? 'var(--warn)' : 'var(--ok)'}
                  strokeWidth={1.5}
                />
                <text
                  x={24}
                  y={177}
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={preset.truth === 'trivial-fail' ? 'var(--warn)' : 'var(--ok)'}
                >
                  {preset.mode === 'qpe' ? '3. Eigenvalue Verification' : '3. Classical Euclidean GCD Check'}
                </text>
                <text x={24} y={197} fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
                  {presetId === 'qpe-dyadic'
                    ? 'U|ψ⟩ = exp(2πi · 5/8)|ψ⟩ ⇒ zero-error readout in 1 shot'
                    : presetId === 'qpe-nondyadic'
                    ? 'Add O(log(1/ε)) guard qubits to sharpen peak ≥ 1 − ε'
                    : presetId === 'shor-n15-a7'
                    ? 'gcd(7² − 1, 15) = gcd(48, 15) = 3;  gcd(50, 15) = 5  ✓'
                    : '14¹ ≡ −1 (mod 15) ⇒ gcd(13, 15) = 1, gcd(15, 15) = 15  ✗'}
                </text>
                <text x={24} y={216} fontSize="9" fill="var(--text-secondary)">
                  {presetId === 'shor-n15-a14'
                    ? 'Condition a^(r/2) ≢ −1 (mod N) failed; resample fresh random a'
                    : preset.mode === 'shor'
                    ? 'Non-trivial factors 3 × 5 = 15 recovered!'
                    : 'QPE turns unitary phase kickback into classical binary digits'}
                </text>
              </svg>
            )}
          </div>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth !== 'trivial-fail' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth === 'trivial-fail' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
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
                      : `Your prediction (${PREDICTION_LABELS[prediction]}) differed`}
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
