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
  | 'convex-vs-nonconvex'
  | 'subgrad-kink'
  | 'l1-soft-threshold'
  | 'euclidean-proj';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  predictionPrompt: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
  isOkVerdict: boolean;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'convex-vs-nonconvex': {
    id: 'convex-vs-nonconvex',
    shortLabel: '1. Jensen & Hessian (∇²f)',
    title: 'Second-Order Curvature & Jensen’s Chord Test',
    subtitle: 'f(x) = x⁴ − 3x² + 2 on [-1.5, 1.5]',
    predictionPrompt:
      'At x = 0 on f(x) = x⁴ − 3x² + 2, f(0) = 2 while the chord midpoint between x = −1 and x = +1 is ½[f(−1) + f(1)] = 0. How is f classified?',
    options: [
      { id: 'convex', label: 'Convex (∇²f ≥ 0 everywhere)' },
      { id: 'nonconvex', label: 'Non-Convex (Jensen chord fails)' },
      { id: 'strongly-convex', label: 'Strongly Convex (∇²f ≥ μ > 0)' },
    ],
    truth: 'nonconvex',
    stepSummaries: [
      'Inspect f(x) = x⁴ − 3x² + 2 and the two boundary endpoints (−1, 0) and (+1, 0). Predict whether f is Convex, Non-Convex, or Strongly Convex.',
      'Draw the Jensen secant chord between (−1, 0) and (+1, 0). Its midpoint sits at (0, 0), strictly BELOW f(0) = 2—violating f(θx + (1−θ)y) ≤ θf(x) + (1−θ)f(y)!',
      'Inspect the Hessian f″(x) = 12x² − 6 on the right panel: inside (−1/√2, +1/√2), f″(x) < 0 (negative curvature), so the tangent at x = 0 lies ABOVE the graph.',
      'Non-Convex: because f″(0) = −6 < 0 violates the Second-Order Condition (∇²f ≽ 0), gradient descent can get trapped at different basins depending on initialization.',
    ],
    verdictSummary:
      'Non-Convex: f(0) = 2 > 0 = ½[f(−1)+f(1)] violates Jensen’s inequality, and f″(0) = −6 < 0 fails ∇²f(x) ≽ 0.',
    isOkVerdict: false,
  },
  'subgrad-kink': {
    id: 'subgrad-kink',
    shortLabel: '2. Subgradient Fan (|x|)',
    title: 'Non-Smooth Kink & Subdifferential Optimality',
    subtitle: 'f(x) = |x| + 0.5x at corner x = 0',
    predictionPrompt:
      'At the corner x = 0 of f(x) = |x| + 0.5x (left slope −0.5, right slope +1.5), is x = 0 a global minimizer?',
    options: [
      { id: 'optimal', label: 'Yes — Global Min (0 ∈ ∂f(0))' },
      { id: 'not-optimal', label: 'No — Slope stays strictly positive' },
      { id: 'undefined', label: 'Undefined — Kink has no optimality test' },
    ],
    truth: 'optimal',
    stepSummaries: [
      'Inspect f(x) = |x| + 0.5x around the corner x = 0. Ordinary calculus fails at x = 0 because the left slope (−0.5) and right slope (+1.5) disagree. Predict optimality at x = 0.',
      'Plot the extreme supporting rays through (0, 0): slope g = −0.5 matches the left branch and slope g = +1.5 matches the right branch. Both sit at or below f(x) everywhere.',
      'Sweep all subgradients g ∈ ∂f(0) = [−0.5, 1.5]. Notice the horizontal line g = 0 lies inside this fan and globally underestimates f(x): f(y) ≥ f(0) + 0·(y − 0) = 0.',
      'Global Minimizer! Subgradient optimality 0 ∈ ∂f(x*) holds at x* = 0 because 0 ∈ [−0.5, +1.5]. Moving left or right strictly increases f(x).',
    ],
    verdictSummary:
      'Global Minimum at x* = 0: ∂f(0) = [−1 + 0.5, +1 + 0.5] = [−0.5, 1.5], and 0 ∈ [−0.5, 1.5] certifies global optimality.',
    isOkVerdict: true,
  },
  'l1-soft-threshold': {
    id: 'l1-soft-threshold',
    shortLabel: '3. L1 Soft-Thresholding',
    title: 'Proximal Operator & Exact Sparsity Dead-Zone',
    subtitle: 'prox_{λ|·|}(v) = argmin_x { λ|x| + ½(x − v)² } with v = 0.8, λ = 1.2',
    predictionPrompt:
      'With data center v = 0.8 and L₁ penalty threshold λ = 1.2, what value x* minimizes φ(x) = 1.2|x| + ½(x − 0.8)²?',
    options: [
      { id: 'exact-zero', label: 'Exact Zero (x* = 0.0)' },
      { id: 'shrunk', label: 'Shrunk Positive (x* = v − λ)' },
      { id: 'ridge', label: 'Ridge Shrinkage (v / (1 + λ))' },
    ],
    truth: 'exact-zero',
    stepSummaries: [
      'Compare the smooth quadratic pull ½(x − 0.8)² (dashed, centered at v = 0.8) against the composite proximal objective φ(x) = 1.2|x| + ½(x − 0.8)². Predict the minimizer x*.',
      'Check the subgradient optimality condition at x = 0: the quadratic pull contributes (0 − v) = −0.8, while the L₁ kink provides λ·∂|0| = [−1.2, +1.2].',
      'Because v = 0.8 lies inside [−λ, +λ] = [−1.2, +1.2], 0 ∈ (0 − 0.8) + [−1.2, +1.2] holds! On the right panel, every v ∈ [−λ, λ] snaps to exact 0 on the soft-thresholding map S_λ(v).',
      'Exact Zero (x* = 0.0)! Proximal Gradient Descent—the Iterative Shrinkage-Thresholding Algorithm (ISTA)—sets weak Machine Learning (ML) features with |v| ≤ λ identically to 0, unlike L₂ Ridge or raw subgradient steps.',
    ],
    verdictSummary:
      'Exact Sparsity: |v| = 0.8 ≤ λ = 1.2 ⇒ S_λ(0.8) = sign(0.8)·max(|0.8| − 1.2, 0) = 0.0.',
    isOkVerdict: true,
  },
  'euclidean-proj': {
    id: 'euclidean-proj',
    shortLabel: '4. Simplex Projection Π_C',
    title: 'Euclidean Projection & Obtuse-Angle Criterion',
    subtitle: 'Projecting v = (1.6, 0.2) onto Δ² = {x ≥ 0 : x₁ + x₂ = 1}',
    predictionPrompt:
      'Projecting v = (1.6, 0.2) onto the 2D probability simplex Δ²: orthogonal projection onto the line x₁ + x₂ = 1 gives (1.2, −0.2). What is Π_{Δ²}(v)?',
    options: [
      { id: 'vertex', label: 'Simplex Vertex (1.0, 0.0)' },
      { id: 'affine', label: 'Hyperplane Point (1.2, −0.2)' },
      { id: 'interior', label: 'Interior Point (0.9, 0.1)' },
    ],
    truth: 'vertex',
    stepSummaries: [
      'Point v = (1.6, 0.2) sits outside the 2D probability simplex Δ² (teal segment connecting (1, 0) and (0, 1)). Predict the closest Euclidean point Π_{Δ²}(v) inside Δ².',
      'Dropping orthogonally onto the affine line x₁ + x₂ = 1 lands at (1.2, −0.2), which violates x₂ ≥ 0 and therefore is NOT in Δ².',
      'Expand the Euclidean distance circle centered at v = (1.6, 0.2): it first touches Δ² at corner p* = (1.0, 0.0). Notice (v − p*) = (0.6, 0.2) makes an obtuse angle (> 90°) with y − p* = (−1, 1)!',
      'Vertex (1.0, 0.0)! Water-filling clips negative coordinates: max(v − τ·1, 0) with τ = 0.6 gives (1.0, 0.0), satisfying (v − p*)ᵀ(y − p*) ≤ 0 ∀ y ∈ Δ².',
    ],
    verdictSummary:
      'Π_{Δ²}(1.6, 0.2) = (1.0, 0.0): (v − p*)ᵀ(y − p*) = (0.6, 0.2)ᵀ(−t, t) = −0.4t ≤ 0 for all y = (1−t, t) ∈ Δ².',
    isOkVerdict: true,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Tangent / Hyperplane',
  '3. Optimality Witness',
  '4. Verdict & Proof',
] as const;

