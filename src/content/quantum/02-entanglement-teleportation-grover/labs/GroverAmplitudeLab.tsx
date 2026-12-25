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

type PresetId = 'single-target-n3' | 'exact-n2-m1' | 'overshoot-souffle' | 'multi-target-m2';
type PredictionChoice = 'amplified' | 'exact-100' | 'overshoot-drop';

interface GroverPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  nQubits: number;
  markedIndices: number[];
  targetIters: number;
  predictionQuestion: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, GroverPreset> = {
  'single-target-n3': {
    id: 'single-target-n3',
    shortLabel: '1. N=8, M=1 (k=2)',
    title: '3-Qubit Search (N = 8, M = 1 Target |101⟩, k = 2)',
    nQubits: 3,
    markedIndices: [5],
    targetIters: 2,
    predictionQuestion:
      'Starting in uniform superposition (1/√8 ≈ 0.354 per state), what happens to the probability of measuring marked target |101⟩ after k = 2 Grover iterations?',
    truth: 'amplified',
    stepSummaries: [
      'All 8 basis states start with equal amplitude +0.354 (12.5% each). The state vector sits at θ₀ ≈ 20.7° from |s⊥⟩. Predict the outcome after k = 2 iterations.',
      'Step 1 (Phase Oracle O_f): Marked |101⟩ flips sign to -0.354 (mirror across |s⊥⟩ to -20.7°). Notice measurement probabilities |aₓ|² are still 12.5%—phase alone is invisible until interference!',
      'Step 2 (Diffuser D = 2|s⟩⟨s| - I): Every amplitude reflects across the mean μ = +0.265. Unmarked states shrink to +0.177 while |101⟩ jumps to +0.884 (78.1% win probability, angle 3θ₀ = 62.1°).',
      'After k = 2 iterations (5θ₀ ≈ 103.5°), P(|101⟩) reaches 94.5% (121/128)! Note that 5θ₀ slightly passes 90°, which is why N=8 peaks at 94.5% rather than 100%.',
    ],
    verdictDetail:
      'Amplified to 94.5%! Two reflections per iteration rotate |ψ⟩ by 2θ₀ ≈ 41.4° toward |w⟩, hitting k_opt = ⌊(π/4)√8⌋ = 2.',
  },
  'exact-n2-m1': {
    id: 'exact-n2-m1',
    shortLabel: '2. N=4, M=1 (Exact 100%)',
    title: '2-Qubit Exact Search (N = 4, M = 1 Target |11⟩, k = 1)',
    nQubits: 2,
    markedIndices: [3],
    targetIters: 1,
    predictionQuestion:
      'With N = 4 states and M = 1 target (θ₀ = arcsin(1/2) = 30°), what is P(|11⟩) after just k = 1 Grover iteration?',
    truth: 'exact-100',
    stepSummaries: [
      'Four states start at +0.500 (25% each), placing |ψ₀⟩ at θ₀ = 30° in the 2D plane. Predict P(|11⟩) after 1 single Grover iteration.',
      'Phase Oracle O_f flips |11⟩ to -0.500 while |00⟩, |01⟩, |10⟩ stay at +0.500, reflecting |ψ⟩ across |s⊥⟩ to -30°.',
      'Diffuser D reflects every amplitude across the mean μ = (0.5 + 0.5 + 0.5 - 0.5)/4 = +0.250: unmarked states map to 2(0.25) - 0.5 = 0.000, and |11⟩ maps to 2(0.25) - (-0.5) = +1.000!',
      'Exact 100% deterministic hit in 1 query! Because 3θ₀ = 3 × 30° = 90° lands squarely on |w⟩, quantum search beats classical average 2.25 queries with zero error.',
    ],
    verdictDetail:
      'Exact 100.0% in k = 1 iteration! Since θ₀ = 30°, one rotation by +2θ₀ = +60° lands at exactly 90° = |11⟩.',
  },
  'overshoot-souffle': {
    id: 'overshoot-souffle',
    shortLabel: '3. Overshoot (k=4)',
    title: 'Over-Iteration Soufflé Problem (N = 8, M = 1, k = 4)',
    nQubits: 3,
    markedIndices: [5],
    targetIters: 4,
    predictionQuestion:
      'If we keep applying Grover iterations past k_opt = 2 all the way to k = 4 on N = 8, does success probability stay near 100% or drop?',
    truth: 'overshoot-drop',
    stepSummaries: [
      'For N = 8, k_opt = 2 already reaches 94.5%. Here we configure k = 4 iterations. Predict whether more iterations keep boosting |101⟩ or collapse it.',
      'Iteration 1 Oracle flips |101⟩ to -0.354. Each subsequent O_f + D step continues rotating |ψ⟩ counterclockwise by +2θ₀ ≈ +41.4° on the unit circle.',
      'Diffuser after Iteration 1 boosts |101⟩ to 78.1%, and Iteration 2 peaks at 94.5% (103.5°)—already slightly past the 90° vertical axis |w⟩!',
      'Overshoot collapse! At k = 4 (angle 9θ₀ ≈ 186.3°), the state vector has rotated all the way past |w⟩ back near -|s⊥⟩, dropping P(|101⟩) down to 1.2%!',
    ],
    verdictDetail:
      'Probability drops to 1.2%! Grover search is a periodic rotation sin²((2k+1)θ₀)—never a monotonic convergence. Stopping near (π/4)√(N/M) is mandatory.',
  },
  'multi-target-m2': {
    id: 'multi-target-m2',
    shortLabel: '4. Multi-Target (N=8, M=2)',
    title: 'Multi-Target Search (N = 8, M = 2 Targets |011⟩ & |101⟩)',
    nQubits: 3,
    markedIndices: [3, 5],
    targetIters: 1,
    predictionQuestion:
      'When M = 2 targets are marked out of N = 8 (so M/N = 1/4, θ₀ = 30°), what happens to total marked probability after k = 1 iteration?',
    truth: 'exact-100',
    stepSummaries: [
      'Two marked states |011⟩ and |101⟩ share total initial probability 2/8 = 25% (θ₀ = arcsin(√(2/8)) = 30°). Predict total target probability after k = 1 iteration.',
      'Phase Oracle O_f flips BOTH |011⟩ and |101⟩ to -0.354 simultaneously, while the 6 unmarked states remain at +0.354. Mean drops to μ = (6 - 2)/(8√8) = +0.177.',
      'Diffuser D reflects all 8 amplitudes across μ = +0.177: every unmarked state maps to 2(0.177) - 0.354 = 0.000, while both targets map to 2(0.177) - (-0.354) = +0.707!',
      'Exact 100.0% combined hit probability (50% on |011⟩ + 50% on |101⟩) in k = 1 iteration! Having M targets speeds up k_opt from O(√N) to O(√(N/M)).',
    ],
    verdictDetail:
      'Exact 100.0% target hit in k = 1! Doubling M scales θ₀ = arcsin(√(M/N)), cutting optimal iterations by √M.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Phase Oracle (O_f)',
  '3. Diffuser (D)',
  '4. Final Iter & Verdict',
] as const;

interface SimSnapshot {
  amps: number[];
  mean: number | null;
  angleDeg: number;
  prevAngleDeg: number | null;
  winProb: number;
  label: string;
}

function formatKet(idx: number, nQubits: number): string {
  return `|${idx.toString(2).padStart(nQubits, '0')}⟩`;
}

function computeSnapshot(preset: GroverPreset, step: number): SimSnapshot {
  const N = 1 << preset.nQubits;
  const marked = new Set(preset.markedIndices);
  const M = preset.markedIndices.length;
  const theta0 = Math.asin(Math.sqrt(M / N));
  const theta0Deg = (theta0 * 180) / Math.PI;

  const amps = Array.from({ length: N }, () => 1 / Math.sqrt(N));

  const applyOracle = (arr: number[]) => arr.map((a, i) => (marked.has(i) ? -a : a));
  const getMean = (arr: number[]) => arr.reduce((acc, v) => acc + v, 0) / arr.length;
  const applyDiffuser = (arr: number[]) => {
    const mu = getMean(arr);
    return arr.map((a) => 2 * mu - a);
  };
  const calcWinProb = (arr: number[]) =>
    arr.reduce((acc, a, i) => (marked.has(i) ? acc + a * a : acc), 0);

  if (step === 0) {
    return {
      amps,
      mean: null,
      angleDeg: theta0Deg,
      prevAngleDeg: null,
      winProb: calcWinProb(amps),
      label: 'Initial |s⟩ = H⊗ⁿ|0ⁿ⟩',
    };
  }

  if (step === 1) {
    const afterOracle = applyOracle(amps);
    return {
      amps: afterOracle,
      mean: getMean(afterOracle),
      angleDeg: -theta0Deg,
      prevAngleDeg: theta0Deg,
      winProb: calcWinProb(afterOracle),
      label: 'After Iter 1 Oracle O_f',
    };
  }

  if (step === 2) {
    const afterOracle = applyOracle(amps);
    const mu = getMean(afterOracle);
    const afterDiff = applyDiffuser(afterOracle);
    return {
      amps: afterDiff,
      mean: mu,
      angleDeg: 3 * theta0Deg,
      prevAngleDeg: -theta0Deg,
      winProb: calcWinProb(afterDiff),
      label: 'After Iter 1 Diffuser D·O_f',
    };
  }

  // Step 3: run full targetIters iterations
  let cur = amps;
  let lastMean = getMean(cur);
  for (let iter = 0; iter < preset.targetIters; iter++) {
    const afterOracle = applyOracle(cur);
    lastMean = getMean(afterOracle);
    cur = applyDiffuser(afterOracle);
  }
  const finalAngleDeg = (2 * preset.targetIters + 1) * theta0Deg;
  const prevIterAngleDeg = (2 * Math.max(0, preset.targetIters - 1) + 1) * theta0Deg;

  return {
    amps: cur,
    mean: lastMean,
    angleDeg: finalAngleDeg,
    prevAngleDeg: prevIterAngleDeg,
    winProb: calcWinProb(cur),
    label: `After k = ${preset.targetIters} Iteration${preset.targetIters > 1 ? 's' : ''}`,
  };
}

export function GroverAmplitudeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('single-target-n3');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const snap = computeSnapshot(preset, step);
  const N = 1 << preset.nQubits;
  const M = preset.markedIndices.length;
  const markedSet = new Set(preset.markedIndices);
  const theta0Deg = (Math.asin(Math.sqrt(M / N)) * 180) / Math.PI;
  const kOpt = Math.floor((Math.PI / 4) * Math.sqrt(N / M));

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.grover-anim-target',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.26, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step >= 3;
  const truthLabels: Record<PredictionChoice, string> = {
    amplified: 'Amplified (~94.5%)',
    'exact-100': 'Exact 100% Hit',
    'overshoot-drop': 'Overshoots & Drops!',
  };

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'overshoot-drop'
    ? 'lab-banner--danger'
    : 'lab-banner--ok';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  // Bar chart SVG coordinates (390 x 248)
  const barW = 390;
  const barH = 248;
  const zeroY = 132;
  const ampScale = 92; // 1.0 -> 92px
  const plotLeft = 46;
  const plotRight = 376;
  const colStep = (plotRight - plotLeft) / N;
  const rectW = Math.min(34, colStep * 0.64);

  // 2D Geometry Plane SVG coordinates (390 x 248)
  const geoW = 390;
  const geoH = 248;
  const cx = 195;
  const cy = 136;
  const radius = 84;
  const angleRad = (snap.angleDeg * Math.PI) / 180;
  const vecX = cx + radius * Math.cos(angleRad);
  const vecY = cy - radius * Math.sin(angleRad);
  const theta0Rad = (theta0Deg * Math.PI) / 180;
  const initX = cx + radius * Math.cos(theta0Rad);
  const initY = cy - radius * Math.sin(theta0Rad);

  const prevRad = snap.prevAngleDeg !== null ? (snap.prevAngleDeg * Math.PI) / 180 : null;
  const prevX = prevRad !== null ? cx + radius * Math.cos(prevRad) : null;
  const prevY = prevRad !== null ? cy - radius * Math.sin(prevRad) : null;

  const isOvershoot = preset.truth === 'overshoot-drop' && showVerdict;

  return (
    <CustomLab
      title="Interactive Lab: Grover Amplitude Amplification & Reflection Geometry"
      badge="Amplitude Lab · POE"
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
            {(['amplified', 'exact-100', 'overshoot-drop'] as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {truthLabels[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Side-by-side SVGs: Signed Amplitude Bars + 2D Reflection Geometry */}
        <div className="lab-grid-2">
          {/* Left: Signed Amplitudes */}
          <div className="panel-box" style={{ padding: '0.55rem 0.65rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text)' }}>
                Signed State Amplitudes (aₓ)
              </span>
              <span
                className="mono"
                style={{
                  fontSize: '0.73rem',
                  fontWeight: 700,
                  color: isOvershoot ? 'var(--danger)' : snap.winProb > 0.7 ? 'var(--ok)' : 'var(--accent)',
                }}
              >
                P(target) = {(snap.winProb * 100).toFixed(1)}%
              </span>
            </div>

            <svg
              viewBox={`0 0 ${barW} ${barH}`}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label={`Signed quantum amplitudes for ${preset.title}`}
            >
              {/* Reference y grid lines */}
              {[1, 0.5, 0, -0.5].map((v) => {
                const y = zeroY - v * ampScale;
                return (
                  <g key={`grid-${v}`}>
                    <line
                      x1={plotLeft - 4}
                      y1={y}
                      x2={plotRight}
                      y2={y}
                      stroke={v === 0 ? 'var(--border-strong)' : 'var(--border)'}
                      strokeWidth={v === 0 ? 1.5 : 1}
                      strokeDasharray={v === 0 ? undefined : '2 3'}
                    />
                    <text
                      x={plotLeft - 8}
                      y={y + 3.5}
                      textAnchor="end"
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-faint)"
                    >
                      {v > 0 ? `+${v.toFixed(1)}` : v.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Mean amplitude dashed line (when mean is shown) */}
              {snap.mean !== null && (
                <g className="grover-anim-target">
                  <line
                    x1={plotLeft}
                    y1={zeroY - snap.mean * ampScale}
                    x2={plotRight}
                    y2={zeroY - snap.mean * ampScale}
                    stroke="var(--warn)"
                    strokeWidth="1.8"
                    strokeDasharray="5 3"
                  />
                  <rect
                    x={plotRight - 88}
                    y={6}
                    width="86"
                    height="16"
                    rx="4"
                    fill="var(--warn-soft)"
                    stroke="var(--warn-border)"
                  />
                  <text
                    x={plotRight - 45}
                    y={17}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--warn)"
                  >
                    μ = {snap.mean >= 0 ? '+' : ''}
                    {snap.mean.toFixed(3)}
                  </text>
                </g>
              )}

              {/* Amplitude Bars */}
              {snap.amps.map((a, idx) => {
                const isTarget = markedSet.has(idx);
                const centerX = plotLeft + (idx + 0.5) * colStep;
                const x = centerX - rectW / 2;
                const barHeight = Math.max(2, Math.abs(a) * ampScale);
                const y = a >= 0 ? zeroY - barHeight : zeroY;
                const fill = isTarget
                  ? a < 0
                    ? 'var(--danger-soft)'
                    : isOvershoot
                    ? 'var(--danger-soft)'
                    : 'var(--ok-soft)'
                  : 'var(--accent-soft)';
                const stroke = isTarget
                  ? a < 0 || isOvershoot
                    ? 'var(--danger)'
                    : 'var(--ok)'
                  : 'var(--accent)';

                return (
                  <g key={`bar-${idx}`} className="grover-anim-target">
                    <rect
                      x={x}
                      y={y}
                      width={rectW}
                      height={barHeight}
                      rx={3}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isTarget ? 1.8 : 1.3}
                    />
                    {/* Numeric value above/below bar */}
                    <text
                      x={centerX}
                      y={a >= 0 ? y - 5 : y + barHeight + 11}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight={isTarget ? '700' : '500'}
                      fontFamily="var(--font-mono)"
                      fill={isTarget ? stroke : 'var(--text-muted)'}
                    >
                      {a >= 0 ? `+${a.toFixed(2)}` : a.toFixed(2)}
                    </text>

                    {/* Ket label fixed cleanly along bottom */}
                    <text
                      x={centerX}
                      y={barH - 12}
                      textAnchor="middle"
                      fontSize="9.2"
                      fontWeight={isTarget ? '700' : '600'}
                      fontFamily="var(--font-mono)"
                      fill={isTarget ? 'var(--ok)' : 'var(--text-secondary)'}
                    >
                      {formatKet(idx, preset.nQubits)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right: 2D Reflection Plane Geometry */}
          <div className="panel-box" style={{ padding: '0.55rem 0.65rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text)' }}>
                2D Rotation Plane: span(|s⊥⟩, |w⟩)
              </span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                k_opt = {kOpt} · θ₀ = {theta0Deg.toFixed(1)}°
              </span>
            </div>

            <svg
              viewBox={`0 0 ${geoW} ${geoH}`}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label={`2D Grover reflection geometry at angle ${snap.angleDeg.toFixed(1)} degrees`}
            >
              <defs>
                <marker id="grov-arr-cur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={isOvershoot ? 'var(--danger)' : snap.angleDeg < 0 ? 'var(--danger)' : 'var(--ok)'} />
                </marker>
                <marker id="grov-arr-ghost" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-faint)" />
                </marker>
              </defs>

              {/* Unit Circle */}
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="1.3"
              />

              {/* Axes: |s⊥> horizontal, |w> vertical */}
              <line x1={cx - radius - 22} y1={cy} x2={cx + radius + 24} y2={cy} stroke="var(--border-strong)" strokeWidth="1.3" />
              <line x1={cx} y1={cy + radius + 16} x2={cx} y2={cy - radius - 20} stroke="var(--border-strong)" strokeWidth="1.3" />

              <text x={cx + radius + 28} y={cy + 4} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                |s⊥⟩
              </text>
              <text x={cx} y={cy - radius - 26} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                |w⟩ (Target)
              </text>

              {/* Uniform superposition axis |s> (reflection axis for Diffuser D) */}
              <line
                x1={cx - (initX - cx) * 0.9}
                y1={cy - (initY - cy) * 0.9}
                x2={initX + (initX - cx) * 0.25}
                y2={initY + (initY - cy) * 0.25}
                stroke="var(--purple)"
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
              <text
                x={initX + (initX - cx) * 0.3 + 6}
                y={initY + (initY - cy) * 0.3 + 4}
                fontSize="10"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--purple)"
              >
                |s⟩ (θ₀)
              </text>

              {/* Previous ghost vector */}
              {prevX !== null && prevY !== null && (
                <line
                  x1={cx}
                  y1={cy}
                  x2={prevX}
                  y2={prevY}
                  stroke="var(--text-faint)"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                  markerEnd="url(#grov-arr-ghost)"
                />
              )}

              {/* Active state vector */}
              <line
                className="grover-anim-target"
                x1={cx}
                y1={cy}
                x2={vecX}
                y2={vecY}
                stroke={isOvershoot ? 'var(--danger)' : snap.angleDeg < 0 ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="2.6"
                markerEnd="url(#grov-arr-cur)"
              />

              {/* Top-left angle pill (well clear of circle) */}
              <rect x="8" y="8" width="136" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="16" y="23" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {snap.label}
              </text>
              <text x="16" y="37" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
                θ = {snap.angleDeg.toFixed(1)}°
              </text>
            </svg>
          </div>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth !== 'overshoot-drop' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth === 'overshoot-drop' && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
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
                      : `Your prediction (${truthLabels[prediction]}) differed`}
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