function buildPolyline(xs: number[], fn: (x: number) => number, mapX: (x: number) => number, mapY: (y: number) => number): string {
  return xs.map((x) => `${mapX(x).toFixed(1)},${mapY(fn(x)).toFixed(1)}`).join(' ');
}

export function ConvexGeometryLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('convex-vs-nonconvex');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (!containerRef.current) return;
      if (reducedMotion) {
        gsap.set('.cvx-anim-target', { opacity: 1, scale: 1 });
        return;
      }
      gsap.fromTo(
        '.cvx-anim-target',
        { opacity: 0.45, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showStep1 = step >= 1;
  const showStep2 = step >= 2;
  const showVerdict = step >= 3;

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const chosenOptionLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';

  const bannerClass = !showVerdict
    ? ''
    : preset.isOkVerdict
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  // Shared SVG geometry helpers (left plot: x in [56..490], y in [34..258]; right panel: x in [528..802], y in [34..258])
  const sampleXs = (min: number, max: number, n: number) =>
    Array.from({ length: n + 1 }, (_, i) => min + (i / n) * (max - min));

  return (
    <CustomLab
      title="Interactive Geometry Lab: Convexity, Subgradients & Proximal Projection"
      badge="Step-0 POE · Geometry"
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

        {/* Step Navigation Pills */}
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

        {/* Prediction Question Stem Directly ABOVE Predict: Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ fontSize: '0.83rem', fontWeight: 600, color: 'var(--text)' }}>
            {preset.predictionPrompt}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                marginRight: '0.15rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {preset.options.map((opt) => (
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

        {/* Geometric SVG Canvas */}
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
              {preset.subtitle}
            </span>
          </div>

          <svg
            viewBox="0 0 820 292"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive geometry diagram for ${preset.title}`}
          >
            <defs>
              <marker id="cvx-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="cvx-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="cvx-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
            </defs>

            {/* Left & Right Panel Containers */}
            <rect x="12" y="10" width="496" height="272" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <rect x="520" y="10" width="288" height="272" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />

            {/* PRESET 1: CONVEX VS NON-CONVEX (f(x) = x^4 - 3x^2 + 2) */}
            {presetId === 'convex-vs-nonconvex' && (() => {
              const mapX = (x: number) => 260 + x * 120; // [-1.6, 1.6] -> [68, 452]
              const mapY = (y: number) => 222 - y * 56; // [-0.4, 3.0] -> [244, 54]
              const f = (x: number) => x ** 4 - 3 * x ** 2 + 2;
              const f2 = (x: number) => 12 * x ** 2 - 6;
              const xs = sampleXs(-1.55, 1.55, 70);

              const rMapX = (x: number) => 664 + x * 70; // [-1.5, 1.5] -> [559, 769]
              const rMapY = (y: number) => 176 - y * 7.5; // [-7, 16] -> [228, 56]
              const rXs = sampleXs(-1.45, 1.45, 50);

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Function Graph: f(x) = x⁴ − 3x² + 2
                  </text>
                  {/* Axes */}
                  <line x1="58" y1={mapY(0)} x2="470" y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapX(0)} y1="42" x2={mapX(0)} y2="256" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="474" y={mapY(0) + 4} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x</text>

                  {/* Non-convex shade (Step 2+) */}
                  {showStep2 && (
                    <rect
                      className="cvx-anim-target"
                      x={mapX(-1 / Math.SQRT2)}
                      y="44"
                      width={mapX(1 / Math.SQRT2) - mapX(-1 / Math.SQRT2)}
                      height="210"
                      fill="var(--danger-soft)"
                      opacity="0.55"
                    />
                  )}

                  {/* Curve */}
                  <polyline
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.6"
                    points={buildPolyline(xs, f, mapX, mapY)}
                  />

                  {/* Chord & Tangent */}
                  {showStep1 && (
                    <g className="cvx-anim-target">
                      <line
                        x1={mapX(-1)}
                        y1={mapY(0)}
                        x2={mapX(1)}
                        y2={mapY(0)}
                        stroke="var(--danger)"
                        strokeWidth="2.4"
                        strokeDasharray="6 3"
                      />
                      <circle cx={mapX(0)} cy={mapY(0)} r="5" fill="var(--danger)" />
                      <text x={mapX(0) + 10} y={mapY(0) + 16} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        Chord mid (0, 0) &lt; f(0)=2
                      </text>
                    </g>
                  )}

                  {showStep2 && (
                    <g className="cvx-anim-target">
                      <line
                        x1={mapX(-1.1)}
                        y1={mapY(2)}
                        x2={mapX(1.1)}
                        y2={mapY(2)}
                        stroke="var(--warn)"
                        strokeWidth="2"
                      />
                      <text x={mapX(0.65)} y={mapY(2) - 8} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                        Tangent sits ABOVE f!
                      </text>
                    </g>
                  )}

                  {/* Key Points */}
                  <circle cx={mapX(-1)} cy={mapY(0)} r="4.5" fill="var(--accent)" />
                  <circle cx={mapX(1)} cy={mapY(0)} r="4.5" fill="var(--accent)" />
                  <circle cx={mapX(0)} cy={mapY(2)} r="5" fill="var(--accent)" />
                  <text x={mapX(0) + 8} y={mapY(2) - 8} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    (0, 2)
                  </text>
                  <text x={mapX(-1) - 18} y={mapY(0) + 16} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    (−1, 0)
                  </text>
                  <text x={mapX(1) - 10} y={mapY(0) + 16} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    (+1, 0)
                  </text>

                  {/* Right Panel: Hessian f''(x) = 12x^2 - 6 */}
                  <text x="536" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Second-Order Check: f″(x) = 12x² − 6
                  </text>
                  <line x1="546" y1={rMapY(0)} x2="788" y2={rMapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={rMapX(0)} y1="48" x2={rMapX(0)} y2="232" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="774" y={rMapY(0) - 5} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>

                  {showStep2 ? (
                    <g className="cvx-anim-target">
                      <rect
                        x={rMapX(-1 / Math.SQRT2)}
                        y={rMapY(0)}
                        width={rMapX(1 / Math.SQRT2) - rMapX(-1 / Math.SQRT2)}
                        height={rMapY(-6) - rMapY(0) + 6}
                        fill="var(--danger-soft)"
                        stroke="var(--danger-border)"
                        rx="4"
                      />
                      <polyline
                        fill="none"
                        stroke="var(--purple)"
                        strokeWidth="2.4"
                        points={buildPolyline(rXs, f2, rMapX, rMapY)}
                      />
                      <circle cx={rMapX(0)} cy={rMapY(-6)} r="4.5" fill="var(--danger)" />
                      <text x="664" y="250" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        f″(0) = −6 &lt; 0 ⇒ Non-Convex
                      </text>
                    </g>
                  ) : (
                    <text x="664" y="135" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
                      Advance to Step 3 to inspect ∇²f(x)
                    </text>
                  )}
                </>
              );
            })()}

            {/* PRESET 2: SUBGRADIENT FAN AT KINK (f(x) = |x| + 0.5x) */}
            {presetId === 'subgrad-kink' && (() => {
              const mapX = (x: number) => 260 + x * 105; // [-1.7, 1.7] -> [81, 438]
              const mapY = (y: number) => 205 - y * 56; // [-0.7, 2.8] -> [244, 48]
              const f = (x: number) => Math.abs(x) + 0.5 * x;
              const xs = sampleXs(-1.7, 1.7, 68);
              const slopes = [-0.5, 0, 0.5, 1.0, 1.5];

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Non-Smooth Objective: f(x) = |x| + 0.5x
                  </text>
                  <line x1="58" y1={mapY(0)} x2="472" y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapX(0)} y1="42" x2={mapX(0)} y2="262" stroke="var(--border-strong)" strokeWidth="1.2" />

                  {/* Subgradient Fan (Step 1: extremes, Step 2: full fan) */}
                  {showStep1 && !showStep2 && (
                    <g className="cvx-anim-target">
                      {[-0.5, 1.5].map((g) => (
                        <line
                          key={g}
                          x1={mapX(-1.5)}
                          y1={mapY(g * -1.5)}
                          x2={mapX(1.5)}
                          y2={mapY(g * 1.5)}
                          stroke="var(--warn)"
                          strokeWidth="1.8"
                          strokeDasharray="5 3"
                        />
                      ))}
                    </g>
                  )}

                  {showStep2 && (
                    <g className="cvx-anim-target">
                      {slopes.map((g) => {
                        const isZero = g === 0;
                        return (
                          <line
                            key={g}
                            x1={mapX(-1.5)}
                            y1={mapY(g * -1.5)}
                            x2={mapX(1.5)}
                            y2={mapY(g * 1.5)}
                            stroke={isZero ? 'var(--ok)' : 'var(--purple)'}
                            strokeWidth={isZero ? 2.6 : 1.4}
                            strokeDasharray={isZero ? undefined : '4 3'}
                            opacity={isZero ? 1 : 0.72}
                          />
                        );
                      })}
                      <text x={mapX(1.1)} y={mapY(0) + 16} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        g = 0 (horizontal)
                      </text>
                    </g>
                  )}

                  {/* Objective V-curve */}
                  <polyline
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.8"
                    points={buildPolyline(xs, f, mapX, mapY)}
                  />
                  <circle cx={mapX(0)} cy={mapY(0)} r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />

                  <text x={mapX(-1.35)} y={mapY(0.85)} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    left slope = −0.5
                  </text>
                  <text x={mapX(0.62)} y={mapY(2.15)} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    right slope = +1.5
                  </text>

                  {/* Right Panel: Subdifferential Interval Number Line */}
                  <text x="536" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Subdifferential Set ∂f(0)
                  </text>
                  <line x1="546" y1="128" x2="782" y2="128" stroke="var(--border-strong)" strokeWidth="1.5" />
                  {[-1, -0.5, 0, 0.5, 1, 1.5].map((tick) => {
                    const tx = 640 + tick * 66;
                    return (
                      <g key={tick}>
                        <line x1={tx} y1="122" x2={tx} y2="134" stroke="var(--text-muted)" strokeWidth="1.2" />
                        <text x={tx} y="149" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                          {tick}
                        </text>
                      </g>
                    );
                  })}

                  {showStep1 && (
                    <g className="cvx-anim-target">
                      <rect
                        x={640 - 0.5 * 66}
                        y="114"
                        width={2.0 * 66}
                        height="26"
                        rx="6"
                        fill="var(--purple-soft)"
                        stroke="var(--purple)"
                        strokeWidth="2"
                      />
                      <text x={640 + 0.5 * 66} y="104" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                        ∂f(0) = [−0.5, +1.5]
                      </text>
                    </g>
                  )}

                  {showStep2 && (
                    <g className="cvx-anim-target">
                      <circle cx="640" cy="127" r="6" fill="var(--ok)" />
                      <text x="640" y="180" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        0 ∈ ∂f(0) ⇒ Optimal!
                      </text>
                    </g>
                  )}

                  <rect x="536" y="200" width="256" height="66" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x="548" y="220" fontSize="9.8" fontWeight="700" fill="var(--text)">
                    Subgradient Inequality:
                  </text>
                  <text x="548" y="238" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    f(y) ≥ f(x) + g·(y − x)  ∀ y ∈ ℝ
                  </text>
                  <text x="548" y="255" fontSize="9.2" fill="var(--text-muted)">
                    g = 0 gives f(y) ≥ f(0) globally.
                  </text>
                </>
              );
            })()}

            {/* PRESET 3: L1 SOFT-THRESHOLDING PROXIMAL OPERATOR */}
            {presetId === 'l1-soft-threshold' && (() => {
              const v = 0.8;
              const lam = 1.2;
              const mapX = (x: number) => 250 + x * 88; // [-1.8, 2.0] -> [91, 426]
              const mapY = (y: number) => 246 - y * 56; // [0, 3.4] -> [246, 55]
              const quad = (x: number) => 0.5 * (x - v) ** 2;
              const phi = (x: number) => lam * Math.abs(x) + quad(x);
              const xs = sampleXs(-1.7, 2.0, 74);

              // Right panel: Soft-thresholding map S_lambda(v)
              const rMapX = (u: number) => 664 + u * 44; // [-2.4, 2.4] -> [558, 770]
              const rMapY = (s: number) => 156 - s * 44; // [-1.4, 1.4] -> [217, 94]
              const rXs = sampleXs(-2.3, 2.3, 92);
              const soft = (u: number) => Math.sign(u) * Math.max(Math.abs(u) - lam, 0);

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    φ(x) = 1.2|x| + ½(x − 0.8)²  (v = 0.8, λ = 1.2)
                  </text>
                  <line x1="58" y1={mapY(0)} x2="472" y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapX(0)} y1="42" x2={mapX(0)} y2="262" stroke="var(--border-strong)" strokeWidth="1.2" />

                  {/* Quadratic only (dashed) */}
                  <polyline
                    fill="none"
                    stroke="var(--text-faint)"
                    strokeWidth="1.8"
                    strokeDasharray="5 3"
                    points={buildPolyline(xs, quad, mapX, mapY)}
                  />
                  <circle cx={mapX(v)} cy={mapY(0)} r="4" fill="var(--text-muted)" />
                  <text x={mapX(v) + 6} y={mapY(0) - 8} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    v = 0.8
                  </text>

                  {/* Composite proximal objective */}
                  <polyline
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.7"
                    points={buildPolyline(xs, phi, mapX, mapY)}
                  />

                  <text x="64" y="64" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    φ(x) = λ|x| + ½(x−v)²
                  </text>
                  <text x={mapX(1.25)} y={mapY(0.28)} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    ½(x−v)²
                  </text>

                  {showStep1 && (
                    <g className="cvx-anim-target">
                      <line
                        x1={mapX(0)}
                        y1={mapY(0)}
                        x2={mapX(v)}
                        y2={mapY(0)}
                        stroke="var(--warn)"
                        strokeWidth="2.4"
                      />
                      <text x={mapX(0.4)} y="268" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                        |v| = 0.8 ≤ λ = 1.2 (dead-zone)
                      </text>
                      <line
                        x1={mapX(0.4)}
                        y1="256"
                        x2={mapX(0.4)}
                        y2={mapY(0) + 4}
                        stroke="var(--warn)"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                      />
                    </g>
                  )}

                  {showStep2 && (
                    <g className="cvx-anim-target">
                      <circle cx={mapX(0)} cy={mapY(phi(0))} r="6" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.6" />
                      <text x={mapX(0) - 10} y={mapY(phi(0)) - 8} textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        x* = 0 (min φ)
                      </text>
                    </g>
                  )}

                  {/* Right Panel: Soft-Thresholding Transfer Curve S_lambda(v) */}
                  <text x="536" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Soft-Threshold Map S_λ(v)
                  </text>
                  <line x1="546" y1={rMapY(0)} x2="788" y2={rMapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={rMapX(0)} y1="54" x2={rMapX(0)} y2="236" stroke="var(--border-strong)" strokeWidth="1.2" />

                  {/* Dead-zone highlight [-lam, +lam] */}
                  <rect
                    x={rMapX(-lam)}
                    y="62"
                    width={rMapX(lam) - rMapX(-lam)}
                    height="164"
                    fill="var(--ok-soft)"
                    opacity="0.55"
                    rx="4"
                  />
                  <polyline
                    fill="none"
                    stroke="var(--purple)"
                    strokeWidth="2.5"
                    points={buildPolyline(rXs, soft, rMapX, rMapY)}
                  />
                  <text x={rMapX(-lam)} y="240" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">−λ</text>
                  <text x={rMapX(lam)} y="240" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">+λ</text>

                  {showStep2 && (
                    <g className="cvx-anim-target">
                      <circle cx={rMapX(v)} cy={rMapY(0)} r="5.5" fill="var(--ok)" />
                      <text x="664" y="264" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        v = 0.8 ∈ [−λ, λ] ⇒ S_λ(0.8) = 0
                      </text>
                    </g>
                  )}
                </>
              );
            })()}

            {/* PRESET 4: EUCLIDEAN PROJECTION ONTO PROBABILITY SIMPLEX */}
            {presetId === 'euclidean-proj' && (() => {
              // 2D plane: x1 in [-0.2, 1.85], x2 in [-0.45, 1.35]
              const mapX = (x1: number) => 104 + x1 * 200; // [-0.2, 1.85] -> [64, 474]
              const mapY = (x2: number) => 210 - x2 * 130; // [-0.45, 1.35] -> [268, 34]

              const vx = 1.6;
              const vy = 0.2;
              const px = 1.0;
              const py = 0.0;
              const ax = 1.2;
              const ay = -0.2;
              const euclidDist = Math.hypot(vx - px, vy - py);

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Simplex Δ² = &#123;x ≥ 0 : x₁ + x₂ = 1&#125; vs. External v = (1.6, 0.2)
                  </text>

                  {/* Axes */}
                  <line x1="60" y1={mapY(0)} x2="480" y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapX(0)} y1="42" x2={mapX(0)} y2="266" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="482" y={mapY(0) + 4} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
                  <text x={mapX(0) - 16} y="50" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>

                  {/* Extended hyperplane x1 + x2 = 1 */}
                  <line
                    x1={mapX(-0.15)}
                    y1={mapY(1.15)}
                    x2={mapX(1.38)}
                    y2={mapY(-0.38)}
                    stroke="var(--border-strong)"
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                  />

                  {/* Simplex Segment Δ² */}
                  <line
                    x1={mapX(0)}
                    y1={mapY(1)}
                    x2={mapX(1)}
                    y2={mapY(0)}
                    stroke="var(--teal)"
                    strokeWidth="4"
                  />
                  <circle cx={mapX(0)} cy={mapY(1)} r="4.5" fill="var(--teal)" />
                  <circle cx={mapX(1)} cy={mapY(0)} r="4.5" fill="var(--teal)" />
                  <text x={mapX(0) + 10} y={mapY(1) - 4} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                    (0, 1)
                  </text>
                  <text x={mapX(0.48)} y={mapY(0.55) - 10} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                    Δ²
                  </text>

                  {/* Naive affine drop (Step 1+) */}
                  {showStep1 && (
                    <g className="cvx-anim-target">
                      <line
                        x1={mapX(vx)}
                        y1={mapY(vy)}
                        x2={mapX(ax)}
                        y2={mapY(ay)}
                        stroke="var(--danger)"
                        strokeWidth="1.8"
                        strokeDasharray="4 3"
                      />
                      <circle cx={mapX(ax)} cy={mapY(ay)} r="5" fill="var(--danger)" />
                      <text x={mapX(ax) + 10} y={mapY(ay) + 14} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        (1.2, −0.2) ∉ Δ²
                      </text>
                    </g>
                  )}

                  {/* True Euclidean projection + true aspect-corrected distance ellipse + obtuse angle (Step 2+) */}
                  {showStep2 && (
                    <g className="cvx-anim-target">
                      <ellipse
                        cx={mapX(vx)}
                        cy={mapY(vy)}
                        rx={euclidDist * 200}
                        ry={euclidDist * 130}
                        fill="none"
                        stroke="var(--ok)"
                        strokeWidth="1.5"
                        strokeDasharray="5 3"
                      />
                      <line
                        x1={mapX(px)}
                        y1={mapY(py)}
                        x2={mapX(vx)}
                        y2={mapY(vy)}
                        stroke="var(--ok)"
                        strokeWidth="2.4"
                        markerEnd="url(#cvx-arr-ok)"
                      />
                      <circle cx={mapX(px)} cy={mapY(py)} r="6" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
                      <text x={mapX(px) - 52} y={mapY(py) + 18} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        p* = (1.0, 0.0)
                      </text>
                    </g>
                  )}

                  {/* External v point */}
                  <circle cx={mapX(vx)} cy={mapY(vy)} r="5.5" fill="var(--accent)" />
                  <text x={mapX(vx) - 10} y={mapY(vy) - 10} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    v = (1.6, 0.2)
                  </text>

                  {/* Right Panel: Water-filling & Obtuse-Angle Certificate */}
                  <text x="536" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Variational Certificate &amp; Water-Filling
                  </text>

                  <rect x="536" y="48" width="256" height="66" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x="548" y="68" fontSize="9.8" fontWeight="700" fill="var(--text)">
                    1. Obtuse-Angle Invariant (∀ y ∈ Δ²):
                  </text>
                  <text x="548" y="86" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    (v − p*)ᵀ(y − p*) ≤ 0
                  </text>
                  <text x="548" y="103" fontSize="9.2" fill="var(--text-muted)">
                    No feasible step toward y lowers ‖x − v‖².
                  </text>

                  <rect x="536" y="128" width="256" height="72" rx="7" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="548" y="148" fontSize="9.8" fontWeight="700" fill={showStep2 ? 'var(--ok)' : 'var(--text)'}>
                    2. Simplex Water-Filling (τ = 0.6):
                  </text>
                  <text x="548" y="166" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    p₁* = max(1.6 − 0.6, 0) = 1.0
                  </text>
                  <text x="548" y="184" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    p₂* = max(0.2 − 0.6, 0) = 0.0
                  </text>

                  {showStep2 && (
                    <g className="cvx-anim-target">
                      <rect x="536" y="212" width="256" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                      <text x="548" y="232" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        Check y = (1−t, t):
                      </text>
                      <text x="548" y="250" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                        (0.6, 0.2)ᵀ(−t, t) = −0.4t ≤ 0 ✓
                      </text>
                    </g>
                  )}
                </>
              );
            })()}
          </svg>
        </div>

        {/* Step Narrative & POE Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.isOkVerdict && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !preset.isOkVerdict && (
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
                  <strong>Verdict:</strong> {preset.verdictSummary}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${chosenOptionLabel}) differed`}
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
